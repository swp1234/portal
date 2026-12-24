/* Birthday form and calendar for this page. engine.js calls window.tqInput instead of asking questions.
   starts: first day of the Chinese lunar year, MMDD, from 1923 (Hong Kong Observatory conversion tables).
   korea: the years when Seollal falls one day later, because the new moon comes after midnight in Korea. */
(function () {
  'use strict';
  var FIRST = 1923, LAST = 2027;
  var starts = '0216 0205 0124 0213 0202 0123 0210 0130 0217 0206 0126 0214 0204 0124 0211 0131 0219 0208 0127 0215 0205 0125 0213 0202 0122 0210 0129 0217 0206 0127 0214 0203 0124 0212 0131 0218 0208 0128 0215 0205 0125 0213 0202 0121 0209 0130 0217 0206 0127 0215 0203 0123 0211 0131 0218 0207 0128 0216 0205 0125 0213 0202 0220 0209 0129 0217 0206 0127 0215 0204 0123 0210 0131 0219 0207 0128 0216 0205 0124 0212 0201 0122 0209 0129 0218 0207 0126 0214 0203 0123 0210 0131 0219 0208 0128 0216 0205 0125 0212 0201 0122 0210 0129 0217 0206 0126'.split(' ');
  var korea = [1944, 1954, 1958, 1966, 1988, 1997, 2027, 2028];
  var ids = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig'];
  // Tie to the Goat, as an index into text.z.rel: own, clash, harm, bump, friend, trio, none.
  var ties = { goat: 0, ox: 1, rat: 2, dog: 3, horse: 4, rabbit: 5, pig: 5 };
  var picked = null;
  var DAY = 864e5;

  function start(year, korean) {
    var s = starts[year - FIRST];
    return Date.UTC(year, +s.slice(0, 2) - 1, +s.slice(2) + (korean && korea.indexOf(year) >= 0 ? 1 : 0));
  }
  function show(time, lang, year) {
    var o = { day: 'numeric', month: 'long', timeZone: 'UTC' };
    if (year) o.year = 'numeric';
    return new Intl.DateTimeFormat(lang, o).format(time);
  }
  // Korean readers get the Korean calendar, everyone else the Chinese one.
  function find(lang) {
    var time = Date.UTC(picked.y, picked.m - 1, picked.d), ko = lang === 'ko';
    var year = time < start(picked.y, ko) ? picked.y - 1 : picked.y;
    return { ko: ko, year: year, early: year < picked.y, animal: ids[(year - 4) % 12],
      split: time === start(picked.y, false) && korea.indexOf(picked.y) >= 0 };
  }

  function select(name, label, values, words) {
    var wrap = document.createElement('label'), s = document.createElement('select'), first = document.createElement('option');
    wrap.className = 'tq-field'; wrap.textContent = label;
    s.id = 'tq-' + name;
    first.value = ''; first.textContent = '–'; s.appendChild(first);
    values.forEach(function (v, i) {
      var o = document.createElement('option'); o.value = v; o.textContent = words ? words[i] : v; s.appendChild(o);
    });
    if (picked) s.value = picked[name];
    wrap.appendChild(s);
    return wrap;
  }
  function range(a, b) { var out = []; for (var i = a; i <= b; i += 1) out.push(i); return out; }

  window.tqInput = {
    ask: function (text, box, lang, done) {
      var z = text.z, month = new Intl.DateTimeFormat(lang, { month: 'long', timeZone: 'UTC' });
      var row = document.createElement('div'), note = document.createElement('p'), go = document.createElement('button');
      var fields = {
        y: select('y', z.year, range(FIRST + 1, LAST).reverse()),
        m: select('m', z.month, range(1, 12), range(1, 12).map(function (m) { return month.format(Date.UTC(2024, m - 1, 15)); })),
        d: select('d', z.day, range(1, 31))
      };
      var order = /^(ko|ja|zh)$/.test(lang) ? 'ymd' : lang === 'en' ? 'mdy' : 'dmy';
      document.getElementById('tq-q').textContent = z.ask;
      row.className = 'tq-row';
      order.split('').forEach(function (k) { row.appendChild(fields[k]); });
      note.setAttribute('role', 'alert'); note.className = 'tq-bad';
      go.type = 'button'; go.className = 'tq-btn is-main'; go.id = 'tq-find'; go.textContent = z.show;
      go.addEventListener('click', function () {
        var v = { y: +row.querySelector('#tq-y').value, m: +row.querySelector('#tq-m').value, d: +row.querySelector('#tq-d').value };
        var real = new Date(Date.UTC(v.y, v.m - 1, v.d));
        if (!v.y || !v.m || !v.d || real.getUTCDate() !== v.d) { note.textContent = z.bad; return; }
        picked = v; done();
      });
      box.innerHTML = '';
      [row, note, go].forEach(function (n) { box.appendChild(n); });
    },
    decide: function (lang) { return find(lang).animal; },
    lines: function (text, lang) {
      var z = text.z, f = find(lang), out = [], years = [], is = /^(zh|ja)$/.test(lang) ? '：' : ': ';
      if (f.split) out.push(z.differ);
      else if (f.early) out.push(z.before.replace('{d}', show(start(picked.y, f.ko), lang)));
      for (var y = f.year - 12 * Math.floor((f.year - 1936) / 12); y <= 2038; y += 12) years.push(y);
      out.push(z.when + is + show(start(f.year, f.ko), lang, true) + ' – ' + show(start(f.year + 1, f.ko) - DAY, lang, true));
      out.push(z.element + is + z.el[Math.floor((f.year - 4) % 10 / 2)]);
      out.push(z.years + is + years.join(', '));
      out.push(z.now + is + z.rel[f.animal in ties ? ties[f.animal] : 6]);
      return out;
    }
  };
}());
