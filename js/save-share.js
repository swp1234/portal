/* Saving a picture and copying a link where the browser inside an app (KakaoTalk, Naver, Instagram, WeChat ...) does nothing.
   Kakao: blob: and data: downloads do not work in the Android WebView; its iOS browser ignores the download attribute (devtalk.kakao.com 146696, 128291).
   MDN: Android WebView has no navigator.share. A failed download raises no error, so these browsers are told apart by name. */
(function () {
  'use strict';
  var T = {
    en: ['Press and hold the picture to save it. If that does not work, take a screenshot.', 'Press and hold the text to copy it.', 'Printing does not work inside this app. Save the picture and print that.', 'Printing does not work inside this app. Open this address in Chrome or Safari.', 'Close', 'Your result'],
    ko: ['그림을 길게 눌러 저장하세요. 안 되면 화면을 캡처하세요.', '글을 길게 눌러 복사하세요.', '이 앱 안에서는 인쇄가 안 돼요. 그림을 저장해서 인쇄하세요.', '이 앱 안에서는 인쇄가 안 돼요. 크롬이나 사파리에서 이 주소를 여세요.', '닫기', '저장할 그림'],
    zh: ['长按图片保存。如果不行，请截屏。', '长按文字复制。', '在这个应用里不能打印。请先保存图片再打印。', '在这个应用里不能打印。请用手机浏览器打开这个网址。', '关闭', '要保存的图片'],
    ja: ['画像を長押しして保存してください。できないときはスクリーンショットを撮ってください。', '文字を長押ししてコピーしてください。', 'このアプリの中では印刷できません。画像を保存して印刷してください。', 'このアプリの中では印刷できません。ChromeかSafariでこのアドレスを開いてください。', '閉じる', '保存する画像'],
    es: ['Mantén pulsada la imagen para guardarla. Si no funciona, haz una captura de pantalla.', 'Mantén pulsado el texto para copiarlo.', 'Dentro de esta app no se puede imprimir. Guarda la imagen e imprímela.', 'Dentro de esta app no se puede imprimir. Abre esta dirección en Chrome o Safari.', 'Cerrar', 'Imagen para guardar'],
    pt: ['Toque e segure a imagem para salvar. Se não der, tire um print da tela.', 'Toque e segure o texto para copiar.', 'Não dá para imprimir dentro deste app. Salve a imagem e imprima.', 'Não dá para imprimir dentro deste app. Abra este endereço no Chrome ou no Safari.', 'Fechar', 'Imagem para salvar'],
    fr: ['Appuyez longuement sur l’image pour l’enregistrer. Si cela ne marche pas, faites une capture d’écran.', 'Appuyez longuement sur le texte pour le copier.', 'L’impression ne marche pas dans cette application. Enregistrez l’image, puis imprimez-la.', 'L’impression ne marche pas dans cette application. Ouvrez cette adresse dans Chrome ou Safari.', 'Fermer', 'Image à enregistrer'],
    de: ['Halte das Bild gedrückt, um es zu speichern. Klappt das nicht, mach einen Screenshot.', 'Halte den Text gedrückt, um ihn zu kopieren.', 'In dieser App kann man nicht drucken. Speichere das Bild und drucke es aus.', 'In dieser App kann man nicht drucken. Öffne diese Adresse in Chrome oder Safari.', 'Schließen', 'Bild zum Speichern'],
    id: ['Tekan lama gambar untuk menyimpannya. Kalau tidak bisa, ambil tangkapan layar.', 'Tekan lama teks untuk menyalinnya.', 'Tidak bisa mencetak di dalam aplikasi ini. Simpan gambarnya, lalu cetak.', 'Tidak bisa mencetak di dalam aplikasi ini. Buka alamat ini di Chrome atau Safari.', 'Tutup', 'Gambar untuk disimpan'],
    tr: ['Kaydetmek için resme basılı tut. Olmazsa ekran görüntüsü al.', 'Kopyalamak için metne basılı tut.', 'Bu uygulamanın içinde yazdırma çalışmıyor. Resmi kaydedip onu yazdır.', 'Bu uygulamanın içinde yazdırma çalışmıyor. Bu adresi Chrome ya da Safari’de aç.', 'Kapat', 'Kaydedilecek resim'],
    ru: ['Нажмите на картинку и удерживайте, чтобы сохранить. Если не получится, сделайте снимок экрана.', 'Нажмите на текст и удерживайте, чтобы скопировать.', 'В этом приложении печать не работает. Сохраните картинку и распечатайте её.', 'В этом приложении печать не работает. Откройте этот адрес в Chrome или Safari.', 'Закрыть', 'Картинка для сохранения'],
    hi: ['सहेजने के लिए तस्वीर को देर तक दबाएँ। न हो तो स्क्रीनशॉट लें।', 'कॉपी करने के लिए टेक्स्ट को देर तक दबाएँ।', 'इस ऐप के अंदर प्रिंट नहीं होता। तस्वीर सहेजकर प्रिंट करें।', 'इस ऐप के अंदर प्रिंट नहीं होता। यह पता Chrome या Safari में खोलें।', 'बंद करें', 'सहेजने की तस्वीर']
  };
  var ua = navigator.userAgent;
  var inApp = /KAKAOTALK|NAVER\(inapp|DaumApps|Instagram|FBAN|FBAV|FB_IAB|MicroMessenger|\bQQ\/|Weibo|\bLine\/|BytedanceWebview|musical_ly|TikTok|Snapchat|\[Pinterest|; wv\)/i.test(ua) ||
    (/iPhone|iPad|iPod/.test(ua) && !/Safari\//.test(ua) && !navigator.standalone);

  // The language can change without a new page. n is a place in the lists above.
  function say(n) { return (T[(document.documentElement.lang || 'en').slice(0, 2)] || T.en)[n]; }

  function sheet(message, body) {
    var d = document.createElement('dialog'); var p = document.createElement('p'); var b = document.createElement('button'); var before = document.activeElement;
    d.className = 'ss-sheet'; p.textContent = message; b.type = 'button'; b.textContent = say(4);
    p.id = 'ss-say'; d.setAttribute('aria-labelledby', 'ss-say');
    d.style.cssText = 'position:fixed;inset:0;margin:auto;box-sizing:border-box;width:min(92vw,480px);height:fit-content;max-height:92vh;overflow:auto;padding:16px;border:0;border-radius:20px;background:#fff;color:#1f1b2e;text-align:center;z-index:99999;box-shadow:0 0 0 100vmax rgba(31,27,46,.6)';
    p.style.cssText = 'margin:0 0 12px;font-size:17px;line-height:1.5;font-weight:700;color:#1f1b2e';
    b.style.cssText = 'display:block;width:100%;min-height:48px;margin-top:12px;border:1px solid #5b3fa8;border-radius:999px;background:#fff;color:#4d328e;font:inherit;font-size:16px;cursor:pointer';
    d.append(p, body, b); document.body.appendChild(d);
    function gone() { d.remove(); if (before && before.focus) before.focus({ preventScroll: true }); }
    b.onclick = gone; d.addEventListener('close', gone);
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    b.focus({ preventScroll: true });
  }
  function picture(blob, message) {
    var r = new FileReader();
    r.onload = function () {
      var i = new Image(); i.src = r.result; i.alt = say(5);
      i.style.cssText = 'display:block;max-width:100%;max-height:62vh;margin:0 auto;border:1px solid #dbdad2;-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto';
      sheet(message, i);
    };
    r.readAsDataURL(blob); // The app can save a data: picture; a blob: address means nothing outside the page.
  }
  function words(text, message) {
    var a = document.createElement('textarea'); a.value = text; a.readOnly = true; a.rows = 4; a.setAttribute('aria-labelledby', 'ss-say');
    a.style.cssText = 'box-sizing:border-box;width:100%;padding:12px;border:1px solid #8d889c;border-radius:12px;background:#fbfaf5;color:#1f1b2e;font:inherit;font-size:16px;line-height:1.5;-webkit-user-select:text;user-select:text';
    a.onfocus = function () { a.setSelectionRange(0, a.value.length); };
    sheet(message, a);
  }
  // Promise of true once copied; otherwise the text is shown so it can be copied by hand.
  function copy(text) {
    var asked = navigator.clipboard && navigator.clipboard.writeText ? new Promise(function (ok, no) { navigator.clipboard.writeText(text).then(ok, no); setTimeout(no, 1500); }) : Promise.reject();
    return asked.then(function () { return true; }, function () {
      var a = document.createElement('textarea'); var done = false;
      a.value = text; a.readOnly = true; a.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
      document.body.appendChild(a); a.focus({ preventScroll: true }); a.setSelectionRange(0, text.length);
      try { done = document.execCommand('copy'); } catch (e) { done = false; }
      a.remove();
      if (!done) words(text, say(1));
      return done;
    });
  }
  function download(blob, name) {
    if (inApp && /^image\//.test(blob.type)) { picture(blob, say(0)); return false; }
    var a = document.createElement('a'); var u = URL.createObjectURL(blob);
    a.href = u; a.download = name; a.click(); // Never put it in the page: ad-loader.js adds ?lang= to links in the page, which broke the address.
    setTimeout(function () { URL.revokeObjectURL(u); }, 10000);
    return true;
  }
  // canvas.toBlob waits for a quiet moment and took up to 7 seconds on a busy page, with no sign that the tap was heard.
  function png(canvas) {
    var raw = atob(canvas.toDataURL('image/png').split(',')[1]); var bytes = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    return new Blob([bytes], { type: 'image/png' });
  }
  window.SaveShare = {
    png: png,
    inApp: inApp,
    copy: copy,
    download: download, // false: the picture was shown instead of downloaded
    // title: only for the share menu. words: what to copy when it is not text and address.
    share: function (text, url, copied, title, words) {
      function byCopy() { copy(words || text + ' ' + url).then(function (ok) { if (ok) copied(); }); }
      if (!navigator.share) { byCopy(); return; }
      try { navigator.share(title ? { title: title, text: text, url: url } : { text: text, url: url }).catch(function (e) { if (!e || e.name !== 'AbortError') byCopy(); }); } catch (e) { byCopy(); }
    },
    // draw: makes a canvas of the page, or is left out when there is only an empty form to print.
    print: function (draw) {
      if (!inApp) { window.print(); return; }
      if (draw) picture(png(draw()), say(2)); else words(location.origin + location.pathname, say(3));
    }
  };
})();
