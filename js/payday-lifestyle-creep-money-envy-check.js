/* Payday Splurge, Peer Salary Envy & Lifestyle-Creep Reality Check
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Payday Splurge, Peer Salary Envy & Lifestyle-Creep Reality Check | DopaBrain",
    "metaDesc": "Paycheck vanishes within 5 days while peers post luxury upgrades online? Audit 5 hedonic-treadmill triggers and lock one effortless \"pay-future-self-first\" rule locally.",
    "kicker": "BEHAVIORAL ECONOMICS • PAYDAY SPLURGE & LIFESTYLE-CREEP AUDIT",
    "heroTitle": "Payday Splurge, Peer Salary Envy & Lifestyle-Creep Reality Check",
    "heroLead": "Paycheck vanishes within 5 days while peers post luxury upgrades online? Audit 5 hedonic-treadmill triggers and lock one effortless \"pay-future-self-first\" rule locally.",
    "chip1": "5 Hedonic Traps",
    "chip2": "Pay-Yourself-First Rule",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR PAYDAY & PEER-COMPARISON TRIGGERS (1 = GROUNDED, 5 = CREEPING FAST)",
    "step1Title": "How strongly are peer upgrades and \"I deserve a treat\" loops draining your payday?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One calm financial boundary I want to honor on my very next payday (100% local):",
    "ctaBtn": "Run My Lifestyle-Creep Reality Check",
    "resultBadge": "STEP 2 • YOUR HEDONIC-TREADMILL & PAYDAY CALM PLAN",
    "noteTitle": "My Next Payday Anchor",
    "meterLabel": "Financial Autonomy Calm",
    "scriptTitle": "Anti-Comparison Identity Anchor (Quiet Wealth Over Loud Flex)",
    "stepsTitle": "3 Behavioral Economics Shifts to Stop Lifestyle Creep",
    "stickyTitle": "Meet the 10-year Future Self your calm habits are building",
    "stickySub": "Free 3-min Future Self Archetype",
    "stickyBtn": "Future Self →",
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
    "title": "월급날 과소비·연봉 비교·라이프스타일 인플레이션 점검기 | DopaBrain",
    "metaDesc": "월급이 5일 만에 사라지는 쾌락의 쳇바퀴와 또래 비교 심리를 진단하고 자동 선저축 원칙을 세웁니다.",
    "kicker": "행동경제학 심리 · 월급날 과소비·연봉 비교·라이프스타일 인플레이션 점검기",
    "heroTitle": "월급날 과소비·연봉 비교·라이프스타일 인플레이션 점검기",
    "heroLead": "월급이 5일 만에 사라지는 쾌락의 쳇바퀴와 또래 비교 심리를 진단하고 자동 선저축 원칙을 세웁니다.",
    "chip1": "5가지 소비 팽창 함정",
    "chip2": "월급날 자동 원칙",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 월급날 소비 팽창과 주변 비교 심리 점검 (1 = 안정, 5 = 흔들림 심함)",
    "step1Title": "주변의 소비 수준 비교와 \"고생했으니 보상\" 심리가 내 월급을 얼마나 빠르게 태우고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 다음 월급날 가장 먼저 지킬 나만의 선저축·소비 원칙 1줄 (100% 로컬):",
    "ctaBtn": "라이프스타일 팽창 진단 보기",
    "resultBadge": "2단계 • 쾌락의 쳇바퀴 탈출 & 월급날 방어 프로토콜",
    "noteTitle": "다음 월급날 원칙",
    "meterLabel": "소비 자율성 지수",
    "scriptTitle": "남의 시선 대신 나의 자유를 고르는 1문장",
    "stepsTitle": "소득이 올라도 통장이 비는 현상을 막는 3단계",
    "stickyTitle": "오늘의 소비 습관이 만드는 10년 뒤 미래의 나를 만나 볼까요?",
    "stickySub": "무료 3분 미래의 나 아키타입 테스트",
    "stickyBtn": "미래의 나 →",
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
    "title": "发薪日挥霍、薪资攀比与消费膨胀现实检查 | DopaBrain",
    "heroTitle": "发薪日挥霍、薪资攀比与消费膨胀现实检查",
    "heroLead": "工资刚到账就见底？本地诊断享乐适应与同龄人攀比陷阱，设定无痛“先储蓄”规则。",
    "metaDesc": "工资刚到账就见底？本地诊断享乐适应与同龄人攀比陷阱，设定无痛“先储蓄”规则。"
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
    "title": "給料日散財・年収比較・生活水準インフレ診断チェッカー | DopaBrain",
    "heroTitle": "給料日散財・年収比較・生活水準インフレ診断チェッカー",
    "heroLead": "収入が増えても貯まらない「快楽の踏み車」と周囲比較を整理し、先取りルールを設計します。",
    "metaDesc": "収入が増えても貯まらない「快楽の踏み車」と周囲比較を整理し、先取りルールを設計します。"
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
    "title": "Auditoría de Inflación de Estilo de Vida y Envidia Salarial | DopaBrain",
    "heroTitle": "Auditoría de Inflación de Estilo de Vida y Envidia Salarial",
    "heroLead": "Detecta el ciclo de gasto en día de pago y fija una regla automática local sin culpa.",
    "metaDesc": "Detecta el ciclo de gasto en día de pago y fija una regla automática local sin culpa."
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
    "title": "Check-up de Inflação de Estilo de Vida e Gastos no Dia do Pagamento | DopaBrain",
    "heroTitle": "Check-up de Inflação de Estilo de Vida e Gastos no Dia do Pagamento",
    "heroLead": "Identifique gatilhos de comparação salarial e trave uma regra simples de autocuidado financeiro local.",
    "metaDesc": "Identifique gatilhos de comparação salarial e trave uma regra simples de autocuidado financeiro local."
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
    "title": "Gehaltstag-Impuls, Gehaltsneid & Lifestyle-Creep Check | DopaBrain",
    "heroTitle": "Gehaltstag-Impuls, Gehaltsneid & Lifestyle-Creep Check",
    "heroLead": "Entlarve hedonistische Anpassung nach dem Gehaltseingang und sichere eine einfache lokale Sparregel.",
    "metaDesc": "Entlarve hedonistische Anpassung nach dem Gehaltseingang und sichere eine einfache lokale Sparregel."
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
    "title": "Audit Lifestyle Creep, Jalousie Salariale & Jour de Paie | DopaBrain",
    "heroTitle": "Audit Lifestyle Creep, Jalousie Salariale & Jour de Paie",
    "heroLead": "Repérez l’inflation du mode de vie et fixez une règle simple locale dès le matin de paie.",
    "metaDesc": "Repérez l’inflation du mode de vie et fixez une règle simple locale dès le matin de paie."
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
    "title": "Проверка инфляции образа жизни и трат в день зарплаты | DopaBrain",
    "heroTitle": "Проверка инфляции образа жизни и трат в день зарплаты",
    "heroLead": "Определите триггеры сравнения доходов и закрепите простое локальное правило бюджета.",
    "metaDesc": "Определите триггеры сравнения доходов и закрепите простое локальное правило бюджета."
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
    "title": "पे-डे स्प्लर्ज, सैलरी तुलना और लाइफस्टाइल क्रीप चेक | DopaBrain",
    "heroTitle": "पे-डे स्प्लर्ज, सैलरी तुलना और लाइफस्टाइल क्रीप चेक",
    "heroLead": "सैलरी आते ही खर्च होने के मनोवैज्ञानिक कारण समझें और सरल लोकल नियम बनाएं।",
    "metaDesc": "सैलरी आते ही खर्च होने के मनोवैज्ञानिक कारण समझें और सरल लोकल नियम बनाएं।"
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
    "title": "Audit Lifestyle Creep, Iri Gaji & Kalap Hari Gajian | DopaBrain",
    "heroTitle": "Audit Lifestyle Creep, Iri Gaji & Kalap Hari Gajian",
    "heroLead": "Kenali jebakan hedonic treadmill saat gajian dan kunci aturan keuangan tenang secara lokal.",
    "metaDesc": "Kenali jebakan hedonic treadmill saat gajian dan kunci aturan keuangan tenang secara lokal."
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
    "title": "Maaş Günü Harcama, Maaş Kıyaslama ve Yaşam Tarzı Enflasyonu Testi | DopaBrain",
    "heroTitle": "Maaş Günü Harcama, Maaş Kıyaslama ve Yaşam Tarzı Enflasyonu Testi",
    "heroLead": "Hedonik koşu bandı döngüsünü fark edin ve yerel bir maaş günü sınırı belirleyin.",
    "metaDesc": "Hedonik koşu bandı döngüsünü fark edin ve yerel bir maaş günü sınırı belirleyin."
  }
};
  var AXES = [
    {
      "id": "treat_yourself",
      "en": "Burnout \"I Deserve This\" Splurges — Using expensive dinners/upgrades to numb work exhaustion",
      "ko": "번아웃 보상 소비 — 직장 스트레스를 풀려고 월급 직후 고가 외식·쇼핑으로 보상함",
      "zh": "倦怠补偿式挥霍 — 发薪后立刻靠高价大餐和消费犒劳疲惫",
      "ja": "疲労ご褒美散財 — 仕事のストレス発散で給料日直後に高額出費する",
      "es": "Derroches por agotamiento (\"Me lo merezco\") — Usar cenas caras o caprichos para anestesiar el cansancio laboral",
      "pt": "Gastos de compensação (\"Eu mereço\") — Usar jantares caros ou upgrades para anestesiar a exaustão do trabalho",
      "de": "Burnout-Belohnungskäufe — Direkt nach Gehaltseingang Frust wegshoppen",
      "fr": "Dépenses récompense — Dépenser gros dès la paie pour compenser l’épuisement"
    },
    {
      "id": "peer_benchmark",
      "en": "Peer Salary & Lifestyle Comparison — Feeling behind when friends upgrade cars, trips, or apartments",
      "ko": "또래 연봉·소비 비교 — 주변의 차·여행·집 업그레이드를 보면 나만 뒤처진 것 같음",
      "zh": "同龄人薪资与生活攀比 — 看到朋友换车旅行买房瞬间觉得自己落后",
      "ja": "同世代の年収・生活比較 — 周囲の車・旅行・住まいを見て焦る",
      "es": "Comparación salarial y de estilo de vida — Sentirte atrás cuando amistades mejoran coche, viajes o piso",
      "pt": "Comparação salarial e de estilo de vida — Sentir-se atrás quando amigos trocam de carro, viajam ou mudam de apê",
      "de": "Gehalts- & Statusvergleich — Bei Upgrades von Freunden abgehängt fühlen",
      "fr": "Comparaison salariale — Se sentir en retard face aux upgrades des proches"
    },
    {
      "id": "subscription_creep",
      "en": "Silent Subscription & Delivery Drift — Tiny recurring conveniences quietly eating hundreds each month",
      "ko": "구독·배달비 누수 — 작은 편의 지출과 자동결제가 매달 조용히 눈덩이처럼 불어남",
      "zh": "隐形订阅与外卖漏水 — 几十块的小额便利支出悄悄吃光结余",
      "ja": "サブスク・宅配の静かな漏れ — 小さな便利出費が毎月雪だるま式に膨らむ",
      "es": "Goteo silencioso de suscripciones y envíos — Pequeñas comodidades fijas que devoran cientos al mes",
      "pt": "Vazamento silencioso de assinaturas e entregas — Pequenas conveniências recorrentes comendo centenas por mês",
      "de": "Stilles Abo- & Liefer-Leck — Kleine Bequemlichkeiten fressen das Budget",
      "fr": "Fuite abonnements & livraisons — Petites dépenses récurrentes qui s’accumulent"
    },
    {
      "id": "day5_evaporation",
      "en": "Payday Evaporation — Spending heavily in Week 1 and stressing tightly in Week 4",
      "ko": "월급 증발 패턴 — 1주차에 넉넉하게 쓰고 4주차에 카드값으로 스트레스를 받음",
      "zh": "发薪五日蒸发 — 第 1 周大手大脚，第 4 周为账单紧绷焦虑",
      "ja": "給料日5日で蒸発 — 第1週に使い過ぎ、第4週に支払いで苦しくなる",
      "es": "Evaporación tras cobrar — Gastar fuerte en la semana 1 y llegar ajustado y tenso a la semana 4",
      "pt": "Evaporação pós-salário — Gastar alto na semana 1 e passar aperto estressante na semana 4",
      "de": "Woche-1-Verdunstung — Erst großzügig ausgeben, ab Woche 4 knapp werden",
      "fr": "Évaporation semaine 1 — Large au début du mois, tendu la dernière semaine"
    },
    {
      "id": "future_stranger",
      "en": "Future-Self Discounting — Treating next year’s you like a stranger who will \"figure it out later\"",
      "ko": "미래의 나 타인화 — 내년의 나는 알아서 하겠지 하며 오늘의 즉각 만족만 선택함",
      "zh": "未来自我陌生化 — 把明年的自己当成“以后再说”的陌生人",
      "ja": "未来の自分の他人化 — 来年の自分は後回しにして今だけの快楽を選ぶ",
      "es": "Descuento del yo futuro — Tratar a tu yo del próximo año como un extraño que \"ya verá cómo se arregla\"",
      "pt": "Desprezo ao eu futuro — Tratar o seu eu do ano que vem como um estranho que \"depois se vira\"",
      "de": "Zukunfts-Ich als Fremder — Denken „später kümmere ich mich darum“",
      "fr": "Futur soi étranger — Repousser l’équilibre à un futur soi imaginaire"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Active Hedonic Treadmill — Automate Payday Morning Before Emotions Wake Up",
      "enD": "Research by Hershfield and Thaler shows willpower fails after money hits checking. Automating a quiet transfer on payday morning removes 90% of daily friction.",
      "enS": "\"True status is sleeping peacefully without worrying about next month’s bill—not impressing people who aren’t paying it.\"",
      "enL": [
        "Automate one payday-morning transfer before opening any shopping or delivery app.",
        "Cancel 2 unused subscriptions today and keep the difference invisible.",
        "Mute 5 lifestyle-flex accounts that make your real life feel artificially small."
      ],
      "koT": "쾌락의 쳇바퀴 과열 — 감정이 깨기 전 월급날 아침 자동이체부터 고정하세요",
      "koD": "허시필드와 탈러의 행동경제학 연구에 따르면 돈이 생활비 통장에 남으면 의지력은 항상 패배합니다. 월급날 아침 자동 분리 1개만 걸어도 스트레스와 누수가 90% 줄어듭니다.",
      "koS": "\"진짜 여유는 남에게 보여 주는 명품이 아니라, 다음 달 카드값 걱정 없이 푹 자는 밤이다.\"",
      "koL": [
        "월급날 오전 쇼핑 앱보다 먼저 자동 선저축·분리 이체가 실행되게 설정하세요.",
        "오늘 당장 덜 쓰는 정기구독 2개를 해지해 고정비 누수를 막으세요.",
        "내 삶을 작아 보이게 만드는 과시형 계정 5개를 조용히 뮤트하세요."
      ],
      "zhT": "享乐跑步机过热 — 趁情绪还没醒，在发薪日早晨先自动分流",
      "zhD": "赫什菲尔德与塞勒的行为经济学证明：钱留在活期里时意志力必败。发薪日早晨自动转走一笔，即可省去 90% 的日常纠结。",
      "zhS": "“真正的底气是不用为下月账单失眠，而不是买给不替我付账的人看。”",
      "zhL": [
        "设置发薪日早晨自动转存，先于任何购物外卖 App 执行。",
        "今天取消 2 个几乎不用的自动续费订阅。",
        "静音 5 个让你产生无端焦虑的炫耀型生活账号。"
      ],
      "jaT": "快楽の踏み車が過熱 — 感情が動く前の給料日朝に自動先取りを設定しましょう",
      "jaD": "生活費口座に残ったお金を意志力で守るのは困難です。給料日朝の自動振替を1つ組むだけで日々の迷いが9割減ります。",
      "jaS": "「本当の余裕とは見栄の品ではなく、来月の支払いを気にせずぐっすり眠れること。」",
      "jaL": [
        "給料日の朝一番に自動先取り振替が動くよう設定しましょう。",
        "今日すぐ使用頻度の低いサブスクを2つ解約します。",
        "自分の生活を小さく見せる誇示アカウントを5つ静かにミュートしましょう。"
      ],
      "esT": "Cinta hedónica activa — Automatiza la mañana de cobro antes de despertar emociones",
      "esD": "Estudios de Hershfield y Thaler muestran que la fuerza de voluntad falla cuando el dinero ya está en cuenta. Automatizar una transferencia tranquila al cobrar elimina 90% de la fricción diaria.",
      "esS": "\"El verdadero estatus es dormir en paz sin temer la factura del próximo mes, no impresionar a quienes no la pagan.\"",
      "esL": [
        "Programa una transferencia automática la mañana del pago antes de abrir apps de compras o comida.",
        "Cancela hoy 2 suscripciones sin uso y deja invisible esa diferencia.",
        "Silencia 5 cuentas de ostentación que hacen que tu vida real parezca pequeña."
      ],
      "ptT": "Esteira hedônica ativa — Automatize na manhã do salário antes das emoções acordarem",
      "ptD": "Pesquisas de Hershfield e Thaler mostram que a força de vontade falha depois que o dinheiro cai na conta. Automatizar uma transferência silenciosa na manhã do pagamento remove 90% do atrito diário.",
      "ptS": "\"Status real é dormir tranquilo sem temer a conta do mês seguinte — não impressionar quem não paga seus boletos.\"",
      "ptL": [
        "Automatize uma transferência na manhã do pagamento antes de abrir qualquer app de loja ou entrega.",
        "Cancele hoje 2 assinaturas paradas e deixe a diferença longe da vista.",
        "Silencie 5 contas de ostentação que fazem sua vida real parecer pequena."
      ],
      "deT": "Aktive hedonistische Tretmühle — Gehaltstag morgens automatisieren",
      "deD": "Willenskraft verliert, sobald Geld auf dem Girokonto liegt (Thaler/Hershfield). Ein automatischer Dauerauftrag am Gehaltstag nimmt 90 % Druck heraus.",
      "deS": "„Echter Status ist ruhiger Schlaf ohne Rechnungssorgen – nicht das Beeindrucken Fremder.“",
      "deL": [
        "Richte einen automatischen Spar-Dauerauftrag direkt am Morgen des Gehaltstags ein.",
        "Kündige heute 2 ungenutzte Abos.",
        "Schalte 5 Luxus-Flex-Accounts stumm, die dein echtes Leben klein wirken lassen."
      ],
      "frT": "Tapis roulant hédonique actif — Automatisez dès le matin du jour de paie",
      "frD": "La volonté échoue quand l’argent reste sur le compte courant (Thaler/Hershfield). Un virement automatique le matin de paie supprime 90 % des frictions.",
      "frS": "« Le vrai luxe est de dormir serein sans craindre la fin du mois, pas d’impressionner des inconnus. »",
      "frL": [
        "Programmez un virement automatique le matin du jour de paie.",
        "Résiliez 2 abonnements dormants dès aujourd’hui.",
        "Mettez en sourdine 5 comptes de vitrine qui faussent vos repères."
      ]
    },
    "mid": {
      "enT": "Moderate Creep — Tighten Fixed Leaks & Keep One Joyful Guilt-Free Treat",
      "enD": "You have solid awareness, but tiny convenience leaks and peer noise are trimming your buffer.",
      "enS": "\"Spend extravagantly on the one thing I truly love, and cut mercilessly on things I buy just to fit in.\"",
      "enL": [
        "Pick 1 conscious joy budget and cut 2 unconscious convenience habits.",
        "Split your raise/bonus 50% future-you, 50% present-you.",
        "Review bank statements once a week for 5 calm minutes."
      ],
      "koT": "중간 소비 팽창 — 고정 누수 2개만 줄이고 작은 즐거움 1개는 당당히 남기세요",
      "koD": "감각은 좋지만 자잘한 편의 지출과 주변 비교가 여유 자금을 조금씩 깎아먹고 있습니다.",
      "koS": "\"내가 진짜 사랑하는 1가지엔 기쁘게 쓰고, 남들 시선 때문에 쓰는 돈은 과감히 자른다.\"",
      "koL": [
        "의식적인 즐거움 예산 1개를 남기고 무의식적 배달·구독 2개를 줄이세요.",
        "보너스나 인상분의 50%는 자동으로 미래의 나에게 배정하세요.",
        "주 1회 5분만 차분히 지출 내역을 훑어보는 습관을 들이세요."
      ],
      "zhT": "轻度消费膨胀 — 堵住 2 个隐形漏水口，大方保留 1 项真心热爱",
      "zhD": "整体意识良好，只需砍掉无意识便利支出就能轻松攒出安全垫。",
      "zhS": "“为真心热爱的那 1 件事痛快花钱，对合群面子消费果断说不。”",
      "zhL": [
        "选定 1 项无愧疚快乐预算，砍掉 2 项无意识外卖/订阅。",
        "把奖金或涨薪的 50% 自动留给未来的自己。",
        "每周花 5 分钟平静看一次账单。"
      ],
      "jaT": "中程度の生活膨張 — 無意識の漏れ2つを止め、好きな楽しみ1つは堂々と残しましょう",
      "jaD": "感覚は良好です。小さな便利出費と周囲比較だけ整えれば余裕が一気に増えます。",
      "jaS": "「本当に好きな1つには喜んで使い、見栄のための出費は潔く削る。」",
      "jaL": [
        "心から楽しむ予算を1つ残し、惰性の出費を2つ減らしましょう。",
        "昇給やボーナスの半分は自動で未来の自分に配分します。",
        "週1回5分だけ落ち着いて支出を振り返る習慣を付けましょう。"
      ],
      "esT": "Inflación moderada — Tapa fugas fijas y reserva un gusto consciente sin culpa",
      "esD": "Tienes buena conciencia, pero pequeñas fugas de comodidad y ruido ajeno recortan tu colchón.",
      "esS": "\"Gasto con gusto en lo único que amo de verdad y recorto sin piedad lo que compro solo por encajar.\"",
      "esL": [
        "Elige 1 presupuesto de disfrute consciente y recorta 2 hábitos automáticos de comodidad.",
        "Divide cualquier aumento o extra: 50% yo futuro, 50% yo presente.",
        "Revisa extractos bancarios una vez por semana durante 5 minutos tranquilos."
      ],
      "ptT": "Deslize moderado — Feche vazamentos fixos e guarde um agrado consciente sem culpa",
      "ptD": "Você tem boa noção, mas pequenos gastos de conveniência e barulho social estão aparando sua reserva.",
      "ptS": "\"Gasto com prazer no que realmente amo e corto sem dó o que compro só para acompanhar os outros.\"",
      "ptL": [
        "Escolha 1 verba de prazer consciente e corte 2 hábitos automáticos de conveniência.",
        "Divida aumentos ou bônus em 50% eu futuro e 50% eu presente.",
        "Revise seus extratos uma vez por semana por 5 minutos calmos."
      ],
      "deT": "Moderater Creep — 2 stille Lecks schließen & 1 bewusste Freude behalten",
      "deD": "Dein Bewusstsein ist gut, aber kleine Bequemlichkeiten knabbern an deinem Puffer.",
      "deS": "„Bewusst ausgeben für das, was ich liebe – und konsequent streichen, was nur Status ist.“",
      "deL": [
        "Behalte 1 bewusstes Genussbudget und streiche 2 unbewusste Abos.",
        "Teile Gehaltserhöhungen automatisch 50 % Zukunfts-Ich / 50 % Heute.",
        "Wirf einmal pro Woche 5 ruhige Minuten einen Blick aufs Konto."
      ],
      "frT": "Inflation modérée — Bouchez 2 fuites et gardez 1 vrai plaisir sans culpabilité",
      "frD": "Votre conscience est bonne, mais quelques automatismes grignotent votre marge.",
      "frS": "« Dépenser avec joie pour ce que j’aime vraiment, et couper sans regret le superflu. »",
      "frL": [
        "Gardez 1 budget plaisir assumé et coupez 2 dépenses automatiques.",
        "Affectez 50 % de toute prime ou hausse à votre futur vous.",
        "Faites un point compte calme de 5 minutes par semaine."
      ]
    },
    "high": {
      "enT": "Quiet Financial Autonomy — Immune to Status Games",
      "enD": "You spend according to your own values rather than social pressure or stress rebounds.",
      "enS": "\"Freedom of time is worth more than any status upgrade.\"",
      "enL": [
        "Keep your automated payday system running effortlessly.",
        "Enjoy your planned treats with zero guilt.",
        "Check in quarterly with your long-term Future Self goals."
      ],
      "koT": "단단한 소비 자율성 — 남의 시선 게임에서 자유로운 상태",
      "koD": "사회적 압박이나 감정 보상이 아닌 나만의 가치 기준대로 여유롭게 소비하고 있습니다.",
      "koS": "\"내 시간의 자유가 그 어떤 과시적 업그레이드보다 값지다.\"",
      "koL": [
        "이미 잘 작동 중인 월급날 자동 분리 시스템을 유지하세요.",
        "계획한 즐거움에는 죄책감 없이 온전히 만족하세요.",
        "분기마다 한 번씩 장기 미래의 나 목표와 방향만 점검하세요."
      ],
      "zhT": "清醒的财务自主权 — 免疫攀比游戏",
      "zhD": "你按自己的真实价值观消费，完全不被同辈压力或情绪反弹绑架。",
      "zhS": "“时间的自由远比任何面子升级更值钱。”",
      "zhL": [
        "保持现有的发薪日自动化节奏。",
        "毫无负担地享受计划内的美好体验。",
        "每季度与长期目标轻松核对一次方向。"
      ],
      "jaT": "静かな経済的自律 — 見栄のゲームから自由な状態",
      "jaD": "周囲の目ではなく自分の価値観で心地よくお金を使えています。",
      "jaS": "「時間の自由は、どんな見栄のアップグレードよりも価値がある。」",
      "jaL": [
        "うまく回っている自動先取りの仕組みを継続しましょう。",
        "計画した楽しみには罪悪感なく満足してください。",
        "四半期ごとに長期目標とのズレだけ軽く確認しましょう。"
      ],
      "esT": "Autonomía financiera serena — Inmune a juegos de estatus",
      "esD": "Gastas según tus propios valores y no por presión social o rebote de estrés.",
      "esS": "\"La libertad de tiempo vale más que cualquier mejora de estatus.\"",
      "esL": [
        "Mantén funcionando sin esfuerzo tu sistema automático de cobro.",
        "Disfruta tus gustos planificados con cero culpa.",
        "Revisa cada trimestre tus metas de largo plazo con tu Yo Futuro."
      ],
      "ptT": "Autonomia financeira tranquila — Imune a jogos de status",
      "ptD": "Você gasta conforme seus próprios valores, não por pressão social ou rebote de estresse.",
      "ptS": "\"Liberdade de tempo vale muito mais do que qualquer upgrade de status.\"",
      "ptL": [
        "Mantenha seu sistema automático do dia do pagamento rodando leve.",
        "Curta seus agrados planejados com zero culpa.",
        "Faça check-ins trimestrais com suas metas de longo prazo do Eu Futuro."
      ],
      "deT": "Stille finanzielle Autonomie — Immun gegen Status-Spiele",
      "deD": "Du gibst nach eigenen Werten aus statt aus Gruppendruck oder Frust.",
      "deS": "„Zeitliche Freiheit ist mehr wert als jedes Status-Upgrade.“",
      "deL": [
        "Lass dein automatisches Gehaltstag-System entspannt weiterlaufen.",
        "Genieße geplante Freuden ohne jedes schlechte Gewissen.",
        "Prüfe einmal im Quartal deine langfristige Richtung."
      ],
      "frT": "Autonomie financière sereine — Libre des jeux de statut",
      "frD": "Vous dépensez selon vos propres valeurs sans pression sociale ni achat compensatoire.",
      "frS": "« La liberté de temps vaut plus que n’importe quel symbole de statut. »",
      "frL": [
        "Laissez tourner votre système automatique du jour de paie.",
        "Profitez de vos plaisirs planifiés sans culpabilité.",
        "Faites un point trimestriel avec vos projets de fond."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_payday_creep_v1";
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
      window.gtag('event', "payday_creep_check_complete", { tool_slug: "payday-lifestyle-creep-money-envy-check", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/payday-lifestyle-creep-money-envy-check.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "payday-lifestyle-creep-money-envy-check", filename: "dopabrain-payday-lifestyle-creep-money-envy-check-card.png",
        badge: "BEHAVIORAL ECONOMICS • PAYDAY SPLURGE & LIFESTYLE-CREEP AUDIT", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#10b981", accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();