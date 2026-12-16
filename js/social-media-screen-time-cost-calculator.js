/* Social Media Screen-Time Cost Calculator — Reclaim Your Year */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Social Media Screen-Time Cost Calculator — Reclaim Your Year | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "DIGITAL WELLNESS • SCREEN-TIME RECLAIM CALCULATOR",
    "heroTitle": "Social Media Screen-Time Cost Calculator — Reclaim Your Year",
    "heroLead": "Tiny 20-minute scroll pockets quietly compound into 500+ hours a year. Audit 5 scroll leaks locally to unlock a clean 90-second reclaim rule.",
    "chip1": "5 Scroll Leaks",
    "chip2": "Annual Hours Saved",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR 5 SCROLL TRIGGERS (1 = RARE, 5 = DAILY AUTO-PILOT)",
    "step1Title": "Where does unnoticed screen time slip away most often?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The #1 real-world project you would fund with +1 saved hour/day (100% local):",
    "ctaBtn": "Calculate My Annual Reclaim Potential",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR RECLAIM SCORE & FRICTION CIRCUIT BREAKER",
    "noteTitle": "Your Private Local Note",
    "meterLabel": "Offline Attention Ownership Score",
    "scriptTitle": "90-Second Friction Rule To Reclaim 200+ Hours In 2027",
    "stepsTitle": "3 Zero-Willpower Phone Tweaks Today",
    "storyBtn": "Save 1080×1920 Reclaim Card (PNG)",
    "copyBtn": "Copy Rule",
    "shareBtn": "Challenge a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Want to start your first focused offline session right now?",
    "stickySub": "Launch the free Digital Detox Timer with soundscapes",
    "stickyBtn": "Detox Timer →",
    "metaDesc": "See how daily short-form scrolling adds up across 2027—and calculate exact hours, sleep, and full weekends reclaimed cleanly.",
    "copied": "Reclaim rule copied!",
    "shared": "Challenge link copied!",
    "savedCard": "Reclaim Card saved!"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "규칙 복사",
    "shareBtn": "친구와 챌린지",
    "copied": "디지털 디톡스 규칙을 복사했습니다!",
    "shared": "챌린지 링크를 복사했습니다!",
    "savedCard": "스크린타임 회수 카드를 저장했습니다!",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "step1Sub": "모든 입력값은 내 브라우저 안에만 저장되며 외부 서버로 절대 전송되지 않습니다.",
    "noteTitle": "내 비공개 메모",
    "storyBtn": "1080×1920 시간 회수 카드 (PNG)",
    "title": "스크린타임·숏폼 연간 시간 손실 계산기 | DopaBrain",
    "metaDesc": "하루 무심코 보는 숏폼·SNS 90분이 1년이면 547시간! 5가지 폰 중독 누수를 점검하고 시간 회수 카드를 저장하세요.",
    "kicker": "디지털 디톡스 • 연간 스크린타임 계산기",
    "heroTitle": "스크린타임·숏폼 연간 시간 손실 계산기",
    "heroLead": "잠깐씩 보는 릴스·쇼츠 20분이 모여 1년 수백 시간이 됩니다. 5가지 스크롤 습관을 점검하고 올해 되찾을 수 있는 시간을 확인하세요.",
    "step1Title": "나도 모르게 폰 화면에 시간이 가장 많이 새는 5가지 순간은?",
    "ctaBtn": "내가 되찾을 연간 시간 계산하기",
    "meterLabel": "오프라인 주의력 주도권 지수",
    "scriptTitle": "의지력 없이 연간 200시간 되찾는 90초 마찰 규칙",
    "stepsTitle": "오늘 폰 설정에서 바로 할 3가지 1분 조정",
    "stickyTitle": "지금 바로 첫 집중 디톡스 타이머를 켜볼까요?",
    "stickySub": "백색소음·감각 리셋 디지털 디톡스 타이머 무료 사용",
    "stickyBtn": "디톡스 타이머 →",
    "chip1": "5가지 스크롤 누수",
    "chip2": "연간 절약 시간",
    "step1Badge": "1단계 • 5가지 무의식 스크롤 유발 점검 (1 = 드묾, 5 = 매일 자동 실행)",
    "inputLabel": "선택: 하루 1시간을 되찾았을 때 투자하고 싶은 1순위 현실 목표 (로컬):",
    "resultBadge": "2단계 • 오프라인 집중 주도권 & 90초 마찰 차단기"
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
    "title": "SNSスクリーンタイム年間損失計算機 | DopaBrain",
    "heroTitle": "SNS・ショート動画 年間時間損失シミュレーター",
    "ctaBtn": "取り戻せる年間時間を計算する",
    "meterLabel": "オフライン集中主権スコア",
    "storyBtn": "1080×1920 カード保存 (PNG)",
    "metaDesc": "毎日のショート動画やSNSの「ながら見」が2027年1年間で何時間・何日分に積み上がるかを計算し、90秒の取り戻しルールを提案。",
    "kicker": "デジタルウェルネス • 画面時間コスト計算機",
    "heroLead": "1日20分のスキマ閲覧の積み重ねが年間500時間を超えます。5つの無意識スクロール漏れを診断し、年間200時間以上を取り戻すルールを作りましょう。",
    "chip1": "5つのスクロール漏れ",
    "chip2": "年間回収時間",
    "step1Badge": "STEP 1 • 5つのスマホ習慣を診断（1 = まれ, 5 = 毎日無意識）",
    "inputLabel": "任意：1日1時間取り戻したら始めたい一番のリアル目標（ローカル）：",
    "resultBadge": "STEP 2 • 時間の主導権スコア & 90秒ブレーカー",
    "scriptTitle": "2027年に年間200時間以上を取り戻す90秒の物理摩擦ルール",
    "stepsTitle": "意志力ゼロで今日できるスマホ設定 3選",
    "stickyTitle": "今すぐ最初の「画面オフ集中ブロック」を始めてみませんか？",
    "stickySub": "環境音付き 無料デジタルデトックスタイマーを起動",
    "stickyBtn": "タイマーを開く →",
    "step1Title": "無意識のスクリーン時間が一番漏れている場面はどこですか？"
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
    "title": "社交媒体刷屏时间成本与年节省计算器 | DopaBrain",
    "heroTitle": "刷屏时间黑洞与年度夺回计算器",
    "ctaBtn": "测算我一年能抢回多少小时",
    "meterLabel": "注意力自主权得分",
    "storyBtn": "保存 1080×1920 夺回卡片 (PNG)",
    "metaDesc": "看看每天刷短视频的碎片时间在 2027 年会累计成多少小时，并算出你能轻松拿回的整块睡眠与周末时间。",
    "kicker": "数字健康 • 屏幕时间成本与时间赎回计算器",
    "heroLead": "零碎的20分钟刷屏一年就能悄悄吞掉500+小时。本地体检5大滑屏黑洞，解锁无需靠意志力的90秒夺回规则。",
    "chip1": "5大刷屏黑洞",
    "chip2": "全年可收回小时数",
    "step1Badge": "STEP 1 • 评估 5 个无意识刷屏诱因（1 = 极少，5 = 每天自动开启）",
    "inputLabel": "选填：如果每天省出 1 小时，你最想投入的现实热爱（仅本地）：",
    "resultBadge": "STEP 2 • 离线专注掌控分 & 物理阻断断路器",
    "scriptTitle": "2027 夺回 200+ 小时的 90 秒零意志力阻断法",
    "stepsTitle": "今天零意志力就能改好的 3 个手机设置",
    "stickyTitle": "想要现在就开始你的第一段专注离线时间吗？",
    "stickySub": "启动自带白噪音的免费数字排毒计时器",
    "stickyBtn": "开启计时器 →",
    "step1Title": "你平时最容易在哪里不知不觉刷掉大把时间？"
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
    "title": "Calculadora de Tiempo en Redes y Pantallas | DopaBrain",
    "heroTitle": "Calculadora del Coste Anual en Redes Sociales",
    "ctaBtn": "Calcular Horas Recuperables",
    "meterLabel": "Control de Atención Offline",
    "storyBtn": "Guardar Tarjeta 1080×1920",
    "metaDesc": "Descubre cuántas horas y fines de semana consume el scroll breve en 2027 y calcula cuánto puedes recuperar con reglas simples.",
    "kicker": "BIENESTAR DIGITAL • COSTO DEL TIEMPO EN PANTALLA",
    "heroLead": "Pequeños ratos de 20 min de scroll suman más de 500 horas al año. Audita 5 fugas en local y activa una regla de 90 segundos sin fuerza de voluntad.",
    "chip1": "5 Fugas de Scroll",
    "chip2": "Horas Anuales Ganadas",
    "step1Badge": "PASO 1 • AUDITA 5 DETONANTES (1 = RARO, 5 = PILOTO AUTOMÁTICO)",
    "inputLabel": "Opcional: Tu proyecto #1 con +1 hora libre al día (local):",
    "resultBadge": "PASO 2 • TU PUNTUACIÓN Y CORTACIRCUITOS DE 90s",
    "scriptTitle": "Regla de fricción de 90s para recuperar 200+ horas en 2027",
    "stepsTitle": "3 ajustes del teléfono hoy sin fuerza de voluntad",
    "stickyTitle": "¿Quieres iniciar ahora tu primer bloque libre de pantallas?",
    "stickySub": "Abre el Temporizador de Detox Digital gratuito con sonido",
    "stickyBtn": "Abrir Timer →",
    "step1Title": "¿Dónde se escapa con más frecuencia tu tiempo en pantalla?"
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
    "title": "Calculadora do Custo de Tempo nas Redes Sociais | DopaBrain",
    "heroTitle": "Calculadora de Tempo Perdido no Celular",
    "ctaBtn": "Calcular Horas Recuperáveis no Ano",
    "meterLabel": "Autonomia de Atenção Offline",
    "storyBtn": "Salvar Card 1080×1920",
    "metaDesc": "Veja quantas horas e fins de semana o scroll rápido consome em 2027 e calcule exatamente quanto você recupera com 3 ajustes.",
    "kicker": "BEM-ESTAR DIGITAL • CUSTO DO TEMPO DE TELA",
    "heroLead": "Pausas curtas de 20 min somam mais de 500 horas no ano. Audite 5 ralos de scroll localmente e ganhe uma regra de fricção de 90s.",
    "chip1": "5 Ralos de Scroll",
    "chip2": "Horas Recuperadas/Ano",
    "step1Badge": "PASSO 1 • AUDITE SEUS 5 GATILHOS (1 = RARO, 5 = AUTOMÁTICO)",
    "inputLabel": "Opcional: Seu projeto real #1 se ganhasse +1h livre por dia:",
    "resultBadge": "PASSO 2 • ÍNDICE DE ATENÇÃO & DISJUNTOR DE 90s",
    "scriptTitle": "Regra de 90s para recuperar 200+ horas em 2027",
    "stepsTitle": "3 ajustes no celular hoje sem força de vontade",
    "stickyTitle": "Quer começar sua primeira sessão offline focada agora?",
    "stickySub": "Abra o Timer de Detox Digital gratuito com paisagens sonoras",
    "stickyBtn": "Abrir Timer →",
    "step1Title": "Onde seu tempo de tela escorre sem perceber com mais frequência?"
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
    "title": "Bildschirmzeit- & Social-Media-Kostenrechner | DopaBrain",
    "heroTitle": "Social-Media-Lebenszeit-Rechner 2027",
    "ctaBtn": "Rückgewinnbare Jahresstunden berechnen",
    "meterLabel": "Offline-Fokus-Unabhängigkeit",
    "storyBtn": "1080×1920 Karte speichern",
    "metaDesc": "Berechne lokal, wie viele Stunden und freie Wochenenden tägliches Kurzvideo-Scrollen in 2027 kostet – und hol dir 200+ Stunden zurück.",
    "kicker": "DIGITAL WELLNESS • BILDSCHIRMZEIT-RECHNER",
    "heroLead": "Kleine 20-Minuten-Scrollpausen summieren sich auf über 500 Stunden im Jahr. Prüfe 5 Scroll-Lecks lokal und sichere dir eine 90s-Reibungsregel.",
    "chip1": "5 Scroll-Lecks",
    "chip2": "Stunden pro Jahr gespart",
    "step1Badge": "SCHRITT 1 • 5 SCROLL-AUSLÖSER PRÜFEN (1 = SELTEN, 5 = TÄGLICH)",
    "inputLabel": "Optional: Dein Wunschprojekt für +1 freie Stunde am Tag (lokal):",
    "resultBadge": "SCHRITT 2 • DEIN AUFMERKSAMKEITS-SCORE & 90s-SCHALTER",
    "scriptTitle": "90-Sekunden-Reibungsregel für +200 Stunden in 2027",
    "stepsTitle": "3 Handy-Anpassungen ganz ohne Willenskraft",
    "stickyTitle": "Bereit für deine erste ablenkungsfreie Offline-Session?",
    "stickySub": "Starte den kostenlosen Digital-Detox-Timer mit Klangwelten",
    "stickyBtn": "Detox-Timer →",
    "step1Title": "Wo versickert deine Bildschirmzeit im Alltag am häufigsten?"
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
    "title": "Calculateur du Coût des Écrans & Réseaux | DopaBrain",
    "heroTitle": "Calculateur d’Heures Récupérables (Écrans)",
    "ctaBtn": "Calculer mes Heures Récupérables",
    "meterLabel": "Maîtrise de l’Attention Hors-Ligne",
    "storyBtn": "Enregistrer la carte 1080×1920",
    "metaDesc": "Découvrez combien d’heures et de week-ends les réseaux absorbent sur 2027 et calculez vos heures récupérées sans effort.",
    "kicker": "BIEN-ÊTRE NUMÉRIQUE • COÛT DU TEMPS D’ÉCRAN",
    "heroLead": "De courtes sessions de 20 min cumulent plus de 500 heures par an. Auditez 5 fuites en local pour récupérer plus de 200 heures.",
    "chip1": "5 Fuites d’Écran",
    "chip2": "Heures Gagnées / An",
    "step1Badge": "ÉTAPE 1 • VOS 5 RÉFLEXES DE SCROLL (1 = RARE, 5 = AUTOMATIQUE)",
    "inputLabel": "Optionnel : Votre projet réel si vous gagniez +1 h par jour (local) :",
    "resultBadge": "ÉTAPE 2 • SCORE D’ATTENTION & COUPE-CIRCUIT 90s",
    "scriptTitle": "Règle de friction 90s pour regagner 200+ heures en 2027",
    "stepsTitle": "3 réglages smartphone sans volonté dès aujourd’hui",
    "stickyTitle": "Lancer maintenant votre première session calme hors ligne ?",
    "stickySub": "Ouvrez le Minuteur Détox Numérique gratuit avec ambiance sonore",
    "stickyBtn": "Minuteur Détox →",
    "step1Title": "Où votre temps d’écran file-t-il le plus souvent sans y penser ?"
  }
};
  var AXES = [
  {
    "id": "morning",
    "en": "Checking feeds within 15 minutes of waking up in bed",
    "ko": "눈 뜨자마자 침대에서 15분 내로 피드·알림 확인하기",
    "ja": "起床後15分以内にベッドでSNSを開いてしまう",
    "zh": "醒来15分钟内躺在床上就开始刷信息流",
    "es": "Mirar redes en los primeros 15 minutos en la cama",
    "pt": "Abrir redes sociais nos primeiros 15 min na cama",
    "de": "Erster Feed-Check innerhalb von 15 Min. nach dem Aufwachen",
    "fr": "Ouvrir les réseaux dans les 15 min au réveil"
  },
  {
    "id": "shorts",
    "en": "Autoplay short-form trap (Reels, TikTok, YouTube Shorts)",
    "ko": "릴스·틱톡·유튜브 쇼츠 자동재생 늪에 빠지는 빈도",
    "ja": "ショート動画の自動再生ループに吸い込まれる頻度",
    "zh": "刷短视频自动连播停不下来的频率",
    "es": "Caer en bucle de Reels, TikTok o Shorts",
    "pt": "Cair no loop infinito de Reels, TikTok ou Shorts",
    "de": "Autoplay-Sog bei Reels, TikTok oder Shorts",
    "fr": "Boucle infinie de Reels, TikTok ou Shorts"
  },
  {
    "id": "night",
    "en": "Revenge bedtime scrolling past planned sleep hour",
    "ko": "잘 시간 넘겨서까지 보상 심리로 폰 붙잡기 (수면 잠식)",
    "ja": "寝る時間と分かっているのにダラダラ見続ける夜更かし",
    "zh": "明明困了却因“报复性熬夜”继续刷手机",
    "es": "Desvelarse por scroll nocturno antes de dormir",
    "pt": "Ficar rolando o feed além da hora de dormir",
    "de": "Abendliches Wachbleiben durch spätes Scrollen",
    "fr": "Scroller tard le soir au détriment du sommeil"
  },
  {
    "id": "micro",
    "en": "Reflex pickups in 60-second queues, elevators, or loading screens",
    "ko": "엘리베이터·대기 1분 틈만 나면 반사적으로 폰 켜기",
    "ja": "待ち時間や移動の1分ですぐスマホに手を伸ばすクセ",
    "zh": "等车排队哪怕1分钟也条件反射解锁屏幕",
    "es": "Desbloquear el móvil por reflejo en cada pausa de 60s",
    "pt": "Pegar o celular por reflexo em qualquer espera de 1 min",
    "de": "Reflexartiges Entsperren in jeder 60-Sekunden-Wartepause",
    "fr": "Déverrouiller par réflexe à chaque attente de 60s"
  },
  {
    "id": "fomo",
    "en": "Doomscrolling crisis headlines, comparison feeds, or market charts",
    "ko": "불안한 뉴스·타인 비교 피드·차트 반복 새로고침",
    "ja": "不安なニュースや他人のキラキラ投稿・チャートを何度も更新",
    "zh": "反复刷新焦虑新闻、攀比动态或行情波动",
    "es": "Refrescar noticias alarmantes o perfiles por comparación",
    "pt": "Atualizar notícias tensas ou comparar vidas no feed",
    "de": "Dauer-Aktualisieren von Krisen-News oder Vergleichs-Feeds",
    "fr": "Rafraîchir les infos anxiogènes ou la comparaison sociale"
  }
];
  var TIERS = {
  "high": {
    "enT": "Calm Attention Owner (~60h–120h Yearly Scroll Leak)",
    "enD": "Your offline attention is well guarded! One bedtime charging boundary unlocks another 2+ calm hours every single week.",
    "enS": "\"My phone charges in the hallway at 10 PM—protecting deep sleep and quiet mornings.\"",
    "enL": [
      "Keep your phone charger outside the bedroom 5 nights a week.",
      "Disable push badges on social apps permanently.",
      "Use Digital Detox Timer when starting reading or hobby blocks."
    ],
    "koT": "깨끗한 주의력 보유 (연 60~120시간 누수, 양호)",
    "koD": "디지털 경계가 꽤 건강합니다! 침대 밖 충전만 추가해도 매주 2시간 이상의 꿀같은 여유가 더 생깁니다.",
    "koS": "“밤 10시 이후 휴대폰은 거실에서 충전한다—내 숙면과 맑은 아침을 위해서.”",
    "koL": [
      "일주일 중 5일만 침실 밖에서 스마트폰을 충전하세요.",
      "SNS 앱 빨간 숫자 배지 알림을 완전히 끄세요.",
      "독서·휴식 시간엔 아래 디톡스 타이머를 함께 켜두세요."
    ],
    "jaT": "デジタル主権あり（年間ロス少）",
    "jaD": "スマホ距離感が良好です。寝室外充電でさらに週2時間増やせます。",
    "jaS": "「夜10時以降はリビング充電で朝の静けさを守る。」",
    "jaL": [
      "寝室外での充電を週5日導入。",
      "通知バッジをオフにする。",
      "趣味時間はデトックスタイマー活用。"
    ],
    "zhT": "注意力掌控良好（年耗时较低）",
    "zhD": "手机使用边界很棒！只需睡前把充电线移出卧室就能每周多赚2小时。",
    "zhS": "“手机晚上10点后留在客厅充电，把深度睡眠还给自己。”",
    "zhL": [
      "每周5晚把手机放在卧室外充电。",
      "关闭社媒红点提醒。",
      "专注阅读前启动戒断计时器。"
    ],
    "esT": "Buen Control Digital",
    "esD": "Cargando el móvil fuera del cuarto ganarás 2h+ extra cada semana.",
    "esS": "\"Mi teléfono duerme fuera de mi habitación.\"",
    "esL": [
      "Carga en el pasillo.",
      "Quita globos rojos.",
      "Usa Detox Timer."
    ],
    "ptT": "Bom Controle Digital",
    "ptD": "Deixe o carregador fora do quarto para ganhar 2h+ por semana.",
    "ptS": "\"Meu celular carrega fora do quarto após 22h.\"",
    "ptL": [
      "Carregar na sala.",
      "Desativar notificações.",
      "Usar Detox Timer."
    ],
    "deT": "Gute Fokus-Hoheit",
    "deD": "Handy-Ladegerät aus dem Schlafzimmer = +2 Stunden Ruhe pro Woche.",
    "deS": "„Mein Handy lädt ab 22 Uhr im Flur.“",
    "deL": [
      "Im Flur laden.",
      "Rote Badges aus.",
      "Detox Timer starten."
    ],
    "frT": "Bonne Maîtrise",
    "frD": "Charger le téléphone hors de la chambre libère 2h+ par semaine.",
    "frS": "« Mon téléphone dort hors de ma chambre dès 22h. »",
    "frL": [
      "Charger au salon.",
      "Couper les pastilles.",
      "Lancer le Detox Timer."
    ]
  },
  "mid": {
    "enT": "Quiet Attention Leak (~220h–380h / Year = 9+ Full Days Lost)",
    "enD": "Moderate autopilot pockets are quietly eating ~45–60 minutes daily—over 2 weeks of waking life every year. Add physical friction first.",
    "enS": "\"Turn grayscale on after 9 PM and replace one 20-minute bed scroll with one chapter.\"",
    "enL": [
      "Switch your phone display to Grayscale at 9 PM automatically.",
      "Buy a cheap physical alarm clock and banish phones from the pillow.",
      "Start a 15-minute Detox Timer session when bored instead of opening Reels."
    ],
    "koT": "조용한 시간 누수 구간 (연 220~380시간 = 꼬박 9일 이상 손실)",
    "koD": "자잘한 틈새 스크롤이 모여 매년 2주 넘는 깨어있는 시간을 가져갑니다. 의지력 대신 물리적 마찰 2가지만 거세요.",
    "koS": "“밤 9시 흑백 화면 자동 전환 + 침대 위 스크롤 20분을 책 1챕터로 바꾼다.”",
    "koL": [
      "오후 9시 이후 스마트폰 흑백 모드(그레이스케일)를 자동 설정하세요.",
      "만원짜리 탁상 알람 시계를 두고 휴대폰은 침대 손이 닿지 않는 곳에 두세요.",
      "심심해서 폰을 집어 들 땐 즉시 디톡스 타이머 15분을 먼저 눌러보세요."
    ],
    "jaT": "静かな時間ロス警報（年220〜380時間消失）",
    "jaD": "隙間時間スクロールで毎年9日以上を失っています。グレースケール＋枕元スマホ禁止が即効薬。",
    "jaS": "「21時グレースケール＋物理目覚まし時計で時間を奪還。」",
    "jaL": [
      "21時自動で白黒画面に切替。",
      "物理のアラーム時計を使う。",
      "手持ち無沙汰時は15分タイマー。"
    ],
    "zhT": "隐性时间黑洞区（年流失 220–380 小时 ≈ 9+ 整天）",
    "zhD": "碎片刷屏每年正悄悄吞掉你超过两周清醒寿命，给手机加两道物理摩擦最见效。",
    "zhS": "“晚上9点自动开启手机灰度模式，睡前20分钟换回真实阅读或早睡。”",
    "zhL": [
      "设置晚9点自动黑白灰度屏。",
      "用实体闹钟代替手机放床头。",
      "无聊想开短视频时先倒数15分钟计时。"
    ],
    "esT": "Fuga Moderada (~250h/Año)",
    "esD": "Activa escala de grises a las 21h y saca el cargador del dormitorio.",
    "esS": "\"Pantalla gris a las 21h = más descanso real.\"",
    "esL": [
      "Modo gris a las 21h.",
      "Reloj despertador físico.",
      "15 min de Detox Timer."
    ],
    "ptT": "Vazamento Moderado (~250h/Ano)",
    "ptD": "Ative tela cinza às 21h e use despertador físico.",
    "ptS": "\"Tela em preto e branco após 21h devolve horas.\"",
    "ptL": [
      "Modo cinza 21h.",
      "Despertador comum.",
      "Detox Timer de 15 min."
    ],
    "deT": "Mittlerer Zeit-Abfluss (~250h/Jahr)",
    "deD": "Graustufen ab 21 Uhr + analoger Wecker holen sofort Wochen zurück.",
    "deS": "„Graustufen um 21 Uhr – weniger Reiz, mehr Leben.“",
    "deL": [
      "Graustufen 21 Uhr aktivieren.",
      "Analogen Wecker nutzen.",
      "15-Min-Detox starten."
    ],
    "frT": "Fuite Modérée (~250h/An)",
    "frD": "Passez en niveaux de gris à 21h et achetez un réveil physique.",
    "frS": "« Écran gris à 21h, téléphone hors du lit. »",
    "frL": [
      "Mode gris 21h.",
      "Réveil classique.",
      "Minuteur Detox 15 min."
    ]
  },
  "low": {
    "enT": "Urgent Dopamine Drain (500+ Hours / Year = 3+ Weeks Lost)",
    "enD": "High-frequency autopilot loops are costing 500+ waking hours a year plus fragmented sleep. Do not rely on willpower—install physical circuit breakers today.",
    "enS": "\"Move short-form apps off my home screen for 7 days and reclaim my evenings.\"",
    "enL": [
      "Log out or move video/social apps into a folder 3 swipes away—adding 5 seconds cuts half of impulse taps.",
      "Keep the bedroom completely phone-free starting tonight.",
      "Launch the Digital Detox Timer right now and reclaim your first 25 minutes."
    ],
    "koT": "고위험 도파민 시간 방전 (연 500시간 이상 = 3주 치 깨어있는 시간 소실)",
    "koD": "무의식적 쇼츠·릴스 루프가 1년에 3주 넘는 시간과 수면의 질을 동시에 깎아먹고 있습니다. 오늘 바로 홈 화면 배치를 바꾸세요.",
    "koS": "“오늘부터 7일간 숏폼 앱은 첫 화면에서 치우고 내 저녁 시간을 되찾는다.”",
    "koL": [
      "릴스·쇼츠·SNS 앱을 첫 화면에서 3페이지 뒤 폴더로 숨겨 5초의 마찰을 만드세요.",
      "오늘 밤부터 침실은 무조건 스마트폰 금지 구역으로 선포하세요.",
      "지금 바로 아래 디지털 디톡스 타이머를 눌러 오늘의 첫 25분을 되찾으세요."
    ],
    "jaT": "高リスク・ドーパミン時間漏出（年500時間超消失）",
    "jaD": "無意識ループで年間3週間以上が溶けています。SNSアプリをホーム画面から移動し物理対策を。",
    "jaS": "「まず7日間、動画アプリをホーム画面から外して夜を取り戻す。」",
    "jaL": [
      "ショート動画アプリを3画面目のフォルダへ隠す。",
      "今夜から寝室スマホ完全オフ。",
      "今すぐデトックスタイマー25分開始。"
    ],
    "zhT": "高度注意力透支警报（年流失 500+ 小时 ≈ 3+ 周清醒生命）",
    "zhD": "高频自动滑屏正在严重稀释睡眠与深度思考能力。别靠自制力，立即加装物理断路器。",
    "zhS": "“把短视频APP挪出首屏深处，7天夺回安静夜晚。”",
    "zhL": [
      "把高频App藏进第3屏文件夹增加5秒解锁摩擦。",
      "今晚起卧室彻底无手机。",
      "立刻点击下方戒断计时器抢回今天的前25分钟。"
    ],
    "esT": "Fuga Crítica (500h+/Año)",
    "esD": "Quita las apps de vídeo de tu pantalla de inicio hoy.",
    "esS": "\"Siete días sin apps adictivas en la pantalla principal.\"",
    "esL": [
      "Oculta apps 3 páginas allá.",
      "Dormitorio sin móvil.",
      "Inicia 25m de Detox Timer."
    ],
    "ptT": "Alerta Crítico (500h+/Ano)",
    "ptD": "Tire apps de vídeo da tela inicial hoje mesmo.",
    "ptS": "\"Sete dias sem atalhos de feed na tela inicial.\"",
    "ptL": [
      "Esconda apps na 3ª tela.",
      "Quarto sem celular.",
      "Comece 25m no Detox Timer."
    ],
    "deT": "Kritischer Zeit-Verlust (500h+/Jahr)",
    "deD": "Verbanne Video-Feeds heute vom Startbildschirm.",
    "deS": "„7 Tage ohne Feed-Icons auf dem Home-Screen.“",
    "deL": [
      "Apps in Ordner tief verstecken.",
      "Schlafzimmer handyfrei.",
      "25 Min. Detox Timer starten."
    ],
    "frT": "Alerte Critique (500h+/An)",
    "frD": "Retirez les applis vidéo de votre écran d’accueil dès aujourd’hui.",
    "frS": "« 7 jours sans icône de flux sur l’écran principal. »",
    "frL": [
      "Cacher les applis loin.",
      "Chambre sans téléphone.",
      "Lancer 25m de Detox Timer."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_screen_time_cost_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }
  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { var lk = locKey(); return (UI[lk] && UI[lk][key]) || UI.en[key] || ''; }
  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    var lk = locKey();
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
    var sum = 0;
    AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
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
    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit && typeof window.gtag === 'function') {
      window.gtag('event', "screen_time_cost_complete", { tool_slug: "social-media-screen-time-cost-calculator", result_band: res.band, locale: state.lang });
    }
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals); if (typeof p.note === 'string') state.note = p.note; } catch (_) {} }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var val = t(el.getAttribute('data-i18n')); if (!val) return; if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val; });
    var back = document.getElementById('backLink'); if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    document.querySelectorAll('.bridge-card[href], .revenue-sticky-cta[href]').forEach(function (a) { try { var u = new URL(a.getAttribute('href'), window.location.origin); if (state.lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', state.lang); a.setAttribute('href', u.pathname + u.search + u.hash); } catch (_) {} });
    buildAxes();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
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
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/social-media-screen-time-cost-calculator.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "social-media-screen-time-cost-calculator", filename: "dopabrain-social-media-screen-time-cost-calculator-card.png",
          footerUrl: "dopabrain.com/portal/tools/social-media-screen-time-cost-calculator.html",
          emoji: "⏳", badge: "DIGITAL WELLNESS • SCREEN-TIME RECLAIM CALCULATOR",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [{ label: "Time Reclaim Index", pct: res.pct, valueText: res.pct + '%', color: "#f59e0b" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#f59e0b", accent2: "#ef4444"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
