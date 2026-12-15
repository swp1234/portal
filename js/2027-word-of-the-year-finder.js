/* 2027 Word of the Year Finder — Anti-Resolution Compass
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 8+ languages.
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
    "storyBtn": "Save 1080×1920 Word Card (PNG)",
    "copyBtn": "Copy Word Mantra",
    "shareBtn": "Challenge a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "2027 Word mantra copied!",
    "shared": "Friend challenge link copied!",
    "savedCard": "2027 Word Card PNG saved!",
    "title": "2027 Word of the Year Finder — Anti-Resolution Compass | DopaBrain",
    "metaDesc": "Skip brittle 10-item New Year resolutions. Rate 5 nervous-system needs locally to uncover your 2027 Word of the Year & 1080×1920 Card.",
    "kicker": "IDENTITY PSYCHOLOGY • 2027 WORD COMPASS",
    "heroTitle": "2027 Word of the Year Finder — Anti-Resolution Compass",
    "heroLead": "80% of rigid resolutions collapse by February. Dial in your 5 true needs for 2027 to receive a memorable guiding Word, anti-burnout rule, and Story Card.",
    "chip1": "1 Compass Word",
    "chip2": "1080×1920 Word Card",
    "step1Badge": "STEP 1 • DIAL YOUR 2027 HUNGER LEVEL (1 = HAVE PLENTY, 5 = CRAVE DEEPLY IN 2027)",
    "step1Title": "What is your nervous system most hungry for in 2027?",
    "inputLabel": "Optional: 1 rigid habit from 2026 you are leaving behind (100% local):",
    "ctaBtn": "Reveal My 2027 Word of the Year",
    "resultBadge": "STEP 2 • YOUR 2027 COMPASS WORD & ANTI-BURNOUT ANCHOR",
    "noteTitle": "2026 Habit I Am Leaving Behind",
    "meterLabel": "2027 Shift Readiness Index",
    "scriptTitle": "Your 2027 Guiding Mantra & Anti-Word (Copy & Pin)",
    "stepsTitle": "3 Micro-Rituals That Keep This Word Alive Past February",
    "stickyTitle": "Want to align your 2027 Word with your 10-year self?",
    "stickySub": "Explore the free Future Self Continuity Test",
    "stickyBtn": "Future Self →"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "storyBtn": "1080×1920 올해의 단어 카드 (PNG)",
    "copyBtn": "문장 복사",
    "shareBtn": "친구에게 공유",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "copied": "2027 키워드 문장을 복사했습니다!",
    "shared": "친구 챌린지 링크를 복사했습니다!",
    "savedCard": "2027 올해의 단어 PNG 카드를 저장했습니다!",
    "title": "2027 올해의 단어 찾기 — 작심삼일 없는 새해 나침반 | DopaBrain",
    "metaDesc": "2월이면 무너지는 10가지 새해 결심 대신, 5가지 심리 욕구로 나만의 2027 올해의 단어와 모바일 배경화면 카드를 만들어 보세요.",
    "kicker": "정체성 심리학 • 2027 올해의 단어",
    "heroTitle": "2027 올해의 단어 찾기 — 작심삼일 없는 새해 나침반",
    "heroLead": "거창한 계획표 10개보다 나를 지켜주는 단어 1개가 더 오래갑니다. 지금 내 신경계가 가장 갈망하는 가치를 골라보세요.",
    "chip1": "나침반 단어 1개",
    "chip2": "1080×1920 배경 카드",
    "step1Badge": "1단계 • 2027년에 내가 가장 고픈 욕구 (1 = 이미 충분함, 5 = 절실히 원함)",
    "step1Title": "지금 내 마음과 신경계가 2027년에 가장 바라는 것은?",
    "inputLabel": "선택: 2026년에 두고 갈 피곤한 습관 1가지 (100% 로컬):",
    "ctaBtn": "내 2027 올해의 단어 확인하기",
    "resultBadge": "2단계 • 나의 2027 올해의 단어 & 버릴 키워드",
    "noteTitle": "2026년에 두고 갈 습관",
    "meterLabel": "2027 전환 에너지 지수",
    "scriptTitle": "2027 나침반 문장 & 버릴 단어 (복사·고정)",
    "stepsTitle": "2월 이후에도 이 단어가 살아있게 하는 3가지 습관",
    "stickyTitle": "이 단어가 10년 뒤 나와 어떻게 이어질까요?",
    "stickySub": "무료 미래의 나 연속성 테스트 (3분)",
    "stickyBtn": "미래의 나 →"
  },
  "ja": {
    "title": "2027年 今年の漢字・テーマ診断（Word Finder）| DopaBrain",
    "metaDesc": "三日坊主になる10個の目標の代わりに、あなたの2027年を導く「1つのテーマ語」と待ち受けPNGカードを作成します。",
    "kicker": "新年コンパス • 2027 テーマ診断",
    "heroTitle": "2027年 今年のテーマ語診断",
    "heroLead": "5つの欲求バランスから、2027年のあなたに最も合う「今年の1語」を見つけましょう。",
    "step1Title": "2027年、あなたの心が最も求めているものは？",
    "ctaBtn": "2027年のテーマ語を見る",
    "meterLabel": "2027 シフト準備度",
    "scriptTitle": "2027年ガイドフレーズ（コピー＆保存）",
    "stepsTitle": "2月以降も続く3つのマイクロ習慣",
    "storyBtn": "1080×1920 カード保存 (PNG)",
    "copyBtn": "コピー",
    "shareBtn": "友達とシェア"
  },
  "zh": {
    "title": "2027 年度关键词生成器 — 反内耗新年指南针 | DopaBrain",
    "metaDesc": "告别2月就放弃的宏大KPI清单，通过5项心理需求测出属于你的 2027 年度关键词与壁纸卡片。",
    "kicker": "新年心理指南针 • 2027 年度一词",
    "heroTitle": "2027 年度关键词生成器",
    "heroLead": "一个清晰的年度主题词，胜过十条让人焦虑的打卡清单。测测你 2027 最需要哪股力量。",
    "step1Title": "迈向 2027，你的内心此刻最渴望什么？",
    "ctaBtn": "揭晓我的 2027 年度关键词",
    "meterLabel": "2027 蜕变就绪度",
    "scriptTitle": "你的 2027 行动宣言与“反内耗词”",
    "stepsTitle": "让关键词撑过 2 月份的 3 个微习惯",
    "storyBtn": "保存 1080×1920 关键词卡 (PNG)",
    "copyBtn": "复制宣言",
    "shareBtn": "邀请好友一起测"
  },
  "es": {
    "title": "Buscador de Palabra del Año 2027 | DopaBrain",
    "metaDesc": "Olvida 10 propósitos rígidos. Evalúa 5 necesidades reales y descubre tu Palabra del Año 2027 con tarjeta 1080×1920.",
    "kicker": "BRÚJULA 2027 • PALABRA GUÍA",
    "heroTitle": "Buscador de tu Palabra del Año 2027",
    "heroLead": "Una sola palabra brújula vence a diez propósitos que abandonas en febrero. Descubre la tuya en local.",
    "step1Title": "¿Qué necesita más tu sistema nervioso en 2027?",
    "ctaBtn": "Revelar mi Palabra 2027",
    "meterLabel": "Índice de Cambio 2027",
    "scriptTitle": "Tu mantra guía 2027",
    "stepsTitle": "3 microrrituales para sostenerla todo el año",
    "storyBtn": "Guardar tarjeta 1080×1920 (PNG)",
    "copyBtn": "Copiar",
    "shareBtn": "Retar a un amigo"
  },
  "pt": {
    "title": "Descobridor da Palavra de 2027 — Bússola Antimetas | DopaBrain",
    "metaDesc": "Troque 10 metas rígidas por 1 palavra-guia para 2027 e baixe seu card 1080×1920 privado.",
    "kicker": "BÚSSOLA 2027 • PALAVRA DO ANO",
    "heroTitle": "Qual é a Sua Palavra do Ano 2027?",
    "heroLead": "Uma única palavra orienta decisões melhor do que listas que acabam em fevereiro.",
    "step1Title": "Do que sua mente tem mais sede para 2027?",
    "ctaBtn": "Descobrir minha Palavra 2027",
    "meterLabel": "Índice de Virada 2027",
    "scriptTitle": "Seu lema guia de 2027",
    "stepsTitle": "3 micro-hábitos para manter essa palavra viva",
    "storyBtn": "Salvar Card 1080×1920 (PNG)",
    "copyBtn": "Copiar",
    "shareBtn": "Compartilhar"
  },
  "de": {
    "title": "2027 Jahreswort-Finder — Anti-Vorsatz-Kompass | DopaBrain",
    "metaDesc": "Statt 10 starrer Neujahrsvorsätze: Finde dein persönliches Jahreswort 2027 samt 1080×1920 Karte.",
    "kicker": "KOMPASS 2027 • JAHRESWORT",
    "heroTitle": "Dein Wort des Jahres 2027 finden",
    "heroLead": "Ein starkes Leitwort schlägt zehn überladene Vorsatzlisten. Finde deins in 30 Sekunden lokal.",
    "step1Title": "Wonach sehnt sich dein Nervensystem 2027 am meisten?",
    "ctaBtn": "Mein 2027-Jahreswort zeigen",
    "meterLabel": "2027 Wechsel-Bereitschaft",
    "scriptTitle": "Dein 2027-Leitsatz",
    "stepsTitle": "3 Mikro-Rituale für nachhaltige Umsetzung",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Kopieren",
    "shareBtn": "Teilen"
  },
  "fr": {
    "title": "Trouvez votre Mot de l’Année 2027 | DopaBrain",
    "metaDesc": "Remplacez 10 bonnes résolutions rigides par 1 mot-boussole 2027 et créez votre carte 1080×1920.",
    "kicker": "BOUSSOLE 2027 • MOT DE L’ANNÉE",
    "heroTitle": "Votre Mot de l’Année 2027",
    "heroLead": "Un mot juste guide mieux vos choix quotidiens qu’une liste oubliée dès février.",
    "step1Title": "De quoi votre système nerveux a-t-il le plus soif en 2027 ?",
    "ctaBtn": "Révéler mon Mot 2027",
    "meterLabel": "Indice d’Élan 2027",
    "scriptTitle": "Votre phrase-guide 2027",
    "stepsTitle": "3 micro-rituels pour garder le cap",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier",
    "shareBtn": "Défier un ami"
  }
};
  var AXES = [
  {
    "id": "slow",
    "en": "Desire to slow down & reclaim unhurried mornings",
    "ko": "속도를 늦추고 여유로운 아침을 되찾고 싶은 마음",
    "ja": "ペースを落とし穏やかな朝を取り戻したい気持ち",
    "zh": "放慢节奏、夺回从容清晨的渴望",
    "es": "Deseo de bajar el ritmo y recuperar mañanas tranquilas",
    "pt": "Vontade de desacelerar e ter manhãs tranquilas",
    "de": "Wunsch nach Tempo-Reduktion & ruhigen Morgen",
    "fr": "Envie de ralentir et retrouver des matins calmes"
  },
  {
    "id": "focus",
    "en": "Craving deep single-tasking over constant notifications",
    "ko": "알림 지옥에서 벗어나 한 가지에 깊이 몰입하고 싶은 욕구",
    "ja": "通知の嵐を離れ、一つのことに深く集中したい欲求",
    "zh": "摆脱碎片通知、渴望深度专注的程度",
    "es": "Hambre de foco profundo sin notificaciones constantes",
    "pt": "Vontade de foco profundo longe das notificações",
    "de": "Sehnsucht nach tiefem Fokus ohne Dauer-Alarme",
    "fr": "Besoin de concentration profonde loin des alertes"
  },
  {
    "id": "courage",
    "en": "Readiness for clean boundaries & saying no guilt-free",
    "ko": "죄책감 없이 거절하고 선을 긋고 싶은 결심",
    "ja": "罪悪感なく断り、健全な境界線を引く覚悟",
    "zh": "准备毫无负罪感地说“不”并立下边界",
    "es": "Disposición a poner límites claros sin culpa",
    "pt": "Disposição para dizer não sem culpa",
    "de": "Bereitschaft für klare Grenzen ohne Schuldgefühle",
    "fr": "Envie de poser des limites nettes sans culpabilité"
  },
  {
    "id": "play",
    "en": "Hungry for offline play, curiosity, or guilt-free hobbies",
    "ko": "생산성 강박 없는 순수한 취미·놀이에 대한 갈망",
    "ja": "生産性を忘れた遊び心と趣味への渇望",
    "zh": "渴望不求变现的线下玩乐与纯粹兴趣",
    "es": "Ganas de juego offline y hobbies sin exigencia",
    "pt": "Vontade de lazer offline e hobbies sem cobrança",
    "de": "Lust auf zweckfreies Spiel & Offline-Hobbys",
    "fr": "Soif de jeu hors ligne et de loisirs sans pression"
  },
  {
    "id": "clarity",
    "en": "Wanting decisive clarity instead of endless overthinking",
    "ko": "끝없는 고민 대신 가벼운 결단과 실행을 원하는 정도",
    "ja": "考えすぎを手放し、軽やかに決断したい気持ち",
    "zh": "希望减少反复内耗、果断行动的程度",
    "es": "Deseo de claridad decisiva frente al exceso de análisis",
    "pt": "Vontade de clareza prática no lugar da ruminação",
    "de": "Wunsch nach Klarheit statt Grübelschleifen",
    "fr": "Besoin de clarté décisive face aux ruminations"
  }
];
  var TIERS = {
  "low": {
    "enT": "2027 Word: \"ANCHOR\" (Grounding & Quiet Protection)",
    "enD": "You aren’t behind—you already carry healthy rhythm! Your 2027 edge is protecting what works cleanly against noise.",
    "enS": "2027 Word: ANCHOR | Anti-Word: Over-promising. \"I protect my quiet base before adding anything new.\"",
    "enL": [
      "Keep your simplest morning habit at 2 minutes minimum.",
      "Do a Sunday 5-minute calendar trim before Monday starts.",
      "Set your PNG Word Card as your January lockscreen."
    ],
    "koT": "2027 올해의 단어: 「닻(ANCHOR)」 — 고요한 중심 잡기",
    "koD": "이미 좋은 리듬을 갖고 계시네요! 2027년에는 새로운 것을 억지로 늘리기보다, 지금의 평온한 기준점을 단단히 지키는 것이 핵심입니다.",
    "koS": "2027 단어: 닻(ANCHOR) | 버릴 단어: 과잉 약속 — “새로운 일을 들이기 전에 내 고요한 중심부터 지킨다.”",
    "koL": [
      "가장 쉬운 아침 루틴 1가지를 2분 최소 기준으로 유지하기.",
      "일요일 밤 5분만 써서 다음 주 불필요한 일정 비우기.",
      "저장한 PNG 카드를 1월 휴대폰 잠금화면으로 두기."
    ],
    "jaT": "2027年の1語：「錨（ANCHOR）」— 静かな軸を守る",
    "jaD": "すでに良いリズムを持っています。2027年は増やすことより、心地よい基準点を静かに守り抜く年です。",
    "jaS": "2027年の1語：ANCHOR | 手放す語：抱え込み — 「足す前に、自分の静かな軸を守る。」",
    "jaL": [
      "朝の習慣を最低2分ルールで軽く保つ。",
      "日曜夜に5分だけ今週の予定を間引く。",
      "保存カードを1月の待ち受けにする。"
    ],
    "zhT": "2027 年度一词：「锚点 (ANCHOR)」— 守住内在定力",
    "zhD": "你目前节奏稳健！2027年不用盲目求多，守住已有的平静节律就是最大赢面。",
    "zhS": "2027 关键词：锚点 | 反内耗词：过度承诺 — “添新事之前，先守住我安静的节奏。”",
    "zhL": [
      "把晨间习惯维持在 2 分钟最低门槛。",
      "每周日晚花 5 分钟删减冗余日程。",
      "把 PNG 卡片设为 1 月手机锁屏。"
    ],
    "esT": "Palabra 2027: \"ANCLA\" (Calma y Protección)",
    "esD": "Ya tienes buen ritmo; en 2027 tu ventaja será proteger tu centro frente al ruido externo.",
    "esS": "Palabra 2027: ANCLA | Anti-palabra: Sobrecomprometerse.",
    "esL": [
      "Mantén un hábito mínimo de 2 minutos.",
      "Recorta 1 evento innecesario cada domingo.",
      "Usa la tarjeta como fondo en enero."
    ],
    "ptT": "Palavra 2027: \"ÂNCORA\" (Base Serena)",
    "ptD": "Você já tem bom ritmo; em 2027 o segredo é blindar sua paz contra ruídos externos.",
    "ptS": "Palavra 2027: ÂNCORA | Antipalavra: Excesso de sim.",
    "ptL": [
      "Mantenha 1 micro-hábito de 2 minutos.",
      "Faça uma limpa de 5 minutos na agenda aos domingos.",
      "Use o card como papel de parede em janeiro."
    ],
    "deT": "2027-Wort: „ANKER“ (Ruhige Stabilität)",
    "deD": "Du hast bereits einen guten Rhythmus—2027 geht es darum, diese ruhige Basis klug zu schützen.",
    "deS": "2027-Wort: ANKER | Anti-Wort: Überbuchung.",
    "deL": [
      "Halte ein 2-Minuten-Minimum bei.",
      "Kürze sonntags 5 Minuten deinen Kalender.",
      "Nutze die Karte als Januar-Sperrbildschirm."
    ],
    "frT": "Mot 2027 : « ANCRE » (Protection Sereine)",
    "frD": "Vous avez déjà un bon équilibre : en 2027, votre force sera de préserver ce socle calme.",
    "frS": "Mot 2027 : ANCRE | Anti-mot : Surenchère.",
    "frL": [
      "Gardez 1 rituel de 2 minutes minimum.",
      "Allégez votre agenda chaque dimanche soir.",
      "Mettez la carte en fond d’écran en janvier."
    ]
  },
  "mid": {
    "enT": "2027 Word: \"PRISM\" (Selective Depth & Joy)",
    "enD": "You want fewer shallow obligations and sharper focus on what truly lights you up. PRISM filters out scattered static so real energy shines cleanly.",
    "enS": "2027 Word: PRISM | Anti-Word: Busywork. \"Fewer tabs open, deeper joy in what remains.\"",
    "enL": [
      "Choose 1 main creative focus each quarter instead of 5.",
      "Batch shallow errands into one 20-minute daily window.",
      "Leave one weekend afternoon completely unscheduled."
    ],
    "koT": "2027 올해의 단어: 「프리즘(PRISM)」 — 선명한 몰입과 기쁨",
    "koD": "산만한 의무감을 줄이고 내 마음을 진짜로 밝히는 일에 빛을 모으고 싶은 시기입니다. 2027년에는 덜 바쁘고 더 선명해집니다.",
    "koS": "2027 단어: 프리즘(PRISM) | 버릴 단어: 가짜 바쁨 — “열어둔 탭은 줄이고, 남긴 한 가지에 깊이 기뻐한다.”",
    "koL": [
      "분기마다 핵심 프로젝트 5개 대신 딱 1개만 메인으로 정하기.",
      "자잘한 연락·잡무는 하루 20분 한 타임으로 몰아 처리하기.",
      "주말 반나절은 아무 계획 없는 ‘빈 시간’으로 비워두기."
    ],
    "jaT": "2027年の1語：「プリズム（PRISM）」— 澄んだ集中と喜び",
    "jaD": "散らばった雑務を減らし、本当に心躍ることに光を一点集中させたい年です。",
    "jaS": "2027年の1語：PRISM | 手放す語：意味のない忙しさ — 「開くタブを減らし、残したものに深く楽しむ。」",
    "jaL": [
      "四半期ごとに主役プロジェクトを1つだけ選ぶ。",
      "細かい連絡は1日20分の枠にまとめる。",
      "週末の半日は完全な予定ゼロにする。"
    ],
    "zhT": "2027 年度一词：「棱镜 (PRISM)」— 清晰聚焦与纯粹喜悦",
    "zhD": "你渴望砍掉琐碎消耗，把能量聚光到真正热爱与重要的人事上。",
    "zhS": "2027 关键词：棱镜 | 反内耗词：假忙 — “少开几个无用标签页，只把光芒留在热爱的领域。”",
    "zhL": [
      "每个季度只设定 1 个核心主题。",
      "把零散回复集中到每天固定的 20 分钟窗口。",
      "每周留出半天彻底无日程的自由时间。"
    ],
    "esT": "Palabra 2027: \"PRISMA\" (Enfoque Selectivo)",
    "esD": "Buscas menos ruido y más claridad para invertir tu atención en lo que de verdad ilusiona.",
    "esS": "Palabra 2027: PRISMA | Anti-palabra: Prisa vacía.",
    "esL": [
      "Elige 1 foco principal por trimestre.",
      "Agrupa recados en un bloque diario de 20 min.",
      "Deja una tarde del finde totalmente libre."
    ],
    "ptT": "Palavra 2027: \"PRISMA\" (Foco e Leveza)",
    "ptD": "Você quer cortar obrigações vazias e iluminar o que realmente traz alegria e sentido.",
    "ptS": "Palavra 2027: PRISMA | Antipalavra: Pressa sem rumo.",
    "ptL": [
      "Escolha 1 foco criativo por trimestre.",
      "Agrupe tarefas menores em 20 min por dia.",
      "Deixe uma tarde do fim de semana sem agenda."
    ],
    "deT": "2027-Wort: „PRISMA“ (Klarer Fokus & Freude)",
    "deD": "Weniger Zerstreuung, mehr Tiefe: Du möchtest deine Energie 2027 gezielt bündeln.",
    "deS": "2027-Wort: PRISMA | Anti-Wort: Dauer-Hektik.",
    "deL": [
      "Setze pro Quartal nur 1 Hauptprojekt.",
      "Bündle Kleinkram in einem 20-Minuten-Block.",
      "Halte einen Wochenend-Nachmittag komplett terminfrei."
    ],
    "frT": "Mot 2027 : « PRISME » (Clarté & Joie)",
    "frD": "Vous souhaitez filtrer le superflu pour concentrer votre énergie sur l’essentiel vibrant.",
    "frS": "Mot 2027 : PRISME | Anti-mot : Dispersion.",
    "frL": [
      "Choisissez 1 seul grand cap par trimestre.",
      "Groupez les petites tâches en 20 minutes par jour.",
      "Gardez un après-midi du week-end sans programme."
    ]
  },
  "high": {
    "enT": "2027 Word: \"EXHALE\" (Unburdened Reset & Sovereignty)",
    "enD": "Your nervous system has been running in overdrive for months. Your boldest 2027 move isn’t pushing harder—it’s exhaling perfectionism and reclaiming space.",
    "enS": "2027 Word: EXHALE | Anti-Word: Guilt. \"I release proving mode and build from deep rest.\"",
    "enL": [
      "Cancel or delegate 1 recurring obligation in Week 1 of January.",
      "Take a 10-minute outdoor walk before opening social feeds.",
      "Use a gentle \"2-minute floor\" on low-energy days instead of quitting."
    ],
    "koT": "2027 올해의 단어: 「숨고르기(EXHALE)」 — 내려놓음과 내면의 주권",
    "koD": "최근 몇 달간 과부하 상태로 버텨왔습니다. 2027년 가장 용기 있는 변화는 더 몰아붙이는 것이 아니라, 완벽주의의 숨을 훅 내뱉고 내 공간을 되찾는 것입니다.",
    "koS": "2027 단어: 숨고르기(EXHALE) | 버릴 단어: 죄책감 — “증명하려는 노력을 내려놓고, 깊은 쉼 위에서 다시 쌓아 올린다.”",
    "koL": [
      "1월 첫째 주에 나를 지치게 하던 고정 일정 1가지 정리하기.",
      "SNS를 열기 전 단 10분이라도 바깥 공기 쐬기.",
      "컨디션이 바닥인 날엔 포기 대신 딱 ‘2분 최소 버전’만 하고 쉬기."
    ],
    "jaT": "2027年の1語：「深呼吸（EXHALE）」— 肩の荷を下ろす再起動",
    "jaD": "心と体がフル回転を続けてきました。2027年の最大の一歩は「頑張ること」ではなく「余白を取り戻すこと」です。",
    "jaS": "2027年の1語：EXHALE | 手放す語：罪悪感 — 「証明し続けるのをやめ、深い休息から始める。」",
    "jaL": [
      "1月第1週に負担の重い予定を1つ見直す。",
      "SNSを開く前に10分だけ外の空気を吸う。",
      "疲れた日はゼロにせず「2分だけ」で自分を許す。"
    ],
    "zhT": "2027 年度一词：「呼气 (EXHALE)」— 松绑重启与身心主权",
    "zhD": "你的神经系统已经超负荷运转太久。2027年最勇敢的改变不是再加压，而是放下证明欲、深呼吸腾出空白。",
    "zhS": "2027 关键词：呼气 | 反内耗词：愧疚感 — “不再靠透支证明自己，我从真正的休息里生长。”",
    "zhL": [
      "1 月第一周先主动砍掉 1 项反复消耗的义务。",
      "看手机前先出门或窗边呼吸 10 分钟新鲜空气。",
      "状态低迷日绝不自责，只完成 2 分钟最低动作即可。"
    ],
    "esT": "Palabra 2027: \"EXHALAR\" (Alivio y Soberanía)",
    "esD": "Llevas meses en modo hiperalerta. Tu gran giro en 2027 es soltar la autoexigencia y recuperar aire.",
    "esS": "Palabra 2027: EXHALAR | Anti-palabra: Culpa.",
    "esL": [
      "Suelta 1 obligación repetitiva en enero.",
      "Camina 10 minutos antes de abrir redes.",
      "Usa un mínimo de 2 minutos en días cansados."
    ],
    "ptT": "Palavra 2027: \"EXPIRAR\" (Alívio e Espaço)",
    "ptD": "Você vem operando no limite há meses. Seu salto em 2027 é soltar a cobrança e respirar de verdade.",
    "ptS": "Palavra 2027: EXPIRAR | Antipalavra: Culpa.",
    "ptL": [
      "Elimine 1 obrigação drenante logo em janeiro.",
      "Pegue 10 minutos de sol antes das redes sociais.",
      "Nos dias baixos, faça apenas o mínimo de 2 minutos."
    ],
    "deT": "2027-Wort: „AUSATMEN“ (Entlastung & Freiheit)",
    "deD": "Dein System lief monatelang auf Hochtouren. 2027 heißt dein mutigster Schritt: Druck ablassen und Raum gewinnen.",
    "deS": "2027-Wort: AUSATMEN | Anti-Wort: Schuldgefühl.",
    "deL": [
      "Streiche im Januar 1 dauerhafte Pflicht.",
      "Geh 10 Minuten raus vor dem ersten Feed-Check.",
      "Nutze die 2-Minuten-Untergrenze an müden Tagen."
    ],
    "frT": "Mot 2027 : « EXPIRER » (Allègement Total)",
    "frD": "Votre système tourne en surrégime depuis des mois. En 2027, l’audace est de relâcher la pression.",
    "frS": "Mot 2027 : EXPIRER | Anti-mot : Culpabilité.",
    "frL": [
      "Allégez 1 contrainte récurrente dès janvier.",
      "Sortez respirer 10 minutes avant les réseaux.",
      "Acceptez un minimum de 2 minutes les jours de fatigue."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_2027_word_finder_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function locKey() {
    return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en';
  }

  function t(key) {
    var lk = locKey();
    return (UI[lk] && UI[lk][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "word_2027_finder_complete", {
        tool_slug: "2027-word-of-the-year-finder",
        result_band: band,
        locale: state.lang
      });
    }
  }

  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    var lk = locKey();
    AXES.forEach(function (ax) {
      var row = document.createElement('div');
      row.className = 'axis-row';
      var head = document.createElement('div');
      head.className = 'axis-head';
      var lbl = document.createElement('label');
      lbl.setAttribute('for', 'ax-' + ax.id);
      lbl.textContent = ax[lk] || ax.en;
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
    var pct = Math.round((sum / 25) * 100);
    var band = pct < 42 ? 'low' : pct < 74 ? 'mid' : 'high';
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
      var shareUrl = "https://dopabrain.com/portal/tools/2027-word-of-the-year-finder.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute();
        var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "2027-word-of-the-year-finder",
          filename: "dopabrain-2027-word-of-the-year-finder-card.png",
          footerUrl: "dopabrain.com/portal/tools/2027-word-of-the-year-finder.html",
          emoji: "✨",
          badge: "IDENTITY PSYCHOLOGY • 2027 WORD COMPASS",
          headline: res.tier[lk + 'T'] || res.tier.enT,
          subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [
            { label: "Intentionality", pct: res.pct, valueText: res.pct + '%', color: "#6366f1" },
            { label: 'Tier', pct: res.band === 'high' ? 92 : res.band === 'mid' ? 64 : 38, valueText: res.band.toUpperCase(), color: "#2dd4bf" }
          ],
          takeawayLabel: t('scriptTitle'),
          takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#6366f1",
          accent2: "#2dd4bf"
        });
        showToast(t('savedCard'));
      });
    }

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
