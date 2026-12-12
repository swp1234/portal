/* Early-Morning Flight & Pre-Travel Insomnia Calm Plan
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Early-Morning Flight & Pre-Travel Insomnia Calm Plan | DopaBrain",
    "metaDesc": "Lying wide awake at 11 PM terrified you will sleep through your 4:30 AM airport alarm? Audit 5 pre-travel sleep saboteurs locally and set a fail-safe 2-alarm + pre-packed calm night.",
    "kicker": "TRAVEL SLEEP • EARLY-MORNING FLIGHT & PRE-TRAVEL INSOMNIA PLAN",
    "heroTitle": "Early-Morning Flight & Pre-Travel Insomnia Calm Plan",
    "heroLead": "Lying wide awake at 11 PM terrified you will sleep through your 4:30 AM airport alarm? Audit 5 pre-travel sleep saboteurs locally and set a fail-safe 2-alarm + pre-packed calm night.",
    "chip1": "5 Pre-Trip Traps",
    "chip2": "2-Alarm Fail-Safe",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR PRE-TRAVEL SLEEP BLOCKERS (1 = RESTFUL, 5 = WIRED)",
    "step1Title": "What keeps your eyes wide open the night before an early trip?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 3 \"Doorstep Ready\" items packed by 8 PM (passport, charger, boarding pass — 100% local):",
    "ctaBtn": "Build My Pre-Flight Calm Sleep Plan",
    "resultBadge": "STEP 2 • YOUR ZERO-OVERSLEEP PRE-TRAVEL PROTOCOL",
    "noteTitle": "My 8 PM Doorstep Checklist",
    "meterLabel": "Pre-Travel Sleep Calm",
    "scriptTitle": "Oversleep-Anxiety Off-Switch Reassurance",
    "stepsTitle": "3 Moves That End \"First-Night / Early-Alarm\" Wakefulness",
    "stickyTitle": "Mask pre-trip adrenaline with steady rain or cabin brown noise.",
    "stickySub": "Open Free White Noise & Rain Player",
    "stickyBtn": "Play Sleep Audio →",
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
    "title": "새벽 비행기·여행 전날 알람 불안 & 잠 못 드는 밤 안심 플랜 | DopaBrain",
    "metaDesc": "새벽 4시 반 비행기 알람을 못 들을까 봐 전날 밤 한숨도 못 자고 뒤척이시나요? 5가지 여행 전날 불면 원인을 점검하고 이중 알람·전날 패킹 완료 안심 프로토콜을 세팅하세요.",
    "kicker": "여행 수면 케어 · 새벽 비행기·출장 전날 잠 못 이루는 불면 완화 플랜",
    "heroTitle": "새벽 비행기·여행 전날 알람 불안 & 잠 못 드는 밤 안심 플랜",
    "heroLead": "새벽 4시 반 비행기 알람을 못 들을까 봐 전날 밤 한숨도 못 자고 뒤척이시나요? 5가지 여행 전날 불면 원인을 점검하고 이중 알람·전날 패킹 완료 안심 프로토콜을 세팅하세요.",
    "chip1": "5가지 전날 함정",
    "chip2": "이중 알람 안심",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 여행·출장 전날 수면 방해 요인 점검 (1 = 꿀잠, 5 = 완전 각성)",
    "step1Title": "새벽 출발 전날 밤 가장 크게 잠을 쫓는 요인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 저녁 8시 전에 현관에 미리 챙겨 둘 핵심 3가지 (여권·충전기·탑승권 등, 100% 로컬):",
    "ctaBtn": "내 새벽 출발 전날 안심 수면 플랜 보기",
    "resultBadge": "2단계 • 알람 불안을 꺼 주는 여행 전날 숙면 프로토콜",
    "noteTitle": "저녁 8시 완료 현관 체크리스트",
    "meterLabel": "출발 전날 수면 안정도",
    "scriptTitle": "\"알람 못 들으면 어쩌지\" 불안을 끄는 안심 1줄",
    "stepsTitle": "새벽 알람 불면과 반쯤 깨어 있는 잠을 끝내는 3단계",
    "stickyTitle": "여행 전날 설렘·긴장을 차분한 빗소리·기내 브라운 노이즈로 가라앉혀 보세요.",
    "stickySub": "무료 백색소음·빗소리 플레이어 열기",
    "stickyBtn": "수면 사운드 재생 →",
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
    "title": "早班机前夜防睡过头失眠稳睡计划 | DopaBrain",
    "heroTitle": "早班机与出行前夜防睡过头稳睡计划",
    "heroLead": "明早五点要飞，今晚十点半却怕听不见闹钟心跳加快、翻来覆去睡不着？在本地排查5大行前失眠雷区，晚上8点完成行李与双闹钟测试踏实入睡。",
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
    "metaDesc": "赶凌晨4:30机场班机前夜11点睁眼躺到天亮、生怕手机没电或静音误机？在本地排查5大行前失眠刺客，做好晚上8点打包收口 + 双闹钟保险稳睡方案。",
    "kicker": "出行睡眠 • 早班机与行前失眠稳心计划",
    "chip1": "5大行前失眠点",
    "chip2": "双闹钟防误机",
    "step1Badge": "第 1 步 • 检视早行前夜的失眠触发点（1 = 踏实，5 = 神经紧绷）",
    "step1Title": "明早有早班机或早车时，今晚什么最让你睁着眼睡不着？",
    "step1Sub": "全部评估与打包检查项只存本地浏览器，绝无泄露。",
    "inputLabel": "选填：晚上8点前收好放在门口的3件出门核心物品（护照/证件、充电器、登机牌——100%本地）：",
    "ctaBtn": "生成我的早班机踏实安睡计划",
    "resultBadge": "第 2 步 • 你的零睡过头风险行前稳睡协议",
    "noteTitle": "我的晚8点门口就绪清单",
    "meterLabel": "行前入睡踏实度",
    "scriptTitle": "关闭“怕误机警觉开关”的安心复述句",
    "stepsTitle": "彻底治好“明早定死闹钟前失眠”的3个实用办法",
    "stickyTitle": "用稳定的细雨声或客舱褐噪音盖住出行前的兴奋紧绷。",
    "stickySub": "打开免费白噪音与雨声助眠工具",
    "stickyBtn": "播放助眠声 →"
  },
  "ja": {
    "title": "早朝フライト・旅行前夜の「寝坊恐怖」安眠プラン | DopaBrain",
    "heroTitle": "早朝フライト・旅行前夜 寝坊不安安眠プラン",
    "heroLead": "明朝早い出発に限って「起きられなかったら…」と神経が冴えて眠れない？5つの前夜不眠ループをローカル整理し、20時完了チェックと2重アラームで安心して眠れる状態へ。",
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
    "metaDesc": "朝4時半起きなのに夜23時まで目が冴え、スマホが鳴らないのではと40分おきに目が覚めていませんか？5つの旅行前不眠要因をローカル点検し20時パッキング＋2重アラーム体制を作成。",
    "kicker": "トラベル睡眠 • 早朝便・旅行前夜不眠対策",
    "chip1": "5つの前夜トラップ",
    "chip2": "2重アラーム保険",
    "step1Badge": "STEP 1 • 旅行前夜の不眠サインを確認（1 = ぐっすり、5 = 目が冴えている）",
    "step1Title": "早い出発の前夜、一番眠りを妨げている不安は何ですか？",
    "step1Sub": "回答や持ち物メモはお使いのブラウザ内のみで処理されます。",
    "inputLabel": "任意：20時までに玄関へ揃えておく3大必須アイテム（パスポート・充電器等 100%ローカル）：",
    "ctaBtn": "フライト前夜の安心睡眠プランを作る",
    "resultBadge": "STEP 2 • 寝坊ゼロ・旅行前夜プロトコル",
    "noteTitle": "20時玄関スタンバイ3点セット",
    "meterLabel": "出発前夜の睡眠安心度",
    "scriptTitle": "寝坊不安スイッチを切る安心セルフトーク",
    "stepsTitle": "「早朝アラームの日の不眠」をなくす3つのステップ",
    "stickyTitle": "出発前のソワソワを安定した雨音やブラウンノイズで和らげませんか？",
    "stickySub": "無料のホワイトノイズ・雨音プレーヤーを開く",
    "stickyBtn": "睡眠音を流す →"
  },
  "es": {
    "title": "Plan Antiestrés para Vuelo Temprano e Insomnio Previo al Viaje | DopaBrain",
    "metaDesc": "¿Te desvelas mirando el reloj cada hora antes de un vuelo de madrugada? Audita 5 miedos previos al viaje y arma tu cierre a las 20h con dos alarmas independientes.",
    "kicker": "SUEÑO DE VIAJE • VUELOS DE MADRUGADA SIN DESVELO",
    "heroTitle": "Plan para el Insomnio Previo a un Vuelo Temprano",
    "heroLead": "¿El miedo a dormirte tarde te mantiene despierto toda la noche antes de volar a las 4 AM? Evalúa 5 gatillos localmente y cierra equipaje y alarmas a las 20:00.",
    "chip1": "Cierre a las 20:00",
    "chip2": "2 Alarmas reales",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU ALERTA PREVIA AL VIAJE (1 = CALMO, 5 = EN VELA)",
    "step1Title": "¿Qué pensamiento te quita el sueño la noche anterior a madrugar?",
    "step1Sub": "Todas tus respuestas quedan 100% locales en tu navegador.",
    "inputLabel": "Opcional: Hora de tu despertador y salida (ej. vuelo 06:30, salida 04:00 — 100% local):",
    "ctaBtn": "Generar mi checklist de noche previa",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CIERRE A LAS 20:00 Y REPOSO TRANQUILO",
    "noteTitle": "Horario clave guardado en pantalla",
    "meterLabel": "Calma previa al embarque",
    "scriptTitle": "Afirmación fisiológica para no mirar el reloj de madrugada",
    "stepsTitle": "3 preparativos simples que apagan el miedo a perder el vuelo",
    "stickyTitle": "¿Sueles pasar turbulencias o nervios ya dentro del avión?",
    "stickySub": "Prepara en 2 minutos el protocolo de calma en vuelo",
    "stickyBtn": "Turbulencia →",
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
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Plano contra Insônia antes de Voo de Madrugada e Viagem | DopaBrain",
    "metaDesc": "Fica olhando o relógio a noite inteira com medo de perder o voo das 5h? Mapeie 5 gatilhos no navegador e feche malas e dois alarmes às 20h para descansar sem alerta.",
    "kicker": "SONO DE VIAGEM • VOO CEDO SEM VIRAR A NOITE",
    "heroTitle": "Plano contra Insônia antes de Voo de Madrugada",
    "heroLead": "O pavor de não ouvir o despertador deixa você acordado até a hora de sair para o aeroporto? Audite 5 travas localmente e feche tudo às 20h.",
    "chip1": "Tudo pronto às 20h",
    "chip2": "2 Alarmes independentes",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SEU ALERTA PRÉ-VIAGEM (1 = CALMO, 5 = EM CLARO)",
    "step1Title": "O que impede você de relaxar na noite antes de viajar cedo?",
    "step1Sub": "Seus horários ficam 100% locais no navegador — nada sai daqui.",
    "inputLabel": "Opcional: Horário do seu voo ou despertador (ex.: voo 6h30, sair às 4h — 100% local):",
    "ctaBtn": "Montar meu checklist das 20h para dormir",
    "resultBadge": "PASSO 2 • SEU PLANO DAS 20H E REPOUSO SEM RELÓGIO",
    "noteTitle": "Horário de saída salvo localmente",
    "meterLabel": "Tranquilidade para embarcar",
    "scriptTitle": "Frase calma se acordar no meio da madrugada antes do alarme",
    "stepsTitle": "3 passos objetivos que tiram o medo de perder a hora",
    "stickyTitle": "Turbulência no avião também acelera seu coração durante o voo?",
    "stickySub": "Veja o protocolo rápido de calma para turbulência em 2 min",
    "stickyBtn": "Turbulência →",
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
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Früher Flug & Reise-Vorabend: Ruhig schlafen | DopaBrain",
    "heroTitle": "Schlafplan für frühe Flüge & nervöse Reise-Vorabende",
    "heroLead": "Um 4:30 Uhr raus und Angst, den Wecker zu überhören? Analysiere 5 Schlaf-Saboteure lokal mit 20-Uhr-Check und Doppel-Wecker-Sicherheit.",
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
    "metaDesc": "Um 23 Uhr wach vor dem 4:30-Uhr-Wecker aus Angst, ihn zu verschlafen? Prüfe 5 Reise-Schlafblocker lokal mit 20-Uhr-Packen & ausfallsicherem Doppelwecker.",
    "kicker": "REISESCHLAF • VORABEND- & FRÜHFLUG-RUHEPLAN",
    "chip1": "5 Vorabend-Fallen",
    "chip2": "Doppel-Wecker-Schutz",
    "step1Badge": "SCHRITT 1 • REISE-SCHLAFBLOCKER PRÜFEN (1 = RUHIG, 5 = HELLWACH)",
    "step1Title": "Was hält dich am Abend vor einer frühen Abreise wach?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Meine 3 „Türfertig“-Teile um 20 Uhr (Pass, Ladegerät, Ticket – 100 % lokal):",
    "ctaBtn": "Meinen Vor-Flug-Schlafplan bauen",
    "resultBadge": "SCHRITT 2 • DEIN VERSCHLAF-SICHERES VORABEND-PROTOKOLL",
    "noteTitle": "Mein 20-Uhr-Türfertig-Check",
    "meterLabel": "Schlafruhe vor Abreise",
    "scriptTitle": "Abschalt-Satz gegen die Verschlaf-Angst",
    "stepsTitle": "3 Schritte gegen schlaflose Nächte vor frühen Weckern",
    "stickyTitle": "Vor-Reise-Adrenalin mit gleichmäßigem Regen oder Braunrauschen dämpfen?",
    "stickySub": "Kostenlosen Sound-Player öffnen",
    "stickyBtn": "Schlaf-Audio →"
  },
  "fr": {
    "title": "Vol Tôt & Veille de Voyage : Plan Anti-Insomnie | DopaBrain",
    "heroTitle": "Bien Dormir la Veille d’un Vol Très Tôt",
    "heroLead": "Peur de ne pas entendre le réveil à 4 h 30 ? Démêlez 5 pièges en local avec valise bouclée dès 20 h et double alarme testée.",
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
    "metaDesc": "Éveillé(e) à 23 h par peur de rater le réveil de 4 h 30 ? Auditez 5 saboteurs du sommeil en local avec sac bouclé à 20 h et double alarme fiable.",
    "kicker": "SOMMEIL VOYAGE • KIT VEILLE DE VOL MATINAL",
    "chip1": "5 pièges veille",
    "chip2": "Double alarme sûre",
    "step1Badge": "ÉTAPE 1 • REPÉRER VOS BLOCAGES D’AVANT-DÉPART (1 = CALME, 5 = SURVOLTÉ)",
    "step1Title": "Qu’est-ce qui vous tient éveillé la veille d’un départ très matinal ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Mes 3 essentiels posés près de la porte à 20 h (passeport, chargeur, billet — 100 % local) :",
    "ctaBtn": "Créer mon plan nuit calme pré-vol",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE ZÉRO PANNE DE RÉVEIL",
    "noteTitle": "Ma check-list porte de 20 h",
    "meterLabel": "Sérénité avant départ",
    "scriptTitle": "Rassurance coupe-circuit contre la peur d’oublier le réveil",
    "stepsTitle": "3 réflexes contre l’insomnie du réveil très matinal",
    "stickyTitle": "Couvrez la fébrilité du départ avec une pluie régulière ou un bruit brun.",
    "stickySub": "Ouvrir le lecteur Pluie & Bruit Blanc gratuit",
    "stickyBtn": "Lancer l’audio →"
  },
  "ru": {
    "title": "План спокойного сна перед ранним рейсом и поездкой | DopaBrain",
    "heroTitle": "План спокойного сна перед ранним рейсом и поездкой",
    "heroLead": "Уберите страх проспать с готовым чемоданом к 20:00 и двумя независимыми будильниками.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "सुबह की फ्लाइट और प्री-ट्रैवल अनिद्रा शांत प्लान | DopaBrain",
    "heroTitle": "सुबह की फ्लाइट और प्री-ट्रैवल अनिद्रा शांत प्लान",
    "heroLead": "रात 8 बजे पैकिंग और डबल अलार्म के साथ अलार्म मिस होने की चिंता दूर करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Rencana Tidur Tenang Sebelum Penerbangan Subuh | DopaBrain",
    "heroTitle": "Rencana Tidur Tenang Sebelum Penerbangan Subuh",
    "heroLead": "Hentikan cemas ketiduran dengan beres koper jam 8 malam dan alarm ganda terpisah.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Erken Uçuş ve Seyahat Öncesi Uykusuzluk Sakinlik Planı | DopaBrain",
    "heroTitle": "Erken Uçuş ve Seyahat Öncesi Uykusuzluk Sakinlik Planı",
    "heroLead": "Saat 20:00 bavul kapanışı ve çift bağımsız alarmla uyuyakalma kaygısını bitirin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "oversleep_vigilance",
    "en": "Alarm-Watch Vigilance — Waking up every 40 minutes checking if your phone died or muted",
    "ko": "알람 감시 각성 — 폰이 꺼졌거나 무음일까 봐 40분마다 깨서 시간을 확인함",
    "zh": "盯闹钟高警觉——每40分钟惊醒看一眼手机是不是没电或关静音了",
    "ja": "アラーム監視覚醒 — 電池切れや消音を恐れて40分おきにスマホを確認してしまう",
    "de": "Wecker-Wachsamkeit — Alle 40 Min prüfen, ob Handy lädt und laut ist",
    "fr": "Vigilance alarme — Se réveiller toutes les 40 min vérifier batterie et volume",
    "es": "Miedo a que falle el despertador — Comprobar 5 veces si suena la alarma y el volumen",
    "pt": "Medo de o alarme falhar — Checar 5 vezes se o volume está no máximo"
  },
  {
    "id": "midnight_packing",
    "en": "11 PM Panic Packing — Folding clothes and searching for your passport 20 minutes before bed",
    "ko": "밤 11시 막판 짐 싸기 — 잠들기 20분 전까지 여권·충전기를 찾느라 아드레날린이 치솟음",
    "zh": "晚上11点慌忙收拾——睡前20分钟还在叠衣服、到处翻护照和充电线",
    "ja": "23時の駆け込み荷造り — 寝る20分前まで服を畳んだりパスポートを探している",
    "de": "23-Uhr-Panikpacken — 20 Min vor dem Schlaf noch Pass und Kabel suchen",
    "fr": "Valise à 23 h — Plier ses affaires et chercher passeport/chargeur avant le lit",
    "es": "Maleta hecha tarde — Terminar de empacar pasada la medianoche con adrenalina",
    "pt": "Mala em cima da hora — Fechar bagagem e documentos depois da meia-noite"
  },
  {
    "id": "forced_8pm_bedtime",
    "en": "Forcing Bed 3 Hours Early — Lying tense at 8:30 PM when your circadian clock says \"daytime!\"",
    "ko": "억지 8시 반 취침 — 생체시계는 낮인데 일찍 자려고 억지로 누웠다가 오히려 깸",
    "zh": "强行提前3小时上床——晚上8:30生物钟还清醒得像白天，硬躺着干瞪眼",
    "ja": "3時間早い無理寝 — 体内時計が昼間の20時半に布団へ入り目だけ冴えてしまう",
    "de": "3 Std. zu früh ins Bett — Um 20:30 Uhr wach liegen, weil die innere Uhr noch Tag meldet",
    "fr": "Se coucher 3 h trop tôt — Rester tendu à 20 h 30 alors que le corps est en mode jour",
    "es": "Mirar las horas restantes — Calcular \"¡solo quedan 3h 40m de sueño!\" cada rato",
    "pt": "Contar as horas no relógio — Calcular \"só faltam 3h10\" toda hora na cama"
  },
  {
    "id": "unverified_transit",
    "en": "Morning Logistics Doubt — Still unsure about taxi/train timing or terminal gate at bedtime",
    "ko": "새벽 이동 미확정 — 공항 택시·리무진 시간이나 터미널 확인이 덜 돼 머릿속이 바쁨",
    "zh": "清晨交通还没订妥——临睡了还在犹豫去机场打车还是赶早班地铁、几号航站楼",
    "ja": "朝の移動手段の未確定 — 寝る直前までタクシーや始発電車・ターミナルが曖昧",
    "de": "Unsichere Anfahrt — Im Bett noch unsicher über Taxi, Bahnzeit oder Terminal",
    "fr": "Trajet incertain — Hésiter encore au lit sur l’heure de taxi ou le terminal",
    "es": "Duda logística de transporte — No tener taxi o ruta cerrada desde la noche anterior",
    "pt": "Transporte sem definição — Deixar para chamar carro ou rota só na hora"
  },
  {
    "id": "sleep_catastrophizing",
    "en": "Trip-Ruined Catastrophizing — Telling yourself \"If I only get 4 hours, tomorrow is ruined\"",
    "ko": "수면 파국화 — \"오늘 4시간밖에 못 자면 여행/출장 다 망칠 거야\"라고 스스로 압박함",
    "zh": "“睡不够明天全毁了”灾难化——反复告诉自己“只睡4小时明天肯定完蛋”",
    "ja": "旅行台無し破局思考 — 「4時間しか寝られなかったら明日1日終わりだ」と焦る",
    "de": "Schlaf-Katastrophisieren — „Wenn ich nur 4 Std. kriege, ist der ganze Trip ruiniert“",
    "fr": "Catastrophisme du sommeil — Se dire « avec 4 h seulement, tout mon voyage est fichu »",
    "es": "Presión por \"dormir perfecto\" — Estresarte por dormir 8 horas antes del amanecer",
    "pt": "Pressão para apagar logo — Ficar nervoso tentando forçar 8h de sono"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Pre-Trip Vigilance — Finish Packing by 8 PM, Set 2 Independent Alarms & Sleep Near Normal Bedtime",
      "D": "Sleep lab research shows \"anticipated early waking\" spikes stress hormones an hour early AND causes shallow fragmented sleep when you fear missing an alarm. Finishing packing by 8 PM, setting a backup alarm across the room, and aiming for at most 45 min earlier than normal restores real deep sleep.",
      "S": "\"Bags are zipped, two independent alarms are tested at max volume, and even 4–5 calm hours carry me smoothly onto the plane.\"",
      "L": [
        "Finish 100% of packing, check-in, and airport transport booking by 8 PM—place bags and outfit visibly by the door.",
        "Set TWO independent alarms (phone plugged into charger + backup watch/clock/partner 5 min later) and test volume once, then flip clocks face-down.",
        "Do NOT go to bed 3 hours early (you will just lie awake); aim for 30–45 minutes earlier than normal and let quiet rest count."
      ]
    },
    "ko": {
      "T": "전날 각성 높음 — 저녁 8시 패킹 마감·서로 다른 기기 2중 알람·평소보다 최대 45분만 앞당겨 누우세요",
      "D": "수면 연구에 따르면 새벽 기상 불안이 있으면 뇌가 알람을 감시하느라 깊은 잠에 들지 못합니다. 저녁 8시 패킹 마감, 서로 다른 기기(폰+시계) 2중 알람, 평소보다 최대 45분만 앞당긴 취침이 훨씬 깊은 잠을 보장합니다.",
      "S": "\"짐도 다 쌌고 두 대의 알람도 소리 테스트를 끝냈다. 오늘 4~5시간만 편하게 자도 내일 일정은 충분히 거뜬히 소화한다.\"",
      "L": [
        "저녁 8시 전에 짐 싸기·모바일 체크인·공항 이동 예약을 100% 끝내고 옷과 가방을 현관에 두세요.",
        "충전 중인 휴대폰 알람 + 5분 뒤 보조 시계/워치 2중 알람을 소리 테스트 1회 후 시계 화면을 뒤집어 두세요.",
        "평소보다 3시간 일찍 억지로 눕지 말고 최대 30~45분만 앞당겨 누워 눈 감고 쉬는 시간을 허용하세요."
      ]
    },
    "zh": {
      "T": "高度行前警觉 — 晚8点收完行李、设2台独立最大音量闹钟、按接近平时时间睡",
      "D": "睡眠实验室研究证实：所谓“预期早醒效应”会让大脑提前1小时释放应激激素，并因害怕错过闹钟使睡眠变浅碎片化。晚8点打包完毕、房间另一头加放备用闹钟、仅比平时早睡最多45分钟，才能真正睡进深睡。",
      "S": "“行李早已拉上拉链摆在门口，两台独立闹钟都测过最大音量了，哪怕只踏实睡4–5小时也足够支撑我精神满满登机。”",
      "L": [
        "晚上8点前100%完成装箱、值机选座和约车/交通确认——把包和明早穿的衣服摆在门边一眼就能看见。",
        "设【两台独立闹钟】（手机插好充电线 + 另一只手表/床头钟/同伴闹钟晚5分钟响），测一遍响铃音量就把表盘扣朝下不看时间。",
        "千万别提前3小时上床干熬；比平常入睡只提早30–45分钟躺下，闭眼安静养神就算休息。"
      ]
    },
    "ja": {
      "T": "前夜の警戒覚醒高 — 20時荷造り完了＋独立2重アラーム＋普段に近い時刻に就寝へ",
      "D": "睡眠実験で示されている通り「早起きの予定」は起床1時間前からストレスホルモンを増やし眠りを浅くします。20時に支度を終わらせ予備目覚ましを置き、普段より最大45分早めの就寝に留めることで深い睡眠を守れます。",
      "S": "「荷物はもう閉じて玄関にあるし、2つの独立アラームも最大音量でテスト済み。4〜5時間の穏やかな睡眠があれば十分スムーズに飛行機に乗れる。」",
      "L": [
        "20時までに荷造り・オンラインチェックイン・空港への移動確認を100%終え、バッグと服をドア横に並べる。",
        "「2台の独立アラーム」（充電に繋いだスマホ＋5分後の腕時計/別時計）の音量を確認したら、時計は伏せて時間を見ない。",
        "3時間早く布団に入らない（眠れず焦るだけ）。普段より30〜45分早い就寝を目安に静かに横になる。"
      ]
    },
    "de": {
      "T": "Hohe Vorabend-Wachsamkeit — Packen bis 20 Uhr fertig, 2 Wecker stellen & normal zu Bett",
      "D": "Schlaflabor-Studien zeigen: „Erwartetes Frühaufwachen“ lässt Stresshormone steigen und hält den Schlaf flach. Bis 20 Uhr fertig sein, einen zweiten Wecker platzieren und höchstens 45 Min früher schlafen rettet den Tiefschlaf.",
      "S": "„Koffer sind zu, zwei unabhängige Wecker laut getestet – selbst 4–5 ruhige Stunden tragen mich locker in den Flieger.“",
      "L": [
        "Bis 20 Uhr zu 100 % packen, einchecken und Transfer buchen – Tasche & Outfit sichtbar an die Tür stellen.",
        "ZWEI unabhängige Wecker stellen (Handy am Kabel + Armbanduhr/Partnerwecker 5 Min später), Lautstärke testen, Zifferblatt umdrehen.",
        "NICHT 3 Stunden früher ins Bett gehen – maximal 30–45 Min eher als gewohnt."
      ]
    },
    "fr": {
      "T": "Forte vigilance pré-départ — Bouclez à 20 h, posez 2 réveils et couchez-vous quasi à l’heure",
      "D": "Les études du sommeil montrent que l’attente d’un réveil très tôt élève les hormones de stress. Finir à 20 h, poser un second réveil et se coucher au plus 45 min plus tôt restaure un vrai sommeil profond.",
      "S": "« Les sacs sont prêts, deux réveils indépendants ont été testés au max — même 4 à 5 heures calmes me portent sans souci jusqu’à l’avion. »",
      "L": [
        "Bouclez 100 % des bagages, enregistrement et transport avant 20 h — posez sac et tenue près de la porte.",
        "Réglez DEUX réveils séparés (téléphone branché + montre/réveil 5 min après), testez le son puis retournez l’écran.",
        "Ne vous couchez PAS 3 h trop tôt : visez 30 à 45 min avant votre heure habituelle."
      ]
    },
    "es": {
      "T": "Vigilancia nocturna alta — Todo cerrado a las 20:00, 2 alarmas reales y reposo cuenta",
      "D": "El cerebro no suelta alerta si quedan cabos sueltos (pasaporte, cargador, ropa) o si depende de un solo despertador. Además, estudios de sueño confirman que el descanso silencioso con ojos cerrados recupera gran parte del sistema incluso en sueño ligero.",
      "S": "\"Maleta, pasaporte y dos alarmas están listos junto a la puerta. No miro el reloj: con ojos cerrados y cuerpo quieto mi cerebro ya descansa y mañana recupero en el camino.\"",
      "L": [
        "Cierra maleta, ropa de salida, pasaporte y carga electrónica antes de las 20:00; después cero logística.",
        "Configura 2 alarmas independientes (móvil en tono alto + reloj/pulsera aparte) y gira la pantalla boca abajo.",
        "Recuerda que descansar quieto a oscuras recarga energía aunque duermas a ratos cortos."
      ]
    },
    "pt": {
      "T": "Alerta noturno alto — Tudo fechado às 20h, 2 alarmes e repouso já conta",
      "D": "O cérebro mantém vigília se ainda faltam documentos ou carregadores, ou se confia em apenas um alarme. E lembre: mesmo repousando quieto de olhos fechados no escuro, você já recupera boa parte da energia.",
      "S": "\"Mala, documento e dois alarmes já estão prontos perto da porta. Não olho o relógio: de olhos fechados no escuro meu corpo já está descansando.\"",
      "L": [
        "Feche mala, roupa da viagem, documentos e power bank até as 20h — depois disso, zero logística.",
        "Ative 2 alarmes independentes (celular com som alto + relógio/pulseira) e vire a tela para baixo.",
        "Não faça contas no relógio se acordar: respire lento e confie nos seus dois despertadores."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Light Pre-Trip Jitters — Verify Double Alarm & Unwind 30 Min Before Bed",
      "D": "With bags packed early and two alarms set, your mind can safely let go.",
      "S": "\"Packed early, alarms verified, mind off duty.\"",
      "L": [
        "Put phone on charger across the nightstand so battery cannot die.",
        "Skip late alcohol (it fragments early-morning sleep).",
        "Enjoy a 15-min plane power nap if tired tomorrow."
      ]
    },
    "ko": {
      "T": "가벼운 출발 설렘 — 2중 알람 확인과 취침 30분 전 화면 끄기만 챙기세요",
      "D": "일찍 짐을 싸고 2중 알람을 걸어 두면 마음이 한결 편안해집니다.",
      "S": "\"준비는 끝났고 알람은 든든하다. 이제 내 뇌는 휴식 모드.\"",
      "L": [
        "배터리 방전 걱정이 없도록 휴대폰을 충전기에 꼭 꽂아 두세요.",
        "전날 밤 음주는 새벽 각성을 악화시키니 피해 주세요.",
        "내일 피곤하면 이동 중 15분 짧은 눈 붙이기로 보충하면 충분합니다."
      ]
    },
    "zh": {
      "T": "轻微行前亢奋 — 核对双闹钟并在睡前30分钟安静滑翔降落",
      "D": "箱子早早收好、两台闹钟设稳，大脑就能安心交班下线休息。",
      "S": "“包已收拾妥当、闹钟测过响铃、今晚大脑下班啦。”",
      "L": [
        "把手机稳稳插在床头柜充电线上防止夜里关机。",
        "出发前一晚跳过酒精饮品（它会严重打碎凌晨后半程睡眠）。",
        "明早要真觉得困，上飞机或高铁后舒舒服服补个15分钟小觉。"
      ]
    },
    "ja": {
      "T": "軽い出発前ソワソワ — 2重アラーム確認＋就寝30分前のリラックスを",
      "D": "荷物が早く終わって2つのアラームをセットすれば、頭は安心してオフになれます。",
      "S": "「荷造り完了、アラーム確認、思考はお休み。」",
      "L": [
        "スマホはベッド横の充電器に確実に繋いでおく。",
        "前夜のお酒は控える（明け方の睡眠が浅く途切れやすくなります）。",
        "翌日眠かったら機内で15分の仮眠をとればOKと気楽に構える。"
      ]
    },
    "de": {
      "T": "Leichtes Reisefieber — Doppelwecker prüfen & 30 Min ruhig ausklingen",
      "D": "Mit gepackten Taschen und zwei Weckern darf der Kopf beruhigt abschalten.",
      "S": "„Früh gepackt, Wecker geprüft, Kopf im Feierabend.“",
      "L": [
        "Handy sicher am Ladegerät anschließen.",
        "Abends auf Alkohol verzichten (zerstückelt den frühen Morgenschlaf).",
        "Falls müde, morgen im Flieger 15 Min dösen."
      ]
    },
    "fr": {
      "T": "Léger trac de veille — Vérifiez la double alarme et relâchez 30 min avant",
      "D": "Avec le sac prêt tôt et deux réveils calés, votre esprit peut décrocher.",
      "S": "« Sac bouclé, réveils vérifiés, esprit en repos. »",
      "L": [
        "Branchez le téléphone sur secteur toute la nuit.",
        "Évitez l’alcool le soir (il fragmente fortement le sommeil matinal).",
        "Accordez-vous une micro-sieste de 15 min dans l’avion si besoin."
      ]
    },
    "es": {
      "T": "Inquietud moderada — Adelanta check-in y deja transporte reservado",
      "D": "Controlas los básicos, pero pequeños pendientes mentales despiertan tu vigilancia a medianoche.",
      "S": "\"Check-in listo, llaves junto al bolso y ropa preparada; solo toca soltar y esperar el aviso.\"",
      "L": [
        "Deja documentos, llaves y calzado alineados junto a la puerta antes de cenar.",
        "Prepara un desayuno portátil (fruta, frutos secos) para no madrugar cocinando.",
        "Si despiertas media hora antes, levántate tranquilo sin forzarte en la cama."
      ]
    },
    "pt": {
      "T": "Apreensão média — Antecipe check-in e deixe o trajeto definido",
      "D": "Você organiza o principal, mas pendências pequenas mantêm o cérebro checando à noite.",
      "S": "\"Check-in feito, roupa separada e carro pré-agendado — agora é só repousar tranquilo.\"",
      "L": [
        "Deixe documentos, chave e tênis alinhados junto à porta antes do jantar.",
        "Separe um lanche rápido (banana, castanhas) para não perder sono cozinhando cedo.",
        "Se acordar 30 min antes do alarme, levante em paz sem brigar com o travesseiro."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Calm Pre-Travel Pro — Smooth Rest Before Takeoff",
      "D": "Your logistics checklist keeps bedtime quiet and predictable.",
      "S": "\"Prepared by evening, rested by morning.\"",
      "L": [
        "Keep your reusable 8 PM travel checklist.",
        "Hydrate well on travel day.",
        "Use morning sunlight at your destination to reset fast."
      ]
    },
    "ko": {
      "T": "노련한 여행 수면가 — 출발 전날에도 차분하게 잘 쉬고 있습니다",
      "D": "체계적인 사전 준비 덕분에 출발 전날 밤도 평온하게 보내고 있습니다.",
      "S": "\"저녁에 준비를 끝내고, 가벼운 마음으로 아침을 맞는다.\"",
      "L": [
        "저녁 8시 여행 체크리스트 습관을 유지하세요.",
        "이동 당일 수분을 충분히 섭취해 주세요.",
        "도착지 아침 햇빛으로 리듬을 빠르게 맞추세요."
      ]
    },
    "zh": {
      "T": "淡定出行老手 — 起飞前一夜依然安稳好眠",
      "D": "你条理清晰的清单让出行前夜保持轻松可预测的好睡眠。",
      "S": "“夜晚备妥，清晨饱睡出发。”",
      "L": [
        "留好这份可反复套用的晚8点行前清单。",
        "旅途当天注意多喝水补充水分。",
        "抵达目的地后借清晨阳光快速度过时差/倦意。"
      ]
    },
    "ja": {
      "T": "落ち着いた旅のプロ — フライト前も安定した良眠",
      "D": "事前の段取りチェックリストが静かで予測可能な就寝時間を守っています。",
      "S": "「夜に整え、朝はしっかり休んで出発。」",
      "L": [
        "使い回せる「20時旅支度リスト」をこのまま活用する。",
        "移動日はこまめに水分補給をする。",
        "現地着後は朝の光を浴びてリズムを整える。"
      ]
    },
    "de": {
      "T": "Entspannter Reise-Profi — Ruhige Nacht vor dem Start",
      "D": "Deine Checkliste hält den Abend ruhig und berechenbar.",
      "S": "„Abends vorbereitet, morgens ausgeruht los.“",
      "L": [
        "Deine wiederverwendbare 20-Uhr-Reiseliste beibehalten.",
        "Am Reisetag gut Wasser trinken.",
        "Am Ziel direkt Morgenlicht zum Einpendeln nutzen."
      ]
    },
    "fr": {
      "T": "Pro du départ serein — Nuit calme avant l’embarquement",
      "D": "Votre check-list logistique garde le coucher paisible et fluide.",
      "S": "« Préparé le soir, reposé au décollage. »",
      "L": [
        "Gardez votre check-list réutilisable de 20 h.",
        "Hydratez-vous bien le jour du voyage.",
        "Prenez la lumière du matin à l’arrivée pour vous caler vite."
      ]
    },
    "es": {
      "T": "Logística limpia antes de volar — Duerme en paz y viaja ligero",
      "D": "Tienes tu salida ordenada con margen. Mantén luces bajas antes de acostarte.",
      "S": "\"Todo listo en la entrada y dos alarmas puestas; a descansar tranquilo.\"",
      "L": [
        "Cena ligero y evita cafeína después de las 14:00 del día previo.",
        "Hidrátate con agua antes y durante el vuelo.",
        "Disfruta el viaje sabiendo que hiciste tu parte anoche."
      ]
    },
    "pt": {
      "T": "Saída organizada com folga — Descanse em paz antes do embarque",
      "D": "Sua logística prévia protege bem seu sono. Basta manter ambiente escuro e calmo.",
      "S": "\"Tudo pronto na entrada e dois alarmes ligados; hora de descansar.\"",
      "L": [
        "Faça jantar leve e evite café após as 14h na véspera.",
        "Beba água regularmente antes e durante o voo.",
        "Boa viagem com a mente tranquila!"
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_early_flight_v1";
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
      window.gtag('event', "early_flight_sleep_complete", {
        tool_slug: "pre-travel-early-flight-sleep-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/pre-travel-early-flight-sleep-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "pre-travel-early-flight-sleep-plan",
        filename: "dopabrain-pre-travel-early-flight-sleep-plan-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#0ea5e9",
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
