/* Empathy Fatigue & Caregiver Boundary Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Empathy Fatigue & Caregiver Boundary Kit | DopaBrain",
    "metaDesc": "Absorbing everyone else’s stress until you feel emotionally numb or quietly resentful? Audit 5 empathy-overload leaks locally and build warm, guilt-free caring boundaries.",
    "kicker": "COMPASSION SUSTAINABILITY • EMPATHY BOUNDARY KIT",
    "heroTitle": "Empathy Fatigue & Caregiver Boundary Kit",
    "heroLead": "Absorbing everyone else’s stress until you feel emotionally numb or quietly resentful? Audit 5 empathy-overload leaks locally and build warm, guilt-free caring boundaries.",
    "chip1": "5 Empathy Leaks",
    "chip2": "Warm Boundary Scripts",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK EMPATHY OVERLOAD SIGNALS (1 = GROUNDED, 5 = ABSORBING)",
    "step1Title": "How are other people’s emotions draining your reserve right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One warm boundary I will practice this week without over-explaining (100% local):",
    "ctaBtn": "Build My Empathy Boundary Kit",
    "resultBadge": "STEP 2 • YOUR SUSTAINABLE COMPASSION PLAN",
    "noteTitle": "My Warm Boundary Practice This Week",
    "meterLabel": "Emotional Autonomy Reserve",
    "scriptTitle": "Warm, Clear Caring-Without-Carrying Script",
    "stepsTitle": "3 Grounding Shifts From Emotional Sponge to Warm Anchor",
    "stickyTitle": "Curious how sensitive your nervous system is to others’ moods?",
    "stickySub": "Take the free HSP Sensitivity Profile next",
    "stickyBtn": "HSP Test →",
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
    "savedCard": "1080×1920 PNG Summary Card saved!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Mode"
  },
  "ko": {
    "title": "공감 피로·돌봄 에너지 경계 키트 | DopaBrain",
    "metaDesc": "주변 사람들의 감정을 모두 떠안다가 어느새 감정적 마비나 속상함이 쌓이나요? 5가지 공감 과부하 누수를 비공개로 점검하고 죄책감 없는 따뜻한 경계를 세우세요.",
    "kicker": "공감 피로 회복 · 따뜻한 경계 키트",
    "heroTitle": "공감 피로·돌봄 에너지 경계 키트",
    "heroLead": "주변 사람들의 감정을 모두 떠안다가 어느새 감정적 마비나 속상함이 쌓이나요? 5가지 공감 과부하 누수를 비공개로 점검하고 죄책감 없는 따뜻한 경계를 세우세요.",
    "chip1": "5가지 공감 누수",
    "chip2": "따뜻한 경계 스크립트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 공감 과부하 신호 점검 (1 = 안정적, 5 = 과도 흡수)",
    "step1Title": "지금 타인의 감정과 기대가 내 에너지를 가장 크게 소모하는 방식은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 과한 해명 없이 이번 주 실천할 따뜻한 경계 1가지 (100% 로컬):",
    "ctaBtn": "내 공감 피로 경계 키트 만들기",
    "resultBadge": "2단계 • 지속가능한 공감·경계 플랜",
    "noteTitle": "이번 주 실천할 따뜻한 경계",
    "meterLabel": "감정적 독립성·여유 지수",
    "scriptTitle": "따뜻하지만 떠안지 않는 경계 문장",
    "stepsTitle": "감정 스펀지에서 단단한 지지자로 바뀌는 3단계",
    "stickyTitle": "타인의 감정과 자극에 대한 나의 민감도가 궁금하신가요?",
    "stickySub": "무료 HSP 민감성 테스트로 나의 감각·공감 성향 확인",
    "stickyBtn": "HSP 테스트 →",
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
    "savedCard": "1080×1920 요약 카드를 저장했습니다!",
    "cardIdxLabel": "지수",
    "cardModeLabel": "단계"
  },
  "zh": {
    "title": "共情疲劳与温和边界工具包 | DopaBrain",
    "heroTitle": "共情疲劳与温和边界工具包",
    "heroLead": "总是把别人的焦虑扛到自己肩上，久了变得又麻木又委屈？本地自查 5 大共情消耗漏斗，建立温暖却不必硬扛的自保边界。",
    "back": "← 心理健康实验室",
    "chip3": "100% 本地隐私",
    "skip": "跳至工具正文",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制脚本",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本交互工作区为教育性自我反思工具，不构成临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制定制方案脚本！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 卡片！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "模式",
    "metaDesc": "吸纳太多身边人的负面压力直到情绪麻木或暗生怨气？本地排查 5 大共情耗电漏洞，学会不带愧疚的温暖界限沟通术。",
    "kicker": "可持续关怀 • 共情边界工具包",
    "chip1": "5 大共情漏斗",
    "chip2": "温和边界话术",
    "step1Badge": "第 1 步 • 检查共情过载信号（1 = 稳健，5 = 过度吸收）",
    "step1Title": "别人的情绪与期待眼下是怎么一点点耗光你的？",
    "step1Sub": "回答与备注 100% 仅保留在本地浏览器，绝不对外传输。",
    "inputLabel": "选填：这周我不用过度解释就能练习的 1 个温和边界（100% 本地）：",
    "ctaBtn": "生成我的共情边界工具包",
    "resultBadge": "第 2 步 • 你的可持续关怀与边界方案",
    "noteTitle": "本周我练习的温和边界",
    "meterLabel": "情感独立与余裕度",
    "scriptTitle": "有关怀但替自己留余地的高情商边界话术",
    "stepsTitle": "从“情绪海绵”变成“沉稳锚点”的 3 个转变",
    "stickyTitle": "想了解自己对他人的情绪和环境刺激有多敏感吗？",
    "stickySub": "打开免费 HSP 高敏感特质自测",
    "stickyBtn": "HSP 自测 →"
  },
  "ja": {
    "title": "共感疲労・ケア境界線バウンダリーキット | DopaBrain",
    "heroTitle": "共感疲労＆温かい境界線キット",
    "heroLead": "周囲の不安や機嫌をスポンジのように吸い込みすぎて限界が来ていませんか？5つの共感の漏れを整理し、冷たくならずに自分を守る言葉を持ちましょう。",
    "back": "← メンタルウェルネス・ラボ",
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カード保存 (PNG)",
    "copyBtn": "文面をコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己省察に関する注記:",
    "discText": "本ツールは教育目的の自己省察ワークスペースであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "カスタム文面をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNG カードを保存しました！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "モード",
    "metaDesc": "周りのストレスをすべて背負って心が麻痺したり密かに不満が溜まっていませんか？5つの共感消耗をローカルで点検し、罪悪感のない温かい境界線を作ります。",
    "kicker": "持続可能な思いやり • 共感境界キット",
    "chip1": "5つの共感漏れ",
    "chip2": "温かい境界フレーズ",
    "step1Badge": "STEP 1 • 共感オーバーロードのサインを確認（1 = 安定、5 = 抱え込み）",
    "step1Title": "今、他人の感情や期待はどのようにあなたの余力を削っていますか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：言い訳せずに今週試す「やさしい境界線」1つ（100% ローカル）：",
    "ctaBtn": "共感バウンダリーキット作成",
    "resultBadge": "STEP 2 • 持続可能な思いやりプラン",
    "noteTitle": "今週実践するやさしい境界線",
    "meterLabel": "感情の自律・ゆとり度",
    "scriptTitle": "温かくも背負い込まない境界スクリプト",
    "stepsTitle": "感情スポンジから落ち着いた支え手へ変わる 3 ステップ",
    "stickyTitle": "他人の気分や刺激に対する自分の感受性を見ますか？",
    "stickySub": "無料HSP感覚処理感受性プロフィールへ進む",
    "stickyBtn": "HSP診断 →"
  },
  "es": {
    "skip": "Ir a la herramienta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Kit de Fatiga por Empatía y Límites al Cuidar | DopaBrain",
    "heroTitle": "Kit de Fatiga por Empatía y Límites Saludables",
    "heroLead": "¿Cargas con las emociones ajenas hasta quedar vacío o resentido? Evalúa 5 fugas de empatía en local y arma respuestas cálidas con fronteras claras y sin culpa.",
    "metaDesc": "¿Absorbes el estrés de todos hasta sentirte agotado o resentido en silencio? Audita 5 fugas de empatía en local y crea límites cálidos sin culpa.",
    "kicker": "COMPASIÓN SOSTENIBLE • KIT DE LÍMITES",
    "chip1": "5 Fugas de Empatía",
    "chip2": "Límites Sin Culpa",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TU SOBRECARGA EMPÁTICA (1 = FIRME, 5 = ABSORBIENDO TODO)",
    "step1Title": "¿Cómo están agotando tu reserva las emociones de los demás?",
    "step1Sub": "Tus respuestas permanecen 100 % privadas en tu navegador; ningún dato sale de tu equipo.",
    "inputLabel": "Opcional: Un límite cálido que practicaré esta semana sin dar mil explicaciones (100 % local):",
    "ctaBtn": "Crear mi Kit de Límites de Empatía",
    "resultBadge": "PASO 2 • TU PLAN DE COMPASIÓN SOSTENIBLE",
    "noteTitle": "Mi Práctica de Límite Cálido Esta Semana",
    "meterLabel": "Reserva de Autonomía Emocional",
    "scriptTitle": "Guion de Cuidado Cálido Sin Cargar con Todo",
    "stepsTitle": "3 Giros para Pasar de Esponja Emocional a Ancla Serena",
    "stickyTitle": "¿Te intriga qué tan sensible es tu sistema nervioso ante otros?",
    "stickySub": "Haz después el Test gratuito de Alta Sensibilidad (PAS)",
    "stickyBtn": "Test PAS →"
  },
  "pt": {
    "skip": "Ir para a ferramenta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Kit de Fadiga de Empatia e Limites para Quem Cuida | DopaBrain",
    "heroTitle": "Kit de Fadiga por Empatia e Limites Saudáveis",
    "heroLead": "Absorve a carga emocional dos outros até se sentir drenado ou irritado em silêncio? Avalie 5 excessos de empatia localmente e monte respostas afetuosas com fronteiras claras.",
    "metaDesc": "Absorvendo o estresse de todo mundo até ficar anestesiado ou ressentido? Audite 5 vazamentos de empatia localmente e crie limites gentis sem culpa.",
    "kicker": "COMPAIXÃO SUSTENTÁVEL • KIT DE LIMITES",
    "chip1": "5 Vazamentos Empáticos",
    "chip2": "Limites Sem Culpa",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE A SOBRECARGA EMPÁTICA (1 = ENRAIZADO, 5 = ABSORVENDO TUDO)",
    "step1Title": "Como as emoções alheias estão drenando sua reserva agora?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Um limite afetuoso que vou praticar esta semana sem me justificar demais (100 % local):",
    "ctaBtn": "Montar Meu Kit de Limites Empáticos",
    "resultBadge": "PASSO 2 • SEU PLANO DE COMPAIXÃO SUSTENTÁVEL",
    "noteTitle": "Minha Prática de Limite Afetuoso na Semana",
    "meterLabel": "Reserva de Autonomia Emocional",
    "scriptTitle": "Fala de Apoio Acolhedor Sem Carregar o Peso Todo",
    "stepsTitle": "3 Viradas de Esponja Emocional para Âncora Segura",
    "stickyTitle": "Quer entender o quanto seu sistema nervoso sente o clima alheio?",
    "stickySub": "Faça grátis o Perfil de Alta Sensibilidade (PAS)",
    "stickyBtn": "Teste PAS →"
  },
  "de": {
    "title": "Empathie-Müdigkeits- & Fürsorge-Grenzen-Kit | DopaBrain",
    "heroTitle": "Empathie-Müdigkeits- & Grenzen-Kit",
    "heroLead": "Du fängst jede Stimmung anderer auf, bis du innerlich ausbrennst oder still grollst? Finde 5 Empathie-Lecks lokal und formuliere herzliche Grenzen ohne Schuld.",
    "back": "← Mental-Wellness-Labor",
    "chip3": "100 % Privat (Lokal)",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Infokarte speichern (PNG)",
    "copyBtn": "Text kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Referenzen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieser interaktive Bereich dient der edukativen Selbstreflexion und ersetzt keine klinische Diagnose oder Behandlung.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Plan-Text kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Modus",
    "metaDesc": "Den Stress aller anderen aufsaugen, bis du taub oder innerlich gereizt wirst? Prüfe 5 Empathie-Energielecks lokal für herzliche Grenzen ohne Schuldgefühle.",
    "kicker": "NACHHALTIGE FÜRSORGE • GRENZEN-KIT",
    "chip1": "5 Empathie-Lecks",
    "chip2": "Herzliche Grenzen",
    "step1Badge": "SCHRITT 1 • EMPATHIE-ÜBERLAST PRÜFEN (1 = GEERDET, 5 = AUFSAUGEND)",
    "step1Title": "Wie zehren die Gefühle anderer gerade am stärksten an deiner Reserve?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine herzliche Grenze diese Woche ohne langes Rechtfertigen (100 % lokal):",
    "ctaBtn": "Mein Empathie-Grenzen-Kit bauen",
    "resultBadge": "SCHRITT 2 • DEIN PLAN FÜR NACHHALTIGES MITGEFÜHL",
    "noteTitle": "Meine herzliche Grenze diese Woche",
    "meterLabel": "Emotionale Eigenständigkeit",
    "scriptTitle": "Mitfühlendes Grenzen-Skript ohne Übernehmen",
    "stepsTitle": "3 Schritte vom Gefühls-Schwamm zum ruhigen Anker",
    "stickyTitle": "Wie sensibel reagiert dein Nervensystem auf fremde Stimmungen?",
    "stickySub": "Mache als Nächstes das kostenlose HSP-Sensibilitätsprofil",
    "stickyBtn": "HSP-Test →"
  },
  "fr": {
    "title": "Kit Fatigue Empathique & Limites Bienveillantes | DopaBrain",
    "heroTitle": "Kit Fatigue Empathique & Limites Saines",
    "heroLead": "Vous portez l’humeur et les soucis des autres jusqu’à vous vider en silence ? Auditez 5 fuites d’hyper-empathie en local et posez des limites chaleureuses sans vous justifier.",
    "back": "← Labo Bien-Être Mental",
    "chip3": "100 % Privé (Local)",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer carte Résumé 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques & références",
    "discTitle": "Avertissement éditorial d’autoréflexion :",
    "discText": "Cet espace interactif est un outil pédagogique d’autoréflexion, non un diagnostic clinique ni un traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "cardIdxLabel": "Indice",
    "cardModeLabel": "Mode",
    "metaDesc": "Absorber le stress de tout le monde jusqu’à l’engourdissement ou le ressentiment ? Identifiez 5 fuites d’empathie en local pour poser des limites douces sans culpabilité.",
    "kicker": "COMPASSION DURABLE • LIMITES SAINES",
    "chip1": "5 fuites d’empathie",
    "chip2": "Limites chaleureuses",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA SURCHARGE EMPATHIQUE (1 = ANCRÉ, 5 = ÉPONGE)",
    "step1Title": "Comment les émotions des autres puisent-elles le plus dans votre réserve ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Une limite douce à pratiquer sans sur-expliquer cette semaine (100 % local) :",
    "ctaBtn": "Créer mon kit de limites empathiques",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE COMPASSION DURABLE",
    "noteTitle": "Ma limite bienveillante de la semaine",
    "meterLabel": "Réserve d’autonomie émotionnelle",
    "scriptTitle": "Formule chaleureuse pour soutenir sans tout porter",
    "stepsTitle": "3 bascules de l’éponge émotionnelle à l’ancre calme",
    "stickyTitle": "Curieux(se) de mesurer votre sensibilité émotionnelle globale ?",
    "stickySub": "Faites ensuite le bilan gratuit d’Hypersensibilité HSP",
    "stickyBtn": "Test HSP →"
  },
  "ru": {
    "title": "Набор границ при усталости от эмпатии | DopaBrain",
    "heroTitle": "Набор границ при усталости от эмпатии",
    "heroLead": "Выявите 5 утечек эмоционального выгорания и соберите тёплые границы без чувства вины.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "एम्पैथी फटीग व केयरगिवर बाउंड्री किट | DopaBrain",
    "heroTitle": "एम्पैथी फटीग व केयरगिवर बाउंड्री किट",
    "heroLead": "5 भावनात्मक थकान स्रोतों की जांच करें और बिना अपराधबोध के स्वस्थ सीमाएं बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Batas Kelelahan Empati & Perawat | DopaBrain",
    "heroTitle": "Kit Batas Kelelahan Empati & Perawat",
    "heroLead": "Audit 5 kebocoran beban empati dan bangun batas hangat tanpa rasa bersalah.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Empati Yorgunluğu ve Sınır Kiti | DopaBrain",
    "heroTitle": "Empati Yorgunluğu ve Sınır Kiti",
    "heroLead": "5 empati yükü sızıntısını analiz edin ve suçluluk duymadan sıcak sınırlar kurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "emotional_sponge",
    "en": "Mood Absorption — Carrying a friend’s or colleague’s bad mood for hours afterward",
    "ko": "감정 흡수 — 대화 후에도 상대의 우울·짜증을 몇 시간씩 내 것처럼 안고 감",
    "zh": "情绪海绵效应 — 聊完几小时脑子里还一直背着朋友或同事的坏心情",
    "ja": "感情の吸収スポンジ — 会話の後も相手の不機嫌や落ち込みを何時間も引きずる",
    "de": "Stimmungs-Aufsaugen — Schlechte Laune von Freunden oder Kollegen stundenlang mittragen",
    "fr": "Éponge émotionnelle — Garder des heures durant l’humeur lourde d’un proche ou collègue",
    "es": "Absorción del ánimo — Cargar durante horas con el mal humor de un amigo o compañero",
    "pt": "Absorção de humor — Carregar por horas o mau humor de um amigo ou colega"
  },
  {
    "id": "unsolicited_fixer",
    "en": "Automatic Rescuer Mode — Feeling responsible to solve problems others didn’t ask you to fix",
    "ko": "자동 해결사 모드 — 부탁받지 않은 상대의 문제까지 내가 해결해야 할 것 같음",
    "zh": "自动救火队长 — 连对方没求你帮忙解决的事，也忍不住觉得是自己责任",
    "ja": "おせっかい救済モード — 頼まれてもいない問題まで自分が解決すべきだと感じる",
    "de": "Automatischer Retter-Modus — Sich verantwortlich fühlen, fremde Probleme unaufgefordert zu lösen",
    "fr": "Mode sauveur automatique — Se sentir responsable de régler des soucis non demandés",
    "es": "Modo rescatista automático — Sentirte obligado a resolver problemas que nadie te pidió",
    "pt": "Modo salvador automático — Sentir obrigação de consertar problemas que ninguém pediu para resolver"
  },
  {
    "id": "one_way_venting",
    "en": "Unbounded Venting Calls — Listening past exhaustion without checking your own capacity",
    "ko": "무제한 하소연 수용 — 내가 지쳐 있는데도 끝없이 들어주다 방전됨",
    "zh": "无上限吐苦水通话 — 自己都累透了还硬撑着听完漫长抱怨，不敢顾及自己容量",
    "ja": "際限ない愚痴聞き — 自分が限界でも相手の長話を受け止め続けて枯渇する",
    "de": "Endlose Auskotz-Gespräche — Über die eigene Erschöpfung hinaus zuhören",
    "fr": "Déversoir sans fin — Écouter bien au-delà de votre propre épuisement",
    "es": "Desahogos sin límite — Escuchar más allá de tu cansancio sin revisar tu capacidad",
    "pt": "Desabafos sem limite — Ouvir além da exaustão sem consultar sua própria bateria"
  },
  {
    "id": "guilt_on_rest",
    "en": "Self-Care Guilt — Feeling selfish whenever you rest while someone else is struggling",
    "ko": "휴식 죄책감 — 다른 사람이 힘들어할 때 내가 쉬면 이기적이라고 느낌",
    "zh": "休息即愧疚感 — 只要想到身边有人在受苦，自己一歇着就觉得自私",
    "ja": "休む罪悪感 — 周りが大変なときに自分が休むとわがままな気がして落ち着かない",
    "de": "Selbstfürsorge-Schuld — Sich egoistisch fühlen, wenn man ruht, während andere kämpfen",
    "fr": "Culpabilité du repos — Se sentir égoïste de souffler quand quelqu’un d’autre va mal",
    "es": "Culpa al descansar — Sentir egoísmo si te cuidas mientras alguien cercano lo pasa mal",
    "pt": "Culpa ao descansar — Sentir egoísmo por pausar quando alguém próximo está sofrendo"
  },
  {
    "id": "quiet_resentment",
    "en": "Silent Resentment Creep — Feeling irritable or numb because your own needs went unspoken",
    "ko": "숨은 서운함 누적 — 내 필요를 말하지 못해 점점 무감각하거나 날카로워짐",
    "zh": "沉默委屈累积 — 长期不说出自己的需要，慢慢变得烦躁或彻底冷感",
    "ja": "静かな不満の蓄積 — 自分の望みを言えないまま少しずつ冷淡・イライラが増す",
    "de": "Leiser Groll — Reizbar oder taub werden, weil eigene Bedürfnisse ungesagt bleiben",
    "fr": "Rancœur silencieuse — Devenir irritable ou indifférent(e) faute d’avoir dit ses besoins",
    "es": "Resentimiento silencioso — Volverte irritable o distante porque tus propias necesidades callaron",
    "pt": "Ressentimento silencioso — Ficar irritado ou distante porque suas necessidades não foram ditas"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Empathy Reserve Depleted — Shift From Rescuing to Compassionate Witnessing",
      "D": "Neuroscience distinguishes empathetic distress (absorbing pain until you shut down) from sustainable compassion (warm care with clear emotional borders). Recharging protects your kindness.",
      "S": "\"I care about what you’re going through, and I’m low on bandwidth tonight—can we talk for 15 minutes tomorrow when I can really be present?\"",
      "L": [
        "After heavy conversations, do a 60-second physical hand-wash or shoulder shake to mark \"their feeling is theirs.\"",
        "Ask before advising: \"Do you want listening or brainstorming right now?\"",
        "Protect one completely unscheduled hour this week where nobody needs anything from you."
      ]
    },
    "ko": {
      "T": "공감 에너지 고갈 — 해결사 역할에서 내려와 따뜻한 경계를 먼저 세우세요",
      "D": "신경과학은 타인의 고통을 그대로 떠안는 공감 피로와, 경계를 지키는 지속가능한 연민을 구분합니다. 내가 먼저 충전되어야 따뜻함도 오래갑니다.",
      "S": "\"네가 겪는 일에 진심으로 마음이 쓰이지만, 오늘은 내 에너지가 바닥이야. 내일 내가 온전히 집중해서 들을 수 있을 때 15분 정도 이야기할까?\"",
      "L": [
        "무거운 대화 뒤에는 손 씻기나 어깨 털기로 \"상대의 감정은 상대의 몫\"임을 몸으로 구분하세요.",
        "조언하기 전 먼저 물어보세요(\"지금은 들어주길 원해, 함께 해결책을 찾을까?\").",
        "이번 주 아무도 나에게 무언가를 기대하지 않는 완전한 자유 시간 1시간을 확보하세요."
      ]
    },
    "zh": {
      "T": "共情电量枯竭 — 从“立刻拯救”退回到“温和见证”",
      "D": "脑科学清楚区分“共情痛苦”（把别人的痛直接背到熄火）与“可持续慈悲”（带着温暖但心里有边界地关心）。先把自己充好电，你的善良才能走得远。",
      "S": "“我真的很在意你的处境，但我今晚实在没多余心力了——明天等我精力恢复些，咱们专心聊 15 分钟好吗？”",
      "L": [
        "沉重谈话结束后花 60 秒用流水洗手或抖抖肩膀，用身体提醒“对方的情绪归对方”。",
        "开口给建议前先问一句：“你现在想要纯倾听，还是一起想办法？”",
        "本周坚定保护出 1 小时谁也不用向你索取任何回应的纯粹留白时间。"
      ]
    },
    "ja": {
      "T": "共感エネルギー枯渇 — 「救済者」から降りて「温かい見守り手」へ",
      "D": "神経科学では他人の痛みを抱え込んで潰れる共感疲労と、境界を保つ持続可能な思いやりを明確に区別します。まず自分を満たすことが優しさを守ります。",
      "S": "「あなたが大変な状況なのは本当に気にかかるよ。ただ今夜は私の余裕が底をついていて、明日しっかり聴けるときに15分話せるかな？」",
      "L": [
        "重い会話のあとは60秒手を洗うか肩を振り「相手の感情は相手のもの」と身体で区切る。",
        "助言する前にまず尋ねる：「今はただ聴いてほしい？それとも解決策を一緒に考える？」",
        "今週、誰からも何も求められない完全な空白の1時間を死守する。"
      ]
    },
    "de": {
      "T": "Empathiereserve erschöpft — Vom Retten zum mitfühlenden Begleiten wechseln",
      "D": "Die Neurowissenschaft trennt empathischen Stress (Fremdschmerz aufsaugen) von nachhaltigem Mitgefühl mit klaren Grenzen. Dein Auftanken schützt deine Güte.",
      "S": "„Mir liegt wichtig am Herzen, was du durchmachst, aber heute Abend fehlt mir Kraft – wollen wir morgen 15 Minuten sprechen, wenn ich ganz da sein kann?“",
      "L": [
        "Nach schweren Gesprächen 60 Sekunden Hände waschen oder Schultern ausschütteln („Ihr Gefühl bleibt bei ihnen“).",
        "Vor Ratschlägen fragen: „Möchtest du gerade einfach gehört werden oder gemeinsam nach Lösungen suchen?“",
        "Schütze diese Woche eine Stunde komplett ohne Erwartungen an dich."
      ]
    },
    "fr": {
      "T": "Réserve épuisée — Passez du sauvetage à la présence bienveillante bornée",
      "D": "Les neurosciences distinguent la détresse empathique (absorber jusqu’à s’éteindre) de la compassion durable avec limites nettes. Vous recharger protège votre bonté.",
      "S": "« Ce que tu traverses compte vraiment pour moi, mais je manque d’énergie ce soir — on en parle 15 min demain quand je serai vraiment disponible ? »",
      "L": [
        "Après un échange lourd, lavez vos mains ou secouez vos épaules 60 s pour marquer la séparation.",
        "Demandez avant de conseiller : « Tu veux plutôt une écoute simple ou qu’on cherche des pistes ? »",
        "Protégez 1 heure entière cette semaine où personne n’attend rien de vous."
      ]
    },
    "es": {
      "T": "Reserva empática agotada — Pasa de rescatar a acompañar con compasión",
      "D": "La neurociencia distingue el malestar empático (absorber el dolor hasta colapsar) de la compasión sostenible (cuidado cálido con límites claros). Recargarte protege tu bondad.",
      "S": "«Me importa mucho lo que estás pasando, y hoy estoy sin batería; ¿podemos hablar 15 minutos mañana cuando sí pueda escucharte bien?»",
      "L": [
        "Tras conversaciones intensas, lávate las manos o sacude los hombros 60 segundos pensando «su emoción es suya».",
        "Pregunta antes de aconsejar: «¿Ahora prefieres que solo te escuche o buscamos ideas juntos?»",
        "Protege esta semana una hora totalmente libre en la que nadie espere nada de ti."
      ]
    },
    "pt": {
      "T": "Reserva empática esgotada — Saia do resgate para a presença compassiva",
      "D": "A neurociência diferencia sofrimento empático (absorver a dor até desligar) de compaixão sustentável (cuidado gentil com fronteiras claras). Recarregar protege sua bondade.",
      "S": "«Me importo muito com o que você está vivendo, mas hoje estou sem fôlego — podemos conversar 15 minutos amanhã com presença real?»",
      "L": [
        "Após conversas pesadas, lave as mãos ou solte os ombros por 60 segundos marcando «o sentimento é do outro».",
        "Pergunte antes de orientar: «Você quer só desabafar agora ou pensar em soluções juntos?»",
        "Proteja uma hora inteira sem compromissos na semana em que ninguém precise de nada de você."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Empathy Strain — Name Your Listening Window Up Front",
      "D": "Your warmth is a genuine strength; adding gentle time containers before heavy talks stops resentment before it starts.",
      "S": "\"I’d love to hear what’s going on—I have about 20 minutes before I need to wind down for the evening.\"",
      "L": [
        "Share your available time container gently at the start of support conversations.",
        "Check in with your own body tension once per afternoon.",
        "Balance giving support with letting one trusted person support you too."
      ]
    },
    "ko": {
      "T": "중간 공감 피로 — 대화를 시작할 때 나의 여유 시간을 먼저 알려주세요",
      "D": "따뜻한 공감력은 큰 강점입니다. 깊은 대화를 시작할 때 나의 가능한 시간 범위를 부드럽게 미리 알리면 지치지 않습니다.",
      "S": "\"무슨 일인지 편하게 들려줘. 다만 오늘 저녁 정리 시간이 있어서 20분 정도 집중해서 들을 수 있어.\"",
      "L": [
        "위로·상담 대화 초반에 내가 집중할 수 있는 시간 범위를 자연스럽게 공유하세요.",
        "오후마다 한 번씩 내 어깨·가슴의 긴장 상태를 체크하세요.",
        "들어주기만 하지 말고 믿을 수 있는 사람에게 내 이야기도 나눠보세요."
      ]
    },
    "zh": {
      "T": "中度共情负担 — 对话一开头先温和说清你能聊多久",
      "D": "温暖和倾听力是你的优势；沉重聊天开场前轻轻报一个时间容器，就能把积累暗自不满的苗头掐掉。",
      "S": "“我很愿意听你说说最近发生了什么——不过我大概有 20 分钟，之后需要整理睡前安排。”",
      "L": [
        "每次陪伴倾听的对话开头，自然地交待自己方便专注的时间范围。",
        "每天下午自查一次自己肩膀或胸口是不是正在不自觉替人绷紧。",
        "别只做单向倾听者，允许自己也向 1 位信任的人吐露近况。"
      ]
    },
    "ja": {
      "T": "中程度の共感負荷 — 会話の最初に「聴ける時間枠」を先に伝えよう",
      "D": "温かい傾聴力は素晴らしい強みです。重い話の冒頭に優しく時間枠を添えるだけで、後からのモヤモヤを防げます。",
      "S": "「何が起きているかぜひ聞きたいよ。ただ今日は夜の予定があるから20分くらい集中して聞けそう。」",
      "L": [
        "相談や愚痴を聴き始める冒頭に自分の集中できる時間幅を自然に共有する。",
        "毎日午後に一度、自分の肩や胸に不要な緊張が入っていないか確認する。",
        "聞き役に回るだけでなく、信頼できる1人に自分の話も受け止めてもらう。"
      ]
    },
    "de": {
      "T": "Mittlere Empathiebelastung — Zeitfenster gleich zu Beginn nennen",
      "D": "Deine Wärme ist eine Stärke; ein freundlicher Zeitrahmen vor schweren Gesprächen verhindert Groll, bevor er überhaupt entsteht.",
      "S": "„Ich höre dir gern zu – ich habe heute rund 20 Minuten Zeit, bevor ich mich für den Abend ausklinke.“",
      "L": [
        "Nenne gleich zu Beginn unterstützender Gespräche ruhig deinen Zeitrahmen.",
        "Prüfe einmal am Nachmittag deine eigene Schulter- und Brustspannung.",
        "Halte die Waage zwischen Stütze für andere und eigener Entlastung bei Vertrauten."
      ]
    },
    "fr": {
      "T": "Charge modérée — Annoncez votre fenêtre d’écoute dès le départ",
      "D": "Votre chaleur humaine est un atout ; poser un cadre temporel doux avant les discussions lourdes évite le ressentiment.",
      "S": "« Je t’écoute avec plaisir — j’ai environ 20 minutes devant moi avant de devoir lever le pied pour ce soir. »",
      "L": [
        "Indiquez calmement votre durée disponible dès le début des échanges sensibles.",
        "Vérifiez une fois l’après-midi les tensions de vos épaules ou de votre poitrine.",
        "Équilibrez le soutien donné en vous appuyant vous aussi sur une personne de confiance."
      ]
    },
    "es": {
      "T": "Tensión empática moderada — Define desde el inicio tu ventana de escucha",
      "D": "Tu calidez es una gran virtud; poner un límite de tiempo amable antes de charlas pesadas evita el resentimiento.",
      "S": "«Con gusto te escucho — tengo unos 20 minutos antes de desconectar para descansar.»",
      "L": [
        "Comparte con amabilidad tu tiempo disponible al empezar llamadas de apoyo.",
        "Revisa una vez cada tarde si estás acumulando tensión en hombros o pecho.",
        "Equilibra dar sostén dejando que alguien de confianza te apoye a ti también."
      ]
    },
    "pt": {
      "T": "Sobrecarga moderada — Combine antes a janela de escuta",
      "D": "Seu acolhimento é uma grande força; colocar contornos gentis de tempo antes de conversas pesadas evita ressentimento.",
      "S": "«Quero muito saber como você está — tenho cerca de 20 minutos antes de fechar o dia.»",
      "L": [
        "Avise com leveza quanto tempo você tem logo no início da conversa de apoio.",
        "Observe a tensão do seu corpo uma vez por tarde.",
        "Equilibre apoiar os outros permitindo que uma pessoa confiável também apoie você."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Grounded Compassion — Sustainable Warmth With Clear Borders",
      "D": "You are showing care without losing your own emotional center. Keep honoring your recharge rituals so your empathy remains joyful and resilient.",
      "S": "\"I can hold warm space for others while honoring my own energy limits.\"",
      "L": [
        "Keep modeling clear, kind boundaries—it teaches others they can be honest too.",
        "Maintain brief transition rituals between caregiving/work and personal rest.",
        "Notice one joy-giving activity weekly that refills your own cup."
      ]
    },
    "ko": {
      "T": "건강하고 단단한 공감력 — 경계 있는 따뜻함을 잘 유지하고 있습니다",
      "D": "내 감정 중심을 잃지 않으면서도 타인을 따뜻하게 대하고 있습니다. 지금의 충전 루틴을 계속 소중히 지켜가세요.",
      "S": "\"내 에너지 한계를 존중하면서도 타인에게 따뜻한 여백을 건넬 수 있어.\"",
      "L": [
        "분명하고 친절한 경계를 계속 보여주세요—상대에게도 건강한 기준이 됩니다.",
        "돌봄·업무와 개인 휴식 사이의 짧은 전환 의식을 유지하세요.",
        "매주 나만의 기쁨을 채워주는 활동을 1가지 이상 챙기세요."
      ]
    },
    "zh": {
      "T": "稳固的共情定力 — 有暖意又有清楚边界的可持续状态",
      "D": "你既能温暖关照身边人，又能守住自己的情绪重心。继续好好坚持那些让你快乐回血的小习惯。",
      "S": "“我能在尊重自己精力界限的同时，依然为身边人腾出温暖的空间。”",
      "L": [
        "继续自然示范清楚且友善的边界——这也在教会身边人学会坦诚相待。",
        "保留好付出照顾/工作与个人休息之间短短的抽离过渡动作。",
        "每周至少安排 1 件能由衷把你自己的杯子蓄满能量的小快乐。"
      ]
    },
    "ja": {
      "T": "安定した共感の軸 — 境界を保ちつつ温かく寄り添える状態",
      "D": "自分の感情の中心を見失わず、周囲にも温かく接することができています。元気を補う自分だけの習慣をこれからも大切に続けましょう。",
      "S": "「自分のエネルギー限界を尊重しながら、人にも温かい余白を差し出せる。」",
      "L": [
        "明確で親切な境界線を示し続けることで、相手にも誠実な関係の手本を示す。",
        "ケアや仕事とプライベートの休息を切り替える短い区切り儀式を保つ。",
        "毎週1つは自分の心を満たしてくれる純粋な楽しみを欠かさない。"
      ]
    },
    "de": {
      "T": "Geerdete Fürsorge — Nachhaltige Wärme mit klaren Grenzen",
      "D": "Du schenkst Anteilnahme, ohne dein eigenes Zentrum zu verlieren. Pflege weiter deine Ausgleichsrituale, damit Mitgefühl leicht bleibt.",
      "S": "„Ich kann anderen warmen Raum halten und zugleich meine eigenen Kraftgrenzen achten.“",
      "L": [
        "Lebe weiter freundliche, klare Grenzen vor – das lädt auch andere zu Ehrlichkeit ein.",
        "Behalte kurze Übergangsrituale zwischen Fürsorge/Job und echter Freizeit bei.",
        "Pflege jede Woche mindestens eine Aktivität, die deinen eigenen Akku füllt."
      ]
    },
    "fr": {
      "T": "Compassion ancrée — Chaleur durable et limites claires",
      "D": "Vous savez accompagner avec bienveillance sans perdre votre centre émotionnel. Poursuivez vos rituels de recharge pour garder cette générosité sereine.",
      "S": "« Je peux offrir un espace chaleureux aux autres tout en honorant mes propres limites d’énergie. »",
      "L": [
        "Continuez de montrer des limites claires et aimables : cela autorise aussi l’autre à être vrai.",
        "Conservez vos courts sas entre soin/travail et détente personnelle.",
        "Notez chaque semaine une activité source de joie qui remplit votre propre réserve."
      ]
    },
    "es": {
      "T": "Compasión enraizada — Calidez sostenible con límites claros",
      "D": "Cuidas a los demás sin perder tu propio centro emocional. Sigue honrando tus pausas para que tu empatía siga alegre y firme.",
      "S": "«Puedo ofrecer un espacio cálido respetando al mismo tiempo mis propios límites de energía.»",
      "L": [
        "Sigue modelando límites claros y amables; enseña a otros que también pueden ser sinceros.",
        "Mantén rituales breves de transición entre el cuidado y tu descanso personal.",
        "Nota una actividad semanal que disfrutas y te vuelve a llenar el tanque."
      ]
    },
    "pt": {
      "T": "Compaixão equilibrada — Acolhimento sustentável com limites claros",
      "D": "Você oferece cuidado sem perder o próprio eixo emocional. Continue honrando seus rituais de recarga para manter a empatia leve e firme.",
      "S": "«Consigo acolher bem os outros respeitando meus próprios limites de energia.»",
      "L": [
        "Continue dando exemplo de limites gentis e claros; isso dá permissão para o outro ser sincero também.",
        "Mantenha pequenos rituais de transição entre o cuidado e seu descanso pessoal.",
        "Valorize uma atividade semanal prazerosa que reabasteça sua própria fonte."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_empathy_boundary_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function loc(o) {
    if (!o) return '';
    return o[state.lang] || o.en || '';
  }

  function pickTier(tierObj) {
    return tierObj[state.lang] || tierObj.en;
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "empathy_boundary_complete", {
        tool_slug: "empathy-fatigue-boundary-kit",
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
      lbl.textContent = loc(ax);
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
    var tObj = pickTier(res.tier);

    document.getElementById('verdictTitle').textContent = tObj.T;
    document.getElementById('verdictDesc').textContent = tObj.D;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = tObj.S;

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
    tObj.L.forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/empathy-fatigue-boundary-kit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "empathy-fatigue-boundary-kit",
        filename: "dopabrain-empathy-fatigue-boundary-kit-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#14b8a6",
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
