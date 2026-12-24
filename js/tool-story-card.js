/**
 * DopaBrain Shared 1080x1920 Viral Story Card Generator (Client-Side HTML5 Canvas)
 * Privacy-first: renders locally in browser; never transmits private scores or text to analytics.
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
    var opts = config || {};
    var width = 1080;
    var height = 1920;
    var canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    var ctx = canvas.getContext('2d');
    if (!ctx) return null;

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
    var badgeText = String(opts.badge || 'DOPABRAIN WELLNESS').toUpperCase();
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
    var cursorY = badgeY + 130;
    if (opts.emoji) {
      ctx.beginPath();
      ctx.arc(width / 2, cursorY + 46, 56, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.stroke();
      ctx.font = '56px ' + fontStack;
      ctx.fillText(opts.emoji, width / 2, cursorY + 50);
      cursorY += 140;
    }

    // 5. Tool Title + Verdict Title
    var innerW = cardW - 120;
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 32px ' + fontStack;
    ctx.fillText(String(opts.toolName || 'DopaBrain Tool'), width / 2, cursorY);
    cursorY += 66;

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 62px ' + fontStack;
    var titleLines = wrapText(ctx, opts.headline || 'Self-Reflection Snapshot', innerW, 3);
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

    // 7. Metrics bars panel
    var metrics = Array.isArray(opts.metrics) ? opts.metrics.slice(0, 4) : [];
    if (metrics.length > 0) {
      cursorY += 36;
      var panelX = padX + 56;
      var panelW = cardW - 112;
      var rowH = 112;
      var panelH = metrics.length * rowH + 56;
      roundRect(ctx, panelX, cursorY, panelW, panelH, 28);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.stroke();

      var barY = cursorY + 48;
      var barX = panelX + 40;
      var barW = panelW - 80;
      for (var m = 0; m < metrics.length; m++) {
        var item = metrics[m] || {};
        var pct = Math.max(0, Math.min(100, Number(item.pct) || 0));
        var valueLabel = item.valueText != null ? String(item.valueText) : (Math.round(pct) + '%');

        ctx.textAlign = 'left';
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '600 30px ' + fontStack;
        ctx.fillText(String(item.label || ''), barX, barY);

        ctx.textAlign = 'right';
        ctx.fillStyle = item.color || accent2;
        ctx.font = '800 30px ' + fontStack;
        ctx.fillText(valueLabel, barX + barW, barY);

        roundRect(ctx, barX, barY + 26, barW, 24, 12);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.fill();

        if (pct > 0) {
          var fillW = Math.max(24, (barW * pct) / 100);
          roundRect(ctx, barX, barY + 26, fillW, 24, 12);
          var barGrad = ctx.createLinearGradient(barX, 0, barX + fillW, 0);
          barGrad.addColorStop(0, item.color || accent);
          barGrad.addColorStop(1, accent2);
          ctx.fillStyle = barGrad;
          ctx.fill();
        }
        barY += rowH;
      }
      cursorY += panelH + 40;
    }

    // 8. Takeaway / Action callout box
    if (opts.takeaway) {
      var boxX = padX + 56;
      var boxW = cardW - 112;
      var remainingH = Math.min(300, Math.max(180, cardY + cardH - 210 - cursorY));
      if (remainingH >= 150) {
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
        var qLines = wrapText(ctx, opts.takeaway, boxW - 72, 4);
        var qY = cursorY + 98;
        for (var q = 0; q < qLines.length; q++) {
          ctx.fillText(qLines[q], boxX + 36, qY);
          qY += 44;
        }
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
    ctx.fillText(String(opts.footerUrl || 'dopabrain.com/portal/tools/'), width / 2, footerY + 86);

    return canvas;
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

  var CARD_COPY = {
    en: { reflection: 'DAILY REFLECTION', archetype: 'ARCHETYPE INSIGHT', greeting: 'GREETING SNAPSHOT', role: 'ROLE SNAPSHOT', acoustic: 'ACOUSTIC ROUTINE', detox: 'ATTENTION RESTORATION', warmth: 'Warmth Index', resonance: 'Resonance Tone' },
    ko: { reflection: '오늘의 성찰', archetype: '유형 인사이트', greeting: '새해 인사말 카드', role: '포지션 스냅샷', acoustic: '사운드 루틴', detox: '집중력 회복', warmth: '마음 온도', resonance: '전달 공명도' },
    ja: { reflection: '今日の気づき', archetype: 'タイプ分析', greeting: 'グリーティングカード', role: 'ポジション分析', acoustic: 'サウンド習慣', detox: '集中力回復', warmth: '温かみ指数', resonance: '共鳴トーン' },
    zh: { reflection: '每日感悟', archetype: '人格洞察', greeting: '新年祝福卡', role: '团队定位', acoustic: '声景日常', detox: '注意力恢复', warmth: '心意温度', resonance: '共鸣度' },
    es: { reflection: 'REFLEXIÓN DIARIA', archetype: 'PERFIL ARQUETIPO', greeting: 'TARJETA DE SALUDO', role: 'ROL DEL EQUIPO', acoustic: 'RUTINA SONORA', detox: 'ATENCIÓN PLENA', warmth: 'Calidez', resonance: 'Tono Armónico' },
    pt: { reflection: 'REFLEXÃO DIÁRIA', archetype: 'PERFIL ARQUÉTIPO', greeting: 'CARTÃO DE SAUDACÃO', role: 'PAPEL NO GRUPO', acoustic: 'ROTINA SONORA', detox: 'FOCO RESTAURADO', warmth: 'Calor Humano', resonance: 'Ressonância' },
    de: { reflection: 'TAGESIMPULS', archetype: 'ARCHETYP-EINBLICK', greeting: 'GRUSSKARTE', role: 'TEAMROLLE', acoustic: 'KLANGROUTINE', detox: 'FOKUS-RESET', warmth: 'Herzlichkeit', resonance: 'Klangfarbe' },
    fr: { reflection: 'PENSÉE DU JOUR', archetype: 'PROFIL ARCHÉTYPE', greeting: 'CARTE DE VŒUX', role: 'RÔLE ÉQUIPE', acoustic: 'ROUTINE SONORE', detox: 'RETOUR AU CALME', warmth: 'Chaleur', resonance: 'Résonance' }
  };

  function getText(id) {
    var el = document.getElementById(id);
    return el ? String(el.textContent || '').trim() : '';
  }

  function parsePct(str) {
    var m = String(str || '').match(/(\d+(?:\.\d+)?)/);
    return m ? Math.max(0, Math.min(100, Number(m[1]))) : 0;
  }

  function extractToolPayload(slug) {
    var lang = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2).toLowerCase();
    var cc = CARD_COPY[lang] || CARD_COPY.en;
    var h1 = (document.querySelector('h1') || {}).textContent || 'DopaBrain Tool';
    var kicker = (document.querySelector('.kicker') || {}).textContent || 'DOPABRAIN WELLNESS';
    var base = {
      slug: slug,
      badge: kicker.trim(),
      toolName: h1.trim(),
      footerUrl: 'dopabrain.com/portal/tools/' + slug + '.html'
    };

    if (slug === 'burnout-stress-differential') {
      var sTxt = getText('stressPctText') || '50%';
      var bTxt = getText('burnoutPctText') || '50%';
      var firstLi = (document.querySelector('#protocolList li') || {}).textContent || '';
      return Object.assign(base, {
        emoji: '🔥',
        accent: '#f43f5e',
        accent2: '#f59e0b',
        headline: getText('verdictTitle') || h1,
        subtitle: getText('verdictDesc'),
        metrics: [
          { label: getText('stressMeterLabel') || 'Stress', pct: parsePct(sTxt), valueText: sTxt, color: '#f59e0b' },
          { label: getText('burnoutMeterLabel') || 'Burnout', pct: parsePct(bTxt), valueText: bTxt, color: '#f43f5e' }
        ],
        takeawayLabel: 'NEXT PROTOCOL',
        takeaway: firstLi.trim()
      });
    }
    if (slug === 'cognitive-load-calculator') {
      var ram = getText('mRamVal') || getText('ramText') || '60%';
      var firstCog = (document.querySelector('#protocolList li') || {}).textContent || '';
      return Object.assign(base, {
        emoji: '🧠',
        accent: '#8b5cf6',
        accent2: '#06b6d4',
        headline: getText('verdictTitle') || h1,
        subtitle: getText('verdictDesc'),
        metrics: [
          { label: 'Mental RAM', pct: parsePct(ram), valueText: ram, color: '#a78bfa' },
          { label: 'Available Headroom', pct: Math.max(0, 100 - parsePct(ram)), valueText: Math.max(0, 100 - parsePct(ram)) + '%', color: '#22d3ee' }
        ],
        takeawayLabel: 'DECOMPRESSION STEP',
        takeaway: firstCog.trim()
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
          { label: getText('scoreNameA') || 'Option A', pct: Math.round((sA / maxS) * 100), valueText: String(sA), color: '#34d399' },
          { label: getText('scoreNameB') || 'Option B', pct: Math.round((sB / maxS) * 100), valueText: String(sB), color: '#60a5fa' }
        ],
        takeawayLabel: 'DECISION CLARITY',
        takeaway: getText('verdictSub') || h1
      });
    }
    if (slug === 'dopamine-detox-protocol') {
      var cheap = getText('cheapVal') || getText('cheapPct') || '50%';
      var comp = getText('compoundVal') || getText('compoundPct') || '50%';
      return Object.assign(base, {
        emoji: '⚡',
        accent: '#f59e0b',
        accent2: '#10b981',
        headline: getText('verdictTitle') || h1,
        subtitle: getText('verdictDesc'),
        metrics: [
          { label: 'Cheap Stimulation', pct: parsePct(cheap), valueText: cheap, color: '#f59e0b' },
          { label: 'Compound Focus', pct: parsePct(comp), valueText: comp, color: '#10b981' }
        ],
        takeawayLabel: '24H RESET FOCUS',
        takeaway: getText('verdictDesc')
      });
    }
    if (slug === 'grounding-exercise') {
      return Object.assign(base, {
        emoji: '🌊',
        accent: '#06b6d4',
        accent2: '#10b981',
        headline: '5-4-3-2-1 Grounding Complete',
        subtitle: getText('stageDesc') || 'Nervous system anchored back to present sensory cues.',
        metrics: [
          { label: 'Sensory Anchors Logged', pct: 100, valueText: '15 / 15', color: '#38bdf8' },
          { label: 'Autonomic Calm Shift', pct: 95, valueText: 'Restored', color: '#34d399' }
        ],
        takeawayLabel: 'SOMATIC ANCHOR',
        takeaway: 'Two slow inhales + one long cyclic sigh lowers acute heart rate in under 60 seconds.'
      });
    }
    if (slug === 'brain-game-workout') {
      var planTitle = getText('planHeadline') || getText('resultTitle') || h1;
      var planSub = getText('planSummary') || getText('resultSummary') || 'Daily short-session cognitive warm-up plan built locally.';
      return Object.assign(base, {
        emoji: '🧩',
        accent: '#6366f1',
        accent2: '#22d3ee',
        headline: planTitle,
        subtitle: planSub,
        metrics: [
          { label: 'Focus Warm-Up', pct: 85, valueText: '5 min', color: '#818cf8' },
          { label: 'Mental Flexibility', pct: 90, valueText: 'Active', color: '#22d3ee' }
        ],
        takeaway: planSub
      });
    }
    if (slug === 'color-blindness') {
      var cbScore = getText('score-number') || '0';
      var cbLvl = getText('stat-level') || '1';
      var cbCorrect = getText('stat-correct') || '0';
      var cbTitle = getText('result-title') || h1;
      var cbDesc = getText('result-desc') || 'Chromatic JND discrimination profile built locally.';
      var cbPct = Math.max(0, Math.min(100, parseInt(cbScore, 10) || 0));
      var cbLvlPct = Math.min(100, Math.round((parseInt(cbLvl, 10) || 1) * 4));
      return Object.assign(base, {
        emoji: '🎨',
        accent: '#00cec9',
        accent2: '#0984e3',
        headline: cbTitle,
        subtitle: cbDesc,
        metrics: [
          { label: 'Sensitivity Score', pct: cbPct, valueText: cbScore + '/100', color: '#2dd4bf' },
          { label: 'Level Reached', pct: cbLvlPct, valueText: 'Lv.' + cbLvl + ' (' + cbCorrect + '✓)', color: '#38bdf8' }
        ],
        takeawayLabel: 'COLOR PERCEPTION',
        takeaway: cbDesc
      });
    }
    if (slug === 'white-noise') {
      var activeEls = document.querySelectorAll('.sound-card.active .sound-name');
      var activeNames = [];
      for (var sIdx = 0; sIdx < activeEls.length; sIdx++) {
        var sName = (activeEls[sIdx].textContent || '').trim();
        if (sName) activeNames.push(sName);
      }
      var timerText = getText('timer-display') || '∞';
      var layerCount = activeNames.length || 1;
      return Object.assign(base, {
        emoji: '🌙',
        accent: '#8b5cf6',
        accent2: '#38bdf8',
        headline: activeNames.length ? activeNames.slice(0, 3).join(' + ') : 'Calm Ambient Soundscape',
        subtitle: 'Custom browser-local acoustic mix for deep sleep and focus.',
        metrics: [
          { label: 'Active Layers', pct: Math.min(100, Math.max(25, activeNames.length * 25)), valueText: layerCount + ' Sound(s)', color: '#a78bfa' },
          { label: 'Sleep Timer', pct: 85, valueText: timerText, color: '#38bdf8' }
        ],
        takeawayLabel: cc.acoustic,
        takeaway: 'Consistent pink/brown sound masking helps smooth sudden ambient noise spikes.'
      });
    }
    if (slug === 'kpop-position') {
      var kpTitle = getText('result-title') || getText('result-en') || 'K-Pop Role Archetype';
      var kpSub = getText('result-subtitle') || 'Stage & creative chemistry profile from 12 scenarios.';
      var kpDesc = getText('result-desc') || kpSub;
      var kpEmoji = getText('result-emoji') || '🎤';
      var barRows = document.querySelectorAll('#spectrum-bars > *');
      var kpMetrics = [];
      for (var bIdx = 0; bIdx < barRows.length && kpMetrics.length < 3; bIdx++) {
        var rowText = (barRows[bIdx].textContent || '').replace(/\s+/g, ' ').trim();
        var pctMatch = rowText.match(/(\d{1,3})\s*%/);
        var pctVal = pctMatch ? Math.max(10, Math.min(100, parseInt(pctMatch[1], 10))) : 78;
        var labelPart = rowText.replace(/\d{1,3}\s*%/, '').trim() || ('Role Axis ' + (kpMetrics.length + 1));
        kpMetrics.push({
          label: labelPart.slice(0, 26),
          pct: pctVal,
          valueText: pctVal + '%',
          color: ['#ec4899', '#a855f7', '#38bdf8'][kpMetrics.length]
        });
      }
      if (!kpMetrics.length) {
        kpMetrics.push({ label: 'Stage Presence', pct: 88, valueText: 'High', color: '#ec4899' });
        kpMetrics.push({ label: 'Team Synergy', pct: 82, valueText: 'Active', color: '#a855f7' });
      }
      return Object.assign(base, {
        emoji: kpEmoji,
        accent: '#e91e63',
        accent2: '#8b5cf6',
        headline: kpTitle,
        subtitle: kpSub,
        metrics: kpMetrics,
        takeawayLabel: cc.role,
        takeaway: kpDesc
      });
    }
    if (slug === 'detox-timer') {
      var dtTitle = getText('complete-title') || 'Digital Detox Session';
      var dtMsg = getText('complete-message') || 'Browser-local screen-free focus & dopamine reset checkpoint.';
      var dtTime = getText('result-time') || getText('total-time') || '25m';
      var dtStreak = getText('result-streak') || getText('total-sessions') || '1';
      var dtRate = getText('success-rate') || '100%';
      return Object.assign(base, {
        emoji: '🌿',
        accent: '#00b894',
        accent2: '#0984e3',
        headline: dtTitle,
        subtitle: dtMsg,
        metrics: [
          { label: 'Focus Duration', pct: 90, valueText: dtTime, color: '#00b894' },
          { label: 'Streak / Sessions', pct: 82, valueText: String(dtStreak), color: '#38bdf8' },
          { label: 'Completion Rate', pct: Math.max(15, Math.min(100, parseInt(dtRate, 10) || 100)), valueText: dtRate, color: '#a855f7' }
        ],
        takeawayLabel: cc.detox,
        takeaway: 'Screen-free focus blocks reduce variable-reward arousal and restore directed attention.'
      });
    }
    if (slug === 'fortune-cookie') {
      var fcText = getText('fortune-text') || 'Your daily clarity prompt awaits.';
      var fcNum = getText('lucky-number') || '7';
      var fcColor = getText('lucky-color') || 'Gold';
      var fcMood = getText('lucky-mood') || 'Calm';
      var fcCount = getText('cookie-count') || '1';
      return Object.assign(base, {
        emoji: '🥠',
        accent: '#f59e0b',
        accent2: '#ec4899',
        headline: fcMood + ' Fortune #' + fcNum,
        subtitle: fcText,
        metrics: [
          { label: 'Lucky Number', pct: 85, valueText: '#' + fcNum, color: '#f59e0b' },
          { label: 'Daily Color', pct: 80, valueText: fcColor, color: '#ec4899' },
          { label: 'Cookies Opened', pct: Math.min(100, Math.max(25, (parseInt(fcCount, 10) || 1) * 20)), valueText: String(fcCount), color: '#38bdf8' }
        ],
        takeawayLabel: cc.reflection,
        takeaway: fcText
      });
    }
    if (slug === 'animal-personality') {
      var apTitle = getText('resultTitle') || h1 || 'Spirit Animal Archetype';
      var apSub = getText('resultSubtitle') || 'Wilderness temperament & social instinct profile.';
      var apDesc = getText('resultCharacteristics') || apSub;
      var apEmoji = getText('resultAnimalIcon') || '🦊';
      return Object.assign(base, {
        footerUrl: 'dopabrain.com/animal-personality/',
        emoji: apEmoji,
        accent: '#10b981',
        accent2: '#6366f1',
        headline: apTitle,
        subtitle: apSub,
        metrics: [
          { label: 'Instinct Clarity', pct: 88, valueText: 'High', color: '#10b981' },
          { label: 'Pack Synergy', pct: 84, valueText: 'Balanced', color: '#818cf8' }
        ],
        takeawayLabel: cc.archetype,
        takeaway: apDesc
      });
    }
    if (slug === 'love-language') {
      var llTitle = getText('resultTitle') || h1 || 'Love Language Profile';
      var llPrimary = getText('resultPrimaryLabel') || 'Primary Love Language';
      var llDesc = getText('resultDesc') || 'Emotional connection & affection preference snapshot.';
      var llAdvice = getText('resultAdvice') || llDesc;
      var llEmoji = getText('resultIcon') || '💝';
      return Object.assign(base, {
        badge: llPrimary.toUpperCase(),
        footerUrl: 'dopabrain.com/love-language/',
        emoji: llEmoji,
        accent: '#ec4899',
        accent2: '#8b5cf6',
        headline: llTitle,
        subtitle: llDesc,
        metrics: [
          { label: 'Affection Clarity', pct: 90, valueText: 'Primary', color: '#ec4899' },
          { label: 'Connection Sync', pct: 85, valueText: 'Active', color: '#a855f7' }
        ],
        takeaway: llAdvice
      });
    }
    if (slug === 'toxic-trait') {
      var ttTitle = getText('resultTitle') || h1 || 'Shadow Trait Profile';
      var ttIntro = getText('verdictIntro') || 'Behavioral blind-spot & boundary snapshot.';
      var ttDesc = getText('resultDesc') || ttIntro;
      var ttEmoji = getText('resultEmoji') || '⚖️';
      return Object.assign(base, {
        footerUrl: 'dopabrain.com/toxic-trait/',
        emoji: ttEmoji,
        accent: '#a855f7',
        accent2: '#f43f5e',
        headline: ttTitle,
        subtitle: ttIntro,
        metrics: [
          { label: 'Pattern Awareness', pct: 88, valueText: 'Mapped', color: '#a855f7' },
          { label: 'Boundary Shift', pct: 84, valueText: 'Ready', color: '#f43f5e' }
        ],
        takeaway: ttDesc
      });
    }
    if (slug === 'love-frequency') {
      var lfTitle = getText('result-title') || getText('result-name') || h1 || 'Love Resonance';
      var lfFreq = getText('freq-value') || '528 Hz';
      var lfDesc = getText('result-desc') || getText('result-subtitle') || 'Harmonic emotional compatibility frequency.';
      var lfTip = getText('result-tip') || lfDesc;
      var lfEmoji = getText('result-emoji') || '💓';
      return Object.assign(base, {
        footerUrl: 'dopabrain.com/love-frequency/',
        emoji: lfEmoji,
        accent: '#ec4899',
        accent2: '#06b6d4',
        headline: lfTitle,
        subtitle: lfFreq + ' · ' + (getText('result-subtitle') || lfDesc),
        metrics: [
          { label: 'Resonance Hz', pct: 92, valueText: lfFreq, color: '#ec4899' },
          { label: 'Acoustic Calm', pct: 86, valueText: 'Active', color: '#06b6d4' }
        ],
        takeaway: lfTip
      });
    }
    if (slug === 'name-match') {
      var nmNames = getText('result-names') || h1 || 'Name Chemistry';
      var nmScore = getText('score-number') || '85%';
      var nmLabel = getText('score-label') || 'Compatibility Resonance';
      var nmDesc = getText('score-desc') || 'Symbolic harmonic compatibility snapshot.';
      return Object.assign(base, {
        footerUrl: 'dopabrain.com/name-match/',
        emoji: '💘',
        accent: '#f43f5e',
        accent2: '#f59e0b',
        headline: nmNames,
        subtitle: nmLabel,
        metrics: [
          { label: 'Harmony Index', pct: Math.max(15, parsePct(nmScore) || 85), valueText: /%/.test(nmScore) ? nmScore : (nmScore + '%'), color: '#f43f5e' },
          { label: 'Signal Match', pct: 84, valueText: nmLabel.slice(0, 18), color: '#f59e0b' }
        ],
        takeaway: nmDesc
      });
    }
    if (slug === 'would-you-rather') {
      var wyrDesc = getText('summary-desc') || 'Personal dilemma & value-tradeoff snapshot.';
      var wyrStats = getText('summary-stats') || 'Decision style mapped locally.';
      return Object.assign(base, {
        footerUrl: 'dopabrain.com/would-you-rather/',
        emoji: '🤔',
        accent: '#6366f1',
        accent2: '#ec4899',
        headline: h1.trim() || 'Would You Rather',
        subtitle: wyrDesc,
        metrics: [
          { label: 'Choice Profile', pct: 90, valueText: 'Complete', color: '#6366f1' },
          { label: 'Decision Lens', pct: 85, valueText: 'Mapped', color: '#ec4899' }
        ],
        takeaway: wyrStats
      });
    }
    if (slug === 'life-in-numbers') {
      var linAge = getText('age-summary') || 'Perspective timeline across days, breaths & seasons.';
      var statEls = document.querySelectorAll('.stat-card, .number-card, .stat-item');
      var linMetrics = [];
      for (var lnIdx = 0; lnIdx < statEls.length && linMetrics.length < 3; lnIdx++) {
        var cardText = (statEls[lnIdx].textContent || '').replace(/\s+/g, ' ').trim();
        if (cardText) {
          linMetrics.push({
            label: cardText.slice(0, 26),
            pct: 88 - linMetrics.length * 8,
            valueText: 'Logged',
            color: ['#0ea5e9', '#10b981', '#8b5cf6'][linMetrics.length]
          });
        }
      }
      if (!linMetrics.length) {
        linMetrics.push({ label: 'Life Milestones', pct: 90, valueText: 'Active', color: '#0ea5e9' });
        linMetrics.push({ label: 'Present Awareness', pct: 85, valueText: 'Mindful', color: '#10b981' });
      }
      return Object.assign(base, {
        footerUrl: 'dopabrain.com/life-in-numbers/',
        emoji: '⏳',
        accent: '#0ea5e9',
        accent2: '#10b981',
        headline: h1.trim() || 'Life in Numbers',
        subtitle: linAge,
        metrics: linMetrics,
        takeaway: linAge
      });
    }
    if (slug === '2026-emotional-wrapped' || slug === '2027-word-of-the-year-finder' || slug === 'holiday-gathering-stress-shield' || slug === '2027-life-balance-wheel' || slug === '2027-habit-streak-calculator' || slug === 'social-media-screen-time-cost-calculator' || slug === 'sleep-debt-recovery-calculator' || slug === 'deep-work-focus-capacity-calculator' || slug === 'workplace-burnout-recovery-timeline' || slug === 'dopamine-menu-builder' || slug === 'imposter-comparison-detox-calculator' || slug === 'nervous-system-reset-timer-planner' || slug === 'night-overthinking-brain-dump-calculator' || slug === 'impulse-purchase-hours-worked-calculator' || slug === 'meeting-fatigue-calendar-audit' || slug === 'caffeine-half-life-sleep-cutoff-calculator' || slug === 'weekly-energy-audit-battery-planner') {
      var wHeadline = getText('verdictTitle') || h1.trim();
      var wSub = getText('verdictDesc') || '';
      var wPct = getText('pctOut') || '72%';
      var wPctNum = parseInt(wPct, 10);
      if (isNaN(wPctNum)) wPctNum = 72;
      var wScript = getText('scriptOut') || wSub;
      var wAccent = slug === '2026-emotional-wrapped' ? '#ec4899' : (slug === '2027-word-of-the-year-finder' || slug === 'sleep-debt-recovery-calculator' ? '#6366f1' : (slug === '2027-life-balance-wheel' || slug === 'imposter-comparison-detox-calculator' ? '#38bdf8' : (slug === '2027-habit-streak-calculator' || slug === 'workplace-burnout-recovery-timeline' ? '#10b981' : (slug === 'social-media-screen-time-cost-calculator' || slug === 'dopamine-menu-builder' ? '#f59e0b' : '#14b8a6'))));
      var wAccent2 = slug === '2026-emotional-wrapped' || slug === 'dopamine-menu-builder' ? '#8b5cf6' : (slug === '2027-word-of-the-year-finder' ? '#2dd4bf' : (slug === '2027-life-balance-wheel' ? '#a855f7' : (slug === 'sleep-debt-recovery-calculator' || slug === 'imposter-comparison-detox-calculator' ? '#22d3ee' : (slug === 'deep-work-focus-capacity-calculator' ? '#6366f1' : (slug === 'social-media-screen-time-cost-calculator' ? '#ef4444' : '#f59e0b')))));
      var wEmoji = slug === '2026-emotional-wrapped' ? '🪩' : (slug === '2027-word-of-the-year-finder' ? '✨' : (slug === '2027-life-balance-wheel' ? '🎡' : (slug === '2027-habit-streak-calculator' ? '🌱' : (slug === 'social-media-screen-time-cost-calculator' ? '⏳' : (slug === 'sleep-debt-recovery-calculator' ? '🌙' : (slug === 'deep-work-focus-capacity-calculator' ? '🎯' : (slug === 'workplace-burnout-recovery-timeline' ? '🌿' : (slug === 'dopamine-menu-builder' ? '⚡' : (slug === 'imposter-comparison-detox-calculator' ? '🪞' : '🛡️')))))))));
      return Object.assign(base, {
        footerUrl: 'dopabrain.com/portal/tools/' + slug + '.html',
        emoji: wEmoji,
        accent: wAccent,
        accent2: wAccent2,
        headline: wHeadline,
        subtitle: wSub,
        metrics: [
          { label: cc.resonance, pct: Math.min(100, Math.max(20, wPctNum)), valueText: wPct, color: wAccent }
        ],
        takeawayLabel: cc.greeting,
        takeaway: wScript
      });
    }
    if (slug === 'seollal-greetings') {
      var sgCardEl = document.querySelector('#greeting-cards .greeting-text, #greeting-cards .greeting-card p, #greeting-cards .greeting-card');
      var sgText = (sgCardEl && sgCardEl.textContent ? sgCardEl.textContent.replace(/\s+/g, ' ').trim() : '') || getText('greeting-cards') || h1.trim();
      return Object.assign(base, {
        footerUrl: 'dopabrain.com/seollal-greetings/',
        emoji: '🧧',
        accent: '#f59e0b',
        accent2: '#ef4444',
        headline: h1.trim() || 'Lunar New Year Greeting',
        subtitle: cc.greeting,
        metrics: [
          { label: cc.warmth, pct: 94, valueText: '94%', color: '#f59e0b' },
          { label: cc.resonance, pct: 90, valueText: '100%', color: '#ef4444' }
        ],
        takeawayLabel: cc.greeting,
        takeaway: sgText
      });
    }
    return Object.assign(base, {
      emoji: '✨',
      headline: getText('verdictTitle') || h1,
      subtitle: getText('verdictDesc')
    });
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
    version: '2026-11-21',
    renderStoryCanvas: renderStoryCanvas,
    downloadStoryCard: downloadStoryCard,
    autoBind: autoBind
  };
})(window);
