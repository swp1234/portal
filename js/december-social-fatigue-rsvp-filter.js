/* December Party Fatigue & Polite RSVP Decline Filter
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "December Party Fatigue & Polite RSVP Decline Filter | DopaBrain",
    "metaDesc": "Stretched thin by office parties, reunions, and holiday dinners? Score any invite against your social battery and copy warm, guilt-free decline or 60-min cameo scripts locally.",
    "kicker": "2026 YEAR-END BOUNDARIES • SOCIAL FATIGUE & RSVP FILTER",
    "heroTitle": "December Party Fatigue & Polite RSVP Decline Filter",
    "heroLead": "Stretched thin by office parties, reunions, and holiday dinners? Score any invite against your social battery and copy warm, guilt-free decline or 60-min cameo scripts locally.",
    "chip1": "5 Battery Drains",
    "chip2": "Warm Decline Scripts",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR SOCIAL BATTERY BEFORE SAYING YES (1 = ENERGIZED, 5 = DEPLETED)",
    "step1Title": "How heavy does your December/New Year social calendar feel right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The 1 upcoming gathering I want to decline or shorten gracefully (100% local):",
    "ctaBtn": "Get My RSVP Verdict & Polite Script",
    "resultBadge": "STEP 2 • YOUR SOCIAL-BATTERY RSVP PROTOCOL",
    "noteTitle": "Event Under Review",
    "meterLabel": "December Social Battery Reserve",
    "scriptTitle": "Warm, Zero-Guilt RSVP Script (No Over-Explaining Needed)",
    "stepsTitle": "3 Moves to Enjoy Year-End Connection Without Social Hangover",
    "stickyTitle": "Drained quickly by loud holiday parties and crowded venues?",
    "stickySub": "Check your HSP Sensory Profile (Free 3 Min)",
    "stickyBtn": "HSP Test →",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "resetBtn": "Reset",
    "storyBtn": "Save 1080×1920 Summary Card (PNG)",
    "copyBtn": "Copy Script",
    "shareBtn": "Share Tool",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "송년회·연말 모임 피로 점검 & 정중한 RSVP 거절 필터 | DopaBrain",
    "metaDesc": "연말연시 모임 초대를 소셜 배터리 기준으로 점검하고 죄책감 없는 거절·60분 참석 멘트를 복사합니다.",
    "kicker": "2026 연말 경계선 · 송년회 피로 점검 & 정중한 불참·단축 참석 필터",
    "heroTitle": "송년회·연말 모임 피로 점검 & 정중한 RSVP 거절 필터",
    "heroLead": "연말연시 모임 초대를 소셜 배터리 기준으로 점검하고 죄책감 없는 거절·60분 참석 멘트를 복사합니다.",
    "chip1": "5가지 모임 방전 신호",
    "chip2": "정중한 거절 멘트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 참석을 수락하기 전 소셜 배터리 점검 (1 = 여유, 5 = 방전 직전)",
    "step1Title": "지금 잡혀 있는 송년회·신년회 일정이 얼마나 버겁게 느껴지나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 정중히 불참하거나 1시간만 들르고 싶은 모임 1가지 (100% 로컬):",
    "ctaBtn": "참석 판정 & 정중한 멘트 보기",
    "resultBadge": "2단계 • 소셜 배터리 보호 참석·거절 프로토콜",
    "noteTitle": "점검 중인 모임",
    "meterLabel": "연말 소셜 배터리 잔량",
    "scriptTitle": "구구절절 변명 없이 따뜻하게 거절·조율하는 1문장",
    "stepsTitle": "사교 숙취 없이 따뜻한 연말을 보내는 3가지 경계 전략",
    "stickyTitle": "시끄러운 송년회와 모임에서 유독 빨리 방전되시나요?",
    "stickySub": "무료 3분 HSP 민감성 테스트 바로가기",
    "stickyBtn": "HSP 테스트 →",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "storyBtn": "1080×1920 요약 카드 저장 (PNG)",
    "copyBtn": "문장 복사",
    "shareBtn": "도구 공유",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "copied": "맞춤 문장을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "back": "← 200 个心理健康实验室",
    "skip": "跳至工具正文",
    "langLabel": "语言：",
    "chip3": "100% 本地隐私",
    "step1Badge": "第 1 步 • 本地自测（1 = 平静稳定，5 = 冲动/高压）",
    "step1Sub": "您的所有选择与笔记均 100% 保存在本地浏览器中，绝不上传任何服务器。",
    "inputLabel": "可选：写下 1 句你此刻想守住的冷静原则（100% 本地保存，不上传）：",
    "ctaBtn": "生成我的本地冷静方案",
    "resultBadge": "第 2 步 • 您的专属行为心理学重置方案",
    "noteTitle": "我的个人冷静锚点",
    "meterLabel": "当下情绪稳定指数",
    "scriptTitle": "可直接复制的冷静原则 / 边界话术",
    "stepsTitle": "立即生效的 3 步行为重置行动",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制话术",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学理论框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本互动工具属于教育科普类行为心理学自我反思工作区，不构成金融投资建议、临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制冷静话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 总结卡片！",
    "stickyTitle": "想做一次 2 分钟免费深度心理自测？",
    "stickySub": "免登录 · 100% 浏览器本地隐私",
    "stickyBtn": "免费体验 →",
    "title": "十二月聚会疲劳与礼貌婉拒过滤器 | DopaBrain",
    "heroTitle": "十二月聚会疲劳与礼貌婉拒过滤器",
    "heroLead": "对照社交电量评估年底聚会邀请，本地生成得体无愧疚的婉拒或短留话术。",
    "metaDesc": "对照社交电量评估年底聚会邀请，本地生成得体无愧疚的婉拒或短留话术。"
  },
  "ja": {
    "back": "← 全200ウェルネスラボ",
    "skip": "ツール本文へスキップ",
    "langLabel": "言語：",
    "chip3": "100% ローカル非公開",
    "step1Badge": "STEP 1 • 現在の状態をチェック（1 = 落ち着いている、5 = 強い衝動）",
    "step1Sub": "入力した回答やメモはブラウザ内のみで処理され、外部サーバーには一切送信されません。",
    "inputLabel": "任意：今守りたい自分の冷静ルールを1行メモ（100%ローカル保存）：",
    "ctaBtn": "自分専用のリセットプランを作成",
    "resultBadge": "STEP 2 • 行動心理学リセットプロトコル",
    "noteTitle": "自分の冷静メモ",
    "meterLabel": "現在の落ち着き・安定指数",
    "scriptTitle": "すぐ使える冷静フレーズ・境界スクリプト",
    "stepsTitle": "今すぐ実行できる3ステップ行動リセット",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "フレーズをコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己振り返り注記：",
    "discText": "本ツールは教育目的の行動心理学セルフチェックであり、投資助言・臨床診断・医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "フレーズをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNGカードを保存しました！",
    "stickyTitle": "2分で終わる無料セルフチェックも試しませんか？",
    "stickySub": "登録不要・100%ブラウザローカル",
    "stickyBtn": "無料で開く →",
    "title": "忘年会・年末パーティ疲れ＆丁寧な断り方フィルター | DopaBrain",
    "heroTitle": "忘年会・年末パーティ疲れ＆丁寧な断り方フィルター",
    "heroLead": "年末の誘いをソーシャルバッテリーで判定し、角の立たない辞退・60分参加フレーズを作成します。",
    "metaDesc": "年末の誘いをソーシャルバッテリーで判定し、角の立たない辞退・60分参加フレーズを作成します。"
  },
  "es": {
    "title": "Filtro de Fatiga Social de Diciembre y Respuestas RSVP Amables | DopaBrain",
    "metaDesc": "¿Saturado de cenas de empresa, reuniones y fiestas de fin de año? Evalúa cada invitación según tu batería social y copia excusas cálidas sin culpa ni rodeos.",
    "kicker": "LÍMITES DE FIN DE AÑO • FILTRO DE FATIGA SOCIAL Y RSVP",
    "heroTitle": "Filtro de Fatiga Social de Diciembre y RSVP Amable",
    "heroLead": "¿Agotado entre cenas navideñas, reencuentros y eventos seguidos? Evalúa cada invitación frente a tu batería social y copia respuestas cálidas de rechazo o visita de 60 min.",
    "chip1": "5 Drenajes de batería",
    "chip2": "Respuestas amables",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU BATERÍA SOCIAL ANTES DE CONFIRMAR (1 = CON ENERGÍA, 5 = VACÍA)",
    "step1Title": "¿Qué tan pesado sientes tu calendario social de diciembre y Año Nuevo?",
    "step1Sub": "Tus datos permanecen 100% privados en tu navegador local.",
    "inputLabel": "Opcional: El evento al que quiero decir no con afecto o acortar (100% local):",
    "ctaBtn": "Ver veredicto RSVP y guion amable",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE BATERÍA SOCIAL PARA EVENTOS",
    "noteTitle": "Evento en evaluación",
    "meterLabel": "Reserva de batería social en diciembre",
    "scriptTitle": "Respuesta RSVP cálida y sin culpa (sin dar mil explicaciones)",
    "stepsTitle": "3 pasos para disfrutar diciembre sin resaca social",
    "stickyTitle": "¿Los locales ruidosos y fiestas con mucha gente te agotan rápido?",
    "stickySub": "Revisa tu perfil sensorial HSP (Gratis, 3 min)",
    "stickyBtn": "Test HSP →",
    "skip": "Ir a la herramienta",
    "back": "← Los 220 Laboratorios",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar guion",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Guion copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
  },
  "pt": {
    "title": "Filtro de Fadiga Social de Dezembro e Respostas RSVP Gentis | DopaBrain",
    "metaDesc": "Saturado com confraternizações, amigos ocultos e jantares seguidos? Avalie o peso na sua bateria social e copie recusas afetuosas ou plano de 60 min.",
    "kicker": "LIMITES DE FIM DE ANO • FILTRO DE FADIGA SOCIAL & RSVP",
    "heroTitle": "Filtro de Fadiga Social de Dezembro e RSVP Gentil",
    "heroLead": "Exausto de tanta festa de firma, reencontro e jantar seguido? Compare cada convite com sua bateria social e copie recusas leves sem culpa ou textos longos.",
    "chip1": "5 Drenos sociais",
    "chip2": "Recusas afetuosas",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • CHEQUE SUA BATERIA ANTES DE DIZER SIM (1 = ANIMADO, 5 = ESGOTADO)",
    "step1Title": "O quanto sua agenda social de fim de ano está pesando agora?",
    "step1Sub": "Tudo fica 100% privado no navegador local.",
    "inputLabel": "Opcional: Aquele 1 encontro que quero recusar com carinho ou encurtar (100% local):",
    "ctaBtn": "Gerar veredito RSVP e mensagem gentil",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE BATERIA SOCIAL DE FIM DE ANO",
    "noteTitle": "Evento em análise",
    "meterLabel": "Reserva social em dezembro",
    "scriptTitle": "Mensagem gentil e sem culpa (zero textão explicativo)",
    "stepsTitle": "3 jeitos de curtir encontros de fim de ano sem ressaca social",
    "stickyTitle": "Festas barulhentas e cheias drenam sua energia depressa?",
    "stickySub": "Veja seu perfil sensorial HSP gratuito (3 min)",
    "stickyBtn": "Teste HSP →",
    "skip": "Ir para a ferramenta",
    "back": "← Todos os 220 Laboratórios",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar roteiro",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Marcos psicológicos e referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Roteiro copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!"
  },
  "de": {
    "back": "← Alle 200 Wellness-Labs",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "chip3": "100 % Lokal & Privat",
    "step1Badge": "SCHRITT 1 • AKTUELLE IMPULS-SIGNALE PRÜFEN (1 = RUHIG, 5 = STARK)",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal in deinem Browser – es werden keine persönlichen Daten gesendet.",
    "inputLabel": "Optional: Meine persönliche Regel für heute (100 % lokal im Browser):",
    "ctaBtn": "Meinen persönlichen Reset-Plan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN VERHALTENSPSYCHOLOGISCHER RESET",
    "noteTitle": "Mein persönlicher Anker",
    "meterLabel": "Aktueller Ruhe- & Klarheits-Index",
    "scriptTitle": "Sofort nutzbares Ruhe- & Grenzen-Skript",
    "stepsTitle": "3 evidenzbasierte Schritte für sofortige Entlastung",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Skript kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufige Fragen (FAQ)",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der bildungsorientierten Selbstreflexion und ersetzt weder Finanzberatung noch medizinische Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "stickyTitle": "Möchtest du deinen kostenlosen 2-Minuten-Check starten?",
    "stickySub": "Ohne Anmeldung · 100 % lokal",
    "stickyBtn": "Gratis öffnen →",
    "title": "Dezember-Party-Müdigkeit & Höflicher Absage-Filter | DopaBrain",
    "heroTitle": "Dezember-Party-Müdigkeit & Höflicher Absage-Filter",
    "heroLead": "Prüfe Weihnachtsfeiern anhand deiner Sozial-Batterie und kopiere warme Absage-Skripte lokal.",
    "metaDesc": "Prüfe Weihnachtsfeiern anhand deiner Sozial-Batterie und kopiere warme Absage-Skripte lokal."
  },
  "fr": {
    "back": "← Les 200 Labos Bien-Être",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "chip3": "100 % Local & Privé",
    "step1Badge": "ÉTAPE 1 • ÉVALUEZ VOS SIGNAUX ACTUELS (1 = CALME, 5 = INTENSE)",
    "step1Sub": "Toutes vos réponses restent 100 % privées dans votre navigateur local — aucune donnée n’est envoyée.",
    "inputLabel": "Optionnel : Ma règle calme personnelle à garder en tête (100 % local) :",
    "ctaBtn": "Générer mon protocole de reset",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE COMPORTEMENTAL CALME",
    "noteTitle": "Mon ancre personnelle",
    "meterLabel": "Indice de calme et clarté",
    "scriptTitle": "Phrase calme prête à copier",
    "stepsTitle": "3 actions concrètes pour retrouver le contrôle",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Note éditoriale d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif de psychologie comportementale, ni conseil financier ni diagnostic médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "stickyTitle": "Envie de faire votre bilan gratuit en 2 minutes ?",
    "stickySub": "Sans inscription · 100 % local",
    "stickyBtn": "Ouvrir →",
    "title": "Filtre Fatigue Sociale de Décembre & Refus Poli | DopaBrain",
    "heroTitle": "Filtre Fatigue Sociale de Décembre & Refus Poli",
    "heroLead": "Évaluez les invitations de fin d’année selon votre batterie sociale et copiez un refus doux.",
    "metaDesc": "Évaluez les invitations de fin d’année selon votre batterie sociale et copiez un refus doux."
  },
  "ru": {
    "back": "← Все 200 практик",
    "skip": "Перейти к инструменту",
    "langLabel": "Язык:",
    "chip3": "100% локально",
    "step1Badge": "ШАГ 1 • ОЦЕНИТЕ ТЕКУЩИЕ СИГНАЛЫ (1 = СПОКОЙНО, 5 = СИЛЬНО)",
    "step1Sub": "Все ответы остаются на 100% в вашем локальном браузере и никуда не отправляются.",
    "inputLabel": "Необязательно: моё личное правило спокойствия на сегодня (100% локально):",
    "ctaBtn": "Собрать мой план перезагрузки",
    "resultBadge": "ШАГ 2 • ВАШ ПОВЕДЕНЧЕСКИЙ ПРОТОКОЛ",
    "noteTitle": "Мой личный ориентир",
    "meterLabel": "Индекс спокойствия и ясности",
    "scriptTitle": "Готовая фраза для копирования",
    "stepsTitle": "3 практических шага для восстановления баланса",
    "resetBtn": "Сбросить",
    "storyBtn": "Сохранить карточку 1080×1920 (PNG)",
    "copyBtn": "Копировать фразу",
    "shareBtn": "Поделиться",
    "faqTitle": "Частые вопросы",
    "refTitle": "Научные источники и модели",
    "discTitle": "Примечание:",
    "discText": "Интерактивный инструмент для образовательной саморефлексии — не финансовый совет и не медицинский диагноз.",
    "privacy": "Конфиденциальность",
    "terms": "Условия",
    "copied": "Фраза скопирована!",
    "shared": "Ссылка скопирована!",
    "savedCard": "PNG-карточка 1080×1920 сохранена!",
    "stickyTitle": "Хотите пройти бесплатную 2-минутную проверку?",
    "stickySub": "Без регистрации · 100% локально",
    "stickyBtn": "Открыть →",
    "title": "Фильтр декабрьской усталости от вечеринок и вежливый отказ | DopaBrain",
    "heroTitle": "Фильтр декабрьской усталости от вечеринок и вежливый отказ",
    "heroLead": "Оцените приглашения по запасу сил и скопируйте тёплые фразы отказа без чувства вины.",
    "metaDesc": "Оцените приглашения по запасу сил и скопируйте тёплые фразы отказа без чувства вины."
  },
  "hi": {
    "back": "← सभी 200 वेलनेस लैब",
    "skip": "टूल पर जाएँ",
    "langLabel": "भाषा:",
    "chip3": "100% लोकल प्राइवेट",
    "step1Badge": "चरण 1 • अपने वर्तमान संकेत जाँचें (1 = शांत, 5 = तीव्र)",
    "step1Sub": "आपके सभी उत्तर 100% आपके लोकल ब्राउज़र में रहते हैं—कोई भी निजी डेटा बाहर नहीं भेजा जाता।",
    "inputLabel": "वैकल्पिक: आज के लिए मेरा एक शांत नियम (100% लोकल):",
    "ctaBtn": "मेरा शांत रीसेट प्लान बनाएं",
    "resultBadge": "चरण 2 • आपका व्यवहार मनोविज्ञान प्रोटोकॉल",
    "noteTitle": "मेरा व्यक्तिगत नियम",
    "meterLabel": "स्थिरता और स्पष्टता सूचकांक",
    "scriptTitle": "तुरंत कॉपी करने योग्य शांत स्क्रिप्ट",
    "stepsTitle": "संतुलन वापस पाने के 3 व्यावहारिक कदम",
    "resetBtn": "रीसेट",
    "storyBtn": "1080×1920 कार्ड सहेजें (PNG)",
    "copyBtn": "स्क्रिप्ट कॉपी करें",
    "shareBtn": "टूल शेयर करें",
    "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
    "refTitle": "मनोवैज्ञानिक संदर्भ",
    "discTitle": "संपादकीय सूचना:",
    "discText": "यह केवल शैक्षिक आत्म-चिंतन उपकरण है—वित्तीय सलाह या चिकित्सकीय निदान नहीं।",
    "privacy": "गोपनीयता",
    "terms": "शर्तें",
    "copied": "स्क्रिप्ट कॉपी हो गई!",
    "shared": "टूल लिंक कॉपी हो गया!",
    "savedCard": "1080×1920 PNG कार्ड सहेजा गया!",
    "stickyTitle": "मुफ़्त 2-मिनट चेक आज़माना चाहते हैं?",
    "stickySub": "बिना लॉगिन · 100% लोकल",
    "stickyBtn": "मुफ़्त खोलें →",
    "title": "दिसंबर पार्टी थकान और विनम्र RSVP फ़िल्टर | DopaBrain",
    "heroTitle": "दिसंबर पार्टी थकान और विनम्र RSVP फ़िल्टर",
    "heroLead": "सोशल बैटरी के हिसाब से निमंत्रण जांचें और बिना अपराधबोध के विनम्र स्क्रिप्ट कॉपी करें।",
    "metaDesc": "सोशल बैटरी के हिसाब से निमंत्रण जांचें और बिना अपराधबोध के विनम्र स्क्रिप्ट कॉपी करें।"
  },
  "id": {
    "back": "← Semua 200 Wellness Lab",
    "skip": "Lompat ke alat",
    "langLabel": "Bahasa:",
    "chip3": "100% Privat Lokal",
    "step1Badge": "LANGKAH 1 • CEK SINYAL SAAT INI (1 = TENANG, 5 = KUAT)",
    "step1Sub": "Semua jawaban tetap 100% privat di browser lokal Anda—tidak ada data pribadi yang dikirim.",
    "inputLabel": "Opsional: Satu aturan tenang pribadi hari ini (100% lokal):",
    "ctaBtn": "Buat Rencana Tenang Saya",
    "resultBadge": "LANGKAH 2 • PROTOKOL PSIKOLOGI PERILAKU ANDA",
    "noteTitle": "Jangkar Pribadi Saya",
    "meterLabel": "Indeks Ketenangan & Kejernihan",
    "scriptTitle": "Kalimat Batasan Siap Salin",
    "stepsTitle": "3 Langkah Praktis Memulihkan Ketenangan",
    "resetBtn": "Atur Ulang",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin Teks",
    "shareBtn": "Bagikan Alat",
    "faqTitle": "Pertanyaan Umum",
    "refTitle": "Kerangka Psikologi & Referensi",
    "discTitle": "Catatan Editorial:",
    "discText": "Alat refleksi diri psikologi perilaku edukatif—bukan saran finansial atau diagnosis medis.",
    "privacy": "Privasi",
    "terms": "Ketentuan",
    "copied": "Teks disalin!",
    "shared": "Tautan alat disalin!",
    "savedCard": "Kartu PNG 1080×1920 tersimpan!",
    "stickyTitle": "Ingin cek profil lengkap gratis 2 menit?",
    "stickySub": "Tanpa login · 100% lokal",
    "stickyBtn": "Buka Gratis →",
    "title": "Filter Lelah Pesta Desember & Skrip Tolak Sopan | DopaBrain",
    "heroTitle": "Filter Lelah Pesta Desember & Skrip Tolak Sopan",
    "heroLead": "Nilai undangan akhir tahun sesuai baterai sosial dan salin skrip penolakan hangat tanpa rasa bersalah.",
    "metaDesc": "Nilai undangan akhir tahun sesuai baterai sosial dan salin skrip penolakan hangat tanpa rasa bersalah."
  },
  "tr": {
    "back": "← Tüm 200 Wellness Lab",
    "skip": "Araca geç",
    "langLabel": "Dil:",
    "chip3": "%100 Yerel Gizli",
    "step1Badge": "ADIM 1 • GÜNCEL SİNYALLERİ KONTROL ET (1 = SAKİN, 5 = YOĞUN)",
    "step1Sub": "Tüm yanıtlarınız %100 yerel tarayıcınızda kalır; hiçbir kişisel veri sunucuya gönderilmez.",
    "inputLabel": "İsteğe bağlı: Bugün koruyacağım sakinlik kuralı (%100 yerel):",
    "ctaBtn": "Sakinleşme Planımı Oluştur",
    "resultBadge": "ADIM 2 • DAVRANIŞSAL SAKİNLEŞME PROTOKOLÜNÜZ",
    "noteTitle": "Kişisel Çapam",
    "meterLabel": "Sakinlik ve Netlik İndeksi",
    "scriptTitle": "Kopyalanabilir Sakinlik Mesajı",
    "stepsTitle": "Dengeyi Geri Kazanmak İçin 3 Adım",
    "resetBtn": "Sıfırla",
    "storyBtn": "1080×1920 Özet Kartı Kaydet (PNG)",
    "copyBtn": "Metni Kopyala",
    "shareBtn": "Aracı Paylaş",
    "faqTitle": "Sık Sorulan Sorular",
    "refTitle": "Psikolojik Çerçeveler ve Kaynaklar",
    "discTitle": "Editoryal Uyarı:",
    "discText": "Bu araç eğitici bir davranış psikolojisi öz-yansıtma aracıdır; yatırım tavsiyesi veya tıbbi tanı değildir.",
    "privacy": "Gizlilik",
    "terms": "Koşullar",
    "copied": "Metin kopyalandı!",
    "shared": "Araç bağlantısı kopyalandı!",
    "savedCard": "1080×1920 PNG kart kaydedildi!",
    "stickyTitle": "Ücretsiz 2 dakikalık kontrolü denemek ister misiniz?",
    "stickySub": "Üyelik yok · %100 yerel",
    "stickyBtn": "Ücretsiz Aç →",
    "title": "Aralık Parti Yorgunluğu ve Nazik Davet Filtresi | DopaBrain",
    "heroTitle": "Aralık Parti Yorgunluğu ve Nazik Davet Filtresi",
    "heroLead": "Yıl sonu davetlerini sosyal pilinize göre ölçün ve suçluluk duymadan nazik yanıt kopyalayın.",
    "metaDesc": "Yıl sonu davetlerini sosyal pilinize göre ölçün ve suçluluk duymadan nazik yanıt kopyalayın."
  }
};

  var AXES = [
  {
    "id": "back_to_back",
    "en": "Back-to-Back Nights — Two or more social evenings in the same week with zero recovery night",
    "ko": "연속 약속 피로 — 회복할 저녁 없이 일주일에 2번 이상 모임이 겹쳐 있음",
    "zh": "聚会连轴排满 — 连续几晚应酬聚餐，毫无喘息缓冲",
    "ja": "忘年会・集まりの連戦 — 連日の予定で休む隙間がない",
    "de": "Termine Schlag auf Schlag — Keine Erholungspuffer zwischen Weihnachtsfeiern",
    "fr": "Sorties enchaînées — Dîners et fêtes sans aucune soirée de récupération",
    "es": "Noches seguidas sin respiro — Dos o más salidas en la misma semana sin noche libre",
    "pt": "Noites seguidas sem folga — Dois ou mais eventos na semana sem noite de descanso"
  },
  {
    "id": "obligation_yes",
    "en": "Guilt-Driven Yes — Attending out of fear of disappointing someone rather than genuine desire",
    "ko": "의무감 수락 — 가고 싶어서가 아니라 서운해할까 봐 억지로 참석하려 함",
    "zh": "人情勉强答应 — 心里很累却怕扫兴而不好意思婉拒",
    "ja": "義理での無理な承諾 — 疲れているのに断りづらくてOKしてしまう",
    "de": "Pflicht-Ja — Zusagen aus schlechtem Gewissen statt echter Lust",
    "fr": "Oui par obligation — Accepter par culpabilité alors que vous êtes épuisé",
    "es": "Sí por culpa o compromiso — Asistir solo por no decepcionar más que por ganas reales",
    "pt": "Sim por culpa — Confirmar presença só para não decepcionar em vez de vontade real"
  },
  {
    "id": "noise_sensory",
    "en": "Loud Venue Dread — Crowded restaurants, bright lights, or heavy drinking settings drain you fast",
    "ko": "소음·감각 과부하 — 시끄러운 술자리·밝은 조명·인파 자체가 큰 에너지를 소모함",
    "zh": "高噪音感官过载 — 餐厅喧闹、灯光与寒暄让你不到 1 小时就头痛",
    "ja": "騒音・感覚過負荷 — 賑やかな会場や大人数の会話ですぐ消耗する",
    "de": "Lärm- & Reizüberflutung — Laute Räume und Smalltalk rauben rasch Kraft",
    "fr": "Surcharge sensorielle — Bruit, foule et small talk qui vident en une heure",
    "es": "Local ruidoso o muy lleno — Restaurantes estruendosos y luces duras que te vacían rápido",
    "pt": "Medo de lugar barulhento — Restaurantes altos e cheios que esgotam rápido"
  },
  {
    "id": "masking_load",
    "en": "High Masking Effort — Feeling you have to perform upbeat small talk for 3+ hours",
    "ko": "가면 피로 — 3시간 넘게 억지로 밝은 스몰토크를 이어가야 한다는 부담",
    "zh": "强颜欢笑伪装 — 整晚都要维持热情开朗的面具非常耗电",
    "ja": "笑顔のマスキング疲労 — ずっと明るく振る舞い続けるのがしんどい",
    "de": "Masking-Last — Den ganzen Abend gute Laune spielen erschöpft massiv",
    "fr": "Charge de masque social — Jouer l’enthousiasme toute la soirée vous épuise",
    "es": "Esfuerzo alto de máscara — Sentir que debes sostener charla ligera 3+ horas seguidas",
    "pt": "Esforço alto de máscara — Ter que sustentar papo animado por 3+ horas seguidas"
  },
  {
    "id": "next_day_crash",
    "en": "Next-Day Crash Cost — Losing your whole weekend or sleep rhythm to recover afterward",
    "ko": "다음 날 회복 비용 — 모임 한 번 다녀오면 주말 전체와 수면 리듬이 무너짐",
    "zh": "次日社交宿醉 — 聚会结束后第二天整个人彻底瘫痪不想说话",
    "ja": "翌日の社交二日酔い — 翌日は誰とも話せないほどぐったりする",
    "de": "Sozialer Kater — Am nächsten Tag völlig erschöpft und reizbar",
    "fr": "Gueule de bois sociale — Complètement vidé et silencieux le lendemain",
    "es": "Resaca al día siguiente — Perder todo el fin de semana o tu sueño para recuperarte",
    "pt": "Ressaca no dia seguinte — Perder o fim de semana inteiro para recuperar o sono"
  }
];

  var TIERS = {
  "low": {
    "enT": "Battery Critical — Send a Warm Decline & Protect a Quiet Recovery Evening",
    "koT": "배터리 위험 — 따뜻하게 불참을 알리고 조용한 회복 저녁을 지키세요",
    "enD": "Showing up resentful and exhausted helps nobody. A brief, warm decline without fake excuses preserves the friendship and your nervous system.",
    "koD": "방전된 채 억지로 참석하면 나도 지치고 관계도 멀어집니다. 거짓 변명 없이 짧고 따뜻하게 불참을 전하는 편이 서로에게 훨씬 좋습니다.",
    "enS": "\"Thank you so much for inviting me! I’m keeping my schedule really light this week to recharge, so I’ll have to sit this one out—wishing you all a wonderful time, and let’s grab a quiet coffee in January!\"",
    "koS": "\"초대해 주셔서 정말 감사해요! 이번 주는 체력 회복을 위해 일정을 조금 비우고 있어서 아쉽지만 이번 모임은 마음만 함께할게요. 즐거운 시간 보내시고, 1월에 조용히 커피 한잔해요!\"",
    "enL": [
      "Decline with warmth + zero long justification (avoid JADE: Justify, Argue, Defend, Explain).",
      "Offer a low-key 1-on-1 January coffee only for people you truly want to see.",
      "Protect at least 2 completely unscheduled evenings every week in December."
    ],
    "koL": [
      "긴 변명(JADE) 없이 감사 + 간단한 불참 의사만 따뜻하게 전하세요.",
      "진짜 보고 싶은 분께만 1월 1:1 커피 같은 가벼운 대안을 제안하세요.",
      "12월 매주 최소 2일 저녁은 어떤 약속도 잡지 않는 회복일로 고정하세요."
    ],
    "zhT": "社交电量严重告急 — 立刻温和婉拒 2 场低能量局，守住恢复夜晚",
    "zhD": "勉强赴约只会消耗真心也享受不到相聚。一句温暖简短、不过度解释的礼貌婉拒，反而赢得更多尊重。",
    "zhS": "“非常感谢邀请！十二月日程排得太满了，这次为了好好休整就不参加啦，祝大家玩得开心，一月有空我们单独喝杯咖啡！”",
    "zhL": [
      "从日程里划掉 2 场“纯粹人情局”，发送上方温暖简短的婉拒话术。",
      "在每场大型聚会后强制预留 1 个彻底安静的恢复夜晚。",
      "参加必须去的聚会时提前设定“90 分钟温柔离场”时间。"
    ],
    "jaT": "社交バッテリー限界 — 義務感の予定を2つ丁寧に断り回復夜を守りましょう",
    "jaD": "無理をして参加しても心から楽しめません。言い訳を重ねない温かく短いお断りの方が、ずっと好印象で関係も良好に保てます。",
    "jaS": "「お誘いありがとうございます！12月は少し予定が詰まっていて今回は体調を整えるため見送りますね。また1月にゆっくりお茶しましょう！」",
    "jaL": [
      "義務感だけの予定を2つ選び、上の温かな一言で丁寧に辞退します。",
      "大人数の集まりの翌日は必ず「完全オフの回復夜」をブロックしましょう。",
      "参加する会も「90分で笑顔で帰る」事前ルールを決めると楽になります。"
    ],
    "deT": "Sozial-Akku im roten Bereich — 2 Pflicht-Termine freundlich absagen",
    "deD": "Erschöpftes Erscheinen schadet dir und der Stimmung. Eine warme, kurze Absage ohne lange Rechtfertigung wird fast immer respektvoll aufgenommen.",
    "deS": "„Danke dir für die liebe Einladung! Mein Dezember ist gerade sehr voll und ich brauche eine ruhige Pause – habt einen tollen Abend, lass uns im Januar entspannt auf einen Kaffee treffen!“",
    "deL": [
      "Sage heute 2 reine Pflicht-Termine kurz und herzlich ab.",
      "Blocke nach jeder größeren Feier einen ruhigen Erholungsabend.",
      "Setze dir bei Pflicht-Events ein freundliches 90-Minuten-Zeitlimit."
    ],
    "frT": "Batterie sociale à plat — Déclinez gentiment 2 invitations par obligation",
    "frD": "Venir épuisé ne profite à personne. Un refus chaleureux, court et sans sur-justification est toujours bien reçu.",
    "frS": "« Merci beaucoup pour ton invitation ! Mon mois de décembre est très chargé et j’ai besoin de souffler — passez une belle soirée, on se fait un café au calme en janvier ! »",
    "frL": [
      "Déclinez aujourd’hui 2 sorties d’obligation avec ce message simple.",
      "Bloquez une soirée calme après chaque grand rassemblement.",
      "Fixez-vous une règle douce de 90 minutes pour les événements incontournables."
    ],
    "esT": "Batería crítica — Envía un rechazo cálido y protege una noche tranquila en casa",
    "esD": "Ir agotado y con fastidio no beneficia a nadie. Una negativa breve y amable sin excusas inventadas cuida tanto la amistad como tu calma.",
    "esS": "\"¡Muchas gracias por invitarme! Esta semana estoy manteniendo la agenda muy liviana para recargar, así que esta vez me la pierdo — pásenlo genial y tomamos un café tranquilo en enero.\"",
    "esL": [
      "Declina con afecto y sin largas justificaciones defensivas.",
      "Propón un café 1 a 1 en enero solo a quienes de verdad quieres ver.",
      "Protege al menos 2 noches completamente libres de planes cada semana de diciembre."
    ],
    "ptT": "Bateria crítica — Mande uma recusa afetuosa e proteja uma noite em paz",
    "ptD": "Aparecer exausto e irritado não ajuda ninguém. Uma recusa breve e carinhosa sem desculpas mirabolantes preserva tanto a amizade quanto seu descanso.",
    "ptS": "\"Muito obrigado pelo convite! Estou deixando minha semana bem leve para recarregar, então vou ficar de fora dessa vez — aproveitem muito, e vamos marcar um café calmo em janeiro!\"",
    "ptL": [
      "Recuse com carinho e sem se justificar demais nem inventar histórias.",
      "Sugira café tranquilo 1 a 1 em janeiro só para quem você realmente quer reencontrar.",
      "Proteja pelo menos 2 noites totalmente vazias por semana em dezembro."
    ]
  },
  "mid": {
    "enT": "Yellow Battery — Use the \"60-Minute Cameo\" Strategy",
    "koT": "주의 구간 — \"60분 단축 참석(카메오)\" 전략을 쓰세요",
    "enD": "You have enough energy to say hello, share warm wishes, and exit gracefully before noise and fatigue peak.",
    "koD": "반갑게 인사하고 따뜻한 마음을 나눈 뒤, 피로가 치솟기 전에 우아하게 퇴장할 여력이 있습니다.",
    "enS": "\"I’d love to swing by from 6:30 to 7:30 to say hi and toast the year before heading home early!\"",
    "koS": "\"연말 인사드리러 6시 반부터 7시 반까지 잠깐 들러서 건배하고 먼저 들어가려 해요!\"",
    "enL": [
      "State your departure time upfront when arriving so leaving feels effortless.",
      "Drive or commute independently so you control your exit.",
      "Schedule 20 minutes of quiet decompression right when you get home."
    ],
    "koL": [
      "도착하자마자 가볍게 귀가 예정 시간을 알려 두면 퇴장이 훨씬 자연스럽습니다.",
      "원할 때 바로 귀가할 수 있도록 단독 이동 수단을 확보하세요.",
      "귀가 직후 20분 조용한 이완 루틴을 미리 마련해 두세요."
    ],
    "zhT": "电量偏低 — 改用“早到早退”策略，少拼场多深聊",
    "zhD": "你还愿意和喜欢的人见面，只需把时间控短就能保住好心情。",
    "zhS": "“我待会儿九点半得先撤，能过来见见大家已经特别开心了！”",
    "zhL": [
      "入场前先自然预告离场时间，走的时候毫无尴尬。",
      "派对中允许自己去阳台或走廊安静透透气 5 分钟。",
      "优先把精力留给 1 对 1 或 3～4 人的温暖小聚。"
    ],
    "jaT": "バッテリー残量少なめ — 「早め参加・早め帰宅」で心地よく楽しみましょう",
    "jaD": "会いたい気持ちはある状態です。滞在時間を短く区切るだけで疲れが激減します。",
    "jaS": "「今日は21時には失礼するけど、顔を見られて本当に嬉しかった！」",
    "jaL": [
      "最初にさりげなく帰宅時間を伝えておくと気まずくありません。",
      "途中で5分だけ静かな場所へ出て深呼吸する小休止を入れましょう。",
      "大人数より1対1や少人数の心地よい時間を優先してください。"
    ],
    "deT": "Akku halb leer — Früh kommen, freundlich früh gehen",
    "deD": "Du hast Lust auf liebe Menschen, brauchst aber kürzere Dosen.",
    "deS": "„Ich kann heute bis 21 Uhr bleiben und freue mich riesig, euch kurz zu sehen!“",
    "deL": [
      "Kündige deine Gehzeit locker zu Beginn an – das nimmt jeden Druck.",
      "Gönne dir zwischendurch 5 Minuten frische Luft allein.",
      "Bevorzuge kleine, ruhige Treffen gegenüber lauten Großpartys."
    ],
    "frT": "Batterie moyenne — Arrivez tôt, partez sereinement tôt",
    "frD": "Vous avez envie de voir vos proches, mais en doses plus courtes et douces.",
    "frS": "« Je reste jusqu’à 21h aujourd’hui, je suis ravi de vous voir un moment ! »",
    "frL": [
      "Annoncez simplement votre heure de départ dès l’arrivée.",
      "Prenez une pause de 5 minutes au calme au milieu de la soirée.",
      "Privilégiez les petits comités chaleureux aux foules bruyantes."
    ],
    "esT": "Batería amarilla — Usa la estrategia de \"visita de 60 minutos\"",
    "esD": "Tienes energía para saludar con cariño, brindar un rato y marcharte a gusto antes de que suba el cansancio.",
    "esS": "\"Me encantaría pasar de 18:30 a 19:30 para saludar y brindar por el año antes de volver temprano a casa.\"",
    "esL": [
      "Anuncia tu hora de salida al llegar para irte con total naturalidad.",
      "Ve por tu cuenta para controlar exactamente tu horario de regreso.",
      "Reserva 20 minutos silenciosos al llegar a casa para bajar revoluciones."
    ],
    "ptT": "Bateria amarela — Use a tática da \"aparição rápida de 60 minutos\"",
    "ptD": "Você tem fôlego para abraçar amigos, brindar e sair elegante antes do barulho pesar.",
    "ptS": "\"Vou adorar passar das 18h30 às 19h30 para dar um abraço e brindar o ano antes de voltar cedo para casa!\"",
    "ptL": [
      "Avise seu horário de saída já na chegada para sair sem climão.",
      "Vá com transporte próprio para ter autonomia de voltar na hora combinada.",
      "Guarde 20 minutos de silêncio ao chegar em casa para desacelerar."
    ]
  },
  "high": {
    "enT": "Healthy Social Battery — Enjoy Intentional Year-End Connection",
    "koT": "넉넉한 소셜 배터리 — 진심으로 즐거운 연말 만남을 누리세요",
    "enD": "Your energy is steady. Prioritize the 2–3 gatherings that genuinely fill your cup.",
    "koD": "에너지가 충분합니다. 진짜 마음을 채워 주는 2~3개 핵심 모임에 집중하세요.",
    "enS": "\"Warm presence for one hour beats exhausted attendance for four.\"",
    "koS": "\"지친 4시간 참석보다 반가운 1시간의 진심이 더 오래 남는다.\"",
    "enL": [
      "Focus on meaningful 1-on-1 conversations at large parties.",
      "Hydrate and step outside for 3 minutes if rooms get loud.",
      "Keep the morning after unhurried."
    ],
    "koL": [
      "큰 모임에서도 마음이 통하는 1:1 대화에 집중해 보세요.",
      "실내가 시끄러워지면 잠깐 바깥 공기를 3분 쐬고 돌아오세요.",
      "모임 다음 날 아침은 여유 있게 비워 두세요."
    ],
    "zhT": "松弛自在的社交节奏 — 既享温暖又不内耗",
    "zhD": "你清楚自己的电量边界，只赴真正滋养自己的相聚。",
    "zhS": "“高质量的小聚，比赶十场热闹更让我充满电。”",
    "zhL": [
      "安心享受精心挑选的年末相聚。",
      "继续在聚会之间保留安静的缓冲日。",
      "把这份真诚轻松的状态延续到 2027。"
    ],
    "jaT": "心地よい社交バランス — 温かさと回復を両立できています",
    "jaD": "自分のペースを大切にしながら本当に嬉しい集まりを選べています。",
    "jaS": "「心から会いたい人との温かな時間が、一番のエネルギー源。」",
    "jaL": [
      "選んだ大切な集まりを心ゆくまで楽しんでください。",
      "予定の合間の静かな余白を引き続き守りましょう。",
      "この心地よい境界感を2027年も続けてください。"
    ],
    "deT": "Gesunde soziale Balance — Warm verbunden & gut geschützt",
    "deD": "Du wählst bewusst die Treffen aus, die dir wirklich guttun.",
    "deS": "„Echte Nähe entsteht in der Qualität, nicht in der Menge der Termine.“",
    "deL": [
      "Genieße deine ausgewählten Treffen ganz entspannt.",
      "Halte deine ruhigen Puffertage dazwischen frei.",
      "Nimm diese klare Balance mit ins neue Jahr."
    ],
    "frT": "Équilibre social serein — Chaleur sans épuisement",
    "frD": "Vous choisissez les moments qui vous nourrissent vraiment tout en vous respectant.",
    "frS": "« La qualité des rencontres compte bien plus que leur nombre. »",
    "frL": [
      "Profitez pleinement des moments choisis.",
      "Gardez vos respirations calmes entre deux sorties.",
      "Poursuivez cet équilibre lumineux en 2027."
    ],
    "esT": "Batería social sana — Disfruta conexiones intencionales de fin de año",
    "esD": "Tu energía está firme. Prioriza las 2–3 reuniones que de verdad te nutren.",
    "esS": "\"Estar presente con alegría una hora vale más que aguantar cuatro horas agotado.\"",
    "esL": [
      "En fiestas grandes busca charlas tranquilas uno a uno.",
      "Hidrátate y sal 3 minutos a tomar aire si sube mucho el ruido.",
      "Deja sin apuros la mañana siguiente."
    ],
    "ptT": "Bateria social saudável — Aproveite encontros escolhidos com calma",
    "ptD": "Sua energia está firme. Priorize os 2–3 encontros que realmente enchem seu copo.",
    "ptS": "\"Presença verdadeira por uma hora vale mais do que quatro horas esgotado.\"",
    "ptL": [
      "Em festas grandes busque boas conversas individuais.",
      "Beba água e respire 3 minutos fora se o som subir demais.",
      "Deixe a manhã seguinte leve e sem pressa."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_dec_rsvp_2026_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "dec_rsvp_filter_complete", {
        tool_slug: "december-social-fatigue-rsvp-filter",
        result_band: band,
        locale: state.lang
      });
    }
  }

  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    AXES.forEach(function (ax) {
      var row = document.createElement('div');
      row.className = 'axis-row';
      var head = document.createElement('div');
      head.className = 'axis-head';
      var lbl = document.createElement('label');
      lbl.setAttribute('for', 'ax-' + ax.id);
      var lk = locKey(); lbl.textContent = ax[lk] || ax.en;
      var val = document.createElement('span');
      val.className = 'axis-val';
      val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl);
      head.appendChild(val);

      var inp = document.createElement('input');
      inp.type = 'range';
      inp.min = '1';
      inp.max = '5';
      inp.value = String(state.vals[ax.id]);
      inp.id = 'ax-' + ax.id;
      inp.className = 'axis-range';
      inp.addEventListener('input', function () {
        state.vals[ax.id] = Number(inp.value);
        val.textContent = inp.value + ' / 5';
        saveLocal();
      });
      row.appendChild(head);
      row.appendChild(inp);
      wrap.appendChild(row);
    });
  }

  function compute() {
    var sum = 0;
    AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 38 ? 'low' : pct < 70 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }

  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute();
    var lk = locKey();

    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;

    var nb = document.getElementById('noteBox');
    var no = document.getElementById('noteOut');
    if (state.note) {
      no.textContent = state.note;
      nb.hidden = false;
    } else {
      no.textContent = '';
      nb.hidden = true;
    }

    var ul = document.getElementById('actionList');
    ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });

    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(res.band);
  }

  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {}
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals);
      if (typeof p.note === 'string') state.note = p.note;
    } catch (_) {}
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (!val) return;
      if (el.tagName === 'META') el.setAttribute('content', val);
      else el.textContent = val;
    });
    var back = document.getElementById('backLink');
    if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    buildAxes();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
  }

  function showToast(msg) {
    var toast = document.getElementById('statusToast');
    if (toast) toast.textContent = msg;
  }

  function init() {
    state.lang = detectLang();
    loadLocal();
    var select = document.getElementById('langSelect');
    if (select) {
      select.value = state.lang;
      select.addEventListener('change', function () {
        state.lang = select.value;
        var u = new URL(window.location.href);
        u.searchParams.set('lang', state.lang);
        window.history.replaceState({}, '', u.toString());
        applyI18n();
      });
    }
    var ni = document.getElementById('noteInput');
    if (ni && state.note) ni.value = state.note;

    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      AXES.forEach(function (a) { state.vals[a.id] = 3; });
      state.note = '';
      if (ni) ni.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true;
      buildAxes();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('scriptOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = "https://dopabrain.com/portal/tools/december-social-fatigue-rsvp-filter.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "december-social-fatigue-rsvp-filter",
        filename: "dopabrain-december-social-fatigue-rsvp-filter-card.png",
        badge: "2026 YEAR-END BOUNDARIES • SOCIAL FATIGUE & RSVP FILTER",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#ec4899",
        accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });

    window.i18n = {
      getLanguage: function () { return state.lang; },
      setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } },
      t: t
    };

    applyI18n();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();