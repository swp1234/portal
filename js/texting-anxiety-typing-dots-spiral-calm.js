/* Typing-Dots & Reply-Wait Texting Anxiety Calm — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_typing_dots_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "bubble_stare",
      "en": "Typing-Dot Fixation — Watching \"...\" appear and vanish, immediately imagining a harsh message",
      "ko": "입력 중 주시 — \"...\"가 떴다 사라질 때마다 거절·비난 메시지를 상상함",
      "zh": "紧盯输入状态 — 看到“正在输入”闪现又消失就立刻脑补坏消息",
      "ja": "入力中マーク凝視 — 「入力中…」が出て消えるたび厳しい言葉を想像する",
      "es": "Fijación en \"escribiendo...\" — Mirar aparecer y desaparecer los tres puntos imaginando una respuesta dura",
      "pt": "Fixação no \"digitando...\" — Ver os pontinhos aparecerem e sumirem imaginando uma resposta dura",
      "de": "Tippt-Punkte-Fixierung — „…“ erscheint und verschwindet, sofort Kopfkino",
      "fr": "Fixation sur « … » — Voir la bulle apparaître puis disparaître et imaginer le pire"
    },
    {
      "id": "online_tracking",
      "en": "Online-Dot Tracking — Checking \"Active 4m ago\" while your message sits unanswered",
      "ko": "접속 표시 확인 — 내 톡은 안 읽고 \"4분 전 활동\"이 뜬 걸 반복 확인함",
      "zh": "盯梢在线状态 — 反复刷新“4 分钟前在线”却没回你消息",
      "ja": "オンライン監視 — 未読のまま「4分前アクティブ」を何度も確認する",
      "es": "Rastreo de estado \"En línea\" — Comprobar \"Activo hace 4 min\" mientras tu mensaje sigue esperando",
      "pt": "Vigiar status \"Online\" — Checar \"Visto há 4 min\" enquanto sua mensagem segue sem resposta",
      "de": "Online-Status-Check — „Vor 4 Min. aktiv“ prüfen, während deine Nachricht offen bleibt",
      "fr": "Suivi du statut en ligne — Vérifier « Actif il y a 4 min » sans réponse"
    },
    {
      "id": "reread_own_text",
      "en": "Self-Audit Rereading — Re-reading your own last message 6 times hunting for accidental offense",
      "ko": "내 메시지 6번 재독 — 내가 보낸 마지막 문장에 실수가 없었는지 6번씩 다시 읽음",
      "zh": "反复审查己方消息 — 把自己刚发的话重读六遍怀疑是不是语气不对",
      "ja": "自分の文面6回読み返し — 送信済み文面を何度も読み直し失言探しをする",
      "es": "Autoauditoría ansiosa — Releer tu propio último mensaje 6 veces buscando una ofensa accidental",
      "pt": "Releitura ansiosa — Reler sua última mensagem 6 vezes caçando alguma ofensa acidental",
      "de": "Eigen-Text-Sezieren — Deine letzte Nachricht 6× lesen auf der Suche nach Fehlern",
      "fr": "Relecture obsessionnelle — Relire votre dernier message 6 fois en cherchant une faute"
    },
    {
      "id": "life_on_pause",
      "en": "Life Frozen on Hold — Unable to focus on work, food, or a show until the phone buzzes",
      "ko": "일상 일시정지 — 답장 진동이 울리기 전까지 일·식사·영상 아무것도 손에 안 잡힘",
      "zh": "生活全面暂停 — 在手机震动前完全没法专心吃饭、工作或看剧",
      "ja": "日常の一時停止 — 通知が鳴るまで仕事も食事も動画も手につかない",
      "es": "Vida en pausa — Incapaz de concentrarte en trabajo, comida o serie hasta que vibre el móvil",
      "pt": "Vida em pausa — Incapaz de focar no trabalho, comida ou série até o celular vibrar",
      "de": "Leben auf Pause — Kein Fokus auf Arbeit, Essen oder Film, bis es vibriert",
      "fr": "Vie en pause — Impossible de travailler ou manger tant que le téléphone ne vibre pas"
    },
    {
      "id": "premature_follow",
      "en": "Premature Follow-Up Urge — Tempted to send \"?\" or \"sorry if I bothered you\" too soon",
      "ko": "성급한 추가 톡 충동 — 너무 빨리 \"?\"나 \"바쁘면 괜찮아\"라고 덧붙이고 싶음",
      "zh": "过早追问冲动 — 忍不住想立刻补发“？”或“是不是打扰你了”",
      "ja": "早すぎる追い連絡衝動 — すぐに「？」や「忙しかったらごめん」を送りたくなる",
      "es": "Urgencia de seguimiento prematuro — Tentación de enviar \"?\" o \"perdón si molesté\" demasiado pronto",
      "pt": "Impulso de cobrança precoce — Vontade de mandar \"?\" ou \"desculpa se incomodei\" cedo demais",
      "de": "Voreiliges Nachhaken — Impuls, viel zu früh „?“ oder „Sorry, falls ich störe“ zu senden",
      "fr": "Relance prématurée — Envie d’envoyer « ? » ou « désolé si je dérange » trop vite"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "High Chat Hypervigilance — Turn Off Active Status & Put Phone Out of Sight for 30 Min",
      "enD": "Messaging UIs (\"typing...\", read receipts, green dots) were engineered to mimic slot-machine anticipation—not healthy human pacing. People get distracted mid-sentence dozens of times a day.",
      "enS": "\"A delayed text is ordinary human busyness, not a hidden verdict. My calm does not sit inside someone else’s typing bubble.\"",
      "enL": [
        "Disable \"Show Activity Status\" / read receipts where possible to lower visual noise.",
        "Place your phone in another room for 30 minutes and engage both hands in a real task.",
        "Do NOT send a \"sorry if I bothered you\" follow-up; trust your original message."
      ],
      "koT": "높은 메신저 과각성 — 활동 표시를 끄고 30분간 폰을 시야에서 치우세요",
      "koD": "\"입력 중...\", 읽음 표시, 초록 접속불은 건강한 인간 속도가 아니라 기대 긴장감을 극대화하도록 설계된 UI입니다. 사람들은 하루에도 수십 번 문장을 쓰다 딴일에 불려 갑니다.",
      "koS": "\"답장 지연은 숨은 거절 판결이 아니라 평범한 일상의 분주함일 뿐이다. 내 평온을 타인의 입력 중 표시에 맡기지 않는다.\"",
      "koL": [
        "가능한 앱에서 활동 상태·읽음 표시를 꺼 불필요한 자극을 줄이세요.",
        "30분간 폰을 다른 방에 두고 양손을 쓰는 현실 활동(요리·산책·정리)에 몰입하세요.",
        "\"미안해 바쁘지?\" 같은 추가 톡을 보내지 말고 원래 보낸 문장을 그대로 믿으세요."
      ],
      "zhT": "高频聊天框警觉 — 关闭在线状态，把手机移出视线 30 分钟",
      "zhD": "“正在输入”、已读回执和绿点原本就会放大人脑的不确定焦灼。现实里大家每天打字打到一半被打断几十次再正常不过。",
      "zhS": "“回复慢只是日常忙碌的常态，不是隐藏的否定判决。我的平静不由别人的输入框决定。”",
      "zhL": [
        "尽量关闭“在线状态/已读回执”减少无谓刺激。",
        "把手机放到另一间屋 30 分钟，用双手去做一件真实事务。",
        "绝不补发“打扰了吗”，相信你原本那条正常得体的消息。"
      ],
      "jaT": "高いチャット過覚醒 — オンライン表示を切りスマホを30分視界から外す",
      "jaD": "「入力中…」やオンライン表示は不安な待機感を増幅します。人は日常で入力途中に何度も割り込みで手を止めるのが普通です。",
      "jaS": "「返信の遅れは隠れた拒絶ではなく日常の忙しさ。私の平穏を相手の入力中マークに預けない。」",
      "jaL": [
        "可能なアプリでオンライン表示・既読通知をオフにする。",
        "スマホを30分別室に置き、両手を使うリアルな作業に集中する。",
        "「ごめん邪魔した？」と追いLINEせず、最初の文面を信頼して待つ。"
      ],
      "esT": "Hipervigilancia alta de chat — Apaga estado activo y aparta el móvil 30 min",
      "esD": "Las interfaces (\"escribiendo...\", vistos, puntos verdes) imitan la anticipación de tragamonedas, no el ritmo humano sano. Cualquiera se distrae a mitad de frase varias veces al día.",
      "esS": "\"Una respuesta demorada es ocupación cotidiana común, no un veredicto oculto. Mi calma no vive dentro de los puntos de carga ajenos.\"",
      "esL": [
        "Desactiva \"Mostrar estado de actividad\" o confirmaciones de lectura si es posible para bajar el ruido visual.",
        "Deja el teléfono en otra habitación 30 minutos y ocupa ambas manos en una tarea real.",
        "NO envíes ningún \"perdón si molesté\"; confía en tu mensaje original."
      ],
      "ptT": "Hipervigilância alta de chat — Desative status ativo e afaste o celular por 30 min",
      "ptD": "Interfaces (\"digitando...\", vistos, bolinha verde) imitam expectativa de caça-níquel, não o ritmo humano. Pessoas se distraem no meio de frases dezenas de vezes por dia.",
      "ptS": "\"Demora para responder é correria humana comum, não um veredito oculto. Minha paz não mora dentro dos pontinhos de alguém.\"",
      "ptL": [
        "Desative \"Mostrar status de atividade\" ou confirmações de leitura se possível para reduzir ruído.",
        "Deixe o celular em outro cômodo por 30 minutos e ocupe as duas mãos em algo real.",
        "NÃO mande \"desculpa se incomodei\"; confie na sua mensagem original."
      ],
      "deT": "Hohe Chat-Hypervigilanz — Aktiv-Status aus & Handy 30 Min. außer Sicht",
      "deD": "Chat-Signale („tippt…“, grüner Punkt) verstärken Erwartungsstress künstlich. Menschen werden täglich dutzendfach mitten im Satz abgelenkt.",
      "deS": "„Eine späte Antwort ist normaler Alltag, kein heimliches Urteil. Meine Ruhe hängt nicht an drei Punkten.“",
      "deL": [
        "Aktiv-Status / Lesebestätigungen deaktivieren, um Rauschen zu senken.",
        "Handy 30 Minuten ins Nebenzimmer legen und beide Hände real beschäftigen.",
        "Kein „Sorry, falls ich störe“ hinterherschicken – deiner ersten Nachricht vertrauen."
      ],
      "frT": "Hypervigilance chat élevée — Coupez le statut actif et éloignez le téléphone 30 min",
      "frD": "Les indicateurs « en train d’écrire… » amplifient artificiellement l’attente. On est interrompu dix fois par jour en plein message.",
      "frS": "« Un délai de réponse est juste le quotidien, pas un verdict. Ma paix ne dépend pas de trois petits points. »",
      "frL": [
        "Désactivez le statut « En ligne » et les confirmations de lecture si possible.",
        "Posez le téléphone 30 min dans une autre pièce et occupez vos deux mains.",
        "N’envoyez pas de relance « désolé si je dérange » : faites confiance à votre message."
      ]
    },
    "mid": {
      "enT": "Mild Waiting Jitters — Shift From Watching the Screen to Living Your Hour",
      "enD": "Turning sound on once and setting the phone aside lets you enjoy your time without repeatedly checking.",
      "enS": "\"When they reply, I will see it—until then, this hour is mine.\"",
      "enL": [
        "Flip the phone face down out of arm’s reach.",
        "Start a 20-minute show, book, or walk.",
        "Notice how normal the reply feels once it arrives."
      ],
      "koT": "가벼운 대기 초조함 — 화면 주시에서 지금 1시간의 내 삶으로 복귀하세요",
      "koD": "알림만 켜 두고 폰을 멀리 두면 반복 확인 없이 내 시간을 편안히 즐길 수 있습니다.",
      "koS": "\"답장이 오면 그때 보면 된다—그전까지 이 한 시간은 온전히 내 것이다.\"",
      "koL": [
        "스마트폰을 뒤집어 팔이 닿지 않는 곳에 두세요.",
        "20분짜리 영상·독서·산책을 바로 시작하세요.",
        "막상 답장이 왔을 때 얼마나 평범했는지 가볍게 확인해 보세요."
      ],
      "zhT": "轻度等回复焦躁 — 把视线从屏幕拉回眼前的这一小时",
      "zhD": "打开提示音后把手机放远，既不会漏掉消息也能安心做自己的事。",
      "zhS": "“消息来了自然会看到——在那之前，这一小时完全属于我。”",
      "zhL": [
        "把手机倒扣放在伸手够不到的位置。",
        "立刻开始 20 分钟阅读、追剧或散步。",
        "等回复真正到来时，感受它其实多么平常。"
      ],
      "jaT": "軽い返信待ちソワソワ — 画面監視から自分の1時間へ戻す",
      "jaD": "通知だけ残してスマホを離せば、何度も見ずに自分の時間を楽しめます。",
      "jaS": "「返事が来たらその時見ればいい——それまでの1時間は私のもの。」",
      "jaL": [
        "スマホを伏せて手の届かない場所へ置く。",
        "20分の読書・動画・散歩をすぐ始める。",
        "返事が届いた時、実は普通の日常だったと確認する。"
      ],
      "esT": "Nervios leves de espera — Pasa de vigilar la pantalla a vivir tu hora",
      "esD": "Dejar el sonido puesto una vez y apartar el teléfono te permite disfrutar tu hora sin mirar cada minuto.",
      "esS": "\"Cuando responda lo veré; hasta entonces, esta hora es mía.\"",
      "esL": [
        "Voltea el móvil boca abajo fuera del alcance del brazo.",
        "Empieza una serie de 20 minutos, libro o caminata.",
        "Nota lo normal que se siente la respuesta cuando por fin llega."
      ],
      "ptT": "Tensão leve de espera — Saia da tela e volte a viver sua hora",
      "ptD": "Deixar o som ligado uma vez e afastar o aparelho permite curtir seu tempo sem checar repetidamente.",
      "ptS": "\"Quando responder eu vejo — até lá, esta hora é minha.\"",
      "ptL": [
        "Vire o celular com a tela para baixo fora do alcance do braço.",
        "Comece 20 minutos de série, livro ou caminhada.",
        "Observe como a resposta soa normal quando chega."
      ],
      "deT": "Leichte Warte-Unruhe — Vom Bildschirm zurück in deine Stunde",
      "deD": "Ton kurz anlassen und das Handy weglegen beendet das ständige Nachsehen.",
      "deS": "„Wenn eine Antwort kommt, sehe ich sie – bis dahin gehört diese Stunde mir.“",
      "deL": [
        "Handy umgedreht außer Reichweite legen.",
        "20 Minuten Buch, Serie oder Spaziergang starten.",
        "Beobachten, wie harmlos die Antwort am Ende ist."
      ],
      "frT": "Légère impatience — Quittez l’écran pour vivre pleinement votre heure",
      "frD": "Laissez le son actif et posez le téléphone loin pour profiter de votre temps.",
      "frS": "« Quand la réponse arrivera, je la verrai ; d’ici là, cette heure m’appartient. »",
      "frL": [
        "Posez le téléphone face cachée hors de portée.",
        "Lancez 20 minutes de lecture, série ou marche.",
        "Observez à quel point la réponse est finalement toute simple."
      ]
    },
    "high": {
      "enT": "Relaxed Async Rhythm — Healthy Digital Detachment",
      "enD": "You treat texting as asynchronous notes rather than a live alarm bell.",
      "enS": "\"Async messaging means both of us get to live our real lives in between.\"",
      "enL": [
        "Keep non-urgent chat notifications batched.",
        "Honor your own unhurried reply pace too.",
        "Enjoy calm presence offline."
      ],
      "koT": "여유로운 비동기 리듬 — 건강한 메신저 거리감 유지 중",
      "koD": "메신저를 실시간 비상벨이 아니라 여유로운 쪽지로 건강하게 다루고 있습니다.",
      "koS": "\"비동기 대화는 서로가 각자의 현실을 온전히 살아갈 자유를 주는 방식이다.\"",
      "koL": [
        "비긴급 메신저 알림 묶어보기를 유지하세요.",
        "나 역시 서두르지 않는 편안한 답장 속도를 지키세요.",
        "오프라인 현재의 평온을 즐기세요."
      ],
      "zhT": "松弛异步节奏 — 聊天边界从容健康",
      "zhD": "你把发消息当成从容的异步便签，而非实时警报铃。",
      "zhS": "“异步消息意味着我们俩都能在回复间隙踏实过好各自的生活。”",
      "zhL": [
        "继续保持非紧急聊天提醒静音或定时看。",
        "同样尊重自己从容回复的节奏。",
        "享受专注松弛的线下时光。"
      ],
      "jaT": "穏やかな非同期ペース — 健全なチャット距離感です",
      "jaD": "メッセージを緊急ベルではなく気楽なメモとして扱えています。",
      "jaS": "「非同期連絡は、お互いがリアルな日常を生きる自由を守る仕組み。」",
      "jaL": [
        "急ぎ以外の通知オフを保つ。",
        "自分の返信ペースも穏やかに守る。",
        "オフラインの今を心地よく味わう。"
      ],
      "esT": "Ritmo asíncrono relajado — Desapego digital sano",
      "esD": "Tratas los mensajes como notas asíncronas y no como una sirena de alarma en vivo.",
      "esS": "\"La mensajería asíncrona significa que ambos podemos vivir nuestra vida real entre mensajes.\"",
      "esL": [
        "Mantén agrupadas las notificaciones de chats no urgentes.",
        "Respeta también tu propio ritmo tranquilo para responder.",
        "Disfruta presencia serena fuera de línea."
      ],
      "ptT": "Ritmo assíncrono tranquilo — Desapego digital saudável",
      "ptD": "Você trata mensagens como bilhetes assíncronos, não como sirene de emergência ao vivo.",
      "ptS": "\"Mensagem assíncrona significa que nós dois podemos viver a vida real entre uma fala e outra.\"",
      "ptL": [
        "Mantenha notificações não urgentes em blocos ou silenciosas.",
        "Respeite também seu próprio ritmo calmo de resposta.",
        "Curta sua presença tranquila offline."
      ],
      "deT": "Entspannter Async-Rhythmus — Gesunde Chat-Gelassenheit",
      "deD": "Du behandelst Chats als entspannte asynchrone Nachrichten statt als Alarm.",
      "deS": "„Asynchrones Schreiben schenkt uns beiden Freiheit für das echte Leben dazwischen.“",
      "deL": [
        "Unwichtige Chat-Pings weiter bündeln.",
        "Auch dein eigenes entspanntes Antworttempo wahren.",
        "Offline-Präsenz genießen."
      ],
      "frT": "Rythme asynchrone détendu — Recul numérique sain",
      "frD": "Vous vivez les messages comme des notes asynchrones, jamais comme une alarme.",
      "frS": "« L’asynchrone nous laisse à chacun la liberté de vivre pleinement entre deux messages. »",
      "frL": [
        "Gardez les notifications non urgentes groupées.",
        "Honorez aussi votre propre rythme de réponse.",
        "Profitez sereinement du hors-ligne."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "Typing-Dots & Reply-Wait Texting Anxiety Calm | DopaBrain",
    "metaDesc": "Staring at disappearing \"...\" typing bubbles, online status green dots, or a 3-hour reply delay? Break chat-screen hypervigilance and put your phone down calmly locally.",
    "kicker": "ATTACHMENT & DIGITAL PSYCHOLOGY • TYPING-DOTS & REPLY-WAIT CALM",
    "heroTitle": "Typing-Dots & Reply-Wait Texting Anxiety Calm",
    "heroLead": "Staring at disappearing \"...\" typing bubbles, online status green dots, or a 3-hour reply delay? Break chat-screen hypervigilance and put your phone down calmly locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK CHAT-SCREEN HYPERVIGILANCE (1 = RELAXED, 5 = HOOKED)",
    "step1Title": "How tightly is waiting for one notification hijacking your attention right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Calm Reply Anxiety & Park Phone",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Why do \"...\" typing dots spike your heart rate?",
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
    "title": "‘입력 중…’ 답장 대기 초조함 진정기 | DopaBrain",
    "metaDesc": "사라진 입력 중 표시·초록불·답장 지연에 시선이 묶이는 메신저 과각성을 5분 만에 풀어냅니다.",
    "kicker": "애착·디지털 심리 · ‘입력 중…’·접속 표시·답장 대기 초조함 5분 진정기",
    "heroTitle": "‘입력 중…’ 답장 대기 초조함 진정기",
    "heroLead": "사라진 입력 중 표시·초록불·답장 지연에 시선이 묶이는 메신저 과각성을 5분 만에 풀어냅니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 메신저 화면 과각성 점검 (1 = 여유, 5 = 초조)",
    "step1Title": "지금 단 하나의 답장 알림을 기다리느라 내 집중력과 평온이 얼마나 묶여 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "답장 대기 불안 진정 & 폰 내려놓기",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "‘입력 중…’ 점 세 개와 답장 대기에 심장이 뛰나요?",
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
    "title": "“对方正在输入”与等回复焦虑平复器 | DopaBrain",
    "metaDesc": "盯着闪烁又消失的“正在输入”或在线状态心慌？5分钟打破聊天框过度警觉，轻松放下手机。",
    "heroTitle": "“对方正在输入”与等回复焦虑平复器",
    "heroLead": "盯着闪烁又消失的“正在输入”或在线状态心慌？5分钟打破聊天框过度警觉，轻松放下手机。",
    "step1Title": "“对方正在输入”与等回复焦虑平复器",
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
    "title": "「入力中…」返信待ちそわそわ鎮静ラボ | DopaBrain",
    "metaDesc": "消えた入力中マークやオンライン表示への過覚醒を5分で解き、自分の時間へ戻ります。",
    "heroTitle": "「入力中…」返信待ちそわそわ鎮静ラボ",
    "heroLead": "消えた入力中マークやオンライン表示への過覚醒を5分で解き、自分の時間へ戻ります。",
    "step1Title": "「入力中…」返信待ちそわそわ鎮静ラボ",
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
    "title": "Calma para Ansiedad de \"Escribiendo...\" y Espera de Respuesta | DopaBrain",
    "metaDesc": "Rompe la hipervigilancia del chat y suelta el teléfono con serenidad.",
    "heroTitle": "Calma para Ansiedad de \"Escribiendo...\" y Espera de Respuesta",
    "heroLead": "Rompe la hipervigilancia del chat y suelta el teléfono con serenidad.",
    "step1Title": "Calma para Ansiedad de \"Escribiendo...\" y Espera de Respuesta",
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
    "title": "Calma para Ansiedade do \"Digitando...\" e Espera de Resposta | DopaBrain",
    "metaDesc": "Quebre a hipervigilância do chat e volte ao seu foco com tranquilidade.",
    "heroTitle": "Calma para Ansiedade do \"Digitando...\" e Espera de Resposta",
    "heroLead": "Quebre a hipervigilância do chat e volte ao seu foco com tranquilidade.",
    "step1Title": "Calma para Ansiedade do \"Digitando...\" e Espera de Resposta",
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
    "title": "„Tippt…“- & Antwort-Warte-Angst-Beruhiger | DopaBrain",
    "metaDesc": "Durchbrich Chat-Hypervigilanz bei Online-Status und verzögerten Antworten in 5 Minuten.",
    "heroTitle": "„Tippt…“- & Antwort-Warte-Angst-Beruhiger",
    "heroLead": "Durchbrich Chat-Hypervigilanz bei Online-Status und verzögerten Antworten in 5 Minuten.",
    "step1Title": "„Tippt…“- & Antwort-Warte-Angst-Beruhiger",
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
    "title": "Apaisement Anxiété « En train d’écrire… » & Attente de Réponse | DopaBrain",
    "metaDesc": "Coupez l’hypervigilance sur le statut en ligne et reposez votre téléphone sereinement.",
    "heroTitle": "Apaisement Anxiété « En train d’écrire… » & Attente de Réponse",
    "heroLead": "Coupez l’hypervigilance sur le statut en ligne et reposez votre téléphone sereinement.",
    "step1Title": "Apaisement Anxiété « En train d’écrire… » & Attente de Réponse",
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
    "title": "Успокоение тревоги «Печатает…» и ожидания ответа | DopaBrain",
    "metaDesc": "Снимите гипербдительность к статусу «в сети» и спокойно отложите телефон.",
    "heroTitle": "Успокоение тревоги «Печатает…» и ожидания ответа",
    "heroLead": "Снимите гипербдительность к статусу «в сети» и спокойно отложите телефон.",
    "step1Title": "Успокоение тревоги «Печатает…» и ожидания ответа",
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
    "title": "टाइपिंग-डॉट्स व रिप्लाई-वेट चिंता शांतक | DopaBrain",
    "metaDesc": "चैट स्क्रीन की बेचैनी 5 मिनट में शांत करें और ध्यान वापस पाएं।",
    "heroTitle": "टाइपिंग-डॉट्स व रिप्लाई-वेट चिंता शांतक",
    "heroLead": "चैट स्क्रीन की बेचैनी 5 मिनट में शांत करें और ध्यान वापस पाएं।",
    "step1Title": "टाइपिंग-डॉट्स व रिप्लाई-वेट चिंता शांतक",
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
    "title": "Penenang Cemas Menunggu Balasan & \"Mengetik...\" | DopaBrain",
    "metaDesc": "Hentikan ketegangan menatap layar chat dan kembalikan fokus Anda.",
    "heroTitle": "Penenang Cemas Menunggu Balasan & \"Mengetik...\"",
    "heroLead": "Hentikan ketegangan menatap layar chat dan kembalikan fokus Anda.",
    "step1Title": "Penenang Cemas Menunggu Balasan & \"Mengetik...\"",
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
    "title": "\"Yazıyor...\" ve Cevap Bekleme Kaygısı Yatıştırıcı | DopaBrain",
    "metaDesc": "Sohbet ekranı aşırı tetikte olma halini 5 dakikada sakinleştirin.",
    "heroTitle": "\"Yazıyor...\" ve Cevap Bekleme Kaygısı Yatıştırıcı",
    "heroLead": "Sohbet ekranı aşırı tetikte olma halini 5 dakikada sakinleştirin.",
    "step1Title": "\"Yazıyor...\" ve Cevap Bekleme Kaygısı Yatıştırıcı",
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
      window.gtag('event', "typing_dots_calm_complete", { tool_slug: "texting-anxiety-typing-dots-spiral-calm", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/texting-anxiety-typing-dots-spiral-calm.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "texting-anxiety-typing-dots-spiral-calm", filename: "dopabrain-texting-anxiety-typing-dots-spiral-calm-card.png",
        badge: "ATTACHMENT & DIGITAL PSYCHOLOGY • TYPING-DOTS & REPLY-WAIT CALM", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#8b5cf6", accent2: "#38bdf8"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();