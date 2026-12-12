/* Sustainable Pace & Healthy Work Boundary Audit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Sustainable Pace & Healthy Work Boundary Audit | DopaBrain",
    "metaDesc": "Caught between chronic over-functioning and total disengagement? Audit 5 invisible overwork leaks locally and design a calm, high-pride sustainable work rhythm.",
    "kicker": "SUSTAINABLE WORK • ANTI-OVERWORK ENERGY BOUNDARY AUDIT",
    "heroTitle": "Sustainable Pace & Healthy Work Boundary Audit",
    "heroLead": "Caught between chronic over-functioning and total disengagement? Audit 5 invisible overwork leaks locally and design a calm, high-pride sustainable work rhythm.",
    "chip1": "5 Overwork Leaks",
    "chip2": "Sustainable 80% Pace",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR INVISIBLE OVERWORK LEAKS (1 = BOUNDED, 5 = DEPLETED)",
    "step1Title": "Where is unrewarded over-functioning draining your life?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One clean work boundary I will honor starting tomorrow (100% local):",
    "ctaBtn": "Build My Sustainable Pace Boundary Plan",
    "resultBadge": "STEP 2 • YOUR HEALTHY SUSTAINABLE-PACE PROTOCOL",
    "noteTitle": "My Tomorrow Boundary",
    "meterLabel": "Pace Sustainability",
    "scriptTitle": "Polite Scope-Negotiation Line (No Guilt)",
    "stepsTitle": "3 Shifts From Exhausting Overwork to Calm Craft",
    "stickyTitle": "Check where you sit on the stress-to-burnout spectrum.",
    "stickySub": "Take the free 2-Min Burnout Check",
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
    "title": "과도한 헌신 멈춤 & 건강한 정시·에너지 경계 점검기 | DopaBrain",
    "metaDesc": "과도한 희생과 완전한 무기력 사이에서 흔들리고 있나요? 5가지 보이지 않는 과로 누수를 점검하고 자부심과 체력을 동시에 지키는 지속 가능한 업무 경계를 세우세요.",
    "kicker": "지속 가능한 페이스 · 무리한 헌신 멈춤 & 건강한 업무 경계 점검",
    "heroTitle": "과도한 헌신 멈춤 & 건강한 정시·에너지 경계 점검기",
    "heroLead": "과도한 희생과 완전한 무기력 사이에서 흔들리고 있나요? 5가지 보이지 않는 과로 누수를 점검하고 자부심과 체력을 동시에 지키는 지속 가능한 업무 경계를 세우세요.",
    "chip1": "5가지 과로 누수",
    "chip2": "지속 가능한 80% 페이스",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 보이지 않는 과로·에너지 누수 점검 (1 = 건강, 5 = 소진)",
    "step1Title": "보상 없는 과잉 헌신이 가장 크게 에너지를 빼앗는 지점은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 내일부터 지킬 건강한 업무 경계 1가지 (100% 로컬):",
    "ctaBtn": "내 지속 가능한 업무 경계 플랜 보기",
    "resultBadge": "2단계 • 자부심과 체력을 지키는 지속 가능 프로토콜",
    "noteTitle": "내일부터 지킬 업무 경계",
    "meterLabel": "페이스 지속 가능도",
    "scriptTitle": "죄책감 없이 업무 우선순위를 조율하는 1줄",
    "stepsTitle": "소진되는 야근에서 단단한 프로 페이스로 바꾸는 3단계",
    "stickyTitle": "현재 스트레스와 번아웃 스펙트럼 중 어디에 있는지 점검해 보세요.",
    "stickySub": "무료 2분 번아웃 테스트 바로가기",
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
    "title": "告别无偿内耗与可持续80%职场边界自检 | DopaBrain",
    "heroTitle": "告别无偿内耗与可持续80%职场边界自检",
    "heroLead": "要么拼死加班换疲惫，要么心态躺平满腹委屈？本地揪出5大无偿消耗精力黑洞，制定保住产出口碑又守住下班生活的80%稳态配速。",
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
    "metaDesc": "在过度透支拼命与彻底摆烂心凉之间左右摇摆？本地排查5大隐形过劳漏斗，用清晰优先级取舍找回有尊严、可长跑的工作节律。",
    "kicker": "可持续工作 • 防透支能量与健康职场边界自检",
    "chip1": "5大过劳黑洞",
    "chip2": "可持续80%配速",
    "step1Badge": "第 1 步 • 排查隐形无偿耗能点（1 = 有边界，5 = 被掏空）",
    "step1Title": "是什么让毫无回报的过度付出在悄悄掏空你的生活？",
    "step1Sub": "全部评估与边界设定100%存在当前浏览器，绝不外泄。",
    "inputLabel": "选填：我决定从明天开始认真守住的那1条职场底线边界（100%本地）：",
    "ctaBtn": "生成我的可持续稳态配速边界表",
    "resultBadge": "第 2 步 • 你的不透支高口碑职业节奏协议",
    "noteTitle": "明日起恪守的那1条工作边界",
    "meterLabel": "工作配速可持续性",
    "scriptTitle": "不内疚、高专业度的优先级置换回应句",
    "stepsTitle": "从“硬扛拼命”转为“稳健长跑型手艺人”的3个转变",
    "stickyTitle": "看看你现在处在日常高压到职业倦怠光谱里的哪个刻度。",
    "stickySub": "体验免费2分钟职业倦怠速测",
    "stickyBtn": "倦怠检查 →"
  },
  "ja": {
    "title": "過剰適応ストップ＆持続可能な80%仕事ペース境界診断 | DopaBrain",
    "heroTitle": "過剰労働ストップ＆健康な仕事境界チェック",
    "heroLead": "報われない無理と燃え尽き感から抜け出すために。5つの見えないエネルギー漏れをローカルで診断し、成果の質と退勤後の生活を守る80%ペースを整えます。",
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
    "metaDesc": "燃え尽きるほどの過剰奉仕と完全な無気力の間で揺れていませんか？5つの隠れた消耗漏れをローカル点検し、誇りと体力を両立する健康な仕事リズムを設計。",
    "kicker": "持続可能な働き方 • 過剰労働ブレーキ＆境界チェック",
    "chip1": "5つの消耗漏れ",
    "chip2": "持続80%ペース",
    "step1Badge": "STEP 1 • 見えない無理の積み重なりを評価（1 = 境界あり、5 = 消耗）",
    "step1Title": "どこで報われない過剰稼働があなたの気力を削っていますか？",
    "step1Sub": "回答や境界メモはブラウザ内だけに保存され、外部送信されることはありません。",
    "inputLabel": "任意：明日から必ず守る仕事の境界線1つ（100% ローカル）：",
    "ctaBtn": "持続可能なペース境界プランを作る",
    "resultBadge": "STEP 2 • 誇りと健康を両立するプロの仕事ペース計画",
    "noteTitle": "明日から守る境界線",
    "meterLabel": "働き方サステナビリティ",
    "scriptTitle": "罪悪感なく優先順位を交渉できる1行フレーズ",
    "stepsTitle": "消耗する「無理な英雄ごっこ」からプロの持続ペースへ変える3手",
    "stickyTitle": "今の自分がストレスからバーンアウトのどこにいるか確認してみませんか？",
    "stickySub": "無料の2分バーンアウトチェックを試す",
    "stickyBtn": "燃え尽き診断 →"
  },
  "es": {
    "title": "Auditoría de Límites Laborales al 80% Sostenible (Quiet Quitting) | DopaBrain",
    "metaDesc": "¿Trabajas al 120% gratis y te sientes quemado, o desconectado sin rumbo? Audita 5 señales en tu navegador y pasa de sobrecarga al 80% sostenible con pregunta de prioridades.",
    "kicker": "SOSTENIBILIDAD LABORAL • CRAFT AL 80% Y LÍMITES CLAROS",
    "heroTitle": "Auditoría de Energía y Límites al 80% Sostenible",
    "heroLead": "¿Sientes desgaste por dar horas extra invisibles que nadie pidió, o culpa al bajar el ritmo? Mide 5 señales localmente y negocia prioridades reales con serenidad.",
    "chip1": "Ritmo 80% sostenible",
    "chip2": "Trade-off de prioridades",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU ENERGÍA Y LÍMITES LABORALES (1 = SANO, 5 = DESGASTADO)",
    "step1Title": "¿Dónde estás quemando energía gratis o desconectándote en silencio?",
    "step1Sub": "Todas tus respuestas quedan 100% privadas en tu navegador.",
    "inputLabel": "Opcional: 1 tarea no esencial que puedes soltar o renegociar esta semana (100% local):",
    "ctaBtn": "Calcular mi ritmo sostenible al 80%",
    "resultBadge": "PASO 2 • TU ACUERDO DE PRIORIDADES Y OFICIO SOSTENIBLE",
    "noteTitle": "Tarea elegida para renegociar alcance",
    "meterLabel": "Equilibrio entre entrega y energía",
    "scriptTitle": "Pregunta serena para negociar carga sin sonar rebelde",
    "stepsTitle": "3 principios de trabajo sostenible al 80% sin quemarte",
    "stickyTitle": "¿Notas señales de agotamiento físico y emocional profundo?",
    "stickySub": "Descubre cómo recuperar descanso real en el trabajo",
    "stickyBtn": "Agotamiento →",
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
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Auditoria de Limites no Trabalho ao Ritmo 80% Sustentável | DopaBrain",
    "metaDesc": "Entregando 120% sem reconhecimento e perto da exaustão, ou desligado sem clareza? Mapeie 5 sinais no navegador e negocie prioridades com a fala de trade-off.",
    "kicker": "TRABALHO SUSTENTÁVEL • RITMO 80% E PRIORIDADES REAIS",
    "heroTitle": "Auditoria de Limites ao Ritmo 80% Sustentável",
    "heroLead": "Cansado de fazer hora extra invisível ou culpado por querer proteger sua noite? Audite 5 pontos de desgaste localmente e alinhe prioridades reais sem atrito.",
    "chip1": "Ritmo 80% sustentável",
    "chip2": "Troca de prioridades",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SEU DESGASTE E LIMITES ATUAIS (1 = SÁBIO, 5 = ESGOTADO)",
    "step1Title": "Onde você está gastando energia extra sem retorno ou se desligando?",
    "step1Sub": "Suas respostas ficam 100% locais no navegador — nada sai daqui.",
    "inputLabel": "Opcional: 1 demanda extra que dá para renegociar prazo ou escopo esta semana (100% local):",
    "ctaBtn": "Gerar meu plano de ritmo 80% sustentável",
    "resultBadge": "PASSO 2 • SEU ACORDO DE PRIORIDADES E OFÍCIO SEM BURNOUT",
    "noteTitle": "Demanda selecionada para repactuar",
    "meterLabel": "Sustentabilidade da sua entrega",
    "scriptTitle": "Pergunta estratégica de troca de prioridade para a liderança",
    "stepsTitle": "3 ajustes para entregar bem sem sacrificar sua saúde fora do turno",
    "stickyTitle": "Precisa planejar mais tranquilidade em reuniões 1:1 no trabalho?",
    "stickySub": "Monte sua folha de conquistas e limites para a próxima revisão",
    "stickyBtn": "Avaliação 1:1 →",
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
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Nachhaltiges Arbeitstempo & Gesunde Job-Grenzen Check | DopaBrain",
    "heroTitle": "Nachhaltiges Tempo & Gesunde Job-Grenzen Audit",
    "heroLead": "Zwischen Überfunktionieren und Erschöpfung gefangen? Analysiere 5 stille Überarbeits-Lecks lokal und baue dir einen gesunden, stolzen Arbeitsrhythmus ohne Ausbrennen.",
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
    "metaDesc": "Hin- und hergerissen zwischen ständiger Selbstüberforderung und innerer Kündigung? Prüfe 5 unsichtbare Überlastungslecks lokal für einen ruhigen 80-%-Rhythmus.",
    "kicker": "NACHHALTIG ARBEITEN • GESUNDE ENERGIE-GRENZEN",
    "chip1": "5 Überlastungs-Lecks",
    "chip2": "Nachhaltige 80 %",
    "step1Badge": "SCHRITT 1 • UNSICHTBARE ÜBERARBEITUNG PRÜFEN (1 = KLAR, 5 = AUSGELAUFT)",
    "step1Title": "Wo frisst unbezahltes Überfunktionieren gerade deine Lebensenergie auf?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine klare Arbeitsgrenze, die ich ab morgen einhalte (100 % lokal):",
    "ctaBtn": "Meinen nachhaltigen Grenz-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN GESUNDES ARBEITSTEMPO-PROTOKOLL",
    "noteTitle": "Meine klare Grenze ab morgen",
    "meterLabel": "Tempo-Nachhaltigkeit",
    "scriptTitle": "Höfliche Prioritäts-Abwägung ohne Schuldgefühle",
    "stepsTitle": "3 Wechsel von erschöpfendem Aktionismus zu ruhiger Meisterschaft",
    "stickyTitle": "Wo genau stehst du zwischen normalem Druck und Burnout?",
    "stickySub": "Kostenlosen 2-Min-Burnout-Check starten",
    "stickyBtn": "Burnout-Test →"
  },
  "fr": {
    "title": "Rythme Durable & Limites Saines au Travail | DopaBrain",
    "heroTitle": "Audit Rythme Durable & Limites Saines au Travail",
    "heroLead": "Osciller entre tout porter et tout lâcher use vite. Repérez 5 réflexes d’excès silencieux en local et calibrez une cadence professionnelle fiable qui préserve vos soirées.",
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
    "metaDesc": "Tiraillé entre sur-investissement épuisant et décrochage ? Auditez 5 fuites silencieuses de surmenage en local pour retrouver un rythme à 80 % fier et durable.",
    "kicker": "TRAVAIL DURABLE • AUDIT DES LIMITES D’ÉNERGIE",
    "chip1": "5 fuites d’excès",
    "chip2": "Cadence 80 % saine",
    "step1Badge": "ÉTAPE 1 • REPÉRER LE SURMENAGE INVISIBLE (1 = CADRÉ, 5 = VIDÉ)",
    "step1Title": "Où l’excès de zèle sans contrepartie vide-t-il votre vie hors travail ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Une limite claire que je m’engage à respecter dès demain (100 % local) :",
    "ctaBtn": "Créer mon plan de rythme durable",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE CADENCE SAINE",
    "noteTitle": "Ma limite saine dès demain",
    "meterLabel": "Durabilité de votre rythme",
    "scriptTitle": "Phrase polie d’arbitrage sans culpabilité",
    "stepsTitle": "3 bascules de l’épuisement héroïque au métier maîtrisé",
    "stickyTitle": "Situez précisément votre niveau actuel entre stress et burn-out.",
    "stickySub": "Faire le test gratuit Burn-out en 2 min",
    "stickyBtn": "Test Burn-out →"
  },
  "ru": {
    "title": "Аудит устойчивого темпа и здоровых рабочих границ | DopaBrain",
    "heroTitle": "Аудит устойчивого темпа и здоровых рабочих границ",
    "heroLead": "Замените тихую переработку понятным согласованием приоритетов и отдыхом.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "सस्टेनेबल वर्क पेस और हेल्दी बाउंड्री ऑडिट | DopaBrain",
    "heroTitle": "सस्टेनेबल वर्क पेस और हेल्दी बाउंड्री ऑडिट",
    "heroLead": "अतिरिक्त थकान छोड़कर स्पष्ट प्राथमिकताओं और स्वस्थ कार्य सीमाओं को अपनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Audit Ritme Kerja Berkelanjutan & Batas Sehat | DopaBrain",
    "heroTitle": "Audit Ritme Kerja Berkelanjutan & Batas Sehat",
    "heroLead": "Ganti kerja berlebihan tanpa batas dengan negosiasi prioritas yang tenang dan sehat.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Sürdürülebilir Tempo ve Sağlıklı İş Sınırı Denetimi | DopaBrain",
    "heroTitle": "Sürdürülebilir Tempo ve Sağlıklı İş Sınırı Denetimi",
    "heroLead": "Sessiz aşırı çalışmayı net öncelik dengesi ve sağlıklı mesai sınırlarıyla değiştirin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "instant_reply_reflex",
    "en": "Instant-Reply Reflex — Treating non-urgent pings like 911 emergencies all evening",
    "ko": "즉답 강박 — 급하지 않은 저녁 메시지에도 몇 초 만에 답장함",
    "zh": "下班秒回强迫症——晚上把非紧急工作消息一律当成911急诊秒回",
    "ja": "夜間即レス強迫——夜の緊急でもない連絡に数秒で返信してしまう",
    "de": "Sofort-Antwort-Reflex abends, als wäre jeder späte Chat-Ping ein Notfall",
    "fr": "Réflexe de réponse immédiate le soir sur des messages pourtant non urgents",
    "es": "Horas invisibles constantes — Responder mensajes fuera de horario \"para ir adelantando\"",
    "pt": "Horas extras invisíveis — Responder mensagem à noite \"só para adiantar\""
  },
  {
    "id": "unasked_heroics",
    "en": "Unasked Heroics — Silently absorbing teammates’ dropped tasks to avoid conflict",
    "ko": "말 없는 떠안기 — 갈등을 피하려고 남이 미룬 일까지 조용히 다 떠맡음",
    "zh": "沉默接盘英雄主义——怕起冲突而悄悄把队友摆烂丢下的烂摊子全接过来自己做",
    "ja": "言えない抱え込み——衝突を避けるため同僚が落とした仕事まで黙って引き受ける",
    "de": "Stille Retterrolle: aus Harmoniesucht liegen gelassene Team-Aufgaben heimlich übernehmen",
    "fr": "Héroïsme silencieux : reprendre en douce les dossiers abandonnés pour éviter les tensions",
    "es": "Sí a todo sin preguntar — Aceptar cada tarea nueva encima sin bajar otra",
    "pt": "Aceitar tudo no automático — Pegar demanda nova sem tirar nada da fila"
  },
  {
    "id": "skipping_lunch_breaks",
    "en": "Desk-Eating Marathons — Working 9 hours straight with zero 15-min mental reset",
    "ko": "점심·휴식 생략 — 9시간 내리 화면만 보며 짧은 회복도 없이 버팀",
    "zh": "工位吞饭马拉松——连续9小时盯着屏幕连15分钟纯放空午休都没有",
    "ja": "昼休み返上マラソン——15分の脳休息もないまま9時間ぶっ通しで画面を見続ける",
    "de": "Schreibtisch-Lunch-Marathons: 9 Std. am Stück arbeiten ohne 15 Min. mentale Pause",
    "fr": "Déjeuner au clavier : enchaîner 9 heures d’écran sans même 15 min de pause réelle",
    "es": "Desconexión cínica — Sentir apatía incluso hacia tareas que antes disfrutabas",
    "pt": "Apatia crescente — Sentir distância fria até de partes do trabalho que gostava"
  },
  {
    "id": "identity_fusion",
    "en": "Job-Identity Fusion — Feeling personally worthless whenever a work metric dips",
    "ko": "직업-자아 동일시 — 업무 지표가 조금만 흔들려도 내 가치가 떨어진 기분",
    "zh": "个人价值与KPI捆绑——业务数据稍微波动就觉得自己整个人都很失败无价值",
    "ja": "仕事と自己価値の同一視——業務指標が少し落ちるだけで自分の人間性まで否定された気がする",
    "de": "Job-Identitäts-Verschmelzung: sinkt eine Kennzahl, fühlt man sich als Mensch wertlos",
    "fr": "Fusion identitaire : se sentir nul personnellement dès qu’un indicateur fléchit",
    "es": "Cero espacio para excelencia — Correr tanto que no cuidas la parte artesanal que disfrutas",
    "pt": "Zero espaço para capricho — Correr tanto que perde o prazer do trabalho bem feito"
  },
  {
    "id": "cynical_detachment",
    "en": "Exhaustion Cynicism — Feeling flat and resentful instead of rested and clear",
    "ko": "소진형 냉소 — 푹 쉬지도 못한 채 일에 대한 냉소와 무력감만 쌓임",
    "zh": "耗干后的麻木厌倦——明明没休息好却对工作充满怨气、提不起半点专业骄傲感",
    "ja": "枯渇型の冷笑——十分に休めず仕事への無気力と冷めた不満だけが溜まっている",
    "de": "Erschöpfungs-Zynismus: sich leer und gereizt statt ausgeruht und klar fühlen",
    "fr": "Cynisme d’épuisement : se sentir vidé et amer faute de vraie récupération",
    "es": "Culpa al cerrar sesión — Sentir ansiedad si cierras el portátil a tu hora exacta",
    "pt": "Culpa ao bater o ponto — Apreensão ao fechar o notebook exatamente no horário"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Depleted Over-Functioning — Reclaim Off-Hours, Negotiate Trade-Offs & Deliver Clean 80% Craft",
      "D": "Healthy boundary-setting is not laziness—it is how high-craft professionals stay sharp for years instead of burning out in 6 months. Replacing silent overwork with clear priority trade-offs protects both quality and sanity.",
      "S": "\"I’d be happy to take on [New Task]—to keep quality high during core hours, which current priority should we move to next week?\"",
      "L": [
        "Remove work chat badges from your personal phone home screen tonight.",
        "Use the Trade-Off Question whenever new rush work arrives instead of absorbing it silently.",
        "Take one true 20-minute screen-free lunch walk daily to reset nervous-system tone."
      ]
    },
    "ko": {
      "T": "과잉 헌신 소진 — 퇴근 후 알림 차단·우선순위 트레이드오프·건강한 80% 페이스를 회복하세요",
      "D": "건강한 경계 설정은 태만이 아니라 몇 년이고 실력을 지키는 프로의 기술입니다. 말없이 떠안기 대신 명확한 우선순위 조율로 전환하면 일의 품질과 마음의 여유가 함께 살아납니다.",
      "S": "\"[새 업무] 맡아서 잘 진행하겠습니다! 핵심 근무 시간 안에 완성도를 지키려면 기존 A/B 중 어느 항목을 다음 주로 미루는 게 좋을까요?\"",
      "L": [
        "오늘 밤 개인 폰 첫 화면에서 업무 메신저 알림 배지를 치워 두세요.",
        "급한 업무가 추가될 때 조용히 떠안지 말고 \"무엇을 뒤로 미룰까요?\" 질문으로 조율하세요.",
        "매일 20분만 화면 없이 점심 산책을 하며 자율신경을 환기하세요."
      ]
    },
    "zh": {
      "T": "过度耗竭警报——夺回下班时间，主动谈取舍并交80分干净手艺",
      "D": "守住健康边界绝不是偷懒——这正是顶级工匠能长红十几年而非半年烧光的秘诀。把闷声加班换成公开的优先级置换，同时救下产出质量和神经健康。",
      "S": "“我很乐意接手[新任务]——为了保证核心时段交付质量，当前手里这几项您看哪件延后到下周合适？”",
      "L": [
        "今晚就把工作聊天软件的红点提醒移出个人手机首屏",
        "以后只要来新插队急活就立刻抛出“取舍提问句”，再也不默默硬吞",
        "每天严格离屏外出走动20分钟吃午饭，给自主神经系统一键复位"
      ]
    },
    "ja": {
      "T": "過剰消耗アラート——退勤後を取り戻し「優先順位の交渉」＋綺麗な80%仕事へ",
      "D": "健全な境界線は怠けではありません。半年で燃え尽きず何年も高い専門性を保つためのプロの技術です。",
      "S": "「［新しい案件］も喜んで引き受けます。ただ勤務時間内で高い質を保つため、今ある業務のどれを来週へ回すべきでしょうか？」",
      "L": [
        "今夜のうちに私用スマホのホーム画面から業務チャットのバッジを消す",
        "急な追加依頼が来たら黙って飲まず必ず「どれと入れ替えるか」を言葉にして聞く",
        "毎日20分は必ずPCから離れて画面を見ない昼休み散歩をとる"
      ]
    },
    "de": {
      "T": "Erschöpfungs-Alarm — Feierabend zurückholen, Trade-offs klären & saubere 80 % liefern",
      "D": "Gesunde Grenzen sind keine Faulheit — so bleiben starke Profis jahrelang leistungsfähig statt nach 6 Monaten auszubrennen.",
      "S": "„Ich übernehme [Neue Aufgabe] gern — damit die Qualität in der Kernzeit stimmt, welche laufende Priorität schieben wir in nächste Woche?“",
      "L": [
        "Heute Abend Job-Chat-Badges vom privaten Handy-Startbildschirm entfernen",
        "Bei jeder neuen Eil-Anfrage konsequent die Trade-off-Frage stellen statt stumm draufzupacken",
        "Täglich eine echte 20-Minuten-Mittagspause ohne Bildschirm zum Durchatmen nehmen"
      ]
    },
    "fr": {
      "T": "Surmenage avancé — Reprenez vos soirées, négociez les priorités & visez un 80 % propre",
      "D": "Poser des limites n’est pas de la paresse : c’est ainsi que les bons pros durent dix ans sans se consumer en six mois.",
      "S": "« Je peux tout à fait prendre [Nouvelle tâche] — pour préserver la qualité sur nos heures clés, quelle priorité en cours décale-t-on à la semaine prochaine ? »",
      "L": [
        "Retirer dès ce soir les pastilles de messagerie pro de l’écran d’accueil perso",
        "Poser systématiquement la question d’arbitrage dès qu’une urgence arrive au lieu d’encaisser",
        "Prendre chaque jour 20 vraies minutes de pause déjeuner hors écran"
      ]
    },
    "es": {
      "T": "Desgaste o desconexión fuerte — Cambia sobrecarga por oficio al 80% y trade-off explícito",
      "D": "El agotamiento no se resuelve con indiferencia ni con jornadas de 11 horas: la entrega sostenible al 80% protege calidad real en el horario acordado poniendo límites amables y visibles en cada carga extra.",
      "S": "\"Con mucho gusto tomo este nuevo encargo de [tarea] esta semana; para cuidarlo bien dentro de la jornada, ¿cuál de estas dos tareas previas dejamos para el martes?\"",
      "L": [
        "Usa siempre la pregunta de trade-off cuando caiga urgencia nueva en vez de sumar horas gratis en silencio.",
        "Cierra sesión a tu hora fija al menos 4 días de 5 y retira notificaciones laborales del teléfono personal.",
        "Elige 1 proyecto de tu semana donde sí disfrutas el detalle para cuidar tu motivación intrínseca."
      ]
    },
    "pt": {
      "T": "Desgaste alto — Adote entrega 80% sustentável com troca explícita de prioridade",
      "D": "Burnout não se resolve nem trabalhando 11h escondido nem virando apático: o ritmo sustentável de 80% garante ótima entrega dentro do expediente ao tornar visível qualquer troca de escopo.",
      "S": "\"Consigo assumir essa nova demanda esta semana com tranquilidade; para manter a qualidade dentro do turno, qual dessas duas entregas anteriores movemos para terça?\"",
      "L": [
        "Sempre que entrar urgência nova, pergunte qual item sai ou desliza em vez de absorver em silêncio à noite.",
        "Feche o expediente no horário combinado ao menos 4 dias por semana e tire alertas de trabalho do celular pessoal.",
        "Preserve 1 entrega semanal onde você curte caprichar para não perder conexão com seu ofício."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Calibrating — Guard Off-Hours & Keep Scope Transparent",
      "D": "You spot overwork drift early; tiny weekly resets keep energy sustainable.",
      "S": "\"Sustainable output beats heroic sprints every quarter.\"",
      "L": [
        "Honor your hard log-off time 4+ days/week.",
        "Protect lunch away from your keyboard.",
        "Keep hobbies and friends bigger than job titles."
      ]
    },
    "ko": {
      "T": "페이스 조율 중 — 퇴근 경계와 우선순위 투명성만 유지하세요",
      "D": "과로 신호를 일찍 알아차리고 있습니다. 주간 점검으로 건강한 리듬을 지켜 가세요.",
      "S": "\"분기마다 무리한 전력질주보다 꾸준한 80% 페이스가 결국 더 멀리 간다.\"",
      "L": [
        "주 4일 이상 정시 퇴근 종료선을 지키세요.",
        "점심시간엔 키보드에서 손을 떼고 쉬세요.",
        "직함 바깥의 취미와 인간관계 비중을 키워 두세요."
      ]
    },
    "zh": {
      "T": "动态校准中——守好非工作时间并保持范围透明",
      "D": "你能敏锐察觉过度卷入的苗头；靠每周小微调就能维持长期稳态活力。",
      "S": "“可持续的稳定产出，每个季度都碾压燃尽自我的短跑冲刺。”",
      "L": [
        "每周至少4天雷打不动准时彻底断线收工",
        "午饭坚决离开键盘和桌面",
        "保持工作头衔之外足够丰富鲜活的爱好与朋友生活"
      ]
    },
    "ja": {
      "T": "ペース調整中——時間外を守り業務範囲の透明性を保つ段階",
      "D": "働きすぎのサインに早く気づけています。週ごとの微調整で安定した元気を保てます。",
      "S": "「持続可能なペースの成果は、燃え尽きる短距離走に毎四半期必ず勝る。」",
      "L": [
        "週4日以上は決めた終業時刻できっちりログオフする",
        "昼食は必ずキーボードの前を離れてとる",
        "肩書きとは無関係な趣味や友人の世界を大事にし続ける"
      ]
    },
    "de": {
      "T": "In der Balance-Justierung — Feierabend schützen & Scope sichtbar halten",
      "D": "Du merkst früh, wenn die Last kippt; kleine wöchentliche Korrekturen halten das Niveau stabil.",
      "S": "„Nachhaltige Leistung schlägt jedes Quartal den erschöpfenden Heldensprint.“",
      "L": [
        "An mindestens 4 Tagen pro Woche konsequent pünktlich ausloggen",
        "Mittagessen bewusst fern von der Tastatur genießen",
        "Hobbys und Freundschaften größer halten als Jobtitel"
      ]
    },
    "fr": {
      "T": "En calibrage — Protégez vos soirées & gardez le périmètre transparent",
      "D": "Vous sentez vite les dérives ; de petits ajustements hebdomadaires maintiennent votre énergie.",
      "S": "« Une cadence durable bat chaque trimestre le sprint héroïque épuisant. »",
      "L": [
        "Respecter votre heure de déconnexion ferme au moins 4 jours/semaine",
        "Déjeuner systématiquement loin du clavier",
        "Cultiver des loisirs et amis plus grands que votre fiche de poste"
      ]
    },
    "es": {
      "T": "Equilibrio frágil — Clarifica prioridades semanales y cuida pausas reales",
      "D": "Cumples bien tus responsabilidades, pero aceptar favores chicos a última hora te roba tardes.",
      "S": "\"Mis 3 prioridades cerradas esta semana son A, B y C; si entra algo urgente reorganizamos la C.\"",
      "L": [
        "Envía un breve resumen los lunes de tus 3 entregas principales para alinear expectativas sin horas extras.",
        "Bloquea 45 min reales de almuerzo lejos del escritorio.",
        "Evita medir tu valía personal únicamente por velocidad instantánea en chat."
      ]
    },
    "pt": {
      "T": "Equilíbrio frágil — Alinhe 3 prioridades na segunda e proteja seu almoço",
      "D": "Você entrega bem, mas favores extras aceitos sem filtro vão comendo o fim do dia.",
      "S": "\"Meus 3 focos da semana são A, B e C — se surgir algo urgente, realinhamos o C.\"",
      "L": [
        "Mande segunda cedo suas 3 prioridades visíveis para alinhar expectativas de cara.",
        "Faça ao menos 45 min de almoço longe de tela e mensagens.",
        "Não confunda valor profissional com responder chat em 10 segundos."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Grounded Sustainable Pace — High Craft Without Self-Erasure",
      "D": "You deliver solid work while keeping personal energy and identity intact.",
      "S": "\"I bring clear focus during work hours and full presence to my life afterward.\"",
      "L": [
        "Keep modeling healthy response-time norms.",
        "Review workload once a month.",
        "Invest restored energy into joy outside work."
      ]
    },
    "ko": {
      "T": "단단한 지속 가능 페이스 — 자부심과 워라밸이 균형을 이룹니다",
      "D": "일의 완성도와 개인의 삶 모두를 건강하게 지키고 있습니다.",
      "S": "\"일할 때는 명료하게 집중하고, 퇴근 후에는 온전히 내 삶을 산다.\"",
      "L": [
        "건강한 응답 시간 기준을 계속 지켜 나가세요.",
        "월 1회 업무량과 에너지 균형을 점검하세요.",
        "남겨 둔 에너지를 일 밖의 즐거움에 투자하세요."
      ]
    },
    "zh": {
      "T": "扎实的长期主义节奏——专业出彩且不抹杀自我",
      "D": "你既交出了靠得住的成果，又完整保全了自己的生活热情与真实人格。",
      "S": "“上班时全力聚焦清楚交付，下班后完整全情投入属于我自己的生活。”",
      "L": [
        "继续以身作则树立理性的消息响应时间规范",
        "每月审视校准一次整体工作负荷",
        "把省下来的充沛心力投入到真正让你喜悦的生活里"
      ]
    },
    "ja": {
      "T": "揺るがない持続ペース——高い仕事ぶりと自分の人生の両立",
      "D": "確かな仕事をこなしながら、自分自身の気力とアイデンティティを損なわず保てています。",
      "S": "「勤務時間は澄んで集中し、仕事が終われば自分の人生に全力を注ぐ。」",
      "L": [
        "健全な返信スピードの基準をこれからも自然に示し続ける",
        "月1回だけ自分の業務負担を見直す時間を持つ",
        "取り戻した元気を仕事外の喜びにしっかり投資する"
      ]
    },
    "de": {
      "T": "Gesundes nachhaltiges Tempo — starke Arbeit ohne Selbstverlust",
      "D": "Du lieferst verlässlich ab und behältst dabei Energie und eigene Identität voll intakt.",
      "S": "„Klare Konzentration im Job — und danach volle Präsenz für mein eigenes Leben.“",
      "L": [
        "Gesunde Antwortzeit-Normen weiter gelassen vorleben",
        "Einmal im Monat das Arbeitspensum ruhig gegenprüfen",
        "Gewonnene Energie bewusst in Freude außerhalb des Berufs stecken"
      ]
    },
    "fr": {
      "T": "Cadence durable solide — qualité pro sans effacement de soi",
      "D": "Vous livrez avec rigueur tout en préservant pleinement votre énergie et votre vie personnelle.",
      "S": "« Pleine attention pendant les heures de travail, pleine présence à ma vie ensuite. »",
      "L": [
        "Continuer d’incarner des délais de réponse sains et réalistes",
        "Faire un point mensuel calme sur votre charge globale",
        "Investir l’énergie préservée dans ce qui vous nourrit hors travail"
      ]
    },
    "es": {
      "T": "Ritmo profesional sano al 80% — Mantén límites claros y oficio vivo",
      "D": "Entregas trabajo sólido sin quemarte ni caer en desconexión. Protege esos acuerdos.",
      "S": "\"Buen foco en el horario acordado y descanso real al cerrar sesión.\"",
      "L": [
        "Sigue renegociando alcance antes que horas cuando surjan imprevistos.",
        "Conserva curiosidad aprendiendo algo elegido por ti 1 hora al mes.",
        "Disfruta tu vida personal sin culpas fuera de turno."
      ]
    },
    "pt": {
      "T": "Ritmo profissional saudável — Preserve fronteiras claras e bom ofício",
      "D": "Você entrega com solidez dentro de limites sustentáveis sem se queimar.",
      "S": "\"Foco limpo no horário combinado e descanso inteiro fora dele.\"",
      "L": [
        "Continue negociando prazo e escopo antes de esticar horas.",
        "Reserve 1h por mês para aprender algo escolhido por interesse genuíno.",
        "Curta sua vida pessoal sem culpa ao desligar."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_sustainable_pace_v1";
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
      window.gtag('event', "sustainable_pace_audit_complete", {
        tool_slug: "quiet-quitting-energy-boundary-audit",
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
      var shareUrl = "https://dopabrain.com/portal/tools/quiet-quitting-energy-boundary-audit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "quiet-quitting-energy-boundary-audit",
        filename: "dopabrain-quiet-quitting-energy-boundary-audit-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#10b981",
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
