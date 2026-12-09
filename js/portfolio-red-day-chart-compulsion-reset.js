/* Portfolio Red-Day Anxiety & Chart-Checking Compulsion Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Portfolio Red-Day Anxiety & Chart-Checking Compulsion Reset | DopaBrain",
    "metaDesc": "Checked your crypto or stock app 40 times today staring at red numbers? Understand Myopic Loss Aversion and install a calm 2-window check-in boundary locally.",
    "kicker": "BEHAVIORAL FINANCE CALM • RED-DAY & CHART-CHECKING DETOX",
    "heroTitle": "Portfolio Red-Day Anxiety & Chart-Checking Compulsion Reset",
    "heroLead": "Checked your crypto or stock app 40 times today staring at red numbers? Understand Myopic Loss Aversion and install a calm 2-window check-in boundary locally.",
    "chip1": "5 Chart Loops",
    "chip2": "2-Window Check Rule",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR PORTFOLIO-CHECKING COMPULSION (1 = DETACHED, 5 = OBSESSIVE)",
    "step1Title": "How much is live portfolio tracking hijacking your mood and sleep today?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My two fixed daily market-check times (and zero checks outside them) (100% local):",
    "ctaBtn": "Build My Chart-Calm Boundary",
    "resultBadge": "STEP 2 • YOUR MYOPIC LOSS AVERSION RESET PROTOCOL",
    "noteTitle": "My 2-Window Check Schedule",
    "meterLabel": "Market Detachment & Peace Index",
    "scriptTitle": "Research-Backed Reframe (Checking Less = Less Pain)",
    "stepsTitle": "3 Moves to Reclaim Your Mood on Volatile Red Days",
    "stickyTitle": "Feeling market tension in your shoulders, stomach, or sleep?",
    "stickySub": "Take the free 2-Min Stress Check",
    "stickyBtn": "Stress Check →",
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
    "title": "하락장 파란불 불안 & 40회 차트 새로고침 중독 리셋 | DopaBrain",
    "metaDesc": "하루 수십 번 증권·코인 앱을 여는 근시안적 손실 회피 강박을 점검하고 하루 2회 확인 경계를 만듭니다.",
    "kicker": "투자 심리 회복 · 하락장 파란불 불안 & 40회 차트 새로고침 중독 리셋",
    "heroTitle": "하락장 파란불 불안 & 40회 차트 새로고침 중독 리셋",
    "heroLead": "하루 수십 번 증권·코인 앱을 여는 근시안적 손실 회피 강박을 점검하고 하루 2회 확인 경계를 만듭니다.",
    "chip1": "5가지 차트 강박",
    "chip2": "하루 2회 확인 규칙",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 시세·차트 확인 강박 신호 점검 (1 = 여유, 5 = 강박적)",
    "step1Title": "실시간 수익률과 차트 확인이 오늘 기분·업무·수면을 얼마나 흔들고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 하루 딱 2번만 시세를 확인할 고정 시간 (그 외 앱 열기 금지, 100% 로컬):",
    "ctaBtn": "내 차트 강박 해제 플랜 보기",
    "resultBadge": "2단계 • 근시안적 손실 회피(Myopic Loss Aversion) 해제 프로토콜",
    "noteTitle": "내 시세 확인 고정 시간",
    "meterLabel": "투자 평정심 지수",
    "scriptTitle": "차트를 덜 볼수록 심리적 고통이 줄어드는 행동경제학 1문장",
    "stepsTitle": "변동성 큰 하락장에서도 일상을 지키는 3단계 습관",
    "stickyTitle": "하락장 긴장이 수면과 일상 컨디션까지 무너뜨리고 있나요?",
    "stickySub": "무료 2분 스트레스 체크 바로가기",
    "stickyBtn": "스트레스 체크 →",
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
    "title": "下跌日焦虑与高频盯盘强迫症重置器 | DopaBrain",
    "heroTitle": "下跌日焦虑与高频盯盘强迫症重置器",
    "heroLead": "一天刷新行情40次？用短视损失厌恶心理学建立每日两次冷静查看边界。",
    "metaDesc": "一天刷新行情40次？用短视损失厌恶心理学建立每日两次冷静查看边界。"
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
    "title": "下落相場の不安＆チャート見すぎ強迫リセット | DopaBrain",
    "heroTitle": "下落相場の不安＆チャート見すぎ強迫リセット",
    "heroLead": "1日40回も資産アプリを開いて消耗していませんか？近視眼的損失回避を整える1日2回ルールを設計。",
    "metaDesc": "1日40回も資産アプリを開いて消耗していませんか？近視眼的損失回避を整える1日2回ルールを設計。"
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
    "title": "Reset de Ansiedad en Días Rojos y Obsesión por Gráficos | DopaBrain",
    "heroTitle": "Reset de Ansiedad en Días Rojos y Obsesión por Gráficos",
    "heroLead": "¿Revisas tu cartera 40 veces al día? Rompe la aversión miope a la pérdida con 2 ventanas fijas.",
    "metaDesc": "¿Revisas tu cartera 40 veces al día? Rompe la aversión miope a la pérdida con 2 ventanas fijas."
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
    "title": "Reset de Ansiedade em Dias Vermelhos e Vício em Gráficos | DopaBrain",
    "heroTitle": "Reset de Ansiedade em Dias Vermelhos e Vício em Gráficos",
    "heroLead": "Olhou o gráfico 40 vezes hoje? Quebre a aversão míope à perda com 2 janelas fixas locais.",
    "metaDesc": "Olhou o gráfico 40 vezes hoje? Quebre a aversão míope à perda com 2 janelas fixas locais."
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
    "title": "Roter-Tag-Börsenangst & Chart-Checking-Detox | DopaBrain",
    "heroTitle": "Roter-Tag-Börsenangst & Chart-Checking-Detox",
    "heroLead": "Heute 40-mal ins Depot geschaut? Durchbrich myopische Verlustaversion lokal mit der 2-Zeitfenster-Regel.",
    "metaDesc": "Heute 40-mal ins Depot geschaut? Durchbrich myopische Verlustaversion lokal mit der 2-Zeitfenster-Regel."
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
    "title": "Reset Anxiété Journée Rouge & Obsession des Graphiques | DopaBrain",
    "heroTitle": "Reset Anxiété Journée Rouge & Obsession des Graphiques",
    "heroLead": "Vous vérifiez votre portefeuille 40 fois par jour ? Installez un cadre calme de 2 créneaux fixes.",
    "metaDesc": "Vous vérifiez votre portefeuille 40 fois par jour ? Installez un cadre calme de 2 créneaux fixes."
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
    "title": "Снятие тревоги в «красный день» и зависимости от графиков | DopaBrain",
    "heroTitle": "Снятие тревоги в «красный день» и зависимости от графиков",
    "heroLead": "Открываете котировки 40 раз в день? Установите спокойное правило 2 проверок в сутки.",
    "metaDesc": "Открываете котировки 40 раз в день? Установите спокойное правило 2 проверок в сутки."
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
    "title": "पोर्टफोलियो रेड-डे चिंता और चार्ट-चेकिंग रीसेट | DopaBrain",
    "heroTitle": "पोर्टफोलियो रेड-डे चिंता और चार्ट-चेकिंग रीसेट",
    "heroLead": "दिन में 40 बार चार्ट देखने की आदत छोड़ें और 2 फिक्स्ड चेक विंडो लोकल सेट करें।",
    "metaDesc": "दिन में 40 बार चार्ट देखने की आदत छोड़ें और 2 फिक्स्ड चेक विंडो लोकल सेट करें।"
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
    "title": "Reset Cemas Hari Merah & Kebiasaan Cek Grafik 40x | DopaBrain",
    "heroTitle": "Reset Cemas Hari Merah & Kebiasaan Cek Grafik 40x",
    "heroLead": "Bolak-balik buka aplikasi aset hari ini? Terapkan batas cek 2 waktu tetap secara lokal.",
    "metaDesc": "Bolak-balik buka aplikasi aset hari ini? Terapkan batas cek 2 waktu tetap secara lokal."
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
    "title": "Kırmızı Gün Portföy Kaygısı ve Grafik Kontrolü Detoksu | DopaBrain",
    "heroTitle": "Kırmızı Gün Portföy Kaygısı ve Grafik Kontrolü Detoksu",
    "heroLead": "Günde 40 kez grafik kontrol etmeyi bırakın; günde 2 sabit kontrol penceresi oluşturun.",
    "metaDesc": "Günde 40 kez grafik kontrol etmeyi bırakın; günde 2 sabit kontrol penceresi oluşturun."
  }
};
  var AXES = [
    {
      "id": "refresh_reflex",
      "en": "40x Refresh Reflex — Unlocking brokerage/crypto apps between tasks without even noticing",
      "ko": "무의식적 새로고침 — 일하다가·신호 대기마다 반사적으로 증권·코인 앱을 켬",
      "zh": "肌肉记忆式刷新 — 每天无意识点开行情 App 超过 15～40 次",
      "ja": "反射的リフレッシュ — 1日15〜40回以上無意識に相場アプリを開いてしまう",
      "es": "Reflejo de refrescar 40x — Abrir apps de bróker/cripto entre tareas sin siquiera notarlo",
      "pt": "Reflexo de atualizar 40x — Abrir apps de corretora/cripto entre tarefas sem nem perceber",
      "de": "Reflexartiges Aktualisieren — Kurs-App 15–40x täglich automatisch öffnen",
      "fr": "Réflexe d’actualisation — Ouvrir l’app bourse/crypto 15 à 40 fois par jour"
    },
    {
      "id": "mood_tethered",
      "en": "P&L Mood Tether — Daily happiness rising and crashing strictly with unrealized percentage swings",
      "ko": "수익률 기분 종속 — 미실현 손익 색깔에 따라 하루 기분과 대인관계가 완전히 흔들림",
      "zh": "情绪绑定红绿涨跌 — 当天红绿直接决定对家人朋友和工作的耐心",
      "ja": "損益と気分の直結 — 相場の赤緑でその日の機嫌や集中力が左右される",
      "es": "Ánimo atado al P&L — Tu bienestar diario sube y se desploma solo por porcentajes no realizados",
      "pt": "Humor preso ao P&L — Seu humor diário sobe e despenca apenas conforme oscilações não realizadas",
      "de": "Stimmung am Depot gekoppelt — Rote Zahlen verderben den ganzen Tag",
      "fr": "Humeur liée au portefeuille — Le rouge ou le vert dicte toute votre journée"
    },
    {
      "id": "bedtime_candles",
      "en": "Midnight Candle Watching — Checking global/crypto prices in bed and wrecking deep sleep",
      "ko": "침대 속 심야 시세 확인 — 밤에 미국장·코인 시세를 보다 수면 리듬이 망가짐",
      "zh": "睡前与醒后第一眼盯盘 — 刚睁眼或关灯前先看 24 小时盘面",
      "ja": "寝起き・就寝前の盤面チェック — 朝一番や消灯前にチャートを見てしまう",
      "es": "Velas a medianoche — Revisar precios globales/cripto en la cama y arruinar el sueño profundo",
      "pt": "Velas de meia-noite — Checar preços globais/cripto na cama e destruir o sono profundo",
      "de": "Kerzen im Bett — Direkt beim Aufwachen oder vor dem Einschlafen Kurse checken",
      "fr": "Graphiques au lit — Vérifier les cours dès le réveil ou avant de dormir"
    },
    {
      "id": "doomsday_threads",
      "en": "Crash-Thread Spiraling — Reading panicked comment sections that amplify fear 10x",
      "ko": "종목토론방·공포글 탐색 — 하락장마다 공포 댓글을 읽으며 불안을 10배 키움",
      "zh": "暴跌恐慌信息流 — 越跌越刷末日崩盘分析贴停不下来",
      "ja": "暴落不安スレ巡回 — 下落するほど悲観ニュースを読み漁ってしまう",
      "es": "Espiral en hilos de pánico — Leer comentarios alarmistas que multiplican el miedo por 10",
      "pt": "Espiral em tópicos de pânico — Ler comentários desesperados que multiplicam o medo por 10",
      "de": "Weltuntergangs-Threads — Bei roten Tagen endlos Panik-Kommentare lesen",
      "fr": "Fils catastrophistes — Lire des prédictions de krach en boucle les jours rouges"
    },
    {
      "id": "mental_accounting",
      "en": "Paper-Loss Catastrophizing — Treating normal volatility like permanent personal ruin",
      "ko": "평가손실 파국화 — 일상적 변동성을 인생 전체의 실패처럼 느끼며 위축됨",
      "zh": "实时换算实物痛苦 — 把浮亏换算成几个月的房租、手机或旅行",
      "ja": "含み損の実物換算 — 評価損を家賃や旅行費に換算して苦しくなる",
      "es": "Catastrofismo por pérdida en papel — Tratar la volatilidad normal como ruina personal permanente",
      "pt": "Catastrofismo de perda no papel — Tratar volatilidade normal como ruína pessoal permanente",
      "de": "Mentale Buchführung — Buchverluste in Mieten oder Urlaube umrechnen",
      "fr": "Comptabilité mentale — Convertir une baisse latente en loyers ou voyages"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Severe Chart Compulsion — Move Apps Off Home Screen & Enforce 2-Window Checking",
      "enD": "Nobel laureate Richard Thaler’s research on Myopic Loss Aversion proves that checking volatile assets hourly makes you experience roughly twice as many painful loss moments—even when long-term returns are identical.",
      "enS": "\"Refreshing the screen 50 times does not change the asset’s value—it only multiplies my cortisol. I check only at my two scheduled windows.\"",
      "enL": [
        "Remove brokerage/crypto widgets from your lock screen and move apps to page 3.",
        "Mute all price-movement push notifications and unfollow panic-headline accounts.",
        "Step away for a 15-minute phone-free walk whenever a red day tightens your chest."
      ],
      "koT": "차트 강박 높음 — 투자 앱을 첫 화면에서 숨기고 하루 2회 확인으로 즉시 제한하세요",
      "koD": "노벨경제학상 수상자 리처드 탈러의 근시안적 손실 회피 연구에 따르면, 변동성 자산을 자주 확인할수록 장기 결과는 같아도 뇌가 겪는 손실 고통 횟수가 2배 이상 폭증합니다.",
      "koS": "\"새로고침을 50번 눌러도 가격은 바뀌지 않고 내 스트레스 호르몬만 늘어난다. 정해진 하루 2회 외에는 앱을 열지 않는다.\"",
      "koL": [
        "잠금화면·홈화면에서 시세 위젯을 즉시 삭제하고 앱을 폴더 깊숙이 옮기세요.",
        "가격 급등락 푸시 알림과 자극적 종목토론방 알림을 모두 끄세요.",
        "하락장으로 가슴이 답답할 땐 폰을 두고 15분 바깥을 걸으며 신경계를 식히세요."
      ],
      "zhT": "高频盯盘强迫 — 立刻切换到“每日 2 次固定窗口”并移除首屏图标",
      "zhD": "诺贝尔奖得主塞勒的“近视损失厌恶”研究证明：即使长期回报相同，每小时盯盘者感受到的亏损痛苦也是按月查看者的两倍以上。",
      "zhS": "“再多刷新 40 次行情，也不会让图表多涨 1%；但我能立刻拿回今天的平静与睡眠。”",
      "zhL": [
        "把行情与钱包 App 移出手机首屏并关闭所有价格小组件。",
        "只保留每天 2 个固定 3 分钟查看窗口（如中午 12 点、晚 7 点）。",
        "晚上 9 点后绝不看盘，把睡眠从 24 小时波动中彻底解绑。"
      ],
      "jaT": "強迫的チャート確認 — 「1日2回固定枠」に切り替え、ホーム画面から外してください",
      "jaD": "リチャード・セイラーの近視眼的損失回避研究では、確認頻度が高いほど同じ結果でも損失の痛みが倍増することが示されています。",
      "jaS": "「あと40回リロードしても相場は1%も上がらない。でも今アプリを閉じれば今日の平穏と睡眠は取り戻せる。」",
      "jaL": [
        "相場アプリをホーム画面から2ページ目以降のフォルダへ移動しウィジェットを削除します。",
        "確認は1日2回・各3分（例：12時と19時）だけに固定してください。",
        "21時以降のチェックを禁止し、睡眠を値動きから切り離しましょう。"
      ],
      "esT": "Compulsión severa de gráficos — Quita las apps de inicio y aplica 2 ventanas fijas",
      "esD": "La investigación del Nobel Richard Thaler sobre aversión miope a la pérdida demuestra que mirar activos volátiles cada hora duplica los momentos dolorosos, aunque el retorno a largo plazo sea idéntico.",
      "esS": "\"Refrescar la pantalla 50 veces no cambia el valor del activo; solo multiplica mi cortisol. Reviso únicamente en mis dos ventanas programadas.\"",
      "esL": [
        "Quita los widgets de bróker/cripto de la pantalla de bloqueo y mueve las apps a la página 3.",
        "Silencia todas las notificaciones de variación de precio y deja de seguir cuentas alarmistas.",
        "Aléjate 15 minutos a caminar sin teléfono cada vez que un día rojo te oprima el pecho."
      ],
      "ptT": "Compulsão severa por gráficos — Tire os apps da tela inicial e use 2 janelas fixas",
      "ptD": "A pesquisa do Nobel Richard Thaler sobre aversão míope à perda prova que checar ativos voláteis de hora em hora faz você sentir quase o dobro de perdas dolorosas, mesmo com retorno idêntico no longo prazo.",
      "ptS": "\"Atualizar a tela 50 vezes não muda o valor do ativo; só multiplica meu cortisol. Eu checo apenas nas minhas duas janelas agendadas.\"",
      "ptL": [
        "Remova widgets de corretora/cripto da tela de bloqueio e mova os apps para a página 3.",
        "Silencie todas as notificações de preço e deixe de seguir contas sensacionalistas.",
        "Faça uma caminhada de 15 minutos sem celular sempre que um dia vermelho apertar o peito."
      ],
      "deT": "Starker Check-Zwang — Sofort auf 2 feste Zeitfenster wechseln & Icon vom Homescreen entfernen",
      "deD": "Benartzi & Thalers Forschung zur myopischen Verlustaversion zeigt: Wer stündlich prüft, erlebt doppelt so viele gefühlte Verluste bei gleicher Rendite.",
      "deS": "„40 weitere Refreshes ändern keinen Kurs um 1 % — aber das Schließen der App gibt mir sofort meinen Tag zurück.“",
      "deL": [
        "Verschiebe Kurs-Apps vom Homescreen und lösche Preis-Widgets.",
        "Erlaube maximal 2 feste 3-Minuten-Fenster pro Tag (z. B. 12:00 & 19:00).",
        "Keine Kurse nach 21 Uhr – schütze deinen Schlaf konsequent."
      ],
      "frT": "Compulsion de suivi — Passez à 2 créneaux fixes et retirez l’icône de l’écran d’accueil",
      "frD": "Les travaux de Benartzi & Thaler sur l’aversion myope à la perte prouvent que vérifier chaque heure double la douleur ressentie pour un rendement identique.",
      "frS": "« Actualiser 40 fois de plus ne fera pas monter le cours de 1 %, mais fermer l’app me rend ma journée dès maintenant. »",
      "frL": [
        "Retirez les apps de bourse/crypto de l’écran d’accueil et supprimez les widgets.",
        "Limitez-vous à 2 créneaux fixes de 3 minutes par jour (ex. 12h et 19h).",
        "Zéro graphique après 21h pour protéger votre sommeil."
      ]
    },
    "mid": {
      "enT": "Moderate Screen Pull — Ban Bedroom Checking & Use a Daily Cutoff",
      "enD": "Keeping markets out of the bedroom and mealtime protects 90% of your emotional peace.",
      "enS": "\"My sleep and relationships are higher-yield assets than midnight candle watching.\"",
      "enL": [
        "Set a hard 9 PM market-screen cutoff.",
        "Replace morning price checking with 10 minutes of daylight or coffee first.",
        "Review portfolio allocation calmly once a month, not every hour."
      ],
      "koT": "중간 수준 시세 피로 — 침실 시세 확인 금지와 저녁 컷오프만 지키세요",
      "koD": "침실과 식사 시간에서만 시세 앱을 분리해도 일상 평온의 90%가 회복됩니다.",
      "koS": "\"심야 차트보다 내 수면과 일상이 훨씬 수익률 높은 핵심 자산이다.\"",
      "koL": [
        "밤 9시 이후 시세·뉴스 확인 컷오프를 고정하세요.",
        "기상 직후 시세 앱 대신 물 한 잔과 햇빛 10분을 먼저 챙기세요.",
        "자산 점검은 시간 단위가 아니라 월 1회 차분히 진행하세요."
      ],
      "zhT": "中度看盘噪音 — 关闭红点推送，让注意力回到现实生活",
      "zhD": "日常节奏尚可，但暴跌日的情绪波动正在悄悄消耗你的专注力。",
      "zhS": "“我看重长期过程，而不是屏幕上一分钟的红绿闪烁。”",
      "zhL": [
        "关掉所有非紧急的价格波动推送。",
        "行情低迷时去散步 10 分钟替代刷评论区。",
        "每天只在非工作、非睡前时段查看一次。"
      ],
      "jaT": "中程度の相場ノイズ — 通知を切り、現実の集中を取り戻しましょう",
      "jaD": "大きく崩れてはいませんが、下落日の細かなノイズが集中力を削っています。",
      "jaS": "「1分ごとの点滅ではなく、落ち着いた日常の積み上げを大切にする。」",
      "jaL": [
        "価格急変プッシュ通知をすべてオフにします。",
        "下落日にSNSを見る代わりに10分間歩きましょう。",
        "確認は仕事中と就寝前を避けた1日1〜2回に絞ります。"
      ],
      "esT": "Atracción moderada por la pantalla — Prohíbe revisar en la cama y fija corte diario",
      "esD": "Mantener los mercados fuera del dormitorio y de las comidas protege el 90% de tu paz mental.",
      "esS": "\"Mi sueño y mis relaciones rinden más que vigilar velas japonesas a medianoche.\"",
      "esL": [
        "Establece un límite estricto a las 21:00 para cerrar pantallas de mercado.",
        "Reemplaza el chequeo matutino con 10 minutos de luz natural o café primero.",
        "Revisa la asignación de tu cartera con calma una vez al mes, no cada hora."
      ],
      "ptT": "Puxão moderado da tela — Proíba checar na cama e defina um horário de corte",
      "ptD": "Manter mercados fora do quarto e das refeições protege 90% da sua paz emocional.",
      "ptS": "\"Meu sono e meus relacionamentos são ativos de maior rendimento do que olhar velas de meia-noite.\"",
      "ptL": [
        "Defina um corte rígido às 21h para telas de mercado.",
        "Troque a checagem matinal por 10 minutos de luz natural ou café primeiro.",
        "Revise a alocação da carteira com calma uma vez por mês, não a cada hora."
      ],
      "deT": "Moderates Chart-Rauschen — Push-Alerts deaktivieren & Fokus zurückholen",
      "deD": "Dein Alltag steht, aber rote Tage ziehen unnötig Konzentration ab.",
      "deS": "„Ich schütze meinen Fokus statt jeder Minutenkerze hinterherzuschauen.“",
      "deL": [
        "Deaktiviere alle Preis-Push-Benachrichtigungen.",
        "Ersetze Krisen-Threads an roten Tagen durch 10 Minuten Spaziergang.",
        "Prüfe Kurse nur außerhalb von Arbeits- und Schlafzeiten."
      ],
      "frT": "Bruit modéré — Coupez les alertes push et reprenez votre concentration",
      "frD": "Votre routine tient, mais les journées rouges grignotent votre attention.",
      "frS": "« Je protège ma concentration plutôt que de suivre chaque bougie minute. »",
      "frL": [
        "Désactivez les notifications push de variation de prix.",
        "Remplacez les fils anxiogènes par 10 minutes de marche.",
        "Consultez les cours uniquement hors travail et hors coucher."
      ]
    },
    "high": {
      "enT": "Steady Investor Composure — Healthy Emotional Separation",
      "enD": "You keep market fluctuations in perspective without letting screens run your nervous system.",
      "enS": "\"Calm attention compounds faster than anxious refreshing.\"",
      "enL": [
        "Keep widgets off your lock screen.",
        "Stick to scheduled periodic reviews.",
        "Educational self-reflection only—never financial advice."
      ],
      "koT": "단단한 투자 평정심 — 자산 변동과 일상의 건강한 분리",
      "koD": "시장 등락을 담담히 바라보며 일상과 수면을 잘 지키고 있습니다.",
      "koS": "\"불안한 새로고침보다 차분한 시선이 더 오래 이긴다.\"",
      "koL": [
        "잠금화면 무위젯 원칙을 유지하세요.",
        "정기 점검 주기를 꾸준히 지키세요.",
        "본 도구는 심리 자기성찰용이며 투자 조언이 아닙니다."
      ],
      "zhT": "平稳投资心态 — 情绪与短线波动健康分离",
      "zhD": "你的情绪与日常节奏完全独立于盘面红绿，这是最稀缺的心理优势。",
      "zhS": "“真正让我富足的是平静的生活与清晰的判断。”",
      "zhL": [
        "继续保持固定的低频查看习惯。",
        "把省下的注意力投入健康、技能与人际关系。",
        "提示：本工具仅供行为心理学自我反思，不构成金融建议。"
      ],
      "jaT": "穏やかなメンタル距離 — 値動きと感情を健全に切り離せています",
      "jaD": "相場の色と日常の幸福感をしっかり分けられている理想的な状態です。",
      "jaS": "「穏やかな日常とクリアな判断力こそが最大の資産。」",
      "jaL": [
        "今の低頻度チェック習慣をそのまま維持しましょう。",
        "浮いた時間と集中力を仕事や健康・趣味に注ぎましょう。",
        "注記：行動心理の自己振り返りツールであり投資助言ではありません。"
      ],
      "esT": "Serenidad de inversor estable — Separación emocional saludable",
      "esD": "Mantienes las fluctuaciones en perspectiva sin dejar que las pantallas dirijan tu sistema nervioso.",
      "esS": "\"La atención serena se capitaliza más rápido que refrescar con ansiedad.\"",
      "esL": [
        "Mantén los widgets fuera de tu pantalla de bloqueo.",
        "Respeta tus revisiones periódicas programadas.",
        "Solo autorreflexión educativa; nunca es asesoramiento financiero."
      ],
      "ptT": "Compostura estável de investidor — Separação emocional saudável",
      "ptD": "Você mantém as oscilações em perspectiva sem deixar as telas comandarem seu sistema nervoso.",
      "ptS": "\"Atenção calma rende composto mais rápido do que atualizar com ansiedade.\"",
      "ptL": [
        "Mantenha os widgets fora da tela de bloqueio.",
        "Siga suas revisões periódicas agendadas.",
        "Apenas autorreflexão educativa — nunca recomendação financeira."
      ],
      "deT": "Gelassene Distanz — Stimmung sauber von Kursen entkoppelt",
      "deD": "Dein Alltag und Schlaf bleiben unabhängig von roten oder grünen Tagen stabil.",
      "deS": "„Meine innere Ruhe hängt nicht vom Tageschart ab.“",
      "deL": [
        "Behalte deine festen, seltenen Check-Fenster bei.",
        "Investiere die gewonnene Zeit in Gesundheit und echte Projekte.",
        "Hinweis: Reine Verhaltensreflexion, keine Anlageberatung."
      ],
      "frT": "Calme solide — Humeur détachée de la volatilité quotidienne",
      "frD": "Votre quotidien et votre sommeil restent stables quelles que soient les variations.",
      "frS": "« Ma sérénité ne dépend pas de la couleur du graphique du jour. »",
      "frL": [
        "Conservez votre rythme calme et peu fréquent.",
        "Réinvestissez l’énergie gagnée dans votre santé et vos projets.",
        "Rappel : outil de psychologie comportementale, pas de conseil en investissement."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_chart_compulsion_v1";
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
      window.gtag('event', "chart_compulsion_reset_complete", { tool_slug: "portfolio-red-day-chart-compulsion-reset", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/portfolio-red-day-chart-compulsion-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "portfolio-red-day-chart-compulsion-reset", filename: "dopabrain-portfolio-red-day-chart-compulsion-reset-card.png",
        badge: "BEHAVIORAL FINANCE CALM • RED-DAY & CHART-CHECKING DETOX", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#ef4444", accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();