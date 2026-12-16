/* Healthy Dopamine Menu Builder — Starters, Mains & Desserts */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Healthy Dopamine Menu Builder — Starters, Mains & Desserts | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "NEURO-HABIT DESIGN • DOPAMINE MENU BUILDER",
    "heroTitle": "Healthy Dopamine Menu Builder — Starters, Mains & Desserts",
    "heroLead": "When energy drops, your brain grabs whatever stimulation is fastest—usually autoplay feeds. Pick your current state locally to build a ready-to-use Dopamine Menu.",
    "chip1": "Starters & Mains",
    "chip2": "1080×1920 Menu Card",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHAT ENERGIZES YOU TODAY (1 = MEH, 5 = INSTANT RESET)",
    "step1Title": "Which healthy stimulation categories feel easiest right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Your #1 \"Quick Starter\" micro-activity under 3 minutes (100% local):",
    "ctaBtn": "Build My Personalized Dopamine Menu",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR CUSTOM DOPAMINE MENU & PHONE SWAP RULE",
    "noteTitle": "Your Private Local Note",
    "meterLabel": "Healthy Stimulation Readiness",
    "scriptTitle": "Quick Menu Line (When Bored, Pick This Before Feeds)",
    "stepsTitle": "Your 3-Tier Dopamine Menu (Starter · Main · Dessert)",
    "storyBtn": "Save 1080×1920 Menu Card (PNG)",
    "copyBtn": "Copy Menu",
    "shareBtn": "Challenge a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Want a clean offline timer while trying a Main course item?",
    "stickySub": "Open the free Digital Detox Timer with soundscapes",
    "stickyBtn": "Detox Timer →",
    "metaDesc": "Stop defaulting to cheap doomscroll hits when bored or tired. Build a personalized low-friction Dopamine Menu locally & save a PNG card.",
    "copied": "Dopamine Menu copied!",
    "shared": "Menu link copied!",
    "savedCard": "Dopamine Menu PNG saved!"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "메뉴 복사",
    "shareBtn": "친구와 공유",
    "copied": "도파민 메뉴판을 복사했습니다!",
    "shared": "공유 링크를 복사했습니다!",
    "savedCard": "도파민 메뉴판 카드를 저장했습니다!",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "step1Sub": "모든 입력값은 내 브라우저 안에만 저장되며 외부 서버로 절대 전송되지 않습니다.",
    "noteTitle": "내 비공개 메모",
    "storyBtn": "1080×1920 도파민 메뉴판 카드 (PNG)",
    "title": "건강한 도파민 메뉴판 생성기 (애피타이저·메인·디저트) | DopaBrain",
    "metaDesc": "심심하거나 지칠 때마다 반사적으로 쇼츠·릴스만 찾나요? 5가지 건강 자극 취향으로 나만의 ADHD/일반용 도파민 메뉴판 PNG를 만드세요.",
    "kicker": "뇌과학 습관 설계 • 도파민 메뉴판 빌더",
    "heroTitle": "건강한 도파민 메뉴판 빌더 — 폰 대신 나를 채우는 자극",
    "heroLead": "에너지가 떨어지면 뇌는 고민 없이 제일 빠른 자극(쇼츠·단 음식)을 집어 듭니다. 미리 나만의 메뉴판을 정해두면 결정 피로 없이 바로 회복할 수 있습니다.",
    "step1Title": "지금 내 몸과 뇌가 비교적 손쉽게 받아들일 수 있는 건강 자극은?",
    "ctaBtn": "나만의 도파민 메뉴판 완성하기",
    "meterLabel": "건강 자극 전환 준비도",
    "scriptTitle": "심심할 때 폰 대신 고르는 즉시 전환 규칙",
    "stepsTitle": "맞춤 3단 도파민 메뉴 (애피타이저 · 메인 · 디저트)",
    "stickyTitle": "메인 코스 몰입 시간 동안 방해 금지 타이머를 켤까요?",
    "stickySub": "백색소음·디지털 디톡스 타이머 무료 시작",
    "stickyBtn": "디톡스 타이머 →",
    "chip1": "전채·메인·디저트 구성",
    "chip2": "1080×1920 메뉴판 카드",
    "step1Badge": "1단계 • 오늘 비교적 손쉬운 건강 자극 체크 (1 = 부담됨, 5 = 즉시 회복)",
    "inputLabel": "선택: 3분 안에 할 수 있는 나만의 '빠른 전채' 활동 1가지 (100% 로컬):",
    "resultBadge": "2단계 • 맞춤 도파민 메뉴판 & 스마트폰 대체 규칙"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ移動",
    "back": "← メンタル・ウェルネスラボ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "copyBtn": "要点をコピー",
    "shareBtn": "友達にシェア",
    "copied": "クリップボードにコピーしました！",
    "shared": "共有リンクをコピーしました！",
    "savedCard": "1080×1920 カードを保存しました！",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "セルフチェックに関するご注意:",
    "discText": "本ツールは教育・自己理解を目的としたセルフチェックであり、医師による臨床診断や治療の代替ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "step1Sub": "入力内容はすべてブラウザ内で完結し、外部サーバーへ送信されることはありません。",
    "noteTitle": "ローカル記録メモ",
    "title": "ヘルシー・ドーパミンメニュー作成ツール | DopaBrain",
    "heroTitle": "ドーパミン・メニュービルダー",
    "ctaBtn": "マイ・ドーパミンメニューを作る",
    "meterLabel": "健全な刺激スイッチ度",
    "storyBtn": "1080×1920 カード保存 (PNG)",
    "metaDesc": "退屈や疲労でついショート動画を開いてしまうのを防ぐため、自分の状態に合った健康的なドーパミンメニュー＆1080×1920カードを作成。",
    "kicker": "脳科学ハビット設計 • ドーパミンメニュー作成",
    "heroLead": "エネルギーが落ちると脳は無意識に最速の刺激（SNS無限スクロール）に伸びます。今無理なく選べる「前菜・メイン・デザート」を整えましょう。",
    "chip1": "前菜＆メイン構成",
    "chip2": "1080×1920 メニュー表",
    "step1Badge": "STEP 1 • 今日すぐ受け入れやすい健康刺激をチェック（1 = 億劫, 5 = すぐ回復）",
    "step1Title": "今いちばんハードルが低い健全な切り替え方法はどれですか？",
    "inputLabel": "任意：3分以内でできるお気に入り「クイック前菜」1つ（100%ローカル）：",
    "resultBadge": "STEP 2 • あなた専用ドーパミンメニュー & スマホ置き換えルール",
    "scriptTitle": "退屈な瞬間にSNSより先に選ぶ一言ルール",
    "stepsTitle": "あなたの3段階ドーパミンメニュー（前菜・メイン・デザート）",
    "stickyTitle": "メインの集中時間中にオフラインタイマーを起動しませんか？",
    "stickySub": "環境音付き 無料デジタルデトックスタイマー",
    "stickyBtn": "タイマーを開く →"
  },
  "zh": {
    "chip3": "100% 本地隐私安全",
    "skip": "跳至工具正文",
    "back": "← 心理健康实验室",
    "langLabel": "语言:",
    "resetBtn": "重置",
    "copyBtn": "复制结果句",
    "shareBtn": "分享给好友",
    "copied": "已复制到剪贴板！",
    "shared": "分享链接已复制！",
    "savedCard": "1080×1920 图片已保存！",
    "faqTitle": "常见问题",
    "refTitle": "心理学依据与参考文献",
    "discTitle": "自我觉察免责声明:",
    "discText": "本交互工具仅用于日常自我觉察与心理科普，不构成临床诊断或医疗建议。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "step1Sub": "所有作答仅保存在你的本地浏览器中，不会上传任何个人数据。",
    "noteTitle": "我的本地私密笔记",
    "title": "健康多巴胺菜单生成器（前菜·主菜·甜点）| DopaBrain",
    "heroTitle": "多巴胺菜单生成器 — 戒掉无聊就刷手机",
    "ctaBtn": "生成我的专属多巴胺菜单",
    "meterLabel": "健康充能就绪度",
    "storyBtn": "保存 1080×1920 菜单卡 (PNG)",
    "metaDesc": "戒掉无聊疲惫时无意识刷短视频的习惯。本地定制低门槛「多巴胺菜单（前菜·主菜·甜点）」，并保存 1080×1920 卡片。",
    "kicker": "神经习惯设计 • 多巴胺菜单生成器",
    "heroLead": "电量下降时大脑会自动抓取最省力的刺激（自动播放信息流）。预先选好低摩擦替代品，无需纠结直接切换状态。",
    "chip1": "前菜·主菜·甜点",
    "chip2": "1080×1920 菜单卡",
    "step1Badge": "STEP 1 • 勾选今天最容易启动的健康刺激（1 = 无感，5 = 秒回血）",
    "step1Title": "现在哪些健康的能量补给方式对你来说门槛最低？",
    "inputLabel": "选填：1个 3 分钟内就能做的「快手前菜」小动作（仅本地）：",
    "resultBadge": "STEP 2 • 专属多巴胺菜单 & 手机替换规则",
    "scriptTitle": "无聊想刷手机时的即时替换口诀",
    "stepsTitle": "你的三阶多巴胺菜单（前菜 · 主菜 · 甜点）",
    "stickyTitle": "执行「主菜」沉浸活动时，想搭配干净的防打扰计时器吗？",
    "stickySub": "打开免费白噪音数字排毒计时器",
    "stickyBtn": "开启计时器 →"
  },
  "es": {
    "chip3": "100% Privado (Local)",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "copyBtn": "Copiar resumen",
    "shareBtn": "Retar a un amigo",
    "copied": "¡Copiado al portapapeles!",
    "shared": "¡Enlace compartido copiado!",
    "savedCard": "¡Tarjeta 1080×1920 guardada!",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Esta herramienta interactiva es educativa para la autorreflexión; no sustituye un diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de privacidad",
    "terms": "Términos",
    "step1Sub": "Tus respuestas permanecen 100% privadas en tu navegador local y nunca se envían a servidores externos.",
    "noteTitle": "Tu nota privada local",
    "title": "Creador de Menú de Dopamina Saludable | DopaBrain",
    "heroTitle": "Tu Menú de Dopamina Saludable",
    "ctaBtn": "Crear mi Menú de Dopamina",
    "meterLabel": "Energía Saludable Disponible",
    "storyBtn": "Guardar Tarjeta 1080×1920",
    "metaDesc": "Deja de caer por defecto en el scroll infinito al estar cansado. Crea tu Menú de Dopamina saludable y guarda la tarjeta PNG.",
    "kicker": "DISEÑO NEURO-HÁBITO • MENÚ DE DOPAMINA",
    "heroLead": "Cuando baja la energía, tu cerebro agarra el estímulo más rápido (feeds infinitos). Arma un Menú de Dopamina real sin fricción.",
    "chip1": "Entrantes y Platos",
    "chip2": "Menú 1080×1920",
    "step1Badge": "PASO 1 • MIDE QUÉ TE ACTIVA BIEN HOY (1 = PEREZA, 5 = RESET RÁPIDO)",
    "step1Title": "¿Qué categorías de estímulo sano se sienten más fáciles ahora?",
    "inputLabel": "Opcional: Tu 'Entrante rápido' favorito de menos de 3 min (local):",
    "resultBadge": "PASO 2 • TU MENÚ DE DOPAMINA Y REGLA ANTISCROLL",
    "scriptTitle": "Frase rápida del menú (antes de abrir redes por aburrimiento)",
    "stepsTitle": "Tu Menú de Dopamina en 3 niveles (Entrante · Principal · Postre)",
    "stickyTitle": "¿Quieres un temporizador limpio sin conexión para tu plato principal?",
    "stickySub": "Abre el Temporizador de Detox Digital con paisajes sonoros",
    "stickyBtn": "Abrir Timer →"
  },
  "pt": {
    "chip3": "100% Privado (Local)",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "copyBtn": "Copiar resumo",
    "shareBtn": "Convidar amigo",
    "copied": "Copiado para a área de transferência!",
    "shared": "Link compartilhado copiado!",
    "savedCard": "Card 1080×1920 salvo!",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Modelos Psicológicos e Referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Esta ferramenta interativa é educacional para autorreflexão e não substitui diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "step1Sub": "Suas respostas permanecem 100% privadas no navegador local e nunca são enviadas a servidores.",
    "noteTitle": "Sua nota privada local",
    "title": "Criador de Menu de Dopamina Saudável | DopaBrain",
    "heroTitle": "Monte Seu Menu de Dopamina Saudável",
    "ctaBtn": "Gerar Meu Menu de Dopamina",
    "meterLabel": "Prontidão de Estímulo Saudável",
    "storyBtn": "Salvar Card 1080×1920",
    "metaDesc": "Pare de cair no scroll infinito por tédio ou cansaço. Monte seu Menu de Dopamina saudável localmente e salve o card PNG.",
    "kicker": "DESIGN NEURO-HÁBITO • MENU DE DOPAMINA",
    "heroLead": "Sem energia, o cérebro busca o estímulo mais fácil (rolagem infinita). Monte um Menu de Dopamina sem atrito para trocar rápido.",
    "chip1": "Entradas & Pratos",
    "chip2": "Menu 1080×1920",
    "step1Badge": "PASSO 1 • CHEQUE O QUE TE ENERGIZA HOJE (1 = DIFÍCIL, 5 = FÁCIL)",
    "step1Title": "Quais categorias de estímulo saudável parecem mais fáceis agora?",
    "inputLabel": "Opcional: Sua 'Entrada rápida' favorita em menos de 3 min:",
    "resultBadge": "PASSO 2 • SEU MENU DE DOPAMINA & REGRA DE TROCA",
    "scriptTitle": "Regra rápida do menu (antes de abrir o feed no tédio)",
    "stepsTitle": "Seu Menu de Dopamina em 3 tempos (Entrada · Principal · Sobremesa)",
    "stickyTitle": "Quer um timer limpo offline enquanto faz seu prato principal?",
    "stickySub": "Abra o Timer gratuito de Detox Digital com sons calmantes",
    "stickyBtn": "Abrir Timer →"
  },
  "de": {
    "chip3": "100% Lokal & Privat",
    "skip": "Direkt zum Tool",
    "back": "← Mental-Wellness-Labor",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "copyBtn": "Text kopieren",
    "shareBtn": "Freunde einladen",
    "copied": "In die Zwischenablage kopiert!",
    "shared": "Teilen-Link kopiert!",
    "savedCard": "1080×1920 Karte gespeichert!",
    "faqTitle": "Häufige Fragen",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der Bildung und Selbstreflexion und ersetzt keine klinische Diagnose oder Therapie.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "step1Sub": "Alle Angaben bleiben 100 % privat in deinem lokalen Browser und werden nirgendwohin übertragen.",
    "noteTitle": "Deine lokale Notiz",
    "title": "Gesundes Dopamin-Menü Baukasten | DopaBrain",
    "heroTitle": "Dein Dopamin-Menü (Starter, Hauptgang, Dessert)",
    "ctaBtn": "Mein Dopamin-Menü erstellen",
    "meterLabel": "Gesunde Reiz-Bereitschaft",
    "storyBtn": "1080×1920 Karte speichern",
    "metaDesc": "Schluss mit automatischem Doomscrolling bei Langeweile: Bau dir lokal ein gesundes Dopamin-Menü (Starter, Hauptgang, Dessert) als PNG-Karte.",
    "kicker": "NEURO-HABIT-DESIGN • DOPAMIN-MENÜ",
    "heroLead": "Sinkt die Energie, greift das Gehirn zum schnellsten Reiz – meist Endlos-Feeds. Stelle dir hier ein reibungsarmes Dopamin-Menü zusammen.",
    "chip1": "Starter & Hauptgang",
    "chip2": "1080×1920 Menü-Karte",
    "step1Badge": "SCHRITT 1 • WAS LÄDT DICH HEUTE LEICHT AUF? (1 = MÜHSAM, 5 = SOFORT)",
    "step1Title": "Welche gesunden Reiz-Kategorien fallen dir gerade am leichtesten?",
    "inputLabel": "Optional: Dein schneller „Starter“ unter 3 Minuten (100% lokal):",
    "resultBadge": "SCHRITT 2 • DEIN DOPAMIN-MENÜ & HANDY-TAUSCHREGEL",
    "scriptTitle": "Schnell-Regel statt Feed-Griff bei Langeweile",
    "stepsTitle": "Dein 3-Gänge-Dopamin-Menü (Starter · Hauptgang · Dessert)",
    "stickyTitle": "Möchtest du einen ablenkungsfreien Timer für einen Hauptgang?",
    "stickySub": "Kostenlosen Digital-Detox-Timer mit Klangwelten starten",
    "stickyBtn": "Detox-Timer →"
  },
  "fr": {
    "chip3": "100% Privé (Local)",
    "skip": "Aller à l’outil",
    "back": "← Labo Bien-Être Mental",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "copyBtn": "Copier le résumé",
    "shareBtn": "Partager avec un ami",
    "copied": "Copié dans le presse-papiers !",
    "shared": "Lien de partage copié !",
    "savedCard": "Carte 1080×1920 enregistrée !",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres Psychologiques & Références",
    "discTitle": "Note éditoriale d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif d’auto-réflexion et ne constitue ni un diagnostic clinique ni un avis médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "step1Sub": "Vos réponses restent 100 % privées dans votre navigateur local et ne sont jamais transmises.",
    "noteTitle": "Votre note locale privée",
    "title": "Générateur de Menu Dopamine Sain | DopaBrain",
    "heroTitle": "Votre Menu Dopamine Sur-Mesure",
    "ctaBtn": "Créer mon Menu Dopamine",
    "meterLabel": "Énergie de Recharge Saine",
    "storyBtn": "Enregistrer la carte 1080×1920",
    "metaDesc": "Cessez de scroller par défaut en cas d’ennui. Créez localement votre Menu Dopamine sain (Entrée, Plat, Dessert) en carte 1080×1920.",
    "kicker": "NEURO-HABITUDES • GÉNÉRATEUR DE MENU DOPAMINE",
    "heroLead": "Quand l’énergie baisse, le cerveau saisit la stimulation la plus rapide (scroll infini). Composez votre Menu Dopamine prêt à l’emploi.",
    "chip1": "Entrées & Plats",
    "chip2": "Carte Menu 1080×1920",
    "step1Badge": "ÉTAPE 1 • CE QUI VOUS RECHARGE SANS EFFORT (1 = DUR, 5 = FLUIDE)",
    "step1Title": "Quelles sources de stimulation saine vous semblent les plus faciles ?",
    "inputLabel": "Optionnel : Votre 'Entrée express' de moins de 3 minutes (local) :",
    "resultBadge": "ÉTAPE 2 • VOTRE MENU DOPAMINE & RÈGLE ANTI-SCROLL",
    "scriptTitle": "Réflexe menu express (avant d’ouvrir les réseaux par ennui)",
    "stepsTitle": "Votre Menu Dopamine en 3 services (Entrée · Plat · Dessert)",
    "stickyTitle": "Un minuteur sans distraction pendant votre Plat principal ?",
    "stickySub": "Lancez le Minuteur Détox Numérique gratuit avec sons apaisants",
    "stickyBtn": "Minuteur Détox →"
  }
};
  var AXES = [
  {
    "id": "move",
    "en": "Quick physical movement (stretching, stairs, 5-min sun walk)",
    "ko": "가벼운 신체 움직임 (기지개, 계단, 5분 햇빛 산책)",
    "ja": "軽い運動（ストレッチ・階段・5分の日光散歩）",
    "zh": "轻度身体活动（拉伸、爬楼梯、晒太阳散步5分钟）",
    "es": "Movimiento breve (estirar, caminar 5 min al sol)",
    "pt": "Movimento rápido (alongar, caminhar 5 min no sol)",
    "de": "Kurze Bewegung (Dehnen, 5 Min. Sonnen-Spaziergang)",
    "fr": "Mouvement bref (étirement, marche 5 min au soleil)"
  },
  {
    "id": "sensory",
    "en": "Clean sensory boost (cold water, crisp scent, favorite song)",
    "ko": "감각 환기 (얼음물·탄산수, 상쾌한 향, 신나는 음악 1곡)",
    "ja": "感覚スイッチ（冷たい水・好きな香り・音楽1曲）",
    "zh": "清爽感官刺激（冰气泡水、柑橘香氛、最爱的一首歌）",
    "es": "Estímulo sensorial (agua fría, aroma fresco, una canción)",
    "pt": "Estímulo sensorial (água gelada, aroma fresco, 1 música)",
    "de": "Sinnes-Kick (kaltes Wasser, Duft, 1 Lieblingssong)",
    "fr": "Boost sensoriel (eau fraîche, parfum, 1 chanson aimée)"
  },
  {
    "id": "hands",
    "en": "Hands-on offline craft or quick tidy (doodle, tea, desk wipe)",
    "ko": "손으로 만지는 사부작 활동 (차 우리기, 낙서, 책상 3분 정리)",
    "ja": "手を動かすこと（お茶を淹れる・落書き・机の整頓）",
    "zh": "动手离屏小事（泡热茶、涂鸦、花3分钟理桌面）",
    "es": "Algo con las manos (hacer té, dibujar, ordenar 3 min)",
    "pt": "Mão na massa offline (chá, desenho, organizar 3 min)",
    "de": "Etwas mit den Händen (Tee kochen, Skizze, Schreibtisch)",
    "fr": "Activité manuelle (infusion, dessin, rangement 3 min)"
  },
  {
    "id": "social",
    "en": "Warm human ping (voice note, hug, pet cuddle, short chat)",
    "ko": "따뜻한 사람 연결 (짧은 안부 톡·음성, 반려동물 쓰다듬기)",
    "ja": "温かい繋がり（短いメッセージ、ペットと触れ合う）",
    "zh": "温暖轻社交（给好友发一句语音问候、撸猫狗抱抱）",
    "es": "Conexión real breve (audio a un amigo, mascota)",
    "pt": "Conexão rápida real (áudio para amigo, carinho no pet)",
    "de": "Kurzer echter Kontakt (Sprachnachricht, Haustier)",
    "fr": "Lien humain rapide (vocal à un proche, caresser un animal)"
  },
  {
    "id": "creative",
    "en": "Nourishing play (offline game, instrument, reading fiction)",
    "ko": "몰입형 즐거움 (악기, 소설 1챕터, 두뇌 퍼즐 1판)",
    "ja": "満たされる遊び（楽器・小説1章・パズル1問）",
    "zh": "滋养型玩乐（摸一把乐器、读一章小说、一局轻解谜）",
    "es": "Juego nutritivo (lectura, instrumento, puzzle breve)",
    "pt": "Lazer nutritivo (leitura, instrumento, quebra-cabeça)",
    "de": "Nährendes Spiel (Musik, 1 Kapitel, kurzes Rätsel)",
    "fr": "Jeu nourrissant (roman, musique, puzzle rapide)"
  }
];
  var TIERS = {
  "low": {
    "enT": "Ultra-Low-Friction Rescue Menu (Brain Tired / Overwhelmed)",
    "enD": "Keep effort almost zero right now. Pick from your pre-decided Starters without opening vertical feeds.",
    "enS": "\"Starter rule: Cold water + step to window + 1 favorite song BEFORE unlocking social apps.\"",
    "enL": [
      "Appetizer (2 min): Drink ice water + stand on a balcony or look at trees for 60s.",
      "Main (15 min): Take a warm shower or stretch shoulders listening to 3 favorite tracks.",
      "Dessert (10 min): Play one round of Puzzle 2048 or light coloring cleanly."
    ],
    "koT": "초저마찰 구급 도파민 메뉴판 (뇌 방전·무기력 모드)",
    "koD": "지금은 에너지가 매우 낮으니 거창한 활동 대신 준비 시간 10초 이내의 가벼운 스타터부터 고르세요.",
    "koS": "“애피타이저 규칙: SNS 앱 열기 전에 무조건 찬물 한 잔 + 창밖 60초 + 최애 곡 1곡 먼저 듣기.”",
    "koL": [
      "애피타이저(2분): 차가운 물 한 잔 마시고 창문 열어 바깥 공기 60초 쐬기.",
      "메인 코스(15분): 좋아하는 플레이리스트 3곡 틀고 따뜻한 샤워·스트레칭하기.",
      "디저트(10분): 숏폼 대신 뇌 퍼즐 2048 1판 또는 가벼운 낙서하기."
    ],
    "jaT": "超低負荷レスキューメニュー（疲労モード）",
    "jaD": "今はエネルギー低め。準備10秒の前菜から1つ選びましょう。",
    "jaS": "「SNSを開く前に冷たい水＋窓の外60秒＋お気に入り1曲。」",
    "jaL": [
      "前菜(2分)：冷水＋窓辺深呼吸60秒。",
      "メイン(15分)：好きな音楽3曲とシャワー。",
      "デザート(10分)：パズル1回または落書き。"
    ],
    "zhT": "超低门槛急救菜单（脑疲惫模式）",
    "zhD": "现在先零负担重启：选一道不用动脑的 2 分钟前菜。",
    "zhS": "“打开短视频前先喝口冰水 + 望窗外绿植60秒 + 听1首爱歌。”",
    "zhL": [
      "前菜(2分)：冰水+窗边透气60秒。",
      "主菜(15分)：听3首喜欢的歌拉伸或冲个热水澡。",
      "甜点(10分)：玩一局离线拼图或涂鸦。"
    ],
    "esT": "Menú Rescate Cero Fricción",
    "esD": "Elige hoy entradas de menos de 2 minutos sin pantallas.",
    "esS": "\"Antes del feed: agua fría + ventana + 1 canción favorita.\"",
    "esL": [
      "Entrada (2m): Agua fría + aire.",
      "Principal (15m): Ducha o estiramiento.",
      "Postre (10m): Puzzle breve."
    ],
    "ptT": "Menu Resgate Baixo Esforço",
    "ptD": "Comece por entradas rápidas de 2 minutos longe das redes.",
    "ptS": "\"Antes de abrir o feed: água gelada + janela + 1 música.\"",
    "ptL": [
      "Entrada (2m): Água gelada + ar fresco.",
      "Principal (15m): Banho quente ou música.",
      "Sobremesa (10m): Puzzle rápido."
    ],
    "deT": "Ultra-Leichtes Rettungs-Menü",
    "deD": "Wähle jetzt einen 2-Minuten-Starter statt Social-Media-Autopilot.",
    "deS": "„Vor dem Feed: kaltes Wasser + Fenster + 1 Lieblingssong.“",
    "deL": [
      "Vorspeise (2m): Kaltes Wasser + Blick raus.",
      "Hauptgang (15m): Warme Dusche + Musik.",
      "Dessert (10m): Kurzes Puzzle."
    ],
    "frT": "Menu Secours Zéro Friction",
    "frD": "Choisissez d’abord une entrée de 2 minutes sans aucun flux vidéo.",
    "frS": "« Avant d’ouvrir le fil : eau fraîche + fenêtre + 1 musique aimée. »",
    "frL": [
      "Entrée (2 min) : Eau fraîche + air.",
      "Plat (15 min) : Douche chaude + musique.",
      "Dessert (10 min) : Jeu puzzle calme."
    ]
  },
  "mid": {
    "enT": "Balanced Everyday Dopamine Menu (Reset & Flow)",
    "enD": "Pair quick sensory Starters with 20-minute offline Mains so afternoon boredom turns into clean energy.",
    "enS": "\"Two-minute sensory starter into 20-minute offline Main—zero scroll hangover.\"",
    "enL": [
      "Appetizer (3 min): Brew tea or espresso + 10 deep shoulder rolls.",
      "Main (25 min): Brisk walk outdoors listening to an intriguing podcast episode.",
      "Dessert (15 min): Call or voice-note a funny friend cleanly."
    ],
    "koT": "데일리 균형 도파민 메뉴판 (전환·몰입 밸런스)",
    "koD": "짧은 감각 환기와 20분 오프라인 활동의 황금 조합입니다. 오후의 지루함을 기분 좋은 활력으로 바꿀 수 있습니다.",
    "koS": "“3분 감각 애피타이저 뒤에 20분 메인 코스 하나—스크롤 숙취 제로!”",
    "koL": [
      "애피타이저(3분): 좋아하는 차·커피 한 잔 내려 마시며 어깨 돌리기 10회.",
      "메인 코스(25분): 흥미로운 팟캐스트 틀고 동네 한 바퀴 빠르게 걷기.",
      "디저트(15분): 웃긴 친구에게 짧은 안부 음성이나 톡 남기기."
    ],
    "jaT": "バランス型デイリーメニュー",
    "jaD": "3分の感覚リセットから25分散歩へ繋げましょう。",
    "jaS": "「お茶＋25分外歩きでスクロール疲れゼロ。」",
    "jaL": [
      "前菜(3分)：お茶を淹れて肩回し。",
      "メイン(25分)：ポッドキャストと外歩き。",
      "デザート(15分)：友人に短いボイスメッセージ。"
    ],
    "zhT": "日常均衡充能菜单",
    "zhD": "用 3 分钟感官前菜接 25 分钟轻运动，彻底告别无聊摸鱼内耗。",
    "zhS": "“先泡杯热茶当开胃菜，再戴耳机散步25分钟当主菜。”",
    "zhL": [
      "前菜(3分)：泡茶+舒展肩颈。",
      "主菜(25分)：听播客快走一圈。",
      "甜点(15分)：给搞笑好友发语音聊几句。"
    ],
    "esT": "Menú Diario Equilibrado",
    "esD": "Combina té breve con 25 min al aire libre.",
    "esS": "\"Té de 3 min seguido de paseo sin pantallas.\"",
    "esL": [
      "Entrada (3m): Infusión + hombros.",
      "Principal (25m): Caminata con pódcast.",
      "Postre (15m): Audio a un amigo."
    ],
    "ptT": "Menu Diário Equilibrado",
    "ptD": "Combine pausa de 3 min com caminhada de 25 min.",
    "ptS": "\"Chá de 3 min + caminhada leve sem redes.\"",
    "ptL": [
      "Entrada (3m): Chá ou café + pausa.",
      "Principal (25m): Caminhada com podcast.",
      "Sobremesa (15m): Conversar com amigo."
    ],
    "deT": "Ausgewogenes Alltags-Menü",
    "deD": "Verbinde einen 3-Min-Starter mit einem 25-Min-Spaziergang.",
    "deS": "„3 Min. Tee kochen + 25 Min. Podcast-Walk statt Feed.“",
    "deL": [
      "Vorspeise (3m): Tee + Dehnen.",
      "Hauptgang (25m): Spaziergang mit Podcast.",
      "Dessert (15m): Sprachnachricht an Freund."
    ],
    "frT": "Menu Quotidien Équilibré",
    "frD": "Associez 3 min de pause sensorielle à 25 min d’aération.",
    "frS": "« Thé 3 min puis marche 25 min avec podcast — zéro fatigue écran. »",
    "frL": [
      "Entrée (3 min) : Thé + épaules.",
      "Plat (25 min) : Marche + podcast.",
      "Dessert (15 min) : Vocal à un proche."
    ]
  },
  "high": {
    "enT": "Peak Creative & Play Dopamine Menu",
    "enD": "High intrinsic drive! Channel this clear energy into deep making, social laughter, and unplugged adventure.",
    "enS": "\"Save this PNG menu on my home screen so high energy creates real joy.\"",
    "enL": [
      "Appetizer (5 min): Clear 5 objects off the desk + queue an energizing instrumental track.",
      "Main (40 min): Deep hobby build, cooking a bold recipe, or writing uninterrupted.",
      "Dessert (20 min): Plan an IRL hangout or creative StoryCard challenge (#friend)."
    ],
    "koT": "창작·몰입 풀파워 도파민 메뉴판 (최고 컨디션)",
    "koD": "내적 동기가 아주 높은 상태입니다! 맑은 에너지를 숏폼 소비 대신 직접 만드는 창작과 오프라인 즐거움에 투자하세요.",
    "koS": "“이 메뉴판을 홈 화면에 저장해 두고 맑은 에너지를 진짜 즐거움에 쓴다.”",
    "koL": [
      "애피타이저(5분): 책상 위 잡동사니 5개만 치우고 집중 음악 켜기.",
      "메인 코스(40분): 취미 창작, 새 레시피 요리, 또는 글쓰기 깊이 몰입하기.",
      "디저트(20분): 친구와 오프라인 약속 잡기 또는 #friend 결과 비교하기."
    ],
    "jaT": "クリエイティブ・フローメニュー",
    "jaD": "高い内発的動機を創作や料理などオフライン体験へ。",
    "jaS": "「作った喜びで満たす日。」",
    "jaL": [
      "前菜(5分)：机を少し片付けBGM。",
      "メイン(40分)：創作や料理に没頭。",
      "デザート(20分)：友人を誘う。"
    ],
    "zhT": "高能量创造与玩乐菜单",
    "zhD": "内在驱动力爆棚！把饱满能量留给动手创作与线下好时光。",
    "zhS": "“把精力用来做点新东西，而不是喂给算法瀑布流。”",
    "zhL": [
      "前菜(5分)：清理桌面5件杂物。",
      "主菜(40分)：专注手工、下厨或写作。",
      "甜点(20分)：约好友见面或对比挑战卡片。"
    ],
    "esT": "Menú Creativo en Flujo",
    "esD": "Canaliza tu alta energía en crear y compartir.",
    "esS": "\"Crear hoy en lugar de solo consumir.\"",
    "esL": [
      "Entrada (5m): Despejar escritorio.",
      "Principal (40m): Hobby creativo o cocina.",
      "Postre (20m): Quedada o reto #friend."
    ],
    "ptT": "Menu Criativo em Alta",
    "ptD": "Invista sua ótima energia em criar algo real.",
    "ptS": "\"Criar e saborear em vez de rolar o feed.\"",
    "ptL": [
      "Entrada (5m): Organizar mesa.",
      "Principal (40m): Hobby criativo/receita.",
      "Sobremesa (20m): Marcar encontro real."
    ],
    "deT": "Kreativ- & Flow-Menü",
    "deD": "Nutze deine starke Energie für echte Kreation und Treffen.",
    "deS": "„Erschaffen statt endlos scrollen.“",
    "deL": [
      "Vorspeise (5m): Schreibtisch leeren.",
      "Hauptgang (40m): Kreativprojekt/Kochen.",
      "Dessert (20m): Echtes Treffen planen."
    ],
    "frT": "Menu Créatif & Plein Élan",
    "frD": "Mettez votre bel élan dans la création et le partage réel.",
    "frS": "« Créer plutôt que scroller passivement. »",
    "frL": [
      "Entrée (5 min) : Dégager le bureau.",
      "Plat (40 min) : Projet créatif/cuisine.",
      "Dessert (20 min) : Défi #friend."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_dopamine_menu_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });
  function detectLang() { var p = new URLSearchParams(window.location.search).get('lang'); if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase(); var nav = (navigator.language || 'en').slice(0, 2).toLowerCase(); return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en'; }
  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { var lk = locKey(); return (UI[lk] && UI[lk][key]) || UI.en[key] || ''; }
  function buildAxes() {
    var wrap = document.getElementById('axisList'); if (!wrap) return; wrap.textContent = ''; var lk = locKey();
    AXES.forEach(function (ax) {
      var row = document.createElement('div'); row.className = 'axis-row';
      var head = document.createElement('div'); head.className = 'axis-head';
      var lbl = document.createElement('label'); lbl.setAttribute('for', 'ax-' + ax.id); lbl.textContent = ax[lk] || ax.en;
      var val = document.createElement('span'); val.className = 'axis-val'; val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl); head.appendChild(val);
      var inp = document.createElement('input'); inp.type = 'range'; inp.min = '1'; inp.max = '5'; inp.value = String(state.vals[ax.id]); inp.id = 'ax-' + ax.id; inp.className = 'axis-range';
      inp.addEventListener('input', function () { state.vals[ax.id] = Number(inp.value); val.textContent = inp.value + ' / 5'; saveLocal(); });
      row.appendChild(head); row.appendChild(inp); wrap.appendChild(row);
    });
  }
  function compute() {
    var sum = 0; AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round((sum / 25) * 100);
    var band = pct < 42 ? 'low' : pct < 74 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }
  function renderResult(emit) {
    var inp = document.getElementById('noteInput'); state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'); var no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false; saveLocal();
    if (emit && typeof window.gtag === 'function') window.gtag('event', "dopamine_menu_complete", { tool_slug: "dopamine-menu-builder", result_band: res.band, locale: state.lang });
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals); if (typeof p.note === 'string') state.note = p.note; } catch (_) {} }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var val = t(el.getAttribute('data-i18n')); if (!val) return; if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val; });
    var back = document.getElementById('backLink'); if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    document.querySelectorAll('.bridge-card[href], .revenue-sticky-cta[href]').forEach(function (a) { try { var u = new URL(a.getAttribute('href'), window.location.origin); if (state.lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', state.lang); a.setAttribute('href', u.pathname + u.search + u.hash); } catch (_) {} });
    buildAxes(); if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) { select.value = state.lang; select.addEventListener('change', function () { state.lang = select.value; var u = new URL(window.location.href); u.searchParams.set('lang', state.lang); window.history.replaceState({}, '', u.toString()); applyI18n(); }); }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/dopamine-menu-builder.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "dopamine-menu-builder", filename: "dopabrain-dopamine-menu-builder-card.png",
          footerUrl: "dopabrain.com/portal/tools/dopamine-menu-builder.html",
          emoji: "🍽️", badge: "NEURO-HABIT DESIGN • DOPAMINE MENU BUILDER",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [{ label: "Healthy Boost", pct: res.pct, valueText: res.pct + '%', color: "#f59e0b" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#f59e0b", accent2: "#ec4899"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
