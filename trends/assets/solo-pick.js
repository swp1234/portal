/* Sending a friend a title before taking the test. The title and the sender's name stay after '#', which is never sent to a server. */
(function () {
  'use strict';
  var MAX = 12;
  function clean(s) { return Array.from(String(s || '').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069<>]/g, '').replace(/\s+/g, ' ').trim()).slice(0, MAX).join(''); }
  // The title goes last: chat apps leave a final '.', '!' or '-' out of the link, and a name can end in one.
  function hash(id, name) { var n = clean(name); return '#p=' + (n ? encodeURIComponent(n).replace(/[!'()*.~]/g, function (c) { return '%' + c.charCodeAt(0).toString(16).toUpperCase(); }) + '~' : '') + id; }
  // Returns {id, name} only for a title in the list, so nobody can write their own words on our page.
  function read(h, ids) {
    var m = /^#p=(?:([^&#~]{1,160})~)?([a-z]{2,12})$/.exec(h || ''), n = '';
    if (!m || ids.indexOf(m[2]) < 0) return null;
    try { n = clean(decodeURIComponent(m[1] || '')); } catch (e) { n = ''; }
    return { id: m[2], name: n };
  }
  function ids(copy) { return Object.keys(copy.say).filter(function (i) { return (copy.exclude || []).indexOf(i) < 0; }); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function put(s, n) { return s.replace(/\{n\}/g, n); }

  // o: {copy, results, url, track, back}. results[id].c is the title.
  function sender(root, o) {
    var c = o.copy.pick, chosen = '', list = el('div', 'sp-list'), h = el('h1', '', c.h), input = el('input'), label = el('label', 'sp-name', c.nameL), send = el('button', 'sp-go', c.send), said = el('p', 'sp-said'), back = el('button', 'sp-back', c.back);
    root.textContent = ''; h.tabIndex = -1;
    list.setAttribute('role', 'group'); list.setAttribute('aria-label', c.h);
    ids(o.copy).forEach(function (id) {
      var b = el('button', 'sp-item', o.results[id].c); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
      b.onclick = function () { chosen = id; list.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); send.disabled = false; said.textContent = ''; };
      list.append(b);
    });
    input.maxLength = MAX; input.placeholder = c.nameP; input.autocomplete = 'nickname'; label.append(input);
    send.type = back.type = 'button'; send.disabled = true; said.setAttribute('role', 'status');
    send.onclick = function () {
      if (!chosen) return;
      o.track('pick_send');
      window.SaveShare.share(o.copy.say[chosen], o.url + hash(chosen, input.value), function () { said.textContent = c.copied; });
    };
    back.onclick = o.back;
    root.append(h, el('p', 'sp-lead', c.lead), list, label, send, said, el('p', 'sp-note', c.note), back);
    h.focus({ preventScroll: true }); o.track('pick_open');
  }
  // o: {copy, results, got: {id, name}, track, start, picture}. picture is an element drawn by the page.
  function receiver(root, o) {
    var c = o.copy.got, yes = el('button', 'sp-go', c.yes), who = o.got.name || c.anon;
    root.textContent = ''; yes.type = 'button'; yes.onclick = o.start;
    root.append(el('p', 'sp-lead', c.lead), el('h1', 'sp-title', o.results[o.got.id].c), el('p', 'sp-who', put(c.h, who)));
    if (o.picture) root.append(o.picture);
    root.append(yes, el('p', 'sp-note', c.fun)); o.track('pick_received');
  }
  function after(copy, got, result) { var n = got.name || copy.got.anon; return { text: put(copy.after[got.id === result ? 'same' : 'different'], n), back: put(copy.after.back, n) }; }
  window.SoloPick = { hash: hash, read: read, ids: ids, sender: sender, receiver: receiver, after: after };
})();
