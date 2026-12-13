/* Emotional Bandwidth & Daily Capacity Gauge
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "chip3": "100% Private (Local)",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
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
    "savedCard": "1080×1920 PNG Summary Card saved!",
    "title": "Emotional Bandwidth & Daily Capacity Gauge | DopaBrain",
    "metaDesc": "Measure today’s mental, sensory, social, decision, and body battery load locally and get a traffic-light boundary script.",
    "kicker": "CONSERVATION OF RESOURCES • CAPACITY GAUGE",
    "heroTitle": "Emotional Bandwidth & Daily Capacity Gauge",
    "heroLead": "Feeling mysteriously irritable over tiny messages? Check your 5 daily battery drains locally and get an instant warm low-bandwidth script.",
    "chip1": "5 Battery Drains",
    "chip2": "Traffic-Light Script",
    "step1Badge": "STEP 1 • CHECK TODAY’S BANDWIDTH DRAINS (1 = FRESH, 5 = DEPLETED)",
    "step1Title": "How heavy are your 5 energy tanks feeling right now?",
    "inputLabel": "Optional: 1 non-urgent demand I will defer to protect my battery today (100% local):",
    "ctaBtn": "Check My Remaining Bandwidth",
    "resultBadge": "STEP 2 • YOUR TRAFFIC-LIGHT CAPACITY & BOUNDARY SCRIPT",
    "noteTitle": "Demand Deferred Today",
    "meterLabel": "Remaining Daily Bandwidth",
    "scriptTitle": "Warm Traffic-Light Message (Copy & Send Without Over-Explaining)",
    "stepsTitle": "3 Moves to Protect Remaining Energy Today",
    "stickyTitle": "Often drained faster by noise, lights, or people’s moods?",
    "stickySub": "Explore your sensory profile with the free HSP Test",
    "stickyBtn": "HSP Test →"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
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
    "savedCard": "1080×1920 요약 카드를 저장했습니다!",
    "title": "오늘의 정서 대역폭·일일 에너지 잔량 게이지 | DopaBrain",
    "metaDesc": "정신·감각·관계·결정·신체 피로 5가지 소진 축을 30초 만에 점검하고 상대방 기분을 해치지 않는 저전력 모드 경계 문장을 받으세요.",
    "kicker": "자원 보존 심리학 · 일일 에너지 게이지",
    "heroTitle": "오늘의 정서 대역폭·일일 에너지 잔량 게이지",
    "heroLead": "별것 아닌 톡 하나에도 유독 예민하고 버겁나요? 오늘 5가지 배터리 소모량을 점검하고 신호등 맞춤 경계 문장을 바로 복사하세요.",
    "chip1": "5대 배터리 소모",
    "chip2": "신호등 경계 멘트",
    "step1Badge": "1단계 • 오늘의 에너지 소진도 점검 (1 = 여유로움, 5 = 바닥남)",
    "step1Title": "지금 내 5가지 에너지 탱크는 얼마나 비어 있나요?",
    "inputLabel": "선택: 남은 에너지를 지키기 위해 오늘 미룰 덜 급한 일 1가지 (100% 로컬):",
    "ctaBtn": "내 남은 정서 대역폭 확인하기",
    "resultBadge": "2단계 • 오늘의 신호등 상태 & 따뜻한 경계 문장",
    "noteTitle": "오늘 부드럽게 미룰 일",
    "meterLabel": "남은 일일 에너지 대역폭",
    "scriptTitle": "구구절절 해명 없는 따뜻한 신호등 멘트 (복사해서 바로 전송)",
    "stepsTitle": "오늘 남은 배터리를 지키는 3가지 보호 행동",
    "stickyTitle": "평소 소음·빛·타인의 감정 변화에 남들보다 빨리 방전되나요?",
    "stickySub": "무료 HSP 감각 민감성 테스트로 내 기질 확인하기",
    "stickyBtn": "HSP 테스트 →"
  },
  "zh": {
    "chip3": "100% 本地隐私",
    "step1Sub": "您的所有选择与笔记均 100% 保存在本地浏览器中，绝不上传任何服务器。",
    "skip": "跳至工具正文",
    "back": "← 225 心理健康实验室",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制话术",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学理论框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本互动工具属于教育科普类自我反思工作区，不构成临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制实用话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 总结卡片！",
    "title": "今日情绪带宽与能量容量仪表盘 | DopaBrain",
    "metaDesc": "在本地自查大脑、感官、社交、决策与身体 5 项耗电，立刻生成不伤感情的低电量边界回复。",
    "kicker": "心理资源管理 • 情绪容量仪表盘",
    "heroTitle": "今日情绪带宽与能量容量仪表盘",
    "heroLead": "一点小消息就突然觉得烦躁想关机？本地自测 5 项耗电压力，一键复制温和的“低电量边界话术”。",
    "chip1": "5 项电量消耗",
    "chip2": "红绿灯话术",
    "step1Badge": "第 1 步 • 评估今日耗电信号（1 = 充足，5 = 告急）",
    "step1Title": "此刻你的 5 个精力槽有多疲惫？",
    "inputLabel": "可选：今天为保护电量打算延后的一件非紧急事项（100% 本地）：",
    "ctaBtn": "查看剩余情绪带宽",
    "resultBadge": "第 2 步 • 红绿灯状态与边界沟通话术",
    "noteTitle": "今日延后事项",
    "meterLabel": "今日剩余情绪带宽",
    "scriptTitle": "不伤感情的低电量回复话术（无需过度解释）",
    "stepsTitle": "今天立刻保护剩余电量的 3 个动作",
    "stickyTitle": "你是否经常对噪音、光线和他人情绪格外敏感消耗？",
    "stickySub": "打开免费 HSP 高敏感自测",
    "stickyBtn": "HSP 自测 →"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "step1Sub": "入力した回答やメモはブラウザ内のみで処理され、外部サーバーには一切送信されません。",
    "skip": "ツール本文へスキップ",
    "back": "← 225ウェルネスラボ",
    "langLabel": "言語：",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "フレーズをコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己振り返り注記：",
    "discText": "本ツールは教育目的のセルフチェックであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "フレーズをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNGカードを保存しました！",
    "title": "今日の感情帯域・エネルギー残量ゲージ | DopaBrain",
    "metaDesc": "思考・感覚・対人・決断・体の消耗をローカルで点検し、相手を傷つけずに休む低電力メッセージをすぐコピーできます。",
    "kicker": "エネルギー保存心理学 • キャパシティゲージ",
    "heroTitle": "今日の感情帯域・エネルギー残量ゲージ",
    "heroLead": "些細な連絡にもイライラや重さを感じますか？5つの消耗軸を測り、今の残量に合ったやさしい境界線フレーズを生成します。",
    "chip1": "5つの消耗軸",
    "chip2": "信号機フレーズ",
    "step1Badge": "STEP 1 • 今日の消耗度を点検（1 = 余裕、5 = 消耗）",
    "step1Title": "今あなたの5つのエネルギータンクはどれくらい疲れていますか？",
    "inputLabel": "任意：バッテリーを守るため今日先送りする急ぎでない用事（100%ローカル）：",
    "ctaBtn": "残りエネルギー帯域をチェック",
    "resultBadge": "STEP 2 • 今日の信号機判定＆境界線スクリプト",
    "noteTitle": "今日先送りする用事",
    "meterLabel": "本日の残り感情帯域",
    "scriptTitle": "言い訳しすぎない丁寧な低電力メッセージ",
    "stepsTitle": "今日の残りバッテリーを守る3ステップ",
    "stickyTitle": "音・光・人の気分で人一倍疲れやすいと感じますか？",
    "stickySub": "無料のHSP繊細さん診断へ",
    "stickyBtn": "HSP診断 →"
  },
  "es": {
    "chip3": "100% Privado (Local)",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador — no se envía ningún dato personal.",
    "skip": "Ir a la herramienta",
    "back": "← Los 225 Laboratorios",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar guion",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no un diagnóstico clínico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Guion copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "title": "Medidor de Ancho de Banda Emocional y Capacidad Diaria | DopaBrain",
    "metaDesc": "Mide tu desgaste mental, sensorial, social y físico localmente y copia un mensaje amable de batería baja.",
    "kicker": "RECURSOS EMOCIONALES • MEDIDOR DE CAPACIDAD",
    "heroTitle": "Medidor de Ancho de Banda Emocional y Capacidad Diaria",
    "heroLead": "¿Te irritas por mensajes mínimos sin saber por qué? Mide tus 5 fugas de batería locales y copia un guion amable de baja energía.",
    "chip1": "5 fugas de energía",
    "chip2": "Guion semáforo",
    "step1Badge": "PASO 1 • MIDE TU DESGASTE HOY (1 = FRESCO, 5 = AGOTADO)",
    "step1Title": "¿Qué tan vacíos sientes hoy tus 5 depósitos de energía?",
    "inputLabel": "Opcional: 1 compromiso no urgente que aplazaré hoy (100% local):",
    "ctaBtn": "Calcular mi capacidad restante",
    "resultBadge": "PASO 2 • TU SEMÁFORO DE CAPACIDAD Y GUION",
    "noteTitle": "Compromiso aplazado hoy",
    "meterLabel": "Banda emocional disponible hoy",
    "scriptTitle": "Mensaje cálido de batería baja (sin justificarte de más)",
    "stepsTitle": "3 acciones para cuidar tu energía restante hoy",
    "stickyTitle": "¿Te agotas rápido ante ruido, luces o estados de ánimo ajenos?",
    "stickySub": "Explora tu sensibilidad con el Test HSP gratuito",
    "stickyBtn": "Test HSP →"
  },
  "pt": {
    "chip3": "100% Privado (Local)",
    "step1Sub": "Suas respostas ficam 100% privadas no navegador local — nenhum dado pessoal é enviado.",
    "skip": "Ir para a ferramenta",
    "back": "← Todos os 225 Laboratórios",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar cartão resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar roteiro",
    "shareBtn": "Compartilhar ferramenta",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Marcos psicológicos e referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Roteiro copiado!",
    "shared": "Link copiado!",
    "savedCard": "Cartão PNG 1080×1920 salvo!",
    "title": "Medidor de Banda Emocional e Capacidade Diária | DopaBrain",
    "metaDesc": "Avalie seu desgaste mental, sensorial, social e físico no navegador e copie uma mensagem gentil de baixa energia.",
    "kicker": "GESTÃO DE ENERGIA • MEDIDOR DE CAPACIDADE",
    "heroTitle": "Medidor de Banda Emocional e Capacidade Diária",
    "heroLead": "Irritado com mensagens pequenas sem motivo claro? Meça 5 ralos de bateria hoje e pegue um roteiro gentil de bateria baixa.",
    "chip1": "5 ralos de bateria",
    "chip2": "Roteiro semáforo",
    "step1Badge": "PASSO 1 • CHEQUE SEUS RALOS DE HOJE (1 = LEVE, 5 = ESGOTADO)",
    "step1Title": "Como estão seus 5 tanques de energia neste momento?",
    "inputLabel": "Opcional: 1 tarefa não urgente que vou adiar hoje (100% local):",
    "ctaBtn": "Medir minha banda emocional",
    "resultBadge": "PASSO 2 • SEU SEMÁFORO DE CAPACIDADE E LIMITE",
    "noteTitle": "Demanda adiada com calma hoje",
    "meterLabel": "Banda emocional restante hoje",
    "scriptTitle": "Mensagem gentil de bateria baixa (sem se justificar demais)",
    "stepsTitle": "3 passos para proteger o resto da sua energia hoje",
    "stickyTitle": "Sente que barulho, luzes e climas alheios te esgotam mais rápido?",
    "stickySub": "Faça grátis o Teste de Alta Sensibilidade (HSP)",
    "stickyBtn": "Teste HSP →"
  },
  "de": {
    "chip3": "100 % Lokal & Privat",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal in deinem Browser – es werden keine persönlichen Daten gesendet.",
    "skip": "Zum Tool springen",
    "back": "← Alle 225 Wellness-Labs",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Skript kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufige Fragen (FAQ)",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der bildungsorientierten Selbstreflexion und ersetzt keine medizinische Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "title": "Emotionale Bandbreite & Tageskapazitäts-Pegel | DopaBrain",
    "metaDesc": "Prüfe mentale, sensorische und soziale Akkustände lokal und kopiere ein freundliches Low-Battery-Skript ohne Rechtfertigung.",
    "kicker": "ENERGIEHAUSHALT • KAPAZITÄTS-PEGEL",
    "heroTitle": "Emotionale Bandbreite & Tageskapazitäts-Pegel",
    "heroLead": "Gereizt bei kleinsten Nachrichten? Prüfe 5 tägliche Akkulecks lokal und hol dir ein warmes Low-Battery-Skript.",
    "chip1": "5 Akkulecks",
    "chip2": "Ampel-Skript",
    "step1Badge": "SCHRITT 1 • HEUTIGE ERSCHÖPFUNG PRÜFEN (1 = FRISCH, 5 = LEER)",
    "step1Title": "Wie voll oder leer fühlen sich deine 5 Energietanks gerade an?",
    "inputLabel": "Optional: 1 nicht dringende Sache, die ich heute verschiebe (100 % lokal):",
    "ctaBtn": "Meine Restkapazität berechnen",
    "resultBadge": "SCHRITT 2 • DEIN AMPELSTATUS & GRENZ-SKRIPT",
    "noteTitle": "Heute bewusst verschoben",
    "meterLabel": "Verbleibende Tagesbandbreite",
    "scriptTitle": "Freundliche Low-Battery-Nachricht (ohne langes Erklären)",
    "stepsTitle": "3 Schritte zum Schutz deiner restlichen Energie heute",
    "stickyTitle": "Erschöpfen dich Lärm, Licht oder Stimmungen anderer schneller?",
    "stickySub": "Kostenlosen HSP-Sensibilitätstest starten",
    "stickyBtn": "HSP-Test →"
  },
  "fr": {
    "chip3": "100 % Local & Privé",
    "step1Sub": "Toutes vos réponses restent 100 % privées dans votre navigateur local — aucune donnée n’est envoyée.",
    "skip": "Aller à l’outil",
    "back": "← Les 225 Labos Bien-Être",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Note éditoriale d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif d’auto-réflexion, et non un diagnostic clinique.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "title": "Jauge de Bande Passante Émotionnelle & Capacité du Jour | DopaBrain",
    "metaDesc": "Mesurez vos réserves mentales, sensorielles et sociales localement et copiez un message chaleureux de batterie faible.",
    "kicker": "GESTION D’ÉNERGIE • JAUGE DE CAPACITÉ",
    "heroTitle": "Jauge de Bande Passante Émotionnelle & Capacité du Jour",
    "heroLead": "Agacé par de tout petits messages sans raison ? Évaluez 5 sources d’usure locale et obtenez un message doux de batterie faible.",
    "chip1": "5 sources d’usure",
    "chip2": "Script feu tricolore",
    "step1Badge": "ÉTAPE 1 • ÉVALUEZ VOTRE USURE DU JOUR (1 = FRAIS, 5 = À PLAT)",
    "step1Title": "À quel point vos 5 réservoirs d’énergie sont-ils sollicités ?",
    "inputLabel": "Optionnel : 1 demande non urgente que je reporte aujourd’hui (100 % local) :",
    "ctaBtn": "Vérifier ma bande passante",
    "resultBadge": "ÉTAPE 2 • VOTRE FEU TRICOLORE ET MESSAGE DE LIMITE",
    "noteTitle": "Demande reportée aujourd’hui",
    "meterLabel": "Bande passante disponible aujourd’hui",
    "scriptTitle": "Message chaleureux de batterie faible (sans sur-justifier)",
    "stepsTitle": "3 gestes pour protéger l’énergie restante aujourd’hui",
    "stickyTitle": "Vous saturez vite face au bruit, à la lumière ou aux émotions d’autrui ?",
    "stickySub": "Faites le Test HSP gratuit",
    "stickyBtn": "Test HSP →"
  },
  "ru": {
    "chip3": "100% локально",
    "step1Sub": "Все ответы остаются на 100% в вашем браузере и никуда не отправляются.",
    "skip": "Перейти к инструменту",
    "back": "← Все 225 практик",
    "langLabel": "Язык:",
    "resetBtn": "Сбросить",
    "storyBtn": "Сохранить карточку 1080×1920 (PNG)",
    "copyBtn": "Копировать фразу",
    "shareBtn": "Поделиться",
    "faqTitle": "Частые вопросы",
    "refTitle": "Научные источники и модели",
    "discTitle": "Примечание:",
    "discText": "Интерактивный инструмент для образовательной саморефлексии — не медицинский диагноз.",
    "privacy": "Конфиденциальность",
    "terms": "Условия",
    "copied": "Фраза скопирована!",
    "shared": "Ссылка скопирована!",
    "savedCard": "PNG-карточка 1080×1920 сохранена!",
    "title": "Индикатор эмоциональной ёмкости и запаса сил | DopaBrain",
    "heroTitle": "Индикатор эмоциональной ёмкости и запаса сил",
    "heroLead": "Оцените ментальную, сенсорную и социальную батарею за 30с и получите мягкий скрипт границ.",
    "metaDesc": "Оцените ментальную, сенсорную и социальную батарею за 30с и получите мягкий скрипт границ."
  },
  "hi": {
    "chip3": "100% लोकल प्राइवेट",
    "step1Sub": "आपके सभी उत्तर 100% आपके लोकल ब्राउज़र में रहते हैं—कोई भी निजी डेटा बाहर नहीं जाता।",
    "skip": "टूल पर जाएँ",
    "back": "← सभी 225 वेलनेस लैब",
    "langLabel": "भाषा:",
    "resetBtn": "रीसेट",
    "storyBtn": "1080×1920 कार्ड सहेजें (PNG)",
    "copyBtn": "स्क्रिप्ट कॉपी करें",
    "shareBtn": "टूल शेयर करें",
    "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
    "refTitle": "मनोवैज्ञानिक संदर्भ",
    "discTitle": "संपादकीय सूचना:",
    "discText": "यह शैक्षिक आत्म-चिंतन उपकरण है—चिकित्सकीय निदान नहीं।",
    "privacy": "गोपनीयता",
    "terms": "शर्तें",
    "copied": "स्क्रिप्ट कॉपी हो गई!",
    "shared": "टूल लिंक कॉपी हो गया!",
    "savedCard": "1080×1920 PNG कार्ड सहेजा गया!",
    "title": "भावनात्मक बैंडविड्थ और दैनिक क्षमता गेज | DopaBrain",
    "heroTitle": "भावनात्मक बैंडविड्थ और दैनिक क्षमता गेज",
    "heroLead": "30 सेकंड में मानसिक, संवेदी और सामाजिक बैटरी जांचें और विनम्र लो-एनर्जी सीमा संदेश पाएं।",
    "metaDesc": "30 सेकंड में मानसिक, संवेदी और सामाजिक बैटरी जांचें और विनम्र लो-एनर्जी सीमा संदेश पाएं।"
  },
  "id": {
    "chip3": "100% Privat Lokal",
    "step1Sub": "Semua jawaban tetap 100% privat di browser lokal Anda—tidak ada data pribadi yang dikirim.",
    "skip": "Lompat ke alat",
    "back": "← Semua 225 Wellness Lab",
    "langLabel": "Bahasa:",
    "resetBtn": "Atur Ulang",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin Teks",
    "shareBtn": "Bagikan Alat",
    "faqTitle": "Pertanyaan Umum",
    "refTitle": "Kerangka Psikologi & Referensi",
    "discTitle": "Catatan Editorial:",
    "discText": "Alat refleksi diri edukatif—bukan diagnosis medis.",
    "privacy": "Privasi",
    "terms": "Ketentuan",
    "copied": "Teks disalin!",
    "shared": "Tautan alat disalin!",
    "savedCard": "Kartu PNG 1080×1920 tersimpan!",
    "title": "Pengukur Kapasitas Emosional & Energi Harian | DopaBrain",
    "heroTitle": "Pengukur Kapasitas Emosional & Energi Harian",
    "heroLead": "Cek sisa baterai mental, sensorik, dan sosial dalam 30 detik plus skrip batasan hangat.",
    "metaDesc": "Cek sisa baterai mental, sensorik, dan sosial dalam 30 detik plus skrip batasan hangat."
  },
  "tr": {
    "chip3": "%100 Yerel Gizli",
    "step1Sub": "Tüm yanıtlarınız %100 yerel tarayıcınızda kalır; hiçbir kişisel veri sunucuya gönderilmez.",
    "skip": "Araca geç",
    "back": "← Tüm 225 Wellness Lab",
    "langLabel": "Dil:",
    "resetBtn": "Sıfırla",
    "storyBtn": "1080×1920 Özet Kartı Kaydet (PNG)",
    "copyBtn": "Metni Kopyala",
    "shareBtn": "Aracı Paylaş",
    "faqTitle": "Sık Sorulan Sorular",
    "refTitle": "Psikolojik Çerçeveler ve Kaynaklar",
    "discTitle": "Editoryal Uyarı:",
    "discText": "Bu araç eğitici öz-yansıtma amaçlıdır; tıbbi tanı yerine geçmez.",
    "privacy": "Gizlilik",
    "terms": "Koşullar",
    "copied": "Metin kopyalandı!",
    "shared": "Araç bağlantısı kopyalandı!",
    "savedCard": "1080×1920 PNG kart kaydedildi!",
    "title": "Duygusal Bant Genişliği ve Günlük Kapasite Ölçer | DopaBrain",
    "heroTitle": "Duygusal Bant Genişliği ve Günlük Kapasite Ölçer",
    "heroLead": "Zihinsel, duyusal ve sosyal pilinizi 30 saniyede ölçün; nazik düşük-enerji sınırı mesajı alın.",
    "metaDesc": "Zihinsel, duyusal ve sosyal pilinizi 30 saniyede ölçün; nazik düşük-enerji sınırı mesajı alın."
  }
};

  var AXES = [
  {
    "id": "mental_ram",
    "en": "Mental RAM Drain — Feeling like your working memory is full with open tabs & unfinished tasks",
    "ko": "두뇌 RAM 소진 — 머릿속에 열린 탭과 미완결 일이 가득 차서 새 정보가 안 들어옴",
    "zh": "大脑内存告急 — 脑子里挂满未完事项，新信息几乎塞不进去",
    "ja": "脳メモリ不足 — やりかけの用事で頭がいっぱいで新しい情報が入らない",
    "de": "Kopf-RAM voll — Gefühl, dass zu viele offene Tabs alles blockieren",
    "fr": "Mémoire vive saturée — Trop de tâches ouvertes bloquent toute nouvelle info",
    "es": "RAM mental llena — Sensación de tener demasiadas pestañas abiertas en la cabeza",
    "pt": "RAM mental lotada — Sensação de abas demais abertas travando novas ideias"
  },
  {
    "id": "sensory_drain",
    "en": "Sensory Overload — Noise, screens, bright lights, or chatter feeling noticeably sharp today",
    "ko": "감각 과부하 — 오늘따라 소음·형광등·말소리가 신경을 날카롭게 긁는 느낌",
    "zh": "感官过载 — 今天对噪音、强光或人声格外烦躁刺耳",
    "ja": "感覚の過負荷 — 今日はいつもより音・光・話し声が神経に刺さる",
    "de": "Reizüberflutung — Geräusche, Licht oder Stimmen wirken heute spürbar scharf",
    "fr": "Surcharge sensorielle — Bruits, écrans ou lumières paraissent agressifs",
    "es": "Sobrecarga sensorial — Hoy ruidos, luces o charlas se sienten demasiado intensos",
    "pt": "Sobrecarga sensorial — Barulho, luz ou conversas estão irritando mais hoje"
  },
  {
    "id": "social_drain",
    "en": "Social Battery Drain — Dreading small talk, calls, or replying to friendly messages",
    "ko": "대인 배터리 고갈 — 가벼운 안부 톡 답장이나 짧은 통화도 큰 에너지가 드는 느낌",
    "zh": "社交电量耗尽 — 连寒暄消息或短通话都觉得像跑了一场马拉松",
    "ja": "対人バッテリー切れ — 軽い雑談やLINE返信さえ重いタスクに感じる",
    "de": "Sozialakku leer — Selbst Smalltalk oder nette Chats kosten heute Überwindung",
    "fr": "Batterie sociale à plat — Même des messages sympas semblent lourds à gérer",
    "es": "Batería social baja — Responder mensajes amables hoy cuesta el doble",
    "pt": "Bateria social baixa — Responder mensagens leves hoje parece exigir esforço enorme"
  },
  {
    "id": "decision_drain",
    "en": "Decision Fatigue — Even choosing dinner or replying \"yes/no\" feels unusually taxing",
    "ko": "결정 피로 — 저녁 메뉴 고르기 같은 사소한 선택조차 버겁게 느껴짐",
    "zh": "决策疲劳 — 连决定晚饭吃什么或回一句“好/不好”都觉得费劲",
    "ja": "決断疲れ — 夕飯を決めるような小さな選択すら重たく感じる",
    "de": "Entscheidungsmüdigkeit — Selbst kleine Alltagswahlen fühlen sich zäh an",
    "fr": "Fatigue décisionnelle — Même choisir un repas demande un gros effort",
    "es": "Fatiga de decisión — Hasta elegir qué cenar hoy se siente pesado",
    "pt": "Fadiga de decisão — Até escolher o jantar hoje parece difícil"
  },
  {
    "id": "body_drain",
    "en": "Physical Battery — Poor sleep, skipped meals, jaw tension, or eye fatigue lowering baseline",
    "ko": "신체 배터리 저하 — 수면 부족·식사 거름·턱 긴장·눈 피로가 기본 체력을 깎음",
    "zh": "身体电量偏低 — 缺觉、饥饿、肩颈紧绷或眼疲劳拉低了底线",
    "ja": "身体バッテリー低下 — 寝不足・食事抜け・肩こり・目の疲れが響いている",
    "de": "Körperakku schwach — Schlafmangel, Hunger oder Verspannung drücken die Basis",
    "fr": "Batterie physique basse — Manque de sommeil, faim ou tensions abaissent le seuil",
    "es": "Batería física baja — Poco sueño, hambre o tensión muscular bajan tu margen",
    "pt": "Bateria física baixa — Sono curto, fome ou tensão no corpo reduzem a margem"
  }
];

  var TIERS = {
  "low": {
    "enT": "Red Zone (<38% Bandwidth) — Switch to Low-Power Mode Today",
    "enD": "Your reserves are genuinely low. Defer non-urgent favors, reduce sensory input for 20 minutes, and use the warm script below.",
    "enS": "\"I really care about this and want to give it real focus—I’m low on bandwidth today, so can we pick this up tomorrow?\"",
    "enL": [
      "Defer 1 non-urgent call or errand to tomorrow without apology.",
      "Dim lights/audio for 15 minutes and drink water with real food.",
      "Send the Low-Bandwidth script once instead of ghosting or snapping."
    ],
    "koT": "적색 경보 (대역폭 38% 미만) — 오늘은 즉시 \"저전력 모드\"로 전환하세요",
    "koD": "에너지 잔량이 실제로 매우 낮습니다. 급하지 않은 부탁은 내일로 미루고, 20분 저자극 휴식 후 아래 따뜻한 문장을 그대로 보내세요.",
    "koS": "\"이 일에 제대로 집중해서 답하고 싶어요. 오늘 에너지가 많이 소진되어 내일 오전에 이어서 이야기해도 될까요?\"",
    "koL": [
      "급하지 않은 약속·요청 1건은 미안함 없이 내일로 미루세요.",
      "15분간 조명과 소리를 줄이고 물과 따뜻한 음식을 챙기세요.",
      "읽씹이나 짜증 대신 위 저전력 안내 멘트 1줄을 미리 보내세요."
    ],
    "zhT": "红灯区（带宽 <38%）— 今天请立即切换“低功耗模式”",
    "zhD": "你的储备确实偏低。推迟非紧急事务，安静休息 20 分钟，直接复制下方温和话术。",
    "zhS": "“我很重视这件事，也想认真回复——今天精力见底了，我们明天再接着聊好吗？”",
    "zhL": [
      "把 1 件非紧急回复或跑腿推迟到明天。",
      "调暗灯光安静休息 15 分钟并补充水分与食物。",
      "发送上方低电量话术，避免硬撑回怼或干脆失联。"
    ],
    "jaT": "レッドゾーン（帯域38%未満）— 今日は「省電力モード」へ切り替えよう",
    "jaD": "エネルギー残量が本当に少ない状態です。急ぎでない用事は明日に回し、20分静かに休んで下の文面を活用してください。",
    "jaS": "「大切に向き合いたいのですが、今日はキャパが限界に近いため明日改めてお返事してもよいでしょうか？」",
    "jaL": [
      "急ぎでない返信や用事を1つ明日へ回す。",
      "15分間照明と音を落とし、水分と食事を摂る。",
      "イライラや既読スルーの前に省電力メッセージを1通送る。"
    ],
    "esT": "Zona Roja (<38%) — Activa hoy el Modo Bajo Consumo",
    "esD": "Tus reservas están realmente bajas. Pospón favores no urgentes, baja estímulos 20 min y usa este guion cálido.",
    "esS": "\"Me importa mucho esto y quiero darle atención real; hoy voy bajo de energía, ¿lo retomamos mañana?\"",
    "esL": [
      "Aplaza 1 recado o llamada no urgente hasta mañana sin excusas largas.",
      "Baja luces y sonido 15 minutos e hidrátate bien.",
      "Envía el mensaje cálido en lugar de desaparecer o contestar tenso."
    ],
    "ptT": "Zona Vermelha (<38%) — Ative o Modo Baixa Energia hoje",
    "ptD": "Suas reservas estão baixas de verdade. Adie demandas não urgentes, reduza estímulos por 20 min e use o roteiro abaixo.",
    "ptS": "\"Eu me importo com isso e quero dar atenção de verdade; hoje estou sem banda, podemos retomar amanhã?\"",
    "ptL": [
      "Adie 1 tarefa ou ligação não urgente para amanhã sem culpa.",
      "Diminua luz e som por 15 minutos e beba água.",
      "Envie o texto de bateria baixa antes de sumir ou responder ríspido."
    ],
    "deT": "Rote Zone (<38 % Bandbreite) — Heute in den Energiesparmodus",
    "deD": "Deine Reserven sind wirklich knapp. Verschiebe Unwichtiges, reduziere Reize für 20 Minuten und nutze das Skript.",
    "deS": "„Mir liegt das am Herzen und ich möchte es gut machen – heute ist mein Akku leer, können wir das morgen fortsetzen?“",
    "deL": [
      "Verschiebe 1 nicht dringende Bitte ohne lange Rechtfertigung auf morgen.",
      "Dimme Licht und Ton für 15 Minuten und trinke etwas.",
      "Sende das Low-Battery-Skript statt zu verstummen oder gereizt zu antworten."
    ],
    "frT": "Zone Rouge (<38 %) — Passez en mode économie d’énergie aujourd’hui",
    "frD": "Vos réserves sont vraiment basses. Reportez le non-urgent, réduisez les stimulations 20 min et envoyez ce message doux.",
    "frS": "« Ce sujet compte pour moi et je veux y répondre avec attention — je manque d’énergie aujourd’hui, on reprend demain ? »",
    "frL": [
      "Reportez 1 appel ou service non urgent à demain sans sur-expliquer.",
      "Baissez lumières et sons 15 minutes et hydratez-vous.",
      "Envoyez le message doux plutôt que de disparaître ou répondre sèchement."
    ]
  },
  "mid": {
    "enT": "Amber Zone (38–69% Bandwidth) — Pace Yourself & Guard Recovery",
    "enD": "You have enough capacity for core priorities, not for extra surprises. Keep clear boundaries around evening commitments.",
    "enS": "\"I can handle the priority piece today; extra additions will need to wait until tomorrow.\"",
    "enL": [
      "Pick only 2 \"must-do\" items for the rest of today.",
      "Take a 10-minute silent walk or breathing break before evening.",
      "Keep tonight low-input so tomorrow starts green."
    ],
    "koT": "황색 주의 구간 (38~69%) — 핵심만 처리하고 저녁 회복을 지키세요",
    "koD": "꼭 필요한 일은 해낼 수 있지만 갑작스러운 추가 요청까지 받으면 방전될 구간입니다. 오늘 해야 할 일은 2개만 남기세요.",
    "koS": "\"오늘 핵심 건까지는 잘 처리할 수 있습니다. 추가 요청은 내일 일정으로 잡는 게 좋겠습니다.\"",
    "koL": [
      "오늘 남은 시간 필수 완료 목록은 딱 2개만 남기세요.",
      "저녁 일정 전 10분 무음 산책이나 호흡 휴식을 끼워 넣으세요.",
      "내일 녹색 상태로 시작하도록 오늘 밤 자극을 낮추세요."
    ],
    "zhT": "黄灯区（38–69%）— 守住重点，保护晚间恢复",
    "zhD": "你的精力够处理核心任务，但难以承受临时加塞。今天只保留两件必做事项。",
    "zhS": "“今天我能稳妥完成手头重点；新增需求需要排到明天处理。”",
    "zhL": [
      "今天余下时间只保留 2 件必须完成的事。",
      "傍晚前安排 10 分钟安静散步或呼吸暂停。",
      "今晚保持低刺激，让明天满电回归。"
    ],
    "jaT": "イエローゾーン（38〜69%）— 優先事項に絞り、夜の回復を守ろう",
    "jaD": "大事な用事はこなせますが、突発的な追加対応は消耗につながります。残りの必須タスクを2つに絞りましょう。",
    "jaS": "「今日の優先事項までは対応できますが、追加分は明日改めて調整させてください。」",
    "jaL": [
      "今日の残りで「絶対にやること」を2つだけに絞る。",
      "夕方前に10分の静かな散歩や深呼吸タイムを入れる。",
      "今夜は低刺激で過ごし、明日のグリーン状態へつなぐ。"
    ],
    "esT": "Zona Ámbar (38–69%) — Dosifica el paso y cuida tu cierre del día",
    "esD": "Tienes margen para lo esencial, pero no para imprevistos extra. Reduce la lista a 2 prioridades claras.",
    "esS": "\"Hoy puedo cubrir lo prioritario; cualquier extra lo pasamos a mañana.\"",
    "esL": [
      "Deja solo 2 tareas imprescindibles para el resto del día.",
      "Haz una pausa silenciosa de 10 min antes de la noche.",
      "Protege una noche tranquila para amanecer en verde."
    ],
    "ptT": "Zona Amarela (38–69%) — Dose o ritmo e proteja o fim do dia",
    "ptD": "Há energia para o essencial, mas extras de última hora podem esgotar você. Fique em 2 prioridades reais.",
    "ptS": "\"Consigo entregar a prioridade de hoje; extras ficam para amanhã com mais calma.\"",
    "ptL": [
      "Deixe apenas 2 entregas essenciais para o restante do dia.",
      "Faça 10 min de pausa silenciosa antes da noite.",
      "Mantenha a noite leve para acordar na zona verde amanhã."
    ],
    "deT": "Gelbe Zone (38–69 %) — Tempo drosseln & Erholung schützen",
    "deD": "Für Kernaufgaben reicht der Akku, für spontane Extras eher nicht. Streiche alles bis auf 2 Prioritäten.",
    "deS": "„Das Wichtigste schaffe ich heute gut; zusätzliche Punkte schieben wir auf morgen.“",
    "deL": [
      "Behalte heute nur noch 2 echte Muss-Aufgaben auf der Liste.",
      "Gönne dir 10 Minuten ruhige Bildschirmpause vor dem Abend.",
      "Halte den Abend reizarm für einen grünen Start morgen."
    ],
    "frT": "Zone Orange (38–69 %) — Dosez l’effort et protégez la soirée",
    "frD": "Vous avez de quoi gérer l’essentiel, pas les imprévus en cascade. Limitez la journée à 2 priorités claires.",
    "frS": "« Je peux gérer la priorité d’aujourd’hui ; le reste passera demain. »",
    "frL": [
      "Ne gardez que 2 tâches vraiment indispensables aujourd’hui.",
      "Prenez 10 min de marche calme ou respiration avant le soir.",
      "Gardez une soirée douce pour repartir au vert demain."
    ]
  },
  "high": {
    "enT": "Green Zone (70%+ Bandwidth) — Strong Capacity & Calm Buffer",
    "enD": "Your mental, sensory, and physical tanks are well-supported. Invest selectively rather than over-committing your surplus.",
    "enS": "\"I have solid capacity today—and I still choose meaningful focus over saying yes to everything.\"",
    "enL": [
      "Use this clear window for 1 meaningful conversation or deep project.",
      "Keep micro-breaks so surplus energy doesn’t turn into burnout.",
      "Protect your bedtime anchor tonight to keep the green streak alive."
    ],
    "koT": "녹색 여유 구간 (70% 이상) — 건강한 에너지와 여유 버퍼가 충분합니다",
    "koD": "정신·감각·신체 배터리 균형이 매우 좋습니다. 남은 여력을 무작정 다 소진하지 말고 가장 의미 있는 일 1가지에 투자하세요.",
    "koS": "\"오늘 충분한 에너지가 있지만, 모든 부탁에 예스하기보다 의미 있는 한 곳에 집중한다.\"",
    "koL": [
      "오늘의 맑은 에너지로 미뤄둔 의미 있는 대화나 핵심 과제를 해치우세요.",
      "여유가 있을 때도 짧은 휴식을 챙겨 과열을 예방하세요.",
      "오늘 밤 취침 시간을 지켜 내일도 녹색 컨디션을 이어가세요."
    ],
    "zhT": "绿灯区（带宽 70%+）— 精力充沛且缓冲充足",
    "zhD": "你的身心感官储备充足。请将充沛精力优先投向高价值事项，而不是盲目答应所有请求。",
    "zhS": "“今天我的电量很充足，但我依然只把时间留给真正重要的事。”",
    "zhL": [
      "用这份清醒完成 1 件重要深度项目或真诚对话。",
      "精力充沛时也保留短休，防止隐性透支。",
      "守住今晚作息时间，延续高电量状态。"
    ],
    "jaT": "グリーンゾーン（帯域70%+）— 十分な余力と穏やかな安定感",
    "jaD": "心・感覚・体のバッテリーがしっかり満たされています。余力を無制限に配らず、大切な1つに注ぎましょう。",
    "jaS": "「今日は十分な余力がある。だからこそ全てにイエスと言わず本質に使う。」",
    "jaL": [
      "このクリアなエネルギーで大切な対話や深い仕事を1つ進める。",
      "調子が良い日ほど短い休憩を挟んで消耗を防ぐ。",
      "今夜の就寝リズムを守り、グリーン状態を維持する。"
    ],
    "esT": "Zona Verde (70%+) — Buena reserva y margen emocional",
    "esD": "Tus depósitos mentales, sensoriales y físicos están bien respaldados. Invierte el excedente con intención sin saturarte.",
    "esS": "\"Tengo buena energía hoy, y elijo enfocarla en lo valioso en vez de decir sí a todo.\"",
    "esL": [
      "Aprovecha esta claridad para una charla importante o proyecto profundo.",
      "Mantén pausas cortas para no gastar de más.",
      "Cuida tu hora de dormir esta noche para seguir en verde."
    ],
    "ptT": "Zona Verde (70%+) — Boa reserva e folga emocional",
    "ptD": "Seus tanques mentais, sensoriais e físicos estão bem abastecidos. Direcione o excedente com escolha em vez de aceitar tudo.",
    "ptS": "\"Tenho boa energia hoje — e continuo escolhendo qualidade em vez de dizer sim a tudo.\"",
    "ptL": [
      "Use essa clareza para uma conversa importante ou tarefa profunda.",
      "Mantenha pequenas pausas para não gastar tudo de vez.",
      "Proteja seu sono hoje para manter a sequência verde."
    ],
    "deT": "Grüne Zone (70 %+ Bandbreite) — Stabile Reserven & klarer Puffer",
    "deD": "Geist, Sinne und Körper sind gut aufgeladen. Setze den Überschuss gezielt ein, statt zu allem Ja zu sagen.",
    "deS": "„Ich habe heute starke Reserven – und wähle Fokus statt Überbuchung.“",
    "deL": [
      "Nutze diese Klarheit für ein wichtiges Gespräch oder tiefes Projekt.",
      "Halte kurze Pausen bei, damit der Überschuss nicht verpufft.",
      "Schütze deine Schlafenszeit für den nächsten grünen Tag."
    ],
    "frT": "Zone Verte (70 %+) — Belle réserve et sérénité disponible",
    "frD": "Vos réserves mentales, sensorielles et physiques sont solides. Investissez ce surplus avec choix plutôt que de tout accepter.",
    "frS": "« J’ai une belle énergie aujourd’hui, et je choisis l’essentiel plutôt que de dire oui à tout. »",
    "frL": [
      "Utilisez cette clarté pour un projet profond ou une vraie conversation.",
      "Gardez de courtes pauses pour ne pas épuiser votre avance.",
      "Protégez votre heure de coucher ce soir."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_emotional_bandwidth_v1";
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
      window.gtag('event', "emotional_bandwidth_complete", {
        tool_slug: "emotional-bandwidth-daily-capacity-gauge",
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
      var shareUrl = "https://dopabrain.com/portal/tools/emotional-bandwidth-daily-capacity-gauge.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "emotional-bandwidth-daily-capacity-gauge",
        filename: "dopabrain-emotional-bandwidth-daily-capacity-gauge-card.png",
        badge: "CONSERVATION OF RESOURCES • CAPACITY GAUGE",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#22c55e",
        accent2: "#f59e0b"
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
