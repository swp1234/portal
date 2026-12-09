/* Ex-Partner Social Media Stalking Detox Lock — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_ex_stalking_lock_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "story_viewer_check",
      "en": "Story & Post Compulsion — Checking their stories or using anonymous viewer sites to stay invisible",
      "ko": "스토리 몰래보기 충동 — 스토리나 비공개 뷰어로 근황을 확인하려는 욕구",
      "zh": "偷看动态冲动 — 忍不住刷对方动态，甚至用小号或匿名工具窥屏",
      "ja": "ストーリー覗き見衝動 — 裏垢や匿名ツールで近況を確認したくなる",
      "es": "Compulsión de historias y posts — Revisar sus historias o usar visores anónimos para no dejar rastro",
      "pt": "Compulsão de stories e posts — Checar stories ou usar sites anônimos para não ser visto",
      "de": "Story-Spähdrang — Storys prüfen oder anonyme Viewer nutzen, um unsichtbar zu bleiben",
      "fr": "Compulsion des stories — Regarder ses stories ou utiliser un compte secondaire"
    },
    {
      "id": "follower_forensics",
      "en": "Follower Forensics — Tracking who they recently followed, liked, or got tagged with",
      "ko": "팔로워 수사 습관 — 새로 팔로우한 사람, 좋아요, 태그된 사진을 추리함",
      "zh": "粉丝列表侦查 — 逐条比对对方新关注了谁、点赞了谁或被谁标记",
      "ja": "フォロワー探偵癖 — 新規フォローやいいね相手を細かく推理してしまう",
      "es": "Forense de seguidores — Rastrear a quién siguió recién, dio like o en qué fotos salió etiquetado",
      "pt": "Investigação de seguidores — Rastrear quem seguiu há pouco, curtiu ou marcou em fotos",
      "de": "Follower-Forensik — Verfolgen, wem neu gefolgt oder welches Foto geliked wurde",
      "fr": "Enquête d’abonnés — Traquer les nouveaux abonnements, likes ou tags"
    },
    {
      "id": "post_check_pain",
      "en": "Guaranteed Pain Aftermath — Knowing 99% of checks leave your stomach in knots, yet still wanting to look",
      "ko": "예고된 고통 — 확인하면 99% 가슴이 찢어질 걸 알면서도 손이 먼저 감",
      "zh": "明知必痛仍要看 — 清楚 99% 看完只会胃痛失眠，手指却仍不听使唤",
      "ja": "確定済みのダメージ — 見れば99%苦しくなると分かっているのに手が伸びる",
      "es": "Dolor asegurado después — Saber que 99% de los vistazos te dejan un nudo en el estómago y aun así mirar",
      "pt": "Dor garantida depois — Saber que 99% das olhadas embrulham o estômago e ainda querer espiar",
      "de": "Sicherer Schmerz danach — Wissen, dass 99 % der Checks wehtun, und trotzdem suchen",
      "fr": "Douleur garantie après coup — Savoir que 99 % des visites blessent mais vouloir regarder"
    },
    {
      "id": "late_night_trigger",
      "en": "Lonely Late-Night Trigger — The urge peaks mostly when tired, lonely, or lying in bed after 11 PM",
      "ko": "심야 외로움 트리거 — 밤 11시 이후 피곤하고 외로울 때 검색 충동이 폭발함",
      "zh": "深夜孤独诱发 — 每到晚 11 点后疲惫孤单时，搜索冲动成倍放大",
      "ja": "深夜の孤独トリガー — 23時以降に疲れや寂しさが重なると衝動が跳ね上がる",
      "es": "Detonante solitario nocturno — El impulso sube justo con cansancio, soledad o en cama tras las 23:00",
      "pt": "Gatilho solitário da madrugada — A vontade bate mais forte no cansaço ou na cama após as 23h",
      "de": "Spätabend-Auslöser — Der Drang eskaliert vor allem müde und allein nach 23 Uhr",
      "fr": "Déclencheur nocturne — L’envie explose surtout fatigué et seul après 23h"
    },
    {
      "id": "unmuted_reminders",
      "en": "Unmuted Digital Reminders — Still keeping them unmuted or their name at the top of recent searches",
      "ko": "차단·뮤트 미설정 — 계정 뮤트나 검색 기록 삭제를 하지 않아 자꾸 눈에 밟힘",
      "zh": "未静音数字残留 — 仍未静音对方账号或清空最近搜索，随时映入眼帘",
      "ja": "ミュート未設定 — アカウントをミュートせず検索履歴にも残ったまま",
      "es": "Recordatorios sin silenciar — Seguir teniéndolo sin silenciar o arriba del historial de búsquedas",
      "pt": "Lembretes sem silenciar — Ainda deixar a conta sem silenciar ou no topo das buscas recentes",
      "de": "Ungemutete Erinnerungen — Profil noch nicht stummgeschaltet oder ganz oben in der Suche",
      "fr": "Rappels non masqués — Compte non mis en sourdine ou toujours en haut des recherches"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Acute Surveillance Urge — Close the Search Bar & Protect Your Healing Streak",
      "enD": "Attachment-recovery studies show every social-media check re-opens the neural breakup wound and resets emotional detachment by days. Nothing on their highlight reel can give you real closure.",
      "enS": "\"Looking at their profile is picking at a healing stitch. I choose my peace tonight over information that can only hurt me.\"",
      "enL": [
        "Start the 5-minute cool-off lock above and put your phone face down.",
        "Mute/restrict their account and clear your recent search history right now.",
        "Text a safe friend or write 3 honest lines in a private offline note instead."
      ],
      "koT": "강한 염탐 충동 — 지금 검색창을 닫고 내 회복 스트릭을 지켜 내세요",
      "koD": "이별 회복 연구에 따르면 SNS를 한 번 확인할 때마다 뇌의 이별 상처 회로가 다시 열리며 감정 회복이 며칠씩 뒤로 밀립니다. 꾸며진 피드 안에는 당신을 편안하게 해 줄 답이 없습니다.",
      "koS": "\"전애인 프로필을 보는 건 아물어 가는 상처를 다시 뜯는 일이다. 오늘 밤은 나를 아프게 할 정보 대신 나의 평온을 선택한다.\"",
      "koL": [
        "위 5분 쿨다운 잠금을 켜고 스마트폰을 뒤집어 내려놓으세요.",
        "지금 바로 계정을 뮤트·제한하고 최근 검색 기록을 깨끗이 지우세요.",
        "대신 믿을 수 있는 친구에게 가벼운 안부를 보내거나 오프라인 메모에 3줄을 적으세요."
      ],
      "zhT": "强烈窥屏冲动 — 立刻关闭搜索框，守住你的复原连续记录",
      "zhD": "依恋恢复研究表明，每一次偷看前任动态都会重新撕开神经层面的分离伤口，让疗愈倒退数日。精心修饰的主页里永远没有真正的释怀。",
      "zhS": "“偷看主页等于亲手撕开正在愈合的伤口。今晚我选择自己的平静，而不是只会刺痛我的信息。”",
      "zhL": [
        "启动上方 5 分钟冷静锁并将手机倒扣。",
        "现在就静音或限制对方账号，并清空最近搜索记录。",
        "改为给信任的朋友发条消息，或在离线笔记里写 3 句真心话。"
      ],
      "jaT": "強い監視衝動 — 今すぐ検索バーを閉じ、これまでの回復日数を守る",
      "jaD": "失恋回復研究ではSNSを1回確認するたびに脳の別離回路が再点火し、回復が数日逆戻りします。切り取られた投稿に本当の区切りはありません。",
      "jaS": "「プロフィールを見るのは治りかけた傷を剥がすこと。今夜は痛むだけの情報より自分の平穏を選ぶ。」",
      "jaL": [
        "上の5分ロックを開始しスマホを伏せて置く。",
        "今すぐ相手をミュート・制限し検索履歴を消去する。",
        "代わりに信頼できる友人へ連絡するかオフラインメモに3行書く。"
      ],
      "esT": "Impulso agudo de vigilancia — Cierra la barra de búsqueda y protege tu racha de sanación",
      "esD": "Estudios de recuperación tras rupturas muestran que cada visita en redes reabre la herida y retrasa días el desapego emocional. Nada en su escaparate te dará cierre real.",
      "esS": "\"Mirar su perfil es arrancarme una sutura que está sanando. Elijo esta noche mi paz sobre información que solo puede dolerme.\"",
      "esL": [
        "Inicia arriba el bloqueo de enfriamiento de 5 minutos y pon el móvil boca abajo.",
        "Silencia o restringe su cuenta y borra ya tu historial reciente de búsqueda.",
        "Escribe a una amistad segura o anota 3 líneas sinceras en una nota privada sin conexión."
      ],
      "ptT": "Impulso agudo de vigilância — Feche a busca e proteja sua sequência de cura",
      "ptD": "Estudos de recuperação mostram que cada checada nas redes reabre a ferida do término e atrasa o desapego em dias. Nada no destaque da pessoa trará encerramento real.",
      "ptS": "\"Olhar o perfil é mexer num ponto cicatrizando. Escolho minha paz hoje acima de informação que só pode me ferir.\"",
      "ptL": [
        "Inicie a trava de esfriamento de 5 minutos acima e vire o celular para baixo.",
        "Silencie/restrinja a conta e limpe o histórico de buscas agora mesmo.",
        "Mande mensagem para uma amizade segura ou escreva 3 linhas sinceras num bloco offline."
      ],
      "deT": "Akuter Späh-Impuls — Suchleiste schließen & deinen Heilungs-Streak schützen",
      "deD": "Studien zeigen: Jeder Profil-Check reißt die Trennungswunde neuronal neu auf und wirft die Erholung Tage zurück. Im Highlight-Reel liegt kein echter Abschluss.",
      "deS": "„Auf das Profil zu schauen reißt eine heilende Wunde auf. Heute wähle ich meinen Frieden statt neuer Schmerzen.“",
      "deL": [
        "Den 5-Minuten-Cooldown oben starten und das Handy umdrehen.",
        "Das Profil jetzt stummschalten und den Suchverlauf leeren.",
        "Stattdessen einer vertrauten Person schreiben oder 3 Zeilen offline notieren."
      ],
      "frT": "Pulsion de surveillance aiguë — Fermez la barre de recherche et protégez votre guérison",
      "frD": "Chaque visite sur le profil d’un ex réactive la blessure neuronale de rupture et retarde le détachement de plusieurs jours.",
      "frS": "« Regarder son profil rouvre une cicatrice. Ce soir, je choisis ma paix plutôt qu’une douleur inutile. »",
      "frL": [
        "Lancez le verrou de 5 minutes ci-dessus et posez le téléphone face cachée.",
        "Mettez le compte en sourdine et videz l’historique de recherche maintenant.",
        "Écrivez plutôt à un ami sûr ou notez 3 phrases hors ligne."
      ]
    },
    "mid": {
      "enT": "Passing Nostalgia Wave — Surf the 5-Minute Craving Without Searching",
      "enD": "Nostalgia waves are normal during healing—and they fade far faster when you do not feed them fresh images.",
      "enS": "\"Missing a chapter does not mean I need to reopen the book.\"",
      "enL": [
        "Switch rooms or step outside for 3 minutes of fresh air.",
        "Log off visual social apps after 10 PM tonight.",
        "Acknowledge each urge you skip as a real recovery win."
      ],
      "koT": "지나가는 그리움 파도 — 검색창을 열지 말고 5분만 파도를 넘기세요",
      "koD": "회복 중 그리움이 올라오는 건 지극히 자연스럽습니다. 새로운 사진 자극만 주지 않으면 몇 분 안에 훨씬 빠르게 가라앉습니다.",
      "koS": "\"지나간 챕터가 그립다고 해서 그 책을 다시 펼칠 필요는 없다.\"",
      "koL": [
        "방을 옮기거나 3분간 바깥 공기를 쐬어 시선을 전환하세요.",
        "오늘 밤 10시 이후엔 사진 기반 SNS 앱을 닫아 두세요.",
        "검색을 참아 낸 매 순간을 회복의 승리로 기록하세요."
      ],
      "zhT": "短暂怀旧浪潮 — 不点搜索，静待 5 分钟自然退潮",
      "zhD": "疗愈期泛起怀念很正常——只要不投喂新照片，情绪会在几分钟内迅速退去。",
      "zhS": "“怀念过去的一章，不代表要重新翻开那本书。”",
      "zhL": [
        "换个房间或透气 3 分钟打破场景触发。",
        "今晚 10 点后退出视觉类社交应用。",
        "把每一次忍住不搜都记作一次真正的复原胜利。"
      ],
      "jaT": "一過性の懐かしさの波 — 検索せず5分間だけやり過ごす",
      "jaD": "回復途中の懐かしさは自然なもの。新しい画像刺激を与えなければ数分で静まります。",
      "jaS": "「過ぎた章が懐かしくても、その本をまた開く必要はない。」",
      "jaL": [
        "部屋を移るか3分間外の空気を吸って気分を切り替える。",
        "今夜は22時以降SNSアプリを閉じる。",
        "検索を見送るたびに回復の前進として自分を褒める。"
      ],
      "esT": "Ola pasajera de nostalgia — Surfea los 5 minutos sin buscar su usuario",
      "esD": "Las olas de nostalgia son normales al sanar y se disuelven mucho antes cuando no las alimentas con fotos nuevas.",
      "esS": "\"Extrañar un capítulo no significa que deba reabrir el libro.\"",
      "esL": [
        "Cambia de habitación o sal 3 minutos a tomar aire fresco.",
        "Cierra redes visuales después de las 22:00 esta noche.",
        "Reconoce cada impulso superado como un triunfo real de recuperación."
      ],
      "ptT": "Onda passageira de nostalgia — Surfe os 5 minutos sem pesquisar",
      "ptD": "Ondas de nostalgia são normais na cura e passam muito mais rápido quando você não as alimenta com imagens novas.",
      "ptS": "\"Sentir falta de um capítulo não quer dizer que eu precise reabrir o livro.\"",
      "ptL": [
        "Mude de cômodo ou saia 3 minutos para pegar ar fresco.",
        "Saia de redes visuais após as 22h hoje à noite.",
        "Reconheça cada impulso vencido como vitória real da sua recuperação."
      ],
      "deT": "Vorübergehende Nostalgie-Welle — 5 Minuten ohne Suche überstehen",
      "deD": "Nostalgie-Wellen sind normal – ohne neue Bilder klingen sie binnen Minuten ab.",
      "deS": "„Ein Kapitel zu vermissen heißt nicht, das Buch wieder aufzuschlagen.“",
      "deL": [
        "Kurz den Raum wechseln oder 3 Minuten frische Luft schnappen.",
        "Visuelle Social-Apps heute nach 22 Uhr schließen.",
        "Jeden übersprungenen Suchimpuls als echten Heilungssieg verbuchen."
      ],
      "frT": "Vague de nostalgie passagère — Surfez 5 minutes sans chercher",
      "frD": "Les vagues de nostalgie sont normales et retombent vite sans nouvelles images.",
      "frS": "« Regretter un chapitre ne veut pas dire rouvrir le livre. »",
      "frL": [
        "Changez de pièce ou prenez 3 minutes d’air frais.",
        "Fermez les réseaux visuels après 22h ce soir.",
        "Comptez chaque envie surmontée comme une vraie victoire."
      ]
    },
    "high": {
      "enT": "Strong Digital Detachment — Reclaiming Your Story",
      "enD": "Your nervous system is detaching cleanly and making space for real present-day joy.",
      "enS": "\"My attention belongs to the life I am building today.\"",
      "enL": [
        "Keep mutual-trigger accounts muted for another 30 days.",
        "Invest tonight in a fresh routine that is 100% yours.",
        "Notice how much calmer your evenings feel now."
      ],
      "koT": "단단한 디지털 분리 — 나의 삶을 온전히 되찾는 중",
      "koD": "신경계가 과거에서 건강하게 분리되며 현재의 새로운 즐거움을 맞을 공간을 열고 있습니다.",
      "koS": "\"나의 시선은 내가 오늘 만들어 가는 삶에 머문다.\"",
      "koL": [
        "연관 트리거 계정은 30일 더 뮤트 상태를 유지하세요.",
        "오늘 밤 오직 나만의 새 루틴에 시간을 써 보세요.",
        "한결 고요해진 저녁 시간을 온전히 누려 보세요."
      ],
      "zhT": "稳健数字抽离 — 正在重掌自己的生活节奏",
      "zhD": "你的神经系统正在平稳抽离，为当下的新快乐腾出空间。",
      "zhS": "“我的注意力属于我正在亲手搭建的今天。”",
      "zhL": [
        "把容易勾起回忆的关联账号再静音 30 天。",
        "今晚投入一件 100% 属于你的新爱好。",
        "感受如今更加宁静安稳的夜晚。"
      ],
      "jaT": "健やかなデジタル距離 — 自分の人生を取り戻しています",
      "jaD": "神経系が過去から健やかに離れ、今の新しい喜びのための余白が生まれています。",
      "jaS": "「私のまなざしは、今日つくっている自分の人生に向いている。」",
      "jaL": [
        "刺激になりやすい関連アカウントはあと30日ミュートを維持。",
        "今夜は100%自分だけの新習慣に時間を使う。",
        "以前より穏やかになった夜の静けさを味わう。"
      ],
      "esT": "Desapego digital firme — Recuperando tu propia historia",
      "esD": "Tu sistema nervioso se desengancha con limpieza y abre espacio para alegría real del presente.",
      "esS": "\"Mi atención pertenece a la vida que estoy construyendo hoy.\"",
      "esL": [
        "Mantén silenciadas cuentas que detonen recuerdos otros 30 días.",
        "Invierte esta noche en una rutina nueva que sea 100% tuya.",
        "Nota cuánto más tranquilas se sienten ahora tus tardes."
      ],
      "ptT": "Desapego digital firme — Reivindicando sua própria história",
      "ptD": "Seu sistema nervoso está desenganchando bem e abrindo espaço para alegria real no presente.",
      "ptS": "\"Minha atenção pertence à vida que estou construindo hoje.\"",
      "ptL": [
        "Mantenha contas gatilho silenciadas por mais 30 dias.",
        "Invista hoje em uma rotina nova 100% sua.",
        "Perceba o quanto suas noites ficaram mais tranquilas."
      ],
      "deT": "Starke digitale Abgrenzung — Du holst dir deinen Fokus zurück",
      "deD": "Dein Nervensystem löst sich sauber und schafft Raum für echte Gegenwart.",
      "deS": "„Meine Aufmerksamkeit gehört dem Leben, das ich heute aufbaue.“",
      "deL": [
        "Auslösende Accounts noch 30 Tage stumm lassen.",
        "Heute Abend Zeit in eine neue eigene Routine stecken.",
        "Spüren, wie viel ruhiger deine Abende geworden sind."
      ],
      "frT": "Détachement numérique solide — Vous reprenez votre histoire en main",
      "frD": "Votre système nerveux se détache sainement pour accueillir le présent.",
      "frS": "« Mon attention appartient à la vie que je construis aujourd’hui. »",
      "frL": [
        "Gardez les comptes déclencheurs en sourdine 30 jours de plus.",
        "Consacrez votre soirée à un rituel 100 % vôtre.",
        "Savourez le calme retrouvé de vos soirées."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "Ex-Partner Social Media Stalking Detox Lock | DopaBrain",
    "metaDesc": "Urge to check an ex’s Instagram stories, follower count, or mutual friends’ tags? Break the self-hurting surveillance loop and protect your healing streak locally.",
    "kicker": "BREAKUP RECOVERY PSYCHOLOGY • EX PROFILE-CHECKING DETOX LOCK",
    "heroTitle": "Ex-Partner Social Media Stalking Detox Lock",
    "heroLead": "Urge to check an ex’s Instagram stories, follower count, or mutual friends’ tags? Break the self-hurting surveillance loop and protect your healing streak locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR PROFILE-SURVEILLANCE PULL (1 = FREE, 5 = HOOKED)",
    "step1Title": "How strongly is the search bar pulling you to check their stories, likes, or new followers right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Lock Search Urge & Protect My Peace",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Still checking an ex’s profile at midnight?",
    "stickySub": "Free 2-min Attachment Style Test",
    "stickyBtn": "Attachment Test →",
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
    "discText": "This interactive workspace is an educational behavioral-psychology self-reflection tool, not financial advice, clinical diagnosis, or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "전애인 인스타·SNS 염탐 차단 락 | DopaBrain",
    "metaDesc": "스토리·팔로워·공통 지인 태그를 몰래 확인하며 상처를 덧내는 루프를 끊고 5분 쿨다운과 회복 스크립트를 제공합니다.",
    "kicker": "이별 회복 심리 · 전애인 인스타·SNS 염탐 충동 5분 차단 락",
    "heroTitle": "전애인 인스타·SNS 염탐 차단 락",
    "heroLead": "스토리·팔로워·공통 지인 태그를 몰래 확인하며 상처를 덧내는 루프를 끊고 5분 쿨다운과 회복 스크립트를 제공합니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 전애인 SNS 염탐 충동 점검 (1 = 자유로움, 5 = 강함)",
    "step1Title": "지금 검색창에서 전애인의 스토리·팔로워·근황을 확인하려는 충동이 얼마나 강한가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "염탐 충동 잠그고 회복 스트릭 지키기",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "밤마다 전애인 인스타·프로필을 염탐하는 습관이 괴로운가요?",
    "stickySub": "무료 2분 애착유형 테스트",
    "stickyBtn": "애착유형 테스트 →",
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
    "discText": "본 인터랙티브 도구는 교육용 행동심리 자기성찰 도구이며 투자 자문, 임상 진단 또는 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "copied": "맞춤 문장을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "title": "前任社交动态窥屏戒断锁 | DopaBrain",
    "metaDesc": "打断半夜偷看前任动态、粉丝列表与点赞记录的自伤循环，守护分手复原进度。",
    "heroTitle": "前任社交动态窥屏戒断锁",
    "heroLead": "打断半夜偷看前任动态、粉丝列表与点赞记录的自伤循环，守护分手复原进度。",
    "step1Title": "前任社交动态窥屏戒断锁",
    "skip": "跳到工具",
    "back": "← 心理健康实验室",
    "langLabel": "语言：",
    "chip1": "5 项冲动信号",
    "chip2": "冷静缓冲锁",
    "chip3": "100% 本地私密",
    "step1Badge": "第 1 步 • 评估当下冲动强度（1 = 平静，5 = 强烈）",
    "step1Sub": "所有评分与笔记仅保存在本地浏览器，绝不上传至任何服务器。",
    "inputLabel": "选填：我给自己的 1 句冷静底线（100% 本地私密）：",
    "ctaBtn": "生成我的冷静行动方案",
    "resetBtn": "重置",
    "resultBadge": "第 2 步 • 你的行为心理冷静方案",
    "noteTitle": "我的个人冷静备忘",
    "meterLabel": "理性稳定指数",
    "scriptTitle": "立即稳住情绪的 1 句自救台词",
    "stepsTitle": "现在就能执行的 3 个稳妥步骤",
    "storyBtn": "保存 1080×1920 摘要卡 (PNG)",
    "copyBtn": "复制台词",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "教育与自我反思说明：",
    "discText": "本交互式工具仅供行为心理科普与自我觉察参考，不构成投资建议、临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "服务条款",
    "copied": "台词已复制！",
    "shared": "工具链接已复制！",
    "savedCard": "1080×1920 PNG 摘要卡已保存！"
  },
  "ja": {
    "title": "元恋人のSNS監視（ストーキング）デトックスロック | DopaBrain",
    "metaDesc": "ストーリーやフォロワー変化を覗いて傷を広げるループを断ち、回復ストリークを守ります。",
    "heroTitle": "元恋人のSNS監視（ストーキング）デトックスロック",
    "heroLead": "ストーリーやフォロワー変化を覗いて傷を広げるループを断ち、回復ストリークを守ります。",
    "step1Title": "元恋人のSNS監視（ストーキング）デトックスロック",
    "skip": "ツールへ移動",
    "back": "← メンタルウェルネスラボ",
    "langLabel": "言語:",
    "chip1": "5つの衝動サイン",
    "chip2": "クールダウン設計",
    "chip3": "100%ローカル完結",
    "step1Badge": "STEP 1 • 今の衝動レベルを確認（1 = 穏やか、5 = 強い）",
    "step1Sub": "すべての回答とメモはお使いのブラウザ内のみに保存され、外部送信されません。",
    "inputLabel": "任意：自分用の冷静メモ1行（100%ローカル保存）：",
    "ctaBtn": "冷静リセットプランを作成",
    "resetBtn": "リセット",
    "resultBadge": "STEP 2 • 行動心理に基づく冷静プロトコル",
    "noteTitle": "自分のクールダウンメモ",
    "meterLabel": "理性バランス指数",
    "scriptTitle": "衝動を止める一言スクリプト",
    "stepsTitle": "今すぐ実行できる3つのステップ",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "スクリプトをコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "教育・自己省察に関するご案内:",
    "discText": "本ツールは行動心理学に基づく教育用セルフチェックであり、投資助言・臨床診断・医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "スクリプトをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNGカードを保存しました！"
  },
  "es": {
    "title": "Bloqueo Detox para Dejar de Revisar Redes de tu Ex | DopaBrain",
    "metaDesc": "Detén el impulso de revisar historias o seguidores y protege tu proceso de sanación.",
    "heroTitle": "Bloqueo Detox para Dejar de Revisar Redes de tu Ex",
    "heroLead": "Detén el impulso de revisar historias o seguidores y protege tu proceso de sanación.",
    "step1Title": "Bloqueo Detox para Dejar de Revisar Redes de tu Ex",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar",
    "langLabel": "Idioma:",
    "chip1": "5 señales de impulso",
    "chip2": "Pausa de calma",
    "chip3": "100 % local",
    "step1Badge": "PASO 1 • EVALÚA LA INTENSIDAD DEL IMPULSO (1 = CALMA, 5 = ALTO)",
    "step1Sub": "Tus respuestas permanecen 100 % privadas en tu navegador local.",
    "inputLabel": "Opcional: Tu regla personal de calma (100 % local):",
    "ctaBtn": "Crear mi plan de calma",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CALMA",
    "noteTitle": "Mi nota personal",
    "meterLabel": "Índice de claridad",
    "scriptTitle": "Frase clave de pausa",
    "stepsTitle": "3 pasos inmediatos",
    "storyBtn": "Guardar tarjeta 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Referencias psicológicas",
    "discTitle": "Aviso educativo:",
    "discText": "Herramienta educativa de autorreflexión conductual; no es asesoría financiera ni diagnóstico clínico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG guardada!"
  },
  "pt": {
    "title": "Trava Detox para Parar de Stalkear Ex nas Redes | DopaBrain",
    "metaDesc": "Quebre o ciclo de checar stories e seguidores e proteja sua paz emocional.",
    "heroTitle": "Trava Detox para Parar de Stalkear Ex nas Redes",
    "heroLead": "Quebre o ciclo de checar stories e seguidores e proteja sua paz emocional.",
    "step1Title": "Trava Detox para Parar de Stalkear Ex nas Redes",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar",
    "langLabel": "Idioma:",
    "chip1": "5 sinais de impulso",
    "chip2": "Pausa de calma",
    "chip3": "100% local",
    "step1Badge": "ETAPA 1 • AVALIE A INTENSIDADE DO IMPULSO (1 = CALMO, 5 = FORTE)",
    "step1Sub": "Suas respostas ficam 100% privadas no seu navegador local.",
    "inputLabel": "Opcional: Sua regra pessoal de calma (100% local):",
    "ctaBtn": "Gerar meu plano de calma",
    "resetBtn": "Redefinir",
    "resultBadge": "ETAPA 2 • SEU PROTOCOLO DE CALMA",
    "noteTitle": "Minha nota pessoal",
    "meterLabel": "Índice de clareza",
    "scriptTitle": "Frase de pausa",
    "stepsTitle": "3 passos imediatos",
    "storyBtn": "Salvar cartão 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar ferramenta",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso educativo:",
    "discText": "Ferramenta educativa de autorreflexão comportamental; não é aconselhamento financeiro nem diagnóstico clínico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Cartão PNG salvo!"
  },
  "de": {
    "title": "Ex-Social-Media-Stalking-Detox-Lock | DopaBrain",
    "metaDesc": "Stoppe den Drang, Storys und Follower zu prüfen, und schütze deinen Heilungsprozess.",
    "heroTitle": "Ex-Social-Media-Stalking-Detox-Lock",
    "heroLead": "Stoppe den Drang, Storys und Follower zu prüfen, und schütze deinen Heilungsprozess.",
    "step1Title": "Ex-Social-Media-Stalking-Detox-Lock",
    "skip": "Zum Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Sprache:",
    "chip1": "5 Impuls-Signale",
    "chip2": "Abkühl-Puffer",
    "chip3": "100 % Lokal & Privat",
    "step1Badge": "SCHRITT 1 • AKTUELLE IMPULSSTÄRKE PRÜFEN (1 = RUHIG, 5 = STARK)",
    "step1Sub": "Alle Eingaben bleiben zu 100 % lokal in deinem Browser – keine Daten werden gesendet.",
    "inputLabel": "Optional: Mein persönlicher Ruhe-Merksatz (100 % lokal):",
    "ctaBtn": "Meinen Ruhe-Plan erstellen",
    "resetBtn": "Zurücksetzen",
    "resultBadge": "SCHRITT 2 • DEIN VERHALTENSPSYCHOLOGISCHER PLAN",
    "noteTitle": "Mein persönlicher Merksatz",
    "meterLabel": "Gelassenheits-Index",
    "scriptTitle": "Dein 1-Satz-Anker für diesen Moment",
    "stepsTitle": "3 sofort umsetzbare Schritte",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Text kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufige Fragen",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Redaktioneller Hinweis:",
    "discText": "Dieses interaktive Tool dient der verhaltenspsychologischen Selbstreflexion und ist keine Finanzberatung, klinische Diagnose oder Therapie.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Text kopiert!",
    "shared": "Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!"
  },
  "fr": {
    "title": "Verrou Détox anti-Stalking Réseaux de son Ex | DopaBrain",
    "metaDesc": "Brisez le réflexe de surveiller stories ou abonnés et protégez votre guérison.",
    "heroTitle": "Verrou Détox anti-Stalking Réseaux de son Ex",
    "heroLead": "Brisez le réflexe de surveiller stories ou abonnés et protégez votre guérison.",
    "step1Title": "Verrou Détox anti-Stalking Réseaux de son Ex",
    "skip": "Aller à l’outil",
    "back": "← Labo Bien-Être Mental",
    "langLabel": "Langue :",
    "chip1": "5 signaux d’impulsion",
    "chip2": "Verrou de pause",
    "chip3": "100 % local & privé",
    "step1Badge": "ÉTAPE 1 • ÉVALUER L’INTENSITÉ IMPULSIVE (1 = CALME, 5 = FORT)",
    "step1Sub": "Toutes vos réponses restent 100 % privées dans votre navigateur, sans aucun envoi serveur.",
    "inputLabel": "Facultatif : Ma phrase personnelle de recul (100 % local) :",
    "ctaBtn": "Générer mon protocole calme",
    "resetBtn": "Réinitialiser",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE COMPORTEMENTAL",
    "noteTitle": "Ma note personnelle de recul",
    "meterLabel": "Indice de sérénité",
    "scriptTitle": "Phrase d’ancrage à garder en tête",
    "stepsTitle": "3 actions concrètes immédiates",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier la phrase",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Note éducative d’autoréflexion :",
    "discText": "Cet espace interactif est un outil éducatif de psychologie comportementale, et non un conseil financier, un diagnostic clinique ou un soin médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Phrase copiée !",
    "shared": "Lien copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !"
  },
  "ru": {
    "title": "Детокс-замок от слежки за бывшим в соцсетях | DopaBrain",
    "metaDesc": "Остановите порыв проверять сторис и подписки, чтобы не ранить себя снова.",
    "heroTitle": "Детокс-замок от слежки за бывшим в соцсетях",
    "heroLead": "Остановите порыв проверять сторис и подписки, чтобы не ранить себя снова.",
    "step1Title": "Детокс-замок от слежки за бывшим в соцсетях",
    "skip": "К инструменту",
    "back": "← Лаборатория благополучия",
    "langLabel": "Язык:",
    "chip1": "5 сигналов импульса",
    "chip2": "Пауза охлаждения",
    "chip3": "100% локально",
    "step1Badge": "ШАГ 1 • ОЦЕНИТЕ СИЛУ ИМПУЛЬСА (1 = СПОКОЙНО, 5 = ОСТРО)",
    "step1Sub": "Все ответы остаются на 100% в вашем браузере и никуда не отправляются.",
    "inputLabel": "Необязательно: Ваше правило паузы (100% локально):",
    "ctaBtn": "Получить план спокойствия",
    "resetBtn": "Сбросить",
    "resultBadge": "ШАГ 2 • ВАШ ПРОТОКОЛ ПАУЗЫ",
    "noteTitle": "Моя заметка",
    "meterLabel": "Индекс ясности",
    "scriptTitle": "Фраза-якорь",
    "stepsTitle": "3 немедленных шага",
    "storyBtn": "Сохранить карточку 1080×1920 (PNG)",
    "copyBtn": "Копировать фразу",
    "shareBtn": "Поделиться",
    "faqTitle": "Частые вопросы",
    "refTitle": "Психологические источники",
    "discTitle": "Образовательное примечание:",
    "discText": "Инструмент самонаблюдения; не является финансовой рекомендацией или медицинским диагнозом.",
    "privacy": "Конфиденциальность",
    "terms": "Условия",
    "copied": "Скопировано!",
    "shared": "Ссылка скопирована!",
    "savedCard": "Карточка PNG сохранена!"
  },
  "hi": {
    "title": "एक्स सोशल मीडिया स्टॉकिंग डिटॉक्स लॉक | DopaBrain",
    "metaDesc": "स्टोरी व फॉलोअर्स देखने की आदत तोड़ें और अपनी मानसिक शांति बचाएं।",
    "heroTitle": "एक्स सोशल मीडिया स्टॉकिंग डिटॉक्स लॉक",
    "heroLead": "स्टोरी व फॉलोअर्स देखने की आदत तोड़ें और अपनी मानसिक शांति बचाएं।",
    "step1Title": "एक्स सोशल मीडिया स्टॉकिंग डिटॉक्स लॉक",
    "skip": "टूल पर जाएं",
    "back": "← वेलनेस लैब",
    "langLabel": "भाषा:",
    "chip1": "5 आवेग संकेत",
    "chip2": "शांत विराम लॉक",
    "chip3": "100% लोकल व निजी",
    "step1Badge": "चरण 1 • अभी के आवेग की तीव्रता जांचें (1 = शांत, 5 = तेज)",
    "step1Sub": "आपके सभी उत्तर 100% आपके ब्राउज़र में निजी रहते हैं।",
    "inputLabel": "वैकल्पिक: मेरा शांत नियम नोट (100% लोकल):",
    "ctaBtn": "मेरा शांत प्लान बनाएं",
    "resetBtn": "रीसेट",
    "resultBadge": "चरण 2 • आपका शांत व्यवहार प्लान",
    "noteTitle": "मेरा निजी नोट",
    "meterLabel": "स्पष्टता सूचकांक",
    "scriptTitle": "शांत रहने का मुख्य वाक्य",
    "stepsTitle": "तुरंत करने योग्य 3 कदम",
    "storyBtn": "1080×1920 कार्ड सहेजें (PNG)",
    "copyBtn": "वाक्य कॉपी करें",
    "shareBtn": "शेयर करें",
    "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
    "refTitle": "मनोवैज्ञानिक संदर्भ",
    "discTitle": "शैक्षिक सूचना:",
    "discText": "यह शैक्षिक आत्म-चिंतन टूल है; वित्तीय सलाह या चिकित्सकीय निदान नहीं है।",
    "privacy": "गोपनीयता",
    "terms": "शर्तें",
    "copied": "कॉपी हो गया!",
    "shared": "लिंक कॉपी हुआ!",
    "savedCard": "PNG कार्ड सहेजा गया!"
  },
  "id": {
    "title": "Kunci Detoks Berhenti Stalking Medsos Mantan | DopaBrain",
    "metaDesc": "Putus dorongan mengecek story atau pengikut mantan demi ketenangan hati.",
    "heroTitle": "Kunci Detoks Berhenti Stalking Medsos Mantan",
    "heroLead": "Putus dorongan mengecek story atau pengikut mantan demi ketenangan hati.",
    "step1Title": "Kunci Detoks Berhenti Stalking Medsos Mantan",
    "skip": "Ke alat",
    "back": "← Lab Kesehatan Mental",
    "langLabel": "Bahasa:",
    "chip1": "5 sinyal impuls",
    "chip2": "Jeda pendinginan",
    "chip3": "100% lokal & privat",
    "step1Badge": "LANGKAH 1 • CEK INTENSITAS IMPULS (1 = TENANG, 5 = KUAT)",
    "step1Sub": "Semua jawaban tetap 100% privat di browser lokal Anda.",
    "inputLabel": "Opsional: Catatan batas tenang pribadi (100% lokal):",
    "ctaBtn": "Buat Rencana Tenang Saya",
    "resetBtn": "Reset",
    "resultBadge": "LANGKAH 2 • PROTOKOL TENANG ANDA",
    "noteTitle": "Catatan Pribadi Saya",
    "meterLabel": "Indeks Kejernihan",
    "scriptTitle": "Kalimat Penahan Impuls",
    "stepsTitle": "3 Langkah Segera",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin Kalimat",
    "shareBtn": "Bagikan Alat",
    "faqTitle": "Pertanyaan Umum",
    "refTitle": "Referensi Psikologi",
    "discTitle": "Catatan Edukasi:",
    "discText": "Alat refleksi psikologi perilaku edukatif; bukan saran keuangan atau diagnosis medis.",
    "privacy": "Privasi",
    "terms": "Ketentuan",
    "copied": "Disalin!",
    "shared": "Tautan disalin!",
    "savedCard": "Kartu PNG tersimpan!"
  },
  "tr": {
    "title": "Eski Sevgili Sosyal Medya Stalk Detoks Kilidi | DopaBrain",
    "metaDesc": "Hikaye ve takipçi bakma dürtüsünü kırın ve iyileşme sürecinizi koruyun.",
    "heroTitle": "Eski Sevgili Sosyal Medya Stalk Detoks Kilidi",
    "heroLead": "Hikaye ve takipçi bakma dürtüsünü kırın ve iyileşme sürecinizi koruyun.",
    "step1Title": "Eski Sevgili Sosyal Medya Stalk Detoks Kilidi",
    "skip": "Araca geç",
    "back": "← Zihin Sağlığı Labı",
    "langLabel": "Dil:",
    "chip1": "5 dürtü işareti",
    "chip2": "Sakinleşme kilidi",
    "chip3": "%100 yerel & gizli",
    "step1Badge": "ADIM 1 • ANLIK DÜRTÜ ŞİDDETİNİ ÖLÇ (1 = SAKİN, 5 = YOĞUN)",
    "step1Sub": "Tüm yanıtlarınız %100 yerel tarayıcınızda kalır, sunucuya gönderilmez.",
    "inputLabel": "İsteğe bağlı: Kişisel sakinlik notum (%100 yerel):",
    "ctaBtn": "Sakinlik Planımı Oluştur",
    "resetBtn": "Sıfırla",
    "resultBadge": "ADIM 2 • DAVRANIŞSAL SAKİNLİK PROTOKOLÜNÜZ",
    "noteTitle": "Kişisel Notum",
    "meterLabel": "Sakinlik İndeksi",
    "scriptTitle": "Dürtüyü Durduran Cümle",
    "stepsTitle": "Hemen Uygulanacak 3 Adım",
    "storyBtn": "1080×1920 Kartı Kaydet (PNG)",
    "copyBtn": "Cümleyi Kopyala",
    "shareBtn": "Aracı Paylaş",
    "faqTitle": "Sık Sorulan Sorular",
    "refTitle": "Psikolojik Referanslar",
    "discTitle": "Eğitici Uyarı:",
    "discText": "Bu araç davranışsal psikoloji öz-farkındalık aracıdır; finansal tavsiye veya klinik teşhis değildir.",
    "privacy": "Gizlilik",
    "terms": "Koşullar",
    "copied": "Kopyalandı!",
    "shared": "Bağlantı kopyalandı!",
    "savedCard": "PNG kart kaydedildi!"
  }
};
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || ''; }
  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }
  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "ex_stalking_lock_complete", { tool_slug: "stalking-ex-social-media-detox-lock", result_band: band, locale: state.lang });
    }
  }
  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    var lk = locKey();
    AXES.forEach(function (ax) {
      var row = document.createElement('div'); row.className = 'axis-row';
      var head = document.createElement('div'); head.className = 'axis-head';
      var lbl = document.createElement('label'); lbl.setAttribute('for', 'ax-' + ax.id);
      lbl.textContent = ax[lk] || ax.en;
      var val = document.createElement('span'); val.className = 'axis-val'; val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl); head.appendChild(val);
      var inp = document.createElement('input');
      inp.type = 'range'; inp.min = '1'; inp.max = '5'; inp.value = String(state.vals[ax.id]);
      inp.id = 'ax-' + ax.id; inp.className = 'axis-range';
      inp.addEventListener('input', function () { state.vals[ax.id] = Number(inp.value); val.textContent = inp.value + ' / 5'; saveLocal(); });
      row.appendChild(head); row.appendChild(inp); wrap.appendChild(row);
    });
  }
  function compute() {
    var sum = 0; AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 38 ? 'low' : pct < 70 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }
  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'), no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(res.band);
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {} }
  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return;
      var p = JSON.parse(raw);
      if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals);
      if (typeof p.note === 'string') state.note = p.note;
    } catch (_) {}
  }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n')); if (!val) return;
      if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val;
    });
    var back = document.getElementById('backLink');
    if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    buildAxes();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) {
      select.value = state.lang;
      select.addEventListener('change', function () {
        state.lang = select.value;
        var u = new URL(window.location.href); u.searchParams.set('lang', state.lang);
        window.history.replaceState({}, '', u.toString()); applyI18n();
      });
    }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true; buildAxes();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('scriptOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = "https://dopabrain.com/portal/tools/stalking-ex-social-media-detox-lock.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "stalking-ex-social-media-detox-lock", filename: "dopabrain-stalking-ex-social-media-detox-lock-card.png",
        badge: "BREAKUP RECOVERY PSYCHOLOGY • EX PROFILE-CHECKING DETOX LOCK", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#a855f7", accent2: "#ec4899"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();