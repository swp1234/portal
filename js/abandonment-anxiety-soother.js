/* Abandonment Anxiety & Self-Soothing Anchor Builder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
    "en": {
      "title": "Abandonment Anxiety & Self-Soothing Anchor Builder | DopaBrain",
      "metaDesc": "Free 12-language Abandonment Anxiety & Self-Soothing Anchor Builder. De-escalate silent-text spirals, check 5 anxious attachment protest urges locally, and craft a grounded secure pause script.",
      "keywords": "abandonment anxiety tool, anxious attachment self soothing, fear of abandonment reset, stop double texting spiral, secure attachment script, dopabrain",
      "kicker": "SECURE SELF-SOOTHING & PAUSE ANCHOR",
      "heroTitle": "Abandonment Anxiety & Self-Soothing Anchor Builder",
      "heroLead": "Delayed reply, subtle tone shift, or cancelled plan sending your chest into panic? Check 5 abandonment-alarm triggers locally to interrupt anxious protest urges and craft a calm, dignified self-soothing plan.",
      "chip1": "5 Alarm Triggers",
      "chip2": "Secure Pause Script",
      "chip3": "100% Private (Local)",
      "step1Badge": "STEP 1 • RATE CURRENT ABANDONMENT ALARM (1 = CALM, 5 = INTENSE)",
      "step1Title": "How loud are these abandonment-fear urges right now?",
      "step1Sub": "Your ratings stay 100% local in your browser.",
      "inputLabel": "Optional: 1 neutral alternative explanation besides \"they are leaving me\" (100% local):",
      "inputPlaceholder": "Example: They are in back-to-back meetings or recharging after a long day",
      "ctaBtn": "Build Self-Soothing Anchor & Secure Pause",
      "resultBadge": "STEP 2 • YOUR SECURE SELF-SOOTHING PLAN",
      "noteTitle": "My Grounded Alternative Explanation",
      "meterLabel": "Self-Soothing Stability",
      "scriptTitle": "Dignified Secure Check-In Script (After a 20-Min Pause)",
      "stepsTitle": "3 Nervous-System Soothing Moves Before Texting",
      "stickyTitle": "Want tailored anxious/avoidant conversation scripts?",
      "stickySub": "Open our Attachment Trigger Decoder & Secure Script Builder",
      "stickyBtn": "Attachment Decoder →",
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
      "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
      "privacy": "Privacy Policy",
      "terms": "Terms",
      "copied": "Plan script copied!",
      "shared": "Tool link copied!",
      "savedCard": "1080×1920 PNG Summary Card saved!"
    },
    "ko": {
      "title": "유기 불안(버림받음 공포) 자가진정 앵커 빌더 | DopaBrain",
      "metaDesc": "답장이 늦거나 말투가 달라졌을 때 치솟는 버림받음 공포를 5가지 불안 신호로 점검하고, 충동 연락을 멈추는 20분 자가진정 플랜과 품위 있는 안정형 문장을 만드세요.",
      "kicker": "안정 애착 자가진정 & 충동 멈춤 랩",
      "heroTitle": "유기 불안·자가진정 앵커 빌더",
      "heroLead": "늦은 답장이나 미묘한 온도 차이에 가슴이 철렁 내려앉고 당장 확인 메시지를 보내고 싶나요? 5가지 유기 불안 경보를 로컬에서 진정시키고 품위 있는 안정형 멈춤 플랜을 만들어 보세요.",
      "chip1": "5가지 유기 경보 점검",
      "chip2": "20분 안정 멈춤 스크립트",
      "chip3": "100% 로컬 비공개",
      "step1Badge": "1단계 • 지금 올라오는 유기 불안 강도 (1 = 차분, 5 = 매우 강함)",
      "step1Title": "지금 아래 버림받음 불안 신호가 얼마나 강하게 울리나요?",
      "step1Sub": "모든 입력은 100% 브라우저 로컬에만 남습니다.",
      "inputLabel": "선택: \"날 떠나려는 거야\" 말고 가능한 현실적 대안 설명 1가지 (100% 로컬):",
      "ctaBtn": "자가진정 앵커 & 안정형 스크립트 생성",
      "resultBadge": "2단계 • 나의 안정 애착 자가진정 플랜",
      "noteTitle": "내가 떠올린 중립적·현실적 대안 설명",
      "meterLabel": "자가진정 안정도",
      "scriptTitle": "20분 진정 후 보내는 품위 있는 안정형 문장",
      "stepsTitle": "메시지를 보내기 전 실행하는 3가지 자가진정",
      "stickyTitle": "불안형·회피형 맞춤 대화 스크립트가 더 필요하신가요?",
      "stickySub": "애착 트리거 디코더에서 상황별 안전 문장을 만들어 보세요",
      "stickyBtn": "애착 디코더 →",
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
      "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
      "privacy": "개인정보처리방침",
      "terms": "이용약관",
      "copied": "맞춤 문장을 복사했습니다!",
      "shared": "도구 링크를 복사했습니다!",
      "savedCard": "1080×1920 요약 카드를 저장했습니다!"
    },
    "zh": {
      "title": "遗弃焦虑与自我安抚锚点生成器 | DopaBrain",
      "heroTitle": "遗弃焦虑与自我安抚",
      "ctaBtn": "生成自我安抚与安全话术",
      "back": "← Wellness Lab"
    },
    "ja": {
      "title": "見捨てられ不安・セルフスーシング診断 | DopaBrain",
      "heroTitle": "見捨てられ不安セルフケア",
      "ctaBtn": "安心アンカーと返信文を作成",
      "back": "← Wellness Lab"
    },
    "es": {
      "title": "Ancla de calma ante ansiedad de abandono | DopaBrain",
      "metaDesc": "Herramienta gratuita en 12 idiomas para calmar la ansiedad de abandono. Desescala espirales por silencios en mensajes y arma una pausa segura con dignidad.",
      "keywords": "ansiedad de abandono, apego ansioso calma, miedo al abandono, dejar de mandar doble mensaje, guion apego seguro, dopabrain",
      "kicker": "AUTOCALMA SEGURA Y PAUSA ANCLADA",
      "heroTitle": "Calma para ansiedad de abandono y apego ansioso",
      "heroLead": "¿Una respuesta tardía, un cambio sutil de tono o un plan cancelado te oprimen el pecho? Evalúa 5 detonantes localmente para frenar protestas ansiosas y elegir una pausa serena.",
      "chip1": "5 detonantes alarma",
      "chip2": "Guion pausa segura",
      "chip3": "100% privado (Local)",
      "step1Badge": "PASO 1 • MIDE LA ALARMA DE ABANDONO (1 = CALMA, 5 = INTENSA)",
      "step1Title": "¿Qué tan fuertes suenan ahora estos impulsos de miedo al abandono?",
      "step1Sub": "Tus respuestas se quedan 100% en tu navegador.",
      "inputLabel": "Opcional: 1 explicación neutra distinta de \"me va a dejar\" (100% local):",
      "inputPlaceholder": "Ej.: Está en reuniones seguidas o recargando energía tras un día largo",
      "ctaBtn": "Construir ancla de calma y pausa segura",
      "resultBadge": "PASO 2 • TU PLAN DE AUTOCALMA Y PAUSA SEGURA",
      "noteTitle": "Mi explicación alternativa con los pies en la tierra",
      "meterLabel": "Estabilidad de autocalma",
      "scriptTitle": "Mensaje seguro y digno (tras una pausa de 20 min)",
      "stepsTitle": "3 movimientos para calmar tu sistema nervioso antes de escribir",
      "stickyTitle": "¿Quieres guiones a medida para dinámicas ansiosas o evitativas?",
      "stickySub": "Abre nuestro Decodificador de detonantes de apego",
      "stickyBtn": "Decodificador de apego →",
      "skip": "Ir a la herramienta",
      "back": "← Laboratorio de Bienestar Mental",
      "langLabel": "Idioma:",
      "resetBtn": "Reiniciar",
      "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
      "copyBtn": "Copiar guion",
      "shareBtn": "Compartir herramienta",
      "faqTitle": "Preguntas frecuentes",
      "refTitle": "Marcos psicológicos y referencias",
      "discTitle": "Aviso editorial de autorreflexión:",
      "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
      "privacy": "Política de privacidad",
      "terms": "Términos",
      "copied": "¡Guion del plan copiado!",
      "shared": "¡Enlace copiado!",
      "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
    },
    "pt": {
      "title": "Âncora de calma para ansiedade de abandono | DopaBrain",
      "metaDesc": "Ferramenta gratuita em 12 idiomas para acalmar ansiedade de abandono. Interrompa espirais de silêncio em mensagens e crie uma pausa segura e digna.",
      "keywords": "ansiedade de abandono, apego ansioso acalmar, medo de abandono, parar mensagem dupla, roteiro apego seguro, dopabrain",
      "kicker": "AUTOACOLHIMENTO SEGURO E ÂNCORA DE PAUSA",
      "heroTitle": "Calma para ansiedade de abandono e apego",
      "heroLead": "Demora para responder, mudança sutil de tom ou plano cancelado apertando o peito? Avalie 5 alarmes localmente para frear impulsos de protesto e criar uma pausa serena e digna.",
      "chip1": "5 alarmes gatilho",
      "chip2": "Roteiro pausa segura",
      "chip3": "100% privado (Local)",
      "step1Badge": "PASSO 1 • MEÇA O ALARME DE ABANDONO (1 = CALMO, 5 = INTENSO)",
      "step1Title": "Quão altos estão estes impulsos de medo de abandono agora?",
      "step1Sub": "Suas notas permanecem 100% locais no navegador.",
      "inputLabel": "Opcional: 1 explicação neutra além de \"está me deixando\" (100% local):",
      "inputPlaceholder": "Ex.: Está em reuniões seguidas ou recarregando depois de um dia longo",
      "ctaBtn": "Criar âncora de calma e pausa segura",
      "resultBadge": "PASSO 2 • SEU PLANO DE AUTOACOLHIMENTO SEGURO",
      "noteTitle": "Minha explicação alternativa pé no chão",
      "meterLabel": "Estabilidade de autoacolhimento",
      "scriptTitle": "Mensagem segura e digna (após pausa de 20 min)",
      "stepsTitle": "3 ações para acalmar seu sistema nervoso antes de digitar",
      "stickyTitle": "Quer roteiros sob medida para dinâmicas ansiosas ou evitativas?",
      "stickySub": "Abra nosso Decodificador de Gatilhos de Apego",
      "stickyBtn": "Decodificador de apego →",
      "skip": "Ir para a ferramenta",
      "back": "← Laboratório de Bem-Estar Mental",
      "langLabel": "Idioma:",
      "resetBtn": "Reiniciar",
      "storyBtn": "Salvar cartão resumo 1080×1920 (PNG)",
      "copyBtn": "Copiar roteiro",
      "shareBtn": "Compartilhar ferramenta",
      "faqTitle": "Perguntas frequentes",
      "refTitle": "Referências e modelos psicológicos",
      "discTitle": "Aviso editorial de autorreflexão:",
      "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico nem tratamento médico.",
      "privacy": "Privacidade",
      "terms": "Termos",
      "copied": "Roteiro do plano copiado!",
      "shared": "Link copiado!",
      "savedCard": "Cartão PNG 1080×1920 salvo!"
    },
    "de": {
      "title": "Verlustangst & Selbstberuhigungs-Anker | DopaBrain",
      "heroTitle": "Verlustangst-Anker Builder",
      "ctaBtn": "Beruhigungsplan erstellen",
      "back": "← Wellness Lab"
    },
    "fr": {
      "title": "Anxiété d’Abandon & Ancrage Apaisant | DopaBrain",
      "heroTitle": "Anxiété d’Abandon",
      "ctaBtn": "Créer mon ancrage serein",
      "back": "← Wellness Lab"
    },
    "ru": {
      "title": "Тревога отвержения и якорь самоподдержки | DopaBrain",
      "heroTitle": "Тревога брошенности",
      "ctaBtn": "Создать план успокоения",
      "back": "← Wellness Lab"
    },
    "hi": {
      "title": "अकेले छूटने की चिंता और सेल्फ-सूथिंग एंकर | DopaBrain",
      "heroTitle": "अबंडनमेंट एंग्ज़ायटी सूथर",
      "ctaBtn": "शांत एंकर बनाएँ",
      "back": "← Wellness Lab"
    },
    "id": {
      "title": "Pereda Kecemasan Ditinggalkan & Jangkar Aman | DopaBrain",
      "heroTitle": "Pereda Cemas Ditinggalkan",
      "ctaBtn": "Buat Jangkar Tenang",
      "back": "← Wellness Lab"
    },
    "tr": {
      "title": "Terk Edilme Kaygısı ve Öz-Yatıştırma Çıpası | DopaBrain",
      "heroTitle": "Terk Edilme Kaygısı Aracı",
      "ctaBtn": "Güvenli Plan Oluştur",
      "back": "← Wellness Lab"
    }
  };
  var AXES = [
    {
      "id": "reply_panic",
      "en": "Reply-Delay Spiral — Checking \"last seen\" or read receipts repeatedly",
      "ko": "답장 지연 불안 — 읽음 표시나 접속 시간을 반복해서 확인하게 됨",
      "zh": "回复延迟恐慌 — 反复点开聊天框盯“最后上线”或已读回执",
      "ja": "返信遅延パニック — 既読や最終ログインを何度も確認してしまう",
      "es": "Espiral por respuesta tardía — Revisar \"última vez\" o doble check repetidamente",
      "pt": "Espiral por demora — Checar \"visto por último\" ou confirmação de leitura sem parar",
      "de": "Antwort-Verzögerungs-Panik — Ständig „zuletzt online“ oder Lesebestätigungen prüfen",
      "fr": "Panique du délai de réponse — Vérifier sans cesse « vu » ou la dernière connexion"
    },
    {
      "id": "mind_read",
      "en": "Negative Tone Mind-Reading — Interpreting brief texts as coldness or rejection",
      "ko": "말투 과해석 — 짧은 답장을 마음이 식었거나 화난 신호로 단정함",
      "zh": "负面语气读心 — 把一条简短回复自动解读成冷淡或嫌弃",
      "ja": "ネガティブ深読み — 短い返信を冷たさや拒絶だと解釈してしまう",
      "es": "Lectura negativa del tono — Interpretar mensajes breves como frialdad o rechazo",
      "pt": "Leitura negativa do tom — Interpretar mensagens curtas como frieza ou rejeição",
      "de": "Negatives Gedankenlesen — Kurze Antworten sofort als Kälte oder Ablehnung deuten",
      "fr": "Lecture négative — Interpréter un message court comme de la froideur ou du rejet"
    },
    {
      "id": "protest_urge",
      "en": "Urgent Need to Fix Now — Strong impulse to double-text or demand reassurance",
      "ko": "즉각 확인 충동 — 당장 연달아 연락하거나 마음을 확인받고 싶음",
      "zh": "立刻修补冲动 — 强烈想连发消息追问或立刻索要确认",
      "ja": "即座の修復衝動 — 追いメッセージや安心の確認を今すぐ送りたくなる",
      "es": "Urgencia de arreglar ya — Impulso fuerte de escribir doble o exigir tranquilidad inmediata",
      "pt": "Urgência de resolver já — Impulso forte de mandar outra mensagem ou cobrar confirmação",
      "de": "Sofort-Klärungsdrang — Starker Impuls zu doppelt schreiben oder Bestätigung einzufordern",
      "fr": "Pulsion de relance — Forte envie de doubler les messages ou réclamer une preuve"
    },
    {
      "id": "body_drop",
      "en": "Chest Drop / Pit in Stomach — Sudden somatic panic when plans change",
      "ko": "신체적 철렁함 — 약속이 바뀌면 가슴이 쿵 내려앉고 불안이 급증함",
      "zh": "胸口下坠感 — 计划稍有变动就瞬间胃部发紧、一阵生理恐慌",
      "ja": "胸の落ち込み・胃の緊張 — 予定変更で急に身体がざわつく",
      "es": "Vacío en el estómago — Pánico físico repentino cuando cambian los planes",
      "pt": "Frio no estômago / aperto no peito — Pânico físico súbito quando planos mudam",
      "de": "Magengruben-Sturz — Plötzlicher körperlicher Schreck bei Planänderungen",
      "fr": "Chute dans l’estomac — Panique physique soudaine dès qu’un plan change"
    },
    {
      "id": "self_blame",
      "en": "Instant Self-Blame — Assuming \"I must have said something wrong\"",
      "ko": "즉각 자기비난 — \"내가 또 뭔가 실수해서 질렸나 보다\"로 결론 내림",
      "zh": "瞬间自责归因 — 第一反应就是“我刚才一定说错话惹对方烦了”",
      "ja": "即座の自己非難 — 「自分が何か悪いことを言ったはず」と即座に思い込む",
      "es": "Autoculpa instantánea — Asumir \"seguro dije algo mal\"",
      "pt": "Autoculpa instantânea — Assumir na hora \"devo ter falado algo errado\"",
      "de": "Sofort-Selbstschuld — Automatisch denken „Ich habe bestimmt etwas Falsches gesagt“",
      "fr": "Auto-culpabilité immédiate — Supposer tout de suite « j’ai dû dire quelque chose de mal »"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "High Abandonment Alarm — Pause 20 Minutes Before Acting",
      "enD": "Your attachment alarm is treating a pause in contact like an emergency. Put the phone in another room for 20 minutes and soothe your body first—never negotiate connection from panic.",
      "enS": "\"Hey, hope your day is going smoothly—no rush at all, would love to catch up tonight or tomorrow whenever you have a moment.\"",
      "enL": [
        "Place your phone face-down in another room for 20 minutes—zero checking read receipts.",
        "Place one hand on your chest and take 5 long exhales; remind yourself \"Silence is not proof of rejection.\"",
        "Do one grounding activity rooted in YOUR life (walk, music, snack, call a friend) before replying."
      ],
      "koT": "높은 유기 불안 경보 — 행동 전 반드시 20분 멈춤을 거세요",
      "koD": "애착 경보기가 연락 공백을 생존 위기처럼 오인하고 있습니다. 지금 연락하면 후회할 확률이 높습니다. 휴대폰을 잠시 내려놓고 20분간 몸부터 진정시키세요.",
      "koS": "\"오늘 하루 바쁘게 보내고 있지? 급한 건 아니니 여유 될 때 편하게 연락해 줘. 나도 오늘 내 시간 잘 보내고 있을게!\"",
      "koL": [
        "휴대폰을 다른 방에 20분간 두고 읽음·접속 확인을 잠시 멈추세요.",
        "가슴에 손을 얹고 5번 길게 내쉬며 \"침묵이 곧 거절의 증거는 아니다\"라고 되뇌세요.",
        "상대에게 집중된 시선을 내 일상(산책·음악·간식·다른 친구 연락)으로 돌리세요."
      ],
      "zhT": "高强度被抛弃警报 — 行动前先强制暂停 20 分钟",
      "zhD": "你的依恋警报正把一次普通联系间隙当成紧急危机。先把手机放到另一个房间 20 分钟安抚身体——绝不在恐慌状态下谈关系。",
      "zhS": "“嗨，希望你今天一切顺利——完全不急，今晚或明天有空时再聊聊就好。”",
      "zhL": [
        "把手机倒扣放到另一个房间 20 分钟——彻底不看已读回执。",
        "一只手放胸口做 5 次长呼气，告诉自己：“沉默不等于被拒绝。”",
        "回复前先做 1 件属于你自己生活的小事（散步、听歌、吃点心、联系朋友）。"
      ],
      "jaT": "強い見捨てられ不安アラーム — 行動前にまず20分ポーズを置く",
      "jaD": "愛着アラームが連絡の隙間を緊急事態と誤認しています。まず20分スマホを別室へ置き身体を落ち着けましょう。パニック状態で関係交渉をしないことが鍵です。",
      "jaS": "「今日もお疲れさま。全然急がないから、今夜か明日余裕のある時にまた話せたら嬉しいな。」",
      "jaL": [
        "スマホを伏せて20分間別室へ置き、既読チェックを完全に止める。",
        "胸に手を当て5回長く吐き「沈黙は拒絶の証拠ではない」と唱える。",
        "返信前に自分の生活に根ざした行動（散歩・音楽・友人連絡）を1つ行う。"
      ],
      "esT": "Alarma alta de abandono — Pausa 20 minutos antes de actuar",
      "esD": "Tu alarma de apego trata una pausa de contacto como emergencia. Deja el teléfono en otra habitación 20 minutos y calma el cuerpo antes de negociar nada.",
      "esS": "\"Hola, espero que tu día vaya tranquilo; sin prisa ninguna, me encantaría ponernos al día esta noche o mañana cuando tengas un hueco.\"",
      "esL": [
        "Deja el móvil boca abajo en otra habitación 20 minutos; cero mirar confirmaciones de lectura.",
        "Pon una mano en el pecho, haz 5 exhalaciones largas y recuérdate: \"El silencio no prueba rechazo\".",
        "Haz una actividad anclada en TU vida (caminar, música, algo rico, llamar a una amistad) antes de responder."
      ],
      "ptT": "Alarme alto de abandono — Pause 20 minutos antes de agir",
      "ptD": "Seu alarme de apego trata uma pausa no contato como emergência. Deixe o celular em outro cômodo por 20 minutos e acalme o corpo primeiro — nunca negocie conexão em pânico.",
      "ptS": "\"Oi, espero que seu dia esteja correndo bem — sem pressa alguma, adoraria colocar o papo em dia hoje à noite ou amanhã quando tiver um tempinho.\"",
      "ptL": [
        "Deixe o celular virado para baixo em outro cômodo por 20 minutos — zero checar visualizações.",
        "Coloque uma mão no peito, faça 5 expirações longas e lembre: \"Silêncio não é prova de rejeição\".",
        "Faça algo enraizado na SUA vida (caminhada, música, lanche, ligar para um amigo) antes de responder."
      ],
      "deT": "Starker Verlustangst-Alarm — 20 Minuten pausieren vor jeder Nachricht",
      "deD": "Dein Bindungsalarm behandelt eine normale Kontaktpause wie einen Notfall. Leg das Handy 20 Minuten weg und beruhige erst deinen Körper.",
      "deS": "„Hey, hoffe dein Tag läuft gut – überhaupt kein Stress, wir hören uns gern heute Abend oder morgen, wenn es passt.“",
      "deL": [
        "Handy 20 Minuten umgedreht ins Nebenzimmer legen – keine Lesebestätigungen prüfen.",
        "Eine Hand auf die Brust, 5 lange Ausatmungen: „Stille ist kein Beweis für Ablehnung.“",
        "Vor dem Antworten eine Sache für DEIN Leben tun (Spaziergang, Musik, Freund anrufen)."
      ],
      "frT": "Forte alarme d’abandon — Pause de 20 minutes avant d’agir",
      "frD": "Votre alarme d’attachement traite un silence normal comme une urgence. Posez le téléphone 20 min ailleurs et apaisez votre corps avant de répondre.",
      "frS": "« Coucou, j’espère que ta journée se passe bien — aucune urgence, on se parle ce soir ou demain quand tu as un moment. »",
      "frL": [
        "Posez le téléphone face cachée dans une autre pièce 20 min, sans vérifier les accusés.",
        "Main sur la poitrine, 5 longues expirations : « Le silence n’est pas une preuve de rejet. »",
        "Faites une activité ancrée dans VOTRE vie (marche, musique, ami) avant d’écrire."
      ]
    },
    "mid": {
      "enT": "Moderate Attachment Trigger — Anchor in Facts, Not Fear",
      "enD": "Uncertainty is tugging at old stories, yet you still have space to choose a secure response. Separate observable facts from anxious predictions.",
      "enS": "\"I noticed I felt a little disconnected after plans shifted—I value our time and would love to reschedule when you are free.\"",
      "enL": [
        "List 3 concrete recent signs that you are valued and safe in your wider life.",
        "Ask clearly for what you want once—instead of hinting, testing, or withdrawing.",
        "Keep your evening plans intact regardless of when a text arrives."
      ],
      "koT": "중간 수준의 애착 트리거 — 추측 대신 사실에 기준을 두세요",
      "koD": "불확실성이 옛 불안 기억을 건드리고 있지만, 아직 안정형 선택을 할 여유가 있습니다. 관찰한 사실과 불안한 추측을 분리하세요.",
      "koS": "\"일정이 바뀌어서 조금 아쉬웠어. 함께하는 시간을 소중하게 생각해서, 편한 날로 다시 잡아보면 좋겠어.\"",
      "koL": [
        "최근 나를 아끼고 지지해 준 일상의 증거 3가지를 떠올려 보세요.",
        "떠보거나 서운함을 숨기기보다 원하는 바를 담백하게 한 문장으로 전하세요.",
        "답장 여부와 상관없이 오늘 저녁 내 계획을 그대로 즐기세요."
      ],
      "zhT": "中度依恋触发 — 锚定事实，而非恐惧猜测",
      "zhD": "不确定感在拉扯旧剧本，但你仍有空间做出安全型回应。把可观察事实与焦虑预言分开。",
      "zhS": "“计划变动后我察觉自己有点小失落——我很珍惜我们相处的时间，你有空时我们再约个时间吧。”",
      "zhL": [
        "列出 3 个近期你在更广阔生活里被珍视、被善待的具体证据。",
        "直接坦诚说出一次你的期待——不暗示、不试探、不冷战。",
        "无论消息何时到达，都照常享受你原本的晚间安排。"
      ],
      "jaT": "中程度の愛着トリガー — 恐れではなく事実にアンカーを置く",
      "jaD": "不確かさが昔の記憶を刺激していますが、安心型の返答を選ぶ余白があります。事実と不安予測を切り分けましょう。",
      "jaS": "「予定が変わって少し寂しさを感じたんだ。一緒の時間を大切にしているから、また空いている時に調整できたら嬉しいな。」",
      "jaL": [
        "最近の生活の中で自分が大切にされている具体的証拠を3つ挙げる。",
        "試したり黙り込んだりせず、望みを一度だけ素直に伝える。",
        "返信タイミングに関わらず今夜の自分の予定をそのまま楽しむ。"
      ],
      "esT": "Detonante moderado de apego — Ánclate en hechos, no en miedo",
      "esD": "La incertidumbre tira de historias antiguas, pero aún tienes margen para elegir una respuesta segura. Separa hechos observables de predicciones ansiosas.",
      "esS": "\"Noté que me sentí algo desconectado tras cambiar los planes; valoro mucho nuestro tiempo y me encantaría reprogramarlo cuando estés libre.\"",
      "esL": [
        "Anota 3 señales recientes y concretas de que eres valorado y estás seguro en tu vida más amplia.",
        "Pide con claridad lo que deseas una vez, en vez de insinuar, poner a prueba o cerrarte.",
        "Mantén intactos tus planes de la tarde llegue cuando llegue el mensaje."
      ],
      "ptT": "Gatilho moderado de apego — Ancore nos fatos, não no medo",
      "ptD": "A incerteza puxa histórias antigas, mas você tem espaço para escolher uma resposta segura. Separe fatos observáveis de previsões ansiosas.",
      "ptS": "\"Percebi que me senti um pouco desconectado depois que os planos mudaram — valorizo nosso tempo e adoraria remarcar quando você estiver livre.\"",
      "ptL": [
        "Liste 3 sinais concretos recentes de que você é querido e está seguro na sua vida como um todo.",
        "Peça claramente o que quer uma vez — em vez de mandar indiretas, testar ou se fechar.",
        "Mantenha seus planos da noite intactos independentemente de quando chegar a mensagem."
      ],
      "deT": "Moderater Bindungs-Trigger — In Fakten statt Angst ankern",
      "deD": "Unsicherheit zupft an alten Geschichten, doch du hast Spielraum für eine sichere Antwort. Trenne Fakten von Angst-Prognosen.",
      "deS": "„Mir fiel auf, dass ich mich nach der Planänderung kurz etwas getrennt fühlte – ich schätze unsere Zeit und freue mich auf einen neuen Termin.“",
      "deL": [
        "3 konkrete Zeichen aus deinem weiteren Leben notieren, dass du geschätzt bist.",
        "Einmal klar äußern, was du dir wünschst – statt anzudeuten oder zu testen.",
        "Deine eigenen Abendpläne unabhängig von der Nachricht beibehalten."
      ],
      "frT": "Déclencheur d’attachement modéré — Ancrez-vous dans les faits, pas la peur",
      "frD": "L’incertitude tire sur d’anciens récits, mais vous gardez la main pour choisir une réponse sécure.",
      "frS": "« J’ai senti un petit pincement après le changement de plan — j’aime nos moments ensemble, on recale ça quand tu es libre. »",
      "frL": [
        "Listez 3 signes concrets récents montrant que vous êtes apprécié(e) dans votre vie.",
        "Exprimez clairement votre souhait une fois, sans sous-entendus ni test.",
        "Maintenez votre soirée intacte quelle que soit l’heure de réponse."
      ]
    },
    "high": {
      "enT": "Grounded Secure Stability — Steady Self-Trust Active",
      "enD": "Your attachment system feels relatively settled. Keep nurturing independent joy and clear, direct communication.",
      "enS": "\"Take your time today—I am enjoying a quiet evening and happy to reconnect whenever works for both of us.\"",
      "enL": [
        "Celebrate staying grounded without seeking constant external reassurance.",
        "Keep investing in hobbies and friendships outside one single relationship.",
        "Revisit this pause anchor whenever fatigue lowers your emotional buffer."
      ],
      "koT": "단단한 안정 애착 균형 — 건강한 자기 신뢰 유지 중",
      "koD": "애착 경보가 차분히 안정된 상태입니다. 독립적인 즐거움과 담백한 소통 습관을 계속 이어가세요.",
      "koS": "\"오늘 여유 있게 보내고 있어—서로 편한 시간에 또 즐겁게 이야기 나누자.\"",
      "koL": [
        "외부의 즉각적인 확인 없이도 평온을 유지한 스스로를 인정해 주세요.",
        "한 관계에만 기대지 않고 취미·우정·나만의 리듬을 풍성하게 유지하세요.",
        "피곤한 날 불안이 올라오면 언제든 20분 멈춤 규칙을 꺼내 쓰세요."
      ],
      "zhT": "稳固安全感 — 稳定自信在线",
      "zhD": "你的依恋系统相对安稳。继续滋养独立快乐与清晰直接的沟通。",
      "zhS": "“今天慢慢忙就好——我正在享受安静的晚上，等我们双方都方便时再开心聊。”",
      "zhL": [
        "肯定自己无需不断索要外部确认也能稳住内心。",
        "继续把热情投入单一关系之外的爱好与友谊。",
        "每当疲惫拉低情绪缓冲时，随时回来使用这份暂停锚点。"
      ],
      "jaT": "安定した安心ベース — 穏やかな自己信頼が機能中",
      "jaD": "愛着システムが落ち着いています。自分自身の楽しみと率直な会話を引き続き育てましょう。",
      "jaS": "「今日はゆっくり過ごしてね。私も穏やかな夜を楽しんでいるから、お互い都合の良い時にまた話そう。」",
      "jaL": [
        "外の保証を求めずに落ち着けている自分をねぎらう。",
        "一つの関係以外にも趣味や友人関係へエネルギーを注ぎ続ける。",
        "疲れて余裕が減った時はいつでもこの20分アンカーを思い出す。"
      ],
      "esT": "Estabilidad segura y firme — Autoconfianza activa",
      "esD": "Tu sistema de apego se siente bastante asentado. Sigue cultivando alegría independiente y comunicación clara y directa.",
      "esS": "\"Tómate tu tiempo hoy; estoy disfrutando una tarde tranquila y feliz de reconectar cuando nos vaya bien a ambos.\"",
      "esL": [
        "Celebra mantenerte centrado sin buscar tranquilidad constante afuera.",
        "Sigue invirtiendo en pasatiempos y amistades fuera de una sola relación.",
        "Vuelve a esta ancla de pausa cuando el cansancio baje tu margen emocional."
      ],
      "ptT": "Estabilidade segura firme — Autoconfiança ativa",
      "ptD": "Seu sistema de apego está bem assentado. Continue nutrindo alegria independente e comunicação clara e direta.",
      "ptS": "\"Vá no seu tempo hoje — estou curtindo uma noite calma e feliz em reconectar quando funcionar para nós dois.\"",
      "ptL": [
        "Comemore manter o equilíbrio sem depender de confirmação externa o tempo todo.",
        "Continue investindo em hobbies e amizades fora de uma única relação.",
        "Volte a esta âncora de pausa sempre que o cansaço reduzir sua margem emocional."
      ],
      "deT": "Geerdete Bindungs-Sicherheit — Stabiles Selbstvertrauen aktiv",
      "deD": "Dein Bindungssystem ist ruhig. Pflege weiterhin eigene Freude und direkte Kommunikation.",
      "deS": "„Lass dir heute ruhig Zeit – ich genieße einen entspannten Abend und freue mich, wenn es für beide passt.“",
      "deL": [
        "Würdigen, wie ruhig du ohne ständige Bestätigung bleibst.",
        "Weiter in eigene Hobbys und Freundschaften investieren.",
        "Diesen Pausenanker bei Müdigkeit einfach wieder nutzen."
      ],
      "frT": "Stabilité sécure ancrée — Confiance sereine active",
      "frD": "Votre système d’attachement est apaisé. Continuez à cultiver joie personnelle et parole directe.",
      "frS": "« Prends ton temps aujourd’hui : je profite d’une soirée calme et on se retrouve avec plaisir quand ça nous convient. »",
      "frL": [
        "Savourez votre calme sans besoin constant de réassurance extérieure.",
        "Continuez à investir dans vos passions et amitiés propres.",
        "Revenez à cette pause dès que la fatigue réduit votre marge émotionnelle."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_abandonment_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "abandonment_soother_complete", {
        tool_slug: "abandonment-anxiety-soother",
        result_band: band,
        locale: state.lang
      });
    }
  }

  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    AXES.forEach(function (ax) {
      var row = document.createElement('div');
      row.className = 'axis-row';
      var head = document.createElement('div');
      head.className = 'axis-head';
      var lbl = document.createElement('label');
      lbl.setAttribute('for', 'ax-' + ax.id);
      var lk = locKey(); lbl.textContent = ax[lk] || ax.en;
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
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 38 ? 'low' : pct < 70 ? 'mid' : 'high';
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
      var shareUrl = "https://dopabrain.com/portal/tools/abandonment-anxiety-soother.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "abandonment-anxiety-soother",
        filename: 'dopabrain-abandonment-anxiety-soother-card.png',
        badge: "SECURE SELF-SOOTHING & PAUSE ANCHOR",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#ec4899",
        accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });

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
