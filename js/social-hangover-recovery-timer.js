/* Introvert Social-Hangover & Post-Event Recovery Plan
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Introvert Social-Hangover & Post-Event Recovery Plan | DopaBrain",
    "metaDesc": "Loved seeing friends or attending a conference—yet woke up completely foggy, irritable, and needing total silence? Audit 5 social-drain multipliers locally and map guilt-free solitude recovery.",
    "kicker": "INTROVERT & HSP RECOVERY • SOCIAL HANGOVER PLAN",
    "heroTitle": "Introvert Social-Hangover & Post-Event Recovery Plan",
    "heroLead": "Loved seeing friends or attending a conference—yet woke up completely foggy, irritable, and needing total silence? Audit 5 social-drain multipliers locally and map guilt-free solitude recovery.",
    "chip1": "5 Social Drains",
    "chip2": "Solitude Recharge",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHAT DRAINED YOUR SOCIAL BATTERY MOST (1 = LIGHT, 5 = DEPLETED)",
    "step1Title": "Why did this social stretch leave you feeling physically hungover?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My protected zero-talk, low-stimulation recovery pocket today (100% local):",
    "ctaBtn": "Build My Social-Hangover Recovery Plan",
    "resultBadge": "STEP 2 • YOUR LOW-STIMULATION SOLITUDE RECHARGE PLAN",
    "noteTitle": "My Protected Zero-Talk Recharge Pocket",
    "meterLabel": "Remaining Social Battery",
    "scriptTitle": "Warm, Honest Rain-Check Script",
    "stepsTitle": "3 Fast Ways to Clear a Social Hangover",
    "stickyTitle": "Wondering if sensory sensitivity speeds up your social drain?",
    "stickySub": "Take the free 2-minute HSP Sensitivity Test next",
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
    "savedCard": "1080×1920 PNG Summary Card saved!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Mode"
  },
  "ko": {
    "title": "모임 후 방전·내향인 소셜 행오버 회복 플래너 | DopaBrain",
    "metaDesc": "분명 즐거운 모임이나 행사였는데 다음 날 머리가 멍하고 아무 말도 하기 싫은가요? 5가지 사교 방전 요인을 점검하고 죄책감 없는 고요한 충전 시간을 설계하세요.",
    "kicker": "사교 피로·내향인 방전 회복 · 소셜 행오버 리셋",
    "heroTitle": "모임 후 방전·내향인 소셜 행오버 회복 플래너",
    "heroLead": "분명 즐거운 모임이나 행사였는데 다음 날 머리가 멍하고 아무 말도 하기 싫은가요? 5가지 사교 방전 요인을 점검하고 죄책감 없는 고요한 충전 시간을 설계하세요.",
    "chip1": "5가지 사교 방전",
    "chip2": "혼자만의 충전",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 이번 모임·일정에서 에너지를 가장 많이 쓴 요인 (1 = 가벼움, 5 = 완전 방전)",
    "step1Title": "모임 후 유독 심한 피로와 침묵 욕구가 올라온 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 내가 온전히 확보할 무대화·저자극 혼자만의 충전 시간 (100% 로컬):",
    "ctaBtn": "내 소셜 행오버 회복 플랜 만들기",
    "resultBadge": "2단계 • 저자극 고요 회복 프로토콜",
    "noteTitle": "나의 무대화·저자극 충전 시간",
    "meterLabel": "남은 사회적 배터리 잔량",
    "scriptTitle": "관계를 지키며 혼자 쉬는 정중한 양해 멘트",
    "stepsTitle": "소셜 행오버를 빠르게 회복하는 3단계",
    "stickyTitle": "높은 감각 민감성(HSP) 때문에 모임 후 유독 빨리 지치는지 확인해 볼까요?",
    "stickySub": "무료 2분 HSP 테스트로 나의 자극 처리 성향 알아보기",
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
    "savedCard": "1080×1920 요약 카드를 저장했습니다!",
    "cardIdxLabel": "지수",
    "cardModeLabel": "단계"
  },
  "zh": {
    "title": "内向者社交宿醉与聚会后独处回血计划 | DopaBrain",
    "heroTitle": "内向者社交宿醉与聚会后独处回血计划",
    "heroLead": "聚会或团建结束虽然开心，醒来却像宿醉一样头昏烦躁、渴望绝对安静？在本地审计5大社交消耗倍增点，安排理直气壮的低刺激回血时段。",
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
    "metaDesc": "和朋友聚会明明很开心，第二天却浑身发沉、脑子发雾只想躲起来静音？在本地排查5大社交耗电倍增器，规划零愧疚的安静独处回血。",
    "kicker": "内向与高敏感恢复 • 社交宿醉清零计划",
    "chip1": "5大社交耗电",
    "chip2": "独处静音回血",
    "step1Badge": "第 1 步 • 检视最掏空你社交电量的因素（1 = 轻松，5 = 彻底掏空）",
    "step1Title": "这次社交之后为什么会像“社交宿醉”一样累？",
    "step1Sub": "所有选项与安静保护时段备注仅保存在本地浏览器，绝无外传。",
    "inputLabel": "选填：今天为自己留出的免说话、低刺激回血时间窗（100%本地）：",
    "ctaBtn": "生成我的社交宿醉回血计划",
    "resultBadge": "第 2 步 • 你的低刺激独处充电方案",
    "noteTitle": "我的免打扰独处回血窗",
    "meterLabel": "剩余社交电量",
    "scriptTitle": "温暖坦诚的“充电改约”话术",
    "stepsTitle": "快速消散社交宿醉的3个温和动作",
    "stickyTitle": "想看看高感官敏感度是不是加速了你的社交疲惫？",
    "stickySub": "体验免费的2分钟高敏感（HSP）测试",
    "stickyBtn": "HSP测评 →"
  },
  "ja": {
    "title": "内向型の「社交二日酔い」＆ひとり回復プラン | DopaBrain",
    "heroTitle": "内向型の社交疲れ・ひとり静養リカバリー計画",
    "heroLead": "楽しい集まりの後なのに身体が鉛のように重く完全な静寂が欲しい？5つのソーシャル消耗要因をローカル整理し、罪悪感なくひとり充電時間を確保。",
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
    "metaDesc": "友達と会うのも勉強会も楽しかったはずなのに、翌朝どっと頭が重くて誰とも話したくない？5つの消耗倍率をローカル診断し罪悪感ゼロの静音充電を計画。",
    "kicker": "内向型・HSP回復 • 社交疲れリセットプラン",
    "chip1": "5つの社交消耗",
    "chip2": "ひとり静養充電",
    "step1Badge": "STEP 1 • 社交バッテリーを削った原因を確認（1 = 軽い、5 = 枯渇）",
    "step1Title": "今回の交流で「社交二日酔い」のように疲れた一番の要因は？",
    "step1Sub": "回答や予定メモはお使いのブラウザ内のみに保存されます。",
    "inputLabel": "任意：今日確保する「会話ゼロ・低刺激」ひとり回復タイム（100%ローカル）：",
    "ctaBtn": "社交疲れリカバリー計画を作る",
    "resultBadge": "STEP 2 • 低刺激・ひとり充電プロトコル",
    "noteTitle": "保護されたひとり回復枠",
    "meterLabel": "残りの社交バッテリー",
    "scriptTitle": "温かく正直な「充電日」延期メッセージ",
    "stepsTitle": "社交二日酔いを早く抜く3つのケア",
    "stickyTitle": "感覚の繊細さ（HSP傾向）が社交疲れを早めているか気になりませんか？",
    "stickySub": "無料の2分HSP繊細さ診断を受ける",
    "stickyBtn": "HSP診断 →"
  },
  "es": {
    "title": "Plan de Recuperación de Resaca Social | DopaBrain",
    "heroTitle": "Plan de Recuperación de Resaca Social",
    "heroLead": "Recarga tu batería tras eventos sociales con soledad tranquila y sin culpa.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Plano de Recuperação de Ressaca Social | DopaBrain",
    "heroTitle": "Plano de Recuperação de Ressaca Social",
    "heroLead": "Recupere o esgotamento após eventos com descanso silencioso e sem culpa.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Social Hangover & ruhige Introvert-Erholung planen | DopaBrain",
    "heroTitle": "Social Hangover & reizarme Alleinzeit-Erholung",
    "heroLead": "Gute Gespräche gehabt und trotzdem am Morgen völlig wattig und gereizt? Analysiere 5 Auslöser lokal und reserviere deinen ruhigen Akku-Block.",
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
    "metaDesc": "Treffen mit Freunden waren schön, aber am nächsten Tag fühlst du dich wie verkatert und brauchst absolute Stille? Prüfe 5 Sozial-Fresser lokal für schuldfreien Rückzug.",
    "kicker": "INTROVERT & HSP RECOVERY • SOCIAL HANGOVER PLAN",
    "chip1": "5 Sozial-Fresser",
    "chip2": "Ruhe-Aufladung",
    "step1Badge": "SCHRITT 1 • AKKU-FRESSER PRÜFEN (1 = LEICHT, 5 = LEER)",
    "step1Title": "Warum fühlt sich die Zeit nach diesem Treffen wie ein Kater an?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein geschütztes Sprech-Pause- & Ruhefenster heute (100 % lokal):",
    "ctaBtn": "Meinen Erholungs-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN REIZARMER ALLEINZEIT-RESET",
    "noteTitle": "Mein geschütztes Ruhe-Fenster",
    "meterLabel": "Verbleibender Sozial-Akku",
    "scriptTitle": "Herzlicher „Akku-Tag“-Text für Freunde",
    "stepsTitle": "3 schnelle Wege aus dem Social Hangover",
    "stickyTitle": "Möchtest du prüfen, ob hohe Reizempfindlichkeit schneller erschöpft?",
    "stickySub": "Starte den kostenlosen 2-Min-HSP-Test",
    "stickyBtn": "HSP-Test →"
  },
  "fr": {
    "title": "Gueule de Bois Sociale : Plan de Récupération au Calme | DopaBrain",
    "heroTitle": "Plan de Récupération Après Surcharge Sociale",
    "heroLead": "Moment sympa hier mais brouillard total et besoin de silence absolu ce matin ? Auditez 5 facteurs d’épuisement en local et protégez votre bulle solo.",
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
    "metaDesc": "Vous avez adoré voir vos amis, mais le lendemain vous êtes vaseux, irritable et affamé de silence ? Auditez 5 multiplicateurs de fatigue sociale en local.",
    "kicker": "RÉCUPÉRATION INTROVERTI & HSP • PLAN GUEULE DE BOIS SOCIALE",
    "chip1": "5 fuites sociales",
    "chip2": "Recharge solo",
    "step1Badge": "ÉTAPE 1 • MESURER CE QUI A VIDÉ VOTRE BATTERIE (1 = LÉGER, 5 = À PLAT)",
    "step1Title": "Qu’est-ce qui a rendu cette séquence sociale si éprouvante physiquement ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Ma plage protégée sans parole ni stimulation aujourd’hui (100 % local) :",
    "ctaBtn": "Créer mon plan de récupération calme",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE RECHARGE DOUCE",
    "noteTitle": "Ma bulle calme protégée",
    "meterLabel": "Batterie sociale restante",
    "scriptTitle": "Message chaleureux pour décaler pendant la recharge",
    "stepsTitle": "3 gestes rapides pour dissiper la gueule de bois sociale",
    "stickyTitle": "Et si une haute sensibilité sensorielle accélérait votre fatigue ?",
    "stickySub": "Faites le test HSP gratuit en 2 minutes",
    "stickyBtn": "Test HSP →"
  },
  "ru": {
    "title": "Восстановление после «социального похмелья» | DopaBrain",
    "heroTitle": "Восстановление после «социального похмелья»",
    "heroLead": "Снимите усталость после встреч с помощью тихого отдыха без чувства вины.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "इंट्रोवर्ट सोशल-हैंगओवर रिकवरी प्लान | DopaBrain",
    "heroTitle": "इंट्रोवर्ट सोशल-हैंगओवर रिकवरी प्लान",
    "heroLead": "पार्टी या मीटिंग के बाद की थकान को बिना अपराधबोध शांत एकांत से दूर करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Rencana Pemulihan Social Hangover Introvert | DopaBrain",
    "heroTitle": "Rencana Pemulihan Social Hangover Introvert",
    "heroLead": "Pulihkan kelelahan pasca-kumpul dengan waktu tenang minim stimulasi tanpa rasa bersalah.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "İçe Dönük Sosyal Yorgunluk Toparlanma Planı | DopaBrain",
    "heroTitle": "İçe Dönük Sosyal Yorgunluk Toparlanma Planı",
    "heroLead": "Etkinlik sonrası tükenmişliği suçluluk duymadan sakin yalnızlıkla iyileştirin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "loud_venue",
    "en": "Loud Crowded Acoustics — Restaurants, bars, or halls forcing constant voice strain & filtering",
    "ko": "시끄러운 공간 소음 — 배경 소음이 커서 대화를 알아듣고 목소리를 키우느라 진이 빠짐",
    "zh": "嘈杂高分贝场地——餐厅、酒吧或大厅迫使你不停费力说话与过滤噪音",
    "ja": "騒がしい会場の音響 — レストランや飲み会で声を張り周囲音を遮断し続けた",
    "de": "Laute Akustik — Restaurants oder Hallen zwangen zu Dauer-Lärmfilterung",
    "fr": "Lieu bruyant — Restaurant ou salle forçant à hausser la voix et filtrer le brouhaha"
  },
  {
    "id": "small_talk_marathon",
    "en": "Small-Talk Marathon — Performing upbeat surface chatter with many acquaintances",
    "ko": "스몰토크 마라톤 — 여러 지인과 계속 밝은 표정으로 가벼운 대화를 이어감",
    "zh": "车轮式表面寒暄——连续跟不太熟的人保持元气满满的客套聊天",
    "ja": "スモールトーク連続 — 多くの知人に明るい愛想と雑談を演じ続けた",
    "de": "Smalltalk-Marathon — Dauer-Lächeln und oberflächliches Plaudern",
    "fr": "Marathon de small talk — Soutenir des banalités enjouées avec beaucoup de monde"
  },
  {
    "id": "stacked_events",
    "en": "Back-to-Back Social Days — Two or more group outings in a single weekend with zero solo gap",
    "ko": "연속 모임 일정 — 주말 동안 혼자 쉬는 틈 없이 모임이 2개 이상 겹침",
    "zh": "连轴多日聚会——同一个周末连赶两场以上群聚，中间零独处缓冲",
    "ja": "連日の予定詰め込み — 1週末に2件以上の集まりが続きひとり時間ゼロ",
    "de": "Dicht gepackte Tage — Mehrere Treffen am Wochenende ohne Allein-Puffer",
    "fr": "Sorties enchaînées — Plusieurs rendez-vous le même week-end sans sas solo"
  },
  {
    "id": "hosting_vigilance",
    "en": "Host/People-Monitoring Load — Making sure everyone else feels included and comfortable",
    "ko": "분위기 챙김 피로 — 다른 사람들이 어색하지 않은지 계속 살피며 배려함",
    "zh": "高警觉照顾全局——全程紧绷留心每个人是否开心、有没有被冷落",
    "ja": "周囲への気配り監視 — 全員が楽しめているか気を張り続けていた",
    "de": "Gastgeber-Wachsamkeit — Ständig achten, dass sich alle wohlfühlen",
    "fr": "Hypervigilance d’hôte — Surveiller que tout le monde se sente inclus et à l’aise"
  },
  {
    "id": "post_event_guilt",
    "en": "Guilt Over Needing Quiet — Forcing yourself to answer texts immediately while totally spent",
    "ko": "침묵 죄책감 — 방전됐는데도 바로 답장하거나 다음 약속을 잡아야 할 것 같음",
    "zh": "不敢静音的内疚——已经累瘫还逼自己秒回所有消息怕显得冷淡",
    "ja": "静養への罪悪感 — 限界なのに返信を急いで自分を休ませられない",
    "de": "Rückzugs-Schuld — Völlig leer noch sofort alle Nachrichten beantworten",
    "fr": "Culpabilité du silence — Répondre épuisé à tous les SMS par peur de vexer"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Full Social Hangover — Switch to Low-Input Quiet Recovery Without Guilt",
      "D": "Personality researcher Brian Little’s \"restorative niche\" work shows acting extroverted for hours is deeply rewarding yet burns real nervous-system fuel. Needing quiet solitude afterward does NOT mean you disliked the people—it is simply biological recharge.",
      "S": "\"I had such a great time seeing you! I’m doing a quiet recharge day today so I’ll reply properly tomorrow!\"",
      "L": [
        "Give yourself at least 60–120 minutes of true low-input solitude (dim light, quiet room, no podcasts or loud feeds).",
        "Delay non-urgent texts and social calls until your bandwidth returns—real friends respect honest recharge.",
        "Drink water, eat a simple warm meal, and do a gentle solo walk or stretch to clear residual adrenaline."
      ]
    },
    "ko": {
      "T": "완전 방전(소셜 행오버) — 죄책감 없이 저자극·침묵 회복 모드로 즉시 전환하세요",
      "D": "성격심리학자 브라이언 리틀의 \"회복 틈새(Restorative Niche)\" 연구에 따르면 사교적 몰입 후 침묵이 필요한 건 사람이 싫어서가 아니라 신경계가 연료를 보충하는 자연스러운 과정입니다.",
      "S": "\"어제 만나서 정말 즐거웠어! 오늘은 집에서 조용히 에너지 충전하는 날이라 내일 여유롭게 다시 연락할게!\"",
      "L": [
        "최소 60~120분은 팟캐스트·영상마저 끈 진짜 저자극 고요한 혼자만의 시간을 확보하세요.",
        "급하지 않은 톡 답장과 통화는 에너지가 돌아온 내일로 미루세요—진짜 친구는 이해합니다.",
        "따뜻한 물·간단한 식사와 조용한 혼자 산책으로 몸에 남은 사회적 각성을 부드럽게 풀어 주세요."
      ]
    },
    "zh": {
      "T": "重度社交宿醉 — 零内疚切换成低刺激静音独处恢复模式",
      "D": "人格心理学家 Brian Little 的「恢复性生态位」研究指出：内向者外向社交几小时既珍贵又确实消耗神经燃料。事后渴望安静绝不代表讨厌朋友，只是生理上的回血机制。",
      "S": "“昨天见到大家太开心了！不过我今天要开一天安静回血模式，重要回复明天精神好了认真回你呀~”",
      "L": [
        "给自己至少 60–120 分钟真正的低输入独处（柔和暗光、安静房间、不听播客也不刷嘈杂短视频）。",
        "非紧急微信和语音放一放等电量回来再回——真朋友都能理解坦诚的充电需求。",
        "多喝温水、吃顿清淡暖胃的饭，独自慢走或拉伸几分钟排空残留肾上腺素。"
      ]
    },
    "ja": {
      "T": "フル社交二日酔い — 罪悪感ゼロで低刺激・静寂モードへ切り替える",
      "D": "パーソナリティ心理学（ブライアン・リトル）が示す通り、内向型が社交的に振る舞うことは充実しつつも神経エネルギーを実消費します。静けさが欲しくなるのは相手が嫌いだからではなく生物学的な充電反応です。",
      "S": "「昨日は本当に楽しかった！今日は1日静かに充電デーにするので、ちゃんとした返信は明日するね！」",
      "L": [
        "60〜120分の徹底した低刺激タイムを作る（間接照明・無音または静かな部屋・音声番組もオフ）。",
        "急ぎでないLINEや通話は気力が戻るまで保留——本当の友人は正直な充電を尊重します。",
        "水を飲み、温かいシンプルな食事をとり、短いひとり散歩やストレッチで残った緊張を流す。"
      ]
    },
    "de": {
      "T": "Ausgeprägter Social Hangover — Schuld-frei auf reizarme Stille umschalten",
      "D": "Psychologe Brian Little zeigt: Stundenlang extrovertiert aufzutreten kostet reale Nervenenergie. Danach Stille zu brauchen heißt nicht, dass du die Leute nicht magst – es ist schlicht biologisches Aufladen.",
      "S": "„Es war so schön, euch zu sehen! Ich mache heute einen ruhigen Akku-Tag und antworte dir morgen in Ruhe richtig!“",
      "L": [
        "Mindestens 60–120 Min echte Reizpause (gedimmtes Licht, Stille, keine Podcasts oder laute Feeds).",
        "Unwichtige Nachrichten bis zur Erholung liegen lassen – echte Freunde verstehen das.",
        "Wasser trinken, warm essen und kurz allein spazieren oder dehnen."
      ]
    },
    "fr": {
      "T": "Gueule de bois sociale complète — Basculez sans culpabilité en mode silence doux",
      "D": "Les recherches de Brian Little montrent qu’agir de manière extravertie consomme une vraie énergie nerveuse. Avoir besoin de calme ensuite ne veut pas dire ne pas aimer ses amis — c’est une recharge biologique.",
      "S": "« J’ai adoré vous voir hier ! Je m’accorde une journée calme de recharge aujourd’hui, je te réponds comme il faut demain ! »",
      "L": [
        "Offrez-vous 60 à 120 min de vraie solitude pauvre en stimulations (lumière douce, calme, sans podcast).",
        "Différez les messages non urgents : les vrais amis comprennent une recharge honnête.",
        "Hydratez-vous, prenez un repas simple et chaud, puis marchez ou étirez-vous seul(e)."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Low Battery Dip — Protect Tonight as a Solo Buffer",
      "D": "You have enough energy for basics, provided you skip adding another social plan tonight.",
      "S": "\"One fun social outing pairs best with one calm solo evening.\"",
      "L": [
        "Keep tonight completely unscheduled and comfortable.",
        "Switch from group chats to quiet solo hobbies (reading, music, cooking).",
        "Next weekend, pencil in a \"solo buffer\" block right after big events on your calendar."
      ]
    },
    "ko": {
      "T": "배터리 저하 — 오늘 저녁만큼은 100% 혼자만의 완충 시간으로 비워 두세요",
      "D": "기본 일상은 충분하지만 오늘 저녁에 추가 약속만 넣지 않으면 내일 말끔히 회복됩니다.",
      "S": "\"즐거운 모임 하루에는 고요한 혼자만의 저녁 하루가 최고의 짝꿍이야.\"",
      "L": [
        "오늘 저녁은 어떤 추가 일정도 없이 편안하게 비워 두세요.",
        "단톡방 대신 독서·음악·가벼운 취미로 시선을 안쪽으로 돌리세요.",
        "앞으로는 큰 모임 다음 날 달력에 미리 \"혼자 충전 버퍼\"를 함께 적어 두세요."
      ]
    },
    "zh": {
      "T": "电量偏低提示 — 护住今晚作为完全不社交的独处缓冲带",
      "D": "只要今晚不再加塞第二场社交，你的常规日常电量就足够稳稳恢复。",
      "S": "“一次愉快的聚会，最配一个安静自在的独处夜晚。”",
      "L": [
        "今晚彻底保持零日程、松弛舒适状态。",
        "从群聊切换到安静的个人爱好（看书、听轻音乐、慢慢做顿饭）。",
        "下次周末排日程时，直接在大型活动后面预留一个“独处缓冲块”。"
      ]
    },
    "ja": {
      "T": "バッテリー低下サイン — 今夜は完全にひとり用のバッファとして守る",
      "D": "今夜もう1件別の予定を入れなければ、明日に向けて十分回復できます。",
      "S": "「楽しい外出のあとは、穏やかなひとりの夜とセットで。」",
      "L": [
        "今夜のスケジュールは完全に空白・リラックスモードにする。",
        "グループチャットから離れ、読書・音楽・料理など静かな趣味へ切り替える。",
        "次の週末は大きな予定の直後に「ひとり回復枠」を最初から入れておく。"
      ]
    },
    "de": {
      "T": "Akkustand niedrig — Heute Abend als reinen Solo-Puffer schützen",
      "D": "Ohne weiteren Sozialtermin heute Abend füllt sich deine Energie gut wieder auf.",
      "S": "„Auf ein schönes Treffen folgt am besten ein ruhiger Abend allein.“",
      "L": [
        "Den heutigen Abend komplett frei und gemütlich halten.",
        "Von Gruppenchats zu ruhigen Solo-Hobbys (Lesen, Musik, Kochen) wechseln.",
        "Nächstes Wochenende direkt einen Solo-Puffer hinter große Termine legen."
      ]
    },
    "fr": {
      "T": "Batterie basse — Protégez ce soir comme un vrai sas solo",
      "D": "Sans nouvelle sortie ce soir, votre énergie remontera tranquillement.",
      "S": "« Une belle sortie s’équilibre toujours avec une soirée solo apaisée. »",
      "L": [
        "Gardez ce soir entièrement vide et confortable.",
        "Passez des discussions de groupe à des loisirs calmes (lecture, musique, cuisine).",
        "Bloquez d’avance un créneau « sas solo » après les gros week-ends."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Well-Paced Social Energy — Balanced Connection & Solitude",
      "D": "You paced your social energy well and noticed early recovery cues before full exhaustion hit.",
      "S": "\"Warm connection feels best when I honor my natural recharge rhythm.\"",
      "L": [
        "Keep preferring smaller quieter venues when choosing catch-up spots.",
        "Hold onto your pre-scheduled solo rest pockets after busy weeks.",
        "Enjoy the glow of good company alongside peaceful solitude."
      ]
    },
    "ko": {
      "T": "균형 잡힌 사교 에너지 — 만남과 고독의 리듬이 아주 건강합니다",
      "D": "완전 방전되기 전에 에너지 신호를 잘 알아차리고 페이스를 조절하고 계십니다.",
      "S": "\"나만의 충전 리듬을 존중할 때 사람들과의 만남도 훨씬 더 따뜻하고 즐겁다.\"",
      "L": [
        "약속 장소를 고를 때 소음이 적은 아늑한 공간을 계속 선호해 보세요.",
        "바쁜 주간 뒤의 혼자 휴식 포켓을 꾸준히 지켜 나가세요.",
        "좋은 만남의 여운과 고요한 혼자만의 평온을 함께 누리세요."
      ]
    },
    "zh": {
      "T": "节奏得当的社交能量 — 相聚与独处相得益彰",
      "D": "你把社交节奏拿捏得很好，能在筋疲力尽前读懂自己的恢复信号。",
      "S": "“尊重天生的充电节拍时，温暖的陪伴才会更加迷人。”",
      "L": [
        "选聚会地点时继续偏爱安静舒适的小场馆。",
        "守住忙碌周之后事先预留的独处小憩。",
        "既享受好友相伴的余温，也享受安静自处的踏实。"
      ]
    },
    "ja": {
      "T": "ペース配分が上手 — 繋がりとひとり時間の良バランス",
      "D": "疲れ切る前に自分の回復サインを察知し、心地よく付き合えています。",
      "S": "「自分の充電リズムを大切にするほど、人との時間はもっと温かくなる。」",
      "L": [
        "集まり場所は引き続き静かで落ち着いた店を選ぶ。",
        "忙しい週の後に確保したひとり休息タイムを守り抜く。",
        "良縁の余韻と静かな時間の両方を味わう。"
      ]
    },
    "de": {
      "T": "Gut dosierte Sozial-Energie — Verbunden & erholt zugleich",
      "D": "Du merkst Erholungssignale früh und balancierst Kontakt und Rückzug souverän.",
      "S": "„Gute Gesellschaft tut am besten gut, wenn mein Rhythmus geschützt bleibt.“",
      "L": [
        "Für Treffen weiterhin ruhigere Orte bevorzugen.",
        "Geplante Ruheinseln nach vollen Wochen beibehalten.",
        "Die gute Nachwirkung ebenso wie die Stille genießen."
      ]
    },
    "fr": {
      "T": "Énergie sociale bien dosée — Liens nourris et solitude respectée",
      "D": "Vous écoutez tôt vos signaux de récupération sans aller jusqu’au trop-plein.",
      "S": "« Les liens chaleureux brillent mieux quand je respecte mon rythme de recharge. »",
      "L": [
        "Continuez à choisir des lieux calmes pour vos retrouvailles.",
        "Préservez vos bulles solo prévues après les semaines denses.",
        "Savourez autant les beaux échanges que le silence paisible."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_social_hangover_v1";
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
      window.gtag('event', "social_hangover_complete", {
        tool_slug: "social-hangover-recovery-timer",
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
      var shareUrl = "https://dopabrain.com/portal/tools/social-hangover-recovery-timer.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "social-hangover-recovery-timer",
        filename: "dopabrain-social-hangover-recovery-timer-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#14b8a6",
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
