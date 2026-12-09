/* Burnout Rage-Quit & Angry Message Cooldown Lock — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_ragequit_lock_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "draft_heat",
      "en": "Draft Heat — Your unsent message contains sarcasm, all-caps energy, or permanent bridge-burning lines",
      "ko": "초안 과열 — 작성 중인 메시지에 비꼬기·감정 폭발·돌이킬 수 없는 표현이 담김",
      "zh": "草稿过热 — 未发出的消息里满是讽刺、情绪宣泄或彻底撕破脸的措辞",
      "ja": "下書きの過熱 — 皮肉や感情的な強い言葉、修復不能な表現が入っている",
      "es": "Calor del borrador — Tu mensaje sin enviar lleva sarcasmo, mayúsculas o frases que queman puentes",
      "pt": "Calor no rascunho — Sua mensagem não enviada tem sarcasmo, caixa alta ou cortes definitivos de pontes",
      "de": "Entwurfs-Hitze — Die Nachricht enthält Sarkasmus oder endgültige Brücken-Abbrüche",
      "fr": "Surchauffe du brouillon — Votre message contient sarcasme ou rupture irréversible"
    },
    {
      "id": "exit_leverage_missing",
      "en": "Missing Exit Runway — Thinking about quitting today without checking savings, references, or next steps",
      "ko": "퇴로 미점검 — 생활비·이직 준비·실업 조건도 살피지 않은 채 오늘 당장 던지려 함",
      "zh": "退路未核对 — 没盘点储蓄、背调和下一步方案就想今天直接甩手走人",
      "ja": "出口準備不足 — 貯蓄や次の選択肢を確認せず今日勢いで辞めようとしている",
      "es": "Falta de pista de salida — Pensar en renunciar hoy sin revisar ahorros, referencias ni próximos pasos",
      "pt": "Sem pista de saída — Pensar em pedir demissão hoje sem checar reservas, referências ou próximos passos",
      "de": "Fehlende Absicherung — Kündigen wollen ohne Rücklagen, Zeugnis oder Plan B geprüft zu haben",
      "fr": "Filet absent — Vouloir démissionner sur le champ sans vérifier épargne ni plan B"
    },
    {
      "id": "physical_boiling",
      "en": "Somatic Heat — Fast heartbeat, hot face, or clenched jaw right after a disrespectful message",
      "ko": "신체 발열 반응 — 무례한 말 직후 심박 상승·얼굴 화끈거림·턱 힘 들어감",
      "zh": "躯体沸腾 — 遭遇冒犯后心跳加速、脸颊发烫、牙关紧咬",
      "ja": "身体のヒートアップ — 無礼な言動の直後に心拍上昇・顔のほてり・噛みしめがある",
      "es": "Calor somático — Pulso acelerado, cara caliente o mandíbula apretada tras un mensaje irrespetuoso",
      "pt": "Fervura física — Coração disparado, rosto quente ou maxilar travado após mensagem desrespeitosa",
      "de": "Körperliche Hitze — Herzrasen, heißes Gesicht oder zusammengepresster Kiefer",
      "fr": "Montée somatique — Cœur rapide, visage chaud ou mâchoire serrée après une remarque"
    },
    {
      "id": "screenshot_permanence",
      "en": "Permanent Written Record — Forgetting that heated Slack/email text can be forwarded out of context forever",
      "ko": "영구 기록 망각 — 홧김에 보낸 메일·메신저가 맥락 없이 영구 캡처·공유될 수 있음을 놓침",
      "zh": "忽略永久留痕 — 忘记气头上的文字会被截屏转发，脱离语境长期留存",
      "ja": "永久記録の失念 — 怒りのチャットやメールが文脈抜きで転送され続けるリスクを忘れている",
      "es": "Registro escrito permanente — Olvidar que un texto airado por Slack/email puede reenviarse sin contexto",
      "pt": "Registro escrito permanente — Esquecer que um texto quente no Slack/e-mail pode ser encaminhado para sempre",
      "de": "Dauerhafte Spur — Vergessen, dass hitzige Mails kontextlos weitergeleitet werden können",
      "fr": "Trace écrite permanente — Oublier qu’un e-mail impulsif peut être transféré hors contexte"
    },
    {
      "id": "chronic_exhaustion",
      "en": "Burnout Amplifier — Skipping breaks and sleep this week made today’s annoyance feel 3× heavier",
      "ko": "번아웃 증폭 — 이번 주 누적된 수면 부족과 피로가 오늘의 짜증을 3배로 키움",
      "zh": "倦怠放大器 — 本周长期缺觉过劳让今天的委屈感觉重了三倍",
      "ja": "燃え尽き増幅 — 今週の睡眠不足と疲労が今日の不満を3倍重く見せている",
      "es": "Amplificador de agotamiento — Saltarte pausas y descanso esta semana hace que la molestia pese 3x más",
      "pt": "Amplificador do burnout — Pular pausas e sono esta semana deixou o atrito de hoje 3× mais pesado",
      "de": "Burnout-Verstärker — Schlafmangel dieser Woche lässt den Ärger dreimal größer wirken",
      "fr": "Amplificateur burn-out — L’épuisement de la semaine triple l’intensité de la contrariété"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Red-Zone Adrenaline — Do NOT Hit Send; Park the Draft for 24 Hours",
      "enD": "Quitting or clashing in an adrenaline spike hands all strategic leverage to the other side. Saving your raw draft privately and answering calmly tomorrow protects both your reputation and your options.",
      "enS": "\"Thanks for flagging this. I want to review the details carefully and will follow up with a clear response tomorrow morning.\"",
      "enL": [
        "Move the angry draft into a local offline note (clear the recipient line immediately!).",
        "Run the 10-minute cool-off timer above and step away from your keyboard.",
        "If leaving truly makes sense tomorrow, plan a strategic exit on YOUR terms—not out of panic."
      ],
      "koT": "분노 레드존 — 지금 절대 전송하지 말고 초안을 24시간 임시보관하세요",
      "koD": "아드레날린이 치솟은 상태에서 분노 메일을 보내거나 충동 퇴사하면 협상 주도권과 명분을 모두 상대에게 넘겨주게 됩니다. 초안은 나만 보는 메모장에 옮겨 두고 내일 차분히 대응하세요.",
      "koS": "\"공유해 주신 내용 확인했습니다. 세부 사항을 차분히 검토한 뒤 내일 오전 중 명확히 회신드리겠습니다.\"",
      "koL": [
        "분노 초안을 받는사람 칸에서 지워 오프라인 메모장으로 즉시 옮기세요.",
        "위 10분 쿨다운 타이머를 켜고 키보드에서 손을 떼고 산책하세요.",
        "내일 봐도 퇴사가 맞다면 홧김이 아니라 내 조건과 퇴로를 챙기는 전략적 퇴사를 설계하세요."
      ],
      "zhT": "愤怒红区 — 绝不点击发送，把草稿存进草稿箱冷静 24 小时",
      "zhD": "在肾上腺素飙升时发飙或裸辞，等于把所有筹码拱手让人。把怒气文字挪到私人备忘录，明天冷静出牌才能同时保住口碑与退路。",
      "zhS": "“收到您提到的情况。我希望仔细核对细节后再作准确回复，明天上午给您明确答复。”",
      "zhL": [
        "立即清空收件人，把情绪草稿移到本地离线笔记里。",
        "启动上方 10 分钟冷静锁，离开键盘走动透气。",
        "如果明天依然决定离开，按对你最有利的条件体面规划离职。"
      ],
      "jaT": "怒りのレッドゾーン — 今は絶対送信せず、下書きを24時間寝かせる",
      "jaD": "怒りのピークで送信・退職すると交渉力も大義も相手に渡してしまいます。下書きを自分だけのメモへ移し、明日冷静に動くのが最大の戦略です。",
      "jaS": "「ご共有ありがとうございます。詳細をしっかり確認した上で、明日の午前中に明確にお返事いたします。」",
      "jaL": [
        "宛先を今すぐ消し、怒りの文章をローカルメモへ移す。",
        "上の10分タイマーを開始しキーボードから離れる。",
        "明日見ても辞めるべきなら、感情ではなく自分の条件を守る戦略的撤退を計画する。"
      ],
      "esT": "Adrenalina en zona roja — NO pulses Enviar; estaciona el borrador 24 horas",
      "esD": "Renunciar o chocar en pico de adrenalina entrega toda ventaja estratégica al otro lado. Guardar el texto crudo en privado y responder sereno mañana cuida tu reputación y tus opciones.",
      "esS": "\"Gracias por avisar. Quiero revisar los detalles con cuidado y mañana por la mañana te comparto una respuesta clara.\"",
      "esL": [
        "Pasa el borrador airado a una nota local sin conexión (¡borra de inmediato el destinatario!).",
        "Inicia arriba el temporizador de 10 minutos y apártate del teclado.",
        "Si mañana sigue teniendo sentido marcharte, planea una salida estratégica bajo TUS condiciones, no por pánico."
      ],
      "ptT": "Adrenalina na zona vermelha — NÃO clique em Enviar; estacione o rascunho por 24h",
      "ptD": "Pedir as contas ou bater boca no pico de adrenalina entrega toda vantagem estratégica ao outro lado. Salvar o desabafo no offline e responder calmo amanhã protege sua reputação e opções.",
      "ptS": "\"Obrigado por sinalizar. Quero revisar os detalhes com atenção e retorno com uma resposta clara amanhã de manhã.\"",
      "ptL": [
        "Mova o rascunho irritado para uma nota local offline (apague o destinatário agora!).",
        "Inicie o timer de 10 minutos acima e saia da frente do teclado.",
        "Se sair ainda fizer sentido amanhã, planeje uma saída estratégica nos SEUS termos, nunca no pânico."
      ],
      "deT": "Adrenalin-Rotbereich — NICHT senden; Entwurf 24 Stunden parken",
      "deD": "Im Adrenalinrausch zu kündigen oder zu eskalieren gibt dem Gegenüber jeden Hebel. Den Rohentwurf privat parken und morgen kühl antworten schützt Ruf und Optionen.",
      "deS": "„Danke für den Hinweis. Ich möchte die Details in Ruhe prüfen und melde mich morgen Vormittag klar zurück.“",
      "deL": [
        "Empfängerzeile sofort leeren und den Rohentwurf lokal parken.",
        "10-Minuten-Cooldown oben starten und von der Tastatur weggehen.",
        "Falls Kündigung morgen noch richtig erscheint, strategisch zu deinen Bedingungen planen."
      ],
      "frT": "Zone rouge adrénaline — N’envoyez RIEN ; laissez le brouillon reposer 24 heures",
      "frD": "Répondre ou démissionner sous le coup de la colère offre tout le levier à l’autre camp. Gardez le brouillon en privé et répondez à froid demain.",
      "frS": "« Merci pour ce retour. Je souhaite examiner les détails posément et vous répondrai clairement demain matin. »",
      "frL": [
        "Videz immédiatement le champ destinataire et déplacez le brouillon hors ligne.",
        "Lancez les 10 minutes ci-dessus et quittez le clavier.",
        "Si partir reste la bonne option demain, préparez une sortie stratégique à vos conditions."
      ]
    },
    "mid": {
      "enT": "High Friction — Switch From Defensive Emotion to Short Factual Bullet Points",
      "enD": "Short, factual, unemotional messages are nearly impossible to weaponize and show high executive composure.",
      "enS": "\"To keep us aligned on scope and timeline, here are the two realistic options for this week…\"",
      "enL": [
        "Cut your draft length in half and remove every adjective.",
        "Have a glass of water and re-read out loud once before sending.",
        "Document key agreements calmly in writing."
      ],
      "koT": "마찰 높음 — 감정적 반박 대신 짧은 사실 중심 불릿으로 바꾸세요",
      "koD": "짧고 사실에 기반한 담백한 메시지는 상대가 꼬투리 잡기 어렵고 프로페셔널한 평정심을 보여 줍니다.",
      "koS": "\"일정과 범위를 명확히 맞추기 위해 이번 주 가능한 현실적 대안 2가지를 정리해 드립니다.\"",
      "koL": [
        "초안 길이를 절반으로 줄이고 감정 형용사를 모두 삭제하세요.",
        "물 한 잔 마신 뒤 소리 내어 한 번 읽고 보내세요.",
        "핵심 합의 사항만 담백하게 기록으로 남기세요."
      ],
      "zhT": "职场摩擦偏高 — 用简短客观要点替代情绪化辩解",
      "zhD": "简短、客观、不带情绪的书面回应极难被曲解，反而彰显专业定力。",
      "zhS": "“为了对齐本周范围与排期，以下列出两个切实可行的推进方案……”",
      "zhL": [
        "把草稿删减一半，去掉所有情绪修饰词。",
        "喝口水轻声读一遍确认语气平和再发。",
        "冷静留存关键共识的书面记录。"
      ],
      "jaT": "摩擦やや高め — 感情的反論をやめ短い事実ベース箇条書きへ変換",
      "jaD": "短く事実に基づいた淡々とした返信は揚げ足を取られにくく、高いプロ意識を示します。",
      "jaS": "「範囲とスケジュールを揃えるため、今週対応可能な2つの現実案を整理します。」",
      "jaL": [
        "下書きを半分に削り、感情的な形容詞をすべて外す。",
        "水を飲んで一度声に出して読み返してから送る。",
        "重要な合意点だけ淡々と文書で残す。"
      ],
      "esT": "Alta fricción — Cambia de emoción defensiva a viñetas cortas y objetivas",
      "esD": "Los mensajes cortos, objetivos y sin emoción son casi imposibles de usar en tu contra y muestran gran temple ejecutivo.",
      "esS": "\"Para mantenernos alineados en alcance y plazos, aquí tienes las dos opciones realistas para esta semana…\"",
      "esL": [
        "Recorta tu borrador a la mitad y quita todos los adjetivos.",
        "Bebe agua y léelo en voz alta una vez antes de enviarlo.",
        "Documenta acuerdos clave por escrito con serenidad."
      ],
      "ptT": "Atrito alto — Troque emoção defensiva por tópicos curtos e factuais",
      "ptD": "Mensagens curtas, factuais e neutras são quase impossíveis de distorcer e mostram alta postura executiva.",
      "ptS": "\"Para mantermos alinhamento de escopo e prazo, seguem as duas opções realistas para esta semana…\"",
      "ptL": [
        "Corte seu rascunho pela metade e remova todo adjetivo.",
        "Tome água e leia em voz alta uma vez antes de enviar.",
        "Registre acordos importantes por escrito com serenidade."
      ],
      "deT": "Hohe Reibung — Von Emotion auf kurze sachliche Stichpunkte wechseln",
      "deD": "Kurze, sachliche Nachrichten lassen sich kaum angreifen und zeigen Souveränität.",
      "deS": "„Um Umfang und Zeitplan sauber abzustimmen, hier die zwei realistischen Optionen für diese Woche…“",
      "deL": [
        "Entwurf halbieren und alle emotionalen Adjektive streichen.",
        "Wasser trinken und einmal laut vorlesen vor dem Senden.",
        "Wichtige Absprachen sachlich schriftlich festhalten."
      ],
      "frT": "Forte friction — Passez de l’émotion à des faits courts et neutres",
      "frD": "Des messages courts, factuels et neutres sont inattaquables et montrent votre maîtrise.",
      "frS": "« Pour nous aligner sur le périmètre et les délais, voici les deux options réalistes cette semaine… »",
      "frL": [
        "Réduisez votre brouillon de moitié et retirez les adjectifs émotionnels.",
        "Buvez un verre d’eau et relisez à voix haute avant d’envoyer.",
        "Consignez calmement les accords clés par écrit."
      ]
    },
    "high": {
      "enT": "Strategic Composure — Protecting Reputation & Career Leverage",
      "enD": "You are responding from long-term self-respect rather than short-term irritation.",
      "enS": "\"Calm documentation and clear boundaries give me all the leverage.\"",
      "enL": [
        "End your workday on time tonight to replenish energy.",
        "Keep your resume/portfolio casually updated once a quarter.",
        "Protect your weekend recovery block."
      ],
      "koT": "전략적 평정심 — 평판과 커리어 주도권을 모두 지키는 상태",
      "koD": "순간의 짜증이 아닌 장기적 자기 존중과 전략적 시야에서 대응하고 있습니다.",
      "koS": "\"차분한 기록과 분명한 경계선이 나에게 가장 큰 주도권을 준다.\"",
      "koL": [
        "오늘 저녁은 정시에 업무를 닫고 에너지를 채우세요.",
        "분기마다 가볍게 이력서와 포트폴리오를 최신화해 여유를 확보하세요.",
        "주말 회복 시간을 확실히 지키세요."
      ],
      "zhT": "战略定力在线 — 兼顾口碑与职业主动权",
      "zhD": "你在用长远眼光而非一时气愤来做职业决策。",
      "zhS": "“冷静记录与清晰边界让我始终握有主动权。”",
      "zhL": [
        "今晚按时下班，及时补充精力。",
        "每季度轻松更新一次简历与作品集保持底气。",
        "守护好周末的完整恢复时间。"
      ],
      "jaT": "戦略的な冷静さ — 評価とキャリア主導権を守れています",
      "jaD": "目先の苛立ちではなく長期的な自己尊重と戦略で動けています。",
      "jaS": "「冷静な記録と明確な境界線が一番の主導権になる。」",
      "jaL": [
        "今夜は定時で仕事を閉じて体力を回復する。",
        "四半期に一度だけ職務経歴を軽く更新し余裕を保つ。",
        "週末の休息ブロックをしっかり守る。"
      ],
      "esT": "Temple estratégico — Protegiendo reputación y margen profesional",
      "esD": "Respondes desde el autorrespeto a largo plazo en vez del fastidio momentáneo.",
      "esS": "\"La documentación tranquila y límites claros me dan toda la palanca.\"",
      "esL": [
        "Termina tu jornada laboral a tu hora hoy para recargar energía.",
        "Mantén actualizado tu CV/portafolio una vez por trimestre sin prisa.",
        "Protege tu bloque de descanso de fin de semana."
      ],
      "ptT": "Compostura estratégica — Protegendo reputação e alavanca de carreira",
      "ptD": "Você responde a partir do autorrespeito de longo prazo em vez da irritação imediata.",
      "ptS": "\"Documentação calma e limites claros colocam toda a alavanca do meu lado.\"",
      "ptL": [
        "Encerre seu expediente no horário hoje para repor energia.",
        "Mantenha seu currículo/portfólio atualizado sem pressa uma vez por trimestre.",
        "Proteja seu descanso no fim de semana."
      ],
      "deT": "Strategische Gelassenheit — Ruf & Verhandlungsstärke geschützt",
      "deD": "Du handelst aus langfristiger Selbstachtung statt kurzfristigem Ärger.",
      "deS": "„Sachliche Dokumentation und klare Grenzen geben mir jede Stärke.“",
      "deL": [
        "Heute pünktlich Feierabend machen und auftanken.",
        "Lebenslauf entspannt einmal pro Quartal aktuell halten.",
        "Dein Erholungs-Wochenende schützen."
      ],
      "frT": "Maîtrise stratégique — Réputation et levier de carrière protégés",
      "frD": "Vous agissez par respect durable de vous-même plutôt que par irritation.",
      "frS": "« Des faits posés et des limites claires me donnent tout le levier. »",
      "frL": [
        "Terminez à l’heure ce soir pour recharger vos batteries.",
        "Gardez votre CV à jour une fois par trimestre sereinement.",
        "Protégez votre temps de récupération du week-end."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "Burnout Rage-Quit & Angry Message Cooldown Lock | DopaBrain",
    "metaDesc": "Typing a furious Slack reply or resignation email right after an unfair meeting? Lock the Send button for 10 minutes and turn raw adrenaline into strategic leverage locally.",
    "kicker": "CAREER & EMOTION PSYCHOLOGY • RAGE-QUIT & ANGRY EMAIL COOLDOWN LOCK",
    "heroTitle": "Burnout Rage-Quit & Angry Message Cooldown Lock",
    "heroLead": "Typing a furious Slack reply or resignation email right after an unfair meeting? Lock the Send button for 10 minutes and turn raw adrenaline into strategic leverage locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK ACUTE WORKPLACE ADRENALINE BEFORE HITTING SEND (1 = CALM, 5 = BOILING)",
    "step1Title": "How hot is your nervous system right now as your cursor hovers over Send?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Lock Send Button & Draft Calm Reply",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Is workplace burnout pushing you toward a rash exit?",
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
    "title": "퇴사 충동·분노 메일 발송 10분 잠금 | DopaBrain",
    "metaDesc": "불합리한 회의 직후 분노 슬랙·사직서를 충동 발송하기 전 10분 쿨다운과 내 이익을 지키는 전략 문장으로 바꿉니다.",
    "kicker": "직장·감정 심리 · 충동 퇴사·분노 메일 발송 10분 잠금 & 전략적 경계 스크립트",
    "heroTitle": "퇴사 충동·분노 메일 발송 10분 잠금",
    "heroLead": "불합리한 회의 직후 분노 슬랙·사직서를 충동 발송하기 전 10분 쿨다운과 내 이익을 지키는 전략 문장으로 바꿉니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 전송 버튼 전 직장 분노 아드레날린 점검 (1 = 차분, 5 = 폭발 직전)",
    "step1Title": "커서가 전송 버튼 위에 올라간 지금, 신경계의 분노 온도가 얼마나 높은가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "전송 잠그고 전략적 대응 문장 받기",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "직장 번아웃이 충동 퇴사·분노 메일 발송을 부추기나요?",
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
    "title": "倦怠冲动辞职与愤怒邮件 10 分钟冷静锁 | DopaBrain",
    "metaDesc": "刚开完憋屈会议想立刻发飙或裸辞？锁定发送键 10 分钟，把情绪化输出转为保护自身利益的策略表达。",
    "heroTitle": "倦怠冲动辞职与愤怒邮件 10 分钟冷静锁",
    "heroLead": "刚开完憋屈会议想立刻发飙或裸辞？锁定发送键 10 分钟，把情绪化输出转为保护自身利益的策略表达。",
    "step1Title": "倦怠冲动辞职与愤怒邮件 10 分钟冷静锁",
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
    "title": "衝動退職・怒りのメール送信10分ロック | DopaBrain",
    "metaDesc": "理不尽な会議直後の勢い任せな返信や退職連絡を10分止め、自分の利益を守る冷静な文章へ整えます。",
    "heroTitle": "衝動退職・怒りのメール送信10分ロック",
    "heroLead": "理不尽な会議直後の勢い任せな返信や退職連絡を10分止め、自分の利益を守る冷静な文章へ整えます。",
    "step1Title": "衝動退職・怒りのメール送信10分ロック",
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
    "title": "Bloqueo de 10 Minutos para Correos de Ira o Renuncia Impulsiva | DopaBrain",
    "metaDesc": "Enfría la adrenalina laboral antes de enviar y protege tu posición estratégica.",
    "heroTitle": "Bloqueo de 10 Minutos para Correos de Ira o Renuncia Impulsiva",
    "heroLead": "Enfría la adrenalina laboral antes de enviar y protege tu posición estratégica.",
    "step1Title": "Bloqueo de 10 Minutos para Correos de Ira o Renuncia Impulsiva",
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
    "title": "Trava de 10 Minutos contra E-mail de Raiva ou Demissão Impulsiva | DopaBrain",
    "metaDesc": "Esfrie a adrenalina do trabalho antes de enviar e proteja sua estratégia.",
    "heroTitle": "Trava de 10 Minutos contra E-mail de Raiva ou Demissão Impulsiva",
    "heroLead": "Esfrie a adrenalina do trabalho antes de enviar e proteja sua estratégia.",
    "step1Title": "Trava de 10 Minutos contra E-mail de Raiva ou Demissão Impulsiva",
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
    "title": "Burnout-Rage-Quit- & Wut-Mail-Cooldown-Lock | DopaBrain",
    "metaDesc": "Sperre den Senden-Button 10 Minuten und verwandle Wut in strategische Klarheit.",
    "heroTitle": "Burnout-Rage-Quit- & Wut-Mail-Cooldown-Lock",
    "heroLead": "Sperre den Senden-Button 10 Minuten und verwandle Wut in strategische Klarheit.",
    "step1Title": "Burnout-Rage-Quit- & Wut-Mail-Cooldown-Lock",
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
    "title": "Verrou Anti-Démission Impulsive & E-mail de Colère | DopaBrain",
    "metaDesc": "Bloquez l’envoi 10 minutes et transformez l’adrénaline en levier stratégique calme.",
    "heroTitle": "Verrou Anti-Démission Impulsive & E-mail de Colère",
    "heroLead": "Bloquez l’envoi 10 minutes et transformez l’adrénaline en levier stratégique calme.",
    "step1Title": "Verrou Anti-Démission Impulsive & E-mail de Colère",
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
    "title": "10-минутный замок от гневных писем и импульсивного увольнения | DopaBrain",
    "metaDesc": "Остудите рабочий адреналин до нажатия «Отправить» и защитите свои интересы.",
    "heroTitle": "10-минутный замок от гневных писем и импульсивного увольнения",
    "heroLead": "Остудите рабочий адреналин до нажатия «Отправить» и защитите свои интересы.",
    "step1Title": "10-минутный замок от гневных писем и импульсивного увольнения",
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
    "title": "बर्नआउट रेज-क्विट व एंग्री ईमेल कूलडाउन लॉक | DopaBrain",
    "metaDesc": "सेंड बटन 10 मिनट रोकें और गुस्से को रणनीतिक शांत कदम में बदलें।",
    "heroTitle": "बर्नआउट रेज-क्विट व एंग्री ईमेल कूलडाउन लॉक",
    "heroLead": "सेंड बटन 10 मिनट रोकें और गुस्से को रणनीतिक शांत कदम में बदलें।",
    "step1Title": "बर्नआउट रेज-क्विट व एंग्री ईमेल कूलडाउन लॉक",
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
    "title": "Kunci Pendinginan Email Marah & Resign Impulsif | DopaBrain",
    "metaDesc": "Tahan tombol Kirim 10 menit dan ubah amarah kerja menjadi strategi tenang.",
    "heroTitle": "Kunci Pendinginan Email Marah & Resign Impulsif",
    "heroLead": "Tahan tombol Kirim 10 menit dan ubah amarah kerja menjadi strategi tenang.",
    "step1Title": "Kunci Pendinginan Email Marah & Resign Impulsif",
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
    "title": "Öfkeli E-posta ve Ani İstifa 10 Dakika Kilidi | DopaBrain",
    "metaDesc": "Gönder tuşunu 10 dakika kilitleyip öfkeyi stratejik sakinliğe dönüştürün.",
    "heroTitle": "Öfkeli E-posta ve Ani İstifa 10 Dakika Kilidi",
    "heroLead": "Gönder tuşunu 10 dakika kilitleyip öfkeyi stratejik sakinliğe dönüştürün.",
    "step1Title": "Öfkeli E-posta ve Ani İstifa 10 Dakika Kilidi",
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
      window.gtag('event', "ragequit_cooldown_complete", { tool_slug: "burnout-rage-quit-email-cooldown", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/burnout-rage-quit-email-cooldown.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "burnout-rage-quit-email-cooldown", filename: "dopabrain-burnout-rage-quit-email-cooldown-card.png",
        badge: "CAREER & EMOTION PSYCHOLOGY • RAGE-QUIT & ANGRY EMAIL COOLDOWN LOCK", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#ef4444", accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();