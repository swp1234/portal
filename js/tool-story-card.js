/**
 * Draws a 1080x1920 picture of a result in the browser. Scores and text are never sent to analytics.
 * Rows (metrics) show only values the page itself shows: a bar needs a real pct, without one the row is text.
 * No fixed bars and no English filler: what the page does not say is left out (scripts/verify-story-card.js).
 */
(function (global) {
  'use strict';

  function roundRect(ctx, x, y, w, h, r) {
    var radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function wrapText(ctx, text, maxWidth, maxLines) {
    var raw = String(text || '').replace(/\s+/g, ' ').trim();
    if (!raw) return [];
    var hasSpaces = raw.indexOf(' ') !== -1;
    var tokens = hasSpaces ? raw.split(' ') : Array.from(raw);
    var joiner = hasSpaces ? ' ' : '';
    var lines = [];
    var current = '';

    for (var i = 0; i < tokens.length; i++) {
      var token = tokens[i];
      var candidate = current ? current + joiner + token : token;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current);
          if (maxLines && lines.length >= maxLines) {
            var last = lines[lines.length - 1];
            lines[lines.length - 1] = last.length > 2 ? last.slice(0, -1) + '…' : last + '…';
            return lines;
          }
        }
        // Fallback character split for very long words
        if (ctx.measureText(token).width > maxWidth) {
          var chars = Array.from(token);
          current = '';
          for (var c = 0; c < chars.length; c++) {
            var nextChar = current + chars[c];
            if (ctx.measureText(nextChar).width > maxWidth && current) {
              lines.push(current);
              current = chars[c];
              if (maxLines && lines.length >= maxLines) {
                lines[lines.length - 1] = lines[lines.length - 1].slice(0, -1) + '…';
                return lines;
              }
            } else {
              current = nextChar;
            }
          }
        } else {
          current = token;
        }
      }
    }
    if (current) lines.push(current);
    return maxLines ? lines.slice(0, maxLines) : lines;
  }

  function renderStoryCanvas(config) {
    var opts = Object.assign({}, config || {});
    // Names some pages use for the same fields.
    opts.toolName = opts.toolName || opts.title;
    opts.headline = opts.headline || opts.verdict || opts.toolName;
    opts.takeaway = opts.takeaway || opts.quote;
    var width = 1080;
    var height = 1920;
    var canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    var ctx = canvas.getContext('2d');
    if (!ctx) return null;
    var free = paint(0);
    if (free > 80) paint(Math.min(free / 2, 380));
    return canvas;

    // Draws everything with the text moved down by shift and returns the empty space left above the footer.
    function paint(shift) {

    var accent = opts.accent || '#6366f1';
    var accent2 = opts.accent2 || '#10b981';
    var lang = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2).toLowerCase();
    var fontStack = '"Outfit", "Noto Sans KR", "Noto Sans JP", "Noto Sans SC", "Noto Sans TC", "Noto Sans Devanagari", system-ui, -apple-system, sans-serif';

    // 1. Background base + atmospheric radial glows
    var bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, '#070b14');
    bgGrad.addColorStop(0.5, '#0d1324');
    bgGrad.addColorStop(1, '#060911');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    var glow1 = ctx.createRadialGradient(220, 260, 20, 220, 260, 620);
    glow1.addColorStop(0, accent + '40');
    glow1.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, width, height);

    var glow2 = ctx.createRadialGradient(860, 1520, 20, 860, 1520, 640);
    glow2.addColorStop(0, accent2 + '36');
    glow2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, width, height);

    // 2. Outer glass card frame
    var padX = 72;
    var cardY = 120;
    var cardW = width - padX * 2;
    var cardH = 1640;
    roundRect(ctx, padX, cardY, cardW, cardH, 44);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.stroke();

    // 3. Top kicker badge
    var badgeText = String(opts.badge || 'DOPABRAIN').toUpperCase();
    ctx.font = '700 28px ' + fontStack;
    var badgeWidth = Math.min(cardW - 120, ctx.measureText(badgeText).width + 72);
    var badgeX = (width - badgeWidth) / 2;
    var badgeY = cardY + 72;
    roundRect(ctx, badgeX, badgeY, badgeWidth, 64, 32);
    ctx.fillStyle = accent + '26';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = accent + '88';
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeText, width / 2, badgeY + 33);

    // 4. Emoji / Emblem circle
    var cursorY = badgeY + 130 + shift;
    if (opts.emoji) {
      ctx.beginPath();
      ctx.arc(width / 2, cursorY + 46, 56, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '56px ' + fontStack;
      ctx.fillText(opts.emoji, width / 2, cursorY + 50);
      cursorY += 140;
    }

    // 5. Tool Title + Verdict Title
    var innerW = cardW - 120;
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 32px ' + fontStack;
    if (opts.toolName && opts.toolName !== opts.headline) {
      var nameLines = wrapText(ctx, opts.toolName, innerW, 2);
      for (var n = 0; n < nameLines.length; n++) {
        ctx.fillText(nameLines[n], width / 2, cursorY);
        cursorY += 44;
      }
      cursorY += 22;
    }

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 62px ' + fontStack;
    var titleLines = wrapText(ctx, opts.headline || 'DopaBrain', innerW, 3);
    for (var t = 0; t < titleLines.length; t++) {
      ctx.fillText(titleLines[t], width / 2, cursorY);
      cursorY += 76;
    }

    // 6. Subtitle / Description
    if (opts.subtitle) {
      cursorY += 12;
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '400 33px ' + fontStack;
      var subLines = wrapText(ctx, opts.subtitle, innerW, 3);
      for (var s = 0; s < subLines.length; s++) {
        ctx.fillText(subLines[s], width / 2, cursorY);
        cursorY += 48;
      }
    }

    // 7. Rows: a label with its value, and a bar only where the page gave a percentage
    var metrics = (Array.isArray(opts.metrics) ? opts.metrics : []).concat((Array.isArray(opts.bullets) ? opts.bullets : []).map(function (b) {
      return { label: b };
    })).filter(function (item) { return item && item.label; }).slice(0, 5);
    if (metrics.length > 0) {
      cursorY += 36;
      var panelX = padX + 56;
      var panelW = cardW - 112;
      var barX = panelX + 40;
      var barW = panelW - 80;
      var rows = metrics.map(function (item) {
        var hasBar = item.pct != null && isFinite(Number(item.pct));
        var value = item.valueText != null ? item.valueText : (item.value != null ? item.value : (hasBar ? Math.round(item.pct) + '%' : ''));
        ctx.font = '800 30px ' + fontStack;
        var valueW = value === '' ? 0 : ctx.measureText(String(value)).width + 24;
        ctx.font = '600 30px ' + fontStack;
        var lines = wrapText(ctx, item.label, barW - valueW, 2);
        return { item: item, hasBar: hasBar, value: String(value), lines: lines, h: lines.length * 40 + (hasBar ? 72 : 32) };
      });
      var panelH = rows.reduce(function (sum, row) { return sum + row.h; }, 40);
      roundRect(ctx, panelX, cursorY, panelW, panelH, 28);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.stroke();

      var rowY = cursorY + 52;
      for (var m = 0; m < rows.length; m++) {
        var row = rows[m];
        var color = row.item.color || accent2;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '600 30px ' + fontStack;
        for (var k = 0; k < row.lines.length; k++) ctx.fillText(row.lines[k], barX, rowY + k * 40);

        ctx.textAlign = 'right';
        ctx.fillStyle = color;
        ctx.font = '800 30px ' + fontStack;
        ctx.fillText(row.value, barX + barW, rowY);

        if (row.hasBar) {
          var pct = Math.max(0, Math.min(100, Number(row.item.pct)));
          var barY = rowY + (row.lines.length - 1) * 40 + 28;
          roundRect(ctx, barX, barY, barW, 24, 12);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
          ctx.fill();
          if (pct > 0) {
            var fillW = Math.max(24, (barW * pct) / 100);
            roundRect(ctx, barX, barY, fillW, 24, 12);
            var barGrad = ctx.createLinearGradient(barX, 0, barX + fillW, 0);
            barGrad.addColorStop(0, color);
            barGrad.addColorStop(1, accent2);
            ctx.fillStyle = barGrad;
            ctx.fill();
          }
        }
        rowY += row.h;
      }
      cursorY += panelH + 40;
    }

    // 8. Takeaway / Action callout box
    if (opts.takeaway) {
      var boxX = padX + 56;
      var boxW = cardW - 112;
      ctx.font = '500 31px ' + fontStack;
      var qLines = wrapText(ctx, opts.takeaway, boxW - 72, 5);
      var remainingH = 98 + qLines.length * 44;
      if (cardY + cardH - 190 - cursorY >= remainingH) {
        roundRect(ctx, boxX, cursorY, boxW, remainingH, 28);
        ctx.fillStyle = accent + '1a';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = accent + '55';
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 26px ' + fontStack;
        var defaultTakeawayLabel = TAKEAWAY_LABELS[lang] || TAKEAWAY_LABELS.en;
        var rawTakeawayLabel = (!opts.takeawayLabel || /^KEY TAKEAWAY$/i.test(String(opts.takeawayLabel).trim()))
          ? defaultTakeawayLabel
          : String(opts.takeawayLabel);
        ctx.fillText(rawTakeawayLabel.toUpperCase(), boxX + 36, cursorY + 46);

        ctx.fillStyle = '#e2e8f0';
        ctx.font = '500 31px ' + fontStack;
        var qY = cursorY + 98;
        for (var q = 0; q < qLines.length; q++) {
          ctx.fillText(qLines[q], boxX + 36, qY);
          qY += 44;
        }
        cursorY += remainingH;
      }
    }

    // 9. Footer watermark + 12-language viral discovery tagline
    var footerY = cardY + cardH - 134;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padX + 56, footerY - 34);
    ctx.lineTo(padX + cardW - 56, footerY - 34);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 34px ' + fontStack;
    ctx.fillText('DopaBrain', width / 2, footerY + 6);

    var footerTagline = FOOTER_TAGLINES[lang] || FOOTER_TAGLINES.en;
    ctx.fillStyle = accent2;
    ctx.font = '600 24px ' + fontStack;
    ctx.fillText(footerTagline, width / 2, footerY + 48);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 24px ' + fontStack;
    ctx.fillText(String(opts.footerUrl || pageUrl()), width / 2, footerY + 86);
    return footerY - 60 - cursorY;
    }
  }

  // The address of the page the picture was made on, without the language or anything else after it.
  function pageUrl() {
    return 'dopabrain.com' + String(global.location.pathname || '/').replace(/index\.html$/, '');
  }

  function downloadStoryCard(config) {
    var opts = config || {};
    var canvas = renderStoryCanvas(opts);
    if (!canvas) return false;

    var slug = String(opts.slug || 'dopabrain-tool').replace(/[^a-z0-9-_]/gi, '-').toLowerCase();
    var filename = slug + '-story-card.png';
    // Pages that load save-share.js show the picture where the browser inside another app cannot download it.
    var shown = !!global.SaveShare && global.SaveShare.inApp && !global.SaveShare.download(global.SaveShare.png(canvas), filename);

    var link = document.createElement('a');
    link.download = filename;
    if (!shown) {
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    if (typeof global.gtag === 'function') {
      try {
        global.gtag('event', 'tool_story_card_download', {
          event_category: 'engagement',
          tool_slug: slug,
          content_locale: (document.documentElement.getAttribute('lang') || 'en').slice(0, 2)
        });
      } catch (e) {}
    }
    return !shown; // true only when a file was saved, because pages then say so
  }

  var BTN_LABELS = {
    en: 'Save 1080×1920 Story Card (PNG)',
    ko: '1080×1920 스토리 카드 저장 (PNG)',
    zh: '保存 1080×1920 分享卡片 (PNG)',
    ja: '1080×1920 ストーリーカード保存 (PNG)',
    es: 'Guardar Tarjeta 1080×1920 (PNG)',
    pt: 'Salvar Cartão 1080×1920 (PNG)',
    de: '1080×1920 Story-Karte speichern (PNG)',
    fr: 'Enregistrer Carte 1080×1920 (PNG)',
    ru: 'Сохранить карточку 1080×1920 (PNG)',
    hi: '1080×1920 स्टोरी कार्ड सेव करें (PNG)',
    id: 'Simpan Kartu 1080×1920 (PNG)',
    tr: '1080×1920 Hikaye Kartı Kaydet (PNG)'
  };

  var SAVED_LABELS = {
    en: '✓ Story Card Saved!',
    ko: '✓ 스토리 카드 저장 완료!',
    zh: '✓ 分享卡片已保存！',
    ja: '✓ ストーリーカード保存完了!',
    es: '✓ ¡Tarjeta guardada!',
    pt: '✓ Cartão salvo!',
    de: '✓ Story-Karte gespeichert!',
    fr: '✓ Carte enregistrée !',
    ru: '✓ Карточка сохранена!',
    hi: '✓ स्टोरी कार्ड सेव हो गया!',
    id: '✓ Kartu tersimpan!',
    tr: '✓ Hikaye Kartı Kaydedildi!'
  };

  var TAKEAWAY_LABELS = {
    en: 'KEY TAKEAWAY',
    ko: '핵심 요약',
    zh: '核心要点',
    ja: '重要ポイント',
    es: 'CLAVE PRINCIPAL',
    pt: 'PONTO-CHAVE',
    de: 'WICHTIGSTE ERKENNTNIS',
    fr: 'POINT CLÉ',
    ru: 'ГЛАВНЫЙ ВЫВОД',
    hi: 'मुख्य निष्कर्ष',
    id: 'POIN UTAMA',
    tr: 'TEMEL ÇIKARIM'
  };

  var FOOTER_TAGLINES = {
    en: "Free tools in your browser · Nothing is uploaded",
    ko: "브라우저에서 바로 쓰는 무료 도구 · 기록은 전송되지 않음",
    zh: "浏览器内免费工具 · 内容不上传",
    ja: "ブラウザで使える無料ツール・記録は送信されません",
    es: "Herramientas gratis en tu navegador · Nada se envía",
    pt: "Ferramentas grátis no navegador · Nada é enviado",
    de: "Kostenlose Tools im Browser · Nichts wird übertragen",
    fr: "Outils gratuits dans le navigateur · Rien n’est envoyé",
    ru: "Бесплатные инструменты в браузере · Ничего не отправляется",
    hi: "ब्राउज़र में मुफ़्त टूल · कुछ भी भेजा नहीं जाता",
    id: "Alat gratis di browser · Tidak ada yang dikirim",
    tr: "Tarayıcıda ücretsiz araçlar · Hiçbir şey gönderilmez"
  };

  function getText(id) {
    var el = document.getElementById(id);
    return el ? String(el.textContent || '').trim() : '';
  }

  function parsePct(str) {
    var m = String(str || '').match(/(\d+(?:\.\d+)?)/);
    return m ? Math.max(0, Math.min(100, Number(m[1]))) : 0;
  }

  // Text of one element inside the same box as the element with this id, such as its label.
  function near(id, selector) {
    var el = document.getElementById(id);
    var found = el && el.parentElement ? el.parentElement.querySelector(selector) : null;
    return found ? String(found.textContent || '').trim() : '';
  }

  function firstText(selector) {
    var el = document.querySelector(selector);
    return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
  }

  // The sentence of a box without the bold heading in front of it.
  function plainText(selector) {
    var el = document.querySelector(selector);
    if (!el) return '';
    var copy = el.cloneNode(true);
    Array.prototype.forEach.call(copy.querySelectorAll('strong, b, h3, h4'), function (h) { h.remove(); });
    return String(copy.textContent || '').replace(/\s+/g, ' ').trim();
  }

  // Reads the result from the page. Leave a field out when the page does not show it.
  function extractToolPayload(slug) {
    var h1 = firstText('h1');
    var base = { slug: slug, badge: firstText('header .kicker'), toolName: h1, headline: getText('verdictTitle') || h1, subtitle: getText('verdictDesc') };

    if (slug === 'burnout-stress-differential') {
      return Object.assign(base, {
        emoji: '🔥',
        accent: '#f43f5e',
        accent2: '#f59e0b',
        metrics: [
          { label: getText('stressMeterLabel') || near('stressPctText', 'span'), pct: parsePct(getText('stressPctText')), valueText: getText('stressPctText'), color: '#f59e0b' },
          { label: getText('burnoutMeterLabel') || near('burnoutPctText', 'span'), pct: parsePct(getText('burnoutPctText')), valueText: getText('burnoutPctText'), color: '#f43f5e' }
        ],
        takeaway: firstText('#protocolList li')
      });
    }
    if (slug === 'cognitive-load-calculator') {
      var ram = getText('mRamVal') || getText('ramText');
      return Object.assign(base, {
        emoji: '🧠',
        accent: '#8b5cf6',
        accent2: '#06b6d4',
        metrics: [{ label: near('mRamVal', '[data-i18n]'), pct: parsePct(ram), valueText: ram, color: '#a78bfa' }],
        takeaway: firstText('#protocolList li')
      });
    }
    if (slug === 'decision-matrix') {
      var sA = parseFloat(getText('scoreValA')) || 0;
      var sB = parseFloat(getText('scoreValB')) || 0;
      var maxS = Math.max(sA, sB, 1);
      return Object.assign(base, {
        emoji: '⚖️',
        accent: '#10b981',
        accent2: '#3b82f6',
        headline: getText('verdictHeadline') || h1,
        subtitle: getText('verdictSub'),
        metrics: [
          { label: getText('scoreNameA') || 'A', pct: Math.round((sA / maxS) * 100), valueText: String(sA), color: '#34d399' },
          { label: getText('scoreNameB') || 'B', pct: Math.round((sB / maxS) * 100), valueText: String(sB), color: '#60a5fa' }
        ]
      });
    }
    if (slug === 'dopamine-detox-protocol') {
      return Object.assign(base, {
        emoji: '⚡',
        accent: '#f59e0b',
        accent2: '#10b981',
        metrics: ['cheapValText', 'compValText'].map(function (id, i) {
          var shown = /^\s*([^(]*)\(([^)]*)\)/.exec(getText(id)) || [];
          return { label: (shown[2] || '').trim(), pct: parsePct(shown[1]), valueText: (shown[1] || '').trim(), color: ['#f59e0b', '#10b981'][i] };
        })
      });
    }
    if (slug === 'grounding-exercise') {
      return Object.assign(base, {
        emoji: '🌊',
        accent: '#06b6d4',
        accent2: '#10b981',
        headline: firstText('.complete-title') || h1,
        subtitle: '',
        bullets: [5, 4, 3, 2, 1].map(function (n) { return firstText('#stepInd' + n + ' .step-name'); }),
        takeaway: firstText('.complete-desc')
      });
    }
    if (slug === 'brain-game-workout') {
      return Object.assign(base, {
        emoji: '🧩',
        accent: '#6366f1',
        accent2: '#22d3ee',
        badge: getText('planDate'),
        headline: getText('planTitle') || h1,
        subtitle: getText('planSubtitle'),
        metrics: [{ label: near('planStreak', 'small'), valueText: getText('planStreak'), color: '#22d3ee' }]
      });
    }
    if (slug === 'color-blindness') {
      var cbScore = getText('score-number') || '0';
      return Object.assign(base, {
        emoji: '🎨',
        accent: '#00cec9',
        accent2: '#0984e3',
        headline: getText('result-title') || h1,
        subtitle: getText('result-desc'),
        metrics: [
          { label: near('score-number', '[data-i18n]') || h1, pct: parsePct(cbScore), valueText: cbScore + ' / 100', color: '#2dd4bf' },
          { label: near('stat-level', '[data-i18n]'), valueText: getText('stat-level'), color: '#38bdf8' },
          { label: near('stat-correct', '[data-i18n]'), valueText: getText('stat-correct'), color: '#38bdf8' }
        ]
      });
    }
    if (slug === 'white-noise') {
      var names = Array.prototype.map.call(document.querySelectorAll('.sound-card.active .sound-name'), function (el) {
        return String(el.textContent || '').trim();
      }).filter(Boolean);
      return Object.assign(base, {
        emoji: '🌙',
        accent: '#8b5cf6',
        accent2: '#38bdf8',
        headline: names.length ? names.slice(0, 3).join(' + ') : h1,
        subtitle: firstText('.app-header .subtitle'),
        bullets: names.slice(3)
      });
    }
    if (slug === 'detox-timer') {
      return Object.assign(base, {
        emoji: '🌿',
        accent: '#00b894',
        accent2: '#0984e3',
        toolName: '',
        headline: getText('complete-title') || h1,
        subtitle: getText('complete-message'),
        metrics: [
          { label: near('result-time', '.result-label'), valueText: getText('result-time'), color: '#00b894' },
          { label: near('result-streak', '.result-label'), valueText: getText('result-streak'), color: '#38bdf8' }
        ]
      });
    }
    if (slug === 'love-language') {
      return Object.assign(base, {
        badge: getText('resultPrimaryLabel'),
        emoji: getText('resultIcon') || '💝',
        accent: '#ec4899',
        accent2: '#8b5cf6',
        headline: getText('resultTitle') || h1,
        metrics: Array.prototype.map.call(document.querySelectorAll('#scoreBars .score-item'), function (el, i) {
          var fill = el.querySelector('[data-width]');
          return {
            label: (el.querySelector('.score-label-left') || {}).textContent || '',
            pct: fill ? parsePct(fill.getAttribute('data-width')) : null,
            valueText: ((el.querySelector('.score-pct') || {}).textContent || '').trim(),
            color: i ? '#a855f7' : '#ec4899'
          };
        }),
        takeaway: plainText('#resultAdvice') || plainText('#resultDesc')
      });
    }
    return Object.assign(base, { emoji: '✨' });
  }

  function autoBind() {
    function getLang() {
      return (document.documentElement.getAttribute('lang') || 'en').slice(0, 2).toLowerCase();
    }

    ['btn-story-card', 'story-card-btn'].forEach(function (altId) {
      var altBtn = document.getElementById(altId);
      if (!altBtn || altBtn.dataset.storyLabelBound === '1') return;
      altBtn.dataset.storyLabelBound = '1';
      var syncAlt = function () {
        var l = getLang();
        altBtn.textContent = BTN_LABELS[l] || BTN_LABELS.en;
      };
      syncAlt();
      if (typeof MutationObserver === 'function') {
        new MutationObserver(syncAlt).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
      }
    });

    var btn = document.getElementById('storyCardBtn');
    if (!btn || btn.dataset.storyBound === '1') return;
    btn.dataset.storyBound = '1';
    var slug = btn.getAttribute('data-story-tool') || 'dopabrain-tool';
    var resetTimer = null;

    function syncLabel() {
      var lang = getLang();
      btn.textContent = BTN_LABELS[lang] || BTN_LABELS.en;
    }
    syncLabel();

    if (typeof MutationObserver === 'function') {
      var mo = new MutationObserver(syncLabel);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }

    btn.addEventListener('click', function () {
      if (downloadStoryCard(extractToolPayload(slug))) {
        var lang = getLang();
        btn.textContent = SAVED_LABELS[lang] || SAVED_LABELS.en;
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(syncLabel, 2200);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoBind, { once: true });
  } else {
    autoBind();
  }

  global.DopaBrainStoryCard = {
    version: '2026-12-30',
    renderStoryCanvas: renderStoryCanvas,
    downloadStoryCard: downloadStoryCard,
    autoBind: autoBind
  };
})(window);
