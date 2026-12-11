/* False Guilt vs. True Responsibility Clarity Filter
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "False Guilt vs. True Responsibility Clarity Filter | DopaBrain",
    "metaDesc": "Free 12-language False Guilt vs. True Responsibility Filter. Distinguish healthy accountability from 5 inherited false-guilt traps (resting, boundaries, others’ moods) locally.",
    "keywords": "false guilt vs healthy guilt, stop feeling guilty for resting, guilt after setting boundaries, responsibility clarity worksheet, emotional guilt release, dopabrain",
    "kicker": "DROP FALSE GUILT • KEEP CLEAN INTEGRITY",
    "heroTitle": "False Guilt vs. True Responsibility Clarity Filter",
    "heroLead": "Feeling crushed by guilt simply for resting, saying no, or not fixing someone else’s bad mood? Rate 5 false-guilt traps locally to sort what actually belongs to you from what to release.",
    "chip1": "5 Guilt Traps",
    "chip2": "Clean Release Cue",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK FALSE-GUILT SIGNALS (1 = FREE, 5 = HEAVY GUILT)",
    "step1Title": "Which false-guilt weights are you carrying right now?",
    "step1Sub": "Healthy guilt says \"I broke my values and can repair.\" False guilt punishes normal human limits.",
    "inputLabel": "Optional: 1 unfair guilt weight I am choosing to set down today (100% local):",
    "inputPlaceholder": "Example: Feeling guilty for taking Sunday off instead of answering non-urgent messages",
    "ctaBtn": "Filter Guilt & Build Release Plan",
    "resultBadge": "STEP 2 • YOUR GUILT VS. RESPONSIBILITY VERDICT",
    "noteTitle": "The Unfair Weight I Am Releasing Today",
    "meterLabel": "Freedom From False Guilt",
    "scriptTitle": "Grounded Reality Check When False Guilt Hits",
    "stepsTitle": "3 Steps to Release Inherited or Unfair Guilt",
    "stickyTitle": "Often feeling responsible for managing everyone else’s emotions?",
    "stickySub": "Run the Codependency & Interdependence Reset Audit",
    "stickyBtn": "Own-Lane Audit →",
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
    "title": "거짓 죄책감 vs 진짜 책임 분리 필터 | DopaBrain",
    "metaDesc": "조금 쉬거나 정중히 거절했을 뿐인데 죄책감이 짓누르나요? 5가지 거짓 죄책감 함정을 비공개로 점검해 진짜 책임과 내려놓아도 되는 마음을 명확히 분리하세요.",
    "kicker": "거짓 죄책감 내려놓기 · 건강한 책임감",
    "heroTitle": "거짓 죄책감 vs 진짜 책임 분리 필터",
    "heroLead": "잘못한 게 없는데도 쉬거나 거절했다는 이유만으로 마음이 불편한가요? 5가지 거짓 죄책감 신호를 로컬에서 걸러내 진짜 내 몫과 내려놓을 짐을 깔끔히 구분하세요.",
    "chip1": "5가지 죄책감 함정",
    "chip2": "현실 해소 문장",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 거짓 죄책감 무게 점검 (1 = 가벼움, 5 = 매우 무거움)",
    "step1Title": "지금 내 어깨를 누르고 있는 불필요한 죄책감은 무엇인가요?",
    "step1Sub": "건강한 책임감은 잘못을 바로잡게 하지만, 거짓 죄책감은 정상적인 한계마저 벌줍니다.",
    "inputLabel": "선택: 오늘 내려놓기로 결정한 불필요한 죄책감 1가지 (100% 로컬):",
    "ctaBtn": "거짓 죄책감 걸러내기 & 해소 플랜",
    "resultBadge": "2단계 • 나의 죄책감 vs 책임 분리 결과",
    "noteTitle": "오늘 내려놓기로 정한 나의 무거운 짐",
    "meterLabel": "거짓 죄책감 해방 지수",
    "scriptTitle": "이유 없는 죄책감이 올라올 때 쓰는 현실 문장",
    "stepsTitle": "내 몫이 아닌 죄책감을 내려놓는 3단계",
    "stickyTitle": "주변 사람 감정까지 내 책임처럼 떠안곤 하나요?",
    "stickySub": "공동의존·상호독립 리셋 감사로 건강한 경계를 세우세요",
    "stickyBtn": "공동의존 감사 →",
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
    "title": "虚假内疚与真实责任分离过滤器 | DopaBrain",
    "heroTitle": "虚假内疚分离过滤器",
    "ctaBtn": "过滤内疚并生成方案",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "偽りの罪悪感 vs 責任フィルター | DopaBrain",
    "heroTitle": "罪悪感と責任の仕分け",
    "ctaBtn": "不要な罪悪感を整理",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Filtro de Culpa Falsa vs. Responsabilidad Real | DopaBrain",
    "metaDesc": "Distingue la responsabilidad sana de 5 trampas de culpa heredada (descansar, poner límites, mal humor ajeno) en tu navegador local.",
    "keywords": "culpa falsa vs culpa sana, dejar de sentir culpa por descansar, culpa al poner limites, filtro responsabilidad, dopabrain",
    "kicker": "SOLTAR CULPA FALSA • INTEGRIDAD CLARA",
    "heroTitle": "Filtro entre Culpa Falsa y Responsabilidad Real",
    "heroLead": "¿Sientes culpa aplastante solo por descansar, decir no o no arreglar el mal humor ajeno? Evalúa 5 trampas de culpa falsa y separa lo que sí te corresponde.",
    "chip1": "5 Trampas de culpa",
    "chip2": "Señal de soltar",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • DETECTA SEÑALES DE CULPA FALSA (1 = LIBRE, 5 = PESADA)",
    "step1Title": "¿Qué pesos de culpa injusta estás cargando ahora mismo?",
    "step1Sub": "La culpa sana dice \"falté a mi valor y puedo reparar\". La falsa castiga límites normales.",
    "inputLabel": "Opcional: 1 peso de culpa injusta que decido soltar hoy (100% local):",
    "inputPlaceholder": "Ejemplo: Sentirme culpable por tomarme el domingo libre en lugar de contestar cosas no urgentes",
    "ctaBtn": "Filtrar culpa y armar plan de liberación",
    "resultBadge": "PASO 2 • TU VEREDICTO DE CULPA VS. RESPONSABILIDAD",
    "noteTitle": "El peso injusto que suelto hoy",
    "meterLabel": "Libertad frente a culpa falsa",
    "scriptTitle": "Chequeo realista cuando golpea la culpa falsa",
    "stepsTitle": "3 pasos para soltar culpas heredadas o injustas",
    "stickyTitle": "¿Sientes a menudo que debes gestionar las emociones de todos?",
    "stickySub": "Haz la Auditoría de Codependencia e Interdependencia",
    "stickyBtn": "Ir a auditoría →",
    "skip": "Ir a la herramienta",
    "back": "← Los 220 Laboratorios",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar guion",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Guion copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
  },
  "pt": {
    "title": "Filtro entre Culpa Falsa e Responsabilidade Real | DopaBrain",
    "metaDesc": "Separe responsabilidade saudável de 5 armadilhas de culpa herdada (descansar, impor limites, humor dos outros) diretamente no seu navegador.",
    "keywords": "culpa falsa vs responsabilidade, parar de sentir culpa por descansar, culpa apos limites, dopabrain",
    "kicker": "SOLTAR CULPA FALSA • INTEGRIDADE LIMPA",
    "heroTitle": "Filtro de Culpa Falsa e Responsabilidade Real",
    "heroLead": "Esmagado pela culpa só por descansar, dizer não ou não consertar o mau humor alheio? Audite 5 armadilhas de culpa falsa e devolva o que não é seu.",
    "chip1": "5 Armadilhas de culpa",
    "chip2": "Comando para soltar",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • VEJA SINAIS DE CULPA FALSA AGORA (1 = LIVRE, 5 = PESADA)",
    "step1Title": "Quais pesos injustos de culpa você anda carregando agora?",
    "step1Sub": "Culpa saudável aponta um valor quebrado para reparar; culpa falsa pune limites normais.",
    "inputLabel": "Opcional: 1 culpa injusta que escolho deixar no chão hoje (100% local):",
    "inputPlaceholder": "Exemplo: Culpa por tirar o domingo livre em vez de responder recados não urgentes",
    "ctaBtn": "Filtrar culpa e gerar plano de alívio",
    "resultBadge": "PASSO 2 • SEU VEREDICTO DE CULPA VS. RESPONSABILIDADE",
    "noteTitle": "O peso injusto que solto hoje",
    "meterLabel": "Liberdade frente à culpa falsa",
    "scriptTitle": "Teste de realidade quando a culpa falsa bater",
    "stepsTitle": "3 passos para soltar culpas injustas ou antigas",
    "stickyTitle": "Sente com frequência que precisa gerenciar o humor de todo mundo?",
    "stickySub": "Faça a Auditoria de Codependência e Interdependência",
    "stickyBtn": "Ir para auditoria →",
    "skip": "Ir para a ferramenta",
    "back": "← Todos os 220 Laboratórios",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar roteiro",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Marcos psicológicos e referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Roteiro copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!"
  },
  "de": {
    "title": "Falsche Schuld vs. Verantwortung-Filter | DopaBrain",
    "heroTitle": "Schuld- & Verantwortungs-Filter",
    "ctaBtn": "Schuldgefühle klären",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Filtre Fausse Culpabilité vs Responsabilité | DopaBrain",
    "heroTitle": "Filtre Fausse Culpabilité",
    "ctaBtn": "Clarifier ma responsabilité",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Фильтр ложной вины и ответственности | DopaBrain",
    "heroTitle": "Фильтр ложной вины",
    "ctaBtn": "Отделить ложную вину",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "झूठा अपराधबोध बनाम जिम्मेदारी फ़िल्टर | DopaBrain",
    "heroTitle": "अपराधबोध फ़िल्टर",
    "ctaBtn": "जिम्मेदारी स्पष्ट करें",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Filter Rasa Bersalah Semu vs. Tanggung Jawab | DopaBrain",
    "heroTitle": "Filter Rasa Bersalah",
    "ctaBtn": "Saring Rasa Bersalah",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Sahte Suçluluk vs. Sorumluluk Filtresi | DopaBrain",
    "heroTitle": "Sahte Suçluluk Filtresi",
    "ctaBtn": "Suçluluk ve Sorumluluğu Ayır",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "no_guilt",
    "en": "Boundary Guilt — Feeling \"selfish\" simply for declining an extra favor or request",
    "ko": "거절 죄책감 — 정중히 거절했을 뿐인데 이기적인 사람이 된 기분이 듦",
    "zh": "拒绝内疚感 — 仅仅因为礼貌推掉额外请求就觉得自己“很自私”",
    "ja": "断る罪悪感 — 丁寧に断っただけなのに自分が冷たい・わがままだと感じる",
    "de": "Grenzen-Schuldgefühl — Sich „egoistisch“ fühlen, nur weil man eine Bitte ablehnt",
    "fr": "Culpabilité de dire non — Se sentir « égoïste » simplement pour avoir refusé un service",
    "es": "Culpa al poner límites — Sentirte \"egoísta\" solo por rechazar un favor extra",
    "pt": "Culpa ao impor limites — Sentir-se \"egoísta\" apenas por recusar um favor extra"
  },
  {
    "id": "rest_guilt",
    "en": "Rest & Recovery Guilt — Feeling anxious or undeserving whenever you sit still and recharge",
    "ko": "휴식 죄책감 — 아무것도 안 하고 쉬는 시간에도 뭔가 해야 할 것 같아 불안함",
    "zh": "休息内疚感 — 只要坐下来放松充电就焦虑不安，觉得自己不配休息",
    "ja": "休む罪悪感 — 何もせず休んでいると怠けている気がして落ち着かない",
    "de": "Ruhe-Schuldgefühl — Unruhe oder schlechtes Gewissen beim Ausruhen",
    "fr": "Culpabilité du repos — Anxiété dès que vous vous posez pour récupérer",
    "es": "Culpa por descansar — Sentir ansiedad o poco mérito cuando paras a recargarte",
    "pt": "Culpa ao descansar — Ansiedade ou sensação de não merecer ao parar para recarregar"
  },
  {
    "id": "mood_guilt",
    "en": "Others’ Emotion Guilt — Feeling at fault when another adult is disappointed or stressed",
    "ko": "타인 기분 죄책감 — 다른 성인이 실망하거나 스트레스받으면 내 탓처럼 느껴짐",
    "zh": "他人情绪包揽 — 另一个成年人失望或压力大时，自动觉得是自己的错",
    "ja": "他人の機嫌への罪悪感 — 他の大人が不機嫌や落ち込みを見せると自分のせいに思える",
    "de": "Schuld für fremde Stimmung — Sich schuldig fühlen, wenn ein anderer Erwachsener enttäuscht ist",
    "fr": "Culpabilité face à l’humeur d’autrui — Vous sentir en faute dès qu’un autre adulte est déçu",
    "es": "Culpa por emociones ajenas — Sentirte responsable si otro adulto está molesto o estresado",
    "pt": "Culpa pelo humor alheio — Sentir que errou quando outro adulto fica frustrado"
  },
  {
    "id": "hindsight",
    "en": "Unfair Hindsight Guilt — Blaming your past self using knowledge you did not have back then",
    "ko": "과거 후견지명 자책 — 당시엔 몰랐던 정보로 과거의 나를 가혹하게 심판함",
    "zh": "事后诸葛自责 — 拿着今天才有的信息去严厉审判当年不知情的自己",
    "ja": "後知恵での自己批判 — 当時は知らなかった情報で過去の自分を厳しく責める",
    "de": "Unfaire Rückblick-Schuld — Das frühere Ich mit heutigem Wissen hart verurteilen",
    "fr": "Culpabilité rétrospective — Juger votre passé avec des informations que vous n’aviez pas",
    "es": "Culpa injusta retroactiva — Juzgar a tu yo pasado con datos que entonces no tenías",
    "pt": "Culpa injusta do passado — Julgar seu eu de antes com informações que só tem hoje"
  },
  {
    "id": "outgrow",
    "en": "Outgrowing Guilt — Feeling guilty for changing priorities, habits, or energy limits",
    "ko": "변화 죄책감 — 예전 역할이나 기대와 달라진 지금의 나를 미안해함",
    "zh": "成长变化内疚 — 因为优先级、习惯或精力边界改变而对旧期待感到抱歉",
    "ja": "変化への罪悪感 — 優先順位や体力限界が変わった今の自分を申し訳なく思う",
    "de": "Entwicklungs-Schuld — Sich schuldig fühlen, weil sich Prioritäten oder Grenzen geändert haben",
    "fr": "Culpabilité d’évoluer — Vous sentir coupable que vos priorités ou limites aient changé",
    "es": "Culpa al cambiar — Sentirte culpable por cambiar prioridades, hábitos o límites de energía",
    "pt": "Culpa por amadurecer — Sentir culpa ao mudar prioridades, hábitos ou limites"
  }
];

  var TIERS = {
  "low": {
    "enT": "Heavy False-Guilt Overload — Apply the Two-Question Integrity Test",
    "koT": "거짓 죄책감 과부하 — 두 가지 진실 테스트로 짐을 내려놓으세요",
    "enD": "You are carrying emotional debt you never actually incurred. Disappointing someone’s preference is NOT the same as harming them—let normal human limits exist without self-punishment.",
    "koD": "실제로 진 적 없는 마음의 빚을 혼자 갚고 있습니다. 상대의 기대를 다 채우지 못한 것은 해를 끼친 게 아닙니다. 정상적인 한계에 죄책감을 붙이지 마세요.",
    "enS": "\"Did I act with cruelty or break a promise? No—I simply honored a reasonable human limit. Disappointment is survivable, and I do not need to punish myself for having needs.\"",
    "koS": "\"내가 악의를 품거나 약속을 어겼나? 아니야—그저 자연스러운 인간의 한계를 지켰을 뿐이야. 상대의 아쉬움은 내가 벌받아야 할 잘못이 아니야.\"",
    "enL": [
      "Ask two factual questions: (1) Did I intentionally harm anyone? (2) Is there a real repair needed? If both are no, label it \"False Guilt.\"",
      "Allow uncomfortable guilt feelings to sit in the background for 10 minutes WITHOUT undoing your boundary.",
      "Extend the exact same grace to your past self that you would offer a close friend."
    ],
    "koL": [
      "두 가지만 물어보세요: (1) 의도적으로 해를 끼쳤는가? (2) 실제 사과·복구가 필요한가? 둘 다 아니라면 \"거짓 죄책감\"이라 이름 붙이세요.",
      "불편한 죄책감이 스쳐 지나가더라도 방금 세운 경계를 취소하지 말고 10분만 견뎌 보세요.",
      "가장 친한 친구의 과거 선택에 건넬 관대함을 똑같이 과거의 나에게 적용해 보세요."
    ],
    "zhT": "重度虚假内疚超载 — 立刻使用“双问诚信测试”卸下不公平包袱",
    "zhD": "你正在偿还一笔从未真正欠下的情绪债。让别人略有失望不等于伤害别人——允许正常的人类边界存在，不再自我惩罚。",
    "zhS": "“我怀有恶意或违背承诺了吗？没有——我只是尊重了合理的人类极限。失望是可以承受的，我不必因有需求而惩罚自己。”",
    "zhL": [
      "只问两个事实问题：(1) 我故意伤害了谁吗？(2) 有需要实际修补的错吗？若都是否，就贴上“虚假内疚”标签。",
      "允许不舒服的内疚感在背景停留 10 分钟，但绝不撤销刚设好的健康边界。",
      "把你会给挚友的宽容，原封不动地给曾经尽力了的自己。"
    ],
    "jaT": "強い「偽の罪悪感」過負荷 — 2つの事実テストで不要な荷を下ろす",
    "jaD": "実際には負っていない心の借金を1人で返し続けています。相手の期待に100%応えられないことは相手を傷つけることではありません。",
    "jaS": "「悪意を持ったり約束を破ったか？いいえ、人間として自然な限界を守っただけ。相手の落胆は私が罰を受けるべき罪ではない。」",
    "jaL": [
      "2つの事実を問う：(1) 意図的に傷つけたか？ (2) 実際に修復が必要か？ 両方ノーなら「偽の罪悪感」と名付ける。",
      "居心地の悪い罪悪感が浮かんでも、立てた境界を引っ込めず10分そのままやり過ごす。",
      "親友の過去の選択にかける優しさを、そのまま過去の自分にも向ける。"
    ],
    "deT": "Starke falsche Schuldlast — Den Zwei-Fragen-Integritätstest anwenden",
    "deD": "Du zahlst emotionale Schulden ab, die du nie gemacht hast. Jemanden zu enttäuschen ist NICHT dasselbe wie ihm zu schaden.",
    "deS": "„Habe ich böswillig gehandelt oder ein Versprechen gebrochen? Nein – ich habe nur eine normale menschliche Grenze gewahrt.“",
    "deL": [
      "Zwei Fakten prüfen: (1) Habe ich absichtlich geschadet? (2) Braucht es eine echte Wiedergutmachung? Wenn zweimal Nein: „Falsche Schuld“.",
      "Das unangenehme Gefühl 10 Minuten aushalten, OHNE deine Grenze zurückzunehmen.",
      "Deinem früheren Ich dieselbe Nachsicht schenken wie einem guten Freund."
    ],
    "frT": "Surcharge de fausse culpabilité — Appliquez le test d’intégrité en 2 questions",
    "frD": "Vous remboursez une dette émotionnelle que vous n’avez jamais contractée. Décevoir une attente n’est pas faire du mal.",
    "frS": "« Ai-je agi avec cruauté ou brisé une promesse ? Non : j’ai simplement honoré une limite humaine raisonnable. »",
    "frL": [
      "Posez 2 questions factuelles : (1) Ai-je nui volontairement ? (2) Une réparation réelle s’impose-t-elle ? Sinon, étiquetez « Fausse culpabilité ».",
      "Laissez l’inconfort passer 10 minutes SANS annuler votre limite.",
      "Offrez à votre passé la même bienveillance qu’à un ami proche."
    ],
    "esT": "Sobrecarga de culpa falsa — Aplica la prueba de dos preguntas de integridad",
    "esD": "Cargas deuda emocional que nunca contrajiste. Decepcionar la expectativa ajena NO equivale a herir a alguien: permite límites humanos normales sin autocastigo.",
    "esS": "\"¿Actué con crueldad o rompí una promesa? No: solo respeté un límite humano razonable. La decepción ajena es soportable y no tengo por qué castigarme.\"",
    "esL": [
      "Haz dos preguntas de hechos: (1) ¿Dañé a alguien adrede? (2) ¿Hace falta una reparación real? Si ambas son no, nómbrala \"Culpa Falsa\".",
      "Deja que la incomodidad de culpa repose 10 minutos de fondo SIN deshacer tu límite.",
      "Ten con tu yo pasado la misma compasión que darías a un amigo cercano."
    ],
    "ptT": "Excesso de culpa falsa — Aplique o teste das duas perguntas de integridade",
    "ptD": "Você carrega dívida emocional que não contraiu. Frustrar uma preferência alheia NÃO é machucar alguém — sustente limites humanos normais sem autopunição.",
    "ptS": "\"Agi com crueldade ou quebrei promessa? Não — apenas respeitei um limite humano justo. Frustração é administrável e não exige punição.\"",
    "ptL": [
      "Pergunte dois fatos: (1) Feri alguém de propósito? (2) Existe reparo objetivo pendente? Se ambos forem não, rotule como \"Culpa Falsa\".",
      "Sustente o desconforto leve da culpa por 10 minutos SEM voltar atrás no limite combinado.",
      "Ofereça ao seu eu do passado a mesma graça que daria a um amigo querido."
    ]
  },
  "mid": {
    "enT": "Mixed Guilt Signals — Separate Clean Repair From Over-Responsibility",
    "koT": "혼합 죄책감 구간 — 깔끔한 복구와 과잉 책임을 구분하세요",
    "enD": "Part of your discomfort comes from genuine care and conscientiousness. Keep the clean integrity (apologizing briefly if truly needed) and drop the lingering self-flagellation.",
    "koD": "배려심과 책임감이 깊어 생기는 불편함입니다. 진짜 복구가 필요한 10%만 깔끔히 처리하고, 나머지 90%의 끝없는 자책은 내려놓으세요.",
    "enS": "\"I own my part cleanly—and I release responsibility for managing how everyone else feels about my healthy limits.\"",
    "koS": "\"내 몫인 부분은 깔끔하게 책임질게—하지만 내 건강한 경계에 대한 타인의 감정까지 내가 떠안지는 않을게.\"",
    "enL": [
      "If a real small mistake happened, make 1 crisp repair and close the loop—no endless rumination.",
      "Practice resting for 30 guilt-free minutes this week as nervous-system maintenance.",
      "Notice when \"guilt\" is actually just unfamiliarity with a healthier habit."
    ],
    "koL": [
      "실제 작은 실수가 있었다면 깔끔하게 1번 사과·보완하고 마음속 사건을 종결하세요.",
      "이번 주 죄책감 없는 30분 휴식을 \"신경계 유지보수\"로 일정에 넣어보세요.",
      "불편한 죄책감이 사실은 새로운 건강한 습관이 낯설어서 생기는 감각임을 기억하세요."
    ],
    "zhT": "混合内疚信号 — 把干脆的修复与过度揽责拆开",
    "zhD": "一部分不适源于你的体贴与责任感。妥善处理真正属于你的 10%，干脆放下其余 90% 的反复自责。",
    "zhS": "“属于我的那部分我坦荡负责——但我不再替别人管理他们对我健康边界的情绪反应。”",
    "zhL": [
      "若确有小失误，干脆利落修复一次就合上档案，不再反刍。",
      "本周特意安排 30 分钟零内疚休息，视作神经系统例行保养。",
      "觉察到很多“内疚”其实只是还不习惯新的健康边界。"
    ],
    "jaT": "混合罪悪感ゾーン — すっきりした修復と過剰責任を切り分ける",
    "jaD": "思いやりと責任感の強さゆえの違和感です。本当に必要な10%だけ整え、残り90%の自責は手放しましょう。",
    "jaS": "「自分の分は誠実に引き受ける。でも私の健全な境界に対する他人の感情までは背負わない。」",
    "jaL": [
      "実際の小さなミスがあれば1度すっきり謝罪・修正し心の案件を閉じる。",
      "今週、罪悪感なしの30分休息を「神経メンテナンス」として予定に入れる。",
      "違和感の正体は悪さではなく、新しい健全習慣への不慣れだと気づく。"
    ],
    "deT": "Gemischte Schuldsignale — Saubere Klärung von Überverantwortung trennen",
    "deD": "Ein Teil des Unbehagens zeigt deine Fürsorge. Kläre die echten 10 % sauber und lass die übrigen 90 % Grübeln los.",
    "deS": "„Ich übernehme meinen Anteil sauber – aber nicht die Verantwortung für fremde Gefühle zu meinen Grenzen.“",
    "deL": [
      "Bei einem kleinen echten Fehler einmal klar reparieren und abschließen.",
      "Diese Woche 30 Minuten schuldfreie Ruhe als Wartung einplanen.",
      "Erkennen, dass „Schuld“ oft nur ungewohnte gesunde Selbstfürsorge ist."
    ],
    "frT": "Signaux mitigés — Séparez réparation propre et sur-responsabilité",
    "frD": "Une part de cet inconfort vient de votre bienveillance. Gérez proprement les 10 % qui vous reviennent et lâchez les 90 % d’auto-reproche.",
    "frS": "« J’assume ma part avec intégrité, et je laisse aux autres la gestion de leurs émotions face à mes limites. »",
    "frL": [
      "Si une petite erreur existe, réparez simplement une fois et refermez le dossier.",
      "Planifiez 30 minutes de repos sans culpabilité cette semaine.",
      "Remarquez quand la « culpabilité » n’est que le signe d’une nouvelle habitude saine."
    ],
    "esT": "Señales mixtas — Separa reparación limpia de sobre-responsabilidad",
    "esD": "Parte de tu incomodidad nace de tu cuidado y conciencia. Conserva la integridad real y suelta la autoflagelación.",
    "esS": "\"Asumo lo que sí es mío con limpieza y suelto la obligación de gestionar cómo reaccionan otros a mis límites.\"",
    "esL": [
      "Si hubo un error pequeño real, haz 1 reparación concreta y cierra el ciclo sin rumiar.",
      "Practica 30 minutos de descanso sin culpa esta semana como mantenimiento del sistema nervioso.",
      "Distingue cuándo la \"culpa\" es solo falta de costumbre de un hábito más sano."
    ],
    "ptT": "Sinais mistos — Separe reparo limpo de excesso de responsabilidade",
    "ptD": "Parte do incômodo vem do seu senso de cuidado. Guarde a responsabilidade justa e solte o excesso.",
    "ptS": "\"Assumo limpo a minha parte e solto o peso de controlar como os outros reagem aos meus limites.\"",
    "ptL": [
      "Se houve erro real pequeno, faça 1 ajuste direto e encerre sem ruminação.",
      "Pratique 30 minutos de descanso sem culpa nesta semana como cuidado básico.",
      "Note quando a \"culpa\" é apenas estranhamento diante de um hábito mais saudável."
    ]
  },
  "high": {
    "enT": "Clean Accountability — Integrity Without Self-Punishment",
    "koT": "맑은 책임감 — 자기 처벌 없는 단단한 진정성",
    "enD": "You distinguish real values-alignment from manipulative or inherited guilt cleanly. That clarity lets you show up warmly while staying grounded in your limits.",
    "koD": "진짜 가치에 따른 책임과 불필요한 눈치 죄책감을 잘 구분하고 있습니다. 이런 명료함 덕분에 관계에서도 지치지 않고 따뜻함을 유지할 수 있습니다.",
    "enS": "\"I care deeply about integrity, and honoring my own rest and boundaries is part of how I stay reliable.\"",
    "koS": "\"나는 성실함을 소중히 여기며, 나의 휴식과 경계를 지키는 것이 곧 오래 신뢰받는 방법이야.\"",
    "enL": [
      "Keep using quick factual checks whenever old guilt habits whisper.",
      "Model guilt-free rest and clear boundaries for people around you.",
      "Celebrate clean, honest choices over anxious over-explaining."
    ],
    "koL": [
      "오래된 죄책감 습관이 스멀스멀 올라올 때 사실 2문항으로 가볍게 정리하세요.",
      "주변 사람들에게도 죄책감 없이 쉬고 경계를 지키는 건강한 본보기를 보여주세요.",
      "불안한 과잉 변명 대신 담백하고 정직한 선택을 계속 신뢰하세요."
    ],
    "zhT": "澄明责任感 — 有原则而不自我惩罚",
    "zhD": "你能清晰区分真正的价值担当与被强加的虚假内疚，因此既能温暖待人又能稳稳守住能量。",
    "zhS": "“我珍视诚信与担当，而尊重自己的休息与边界正是我保持长久可靠的方式。”",
    "zhL": [
      "每当旧的内疚习惯冒头时，用双问事实核对快速归位。",
      "用大方无愧的休息为身边人示范健康边界。",
      "继续信赖坦诚简洁的选择，取代焦虑的过度解释。"
    ],
    "jaT": "澄んだ責任感 — 自己処罰のない健やかな誠実さ",
    "jaD": "本来の価値観に基づく責任と不要な罪悪感をクリアに区別できており、疲れず温かさを保てています。",
    "jaS": "「私は誠実さを大切にしており、自分の休息と境界を守ることが長く信頼される土台だ。」",
    "jaL": [
      "古い罪悪感が出た時は2問の事実チェックで軽く整える。",
      "周囲にも罪悪感なく休む健全な姿を見せていく。",
      "過剰な言い訳ではなくシンプルで誠実な選択を信頼し続ける。"
    ],
    "deT": "Klare Verantwortung — Integrität ohne Selbstbestrafung",
    "deD": "Du trennst echte Werte-Verantwortung sauber von manipulativer oder anerzogener Schuld.",
    "deS": "„Mir ist Integrität wichtig – und Ruhe wie klare Grenzen halten mich langfristig verlässlich.“",
    "deL": [
      "Bei alten Schuld-Gedanken kurz den Fakten-Check nutzen.",
      "Schuldfreie Erholung im Alltag vorleben.",
      "Weiter auf klare, ruhige Entscheidungen statt Rechtfertigungen setzen."
    ],
    "frT": "Responsabilité lucide — Intégrité sans auto-punition",
    "frD": "Vous distinguez nettement vraie responsabilité et culpabilité héritée, restant chaleureux sans vous épuiser.",
    "frS": "« Je tiens à mon intégrité, et honorer mon repos comme mes limites me rend fiable dans la durée. »",
    "frL": [
      "Gardez le réflexe rapide des 2 questions factuelles.",
      "Incarnez un repos serein et des limites claires autour de vous.",
      "Faites confiance aux choix simples et honnêtes plutôt qu’aux longues excuses."
    ],
    "esT": "Responsabilidad clara — Integridad sin autocastigo",
    "esD": "Distingues con nitidez valores reales de culpas heredadas o manipuladoras.",
    "esS": "\"Valoro mucho la integridad, y cuidar mi descanso y límites es parte de ser confiable.\"",
    "esL": [
      "Sigue usando chequeos breves de hechos cuando aparezcan viejos ecos de culpa.",
      "Modela descanso sano y límites claros a tu alrededor.",
      "Celebra decisiones directas en lugar de justificarte por ansiedad."
    ],
    "ptT": "Responsabilidade limpa — Integridade sem autoataque",
    "ptD": "Você diferencia bem valores reais de culpas herdadas ou manipulativas.",
    "ptS": "\"Prezo pela integridade, e respeitar meu descanso e limites faz parte de ser confiável.\"",
    "ptL": [
      "Continue aplicando checagens de fatos sempre que ecoarem culpas antigas.",
      "Dê exemplo de descanso tranquilo e limites claros ao redor.",
      "Prefira escolhas simples e sinceras em vez de explicações ansiosas."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_guilt_filter_v1";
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
      window.gtag('event', "guilt_filter_complete", {
        tool_slug: "guilt-vs-responsibility-filter",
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
      var shareUrl = "https://dopabrain.com/portal/tools/guilt-vs-responsibility-filter.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "guilt-vs-responsibility-filter",
        filename: 'dopabrain-guilt-vs-responsibility-filter-card.png',
        badge: "DROP FALSE GUILT • KEEP CLEAN INTEGRITY",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#a855f7",
        accent2: "#06b6d4"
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
