/* YouTube Shorts & Autoplay 3-Hour Binge Ejector — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_shorts_eject_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "purpose_hijack",
      "en": "Original Purpose Hijack — Opened video for 1 specific lookup and forgot why 40 minutes ago",
      "ko": "원래 목적 망각 — 2분 검색하러 들어왔는데 40분째 딴 쇼츠만 넘기고 있음",
      "zh": "初衷被彻底劫持 — 原本只想查个小问题，结果 40 分钟前就忘了要干嘛",
      "ja": "元の目的消失 — 1つ調べるつもりが40分前から別のショートを流し見している",
      "es": "Secuestro del propósito inicial — Abriste un video por 1 consulta puntual y olvidaste qué era 40 min después",
      "pt": "Sequestro do propósito inicial — Abriu para ver 1 coisa específica e esqueceu o porquê 40 min depois",
      "de": "Ziel-Entführung — Für 1 kurze Suche geöffnet und seit 40 Min. im Feed verloren",
      "fr": "But oublié — Ouvert pour une recherche de 2 min et perdu depuis 40 minutes"
    },
    {
      "id": "autoplay_inertia",
      "en": "Zero-Friction Autoplay — Watching the next recommended video purely because the 5-second countdown ran out",
      "ko": "자동재생 관성 — 보고 싶어서가 아니라 5초 카운트다운이 끝나서 그대로 보고 있음",
      "zh": "自动连播惯性 — 根本不算想看，只因 5 秒倒计时结束就顺着看了下去",
      "ja": "自動再生の慣性 — 見たいわけではなく5秒カウント終了で流れてきた動画を観ている",
      "es": "Reproducción automática sin freno — Ver el siguiente recomendado solo porque terminó la cuenta de 5 segundos",
      "pt": "Reprodução automática sem freio — Assistir ao próximo só porque acabou a contagem de 5 segundos",
      "de": "Autoplay-Trägheit — Das nächste Video läuft nur, weil der 5s-Countdown ablief",
      "fr": "Inertie lecture auto — Regarder la suite uniquement car le compte à rebours de 5s a fini"
    },
    {
      "id": "memory_blank",
      "en": "Blank Recall — Unable to name 3 videos you watched in the last 30 minutes",
      "ko": "기억 공백 — 방금 30분 동안 본 쇼츠 3개 제목도 기억나지 않음",
      "zh": "记忆一片空白 — 刚刚刷完半小时，却连 3 条看过的内容都复述不出来",
      "ja": "記憶の空白 — 直近30分で観た動画3本すら思い出せない",
      "es": "Mente en blanco — Incapaz de nombrar 3 videos que viste en los últimos 30 minutos",
      "pt": "Memória em branco — Incapaz de lembrar 3 vídeos que você viu nos últimos 30 minutos",
      "de": "Erinnerungslücke — Keine 3 Videos der letzten 30 Minuten mehr benennen können",
      "fr": "Trou de mémoire — Incapable de citer 3 vidéos vues ces 30 dernières minutes"
    },
    {
      "id": "numb_continuation",
      "en": "Joyless Continuation — Not even entertained anymore, yet closing the tab feels oddly heavy",
      "ko": "무미건조 지속 — 이미 재미도 없는데 창을 닫고 일어나는 동작만 유독 무거움",
      "zh": "无趣硬刷 — 其实早就不觉得好看，但就是懒得抬手关掉窗口",
      "ja": "楽しくないのに継続 — もう面白くないのにタブを閉じる一動作が重く感じる",
      "es": "Continuación sin placer — Ya ni siquiera te entretiene, pero cerrar la pestaña pesa extrañamente",
      "pt": "Continuação anestesiada — Nem entretém mais, mas fechar a aba parece estranhamente pesado",
      "de": "Freudloses Weitersehen — Gar kein Spaß mehr, aber Tab schließen wirkt seltsam schwer",
      "fr": "Visionnage sans plaisir — Même plus amusé, mais fermer l’onglet semble pesant"
    },
    {
      "id": "avoidance_buffer",
      "en": "Task-Avoidance Buffer — Using noisy clips to avoid starting one mildly uncomfortable task",
      "ko": "과제 회피 완충 — 살짝 부담되는 할 일 1개를 미루려 영상 소음으로 뇌를 덮고 있음",
      "zh": "逃避任务挡板 — 用视频背景音盖住一件稍微让人不想开始的待办",
      "ja": "タスク回避クッション — 少し面倒な用事から目を逸らすため動画を流し続けている",
      "es": "Colchón de evitación — Usar clips ruidosos para evitar empezar una tarea levemente incómoda",
      "pt": "Escudo de evitação — Usar vídeos barulhentos para adiar uma tarefa levemente desconfortável",
      "de": "Aufgaben-Puffer — Videos als Lärm-Schild vor einer leicht unangenehmen Aufgabe",
      "fr": "Écran d’évitement — Utiliser le bruit vidéo pour repousser une petite tâche"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Deep Autoplay Trance — Stand Up for 90 Seconds & Kill Autoplay Right Now",
      "enD": "Autoplay removes the natural \"stopping cue\" your brain relies on to switch gears. One physical movement (standing up + closing the tab) breaks passive inertia far faster than mental self-scolding.",
      "enS": "\"I am not resting while half-watching autoplay—I am closing the tab now to either truly rest or take one 2-minute step.\"",
      "enL": [
        "Toggle YouTube Autoplay OFF right now so every video ends on a quiet screen.",
        "Stand up, stretch overhead, and drink a glass of water during the 90s timer above.",
        "Use Search-only bookmarks instead of opening the Home/Shorts feed."
      ],
      "koT": "깊은 자동재생 트랜스 — 지금 즉시 자리에서 일어나 90초 쿨다운 후 자동재생을 끄세요",
      "koD": "자동재생과 쇼츠 피드는 뇌가 행동을 전환할 때 필요한 \"종료 신호(Stopping Cue)\"를 제거합니다. 자책 대신 지금 당장 일어서서 창을 닫는 물리적 동작 1번이 가장 빠릅니다.",
      "koS": "\"자동재생을 멍하니 보는 건 진짜 휴식이 아니다. 지금 창을 닫고 제대로 쉬거나 2분짜리 첫 동작으로 넘어간다.\"",
      "koL": [
        "지금 바로 유튜브 자동재생 토글을 꺼 모든 영상이 조용히 끝나게 만드세요.",
        "위 90초 타이머 동안 일어나 기지개를 켜고 물 한 잔을 마시세요.",
        "홈·쇼츠 피드 대신 검색창으로 바로 가는 습관으로 바꾸세요."
      ],
      "zhT": "深度自动连播黑洞 — 立刻起身 90 秒并顺手关闭自动播放",
      "zhD": "自动连播刻意抹掉了大脑切换任务所需的“停止提示”。与其自责，不如立刻站起来伸个懒腰并关掉标签页。",
      "zhS": "“半梦半醒看自动连播根本不算休息——现在关掉标签页，要么痛快真休，要么做一件 2 分钟小事。”",
      "zhL": [
        "现在就关闭自动播放开关，让每个视频结束时自然停在安静画面。",
        "开启上方 90 秒计时，站起来拉伸并喝一杯水。",
        "尽量直接搜索目标内容，少点开推荐首页和短视频入口。"
      ],
      "jaT": "深い自動再生トランス — 今すぐ立ち上がり90秒冷却＆自動再生オフ",
      "jaD": "自動再生は脳が切り替えるための「終了キュー」を消します。自己嫌悪より今すぐ立ち上がりタブを閉じる物理動作1回が最速です。",
      "jaS": "「自動再生を流し見するのは休息ではない。今タブを閉じて本当に休むか2分の行動へ移ろう。」",
      "jaL": [
        "今すぐ自動再生トグルをオフにし、動画終了時に静かに止まる設定へ。",
        "上の90秒タイマー中に立って伸びをし水を1杯飲む。",
        "ホーム・ショートタブではなく検索直行の使い方に切り替える。"
      ],
      "esT": "Trance profundo de autoplay — Ponte de pie 90 segundos y desactiva el autoplay ya",
      "esD": "La reproducción automática elimina la señal natural de pausa que usa tu cerebro para cambiar de marcha. Un movimiento físico rompe la inercia mucho más rápido que regañarte.",
      "esS": "\"No descanso viendo autoplay a medias; cierro la pestaña ahora para descansar de verdad o dar un paso de 2 minutos.\"",
      "esL": [
        "Desactiva AHORA MISMO la Reproducción automática en YouTube para que cada video termine en silencio.",
        "Levántate, estira los brazos arriba y bebe un vaso de agua durante el temporizador de 90 s.",
        "Usa marcadores directos al buscador en vez de entrar al feed de Inicio/Shorts."
      ],
      "ptT": "Transe fundo de autoplay — Levante-se por 90 segundos e desligue o autoplay agora",
      "ptD": "O autoplay remove o sinal natural de parada que o cérebro usa para trocar de marcha. Um gesto físico quebra a inércia muito mais rápido que bronca mental.",
      "ptS": "\"Não estou descansando assistindo autoplay no automático — fecho a aba agora para descansar de verdade ou dar um passo de 2 minutos.\"",
      "ptL": [
        "Desligue o Autoplay do YouTube AGORA para todo vídeo terminar numa tela parada.",
        "Levante, espreguice para o alto e beba um copo de água durante o timer de 90s acima.",
        "Use favoritos diretos da Busca em vez de abrir a aba Início ou Shorts."
      ],
      "deT": "Tiefe Autoplay-Trance — Sofort 90 Sekunden aufstehen & Autoplay aus",
      "deD": "Autoplay entfernt das natürliche Stoppsignal deines Gehirns. Einmal aufstehen und den Tab schließen wirkt zehnmal schneller als Selbstvorwürfe.",
      "deS": "„Halbherziges Autoplay ist keine Erholung – ich schließe den Tab jetzt für echte Pause oder 2 Minuten Aktion.“",
      "deL": [
        "Autoplay jetzt ausschalten, damit jedes Video in Ruhe endet.",
        "Während des 90s-Timers aufstehen, strecken und Wasser trinken.",
        "Direkt suchen statt die Startseite oder Shorts zu öffnen."
      ],
      "frT": "Transe lecture auto profonde — Levez-vous 90s et coupez l’autoplay maintenant",
      "frD": "La lecture automatique supprime le signal d’arrêt naturel du cerveau. Vous lever et fermer l’onglet brise l’inertie instantanément.",
      "frS": "« Regarder l’autoplay à moitié n’est pas du repos : je ferme l’onglet pour vraiment souffler ou agir 2 minutes. »",
      "frL": [
        "Désactivez la lecture automatique maintenant pour restaurer un point d’arrêt.",
        "Levez-vous, étirez-vous et buvez un verre d’eau pendant les 90s.",
        "Accédez par recherche directe plutôt que par l’onglet Shorts."
      ]
    },
    "mid": {
      "enT": "Slipping Into Drift — Finish This Clip Only & Switch Gears",
      "enD": "Catching the drift at minute 15 instead of minute 120 is a huge win.",
      "enS": "\"This video ends, the tab closes, and my afternoon opens back up.\"",
      "enL": [
        "Pause before the end-screen recommendations appear.",
        "Write the 1 tiny verb you meant to do next.",
        "Take 3 deep breaths away from the screen."
      ],
      "koT": "표류 시작 구간 — 지금 보던 클립 1개만 끝내고 바로 전환하세요",
      "koD": "2시간이 지나기 전 15분 만에 알아차린 것 자체가 큰 승리입니다.",
      "koS": "\"이 영상이 끝나면 탭을 닫고 내 오후 시간을 되찾는다.\"",
      "koL": [
        "종료 추천 썸네일이 뜨기 전에 창을 닫으세요.",
        "원래 하려던 다음 행동 1가지를 동사로 적어 보세요.",
        "화면에서 눈을 떼고 3회 깊게 호흡하세요."
      ],
      "zhT": "开始滑向漫游 — 看完当前这一条立刻收手切换",
      "zhD": "在第 15 分钟而不是第 120 分钟刹车，本身就是一次漂亮胜利。",
      "zhS": "“这条看完就关标签，把剩下的时间还给自己。”",
      "zhL": [
        "在片尾推荐封面弹出前直接关掉页面。",
        "写下你原本想做的下一个微小动词。",
        "离开屏幕深呼吸三次重启节奏。"
      ],
      "jaT": "漂流しかけ — 今の1本だけで区切ってギアを切り替える",
      "jaD": "2時間溶かす前に15分で気づけたこと自体が大きな勝ちです。",
      "jaS": "「この1本が終わったらタブを閉じ、自分の時間を取り戻す。」",
      "jaL": [
        "終了画面のおすすめサムネが出る前にタブを閉じる。",
        "次にやる小さな1動詞を書き出す。",
        "画面から目を離して3回深呼吸する。"
      ],
      "esT": "Deslizándose hacia el desvío — Termina solo este clip y cambia de actividad",
      "esD": "Detectar el desvío al minuto 15 en lugar de al minuto 120 ya es una gran victoria.",
      "esS": "\"Este video termina, la pestaña se cierra y mi tarde vuelve a abrirse.\"",
      "esL": [
        "Pausa antes de que salgan las miniaturas finales.",
        "Escribe el único verbo pequeño que ibas a hacer después.",
        "Respira hondo 3 veces lejos de la pantalla."
      ],
      "ptT": "Entrando no desvio — Termine só este vídeo e troque de marcha",
      "ptD": "Perceber o desvio no minuto 15 em vez do minuto 120 é uma enorme vitória.",
      "ptS": "\"Este vídeo acaba, a aba fecha e minha tarde volta a ser minha.\"",
      "ptL": [
        "Pause antes que as recomendações finais apareçam na tela.",
        "Escreva o único verbo pequeno que você pretendia fazer em seguida.",
        "Respire fundo 3 vezes longe da tela."
      ],
      "deT": "Beginnender Drift — Nur diesen Clip beenden & wechseln",
      "deD": "Nach 15 statt 120 Minuten zu stoppen ist ein echter Erfolg.",
      "deS": "„Dieses Video endet, der Tab schließt, und mein Tag gehört wieder mir.“",
      "deL": [
        "Tab schließen, bevor die Endcard-Vorschläge erscheinen.",
        "Das eine kleine Verb notieren, das du eigentlich tun wolltest.",
        "3 tiefe Atemzüge weg vom Bildschirm."
      ],
      "frT": "Début de dérive — Finissez uniquement ce clip et changez d’activité",
      "frD": "Repérer la dérive à 15 minutes au lieu de 120 est déjà une vraie victoire.",
      "frS": "« Cette vidéo finit, l’onglet se ferme et je récupère ma journée. »",
      "frL": [
        "Fermez avant l’apparition des miniatures recommandées.",
        "Écrivez le seul petit verbe que vous vouliez faire ensuite.",
        "Prenez 3 grandes respirations loin de l’écran."
      ]
    },
    "high": {
      "enT": "Intentional Viewing — Clean Stop Cues Working",
      "enD": "You use video as a deliberate tool or treat without losing hours to the feed.",
      "enS": "\"I choose what I watch—and I choose when it ends.\"",
      "enL": [
        "Keep Autoplay permanently OFF.",
        "Enjoy deliberate long-form learning or cinema.",
        "Guard your bedtime from short-form loops."
      ],
      "koT": "의도적 시청 — 깔끔한 종료 신호가 잘 작동 중입니다",
      "koD": "영상을 알고리즘에 끌려다니지 않고 필요한 도구와 즐거운 여가로만 사용하고 있습니다.",
      "koS": "\"무엇을 볼지도, 언제 끝낼지도 오직 내가 결정한다.\"",
      "koL": [
        "자동재생 끄기 설정을 계속 유지하세요.",
        "긴 호흡의 배움이나 좋은 영화로 여가를 채우세요.",
        "취침 전 1시간을 쇼츠로부터 지켜 내세요."
      ],
      "zhT": "清醒按需观看 — 停止边界稳固有效",
      "zhD": "你把视频当作主动工具或轻松点缀，不被信息流吞噬整晚。",
      "zhS": "“看什么、何时停，全都由我自己说了算。”",
      "zhL": [
        "保持自动播放永久关闭。",
        "多享受完整长视频学习或一部好电影。",
        "守住睡前 1 小时远离短视频。"
      ],
      "jaT": "意図的な視聴 — きれいな区切りが機能中",
      "jaD": "動画をアルゴリズム任せにせず意図的な道具・楽しみとして使えています。",
      "jaS": "「何を観るかも、いつ終えるかも自分が選ぶ。」",
      "jaL": [
        "自動再生オフをずっと維持する。",
        "意図的な長尺コンテンツや映画を楽しむ。",
        "就寝前の1時間をショート動画から守る。"
      ],
      "esT": "Consumo intencional — Señales limpias de cierre funcionando",
      "esD": "Usas el video como herramienta o disfrute consciente sin perder horas en el feed.",
      "esS": "\"Yo elijo qué veo y yo elijo cuándo termina.\"",
      "esL": [
        "Mantén la reproducción automática apagada siempre.",
        "Disfruta aprendizaje largo o cine elegido con calma.",
        "Protege tu hora de dormir frente a bucles cortos."
      ],
      "ptT": "Consumo intencional — Sinais claros de parada funcionando",
      "ptD": "Você usa vídeo como ferramenta ou lazer consciente sem perder horas para o algoritmo.",
      "ptS": "\"Eu escolho o que assisto — e escolho quando acaba.\"",
      "ptL": [
        "Mantenha o Autoplay permanentemente desligado.",
        "Curta vídeos longos ou filmes escolhidos com intenção.",
        "Proteja seu horário de dormir de loops curtos."
      ],
      "deT": "Bewusstes Nutzen — Klare Stoppsignale aktiv",
      "deD": "Du nutzt Videos gezielt statt Stunden im Feed zu verlieren.",
      "deS": "„Ich wähle, was ich sehe – und wann es endet.“",
      "deL": [
        "Autoplay dauerhaft aus lassen.",
        "Bewusste Langformate oder Filme genießen.",
        "Schlafenszeit vor Kurzvideo-Schleifen schützen."
      ],
      "frT": "Usage intentionnel — Vos points d’arrêt fonctionnent bien",
      "frD": "Vous utilisez la vidéo à bon escient sans perdre des heures dans le flux.",
      "frS": "« Je choisis ce que je regarde, et je choisis quand cela s’arrête. »",
      "frL": [
        "Gardez la lecture automatique coupée.",
        "Privilégiez des contenus longs choisis.",
        "Protégez votre coucher des vidéos courtes."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "YouTube Shorts & Autoplay 3-Hour Binge Ejector | DopaBrain",
    "metaDesc": "Came to look up one 2-minute tutorial and woke up 90 minutes deep in Shorts and autoplay? Break passive video trance and regain intentional momentum in 90 seconds locally.",
    "kicker": "ATTENTION & DOPAMINE PSYCHOLOGY • SHORTS & AUTOPLAY BINGE EJECTOR",
    "heroTitle": "YouTube Shorts & Autoplay 3-Hour Binge Ejector",
    "heroLead": "Came to look up one 2-minute tutorial and woke up 90 minutes deep in Shorts and autoplay? Break passive video trance and regain intentional momentum in 90 seconds locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK PASSIVE AUTOPLAY TRANCE SIGNALS (1 = INTENTIONAL, 5 = TRANCED)",
    "step1Title": "How deeply has autoplay hijacked what you actually sat down to do?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Eject Autoplay Loop & Reset Focus",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Did \"just one video\" turn into a 3-hour trance?",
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
    "title": "유튜브 쇼츠·자동재생 3시간 늪 탈출기 | DopaBrain",
    "metaDesc": "2분 정보 찾으러 들어갔다가 자동재생·쇼츠에 2시간 빼앗기는 수동 트랜스를 90초 만에 끊어냅니다.",
    "kicker": "주의력·도파민 심리 · 유튜브 쇼츠·자동재생 3시간 늪 90초 탈출기",
    "heroTitle": "유튜브 쇼츠·자동재생 3시간 늪 탈출기",
    "heroLead": "2분 정보 찾으러 들어갔다가 자동재생·쇼츠에 2시간 빼앗기는 수동 트랜스를 90초 만에 끊어냅니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 쇼츠·자동재생 무의식 트랜스 점검 (1 = 의도적, 5 = 몰입 마비)",
    "step1Title": "원래 하려던 일을 잊고 자동재생·쇼츠 루프에 얼마나 깊게 빠져 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "자동재생 늪 탈출 & 90초 집중 복귀",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "‘딱 1개만 보자’가 유튜브 쇼츠·자동재생 3시간 늪이 되었나요?",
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
    "title": "短视频与自动连播 3 小时黑洞弹射器 | DopaBrain",
    "metaDesc": "本来只想查一个 2 分钟教程，回过神却连刷两小时？90秒切断自动播放麻木循环。",
    "heroTitle": "短视频与自动连播 3 小时黑洞弹射器",
    "heroLead": "本来只想查一个 2 分钟教程，回过神却连刷两小时？90秒切断自动播放麻木循环。",
    "step1Title": "短视频与自动连播 3 小时黑洞弹射器",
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
    "title": "YouTubeショート・自動再生3時間ループ脱出器 | DopaBrain",
    "metaDesc": "2分の検索のつもりが自動再生で何時間も溶けてしまう受動トランスを90秒で遮断します。",
    "heroTitle": "YouTubeショート・自動再生3時間ループ脱出器",
    "heroLead": "2分の検索のつもりが自動再生で何時間も溶けてしまう受動トランスを90秒で遮断します。",
    "step1Title": "YouTubeショート・自動再生3時間ループ脱出器",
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
    "title": "Eyector de Maratón de YouTube Shorts y Autoplay | DopaBrain",
    "metaDesc": "Sal del trance pasivo de reproducción automática en 90 segundos y recupera tu enfoque.",
    "heroTitle": "Eyector de Maratón de YouTube Shorts y Autoplay",
    "heroLead": "Sal del trance pasivo de reproducción automática en 90 segundos y recupera tu enfoque.",
    "step1Title": "Eyector de Maratón de YouTube Shorts y Autoplay",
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
    "title": "Ejetor de Maratona de YouTube Shorts e Autoplay | DopaBrain",
    "metaDesc": "Saia do transe de reprodução automática em 90 segundos e recupere o controle.",
    "heroTitle": "Ejetor de Maratona de YouTube Shorts e Autoplay",
    "heroLead": "Saia do transe de reprodução automática em 90 segundos e recupere o controle.",
    "step1Title": "Ejetor de Maratona de YouTube Shorts e Autoplay",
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
    "title": "YouTube-Shorts- & Autoplay-Binge-Ejektor | DopaBrain",
    "metaDesc": "Durchbrich die passive Autoplay-Trance in 90 Sekunden und hol deinen Fokus zurück.",
    "heroTitle": "YouTube-Shorts- & Autoplay-Binge-Ejektor",
    "heroLead": "Durchbrich die passive Autoplay-Trance in 90 Sekunden und hol deinen Fokus zurück.",
    "step1Title": "YouTube-Shorts- & Autoplay-Binge-Ejektor",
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
    "title": "Éjecteur de Binge YouTube Shorts & Lecture Automatique | DopaBrain",
    "metaDesc": "Sortez en 90 secondes de la transe de lecture automatique et reprenez la main.",
    "heroTitle": "Éjecteur de Binge YouTube Shorts & Lecture Automatique",
    "heroLead": "Sortez en 90 secondes de la transe de lecture automatique et reprenez la main.",
    "step1Title": "Éjecteur de Binge YouTube Shorts & Lecture Automatique",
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
    "title": "Выход из 3-часовой воронки YouTube Shorts и автоплея | DopaBrain",
    "metaDesc": "Разорвите пассивный транс автовоспроизведения за 90 секунд локально.",
    "heroTitle": "Выход из 3-часовой воронки YouTube Shorts и автоплея",
    "heroLead": "Разорвите пассивный транс автовоспроизведения за 90 секунд локально.",
    "step1Title": "Выход из 3-часовой воронки YouTube Shorts и автоплея",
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
    "title": "यूट्यूब शॉर्ट्स व ऑटोप्ले बिंज इजेक्टर | DopaBrain",
    "metaDesc": "90 सेकंड में ऑटोप्ले लूप तोड़ें और असली फोकस वापस पाएं।",
    "heroTitle": "यूट्यूब शॉर्ट्स व ऑटोप्ले बिंज इजेक्टर",
    "heroLead": "90 सेकंड में ऑटोप्ले लूप तोड़ें और असली फोकस वापस पाएं।",
    "step1Title": "यूट्यूब शॉर्ट्स व ऑटोप्ले बिंज इजेक्टर",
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
    "title": "Pemutus Binge YouTube Shorts & Autoplay | DopaBrain",
    "metaDesc": "Keluar dari jebakan putar otomatis dalam 90 detik secara lokal.",
    "heroTitle": "Pemutus Binge YouTube Shorts & Autoplay",
    "heroLead": "Keluar dari jebakan putar otomatis dalam 90 detik secara lokal.",
    "step1Title": "Pemutus Binge YouTube Shorts & Autoplay",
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
    "title": "YouTube Shorts ve Otomatik Oynatma Çıkış Aracı | DopaBrain",
    "metaDesc": "90 saniyede pasif otomatik oynatma döngüsünden çıkıp odağınızı geri alın.",
    "heroTitle": "YouTube Shorts ve Otomatik Oynatma Çıkış Aracı",
    "heroLead": "90 saniyede pasif otomatik oynatma döngüsünden çıkıp odağınızı geri alın.",
    "step1Title": "YouTube Shorts ve Otomatik Oynatma Çıkış Aracı",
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
      window.gtag('event', "shorts_autoplay_eject_complete", { tool_slug: "youtube-shorts-autoplay-binge-eject", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/youtube-shorts-autoplay-binge-eject.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "youtube-shorts-autoplay-binge-eject", filename: "dopabrain-youtube-shorts-autoplay-binge-eject-card.png",
        badge: "ATTENTION & DOPAMINE PSYCHOLOGY • SHORTS & AUTOPLAY BINGE EJECTOR", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#ef4444", accent2: "#f59e0b"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();