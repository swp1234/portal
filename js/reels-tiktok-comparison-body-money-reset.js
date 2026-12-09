/* Reels & TikTok Looks/Wealth Comparison Reality Reset — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_reels_comparison_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "unfiltered_vs_staged",
      "en": "Behind-the-Scenes vs. Staged — Comparing your tired Tuesday evening to someone’s edited 12-second highlight",
      "ko": "민낯 일상 vs 연출 12초 — 피곤한 내 화요일 저녁을 남의 조명·편집 12초와 비교함",
      "zh": "素颜日常对比精修 12 秒 — 拿自己疲惫的周二傍晚对比别人打光剪辑的 12 秒高光",
      "ja": "素の日常vs演出12秒 — 疲れた自分の火曜夜を他人の照明・編集済み12秒と比べてしまう",
      "es": "Vida real vs. escena armada — Comparar tu martes cansado con un clip editado de 12 segundos",
      "pt": "Bastidor real vs. palco montado — Comparar sua terça cansada ao corte editado de 12 segundos",
      "de": "Alltag vs. Inszenierung — Dein müder Dienstagabend gegen 12 perfekt ausgeleuchtete Sekunden",
      "fr": "Quotidien brut vs 12s mises en scène — Comparer votre mardi fatigué à un extrait monté"
    },
    {
      "id": "survivorship_wealth",
      "en": "Viral Income Illusion — Assuming rare flex clips (\"22 and retired\") represent normal peers",
      "ko": "과시성 수익 착시 — \"20대 월 수천\" 같은 극단적 바이럴 클립을 평범한 또래 기준으로 착각함",
      "zh": "暴富幸存者错觉 — 把极少数炫富爆款当成同龄人的普通生活标准",
      "ja": "バイラル収入錯覚 — ごく一部の豪華クリップを同世代の普通だと錯覚する",
      "es": "Ilusión viral de ingresos — Asumir que clips raros (\"jubilado a los 22\") representan tu generación",
      "pt": "Ilusão viral de renda — Achar que vídeos raros (\"aposentado aos 22\") representam colegas comuns",
      "de": "Virale Einkommens-Illusion — Extreme Flex-Clips als normalen Maßstab Gleichaltriger nehmen",
      "fr": "Illusion de richesse virale — Prendre des clips extrêmes pour la norme de votre génération"
    },
    {
      "id": "filter_body_drift",
      "en": "Beauty-Filter Drift — Feeling harsher about your real skin, body, or face right after scrolling",
      "ko": "필터 외모 현타 — 숏폼을 끈 직후 거울 속 내 피부·체형·얼굴에 유독 가혹해짐",
      "zh": "美颜滤镜落差 — 刷完短视频后对镜子里真实的皮肤与身材格外苛刻",
      "ja": "加工フィルター落差 — 動画を見た直後、鏡の中の素の自分に急に厳しくなる",
      "es": "Distorsión por filtros — Juzgar más duro tu piel, cuerpo o rostro real justo tras deslizar",
      "pt": "Distorção por filtros — Criticar mais sua pele, corpo ou rosto real logo após rolar o feed",
      "de": "Beauty-Filter-Verzerrung — Direkt nach dem Scrollen deutlich strenger mit dem eigenen Spiegelbild sein",
      "fr": "Biais des filtres — Devenir soudain plus dur envers votre reflet juste après avoir scrollé"
    },
    {
      "id": "algorithm_loop",
      "en": "Envy-Bait Retention — Pausing 3 seconds on flex clips teaches the algorithm to serve 10 more",
      "ko": "알고리즘 박탈감 루프 — 부러운 영상에 3초만 멈춰도 알고리즘이 비슷한 영상을 10개 더 띄움",
      "zh": "算法精准投喂落差 — 在炫耀视频多停 3 秒，算法立刻再推送十条同类刺激",
      "ja": "アルゴリズムの羨望ループ — 3秒見入るだけで同系統の自慢動画が10本連続で流れてくる",
      "es": "Retención por envidia — Pausar 3 s en clips de lujo enseña al algoritmo a servir 10 más iguales",
      "pt": "Retenção por inveja — Parar 3s em vídeos de ostentação ensina o algoritmo a mandar mais 10",
      "de": "Neid-Köder-Schleife — 3 Sekunden Zögern bringt den Algorithmus dazu, 10 weitere Flex-Clips zu zeigen",
      "fr": "Boucle d’envie algorithmique — Hésiter 3 secondes suffit pour recevoir 10 clips de luxe de plus"
    },
    {
      "id": "real_life_numbing",
      "en": "Gratitude Numbing — Suddenly feeling bored with real achievements you were proud of yesterday",
      "ko": "현실 만족감 마비 — 어제까지 뿌듯했던 내 진짜 성취와 일상이 갑자기 초라해 보임",
      "zh": "现实满足感麻木 — 昨天还觉得踏实自豪的真实生活突然索然无味",
      "ja": "現実の満足感マヒ — 昨日まで誇らしかった自分の日常が急に色褪せて見える",
      "es": "Anestesia de gratitud — Aburrirte de pronto de logros reales que ayer te llenaban de orgullo",
      "pt": "Anestesia de gratidão — Desanimar de conquistas reais de ontem que antes davam orgulho",
      "de": "Alltags-Abwertung — Echte Erfolge von gestern fühlen sich plötzlich klein an",
      "fr": "Anesthésie de la gratitude — Vos vraies fiertés d’hier paraissent soudain fades"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Strong Algorithmic Distortion — Mute Flex Accounts & Re-Anchor in Real Life",
      "enD": "Short-form feeds rank for arousal, envy, and insecurity—not statistical reality. You are comparing your full unedited life to a commercialized highlight sample of the top 0.01% plus filters.",
      "enS": "\"My feed is a commercial highlight reel engineered for retention, not a mirror of normal life. I measure my pace against who I was last year.\"",
      "enL": [
        "Tap \"Not Interested\" on 5 luxury-flex or beauty-comparison reels right now to retrain your feed.",
        "Put the phone down for 15 minutes and notice 3 real physical people or spaces around you.",
        "Write down 1 honest win from your real life this month."
      ],
      "koT": "강한 알고리즘 비교 현타 — 과시 계정을 정리하고 현실 감각으로 즉시 복귀하세요",
      "koD": "숏폼 알고리즘은 현실의 평균이 아니라 질투·불안·자극을 극대화하는 0.01% 연출본을 우선 노출합니다. 내 24시간 민낯과 타인의 상업용 12초 하이라이트를 비교하는 것은 공정한 게임이 아닙니다.",
      "koS": "\"내 피드는 체류 시간을 늘리려 설계된 상업용 하이라이트일 뿐 현실의 평균이 아니다. 나는 작년보다 나아진 내 속도로 나를 측정한다.\"",
      "koL": [
        "지금 바로 과시·외모 비교 릴스 5개에 \"관심 없음\"을 눌러 알고리즘을 재훈련하세요.",
        "15분간 폰을 내려놓고 내 주변의 실제 사람들과 공간을 바라보세요.",
        "이번 달 내 현실에서 해낸 진짜 성취 1가지를 메모해 보세요."
      ],
      "zhT": "强算法攀比扭曲 — 静音炫耀账号，立刻回到真实生活锚点",
      "zhD": "短视频算法按焦虑与羡慕停留时长排序，而非真实统计分布。拿自己未剪辑的 24 小时去比商业精修的 0.01%，从一开始就不是公平比较。",
      "zhS": "“信息流是为了留存率设计的商业高光，不是正常生活的镜子。我只和去年的自己比配速。”",
      "zhL": [
        "现在就对 5 条炫富或容貌焦虑视频点击“不感兴趣”，重训算法。",
        "放下手机 15 分钟，看看身边真实的普通人与真实空间。",
        "写下本月你在现实生活中完成的一件扎实小事。"
      ],
      "jaT": "強いアルゴリズム比較ダメージ — 見栄系アカウントを整理し現実の感覚へ戻る",
      "jaD": "ショート動画のアルゴリズムは現実の平均ではなく、羨望や不安で手が止まる0.01%の演出映像を優先表示します。素の毎日と商業ハイライトを比べる必要はありません。",
      "jaS": "「フィードは滞在時間を稼ぐ商業ハイライトであり現実の基準ではない。去年の自分と今の自分を比べよう。」",
      "jaL": [
        "見栄・外見比較の動画5本に「興味なし」を押しアルゴリズムを再教育する。",
        "15分スマホを置き、現実の街や身の回りの景色に目を戻す。",
        "今月のリアルな自分の小さな達成を1つ書き出す。"
      ],
      "esT": "Distorsión algorítmica fuerte — Silencia cuentas de lujo y reánclate en la vida real",
      "esD": "Los feeds cortos priorizan excitación, envidia e inseguridad, no estadística real. Comparas tu vida entera sin editar con una muestra comercial del 0.01% con filtros.",
      "esS": "\"Mi feed es un escaparate comercial hecho para retener atención, no un espejo de la vida normal. Mido mi avance frente a quien fui el año pasado.\"",
      "esL": [
        "Pulsa \"No me interesa\" en 5 reels de lujo o comparación física ya para reentrenar el feed.",
        "Deja el móvil 15 minutos y observa 3 personas o espacios físicos reales cerca de ti.",
        "Anota 1 logro honesto de tu vida real este mes."
      ],
      "ptT": "Distorção algorítmica forte — Silencie contas de ostentação e reancore na vida real",
      "ptD": "Feeds curtos ranqueiam por estímulo, inveja e insegurança — não realidade estatística. Você compara sua vida inteira sem edição a um comercial filtrado do 0,01%.",
      "ptS": "\"Meu feed é uma vitrine comercial feita para prender atenção, não espelho da vida comum. Meço meu ritmo contra quem eu era no ano passado.\"",
      "ptL": [
        "Toque em \"Não tenho interesse\" em 5 reels de ostentação ou comparação corporal agora para retreinar o feed.",
        "Largue o celular 15 minutos e repare em 3 pessoas ou espaços reais à sua volta.",
        "Anote 1 conquista honesta da sua vida real neste mês."
      ],
      "deT": "Starke Algorithmus-Verzerrung — Flex-Accounts stummen & in der Realität ankommen",
      "deD": "Kurzvideo-Feeds optimieren auf Neid und Verweildauer, nicht auf Realität. Dein ungeschnittener Alltag gegen gefilterte 0,01-%-Clips ist kein fairer Maßstab.",
      "deS": "„Mein Feed ist ein kommerzielles Highlight-Reel für Klickzeit, kein Spiegel des echten Lebens.“",
      "deL": [
        "Bei 5 Flex- oder Vergleichs-Reels sofort „Kein Interesse“ tippen.",
        "Handy 15 Minuten weglegen und echte Umgebung wahrnehmen.",
        "Einen echten persönlichen Fortschritt dieses Monats aufschreiben."
      ],
      "frT": "Forte distorsion algorithmique — Coupez les comptes ostentatoires et revenez au réel",
      "frD": "Les algorithmes maximisent l’envie et la rétention, jamais la réalité statistique. Comparer votre vraie vie aux 0,01 % filtrés est un jeu truqué.",
      "frS": "« Mon fil est une vitrine conçue pour capter mon attention, pas un miroir de la vraie vie. »",
      "frL": [
        "Cliquez « Pas intéressé » sur 5 vidéos de luxe ou comparaison pour rééduquer l’algorithme.",
        "Posez le téléphone 15 minutes et regardez la vraie vie autour de vous.",
        "Notez une vraie victoire personnelle de ce mois-ci."
      ]
    },
    "mid": {
      "enT": "Mild Highlight-Reel Haze — Curate Your Feed & Step Back Outdoors",
      "enD": "Your grounded perspective is intact; trimming 5 triggering accounts keeps your feed energizing.",
      "enS": "\"I curate what enters my eyes the same way I choose what I eat.\"",
      "enL": [
        "Unfollow 3 accounts that leave you feeling smaller.",
        "Follow 2 craft, nature, or skill channels instead.",
        "Take a 10-minute phone-free walk today."
      ],
      "koT": "가벼운 피드 피로 — 피드를 정리하고 현실 감각으로 전환하세요",
      "koD": "현실 감각은 잘 유지되고 있습니다. 비교를 부르는 계정 5개만 정리해도 피드가 훨씬 편안해집니다.",
      "koS": "\"내 눈에 들어오는 피드도 내가 먹는 음식처럼 까다롭게 고른다.\"",
      "koL": [
        "보고 나면 기분이 작아지는 계정 3개를 오늘 언팔로우하세요.",
        "대신 취미·자연·배움 채널 2개로 채워 보세요.",
        "오늘 10분간 폰 없이 가볍게 산책해 보세요."
      ],
      "zhT": "轻度信息流迷雾 — 清理关注列表，回到线下节奏",
      "zhD": "你的现实锚点很稳，取关 5 个制造焦虑的账号就能让刷手机恢复轻松。",
      "zhS": "“我像挑选食物一样，认真筛选进入眼睛的信息流。”",
      "zhL": [
        "今天取关 3 个让你越看越自卑的账号。",
        "替换为 2 个手作、自然或实用技能频道。",
        "今天进行一次 10 分钟不带手机的散步。"
      ],
      "jaT": "軽度のフィード疲れ — フォローを整理して現実ペースへ切り替え",
      "jaD": "現実感覚は保たれています。比較を招くアカウントを5つ外すだけで楽になります。",
      "jaS": "「食べるものを選ぶように、目に入れるフィードも自分で選ぶ。」",
      "jaL": [
        "見ると気分が縮むアカウントを3つフォロー解除する。",
        "代わりに自然・学び・趣味系を2つ加える。",
        "今日10分だけスマホを持たずに歩く。"
      ],
      "esT": "Bruma leve de escaparate — Depura tu feed y sal al aire libre",
      "esD": "Tu mirada con los pies en la tierra sigue intacta; podar 5 cuentas mantiene el feed sano.",
      "esS": "\"Selecciono lo que entra por mis ojos igual que cuido lo que como.\"",
      "esL": [
        "Deja de seguir 3 cuentas que te dejan sintiéndote menor.",
        "Sigue a cambio 2 canales de oficio, naturaleza o aprendizaje.",
        "Da hoy una caminata de 10 minutos sin teléfono."
      ],
      "ptT": "Neblina leve de vitrine — Limpe o feed e dê uma volta lá fora",
      "ptD": "Seu senso de realidade está intacto; podar 5 contas gatilho mantém o feed saudável.",
      "ptS": "\"Seleciono o que entra pelos olhos do mesmo jeito que escolho o que como.\"",
      "ptL": [
        "Deixe de seguir 3 contas que te diminuem.",
        "Siga 2 canais de ofício, natureza ou habilidade no lugar.",
        "Faça uma caminhada de 10 minutos sem celular hoje."
      ],
      "deT": "Leichter Feed-Nebel — Feed kuratieren & kurz rausgehen",
      "deD": "Dein Bodenkontakt stimmt – 5 stressende Accounts entfolgen hält deinen Feed gesund.",
      "deS": "„Ich wähle meine Feeds so bewusst wie meine Ernährung.“",
      "deL": [
        "3 Accounts entfolgen, die dich kleiner fühlen lassen.",
        "2 Natur- oder Lernkanäle ergänzen.",
        "Heute 10 Minuten ohne Handy spazieren gehen."
      ],
      "frT": "Brume légère du fil — Nettoyez vos abonnements et aérez-vous",
      "frD": "Votre recul tient bon : désabonner 5 comptes anxiogènes suffira.",
      "frS": "« Je choisis mes fils d’actualité avec autant de soin que ce que je mange. »",
      "frL": [
        "Désabonnez-vous de 3 comptes qui vous diminuent.",
        "Ajoutez 2 chaînes nature ou apprentissage.",
        "Marchez 10 minutes sans téléphone aujourd’hui."
      ]
    },
    "high": {
      "enT": "Grounded Self-Anchor — Clear Eyes Through the Algorithm",
      "enD": "You enjoy media lightly without letting staged clips define your worth.",
      "enS": "\"Real life is lived in 3D, not inside a 9:16 highlight frame.\"",
      "enL": [
        "Keep short-form apps off your home screen.",
        "Protect your morning from social feeds.",
        "Invest energy in real-world friendships and craft."
      ],
      "koT": "단단한 자기 앵커 — 알고리즘 착시를 꿰뚫어 보는 상태",
      "koD": "연출된 클립에 자존감을 맡기지 않고 미디어를 가볍고 건강하게 소비하고 있습니다.",
      "koS": "\"진짜 삶은 9:16 하이라이트 프레임이 아니라 입체적인 현실에서 살아간다.\"",
      "koL": [
        "숏폼 앱을 홈 화면에서 계속 치워 두세요.",
        "아침 첫 30분은 피드 없이 나만의 리듬으로 시작하세요.",
        "현실의 관계와 취미에 에너지를 이어가세요."
      ],
      "zhT": "稳固自我锚点 — 看透算法滤镜不受动摇",
      "zhD": "你能轻松看待短视频内容，不被精修画面左右自我评价。",
      "zhS": "“真实人生是立体的，从不在 9:16 的精修画框里。”",
      "zhL": [
        "继续把短视频应用移出主屏。",
        "保护清晨前 30 分钟不被信息流打扰。",
        "把精力留给真实世界的友谊与热爱。"
      ],
      "jaT": "揺るがない自己軸 — アルゴリズムの錯覚を見抜けています",
      "jaD": "演出クリップに自分の価値を委ねず、メディアと健やかに付き合えています。",
      "jaS": "「本当の人生は9:16の切り抜き枠ではなく、リアルな今にある。」",
      "jaL": [
        "ショート動画アプリをホーム画面から外したまま保つ。",
        "朝の最初の30分をSNSから守る。",
        "リアルな人間関係と趣味に時間を使う。"
      ],
      "esT": "Autoancla firme — Mirada clara a través del algoritmo",
      "esD": "Disfrutas los videos con ligereza sin dejar que clips guionizados definan tu valía.",
      "esS": "\"La vida real se vive en 3D, no dentro de un marco vertical 9:16.\"",
      "esL": [
        "Mantén las apps de video corto fuera de tu pantalla principal.",
        "Protege tus mañanas de los feeds sociales.",
        "Invierte energía en amistades reales y oficio."
      ],
      "ptT": "Autoâncora firme — Olhar lúcido através do algoritmo",
      "ptD": "Você curte mídia com leveza sem deixar vídeos montados definirem seu valor.",
      "ptS": "\"A vida real acontece em 3D, não dentro de um quadro vertical 9:16.\"",
      "ptL": [
        "Mantenha apps de vídeo curto fora da tela inicial.",
        "Proteja suas manhãs das redes sociais.",
        "Invista energia em amizades reais e ofício."
      ],
      "deT": "Geerdeter Selbst-Anker — Klare Sicht durch den Algorithmus",
      "deD": "Du nutzt Medien entspannt, ohne deinen Wert an inszenierte Clips zu hängen.",
      "deS": "„Echtes Leben findet in 3D statt, nicht im 9:16-Highlight-Rahmen.“",
      "deL": [
        "Kurzvideo-Apps weiter vom Homescreen fernhalten.",
        "Den Morgen feed-frei starten.",
        "Energie in echte Freundschaften und Hobbys stecken."
      ],
      "frT": "Ancrage personnel solide — Regard lucide face à l’algorithme",
      "frD": "Vous profitez des médias avec légèreté sans laisser les écrans dicter votre valeur.",
      "frS": "« La vraie vie se vit en 3D, pas dans un cadre 9:16. »",
      "frL": [
        "Gardez les applis de vidéos courtes hors de l’écran d’accueil.",
        "Protégez vos matins des fils sociaux.",
        "Investissez dans vos liens réels."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "Reels & TikTok Looks/Wealth Comparison Reality Reset | DopaBrain",
    "metaDesc": "Feeling sudden inadequacy after 20 minutes of filtered looks, luxury travel, and viral income reels? Deconstruct algorithmic highlight-reel distortion in 90 seconds locally.",
    "kicker": "MEDIA PSYCHOLOGY • REELS & TIKTOK COMPARISON DISTORTION RESET",
    "heroTitle": "Reels & TikTok Looks/Wealth Comparison Reality Reset",
    "heroLead": "Feeling sudden inadequacy after 20 minutes of filtered looks, luxury travel, and viral income reels? Deconstruct algorithmic highlight-reel distortion in 90 seconds locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK ALGORITHMIC COMPARISON DISTORTION (1 = GROUNDED, 5 = DRAINED)",
    "step1Title": "How heavily did the last 20 minutes of short-form scrolling distort how you see your own life?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Break Feed Illusion & Reset Perspective",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Are algorithm feeds draining your self-worth?",
    "stickySub": "Free 2-min Burnout Test",
    "stickyBtn": "Burnout Test →",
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
    "title": "릴스·틱톡 외모·재력 비교 현타 리셋 | DopaBrain",
    "metaDesc": "필터 외모와 과시성 재력 릴스를 본 직후 밀려오는 상대적 박탈감의 알고리즘 왜곡을 90초 만에 해독합니다.",
    "kicker": "미디어 심리 · 릴스·틱톡 외모·재력 비교 현타 90초 현실 리셋",
    "heroTitle": "릴스·틱톡 외모·재력 비교 현타 리셋",
    "heroLead": "필터 외모와 과시성 재력 릴스를 본 직후 밀려오는 상대적 박탈감의 알고리즘 왜곡을 90초 만에 해독합니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 알고리즘 비교 현타 점검 (1 = 단단함, 5 = 현타 큼)",
    "step1Title": "방금 전 20분간의 숏폼 피드가 내 외모·재력·삶에 대한 시선을 얼마나 왜곡했나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "피드 착시 깨고 현실 감각 되찾기",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "릴스·틱톡 비교 피드가 자존감과 에너지를 깎고 있나요?",
    "stickySub": "무료 2분 번아웃 테스트",
    "stickyBtn": "번아웃 테스트 →",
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
    "title": "短视频外貌与财富攀比落差重置 | DopaBrain",
    "metaDesc": "刷完精修颜值与炫富短视频后突感焦虑？90秒拆解算法滤镜扭曲，找回真实配速。",
    "heroTitle": "短视频外貌与财富攀比落差重置",
    "heroLead": "刷完精修颜值与炫富短视频后突感焦虑？90秒拆解算法滤镜扭曲，找回真实配速。",
    "step1Title": "短视频外貌与财富攀比落差重置",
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
    "title": "リール・TikTok外見・資産比較リセット | DopaBrain",
    "metaDesc": "加工された容姿や豪華な暮らしのショート動画で落ち込んだ心を90秒で現実へ戻します。",
    "heroTitle": "リール・TikTok外見・資産比較リセット",
    "heroLead": "加工された容姿や豪華な暮らしのショート動画で落ち込んだ心を90秒で現実へ戻します。",
    "step1Title": "リール・TikTok外見・資産比較リセット",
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
    "title": "Reset de Comparación en Reels y TikTok | DopaBrain",
    "metaDesc": "Desmonta la distorsión algorítmica de riqueza y apariencia en 90 segundos en local.",
    "heroTitle": "Reset de Comparación en Reels y TikTok",
    "heroLead": "Desmonta la distorsión algorítmica de riqueza y apariencia en 90 segundos en local.",
    "step1Title": "Reset de Comparación en Reels y TikTok",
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
    "title": "Reset de Comparação em Reels e TikTok | DopaBrain",
    "metaDesc": "Desmonte a distorção algorítmica de aparência e dinheiro em 90 segundos.",
    "heroTitle": "Reset de Comparação em Reels e TikTok",
    "heroLead": "Desmonte a distorção algorítmica de aparência e dinheiro em 90 segundos.",
    "step1Title": "Reset de Comparação em Reels e TikTok",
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
    "title": "Reels- & TikTok-Vergleichs-Realitätsreset | DopaBrain",
    "metaDesc": "Entlarve in 90 Sekunden die algorithmische Filter- und Luxus-Verzerrung.",
    "heroTitle": "Reels- & TikTok-Vergleichs-Realitätsreset",
    "heroLead": "Entlarve in 90 Sekunden die algorithmische Filter- und Luxus-Verzerrung.",
    "step1Title": "Reels- & TikTok-Vergleichs-Realitätsreset",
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
    "title": "Reset Comparaison Physique & Richesse Reels/TikTok | DopaBrain",
    "metaDesc": "Déconstruisez en 90 secondes la distorsion algorithmique des filtres et du luxe.",
    "heroTitle": "Reset Comparaison Physique & Richesse Reels/TikTok",
    "heroLead": "Déconstruisez en 90 secondes la distorsion algorithmique des filtres et du luxe.",
    "step1Title": "Reset Comparaison Physique & Richesse Reels/TikTok",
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
    "title": "Сброс сравнения внешности и дохода в Reels/TikTok | DopaBrain",
    "metaDesc": "Разберите алгоритмическую иллюзию роскоши и фильтров за 90 секунд локально.",
    "heroTitle": "Сброс сравнения внешности и дохода в Reels/TikTok",
    "heroLead": "Разберите алгоритмическую иллюзию роскоши и фильтров за 90 секунд локально.",
    "step1Title": "Сброс сравнения внешности и дохода в Reels/TikTok",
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
    "title": "रील्स व टिकटॉक तुलना रियलिटी रीसेट | DopaBrain",
    "metaDesc": "90 सेकंड में एल्गोरिद्म के फ़िल्टर और दिखावे के भ्रम से बाहर निकलें।",
    "heroTitle": "रील्स व टिकटॉक तुलना रियलिटी रीसेट",
    "heroLead": "90 सेकंड में एल्गोरिद्म के फ़िल्टर और दिखावे के भ्रम से बाहर निकलें।",
    "step1Title": "रील्स व टिकटॉक तुलना रियलिटी रीसेट",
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
    "title": "Reset Perbandingan Fisik & Harta Reels/TikTok | DopaBrain",
    "metaDesc": "Bongkar ilusi algoritma pamer kekayaan dan filter dalam 90 detik secara lokal.",
    "heroTitle": "Reset Perbandingan Fisik & Harta Reels/TikTok",
    "heroLead": "Bongkar ilusi algoritma pamer kekayaan dan filter dalam 90 detik secara lokal.",
    "step1Title": "Reset Perbandingan Fisik & Harta Reels/TikTok",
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
    "title": "Reels ve TikTok Görünüm/Gelir Kıyaslama Sıfırlama | DopaBrain",
    "metaDesc": "90 saniyede algoritmik filtre ve lüks yanılsamasını çözüp gerçekliğe dönün.",
    "heroTitle": "Reels ve TikTok Görünüm/Gelir Kıyaslama Sıfırlama",
    "heroLead": "90 saniyede algoritmik filtre ve lüks yanılsamasını çözüp gerçekliğe dönün.",
    "step1Title": "Reels ve TikTok Görünüm/Gelir Kıyaslama Sıfırlama",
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
      window.gtag('event', "reels_comparison_reset_complete", { tool_slug: "reels-tiktok-comparison-body-money-reset", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/reels-tiktok-comparison-body-money-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "reels-tiktok-comparison-body-money-reset", filename: "dopabrain-reels-tiktok-comparison-body-money-reset-card.png",
        badge: "MEDIA PSYCHOLOGY • REELS & TIKTOK COMPARISON DISTORTION RESET", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#f59e0b", accent2: "#ec4899"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();