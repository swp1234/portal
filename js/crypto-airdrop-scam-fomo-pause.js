/* Crypto Airdrop & Presale Urgency FOMO Pause — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_airdrop_fomo_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "countdown_panic",
      "en": "Fake-Clock Panic — Feeling like waiting 5 minutes means missing \"life-changing\" gains forever",
      "ko": "마감 카운트다운 패닉 — 지금 5분 늦으면 인생 역전 기회를 영영 놓칠 것 같은 압박",
      "zh": "倒计时恐慌 — 觉得多等 5 分钟就会永远错过“暴富机会”",
      "ja": "カウントダウン焦り — 5分遅れたら一生のチャンスを逃す気がする",
      "es": "Pánico de reloj falso — Sentir que esperar 5 minutos significa perder ganancias \"únicas en la vida\"",
      "pt": "Pânico de relógio falso — Sentir que esperar 5 minutos faz perder ganhos \"de mudar de vida\"",
      "de": "Countdown-Panik — Gefühl, 5 Minuten Warten kosten die Chance des Lebens",
      "fr": "Panique du compte à rebours — Croire que 5 minutes d’attente font tout rater"
    },
    {
      "id": "influencer_herd",
      "en": "Social-Proof Herd Rush — Seeing 50 viral replies screaming \"DON’T MISS THIS\" right now",
      "ko": "군중 쏠림 압박 — \"지금 안 하면 바보\"라는 바이럴 댓글 수십 개에 마음이 급해짐",
      "zh": "从众喊单轰炸 — 看到几十条“错过拍大腿”的转发评论立刻心慌",
      "ja": "群集バイラル煽り — 「今やらないと損」という投稿連発に急かされる",
      "es": "Efecto manada social — Ver 50 respuestas virales gritando \"NO TE LO PIERDAS\" ahora mismo",
      "pt": "Corrida de manada social — Ver 50 respostas virais gritando \"NÃO PERCA ISSO\" agora mesmo",
      "de": "Herden-Hype — 50 virale Kommentare schreien „NICHT VERPASSEN“",
      "fr": "Effet de meute viral — 50 réponses criant « NE RATEZ PAS ÇA »"
    },
    {
      "id": "skipping_verify",
      "en": "Verification Bypass — Skipping URL/domain checks because your heart is beating fast",
      "ko": "검증 생략 충동 — 심장이 빨리 뛰어 공식 도메인·링크 확인도 건너뛰려 함",
      "zh": "跳过核查冲动 — 心跳太快，连官方域名与来源真伪都懒得核对",
      "ja": "確認スキップ衝動 — 焦りで公式URLやドメイン確認を飛ばしそうになる",
      "es": "Saltar verificación — Omitir revisar URL/dominio porque tu corazón late rápido",
      "pt": "Pular verificação — Ignorar checagem de URL/domínio porque o coração está acelerado",
      "de": "Prüfung überspringen — Vor lauter Hektik URL- und Quellen-Checks weglassen",
      "fr": "Saut de vérification — Zapper la vérification du domaine sous le stress"
    },
    {
      "id": "free_money_halo",
      "en": "\"Free Money\" Halo — Lowering skepticism purely because an offer claims zero-effort rewards",
      "ko": "공짜 보상 착시 — \"무료 에어드랍\"이란 단어 하나에 경계심이 급격히 풀림",
      "zh": "“白捡红利”光环 — 一看到“免费空投”四个字防备心瞬间清零",
      "ja": "無料報酬ハロー効果 — 「無料配布」の言葉だけで警戒心が緩む",
      "es": "Halo de \"dinero gratis\" — Bajar el escepticismo solo porque promete recompensas sin esfuerzo",
      "pt": "Ilusão de \"dinheiro fácil\" — Baixar a guarda só porque promete ganhos sem esforço",
      "de": "„Gratis-Geld“-Halo — Skepsis schmilzt allein wegen versprochener Gratis-Boni",
      "fr": "Effet « argent gratuit » — Baisser sa garde devant une promesse sans effort"
    },
    {
      "id": "sleep_tired_click",
      "en": "Late-Night Fatigue Click — Clicking unfamiliar links while tired, distracted, or half-asleep",
      "ko": "심야 피로 클릭 — 피곤하고 멍한 밤중에 낯선 링크를 무심코 누르려 함",
      "zh": "深夜疲惫乱点 — 困倦分心时正准备点击来源不明的弹窗或链接",
      "ja": "深夜の疲労クリック — 眠気や疲れの中で見慣れないリンクを押そうとしている",
      "es": "Clic cansado nocturno — Tocar enlaces desconocidos cansado, distraído o medio dormido",
      "pt": "Clique cansado de madrugada — Clicar em links desconhecidos cansado, distraído ou com sono",
      "de": "Müder Spät-Klick — Müde und abgelenkt kurz davor, fremde Links zu öffnen",
      "fr": "Clic fatigué tardif — Prêt à cliquer un lien inconnu à moitié endormi"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "High Urgency Trap — Stop Clicking & Enforce a 5-Minute Verification Lock",
      "enD": "Social engineering and hype marketing deliberately hijack urgency to shut down prefrontal skepticism. Legitimate opportunities survive a 5-minute verification pause.",
      "enS": "\"Anything demanding an instant blind click right now is a red flag, not an opportunity. I verify calmly or walk away.\"",
      "enL": [
        "Start the 5-minute cool-off lock above and close the hurried link tab.",
        "Never connect or sign anything from a reply thread—check official channels independently.",
        "Remember: skipping 10 hyped offers costs $0; one rushed mistake can cost everything."
      ],
      "koT": "강한 선착순 함정 — 클릭을 즉시 멈추고 5분 검증 잠금을 켜세요",
      "koD": "사회공학 피싱과 과장 마케팅은 의도적으로 \"지금 당장\"의 긴박감을 만들어 전전두엽 검증을 마비시킵니다. 진짜 기회는 5분 확인한다고 사라지지 않습니다.",
      "koS": "\"지금 당장 검증 없이 누르라고 재촉하는 건 기회가 아니라 적신호다. 차분히 확인하거나 과감히 넘긴다.\"",
      "koL": [
        "위 5분 쿨다운 잠금을 켜고 재촉하던 링크 탭을 닫으세요.",
        "댓글·DM 링크에서 바로 연결하지 말고 공식 경로를 독립적으로 재확인하세요.",
        "과장된 10개를 넘기는 비용은 0원이지만 성급한 클릭 1번의 비용은 치명적입니다."
      ],
      "zhT": "高强度紧迫陷阱 — 立即停手，执行 5 分钟冷静核查锁",
      "zhD": "社会工程诈骗与夸大营销专门利用倒计时来关闭理性怀疑。真正靠谱的机会绝不会因为你冷静核对 5 分钟就消失。",
      "zhS": "“任何逼我立刻闭眼点击的链接都是警报而不是机会。要么冷静核实，要么直接关掉。”",
      "zhL": [
        "开启上方 5 分钟冷静锁，先关掉催促点击的页面标签。",
        "绝不从评论区或私信链接直接操作，只通过独立官方渠道核实。",
        "跳过十个炒作机会成本为零，一次冲动失误代价巨大。"
      ],
      "jaT": "強い緊急トラップ — 今すぐクリックを止め5分検証ロックを起動",
      "jaD": "ソーシャルエンジニアリングや煽り施策は意図的に焦りを作り冷静な確認を奪います。本物の機会は5分確認しても消えません。",
      "jaS": "「今すぐ確認抜きで押せと急かすものはチャンスではなく赤信号だ。冷静に確認するか潔く見送る。」",
      "jaL": [
        "上の5分ロックを開始し急かすタブを閉じる。",
        "リプライやDMのリンクは使わず独立した公式ルートだけを確認する。",
        "10個見送るコストは0円、1回の焦りミスのコストは甚大と思い出す。"
      ],
      "esT": "Trampa de urgencia alta — Deja de hacer clic y aplica bloqueo de verificación de 5 min",
      "esD": "La ingeniería social y el marketing agresivo secuestran la urgencia para apagar tu escepticismo prefrontal. Las oportunidades legítimas sobreviven 5 minutos de calma.",
      "esS": "\"Cualquier enlace que exija un clic ciego al instante es bandera roja, no oportunidad. Verifico con calma o me alejo.\"",
      "esL": [
        "Inicia arriba el bloqueo de 5 minutos y cierra la pestaña apresurada.",
        "No conectes ni firmes nada desde hilos de respuestas; verifica canales oficiales aparte.",
        "Recuerda: dejar pasar 10 ofertas exageradas cuesta $0; un error con prisa puede costarlo todo."
      ],
      "ptT": "Armadilha alta de urgência — Pare de clicar e aplique trava de verificação de 5 min",
      "ptD": "Engenharia social e hype sequestram a urgência de propósito para desligar o ceticismo pré-frontal. Oportunidades legítimas sobrevivem tranquilamente a 5 minutos de checagem.",
      "ptS": "\"Tudo que exige clique imediato no escuro é sinal vermelho, não oportunidade. Eu verifico com calma ou vou embora.\"",
      "ptL": [
        "Inicie a trava de 5 minutos acima e feche a aba apressada.",
        "Nunca conecte nem assine nada vindo de respostas virais; confira canais oficiais por conta própria.",
        "Lembre: pular 10 ofertas barulhentas custa R$ 0; um erro apressado pode custar tudo."
      ],
      "deT": "Starke Dringlichkeitsfalle — Sofort stoppen & 5-Minuten-Prüf-Lock setzen",
      "deD": "Social Engineering nutzt künstliche Eile gezielt gegen gesunde Skepsis. Seriöse Chancen überleben eine 5-Minuten-Prüfung problemlos.",
      "deS": "„Alles, was sofortiges blindes Klicken verlangt, ist ein Warnsignal – keine Chance. Ich prüfe in Ruhe oder gehe weiter.“",
      "deL": [
        "5-Minuten-Cooldown oben starten und den drängenden Tab schließen.",
        "Nie über Kommentar-Links handeln – offizielle Quellen separat prüfen.",
        "10 Hypes verpassen kostet 0 €; ein überstürzter Klick kann alles kosten."
      ],
      "frT": "Piège d’urgence fort — Stoppez tout clic et lancez 5 minutes de vérification",
      "frD": "L’ingénierie sociale exploite l’urgence artificielle pour couper votre sens critique. Une opportunité réelle survit toujours à 5 minutes de recul.",
      "frS": "« Tout ce qui exige un clic aveugle immédiat est un signal d’alerte, pas une chance. Je vérifie à froid ou je passe. »",
      "frL": [
        "Lancez les 5 minutes ci-dessus et fermez l’onglet pressant.",
        "Ne passez jamais par un lien en commentaire : vérifiez séparément la source officielle.",
        "Manquer 10 annonces coûte 0 € ; un clic précipité peut coûter très cher."
      ]
    },
    "mid": {
      "enT": "Moderate Hype Pull — Slow Down & Check Official Sources in Daylight",
      "enD": "Your caution is still active—keep it in the driver’s seat by pausing before clicking anything unfamiliar.",
      "enS": "\"Calm verification beats hurried FOMO every time.\"",
      "enL": [
        "Bookmark the topic to review tomorrow with fresh eyes.",
        "Mute urgency-spam alert channels.",
        "Keep security habits strict even when excited."
      ],
      "koT": "중간 하이프 자극 — 속도를 늦추고 밝은 낮에 공식 출처만 확인하세요",
      "koD": "신중함이 살아 있습니다. 낯선 링크 앞에서 3분만 호흡을 고르면 판단이 선명해집니다.",
      "koS": "\"차분한 검증이 서두르는 FOMO를 언제나 이긴다.\"",
      "koL": [
        "내일 맑은 정신으로 보도록 메모만 남기고 창을 닫으세요.",
        "과장 속보 알림 채널을 뮤트하세요.",
        "기대감이 클수록 보안 습관을 평소보다 더 엄격히 지키세요."
      ],
      "zhT": "中度炒作拉力 — 放慢节奏，留到清醒时核对官方来源",
      "zhD": "你的警惕心仍在，点击陌生页面前停 3 分钟就能看清全貌。",
      "zhS": "“冷静核查永远胜过慌忙追高。”",
      "zhL": [
        "先收藏明天清醒再看，不连夜操作。",
        "静音频繁制造恐慌的快讯推送。",
        "越兴奋时越坚持最严安全核查习惯。"
      ],
      "jaT": "中程度の煽り引き — スピードを落とし明るい時間に公式確認を",
      "jaD": "慎重さは保てています。見慣れない画面の前で3分置けば判断が冴えます。",
      "jaS": "「落ち着いた確認は焦りのFOMOにいつも勝つ。」",
      "jaL": [
        "明日クリアな頭で確認するようメモして閉じる。",
        "煽り速報チャンネルをミュートする。",
        "期待が大きい時ほど確認ルールを厳格に保つ。"
      ],
      "esT": "Atracción moderada por hype — Baja el ritmo y verifica fuentes oficiales de día",
      "esD": "Tu cautela sigue despierta; mantenla al volante pausando antes de abrir enlaces nuevos.",
      "esS": "\"La verificación serena supera siempre al FOMO apurado.\"",
      "esL": [
        "Guarda el tema en marcadores para revisarlo mañana con mente fresca.",
        "Silencia canales de alertas urgentes.",
        "Mantén estrictos tus hábitos de seguridad incluso emocionado."
      ],
      "ptT": "Puxão moderado de hype — Desacelere e cheque fontes oficiais durante o dia",
      "ptD": "Sua cautela ainda está ativa — mantenha-a no volante pausando antes de clicar em links desconhecidos.",
      "ptS": "\"Verificação calma vence FOMO apressado sempre.\"",
      "ptL": [
        "Salve nos favoritos para checar amanhã com olhos descansados.",
        "Silencie canais de alerta com spam de urgência.",
        "Mantenha hábitos rígidos de segurança mesmo empolgado."
      ],
      "deT": "Mittlerer Hype-Zug — Tempo drosseln & bei klarem Kopf prüfen",
      "deD": "Deine Vorsicht ist noch wach – eine kurze Pause hält sie am Steuer.",
      "deS": "„Ruhige Prüfung schlägt hektische FOMO jedes Mal.“",
      "deL": [
        "Thema für morgen bei klarem Kopf vormerken.",
        "Dringlichkeits-Spam-Kanäle stummschalten.",
        "Sicherheitsregeln gerade bei Begeisterung strikt einhalten."
      ],
      "frT": "Pression modérée — Ralentissez et vérifiez à tête reposée",
      "frD": "Votre prudence reste active : une courte pause la garde aux commandes.",
      "frS": "« Une vérification calme bat toujours le FOMO pressé. »",
      "frL": [
        "Notez le sujet pour le vérifier demain à tête reposée.",
        "Coupez les canaux d’alertes anxiogènes.",
        "Gardez vos règles de prudence strictes même enthousiaste."
      ]
    },
    "high": {
      "enT": "Calm Skepticism — Immune to Artificial Urgency",
      "enD": "You treat countdown hype as a pause cue rather than a command.",
      "enS": "\"My pace belongs to me—never to someone else’s countdown timer.\"",
      "enL": [
        "Keep verifying links from primary sources only.",
        "Enjoy zero-stress focus away from hype feeds.",
        "Share calm habits with friends during volatile cycles."
      ],
      "koT": "단단한 냉철함 — 인위적 조급함에 흔들리지 않는 상태",
      "koD": "카운트다운 과장 문구를 행동 명령이 아니라 \"멈춤 신호\"로 읽고 있습니다.",
      "koS": "\"나의 속도는 내가 정하며, 타인의 카운트다운에 넘기지 않는다.\"",
      "koL": [
        "공식 출처만 확인하는 습관을 유지하세요.",
        "과장 피드에서 벗어나 평온한 일상을 누리세요.",
        "변동성이 큰 시기에도 현재의 차분함을 지켜 내세요."
      ],
      "zhT": "冷静理性在线 — 不受人为倒计时裹挟",
      "zhD": "你把倒计时炒作当成减速提示而非行动命令。",
      "zhS": "“我的节奏由我自己掌控，绝不交给别人的倒计时。”",
      "zhL": [
        "坚持仅通过一手官方渠道核验。",
        "享受远离焦虑信息流的轻松专注。",
        "在热闹周期里继续稳住节奏。"
      ],
      "jaT": "健全な冷静さ — 人工的な焦りに流されない状態",
      "jaD": "カウントダウン煽りを行動命令ではなく停止サインとして読めています。",
      "jaS": "「自分のペースは自分が決め、他人のタイマーに委ねない。」",
      "jaL": [
        "一次公式情報のみ確認する習慣を維持する。",
        "煽りフィードから離れた穏やかな集中を楽しむ。",
        "相場が騒がしい時期も今の冷静さを保つ。"
      ],
      "esT": "Escepticismo sereno — Inmune a urgencias artificiales",
      "esD": "Tratas los contadores de hype como señal de pausa, nunca como una orden.",
      "esS": "\"Mi ritmo es mío; nunca depende del cronómetro ajeno.\"",
      "esL": [
        "Sigue verificando enlaces únicamente en fuentes primarias.",
        "Disfruta enfoque sin estrés lejos de feeds ruidosos.",
        "Comparte hábitos tranquilos con amistades en ciclos volátiles."
      ],
      "ptT": "Ceticismo sereno — Imune a urgência artificial",
      "ptD": "Você trata contadores regressivos de hype como sinal de pausa, nunca como ordem.",
      "ptS": "\"Meu ritmo pertence a mim — nunca ao cronômetro dos outros.\"",
      "ptL": [
        "Continue conferindo links apenas em fontes oficiais primárias.",
        "Curta foco sem estresse longe de feeds de hype.",
        "Compartilhe hábitos calmos com amigos em ciclos voláteis."
      ],
      "deT": "Gesunde Skepsis — Immun gegen künstliche Eile",
      "deD": "Du liest Countdown-Hype als Stopp-Signal statt als Befehl.",
      "deS": "„Mein Tempo bestimme ich selbst – nie ein fremder Countdown.“",
      "deL": [
        "Links weiter nur über Primärquellen prüfen.",
        "Ruhigen Fokus fernab von Hype-Feeds genießen.",
        "Diese Besonnenheit auch in heißen Marktphasen halten."
      ],
      "frT": "Scepticisme serein — Imperméable à l’urgence artificielle",
      "frD": "Vous lisez les comptes à rebours comme un signal de recul, pas un ordre.",
      "frS": "« Mon rythme m’appartient, jamais à un compte à rebours extérieur. »",
      "frL": [
        "Continuez à vérifier uniquement via les sources officielles.",
        "Profitez d’un esprit calme loin du bruit.",
        "Gardez cette lucidité lors des cycles agités."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "Crypto Airdrop & Presale Urgency FOMO Pause | DopaBrain",
    "metaDesc": "Rushing to connect a wallet or join a \"limited 10-minute\" presale or airdrop link? Slow down artificial scarcity panic and verify safety calmly locally.",
    "kicker": "BEHAVIORAL SECURITY PSYCHOLOGY • AIRDROP & PRESALE FOMO PAUSE",
    "heroTitle": "Crypto Airdrop & Presale Urgency FOMO Pause",
    "heroLead": "Rushing to connect a wallet or join a \"limited 10-minute\" presale or airdrop link? Slow down artificial scarcity panic and verify safety calmly locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK ARTIFICIAL URGENCY & HYPE TRIGGERS (1 = CALM, 5 = RUSHED)",
    "step1Title": "How strongly is a countdown timer or viral thread rushing your finger before you think?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Pause Urgency & Check Safety Signals",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Are crypto hype alerts spiking your cortisol?",
    "stickySub": "Free 2-min 5-axis Stress Check",
    "stickyBtn": "Stress Check →",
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
    "title": "에어드랍·프리세일 FOMO 멈춤기 | DopaBrain",
    "metaDesc": "선착순 마감·지갑 연결 재촉에 휩쓸리기 전 인위적 희소성 심리와 5분 냉각 체크를 실행합니다.",
    "kicker": "행동보안 심리 · 에어드랍·프리세일 선착순 FOMO & 조급함 5분 브레이커",
    "heroTitle": "에어드랍·프리세일 FOMO 멈춤기",
    "heroLead": "선착순 마감·지갑 연결 재촉에 휩쓸리기 전 인위적 희소성 심리와 5분 냉각 체크를 실행합니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 선착순 조급함·하이프 신호 점검 (1 = 냉정, 5 = 조급)",
    "step1Title": "마감 카운트다운과 바이럴 스레드가 검증하기도 전에 손가락을 얼마나 재촉하고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "선착순 조급함 멈춤 & 안전 점검",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "에어드랍·선착순 FOMO 알림이 일상을 흔들고 있나요?",
    "stickySub": "무료 2분 5영역 스트레스 체크",
    "stickyBtn": "스트레스 체크 →",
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
    "title": "空投与预售限时 FOMO 冷静暂停器 | DopaBrain",
    "metaDesc": "在“限时十分钟”空投或预售催促连接钱包前，识破人为紧迫感陷阱并冷静核查。",
    "heroTitle": "空投与预售限时 FOMO 冷静暂停器",
    "heroLead": "在“限时十分钟”空投或预售催促连接钱包前，识破人为紧迫感陷阱并冷静核查。",
    "step1Title": "空投与预售限时 FOMO 冷静暂停器",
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
    "title": "エアドロップ・プレセール焦りFOMOポーズ | DopaBrain",
    "metaDesc": "「今だけ限定」の焦りやウォレット接続の衝動を5分止め、冷静な安全確認へ戻します。",
    "heroTitle": "エアドロップ・プレセール焦りFOMOポーズ",
    "heroLead": "「今だけ限定」の焦りやウォレット接続の衝動を5分止め、冷静な安全確認へ戻します。",
    "step1Title": "エアドロップ・プレセール焦りFOMOポーズ",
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
    "title": "Pausa FOMO de Airdrops y Preventas Cripto | DopaBrain",
    "metaDesc": "Frena la urgencia artificial antes de conectar tu billetera o actuar por prisa.",
    "heroTitle": "Pausa FOMO de Airdrops y Preventas Cripto",
    "heroLead": "Frena la urgencia artificial antes de conectar tu billetera o actuar por prisa.",
    "step1Title": "Pausa FOMO de Airdrops y Preventas Cripto",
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
    "title": "Pausa FOMO de Airdrops e Pré-Vendas Cripto | DopaBrain",
    "metaDesc": "Desacelere o pânico de escassez artificial antes de clicar por impulso.",
    "heroTitle": "Pausa FOMO de Airdrops e Pré-Vendas Cripto",
    "heroLead": "Desacelere o pânico de escassez artificial antes de clicar por impulso.",
    "step1Title": "Pausa FOMO de Airdrops e Pré-Vendas Cripto",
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
    "title": "Krypto-Airdrop- & Presale-FOMO-Pause | DopaBrain",
    "metaDesc": "Stoppe künstlichen Countdown-Druck, bevor du überstürzt klickst oder handelst.",
    "heroTitle": "Krypto-Airdrop- & Presale-FOMO-Pause",
    "heroLead": "Stoppe künstlichen Countdown-Druck, bevor du überstürzt klickst oder handelst.",
    "step1Title": "Krypto-Airdrop- & Presale-FOMO-Pause",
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
    "title": "Pause FOMO Airdrops & Préventes Crypto | DopaBrain",
    "metaDesc": "Freinez la panique de rareté artificielle avant de cliquer sous adrénaline.",
    "heroTitle": "Pause FOMO Airdrops & Préventes Crypto",
    "heroLead": "Freinez la panique de rareté artificielle avant de cliquer sous adrénaline.",
    "step1Title": "Pause FOMO Airdrops & Préventes Crypto",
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
    "title": "Пауза FOMO эйрдропов и пресейлов | DopaBrain",
    "metaDesc": "Остановите искусственную спешку до поспешного клика или подключения.",
    "heroTitle": "Пауза FOMO эйрдропов и пресейлов",
    "heroLead": "Остановите искусственную спешку до поспешного клика или подключения.",
    "step1Title": "Пауза FOMO эйрдропов и пресейлов",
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
    "title": "क्रिप्टो एयरड्रॉप व प्रीसेल FOMO पॉज़ | DopaBrain",
    "metaDesc": "जल्दबाज़ी के दबाव को 5 मिनट रोकें और शांत जांच करें।",
    "heroTitle": "क्रिप्टो एयरड्रॉप व प्रीसेल FOMO पॉज़",
    "heroLead": "जल्दबाज़ी के दबाव को 5 मिनट रोकें और शांत जांच करें।",
    "step1Title": "क्रिप्टो एयरड्रॉप व प्रीसेल FOMO पॉज़",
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
    "title": "Jeda FOMO Airdrop & Presale Kripto | DopaBrain",
    "metaDesc": "Redakan kepanikan hitung mundur palsu sebelum mengambil tindakan tergesa-gesa.",
    "heroTitle": "Jeda FOMO Airdrop & Presale Kripto",
    "heroLead": "Redakan kepanikan hitung mundur palsu sebelum mengambil tindakan tergesa-gesa.",
    "step1Title": "Jeda FOMO Airdrop & Presale Kripto",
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
    "title": "Kripto Airdrop ve Ön Satış FOMO Molası | DopaBrain",
    "metaDesc": "Yapay aciliyet baskısını 5 dakika durdurup sakin güvenlik kontrolü yapın.",
    "heroTitle": "Kripto Airdrop ve Ön Satış FOMO Molası",
    "heroLead": "Yapay aciliyet baskısını 5 dakika durdurup sakin güvenlik kontrolü yapın.",
    "step1Title": "Kripto Airdrop ve Ön Satış FOMO Molası",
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
      window.gtag('event', "airdrop_fomo_pause_complete", { tool_slug: "crypto-airdrop-scam-fomo-pause", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/crypto-airdrop-scam-fomo-pause.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "crypto-airdrop-scam-fomo-pause", filename: "dopabrain-crypto-airdrop-scam-fomo-pause-card.png",
        badge: "BEHAVIORAL SECURITY PSYCHOLOGY • AIRDROP & PRESALE FOMO PAUSE", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#f59e0b", accent2: "#ef4444"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();