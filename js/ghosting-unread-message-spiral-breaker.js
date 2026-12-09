/* Ghosting, Left-on-Read & Double-Texting 10-Min Spiral Breaker
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Ghosting, Left-on-Read & Double-Texting 10-Min Spiral Breaker | DopaBrain",
    "metaDesc": "Staring at \"Read 3h ago\" and tempted to send a frantic follow-up or passive-aggressive \"?\" text? Break rejection-sensitivity spiraling in 10 minutes and protect your composure locally.",
    "kicker": "MODERN DATING PSYCHOLOGY • GHOSTING & LEFT-ON-READ SPIRAL BREAKER",
    "heroTitle": "Ghosting, Left-on-Read & Double-Texting 10-Min Spiral Breaker",
    "heroLead": "Staring at \"Read 3h ago\" and tempted to send a frantic follow-up or passive-aggressive \"?\" text? Break rejection-sensitivity spiraling in 10 minutes and protect your composure locally.",
    "chip1": "5 Spiral Traps",
    "chip2": "No-Chase Protocol",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR SILENCE-ANXIETY SIGNALS BEFORE DOUBLE-TEXTING (1 = CALM, 5 = SPIRALING)",
    "step1Title": "How intensely is an unanswered message hijacking your focus and self-worth right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One grounded activity I will switch to for the next 30 minutes instead of checking chat (100% local):",
    "ctaBtn": "Break the Left-on-Read Spiral Now",
    "resultBadge": "STEP 2 • YOUR COMPOSED NO-CHASE PROTOCOL",
    "noteTitle": "My 30-Min Attention Anchor",
    "meterLabel": "Emotional Composure",
    "scriptTitle": "High-Self-Respect Stance (Zero \"?\" Texts, Zero Chasing)",
    "stepsTitle": "3 Neuroscience Moves to Calm Ambiguous Rejection Pain",
    "stickyTitle": "Why does being left on read trigger an instant abandonment alarm?",
    "stickySub": "Take the free Attachment Style Test",
    "stickyBtn": "Attachment Style →",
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
    "discText": "This interactive workspace is an educational behavioral-psychology self-reflection tool, not financial advice, clinical diagnosis, or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "읽씹·잠수(고스팅) 불안 & 연속 카톡 10분 차단기 | DopaBrain",
    "metaDesc": "답장 없는 대화창을 새로고침하며 연속 카톡을 보내고 싶은 충동을 10분 만에 끊고 자존감을 지킵니다.",
    "kicker": "연애·관계 심리 · 읽씹·잠수(고스팅) 불안 & 연속 카톡(더블텍스트) 10분 차단기",
    "heroTitle": "읽씹·잠수(고스팅) 불안 & 연속 카톡 10분 차단기",
    "heroLead": "답장 없는 대화창을 새로고침하며 연속 카톡을 보내고 싶은 충동을 10분 만에 끊고 자존감을 지킵니다.",
    "chip1": "5가지 읽씹 불안",
    "chip2": "매달림 차단 프로토콜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 추가 카톡을 보내기 전 내 읽씹 불안 신호 점검 (1 = 담담, 5 = 패닉)",
    "step1Title": "지금 답장 없는 대화창 하나가 내 집중력과 자존감을 얼마나 강하게 흔들고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 채팅창 대신 지금부터 30분간 집중할 나만의 행동 1가지 (100% 로컬):",
    "ctaBtn": "읽씹 불안 루프 끊기",
    "resultBadge": "2단계 • 자존감을 지키는 읽씹·잠수 대응 프로토콜",
    "noteTitle": "나의 30분 주의 전환 행동",
    "meterLabel": "감정 중심 안정도",
    "scriptTitle": "구차한 추궁 없이 중심을 지키는 1문장 원칙",
    "stepsTitle": "모호한 침묵의 고통을 10분 만에 낮추는 3단계",
    "stickyTitle": "읽씹·안읽씹에 왜 즉각적인 버림받음 경보가 울릴까요?",
    "stickySub": "무료 애착유형 테스트 바로가기",
    "stickyBtn": "애착유형 테스트 →",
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
    "discText": "본 인터랙티브 도구는 교육용 행동심리 자기성찰 도구이며 투자 자문, 임상 진단 또는 의학적 치료가 아닙니다.",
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
    "title": "已读不回与“幽灵失联”焦虑 10 分钟止损器 | DopaBrain",
    "heroTitle": "已读不回与“幽灵失联”焦虑 10 分钟止损器",
    "heroLead": "盯着“已读3小时”忍不住连发消息？10 分钟平息被拒焦虑循环，体面守住边界。",
    "metaDesc": "盯着“已读3小时”忍不住连发消息？10 分钟平息被拒焦虑循环，体面守住边界。"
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
    "title": "既読スルー・ゴースティング不安＆追いLINE10分ストッパー | DopaBrain",
    "heroTitle": "既読スルー・ゴースティング不安＆追いLINE10分ストッパー",
    "heroLead": "返信待ちで画面を見続ける不安ループを10分で断ち切り、自尊心を守ります。",
    "metaDesc": "返信待ちで画面を見続ける不安ループを10分で断ち切り、自尊心を守ります。"
  },
  "es": {
    "back": "← Los 200 Laboratorios",
    "skip": "Ir a la herramienta",
    "langLabel": "Idioma:",
    "chip3": "100 % Privado Local",
    "step1Badge": "PASO 1 • EVALÚA TUS SEÑALES ACTUALES (1 = CALMA, 5 = INTENSO)",
    "step1Sub": "Tus respuestas permanecen 100 % privadas en tu navegador local; ningún dato sale de tu dispositivo.",
    "inputLabel": "Opcional: Mi regla personal de calma para hoy (100 % local):",
    "ctaBtn": "Ver mi plan de calma local",
    "resultBadge": "PASO 2 • TU PROTOCOLO CONDUCTUAL DE CALMA",
    "noteTitle": "Mi ancla personal",
    "meterLabel": "Índice de claridad y calma",
    "scriptTitle": "Frase de calma lista para copiar",
    "stepsTitle": "3 pasos prácticos para recuperar el equilibrio",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Nota editorial:",
    "discText": "Herramienta educativa de autorreflexión psicológica; no es asesoramiento financiero ni diagnóstico médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "stickyTitle": "¿Quieres hacer tu chequeo gratuito de 2 minutos?",
    "stickySub": "Sin registro · 100 % local",
    "stickyBtn": "Abrir gratis →",
    "title": "Rompe-Espirales de 10 Min para Ghosting y Visto sin Respuesta | DopaBrain",
    "heroTitle": "Rompe-Espirales de 10 Min para Ghosting y Visto sin Respuesta",
    "heroLead": "Calma la ansiedad por mensajes leídos y evita el doble texto impulsivo localmente.",
    "metaDesc": "Calma la ansiedad por mensajes leídos y evita el doble texto impulsivo localmente."
  },
  "pt": {
    "back": "← Todos os 200 Laboratórios",
    "skip": "Ir para a ferramenta",
    "langLabel": "Idioma:",
    "chip3": "100 % Privado Local",
    "step1Badge": "PASSO 1 • AVALIE SEUS SINAIS ATUAIS (1 = CALMO, 5 = INTENSO)",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador local; nenhum dado pessoal é enviado.",
    "inputLabel": "Opcional: Minha regra pessoal de calma para hoje (100 % local):",
    "ctaBtn": "Gerar meu plano de calma",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO COMPORTAMENTAL",
    "noteTitle": "Minha âncora pessoal",
    "meterLabel": "Índice de clareza e calma",
    "scriptTitle": "Frase pronta para copiar",
    "stepsTitle": "3 passos práticos para retomar o equilíbrio",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial:",
    "discText": "Ferramenta educativa de autorreflexão comportamental; não é aconselhamento financeiro nem diagnóstico médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "stickyTitle": "Quer fazer seu check-up gratuito de 2 minutos?",
    "stickySub": "Sem cadastro · 100 % local",
    "stickyBtn": "Abrir grátis →",
    "title": "Freio de 10 Min para Ghosting, Visualizado e Mensagem Dupla | DopaBrain",
    "heroTitle": "Freio de 10 Min para Ghosting, Visualizado e Mensagem Dupla",
    "heroLead": "Quebre a espiral de ansiedade ao ser deixado no vácuo e proteja sua paz localmente.",
    "metaDesc": "Quebre a espiral de ansiedade ao ser deixado no vácuo e proteja sua paz localmente."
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
    "title": "10-Min-Stopper für Ghosting, „Gelesen“-Angst & Doppel-Texten | DopaBrain",
    "heroTitle": "10-Min-Stopper für Ghosting, „Gelesen“-Angst & Doppel-Texten",
    "heroLead": "Durchbrich die Grübelspirale nach unbeantworteten Nachrichten 100 % privat im Browser.",
    "metaDesc": "Durchbrich die Grübelspirale nach unbeantworteten Nachrichten 100 % privat im Browser."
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
    "title": "Coupe-Spirale 10 Min Ghosting, « Vu » & Double-Texte | DopaBrain",
    "heroTitle": "Coupe-Spirale 10 Min Ghosting, « Vu » & Double-Texte",
    "heroLead": "Calmez l’angoisse d’un message laissé en vu sans envoyer de relance impulsive.",
    "metaDesc": "Calmez l’angoisse d’un message laissé en vu sans envoyer de relance impulsive."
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
    "title": "10-минутный стоппер тревоги от гостинга и «прочитано» | DopaBrain",
    "heroTitle": "10-минутный стоппер тревоги от гостинга и «прочитано»",
    "heroLead": "Остановите навязчивое обновление чата и импульсивные повторные сообщения локально.",
    "metaDesc": "Остановите навязчивое обновление чата и импульсивные повторные сообщения локально."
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
    "title": "गोस्टिंग और लेफ्ट-ऑन-रीड 10-मिनट स्पाइरल ब्रेकर | DopaBrain",
    "heroTitle": "गोस्टिंग और लेफ्ट-ऑन-रीड 10-मिनट स्पाइरल ब्रेकर",
    "heroLead": "मैसेज सीन होकर रिप्लाई न आने की बेचैनी और डबल-टेक्स्टिंग आवेग को 10 मिनट में शांत करें।",
    "metaDesc": "मैसेज सीन होकर रिप्लाई न आने की बेचैनी और डबल-टेक्स्टिंग आवेग को 10 मिनट में शांत करें।"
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
    "title": "Pemutus Spiral 10 Menit Ghosting & Cuma Di-Read | DopaBrain",
    "heroTitle": "Pemutus Spiral 10 Menit Ghosting & Cuma Di-Read",
    "heroLead": "Redakan cemas saat chat di-read saja dan hentikan impuls double-text secara lokal.",
    "metaDesc": "Redakan cemas saat chat di-read saja dan hentikan impuls double-text secara lokal."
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
    "title": "Ghosting ve Görüldü Kaygısı 10 Dk Döngü Kırıcı | DopaBrain",
    "heroTitle": "Ghosting ve Görüldü Kaygısı 10 Dk Döngü Kırıcı",
    "heroLead": "Görüldü atılıp cevap gelmediğinde panikle üst üste mesaj atma dürtüsünü 10 dakikada durdurun.",
    "metaDesc": "Görüldü atılıp cevap gelmediğinde panikle üst üste mesaj atma dürtüsünü 10 dakikada durdurun."
  }
};
  var AXES = [
    {
      "id": "chat_refresh",
      "en": "Chat-App Refreshing — Reopening the thread every 5 minutes to check typing/online status",
      "ko": "대화창 반복 새로고침 — 5분마다 들어갔다 나오며 읽음 표시나 프로필 변화를 확인함",
      "zh": "高频刷新聊天框 — 每 5 分钟点开一次看有没有已读或正在输入",
      "ja": "トーク画面の反復更新 — 5分おきに既読やオンライン状態を確認してしまう",
      "es": "Refrescar el chat — Reabrir la conversación cada 5 minutos para ver si escribe o está en línea",
      "pt": "Atualizar o chat — Reabrir a conversa a cada 5 minutos para checar \"digitando\" ou online",
      "de": "Chat-Dauerrefresh — Alle 5 Minuten prüfen, ob jemand tippt oder online ist",
      "fr": "Actualisation compulsive — Rouvrir le chat toutes les 5 min pour voir le statut"
    },
    {
      "id": "catastrophic_story",
      "en": "Self-Blame Storymaking — Re-reading your last message 10 times hunting for a tiny \"mistake\"",
      "ko": "자기검열 스토리 — 내가 보낸 마지막 문장을 10번씩 다시 읽으며 잘못한 걸 찾음",
      "zh": "自我审查脑补 — 把最后发出的那句话反复重读 10 遍找自己的错",
      "ja": "自己検閲ストーリー — 最後に送った文を10回読み返してミスを探してしまう",
      "es": "Autoculpa imaginaria — Releer tu último mensaje 10 veces buscando un pequeño \"error\"",
      "pt": "História de autoculpa — Reler sua última mensagem 10 vezes procurando um \"erro\" mínimo",
      "de": "Selbstvorwurf-Kopfkino — Die letzte Nachricht 10x lesen und Fehler suchen",
      "fr": "Auto-culpabilisation — Relire votre dernier message 10 fois en cherchant une faute"
    },
    {
      "id": "double_text_itch",
      "en": "Frantic Double-Text Urge — Wanting to send \"?\", \"Did I say something wrong?\", or a test meme",
      "ko": "연속 카톡 충동 — \"바빠?\", \"내가 뭐 실수했어?\", 물음표 하나를 보내고 싶어 손이 근질거림",
      "zh": "连发追问冲动 — 手指痒到想发“？”、“在忙吗”或试探表情包",
      "ja": "追いLINE衝動 — 「？」「忙しい？」と確認メッセージを送りたくなる",
      "es": "Urgencia de doble mensaje — Ganas de enviar \"?\", \"¿dije algo mal?\" o un meme de prueba",
      "pt": "Impulso de mensagem dupla — Vontade de mandar \"?\", \"falei algo errado?\" ou um meme teste",
      "de": "Doppel-Text-Drang — Panisch „?“ oder „Habe ich etwas falsch gemacht?“ schreiben wollen",
      "fr": "Envie de double-texte — Vouloir envoyer « ? » ou « Tu es fâché ? » sous stress"
    },
    {
      "id": "physical_drop",
      "en": "Stomach-Drop Rejection Pain — Feeling a heavy chest or nausea from social-pain activation",
      "ko": "신체적 거절 통증 — 사회적 거절 회로가 켜져 명치가 묵직하고 손에 일이 안 잡힘",
      "zh": "胃部下坠的被拒痛感 — 胸口发沉、注意力涣散难以工作",
      "ja": "身体的な拒絶痛 — 胸が重くなり仕事や日常が手につかない",
      "es": "Nudo en el estómago por rechazo — Opresión en el pecho o náuseas por dolor social",
      "pt": "Aperto no estômago por rejeição — Peso no peito ou enjoo pela dor da rejeição social",
      "de": "Körperlicher Ablehnungsschmerz — Schwerer Magen oder Druck in der Brust",
      "fr": "Douleur physique du rejet — Estomac noué et incapacité à se concentrer"
    },
    {
      "id": "worth_collapse",
      "en": "Self-Worth Collapse — Treating one person’s communication style as a verdict on your value",
      "ko": "자존감 흔들림 — 상대의 미성숙한 침묵을 \"내가 부족해서\"라는 결론으로 연결함",
      "zh": "自我价值崩塌 — 把对方不成熟的沉默等同于“我不够好”",
      "ja": "自尊心の揺らぎ — 相手の未熟な沈黙を自分の価値不足と結びつけてしまう",
      "es": "Derrumbe de autoestima — Tomar la forma de comunicarse de alguien como veredicto sobre tu valor",
      "pt": "Colapso de autovalor — Tratar o estilo de comunicação de alguém como veredito sobre seu valor",
      "de": "Selbstwert-Knick — Das Schweigen eines anderen als Urteil über deinen Wert sehen",
      "fr": "Chute d’estime — Confondre le silence maladroit de l’autre avec votre valeur"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Acute Rejection Alarm — Mute the Thread & Do NOT Double-Text Today",
      "enD": "Eisenberger’s neuroimaging studies show social exclusion lights up the same dorsal anterior cingulate cortex as physical pain. A frantic double-text never buys genuine respect—silence gives you the cleanest truth.",
      "enS": "\"Silence is communication. Someone’s inability to communicate clearly reflects their capacity—never my worth.\"",
      "enL": [
        "Mute the chat notifications and hide the thread for 48 hours.",
        "Zero follow-up \"?\" or \"Are you mad?\" texts—let their behavior speak clearly.",
        "Move your body for 10 minutes or call a grounded friend to discharge cortisol."
      ],
      "koT": "급성 거절 경보 — 지금 대화방 알림을 끄고 오늘 절대 추가 연락하지 마세요",
      "koD": "아이젠버거 교수의 뇌영상 연구에 따르면 사회적 배제와 잠수는 실제 신체 통증과 같은 뇌 영역을 자극합니다. 불안해서 보내는 추가 카톡은 진심을 만들지 못합니다. 침묵은 가장 확실한 답입니다.",
      "koS": "\"답장 없는 침묵 자체가 이미 충분히 명확한 의사표현이다. 상대의 미숙한 소통 방식은 상대의 한계이지, 내 가치의 크기가 아니다.\"",
      "koL": [
        "지금 대화방 알림을 끄고 48시간 동안 채팅 목록에서 숨겨 두세요.",
        "\"?\", \"화났어?\" 같은 확인 카톡을 보내지 말고 상대의 행동을 그대로 두세요.",
        "10분간 몸을 움직이거나 편안한 친구와 통화해 코르티솔을 배출하세요."
      ],
      "zhT": "急性被拒警报 — 立刻静音该对话，今天绝不连发追问",
      "zhD": "艾森伯格的 fMRI 研究证明：模糊的社交冷落会点亮与身体疼痛相同的脑区。焦虑追问换不来真心尊重——沉默本身就是最清晰的答案。",
      "zhS": "“沉默本身就是一种明确的沟通。对方不愿清晰回应反映的是他的能力，绝不是我的价值。”",
      "zhL": [
        "把该聊天窗口静音并折叠隐藏 48 小时。",
        "绝不发“？”或“你生气了吗”——让对方的行为自己说话。",
        "起身活动 10 分钟或给靠谱朋友打个电话排解皮质醇。"
      ],
      "jaT": "急性の拒絶アラーム — トークをミュートし今日は絶対に追いLINEしないでください",
      "jaD": "アイゼンバーガーのfMRI研究では、社会的排除は身体の痛みと同じ脳領域を刺激します。不安からの連投は誠意を生みません。",
      "jaS": "「返事がない沈黙そのものが明確な答え。相手の未熟な対応は相手の限界であり、私の価値ではない。」",
      "jaL": [
        "今すぐトーク通知をオフにし48時間一覧から非表示にします。",
        "「？」「怒ってる？」などの確認メッセージは送らずそのまま置きましょう。",
        "10分体を動かすか安心できる友人と話してストレスホルモンを流しましょう。"
      ],
      "esT": "Alarma aguda de rechazo — Silencia el chat y NO envíes doble mensaje hoy",
      "esD": "Estudios de neuroimagen de Eisenberger muestran que la exclusión social activa las mismas zonas que el dolor físico. Un doble mensaje ansioso no compra respeto; el silencio te da la verdad más limpia.",
      "esS": "\"El silencio también comunica. La incapacidad de alguien para hablar claro refleja su capacidad, nunca mi valor.\"",
      "esL": [
        "Silencia las notificaciones del chat y oculta la conversación 48 horas.",
        "Cero mensajes de seguimiento tipo \"?\" o \"¿estás molesto?\"; deja que su conducta hable.",
        "Mueve el cuerpo 10 minutos o llama a una amistad centrada para liberar cortisol."
      ],
      "ptT": "Alarme agudo de rejeição — Silencie a conversa e NÃO mande outra mensagem hoje",
      "ptD": "Estudos de neuroimagem de Eisenberger mostram que a exclusão social acende as mesmas áreas da dor física. Mensagem dupla ansiosa nunca compra respeito — o silêncio mostra a verdade.",
      "ptS": "\"O silêncio também é comunicação. A incapacidade de alguém se comunicar claramente reflete a capacidade dela — nunca o meu valor.\"",
      "ptL": [
        "Silencie as notificações do chat e oculte a conversa por 48 horas.",
        "Zero mensagens de \"?\" ou \"ficou bravo?\"; deixe a atitude da pessoa falar.",
        "Mexa o corpo por 10 minutos ou ligue para uma amizade firme para descarregar cortisol."
      ],
      "deT": "Akuter Ablehnungs-Alarm — Chat stummschalten & heute KEIN Doppel-Text",
      "deD": "Eisenbergers fMRI-Forschung zeigt: Soziale Ausgrenzung aktiviert das körperliche Schmerzzentrum. Panisches Nachhaken erzeugt keinen Respekt – Schweigen ist bereits Antwort genug.",
      "deS": "„Schweigen ist eine Antwort. Unklare Kommunikation zeigt die Kapazität des anderen – niemals meinen Wert.“",
      "deL": [
        "Schalte den Chat stumm und archiviere ihn für 48 Stunden.",
        "Kein „?“ oder „Alles gut?“ schicken – lass Taten sprechen.",
        "Bewege dich 10 Minuten oder rufe einen guten Freund an, um Cortisol abzubauen."
      ],
      "frT": "Alarme de rejet aiguë — Mettez le fil en sourdine et ZÉRO double-texte",
      "frD": "Les études IRMf d’Eisenberger montrent que l’exclusion sociale active la douleur physique. Relancer sous angoisse ne crée pas de respect : le silence parle déjà.",
      "frS": "« Le silence est une réponse. L’incapacité de l’autre à communiquer reflète ses limites, jamais ma valeur. »",
      "frL": [
        "Mettez la conversation en sourdine et archivez-la 48 heures.",
        "Zéro « ? » ou « J’ai dit un truc de mal ? » — laissez ses actes parler.",
        "Bougez 10 minutes ou appelez un ami sûr pour faire retomber le cortisol."
      ]
    },
    "mid": {
      "enT": "Ambiguous Waiting Zone — Reclaim Your Afternoon & Let 48 Hours Decide",
      "enD": "People do get genuinely swamped for a few hours, yet staring at the screen turns neutral time into torture.",
      "enS": "\"My life does not pause while I wait for a notification.\"",
      "enL": [
        "Set a phone timer for 3 hours and do zero chat checks until it rings.",
        "Invest the next hour in a real task or hobby you enjoy.",
        "If 72+ hours pass with no explanation, take the signal cleanly and move forward."
      ],
      "koT": "애매한 대기 구간 — 내 오후 시간을 되찾고 48시간 뒤 판단하세요",
      "koD": "진짜 바쁜 몇 시간일 수도 있지만, 화면만 쳐다보고 있으면 평범한 시간도 고문으로 변합니다.",
      "koS": "\"누군가의 알림 하나를 기다리느라 내 소중한 하루를 일시정지하지 않는다.\"",
      "koL": [
        "3시간 타이머를 맞추고 그전까지 메신저 앱을 열지 마세요.",
        "지금 1시간을 내가 좋아하는 취미나 밀린 일에 온전히 쓰세요.",
        "72시간 이상 아무 설명 없이 침묵한다면 미련 없이 신호를 받아들이세요."
      ],
      "zhT": "模糊等待区间 — 夺回今天下午的时间，让 48 小时自然给答案",
      "zhD": "对方可能真的在忙，但死盯屏幕会把普通几小时变成煎熬。",
      "zhS": "“我的生活不会因为等待一条弹窗通知而按下暂停键。”",
      "zhL": [
        "定一个 3 小时倒计时，期间绝不点开聊天软件。",
        "把接下来 1 小时投入自己喜欢的事或正事。",
        "若超过 72 小时无任何解释，干脆利落地收下信号继续前行。"
      ],
      "jaT": "曖昧な待機ゾーン — 午後の時間を取り戻し48時間後に判断しましょう",
      "jaD": "本当に忙しい数時間かもしれませんが、画面を見続けると普通の時間が苦痛に変わります。",
      "jaS": "「誰かの通知1つを待つために、自分の大切な一日を止めない。」",
      "jaL": [
        "3時間タイマーをセットし、鳴るまでチャットアプリを開かないようにします。",
        "今の1時間を自分の好きな趣味や作業に集中しましょう。",
        "72時間以上説明なく沈黙が続くなら、潔くサインを受け取って前へ進みましょう。"
      ],
      "esT": "Zona de espera ambigua — Recupera tu tarde y deja que 48 horas decidan",
      "esD": "A veces la gente de verdad se satura unas horas, pero mirar la pantalla convierte tiempo neutral en tortura.",
      "esS": "\"Mi vida no se detiene mientras espero una notificación.\"",
      "esL": [
        "Pon un temporizador de 3 horas y no mires el chat hasta que suene.",
        "Invierte la próxima hora en una tarea real o actividad que disfrutes.",
        "Si pasan 72+ horas sin explicación, toma esa señal con dignidad y sigue adelante."
      ],
      "ptT": "Zona de espera ambígua — Retome sua tarde e deixe 48 horas decidirem",
      "ptD": "Às vezes alguém realmente se atola por horas, mas encarar a tela transforma tempo neutro em tortura.",
      "ptS": "\"Minha vida não pausa enquanto espero uma notificação.\"",
      "ptL": [
        "Coloque um timer de 3 horas e não olhe o chat até tocar.",
        "Invista a próxima hora em algo real ou um hobby que você goste.",
        "Se passarem 72+ horas sem explicação, aceite o sinal com dignidade e siga em frente."
      ],
      "deT": "Wartezone — Hol dir deinen Nachmittag zurück & lass 48h entscheiden",
      "deD": "Manchmal steckt echter Alltagsstress dahinter, doch Starren aufs Display macht jede Stunde zur Qual.",
      "deS": "„Mein Leben pausiert nicht, während ich auf eine Nachricht warte.“",
      "deL": [
        "Stelle einen 3-Stunden-Timer und öffne den Chat bis dahin nicht.",
        "Nutze die nächste Stunde für etwas, das dir wirklich Spaß macht.",
        "Nach 72h ohne Erklärung das Signal klar annehmen und weitergehen."
      ],
      "frT": "Zone d’attente — Reprenez votre après-midi et laissez 48h décider",
      "frD": "Quelqu’un peut être réellement occupé quelques heures, mais fixer l’écran transforme l’attente en torture.",
      "frS": "« Ma vie ne se met pas en pause en attendant une notification. »",
      "frL": [
        "Lancez un minuteur de 3 heures sans ouvrir la messagerie.",
        "Consacrez l’heure qui vient à une vraie activité plaisante.",
        "Passé 72h sans nouvelle, prenez le signal clairement et avancez."
      ]
    },
    "high": {
      "enT": "Grounded Self-Respect — Unbothered by Text Timestamps",
      "enD": "You treat texting as a convenient channel rather than an emotional lifeline. That calm energy is magnetic.",
      "enS": "\"The right people make communication feel easy, not like a guessing game.\"",
      "enL": [
        "Keep enjoying your full offline schedule.",
        "Notice how good secure pacing feels.",
        "Invest energy reciprocally where warmth is mutual."
      ],
      "koT": "단단한 자존감 — 답장 속도에 흔들리지 않는 여유",
      "koD": "카톡을 감정 생명줄이 아닌 편한 소통 수단으로 대하고 있습니다. 이 여유가 건강한 관계를 끌어당깁니다.",
      "koS": "\"나와 맞는 사람은 소통을 눈치게임이 아닌 편안한 대화로 만든다.\"",
      "koL": [
        "내 일상의 리듬과 즐거움을 계속 중심에 두세요.",
        "안정적인 속도감이 주는 편안함을 기억하세요.",
        "따뜻함이 상호적으로 오가는 관계에 에너지를 집중하세요."
      ],
      "zhT": "笃定自重 — 不被回复速度牵着鼻子走",
      "zhD": "你把聊天软件当成沟通工具而非情绪生命线，这种松弛感极具吸引力。",
      "zhS": "“对的人会让沟通轻松自然，而不是像解谜考试。”",
      "zhL": [
        "继续享受充实的线下日常。",
        "记住稳定沟通带来的舒适体验。",
        "把精力优先投入双向温暖的关系。"
      ],
      "jaT": "ぶれない自尊心 — 返信速度に振り回されない余裕",
      "jaD": "メッセージを感情の命綱ではなく便利な連絡手段として扱えています。",
      "jaS": "「相性の良い相手との連絡は、駆け引きではなく心地よい会話になる。」",
      "jaL": [
        "充実したオフラインの予定を引き続き楽しんでください。",
        "穏やかなペースの心地よさを覚えておきましょう。",
        "温かさが相互に通う関係へエネルギーを注ぎましょう。"
      ],
      "esT": "Autorrespeto en calma — Sin dejarte alterar por horas de lectura",
      "esD": "Tratas los mensajes como un canal práctico y no como tu sostén emocional. Esa calma atrae.",
      "esS": "\"Las personas correctas hacen la comunicación sencilla, no una adivinanza.\"",
      "esL": [
        "Sigue disfrutando tu agenda llena fuera de línea.",
        "Nota lo bien que se siente un ritmo seguro.",
        "Invierte energía donde la calidez sea recíproca."
      ],
      "ptT": "Autorrespeito firme — Sem abalo por horários de visualização",
      "ptD": "Você trata mensagens como canal prático e não como linha de vida emocional. Essa calma é magnética.",
      "ptS": "\"As pessoas certas tornam a comunicação leve, não um jogo de adivinhação.\"",
      "ptL": [
        "Continue aproveitando sua agenda cheia fora das telas.",
        "Perceba como um ritmo seguro faz bem.",
        "Invista energia onde houver reciprocidade e afeto."
      ],
      "deT": "Geerdeter Selbstrespekt — Gelassen bei Antwortzeiten",
      "deD": "Du nutzt Chats als praktisches Werkzeug statt als emotionalen Lebensretter.",
      "deS": "„Mit den richtigen Menschen fühlt sich Kommunikation leicht an.“",
      "deL": [
        "Genieße weiter deinen vollen Offline-Alltag.",
        "Schätze das gute Gefühl entspannter Gegenseitigkeit.",
        "Investiere Energie dorthin, wo Wärme zurückkommt."
      ],
      "frT": "Respect de soi solide — Serein face aux délais de réponse",
      "frD": "Vous traitez les messages comme un outil pratique et non une bouée émotionnelle.",
      "frS": "« Avec les bonnes personnes, communiquer est fluide et simple. »",
      "frL": [
        "Continuez à savourer un quotidien riche hors écran.",
        "Appréciez ce rythme apaisé.",
        "Investissez votre énergie là où la chaleur est réciproque."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_ghosting_spiral_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }
  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || ''; }
  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "ghosting_spiral_complete", { tool_slug: "ghosting-unread-message-spiral-breaker", result_band: band, locale: state.lang });
    }
  }
  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    AXES.forEach(function (ax) {
      var row = document.createElement('div'); row.className = 'axis-row';
      var head = document.createElement('div'); head.className = 'axis-head';
      var lbl = document.createElement('label'); lbl.setAttribute('for', 'ax-' + ax.id);
      var lk = locKey(); lbl.textContent = ax[lk] || ax.en;
      var val = document.createElement('span'); val.className = 'axis-val'; val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl); head.appendChild(val);
      var inp = document.createElement('input');
      inp.type = 'range'; inp.min = '1'; inp.max = '5'; inp.value = String(state.vals[ax.id]);
      inp.id = 'ax-' + ax.id; inp.className = 'axis-range';
      inp.addEventListener('input', function () { state.vals[ax.id] = Number(inp.value); val.textContent = inp.value + ' / 5'; saveLocal(); });
      row.appendChild(head); row.appendChild(inp); wrap.appendChild(row);
    });
  }
  function compute() {
    var sum = 0; AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 38 ? 'low' : pct < 70 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }
  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'), no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(res.band);
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {} }
  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return;
      var p = JSON.parse(raw);
      if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals);
      if (typeof p.note === 'string') state.note = p.note;
    } catch (_) {}
  }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n')); if (!val) return;
      if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val;
    });
    var back = document.getElementById('backLink');
    if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    buildAxes();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) {
      select.value = state.lang;
      select.addEventListener('change', function () {
        state.lang = select.value;
        var u = new URL(window.location.href); u.searchParams.set('lang', state.lang);
        window.history.replaceState({}, '', u.toString()); applyI18n();
      });
    }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true; buildAxes();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('scriptOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = "https://dopabrain.com/portal/tools/ghosting-unread-message-spiral-breaker.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "ghosting-unread-message-spiral-breaker", filename: "dopabrain-ghosting-unread-message-spiral-breaker-card.png",
        badge: "MODERN DATING PSYCHOLOGY • GHOSTING & LEFT-ON-READ SPIRAL BREAKER", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#a855f7", accent2: "#38bdf8"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();