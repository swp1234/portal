/* ADHD Focus Friction Audit & 10-Min Body-Doubling Timer
 * 100% browser-local, zero external tracking of text inputs, XSS-safe (textContent only), 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
  "en": {
    "title": "ADHD Focus Friction & Executive Dysfunction Audit (10-Min Timer) | DopaBrain",
    "metaDesc": "Free 12-language ADHD Focus Friction Audit & 10-Min Body-Doubling Timer. Spot task-initiation paralysis vs. dopamine fatigue locally and get calm scaffolding steps.",
    "skip": "Skip to Executive Focus Audit",
    "back": "← Tools Catalog",
    "langLabel": "Language:",
    "kicker": "NEURO-INCLUSIVE FOCUS LAB",
    "heroTitle": "ADHD Focus Friction & Executive Audit",
    "heroLead": "Procrastination in ADHD is rarely laziness—it is an executive friction bottleneck. Score your 5 core friction points today, pinpoint your main blocker, and launch a low-pressure 10-minute gentle sprint.",
    "chip1": "5 Executive Friction Axes",
    "chip2": "10-Min Body-Doubling Timer",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE YOUR CURRENT FOCUS FRICTION",
    "step1Title": "Where is starting or staying with a task getting stuck today?",
    "step1Sub": "Score each friction axis from 0 (none) to 3 (severe). Everything stays in your browser.",
    "anchorLabel": "Optional: Your ONE tiny 10-minute anchor task (stays 100% private locally):",
    "auditBtn": "Pinpoint My Focus Bottleneck",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR LOW-FRICTION SCAFFOLDING PLAN",
    "yourAnchorTitle": "Your Single 10-Minute Focus Anchor",
    "meterLoad": "Executive Friction Load",
    "meterPeak": "Top Bottleneck Intensity",
    "accomTitle": "3 ADHD-Friendly Scaffolding Adjustments",
    "startSprint": "Start 10-Min Body-Doubling Sprint",
    "stopSprint": "Pause Sprint",
    "storyBtn": "Save 1080×1920 Focus Card (PNG)",
    "copyBtn": "Copy Plan",
    "shareBtn": "Share Tool",
    "bridgeProcTitle": "Procrastination Root Decoder",
    "bridgeProcDesc": "Separate emotional overwhelm from task clarity bottlenecks.",
    "bridgeDopamineTitle": "Dopamine Detox Baseline Planner",
    "bridgeDopamineDesc": "Calm overstimulated attention circuits and reset novelty tolerance.",
    "bridgeRsdTitle": "RSD Rejection Sensitivity Audit",
    "bridgeRsdDesc": "Disarm sharp fear of criticism or letting people down.",
    "refTitle": "Neuroscience & ADHD References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This focus friction tool is an educational productivity and self-regulation aid. It is not a clinical ADHD diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Feeling chronic overstimulation & screen scrolling?",
    "stickySub": "Run the Dopamine Detox Baseline Planner to reset attention",
    "stickyBtn": "Dopamine Reset →",
    "copied": "Focus scaffolding plan copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 Focus Card saved!",
    "sprintReady": "Quiet body-doubling mode ready. Just 10 minutes on one tiny step.",
    "sprintDone": "10-minute body-doubling sprint complete! You broke initiation inertia. Keep going or pause proudly."
  },
  "ko": {
    "title": "ADHD·실행기능 집중 마찰 진단기 & 10분 바디더블링 타이머 | DopaBrain",
    "metaDesc": "과제 시작 마비, 시간 감각 저하, 작업기억 과부하, 도파민 저자극 등 5대 실행기능 마찰 지표를 점검하고 10분 저압박 바디더블링 타이머로 부드럽게 출발해 보세요.",
    "skip": "집중 마찰 진단기로 이동",
    "back": "← 도구 목록",
    "langLabel": "언어:",
    "kicker": "신경다양성 친화 실행기능 랩",
    "heroTitle": "ADHD·집중 마찰 & 실행기능 진단",
    "heroLead": "미루기는 게으름이 아니라 뇌의 실행기능 마찰 신호입니다. 지금 가장 큰 5가지 집중 마찰 지점을 점수화해 핵심 병목을 찾고, 부담 없는 10분 바디더블링 스프린트를 바로 시작해 보세요.",
    "chip1": "5대 실행기능 마찰 지표",
    "chip2": "10분 바디더블링 타이머",
    "chip3": "100% 브라우저 로컬",
    "step1Badge": "1단계 • 현재 집중 마찰도 체크",
    "step1Title": "지금 일을 시작하거나 유지할 때 어디에서 가장 크게 막히나요?",
    "step1Sub": "각 마찰 축을 0(없음)부터 3(매우 심함)까지 선택하세요. 입력 내용은 외부로 전송되지 않습니다.",
    "anchorLabel": "선택: 앞으로 딱 10분만 집중할 초소형 과제 1가지 (100% 로컬 비공개):",
    "auditBtn": "핵심 집중 병목 진단하기",
    "resetBtn": "초기화",
    "resultBadge": "2단계 • 나의 저마찰 실행 보조 플랜",
    "yourAnchorTitle": "오늘의 단일 10분 앵커 과제",
    "meterLoad": "전체 실행기능 마찰도",
    "meterPeak": "핵심 병목 집중 강도",
    "accomTitle": "뇌 부담을 줄이는 3단계 실행 보조 전략",
    "startSprint": "10분 바디더블링 시작",
    "stopSprint": "일시 정지",
    "storyBtn": "1080×1920 포커스 카드 저장 (PNG)",
    "copyBtn": "플랜 복사",
    "shareBtn": "도구 공유",
    "bridgeProcTitle": "미루기 원인 디코더",
    "bridgeProcDesc": "감정 회피형 미루기와 과제 모호성 문제를 정밀하게 분리합니다.",
    "bridgeDopamineTitle": "도파민 디톡스·각성 리셋",
    "bridgeDopamineDesc": "과자극된 주의력 회로를 가라앉히고 집중 기준선을 복구합니다.",
    "bridgeRsdTitle": "RSD 거절 민감성 감사",
    "bridgeRsdDesc": "비난이나 실망을 살까 봐 두려워 시작을 못 하는 마음을 가라앉힙니다.",
    "refTitle": "신경과학 및 ADHD 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 도구는 실행기능 이해와 자기조절을 돕는 교육용 툴이며 전문적인 ADHD 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "stickyTitle": "자극 과잉과 쇼츠·피드 무한 스크롤이 멈추지 않나요?",
    "stickySub": "도파민 디톡스 리셋 플래너로 주의력 기준선을 낮춰보세요",
    "stickyBtn": "도파민 리셋 →",
    "copied": "실행 보조 플랜이 복사되었습니다!",
    "shared": "도구 링크가 복사되었습니다!",
    "savedCard": "1080×1920 포커스 카드를 저장했습니다!",
    "sprintReady": "조용한 바디더블링 모드 준비 완료. 딱 10분만 아주 작은 첫 단계에 머물러 보세요.",
    "sprintDone": "10분 바디더블링 완료! 멈춤 관성을 깨뜨렸습니다. 계속할지 쉬어갈지 가볍게 선택하세요."
  },
  "zh": {
    "title": "ADHD 与执行功能摩擦自检 + 10分钟陪伴专注计时器 | DopaBrain",
    "metaDesc": "免费12语言 ADHD 专注摩擦与执行功能自检工具。在本地识别启动瘫痪与多巴胺疲惫，匹配减负策略并启动10分钟低压力陪伴专注计时器。",
    "skip": "跳至执行功能自检",
    "back": "← 工具目录",
    "langLabel": "语言：",
    "kicker": "神经包容性专注实验室",
    "heroTitle": "ADHD 与执行功能摩擦自检",
    "heroLead": "拖延极少因为懒惰，而往往源于执行功能的启动摩擦。为今天5个核心摩擦维度打分，精准定位最大卡点，然后启动轻松无压的10分钟微冲刺。",
    "chip1": "5大执行功能维度",
    "chip2": "10分钟陪伴计时器",
    "chip3": "100% 本地隐私",
    "step1Badge": "第 1 步 • 评估当下的专注摩擦度",
    "step1Title": "今天在开始或维持任务时，卡在哪里最严重？",
    "step1Sub": "每项从 0（无）到 3（严重）评分。所有内容均只保存在本地浏览器。",
    "anchorLabel": "选填：接下来只专注 10 分钟的超小锚点任务（100% 本地私密）：",
    "auditBtn": "定位我的专注瓶颈",
    "resetBtn": "重置",
    "resultBadge": "第 2 步 • 你的低摩擦脚手架方案",
    "yourAnchorTitle": "你的单个 10 分钟专注锚点",
    "meterLoad": "执行功能整体摩擦负荷",
    "meterPeak": "最高瓶颈强度",
    "accomTitle": "3 条 ADHD 友好型减负脚手架",
    "startSprint": "开始 10 分钟陪伴专注",
    "stopSprint": "暂停冲刺",
    "storyBtn": "保存 1080×1920 专注卡片 (PNG)",
    "copyBtn": "复制方案",
    "shareBtn": "分享工具",
    "bridgeProcTitle": "拖延根源解码器",
    "bridgeProcDesc": "把情绪逃避与任务不够明确造成的卡顿拆分开。",
    "bridgeDopamineTitle": "多巴胺戒断基线规划",
    "bridgeDopamineDesc": "安抚过度刺激的注意力回路，重置新鲜感阈值。",
    "bridgeRsdTitle": "RSD 拒绝敏感自检",
    "bridgeRsdDesc": "化解因害怕批评或让别人失望导致的心理僵直。",
    "refTitle": "神经科学与 ADHD 参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本专注摩擦自检仅作教育性效率与自我调节辅助之用，不构成临床 ADHD 诊断或医疗干预。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "stickyTitle": "是否长期处于过载与刷屏停不下来？",
    "stickySub": "打开多巴胺基线重置规划器，温和恢复专注力基准",
    "stickyBtn": "多巴胺重置 →",
    "copied": "已复制专注脚手架方案！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 专注卡片！",
    "sprintReady": "安静陪伴模式已就绪。先在一个极小步骤上停留 10 分钟就好。",
    "sprintDone": "10分钟陪伴专注完成！你已经打破启动惯性——现在可以自信选择继续或休息。"
  },
  "ja": {
    "title": "ADHD・実行機能フリクション診断＆10分集中タイマー | DopaBrain",
    "metaDesc": "無料12言語の ADHD 集中フリクション＆実行機能チェック。着手麻痺やドーパミン不足など5軸をローカル診断し、10分間のやさしい伴走スプリントを開始できます。",
    "skip": "実行機能診断へ移動",
    "back": "← ツール一覧",
    "langLabel": "言語:",
    "kicker": "ニューロインクルーシブ集中ラボ",
    "heroTitle": "ADHD＆実行機能フリクション診断",
    "heroLead": "先延ばしは怠けではなく、脳の実行機能の摩擦（フリクション）サインです。5つの摩擦軸を採点して主ボトルネックを特定し、気負わない10分伴走スプリントを始めましょう。",
    "chip1": "5つの実行機能軸",
    "chip2": "10分伴走タイマー",
    "chip3": "100% ローカル保護",
    "step1Badge": "ステップ 1 • 今の集中フリクションを採点",
    "step1Title": "今日、作業を始めるとき・続けるときの引っかかりはどこですか？",
    "step1Sub": "各軸を 0（なし）〜 3（強い）で選択してください。データは外部へ送信されません。",
    "anchorLabel": "任意：これから10分だけ向き合う極小アンカー作業（100% ローカル）：",
    "auditBtn": "集中ボトルネックを特定",
    "resetBtn": "リセット",
    "resultBadge": "ステップ 2 • 低摩擦スキャフォールディング計画",
    "yourAnchorTitle": "あなたの単一10分アンカー作業",
    "meterLoad": "実行機能フリクション負荷",
    "meterPeak": "最大ボトルネック強度",
    "accomTitle": "ADHDフレンドリーな 3 つの環境調整ステップ",
    "startSprint": "10分伴走スプリント開始",
    "stopSprint": "一時停止",
    "storyBtn": "1080×1920 フォーカスカード保存 (PNG)",
    "copyBtn": "プランをコピー",
    "shareBtn": "ツールを共有",
    "bridgeProcTitle": "先延ばし根本原因デコーダー",
    "bridgeProcDesc": "感情回避と「手順の曖昧さ」による停止を切り分けます。",
    "bridgeDopamineTitle": "ドーパミンデトックス計画",
    "bridgeDopamineDesc": "刺激過多の注意回路を落ち着かせ、集中の基準値を整えます。",
    "bridgeRsdTitle": "RSD 拒絶過敏セルフ監査",
    "bridgeRsdDesc": "批判や落胆への強い恐れによる着手ストップを和らげます。",
    "refTitle": "神経科学＆ADHD リファレンス",
    "discTitle": "編集・自己省察に関する免責事項：",
    "discText": "本チェックツールは自己調整のための教育サポートであり、ADHDの臨床診断や医療行為に代わるものではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "stickyTitle": "刺激過多とスマホのスクロールが止まりませんか？",
    "stickySub": "ドーパミンデトックス計画で注意力のベースラインを整えましょう",
    "stickyBtn": "ドーパミンリセット →",
    "copied": "集中サポートプランをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 フォーカスカードを保存しました！",
    "sprintReady": "静かな伴走モードの準備完了。まずは極小の1ステップに10分だけ留まってみましょう。",
    "sprintDone": "10分伴走スプリント完了！初動の壁を越えました。続けるか胸を張って休むか選べます。"
  },
  "de": {
    "title": "ADHS- & Exekutivfunktion-Check + 10-Min-Timer | DopaBrain",
    "metaDesc": "Kostenloser 12-sprachiger ADHS-Fokus- & Exekutivfunktion-Check. Erkenne Startblockaden vs. Dopamin-Müdigkeit lokal und starte einen sanften 10-Minuten-Sprint.",
    "skip": "Zum Exekutivfunktion-Check",
    "back": "← Tool-Katalog",
    "langLabel": "Sprache:",
    "kicker": "NEURO-INKLUSIVES FOKUS-LABOR",
    "heroTitle": "ADHS & Exekutivfunktion-Check",
    "heroLead": "Aufschieben bei ADHS ist selten Faulheit — meist ist es ein exekutiver Reibungsengpass. Bewerte deine 5 Reibungsachsen lokal, erkenne den Hauptblocker und starte einen entspannten 10-Minuten-Sprint.",
    "chip1": "5 Exekutiv-Achsen",
    "chip2": "10-Min Body-Doubling",
    "chip3": "100 % lokal & privat",
    "step1Badge": "SCHRITT 1 • AKTUELLE FOKUS-REIBUNG BEWERTEN",
    "step1Title": "Wo hakt heute das Starten oder Dranbleiben am meisten?",
    "step1Sub": "Bewerte jede Achse von 0 (keine) bis 3 (stark). Alles bleibt ausschließlich in deinem Browser.",
    "anchorLabel": "Optional: Deine EINE winzige 10-Minuten-Ankeraufgabe (100 % lokal):",
    "auditBtn": "Meinen Fokus-Engpass erkennen",
    "resetBtn": "Zurücksetzen",
    "resultBadge": "SCHRITT 2 • DEIN REIBUNGSARMER STÜTZPLAN",
    "yourAnchorTitle": "Dein einziger 10-Minuten-Fokusanker",
    "meterLoad": "Exekutive Reibungslast",
    "meterPeak": "Stärkster Engpass-Faktor",
    "accomTitle": "3 ADHS-freundliche Entlastungs-Schritte",
    "startSprint": "10-Min Body-Doubling starten",
    "stopSprint": "Sprint pausieren",
    "storyBtn": "1080×1920 Fokus-Karte speichern (PNG)",
    "copyBtn": "Plan kopieren",
    "shareBtn": "Tool teilen",
    "bridgeProcTitle": "Prokrastinations-Ursachen-Decoder",
    "bridgeProcDesc": "Trenne emotionale Überforderung von unklaren Aufgabenschritten.",
    "bridgeDopamineTitle": "Dopamin-Detox-Basisplaner",
    "bridgeDopamineDesc": "Beruhige überreizte Aufmerksamkeitsschleifen und kalibriere neu.",
    "bridgeRsdTitle": "RSD-Zurückweisungs-Check",
    "bridgeRsdDesc": "Entschärfe starke Angst vor Kritik oder andere zu enttäuschen.",
    "refTitle": "Neurowissenschaftliche & ADHS-Referenzen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieser Fokus-Reibungs-Check dient der Selbstorganisation und ersetzt keine klinische ADHS-Diagnose oder medizinische Behandlung.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "stickyTitle": "Dauerüberreizung und endloses Bildschirm-Scrollen?",
    "stickySub": "Starte den Dopamin-Detox-Basisplaner zur Aufmerksamkeits-Erholung",
    "stickyBtn": "Dopamin-Reset →",
    "copied": "Fokus-Stützplan kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 Fokus-Karte gespeichert!",
    "sprintReady": "Ruhiger Body-Doubling-Modus bereit. Nur 10 Minuten an einem winzigen ersten Schritt.",
    "sprintDone": "10-Minuten-Sprint geschafft! Du hast die Startträgheit gebrochen — mach stolz weiter oder gönn dir Pause."
  },
  "fr": {
    "title": "Audit Fonctions Exécutives (TDAH) + Chrono 10 Min | DopaBrain",
    "metaDesc": "Audit gratuit en 12 langues des frictions attentionnelles TDAH avec minuteur 10 min. Identifiez paralysie d’amorçage ou déficit dopaminergique en local.",
    "skip": "Aller à l’audit exécutif",
    "back": "← Catalogue des outils",
    "langLabel": "Langue :",
    "kicker": "LABO FOCUS NEURO-INCLUSIF",
    "heroTitle": "Audit Fonctions Exécutives (TDAH)",
    "heroLead": "La procrastination TDAH est rarement de la paresse : c’est une friction exécutive. Évaluez vos 5 axes aujourd’hui, repérez le goulot principal et lancez un sprint doux de 10 minutes.",
    "chip1": "5 axes exécutifs",
    "chip2": "Chrono Body-Doubling 10 min",
    "chip3": "100 % privé (local)",
    "step1Badge": "ÉTAPE 1 • ÉVALUER VOTRE FRICTION ACTUELLE",
    "step1Title": "Où le démarrage ou le maintien de l’attention bloque-t-il aujourd’hui ?",
    "step1Sub": "Notez chaque axe de 0 (aucune) à 3 (sévère). Tout reste local dans votre navigateur.",
    "anchorLabel": "Optionnel : Votre SEULE micro-tâche ancre de 10 minutes (100 % locale) :",
    "auditBtn": "Identifier mon goulot d’attention",
    "resetBtn": "Réinitialiser",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN D’ÉTAYAGE DOUX",
    "yourAnchorTitle": "Votre unique ancre focus de 10 minutes",
    "meterLoad": "Charge de friction exécutive",
    "meterPeak": "Intensité du goulot principal",
    "accomTitle": "3 ajustements adaptés au fonctionnement TDAH",
    "startSprint": "Lancer sprint 10 min",
    "stopSprint": "Mettre en pause",
    "storyBtn": "Enregistrer carte 1080×1920 (PNG)",
    "copyBtn": "Copier le plan",
    "shareBtn": "Partager l’outil",
    "bridgeProcTitle": "Décodeur de Procrastination",
    "bridgeProcDesc": "Distinguez surcharge émotionnelle et manque de clarté de l’étape.",
    "bridgeDopamineTitle": "Planificateur Détox Dopamine",
    "bridgeDopamineDesc": "Apaisez les circuits surstimulés et recalibrez l’attention.",
    "bridgeRsdTitle": "Audit Sensibilité au Rejet (RSD)",
    "bridgeRsdDesc": "Désamorcez la peur vive des critiques ou de décevoir.",
    "refTitle": "Références neurosciences & TDAH",
    "discTitle": "Avertissement éditorial d’autoréflexion :",
    "discText": "Cet audit est un outil éducatif d’autorégulation ; il ne remplace pas un diagnostic clinique de TDAH ni un traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "stickyTitle": "Surstimulation chronique et défilement d’écran ?",
    "stickySub": "Essayez le Planificateur Détox Dopamine pour apaiser l’attention",
    "stickyBtn": "Reset dopamine →",
    "copied": "Plan d’étayage copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte Focus 1080×1920 enregistrée !",
    "sprintReady": "Mode body-doubling calme prêt. Juste 10 minutes sur une toute petite première action.",
    "sprintDone": "Sprint de 10 minutes terminé ! L’inertie du départ est cassée — continuez ou savourez une pause."
  },
  "es": {
    "title": "Auditoría de Fricción de Enfoque TDAH y Sprint 10m | DopaBrain",
    "metaDesc": "Detecta cuál de las 5 fricciones ejecutivas TDAH te frena hoy y lanza un sprint visual guiado de 10 minutos sin culpa ni fricción.",
    "skip": "Ir a la auditoría de enfoque",
    "back": "← Catálogo de herramientas",
    "langLabel": "Idioma:",
    "kicker": "LABORATORIO DE FUNCIÓN EJECUTIVA TDAH",
    "heroTitle": "Auditoría de Fricción de Enfoque TDAH",
    "heroLead": "El bloqueo ejecutivo rara vez es pereza: casi siempre es fricción de inicio, ceguera temporal o falta de dopamina. Puntúa tus 5 bloqueadores para obtener un micro-sprint visual de 10 minutos.",
    "chip1": "5 bloqueadores ejecutivos",
    "chip2": "Sprint visual 10m",
    "chip3": "100% privado (local)",
    "step1Badge": "PASO 1 • MIDE TU FRICCIÓN EJECUTIVA ACTUAL",
    "step1Title": "¿Qué está bloqueando tu arranque ahora mismo?",
    "step1Sub": "Puntúa cada eje de 0 (ninguno) a 3 (fuerte) para obtener adaptaciones a medida.",
    "anchorLabel": "Micro-paso único de 10 minutos (opcional, privado en este navegador):",
    "auditBtn": "Detectar Cuello de Botella y Crear Sprint",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASO 2 • TU ANCLA DE ARRANQUE DE BAJA FRICCIÓN",
    "yourAnchorTitle": "Ancla Única de los Próximos 10 Minutos",
    "meterLoad": "Fricción Ejecutiva Total",
    "meterPeak": "Intensidad del Bloqueo Principal",
    "accomTitle": "3 Adaptaciones Amigables con el TDAH",
    "startSprint": "Iniciar Sprint de 10 Min",
    "stopSprint": "Pausar Sprint",
    "storyBtn": "Guardar Tarjeta de Enfoque 1080×1920 (PNG)",
    "copyBtn": "Copiar Plan de Sprint",
    "shareBtn": "Compartir",
    "bridgeProcTitle": "Rompedor de Procrastinación",
    "bridgeProcDesc": "Desarma la aversión al inicio cuando una tarea pesa demasiado.",
    "bridgeDopamineTitle": "Protocolo Détox Dopamina",
    "bridgeDopamineDesc": "Calma el impulso de cambiar de pestañas y buscar pantallas.",
    "bridgeRsdTitle": "Auditoría de Rechazo (RSD)",
    "bridgeRsdDesc": "Baja en 90s el bloqueo por miedo a hacerlo mal.",
    "refTitle": "Referencias de Psicología TDAH y Ejecutiva",
    "discTitle": "Aviso de autorreflexión editorial",
    "discText": "Este espacio ofrece adaptaciones prácticas cotidianas para la concentración. No constituye diagnóstico ni tratamiento médico del TDAH.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "stickyTitle": "¿Te frena el perfeccionismo o miedo a fallar?",
    "stickySub": "Combina el sprint de 10m con nuestro Test de Procrastinación",
    "stickyBtn": "Romper procrastinación →",
    "copied": "¡Plan de sprint TDAH copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta 1080×1920 guardada!",
    "sprintReady": "Solo 10 minutos — tienes permiso para empezar feo y sin perfección.",
    "sprintDone": "¡Sprint de 10m completado! Aplaude este arranque y descansa 2 minutos."
  },
  "pt": {
    "title": "Auditoria de Fricção de Foco TDAH e Sprint 10m | DopaBrain",
    "metaDesc": "Descubra qual das 5 fricções executivas TDAH está travando você agora e rode um micro-sprint visual de 10 minutos direto no navegador.",
    "skip": "Ir para a auditoria de foco",
    "back": "← Catálogo de Ferramentas",
    "langLabel": "Idioma:",
    "kicker": "LABORATÓRIO DE FUNÇÃO EXECUTIVA TDAH",
    "heroTitle": "Auditoria de Fricção de Foco TDAH",
    "heroLead": "A paralisia executiva raramente é preguiça — geralmente é muro de início, cegueira temporal ou baixa dopamina. Avalie seus 5 gargalos para receber um micro-sprint visual de 10 minutos.",
    "chip1": "5 gargalos executivos",
    "chip2": "Sprint visual 10m",
    "chip3": "100% privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SUA FRICÇÃO EXECUTIVA AGORA",
    "step1Title": "O que está travando seu início neste momento?",
    "step1Sub": "Avalie cada eixo de 0 (nenhum) a 3 (severo) para adaptações sob medida.",
    "anchorLabel": "Sua âncora única de 10 minutos (opcional, privada no navegador):",
    "auditBtn": "Diagnosticar Gargalo e Gerar Sprint",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASSO 2 • SEU PLANO DE ARRANQUE COM BAIXA FRICÇÃO",
    "yourAnchorTitle": "Âncora Única dos Próximos 10 Minutos",
    "meterLoad": "Fricção Executiva Total",
    "meterPeak": "Intensidade do Gargalo Principal",
    "accomTitle": "3 Adaptações Amigáveis para TDAH",
    "startSprint": "Iniciar Sprint de 10 Min",
    "stopSprint": "Pausar Sprint",
    "storyBtn": "Salvar Card de Foco 1080×1920 (PNG)",
    "copyBtn": "Copiar Plano",
    "shareBtn": "Compartilhar",
    "bridgeProcTitle": "Quebrador de Procrastinação",
    "bridgeProcDesc": "Diminua o muro de início quando uma tarefa parecer pesada.",
    "bridgeDopamineTitle": "Protocolo Detox de Dopamina",
    "bridgeDopamineDesc": "Freie a busca compulsiva por telas e trocas de aba.",
    "bridgeRsdTitle": "Auditoria de Rejeição (RSD)",
    "bridgeRsdDesc": "Reduza em 90s a paralisia causada pelo medo de errar.",
    "refTitle": "Referências de Psicologia TDAH",
    "discTitle": "Aviso de autorreflexão editorial",
    "discText": "Esta ferramenta oferece adaptações práticas para rotina e foco. Não substitui diagnóstico nem tratamento médico de TDAH.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "stickyTitle": "Travado(a) por perfeccionismo ou medo de falhar?",
    "stickySub": "Combine este sprint de 10m com o Quebrador de Procrastinação",
    "stickyBtn": "Quebrar procrastinação →",
    "copied": "Plano de sprint TDAH copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card 1080×1920 salvo!",
    "sprintReady": "Apenas 10 minutos — começar feio e imperfeito está liberado.",
    "sprintDone": "Sprint de 10m concluído! Comemore o avanço e descanse 2 minutos."
  },
  "ru": {
    "title": "Аудит исполнительных функций и таймер 10 мин | DopaBrain",
    "heroTitle": "Аудит исполнительных функций",
    "auditBtn": "Найти барьер фокуса",
    "back": "← Каталог",
    "stickyBtn": "Дофамин-детокс →"
  },
  "hi": {
    "title": "एक्जीक्यूटिव फंक्शन और फोकस ऑडिट + 10-मिनट टाइमर | DopaBrain",
    "heroTitle": "ADHD और फोकस फ्रिक्शन ऑडिट",
    "auditBtn": "मेरा फोकस अवरोध खोजें",
    "back": "← कैटलॉग",
    "stickyBtn": "डोपामाइन रीसेट →"
  },
  "id": {
    "title": "Audit Fungsi Eksekutif (ADHD) & Timer 10 Menit | DopaBrain",
    "heroTitle": "Audit Fokus & Fungsi Eksekutif",
    "auditBtn": "Temukan Hambatan Fokus",
    "back": "← Katalog Alat",
    "stickyBtn": "Reset Dopamin →"
  },
  "tr": {
    "title": "DEHB & Yürütücü İşlev Denetimi + 10 Dk Zamanlayıcı | DopaBrain",
    "heroTitle": "Yürütücü İşlev & Odak Denetimi",
    "auditBtn": "Odak Engelini Belirle",
    "back": "← Katalog",
    "stickyBtn": "Dopamin Sıfırlama →"
  }
};

  var AXES = [
  {
    "id": "initiation",
    "en": "1. Task Initiation Paralysis (\"Wall of Awful\" — knowing what to do yet feeling frozen)",
    "ko": "1. 과제 시작 마비 (해야 할 걸 알면서도 첫 클릭조차 안 되는 느낌)",
    "zh": "1. 任务启动瘫痪（明明知道要做什么，身体和手指却像冻住一样）",
    "ja": "1. 着手麻痺（やるべきことは分かっているのに最初のクリックが押せない）",
    "de": "1. Startparalyse („Wall of Awful“ — wissen was zu tun ist, doch innerlich blockiert sein)",
    "fr": "1. Paralysie d’amorçage (savoir quoi faire mais rester figé(e) devant le premier geste)",
    "es": "1. Parálisis de inicio («Muro difícil» — sabes qué hacer pero no arrancas)",
    "pt": "1. Paralisia de início (“Muro difícil” — saber o que fazer e ficar travado)"
  },
  {
    "id": "time",
    "en": "2. Time Blindness (losing hours unexpectedly or feeling only \"Now\" vs \"Not Now\")",
    "ko": "2. 시간 감각 저하 (\"지금 당장\" 아니면 \"나중에\"만 느껴지고 시간 흐름을 놓침)",
    "zh": "2. 时间盲视（不知不觉流逝几小时，脑中只有“立刻”和“非现在”）",
    "ja": "2. 時間盲（気づくと数時間過ぎていたり、「今」か「今じゃない」の二択になりがち）",
    "de": "2. Zeitblindheit (Stunden unbemerkt verlieren oder nur „Jetzt“ vs. „Später“ spüren)",
    "fr": "2. Cécité temporelle (perdre la notion des heures ou ne ressentir que « maintenant / pas maintenant »)",
    "es": "2. Ceguera temporal (horas perdidas o sentir solo «Ahora» vs «Luego»)",
    "pt": "2. Cegueira temporal (perder horas ou sentir apenas “Agora” vs “Depois”)"
  },
  {
    "id": "memory",
    "en": "3. Working-Memory Overload (too many open tabs/steps causing instant mental fog)",
    "ko": "3. 작업기억 과부하 (열린 탭과 할 일이 너무 많아 머릿속이 하얘짐)",
    "zh": "3. 工作记忆过载（打开太多标签页和待办事项，瞬间脑雾宕机）",
    "ja": "3. ワーキングメモリ過負荷（タブと手順が多すぎて頭が一瞬真っ白になる）",
    "de": "3. Arbeitsgedächtnis-Überlastung (zu viele offene Tabs/Schritte erzeugen sofortigen Nebel)",
    "fr": "3. Surcharge de mémoire de travail (trop d’onglets/étapes ouverts causant un brouillard mental)",
    "es": "3. Saturación de memoria de trabajo (demasiadas pestañas abiertas)",
    "pt": "3. Sobrecarga de memória de trabalho (muitas abas e etapas abertas)"
  },
  {
    "id": "dopamine",
    "en": "4. Dopamine Under-Stimulation (boring tasks feel physically painful; checking phone compulsively)",
    "ko": "4. 도파민 저자극 (지루한 일은 고통스럽고 무의식적으로 폰을 계속 확인함)",
    "zh": "4. 多巴胺刺激不足（枯燥任务像身体煎熬，总忍不住反复拿手机）",
    "ja": "4. ドーパミン低刺激（退屈な作業が苦痛に感じられ、ついスマホを何度も確認する）",
    "de": "4. Dopamin-Unterstimulation (langweilige Aufgaben schmerzen fast; reflexartiger Griff zum Handy)",
    "fr": "4. Sous-stimulation dopaminergique (tâches ennuyeuses pénibles ; vérification réflexe du téléphone)",
    "es": "4. Falta de dopamina (tareas aburridas duelen; mirar el móvil sin querer)",
    "pt": "4. Subestimulação de dopamina (tarefas chatas doem; checar o celular no automático)"
  },
  {
    "id": "transition",
    "en": "5. Context-Switch Friction (hard to stop hyperfocus or pivot from rest to work)",
    "ko": "5. 전환 마찰 (하던 일을 끊고 다음 활동으로 넘어가는 데 엄청난 에너지 소모)",
    "zh": "5. 情境切换摩擦（很难停下过度专注，或从休息状态切回工作）",
    "ja": "5. 切り替え摩擦（過集中から抜けたり、休憩から作業へギアを変えるのが重い）",
    "de": "5. Wechsel-Reibung (schwer aus dem Hypertunnel auszusteigen oder von Pause zu Arbeit umzuschalten)",
    "fr": "5. Friction de transition (difficile de couper l’hyperfocus ou de basculer du repos au travail)",
    "es": "5. Fricción al cambiar de contexto (cuesta salir del hiperfoco o empezar)",
    "pt": "5. Fricção de troca de contexto (difícil sair do hiperfoco ou começar)"
  }
];

  var LEVELS = {
  "en": [
    "0 • None",
    "1 • Mild",
    "2 • Strong",
    "3 • Severe"
  ],
  "ko": [
    "0 • 없음",
    "1 • 약함",
    "2 • 강함",
    "3 • 매우 심함"
  ],
  "zh": [
    "0 • 无",
    "1 • 轻微",
    "2 • 明显",
    "3 • 严重"
  ],
  "ja": [
    "0 • なし",
    "1 • 軽度",
    "2 • 強め",
    "3 • 非常に強い"
  ],
  "de": [
    "0 • Keine",
    "1 • Leicht",
    "2 • Stark",
    "3 • Sehr stark"
  ],
  "fr": [
    "0 • Aucune",
    "1 • Légère",
    "2 • Forte",
    "3 • Sévère"
  ],
  "es": [
    "0 • Nada",
    "1 • Leve",
    "2 • Fuerte",
    "3 • Severo"
  ],
  "pt": [
    "0 • Nada",
    "1 • Leve",
    "2 • Forte",
    "3 • Severo"
  ]
};

  var PROFILES = {
  "initiation": {
    "en": {
      "title": "Primary Bottleneck: Task Initiation Paralysis",
      "desc": "Your brain is treating the starting line as a high-threat cliff. Lower the activation threshold until the first action feels almost laughably small.",
      "steps": [
        "2-Minute Ugly Draft: Give yourself explicit permission to write 3 messy bullet points or open just ONE file — perfection is banned for 10 minutes.",
        "Physical Micro-Trigger: Change posture (stand up or shift chairs) and touch only the first physical object needed for the task.",
        "Drop the Whole Project: Hide the full checklist; look ONLY at the single 10-minute anchor below."
      ]
    },
    "ko": {
      "title": "핵심 병목: 과제 시작 마비 (활성화 에너지 장벽)",
      "desc": "뇌가 시작 지점을 거대한 위협처럼 인식하고 있습니다. 첫 행동이 우스울 정도로 작아질 때까지 진입 장벽을 극단적으로 낮춰야 합니다.",
      "steps": [
        "2분 엉망 초안 법칙: 완벽주의를 10분간 금지하고, 엉성한 메모 3줄만 적거나 파일 1개만 여는 것을 목표로 삼으세요.",
        "신체 미세 트리거: 의자에서 잠깐 일어서거나 자세를 바꾼 뒤 과제에 필요한 첫 도구 하나만 손으로 잡으세요.",
        "전체 목록 숨기기: 거대한 체크리스트는 치우고 오직 아래 10분 초미니 과제 하나만 시야에 두세요."
      ]
    },
    "zh": {
      "title": "核心瓶颈：任务启动瘫痪（激活门槛过高）",
      "desc": "大脑把起跑线看成了高压悬崖。把第一步降维到几乎“好笑”那么小，直到毫无心理阻力为止。",
      "steps": [
        "2分钟粗糙草稿法：接下来10分钟禁止完美主义，只允许写3行潦草要点或打开1个文件。",
        "身体微触发：换个姿势（站起身或挪一下椅子），只伸手触碰任务所需的第一件实物或图标。",
        "收起总清单：把庞大的待办列表藏起来，视线里只保留下面那1个10分钟小锚点。"
      ]
    },
    "ja": {
      "title": "主ボトルネック：着手麻痺（スタートの壁）",
      "desc": "脳がスタートラインを大きな脅威のように受け止めています。「笑えるくらい小さい最初の一歩」まで起動ハードルを下げましょう。",
      "steps": [
        "2分間の雑な下書きルール：10分間は完璧禁止。メモ3行書くか、ファイルを1つ開くだけをゴールにします。",
        "身体マイクロトリガー：一度立ち上がるか姿勢を変え、作業に必要な最初のツール1つだけに触れます。",
        "全体リストを隠す：大きなチェックリストは視界から外し、下の10分アンカー1つだけを見ます。"
      ]
    },
    "de": {
      "title": "Hauptengpass: Startparalyse (Aktivierungshürde)",
      "desc": "Dein Gehirn stuft die Startlinie wie eine gefährliche Klippe ein. Senke die Einstiegsschwelle, bis der erste Schritt fast lächerlich klein wirkt.",
      "steps": [
        "2-Minuten-Rohfassung: Erlaube dir ausdrücklich 3 unordentliche Stichpunkte oder genau EINE geöffnete Datei — Perfektion ist 10 Minuten lang verboten.",
        "Körperlicher Mikro-Impuls: Haltung wechseln (aufstehen/Stuhl rücken) und nur den ersten nötigen Gegenstand anfassen.",
        "Gesamtprojekt ausblenden: Verstecke die lange Liste und schau nur auf den einen 10-Minuten-Anker."
      ]
    },
    "fr": {
      "title": "Goulot principal : Paralysie d’amorçage",
      "desc": "Votre cerveau perçoit la ligne de départ comme une falaise menaçante. Abaissez le seuil d’activation jusqu’à ce que le premier geste paraisse minuscule.",
      "steps": [
        "Brouillon moche de 2 min : Interdisez le perfectionnisme pendant 10 minutes — écrivez 3 puces bâclées ou ouvrez UN seul fichier.",
        "Micro-déclencheur physique : Changez de posture (levez-vous) et ne touchez que le premier objet utile à la tâche.",
        "Masquez tout le projet : Cachez la grande liste et ne gardez sous les yeux que l’ancre de 10 minutes."
      ]
    },
    "es": {
      "title": "Cuello principal: Parálisis de inicio",
      "desc": "Tu cerebro percibe el primer paso como un precipicio. Baja la exigencia hasta que empezar parezca casi ridículo de pequeño.",
      "steps": [
        "Borrador feo de 2 min: date permiso para escribir 3 puntos sueltos o abrir SOLO un archivo: prohibido perfeccionar 10 min.",
        "Disparador físico: cambia de postura (ponte de pie o gira la silla) y toca solo el primer objeto necesario.",
        "Esconde el proyecto entero: oculta la lista larga y mira SOLO el ancla de 10 minutos."
      ]
    },
    "pt": {
      "title": "Gargalo principal: Paralisia de início",
      "desc": "Seu cérebro está tratando a largada como um penhasco. Reduza a exigência até o primeiro passo parecer pequeno demais para falhar.",
      "steps": [
        "Rascunho feio de 2 min: libere-se para anotar 3 tópicos tortos ou abrir apenas UM arquivo — perfeição proibida por 10 min.",
        "Gatilho físico: mude de postura e toque somente o primeiro objeto necessário para começar.",
        "Esconda o projeto inteiro: oculte o checklist longo e olhe apenas a âncora de 10 minutos."
      ]
    }
  },
  "time": {
    "en": {
      "title": "Primary Bottleneck: Time Blindness",
      "desc": "Abstract clock time feels invisible to an interest-based nervous system. Externalize time visually so your brain can feel the boundary.",
      "steps": [
        "Keep the 10-Minute Visual Countdown visible on screen — never rely on internal time guessing.",
        "Anchor to a Concrete Cue: Pair this sprint with one tangible boundary (e.g., \"until this song playlist ends\" or \"10 minutes flat\").",
        "Buffer the Exit: When the timer hits 00:00, stop immediately for 60 seconds so your brain trusts future timers."
      ]
    },
    "ko": {
      "title": "핵심 병목: 시간 감각 저하 (Time Blindness)",
      "desc": "추상적인 시계 숫자는 관심 기반 신경계에 잘 체감되지 않습니다. 시간의 경계를 눈으로 보이게 외부화하세요.",
      "steps": [
        "10분 시각 타이머를 화면에 띄워두세요 — 머릿속 감각으로 시간을 추측하지 마세요.",
        "구체적 경계 묶기: \"타이머가 끝날 때까지 딱 10분\"처럼 끝이 명확한 단위로만 작업하세요.",
        "종료 신뢰 지키기: 타이머가 00:00이 되면 1분간 꼭 쉬어 뇌가 타이머의 약속을 신뢰하게 만드세요."
      ]
    },
    "zh": {
      "title": "核心瓶颈：时间盲视（时间感缺位）",
      "desc": "对兴趣驱动型神经系统而言，抽象的时钟数字几乎是隐形的。把时间视觉化外置出来，让大脑看得见边界。",
      "steps": [
        "让10分钟倒计时始终可见——永远不要凭直觉去猜过了多久。",
        "绑定具体边界：把这个微冲刺与一个明确终点捆绑（例如“播完这两首歌”或“整10分钟”）。",
        "守住停表承诺：计时到 00:00 时先立刻停下休息60秒，好让大脑今后信任计时器。"
      ]
    },
    "ja": {
      "title": "主ボトルネック：時間盲（Time Blindness）",
      "desc": "興味ベースで動く神経系にとって抽象的な時刻は見えづらいもの。時間の境界を目で見える形に外在化しましょう。",
      "steps": [
        "10分の視覚タイマーを常に画面に表示する——体感で経過時間を推測しないでください。",
        "具体的な区切りと組む：「この曲が終わるまで」「きっかり10分」など手触りのある区切りに紐づけます。",
        "終了の約束を守る：00:00 になったら一度必ず60秒休み、脳が今後のタイマーを信頼できるようにします。"
      ]
    },
    "de": {
      "title": "Hauptengpass: Zeitblindheit",
      "desc": "Abstrakte Uhrzeit bleibt für ein interessengesteuertes Nervensystem unsichtbar. Mache Zeit visuell greifbar, damit dein Gehirn Grenzen spürt.",
      "steps": [
        "Lass den 10-Minuten-Countdown sichtbar auf dem Bildschirm — verlass dich nie auf inneres Zeitschätzen.",
        "An ein klares Signal koppeln: Verbinde den Sprint mit einer festen Grenze („bis diese Playlist endet“ oder glatt 10 Minuten).",
        "Ausstieg einhalten: Stoppe bei 00:00 sofort für 60 Sekunden, damit dein Gehirn Timern künftig vertraut."
      ]
    },
    "fr": {
      "title": "Goulot principal : Cécité temporelle",
      "desc": "L’heure abstraite reste invisible pour un système nerveux guidé par l’intérêt. Externalisez le temps visuellement pour que le cerveau sente la limite.",
      "steps": [
        "Gardez le compte à rebours visuel de 10 min à l’écran — ne devinez jamais le temps écoulé de tête.",
        "Ancrez une limite concrète : associez ce sprint à un repère tangible (ex. 10 minutes pile ou une piste musicale).",
        "Respectez l’arrêt : à 00:00, faites une vraie pause de 60 secondes pour que votre cerveau fasse confiance aux futurs minuteurs."
      ]
    },
    "es": {
      "title": "Cuello principal: Ceguera temporal",
      "desc": "El reloj abstracto no existe para un sistema nervioso basado en el interés. Externaliza el tiempo visualmente.",
      "steps": [
        "Deja la cuenta atrás de 10 min visible en pantalla; no confíes en tu cálculo interno.",
        "Ancla a un límite concreto: por ejemplo «hasta que termine esta lista de 2 canciones».",
        "Cierra el sprint con respeto: cuando marque 00:00 para 60 segundos para que tu cerebro confíe en el temporizador."
      ]
    },
    "pt": {
      "title": "Gargalo principal: Cegueira temporal",
      "desc": "Tempo abstrato fica invisível para um cérebro movido a interesse. Torne o tempo visível fora da cabeça.",
      "steps": [
        "Deixe a contagem regressiva de 10 min visível na tela — não tente adivinhar no olhômetro.",
        "Ancore em um limite tangível: “10 minutos exatos” ou “até esta música terminar”.",
        "Respeite o fim: ao bater 00:00, pare por 60 segundos para o cérebro confiar nos próximos timers."
      ]
    }
  },
  "memory": {
    "en": {
      "title": "Primary Bottleneck: Working-Memory Overload",
      "desc": "Holding 8 half-finished loops in RAM stalls executive focus. Empty your mental cache onto paper before trying to produce.",
      "steps": [
        "60-Second Parking Lot Dump: Write every nagging stray thought on a single scrap note so your brain stops re-alerting you.",
        "Tab Collapse: Close or group all browser tabs except the 1 window needed for the next 10 minutes.",
        "Single-Track Rule: If a new idea pops up mid-sprint, jot 3 words down and return immediately to the anchor."
      ]
    },
    "ko": {
      "title": "핵심 병목: 작업기억 과부하 (RAM 포화)",
      "desc": "머릿속 RAM에 미완성 항목 8개가 떠 있으면 실행 회로가 멈춥니다. 생산을 시도하기 전에 뇌 캐시를 외부로 비우세요.",
      "steps": [
        "60초 임시 주차 메모: 머릿속에 맴도는 잡념과 할 일을 종이 한 장에 모두 쏟아내 뇌의 반복 알림을 끄세요.",
        "탭 정리: 앞으로 10분간 필요한 창 1개만 남기고 나머지 브라우저 탭을 모두 접거나 최소화하세요.",
        "단일 트랙 규칙: 스프린트 중 새 아이디어가 떠오르면 3단어만 적어두고 즉시 원래 과제로 돌아오세요."
      ]
    },
    "zh": {
      "title": "核心瓶颈：工作记忆过载（大脑内存爆满）",
      "desc": "大脑内存里同时挂着8件半成品会直接卡死执行功能。动手之前，先把脑内缓存倒到纸上。",
      "steps": [
        "60秒杂念停车场：把脑中跳出来的一切提醒写在同一张草稿纸上，让大脑停止反复弹窗。",
        "折叠标签页：除了未来10分钟必用的那 1 个窗口外，关闭或折叠其余所有标签。",
        "单轨原则：冲刺中途冒出新点子，只记 3 个词在旁边，立刻回到当前锚点任务。"
      ]
    },
    "ja": {
      "title": "主ボトルネック：ワーキングメモリ過負荷（RAM飽和）",
      "desc": "やりかけの8つの項目を頭のメモリに抱えると実行回路がフリーズします。作業前に思考キャッシュを紙へ書き出して空けましょう。",
      "steps": [
        "60秒パーキング書き出し：頭をよぎる雑念や用事をすべて1枚のメモに吐き出し、脳の再通知を止めます。",
        "タブを畳む：次の10分間に必要な1ウィンドウ以外、すべてのブラウザタブを閉じるか最小化します。",
        "シングルトラック規則：作業中に別アイデアが浮かんだら3語だけメモしてすぐ元のアンカーへ戻ります。"
      ]
    },
    "de": {
      "title": "Hauptengpass: Arbeitsgedächtnis-Überlastung",
      "desc": "Acht halbfertige Schleifen im Kopf blockieren das Exekutivsystem. Leere zuerst deinen mentalen Zwischenspeicher auf Papier.",
      "steps": [
        "60-Sekunden-Gedankenparkplatz: Schreib alle störenden Nebengedanken auf einen Zettel, damit dein Kopf nicht weiter warnt.",
        "Tabs reduzieren: Schließe oder minimiere alle Tabs außer dem EINEN Fenster für die nächsten 10 Minuten.",
        "Einspur-Regel: Taucht mittendrin eine neue Idee auf, notiere 3 Stichworte und geh sofort zum Anker zurück."
      ]
    },
    "fr": {
      "title": "Goulot principal : Surcharge de mémoire de travail",
      "desc": "Garder 8 boucles inachevées en mémoire vive fige l’action. Videz votre cache mental sur papier avant d’essayer de produire.",
      "steps": [
        "Décharge de 60 secondes : Notez chaque pensée parasite sur un brouillon unique pour couper les rappels internes.",
        "Réduisez les onglets : Fermez ou regroupez tout sauf l’unique fenêtre nécessaire pour ces 10 minutes.",
        "Règle mono-piste : Si une nouvelle idée surgit, notez 3 mots et revenez aussitôt à votre ancre."
      ]
    },
    "es": {
      "title": "Cuello principal: Saturación de memoria de trabajo",
      "desc": "Tener 8 asuntos a medias en RAM bloquea el foco ejecutivo. Vacía la caché en un papel antes de producir.",
      "steps": [
        "Vaciado de 60s: apunta cada idea o pendiente que estorba en una hoja aparte para que tu cerebro deje de avisarte.",
        "Colapso de pestañas: cierra o agrupa todas las ventanas salvo la ÚNICA necesaria estos 10 min.",
        "Regla de vía única: si surge otra idea durante el sprint, anota 3 palabras y vuelve al ancla."
      ]
    },
    "pt": {
      "title": "Gargalo principal: Sobrecarga de memória de trabalho",
      "desc": "Segurar 8 frentes abertas na RAM trava o foco executivo. Esvazie o cache mental no papel antes de produzir.",
      "steps": [
        "Estacionamento de 60s: anote cada pendência solta num rascunho para o cérebro parar de cobrar.",
        "Feche abas: minimize todas as janelas exceto a ÚNICA necessária nestes 10 minutos.",
        "Regra de trilho único: surgiu outra ideia? Anote 3 palavras e volte imediatamente para a âncora."
      ]
    }
  },
  "dopamine": {
    "en": {
      "title": "Primary Bottleneck: Dopamine Under-Stimulation",
      "desc": "Low-interest administrative work starves an attention-seeking brain. Add harmless, non-distracting sensory scaffolding instead of fighting willpower.",
      "steps": [
        "Sensory Pairing: Add instrumental lo-fi/brown noise, a warm drink, or gentle fidget movement to raise baseline arousal.",
        "Phone Out of Reach: Put your phone in another room or face-down across the desk for just 10 minutes to break auto-checking.",
        "Gamify the Sprint: Race the 10-minute clock to see how many tiny micro-pieces you can finish before the buzzer."
      ]
    },
    "ko": {
      "title": "핵심 병목: 도파민 저자극 (지루함 마찰)",
      "desc": "흥미가 낮은 단순 작업은 주의력 회로에 도파민 결핍을 일으킵니다. 의지력으로 버티지 말고 방해되지 않는 감각 자극을 더하세요.",
      "steps": [
        "감각 페어링: 가사 없는 로파이/브라운 노이즈, 따뜻한 음료, 가벼운 손 움직임을 더해 기본 각성도를 올리세요.",
        "스마트폰 시야 차단: 딱 10분만 폰을 손이 닿지 않는 책상 반대편에 뒤집어 두어 무의식적 확인을 끊으세요.",
        "10분 미니 챌린지화: 타이머가 끝나기 전 아주 작은 조각을 몇 개나 끝낼 수 있는지 가벼운 게임처럼 진행하세요."
      ]
    },
    "zh": {
      "title": "核心瓶颈：多巴胺刺激不足（枯燥阻力）",
      "desc": "低趣味琐事会让需要刺激的大脑迅速饥饿。与其硬靠意志力苦熬，不如叠加无害不抢戏的感官辅助。",
      "steps": [
        "感官配对：开一段无歌词 Lo-fi/棕噪音、端一杯热饮或轻轻晃动双脚，把基础唤醒度抬起来。",
        "手机离开手边：只花10分钟把手机倒扣到够不到的桌角或隔壁房间，切断肌肉记忆刷屏。",
        "把冲刺游戏化：和10分钟倒计时赛跑，看看铃响前能轻松完成几个小碎片。"
      ]
    },
    "ja": {
      "title": "主ボトルネック：ドーパミン低刺激（退屈フリクション）",
      "desc": "興味の薄い事務作業は脳にとって刺激不足になりやすいです。根性で耐えず、邪魔にならない感覚の足場を添えましょう。",
      "steps": [
        "感覚ペアリング：歌詞なしのローファイ音・ブラウンノイズ、温かい飲み物、軽い手足の動きで覚醒度を底上げします。",
        "スマホを視界から外す：たった10分間だけスマホを遠くへ伏せて置き、反射チェックを遮断します。",
        "ゲーム感覚で競争：10分タイマーが鳴る前に小さなパーツをいくつ終えられるか軽く競ってみます。"
      ]
    },
    "de": {
      "title": "Hauptengpass: Dopamin-Unterstimulation",
      "desc": "Reizarme Routineaufgaben hungern ein reizsuchendes Gehirn aus. Nutze harmlose, nicht ablenkende Sinnesreize statt reiner Willenskraft.",
      "steps": [
        "Sinnes-Kopplung: Instrumentaler Lo-Fi / Brown Noise, ein warmes Getränk oder leichtes Fidgeting heben das Grundniveau.",
        "Handy außer Reichweite: Lege das Telefon nur für 10 Minuten umgedreht ans andere Tischende, um Reflexchecks zu stoppen.",
        "Mini-Spiel daraus machen: Tritt locker gegen die 10-Minuten-Uhr an, wie viele Mini-Teile vorher fertig werden."
      ]
    },
    "fr": {
      "title": "Goulot principal : Sous-stimulation dopaminergique",
      "desc": "Les tâches répétitives affament un cerveau en quête de stimulation. Ajoutez un étayage sensoriel doux plutôt que de forcer la volonté.",
      "steps": [
        "Couplage sensoriel : Ajoutez du bruit brun ou lo-fi instrumental, une boisson chaude ou un petit mouvement discret.",
        "Téléphone hors d’atteinte : Posez-le face cachée loin de votre main pendant 10 minutes pour couper le réflexe.",
        "Gamifiez le sprint : Voyez combien de minuscules morceaux vous bouclez avant la fin des 10 minutes."
      ]
    },
    "es": {
      "title": "Cuello principal: Falta de estímulo / dopamina",
      "desc": "Las tareas administrativas aburridas matan de hambre a un cerebro que busca novedad. Añade soporte sensorial inofensivo.",
      "steps": [
        "Acompañamiento sensorial: pon música instrumental lo-fi o ruido marrón, bebida tibia o un fidget suave.",
        "Móvil fuera de alcance: deja el teléfono boca abajo lejos de la mano solo 10 minutos.",
        "Gamifica el bloque: compite contra el reloj para ver cuántas micro-piezas sacas antes del timbre."
      ]
    },
    "pt": {
      "title": "Gargalo principal: Subestimulação de dopamina",
      "desc": "Tarefas operacionais chatas deixam o cérebro faminto por estímulo. Adicione apoio sensorial leve em vez de brigar na força.",
      "steps": [
        "Parceria sensorial: use música instrumental, ruído marrom, bebida quente ou movimento leve.",
        "Celular fora de alcance: deixe o aparelho virado para baixo do outro lado da mesa por apenas 10 min.",
        "Gamifique o sprint: veja quantas microetapas simples você fecha antes do alarme tocar."
      ]
    }
  },
  "transition": {
    "en": {
      "title": "Primary Bottleneck: Context-Switch Friction",
      "desc": "Shifting gears between rest, scrolling, and deep work burns huge executive fuel. Build a 30-second physical bridge between modes.",
      "steps": [
        "30-Second Reset Ritual: Drink one glass of water, stretch both arms overhead, and exhale audibly to signal \"new mode.\"",
        "Leave Breadcrumbs: Before ever pausing, write the exact next 5-word step so re-entry tomorrow takes zero guesswork.",
        "Gentle Ramp: Spend the first 2 minutes of the sprint simply reading or organizing — no heavy output required yet."
      ]
    },
    "ko": {
      "title": "핵심 병목: 전환 마찰 (모드 전환 장벽)",
      "desc": "휴식·스크롤 모드에서 작업 모드로 기어를 바꾸는 데 엄청난 에너지가 듭니다. 모드 사이에 30초짜리 물리적 다리를 놓으세요.",
      "steps": [
        "30초 전환 의식: 물 한 잔 마시기, 기지개 켜기, 소리 내어 한숨 내쉬기로 뇌에 \"새 모드 시작\" 신호를 보내세요.",
        "빵부스러기 남기기: 작업을 멈출 때 다음에 할 5단어 행동을 미리 적어두면 재진입 마찰이 사라집니다.",
        "완만한 예열: 10분 중 처음 2분은 가볍게 읽기·정리만 해도 충분합니다. 곧바로 무거운 산출물을 요구하지 마세요."
      ]
    },
    "zh": {
      "title": "核心瓶颈：情境切换摩擦（换挡阻力）",
      "desc": "从刷屏休息切换到深度工作会消耗大量执行能量。在不同状态之间搭建一座 30 秒的身体小桥。",
      "steps": [
        "30秒换挡仪式：喝一口水、双手举过头顶伸个懒腰，并出声呼气，明确告诉大脑“切换新模式”。",
        "留下面包屑路标：暂停前用5个字写清明天接续的第一小步，消除下次重启的猜测成本。",
        "缓坡助跑：前2分钟只用来浏览或整理，先不强迫自己立刻产出大成果。"
      ]
    },
    "ja": {
      "title": "主ボトルネック：コンテキスト切替摩擦（ギア変更の壁）",
      "desc": "休憩やSNSから集中モードへギアを入れ替えるには大きなエネルギーが要ります。モード間に30秒の身体ブリッジを架けましょう。",
      "steps": [
        "30秒切替リチュアル：コップ1杯の水を飲み、腕を頭上に伸ばし、声に出して息を吐いて「新モード」の合図を出します。",
        "パンくずメモを残す：中断する直前に「次やる5語メモ」を書き残せば、再開時の迷いが消えます。",
        "緩やかな助走：スプリント最初の2分は読む・整えるだけでOK。いきなり重いアウトプットを求めないでください。"
      ]
    },
    "de": {
      "title": "Hauptengpass: Wechsel-Reibung (Kontextwechsel)",
      "desc": "Das Umschalten von Pause/Scrollen auf Fokusarbeit kostet enorme exekutive Kraft. Bau eine 30-Sekunden-Brücke zwischen den Modi.",
      "steps": [
        "30-Sekunden-Übergangsritual: Ein Glas Wasser trinken, Arme hochstrecken und hörbar ausatmen als klares Startsignal.",
        "Brotkrumen hinterlassen: Schreib vor jeder Pause den nächsten 5-Wort-Schritt auf — dann kostet der Wiedereinstieg null Rätselraten.",
        "Sanfte Rampe: Nutze die ersten 2 Minuten nur zum Lesen oder Sortieren — noch kein schwerer Output nötig."
      ]
    },
    "fr": {
      "title": "Goulot principal : Friction de transition",
      "desc": "Changer de vitesse entre repos/écran et travail profond coûte très cher. Construisez un pont physique de 30 secondes entre les modes.",
      "steps": [
        "Rituel de bascule 30s : Buvez un verre d’eau, étirez les bras en l’air et expirez fort pour signaler le « nouveau mode ».",
        "Laissez des miettes : Avant de stopper, notez la toute prochaine étape en 5 mots pour zéro friction au retour.",
        "Rampe douce : Consacrez les 2 premières minutes à juste lire ou classer — sans exiger tout de suite une grosse production."
      ]
    },
    "es": {
      "title": "Cuello principal: Fricción al cambiar de contexto",
      "desc": "Cambiar de descanso o móvil a trabajo profundo gasta mucha energía ejecutiva. Crea un puente físico de 30 segundos.",
      "steps": [
        "Ritual puente de 30s: bebe agua, estira ambos brazos arriba y exhala largo para marcar «nuevo modo».",
        "Deja migas de pan: antes de pausar cualquier tarea, escribe en 5 palabras el siguiente paso exacto.",
        "Rampa suave: dedica los primeros 2 minutos solo a leer u ordenar sin exigir producción pesada."
      ]
    },
    "pt": {
      "title": "Gargalo principal: Fricção de troca de contexto",
      "desc": "Mudar de descanso ou celular para foco profundo consome muita energia executiva. Crie uma ponte física de 30 segundos.",
      "steps": [
        "Ritual de 30s: beba um copo de água, espreguice para o alto e expire audível para marcar “novo modo”.",
        "Deixe migalhas de pão: antes de pausar qualquer tarefa, escreva o próximo passo exato em 5 palavras.",
        "Rampa leve: use os 2 primeiros minutos apenas para ler ou organizar sem cobrar entrega pesada."
      ]
    }
  }
};

  var CUES = {
  "en": [
    "Minute 1–2: Ugly start! Just open the surface and make one tiny mark.",
    "Minute 3–4: Still here with you. Notice any urge to switch tabs and gently return.",
    "Minute 5–6: Halfway through! Unclench your jaw and stay on your single anchor.",
    "Minute 7–8: Strong momentum — keep it small, messy, and moving forward.",
    "Minute 9–10: Final stretch! Leave a clear breadcrumb note for your next step."
  ],
  "ko": [
    "1~2분: 엉망으로 시작하기! 파일만 열고 아주 작은 첫 흔적을 남기세요.",
    "3~4분: 함께 집중 중입니다. 다른 탭을 누르고 싶은 충동이 와도 부드럽게 돌아오세요.",
    "5~6분: 절반 통과! 턱과 어깨 힘을 풀고 오직 하나의 앵커 과제에 머무르세요.",
    "7~8분: 좋은 흐름입니다 — 완벽하지 않아도 작게 앞으로 나아가세요.",
    "9~10분: 마무리 구간! 다음 번 재진입을 위한 짧은 메모를 남겨보세요."
  ],
  "zh": [
    "第 1–2 分钟：丑陋起步！先打开页面，留下一个微小痕迹就好。",
    "第 3–4 分钟：依然陪着你。留意想切走标签的冲动，温柔收回来。",
    "第 5–6 分钟：进程过半！松开下颌，只守住你这一个锚点任务。",
    "第 7–8 分钟：势头很好——保持小步、粗糙、持续向前。",
    "第 9–10 分钟：最后冲刺！顺手留下一句衔接下一步的线索笔记。"
  ],
  "ja": [
    "1〜2分：雑なスタートでOK！まずは画面を開いて小さな跡を1つ残しましょう。",
    "3〜4分：一緒に伴走中。別タブを開きたくなる衝動に気づいたら優しく戻ります。",
    "5〜6分：折り返し！顎の力を抜いて、今の1つのアンカーだけに留まりましょう。",
    "7〜8分：いい勢いです——小さく荒削りなまま前へ進めましょう。",
    "9〜10分：ラストスパート！次の再開が楽になる短い目印メモを残しましょう。"
  ],
  "de": [
    "Minute 1–2: Unperfekter Start! Einfach Oberfläche öffnen und eine winzige Spur setzen.",
    "Minute 3–4: Weiter an deiner Seite. Bemerke den Drang zum Tabwechsel und kehr sanft zurück.",
    "Minute 5–6: Halbzeit! Kiefer lockern und beim einen Fokusanker bleiben.",
    "Minute 7–8: Guter Schwung — klein, unfertig und weiter nach vorn.",
    "Minute 9–10: Endspurt! Hinterlasse eine kurze Brotkrumen-Notiz für den nächsten Schritt."
  ],
  "fr": [
    "Minutes 1–2 : Départ imparfait ! Ouvrez juste la page et posez une minuscule trace.",
    "Minutes 3–4 : Toujours avec vous. Repérez l’envie de changer d’onglet et revenez doucement.",
    "Minutes 5–6 : Mi-parcours ! Desserrez la mâchoire et restez sur votre ancre unique.",
    "Minutes 7–8 : Bel élan — gardez le rythme petit, imparfait et continu.",
    "Minutes 9–10 : Dernière ligne droite ! Laissez une courte note repère pour la suite."
  ],
  "es": [
    "Minutos 1–2: ¡Arranque feo! Solo abre la pantalla y haz una marca mínima.",
    "Minutos 3–4: Sigo contigo. Si surge impulso de cambiar de pestaña, vuelve suave.",
    "Minutos 5–6: ¡Mitad del camino! Suelta la mandíbula y sigue en tu única ancla.",
    "Minutos 7–8: Buen ritmo — mantenlo simple, imperfecto y avanzando.",
    "Minutos 9–10: ¡Recta final! Deja anotado en 5 palabras cuál será tu siguiente paso."
  ],
  "pt": [
    "Minutos 1–2: Início feio liberado! Apenas abra o arquivo e faça uma marca mínima.",
    "Minutos 3–4: Seguimos juntos. Se bater vontade de trocar de aba, volte com calma.",
    "Minutos 5–6: Metade já foi! Destrave o maxilar e siga na sua âncora única.",
    "Minutos 7–8: Bom embalo — mantenha pequeno, imperfeito e em movimento.",
    "Minutos 9–10: Reta final! Deixe anotado o próximo passo exato antes de fechar."
  ]
};

  var currentLang = 'en';
  var scores = { initiation: 2, time: 1, memory: 2, dopamine: 1, transition: 1 };
  var currentResult = null;
  var sprintId = null;
  var sprintLeft = 600;

  function detectLang() {
    try {
      var sp = new URLSearchParams(window.location.search);
      var q = (sp.get('lang') || '').toLowerCase().slice(0, 2);
      if (SUPPORTED.indexOf(q) !== -1) return q;
      var saved = (localStorage.getItem('dopabrain_lang') || '').toLowerCase().slice(0, 2);
      if (SUPPORTED.indexOf(saved) !== -1) return saved;
      var nav = (navigator.language || 'en').toLowerCase().slice(0, 2);
      if (SUPPORTED.indexOf(nav) !== -1) return nav;
    } catch (e) {}
    return 'en';
  }

  function t(key) {
    return (UI[currentLang] && UI[currentLang][key]) || UI.en[key] || key;
  }

  function loc(obj) {
    return obj[currentLang] || obj.en;
  }

  function updateLinks() {
    var anchors = document.querySelectorAll('a[href^="/"]');
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      var raw = a.getAttribute('href');
      if (!raw || raw.indexOf('#') === 0) continue;
      try {
        var u = new URL(raw, window.location.origin);
        u.searchParams.set('lang', currentLang);
        a.setAttribute('href', u.pathname + u.search + u.hash);
      } catch (e) {}
    }
  }

  function renderAxes() {
    var stack = document.getElementById('axisStack');
    if (!stack) return;
    stack.textContent = '';
    var labels = loc(LEVELS);

    for (var i = 0; i < AXES.length; i++) {
      var ax = AXES[i];
      var box = document.createElement('div');
      box.className = 'callout-box';
      box.style.marginBottom = '12px';

      var h3 = document.createElement('h3');
      h3.textContent = loc(ax);
      box.appendChild(h3);

      var row = document.createElement('div');
      row.className = 'opt-row';
      for (var v = 0; v <= 3; v++) {
        (function (axisId, val) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'preset-btn' + (scores[axisId] === val ? ' active' : '');
          btn.setAttribute('data-axis', axisId);
          btn.setAttribute('data-score', String(val));
          btn.setAttribute('aria-pressed', scores[axisId] === val ? 'true' : 'false');
          btn.textContent = labels[val];
          btn.addEventListener('click', function () {
            scores[axisId] = val;
            renderAxes();
          });
          row.appendChild(btn);
        })(ax.id, v);
      }
      box.appendChild(row);
      stack.appendChild(box);
    }
  }

  function toast(msg) {
    var el = document.createElement('div');
    el.className = 'wl-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2600);
  }

  function stopSprint() {
    if (sprintId) {
      clearInterval(sprintId);
      sprintId = null;
    }
  }

  function fmt(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function startSprint() {
    stopSprint();
    if (sprintLeft <= 0) sprintLeft = 600;
    var disp = document.getElementById('sprintDisplay');
    var cueEl = document.getElementById('sprintCue');
    var cues = loc(CUES);

    if (disp) disp.textContent = fmt(sprintLeft);
    if (cueEl) cueEl.textContent = cues[0];

    if (typeof window.gtag === 'function') {
      try {
        window.gtag('event', 'adhd_sprint_start', {
          event_category: 'wellness_tool',
          tool_slug: 'adhd-focus-friction-audit',
          language: currentLang
        });
      } catch (e) {}
    }

    sprintId = setInterval(function () {
      sprintLeft -= 1;
      if (disp) disp.textContent = fmt(Math.max(0, sprintLeft));
      if (sprintLeft <= 0) {
        stopSprint();
        if (cueEl) cueEl.textContent = t('sprintDone');
        return;
      }
      var idx = Math.min(4, Math.floor((600 - sprintLeft) / 120));
      if (cueEl) cueEl.textContent = cues[idx];
    }, 1000);
  }

  function runAudit() {
    var total = 0;
    var peakKey = 'initiation';
    var peakVal = -1;
    for (var i = 0; i < AXES.length; i++) {
      var id = AXES[i].id;
      var val = scores[id] || 0;
      total += val;
      if (val > peakVal) {
        peakVal = val;
        peakKey = id;
      }
    }

    var loadPct = Math.round((total / 15) * 100);
    var peakPct = Math.round((peakVal / 3) * 100);
    var anchorText = (document.getElementById('anchorTaskInput')?.value || '').trim();

    currentResult = {
      peakKey: peakKey,
      loadPct: loadPct,
      peakPct: peakPct,
      anchorText: anchorText
    };

    renderResult();
    var card = document.getElementById('resultCard');
    if (card) {
      card.hidden = false;
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (typeof window.gtag === 'function') {
      try {
        window.gtag('event', 'adhd_friction_complete', {
          event_category: 'wellness_tool',
          tool_slug: 'adhd-focus-friction-audit',
          peak_bottleneck: peakKey,
          language: currentLang
        });
      } catch (e) {}
    }
  }

  function renderResult() {
    if (!currentResult) return;
    stopSprint();
    sprintLeft = 600;
    var disp = document.getElementById('sprintDisplay');
    var cueEl = document.getElementById('sprintCue');
    if (disp) disp.textContent = '10:00';
    if (cueEl) cueEl.textContent = t('sprintReady');

    var prof = loc(PROFILES[currentResult.peakKey]);
    var titleEl = document.getElementById('verdictTitle');
    var descEl = document.getElementById('verdictDesc');
    if (titleEl) titleEl.textContent = prof.title;
    if (descEl) descEl.textContent = prof.desc;

    var anchorBox = document.getElementById('anchorTaskBox');
    var anchorOut = document.getElementById('anchorTaskOut');
    if (anchorBox && anchorOut) {
      if (currentResult.anchorText) {
        anchorBox.hidden = false;
        anchorOut.textContent = currentResult.anchorText;
      } else {
        anchorBox.hidden = true;
        anchorOut.textContent = '';
      }
    }

    var lPct = document.getElementById('loadPct');
    var lFill = document.getElementById('loadFill');
    var pPct = document.getElementById('peakPct');
    var pFill = document.getElementById('peakFill');
    if (lPct) lPct.textContent = currentResult.loadPct + '%';
    if (lFill) lFill.style.width = currentResult.loadPct + '%';
    if (pPct) pPct.textContent = currentResult.peakPct + '%';
    if (pFill) pFill.style.width = currentResult.peakPct + '%';

    var list = document.getElementById('accomList');
    if (list) {
      list.textContent = '';
      var steps = prof.steps;
      for (var i = 0; i < steps.length; i++) {
        var li = document.createElement('li');
        li.textContent = steps[i];
        list.appendChild(li);
      }
    }
  }

  function applyLang(lang) {
    currentLang = SUPPORTED.indexOf(lang) !== -1 ? lang : 'en';
    document.documentElement.lang = currentLang;
    try { localStorage.setItem('dopabrain_lang', currentLang); } catch (e) {}

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (el.tagName === 'META') el.setAttribute('content', val);
      else if (el.tagName === 'TITLE') document.title = val;
      else el.textContent = val;
    }

    var sel = document.getElementById('langSelect');
    if (sel) sel.value = currentLang;
    updateLinks();
    renderAxes();
    if (currentResult) renderResult();
  }

  window.i18n = {
    getLanguage: function () { return currentLang; },
    setLanguage: function (l) { applyLang(l); },
    t: t
  };

  function bindEvents() {
    var sel = document.getElementById('langSelect');
    if (sel) {
      sel.addEventListener('change', function () {
        applyLang(sel.value);
        try {
          var u = new URL(window.location.href);
          u.searchParams.set('lang', currentLang);
          window.history.replaceState({}, '', u.toString());
        } catch (e) {}
      });
    }

    var auditBtn = document.getElementById('auditBtn');
    if (auditBtn) auditBtn.addEventListener('click', runAudit);

    var resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        stopSprint();
        scores = { initiation: 2, time: 1, memory: 2, dopamine: 1, transition: 1 };
        currentResult = null;
        var inp = document.getElementById('anchorTaskInput');
        if (inp) inp.value = '';
        renderAxes();
        var card = document.getElementById('resultCard');
        if (card) card.hidden = true;
      });
    }

    var startBtn = document.getElementById('startSprintBtn');
    if (startBtn) startBtn.addEventListener('click', startSprint);

    var stopBtn = document.getElementById('stopSprintBtn');
    if (stopBtn) stopBtn.addEventListener('click', stopSprint);

    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!currentResult) return;
        var prof = loc(PROFILES[currentResult.peakKey]);
        var txt = prof.title + '\n\n' + prof.steps.map(function (s, idx) { return (idx + 1) + '. ' + s; }).join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () { toast(t('copied')); }).catch(function () { toast(t('copied')); });
        } else {
          toast(t('copied'));
        }
      });
    }

    var shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var shareUrl = 'https://dopabrain.com/portal/tools/adhd-focus-friction-audit.html?lang=' + currentLang;
        if (navigator.share) {
          navigator.share({ title: document.title, url: shareUrl }).catch(function () {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(function () { toast(t('shared')); }).catch(function () { toast(t('shared')); });
        } else {
          toast(t('shared'));
        }
      });
    }

    var storyBtn = document.getElementById('storyBtn');
    if (storyBtn) {
      storyBtn.addEventListener('click', function () {
        if (!currentResult || !window.DopaBrainStoryCard) return;
        var prof = loc(PROFILES[currentResult.peakKey]);
        var ok = window.DopaBrainStoryCard.downloadStoryCard({
          slug: 'adhd-focus-friction-audit',
          badge: t('kicker'),
          emoji: '⚡',
          toolName: t('heroTitle'),
          headline: prof.title,
          subtitle: prof.desc,
          accent: '#f59e0b',
          accent2: '#ec4899',
          metrics: [
            { label: t('meterLoad'), pct: currentResult.loadPct, color: '#f59e0b' },
            { label: t('meterPeak'), pct: currentResult.peakPct, color: '#ec4899' }
          ],
          takeawayLabel: t('accomTitle'),
          takeaway: prof.steps[0] || '',
          footerUrl: 'dopabrain.com/portal/tools/adhd-focus-friction-audit.html'
        });
        if (ok) toast(t('savedCard'));
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(detectLang());
    bindEvents();
  });
})();
