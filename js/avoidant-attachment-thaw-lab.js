/* Avoidant Attachment Thaw & Space-With-Return Lab
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Avoidant Attachment Thaw & Space-With-Return Script Lab | DopaBrain",
    "metaDesc": "Free 12-language Avoidant Attachment Thaw Lab. Spot 5 emotional deactivation reflexes locally and replace silent ghosting with a calm \"Space With a Return Time\" message.",
    "keywords": "avoidant attachment healing tool, fear of engulfment script, deactivation strategies relationship, asking for space securely, disorganized attachment calm, dopabrain",
    "kicker": "AUTONOMY + CONNECTION • ZERO GHOSTING",
    "heroTitle": "Avoidant Attachment Thaw & Space-With-Return Lab",
    "heroLead": "Feeling suddenly suffocated right after a great weekend—and tempted to pull away in silence or hyper-focus on minor flaws? Rate 5 deactivation reflexes locally to protect space without hurting connection.",
    "chip1": "5 Deactivation Signs",
    "chip2": "Space+Return Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK DEACTIVATION URGE (1 = OPEN, 5 = PULLING AWAY)",
    "step1Title": "How strongly are these closeness-shutdown reflexes firing right now?",
    "step1Sub": "Needing solitude is healthy; disappearing in silence breaks trust. Everything stays local.",
    "inputLabel": "Optional: Exact time I can realistically reconnect after recharging (100% local):",
    "inputPlaceholder": "Example: Tomorrow at 7 PM after work once I have had a quiet solo evening",
    "ctaBtn": "Decode Urge & Build Space Script",
    "resultBadge": "STEP 2 • YOUR SECURE SPACE-WITH-RETURN PLAN",
    "noteTitle": "My Realistic Reconnection Anchor",
    "meterLabel": "Connection-Autonomy Balance",
    "scriptTitle": "Calm \"Space With a Return Time\" Script",
    "stepsTitle": "3 Secure Habits That Preserve Both Freedom & Trust",
    "stickyTitle": "Want to map both anxious & avoidant relationship triggers?",
    "stickySub": "Open the full Attachment Trigger Decoder in 12 languages",
    "stickyBtn": "Trigger Decoder →",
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
    "title": "회피형 애착 거리두기 해독 & 안전 공간 스크립트 랩 | DopaBrain",
    "metaDesc": "좋은 시간을 보낸 직후 갑자기 숨이 막히고 연락을 끊고 싶어지나요? 5가지 회피형 비활성화(Deactivation) 반사를 로컬에서 점검하고 \"돌아올 시각이 담긴 공간 요청\" 문장을 만드세요.",
    "kicker": "자율성과 연결의 균형 · 잠수 없는 휴식",
    "heroTitle": "회피형 애착 해독 & 안전 공간 요청 랩",
    "heroLead": "가까워질수록 오히려 답답해지거나 갑자기 상대의 단점이 크게 보이며 혼자만의 동굴로 숨고 싶어지나요? 5가지 회피 반사를 비공개로 점검해 관계를 지키며 숨 쉴 공간을 요청하세요.",
    "chip1": "5가지 회피 반사",
    "chip2": "복귀 시각 스크립트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 현재 거리두기 충동 점검 (1 = 편안함, 5 = 강하게 닫힘)",
    "step1Title": "지금 아래 회피·비활성화 신호가 얼마나 강하게 작동하고 있나요?",
    "step1Sub": "혼자만의 시간은 건강한 욕구입니다. 말없이 사라지지 않고 표현하면 신뢰가 자랍니다.",
    "inputLabel": "선택: 충전 후 실제로 다시 연락할 수 있는 구체적 시각 (100% 로컬):",
    "ctaBtn": "회피 충동 해독 & 안전 공간 문장 만들기",
    "resultBadge": "2단계 • 나의 자율성 + 신뢰 동시 보호 플랜",
    "noteTitle": "현실적으로 약속할 나의 재연결 시각",
    "meterLabel": "연결-자율성 균형 지수",
    "scriptTitle": "상대를 안심시키며 혼자 쉴 시간을 얻는 문장",
    "stepsTitle": "자유와 신뢰를 함께 지키는 3가지 안정형 습관",
    "stickyTitle": "불안형·회피형 애착 트리거를 함께 해독하고 싶나요?",
    "stickySub": "12개국어 애착 트리거 디코더에서 전체 대화문을 확인하세요",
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
    "title": "回避型依恋解冻与安全沟通实验室 | DopaBrain",
    "heroTitle": "回避型依恋解冻实验室",
    "ctaBtn": "生成温和空间话术",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "回避型愛着・安心スペース設計 | DopaBrain",
    "heroTitle": "回避型愛着ラボ",
    "ctaBtn": "安心メッセージを作成",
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
    "title": "Laboratorio Apego Evitativo y Guion de Espacio Seguro | DopaBrain",
    "metaDesc": "Detecta 5 reflejos de desactivación evitativa en local y reemplaza el silencio o ghosting por un mensaje tranquilo de «Espacio con Hora de Regreso».",
    "keywords": "apego evitativo guion, pedir espacio sin desaparecer, miedo al compromiso psicologia, dopabrain",
    "kicker": "AUTONOMÍA + CONEXIÓN • CERO GHOSTING",
    "heroTitle": "Deshielo del Apego Evitativo y Espacio Seguro",
    "heroLead": "¿Sientes agobio repentino tras un gran fin de semana y ganas de alejarte en silencio? Evalúa 5 reflejos de desactivación para cuidar tu espacio sin dañar el vínculo.",
    "chip1": "5 señales de desactivación",
    "chip2": "Guion espacio + regreso",
    "step1Badge": "PASO 1 • MIDE TU IMPULSO DE RETIRADA (1 = ABIERTO, 5 = CERRÁNDOSE)",
    "step1Title": "¿Con qué fuerza se activan hoy estos reflejos de desconexión?",
    "step1Sub": "Necesitar soledad es sano; desaparecer sin avisar rompe la confianza. Todo queda local.",
    "inputLabel": "Opcional: hora exacta en que podré reconectar tras recargar (100% local):",
    "inputPlaceholder": "Ejemplo: Mañana a las 19:00 tras salir del trabajo y descansar solo/a",
    "ctaBtn": "Decodificar Impulso y Crear Guion",
    "resultBadge": "PASO 2 • TU PLAN DE ESPACIO TRANSPARENTE",
    "noteTitle": "Mi Ancla Realista de Reconexión",
    "meterLabel": "Equilibrio Conexión–Autonomía",
    "scriptTitle": "Guion Tranquilo de «Espacio con Hora de Regreso»",
    "stepsTitle": "3 Hábitos Seguros para Cuidar Libertad y Confianza",
    "stickyTitle": "¿Quieres mapear también disparadores ansiosos y evitativos?",
    "stickySub": "Abre el Decodificador Completo de Apego en 12 idiomas",
    "stickyBtn": "Decodificador Apego →"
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
    "title": "Laboratório Apego Evitativo e Script de Espaço Seguro | DopaBrain",
    "metaDesc": "Identifique 5 reflexos de desativação evitativa no navegador e troque o sumiço silencioso por uma mensagem tranquila de «Espaço com Hora de Retorno».",
    "keywords": "apego evitativo script, pedir espaco sem sumir, medo de intimidade psicologia, dopabrain",
    "kicker": "AUTONOMIA + CONEXÃO • ZERO GHOSTING",
    "heroTitle": "Desgelo do Apego Evitativo e Espaço Seguro",
    "heroLead": "Sentindo sufoco repentino logo após um bom fim de semana e vontade de sumir em silêncio? Avalie 5 reflexos de desativação para proteger seu espaço sem ferir o vínculo.",
    "chip1": "5 sinais de desativação",
    "chip2": "Script espaço + retorno",
    "step1Badge": "PASSO 1 • MEÇA SEU IMPULSO DE AFASTAMENTO (1 = ABERTO, 5 = FECHANDO)",
    "step1Title": "Com que força esses reflexos de fechamento estão agindo agora?",
    "step1Sub": "Precisar de tempo só é saudável; sumir sem avisar destrói confiança. Tudo fica local.",
    "inputLabel": "Opcional: horário exato em que posso reconectar após recarregar (100% local):",
    "inputPlaceholder": "Exemplo: Amanhã às 19h após o trabalho e uma noite calma sozinho(a)",
    "ctaBtn": "Decodificar Impulso e Gerar Script",
    "resultBadge": "PASSO 2 • SEU PLANO DE ESPAÇO TRANSPARENTE",
    "noteTitle": "Minha Âncora Realista de Retorno",
    "meterLabel": "Equilíbrio Conexão–Autonomia",
    "scriptTitle": "Script Calmo de «Espaço com Hora de Retorno»",
    "stepsTitle": "3 Hábitos Seguros que Preservam Liberdade e Confiança",
    "stickyTitle": "Quer mapear gatilhos ansiosos e evitativos juntos?",
    "stickySub": "Abra o Decodificador Completo de Apego em 12 idiomas",
    "stickyBtn": "Decodificador Apego →"
  },
  "de": {
    "title": "Vermeidende-Bindung- & Raum-Lab | DopaBrain",
    "heroTitle": "Bindungs- & Raum-Lab",
    "ctaBtn": "Pause-Nachricht erstellen",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Labo Attachement Évitant & Espace | DopaBrain",
    "heroTitle": "Labo Attachement Évitant",
    "ctaBtn": "Créer mon message serein",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Лаборатория избегающей привязанности | DopaBrain",
    "heroTitle": "Лаборатория привязанности",
    "ctaBtn": "Создать фразу паузы",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "अवॉइडेंट अटैचमेंट व स्पेस लैब | DopaBrain",
    "heroTitle": "अवॉइडेंट अटैचमेंट लैब",
    "ctaBtn": "सुरक्षित स्पेस स्क्रिप्ट",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Lab Pemulihan Attachment Menghindar | DopaBrain",
    "heroTitle": "Lab Attachment Menghindar",
    "ctaBtn": "Buat Pesan Ruang Aman",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Kaçıngan Bağlanma Güvenli Alan Labı | DopaBrain",
    "heroTitle": "Kaçıngan Bağlanma Labı",
    "ctaBtn": "Güvenli Alan Metni",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "engulf_fear",
    "en": "Closeness Claustrophobia — Feeling suddenly trapped right after deep intimacy or big plans",
    "ko": "친밀감 답답함 — 즐겁고 가까워진 직후 오히려 자유를 잃을 것 같은 압박감이 밀려옴",
    "zh": "亲密窒息感 — 刚度过愉快的亲密时光，转头就突然觉得失去自由、喘不过气",
    "ja": "親密感への息苦しさ — 楽しい時間を過ごした直後に自由を奪われる圧迫感が出る",
    "de": "Nähe-Klaustrophobie — Plötzliches Eingeengtsein direkt nach tiefer Nähe oder Plänen",
    "fr": "Claustrophobie affective — Sentiment soudain d’étouffer juste après un moment proche",
    "es": "Claustrofobia tras cercanía — Sentirse atrapado/a justo después de intimidad o planes",
    "pt": "Claustrofobia pós-intimidade — Sentir-se preso(a) logo após grande proximidade"
  },
  {
    "id": "flaw_lens",
    "en": "Sudden Flaw-Finding — Zooming in on tiny habits or minor imperfections to justify pulling back",
    "ko": "급작스런 단점 확대 — 멀어질 명분을 찾듯 상대의 사소한 버릇이 갑자기 크게 거슬림",
    "zh": "突然放大缺点 — 像寻找抽离借口一样，突然对伴侣的小习惯格外挑剔",
    "ja": "急な欠点探し — 距離を置く理由を探すように相手の些細な癖が急に気になる",
    "de": "Plötzliche Fehlersuche — Kleine Macken vergrößern, um den Rückzug zu rechtfertigen",
    "fr": "Loupe à défauts — Zoomer soudain sur des détails mineurs pour justifier le retrait",
    "es": "Caza repentina de defectos — Ampliar manías menores para justificar alejarse",
    "pt": "Lupa súbita de defeitos — Focar em manias pequenas para justificar o recuo"
  },
  {
    "id": "silent_cave",
    "en": "Silent Cave Urge — Leaving messages unread for days rather than saying \"I need a quiet night\"",
    "ko": "침묵 동굴 충동 — \"오늘 혼자 쉬고 싶어\" 한마디 대신 읽씹·잠수로 거리를 벌리고 싶음",
    "zh": "沉默洞穴冲动 — 宁愿几天已读不回，也说不出一句“今晚我想独处充电”",
    "ja": "沈黙の洞窟衝動 — 「今夜は一人で休みたい」の代わりに未読・既読スルーしたくなる",
    "de": "Schweige-Höhlen-Impuls — Nachrichten tagelang ignorieren statt „Ich brauche Ruhe“ zu sagen",
    "fr": "Réflexe de la grotte — Laisser sans réponse plutôt que dire « j’ai besoin d’une soirée calme »",
    "es": "Refugio en silencio — Dejar mensajes sin leer días en lugar de pedir una noche tranquila",
    "pt": "Caverna silenciosa — Deixar mensagens sem resposta por dias em vez de pedir uma noite calma"
  },
  {
    "id": "hyper_indep",
    "en": "Hyper-Independence — Feeling uncomfortable asking for help or letting someone see stress",
    "ko": "과잉 독립심 — 힘든 모습이나 부탁을 꺼내는 게 약점 잡히는 것처럼 불편함",
    "zh": "过度独立防御 — 觉得开口求助或流露压力就像暴露软肋一样浑身不自在",
    "ja": "過剰な自立防御 — 助けを求めたり弱音を見せたりすることが弱みを見せるようで苦しい",
    "de": "Hyper-Unabhängigkeit — Unbehagen, um Hilfe zu bitten oder Stress sichtbar zu machen",
    "fr": "Hyper-indépendance — Malaise à demander de l’aide ou à montrer votre fatigue",
    "es": "Hiperindependencia — Incomodidad al pedir ayuda o mostrar vulnerabilidad",
    "pt": "Hiperindependência — Desconforto forte ao pedir ajuda ou mostrar fragilidade"
  },
  {
    "id": "conflict_exit",
    "en": "Emotional Flood Exit — Shutting down blankly when a partner expresses strong emotion",
    "ko": "감정 과부하 차단 — 상대가 감정을 강하게 표현하면 머리가 하얘지며 대화를 끝내고 싶음",
    "zh": "情绪洪流关机 — 对方情绪强烈时大脑一片空白，只想立刻结束对话逃离",
    "ja": "感情過負荷シャットダウン — 相手の強い感情に頭が真っ白になり会話を打ち切りたくなる",
    "de": "Emotionsflut-Abschaltung — Inneres Abschalten, sobald der Partner starke Gefühle zeigt",
    "fr": "Coupure sous charge émotionnelle — Se fermer net dès que l’autre exprime une forte émotion",
    "es": "Apagón en discusiones — Quedarse en blanco o desconectar cuando la pareja expresa emoción",
    "pt": "Apagão emocional no atrito — Desligar por dentro quando o parceiro expressa emoção forte"
  }
];
  var TIERS = {
  "low": {
    "enT": "Strong Deactivation Wave — Ask for Space Explicitly (Never Disappear)",
    "koT": "강한 비활성화 파동 — 잠수 대신 \"복귀 시각\"을 담아 공간을 요청하세요",
    "enD": "Your nervous system equates emotional intensity with loss of freedom. Taking solo time is completely valid—the one habit that prevents spiral damage is naming when you will return.",
    "koD": "신경계가 감정적 밀착을 자유 상실로 인식해 비상 탈출을 외치고 있습니다. 혼자 쉬는 건 당연한 권리입니다—다만 \"언제 다시 연락할지\" 한 문장만 남기면 관계가 무너지지 않습니다.",
    "enS": "\"I really care about us, and my battery is honestly overstimulated right now. I need a quiet solo evening to recharge—I will text you tomorrow around 7 PM once I am grounded.\"",
    "koS": "\"우리 관계를 소중하게 생각하지만 지금 내 에너지가 너무 과부하 상태라 오늘 저녁은 혼자 조용히 충전할 시간이 필요해. 마음 정리하고 내일 저녁 7시쯤 꼭 먼저 연락할게.\"",
    "enL": [
      "Send the 2-sentence Space-With-Return message BEFORE muting notifications.",
      "Notice sudden \"flaw-finding\" thoughts as a nervous-system defense, not a final breakup verdict—wait 48 hours before major decisions.",
      "Honor the exact return time you promised; reliability builds effortless trust."
    ],
    "koL": [
      "알림을 끄기 전에 먼저 \"돌아올 시각\"이 포함된 2문장을 보내고 편하게 쉬세요.",
      "갑자기 상대 단점이 크게 보일 때는 이별 결론 대신 \"신경계 방어 중\"이라 메모하고 48시간만 유예하세요.",
      "약속한 복귀 시각에 짧은 안부라도 꼭 먼저 연락하세요—이 일관성이 최고의 신뢰를 만듭니다."
    ],
    "zhT": "强回避关闭浪潮 — 明确告知“独处 + 回归时间”（绝不无声消失）",
    "zhD": "你的神经系统把情感贴近误判为失去自由。需要独处完全合理——真正保护关系免受伤害的唯一习惯，是在静音前先说清“什么时候回来联系”。",
    "zhS": "“我很在意我们，但我现在电量真的有点过载了。我需要今晚一个人安静充电——明晚 7 点左右状态稳下来后我一定会主动联系你。”",
    "zhL": [
      "在静音通知之前，先把带具体回归时间的 2 句话发出去。",
      "把突然冒出的“挑剔缺点”看作神经防御信号而非分手结论，重大决定先延迟 48 小时。",
      "准时在你承诺的回归时间发一条问候，这份可预期性会轻松建立深层信任。"
    ],
    "jaT": "強い回避シャットダウン波 — 音信不通にせず「戻る時刻つき」で一人の時間を伝える",
    "jaD": "神経系が親密さを自由の喪失と誤認しています。一人で休む権利は当然です。関係を守る鍵は「いつ戻るか」を一言だけ伝えることです。",
    "jaS": "「二人の関係を大切に思っているけれど、今かなりエネルギーが過負荷なんだ。今夜は一人で静かに充電して、明日の19時ごろ必ず連絡するね。」",
    "jaL": [
      "通知をオフにする前に「戻る時刻」を含めた2文を送る。",
      "急な欠点探しは別れの結論ではなく防衛反応と気づき、大事な決断は48時間待つ。",
      "約束した時刻に必ず短い連絡を入れることで圧倒的な信頼が育つ。"
    ],
    "deT": "Starke Rückzugs-Welle — Klar um Raum bitten (mit Rückkehrzeit, nie abtauchen)",
    "deD": "Dein Nervensystem verwechselt emotionale Nähe gerade mit Freiheitsverlust. Alleinzeit ist völlig legitim – entscheidend ist, vorab klar zu sagen, wann du dich wieder meldest.",
    "deS": "„Du bist mir wirklich wichtig, aber meine Batterie ist gerade überreizt. Ich brauche heute Abend ruhige Zeit für mich – morgen gegen 19 Uhr melde ich mich verlässlich wieder.“",
    "deL": [
      "Die 2-Satz-Nachricht mit Rückkehrzeit senden, BEVOR du Benachrichtigungen stumm schaltest.",
      "Plötzliche Fehlersuche als Schutzreflex erkennen und 48 Stunden vor großen Entscheidungen warten.",
      "Die zugesagte Rückkehrzeit zuverlässig einhalten – Verlässlichkeit baut tiefes Vertrauen."
    ],
    "frT": "Forte vague de désactivation — Demandez de l’espace avec une heure de retour (sans disparaître)",
    "frD": "Votre système nerveux confond intensité affective et perte de liberté. Prendre du temps seul est légitime ; le seul réflexe clé est d’annoncer quand vous revenez.",
    "frS": "« Je tiens vraiment à nous, et ma batterie est saturée ce soir. J’ai besoin d’une soirée calme seul(e) pour recharger : je t’écris demain vers 19h. »",
    "frL": [
      "Envoyez ce message court avec heure de retour AVANT de couper les notifications.",
      "Reconnaissez la loupe à défauts comme une défense nerveuse et attendez 48h avant toute décision.",
      "Honorez l’heure promise : la fiabilité crée une sécurité immédiate."
    ],
    "esT": "Ola fuerte de desactivación — Pide espacio explícito (no desaparezcas)",
    "esD": "Tu sistema nervioso asocia intensidad emocional con pérdida de libertad. Tomar tiempo a solas es válido; la clave para no dañar es decir cuándo volverás.",
    "esS": "«Me importas mucho y ahora mismo tengo la batería saturada. Necesito una tarde tranquila a solas para recargar; mañana sobre las 19:00 te escribo ya descansado/a.»",
    "esL": [
      "Envía el mensaje breve de Espacio + Regreso ANTES de silenciar notificaciones.",
      "Observa pensamientos repentinos de «defectos» como defensa nerviosa, no sentencia definitiva: espera 48 horas.",
      "Cumple la hora de regreso prometida; la fiabilidad construye confianza sin esfuerzo."
    ],
    "ptT": "Onda alta de desativação — Peça espaço claramente (nunca suma)",
    "ptD": "Seu sistema nervoso confunde proximidade intensa com perda de liberdade. Tirar tempo só é válido — o segredo é avisar quando você retorna.",
    "ptS": "“Eu me importo muito com a gente e agora estou com a bateria social bem cheia. Preciso de uma noite calma sozinho(a) para recarregar — te escrevo amanhã às 19h.”",
    "ptL": [
      "Envie a mensagem curta de Espaço + Retorno ANTES de silenciar notificações.",
      "Reconheça pensamentos súbitos de “defeitos” como defesa nervosa, não veredito: espere 48h.",
      "Cumpra o horário combinado para fortalecer confiança sem esforço."
    ]
  },
  "mid": {
    "enT": "Moderate Autonomy Friction — Practice Micro-Transparency Early",
    "koT": "중간 자율성 마찰 — 답답함이 커지기 전에 작은 솔직함을 연습하세요",
    "enD": "You want real connection and still value independence. Naming your need for solo recharge early—before resentment or claustrophobia peaks—keeps both people relaxed.",
    "koD": "진정한 연결을 원하면서도 독립성을 중요시하는 단계입니다. 숨이 막히기 직전까지 참다가 닫히지 말고, 여유 있을 때 미리 혼자만의 시간을 자연스럽게 공유해 보세요.",
    "enS": "\"I had a great time together—I am going to take a few solo hours tomorrow morning to unwind, and I am looking forward to catching up after.\"",
    "koS": "\"함께한 시간 정말 좋았어—내일 오전엔 혼자 느긋하게 쉬면서 충전하고 오후에 또 즐겁게 얘기하자.\"",
    "enL": [
      "Share 1 small honest feeling (\"I feel a bit stretched thin today\") instead of pretending everything is fine.",
      "Schedule protected solo time proactively each week so connection never feels like a cage.",
      "Stay in the room for 2 extra minutes when mild emotion surfaces instead of pivoting to logic immediately."
    ],
    "koL": [
      "괜찮은 척 대신 \"오늘 좀 피곤해서 말이 줄어드네\"처럼 작은 솔직함 1가지를 나눠보세요.",
      "매주 혼자 쉬는 시간을 미리 자연스럽게 일정에 넣어두면 친밀감이 압박으로 느껴지지 않습니다.",
      "감정 대화가 나올 때 곧바로 해결책으로 끊지 말고 2분만 함께 머물러 보세요."
    ],
    "zhT": "中度自主权摩擦 — 在憋到窒息前练习微透明沟通",
    "zhD": "你渴望真诚联结同时也珍视独立空间。在压迫感爆发前提前轻描淡写地说出充电需求，双方都会轻松自在。",
    "zhS": "“一起度过的时光特别开心——明天上午我打算一个人慢慢放空充电，下午再开开心心找你聊。”",
    "zhL": [
      "试着分享 1 句轻度真实感受（“今天有点累话变少了”），不必硬装一切正常。",
      "每周提前把固定独处时间排进日程，让亲密感不再像牢笼。",
      "当轻微情绪对话出现时多停留 2 分钟，不要立刻切回理性解决。"
    ],
    "jaT": "中程度の自律性摩擦 — 息苦しくなる前に小さな本音を共有する練習を",
    "jaD": "温かいつながりと独立の両方を大切にしています。限界まで我慢せず余裕があるうちに一人の時間を自然に分かち合いましょう。",
    "jaS": "「一緒に過ごせてすごく楽しかった。明日の午前中は一人でゆっくり充電して、午後にまた楽しく話そうね。」",
    "jaL": [
      "平気なふりの代わりに「今日は少し疲れて口数が減ってる」と小さな本音を1つ共有する。",
      "毎週あらかじめ一人の充電時間を予定に入れ、親密さが檻に感じないようにする。",
      "感情の話が出たとき即座に解決策へ切り替えず、2分だけ一緒に留まってみる。"
    ],
    "deT": "Mittlere Autonomie-Reibung — Frühe Mikro-Transparenz üben",
    "deD": "Du willst echte Nähe und schätzt gleichzeitig Freiheit. Wenn du Ruhebedarf früh benennst, bleiben beide Seiten entspannt.",
    "deS": "„Es war richtig schön mit dir – morgen Vormittag nehme ich mir ein paar ruhige Stunden für mich und freue mich auf später.“",
    "deL": [
      "Ein kleines ehrliches Gefühl teilen („Ich bin heute etwas dünnhäutig“).",
      "Feste Solo-Erholungszeit pro Woche vorab einplanen.",
      "Bei sanften Emotionen 2 Minuten länger präsent bleiben statt sofort in Lösungen zu wechseln."
    ],
    "frT": "Friction d’autonomie modérée — Pratiquez la micro-transparence tôt",
    "frD": "Vous voulez une vraie connexion tout en chérissant votre indépendance. Nommer votre besoin de calme tôt détend les deux partenaires.",
    "frS": "« J’ai passé un super moment avec toi — demain matin je prends quelques heures en solo pour souffler et j’ai hâte qu’on se retrouve après. »",
    "frL": [
      "Partagez un petit ressenti honnête (« Je suis un peu fatigué aujourd’hui »).",
      "Planifiez chaque semaine votre temps solo protégé.",
      "Restez présent 2 minutes de plus lors d’un échange émotionnel avant de passer en mode logique."
    ],
    "esT": "Fricción moderada — Practica micro-transparencia temprana",
    "esD": "Valoras el vínculo real y también tu independencia. Nombrar pronto tu necesidad de recarga evita el resentimiento y calma a ambos.",
    "esS": "«Lo pasé muy bien juntos; mañana por la mañana voy a tomar unas horas tranquilas para mí y luego me encantará ponernos al día.»",
    "esL": [
      "Comparte 1 sensación honesta («hoy estoy algo saturado/a») en vez de fingir que no pasa nada.",
      "Agenda tiempo a solas semanal antes de sentir encierro.",
      "Quédate 2 minutos extra cuando surja emoción suave antes de huir a la lógica fría."
    ],
    "ptT": "Fricção moderada — Pratique microtransparência cedo",
    "ptD": "Você quer conexão real e ainda preza independência. Avisar cedo sobre sua necessidade de recarga evita ressentimento.",
    "ptS": "“Adorei nosso tempo juntos — amanhã de manhã vou tirar umas horas sozinho(a) para descansar e depois nos falamos com calma.”",
    "ptL": [
      "Compartilhe 1 sentimento honesto (“hoje estou um pouco cansado”) em vez de fingir perfeição.",
      "Reserve tempo solo fixo na semana para a relação nunca parecer gaiola.",
      "Permaneça 2 minutos extras diante de emoção leve antes de fugir para o racional."
    ]
  },
  "high": {
    "enT": "Earned Secure Balance — Freedom and Warmth Coexisting Cleanly",
    "koT": "성숙한 안정형 균형 — 자유와 따뜻함이 함께 숨 쉬는 관계",
    "enD": "You can ask for personal space cleanly without disappearing, and return warmly without losing yourself. That rare blend of autonomy and consistency defines earned security.",
    "koD": "잠수하지 않고도 개인 공간을 정중히 요청하고, 나를 잃지 않으면서도 따뜻하게 돌아올 수 있는 성숙한 균형입니다. 자율성과 일관성의 공존이 바로 안정형 애착입니다.",
    "enS": "\"I love that we can both enjoy our own recharge time and still feel completely connected.\"",
    "koS": "\"서로 각자 충전하는 시간도 존중하면서 언제든 편안하게 연결될 수 있어서 참 좋아.\"",
    "enL": [
      "Keep communicating recharge needs proactively and kindly.",
      "Celebrate moments when vulnerability brought relief rather than danger.",
      "Maintain honest check-ins during big life milestones or transitions."
    ],
    "koL": [
      "충전이 필요할 때 미리 따뜻하게 알리는 좋은 습관을 계속 지켜주세요.",
      "솔직하게 마음을 열었을 때 오히려 편안해진 경험을 기억해 두세요.",
      "이사·이직 같은 큰 변화 시기에 가볍게 서로의 공간 리듬을 맞춰보세요."
    ],
    "zhT": "成熟安全型平衡 — 自由与温暖和谐共存",
    "zhD": "你能够体面表达独处需求而不消失，也能在不丢失自我的前提下温暖回归——这正是习得性安全依恋的模样。",
    "zhS": "“我很喜欢我们既能安心享受各自充电的时间，又始终感到稳稳相连。”",
    "zhL": [
      "继续温柔而提前地沟通彼此的充电节奏。",
      "记住那些坦诚敞开反而带来轻松感的时刻。",
      "在工作变动或搬家等大节点时轻松对齐彼此的空间需要。"
    ],
    "jaT": "成熟した安定バランス — 自由と温かさが心地よく共存中",
    "jaD": "音信不通にならず一人の時間を伝え、自分を見失わずに温かく戻れる成熟した安定バランスです。",
    "jaS": "「お互いの充電時間を尊重しながら、いつでも安心してつながれる関係が好き。」",
    "jaL": [
      "充電が必要な時は温かく早めに伝える習慣を続ける。",
      "素直に心を開いて楽になった経験を大切にする。",
      "環境の変化がある時期は空間リズムを軽く擦り合わせる。"
    ],
    "deT": "Erworbene sichere Balance — Freiheit und Wärme im Einklang",
    "deD": "Du kannst klar um Raum bitten, ohne abzutauchen, und warm zurückkehren, ohne dich selbst zu verlieren.",
    "deS": "„Ich schätze es, dass wir beide unsere Ruhezeit genießen und uns trotzdem tief verbunden fühlen.“",
    "deL": [
      "Erholungsbedürfnisse weiter freundlich und früh ansprechen.",
      "Momente festhalten, in denen Offenheit Erleichterung brachte.",
      "Bei großen Lebensphasen kurz den gemeinsamen Raum-Rhythmus abstimmen."
    ],
    "frT": "Équilibre sécure acquis — Liberté et chaleur coexistent sainement",
    "frD": "Vous demandez de l’espace clairement sans fuir et revenez chaleureusement sans vous perdre.",
    "frS": "« J’aime que nous puissions chacun recharger nos batteries tout en restant profondément connectés. »",
    "frL": [
      "Continuez à communiquer vos besoins de recharge avec douceur.",
      "Célébrez les moments où la vulnérabilité a apporté du soulagement.",
      "Ajustez simplement vos rythmes lors des grandes transitions de vie."
    ],
    "esT": "Equilibrio seguro ganado — Libertad y calidez conviven bien",
    "esD": "Sabes pedir espacio personal con claridad sin desaparecer, y volver con cercanía sin perderte.",
    "esS": "«Me encanta que ambos podamos disfrutar nuestro tiempo de recarga y seguir sintiéndonos cerca.»",
    "esL": [
      "Sigue comunicando necesidades de descanso con amabilidad y antelación.",
      "Celebra momentos en que abrirte trajo alivio en vez de peligro.",
      "Mantén conversaciones claras durante cambios o etapas importantes."
    ],
    "ptT": "Equilíbrio seguro conquistado — Liberdade e afeto juntos",
    "ptD": "Você sabe pedir espaço pessoal sem sumir e voltar com calor sem se anular.",
    "ptS": "“Gosto muito de podermos respeitar o tempo solo um do outro e continuar próximos.”",
    "ptL": [
      "Continue comunicando necessidades de descanso com clareza e gentileza.",
      "Celebre ocasiões em que a vulnerabilidade trouxe alívio em vez de risco.",
      "Mantenha conversas francas em fases de mudança."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_avoidant_thaw_v1";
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
      window.gtag('event', "avoidant_thaw_complete", {
        tool_slug: "avoidant-attachment-thaw-lab",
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
      var shareUrl = "https://dopabrain.com/portal/tools/avoidant-attachment-thaw-lab.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "avoidant-attachment-thaw-lab",
        filename: 'dopabrain-avoidant-attachment-thaw-lab-card.png',
        badge: "AUTONOMY + CONNECTION • ZERO GHOSTING",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#6366f1",
        accent2: "#14b8a6"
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
