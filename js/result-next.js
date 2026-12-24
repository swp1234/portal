/* Adds "save as image" and one next step under an on-page tool, once its result is shown.
   Usage: docs/RESULT-NEXT.md. Do not load it on pages that are waiting for a measurement date. */
(function () {
  'use strict';
  var T = {
    en: ['Save as image', 'Saved. Check your downloads.', 'Could not make the image.', 'Next'],
    ko: ['이미지로 저장', '저장했어요. 내려받은 파일을 확인하세요.', '이미지를 만들지 못했어요.', '이어서 해 보기'],
    zh: ['保存为图片', '已保存，请查看下载的文件。', '图片生成失败。', '接着试试'],
    ja: ['画像で保存', '保存しました。ダウンロードを確認してください。', '画像を作れませんでした。', '続けて試す'],
    es: ['Guardar como imagen', 'Guardada. Mira en tus descargas.', 'No se ha podido crear la imagen.', 'Sigue con'],
    pt: ['Salvar como imagem', 'Salva. Veja seus downloads.', 'Não foi possível criar a imagem.', 'Continue com'],
    fr: ['Enregistrer en image', 'Image enregistrée. Regardez vos téléchargements.', 'Impossible de créer l’image.', 'Et ensuite'],
    de: ['Als Bild speichern', 'Gespeichert. Sieh in deinen Downloads nach.', 'Das Bild konnte nicht erstellt werden.', 'Weiter geht’s'],
    id: ['Simpan sebagai gambar', 'Tersimpan. Cek folder unduhan.', 'Gambar gagal dibuat.', 'Lanjutkan'],
    tr: ['Resim olarak kaydet', 'Kaydedildi. İndirilenlere bak.', 'Resim oluşturulamadı.', 'Sırada ne var'],
    ru: ['Сохранить как картинку', 'Сохранено. Проверьте загрузки.', 'Не удалось создать картинку.', 'Что дальше'],
    hi: ['तस्वीर के रूप में सहेजें', 'सहेज लिया। डाउनलोड देखें।', 'तस्वीर नहीं बन सकी।', 'आगे आज़माएँ']
  };
  var lang = (document.documentElement.lang || 'en').slice(0, 2), t = T[lang] || T.en;
  var FONT = ({ ko: '"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",', zh: '"PingFang SC","Microsoft YaHei","Noto Sans SC",', ja: '"Hiragino Sans","Yu Gothic","Noto Sans JP",', hi: '"Noto Sans Devanagari","Nirmala UI",' }[lang] || '') + 'system-ui,-apple-system,"Segoe UI",sans-serif';

  function track(name, p) {
    if (typeof window.gtag === 'function') window.gtag('event', name, Object.assign({ event_category: 'content', content_locale: lang, page_path: location.pathname }, p));
  }
  function text(el) {
    var s = '';
    (function walk(n) {
      if (n.nodeType === 3) { s += n.nodeValue; return; }
      if (n.nodeType !== 1 || n.hidden || /^(BUTTON|SCRIPT|STYLE|SELECT|INPUT|TEXTAREA|LABEL)$/.test(n.tagName)) return;
      n.childNodes.forEach(walk);
      if (/^(SPAN|TD|TH|B|STRONG)$/.test(n.tagName)) s += ' ';
    })(el);
    return s.replace(/\s+/g, ' ').replace(/ ([,.:;!?，。：；！？])/g, '$1').trim();
  }
  /* Read the visible result as an ordered list of lines. */
  function read(box) {
    var out = [];
    box.querySelectorAll('h2,h3,h4,p,li,dt,dd,tr,pre,blockquote,[data-card-line]').forEach(function (e) {
      if (!e.getClientRects().length || e.closest('[data-card-skip],[aria-hidden=true]') || e.parentElement.closest('p,li,dd,tr,[data-card-line]')) return;
      var s = text(e), m;
      if (!s) return;
      if (/^H[23]$/.test(e.tagName)) out.push({ k: 'h', s: s });
      else if (e.tagName === 'H4' || e.tagName === 'DT') out.push({ k: 's', s: s });
      else if ((m = /^(.+?)\s+(\d{1,3})\s?%$/.exec(s))) out.push({ k: 'b', s: m[1], v: Math.min(100, +m[2]) });
      else out.push({ k: e.tagName === 'LI' ? 'l' : 'p', s: s });
    });
    if (!out.length && box.getClientRects().length && text(box)) out.push({ k: 'p', s: text(box) });
    return out;
  }
  function wrap(c, s, w) {
    var parts = s.match(/[\u3040-\u30ff\u3400-\u9fff\uff00-\uffef]|[^\s\u3040-\u30ff\u3400-\u9fff\uff00-\uffef]+|\s+/g) || [], lines = [], cur = '';
    parts.forEach(function (x) {
      if (cur && c.measureText(cur + x).width > w && !/^[\s，。、！？：；」』）,.!?)]/.test(x)) { lines.push(cur.trim()); cur = x.trim() ? x : ''; }
      else cur += x;
      while (c.measureText(cur).width > w * 1.08 && cur.length > 1) {
        var n = cur.length; while (n > 1 && c.measureText(cur.slice(0, n)).width > w) n--;
        lines.push(cur.slice(0, n)); cur = cur.slice(n);
      }
    });
    if (cur.trim()) lines.push(cur.trim());
    return lines;
  }
  function draw(name, items) {
    var W = 1080, P = 96, MAX = 1920, cv = document.createElement('canvas'), c = cv.getContext('2d');
    var ST = { h: [60, 800, '#5b3fa8', 80, 28], s: [34, 700, '#1f1b2e', 50, 10], p: [34, 400, '#3d384c', 52, 16], l: [34, 400, '#3d384c', 52, 12] };
    function run(paint) {
      var y = 200;
      items.some(function (it) {
        if (it.k === 'b') {
          if (y + 60 > MAX - 200) return true;
          if (paint) {
            c.font = '600 32px ' + FONT; c.fillStyle = '#1f1b2e'; c.textAlign = 'left'; c.fillText(it.s, P, y + 34, 300);
            c.textAlign = 'right'; c.fillText(it.v + '%', W - P, y + 34); c.textAlign = 'left';
            c.fillStyle = '#e4dcf5'; c.fillRect(P + 320, y + 10, 460, 26); c.fillStyle = '#5b3fa8'; c.fillRect(P + 320, y + 10, 4.6 * it.v, 26);
          }
          y += 62; return false;
        }
        var s = ST[it.k], x = it.k === 'l' ? P + 34 : P;
        c.font = s[1] + ' ' + s[0] + 'px ' + FONT;
        if (it.k === 's') y += 16;
        var L = wrap(c, it.s, W - P - x);
        if (y + L.length * s[3] > MAX - 200) return true;
        if (paint) {
          c.fillStyle = s[2]; c.textAlign = 'left';
          if (it.k === 'l') c.fillText('•', P, y + s[0]);
          L.forEach(function (q, i) { c.fillText(q, x, y + s[0] + i * s[3]); });
        }
        y += L.length * s[3] + s[4]; return false;
      });
      return y;
    }
    cv.width = W; cv.height = MAX;
    var H = Math.min(MAX, Math.max(1080, run(false) + 190));
    cv.height = H;
    c.fillStyle = '#fbfaf5'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#5b3fa8'; c.fillRect(0, 0, W, 18);
    c.fillStyle = '#5c586a'; c.font = '700 36px ' + FONT; c.fillText(name, P, 126, W - 2 * P);
    run(true);
    c.fillStyle = '#dbdad2'; c.fillRect(P, H - 130, W - 2 * P, 2);
    c.fillStyle = '#242039'; c.font = '800 34px ' + FONT; c.fillText('DopaBrain', P, H - 66);
    c.fillStyle = '#5c586a'; c.font = '400 32px ' + FONT; c.textAlign = 'right'; c.fillText('dopabrain.com', W - P, H - 66);
    return cv;
  }
  function save(host, box, st) {
    // A font server that never answers must not block saving.
    Promise.race([document.fonts && document.fonts.ready, new Promise(function (r) { setTimeout(r, 1500); })]).then(function () {
      draw(host.dataset.name || document.title, read(box)).toBlob(function (b) {
        if (!b) { st.textContent = t[2]; return; }
        var f = new File([b], (host.dataset.file || 'dopabrain-result') + '.png', { type: 'image/png' });
        track('result_image_save', { tool: host.dataset.file || '' });
        if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) {
          navigator.share({ files: [f] }).catch(function (e) { if (e.name !== 'AbortError') down(b, f.name); });
        } else down(b, f.name);
      }, 'image/png');
    }).catch(function () { st.textContent = t[2]; });
    function down(b, n) {
      if (window.SaveShare && window.SaveShare.inApp) { window.SaveShare.download(b, n); return; }
      var u = URL.createObjectURL(b), a = document.createElement('a');
      a.href = u; a.download = n; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 10000); st.textContent = t[1];
    }
  }
  var css = '.rn{margin:12px 0 24px}.rn[hidden]{display:none!important}.rn-save{min-height:44px;padding:8px 18px;border:1px solid #5b3fa8;border-radius:999px;background:transparent;color:#4d328e;font:inherit;font-size:16px;cursor:pointer}.rn [role=status]{margin:8px 0 0}.rn [role=status]:empty{display:none}html .rn a.rn-next{display:flex;align-items:center;gap:12px;min-height:64px;margin:14px 0 0;padding:14px 18px;border-radius:16px;background:#d6eee1;color:#1f1b2e!important;text-decoration:none!important}.rn-next span{flex:1;min-width:0;line-height:1.45}.rn-next small{display:block;font-size:14px;color:#3d384c}.rn-next strong{display:block;font-size:17px}.rn-next::after{content:"\\2192";font-size:22px}@media print{.rn{display:none!important}}';

  function init(host) {
    var box = document.querySelector(host.dataset.result);
    if (!box) return;
    var st = document.createElement('p'); st.setAttribute('role', 'status');
    if (host.dataset.image !== 'off') {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'rn-save'; b.textContent = host.dataset.saveText || t[0];
      b.addEventListener('click', function () { st.textContent = ''; save(host, box, st); });
      host.append(b, st);
    }
    if (host.dataset.next) {
      var a = document.createElement('a'), sp = document.createElement('span');
      a.className = 'rn-next'; a.href = host.dataset.next;
      [['small', host.dataset.nextLabel || t[3]], ['strong', host.dataset.nextTitle], ['small', host.dataset.nextDesc]].forEach(function (x) {
        if (x[1]) { var e = document.createElement(x[0]); e.textContent = x[1]; sp.appendChild(e); }
      });
      a.appendChild(sp); host.appendChild(a);
      a.addEventListener('click', function () { track('result_next_click', { link_url: a.href, tool: host.dataset.file || '' }); });
    }
    var need = host.dataset.when;
    function sync() { host.hidden = !(box.getClientRects().length && (need ? box.querySelector(need) : read(box).length)); }
    new MutationObserver(sync).observe(box, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
    sync();
  }
  var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
  // Browsers inside other apps cannot download, so they are shown the picture instead.
  if (!window.SaveShare) { var h = document.createElement('script'); h.src = '/portal/js/save-share.js?v=1'; document.head.appendChild(h); }
  document.querySelectorAll('.rn[data-result]').forEach(init);
})();
