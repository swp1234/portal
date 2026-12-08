/* Emotional Trigger & 60-Second Response Decoder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Emotional Trigger Decoder & 60-Second Response Pause | DopaBrain",
    "metaDesc": "Free 12-language Emotional Trigger Decoder. Identify what activated a sudden emotional spike across 5 core wound signals locally and get a calm 60-second response-pause script.",
    "keywords": "emotional trigger decoder, why did i get triggered, emotional triggers worksheet, 60 second pause script, trauma trigger response, dopabrain",
    "kicker": "TRIGGER CLARITY & 60-SECOND PAUSE",
    "heroTitle": "Emotional Trigger & 60-Second Response Decoder",
    "heroLead": "Did a small comment, tone shift, or delay suddenly feel 10x bigger than the moment? Rate 5 core trigger signals privately to separate the old alarm from today’s reality and choose a calm response.",
    "chip1": "5 Trigger Wounds",
    "chip2": "60s Pause Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK TRIGGER INTENSITY (1 = CALM, 5 = SPIKING)",
    "step1Title": "Which emotional alarm bells are ringing loudest right now?",
    "step1Sub": "Your ratings stay strictly inside your browser—zero private notes are ever uploaded.",
    "inputLabel": "Optional: 1 neutral fact about what actually happened (100% local):",
    "inputPlaceholder": "Example: They answered briefly while busy—not proof they are angry at me",
    "ctaBtn": "Decode Trigger & Build Pause Plan",
    "resultBadge": "STEP 2 • YOUR CALM TRIGGER DECODER CARD",
    "noteTitle": "My Present-Time Neutral Fact Anchor",
    "meterLabel": "Current Groundedness Margin",
    "scriptTitle": "60-Second Pause Script Before Replying",
    "stepsTitle": "3 Steps to Respond Instead of React",
    "stickyTitle": "Does this spike feel like an older memory flooding in?",
    "stickySub": "Walk through 6 present-time flashback grounding anchors",
    "stickyBtn": "6-Step Grounding →",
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
    "title": "감정 트리거 해독기 & 60초 반응 브레이크 | DopaBrain",
    "metaDesc": "사소한 말투나 표정에 갑자기 감정이 10배로 커졌나요? 5가지 핵심 감정 트리거 신호를 로컬에서 점검하고 후회 없는 60초 대응 스크립트를 받아보세요.",
    "kicker": "감정 방아쇠 해독 & 60초 반응 브레이크",
    "heroTitle": "감정 트리거 해독기 & 60초 반응 포즈",
    "heroLead": "작은 말 한마디나 무심한 태도에 가슴이 쿵 내려앉거나 화가 치밀었나요? 5가지 핵심 트리거 신호를 비공개로 점검해 과거 경보와 현재 사실을 분리하세요.",
    "chip1": "5가지 핵심 트리거",
    "chip2": "60초 대응 문장",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 지금 울리는 감정 경보 점검 (1 = 평온, 5 = 급상승)",
    "step1Title": "지금 순간 가장 강하게 건드려진 감각은 무엇인가요?",
    "step1Sub": "모든 입력은 내 기기 안에서만 처리되며 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 해석을 빼고 지금 일어난 객관적 사실 1가지 (100% 로컬):",
    "ctaBtn": "트리거 해독 & 60초 대응 플랜 생성",
    "resultBadge": "2단계 • 나의 감정 트리거 해독 카드",
    "noteTitle": "지금 시점의 객관적 사실 앵커",
    "meterLabel": "현재 감정 여유도",
    "scriptTitle": "바로 반응하기 전 쓰는 60초 포즈 문장",
    "stepsTitle": "충동 반응 대신 선택으로 바꾸는 3단계",
    "stickyTitle": "오래된 기억이 한꺼번에 밀려오는 느낌인가요?",
    "stickySub": "6단계 현재 시점 그라운딩으로 안전하게 돌아오세요",
    "stickyBtn": "6단계 그라운딩 →",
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
    "title": "情绪触发点解码与60秒暂停器 | DopaBrain",
    "heroTitle": "情绪触发点解码器",
    "ctaBtn": "解码触发点并生成暂停方案",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "感情トリガー・デコーダー（60秒ポーズ） | DopaBrain",
    "heroTitle": "感情トリガー・デコーダー",
    "ctaBtn": "トリガーを解読する",
    "back": "← Wellness Lab"
  },
  "es": {
    "chip3": "100% privado (local)",
    "skip": "Ir a la herramienta",
    "back": "← Mental Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar Tarjeta Resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar Guion",
    "shareBtn": "Compartir",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso de autorreflexión editorial:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión; no constituye diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "copied": "¡Plan copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta resumen 1080×1920 guardada!",
    "title": "Decodificador de Detonantes Emocionales y Pausa de 60s | DopaBrain",
    "metaDesc": "Decodificador de detonantes emocionales en 12 idiomas. Identifica qué activó tu pico emocional en 5 señales y obtén un guion tranquilo de pausa de 60s.",
    "keywords": "decodificador detonantes emocionales, por que me altere, pausa 60 segundos, gestion emocional, dopabrain",
    "kicker": "CLARIDAD ANTE DETONANTES • PAUSA DE 60S",
    "heroTitle": "Decodificador de Detonantes Emocionales",
    "heroLead": "¿Un comentario breve, cambio de tono o silencio se sintió 10 veces más grande que el momento real? Puntúa 5 señales para separar la vieja alarma de la realidad actual.",
    "chip1": "5 heridas detonantes",
    "chip2": "Guion de pausa 60s",
    "step1Badge": "PASO 1 • MIDE LA INTENSIDAD DEL DETONANTE (1 = CALMA, 5 = PICO)",
    "step1Title": "¿Qué alarmas emocionales suenan más fuerte ahora mismo?",
    "step1Sub": "Tus respuestas quedan estrictamente en tu navegador; nunca se suben notas privadas.",
    "inputLabel": "Opcional: 1 hecho neutro sobre lo ocurrido sin interpretarlo (100% local):",
    "inputPlaceholder": "Ejemplo: Respondió breve porque estaba ocupado — no demuestra enfado conmigo",
    "ctaBtn": "Decodificar Detonante y Crear Pausa",
    "resultBadge": "PASO 2 • TU TARJETA DE CLARIDAD EMOCIONAL",
    "noteTitle": "Mi Ancla de Hecho Neutro Presente",
    "meterLabel": "Margen Actual de Calma y Arraigo",
    "scriptTitle": "Guion de Pausa de 60s Antes de Responder",
    "stepsTitle": "3 Pasos para Responder en Lugar de Reaccionar",
    "stickyTitle": "¿Este pico se siente como un recuerdo antiguo desbordado?",
    "stickySub": "Recorre 6 anclas somáticas para volver al presente",
    "stickyBtn": "Grounding 6 pasos →"
  },
  "pt": {
    "chip3": "100% privado (local)",
    "skip": "Ir para a ferramenta",
    "back": "← Mental Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Salvar Card Resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar Script",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências Psicológicas e Científicas",
    "discTitle": "Aviso de autorreflexão editorial:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão; não substitui diagnóstico clínico nem tratamento médico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "copied": "Plano copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card resumo 1080×1920 salvo!",
    "title": "Decodificador de Gatilhos Emocionais e Pausa de 60s | DopaBrain",
    "metaDesc": "Decodificador de gatilhos emocionais em 12 idiomas. Identifique o que disparou sua reação em 5 sinais e receba um script calmo de pausa de 60s.",
    "keywords": "decodificador gatilhos emocionais, pausa 60 segundos, regulacao emocional, dopabrain",
    "kicker": "CLAREZA DE GATILHOS • PAUSA DE 60S",
    "heroTitle": "Decodificador de Gatilhos Emocionais",
    "heroLead": "Um comentário curto, mudança de tom ou silêncio pareceu 10x maior que o momento? Avalie 5 sinais de gatilho no navegador para separar o alarme antigo do fato presente.",
    "chip1": "5 gatilhos centrais",
    "chip2": "Script pausa 60s",
    "step1Badge": "PASSO 1 • MEÇA A INTENSIDADE DO GATILHO (1 = CALMO, 5 = PICO)",
    "step1Title": "Quais alarmes emocionais estão tocando mais alto agora?",
    "step1Sub": "Suas notas ficam estritamente no navegador — nada pessoal é enviado.",
    "inputLabel": "Opcional: 1 fato neutro sobre o que realmente aconteceu (100% local):",
    "inputPlaceholder": "Exemplo: Respondeu curto porque estava ocupado — não prova que está com raiva",
    "ctaBtn": "Decodificar Gatilho e Criar Pausa",
    "resultBadge": "PASSO 2 • SEU CARTÃO DE CLAREZA EMOCIONAL",
    "noteTitle": "Minha Âncora de Fato Neutro Presente",
    "meterLabel": "Margem Atual de Presença e Calma",
    "scriptTitle": "Script de Pausa de 60s Antes de Responder",
    "stepsTitle": "3 Passos para Responder em Vez de Reagir",
    "stickyTitle": "Esse pico parece uma memória antiga transbordando?",
    "stickySub": "Use 6 âncoras sensoriais para voltar ao momento presente",
    "stickyBtn": "Grounding 6 passos →"
  },
  "de": {
    "title": "Emotions-Trigger-Decoder & 60s-Pause | DopaBrain",
    "heroTitle": "Emotions-Trigger-Decoder",
    "ctaBtn": "Trigger entschlüsseln",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Décodeur de Déclencheurs Émotionnels (60s) | DopaBrain",
    "heroTitle": "Décodeur de Déclencheurs",
    "ctaBtn": "Décoder le déclencheur",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Декодер эмоциональных триггеров (60с) | DopaBrain",
    "heroTitle": "Декодер триггеров",
    "ctaBtn": "Расшифровать триггер",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "इमोशनल ट्रिगर डिकोडर (60-सेकंड पॉज़) | DopaBrain",
    "heroTitle": "इमोशनल ट्रिगर डिकोडर",
    "ctaBtn": "ट्रिगर डिकोड करें",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Dekoder Pemicu Emosi & Jeda 60 Detik | DopaBrain",
    "heroTitle": "Dekoder Pemicu Emosi",
    "ctaBtn": "Dekode Pemicu Sekarang",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Duygusal Tetikleyici Çözücü (60s Mola) | DopaBrain",
    "heroTitle": "Duygusal Tetikleyici Çözücü",
    "ctaBtn": "Tetikleyiciyi Çöz",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "unheard",
    "en": "Feeling Dismissed or Unheard — Being talked over, brushed off, or minimized",
    "ko": "무시·경청 부재 — 내 말이 끊기거나 대수롭지 않게 넘겨진 느낌",
    "zh": "被忽视或打断 — 说话被插嘴、敷衍或轻描淡写打发",
    "ja": "軽視・無視された感覚 — 話を遮られたり軽く扱われたりした",
    "de": "Überhört oder abgetan — Unterbrochen, abgewimmelt oder kleingeredet werden",
    "fr": "Sentiment d’être ignoré — Interrompu, balayé d’un revers ou minimisé",
    "es": "Sentirse ignorado/a — Interrumpido/a, minimizado/a o descartado/a",
    "pt": "Sentir-se ignorado(a) — Interrompido(a), minimizado(a) ou descartado(a)"
  },
  {
    "id": "criticized",
    "en": "Sharp Criticism / Shame Alarm — Sensing disapproval, blame, or \"not good enough\"",
    "ko": "비판·수치심 경보 — 질책이나 실망의 기색에 즉각 위축되거나 방어적이 됨",
    "zh": "尖锐批评与羞耻警报 — 感到指责、否定或“我不够好”",
    "ja": "鋭い批判・恥アラーム — 責められている・十分でないという強い痛み",
    "de": "Scharfe Kritik / Schamalarm — Vorwurf, Missbilligung oder „nicht gut genug“",
    "fr": "Critique vive / alarme de honte — Ressentir blâme ou « pas assez bien »",
    "es": "Alarma de crítica o vergüenza — Percibir desaprobación o sensación de «no bastar»",
    "pt": "Alarme de crítica ou vergonha — Perceber desaprovação ou “não sou bom o bastante”"
  },
  {
    "id": "controlled",
    "en": "Loss of Autonomy — Feeling cornered, micromanaged, or forced to comply",
    "ko": "통제감 상실 — 선택권 없이 밀리거나 간섭받는 느낌에 반발심이 치솟음",
    "zh": "失去自主权 — 感到被逼到墙角、微观控制或被迫服从",
    "ja": "自律性の喪失 — 追い詰められたり細かく管理・強制されたりする感覚",
    "de": "Autonomieverlust — Eingeengt, mikrogemanagt oder zum Nachgeben gedrängt",
    "fr": "Perte d’autonomie — Se sentir coincé, micro-managé ou forcé d’obéir",
    "es": "Pérdida de autonomía — Sentirse acorralado/a, microgestionado/a o forzado/a",
    "pt": "Perda de autonomia — Sentir-se encurralado(a), cobrado(a) ou forçado(a)"
  },
  {
    "id": "abandoned",
    "en": "Disconnection / Coldness — Sudden silence, distance, or feeling left out",
    "ko": "단절·소외 경보 — 갑작스러운 냉랭함이나 거리감에 버려질 것 같은 불안",
    "zh": "疏离与冷漠 — 突然沉默、拉远距离或被排除在外",
    "ja": "断絶・冷たさ — 急な沈黙・距離・仲間外れの感覚",
    "de": "Distanz / Kälte — Plötzliches Schweigen, Rückzug oder Ausgrenzung",
    "fr": "Déconnexion / froideur — Silence soudain, distance ou sentiment d’exclusion",
    "es": "Desconexión / frialdad — Silencio repentino, distancia o sentirse excluido/a",
    "pt": "Desconexão / frieza — Silêncio repentino, distância ou sensação de exclusão"
  },
  {
    "id": "overloaded",
    "en": "Sensory & Demand Overload — Too many requests hitting an already depleted brain",
    "ko": "과부하 폭발 — 이미 지친 상태에서 추가 요구가 들어와 인내심이 끊어짐",
    "zh": "感官与要求过载 — 本就电量告急的大脑又涌入过多需求",
    "ja": "感覚と要求の過負荷 — すでに疲れた脳へ次々要求が押し寄せる",
    "de": "Reiz- & Anforderungsflut — Zu viele Bitten treffen ein erschöpftes Gehirn",
    "fr": "Surcharge de demandes — Trop de requêtes sur un cerveau déjà vidé",
    "es": "Saturación sensorial y de exigencias — Más pedidos sobre un cerebro ya agotado",
    "pt": "Sobrecarga sensorial e de demandas — Pedidos extras num cérebro já esgotado"
  }
];
  var TIERS = {
  "low": {
    "enT": "High-Intensity Trigger Surge — Delay Any Reply for 20 Minutes",
    "koT": "고강도 트리거 급상승 — 지금 20분간 답변을 멈추세요",
    "enD": "Your nervous system is in full defense mode right now. Any text or conversation sent during a high-adrenaline wave usually escalates regret. Let the 90-second chemical surge clear first.",
    "koD": "지금 신경계가 완전 방어 모드에 들어갔습니다. 아드레날린이 치솟은 상태에서 보내는 답장은 후회로 이어지기 쉽습니다. 먼저 생리적 파도를 가라앉히세요.",
    "enS": "\"I want to respond thoughtfully rather than react in the heat of the moment. Give me 20 minutes to collect my thoughts and I will get right back to you.\"",
    "koS": "\"감정이 올라온 상태에서 성급하게 답하고 싶지 않아요. 20분만 생각을 정리한 뒤 차분하게 다시 이야기할게요.\"",
    "enL": [
      "Drop your shoulders, unclench your jaw, and take 3 double-inhale physiological sighs.",
      "Write the raw unfiltered reaction in a private note—do NOT send it.",
      "Ask: \"What is 10% true about today, and what is 90% an old memory?\""
    ],
    "koL": [
      "어깨와 턱 힘을 풀고 코로 두 번 들이마신 뒤 길게 내쉬는 호흡을 3회 반복하세요.",
      "당장 하고 싶은 말은 전송하지 말고 개인 메모장에만 적어 감정을 배출하세요.",
      "\"지금 반응의 10%는 현재 사건이고, 90%는 과거 상처가 아닐까?\" 스스로 물어보세요."
    ],
    "zhT": "高强度情绪触发浪峰 — 所有回复强制延迟 20 分钟",
    "zhD": "你的神经系统正处于全面防卫模式。在肾上腺素高峰发出的消息几乎都会加剧后悔。先让 90 秒化学浪潮自然褪去。",
    "zhS": "“我希望深思熟虑后再回应，而不是在气头上冲动反应。给我 20 分钟整理思绪，马上回复你。”",
    "zhL": [
      "沉下双肩、松开牙关，做 3 次双吸长呼生理叹息。",
      "把未经修饰的原始情绪写进私人离线备忘录——绝不点发送。",
      "问自己：“这股情绪里，哪 10% 属于今天，哪 90% 是旧记忆回响？”"
    ],
    "jaT": "強いトリガー急上昇 — すべての返信を20分間保留する",
    "jaD": "神経系が完全防衛モードです。アドレナリンの波で送る言葉は後悔を広げます。まず90秒の化学的ピークをやり過ごしましょう。",
    "jaS": "「勢いで反応せず丁寧に返したいので、気持ちを整理する時間を20分だけもらえるかな。落ち着いたらすぐ連絡するね。」",
    "jaL": [
      "肩を落とし顎を緩め、2回吸って長く吐く生理的ため息を3回行う。",
      "生の感情は自分だけのメモに書き出し、絶対に送信しない。",
      "「今日の事実は10%、昔の記憶の反応は90%では？」と静かに問いかける。"
    ],
    "deT": "Starker Trigger-Anstieg — Jede Antwort 20 Minuten verzögern",
    "deD": "Dein Nervensystem ist im Voll-Abwehrmodus. Nachrichten im Adrenalin-Peak erhöhen fast immer Reue. Lass erst die 90-Sekunden-Welle abklingen.",
    "deS": "„Ich möchte überlegt antworten statt aus dem Impuls zu reagieren. Gib mir 20 Minuten zum Sortieren, dann melde ich mich.“",
    "deL": [
      "Schultern senken, Kiefer lösen und 3 tiefe physiologische Seufzer machen.",
      "Die ungefilterte Reaktion privat notieren – NICHT absenden.",
      "Fragen: „Was sind 10 % heutige Realität und was 90 % alte Erinnerung?“"
    ],
    "frT": "Poussée intense de déclencheur — Différez toute réponse de 20 minutes",
    "frD": "Votre système nerveux est en défense totale. Répondre sous adrénaline crée presque toujours des regrets. Laissez retomber la vague de 90s.",
    "frS": "« Je préfère te répondre posément plutôt qu’à chaud. Donne-moi 20 minutes pour clarifier mes idées et je reviens vers toi. »",
    "frL": [
      "Relâchez épaules et mâchoire, puis faites 3 soupirs physiologiques doubles.",
      "Écrivez votre réaction brute dans une note privée sans l’envoyer.",
      "Demandez : « Quelle part (10 %) appartient à aujourd’hui, et quelle part (90 %) à un ancien souvenir ? »"
    ],
    "esT": "Oleada intensa de detonante — Aplaza cualquier respuesta 20 minutos",
    "esD": "Tu sistema nervioso está en defensa total. Contestar en pleno pico de adrenalina suele generar arrepentimiento; deja pasar la ola química de 90 segundos.",
    "esS": "«Quiero responder con cuidado y no desde el impulso del momento. Dame 20 minutos para ordenar mis ideas y te escribo enseguida.»",
    "esL": [
      "Baja los hombros, destensa la mandíbula y haz 3 suspiros fisiológicos (doble inhalación nasal, exhalación larga).",
      "Escribe tu reacción cruda en una nota privada — NO la envíes.",
      "Pregúntate: «¿Qué 10 % es real hoy y qué 90 % viene de una memoria pasada?»"
    ],
    "ptT": "Onda alta de gatilho — Adie qualquer resposta por 20 minutos",
    "ptD": "Seu sistema nervoso entrou em defesa total. Responder no pico de adrenalina costuma gerar arrependimento; deixe a onda química de 90s passar antes.",
    "ptS": "“Quero responder com calma e atenção, sem agir no calor do momento. Me dê 20 minutos para organizar o pensamento e já te retorno.”",
    "ptL": [
      "Solte os ombros, destrave o maxilar e faça 3 suspiros fisiológicos (duas puxadas pelo nariz, soltura bem longa).",
      "Escreva sua reação crua num rascunho privado — NÃO envie.",
      "Pergunte-se: “O que é 10% fato de hoje e o que é 90% memória antiga?”"
    ]
  },
  "mid": {
    "enT": "Active Trigger Ripple — Name the Core Need Before Speaking",
    "koT": "활성 트리거 파동 — 말하기 전에 핵심 욕구 1가지를 확인하세요",
    "enD": "You feel a noticeable sting, yet you still have enough prefrontal clarity to pause, name the underlying need (respect, clarity, breathing room), and make one clean request.",
    "koD": "따끔한 자극이 올라왔지만 아직 이성적 여유가 남아 있는 골든타임입니다. 비난 대신 내가 진짜 원하는 욕구(존중·명확성·여유)를 1문장으로 정리하세요.",
    "enS": "\"When that happened, I noticed myself getting tense because I really value clarity here. Could we slow down for a minute and align?\"",
    "koS": "\"방금 상황에서 내가 명확한 소통을 중요하게 여겨서 살짝 긴장됐어요. 잠깐 숨 고르고 서로 원하는 지점을 맞춰볼 수 있을까요?\"",
    "enL": [
      "Label the emotion in 2 words (\"I feel dismissed\" instead of \"You never listen\").",
      "Drink cold water or shift posture to signal physical safety.",
      "State 1 concrete request focused on the next step, not past scorekeeping."
    ],
    "koL": [
      "\"넌 항상 그래\" 대신 \"내가 방금 무시당한 느낌이 들었어\"처럼 내 감정 두 단어로 이름 붙이세요.",
      "차가운 물을 한 모금 마시거나 자세를 바꿔 몸의 긴장을 먼저 낮추세요.",
      "과거 잘못을 따지기보다 앞으로 원하는 구체적 행동 1가지만 요청하세요."
    ],
    "zhT": "活跃触发涟漪 — 开口前先点出核心需求",
    "zhD": "你感到明显刺痛，但前额叶仍足够清明，可以暂停一下，说出真正需求（尊重、清晰、喘息空间）并提出 1 个干净请求。",
    "zhS": "“刚才那件事发生时，我察觉自己一下紧绷起来，因为我在这里很看重清晰沟通。我们能放慢一分钟对齐一下吗？”",
    "zhL": [
      "用简短词命名情绪（说“我感到被忽视”，而非“你从不听我说话”）。",
      "喝口凉水或换个坐姿，向身体发出安全信号。",
      "提出 1 个面向下一步的具体请求，不翻旧账。"
    ],
    "jaT": "中程度のトリガー波 — 話す前に核心のニーズを言葉にする",
    "jaD": "チクリと反応していますが冷静さも保っています。根底のニーズ（尊重・明確さ・余白）を特定し1つだけ要望を伝えましょう。",
    "jaS": "「先ほどの場面で少し緊張してしまったんだ。ここでは明確さを大事にしたいから、1分だけゆっくり認識を合わせられるかな？」",
    "jaL": [
      "「いつも聞いてくれない」ではなく「軽く扱われたと感じた」と自分の感情を短く言語化する。",
      "冷たい水を飲むか姿勢を変えて身体に安全信号を送る。",
      "過去の採点ではなく次の一歩に向けた具体的お願いを1つ伝える。"
    ],
    "deT": "Aktive Trigger-Welle — Vor dem Sprechen das Kernbedürfnis benennen",
    "deD": "Es sticht spürbar, doch du hast genug Klarheit für eine kurze Pause und eine saubere Bitte um Respekt, Klarheit oder Luft.",
    "deS": "„Als das gerade passierte, merkte ich, wie ich anspannte, weil mir Klarheit wichtig ist. Können wir kurz langsamer machen und uns abstimmen?“",
    "deL": [
      "Gefühl kurz benennen („Ich fühle mich überhört“ statt „Du hörst nie zu“).",
      "Kaltes Wasser trinken oder Haltung wechseln für körperliche Ruhe.",
      "Eine konkrete Bitte für den nächsten Schritt stellen statt alte Rechnungen aufzumachen."
    ],
    "frT": "Onde active de déclencheur — Nommez le besoin clé avant de parler",
    "frD": "La piqûre est réelle, mais vous gardez assez de recul pour nommer votre besoin (respect, clarté, espace) et formuler une demande propre.",
    "frS": "« Quand cela s’est produit, j’ai senti la tension monter car je tiens à la clarté ici. On peut ralentir une minute pour s’aligner ? »",
    "frL": [
      "Nommez l’émotion en peu de mots (« Je me sens ignoré(e) » plutôt que « Tu n’écoutes jamais »).",
      "Buvez de l’eau fraîche ou changez de posture pour apaiser le corps.",
      "Formulez une demande concrète tournée vers la suite, sans ressortir le passé."
    ],
    "esT": "Activación moderada — Nombra tu necesidad central antes de hablar",
    "esD": "Notas el golpe emocional, pero conservas claridad prefrontal para pausar, nombrar qué necesitas y hacer una petición limpia.",
    "esS": "«Cuando pasó eso noté tensión porque valoro mucho la claridad aquí. ¿Podemos bajar un minuto el ritmo y alinearnos?»",
    "esL": [
      "Nombra la emoción en 2 palabras («me sentí desoído/a») sin acusar intenciones.",
      "Bebe agua fría o cambia de postura para marcar seguridad física.",
      "Haz 1 petición concreta orientada al siguiente paso, no a pasar factura."
    ],
    "ptT": "Oscilação ativa — Nomeie sua necessidade antes de falar",
    "ptD": "Você sente o incômodo, mas ainda tem clareza pré-frontal para pausar, nomear o que precisa e fazer um pedido limpo.",
    "ptS": "“Quando isso aconteceu percebi tensão em mim porque valorizo clareza aqui. Podemos desacelerar um minuto para alinhar?”",
    "ptL": [
      "Nomeie a emoção em 2 palavras (“me senti deixado de lado”) em vez de acusar intenções.",
      "Beba água fria ou mude de postura para sinalizar segurança física.",
      "Faça 1 pedido concreto voltado ao próximo passo, não a cobranças passadas."
    ]
  },
  "high": {
    "enT": "Grounded Window — High Clarity & Steady Self-Leadership",
    "koT": "안정적인 내성 창 — 높은 명료함과 차분한 자기 주도 상태",
    "enD": "Your nervous system is steady enough to read the situation accurately without hijacking. Capture what helped you stay regulated so you can reuse it on tougher days.",
    "koD": "신경계가 안정되어 상황을 과장 없이 바라볼 수 있는 상태입니다. 오늘 흔들리지 않게 도와준 요인을 기억해 두면 힘든 날의 자산이 됩니다.",
    "enS": "\"Thanks for sharing your perspective—let me reflect on that and share what works best on my side too.\"",
    "koS": "\"생각을 나눠줘서 고마워요. 내 입장에서도 잘 맞는 방향을 차분히 정리해서 같이 맞춰가 볼게요.\"",
    "enL": [
      "Respond directly using calm, observable facts.",
      "Notice subtle body tightness early before it builds.",
      "Keep protecting sleep and margin so your trigger threshold stays resilient."
    ],
    "koL": [
      "감정 추측 없이 관찰된 사실 중심으로 담백하게 소통하세요.",
      "어깨나 호흡이 얕아지는 미세 신호를 일찍 알아차리는 습관을 유지하세요.",
      "수면과 여유 시간을 지켜 감정 내성 한계선을 탄탄하게 유지하세요."
    ],
    "zhT": "安稳耐受窗口 — 高清明度与稳健自我引领",
    "zhD": "你的神经系统足够平稳，能够准确读懂局势而不被劫持。记下今天帮你稳住的小方法，留到更棘手的日子复用。",
    "zhS": "“谢谢你分享你的视角——让我消化一下，也和你同步一下我这边最顺畅的方式。”",
    "zhL": [
      "用平静、可观察的事实直接回应。",
      "留意身体最早出现的细微紧绷，趁早微调。",
      "继续守护睡眠与生活留白，保持情绪缓冲韧性。"
    ],
    "jaT": "安定した耐性領域 — 高い明晰さと落ち着いた自己リーダーシップ",
    "jaD": "感情に飲み込まれず状況を正確に読める状態です。今日落ち着きを保てたコツを覚えておきましょう。",
    "jaS": "「視点を共有してくれてありがとう。一度受け止めた上で、私側で進めやすい形も共有するね。」",
    "jaL": [
      "落ち着いた事実ベースで率直に応答する。",
      "身体のわずかな力みを初期段階でキャッチする。",
      "睡眠と余白を守りトリガー耐性を保ち続ける。"
    ],
    "deT": "Stabil im Toleranzfenster — Hohe Klarheit & ruhige Selbstführung",
    "deD": "Dein Nervensystem bleibt ruhig genug, um klar zu urteilen. Merk dir, was dich heute stabil gehalten hat.",
    "deS": "„Danke für deine Perspektive – ich lasse das kurz wirken und teile dann gern, was für meine Seite gut passt.“",
    "deL": [
      "Direkt und ruhig mit beobachtbaren Fakten antworten.",
      "Feine Körperspannung früh bemerken, bevor sie wächst.",
      "Schlaf und Puffer schützen, damit deine Ruhe-Schwelle stabil bleibt."
    ],
    "frT": "Fenêtre ancrée — Grande clarté et maîtrise de soi",
    "frD": "Votre système nerveux reste assez stable pour lire la situation avec justesse sans emballement.",
    "frS": "« Merci pour ton point de vue : je prends un instant pour y réfléchir et je te partage ce qui fonctionne le mieux de mon côté. »",
    "frL": [
      "Répondez directement avec des faits calmes et observables.",
      "Repérez tôt les légères tensions corporelles.",
      "Continuez à protéger sommeil et marges pour garder ce seuil résilient."
    ],
    "esT": "Ventana regulada — Alta claridad y liderazgo emocional",
    "esD": "Tu sistema nervioso está lo bastante estable para leer el momento sin secuestro emocional. Anota qué te ayudó hoy.",
    "esS": "«Gracias por compartir tu perspectiva; lo reflexiono y te cuento también qué funciona mejor de mi lado.»",
    "esL": [
      "Responde con calma usando hechos observables.",
      "Detecta tensiones corporales leves antes de que escalen.",
      "Sigue cuidando descanso y márgenes para mantener estable tu umbral."
    ],
    "ptT": "Janela estável — Alta clareza e autoliderança calma",
    "ptD": "Seu sistema nervoso está firme para ler a situação sem sequestro emocional. Guarde o que manteve você centrado(a) hoje.",
    "ptS": "“Obrigado(a) por compartilhar seu ponto — vou refletir com calma e também dividir o que funciona melhor do meu lado.”",
    "ptL": [
      "Responda de forma direta com base em fatos observáveis.",
      "Note tensões sutis cedo antes que cresçam.",
      "Continue protegendo sono e pausas para manter sua estabilidade."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_emo_trigger_v1";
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
      window.gtag('event', "emotional_trigger_complete", {
        tool_slug: "emotional-trigger-decoder",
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
      var shareUrl = "https://dopabrain.com/portal/tools/emotional-trigger-decoder.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "emotional-trigger-decoder",
        filename: 'dopabrain-emotional-trigger-decoder-card.png',
        badge: "TRIGGER CLARITY & 60-SECOND PAUSE",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#f43f5e",
        accent2: "#8b5cf6"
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
