/* Midnight Food Delivery & Late-Night Craving Pause — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_midnight_delivery_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "specific_crunch_craving",
      "en": "Hyper-Specific Craving — Only wanting fried/salty/sweet delivery food, while a simple apple sounds boring",
      "ko": "특정 자극 음식 갈망 — 과일·계란은 안 당기고 오직 맵고 짠 치킨·야식만 떠오름",
      "zh": "特定重口渴望 — 对清淡食物毫无兴趣，脑子里只有炸鸡、烧烤或甜品",
      "ja": "ピンポイント刺激欲求 — フルーツは欲しくなく揚げ物や濃い味だけが頭を占める",
      "es": "Antojo hiperespecífico — Solo querer fritos/salado/dulce a domicilio mientras una fruta aburre",
      "pt": "Desejo hiperespecífico — Só querer fritura/salgado/doce por delivery enquanto maçã parece sem graça",
      "de": "Spezifischer Kick-Hunger — Nur Frittiertes/Süßes lockt, ein einfacher Apfel wirkt langweilig",
      "fr": "Envie ultra-ciblée — Uniquement gras/sucré/salé alors qu’un fruit ne tente pas"
    },
    {
      "id": "hard_day_reward",
      "en": "\"I Earned This\" Decompression — Using midnight food as the only reward after a stressful day",
      "ko": "보상 심리 — 고단한 하루를 버틴 보상으로 야식 배달만 한 게 없다고 느낌",
      "zh": "辛苦补偿心理 — 觉得劳累一天必须靠顿丰盛夜宵才算犒劳自己",
      "ja": "ご褒美マインド — 疲れた1日の締めくくりに夜食しか楽しみがない気がする",
      "es": "Descompresión \"me lo gané\" — Usar comida de medianoche como único premio tras un día duro",
      "pt": "Recompensa \"eu mereci\" — Usar lanche da madrugada como único prêmio após um dia estressante",
      "de": "„Das hab ich mir verdient“ — Spätes Essen als einzige Belohnung nach einem harten Tag",
      "fr": "Récompense de fin de journée — Utiliser la commande tardive comme seul réconfort"
    },
    {
      "id": "scrolling_menu_trance",
      "en": "Menu-Browsing Trance — Scrolling delivery menus for 25 minutes even though you ate dinner",
      "ko": "메뉴판 스크롤 트랜스 — 저녁을 먹었는데도 25분째 배달앱 메뉴를 훑고 있음",
      "zh": "刷菜单上瘾 — 明明吃过晚饭，却已连续刷外卖界面 25 分钟",
      "ja": "メニュー徘徊トランス — 夕食を食べたのに25分も配達アプリを眺めている",
      "es": "Trance mirando menús — Deslizar cartas de delivery 25 minutos aunque ya cenaste",
      "pt": "Transe de cardápios — Rolar menus de delivery por 25 minutos mesmo já tendo jantado",
      "de": "Menü-Scroll-Trance — 25 Minuten Liefer-Apps durchstöbern trotz Abendessen",
      "fr": "Transe des menus — Parcourir les applis 25 minutes alors que vous avez déjà dîné"
    },
    {
      "id": "tired_willpower_drop",
      "en": "Late-Hour Fatigue — It is past 11 PM and sleep deprivation is amplifying ghrelin & cravings",
      "ko": "심야 피로 증폭 — 밤 11시가 넘어 수면 부족이 식욕 호르몬과 충동을 키우고 있음",
      "zh": "熬夜激素放大 — 已过晚 11 点，疲惫缺觉正把食欲激素拉满",
      "ja": "深夜の疲労増幅 — 23時を過ぎ、眠気が食欲ホルモンと衝動を強めている",
      "es": "Fatiga tardía — Pasan las 23:00 y la falta de sueño dispara grelina y antojos",
      "pt": "Fadiga da madrugada — Passou das 23h e a falta de sono amplia grelina e impulsos",
      "de": "Spätstunden-Müdigkeit — Nach 23 Uhr verstärkt Schlafmangel Heißhunger stark",
      "fr": "Fatigue tardive — Passé 23h, le manque de sommeil amplifie fortement les fringales"
    },
    {
      "id": "morning_regret_pattern",
      "en": "Morning-After Sluggishness — Knowing heavy midnight meals wreck your sleep quality and 7 AM energy",
      "ko": "아침 숙면 훼손 예고 — 야식을 먹으면 새벽 속쓰림과 다음 날 아침 부종·피로가 반복됨",
      "zh": "次日疲惫规律 — 清楚深夜重餐会打碎深睡并让明早浮肿乏力",
      "ja": "翌朝の重だるさ — 深夜の重い食事が翌朝の睡眠の質と体調を落とすと分かっている",
      "es": "Pesadez matutina — Saber que cenas pesadas arruinan tu descanso y tu energía de las 7 AM",
      "pt": "Ressaca pela manhã — Saber que refeições pesadas à meia-noite estragam o sono e a energia das 7h",
      "de": "Morgen-Kater-Muster — Wissen, dass spätes schweres Essen Schlaf und Morgenenergie raubt",
      "fr": "Lourdeur du lendemain — Savoir qu’un repas lourd tardif gâche sommeil et réveil"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Stress-Dopamine Craving (Not Real Hunger) — Drink Water, Close the App & Sleep First",
      "enD": "Late-night fatigue lowers prefrontal inhibition while raising hunger-cue noise. If a light snack (water, herbal tea, banana) sounds unappealing, your brain is asking for rest—not a 1,200-kcal delivery.",
      "enS": "\"I am tired, not starving. If I still want this meal tomorrow at noon, I can enjoy it guilt-free in daylight.\"",
      "enL": [
        "Drink one full glass of warm water or herbal tea and start the 5-minute cooldown.",
        "Close the delivery app and brush your teeth right now (strong sensory \"kitchen closed\" cue).",
        "Promise yourself you can order your favorite lunch tomorrow if you still want it."
      ],
      "koT": "스트레스성 가짜 배고픔 — 물 한 잔 마시고 배달앱을 닫은 뒤 잠부터 챙기세요",
      "koD": "밤늦은 피로는 전전두엽 억제를 낮추고 자극적 보상 신호를 키웁니다. 물·허브티·가벼운 과일이 당기지 않는다면 몸이 원하는 건 1,200kcal 야식이 아니라 진짜 수면입니다.",
      "koS": "\"나는 굶주린 게 아니라 지친 것이다. 내일 낮 12시에도 먹고 싶다면 그때 햇빛 아래서 맛있게 먹겠다.\"",
      "koL": [
        "따뜻한 물이나 허브티 한 잔을 마시고 위 5분 쿨다운을 켜세요.",
        "배달앱을 닫고 지금 바로 양치를 하세요(뇌에 \"오늘 식사 끝\"을 알리는 최강 신호입니다).",
        "내일 점심에도 생각나면 죄책감 없이 먹기로 나 자신과 약속하세요."
      ],
      "zhT": "压力型多巴胺渴望 — 先喝杯温水关掉外卖，把好觉还给明早",
      "zhD": "深夜疲惫会削弱自控并放大高热量渴望。如果清淡温水或水果毫无吸引力，说明大脑真正需要的是休息而不是千卡外卖。",
      "zhS": "“我只是累了，不是饿了。如果明天中午还想吃，我就在阳光下痛快享用。”",
      "zhL": [
        "先喝一大杯温水或花茶，开启上方 5 分钟冷静锁。",
        "关掉外卖软件立刻刷牙（向大脑发出强有力的“打烊”感官信号）。",
        "答应自己明天中午如果还想吃就大大方方点。"
      ],
      "jaT": "ストレス由来の偽の空腹 — 水を飲んでアプリを閉じ、今夜は睡眠を優先",
      "jaD": "深夜の疲労は自制心を下げ高刺激な報酬を求めさせます。水や軽い果物に魅力を感じないなら、脳が欲しているのは1200kcalではなく睡眠です。",
      "jaS": "「お腹が空いているのではなく疲れているだけ。明日のお昼にも食べたければ、その時おいしく食べよう。」",
      "jaL": [
        "温かい水かハーブティーを1杯飲み、上の5分ロックを開始する。",
        "配達アプリを閉じ今すぐ歯を磨く（脳への強力な終了合図）。",
        "明日のお昼にも食べたければ遠慮なく頼むと約束する。"
      ],
      "esT": "Antojo dopaminérgico por estrés (no hambre real) — Agua, cierra app y duerme primero",
      "esD": "El cansancio nocturno baja el freno prefrontal y sube ruido de hambre. Si algo ligero (agua, infusión, plátano) no apetece, tu cerebro pide descanso, no 1,200 kcal a domicilio.",
      "esS": "\"Estoy cansado, no muerto de hambre. Si mañana al mediodía aún quiero esta comida, la disfrutaré sin culpa con luz del día.\"",
      "esL": [
        "Bebe un vaso lleno de agua tibia o té herbal y arranca el enfriamiento de 5 minutos.",
        "Cierra la app de entregas y lávate los dientes ya (señal sensorial clara de \"cocina cerrada\").",
        "Prométete pedirlo feliz mañana al almuerzo si aún lo deseas."
      ],
      "ptT": "Desejo dopaminérgico de estresse (não fome real) — Beba água, feche o app e durma",
      "ptD": "O cansaço da noite reduz o freio pré-frontal e amplia ruído de fome. Se um lanche leve (água, chá, banana) não atrai, seu cérebro pede descanso — não 1.200 kcal por delivery.",
      "ptS": "\"Estou cansado, não faminto. Se amanhã ao meio-dia eu ainda quiser essa refeição, aproveito sem culpa à luz do dia.\"",
      "ptL": [
        "Beba um copo cheio de água morna ou chá sem cafeína e inicie os 5 minutos de pausa.",
        "Feche o app de entrega e escove os dentes agora (sinal físico de \"cozinha fechada\").",
        "Combine consigo que pode pedir no almoço de amanhã se ainda tiver vontade."
      ],
      "deT": "Stress-Dopamin-Appetit — Wasser trinken, App schließen & zuerst schlafen",
      "deD": "Späte Müdigkeit senkt die Impulskontrolle. Wenn Wasser oder Obst unattraktiv wirken, sucht dein Gehirn Ruhe – keine 1.200-kcal-Lieferung.",
      "deS": "„Ich bin müde, nicht hungrig. Wenn ich es morgen Mittag noch möchte, genieße ich es bei Tageslicht.“",
      "deL": [
        "Ein großes Glas warmes Wasser oder Tee trinken und den 5-Minuten-Timer starten.",
        "Liefer-App schließen und sofort Zähne putzen (starkes „Küche zu“-Signal).",
        "Dir erlauben, es morgen Mittag zu essen, falls die Lust bleibt."
      ],
      "frT": "Fringale dopaminergique — Buvez de l’eau, fermez l’appli et privilégiez le sommeil",
      "frD": "La fatigue tardive abaisse le frein rationnel. Si un verre d’eau ou un fruit ne vous tente pas, votre cerveau réclame du repos, pas une commande lourde.",
      "frS": "« Je suis fatigué, pas affamé. Si j’en ai encore envie demain midi, j’en profiterai au grand jour. »",
      "frL": [
        "Buvez un grand verre d’eau tiède ou une tisane et lancez les 5 minutes.",
        "Fermez l’appli et brossez-vous les dents (signal sensoriel fort de fin de journée).",
        "Autorisez-vous ce plat demain midi si l’envie persiste."
      ]
    },
    "mid": {
      "enT": "Borderline Hunger — Choose a Light 150-kcal Bridge Instead of a Heavy Feast",
      "enD": "If you truly ate an early or tiny dinner, a light sleep-friendly bite beats starving OR ordering a heavy feast.",
      "enS": "\"A light, calm snack respects both my body and tonight’s sleep.\"",
      "enL": [
        "Have yogurt, a banana, or warm tea instead of opening the delivery app.",
        "Eat away from bright screens for 5 calm minutes.",
        "Head to bed within 30 minutes before the second wind hits."
      ],
      "koT": "가벼운 실제 허기 — 무거운 배달 대신 가벼운 150kcal 간식으로 달래세요",
      "koD": "저녁을 너무 일찍·적게 먹었다면 억지로 참거나 폭식 배달을 시키기보다 수면을 방해하지 않는 가벼운 간식이 최선입니다.",
      "koS": "\"가볍고 편안한 간식이 내 몸과 오늘 밤 숙면을 모두 지켜 준다.\"",
      "koL": [
        "배달앱 대신 요거트·바나나·따뜻한 차로 가볍게 달래세요.",
        "스마트폰 화면을 끄고 5분간 편안히 드세요.",
        "새벽 각성이 다시 오기 전 30분 안에 침대로 향하세요."
      ],
      "zhT": "轻微真实饥饿 — 用清淡 150 千卡小食替代重油夜宵",
      "zhD": "如果晚饭吃得太早太少，一份清淡助眠小食远胜过硬扛或暴食外卖。",
      "zhS": "“清淡温和的一小口，既照顾了身体也守住了好睡眠。”",
      "zhL": [
        "用酸奶、香蕉或热茶替代打开外卖软件。",
        "远离亮屏安静吃 5 分钟。",
        "在第二波熬夜精神来袭前 30 分钟内上床。"
      ],
      "jaT": "軽い空腹ゾーン — 重い出前ではなく軽い150kcalスナックで満たす",
      "jaD": "夕食が早すぎたなら、我慢や重い出前より睡眠に優しい軽い一品がベストです。",
      "jaS": "「軽くて優しいひと口が、体と今夜の眠りの両方を守ってくれる。」",
      "jaL": [
        "配達アプリの代わりにヨーグルトやバナナ、温かいお茶を選ぶ。",
        "画面を見ずに5分間ゆっくり味わう。",
        "目が冴え直す前に30分以内に就寝する。"
      ],
      "esT": "Hambre en el límite — Elige un puente ligero de 150 kcal en vez de un festín pesado",
      "esD": "Si de verdad cenaste muy temprano o poco, un bocado ligero amigo del sueño supera pasar hambre o pedir de más.",
      "esS": "\"Un bocado suave y tranquilo respeta tanto mi cuerpo como mi sueño de hoy.\"",
      "esL": [
        "Toma yogur, un plátano o té tibio en lugar de abrir la app de reparto.",
        "Come lejos de pantallas brillantes 5 minutos en calma.",
        "Ve a la cama en 30 minutos antes del segundo aire."
      ],
      "ptT": "Fome no limite — Escolha ponte leve de 150 kcal em vez de banquete pesado",
      "ptD": "Se você jantou cedo ou pouco, um lanche leve amigo do sono vence passar fome ou exagerar.",
      "ptS": "\"Um lanche leve e calmo respeita tanto meu corpo quanto o sono desta noite.\"",
      "ptL": [
        "Prefira iogurte, banana ou chá morno em vez de abrir o delivery.",
        "Coma longe de telas brilhantes por 5 minutos tranquilos.",
        "Vá se deitar em até 30 minutos."
      ],
      "deT": "Grenzwertiger Hunger — Lieber ein leichter 150-kcal-Snack statt Festmahl",
      "deD": "Wenn das Abendessen klein war, schlägt ein leichter Snack sowohl Hungern als auch ein schweres Mahl.",
      "deS": "„Ein leichter Snack respektiert meinen Körper und meinen Schlaf.“",
      "deL": [
        "Joghurt, Banane oder warmen Tee statt Liefer-App wählen.",
        "5 Minuten ruhig ohne Bildschirm essen.",
        "Binnen 30 Minuten schlafen gehen."
      ],
      "frT": "Faim légère — Préférez une collation douce de 150 kcal à une grosse commande",
      "frD": "Si votre dîner était léger, une petite collation digeste vaut bien mieux qu’une grosse commande.",
      "frS": "« Une collation légère respecte mon corps et mon sommeil. »",
      "frL": [
        "Prenez un yaourt, une banane ou une tisane plutôt que l’appli.",
        "Mangez 5 minutes au calme loin des écrans.",
        "Couchez-vous dans les 30 minutes."
      ]
    },
    "high": {
      "enT": "Calm Evening Rhythm — Kitchen Closed & Sleep Protected",
      "enD": "Your evening wind-down is protecting deep restorative sleep and morning clarity.",
      "enS": "\"Tomorrow morning’s energy starts with tonight’s gentle boundary.\"",
      "enL": [
        "Turn off delivery app push promos.",
        "Enjoy a warm non-caffeinated drink.",
        "Protect your target bedtime tonight."
      ],
      "koT": "안정적인 저녁 리듬 — 주방 마감과 숙면이 잘 지켜지고 있습니다",
      "koD": "저녁 이완 루틴이 깊은 수면과 상쾌한 아침 컨디션을 잘 지켜 내고 있습니다.",
      "koS": "\"내일 아침의 가벼운 컨디션은 오늘 밤의 부드러운 경계에서 시작된다.\"",
      "koL": [
        "배달앱 심야 쿠폰 푸시 알림을 꺼 두세요.",
        "카페인 없는 따뜻한 차로 하루를 마무리하세요.",
        "오늘 밤 목표 취침 시간을 가볍게 지켜 보세요."
      ],
      "zhT": "安稳晚间节律 — 厨房按时打烊，好睡眠受保护",
      "zhD": "你的晚间收尾节律正在稳稳守护深度睡眠和清晨状态。",
      "zhS": "“明早的轻盈精力，从今晚温柔按时收尾开始。”",
      "zhL": [
        "关闭外卖软件的深夜满减推送。",
        "喝一杯无咖啡因热饮放松。",
        "今晚按时享受好觉。"
      ],
      "jaT": "安定した夜のリズム — キッチン終了と快眠が守られています",
      "jaD": "夜のクールダウン習慣が深い睡眠と爽やかな朝を支えています。",
      "jaS": "「明朝の軽やかな元気は、今夜の優しい区切りから始まる。」",
      "jaL": [
        "配達アプリの深夜クーポン通知をオフにしておく。",
        "ノンカフェインの温かい飲み物で締めくくる。",
        "今夜の目標就寝時刻を守る。"
      ],
      "esT": "Ritmo nocturno sereno — Cocina cerrada y sueño protegido",
      "esD": "Tu cierre nocturno protege el sueño profundo reparador y la lucidez de la mañana.",
      "esS": "\"La energía de mañana empieza con este límite suave de hoy.\"",
      "esL": [
        "Desactiva alertas promocionales de apps de comida.",
        "Disfruta una bebida tibia sin cafeína.",
        "Cuida tu hora objetivo de dormir esta noche."
      ],
      "ptT": "Ritmo noturno tranquilo — Cozinha fechada e sono protegido",
      "ptD": "Seu ritual noturno preserva o sono profundo reparador e a clareza matinal.",
      "ptS": "\"A energia de amanhã começa com o limite gentil de hoje.\"",
      "ptL": [
        "Desative notificações promocionais de apps de comida.",
        "Curta uma bebida morna sem cafeína.",
        "Proteja seu horário de dormir hoje."
      ],
      "deT": "Ruhiger Abendrhythmus — Küche zu & Schlaf geschützt",
      "deD": "Deine Abendroutine schützt tiefen Schlaf und Morgenfrische.",
      "deS": "„Die Energie von morgen früh beginnt mit meiner ruhigen Grenze heute Abend.“",
      "deL": [
        "Spät-Gutschein-Pushes von Liefer-Apps deaktivieren.",
        "Ein warmes koffeinfreies Getränk genießen.",
        "Die Ziel-Schlafenszeit heute schützen."
      ],
      "frT": "Rythme du soir serein — Cuisine fermée et sommeil protégé",
      "frD": "Votre routine du soir protège votre sommeil profond et votre réveil.",
      "frS": "« L’énergie de demain matin commence par ma limite douce de ce soir. »",
      "frL": [
        "Coupez les notifications promo nocturnes des applis de livraison.",
        "Savourez une infusion chaude sans caféine.",
        "Protégez votre heure de coucher ce soir."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "Midnight Food Delivery & Late-Night Craving Pause | DopaBrain",
    "metaDesc": "Hovering over the checkout button on a food-delivery app at 11:30 PM? Distinguish true physical hunger from stressed-out dopamine reward-seeking in 60 seconds locally.",
    "kicker": "HABIT & SLEEP PSYCHOLOGY • MIDNIGHT DELIVERY IMPULSE PAUSE",
    "heroTitle": "Midnight Food Delivery & Late-Night Craving Pause",
    "heroLead": "Hovering over the checkout button on a food-delivery app at 11:30 PM? Distinguish true physical hunger from stressed-out dopamine reward-seeking in 60 seconds locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK REAL HUNGER VS. STRESS DOPAMINE (1 = CALM, 5 = CRAVING)",
    "step1Title": "Is your stomach genuinely hungry, or is your tired brain shopping for a fast comfort hit?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Check Hunger Signal & Cool Impulse",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Are midnight cravings really stress exhaustion?",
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
    "title": "새벽 배달앱·야식 도파민 브레이커 | DopaBrain",
    "metaDesc": "밤 11시 반 결제 버튼 직전, 진짜 허기와 스트레스성 보상 갈망을 구분하고 5분 쿨다운과 대체 루틴을 제안합니다.",
    "kicker": "습관·수면 심리 · 새벽 배달앱·야식 도파민 충동 5분 멈춤기",
    "heroTitle": "새벽 배달앱·야식 도파민 브레이커",
    "heroLead": "밤 11시 반 결제 버튼 직전, 진짜 허기와 스트레스성 보상 갈망을 구분하고 5분 쿨다운과 대체 루틴을 제안합니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 진짜 배고픔 vs 스트레스 보상 충동 점검 (1 = 차분, 5 = 강함)",
    "step1Title": "지금 진짜 배가 고픈 건가요, 아니면 지친 뇌가 빠른 위로 도파민을 쇼핑 중인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "가짜 배고픔 판별 & 야식 충동 진정하기",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "새벽 야식·배달앱 충동이 사실 하루 피로와 스트레스 때문인가요?",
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
    "title": "深夜外卖与夜宵多巴胺暂停器 | DopaBrain",
    "metaDesc": "深夜十一点半手指悬在下单键上？60秒区分真实饥饿与压力慰藉冲动，守护次日好睡眠。",
    "heroTitle": "深夜外卖与夜宵多巴胺暂停器",
    "heroLead": "深夜十一点半手指悬在下单键上？60秒区分真实饥饿与压力慰藉冲动，守护次日好睡眠。",
    "step1Title": "深夜外卖与夜宵多巴胺暂停器",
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
    "title": "深夜デリバリー・夜食ドーパミンポーズ | DopaBrain",
    "metaDesc": "夜23時半の注文ボタン直前に、本当の空腹とストレス報酬欲求を60秒で見分けます。",
    "heroTitle": "深夜デリバリー・夜食ドーパミンポーズ",
    "heroLead": "夜23時半の注文ボタン直前に、本当の空腹とストレス報酬欲求を60秒で見分けます。",
    "step1Title": "深夜デリバリー・夜食ドーパミンポーズ",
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
    "title": "Pausa de Impulso de Comida a Domicilio Nocturna | DopaBrain",
    "metaDesc": "Distingue hambre real de búsqueda de dopamina por estrés antes de pedir a medianoche.",
    "heroTitle": "Pausa de Impulso de Comida a Domicilio Nocturna",
    "heroLead": "Distingue hambre real de búsqueda de dopamina por estrés antes de pedir a medianoche.",
    "step1Title": "Pausa de Impulso de Comida a Domicilio Nocturna",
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
    "title": "Pausa de Impulso de Delivery na Madrugada | DopaBrain",
    "metaDesc": "Diferencie fome física real de busca por dopamina antes de fechar o pedido tarde.",
    "heroTitle": "Pausa de Impulso de Delivery na Madrugada",
    "heroLead": "Diferencie fome física real de busca por dopamina antes de fechar o pedido tarde.",
    "step1Title": "Pausa de Impulso de Delivery na Madrugada",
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
    "title": "Mitternachts-Lieferdienst-Impulspause | DopaBrain",
    "metaDesc": "Unterscheide echten Hunger von Stress-Dopamin, bevor du um 23:30 Uhr bestellst.",
    "heroTitle": "Mitternachts-Lieferdienst-Impulspause",
    "heroLead": "Unterscheide echten Hunger von Stress-Dopamin, bevor du um 23:30 Uhr bestellst.",
    "step1Title": "Mitternachts-Lieferdienst-Impulspause",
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
    "title": "Pause Impulsion Livraison Nocturne & Grignotage | DopaBrain",
    "metaDesc": "Distinguez la vraie faim du besoin de réconfort dopaminergique avant de commander tard.",
    "heroTitle": "Pause Impulsion Livraison Nocturne & Grignotage",
    "heroLead": "Distinguez la vraie faim du besoin de réconfort dopaminergique avant de commander tard.",
    "step1Title": "Pause Impulsion Livraison Nocturne & Grignotage",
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
    "title": "Пауза ночного импульса доставки еды | DopaBrain",
    "metaDesc": "Отличите настоящий голод от стрессового дофамина до ночного заказа.",
    "heroTitle": "Пауза ночного импульса доставки еды",
    "heroLead": "Отличите настоящий голод от стрессового дофамина до ночного заказа.",
    "step1Title": "Пауза ночного импульса доставки еды",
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
    "title": "मिडनाइट फ़ूड डिलीवरी इम्पल्स पॉज़ | DopaBrain",
    "metaDesc": "देर रात ऑर्डर करने से पहले असली भूख और तनाव-डोपामाइन में अंतर पहचानें।",
    "heroTitle": "मिडनाइट फ़ूड डिलीवरी इम्पल्स पॉज़",
    "heroLead": "देर रात ऑर्डर करने से पहले असली भूख और तनाव-डोपामाइन में अंतर पहचानें।",
    "step1Title": "मिडनाइट फ़ूड डिलीवरी इम्पल्स पॉज़",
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
    "title": "Jeda Impuls Pesan Makanan Tengah Malam | DopaBrain",
    "metaDesc": "Bedakan lapar fisik nyata dari dorongan dopamin stres sebelum checkout larut malam.",
    "heroTitle": "Jeda Impuls Pesan Makanan Tengah Malam",
    "heroLead": "Bedakan lapar fisik nyata dari dorongan dopamin stres sebelum checkout larut malam.",
    "step1Title": "Jeda Impuls Pesan Makanan Tengah Malam",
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
    "title": "Gece Yemek Siparişi Dopamin Molası | DopaBrain",
    "metaDesc": "Gece yarısı sipariş vermeden gerçek açlığı stres kaynaklı dopamin isteğinden ayırın.",
    "heroTitle": "Gece Yemek Siparişi Dopamin Molası",
    "heroLead": "Gece yarısı sipariş vermeden gerçek açlığı stres kaynaklı dopamin isteğinden ayırın.",
    "step1Title": "Gece Yemek Siparişi Dopamin Molası",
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
      window.gtag('event', "midnight_delivery_pause_complete", { tool_slug: "late-night-food-delivery-dopamine-pause", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/late-night-food-delivery-dopamine-pause.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "late-night-food-delivery-dopamine-pause", filename: "dopabrain-late-night-food-delivery-dopamine-pause-card.png",
        badge: "HABIT & SLEEP PSYCHOLOGY • MIDNIGHT DELIVERY IMPULSE PAUSE", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#f97316", accent2: "#8b5cf6"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();