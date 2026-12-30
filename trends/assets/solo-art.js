/* Pictures of the one-language tests (busted, saved-name): six faces, eight moods, and the cards drawn on a canvas.
   Everything is drawn here, so the picture on the page is the picture people save. */
(function () {
  'use strict';
  var K = '#17130F';
  var P = 'stroke="' + K + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"';
  // skin, hair, shirt, hair shape
  var LOOKS = {
    mug: [['#F2C6A0', '#3A2A20', '#4C7DE0', 'short'], ['#C98B5E', '#2A1A14', '#E2557A', 'long'], ['#7A4B2E', '#1C1412', '#2FA57C', 'afro'], ['#F7D3B5', '#D9A441', '#8E63CE', 'bun'], ['#E0AC80', '#6B3B22', '#C9502E', 'beard'], ['#8F5A38', '#241713', '#E9B62F', 'bob']],
    call: [['#F6D2B0', '#231A18', '#4C7DE0', 'short'], ['#F2C6A0', '#4A2C20', '#E2557A', 'long'], ['#EDBE94', '#2B1E1A', '#2FA57C', 'curly'], ['#F7D9BE', '#6B4428', '#8E63CE', 'bun'], ['#E3B084', '#231A18', '#C9502E', 'cap'], ['#F6D2B0', '#231A18', '#E9B62F', 'bob']]
  };
  // Someone we have not met: blue and without hair, so the page never picks who the suspect looks like.
  var NOBODY = ['#A9CBEE', '', '#5E86B8', ''];
  function hair(shape, c, front) {
    if (!shape) return '';
    var f = 'fill="' + c + '" ' + P;
    if (!front) {
      if (shape === 'long') return '<path d="M84 200C70 80 130 40 200 40s130 40 116 160l14 150H70z" ' + f + '/>';
      if (shape === 'bob') return '<path d="M80 250C62 90 120 46 200 46s138 44 120 204z" ' + f + '/>';
      if (shape === 'afro' || shape === 'curly') return '<g ' + f + '>' + [[104, 150], [92, 100], [128, 58], [184, 38], [242, 46], [290, 84], [304, 138], [296, 184], [106, 190]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (shape === 'afro' ? 46 : 36) + '"/>'; }).join('') + '</g><ellipse cx="200" cy="130" rx="104" ry="88" fill="' + c + '"/>';
      if (shape === 'bun') return '<circle cx="200" cy="34" r="36" ' + f + '/><path d="M94 210C80 100 130 58 200 58s120 42 106 152z" ' + f + '/>';
      return '';
    }
    if (shape === 'short') return '<path d="M98 168C88 84 138 52 206 54c70 2 110 46 98 114-14-22-24-34-32-52-46 14-104 14-140-2-10 20-22 34-34 54z" ' + f + '/>';
    if (shape === 'long') return '<path d="M100 170c4-70 44-106 100-106s96 36 100 106c-44-10-84-34-104-70-20 38-52 62-96 70z" ' + f + '/>';
    if (shape === 'bob') return '<path d="M100 150c6-60 44-86 100-86s94 26 100 86c-60 8-140 8-200 0z" ' + f + '/>';
    if (shape === 'bun') return '<path d="M100 164c0-66 40-100 100-100s100 34 100 100c-20-40-54-58-100-58s-80 18-100 58z" ' + f + '/>';
    if (shape === 'afro' || shape === 'curly') return '<g fill="' + c + '">' + [[124, 104], [162, 84], [204, 78], [246, 86], [280, 108]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="27"/>'; }).join('') + '</g>';
    if (shape === 'cap') return '<path d="M92 142C88 74 140 42 200 42s112 32 108 100z" fill="#D8412F" ' + P + '/><path d="M84 142h232q30 4 34 24-140-18-266 2z" fill="#A92C1E" ' + P + '/>';
    return '<path d="M100 160c-2-66 40-98 100-98s102 32 100 98c-16-20-22-34-28-48-46 8-98 8-144 0-6 14-12 28-28 48z" ' + f + '/><path d="M102 196c4 90 50 126 98 126s94-36 98-126c-14 36-34 44-52 42-26-14-66-14-92 0-18 2-38-6-52-42z" ' + f + '/>';
  }
  function dot(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + K + '"/>'; }
  function white(x, y, rx, ry, px, py) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="#fff" ' + P + '/>' + dot(x + px, y + py, 9); }
  function line(d, w) { return '<path d="' + d + '" fill="none" stroke="' + K + '" stroke-width="' + (w || 8) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  var MOODS = {
    plain: [line('M142 164h34M224 164h34') + dot(160, 192, 10) + dot(240, 192, 10), line('M168 256h64')],
    late: [white(158, 190, 24, 26, 6, -4) + white(242, 190, 24, 26, 6, -4) + line('M134 146l36-10M230 136l36 10'), '<ellipse cx="190" cy="258" rx="26" ry="16" fill="#fff" ' + P + '/><path d="M196 258l104 26" stroke="#2C8FD6" stroke-width="16" stroke-linecap="round"/><path d="M186 246l24 6-5 22-24-6z" fill="#fff" ' + P + '/>'],
    ghost: [line('M136 190h44M220 190h44', 10) + dot(158, 200, 9) + dot(242, 200, 9) + line('M136 160h40M222 148l40 6'), line('M170 258h60')],
    fries: [line('M138 194q20-22 40 0M222 194q20-22 40 0'), '<ellipse cx="124" cy="238" rx="26" ry="24" fill="#F08A6A" opacity=".55"/><ellipse cx="276" cy="238" rx="26" ry="24" fill="#F08A6A" opacity=".55"/>'],
    tea: [white(158, 190, 26, 20, 14, 0) + white(242, 190, 26, 20, 14, 0) + line('M132 156q24-16 50-4M220 146q26-10 48 6'), line('M168 254q34 26 66-8')],
    shop: [['158', '242'].map(function (x) { return '<path transform="translate(' + x + ' 190)" d="M0-27l8 17 19 3-14 13 4 19-17-9-17 9 4-19-14-13 19-3z" fill="#FFC928" ' + P + '/>'; }).join('') + line('M136 148q22-12 44 0M220 148q22-12 44 0'), '<path d="M158 244h84q-6 46-42 46t-42-46z" fill="#7C1F2B" ' + P + '/>'],
    loud: [line('M136 190q22-26 44 0M220 190q22-26 44 0', 10), '<ellipse cx="200" cy="262" rx="32" ry="34" fill="#7C1F2B" ' + P + '/><path d="M178 280q22-14 44 0-6 16-22 16t-22-16z" fill="#F0808A"/>'],
    noshow: [line('M136 190q22 18 44 0', 9) + white(242, 188, 24, 20, 8, -2) + line('M222 150q22-12 44 0'), '<path d="M176 252q24 18 48-2" fill="none" stroke="#17130F" stroke-width="8" stroke-linecap="round"/><path d="M214 256l84 34" stroke="#17130F" stroke-width="24" stroke-linecap="round"/><path d="M214 256l84 34" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M262 275l36 15" stroke="#E5322D" stroke-width="12" stroke-linecap="round"/>'],
    sorry: [white(158, 192, 27, 29, 0, 4) + white(242, 192, 27, 29, 0, 4) + '<circle cx="152" cy="186" r="5" fill="#fff"/><circle cx="236" cy="186" r="5" fill="#fff"/>' + line('M132 158l38-20M230 138l38 20'), line('M166 266q8-14 17 0t17 0 17 0 17 0')]
  };
  // Things that sit over the face. The food differs by country.
  function prop(mood, kind) {
    if (mood === 'late') return '<path d="M96 132C84 40 136 6 206 10s118 44 100 122c-60-26-150-26-210 0z" fill="#fff" ' + P + '/><path d="M118 98c40-62 120-76 170-26" fill="none" stroke="#9CC7E8" stroke-width="12" stroke-linecap="round"/><path d="M282 104q50 0 44 84-34-10-46-54z" fill="#fff" ' + P + '/>';
    if (mood === 'ghost') return '<g transform="translate(318 74)"><rect x="-62" y="-44" width="124" height="88" rx="44" fill="#E5322D" ' + P + '/><text y="21" text-anchor="middle" font-size="58" font-weight="900" fill="#fff" font-family="Arial,Helvetica,sans-serif">43</text></g>';
    if (mood === 'fries') return kind === 'mug'
      ? '<g ' + P + '>' + [[164, -22], [184, -8], [204, 4], [224, 16], [240, 28]].map(function (f, i) { return '<rect transform="rotate(' + f[1] + ' ' + f[0] + ' 254)" x="' + (f[0] - 8) + '" y="246" width="16" height="' + (74 + i % 2 * 16) + '" rx="3" fill="#FFC928"/>'; }).join('') + '</g><ellipse cx="200" cy="250" rx="48" ry="15" fill="#7C1F2B" ' + P + '/>'
      : '<g fill="none" stroke="#17130F" stroke-width="20" stroke-linecap="round"><path d="M178 256q-14 40 4 84M200 256q12 44-2 92M222 256q14 36 0 80"/></g><g fill="none" stroke="#FFD76A" stroke-width="10" stroke-linecap="round"><path d="M178 256q-14 40 4 84M200 256q12 44-2 92M222 256q14 36 0 80"/></g><ellipse cx="200" cy="250" rx="44" ry="15" fill="#7C1F2B" ' + P + '/><path d="M150 292l220-66M154 312l222-40" stroke="#17130F" stroke-width="17" stroke-linecap="round"/><path d="M150 292l220-66M154 312l222-40" stroke="#B9733A" stroke-width="7" stroke-linecap="round"/>';
    if (mood === 'tea') return '<path d="M262 268h84v34q0 40-42 40t-42-40z" fill="#fff" ' + P + '/><path d="M346 280q32 0 26 24t-32 18" fill="none" ' + P + '/><path d="M284 250q-10-16 0-30t0-28M320 250q-10-16 0-30t0-28" fill="none" stroke="#17130F" stroke-width="6" stroke-linecap="round"/>';
    if (mood === 'shop') return '<g transform="rotate(14 318 120)"><path d="M286 104l26-28h56v70h-56z" fill="#FFC928" ' + P + '/>' + dot(314, 111, 6) + '<text x="343" y="122" text-anchor="middle" font-size="30" font-weight="900" fill="' + K + '" font-family="Arial,Helvetica,sans-serif">%</text></g>';
    if (mood === 'loud') return '<g transform="rotate(-38 268 300)"><rect x="254" y="296" width="28" height="92" rx="10" fill="#3B3F4A" ' + P + '/><circle cx="268" cy="278" r="32" fill="#B9C0CC" ' + P + '/></g>' + ['M330 60v66', 'M42 96v58'].map(function (d) { return line(d, 9); }).join('') + '<ellipse cx="318" cy="128" rx="15" ry="11" fill="' + K + '"/><ellipse cx="30" cy="156" rx="15" ry="11" fill="' + K + '"/>' + line('M330 60l30 12M42 96l30 12', 9);
    if (mood === 'noshow') return '<path d="M112 116C104 52 150 34 196 34s96 20 92 80c-20 22-54 28-88 28s-70-6-88-26z" fill="#6FB6E8" ' + P + '/><rect x="172" y="6" width="56" height="34" rx="10" fill="#fff" ' + P + '/><path d="M140 96q8-28 36-34" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>';
    if (mood === 'sorry') return '<path d="M132 226q-20 34 0 44 20-10 0-44zM268 226q-20 34 0 44 20-10 0-44z" fill="#6CC3F2" stroke="' + K + '" stroke-width="5"/>';
    return '';
  }
  function face(kind, look, mood) {
    var l = LOOKS[kind][look] || NOBODY, m = MOODS[mood] || MOODS.plain;
    return hair(l[3], l[1], false) + '<path d="M20 440q6-104 128-118h104q122 14 128 118z" fill="' + l[2] + '" ' + P + '/><path d="M164 290h72v44q-36 34-72 0z" fill="' + l[0] + '" ' + P + '/>' +
      '<circle cx="98" cy="204" r="22" fill="' + l[0] + '" ' + P + '/><circle cx="302" cy="204" r="22" fill="' + l[0] + '" ' + P + '/><path d="M100 176c0-76 44-112 100-112s100 36 100 112c0 90-46 140-100 140s-100-50-100-140z" fill="' + l[0] + '" ' + P + '/>' +
      hair(l[3], l[1], true) + m[0] + line('M200 206l-8 22h14', 6) + m[1] + prop(mood, kind);
  }
  function svg(kind, look, mood) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -14 400 454" width="400" height="454">' + face(kind, look, mood) + '</svg>'; }
  function picture(kind, look, mood) {
    return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(kind, look, mood)); });
  }

  var FONT = '"Helvetica Neue",Arial,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif';
  // Writes text that shrinks and wraps to fit a box, and returns the last baseline. how: 'c' centres it.
  function fit(x, text, left, top, width, height, size, weight, how) {
    var rows, lead = 1.08, ko = /[\uac00-\ud7a3]/.test(text);
    if (ko) lead = 1.2;
    for (; size > 20; size -= 2) {
      x.font = weight + ' ' + size + 'px ' + FONT; rows = [''];
      text.split(' ').forEach(function (w) { var t = rows[rows.length - 1]; if (t && x.measureText(t + ' ' + w).width > width) rows.push(w); else rows[rows.length - 1] = t ? t + ' ' + w : w; });
      if (rows.length * size * lead <= height && rows.every(function (r) { return x.measureText(r).width <= width; })) break;
    }
    // Balanced lines read better than one full line and one word.
    for (var narrow = width; rows.length > 1 && narrow > width / 2; narrow -= 10) {
      var tried = [''];
      text.split(' ').forEach(function (w) { var t = tried[tried.length - 1]; if (t && x.measureText(t + ' ' + w).width > narrow) tried.push(w); else tried[tried.length - 1] = t ? t + ' ' + w : w; });
      if (tried.length > rows.length || tried.some(function (r) { return x.measureText(r).width > width; })) break;
      rows = tried;
    }
    x.textAlign = how === 'c' ? 'center' : 'left';
    rows.forEach(function (r, i) { x.fillText(r, how === 'c' ? left + width / 2 : left, top + size * .86 + i * size * lead); });
    x.textAlign = 'left';
    return top + rows.length * size * lead;
  }
  function round(x, l, t, w, h, r) { x.beginPath(); x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r); x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath(); }
  function wall(x, w, h, c) {
    x.fillStyle = c.paper; x.fillRect(0, 0, w, h);
    x.strokeStyle = c.soft; x.lineWidth = 6; x.fillStyle = '#A85A12'; x.font = '800 30px ' + FONT;
    ['6′4″', '6′0″', '5′8″', '5′4″', '5′0″', '4′8″'].forEach(function (t, i) { var y = 70 + i * 118; if (y > h - 10) return; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); x.fillText(t, 24, y - 12); x.textAlign = 'right'; x.fillText(t, w - 24, y - 12); x.textAlign = 'left'; });
  }
  function board(x, l, t, w, h, name, sub) {
    x.fillStyle = '#17130F'; round(x, l, t, w, h, 16); x.fill();
    x.strokeStyle = '#fff'; x.lineWidth = 4; round(x, l + 12, t + 12, w - 24, h - 24, 8); x.stroke();
    x.fillStyle = '#fff'; fit(x, name, l + 34, t + 32, w - 68, h * .5, 74, 900, 'c');
    x.font = '700 32px ' + FONT; x.textAlign = 'center'; x.fillText(sub, l + w / 2, t + h - 36); x.textAlign = 'left';
  }
  function day() { return new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase(); }
  function canvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  // The black strip or the two call buttons, drawn as a phone does.
  function phone(x, cx, cy, r, color, down) {
    x.fillStyle = color; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
    x.save(); x.translate(cx, cy); x.rotate(down ? 2.36 : 0); x.scale(r / 60, r / 60); x.fillStyle = '#fff';
    x.fill(new Path2D('M-26-24c4-6 10-8 14-3l8 12c3 5 1 8-3 12-3 3 11 17 14 14 4-4 7-6 12-3l12 8c5 4 3 10-3 14-22 14-68-32-54-54z')); x.restore();
  }

  // o: {kind, look, mood, name, title, stat, t: page words, c: colours, hidden}
  function card(o) {
    return picture(o.kind, o.look, o.mood).then(function (img) {
      var c = canvas(1080, 1350), x = c.getContext('2d'), t = o.t;
      if (o.kind === 'mug') {
        wall(x, 1080, 760, o.c);
        x.drawImage(img, 230, 20, 620, 704);
        board(x, 270, 560, 540, 176, o.name, day());
        x.fillStyle = o.c.bg; x.fillRect(0, 760, 1080, 590); x.fillStyle = K; x.fillRect(0, 756, 1080, 10);
        x.font = '700 40px ' + FONT; x.fillText(t.wanted, 60, 838);
        if (o.hidden) { x.fillRect(60, 872, 860, 92); x.fillRect(60, 984, 620, 92); } else fit(x, o.title, 60, 866, 960, 250, 104, 900);
        x.fillRect(60, 1144, 960, 5);
        x.font = '700 34px ' + FONT; x.fillText(t.stat, 60, 1198);
        if (o.hidden) x.fillRect(60, 1216, 420, 40); else fit(x, o.stat, 60, 1212, 960, 56, 44, 800);
      } else {
        x.fillStyle = o.c.bg; x.fillRect(0, 0, 1080, 1350);
        x.fillStyle = '#CFE6DA'; x.font = '600 42px ' + FONT; x.textAlign = 'center'; x.fillText(t.wanted, 540, 104); x.textAlign = 'left';
        x.fillStyle = '#fff'; if (o.hidden) { round(x, 250, 140, 580, 112, 16); x.fill(); x.fillStyle = K; fit(x, '? ? ?', 250, 156, 580, 90, 84, 900, 'c'); } else fit(x, o.title, 60, 134, 960, 132, 118, 900, 'c');
        x.save(); x.beginPath(); x.arc(540, 560, 262, 0, 7); x.fillStyle = '#F6C95B'; x.fill(); x.clip(); x.drawImage(img, 282, 306, 516, 586); x.restore();
        x.fillStyle = '#fff'; round(x, 60, 868, 960, 192, 28); x.fill();
        x.fillStyle = '#4C6B63'; x.font = '700 32px ' + FONT; x.fillText(t.witness, 100, 926);
        x.fillStyle = '#0D2322'; if (o.hidden) { x.fillRect(100, 952, 700, 40); x.fillRect(100, 1004, 480, 30); } else fit(x, o.note, 100, 944, 880, 104, 42, 800);
        phone(x, 230, 1178, 74, '#E5483D', true); phone(x, 850, 1178, 74, '#2FB463', false);
        x.fillStyle = '#CFE6DA'; x.textAlign = 'center'; x.font = '600 32px ' + FONT; x.fillText(t.stat, 540, 1150); x.fillStyle = '#fff'; x.font = '900 76px ' + FONT; x.fillText(o.hidden ? '?%' : o.stat, 540, 1226); x.textAlign = 'left';
      }
      x.fillStyle = K; x.fillRect(0, 1286, 1080, 64); x.fillStyle = '#fff'; x.font = '800 30px ' + FONT; x.fillText(t.cardAsk, 40, 1328);
      x.textAlign = 'right'; x.font = '600 25px ' + FONT; x.fillText('dopabrain.com/portal/trends/' + o.slug, 1040, 1328); x.textAlign = 'left';
      return c;
    });
  }
  // The first screen shows the top of a card with the result blacked out.
  function top(o) { return card(Object.assign({}, o, { hidden: true })).then(function (c) { var h = o.kind === 'mug' ? 1100 : 1070, d = canvas(1080, h); d.getContext('2d').drawImage(c, 0, 0); return d; }); }

  // Everyone the link has passed so far, up to five. people: [{look, mood, name, title, stat}]
  function group(o, people) {
    return Promise.all(people.map(function (p) { return picture(o.kind, p.look, p.mood); })).then(function (imgs) {
      var n = o.max, t = o.t, mug = o.kind === 'mug', c, x;
      if (mug) {
        c = canvas(1350, 1000); x = c.getContext('2d'); wall(x, 1350, 640, o.c);
        var w = 1350 / n;
        x.fillStyle = o.c.bg; x.fillRect(0, 640, 1350, 360); x.fillStyle = K; x.fillRect(0, 636, 1350, 10);
        for (var i = 0; i < n; i++) {
          var l = i * w, p = people[i];
          if (p) {
            var s = w * 1.06; x.drawImage(imgs[i], l - (s - w) / 2, 236 + (i % 2) * 28, s, s * 1.135);
            x.fillStyle = K; round(x, l + 16, 540, w - 32, 76, 10); x.fill(); x.fillStyle = '#fff'; fit(x, p.name, l + 26, 556, w - 52, 46, 38, 900, 'c');
            x.fillStyle = K; fit(x, p.short || p.title, l + 16, 676, w - 32, 200, 38, 900, 'c');
          } else {
            x.fillStyle = 'rgba(23,19,15,.16)'; x.beginPath(); x.arc(l + w / 2, 380, 78, 0, 7); x.fill(); round(x, l + 34, 474, w - 68, 200, 70); x.save(); x.beginPath(); x.rect(l, 460, w, 176); x.clip(); round(x, l + 34, 474, w - 68, 240, 70); x.fill(); x.restore();
            x.fillStyle = K; x.font = '900 84px ' + FONT; x.textAlign = 'center'; x.fillText('?', l + w / 2, 410); x.textAlign = 'left';
            fit(x, t.empty, l + 16, 676, w - 32, 160, 38, 800, 'c');
          }
        }
        x.fillStyle = K; fit(x, o.head, 40, 846, 1270, 72, 58, 900); x.fillRect(0, 936, 1350, 64); x.fillStyle = '#fff'; x.font = '800 30px ' + FONT; x.fillText(t.cardAsk, 40, 978); x.textAlign = 'right'; x.font = '600 27px ' + FONT; x.fillText('dopabrain.com/portal/trends/' + o.slug, 1310, 978);
      } else {
        c = canvas(1080, 1350); x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 1080, 1350); x.fillStyle = o.c.bg; x.fillRect(0, 0, 1080, 170); x.fillStyle = '#fff'; fit(x, o.head, 60, 58, 960, 70, 54, 900);
        for (var j = 0; j < n; j++) {
          var y = 170 + j * 222, q = people[j]; x.fillStyle = '#E3E9E1'; x.fillRect(60, y + 221, 960, 2);
          x.save(); x.beginPath(); x.arc(150, y + 111, 84, 0, 7); x.fillStyle = q ? '#F6C95B' : '#E3E9E1'; x.fill(); x.clip(); if (q) x.drawImage(imgs[j], 68, y + 30, 164, 186); x.restore();
          if (q) { x.fillStyle = '#0D2322'; fit(x, q.title, 266, y + 48, 560, 68, 56, 900); x.fillStyle = '#4C6B63'; fit(x, q.name, 266, y + 128, 560, 44, 36, 700); x.fillStyle = '#17804A'; x.font = '900 52px ' + FONT; x.textAlign = 'right'; x.fillText(q.stat, 1020, y + 128); x.textAlign = 'left'; }
          else { x.fillStyle = '#4C6B63'; x.font = '900 76px ' + FONT; x.textAlign = 'center'; x.fillText('?', 150, y + 138); x.textAlign = 'left'; fit(x, t.empty, 266, y + 82, 720, 56, 44, 800); }
        }
        x.fillStyle = K; x.fillRect(0, 1286, 1080, 64); x.fillStyle = '#fff'; x.font = '800 30px ' + FONT; x.fillText(t.cardAsk, 40, 1328); x.textAlign = 'right'; x.font = '600 25px ' + FONT; x.fillText('dopabrain.com/portal/trends/' + o.slug, 1040, 1328);
      }
      return c;
    });
  }
  window.SoloArt = { svg: svg, card: card, top: top, group: group };
})();
