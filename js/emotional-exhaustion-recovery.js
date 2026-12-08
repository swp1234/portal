/* Emotional Exhaustion & Compassion Fatigue Gauge
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Emotional Exhaustion & Compassion Fatigue Recovery Gauge | DopaBrain",
    "metaDesc": "Free 12-language Emotional Exhaustion & Compassion Fatigue Recovery Gauge. Measure empathy depletion across 5 dimensions locally and build a 48-hour gentle nervous system recovery plan.",
    "keywords": "emotional exhaustion recovery, compassion fatigue gauge, empathy burnout test, emotional depletion reset, burnout recovery planner, dopabrain",
    "kicker": "EMPATHY DEPLETION & 48-HOUR RECOVERY",
    "heroTitle": "Emotional Exhaustion & Compassion Fatigue Gauge",
    "heroLead": "Feeling emotionally flat, irritable, or unable to care after months of supporting everyone else? Rate 5 compassion-fatigue markers locally to generate a realistic 48-hour recovery prescription.",
    "chip1": "5 Exhaustion Axes",
    "chip2": "48h Recovery Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR EMOTIONAL RESERVE (1 = LOW, 5 = SEVERE)",
    "step1Title": "How heavy do these emotional depletion signals feel this week?",
    "step1Sub": "Honest ratings stay strictly inside your browser—nothing is sent anywhere.",
    "inputLabel": "Optional: 1 emotional responsibility I can pause for 48 hours (100% local):",
    "inputPlaceholder": "Example: Pausing late-night advice calls and taking Saturday morning completely offline",
    "ctaBtn": "Calculate Reserve & Build 48h Plan",
    "resultBadge": "STEP 2 • YOUR 48-HOUR EMOTIONAL RECOVERY PLAN",
    "noteTitle": "My 48-Hour Emotional Pause Boundary",
    "meterLabel": "Remaining Emotional Reserve",
    "scriptTitle": "Warm Boundary When Your Tank Is Empty",
    "stepsTitle": "3 Restorative Moves for the Next 48 Hours",
    "stickyTitle": "Want to plug the hidden leaks draining your week?",
    "stickySub": "Audit 6 invisible energy drains vs. 4 restorers in 2 minutes",
    "stickyBtn": "Energy Audit →",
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
    "title": "감정적 소진·공감 피로 회복 게이지 & 48시간 플랜 | DopaBrain",
    "metaDesc": "타인을 돌보고 버티느라 마음이 텅 빈 느낌인가요? 5가지 감정 소진·공감 피로 축을 비공개로 점검하고 48시간 회복 처방과 따뜻한 경계 문장을 받으세요.",
    "kicker": "공감 피로 & 48시간 감정 회복 랩",
    "heroTitle": "감정적 소진·공감 피로 회복 게이지",
    "heroLead": "오래 참고 남을 챙기다 정작 내 감정이 메마르거나 사소한 일에도 지치나요? 5가지 소진 신호를 로컬에서 점검해 현실적인 48시간 회복 계획을 받아보세요.",
    "chip1": "5가지 감정 소진 축",
    "chip2": "48시간 회복 처방",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 나의 감정 예비력 점검 (1 = 거의 없음, 5 = 매우 심함)",
    "step1Title": "이번 주 아래 감정 소진 신호가 얼마나 크게 느껴지나요?",
    "step1Sub": "모든 점수는 내 기기 안에서만 계산되며 외부로 전송되지 않습니다.",
    "inputLabel": "선택: 앞으로 48시간 동안 잠시 내려놓을 감정 노동 1가지 (100% 로컬):",
    "ctaBtn": "감정 예비력 계산 & 48시간 회복 플랜",
    "resultBadge": "2단계 • 나의 48시간 감정 회복 플랜",
    "noteTitle": "48시간 동안 잠시 멈추는 나의 감정 노동",
    "meterLabel": "남은 감정 예비력",
    "scriptTitle": "마음 탱크가 비었을 때 쓰는 따뜻한 경계 문장",
    "stepsTitle": "앞으로 48시간을 살리는 3가지 회복 행동",
    "stickyTitle": "내 에너지를 빼앗는 숨은 누수를 찾고 싶나요?",
    "stickySub": "6가지 보이지 않는 에너지 누수를 2분 만에 감사해 보세요",
    "stickyBtn": "에너지 감사 →",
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
    "title": "情绪耗竭与共情疲劳恢复仪 | DopaBrain",
    "heroTitle": "情绪耗竭与共情疲劳恢复仪",
    "ctaBtn": "计算储备并生成48小时计划",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "感情的消耗・共感疲労リカバリー診断 | DopaBrain",
    "heroTitle": "感情的消耗・共感疲労リカバリー",
    "ctaBtn": "48時間回復プランを作成",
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
    "title": "Medidor de Agotamiento Emocional y Fatiga por Compasión | DopaBrain",
    "metaDesc": "Mide tu desgaste empático en 5 ejes en privado y genera un plan realista de recuperación nerviosa de 48 horas.",
    "keywords": "agotamiento emocional, fatiga por compasion, desgaste empatico, plan recuperacion, dopabrain",
    "kicker": "DESGASTE EMPÁTICO Y RECUPERACIÓN DE 48H",
    "heroTitle": "Medidor de Agotamiento Emocional",
    "heroLead": "¿Te sientes plano/a, irritable o incapaz de sostener más problemas tras meses cuidando a todos? Evalúa 5 señales para armar un plan realista de recuperación de 48 horas.",
    "chip1": "5 ejes de agotamiento",
    "chip2": "Plan de 48 horas",
    "step1Badge": "PASO 1 • REVISA TU RESERVA EMOCIONAL (1 = BIEN, 5 = AGOTADO)",
    "step1Title": "¿Qué tan pesadas se sienten estas señales de desgaste esta semana?",
    "step1Sub": "Tus respuestas sinceras permanecen dentro del navegador; nada sale de tu dispositivo.",
    "inputLabel": "Opcional: 1 responsabilidad emocional que puedo pausar 48 horas (100% local):",
    "inputPlaceholder": "Ejemplo: Pausar consejos nocturnos y dejar el sábado sin móvil por la mañana",
    "ctaBtn": "Calcular Reserva y Plan 48h",
    "resultBadge": "PASO 2 • TU PLAN DE RECUPERACIÓN EMOCIONAL 48H",
    "noteTitle": "Mi Límite Emocional de 48 Horas",
    "meterLabel": "Reserva Emocional Restante",
    "scriptTitle": "Límite Cálido Cuando tu Tanque Está Vacío",
    "stepsTitle": "3 Acciones Restauradoras para las Próximas 48 Horas",
    "stickyTitle": "¿Quieres tapar las fugas invisibles de energía de tu semana?",
    "stickySub": "Audita 6 fugas ocultas vs. 4 fuentes de recarga en 2 minutos",
    "stickyBtn": "Auditoría Energía →"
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
    "title": "Medidor de Exaustão Emocional e Fadiga de Compaixão | DopaBrain",
    "metaDesc": "Meça seu esgotamento empático em 5 dimensões no navegador e gere um plano realista de recuperação nervosa para 48 horas.",
    "keywords": "exaustao emocional, fadiga por compaixao, desgaste empatico, plano recuperacao, dopabrain",
    "kicker": "ESGOTAMENTO EMPÁTICO E RECUPERAÇÃO 48H",
    "heroTitle": "Medidor de Exaustão Emocional",
    "heroLead": "Sentindo apatia, irritabilidade rápida ou incapacidade de acolher mais problemas após meses cuidando de todos? Avalie 5 sinais no navegador e monte um plano de 48h.",
    "chip1": "5 eixos de exaustão",
    "chip2": "Plano de 48 horas",
    "step1Badge": "PASSO 1 • CHEQUE SUA RESERVA EMOCIONAL (1 = BEM, 5 = ESGOTADO)",
    "step1Title": "Quanto esses sinais de desgaste emocional pesaram esta semana?",
    "step1Sub": "Suas respostas ficam apenas neste navegador — nada é enviado.",
    "inputLabel": "Opcional: 1 responsabilidade emocional que posso pausar por 48h (100% local):",
    "inputPlaceholder": "Exemplo: Pausar conselhos tarde da noite e ficar offline no sábado de manhã",
    "ctaBtn": "Calcular Reserva e Plano 48h",
    "resultBadge": "PASSO 2 • SEU PLANO DE RECUPERAÇÃO EMOCIONAL 48H",
    "noteTitle": "Meu Limite Emocional de 48 Horas",
    "meterLabel": "Reserva Emocional Restante",
    "scriptTitle": "Limite Gentil Quando o Tanque Está Vazio",
    "stepsTitle": "3 Ações Restauradoras para as Próximas 48 Horas",
    "stickyTitle": "Quer fechar os vazamentos invisíveis de energia da sua semana?",
    "stickySub": "Audite 6 drenos ocultos vs. 4 restauradores em 2 minutos",
    "stickyBtn": "Auditoria Energia →"
  },
  "de": {
    "title": "Emotionale Erschöpfung & Mitgefühls-Müdigkeit | DopaBrain",
    "heroTitle": "Emotionale Erschöpfung Check",
    "ctaBtn": "48h-Erholungsplan erstellen",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Jauge d’Épuisement Émotionnel (Plan 48h) | DopaBrain",
    "heroTitle": "Épuisement Émotionnel (48h)",
    "ctaBtn": "Créer mon plan 48h",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Шкала эмоционального истощения (план 48ч) | DopaBrain",
    "heroTitle": "Эмоциональное истощение",
    "ctaBtn": "Создать план на 48 часов",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "इमोशनल एग्ज़ॉशन और रिकवरी गेज (48 घंटे) | DopaBrain",
    "heroTitle": "इमोशनल एग्ज़ॉशन रिकवरी गेज",
    "ctaBtn": "48-घंटे का प्लान बनाएँ",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pengukur Kelelahan Emosional (Rencana 48 Jam) | DopaBrain",
    "heroTitle": "Pemulihan Kelelahan Emosional",
    "ctaBtn": "Buat Rencana 48 Jam",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Duygusal Tükenme ve Şefkat Yorgunluğu Ölçer | DopaBrain",
    "heroTitle": "Duygusal Tükenme Ölçer",
    "ctaBtn": "48 Saatlik Plan Oluştur",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "empathy_numb",
    "en": "Emotional Numbness — Struggling to feel excited or moved by good news",
    "ko": "감정 둔화 — 좋은 소식을 들어도 기쁘거나 와닿지 않음",
    "zh": "情绪麻木钝化 — 听到好消息也很难提得起兴致或感动",
    "ja": "感情の麻痺 — 良いニュースを聞いても嬉しさや実感が湧きにくい",
    "de": "Emotionale Taubheit — Selbst gute Nachrichten lösen kaum Freude aus",
    "fr": "Engourdissement émotionnel — Peine à ressentir de la joie même face aux bonnes nouvelles",
    "es": "Entumecimiento afectivo — Cuesta ilusionarse o emocionarse incluso con buenas noticias",
    "pt": "Dormência emocional — Dificuldade de sentir alegria ou empolgação até com boas notícias"
  },
  {
    "id": "irritability",
    "en": "Short Fuse — Small requests or noises trigger instant exhaustion",
    "ko": "예민함 급증 — 사소한 부탁이나 소음에도 즉각 지치고 짜증이 남",
    "zh": "易燃易耗 — 一点小请求或小声响就瞬间感到精疲力竭",
    "ja": "短気・過敏 — 小さな頼みごとや物音で一気に疲れが吹き出す",
    "de": "Kurze Zündschnur — Kleine Bitten oder Geräusche erschöpfen sofort",
    "fr": "Mèche courte — La moindre sollicitation ou bruit vous vide aussitôt",
    "es": "Mecha corta — Pequeños ruidos o favores disparan cansancio inmediato",
    "pt": "Pavio curto — Pedidos pequenos ou ruídos geram esgotamento imediato"
  },
  {
    "id": "caregiver_drain",
    "en": "Caregiver / Helper Fatigue — Tired of holding space for everyone else",
    "ko": "돌봄 피로 — 주변 사람 감정을 받아주고 챙기는 역할에 탈진함",
    "zh": "照护者/倾听者透支 — 替所有人托住情绪已经累到极点",
    "ja": "ケア・支え疲れ — 周囲全員の気持ちを受け止め続けることに限界を感じる",
    "de": "Helfer-Erschöpfung — Müde davon, ständig für alle anderen stark zu sein",
    "fr": "Fatigue de soutien — Épuisé d’absorber les besoins de tout le monde",
    "es": "Fatiga de sostener a todos — Cansancio de contener emociones de los demás",
    "pt": "Fadiga de cuidador(a) — Cansaço de segurar a barra emocional de todo mundo"
  },
  {
    "id": "dread_morning",
    "en": "Heavy Morning Dread — Waking up already tired before the day starts",
    "ko": "아침 무기력 — 하루를 시작하기도 전부터 이미 기운이 바닥남",
    "zh": "晨起沉重倦意 — 一睁眼还没开始一天就已经觉得透支",
    "ja": "朝の重い疲労感 — 目覚めた瞬間からすでに疲れ切っている",
    "de": "Schwere Morgen-Unlust — Schon vor Beginn des Tages völlig ausgelaugt aufwachen",
    "fr": "Lourdeur matinale — Se réveiller déjà vidé avant même le début de journée",
    "es": "Pesadez matinal — Despertar ya agotado/a antes de empezar el día",
    "pt": "Peso ao acordar — Despertar já exausto(a) antes mesmo do dia começar"
  },
  {
    "id": "cynicism",
    "en": "Detached Cynicism — Pulling away from friends to avoid pretending you are fine",
    "ko": "냉소·거리두기 — 괜찮은 척하기 힘들어 연락과 만남을 피하게 됨",
    "zh": "疏离防卫 — 刻意躲开朋友，因为连假装“我很好”的力气都没了",
    "ja": "距離と皮肉 — 元気なふりをする気力もなく友人から遠ざかっている",
    "de": "Distanziertes Abschotten — Freunde meiden, um nicht „mir geht’s gut“ spielen zu müssen",
    "fr": "Retrait cynique — Éviter vos proches faute d’énergie pour faire semblant",
    "es": "Cinismo distante — Alejarse de amigos para no fingir que todo está bien",
    "pt": "Cinismo defensivo — Afastar-se de amigos para não precisar fingir que está bem"
  }
];
  var TIERS = {
  "low": {
    "enT": "Critical Empathy Depletion — Enter 48-Hour Protected Rest",
    "koT": "심각한 감정 예비력 고갈 — 48시간 보호 휴식 모드 진입",
    "enD": "Your emotional fuel tank is nearly empty. You cannot pour care from an empty cup—reduce emotional labor to bare essentials for 48 hours.",
    "koD": "감정 탱크가 거의 바닥났습니다. 빈 컵에서는 아무것도 따를 수 없습니다. 앞으로 48시간은 감정 노동을 최소한으로 줄이세요.",
    "enS": "\"I care about you a lot, and my bandwidth is genuinely maxed out this weekend. Can we catch up once I have recharged on Monday?\"",
    "koS": "\"네 이야기가 소중하지만 이번 주말 내 에너지가 완전히 바닥나서 혼자 회복할 시간이 필요해. 월요일에 충전하고 다시 편하게 얘기하자.\"",
    "enL": [
      "Cancel or postpone 1 non-essential social or helping obligation right now.",
      "Choose passive, zero-performance rest (warm shower, quiet walk, early sleep) over scrolling.",
      "Eat steady protein/water and skip emotionally intense news or drama for 48 hours."
    ],
    "koL": [
      "필수가 아닌 모임·상담 역할 1가지를 지금 바로 다음 주로 미루세요.",
      "폰 스크롤 대신 따뜻한 샤워·산책·일찍 자기 같은 무자극 휴식을 선택하세요.",
      "48시간 동안 자극적인 뉴스와 타인의 갈등 소식을 잠시 차단하세요."
    ],
    "zhT": "共情电量告急 — 立刻进入 48 小时保护性深度休整",
    "zhD": "你的情绪油箱几乎见底。空杯无法继续倒水——接下来 48 小时把情绪劳动压缩到绝对最低限度。",
    "zhS": "“我很在意你，但我这个周末精力真的见底了。周一等我充好电，我们再好好聊好吗？”",
    "zhL": [
      "现在就取消或推迟 1 项非必须的社交或帮忙承诺。",
      "选择零表现压力的被动恢复（热水澡、安静散步、早睡），别靠刷屏硬撑。",
      "稳稳补充蛋白质与水分，未来 48 小时远离情绪激烈的新闻与八卦。"
    ],
    "jaT": "共感エネルギー枯渇 — 今すぐ48時間の保護休息モードへ",
    "jaD": "心のタンクがほぼ空です。空のコップからは注げません。48時間は感情労働を最小限に減らしましょう。",
    "jaS": "「あなたのことは大切に思っているけれど、今週末は本当に余裕が限界なんだ。月曜に充電できたらまたゆっくり話せるかな？」",
    "jaL": [
      "不要な予定や手助けの約束を今すぐ1件キャンセル・延期する。",
      "スマホスクロールではなく温かい入浴・静かな散歩・早寝を選ぶ。",
      "タンパク質と水分を摂り、48時間は刺激の強いニュースから離れる。"
    ],
    "deT": "Kritische Empathie-Erschöpfung — 48 Stunden geschützte Erholung starten",
    "deD": "Dein emotionaler Tank ist fast leer. Reduziere emotionale Arbeit für 48 Stunden auf das absolute Minimum.",
    "deS": "„Du bist mir sehr wichtig, aber meine Akkus sind dieses Wochenende wirklich leer. Lass uns Montag sprechen, wenn ich aufgetankt habe.“",
    "deL": [
      "Eine nicht notwendige Verpflichtung sofort absagen oder verschieben.",
      "Passive, leistungsfreie Ruhe wählen (warmes Bad, ruhiger Gang, früher Schlaf) statt Scrollen.",
      "Gut essen, Wasser trinken und 48 Stunden intensive Nachrichten/Drama meiden."
    ],
    "frT": "Épuisement émotionnel critique — Entrez en repos protégé de 48 heures",
    "frD": "Votre réservoir est presque vide. Réduisez votre charge émotionnelle au strict minimum pendant 48 heures.",
    "frS": "« Tu comptes beaucoup pour moi, mais ma batterie est vraiment à plat ce week-end. On se rappelle lundi quand j’aurai rechargé ? »",
    "frL": [
      "Annulez ou reportez maintenant une obligation sociale ou d’aide non essentielle.",
      "Choisissez un repos passif sans écran (douche chaude, marche calme, coucher tôt).",
      "Mangez équilibré, hydratez-vous et coupez les actualités anxiogènes 48h."
    ],
    "esT": "Agotamiento empático crítico — Entra en descanso protegido de 48 horas",
    "esD": "Tu tanque emocional está casi vacío. No puedes sostener a nadie con la copa seca: reduce el esfuerzo emocional al mínimo esencial durante 48 horas.",
    "esS": "«Te aprecio muchísimo y este fin de semana tengo la energía al límite de verdad. ¿Hablamos el lunes cuando me haya recuperado?»",
    "esL": [
      "Cancela o aplaza hoy 1 compromiso social o de ayuda no esencial.",
      "Elige descanso pasivo sin rendimiento (ducha tibia, paseo lento, dormir temprano) en vez de pantallas.",
      "Come proteína y agua con regularidad y evita noticias dramáticas 48 horas."
    ],
    "ptT": "Exaustão empática crítica — Entre em descanso protegido de 48h",
    "ptD": "Seu tanque emocional está quase zerado. Não dá para servir ninguém de copo vazio — reduza o esforço emocional ao mínimo essencial por 48 horas.",
    "ptS": "“Eu gosto muito de você, e minha energia está realmente no limite neste fim de semana. Podemos conversar na segunda depois que eu recarregar?”",
    "ptL": [
      "Cancele ou adie agora 1 compromisso social ou favor não essencial.",
      "Escolha descanso passivo sem cobrança (banho morno, caminhada calma, dormir cedo) em vez de telas.",
      "Mantenha proteína/água constantes e evite notícias pesadas por 48 horas."
    ]
  },
  "mid": {
    "enT": "Moderate Emotional Strain — Refill Before Full Burnout",
    "koT": "중간 수준의 감정 피로 — 완전 번아웃 전 선제적 충전 필요",
    "enD": "Warning lights are blinking. Building two deliberate pockets of solitude and low-demand rest over the next 48 hours prevents deeper crash.",
    "koD": "경고등이 켜진 구간입니다. 앞으로 48시간 안에 혼자만의 저자극 휴식 블록 2개를 확보하면 깊은 번아웃을 막을 수 있습니다.",
    "enS": "\"I would love to help, though I only have 15 minutes of energy right now—let us keep it brief so I can stay present.\"",
    "koS": "\"도와주고 싶지만 지금 쓸 수 있는 에너지가 15분 정도라 핵심만 짧게 이야기하면 좋겠어.\"",
    "enL": [
      "Block one 90-minute \"no one needs anything from me\" window in the next 48 hours.",
      "Name one unspoken resentment and set a gentle boundary before it grows.",
      "Switch from fixing others’ problems to simply saying \"That sounds really tough.\""
    ],
    "koL": [
      "48시간 안에 \"아무도 내게 아무것도 요구하지 않는 90분\"을 달력에 잠그세요.",
      "속으로 쌓인 서운함 1가지를 부드러운 경계 문장으로 미리 정리하세요.",
      "남의 문제를 해결해 주려 하지 말고 \"정말 힘들었겠다\" 한 마디로만 공감하세요."
    ],
    "zhT": "中度情绪透支 — 趁彻底倦怠前先回血充电",
    "zhD": "预警灯正在闪烁。接下来 48 小时特意留出两段独处与低要求休息，就能稳稳拦住更深下滑。",
    "zhS": "“我很乐意帮忙，不过我现在只有 15 分钟精力——我们抓重点简短聊，这样我能全心听你说。”",
    "zhL": [
      "未来 48 小时锁定 1 段 90 分钟“谁也别找我”的专属清净窗。",
      "说出一件闷在心里的委屈并设下温和边界，防止继续发酵。",
      "把替别人解决难题，换成一句温暖的“听起来真的好辛苦”。"
    ],
    "jaT": "中程度の感情疲労 — 本格的な燃え尽き前に小休止を挟む",
    "jaD": "警告ランプが点いています。48時間以内に意図的な一人時間を2回入れることで深い崩れを防げます。",
    "jaS": "「力になりたいけれど今15分しか余力がなくて——要点だけ短く聞かせてもらえると集中できるよ。」",
    "jaL": [
      "48時間以内に「誰からも呼ばれない90分枠」を1つブロックする。",
      "溜め込んだ小さな不満を1つ穏やかな境界線で言葉にする。",
      "相手の問題を解決する代わりに「それは本当につらかったね」と共感だけ返す。"
    ],
    "deT": "Mittlere emotionale Belastung — Vor echtem Burnout auftanken",
    "deD": "Warnlampen blinken. Zwei bewusste Inseln für Alleinzeit in den nächsten 48 Stunden verhindern einen tiefen Absturz.",
    "deS": "„Ich helfe gern, habe aber gerade nur 15 Minuten Energie – halten wir es kurz, damit ich wirklich präsent bin.“",
    "deL": [
      "Ein 90-Minuten-Fenster „niemand braucht etwas von mir“ in den nächsten 48h blocken.",
      "Einen unausgesprochenen Groll sanft mit einer Grenze klären.",
      "Statt Probleme anderer zu lösen einfach sagen: „Das klingt wirklich anstrengend.“"
    ],
    "frT": "Tension émotionnelle modérée — Rechargez avant le burn-out",
    "frD": "Les voyants clignotent. Deux créneaux calmes en solo sur 48h empêchent une chute plus profonde.",
    "frS": "« J’aimerais aider, mais je n’ai que 15 minutes d’énergie là : allons à l’essentiel pour que je reste vraiment présent(e). »",
    "frL": [
      "Bloquez un créneau de 90 minutes « personne n’a besoin de moi » sous 48h.",
      "Posez une limite douce sur un ressentiment silencieux.",
      "Remplacez le mode sauveur par un simple « Ça a l’air vraiment difficile »."
    ],
    "esT": "Desgaste emocional moderado — Recarga antes del colapso completo",
    "esD": "Se encienden luces amarillas. Bloquear dos espacios de soledad tranquila en las próximas 48 horas frena una caída mayor.",
    "esS": "«Me encantaría apoyar, aunque hoy solo tengo 15 minutos de energía disponible; vayamos al grano para poder estar presente.»",
    "esL": [
      "Reserva un bloque de 90 minutos en 48 horas donde «nadie necesite nada de mí».",
      "Identifica un resentimiento callado y pon un límite amable antes de que crezca.",
      "Pasa de intentar arreglar vidas ajenas a decir simplemente «suena muy duro»."
    ],
    "ptT": "Desgaste emocional moderado — Reabasteça antes de pifar",
    "ptD": "As luzes de alerta piscaram. Garantir duas janelas curtas de solidão calma nas próximas 48 horas evita um tombo maior.",
    "ptS": "“Queria muito ajudar, mas agora só tenho 15 minutos de fôlego — vamos resumir para eu conseguir estar presente de verdade.”",
    "ptL": [
      "Bloqueie 90 minutos nas próximas 48h em que “ninguém precise de mim”.",
      "Nomeie um ressentimento calado e coloque um limite gentil antes que cresça.",
      "Troque tentar consertar a vida dos outros por apenas dizer “isso parece muito difícil”."
    ]
  },
  "high": {
    "enT": "Healthy Emotional Reserve — Protect Your Sustainable Rhythm",
    "koT": "안정적인 감정 예비력 — 지금의 건강한 리듬을 지켜주세요",
    "enD": "Your emotional tank still holds steady capacity. Keep protecting micro-recovery habits before peak busy weeks arrive.",
    "koD": "아직 건강한 감정 여유가 남아 있습니다. 바쁜 주간이 오기 전에 지금의 회복 루틴을 꾸준히 유지하는 것이 핵심입니다.",
    "enS": "\"I am glad to be here for you—and I will also protect my rest tonight so I stay grounded all week.\"",
    "koS": "\"기꺼이 함께 이야기 나눌게—나도 이번 주 컨디션을 지키기 위해 밤에는 푹 쉬려고 해.\"",
    "enL": [
      "Keep one daily 15-minute screen-free transition after work.",
      "Notice early irritability as an invitation to rest rather than push harder.",
      "Continue checking your energy balance once a week."
    ],
    "koL": [
      "퇴근 후 15분 화면 없는 전환 시간을 매일 유지하세요.",
      "예민함이 올라오는 순간을 \"더 버틸 때\"가 아니라 \"쉴 신호\"로 읽으세요.",
      "주 1회 감정 에너지 균형을 가볍게 점검하세요."
    ],
    "zhT": "健康情绪储备 — 守住可持续节奏",
    "zhD": "你的情绪油箱储备稳健。继续在忙碌高峰到来前护好日常微恢复。",
    "zhS": "“很高兴陪在你身边——今晚我也会好好保护自己的休息，好让整周都稳稳在线。”",
    "zhL": [
      "保持每天下班后 15 分钟无屏幕过渡。",
      "把早期的轻微烦躁当成休息邀请，而非逼自己硬撑的信号。",
      "每周做一次简短的精力余额盘点。"
    ],
    "jaT": "健やかな感情リザーブ — 持続可能なリズムを維持中",
    "jaD": "心の余力がしっかり残っています。繁忙期が来る前に小さな回復習慣を守り続けましょう。",
    "jaS": "「力になれて嬉しいよ。そして今週ずっと安定していられるよう今夜の休息も大切にするね。」",
    "jaL": [
      "退勤後15分のスマホなし切替を毎日続ける。",
      "小さなイライラを頑張る合図ではなく休息サインとして受け取る。",
      "週1回エネルギー残量を軽く振り返る。"
    ],
    "deT": "Gesunde emotionale Reserve — Nachhaltigen Takt halten",
    "deD": "Dein emotionaler Speicher ist gut gefüllt. Halte deine Mikropausen vor vollen Wochen stabil.",
    "deS": "„Ich bin gern für dich da – und schütze heute Abend auch meine Ruhe, damit ich stabil bleibe.“",
    "deL": [
      "Täglich 15 Minuten bildschirmfreien Übergang nach Feierabend halten.",
      "Frühe Gereiztheit als Ruhe-Signal statt als Antreiber lesen.",
      "Einmal pro Woche kurz die Energiebilanz prüfen."
    ],
    "frT": "Réserve émotionnelle saine — Préservez votre rythme durable",
    "frD": "Votre jauge émotionnelle reste solide. Gardez vos micro-récupérations avant les pics d’activité.",
    "frS": "« Heureux(se) d’être là pour toi — et je protège aussi mon repos ce soir pour rester stable toute la semaine. »",
    "frL": [
      "Gardez 15 minutes sans écran chaque soir après le travail.",
      "Lisez l’agacement précoce comme un signal de repos.",
      "Vérifiez votre équilibre d’énergie une fois par semaine."
    ],
    "esT": "Reserva emocional saludable — Protege tu ritmo sostenible",
    "esD": "Tu reserva emocional aún responde con equilibrio. Cuida micro-hábitos de recuperación antes de semanas intensas.",
    "esS": "«Me alegra acompañarte, y también cuidaré mi descanso esta noche para seguir bien toda la semana.»",
    "esL": [
      "Mantén una transición diaria de 15 min sin pantallas al terminar de trabajar.",
      "Lee la irritabilidad temprana como señal de pausa, no de exigirte más.",
      "Revisa tu equilibrio de energía una vez por semana."
    ],
    "ptT": "Reserva emocional saudável — Proteja seu ritmo sustentável",
    "ptD": "Sua capacidade emocional segue estável. Preserve microrrecuperações diárias antes de semanas corridas.",
    "ptS": "“Fico feliz em estar presente — e também vou proteger meu descanso hoje para seguir bem a semana inteira.”",
    "ptL": [
      "Mantenha uma transição diária de 15 min sem telas após o trabalho.",
      "Encare irritação precoce como convite para pausar, não para acelerar.",
      "Cheque seu saldo de energia uma vez por semana."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_emo_exhaust_v1";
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
      window.gtag('event', "emotional_exhaustion_complete", {
        tool_slug: "emotional-exhaustion-recovery",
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
      var shareUrl = "https://dopabrain.com/portal/tools/emotional-exhaustion-recovery.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "emotional-exhaustion-recovery",
        filename: 'dopabrain-emotional-exhaustion-recovery-card.png',
        badge: "EMPATHY DEPLETION & 48-HOUR RECOVERY",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#f43f5e",
        accent2: "#f59e0b"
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
