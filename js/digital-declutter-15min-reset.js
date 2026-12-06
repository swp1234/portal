/* 15-Minute Digital Workspace & 50-Tab Declutter Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "15-Minute Digital Workspace & 50-Tab Declutter Reset | DopaBrain",
    "metaDesc": "47 open browser tabs, 200 desktop screenshots, and red badges quietly spiking cortisol every time you unlock your screen? Run a zero-fear 15-minute 3-zone sweep locally.",
    "kicker": "VISUAL CALM • 15-MINUTE DIGITAL WORKSPACE DECLUTTER",
    "heroTitle": "15-Minute Digital Workspace & 50-Tab Declutter Reset",
    "heroLead": "47 open browser tabs, 200 desktop screenshots, and red badges quietly spiking cortisol every time you unlock your screen? Run a zero-fear 15-minute 3-zone sweep locally.",
    "chip1": "5 Visual Leaks",
    "chip2": "3-Zone 15-Min Sweep",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR DIGITAL CLUTTER FRICTION (1 = CLEAN, 5 = CHAOTIC)",
    "step1Title": "Which digital mess creates visual stress every time you open your device?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The 1 cluttered zone I will sweep first in the next 5 minutes (100% local):",
    "ctaBtn": "Build My 15-Minute Digital Declutter Sweep",
    "resultBadge": "STEP 2 • YOUR ZERO-FEAR 15-MINUTE SWEEP SEQUENCE",
    "noteTitle": "My First 5-Min Sweep Target",
    "meterLabel": "Digital Visual Calm",
    "scriptTitle": "Zero-Loss Archive Rule",
    "stepsTitle": "The 5-5-5 Digital Sweep (Tabs / Desktop / Home Screen)",
    "stickyTitle": "Want a crisp 15-minute timer to run your sweep right now?",
    "stickySub": "Start the free 15-Min Focus Timer",
    "stickyBtn": "Start 15-Min Timer →",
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
    "title": "열린 탭 50개·어지러운 바탕화면 15분 디지털 대청소 리셋 | DopaBrain",
    "metaDesc": "열린 탭 47개, 쌓인 스크린샷 200장, 빨간 배지가 화면을 열 때마다 은근히 스트레스를 올리나요? 삭제 공포 없이 15분 만에 3구역을 비우는 디지털 대청소를 시작하세요.",
    "kicker": "시각 평온 · 47개 탭·바탕화면 15분 디지털 대청소 리셋기",
    "heroTitle": "열린 탭 50개·어지러운 바탕화면 15분 디지털 대청소 리셋",
    "heroLead": "열린 탭 47개, 쌓인 스크린샷 200장, 빨간 배지가 화면을 열 때마다 은근히 스트레스를 올리나요? 삭제 공포 없이 15분 만에 3구역을 비우는 디지털 대청소를 시작하세요.",
    "chip1": "5가지 시각 소음",
    "chip2": "3구역 15분 대청소",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 디지털 화면·파일 혼잡도 점검 (1 = 쾌적, 5 = 혼잡)",
    "step1Title": "기기를 켤 때마다 가장 먼저 시야를 답답하게 만드는 요소는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 지금 5분 안에 가장 먼저 비울 디지털 구역 1곳 (100% 로컬):",
    "ctaBtn": "내 15분 디지털 대청소 플랜 보기",
    "resultBadge": "2단계 • 분실 걱정 없는 15분 3구역 정리 순서",
    "noteTitle": "첫 5분 집중 정리 구역",
    "meterLabel": "디지털 시각 평온도",
    "scriptTitle": "삭제 불안 없이 비우는 1줄 아카이브 원칙",
    "stepsTitle": "15분 만에 화면을 되살리는 5-5-5 정리 순서",
    "stickyTitle": "지금 바로 15분 타이머를 켜고 한 번에 화면을 비워 볼까요?",
    "stickySub": "무료 15분 집중 타이머 바로가기",
    "stickyBtn": "15분 타이머 →",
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
    "title": "15分钟数字桌面与50标签页速清规划 | DopaBrain",
    "heroTitle": "15分钟数字桌面与50标签页速清规划",
    "heroLead": "标签页太多其实在后台持续消耗注意力。在本地排查5大数字视觉杂波源，用“三段各5分钟”一次归档而不丢失资料。",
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
    "metaDesc": "电脑开着50个标签页、桌面截屏堆成山？本地评估5类视觉数字杂波，用5-5-5速清法15分钟找回清爽工作区。",
    "kicker": "认知减负 • 15分钟数字空间速清法",
    "chip1": "5大数字杂波",
    "chip2": "5-5-5 15分钟清",
    "step1Badge": "第 1 步 • 评估数字杂波拥堵度（1 = 清爽，5 = 爆满）",
    "step1Title": "是什么把你的浏览器和桌面拖慢到不想开工？",
    "step1Sub": "所有清单仅存储在本地浏览器，不会上传电脑文件或记录。",
    "inputLabel": "选填：我准备用15分钟立刻清空归档的数字角落（100%本地）：",
    "ctaBtn": "生成我的15分钟速清计划",
    "resultBadge": "第 2 步 • 你的“不纠结一键归档”15分钟重置方案",
    "noteTitle": "本次首要清理目标",
    "meterLabel": "数字工作区清爽度",
    "scriptTitle": "防反复囤积决策准则",
    "stepsTitle": "用5-5-5法则在15分钟内清空视线的3步法",
    "stickyTitle": "准备开15分钟番茄钟一口气清完桌面和标签页？",
    "stickySub": "打开免费番茄专注计时器锁定15分钟",
    "stickyBtn": "15分钟计时 →"
  },
  "ja": {
    "title": "15分デジタル整理＆50タブ一掃リセット | DopaBrain",
    "heroTitle": "15分デジタル整理＆50タブ一掃リセット",
    "heroLead": "開いたままのタブは目に入るたびに注意力を削ります。5つのデジタル散らかり要因をローカルで診断し、大切な情報を消さずに15分で整頓する手順を作成。",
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
    "metaDesc": "50個以上のブラウザタブや散らかったデスクトップに疲れていませんか？5つの視覚ノイズを点検し、5-5-5法で15分以内にすっきり片づけます。",
    "kicker": "認知負荷オフ • 15分デジタル空間リセット",
    "chip1": "5つの散らかり要因",
    "chip2": "5-5-5 15分掃除",
    "step1Badge": "STEP 1 • デジタル散らかり度を評価（1 = すっきり、5 = 山積み）",
    "step1Title": "作業開始を重くしている画面上のノイズは何ですか？",
    "step1Sub": "診断内容やメモはブラウザ内のみに保存され、外部へは送信されません。",
    "inputLabel": "任意：これから15分で真っ先に片づける画面エリア（100% ローカル）：",
    "ctaBtn": "15分お掃除プロトコルを作成",
    "resultBadge": "STEP 2 • 迷わず一気に片づく15分アーカイブ作戦",
    "noteTitle": "最優先で整理するエリア",
    "meterLabel": "デジタル作業空間クリア度",
    "scriptTitle": "溜め込み防止の一言ルール",
    "stepsTitle": "必要な物を失わず15分で画面を空にする5-5-5手順",
    "stickyTitle": "15分タイマーをかけて一気にデスクトップとタブを片づけますか？",
    "stickySub": "無料のポモドーロ集中タイマーを開く",
    "stickyBtn": "15分タイマー →"
  },
  "es": {
    "title": "Limpieza Digital de 15 Minutos (Pestañas y Escritorio) | DopaBrain",
    "heroTitle": "Limpieza Digital de 15 Minutos (Pestañas y Escritorio)",
    "heroLead": "Cierra 50 pestañas sin miedo a perder nada con el barrido de archivo en 3 zonas.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Limpeza Digital de 15 Minutos (Abas e Área de Trabalho) | DopaBrain",
    "heroTitle": "Limpeza Digital de 15 Minutos (Abas e Área de Trabalho)",
    "heroLead": "Organize 50 abas e arquivos soltos sem medo de apagar nada em 3 etapas.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "15-Minuten-Digital-Declutter & 50-Tabs-Reset | DopaBrain",
    "heroTitle": "15-Min-Digital-Declutter & 50-Tabs-Reset",
    "heroLead": "Offene Tabs stehlen still Fokus. Bewerte 5 digitale Unordnungstreiber lokal und räume per 5-5-5-Archivregel alles in 15 Minuten auf — ohne etwas zu verlieren.",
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
    "metaDesc": "Über 50 Browser-Tabs offen und der Desktop voller Screenshots? Prüfe 5 visuelle Stress-Quellen lokal für einen schnellen 5-5-5-Reset in 15 Minuten.",
    "kicker": "KOGNITIVE ENTLASTUNG • 15-MIN-RESET",
    "chip1": "5 Störquellen",
    "chip2": "5-5-5 in 15 Min.",
    "step1Badge": "SCHRITT 1 • DIGITALES CHAOS BEWERTEN (1 = LEER, 5 = ÜBERVOLL)",
    "step1Title": "Was bremst deinen Blick schon beim Öffnen des Rechners aus?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Meine Top-Chaos-Ecke für die nächsten 15 Minuten (100 % lokal):",
    "ctaBtn": "Meinen 15-Min-Declutter-Plan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN STRESSFREIER 5-5-5-ARCHIVPLAN",
    "noteTitle": "Mein aktuelles Aufräumziel",
    "meterLabel": "Digitale Klarheit",
    "scriptTitle": "Entscheidungsregel gegen neues Horten",
    "stepsTitle": "So schaffst du per 5-5-5-Sprint in 15 Min. freie Sicht",
    "stickyTitle": "15-Minuten-Timer starten und sofort Ordnung machen?",
    "stickySub": "Kostenlosen Pomodoro-Timer direkt öffnen",
    "stickyBtn": "15-Min-Timer →"
  },
  "fr": {
    "title": "Reset Numérique 15 Min & Tri 50 Onglets | DopaBrain",
    "heroTitle": "Reset Numérique 15 Min & Tri 50 Onglets",
    "heroLead": "Les onglets ouverts consomment de l’attention en silence. Évaluez 5 sources de bruit visuel en local et archivez tout en 15 min par blocs de 5 minutes.",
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
    "metaDesc": "50 onglets ouverts et un bureau saturé de captures ? Auditez 5 sources d’encombrement visuel en local et libérez votre espace grâce à la méthode 5-5-5.",
    "kicker": "ALLÈGEMENT COGNITIF • RESET NUMÉRIQUE 15 MIN",
    "chip1": "5 points de friction",
    "chip2": "Méthode 5-5-5",
    "step1Badge": "ÉTAPE 1 • ÉVALUER L’ENCOMBREMENT (1 = ÉPURÉ, 5 = SATURÉ)",
    "step1Title": "Qu’est-ce qui alourdit votre écran dès l’ouverture du poste ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Le coin numérique à vider en priorité pendant 15 min (100 % local) :",
    "ctaBtn": "Créer mon sprint de tri 15 min",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN D’ARCHIVAGE SANS PERTE",
    "noteTitle": "Ma cible prioritaire du sprint",
    "meterLabel": "Clarté de l’espace numérique",
    "scriptTitle": "Règle anti-accumulation rapide",
    "stepsTitle": "3 tranches de 5 minutes pour retrouver un écran respirant",
    "stickyTitle": "Lancer un minuteur de 15 minutes pour tout ranger d’un coup ?",
    "stickySub": "Ouvrir notre Minuteur Pomodoro gratuit",
    "stickyBtn": "Minuteur 15m →"
  },
  "ru": {
    "title": "15-минутная цифровая уборка вкладок и рабочего стола | DopaBrain",
    "heroTitle": "15-минутная цифровая уборка вкладок и рабочего стола",
    "heroLead": "Закройте 50 вкладок без страха потерь с помощью архивации по схеме 5-5-5.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "15-मिनट डिजिटल वर्कस्पेस और टैब डीक्लटर | DopaBrain",
    "heroTitle": "15-मिनट डिजिटल वर्कस्पेस और टैब डीक्लटर",
    "heroLead": "बिना डेटा खोए एक आर्काइव फोल्डर से 50 टैब और डेस्कटॉप को 15 मिनट में साफ करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Rapikan Digital 15 Menit (Tab & Desktop) | DopaBrain",
    "heroTitle": "Reset Rapikan Digital 15 Menit (Tab & Desktop)",
    "heroLead": "Bersihkan puluhan tab terbuka dan desktop berantakan dalam 15 menit tanpa takut hilang.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "15 Dakikalık Dijital Alan ve Sekme Temizliği | DopaBrain",
    "heroTitle": "15 Dakikalık Dijital Alan ve Sekme Temizliği",
    "heroLead": "Silme korkusu olmadan tarihli arşiv yöntemiyle 50 sekmeyi 15 dakikada rahatlatın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "tab_hoarding",
    "en": "40+ Open Tabs — Keeping unread articles open for months as \"guilt reminders\"",
    "ko": "40개+ 열린 탭 — 언젠가 읽겠다고 몇 달째 열어 둔 탭이 죄책감 목록이 됨",
    "zh": "“以后可能会看”的网页长期堆了20个以上标签页",
    "ja": "「あとで読む」タブが20個以上開きっぱなし",
    "de": "Tab-Horten: 20+ „Später lesen“-Tabs dauerhaft offen",
    "fr": "Plus de 20 onglets « à lire plus tard » ouverts en permanence"
  },
  {
    "id": "desktop_screenshot_pile",
    "en": "Desktop File Avalanche — 100+ untitled screenshots covering your wallpaper",
    "ko": "바탕화면 스크린샷 산더미 — 이름 없는 캡처 파일 100장이 배경을 뒤덮음",
    "zh": "桌面堆满未命名截图和临时下载文件",
    "ja": "デスクトップに未整理のスクショや仮ファイルが山積み",
    "de": "Schreibtisch voller unbenannter Screenshots & Downloads",
    "fr": "Bureau envahi de captures d’écran et fichiers temporaires"
  },
  {
    "id": "phone_home_chaos",
    "en": "Busy Phone Page 1 — 30 colorful apps and red badges competing for attention",
    "ko": "복잡한 스마트폰 첫 화면 — 30개 앱과 빨간 배지가 시선을 분산시킴",
    "zh": "手机首屏混杂红色角标与各种消磨时间App",
    "ja": "スマホのホーム画面が未読バッジと娯楽アプリだらけ",
    "de": "Handy-Startbildschirm voller roter Badges & Ablenkungs-Apps",
    "fr": "Écran d’accueil rempli de pastilles rouges et d’apps chronophages"
  },
  {
    "id": "photo_download_bloat",
    "en": "Overflowing Downloads — Spending 5 minutes hunting every PDF or attachment",
    "ko": "다운로드 폴더 마비 — 파일 하나 찾느라 매번 5분씩 뒤적거림",
    "zh": "相册与下载目录积压几百张重复或无用图片",
    "ja": "写真・ダウンロードフォルダに重複画像が数百件たまっている",
    "de": "Foto- & Download-Ordner mit Hunderten Duplikaten überfüllt",
    "fr": "Dossier téléchargements/photos encombré de doublons inutiles"
  },
  {
    "id": "fear_of_deleting",
    "en": "Fear of Deleting Anything — Hoarding clutter because \"what if I need that link someday?\"",
    "ko": "삭제 공포 — \"혹시 나중에 필요하면 어쩌지?\" 하며 아무것도 못 닫음",
    "zh": "害怕丢失重要资料而迟迟不敢一键关闭窗口",
    "ja": "大事な情報を失うのが怖くてタブやファイルを閉じられない",
    "de": "Angst vorm Löschen blockiert das Schließen alter Fenster",
    "fr": "Peur de perdre une info qui empêche de fermer ou d’archiver"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Visual Overload — Never Delete, Just Bulk-Park Into One Dated Archive Folder in 15 Min",
      "D": "Visual-attention research (McMains & Kastner) proves competing visual clutter directly reduces processing bandwidth. Moving everything into ONE dated \"Archive-2026-11\" folder bypasses deletion anxiety completely.",
      "S": "\"Archive everything, delete nothing—zero loss, instant clean slate.\"",
      "L": [
        "Min 0–5 (Browser): Bookmark all open tabs into one dated folder (\"Tabs-Nov-2026\") and close down to 3 active tabs.",
        "Min 5–10 (Desktop): Create one folder \"Desktop-Archive-2026\", select all stray desktop files, and drag them in cleanly.",
        "Min 10–15 (Phone): Move distracting apps off Page 1 and turn off non-human red notification badges."
      ]
    },
    "ko": {
      "T": "시각 과부하 높음 — 삭제 고민 대신 날짜 폴더 1개에 일괄 보관하는 5-5-5 대청소를 하세요",
      "D": "시각 주의력 연구(McMains & Kastner)에 따르면 시야의 시각적 잡음이 많을수록 뇌의 처리 속도가 떨어집니다. 하나씩 지우려 하지 말고 \"2026-11-보관\" 폴더 1개에 통째로 옮기면 5분 만에 해결됩니다.",
      "S": "\"삭제 고민은 0초, 날짜 폴더 1개에 통째로 보관해 단번에 깨끗한 화면을 만든다.\"",
      "L": [
        "0~5분(브라우저): 열린 탭 전체를 \"2026-11-탭보관\" 북마크 폴더에 일괄 저장하고 현재 작업 3개만 남기기.",
        "5~10분(바탕화면): \"2026-11-바탕화면정리\" 폴더 1개를 만들어 흩어진 파일을 한 번에 쓸어 넣기.",
        "10~15분(스마트폰): 첫 화면에서 유혹 앱을 치우고 사람 연락 외 빨간 배지를 모두 끄기."
      ]
    },
    "zh": {
      "T": "建议立即启动5-5-5批量归档清零",
      "D": "McMains与Kastner研究表明，视野内多余刺激直接削弱大脑筛选优先级的能力。用打包归档替代逐个删除。",
      "S": "“我不用逐个看，直接把旧标签全打包存进日期文件夹，15分钟后看一片空白起点。”",
      "L": [
        "前5分钟：全选全部标签页存进“Tabs-归档”书签文件夹并关闭全部窗口",
        "中5分钟：把桌面散落文件全拖入“Desktop-Archive”一个收容文件夹",
        "后5分钟：把手机第1屏只留工具类与日历，其余全移出首屏"
      ]
    },
    "ja": {
      "T": "5-5-5一括アーカイブ掃除を今すぐ実行",
      "D": "McMains & Kastnerの研究が示す通り、視覚的な雑多さは脳の優先順位付け能力を消耗させます。",
      "S": "「1つずつ確認せず、まずは日付フォルダへ一括退避して15分で視界をまっさらにする。」",
      "L": [
        "最初の5分：全タブを「Tabs-Archive」フォルダへ一括ブックマークして全閉じ",
        "次の5分：デスクトップの全ファイルを「Desktop-Archive」1フォルダへ移動",
        "最後の5分：スマホ1ページ目には日用ツールだけ残し他アプリは退避"
      ]
    },
    "de": {
      "T": "Sofortiger 5-5-5-Massen-Archiv-Sprint",
      "D": "Nach McMains & Kastner reduziert visuelle Unordnung direkt deine Verarbeitungs-Kapazität. Archiviere en bloc statt einzeln.",
      "S": "„Ich prüfe nicht jeden Tab einzeln, sondern sichere alle in einen Datumsordner und starte sauber.“",
      "L": [
        "Min 1–5: Alle offenen Tabs in einen „Tabs-Archiv“-Lesezeichenordner packen & schließen",
        "Min 6–10: Alle losen Desktop-Dateien in einen „Desktop-Archiv“-Ordner verschieben",
        "Min 11–15: Auf Handy-Seite 1 nur Werkzeuge & Kalender belassen"
      ]
    },
    "fr": {
      "T": "Sprint d’archivage en masse 5-5-5 immédiat",
      "D": "Comme le montrent McMains & Kastner, l’encombrement visuel réduit la capacité cognitive. Archivez en bloc sans trier un par un.",
      "S": "« Je ne vérifie pas chaque onglet : j’archive tout dans un dossier daté pour retrouver un écran net. »",
      "L": [
        "Min 1–5 : Enregistrer tous les onglets dans un dossier « Tabs-Archive » puis tout fermer",
        "Min 6–10 : Glisser tout le bureau dans un seul dossier « Bureau-Archive »",
        "Min 11–15 : Ne garder que les outils utiles sur l’écran 1 du téléphone"
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Light Digital Dust — Run a Weekly 5-Minute Friday Tab & Desktop Sweep",
      "D": "Your workspace is mostly tidy; one tiny Friday habit stops tab sprawl permanently.",
      "S": "\"Clear screen Friday = calm focus Monday.\"",
      "L": [
        "Cap browser tabs to 10 visible tabs max.",
        "Empty Downloads into a monthly folder every Friday.",
        "Keep your desktop wallpaper calm and mostly empty."
      ]
    },
    "ko": {
      "T": "가벼운 디지털 먼지 — 매주 금요일 5분 탭·바탕화면 정리만 붙이면 쾌적합니다",
      "D": "꽤 깔끔한 편입니다. 금요일 퇴근 전 5분 쓸어 담기 습관만 들이면 늘 쾌적합니다.",
      "S": "\"금요일 5분 화면 비우기가 월요일 아침의 맑은 집중을 만든다.\"",
      "L": [
        "브라우저 탭은 최대 10개 이내로 유지해 보세요.",
        "매주 금요일 다운로드 폴더를 월별 폴더로 한 번에 옮기세요.",
        "바탕화면은 늘 90% 이상 비워 두어 시각적 휴식을 주세요."
      ]
    },
    "zh": {
      "T": "部分杂波累积——每周五固定清理即可控制",
      "D": "你有一定的整理习惯，但高强度工作周结束时还是容易留下一堆未关闭页面。",
      "S": "“每周五下班前5分钟，我只留3个周一必看页面，其余归档关闭。”",
      "L": [
        "使用“只留3个常驻标签页”上限原则",
        "关闭浏览器所有红点通知与桌面角标提醒",
        "下周一开始前清空“下载”文件夹超过7天的文件"
      ]
    },
    "ja": {
      "T": "やや散らかり気味——毎週金曜5分の定期掃除で十分",
      "D": "整理の意識はありますが、忙しい週の終わりにタブやファイルが残りやすい傾向です。",
      "S": "「毎週金曜の終業前5分で、残すタブは3つだけに絞って他は閉じる。」",
      "L": [
        "常時開くタブは最大3つまでのルールを決める",
        "不要なデスクトップ通知と赤いバッジをオフにする",
        "週1回「ダウンロード」フォルダをワンクリック整理する"
      ]
    },
    "de": {
      "T": "Leichte Ablagerung — 5-Min-Freitags-Putz reicht",
      "D": "Gute Basis, nur nach intensiven Wochen bleiben gern offene Tabs und lose Downloads liegen.",
      "S": "„Jeden Freitag vor Feierabend reduziere ich auf maximal 3 Tabs.“",
      "L": [
        "Harte Obergrenze von maximal 10 offenen Tabs setzen",
        "Rote Benachrichtigungs-Badges am Handy für News/Shopping aus",
        "Jeden Freitag 5 Minuten Download-Ordner leeren"
      ]
    },
    "fr": {
      "T": "Légère accumulation — un tri de 5 min le vendredi suffit",
      "D": "Vos bases sont saines mais les semaines chargées laissent des onglets et captures résiduels.",
      "S": "« Chaque vendredi avant de fermer, je garde 3 onglets maximum et j’archive le reste. »",
      "L": [
        "Fixer une limite de 10 onglets ouverts maximum",
        "Couper les pastilles rouges des apps non essentielles",
        "Vider le dossier Téléchargements chaque vendredi en 5 minutes"
      ]
    }
  },
  "high": {
    "en": {
      "T": "Minimalist Digital Zen — Crisp, Calm & Fast Workspace",
      "D": "Your clean digital environment actively protects working memory and calm.",
      "S": "\"Every closed tab returns quiet mental space.\"",
      "L": [
        "Keep enjoying clean one-window deep work.",
        "Run a quick quarterly app & subscription trim.",
        "Protect peaceful phone Page 1 layouts."
      ]
    },
    "ko": {
      "T": "쾌적한 디지털 미니멀리즘 — 시야와 집중이 아주 맑습니다",
      "D": "깔끔한 디지털 환경이 작업 기억과 정서적 평온을 든든히 지켜 주고 있습니다.",
      "S": "\"닫힌 탭 하나마다 고요한 정신적 여백이 돌아온다.\"",
      "L": [
        "단일 창 딥워크 습관을 계속 즐기세요.",
        "분기마다 안 쓰는 앱과 구독을 가볍게 정리하세요.",
        "평온한 스마트폰 첫 화면 구성을 유지하세요."
      ]
    },
    "zh": {
      "T": "极简清爽工作区——继续保持低摩擦习惯",
      "D": "你的数字环境条理分明，极少让无关符号在工作视线内竞争注意力。",
      "S": "“每次合上电脑前多花30秒复位桌面，第二天就能零阻力直奔主题。”",
      "L": [
        "维持每日结束前关闭闲置标签页的好习惯",
        "每季度清理一次云盘和废旧书签文件夹",
        "确保工作文件夹只按明确“进行中项目”分组"
      ]
    },
    "ja": {
      "T": "ミニマルで澄んだ作業環境——良い習慣を継続",
      "D": "視覚ノイズが最小限に抑えられており、タスク着手の心理的抵抗が非常に低い状態です。",
      "S": "「1日の終わりに30秒だけリセットして、明日の自分がすぐ集中できる状態を残す。」",
      "L": [
        "作業終了時の30秒タブ整理ルールを維持",
        "四半期に一度だけ使わないブックマークを整理",
        "進行中プロジェクト以外のファイルを自動アーカイブ化する"
      ]
    },
    "de": {
      "T": "Minimalistisch klarer Arbeitsplatz — starker Standard",
      "D": "Dein digitales Umfeld ist ruhig und aufgeräumt; kaum visuelle Ablenkungen stören deinen Fokus.",
      "S": "„30 Sekunden Aufräumen am Tagesende schenken mir morgen einen klaren Kopf.“",
      "L": [
        "Das tägliche 30-Sekunden-Tab-Closing beibehalten",
        "Einmal pro Quartal alte Lesezeichen ausmisten",
        "Aktive Projekte sauber von Archiv-Ordnern getrennt halten"
      ]
    },
    "fr": {
      "T": "Espace numérique épuré — excellente hygiène visuelle",
      "D": "Votre poste reste léger et lisible, offrant un démarrage quasi immédiat à chaque session.",
      "S": "« 30 secondes de rangement le soir me garantissent un démarrage fluide demain matin. »",
      "L": [
        "Garder le rituel des 30 secondes le soir pour fermer l’inutile",
        "Purger les anciens favoris une fois par trimestre",
        "Séparer strictement projets actifs et archives"
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_digital_declutter_15min_v1";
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
      window.gtag('event', "digital_declutter_15min_complete", {
        tool_slug: "digital-declutter-15min-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/digital-declutter-15min-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "digital-declutter-15min-reset",
        filename: "dopabrain-digital-declutter-15min-reset-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#10b981",
        accent2: "#0ea5e9"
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
