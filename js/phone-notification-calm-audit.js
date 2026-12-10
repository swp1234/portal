/* Smartphone Alert & Digital Calm Notification Audit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Smartphone Alert & Digital Calm Notification Audit | DopaBrain",
    "metaDesc": "Feeling mentally scattered before noon from tiny red badges and vibration pings? Audit 5 smartphone interruption leaks locally and silence 80% of noise in 3 minutes.",
    "kicker": "DIGITAL MINIMALISM • ALERT HYGIENE AUDIT",
    "heroTitle": "Smartphone Alert & Digital Calm Notification Audit",
    "heroLead": "Feeling mentally scattered before noon from tiny red badges and vibration pings? Audit 5 smartphone interruption leaks locally and silence 80% of noise in 3 minutes.",
    "chip1": "5 Alert Leaks",
    "chip2": "3-Min Calm Settings",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE YOUR DAILY PHONE INTERRUPTIONS (1 = QUIET, 5 = CONSTANT)",
    "step1Title": "Which phone alerts are hijacking your attention without permission?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: 3 non-human apps whose notifications I will turn OFF right now (100% local):",
    "ctaBtn": "Generate My 3-Minute Calm Phone Plan",
    "resultBadge": "STEP 2 • YOUR CALM NOTIFICATION ARCHITECTURE",
    "noteTitle": "First 3 Apps to Silence Today",
    "meterLabel": "Attention Sanctuary Score",
    "scriptTitle": "Human-Only Notification Rule",
    "stepsTitle": "3 Immediate Phone Settings That Cut Daily Stress",
    "stickyTitle": "Ready to test a calm 30-minute phone-free focus window?",
    "stickySub": "Start the free Digital Detox Timer next",
    "stickyBtn": "Detox Timer →",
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
    "cardIdxLabel": "Index",
    "cardModeLabel": "Mode"
  },
  "ko": {
    "title": "스마트폰 알림 소음 점검 & 디지털 평온 감사 툴 | DopaBrain",
    "metaDesc": "오전부터 울리는 진동과 빨간 배지 숫자 때문에 집중이 산산조각 나나요? 5가지 알림 집중 누수를 점검하고 3분 만에 불필요한 소음의 80%를 정리하세요.",
    "kicker": "스마트폰 알림 정리 · 디지털 평온 감사 툴",
    "heroTitle": "스마트폰 알림 소음 점검 & 디지털 평온 감사 툴",
    "heroLead": "오전부터 울리는 진동과 빨간 배지 숫자 때문에 집중이 산산조각 나나요? 5가지 알림 집중 누수를 점검하고 3분 만에 불필요한 소음의 80%를 정리하세요.",
    "chip1": "5가지 알림 누수",
    "chip2": "3분 평온 설정",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 일상 스마트폰 알림 방해 점검 (1 = 고요함, 5 = 쉴 새 없음)",
    "step1Title": "지금 내 허락 없이 주의력을 빼앗아 가는 스마트폰 알림은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 지금 바로 알림을 끌 비(非)사람 앱 3가지 (100% 로컬):",
    "ctaBtn": "내 3분 스마트폰 평온 설정 플랜 보기",
    "resultBadge": "2단계 • 디지털 평온 알림 아키텍처",
    "noteTitle": "오늘 가장 먼저 알림을 끌 앱 3가지",
    "meterLabel": "주의력 고요함 지수",
    "scriptTitle": "사람 중심 알림 필터 원칙",
    "stepsTitle": "3분 만에 하루 집중력을 되살리는 설정 3가지",
    "stickyTitle": "알림을 정리한 김에 30분 폰 프리 디지털 디톡스를 바로 시작해 볼까요?",
    "stickySub": "무료 디지털 디톡스 타이머로 고요한 집중 체험하기",
    "stickyBtn": "디톡스 타이머 →",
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
    "cardIdxLabel": "지수",
    "cardModeLabel": "단계"
  },
  "zh": {
    "title": "手机通知降噪与数字清净审计工具 | DopaBrain",
    "heroTitle": "手机通知降噪与数字清净审计",
    "heroLead": "一上午不断被小振动与小红点打得注意力支离破碎？本地审计 5 大手机分心渗漏点，照着清单 3 分钟一口气消音 80% 无用噪音。",
    "back": "← 心理健康实验室",
    "chip3": "100% 本地隐私",
    "skip": "跳至工具正文",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制脚本",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本交互工作区为教育性自我反思工具，不构成临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制定制方案脚本！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 卡片！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "模式",
    "metaDesc": "还没到中午就被红点数字和不停振动的提示弄得心神涣散？本地评估 5 类手机打断漏斗，用 3 分钟关掉 80% 无效推送噪音。",
    "kicker": "数字极简主义 • 通知卫生审计",
    "chip1": "5 大提醒噪音源",
    "chip2": "3 分钟清净设置",
    "step1Badge": "第 1 步 • 评估日常手机打断频率（1 = 静谧，5 = 响个不停）",
    "step1Title": "眼下是哪类手机提示最常不经同意就抢走你的注意力？",
    "step1Sub": "回答与清单 100% 仅保存在本地浏览器，没有任何私人应用数据会外传。",
    "inputLabel": "选填：我决定现在就立刻关闭推送的 3 个非真人软件（100% 本地）：",
    "ctaBtn": "生成我的 3 分钟清净手机设置方案",
    "resultBadge": "第 2 步 • 你的清净专注通知架构",
    "noteTitle": "今天最先动手关通知的 3 个应用",
    "meterLabel": "注意力净土守护指数",
    "scriptTitle": "“只保留真人联络”通知筛选守则",
    "stepsTitle": "3 分钟马上拉低日常焦躁的手机关键设置",
    "stickyTitle": "通知关干净后，要不要顺手开启一段 30 分钟无手机专注试炼？",
    "stickySub": "打开免费数字排毒专注计时器体验清爽心流",
    "stickyBtn": "数字排毒 →"
  },
  "ja": {
    "title": "スマホ通知ノイズ＆デジタル静寂監査ツール | DopaBrain",
    "heroTitle": "スマホ通知ノイズ・静寂監査ツール",
    "heroLead": "昼前にすでに通知音と赤いバッジで頭が散らかっていませんか？5つのスマホ割り込み習慣をローカルで点検し、3分でノイズの80%をカットしましょう。",
    "back": "← メンタルウェルネス・ラボ",
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カード保存 (PNG)",
    "copyBtn": "文面をコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己省察に関する注記:",
    "discText": "本ツールは教育目的の自己省察ワークスペースであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "カスタム文面をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNG カードを保存しました！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "モード",
    "metaDesc": "午前中から鳴り続ける通知や赤い未読バッジで集中がズタズタですか？5つのスマホ割り込み漏れを点検し、3分で不要な通知の80%を静かにします。",
    "kicker": "デジタル・ミニマリズム • 通知衛生チェック",
    "chip1": "5つの通知漏れ",
    "chip2": "3分静寂設定",
    "step1Badge": "STEP 1 • 日常のスマホ割り込み頻度を点検（1 = 静か、5 = 絶え間ない）",
    "step1Title": "今、あなたの許可なく集中を横取りしている通知はどれですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部サーバーには一切送信されません。",
    "inputLabel": "任意：今すぐ通知をOFFにする「人以外」のアプリ3つ（100% ローカル）：",
    "ctaBtn": "3分スマホ静寂プランを作成",
    "resultBadge": "STEP 2 • デジタル静寂の通知設計図",
    "noteTitle": "今日最初に通知を切るアプリ3つ",
    "meterLabel": "注意の聖域・静寂度",
    "scriptTitle": "「生身の人間と予定だけ」を通す通知ルール",
    "stepsTitle": "毎日のストレスを即下げる 3 つのスマホ設定",
    "stickyTitle": "通知を絞ったら、30分のスマホ抜き集中タイムを試しますか？",
    "stickySub": "無料デジタルデトックスタイマーで静けさを体感",
    "stickyBtn": "デトックスへ →"
  },
  "es": {
    "skip": "Ir a la herramienta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Auditoría de Alertas del Móvil y Calma Digital | DopaBrain",
    "heroTitle": "Auditoría de Notificaciones del Móvil y Calma Digital",
    "heroLead": "¿Mente dispersa antes del mediodía por puntitos rojos y vibraciones? Evalúa 5 fugas de atención en tu móvil en local y apaga el 80 % del ruido en 3 minutos.",
    "metaDesc": "¿Disperso antes de mediodía por globos rojos y vibraciones? Audita 5 fugas de notificación en local y silencia el 80 % del ruido digital en 3 minutos.",
    "kicker": "MINIMALISMO DIGITAL • HIGIENE DE NOTIFICACIONES",
    "chip1": "5 Fugas de Alerta",
    "chip2": "Ajuste en 3 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TUS INTERRUPCIONES DIARIAS DEL MÓVIL (1 = CALMA, 5 = CONSTANTE)",
    "step1Title": "¿Qué avisos del teléfono secuestran tu atención sin permiso?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: 3 apps no humanas cuyas notificaciones apagaré AHORA mismo (100 % local):",
    "ctaBtn": "Crear Plan de Móvil en Calma (3 Min)",
    "resultBadge": "PASO 2 • TU ARQUITECTURA DE NOTIFICACIONES EN CALMA",
    "noteTitle": "Primeras 3 Apps para Silenciar Hoy",
    "meterLabel": "Puntuación de Santuario Atencional",
    "scriptTitle": "Regla de Notificaciones «Solo Humanos»",
    "stepsTitle": "3 Ajustes Inmediatos que Reducen el Estrés Diario",
    "stickyTitle": "¿Listo para probar 30 minutos tranquilos sin mirar el teléfono?",
    "stickySub": "Inicia gratis el Temporizador de Desconexión Digital",
    "stickyBtn": "Timer Détox →"
  },
  "pt": {
    "skip": "Ir para a ferramenta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Auditoria de Notificações do Celular e Calma Digital | DopaBrain",
    "heroTitle": "Auditoria de Notificações do Celular e Calma Digital",
    "heroLead": "Sentindo a mente fragmentada antes mesmo do almoço com vibrações e pontinhos vermelhos? Audite 5 drenos localmente e corte 80 % do ruído em 3 minutos.",
    "metaDesc": "Disperso antes do meio-dia por bolinhas vermelhas e alertas? Audite 5 vazamentos de atenção localmente e silencie 80 % do barulho em 3 minutos.",
    "kicker": "MINIMALISMO DIGITAL • HIGIENE DE ALERTAS",
    "chip1": "5 Vazamentos de Alerta",
    "chip2": "Ajustes em 3 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • MEÇA SUAS INTERRUPÇÕES NO CELULAR (1 = CALMO, 5 = CONSTANTE)",
    "step1Title": "Quais alertas do telefone sequestram seu foco sem pedir licença?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: 3 apps não humanos cujas notificações vou desligar AGORA (100 % local):",
    "ctaBtn": "Gerar Plano de Celular Calmo (3 Min)",
    "resultBadge": "PASSO 2 • SUA ARQUITETURA DE NOTIFICAÇÕES CALMAS",
    "noteTitle": "Primeiros 3 Apps para Silenciar Hoje",
    "meterLabel": "Índice de Santuário de Atenção",
    "scriptTitle": "Regra de Alertas «Somente Humanos»",
    "stepsTitle": "3 Ajustes Imediatos que Cortam o Estresse Diário",
    "stickyTitle": "Pronto para testar 30 minutos leves longe do celular?",
    "stickySub": "Inicie grátis o Timer de Detox Digital",
    "stickyBtn": "Timer Detox →"
  },
  "de": {
    "title": "Smartphone-Meldungs- & Digital-Ruhe-Audit | DopaBrain",
    "heroTitle": "Smartphone-Benachrichtigungs-Ruhe-Audit",
    "heroLead": "Vor Mittag schon zerfahren wegen roter Punkte und ständiger Vibrationen? Prüfe 5 Handy-Störquellen lokal und schalte 80 % unnötigen Lärms in 3 Minuten aus.",
    "back": "← Mental-Wellness-Labor",
    "chip3": "100 % Privat (Lokal)",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Infokarte speichern (PNG)",
    "copyBtn": "Text kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Referenzen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieser interaktive Bereich dient der edukativen Selbstreflexion und ersetzt keine klinische Diagnose oder Behandlung.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Plan-Text kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Modus",
    "metaDesc": "Schon vormittags zerstreut durch rote Zähler und dauerndes Brummen? Bewerte 5 Handy-Störquellen lokal und schalte 80 % des Lärms in 3 Minuten stumm.",
    "kicker": "DIGITALER MINIMALISMUS • PING-HYGIENE",
    "chip1": "5 Stör-Kanäle",
    "chip2": "3-Min-Ruhe-Setup",
    "step1Badge": "SCHRITT 1 • TÄGLICHE HANDY-UNTERBRECHUNGEN PRÜFEN (1 = RUHIG, 5 = DAUERFEUER)",
    "step1Title": "Welche Handy-Hinweise kapern deine Aufmerksamkeit gerade ungefragt?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: 3 Nicht-Mensch-Apps, deren Pings ich sofort abstelle (100 % lokal):",
    "ctaBtn": "Meinen 3-Minuten-Ruheplan erstellen",
    "resultBadge": "SCHRITT 2 • DEINE RUHIGE BENACHRICHTIGUNGS-ARCHITEKTUR",
    "noteTitle": "Erste 3 Apps zum Stummschalten heute",
    "meterLabel": "Schutz der Aufmerksamkeitsruhe",
    "scriptTitle": "Nur-Menschen-Regel für Benachrichtigungen",
    "stepsTitle": "3 sofortige Handy-Einstellungen gegen Alltagsstress",
    "stickyTitle": "Bereit für ein ruhiges 30-Minuten-Fokusfenster ohne Smartphone?",
    "stickySub": "Starte als Nächstes den kostenlosen Digital-Detox-Timer",
    "stickyBtn": "Detox-Timer →"
  },
  "fr": {
    "title": "Audit Notifications Mobile & Calme Numérique | DopaBrain",
    "heroTitle": "Audit Notifications & Calme Numérique",
    "heroLead": "L’esprit dispersé avant même déjeuner à cause des pastilles rouges et vibrations ? Évaluez 5 sources d’interruption en local et coupez 80 % du bruit en 3 min.",
    "back": "← Labo Bien-Être Mental",
    "chip3": "100 % Privé (Local)",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer carte Résumé 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques & références",
    "discTitle": "Avertissement éditorial d’autoréflexion :",
    "discText": "Cet espace interactif est un outil pédagogique d’autoréflexion, non un diagnostic clinique ni un traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "cardIdxLabel": "Indice",
    "cardModeLabel": "Mode",
    "metaDesc": "Déjà éparpillé(e) avant midi par les pastilles rouges et vibrations ? Auditez 5 fuites d’attention mobile en local et coupez 80 % du bruit en 3 minutes.",
    "kicker": "MINIMALISME NUMÉRIQUE • HYGIÈNE DES ALERTES",
    "chip1": "5 fuites d’alertes",
    "chip2": "Réglages en 3 min",
    "step1Badge": "ÉTAPE 1 • MESURER LES INTERRUPTIONS MOBILES (1 = CALME, 5 = CONTINU)",
    "step1Title": "Quelles notifications détournent votre attention sans permission ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : 3 applis non humaines que je coupe tout de suite (100 % local) :",
    "ctaBtn": "Créer mon plan téléphone serein (3 min)",
    "resultBadge": "ÉTAPE 2 • VOTRE ARCHITECTURE DE CALME MOBILE",
    "noteTitle": "Mes 3 premières applis à rendre muettes",
    "meterLabel": "Indice de sanctuaire attentionnel",
    "scriptTitle": "Règle stricte « Humains uniquement »",
    "stepsTitle": "3 réglages immédiats qui allègent la journée",
    "stickyTitle": "Prêt(e) à tester 30 minutes de vrai calme sans téléphone ?",
    "stickySub": "Lancer ensuite le Minuteur Détox Numérique gratuit",
    "stickyBtn": "Minuteur Détox →"
  },
  "ru": {
    "title": "Аудит уведомлений и цифровой тишины | DopaBrain",
    "heroTitle": "Аудит уведомлений и цифровой тишины",
    "heroLead": "Найдите 5 утечек внимания в смартфоне и отключите 80% лишних оповещений за 3 минуты.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "स्मार्टफोन अलर्ट व डिजिटल काम ऑडिट | DopaBrain",
    "heroTitle": "स्मार्टफोन अलर्ट व डिजिटल काम ऑडिट",
    "heroLead": "5 फोन रुकावटें पहचानें और 3 मिनट में 80% गैर-ज़रूरी नोटिफिकेशन बंद करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Audit Notifikasi HP & Ketenangan Digital | DopaBrain",
    "heroTitle": "Audit Notifikasi HP & Ketenangan Digital",
    "heroLead": "Audit 5 kebocoran fokus dari ponsel dan senyapkan 80% notifikasi berisik dalam 3 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Telefon Bildirim ve Dijital Sakinlik Denetimi | DopaBrain",
    "heroTitle": "Telefon Bildirim ve Dijital Sakinlik Denetimi",
    "heroLead": "5 telefon dikkat sızıntısını tespit edin ve gereksiz bildirimlerin %80’ini 3 dk’da susturun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "bot_alerts",
    "en": "Algorithmic Push Pings — Promo, news, delivery, and social apps vibrating all day",
    "ko": "알고리즘 푸시 남발 — 쇼핑·뉴스·SNS 좋아요 알림이 하루 종일 울림",
    "zh": "算法推荐与营销轰炸 — 电商促销、资讯弹窗、外卖和点赞全天叮咚不停",
    "ja": "アルゴリズム通知乱発 — 通販セール・ニュース・SNSいいね通知が一日中鳴り続ける",
    "de": "Algorithmus-Pushs — Promo-, News-, Liefer- und Social-Apps brummen den ganzen Tag",
    "fr": "Alertes algorithmiques — Promos, actus, livraisons et likes vibrent non-stop",
    "es": "Empujones algorítmicos — Apps de ofertas, noticias, envíos o redes vibrando todo el día",
    "pt": "Notificações algorítmicas — Apps de loja, notícias, entrega e redes vibrando o dia inteiro"
  },
  {
    "id": "red_badges",
    "en": "Red Badge Pull — Unread dot counts creating low-grade urgency every time you unlock",
    "ko": "빨간 배지 압박 — 잠금을 풀 때마다 안 읽은 숫자 배지가 무의식적 조급함 유발",
    "zh": "小红点数字强迫 — 每次一解锁屏幕看到未读角标心里就一阵微焦虑",
    "ja": "赤いバッジの圧 — ロック解除のたびに未読数字が目に入り無意識に焦らされる",
    "de": "Rote-Punkte-Sog — Ungelesene Zähler erzeugen bei jedem Entsperren leichten Druck",
    "fr": "Pression des pastilles rouges — Chaque compteur non lu crée une micro-urgence au déverrouillage",
    "es": "Imán de globos rojos — Contadores sin leer generando micro-urgencia cada vez que desbloqueas",
    "pt": "Ímã das bolinhas vermelhas — Números não lidos gerando urgência sutil ao desbloquear"
  },
  {
    "id": "desk_presence",
    "en": "Phone on Desk — Keeping your screen face-up beside your keyboard while working",
    "ko": "책상 위 상시 노출 — 작업 중 키보드 옆에 화면이 보이도록 폰을 올려둠",
    "zh": "手机正放桌边 — 工作时始终屏幕朝上放在键盘旁随时亮起",
    "ja": "机上の常時露出 — 作業中ずっとキーボード横に画面を上にして置いている",
    "de": "Handy auf dem Tisch — Display liegt während der Arbeit griffbereit neben der Tastatur",
    "fr": "Téléphone posé face visible — Écran posé à côté du clavier pendant tout le travail",
    "es": "Móvil sobre la mesa — Pantalla boca arriba al lado del teclado mientras intentas concentrarte",
    "pt": "Celular na mesa — Tela virada para cima ao lado do teclado durante o trabalho"
  },
  {
    "id": "phantom_check",
    "en": "Phantom Unlock Habit — Picking up your phone during every 10-second wait or elevator ride",
    "ko": "반사적 잠금 해제 — 10초만 비어도 무의식적으로 폰을 집어 들어 확인함",
    "zh": "无意识“幻觉解锁” — 等电梯、等加载哪怕只空 10 秒就条件反射摸手机",
    "ja": "反射ロック解除 — エレベーターや待ち時間の10秒すら無意識に画面を開いてしまう",
    "de": "Phantom-Entsperren — Bei jeder 10-Sekunden-Pause reflexhaft zum Handy greifen",
    "fr": "Déverrouillage réflexe — Attraper le mobile dès la moindre attente de 10 secondes",
    "es": "Desbloqueo reflejo — Tomar el teléfono en cada espera de 10 segundos o ascensor",
    "pt": "Desbloqueio automático — Pegar o celular em qualquer fila de 10 segundos ou elevador"
  },
  {
    "id": "evening_pings",
    "en": "No Quiet Hours — Letting group chats and email banners light up past 9 PM",
    "ko": "야간 방해금지 부재 — 밤 9시 이후에도 단톡방·메일 배너가 계속 화면을 깨움",
    "zh": "夜间零静音宵禁 — 晚上九点半后群聊和工作邮件依然频频亮屏",
    "ja": "夜間おやすみ設定なし — 夜21時以降もグループチャットやメールで画面が光り続ける",
    "de": "Keine Ruhezeiten — Gruppenchats und Mails leuchten auch nach 21 Uhr ständig auf",
    "fr": "Pas d’heures calmes — Groupes et e-mails continuent d’allumer l’écran après 21h",
    "es": "Sin horario de silencio — Chats grupales y correos iluminando la pantalla tras las 9 PM",
    "pt": "Sem horário silencioso — Grupos e e-mails piscando a tela depois das 21h"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Alert Noise — Apply the \"Humans Only\" Notification Purge Now",
      "D": "University of Texas research on \"brain drain\" shows even a visible phone on your desk lowers available working memory, and push notifications fragment attention for 15–23 minutes per ping.",
      "S": "\"My phone works on my schedule. Only real humans and calendar alarms get to interrupt my focus.\"",
      "L": [
        "Turn OFF banners, sounds, and red badges for every shopping, news, social, and game app (takes 2 min).",
        "Enable automatic Scheduled Summary / Focus Mode during work blocks and after 9:30 PM.",
        "Place your phone face-down in another room or drawer during your #1 daily task."
      ]
    },
    "ko": {
      "T": "알림 소음 과다 — 지금 바로 \"사람 연락만 허용\" 알림 대청소를 실행하세요",
      "D": "텍사스대 인지 연구에 따르면 폰이 책상 위에 보이는 것만으로도 작업기억 용량이 줄어들고, 잦은 푸시 알림은 매번 15분 이상 집중 복구 비용을 발생시킵니다.",
      "S": "\"스마트폰은 내 일정에 맞춰 움직여. 오직 실제 사람과 중요한 일정 알람만 내 집중을 두드릴 수 있어.\"",
      "L": [
        "쇼핑·뉴스·SNS·게임 앱의 배너·소리·빨간 배지를 지금 2분 만에 모두 끄세요.",
        "업무 블록과 밤 9시 30분 이후에는 자동 집중/방해금지 모드가 켜지도록 예약하세요.",
        "하루 핵심 업무 1가지를 할 때는 폰을 시야 밖 서랍이나 다른 방에 두세요."
      ]
    },
    "zh": {
      "T": "提醒噪音超载 — 立刻动手做一次“仅限真人”推送大清理",
      "D": "得克萨斯大学著名的“认知耗竭（Brain Drain）”实验证明：哪怕手机关静音放在桌上视野里，可用工作记忆也会明显下降；而每次弹窗打断平均要耗费 15～23 分钟才恢复深度集中。",
      "S": "“我的手机按我的日程工作。只有真人联系和日历日程才配打断我的专注。”",
      "L": [
        "花 2 分钟直接关闭所有购物、新闻、社交平台与游戏应用的横幅、声音与红点角标。",
        "为工作时段及每晚 9:30 以后自动开启专注模式或定时摘要推送。",
        "做每天头号核心任务时，把手机屏幕朝下放进抽屉或隔壁房间。"
      ]
    },
    "ja": {
      "T": "通知ノイズ過多 — 今すぐ「生身の人間だけ許可」の大掃除を行おう",
      "D": "テキサス大学の「ブレインドレイン」研究では、サイレントでもスマホが机の上に見えているだけで作業記憶容量が低下し、通知1回ごとに集中復帰に15分以上かかると示されています。",
      "S": "「スマホは私のスケジュールに従う道具。生身の人間と大切な予定アラームだけが私の集中をノックできる。」",
      "L": [
        "買い物・ニュース・SNS・ゲーム全アプリのバナー・通知音・赤バッジを今2分で全OFFにする。",
        "仕事時間帯と夜21時30分以降の自動「おやすみ／集中モード」と要約配信を有効にする。",
        "1日の最重要タスク中はスマホを視界外の引き出しや別室へ伏せて置く。"
      ]
    },
    "de": {
      "T": "Hoher Ping-Lärm — Jetzt konsequent auf „Nur echte Menschen“ umstellen",
      "D": "Die „Brain-Drain“-Studie der University of Texas belegt: Schon ein sichtbares Handy auf dem Tisch senkt das Arbeitsgedächtnis, und jede Push-Meldung reißt dich rund 15–23 Minuten heraus.",
      "S": "„Mein Smartphone folgt meinem Takt. Nur echte Menschen und Kalendertermine dürfen meine Konzentration unterbrechen.“",
      "L": [
        "Schalte Banner, Töne und rote Zähler für alle Shopping-, News-, Social- und Game-Apps in 2 Minuten AUS.",
        "Aktiviere geplante Zusammenfassungen / Fokus-Modi für Arbeitszeiten und ab 21:30 Uhr.",
        "Lege das Handy bei deiner wichtigsten Tagesaufgabe in ein anderes Zimmer oder eine Schublade."
      ]
    },
    "fr": {
      "T": "Bruit numérique élevé — Faites le ménage « Humains uniquement » maintenant",
      "D": "Les travaux de l’Université du Texas montrent qu’un téléphone simplement posé sur le bureau réduit déjà la mémoire de travail, et chaque alerte fragmente l’attention pendant 15 à 23 minutes.",
      "S": "« Mon téléphone suit mon agenda. Seuls les vrais humains et mes rappels importants ont le droit de m’interrompre. »",
      "L": [
        "Coupez bannières, sons et pastilles rouges de toutes les applis shopping, actus, réseaux et jeux en 2 min.",
        "Programmez le mode Concentration et un résumé différé en journée puis dès 21h30.",
        "Rangez votre mobile dans une autre pièce ou un tiroir pendant votre tâche majeure du jour."
      ]
    },
    "es": {
      "T": "Ruido alto de alertas — Aplica hoy la limpieza «Solo Humanos»",
      "D": "Estudios sobre \"fuga cognitiva\" muestran que incluso tener el móvil visible boca abajo reduce la memoria operativa, y cada aviso fragmenta el enfoque 15–23 min.",
      "S": "«Mi teléfono trabaja en mi horario. Solo personas reales y alarmas de agenda pueden interrumpir mi enfoque.»",
      "L": [
        "Apaga tiras, sonidos y globos rojos de toda app de compras, noticias, redes y juegos (toma 2 min).",
        "Activa Resumen Programado o Modo Concentración en jornada laboral y tras las 21:30.",
        "Deja el móvil boca abajo en otra habitación o cajón durante tu tarea #1 del día."
      ]
    },
    "pt": {
      "T": "Barulho alto de alertas — Faça agora a limpeza «Somente Humanos»",
      "D": "Pesquisas de \"dreno cerebral\" mostram que até um celular visível sobre a mesa reduz memória de trabalho, e notificações fragmentam o foco por 15–23 min.",
      "S": "«Meu celular obedece ao meu relógio. Apenas pessoas reais e alarmes de agenda podem interromper meu foco.»",
      "L": [
        "Desligue banners, sons e bolinhas vermelhas de lojas, notícias, redes e jogos (leva 2 minutos).",
        "Ative Resumo Agendado / Modo Foco durante blocos de trabalho e após as 21h30.",
        "Coloque o aparelho virado para baixo em outro cômodo ou gaveta durante sua tarefa #1."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Partial Quiet — Batch Group Chats & Hide Red Badges",
      "D": "You have cut some noise already, yet red dots and active group threads still pull micro-glances. One 60-second badge cleanup will feel surprisingly peaceful.",
      "S": "\"I check messages intentionally on my own clock instead of reacting to every red dot.\"",
      "L": [
        "Disable red unread badges on email and messaging apps—check them 3 fixed times daily.",
        "Mute non-urgent group chats while keeping direct VIP contacts allowed.",
        "Move tempting social apps off your first home screen into a folder."
      ]
    },
    "ko": {
      "T": "부분적 소음 — 단체 채팅 뮤트와 빨간 배지 숨기기로 한 단계 더 고요하게",
      "D": "이미 꽤 정리했지만 빨간 숫자 배지와 활발한 단톡방이 여전히 시선을 빼앗고 있습니다. 60초만 투자해 배지를 끄면 체감 평온도가 크게 올라갑니다.",
      "S": "\"빨간 점에 끌려가지 않고 내가 정한 시간에 의도적으로 메시지를 확인한다.\"",
      "L": [
        "메일·메신저의 빨간 숫자 배지를 끄고 하루 3회 정해진 시간에 확인하세요.",
        "비긴급 단톡방은 알림을 끄고 가족·핵심 연락처만 예외 허용하세요.",
        "습관적으로 누르는 앱은 첫 홈 화면에서 치워 2번째 페이지 폴더로 옮기세요."
      ]
    },
    "zh": {
      "T": "半清净状态 — 静音大群聊并藏掉小红点角标",
      "D": "你已经精简了不少噪音，但红点角标和热闹群聊还在偷偷勾走余光。花 60 秒清理红点就会惊喜发现清静很多。",
      "S": "“我按自己定好的钟点主动查看信息，而不是被每颗小红点牵着鼻子走。”",
      "L": [
        "关掉邮箱和通讯软件上的红点数字角标——改成每天固定 3 个时间看一眼。",
        "非紧急多人大群全部免打扰，仅保留亲近家人和关键同事直呼提醒。",
        "把最容易随手点开的娱乐应用从首屏移进第二页折叠文件夹。"
      ]
    },
    "ja": {
      "T": "あと一歩で静寂 — グループチャット消音と赤バッジ非表示で仕上げよう",
      "D": "かなり整理できていますが、赤い未読数字や活発なグループ通知がまだ視線を引いています。60秒でバッジを消すだけで驚くほど落ち着きます。",
      "S": "「赤い点に追い立てられるのではなく、自分で決めた時刻に意図的にメッセージを確認する。」",
      "L": [
        "メールやメッセージアプリの赤い未読バッジを消し、1日3回の決まった時間に確認する。",
        "緊急でないグループ通知はミュートし、家族など重要連絡先だけ例外許可にする。",
        "無意識に開いてしまうSNS・娯楽アプリをホーム1画面目から別ページのフォルダへ移す。"
      ]
    },
    "de": {
      "T": "Teilweise ruhig — Gruppenchats stummen & rote Zähler verstecken",
      "D": "Viel Lärm ist schon weg, doch rote Punkte und Gruppen ziehen weiter Blicke an. Ein 60-Sekunden-Badge-Cleanup schenkt spürbare Ruhe.",
      "S": "„Ich prüfe Nachrichten bewusst nach meiner Uhr statt auf jeden roten Punkt zu reagieren.“",
      "L": [
        "Deaktiviere rote Zähler auf Mail und Messengern und prüfe fest dreimal am Tag.",
        "Schalte unkritische Gruppenchats stumm, während VIP-Kontakte durchkommen.",
        "Verschiebe verlockende Apps vom ersten Homescreen in einen Ordner weiter hinten."
      ]
    },
    "fr": {
      "T": "Calme partiel — Passez les groupes en silencieux et masquez les pastilles",
      "D": "Vous avez déjà élagué pas mal de bruit, mais pastilles rouges et groupes actifs attirent encore l’œil. Supprimer ces badges en 60 s apporte un vrai soulagement.",
      "S": "« Je consulte mes messages selon mon propre horaire plutôt que de réagir à chaque pastille rouge. »",
      "L": [
        "Désactivez les compteurs rouges sur mail et messagerie pour vérifier à 3 heures fixes.",
        "Mettez en sourdine les conversations de groupe non urgentes en gardant les VIP actifs.",
        "Éloignez les applis tentantes hors du premier écran d’accueil."
      ]
    },
    "es": {
      "T": "Calma parcial — Silencia grupos y oculta globos rojos",
      "D": "Ya filtraste bastante ruido, pero puntos rojos y chats grupales aún roban miradas. Limpiar insignias en 60 segundos se siente sorprendentemente sereno.",
      "S": "«Reviso mensajes con intención en mis horas fijas en vez de reaccionar a cada punto rojo.»",
      "L": [
        "Quita los contadores rojos en correo y mensajería — revísalos 3 veces fijas al día.",
        "Silencia chats grupales no urgentes manteniendo avisos de personas VIP.",
        "Saca las apps más tentadoras de la primera pantalla hacia una carpeta."
      ]
    },
    "pt": {
      "T": "Silêncio parcial — Agrupe conversas de grupo e esconda bolinhas vermelhas",
      "D": "Você já cortou parte do ruído, mas selos vermelhos e grupos ativos ainda puxam olhares rápidos. Limpar selos em 60s traz alívio imediato.",
      "S": "«Checo mensagens de propósito nos meus horários, em vez de reagir a cada ponto vermelho.»",
      "L": [
        "Desative os números vermelhos de não lidas no e-mail e mensagens — olhe 3 vezes fixas ao dia.",
        "Silencie grupos não urgentes mantendo contatos diretos importantes liberados.",
        "Tire redes sociais da primeira tela e mova para uma pasta interna."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Calm Phone Architecture — Enjoy Your High-Signal Environment",
      "D": "Your digital hygiene is sharp. Keep reviewing newly installed apps once a month so promotional alerts never sneak back in.",
      "S": "\"Quiet devices create space for clear, unhurried thinking.\"",
      "L": [
        "Tap \"Don’t Allow\" by default whenever a newly installed app asks for notifications.",
        "Keep your bedroom charger away from the pillow.",
        "Protect one screen-free meal or walk every single day."
      ]
    },
    "ko": {
      "T": "고요한 스마트폰 환경 — 높은 집중력과 평온함을 잘 지키고 있습니다",
      "D": "디지털 알림 위생이 아주 훌륭합니다. 새로 설치하는 앱이 기본 알림을 켜놓지 않도록 월 1회만 가볍게 점검하세요.",
      "S": "\"조용한 기기가 맑고 서두르지 않는 생각의 여백을 만든다.\"",
      "L": [
        "새 앱을 깔 때 알림 권한 요청은 기본값으로 \"허용 안 함\"을 누르세요.",
        "침실 충전기는 머리맡에서 멀리 떨어뜨려 두는 습관을 유지하세요.",
        "매일 최소 한 끼 식사나 산책은 폰 없이 온전히 즐기세요."
      ]
    },
    "zh": {
      "T": "清澈克制的通知架构 — 好好享受高纯度注意力空间",
      "D": "你的数字卫生水准很高。每月只需花半分钟检查一下新装的软件，别让商业推销权限悄悄钻回来了。",
      "S": "“安静的设备，才能替清醒从容的思考留出宽阔空间。”",
      "L": [
        "每次新安装任何应用询问推送权限时，一律默认先选“不允许”。",
        "坚持把夜间充电线留在离枕头够不着的位置。",
        "每天坚持留出一顿不看手机的安心吃饭时间或散步时光。"
      ]
    },
    "ja": {
      "T": "クリアな通知環境 — 澄んだ集中環境をそのまま楽しもう",
      "D": "デジタル通知衛生がとても高い状態です。新しく入れたアプリが勝手に通知をONにしないよう月1回軽く確認するだけで維持できます。",
      "S": "「静かなデバイスが、急かされない明晰な思考の余白を作ってくれる。」",
      "L": [
        "新しくアプリを入れた際の通知許可は原則すべて「許可しない」を選ぶ。",
        "寝室の充電器は枕元から離れた場所へ置く習慣を続ける。",
        "毎日1回はスマホを持たない食事や散歩の時間を守る。"
      ]
    },
    "de": {
      "T": "Ruhige Handy-Architektur — Genieße dein signalstarkes Umfeld",
      "D": "Deine digitale Hygiene ist stark. Prüfe einmal im Monat kurz neue Apps, damit Werbe-Pings sich nicht wieder einschleichen.",
      "S": "„Stille Geräte schaffen Raum für klares, ruhiges Denken.“",
      "L": [
        "Tippe bei jeder neu installierten App standardmäßig auf „Nicht erlauben“.",
        "Lasse dein Ladekabel weiterhin fern vom Kopfkissen.",
        "Schütze jeden Tag eine bildschirmfreie Mahlzeit oder einen Spaziergang."
      ]
    },
    "fr": {
      "T": "Architecture mobile sereine — Profitez de cet environnement pur",
      "D": "Votre hygiène numérique est excellente. Jetez un œil par mois aux nouvelles applications pour éviter que les alertes commerciales ne reviennent.",
      "S": "« Des appareils silencieux ouvrent de l’espace pour une pensée claire et posée. »",
      "L": [
        "Refusez par défaut les notifications à chaque installation d’une nouvelle appli.",
        "Gardez le chargeur loin de l’oreiller dans la chambre.",
        "Préservez chaque jour au moins un repas ou une marche sans téléphone."
      ]
    },
    "es": {
      "T": "Arquitectura digital serena — Disfruta un entorno limpio",
      "D": "Tu higiene digital es excelente. Revisa apps nuevas una vez al mes para evitar que vuelvan avisos promocionales.",
      "S": "«Dispositivos silenciosos abren espacio para pensar con claridad y sin prisa.»",
      "L": [
        "Pulsa «No permitir» por defecto cada vez que instales una app nueva.",
        "Carga el teléfono lejos de la almohada por la noche.",
        "Protege una comida o caminata diaria totalmente sin pantallas."
      ]
    },
    "pt": {
      "T": "Arquitetura digital calma — Aproveite um ambiente limpo",
      "D": "Sua higiene digital está afiada. Revise aplicativos recém-instalados uma vez por mês para impedir alertas promocionais de voltarem.",
      "S": "«Aparelhos silenciosos abrem espaço para raciocínio claro e sem pressa.»",
      "L": [
        "Toque em «Não Permitir» por padrão sempre que um app novo pedir permissão.",
        "Mantenha o carregador longe da cabeceira da cama.",
        "Proteja uma refeição ou caminhada totalmente sem telas todos os dias."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_phone_notification_audit_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function loc(o) {
    if (!o) return '';
    return o[state.lang] || o.en || '';
  }

  function pickTier(tierObj) {
    return tierObj[state.lang] || tierObj.en;
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "phone_notification_audit_complete", {
        tool_slug: "phone-notification-calm-audit",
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
      lbl.textContent = loc(ax);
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
    var tObj = pickTier(res.tier);

    document.getElementById('verdictTitle').textContent = tObj.T;
    document.getElementById('verdictDesc').textContent = tObj.D;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = tObj.S;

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
    tObj.L.forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/phone-notification-calm-audit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "phone-notification-calm-audit",
        filename: "dopabrain-phone-notification-calm-audit-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#0ea5e9",
        accent2: "#8b5cf6"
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
