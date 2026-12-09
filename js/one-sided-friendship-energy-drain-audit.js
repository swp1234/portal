/* One-Sided Friendship & Emotional-Dumping Drain Audit — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_onesided_friend_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "crisis_only_contact",
      "en": "Crisis-Only Contact — Hearing from them mainly when they need venting, favors, or validation",
      "ko": "필요할 때만 연락 — 하소연·부탁·위로가 필요할 때만 먼저 연락이 옴",
      "zh": "有事才找 — 几乎只在倒苦水、求助或求夸奖时才想起联系你",
      "ja": "困った時だけ連絡 — 愚痴・頼みごと・承認が必要な時だけ連絡が来る",
      "es": "Contacto solo en crisis — Aparecer principalmente cuando necesita desahogo, favores o validación",
      "pt": "Contato só na crise — Aparecer principalmente quando precisa desabafar, pedir favor ou validação",
      "de": "Nur-bei-Krise-Kontakt — Meldet sich fast nur zum Dampfablassen oder für Gefallen",
      "fr": "Contact uniquement en crise — Ne donne signe de vie que pour se plaindre ou demander un service"
    },
    {
      "id": "never_asks_back",
      "en": "Zero Curious Questions — Talking for 45 minutes without once asking how your week went",
      "ko": "되묻지 않는 대화 — 자기 이야기를 45분 쏟아내며 내 안부는 한 번도 묻지 않음",
      "zh": "从不反问近况 — 倾诉 45 分钟却连一句“你最近怎么样”都不问",
      "ja": "聞き返しゼロ — 自分の話を45分続けてこちらの近況を一度も尋ねない",
      "es": "Cero preguntas genuinas — Hablar 45 minutos sin preguntar ni una vez cómo te fue en la semana",
      "pt": "Zero perguntas de volta — Falar por 45 minutos sem perguntar uma vez como foi a sua semana",
      "de": "Keine Gegenfragen — 45 Minuten Monolog ohne einmal nach deiner Woche zu fragen",
      "fr": "Zéro question en retour — Parler 45 minutes sans jamais demander comment vous allez"
    },
    {
      "id": "post_hangout_fatigue",
      "en": "Post-Meetup Hangover — Feeling noticeably heavier and drained instead of refreshed afterward",
      "ko": "만남 후 방전 — 만나고 나면 즐겁기보다 에너지가 바닥나고 머리가 무거움",
      "zh": "见面后精力掏空 — 每次聚完不是开心放松，而是格外疲惫发沉",
      "ja": "会った後の強い疲労 — 楽しさより重だるさと電池切れ感が残る",
      "es": "Resaca tras verse — Quedarte notablemente pesado y agotado en vez de renovado al despedirse",
      "pt": "Ressaca pós-encontro — Voltar visivelmente pesado e drenado em vez de recarregado",
      "de": "Treffen-Kater — Danach deutlich erschöpfter statt erfrischt nach Hause gehen",
      "fr": "Épuisement après rencontre — Rentrer vidé plutôt que ressourcé après chaque échange"
    },
    {
      "id": "initiation_burden",
      "en": "90% Initiation Load — If you stop texting first, weeks pass with total silence",
      "ko": "먼저 연락 전담 — 내가 먼저 안부를 끊으면 몇 주씩 연락이 뚝 끊김",
      "zh": "单向维系负担 — 只要你停止主动发起，几周都不会有任何消息",
      "ja": "こちらからの連絡依存 — 自分から送るのをやめると何週間も音沙汰がない",
      "es": "90% de la iniciativa — Si dejas de escribir primero, pasan semanas de silencio total",
      "pt": "90% da iniciativa — Se você parar de chamar primeiro, passam semanas de silêncio total",
      "de": "90 % Initiativ-Last — Wenn du nicht zuerst schreibst, herrscht wochenlang Stille",
      "fr": "90 % d’initiative — Si vous cessez d’écrire en premier, c’est le silence total"
    },
    {
      "id": "guilt_stepping_back",
      "en": "Rescue Guilt — Feeling guilty for matching their actual investment level",
      "ko": "거리두기 죄책감 — 상대만큼만 에너지를 쓰려 해도 괜히 미안하고 불안함",
      "zh": "降频内疚感 — 哪怕只是按对方同等投入去回应，也会莫名觉得愧疚",
      "ja": "距離調整への罪悪感 — 相手と同等の温度感に合わせるだけで悪い気がしてしまう",
      "es": "Culpa al igualar nivel — Sentir culpa solo por corresponder a su nivel real de inversión",
      "pt": "Culpa ao recuar — Sentir culpa só por espelhar o nível real de entrega da outra pessoa",
      "de": "Abstand-Schuld — Schlechtes Gewissen, nur noch so viel zu investieren wie zurückkommt",
      "fr": "Culpabilité du recul — Vous sentir coupable de simplement aligner votre effort sur le leur"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Severe One-Way Drain — Shift From Inner Circle to Polite Low-Bandwidth Tier",
      "enD": "Healthy adult friendships are mutual—not unpaid therapy contracts. You do not need a dramatic breakup speech; simply match energy calmly and save your deepest care for reciprocal people.",
      "enS": "\"I care about you and hope things smooth out. I’m pretty low-bandwidth this week, so I only have 10 minutes to chat—let’s catch up lighter next month.\"",
      "enL": [
        "Stop being the 100% initiator for 30 days and observe what happens neutrally.",
        "Set a clear time cap before heavy venting calls (\"I have 15 minutes before dinner\").",
        "Reinvest that freed evening into 1 friend who genuinely asks about your life."
      ],
      "koT": "심한 일방적 소모 — 핵심 친밀권에서 정중한 저에너지 구간으로 옮기세요",
      "koD": "성인의 건강한 우정은 무급 상담 계약이 아니라 상호 온기입니다. 극적인 절교 선언 없이도 내 연락 빈도와 에너지 투입을 차분히 조절하면 평온이 돌아옵니다.",
      "koS": "\"힘든 일 잘 풀리길 바래. 나도 이번 주엔 개인 에너지가 많이 부족해서 10분 정도만 짧게 들을 수 있어—다음에 서로 여유로울 때 가볍게 보자.\"",
      "koL": [
        "30일간 먼저 연락하는 역할을 잠시 내려놓고 상대의 자연스러운 반응을 관찰하세요.",
        "무거운 하소연 통화 전 시작부터 시간 상한(\"15분 뒤 약속 있어\")을 분명히 두세요.",
        "아낀 저녁 시간을 내 안부를 진심으로 물어 주는 친구 1명에게 쓰세요."
      ],
      "zhT": "严重单向消耗 — 温和把关系从核心圈移至低耗能外圈",
      "zhD": "健康的成年人友谊是双向滋养，而非免费情绪客服。无需激烈摊牌，只需平静降低投入频率，把深层心力留给真正珍惜你的人。",
      "zhS": "“希望你的事顺利解决。我这周精力也比较见底，现在只有 10 分钟能聊——等下个月大家都轻松些再聚。”",
      "zhL": [
        "30 天内暂停单方面主动发起，中性观察关系的真实弹性。",
        "接听重度倾诉前先明确时长上限（“我 15 分钟后还有事”）。",
        "把省下的夜晚留给 1 位真心关心你近况的朋友。"
      ],
      "jaT": "強い一方的消耗 — 親密圏から穏やかな低エネルギー枠へ移動させる",
      "jaD": "大人の健やかな友情は無償カウンセリングではなく相互の温かさです。劇的な絶交は不要——連絡頻度と傾聴時間を静かに調整しましょう。",
      "jaS": "「うまく落ち着くといいね。私も今週かなり余裕が少なくて10分だけしか話せないんだ——また来月お互い余裕がある時に軽く話そう。」",
      "jaL": [
        "30日間こちらからの発信を休み、相手の自然な動きを静かに観察する。",
        "重い愚痴通話の前に「15分だけ話せるよ」と時間上限を先に伝える。",
        "空いた時間を自分の近況を気にかけてくれる友人1人へ充てる。"
      ],
      "esT": "Drenaje unilateral severo — Pasa de círculo íntimo a trato cordial de bajo consumo",
      "esD": "Las amistades adultas sanas son mutuas, no contratos gratuitos de terapia. No hace falta una escena dramática: basta empatar energía con calma y guardar tu cuidado para vínculos recíprocos.",
      "esS": "\"Te aprecio y espero que todo mejore. Esta semana ando con poca batería, así que solo tengo 10 minutos para charlar; nos vemos con más calma el próximo mes.\"",
      "esL": [
        "Deja de ser quien inicia el 100% durante 30 días y observa con neutralidad qué ocurre.",
        "Pon un tope de tiempo claro antes de llamadas densas (\"tengo 15 min antes de cenar\").",
        "Reinvierte esa tarde libre en 1 amistad que sí pregunta de verdad por tu vida."
      ],
      "ptT": "Dreno unilateral severo — Mude do círculo íntimo para faixa cordial de baixo desgaste",
      "ptD": "Amizades adultas saudáveis são mútuas — não contratos gratuitos de terapia. Não precisa discurso dramático; basta espelhar energia com calma e guardar cuidado para quem retribui.",
      "ptS": "\"Gosto de você e espero que tudo se ajeite. Estou com pouca bateria esta semana, então tenho só 10 minutos para falar — a gente se vê mais leve mês que vem.\"",
      "ptL": [
        "Pare de iniciar 100% dos contatos por 30 dias e observe com neutralidade.",
        "Defina um tempo máximo antes de ligações pesadas (\"tenho 15 min antes do jantar\").",
        "Reinvista essa noite livre em 1 amizade que pergunta genuinamente pela sua vida."
      ],
      "deT": "Starker einseitiger Drain — Vom inneren Kreis in die ruhige Distanzstufe wechseln",
      "deD": "Gesunde Freundschaften sind gegenseitig, kein unbezahlter Krisendienst. Ohne großes Drama einfach Energie spiegeln und Tiefe für verlässliche Menschen sparen.",
      "deS": "„Ich hoffe, das klärt sich gut für dich. Meine Akkus sind diese Woche recht leer, ich habe gerade nur 10 Minuten – lass uns nächsten Monat entspannt quatschen.“",
      "deL": [
        "30 Tage nicht mehr allein initiieren und neutral beobachten.",
        "Vor schweren Anrufen direkt ein Zeitlimit nennen („Ich habe 15 Minuten“).",
        "Die freie Zeit in eine Person investieren, die wirklich nach dir fragt."
      ],
      "frT": "Drainage unilatéral fort — Déplacez ce lien vers un cercle plus léger",
      "frD": "Une amitié saine est réciproque, pas une permanence gratuite. Sans drame, ajustez calmement votre disponibilité et gardez votre énergie pour les liens mutuels.",
      "frS": "« J’espère que ça va s’arranger pour toi. Ma batterie est basse cette semaine, j’ai juste 10 minutes là — on se retrouve plus légèrement le mois prochain. »",
      "frL": [
        "Cessez d’initier seul pendant 30 jours et observez calmement.",
        "Fixez d’emblée une limite de temps avant un appel lourd (« j’ai 15 minutes »).",
        "Offrez ce temps libéré à un ami qui prend vraiment de vos nouvelles."
      ]
    },
    "mid": {
      "enT": "Tilted Balance — Add Gentle Time Caps & Voice Your Own News Too",
      "enD": "Some friends are simply unaware they are monopolizing airtime until you gently claim space.",
      "enS": "\"I’d love to hear how that goes—and I’d also love 5 minutes to share something big happening on my side.\"",
      "enL": [
        "Share one real update about your life early in the meetup.",
        "Keep calls to a comfortable 20–30 min length.",
        "Notice if they show genuine warmth when you speak."
      ],
      "koT": "기울어진 균형 — 대화 시간 상한을 두고 내 이야기도 먼저 꺼내 보세요",
      "koD": "악의가 아니라 습관적으로 자기 이야기만 하는 친구도 많습니다. 부드럽게 내 몫의 대화 공간을 챙겨 보세요.",
      "koS": "\"그 일 잘 되길 바래—나도 오늘 내 쪽에 있었던 큰 이야기 5분만 나누고 싶어!\"",
      "koL": [
        "만남 초반에 내 최근 근황 1가지를 먼저 자연스럽게 꺼내 보세요.",
        "통화는 내가 편안한 20~30분 선에서 마무리하세요.",
        "내가 말할 때 진심으로 귀 기울이는지 관찰하세요."
      ],
      "zhT": "轻度失衡 — 加上温和时长边界，也坦然分享你的近况",
      "zhD": "有些朋友并非恶意，只是没察觉自己占满了话题。温和地分享你的近况往往就能拉回平衡。",
      "zhS": "“祝你那边顺利——我也想花 5 分钟跟你分享一件我最近挺重要的小事。”",
      "zhL": [
        "见面开头就先自然分享 1 件你的近况。",
        "把通话控制在舒适的 20–30 分钟内。",
        "观察你开口时对方是否真心专注倾听。"
      ],
      "jaT": "やや偏ったバランス — 時間上限を置き自分の話もシェアしてみる",
      "jaD": "悪気なく話しすぎているだけの友人も多いものです。穏やかに自分の話も出してみましょう。",
      "jaS": "「その件うまくいくといいね！実は私の方でも大きな話があって5分聞いてもらえる？」",
      "jaL": [
        "会話の序盤で自分の近況を1つ自然に出してみる。",
        "通話は心地よい20〜30分で切り上げる。",
        "自分が話す時に相手が誠実に聴いてくれるか観察する。"
      ],
      "esT": "Balanza inclinada — Pon límites de tiempo suaves y comparte también tus noticias",
      "esD": "Algunas amistades ni notan que monopolizan el tiempo hasta que reclamas espacio con amabilidad.",
      "esS": "\"Me encantará saber cómo va eso; y también me encantaría 5 minutos para contarte algo grande de mi lado.\"",
      "esL": [
        "Comparte una novedad real de tu vida al inicio del encuentro.",
        "Mantén las llamadas en unos cómodos 20–30 minutos.",
        "Observa si muestra calidez genuina cuando hablas tú."
      ],
      "ptT": "Balança inclinada — Coloque limites gentis de tempo e traga suas notícias também",
      "ptD": "Algumas pessoas nem percebem que monopolizam a conversa até você ocupar espaço com delicadeza.",
      "ptS": "\"Quero saber como isso vai ser — e também queria 5 minutos para contar uma novidade grande do meu lado.\"",
      "ptL": [
        "Compartilhe uma atualização real sua logo no começo do encontro.",
        "Mantenha ligações num limite confortável de 20–30 minutos.",
        "Note se há interesse genuíno quando você fala."
      ],
      "deT": "Schiefe Balance — Sanfte Zeitlimits setzen & Eigenes einbringen",
      "deD": "Manche Freunde merken gar nicht, dass sie den Raum füllen, bis du sanft deinen Platz einnimmst.",
      "deS": "„Ich drück die Daumen dafür – und ich würde dir gern auch kurz 5 Minuten von meinem Thema erzählen.“",
      "deL": [
        "Früh im Treffen ein eigenes Update teilen.",
        "Telefonate auf angenehme 20–30 Minuten begrenzen.",
        "Achten, ob echtes Interesse zurückkommt, wenn du sprichst."
      ],
      "frT": "Équilibre penché — Posez une limite douce et partagez aussi votre actualité",
      "frD": "Certains amis ne réalisent pas qu’ils monopolisent la parole tant que vous ne reprenez pas doucement votre place.",
      "frS": "« Je croise les doigts pour toi — et j’aimerais aussi prendre 5 minutes pour te raconter un sujet important de mon côté. »",
      "frL": [
        "Partagez une nouvelle personnelle dès le début de la rencontre.",
        "Limitez les appels à 20–30 minutes confortables.",
        "Observez si l’autre vous écoute avec vraie chaleur."
      ]
    },
    "high": {
      "enT": "Mutual Reciprocal Friendship — Energizing & Balanced",
      "enD": "Both people listen, initiate, and show up—this is the exact kind of friendship worth investing in.",
      "enS": "\"I’m really grateful for how easy and mutual our friendship feels.\"",
      "enL": [
        "Tell them openly what you appreciate about them.",
        "Keep regular low-pressure catch-ups on the calendar.",
        "Protect your time for high-trust relationships like this."
      ],
      "koT": "건강한 상호 우정 — 서로 에너지를 채워 주는 균형 잡힌 관계",
      "koD": "서로 묻고 듣고 챙겨 주는 귀한 상호 관계입니다. 이런 인연에 시간을 아낌없이 투자하세요.",
      "koS": "\"서로 편안하게 주고받을 수 있는 우리 우정이 참 고마워.\"",
      "koL": [
        "고마운 점을 가볍게 말로 전해 보세요.",
        "부담 없는 정기 안부 만남을 이어가세요.",
        "신뢰가 높은 이런 관계에 에너지를 우선 배정하세요."
      ],
      "zhT": "双向滋养友谊 — 轻松互惠、彼此充能",
      "zhD": "双方都会倾听、主动与彼此托举——这正是值得深耕的宝贵情谊。",
      "zhS": "“很珍惜我们这段轻松又彼此惦记的友谊。”",
      "zhL": [
        "大方告诉对方你很欣赏这份友谊。",
        "保持轻松不费力的定期小聚。",
        "把宝贵时间优先留给这样高信任的挚友。"
      ],
      "jaT": "健やかな相互友情 — 互いに元気をもらえるバランス",
      "jaD": "互いに聴き合い気遣える貴重な関係です。こうしたご縁を大切に育てましょう。",
      "jaS": "「お互い自然体で支え合える関係に本当に感謝してるよ。」",
      "jaL": [
        "感謝の気持ちをさらっと言葉にして伝える。",
        "気負わない定期的な近況報告を続ける。",
        "信頼できるこうした関係へ時間を優先配分する。"
      ],
      "esT": "Amistad mutua y recíproca — Energizante y equilibrada",
      "esD": "Ambos escuchan, proponen y acompañan; justo el tipo de vínculo que merece tu tiempo.",
      "esS": "\"Agradezco mucho lo fácil y recíproca que se siente nuestra amistad.\"",
      "esL": [
        "Dile abiertamente qué valoras de su amistad.",
        "Mantén en calendario encuentros ligeros sin presión.",
        "Protege tu tiempo para relaciones de alta confianza como esta."
      ],
      "ptT": "Amizade mútua e recíproca — Energizante e equilibrada",
      "ptD": "Ambos escutam, chamam e estão presentes — exatamente o tipo de laço que vale o investimento.",
      "ptS": "\"Sou muito grato pela leveza e reciprocidade da nossa amizade.\"",
      "ptL": [
        "Diga abertamente o que admira na pessoa.",
        "Mantenha encontros leves e regulares na agenda.",
        "Proteja seu tempo para vínculos de alta confiança assim."
      ],
      "deT": "Gegenseitige Freundschaft — Stärkend & ausgeglichen",
      "deD": "Beide hören zu, melden sich und sind da – genau solche Freundschaften verdienen deine Zeit.",
      "deS": "„Ich bin echt dankbar dafür, wie leicht und gegenseitig unsere Freundschaft ist.“",
      "deL": [
        "Offen sagen, was du an der Freundschaft schätzt.",
        "Lockere regelmäßige Treffen pflegen.",
        "Deine Zeit bevorzugt für solche starken Bindungen nutzen."
      ],
      "frT": "Amitié réciproque — Ressourçante et équilibrée",
      "frD": "Chacun écoute, propose et répond présent : un lien précieux à cultiver.",
      "frS": "« Je suis vraiment reconnaissant(e) de la simplicité et de la réciprocité de notre amitié. »",
      "frL": [
        "Dites ouvertement ce que vous appréciez dans ce lien.",
        "Gardez des rendez-vous simples et réguliers.",
        "Réservez en priorité votre temps à ces amitiés solides."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "One-Sided Friendship & Emotional-Dumping Drain Audit | DopaBrain",
    "metaDesc": "Always the listener, planner, and crisis hotline while they disappear whenever you need support? Audit reciprocity objectively and set calm energy boundaries locally.",
    "kicker": "RELATIONSHIP ENERGY PSYCHOLOGY • ONE-SIDED FRIENDSHIP AUDIT",
    "heroTitle": "One-Sided Friendship & Emotional-Dumping Drain Audit",
    "heroLead": "Always the listener, planner, and crisis hotline while they disappear whenever you need support? Audit reciprocity objectively and set calm energy boundaries locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK RECIPROCITY VS. ONE-WAY DRAIN (1 = MUTUAL, 5 = ONE-SIDED)",
    "step1Title": "How imbalanced has the emotional give-and-take become in this friendship?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Audit Balance & Get Gentle Boundary",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Are draining relationships burning through your battery?",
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
    "title": "일방적 인간관계·감정 소모 점검기 | DopaBrain",
    "metaDesc": "항상 먼저 연락하고 하소연만 들어주다 방전되는 일방적 관계의 균형을 진단하고 부드러운 거리두기 문장을 만듭니다.",
    "kicker": "관계 에너지 심리 · 일방적 인간관계·감정 쓰레기통 패턴 점검 & 거리두기 문장",
    "heroTitle": "일방적 인간관계·감정 소모 점검기",
    "heroLead": "항상 먼저 연락하고 하소연만 들어주다 방전되는 일방적 관계의 균형을 진단하고 부드러운 거리두기 문장을 만듭니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 상호 균형 vs 일방적 소모 점검 (1 = 상호적, 5 = 일방적)",
    "step1Title": "이 관계에서 경청·배려·약속의 무게추가 얼마나 한쪽으로 기울어져 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "관계 균형 진단 & 건강한 경계 문장 받기",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "일방적 인간관계와 감정 쓰레기통 역할에 지쳐 있나요?",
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
    "title": "单向友谊与情绪垃圾桶耗能审计 | DopaBrain",
    "metaDesc": "永远是你在倾听救场，轮到你需要支持时对方却消失？客观评估互惠度并生成温和边界。",
    "heroTitle": "单向友谊与情绪垃圾桶耗能审计",
    "heroLead": "永远是你在倾听救场，轮到你需要支持时对方却消失？客观评估互惠度并生成温和边界。",
    "step1Title": "单向友谊与情绪垃圾桶耗能审计",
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
    "title": "一方的な友人関係・感情消耗バランス診断 | DopaBrain",
    "metaDesc": "いつも聞き役や相談窓口ばかりで疲弊していませんか？相互バランスを客観視し穏やかな距離の取り方を設計します。",
    "heroTitle": "一方的な友人関係・感情消耗バランス診断",
    "heroLead": "いつも聞き役や相談窓口ばかりで疲弊していませんか？相互バランスを客観視し穏やかな距離の取り方を設計します。",
    "step1Title": "一方的な友人関係・感情消耗バランス診断",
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
    "title": "Auditoría de Amistad Unilateral y Desgaste Emocional | DopaBrain",
    "metaDesc": "Evalúa la reciprocidad real y define límites serenos para proteger tu energía.",
    "heroTitle": "Auditoría de Amistad Unilateral y Desgaste Emocional",
    "heroLead": "Evalúa la reciprocidad real y define límites serenos para proteger tu energía.",
    "step1Title": "Auditoría de Amistad Unilateral y Desgaste Emocional",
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
    "title": "Auditoria de Amizade Unilateral e Dreno Emocional | DopaBrain",
    "metaDesc": "Avalie a reciprocidade real e crie limites calmos para proteger sua bateria.",
    "heroTitle": "Auditoria de Amizade Unilateral e Dreno Emocional",
    "heroLead": "Avalie a reciprocidade real e crie limites calmos para proteger sua bateria.",
    "step1Title": "Auditoria de Amizade Unilateral e Dreno Emocional",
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
    "title": "Einseitige-Freundschaft- & Energie-Audit | DopaBrain",
    "metaDesc": "Prüfe echte Gegenseitigkeit objektiv und setze ruhige Grenzen gegen Dauer-Auslaugen.",
    "heroTitle": "Einseitige-Freundschaft- & Energie-Audit",
    "heroLead": "Prüfe echte Gegenseitigkeit objektiv und setze ruhige Grenzen gegen Dauer-Auslaugen.",
    "step1Title": "Einseitige-Freundschaft- & Energie-Audit",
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
    "title": "Audit Amitié à Sens Unique & Drainage Émotionnel | DopaBrain",
    "metaDesc": "Évaluez la réciprocité réelle et posez des limites sereines pour protéger votre énergie.",
    "heroTitle": "Audit Amitié à Sens Unique & Drainage Émotionnel",
    "heroLead": "Évaluez la réciprocité réelle et posez des limites sereines pour protéger votre énergie.",
    "step1Title": "Audit Amitié à Sens Unique & Drainage Émotionnel",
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
    "title": "Аудит односторонней дружбы и утечки энергии | DopaBrain",
    "metaDesc": "Оцените взаимность объективно и выстройте мягкие личные границы.",
    "heroTitle": "Аудит односторонней дружбы и утечки энергии",
    "heroLead": "Оцените взаимность объективно и выстройте мягкие личные границы.",
    "step1Title": "Аудит односторонней дружбы и утечки энергии",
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
    "title": "एकतरफ़ा दोस्ती व एनर्जी-ड्रेन ऑडिट | DopaBrain",
    "metaDesc": "सच्चे आपसी संतुलन को जांचें और शांत ऊर्जा सीमा तय करें।",
    "heroTitle": "एकतरफ़ा दोस्ती व एनर्जी-ड्रेन ऑडिट",
    "heroLead": "सच्चे आपसी संतुलन को जांचें और शांत ऊर्जा सीमा तय करें।",
    "step1Title": "एकतरफ़ा दोस्ती व एनर्जी-ड्रेन ऑडिट",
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
    "title": "Audit Pertemanan Satu Arah & Kuras Energi | DopaBrain",
    "metaDesc": "Ukur keseimbangan timbal balik secara objektif dan susun batas energi yang tenang.",
    "heroTitle": "Audit Pertemanan Satu Arah & Kuras Energi",
    "heroLead": "Ukur keseimbangan timbal balik secara objektif dan susun batas energi yang tenang.",
    "step1Title": "Audit Pertemanan Satu Arah & Kuras Energi",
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
    "title": "Tek Taraflı Arkadaşlık ve Enerji Tüketimi Denetimi | DopaBrain",
    "metaDesc": "Karşılıklılığı objektif ölçün ve duygusal yük sınırınızı sakinleştirin.",
    "heroTitle": "Tek Taraflı Arkadaşlık ve Enerji Tüketimi Denetimi",
    "heroLead": "Karşılıklılığı objektif ölçün ve duygusal yük sınırınızı sakinleştirin.",
    "step1Title": "Tek Taraflı Arkadaşlık ve Enerji Tüketimi Denetimi",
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
      window.gtag('event', "onesided_friendship_complete", { tool_slug: "one-sided-friendship-energy-drain-audit", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/one-sided-friendship-energy-drain-audit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "one-sided-friendship-energy-drain-audit", filename: "dopabrain-one-sided-friendship-energy-drain-audit-card.png",
        badge: "RELATIONSHIP ENERGY PSYCHOLOGY • ONE-SIDED FRIENDSHIP AUDIT", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#a855f7", accent2: "#0ea5e9"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();