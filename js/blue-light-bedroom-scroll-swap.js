/* Bedside Phone Charging & 15-Min Analog Wind-Down Swap
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Bedside Phone Charging & 15-Min Analog Wind-Down Swap | DopaBrain",
    "metaDesc": "Promising \"just 5 minutes of Reels\" in bed and blinking at 1:20 AM? Audit 5 bedside-scroll triggers locally and design a painless 15-minute analog replacement (audio, dim book, hallway charger).",
    "kicker": "SLEEP HYGIENE • BEDSIDE PHONE CHARGING & 15-MIN ANALOG SWAP",
    "heroTitle": "Bedside Phone Charging & 15-Min Analog Wind-Down Swap",
    "heroLead": "Promising \"just 5 minutes of Reels\" in bed and blinking at 1:20 AM? Audit 5 bedside-scroll triggers locally and design a painless 15-minute analog replacement (audio, dim book, hallway charger).",
    "chip1": "5 Bedside Traps",
    "chip2": "15-Min Analog Swap",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR BEDSIDE SCREEN TRAPS (1 = PHONE-FREE, 5 = LATE-NIGHT SCROLL)",
    "step1Title": "What keeps pulling your phone onto the pillow every night?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 15-minute cozy analog swap tonight + exact spot where my phone will charge (100% local):",
    "ctaBtn": "Build My Phone-Free Bedtime Swap",
    "resultBadge": "STEP 2 • YOUR ZERO-WILLPOWER BEDSIDE SWAP PROTOCOL",
    "noteTitle": "My Tonight Analog Swap",
    "meterLabel": "Bedside Calm Score",
    "scriptTitle": "10 PM \"Dock & Swap\" Cue (Never Leave a Boring Void)",
    "stepsTitle": "3 Friction Fixes That Beat Midnight Scrolling Without Willpower",
    "stickyTitle": "Start a 30-min rain or brown-noise sleep timer, then dock your phone across the room.",
    "stickySub": "Open Free White Noise & Rain Player",
    "stickyBtn": "Play Bedtime Sound →",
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
    "title": "침대 위 스마트폰 끊기 & 15분 아날로그 수면 교체 플래너 | DopaBrain",
    "metaDesc": "침대에서 \"딱 5분만 쇼츠 보고 자야지\" 했다가 새벽 1시 20분이 되시나요? 5가지 침대 스마트폰 함정을 점검하고 의지력 없이 성공하는 충전 위치 변경 + 15분 아날로그 교체를 설계하세요.",
    "kicker": "수면 위생 · 침대 밖 충전 & 잠들기 15분 전 아날로그 교체 플래너",
    "heroTitle": "침대 위 스마트폰 끊기 & 15분 아날로그 수면 교체 플래너",
    "heroLead": "침대에서 \"딱 5분만 쇼츠 보고 자야지\" 했다가 새벽 1시 20분이 되시나요? 5가지 침대 스마트폰 함정을 점검하고 의지력 없이 성공하는 충전 위치 변경 + 15분 아날로그 교체를 설계하세요.",
    "chip1": "5가지 침대 폰 함정",
    "chip2": "15분 아날로그 교체",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 침대 위 스마트폰 습관 점검 (1 = 폰 프리, 5 = 새벽 스크롤)",
    "step1Title": "매일 밤 침대 위로 휴대폰을 다시 집어 들게 만드는 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 밤 폰 대신 즐길 15분 아날로그 루틴 + 휴대폰 충전 위치 (100% 로컬):",
    "ctaBtn": "내 침대 폰 프리 & 15분 교체 플랜 보기",
    "resultBadge": "2단계 • 의지력 없이 성공하는 침대 스마트폰 교체 프로토콜",
    "noteTitle": "오늘 밤 나의 15분 아날로그 교체",
    "meterLabel": "침실 수면 환경 지수",
    "scriptTitle": "지루함 없이 자연스럽게 폰을 내려놓는 밤 10시 전환 1줄",
    "stepsTitle": "의지력 싸움 없이 새벽 스크롤을 멈추는 3가지 환경 설계",
    "stickyTitle": "빗소리·브라운 노이즈를 켠 뒤 휴대폰을 침대 밖 충전기에 꽂고 편안히 누워 보세요.",
    "stickySub": "무료 백색소음·빗소리 플레이어 열기",
    "stickyBtn": "수면 사운드 켜기 →",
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
    "title": "床头手机断联与睡前15分钟模拟替代规划师 | DopaBrain",
    "heroTitle": "床头手机断联与 15 分钟睡前替代计划",
    "heroLead": "每天躺在床上发誓只刷 5 分钟，回过神已经凌晨一点多？本地评估 5 大床头刷屏诱因，靠移走充电线 + 15 分钟纸质书或雨声音频轻松脱瘾。",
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
    "metaDesc": "躺床上发誓“只刷 5 分钟短视频”，再一抬头已经凌晨 1:20？本地排查 5 大床头刷屏诱因，设计零意志力消耗的充电移位 + 15 分钟模拟替代。",
    "kicker": "睡眠卫生 • 床外充电与 15 分钟模拟替代",
    "chip1": "5 大床头陷阱",
    "chip2": "15 分钟模拟替代",
    "step1Badge": "第 1 步 • 审计床头看屏幕习惯（1 = 无手机，5 = 熬夜连刷）",
    "step1Title": "是什么每晚不断把手机重新拽回你的枕边？",
    "step1Sub": "回答与规划100%保留在本地浏览器，绝不向外发送信息。",
    "inputLabel": "选填：今晚我准备在睡前享受的 15 分钟模拟活动 + 手机远离床头充电位置（100% 本地）：",
    "ctaBtn": "生成无手机卧室与 15 分钟替代方案",
    "resultBadge": "第 2 步 • 你的零意志力床头替换协议",
    "noteTitle": "今晚我的 15 分钟模拟替代方案",
    "meterLabel": "卧室安静助眠指数",
    "scriptTitle": "不空虚顺滑切换的 10 点“停机与替代”口令",
    "stepsTitle": "不用死磕意志力就能停下熬夜刷屏的 3 个环境招数",
    "stickyTitle": "开启 30 分钟雨声或棕色白噪音睡眠定时，然后把手机充到房间另一头去。",
    "stickySub": "打开免费白噪音与雨声助眠播放器",
    "stickyBtn": "开启睡前白噪音 →"
  },
  "ja": {
    "title": "ベッドスマホ断ち＆就寝15分アナログ置換プランナー | DopaBrain",
    "heroTitle": "ベッドスマホ断ち＆15分アナログ置換設計",
    "heroLead": "布団の中で「5分だけ」と思いつつ深夜1時を過ぎていませんか？5つの枕元トラップを整理し、充電器を離す＋15分の読書・雨音への気持ちよい置換を作れます。",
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
    "metaDesc": "布団で「あと5分だけリール動画」と思いながら午前1時20分になっていますか？5つの枕元スマホ罠を点検し、意志力ゼロで成功する寝床外充電＋15分アナログ習慣を設計します。",
    "kicker": "睡眠衛生 • ベッド外充電＆15分アナログ置換",
    "chip1": "5つの枕元罠",
    "chip2": "15分アナログ置換",
    "step1Badge": "STEP 1 • 寝室でのスマホ習慣を評価（1 = 快適、5 = 深夜スクロール）",
    "step1Title": "毎晩枕元にスマホを引き戻してしまう原因は何ですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：今夜スマホ代わりに楽しむ15分アナログ習慣＋スマホを置く具体的な充電場所（100% ローカル）：",
    "ctaBtn": "枕元スマホフリー＆15分置換プラン作成",
    "resultBadge": "STEP 2 • 意志力ゼロの寝室スマホ置換プロトコル",
    "noteTitle": "今夜の私の15分アナログ置換",
    "meterLabel": "寝室の安眠静穏スコア",
    "scriptTitle": "退屈を作らず手放す22時「充電＆置換」合図",
    "stepsTitle": "我慢比べなしで深夜スクロールを止める3つの環境ハック",
    "stickyTitle": "30分の雨音やブラウンノイズ睡眠タイマーを流して、スマホを部屋の反対側へ置こう。",
    "stickySub": "無料ホワイトノイズ・雨音プレイヤーを開く",
    "stickyBtn": "睡眠サウンド →"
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
    "title": "Cargador Lejos de la Cama y Cambio Analógico de 15 Min | DopaBrain",
    "heroTitle": "Cargador Lejos de la Cama y Cambio Analógico de 15 Minutos",
    "heroLead": "¿Dices «solo 5 minutos» bajo las sábanas y terminas viendo la 1:20 AM? Diagnostica 5 trampas junto a la almohada en local y crea un sustituto analógico placentero.",
    "metaDesc": "¿Prometes «solo 5 minutos de Reels» en la cama y miras la hora a la 1:20 AM? Audita 5 trampas nocturnas en local y diseña un relevo analógico de 15 minutos sin fuerza de voluntad.",
    "kicker": "HIGIENE DEL SUEÑO • CARGA FUERA DE LA CAMA Y RELEVO ANALÓGICO",
    "chip1": "5 Trampas de Almohada",
    "chip2": "Cambio Analógico 15m",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TUS TRAMPAS DE PANTALLA EN LA CAMA (1 = LIBRE, 5 = DESVELO)",
    "step1Title": "¿Qué sigue trayendo el móvil encima de la almohada cada noche?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Mi relevo analógico grato de 15 min + el sitio exacto donde cargará el móvil (100 % local):",
    "ctaBtn": "Crear mi Cambio Nocturno Sin Móvil",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CAMA SIN PANTALLAS SIN ESFUERZO",
    "noteTitle": "Mi Relevo Analógico para Esta Noche",
    "meterLabel": "Calma del Dormitorio",
    "scriptTitle": "Señal de las 10 PM «Estacionar y Cambiar»",
    "stepsTitle": "3 Ajustes de Entorno Que Ganan al Scroll Nocturno Sin Fuerza de Voluntad",
    "stickyTitle": "Pon un temporizador de 30 min de lluvia o ruido marrón y deja el móvil cargando lejos.",
    "stickySub": "Abrir Reproductor Gratuito de Lluvia y Ruido Blanco",
    "stickyBtn": "Audio Nocturno →"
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
    "title": "Carregador Longe da Cama e Troca Analógica de 15 Min | DopaBrain",
    "heroTitle": "Carregador Longe da Cama e Troca Analógica de 15 Minutos",
    "heroLead": "Promete «só 5 minutos» na cama e de repente já é 1h20? Avalie 5 armadilhas ao lado do travesseiro localmente e monte uma substituição sem força de vontade.",
    "metaDesc": "Promete «só 5 minutinhos de Reels» na cama e pisca à 1h20 da manhã? Audite 5 gatilhos noturnos localmente e crie uma troca analógica gostosa de 15 min.",
    "kicker": "HIGIENE DO SONO • CELULAR LONGE DA CAMA E TROCA ANALÓGICA",
    "chip1": "5 Armadilhas na Cama",
    "chip2": "Troca Analógica 15m",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE AS ARMADILHAS DE TELA NA CAMA (1 = LIVRE, 5 = TELA TARDE)",
    "step1Title": "O que continua puxando seu celular para cima do travesseiro toda noite?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Minha troca analógica gostosa de 15 min hoje + local onde o celular vai carregar (100 % local):",
    "ctaBtn": "Montar Troca Noturna Sem Celular",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO NOTURNO SEM DEPENDER DE FORÇA DE VONTADE",
    "noteTitle": "Minha Troca Analógica de Hoje à Noite",
    "meterLabel": "Índice de Calma do Quarto",
    "scriptTitle": "Sinal das 22h «Conectar Longe e Trocar»",
    "stepsTitle": "3 Ajustes Físicos Que Vencem o Scroll Noturno Sem Esforço",
    "stickyTitle": "Ligue um timer de 30 min de chuva ou ruído marrom e deixe o celular longe da cama.",
    "stickySub": "Abrir Player Gratuito de Chuva e Ruído Branco",
    "stickyBtn": "Som Noturno →"
  },
  "de": {
    "title": "Handy-freies Bett & 15-Min-Analog-Tausch-Planer | DopaBrain",
    "heroTitle": "Handy-freies Bett & 15-Min-Analog-Planer",
    "heroLead": "Abends im Bett noch „5 Minuten“ versprechen und plötzlich ist es 1:20 Uhr? Prüfe 5 Nachttisch-Fallen lokal für Ladekabel auf Distanz plus angenehmes 15-Minuten-Analogritual.",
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
    "metaDesc": "Im Bett nur „kurz 5 Minuten Reels“ versprechen und plötzlich 1:20 Uhr nachts? Prüfe 5 Nachttisch-Trigger lokal für sanften 15-Min-Tausch ohne Willenskraft-Kampf.",
    "kicker": "SCHLAFHYGIENE • 15-MIN-ANALOG-TAUSCH",
    "chip1": "5 Bett-Trigger",
    "chip2": "15-Min-Analogtausch",
    "step1Badge": "SCHRITT 1 • BILDSCHIRM-FALLEN IM BETT PRÜFEN (1 = FREI, 5 = DAUERSCROLLEN)",
    "step1Title": "Was zieht dein Smartphone jede Nacht zurück aufs Kissen?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein 15-Min-Analog-Tausch heute + genauer Ladeplatz fern vom Bett (100 % lokal):",
    "ctaBtn": "Meinen handyfreien Abendtausch bauen",
    "resultBadge": "SCHRITT 2 • DEIN ANSTRENGUNGSFREIES NACHTTISCH-PROTOKOLL",
    "noteTitle": "Mein heutiger 15-Min-Analogtausch",
    "meterLabel": "Schlafzimmer-Ruhe-Score",
    "scriptTitle": "22-Uhr-„Andocken & Tauschen“-Satz (ohne öde Leere)",
    "stepsTitle": "3 Umgebungs-Hebel, die Mitternachts-Scrollen mühelos schlagen",
    "stickyTitle": "30 Min. Regen oder Brown Noise starten und Handy quer durchs Zimmer legen.",
    "stickySub": "Kostenlosen White-Noise- & Regen-Player öffnen",
    "stickyBtn": "Schlafklänge →"
  },
  "fr": {
    "title": "Téléphone Hors du Lit & Troc Analogique 15 Min | DopaBrain",
    "heroTitle": "Téléphone Hors du Lit & Rituel 15 Min",
    "heroLead": "Dire « juste 5 minutes » au lit puis réaliser qu’il est 1h20 ? Évaluez 5 pièges de chevet en local pour éloigner le chargeur et installer un vrai plaisir analogique de 15 min.",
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
    "metaDesc": "Promettre « juste 5 min de vidéos » au lit et finir à 1h20 du matin ? Auditez 5 pièges de table de chevet en local pour troquer sans effort votre écran contre 15 min apaisantes.",
    "kicker": "HYGIÈNE DU SOMMEIL • TROC ANALOGIQUE 15 MIN",
    "chip1": "5 pièges chevet",
    "chip2": "Troc analogique 15m",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES PIÈGES AU LIT (1 = LIBRE, 5 = SCROLL TARDIF)",
    "step1Title": "Qu’est-ce qui ramène encore votre téléphone sur l’oreiller chaque soir ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Mon troc agréable de 15 min + point de charge éloigné ce soir (100 % local) :",
    "ctaBtn": "Créer mon rituel du soir sans écran",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE CHEVET SANS EFFORT",
    "noteTitle": "Mon rituel analogique de ce soir",
    "meterLabel": "Indice calme de la chambre",
    "scriptTitle": "Signal de 22h « Je branche loin et j’échange »",
    "stepsTitle": "3 réglages physiques qui battent le scroll sans volonté héroïque",
    "stickyTitle": "Lancez 30 min de pluie ou bruit brun puis posez le mobile loin du lit.",
    "stickySub": "Ouvrir le lecteur Bruit Blanc & Pluie gratuit",
    "stickyBtn": "Son du soir →"
  },
  "ru": {
    "title": "План зарядки телефона вне кровати и 15-мин аналоговой замены | DopaBrain",
    "heroTitle": "План зарядки телефона вне кровати и 15-мин аналоговой замены",
    "heroLead": "Уберите ночной скроллинг без силы воли: зарядка в другом углу и 15 минут чтения или аудио.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "बेडसाइड फ़ोन चार्जिंग और 15-मिनट एनालॉग स्वैप प्लान | DopaBrain",
    "heroTitle": "बेडसाइड फ़ोन चार्जिंग और 15-मिनट एनालॉग स्वैप प्लान",
    "heroLead": "फ़ोन दूर चार्ज कर और 15-मिनट किताब/ऑडियो स्वैप से रात की स्क्रॉलिंग छोड़ें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Rencana Cas HP Luar Kasur & Tukar Analog 15 Menit | DopaBrain",
    "heroTitle": "Rencana Cas HP Luar Kasur & Tukar Analog 15 Menit",
    "heroLead": "Hentikan scroll tengah malam tanpa paksaan dengan cas di seberang kamar dan ritual 15 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Yatak Dışı Telefon Şarjı ve 15 Dk Analog Değişim Planı | DopaBrain",
    "heroTitle": "Yatak Dışı Telefon Şarjı ve 15 Dk Analog Değişim Planı",
    "heroLead": "Şarjı uzağa taşıyıp 15 dakikalık sakin analog rutinle gece kaydırmayı bırakın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "arm_reach_charger",
    "en": "Arm’s-Reach Charging Cable — Phone sitting 6 inches from your pillow begging for \"one quick check\"",
    "ko": "손 닿는 충전기 — 베개 바로 옆에 충전 케이블이 있어 무의식적으로 집어 듦",
    "zh": "充电线伸手就够到 — 手机就躺在离枕头 15 厘米处勾引你“只看一眼”",
    "ja": "手が届く充電器 — 枕元15cmにケーブルがあり無意識に「ちょっと確認」してしまう",
    "de": "Ladekabel in Armreichweite — Handy liegt 15 cm vom Kissen und lockt zum „kurzen Check“",
    "fr": "Chargeur à portée de main — Téléphone à 15 cm de l’oreiller qui invite au « petit coup d’œil »",
    "es": "Cable al alcance de la mano — Móvil a 15 cm de la almohada rogando «un vistazo rápido»",
    "pt": "Cabo ao alcance do braço — Celular a um palmo do travesseiro pedindo «só uma espiada»"
  },
  {
    "id": "phone_as_alarm_excuse",
    "en": "\"It’s My Alarm\" Excuse — Keeping the phone in bed because you have no $10 standalone alarm clock",
    "ko": "알람 핑계 — 별도 탁상시계가 없어 알람 때문에 폰을 머리맡에 둘 수밖에 없음",
    "zh": "拿“要当闹钟”当借口 — 因为舍不得花几十块买独立小闹钟只好放床头",
    "ja": "目覚まし代わりの言い訳 — 置き時計がないせいで枕元にスマホを置くしかない",
    "de": "„Es ist mein Wecker“-Ausrede — Kein separater Wecker da, also bleibt das Handy am Bett",
    "fr": "Excuse du réveil — Garder le téléphone au lit faute d’un simple réveil indépendant",
    "es": "Excusa de «es mi despertador» — Tener el móvil en cama por no usar un reloj simple de 10 $",
    "pt": "Desculpa do «é meu alarme» — Deixar o aparelho na cama por falta de um despertador barato"
  },
  {
    "id": "no_cozy_replacement",
    "en": "Trying to Stare at the Ceiling — Dropping the phone with ZERO pleasant analog substitute ready",
    "ko": "대체 즐길거리 부재 — 폰을 내려놓아도 대신 즐길 책·오디오가 없어 심심해서 다시 켬",
    "zh": "干盯着天花板发呆 — 放下手机却没备好舒服替代品，无聊三分钟又拿回来",
    "ja": "楽しい代替習慣なし — スマホを置いても代わりの本や音声がなく退屈でまた開く",
    "de": "Kein gemütlicher Ersatz — Handy weglegen, aber aus purer Langeweile sofort wieder holen",
    "fr": "Aucun substitut apaisant — Poser l’écran face au vide ennuyeux puis le reprendre aussitôt",
    "es": "Mirar el techo sin sustituto — Dejar el teléfono sin tener nada ameno y analógico listo",
    "pt": "Olhar para o teto sem opção — Largar o celular sem nenhum substituto agradável pronto"
  },
  {
    "id": "autoplay_short_video",
    "en": "Infinite Autoplay Feeds — Algorithmic short videos firing fresh dopamine right when melatonin should rise",
    "ko": "무한 자동재생 쇼츠 — 멜라토닌이 나올 시간에 강한 도파민 자극이 계속 쏟아짐",
    "zh": "无限连播短视频流 — 该分泌褪黑素的夜晚却持续被高刺激算法投喂多巴胺",
    "ja": "無限自動再生フィード — メラトニンが出る時間帯に強い刺激動画を浴び続ける",
    "de": "Endlos-Autoplay — Algorithmus-Clips feuern Dopamin genau dann, wenn Melatonin steigen soll",
    "fr": "Défilement infini — Les vidéos enchaînées relancent la dopamine à l’heure de la mélatonine",
    "es": "Reproducción automática infinita — Vídeos cortos disparando dopamina justo al subir la melatonina",
    "pt": "Autoplay infinito — Vídeos curtos soltando dopamina exatamente na hora da melatonina"
  },
  {
    "id": "morning_bed_scroll",
    "en": "30-Min Morning Bed Scroll — Starting every day tangled in feeds before your feet hit the floor",
    "ko": "아침 이불 속 스크롤 — 눈 뜨자마자 30분간 침대에서 피드를 보며 하루를 지쳐서 시작함",
    "zh": "早上赖床连刷半小时 — 一天还没下地就先在被窝里刷得疲惫麻木",
    "ja": "朝ベッドで30分閲覧 — 起き上がる前からタイムラインに絡め取られて疲れる",
    "de": "30 Min. Morgenscroll — Schon vorm Aufstehen im Bett in Feeds verheddern und erschöpfen",
    "fr": "Scroll matinal de 30 min — Démarrer chaque journée épuisé(e) avant même de poser le pied au sol",
    "es": "Scroll matinal de 30 min — Empezar cada mañana enredado en feeds antes de pisar el suelo",
    "pt": "Scroll matinal de 30 min — Começar todo dia preso no feed antes de levantar da cama"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Strong Bedside Scroll Pull — Move the Charger 8 Feet Away & Pre-Place a Cozy 15-Min Swap",
      "D": "Sleep neuroscience (Chang et al.) shows bright interactive screens before bed delay melatonin, shorten REM sleep, and impair next-morning alertness. Environment beats willpower: docking your phone across the room (or using a $10 alarm clock) + placing a cozy paperback or audio timer solves the loop effortlessly.",
      "S": "\"At 10:30 PM my phone goes to bed on the dresser—and I get 15 cozy minutes of dim-light paper reading or calm rain audio.\"",
      "L": [
        "Move your charging cable across the room (or outside the bedroom with a cheap standalone alarm clock) tonight—make scrolling require standing up.",
        "Pre-place ONE genuinely enjoyable analog swap on your nightstand (fiction paperback, e-ink reader on warm dim light, or sleep-timer audiobook/rain).",
        "Turn on automatic Grayscale + Downtime 45 minutes before bed so feeds look instantly dull."
      ]
    },
    "ko": {
      "T": "침대 스크롤 강함 — 충전기를 침대 밖 2m 거리로 옮기고 베개 옆에 포근한 15분 대체 루틴을 미리 두세요",
      "D": "하버드 수면 연구(Chang 등)에 따르면 취침 전 밝은 인터랙티브 화면은 멜라토닌 분비를 지연시키고 REM 수면과 다음 날 각성을 떨어뜨립니다. 의지력 대신 충전기를 침대에서 두 걸음 밖으로 옮기고 종이책·라디오·오디오북을 미리 두면 습관이 자연스럽게 바뀝니다.",
      "S": "\"밤 10시 반이면 휴대폰도 책상 위 충전기에서 재우고, 나는 은은한 조명 아래 15분 종이책이나 잔잔한 빗소리를 즐긴다.\"",
      "L": [
        "오늘 밤 충전 케이블을 침대에서 일어나야 닿는 책상·서랍장 위로 옮기세요(탁상 알람시계를 두면 완벽합니다).",
        "침대 옆엔 지루한 공백 대신 진짜 즐길 수 있는 1가지(가벼운 소설 종이책·따뜻한 조명의 이북리더·타이머 오디오)를 미리 놓아 두세요.",
        "취침 45분 전 자동 흑백(그레이스케일) 모드를 예약해 두면 피드 매력이 즉시 반감됩니다."
      ]
    },
    "zh": {
      "T": "床头手机黏性极强 — 今晚就把充电线移出两米外 + 床头放好舒适 15 分钟替代物",
      "D": "睡眠神经科学（Chang 等）发现：睡前使用发光交互屏幕会推迟褪黑素、缩短 REM 睡眠并拉低次日清晨敏锐度。靠环境改掉它最省力：把充电器搬到卧室对角（或卧室门外配小闹钟），枕边预先放好纸质小说或助眠音频。",
      "S": "“晚上 10:30 手机到斗柜上去睡觉，而我享受 15 分钟暖黄小灯下的纸质阅读或淅沥雨声。”",
      "L": [
        "今晚立刻把充电线插去卧室另一端或客厅（配合便宜独立闹钟），让刷手机必须下床站起来。",
        "在床头提前摆好 1 件你真喜欢享受的东西（轻小说、暖光墨水屏，或带睡眠定时的有声书/雨声）。",
        "睡前 45 分钟让手机自动进入纯黑白色彩 + 停用时间模式，屏幕瞬间索然无味。"
      ]
    },
    "ja": {
      "T": "枕元スマホ習慣が強い — 今夜ケーブルを2m先へ移し楽しい15分代替を先に置こう",
      "D": "ハーバード大などの睡眠研究（Changら）では就寝前の明るい画面操作がメラトニン分泌を遅らせ翌朝の覚醒を下げると示されています。我慢ではなく充電場所を部屋の外・離れた机に移し、楽しい紙の本や音声を用意すれば自然に置き換わります。",
      "S": "「22時30分にスマホは離れた棚の上で眠らせ、私は暖かい間接照明で15分の読書か雨音を楽しむ。」",
      "L": [
        "今夜から充電ケーブルをベッドから立ち上がらないと届かない場所（別室や対角の机＋置時計）へ移す。",
        "枕元に退屈しのぎになる楽しみを1つだけ置く（軽い小説・暖色ライトの電子ペーパー・タイマー付き音声）。",
        "就寝45分前に自動グレースケール（白黒画面）と休止時間を予約し画面の魅力を落とす。"
      ]
    },
    "de": {
      "T": "Starker Bett-Scroll-Sog — Ladekabel 2–3 Meter weg & 15-Min-Analogtausch bereitlegen",
      "D": "Schlafforschung (Chang et al.) zeigt: Helle interaktive Screens vorm Bett verzögern Melatonin und dämpfen die Morgen-Wachheit. Umgebung schlägt Willenskraft: Kabel quer durchs Zimmer legen plus angenehmes Buch oder Audio bereitstellen.",
      "S": "„Um 22:30 Uhr schläft mein Handy auf der Kommode – und ich genieße 15 ruhige Minuten mit gedimmtem Buch oder Regenklang.“",
      "L": [
        "Lege das Ladekabel heute Abend ans andere Zimmerende (mit simplem Wecker), sodass Scrollen Aufstehen erfordert.",
        "Lege genau EINE wirklich angenehme Alternative bereit (Taschenbuch, warm gedimmter E-Reader oder Sleep-Timer-Audio).",
        "Aktiviere 45 Min. vor dem Schlafen automatische Graustufen + Auszeit."
      ]
    },
    "fr": {
      "T": "Forte attraction de l’écran au lit — Éloignez le câble à 2–3 m + préparez un vrai troc",
      "D": "Les neurosciences du sommeil (Chang et al.) montrent que les écrans lumineux retardent la mélatonine et alourdissent le réveil. Éloigner le chargeur et poser un vrai plaisir calme sur la table de chevet remplace l’habitude sans forcer.",
      "S": "« À 22h30 mon téléphone dort sur la commode — moi je profite de 15 min douces de lecture papier ou pluie calme. »",
      "L": [
        "Déplacez votre chargeur de l’autre côté de la pièce dès ce soir (avec un petit réveil indépendant).",
        "Posez UN vrai plaisir analogique sur votre table de nuit (roman léger, liseuse lumière chaude ou audio minuté).",
        "Programmez le passage automatique en niveaux de gris 45 min avant le coucher."
      ]
    },
    "es": {
      "T": "Fuerte imán nocturno — Aleja el cargador 2,5 metros y deja un relevo grato en la mesa",
      "D": "La neurociencia del sueño (Chang et al.) muestra que pantallas brillantes antes de dormir retrasan la melatonina y acortan el REM. El entorno vence a la voluntad: cargar el móvil lejos + dejar un libro ligero o audio con temporizador corta el hábito sin esfuerzo.",
      "S": "«A las 10:30 PM mi móvil duerme en la cómoda — y yo gano 15 minutos cómodos de lectura en luz tenue o audio de lluvia.»",
      "L": [
        "Mueve el cable de carga al otro extremo del cuarto (o fuera, usando un despertador simple) para que mirar exija levantarse.",
        "Deja en la mesita UN sustituto realmente apetecible (novela ligera, e-reader en luz cálida tenue o audiolibro con apagado).",
        "Activa Escala de Grises automática + Descanso 45 minutos antes de acostarte para volver aburrido el feed."
      ]
    },
    "pt": {
      "T": "Forte puxão noturno — Mova o carregador para 2,5 m longe e deixe uma troca gostosa pronta",
      "D": "Estudos do sono (Chang et al.) provam que telas interativas à noite atrasam melatonina e cortam o sono REM. Ambiente vence força de vontade: carregar longe da cama + livro leve ou áudio com timer resolve sem atrito.",
      "S": "«Às 22h30 meu celular vai dormir longe da cama — e eu ganho 15 minutos gostosos de livro leve ou som de chuva.»",
      "L": [
        "Mude o carregador para o outro lado do quarto (ou fora dele com um despertador simples) — obrigando a levantar para pegar.",
        "Deixe na mesa de cabeceira UMA troca prazerosa já posicionada (livro leve em papel, e-reader em luz baixa ou áudio com timer).",
        "Ative Escala de Cinza automática + Modo Sono 45 minutos antes de deitar para o feed perder graça na hora."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Almost Phone-Free — Add Automatic Grayscale & Keep Phone Face-Down Across Room",
      "D": "Adding tiny physical distance preserves 30+ extra minutes of deep sleep every night.",
      "S": "\"Out of arm’s reach, out of midnight autopilot.\"",
      "L": [
        "Switch on Bedtime Grayscale at 10 PM.",
        "Queue a calm podcast or rain sound BEFORE getting under the covers.",
        "Enjoy waking up without instant morning feed noise."
      ]
    },
    "ko": {
      "T": "거의 폰 프리 — 자동 흑백 모드와 충전 위치 1m 이동만 더해 주세요",
      "D": "단 1~2m의 물리적 거리만 두어도 매일 밤 30분 이상의 숙면을 되찾을 수 있습니다.",
      "S": "\"손 닿지 않는 곳에 두면 새벽 자동 스크롤은 저절로 멈춘다.\"",
      "L": [
        "밤 10시 자동 흑백 모드를 켜 두세요.",
        "이불에 들어가기 전에 편안한 오디오나 빗소리를 미리 재생해 두세요.",
        "아침에 눈 뜨자마자 피드 대신 상쾌한 공기로 하루를 열어 보세요."
      ]
    },
    "zh": {
      "T": "接近无手机卧室 — 加上自动黑白屏幕与远距离扣放即可锁死好睡",
      "D": "哪怕多出短短两米的物理距离，每晚都能稳稳多守住 30 分钟以上深度睡眠。",
      "S": "“伸手够不着，深夜自动驾驶刷屏也就自动停工。”",
      "L": [
        "每天晚上 10 点让屏幕自动切换成灰阶黑白显示。",
        "钻被窝前先点好平静播客或雨声，省得躺下后再摸黑找。",
        "享受早上睁眼不被消息噪音突袭的清爽早晨。"
      ]
    },
    "ja": {
      "T": "ほぼスマホフリー — 自動白黒モードと1〜2mの距離追加で仕上げよう",
      "D": "ほんの1〜2m離すだけで毎晩30分以上の深い睡眠を取り戻せます。",
      "S": "「手が届かなければ、深夜の無意識スクロールも自然と止まる。」",
      "L": [
        "毎晩22時に画面が自動でグレースケールになるよう設定する。",
        "布団に入る前に穏やかな音声や雨音を再生し終えてから横になる。",
        "朝起きた瞬間からSNSノイズに晒されない爽快さを味わう。"
      ]
    },
    "de": {
      "T": "Fast handyfrei — Automatische Graustufen & Handy außer Reichweite legen",
      "D": "Schon ein paar Schritte Abstand sichern dir jede Nacht rund 30+ Minuten tieferen Schlaf.",
      "S": "„Außer Reichweite heißt raus aus dem Mitternachts-Autopilot.“",
      "L": [
        "Graustufen-Automatik fest auf 22 Uhr legen.",
        "Ruhigen Podcast oder Regenklang VOR dem Einkuscheln starten.",
        "Den ruhigen Morgen ohne sofortigen Feed-Lärm genießen."
      ]
    },
    "fr": {
      "T": "Presque libéré(e) — Ajoutez les niveaux de gris et posez à distance",
      "D": "Ajouter quelques pas de distance physique préserve facilement 30 min de sommeil profond par nuit.",
      "S": "« Hors de portée de main, hors du pilote automatique de minuit. »",
      "L": [
        "Activez le mode niveaux de gris automatique à 22h.",
        "Lancez podcast calme ou pluie AVANT de vous glisser sous les draps.",
        "Savourez des réveils clairs sans bruit numérique immédiat."
      ]
    },
    "es": {
      "T": "Casi libre de pantallas — Añade escala de grises y deja el móvil boca abajo lejos",
      "D": "Unos pocos pasos de distancia física devuelven 30+ minutos extra de sueño profundo cada noche.",
      "S": "«Fuera del alcance del brazo, fuera del piloto automático nocturno.»",
      "L": [
        "Activa Escala de Grises nocturna a las 10 PM.",
        "Prepara tu pódcast o lluvia suave ANTES de meterte bajo las sábanas.",
        "Disfruta despertar sin ruido inmediato de notificaciones."
      ]
    },
    "pt": {
      "T": "Quase sem telas — Ative tons de cinza e deixe o celular longe e virado",
      "D": "Alguns metros de distância física devolvem 30+ minutos extras de sono profundo por noite.",
      "S": "«Fora do alcance da mão, fora do piloto automático da madrugada.»",
      "L": [
        "Ligue Escala de Cinza automática às 22h.",
        "Escolha seu áudio calmo ou chuva ANTES de deitar.",
        "Curta acordar sem barulho imediato de redes logo cedo."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Sanctuary Bedroom — Restorative Screen-Free Wind-Down",
      "D": "Your bedroom cues deep sleep immediately every night.",
      "S": "\"My bed is reserved for sleep and genuine rest.\"",
      "L": [
        "Keep your phone docked outside arm’s reach.",
        "Keep a favorite light book on your nightstand.",
        "Enjoy sharper, calmer mornings."
      ]
    },
    "ko": {
      "T": "완벽한 수면 성소 — 화면 없는 포근한 취침 리듬입니다",
      "D": "침실이 온전한 휴식 공간으로 자리 잡아 매일 밤 깊게 잠들고 있습니다.",
      "S": "\"내 침대는 오직 숙면과 온전한 휴식만을 위한 공간이다.\"",
      "L": [
        "침대 밖 충전 습관을 계속 지켜 나가세요.",
        "침대 옆 가벼운 독서 루틴을 이어 가세요.",
        "한결 맑고 차분한 아침 컨디션을 누리세요."
      ]
    },
    "zh": {
      "T": "纯净睡眠圣地 — 无屏温和的睡前过渡",
      "D": "你的卧室每晚都在第一时间向大脑发出踏实入睡的信号。",
      "S": "“我的床铺只留给熟睡与真正的休息。”",
      "L": [
        "继续让手机留在伸手够不着的充电处。",
        "在床头常放一本轻松好看的纸质读物。",
        "尽情享受更清醒安定的每个早晨。"
      ]
    },
    "ja": {
      "T": "安眠の聖域 — 画面なしの穏やかな就寝ルーティン",
      "D": "寝室が毎晩自然と深い眠りの合図を脳に届けられています。",
      "S": "「私のベッドはただ深い眠りと純粋な休息だけの場所。」",
      "L": [
        "スマホは手の届かない場所での充電を続ける。",
        "枕元に心地よい軽い紙の本を1冊置いておく。",
        "すっきり整った爽やかな朝を楽しみ続ける。"
      ]
    },
    "de": {
      "T": "Schlaf-Heiligtum — Erholsames Runterfahren ohne Bildschirm",
      "D": "Dein Schlafzimmer sendet jeden Abend sofort das klare Signal für tiefen Schlaf.",
      "S": "„Mein Bett ist ausschließlich für Schlaf und echte Ruhe reserviert.“",
      "L": [
        "Handy dauerhaft außerhalb der Reichweite laden lassen.",
        "Ein angenehmes leichtes Buch am Nachttisch bereithalten.",
        "Klarere, ruhigere Morgen genießen."
      ]
    },
    "fr": {
      "T": "Chambre sanctuaire — Transition apaisée sans écran",
      "D": "Votre chambre envoie chaque soir le signal immédiat d’un sommeil profond et réparateur.",
      "S": "« Mon lit est réservé au sommeil et au vrai repos. »",
      "L": [
        "Gardez le téléphone en charge hors de portée.",
        "Conservez un livre léger agréable sur la table de chevet.",
        "Profitez de matins plus nets et sereins."
      ]
    },
    "es": {
      "T": "Dormitorio santuario — Cierre nocturno limpio y reparador",
      "D": "Tu habitación asocia la cama de inmediato con sueño profundo todas las noches.",
      "S": "«Mi cama está reservada para dormir y descansar de verdad.»",
      "L": [
        "Mantén el cargador fuera del alcance desde la almohada.",
        "Conserva un libro ligero en la mesita de noche.",
        "Disfruta mañanas más despejadas y serenas."
      ]
    },
    "pt": {
      "T": "Quarto santuário — Desaceleração limpa e restauradora",
      "D": "Seu quarto sinaliza descanso imediato ao cérebro todas as noites.",
      "S": "«Minha cama é reservada para sono e repouso verdadeiro.»",
      "L": [
        "Mantenha o carregador longe do travesseiro.",
        "Guarde uma leitura leve na cabeceira.",
        "Aproveite manhãs mais nítidas e tranquilas."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_bedside_swap_v1";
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
      window.gtag('event', "bedside_scroll_swap_complete", {
        tool_slug: "blue-light-bedroom-scroll-swap",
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
      var shareUrl = "https://dopabrain.com/portal/tools/blue-light-bedroom-scroll-swap.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "blue-light-bedroom-scroll-swap",
        filename: "dopabrain-blue-light-bedroom-scroll-swap-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#6366f1",
        accent2: "#14b8a6"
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
