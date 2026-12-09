/* Hypervigilance & Threat-Scanning Safety Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
    "en": {
      "title": "Hypervigilance & Threat-Scanning 3-Min Safety Reset | DopaBrain",
      "metaDesc": "Free 12-language Hypervigilance & Nervous System Safety Reset. Rate 5 threat-scanning habits locally and walk through a gentle 3-minute somatic orienting protocol to stand down.",
      "keywords": "hypervigilance reset tool, nervous system always on guard, threat scanning anxiety, somatic orienting safety exercise, trauma hyperarousal calm, dopabrain",
      "kicker": "STAND DOWN THE ALARM • 3-MIN ORIENTING",
      "heroTitle": "Hypervigilance & Threat-Scanning Safety Reset",
      "heroLead": "Always scanning rooms, bracing your shoulders, or reading micro-shifts in someone’s voice for danger—even when nothing is wrong? Rate 5 guard-mode signals locally to cue physical safety.",
      "chip1": "5 Alarm Signals",
      "chip2": "3m Safety Orienting",
      "chip3": "100% Private (Local)",
      "step1Badge": "STEP 1 • CHECK GUARD-MODE INTENSITY (1 = RELAXED, 5 = HIGH ALERT)",
      "step1Title": "How tightly is your internal radar scanning right now?",
      "step1Sub": "Your check-in stays 100% local in your browser—zero data leaves your device.",
      "inputLabel": "Optional: 1 neutral sign in my room right now showing I am safe (100% local):",
      "inputPlaceholder": "Example: Locked quiet room, solid chair beneath me, warm lamp light, no immediate threat",
      "ctaBtn": "Run Safety Check & 3m Reset",
      "resultBadge": "STEP 2 • YOUR 3-MINUTE SAFETY ORIENTING PROTOCOL",
      "noteTitle": "My Present-Room Safety Evidence",
      "meterLabel": "Nervous System Stand-Down Margin",
      "scriptTitle": "Present-Time Safety Cue for Your Body",
      "stepsTitle": "3-Minute Orienting Sequence to Lower the Radar",
      "stickyTitle": "Need a guided 5-4-3-2-1 sensory grounding pacer?",
      "stickySub": "Pair visual orienting with slow exhale breathing right now",
      "stickyBtn": "Grounding Pacer →",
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
      "title": "과각성·위협감지 신경계 3분 안전 리셋 | DopaBrain",
      "metaDesc": "별일이 없는데도 늘 어깨에 힘이 들어가고 주변 소리·사람 말투를 경계하나요? 5가지 과각성(Hypervigilance) 신호를 로컬에서 점검하고 3분 신체 안전 오리엔팅을 진행하세요.",
      "kicker": "위협 경보 해제 · 3분 안전 오리엔팅",
      "heroTitle": "과각성·위협감지 신경계 안전 리셋",
      "heroLead": "안전한 공간에 있는데도 문 쪽을 확인하거나 상대 말투의 미세한 변화에 바짝 긴장하나요? 5가지 과각성 레이더 신호를 비공개로 점검해 몸에 \"지금은 안전하다\"는 신호를 보내세요.",
      "chip1": "5가지 경계 신호",
      "chip2": "3분 안전 오리엔팅",
      "chip3": "100% 로컬 비공개",
      "step1Badge": "1단계 • 현재 경계 레이더 강도 점검 (1 = 이완, 5 = 최고 경계)",
      "step1Title": "지금 내 몸의 위협 감지 레이더가 얼마나 켜져 있나요?",
      "step1Sub": "모든 응답은 내 기기 안에서만 계산되며 외부로 전송되지 않습니다.",
      "inputLabel": "선택: 지금 이 방에서 내가 안전하다는 중립적 증거 1가지 (100% 로컬):",
      "ctaBtn": "경계 강도 확인 & 3분 안전 리셋",
      "resultBadge": "2단계 • 나의 3분 안전 오리엔팅 프로토콜",
      "noteTitle": "지금 공간에서 확인한 안전의 증거",
      "meterLabel": "신경계 경계 해제 여유도",
      "scriptTitle": "몸의 경보를 내려놓는 현재 시점 안전 문장",
      "stepsTitle": "경계 레이더를 낮추는 3분 오리엔팅 순서",
      "stickyTitle": "5-4-3-2-1 감각 그라운딩과 호흡 페이서가 필요하신가요?",
      "stickySub": "시선 오리엔팅과 느린 날숨 호흡을 바로 함께 진행해 보세요",
      "stickyBtn": "그라운딩 페이서 →",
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
      "title": "过度警觉3分钟安全重置 | DopaBrain",
      "heroTitle": "过度警觉安全重置",
      "ctaBtn": "开始3分钟安全定向",
      "back": "← Wellness Lab"
    },
    "ja": {
      "title": "過覚醒・警戒モード 3分安心リセット | DopaBrain",
      "heroTitle": "過覚醒 安心リセット",
      "ctaBtn": "3分安心プロトコルを作成",
      "back": "← Wellness Lab"
    },
    "es": {
      "title": "Reinicio de seguridad de 3 min ante hipervigilancia | DopaBrain",
      "metaDesc": "Herramienta gratuita en 12 idiomas contra hipervigilancia y escaneo de amenazas. Evalúa 5 señales de guardia y recorre una orientación somática de 3 minutos para bajar la alerta.",
      "keywords": "reinicio hipervigilancia, sistema nervioso en guardia, escaneo de amenazas ansiedad, orientacion somatica seguridad, dopabrain",
      "kicker": "BAJAR LA ALARMA • ORIENTACIÓN DE 3 MIN",
      "heroTitle": "Reinicio de seguridad ante hipervigilancia",
      "heroLead": "¿Escaneas salidas, tensas hombros o analizas microcambios en la voz buscando peligro incluso cuando todo está bien? Evalúa 5 señales localmente para enviar calma física.",
      "chip1": "5 señales de alarma",
      "chip2": "Orientación 3 min",
      "chip3": "100% privado (Local)",
      "step1Badge": "PASO 1 • MIDE EL MODO GUARDIA (1 = RELAJADO, 5 = ALERTA ALTA)",
      "step1Title": "¿Qué tan tenso está escaneando tu radar interno ahora mismo?",
      "step1Sub": "Tu registro se queda 100% local en tu navegador; no sale ningún dato.",
      "inputLabel": "Opcional: 1 señal neutra en mi habitación ahora que muestra seguridad (100% local):",
      "inputPlaceholder": "Ej.: Habitación tranquila con puerta cerrada, silla firme debajo, luz cálida, sin peligro inmediato",
      "ctaBtn": "Evaluar alerta y reiniciar en 3 min",
      "resultBadge": "PASO 2 • TU PROTOCOLO DE ORIENTACIÓN DE SEGURIDAD DE 3 MIN",
      "noteTitle": "Mi evidencia de seguridad presente",
      "meterLabel": "Margen de desactivación del sistema nervioso",
      "scriptTitle": "Señal de seguridad presente para tu cuerpo",
      "stepsTitle": "Secuencia de orientación de 3 minutos para bajar el radar",
      "stickyTitle": "¿Necesitas un guiado sensorial 5-4-3-2-1 con respiración?",
      "stickySub": "Combina orientación visual con exhalación lenta ahora mismo",
      "stickyBtn": "Guía sensorial →",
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
      "title": "Reset de segurança de 3 min para hipervigilância | DopaBrain",
      "metaDesc": "Ferramenta gratuita em 12 idiomas para hipervigilância e estado de alerta constante. Avalie 5 sinais localmente e siga uma orientação somática de 3 minutos para relaxar o corpo.",
      "keywords": "reset hipervigilancia, sistema nervoso em alerta, ansiedade vigilancia, orientacao somatica seguranca, dopabrain",
      "kicker": "DESLIGAR O ALARME • ORIENTAÇÃO DE 3 MIN",
      "heroTitle": "Reset de segurança para hipervigilância",
      "heroLead": "Sempre checando saídas, travando os ombros ou lendo microvariações na voz buscando perigo mesmo quando está tudo bem? Avalie 5 sinais de alerta para sinalizar segurança ao corpo.",
      "chip1": "5 sinais de alerta",
      "chip2": "Orientação 3 min",
      "chip3": "100% privado (Local)",
      "step1Badge": "PASSO 1 • MEÇA A INTENSIDADE DA GUARDA (1 = RELAXADO, 5 = ALERTA ALTO)",
      "step1Title": "Quão rígido está o seu radar interno agora?",
      "step1Sub": "Seu check-in fica 100% local no navegador — nenhum dado sai do aparelho.",
      "inputLabel": "Opcional: 1 sinal neutro no meu ambiente agora mostrando segurança (100% local):",
      "inputPlaceholder": "Ex.: Quarto tranquilo, cadeira firme embaixo de mim, luz amena, nenhuma ameaça imediata",
      "ctaBtn": "Checar alerta e iniciar reset de 3m",
      "resultBadge": "PASSO 2 • SEU PROTOCOLO DE ORIENTAÇÃO DE SEGURANÇA (3 MIN)",
      "noteTitle": "Minha evidência atual de segurança no ambiente",
      "meterLabel": "Margem de desaceleração do sistema nervoso",
      "scriptTitle": "Sinal de segurança presente para o seu corpo",
      "stepsTitle": "Sequência de orientação de 3 minutos para baixar o radar",
      "stickyTitle": "Precisa de um guia sensorial 5-4-3-2-1 com respiração?",
      "stickySub": "Combine orientação visual com expiração lenta agora mesmo",
      "stickyBtn": "Guia sensorial →",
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
      "title": "Hypervigilanz-Sicherheits-Reset (3m) | DopaBrain",
      "heroTitle": "Hypervigilanz-Reset",
      "ctaBtn": "3-Min-Orientierung starten",
      "back": "← Wellness Lab"
    },
    "fr": {
      "title": "Reset Sécurité Hypervigilance (3m) | DopaBrain",
      "heroTitle": "Reset Hypervigilance",
      "ctaBtn": "Lancer l’orientation 3m",
      "back": "← Wellness Lab"
    },
    "ru": {
      "title": "Сброс гипербдительности (3 мин) | DopaBrain",
      "heroTitle": "Сброс гипербдительности",
      "ctaBtn": "Начать сброс за 3 мин",
      "back": "← Wellness Lab"
    },
    "hi": {
      "title": "हाइपरविजिलेंस 3-मिनट सेफ्टी रीसेट | DopaBrain",
      "heroTitle": "हाइपरविजिलेंस रीसेट",
      "ctaBtn": "3-मिनट रीसेट शुरू करें",
      "back": "← Wellness Lab"
    },
    "id": {
      "title": "Reset Keamanan Hipervigilansi (3m) | DopaBrain",
      "heroTitle": "Reset Hipervigilansi",
      "ctaBtn": "Mulai Orientasi 3m",
      "back": "← Wellness Lab"
    },
    "tr": {
      "title": "Hipervijilans 3 Dk Güven Sıfırlama | DopaBrain",
      "heroTitle": "Hipervijilans Sıfırlama",
      "ctaBtn": "3 Dk Yönelim Başlat",
      "back": "← Wellness Lab"
    }
  };
  var AXES = [
    {
      "id": "room_scan",
      "en": "Exit & Sound Scanning — Tracking footsteps, doors, or sudden noises automatically",
      "ko": "공간·소리 감시 — 발소리, 문 열림, 작은 소음에도 신경이 즉각 쏠림",
      "zh": "出口与声响扫描 — 自动追踪脚步声、门响或突然的动静",
      "ja": "出口・物音スキャン — 足音やドア音、急な物音を無意識に追い続ける",
      "es": "Escaneo de salidas y sonidos — Seguir pasos, puertas o ruidos repentinos automáticamente",
      "pt": "Varredura de saídas e sons — Rastrear passos, portas ou barulhos súbitos no automático",
      "de": "Raum- & Geräusch-Scan — Schritte, Türen oder plötzliche Geräusche automatisch verfolgen",
      "fr": "Scan des sorties et bruits — Suivre machinalement pas, portes ou sons soudains"
    },
    {
      "id": "tone_radar",
      "en": "Micro-Tone Decoding — Replaying brief texts or facial expressions to predict anger",
      "ko": "말투·표정 과해석 — 짧은 답장이나 무표정에서 화난 기색을 먼저 찾게 됨",
      "zh": "微语气解码 — 反复琢磨简短消息或表情，预判对方是否生气",
      "ja": "微細な口調レーダー — 短い返信や表情から怒りの兆候を予測し続ける",
      "es": "Radar de microtonos — Repasar textos breves o gestos faciales para predecir enfados",
      "pt": "Radar de microtons — Reler falas curtas ou expressões para prever raiva ou rejeição",
      "de": "Mikro-Ton-Radar — Kurze Texte oder Blicke abspielen, um Ärger vorauszuahnen",
      "fr": "Radar micro-ton — Rejouer un message bref ou un regard pour anticiper la colère"
    },
    {
      "id": "body_brace",
      "en": "Chronic Muscle Bracing — Unconsciously clenching jaw, stomach, or raised shoulders",
      "ko": "지속적 근육 긴장 — 나도 모르게 턱을 악물거나 어깨와 배에 힘이 들어가 있음",
      "zh": "慢性肌肉紧绷 — 不自觉咬紧牙关、收紧腹部或耸起双肩",
      "ja": "慢性の身体のこわばり — 無意識に歯を食いしばり肩やお腹に力が入る",
      "es": "Tensión muscular crónica — Apretar sin darte cuenta mandíbula, abdomen u hombros alzados",
      "pt": "Tensão muscular crônica — Travar sem perceber maxilar, abdômen ou ombros erguidos",
      "de": "Chronische Muskelspannung — Unbewusst Kiefer, Bauch oder Schultern anspannen",
      "fr": "Tension musculaire chronique — Mâchoire serrée, ventre contracté ou épaules hautes"
    },
    {
      "id": "startle",
      "en": "High Startle Reflex — Jumping sharply at phone pings, knocks, or unexpected movement",
      "ko": "예민한 놀람 반사 — 알림음이나 갑작스러운 움직임에 심장이 크게 뜀",
      "zh": "高惊跳反射 — 手机提示音、敲门声或突然动作会让你猛地一震",
      "ja": "強い驚愕反射 — 通知音やノック、急な動きにビクッと強く反応する",
      "es": "Reflejo de sobresalto alto — Saltar bruscamente con notificaciones, golpes o movimientos súbitos",
      "pt": "Sobressalto elevado — Levar susto forte com alertas de celular, batidas ou movimentos bruscos",
      "de": "Hoher Schreckreflex — Starkes Zusammenzucken bei Pings, Klopfen oder Bewegung",
      "fr": "Réflexe de sursaut élevé — Sursauter vivement au moindre ping ou mouvement"
    },
    {
      "id": "rest_unease",
      "en": "Unease When Quiet — Feeling weirdly exposed or waiting for \"the other shoe to drop\" when calm",
      "ko": "고요함의 어색함 — 조용하고 평온하면 오히려 무슨 일이 터질 것 같아 불안함",
      "zh": "安静时反而不安 — 一旦平静就觉得莫名暴露，总在等“坏事发生”",
      "ja": "静けさへの違和感 — 落ち着くとかえって無防備に感じ次の不測を身構える",
      "es": "Incomodidad en la quietud — Sentirte expuesto o esperando que \"algo malo pase\" cuando hay calma",
      "pt": "Desconforto no silêncio — Sentir-se vulnerável ou esperando \"o pior acontecer\" quando está calmo",
      "de": "Unruhe bei Stille — In ruhigen Momenten seltsam ungeschützt auf das nächste Problem warten",
      "fr": "Malaise dans le calme — Se sentir exposé et attendre la mauvaise nouvelle dès que tout se calme"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "High-Alert Guard Mode — Run 3-Minute Visual Orienting First",
      "enD": "Your threat-detection system is working overtime to keep you safe. Telling yourself \"just relax\" rarely works—show your eyes and neck slowly that the room is calm right now.",
      "enS": "\"Thank you for trying to protect me, nervous system. I have checked the room—right here, right now, there is no emergency.\"",
      "enL": [
        "Turn your head slowly left, right, and behind your shoulders—let your eyes linger on 3 neutral objects.",
        "Drop your jaw 2mm, let your tongue rest off the roof of your mouth, and exhale twice as long as you inhale.",
        "Feel the solid weight of your back and feet supported by the chair or floor for 30 seconds."
      ],
      "koT": "고강도 경계 모드 — 먼저 3분 시각 오리엔팅으로 경보를 낮추세요",
      "koD": "위협 감지 시스템이 나를 지키려고 초과 근무 중입니다. 머리로 \"진정해\"라고 말하기보다, 눈과 목을 천천히 움직여 지금 공간이 안전하다는 증거를 몸에 직접 보여주세요.",
      "koS": "\"나를 지키려 애써줘서 고마워, 신경계야. 방금 주변을 확인했어—지금 이 순간 여기엔 어떤 위기도 없어.\"",
      "koL": [
        "고개를 좌우와 어깨 너머로 천천히 돌리며 방 안의 평범한 사물 3곳에 시선을 머무르세요.",
        "어금니 사이를 2mm 띄우고 혀 힘을 뺀 뒤, 들이마시는 숨보다 2배 길게 내쉬세요.",
        "의자와 바닥이 내 등과 발을 단단히 받치고 있는 무게감을 30초간 느껴보세요."
      ],
      "zhT": "高度警戒防卫模式 — 先做 3 分钟视觉定向扫描",
      "zhD": "你的威胁侦测系统正在超负荷保护你。硬对自己说“别紧张”往往无效——缓慢转动脖颈与视线，亲眼向大脑证明此刻房间安全。",
      "zhS": "“谢谢你努力保护我，神经系统。我已经环顾过房间——此时此刻，这里没有任何紧急危险。”",
      "zhL": [
        "缓慢向左、向右、越过肩头看身后——让视线在 3 件中性日常物品上停留片刻。",
        "把下颌松开 2 毫米，舌尖离开上颚，呼气时长拉到吸气的两倍。",
        "花 30 秒专注感受背部与双脚稳稳靠在椅背和地面上的实感。"
      ],
      "jaT": "高警戒ガードモード — まず3分間の視覚オリエンテーションを実行",
      "jaD": "脅威検知システムがあなたを守るためフル稼働しています。「リラックスして」と唱えるより、首と目でゆっくり部屋を見渡し安全を脳に伝えましょう。",
      "jaS": "「守ろうとしてくれてありがとう、私の神経系。部屋を見渡したよ——今ここには緊急事態はない。」",
      "jaL": [
        "ゆっくり左・右・肩越しに振り返り、中立な日常の物3つに視線を留める。",
        "顎の力を2ミリ抜き、舌を上顎から離して吸う2倍の長さで吐く。",
        "椅子と床に支えられた背中・足裏の重みを30秒間じっくり感じる。"
      ],
      "esT": "Modo guardia en alerta alta — Haz primero 3 minutos de orientación visual",
      "esD": "Tu sistema de detección de amenazas trabaja horas extra para protegerte. Decirte \"relájate\" casi nunca funciona; muestra despacio a tus ojos y cuello que la sala está tranquila.",
      "esS": "\"Gracias por intentar protegerme, sistema nervioso. Ya revisé la habitación: aquí y ahora no hay ninguna emergencia.\"",
      "esL": [
        "Gira la cabeza despacio a izquierda, derecha y sobre tus hombros; deja que la vista repose en 3 objetos neutros.",
        "Separa 2 mm la mandíbula, despega la lengua del paladar y exhala el doble de tiempo de lo que inhalas.",
        "Siente durante 30 segundos el peso firme de tu espalda y pies sostenidos por la silla o el suelo."
      ],
      "ptT": "Modo guarda em alerta alto — Faça 3 minutos de orientação visual primeiro",
      "ptD": "Seu sistema de detecção de ameaças está em hora extra para proteger você. Mandar-se \"apenas relaxar\" raramente funciona; mostre devagar aos olhos e pescoço que o ambiente está seguro.",
      "ptS": "\"Obrigado por tentar me proteger, sistema nervoso. Já olhei o ambiente — aqui e agora não há nenhuma emergência.\"",
      "ptL": [
        "Vire a cabeça devagar para a esquerda, direita e por cima dos ombros — deixe os olhos pousarem em 3 objetos neutros.",
        "Solte o maxilar 2mm, deixe a língua descansar longe do céu da boca e expire o dobro do tempo que inspira.",
        "Sinta por 30 segundos o peso firme das suas costas e pés apoiados na cadeira ou no chão."
      ],
      "deT": "Hochalarm-Schutzmodus — Zuerst 3 Minuten visuell orientieren",
      "deD": "Dein Gefahrensystem macht Überstunden, um dich zu schützen. „Entspann dich“ hilft selten – zeige Augen und Nacken langsam, dass der Raum sicher ist.",
      "deS": "„Danke, dass du mich schützen willst, Nervensystem. Ich habe den Raum geprüft – hier und jetzt gibt es keinen Notfall.“",
      "deL": [
        "Kopf langsam links, rechts und über die Schulter drehen – Blick auf 3 neutralen Objekten ruhen lassen.",
        "Kiefer 2 mm lösen, Zunge vom Gaumen nehmen und doppelt so lang aus- wie einatmen.",
        "30 Sekunden bewusst das Gewicht von Rücken und Füßen auf Stuhl und Boden spüren."
      ],
      "frT": "Mode vigie haute alerte — Faites d’abord 3 minutes d’orientation visuelle",
      "frD": "Votre détecteur de danger tourne à plein régime pour vous protéger. Montrez doucement à vos yeux et votre nuque que la pièce est sûre ici et maintenant.",
      "frS": "« Merci de chercher à me protéger, système nerveux. J’ai regardé autour de moi : ici et maintenant, il n’y a aucune urgence. »",
      "frL": [
        "Tournez lentement la tête à gauche, à droite et derrière vous en posant le regard sur 3 objets neutres.",
        "Relâchez la mâchoire de 2 mm, décollez la langue du palais et expirez deux fois plus longtemps.",
        "Ressentez 30 secondes le poids solide de votre dos et de vos pieds soutenus."
      ]
    },
    "mid": {
      "enT": "Elevated Background Radar — Soften Bracing Before Fatigue Hits",
      "enD": "You are functioning well, yet low-grade bracing is quietly draining your afternoon energy. Two 60-second shoulder-and-gaze resets will noticeably restore calm.",
      "enS": "\"I do not need to predict everyone’s mood right now—I can stay in my own steady breath.\"",
      "enL": [
        "Widen your gaze from the narrow screen to the edges of the room (peripheral vision calms the amygdala).",
        "Roll your shoulders up for 3 seconds, then drop them completely on a slow sigh.",
        "Mute non-essential notification sounds for the next 2 hours."
      ],
      "koT": "배경 경계 활성 구간 — 피로가 쌓이기 전에 긴장을 풀어주세요",
      "koD": "일상은 잘 굴러가지만 은은한 긴장 유지가 오후 에너지를 조용히 빼앗고 있습니다. 60초짜리 어깨·시선 리셋 2번만으로도 체감 피로가 확 줄어듭니다.",
      "koS": "\"지금 모든 사람의 기분을 미리 예측할 필요 없어—나는 내 차분한 호흡 안에 머물러도 괜찮아.\"",
      "koL": [
        "좁은 화면에서 시선을 떼어 방 양쪽 끝까지 넓게 바라보세요(주변 시야는 편도체를 진정시킵니다).",
        "어깨를 3초간 귀 쪽으로 올렸다가 긴 한숨과 함께 툭 떨어뜨리세요.",
        "앞으로 2시간 동안 비필수 알림 소리를 무음으로 전환하세요."
      ],
      "zhT": "背景雷达偏高 — 趁疲劳袭来前先松开隐性紧绷",
      "zhD": "你运转良好，但低强度紧绷正悄悄耗光下午精力。做两次 60 秒松肩与拓宽视野就能明显回血。",
      "zhS": "“现在我不需要预测每个人的情绪——我可以安稳待在自己的呼吸里。”",
      "zhL": [
        "把视线从狭窄屏幕拓宽到房间四角（周边视野会直接安抚杏仁核）。",
        "双肩向上提紧 3 秒，再随着一声长叹彻底松落。",
        "接下来的 2 小时静音所有非必要提示音。"
      ],
      "jaT": "背景レーダーやや高め — 疲れが溜まる前に隠れた力みを緩める",
      "jaD": "普段通り動けていますが微細な緊張が午後の体力を削っています。60秒の肩と視野リセット2回で大きく軽くなります。",
      "jaS": "「今全員の機嫌を予測しなくていい——自分の穏やかな呼吸にとどまろう。」",
      "jaL": [
        "狭い画面から部屋の四隅へ視野を広げる（周辺視野が扁桃体を落ち着かせる）。",
        "肩を3秒上げてから長いため息とともにストンと落とす。",
        "次の2時間は不要な通知音をオフにする。"
      ],
      "esT": "Radar de fondo elevado — Suaviza la tensión antes de que llegue la fatiga",
      "esD": "Funcionar funcionas bien, pero una tensión sutil drena tu energía de la tarde. Dos pausas de 60 s en hombros y mirada devuelven mucha calma.",
      "esS": "\"No necesito predecir el ánimo de todos ahora mismo; puedo quedarme en mi propia respiración serena.\"",
      "esL": [
        "Amplía tu mirada desde la pantalla estrecha hacia los bordes de la habitación (la visión periférica calma la amígdala).",
        "Sube los hombros 3 segundos y suéltalos por completo en un suspiro lento.",
        "Silencia sonidos de notificaciones no esenciales durante las próximas 2 horas."
      ],
      "ptT": "Radar de fundo elevado — Alivie a tensão antes que a fadiga bata",
      "ptD": "Você segue funcionando bem, mas uma trava muscular leve drena sua energia da tarde. Dois resets de 60s de ombros e olhar restauram bem a calma.",
      "ptS": "\"Não preciso prever o humor de todo mundo agora — posso ficar na minha própria respiração calma.\"",
      "ptL": [
        "Abra o foco dos olhos da tela estreita para as bordas da sala (visão periférica acalma a amígdala).",
        "Suba os ombros por 3 segundos e solte totalmente num suspiro lento.",
        "Silencie sons de notificações não essenciais pelas próximas 2 horas."
      ],
      "deT": "Erhöhtes Hintergrund-Radar — Grundspannung früh lösen",
      "deD": "Du funktionierst gut, doch leise Daueranspannung zieht Energie. Zwei 60-Sekunden-Schulter-und-Blick-Resets helfen spürbar.",
      "deS": "„Ich muss gerade niemandes Stimmung vorhersagen – ich bleibe bei meinem ruhigen Atem.“",
      "deL": [
        "Blick vom engen Bildschirm in die Raumränder weiten (peripheres Sehen beruhigt die Amygdala).",
        "Schultern 3 Sekunden hochziehen und mit langem Seufzer komplett fallen lassen.",
        "Unwichtige Benachrichtigungstöne für 2 Stunden stummschalten."
      ],
      "frT": "Radar de fond élevé — Relâchez la tension avant la fatigue",
      "frD": "Vous gérez bien, mais une crispation discrète draine votre après-midi. Deux resets de 60s restaurent vite votre calme.",
      "frS": "« Je n’ai pas besoin d’anticiper l’humeur de chacun maintenant : je reste ancré(e) dans mon souffle. »",
      "frL": [
        "Élargissez votre regard de l’écran vers les bords de la pièce (la vision périphérique apaise l’amygdale).",
        "Montez les épaules 3 secondes puis relâchez-les totalement sur un long soupir.",
        "Coupez les sons de notifications non essentiels pour 2 heures."
      ]
    },
    "high": {
      "enT": "Settled Safety Baseline — Steady Rest & Open Presence",
      "enD": "Your nervous system registers genuine safety right now. Savor this calm for 20 seconds so your brain stores a clear reference point for busier days.",
      "enS": "\"Calm is safe. I can enjoy this quiet moment without scanning for what might go wrong next.\"",
      "enL": [
        "Notice how relaxed shoulders and easy breathing feel in your body right now.",
        "Protect consistent wind-down rituals before sleep.",
        "Keep checking in briefly after loud or crowded days."
      ],
      "koT": "안정된 안전 기저선 — 편안한 휴식과 열린 현재 감각",
      "koD": "신경계가 지금의 안전함을 온전히 느끼고 있습니다. 바쁜 날에 다시 꺼내 쓸 수 있도록 이 평온한 몸의 감각을 20초간 천천히 음미해 두세요.",
      "koS": "\"평온함은 안전해. 다음에 무슨 일이 생길지 미리 경계하지 않고 지금의 고요함을 그대로 누려도 괜찮아.\"",
      "koL": [
        "지금 편안하게 내려온 어깨와 부드러운 호흡의 감각을 몸에 기억해 두세요.",
        "잠들기 전 조용한 진정 루틴을 꾸준히 지켜주세요.",
        "시끄럽거나 사람이 많았던 날 저녁엔 2분 오리엔팅으로 깔끔히 정리하세요."
      ],
      "zhT": "安稳安全基线 — 放松休息与敞开临在",
      "zhD": "你的神经系统此刻真切感知到了安全。停留体会 20 秒，让大脑把这份平静存成忙碌日子的参考锚点。",
      "zhS": "“平静是安全的。我可以安心享受这一刻安静，不必扫描接下来会出什么事。”",
      "zhL": [
        "此刻静静感受放松的双肩与顺畅的呼吸在身体里的触感。",
        "继续守护规律的睡前放松仪式。",
        "在嘈杂拥挤的日子后简短做一次体感核对。"
      ],
      "jaT": "落ち着いた安全ベースライン — 穏やかな休息と開かれた今",
      "jaD": "神経系がいま確かな安全を受け取っています。20秒味わって忙しい日の基準点として記憶しましょう。",
      "jaS": "「静けさは安全だ。次に何が起きるか探らず、この穏やかな瞬間を楽しんでいい。」",
      "jaL": [
        "今の緩んだ肩と楽な呼吸の感覚を身体で20秒味わう。",
        "就寝前の一貫したクールダウン習慣を守る。",
        "騒がしい日の後に短いチェックインを続ける。"
      ],
      "esT": "Base estable de seguridad — Descanso sereno y presencia abierta",
      "esD": "Tu sistema nervioso registra seguridad genuina ahora mismo. Saborea esta calma 20 segundos para guardar una referencia clara.",
      "esS": "\"Estar en calma es seguro. Puedo disfrutar este momento quieto sin buscar qué podría salir mal.\"",
      "esL": [
        "Nota cómo se sienten ahora en tu cuerpo los hombros relajados y la respiración fácil.",
        "Protege rituales constantes de desaceleración antes de dormir.",
        "Haz un chequeo breve tras días ruidosos o muy concurridos."
      ],
      "ptT": "Base estável de segurança — Descanso sereno e presença aberta",
      "ptD": "Seu sistema nervoso registra segurança genuína agora. Saboreie essa calma por 20 segundos para gravar uma referência clara para dias corridos.",
      "ptS": "\"A calma é segura. Posso aproveitar este momento quieto sem procurar o que pode dar errado.\"",
      "ptL": [
        "Perceba como ombros soltos e respiração leve se sentem no corpo agora.",
        "Proteja rituais consistentes de desaceleração antes de dormir.",
        "Faça breves check-ins após dias barulhentos ou cheios."
      ],
      "deT": "Gesicherte Ruhe-Basis — Entspannte Präsenz",
      "deD": "Dein Nervensystem spürt gerade echte Sicherheit. Genieße es 20 Sekunden bewusst als Anker für vollere Tage.",
      "deS": "„Ruhe ist sicher. Ich darf diesen stillen Moment genießen, ohne nach Problemen zu suchen.“",
      "deL": [
        "Bewusst spüren, wie entspannte Schultern und freier Atem sich anfühlen.",
        "Abendliche Ruhe-Rituale konstant schützen.",
        "Nach lauten Tagen kurz bei dir einchecken."
      ],
      "frT": "Socle de sécurité apaisé — Présence calme et ouverte",
      "frD": "Votre système nerveux enregistre une vraie sécurité en ce moment. Savourez 20 secondes ce repère de calme.",
      "frS": "« Le calme est sûr. Je peux savourer cet instant tranquille sans guetter ce qui pourrait mal tourner. »",
      "frL": [
        "Remarquez 20 secondes la sensation d’épaules relâchées et de souffle fluide.",
        "Protégez vos rituels réguliers d’apaisement avant le sommeil.",
        "Faites un bref point après les journées bruyantes ou denses."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_hypervig_v1";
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
      window.gtag('event', "hypervigilance_reset_complete", {
        tool_slug: "hypervigilance-safety-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/hypervigilance-safety-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "hypervigilance-safety-reset",
        filename: 'dopabrain-hypervigilance-safety-reset-card.png',
        badge: "STAND DOWN THE ALARM • 3-MIN ORIENTING",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#14b8a6",
        accent2: "#0ea5e9"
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
