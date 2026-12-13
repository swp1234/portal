/* Salary & Raise Negotiation Nerves & Value Script Prep
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Salary & Raise Negotiation Nerves & Value Script Prep | DopaBrain",
    "metaDesc": "Heart pounding at the thought of asking for fair pay? Audit 5 negotiation-anxiety traps locally and build a calm, evidence-backed 3-line compensation script.",
    "kicker": "CAREER CALM • SALARY & RAISE NEGOTIATION PREP",
    "heroTitle": "Salary & Raise Negotiation Nerves & Value Script Prep",
    "heroLead": "Heart pounding at the thought of asking for fair pay? Audit 5 negotiation-anxiety traps locally and build a calm, evidence-backed 3-line compensation script.",
    "chip1": "5 Nerve Traps",
    "chip2": "3-Line Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR NEGOTIATION NERVES (1 = CALM, 5 = HIGH TENSION)",
    "step1Title": "What makes asking for fair compensation feel hardest?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One concrete impact or metric I delivered this year (100% local):",
    "ctaBtn": "Build My Calm Negotiation Script",
    "resultBadge": "STEP 2 • YOUR EVIDENCE-FIRST NEGOTIATION BLUEPRINT",
    "noteTitle": "My Anchor Contribution Metric",
    "meterLabel": "Negotiation Composure",
    "scriptTitle": "Calm 3-Line Value & Range Script",
    "stepsTitle": "3 Moves That Keep Your Voice Steady During Pay Talks",
    "stickyTitle": "Is underpayment or workload strain driving quiet burnout?",
    "stickySub": "Take the free 2-min Burnout Check next",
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
    "title": "연봉·승진 협상 긴장 완화 & 3줄 근거 스크립트 준비기 | DopaBrain",
    "metaDesc": "정당한 보상을 요구할 생각만 해도 심장이 뛰고 목소리가 작아지나요? 5가지 협상 긴장 함정을 비공개로 점검하고 차분한 3줄 근거 스크립트를 완성하세요.",
    "kicker": "커리어 평온 · 연봉 협상 긴장 완화 & 3줄 가치 스크립트",
    "heroTitle": "연봉·승진 협상 긴장 완화 & 3줄 근거 스크립트 준비기",
    "heroLead": "정당한 보상을 요구할 생각만 해도 심장이 뛰고 목소리가 작아지나요? 5가지 협상 긴장 함정을 비공개로 점검하고 차분한 3줄 근거 스크립트를 완성하세요.",
    "chip1": "5가지 긴장 함정",
    "chip2": "3줄 근거 대본",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 협상 직전 긴장 신호 점검 (1 = 여유, 5 = 극도 긴장)",
    "step1Title": "연봉·처우 이야기를 꺼낼 때 가장 망설여지는 지점은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 올해 내가 만든 구체적 성과 지표 1가지 (100% 로컬):",
    "ctaBtn": "내 차분한 연봉 협상 스크립트 보기",
    "resultBadge": "2단계 • 근거 중심 연봉 협상 프로토콜",
    "noteTitle": "핵심 성과 근거 1줄",
    "meterLabel": "협상 평정심 지수",
    "scriptTitle": "차분하게 쓰는 3줄 가치·희망 범위 멘트",
    "stepsTitle": "협상 자리에서 흔들리지 않는 3가지 전략",
    "stickyTitle": "과도한 업무 대비 보상 불균형이 번아웃으로 이어지고 있나요?",
    "stickySub": "무료 2분 번아웃 테스트로 에너지 상태 점검",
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
    "title": "谈薪与涨薪紧张缓解 & 3行价值话术准备器 | DopaBrain",
    "heroTitle": "谈薪与涨薪紧张缓解 & 3行价值话术准备器",
    "heroLead": "一想到主动提合理报酬就手心冒汗？在本地拆解5大谈薪胆怯反射，备好以证据和市场区间说话的3行平稳谈薪脚本。",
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
    "metaDesc": "一想到要谈合理薪酬就心跳加速、声音发紧？在本地排查5大谈薪心理陷阱，用客观战绩与市场区间写好冷静从容的3行谈薪话术。",
    "kicker": "职场底气 • 谈薪与调薪紧张缓解及3行价值话术",
    "chip1": "5大谈薪紧张",
    "chip2": "3行价值话术",
    "step1Badge": "第 1 步 • 评估谈薪前的紧绷信号（1 = 从容，5 = 高度紧张）",
    "step1Title": "谈论合理薪酬或调薪时，什么最让你感到开不了口？",
    "step1Sub": "全部评估与成绩指标仅存当前浏览器本地，绝不外泄个人薪资信息。",
    "inputLabel": "选填：今年我切实交付的1项核心成果或量化指标（100%本地）：",
    "ctaBtn": "生成我的冷静谈薪话术与策略",
    "resultBadge": "第 2 步 • 你的证据优先从容谈薪蓝图",
    "noteTitle": "我的核心成果锚点指标",
    "meterLabel": "谈薪从容定力",
    "scriptTitle": "平稳落地的 3 行价值与市场区间开场白",
    "stepsTitle": "让你在薪酬对话中稳住语速、不退让的3个技巧",
    "stickyTitle": "高付出却长期低回报，是否正在悄悄拉近职业倦怠？",
    "stickySub": "体验免费2分钟职业倦怠自测",
    "stickyBtn": "倦怠检查 →"
  },
  "ja": {
    "title": "年収・昇給交渉の緊張緩和＆根拠3行スクリプト準備 | DopaBrain",
    "heroTitle": "年収・昇給交渉の緊張緩和＆根拠3行スクリプト",
    "heroLead": "処遇改善を切り出すだけで気後れしていませんか？5つの交渉ブレーキをローカルで整理し、お願いではなく「事実と市場価値」で落ち着いて伝える3行台本を用意。",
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
    "metaDesc": "正当な報酬を相談しようとすると心臓が高鳴って声が小さくなりませんか？5つの交渉緊張トラップをローカル点検し、実績と市場レンジで語る3行台本を作ります。",
    "kicker": "キャリアの余裕 • 年収・昇給交渉の緊張緩和＆価値スクリプト",
    "chip1": "5つの緊張要因",
    "chip2": "3行根拠台本",
    "step1Badge": "STEP 1 • 交渉前の緊張サインを評価（1 = 落ち着き、5 = 高緊張）",
    "step1Title": "報酬や昇給の話題を切り出すとき、一番足を引っ張る不安は何ですか？",
    "step1Sub": "入力内容や実績メモはブラウザ内のみに保存され、外部へ送信されることはありません。",
    "inputLabel": "任意：今年自分が創出した具体的な成果・数値インパクト1つ（100% ローカル）：",
    "ctaBtn": "落ち着いた交渉スクリプトを作る",
    "resultBadge": "STEP 2 • 事実ベースの処遇交渉プロトコル",
    "noteTitle": "核となる成果アンカー指標",
    "meterLabel": "交渉の冷静さスコア",
    "scriptTitle": "落ち着いて伝えられる3行の価値＆希望レンジ台本",
    "stepsTitle": "給与・昇給面談で声を震わせず主導権を保つ3つの動き",
    "stickyTitle": "過小評価や過負荷が静かなバーンアウトを招いていませんか？",
    "stickySub": "無料の2分バーンアウト診断へ",
    "stickyBtn": "燃え尽き診断 →"
  },
  "es": {
    "title": "Preparador de Calma y Guion para Negociación Salarial | DopaBrain",
    "metaDesc": "¿Te late fuerte el corazón al pensar en pedir un sueldo justo? Evalúa en local 5 trampas de ansiedad al negociar y arma un guion sereno de 3 líneas con datos reales.",
    "kicker": "CALMA PROFESIONAL • PREPARACIÓN PARA NEGOCIACIÓN SALARIAL",
    "heroTitle": "Preparador de Calma y Guion para Negociación Salarial",
    "heroLead": "¿Te late fuerte el corazón al pensar en pedir un sueldo justo? Evalúa en local 5 trampas de ansiedad al negociar y redacta un guion sereno de 3 líneas respaldado por logros reales.",
    "chip1": "5 Trampas de Nervios",
    "chip2": "Guion de 3 Líneas",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TUS NERVIOS AL NEGOCIAR (1 = SERENO, 5 = MUCHA TENSIÓN)",
    "step1Title": "¿Qué hace que pedir una compensación justa se sienta más difícil?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Un impacto o métrica concreta que entregué este año (100% local):",
    "ctaBtn": "Crear Mi Guion Sereno de Negociación",
    "resultBadge": "PASO 2 • TU PLAN DE NEGOCIACIÓN BASADO EN EVIDENCIA",
    "noteTitle": "Mi Métrica Ancla de Contribución",
    "meterLabel": "Temple para Negociar",
    "scriptTitle": "Guion Sereno de 3 Líneas sobre Valor y Rango Salarial",
    "stepsTitle": "3 Claves para Mantener la Voz Firme al Hablar de Sueldo",
    "stickyTitle": "¿La sobrecarga o el pago insuficiente están alimentando un desgaste silencioso?",
    "stickySub": "Haz ahora el Test de Burnout gratuito de 2 min",
    "stickyBtn": "Test de Burnout →",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar Tarjeta Resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar Guion",
    "shareBtn": "Compartir Herramienta",
    "faqTitle": "Preguntas Frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso Editorial de Autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión y no sustituye diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "copied": "¡Guion del plan copiado!",
    "shared": "¡Enlace de la herramienta copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Preparador de Calma e Roteiro para Negociação Salarial | DopaBrain",
    "metaDesc": "O coração dispara só de pensar em pedir remuneração justa? Avalie localmente 5 armadilhas de ansiedade ao negociar e monte um roteiro calmo de 3 linhas com resultados reais.",
    "kicker": "CALMA NA CARREIRA • PREPARAÇÃO PARA NEGOCIAÇÃO SALARIAL",
    "heroTitle": "Preparador de Calma e Roteiro para Negociação Salarial",
    "heroLead": "O coração dispara só de pensar em pedir pagamento justo? Mapeie 5 gatilhos de nervosismo no navegador e crie um roteiro objetivo de 3 linhas com impacto mensurável.",
    "chip1": "5 Armadilhas de Tensão",
    "chip2": "Roteiro de 3 Linhas",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SEU NERVOSISMO AO NEGOCIAR (1 = CALMO, 5 = MUITA TENSÃO)",
    "step1Title": "O que torna pedir uma remuneração justa mais difícil?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Um resultado ou métrica concreta que entreguei neste ano (100% local):",
    "ctaBtn": "Criar Meu Roteiro Calmo de Negociação",
    "resultBadge": "PASSO 2 • SEU PLANO DE NEGOCIAÇÃO BASEADO EM EVIDÊNCIAS",
    "noteTitle": "Minha Métrica Âncora de Contribuição",
    "meterLabel": "Equilíbrio na Negociação",
    "scriptTitle": "Roteiro Calmo de 3 Linhas sobre Valor e Faixa Salarial",
    "stepsTitle": "3 Ações para Manter a Voz Firme na Conversa de Salário",
    "stickyTitle": "Remuneração baixa ou carga pesada estão gerando burnout silencioso?",
    "stickySub": "Faça o Teste de Burnout gratuito em 2 min",
    "stickyBtn": "Teste de Burnout →",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Salvar Cartão Resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar Roteiro",
    "shareBtn": "Compartilhar Ferramenta",
    "faqTitle": "Perguntas Frequentes",
    "refTitle": "Modelos Psicológicos e Referências",
    "discTitle": "Nota Editorial de Autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão e não substitui diagnóstico clínico ou tratamento médico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "copied": "Roteiro do plano copiado!",
    "shared": "Link da ferramenta copiado!",
    "savedCard": "Cartão PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Gehaltsverhandlung ohne Lampenfieber: Wert-Skript-Prep | DopaBrain",
    "heroTitle": "Gehaltsverhandlung ohne Nervosität & Wert-Skript",
    "heroLead": "Alleine die Frage nach fairer Bezahlung macht dich nervös? Prüfe 5 typische Verhandlungsbremsen lokal und bereite ein ruhiges, marktgestütztes 3-Zeilen-Skript vor.",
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
    "metaDesc": "Herzrasen beim Gedanken ans Gehaltsgespräch? Analysiere 5 Verhandlungs-Fallen lokal und baue dein ruhiges, faktenbasiertes 3-Zeilen-Vergütungsskript.",
    "kicker": "KARRIERE-RUHE • GEHALTSVERHANDLUNG VORBEREITEN",
    "chip1": "5 Nerven-Fallen",
    "chip2": "3-Zeilen-Skript",
    "step1Badge": "SCHRITT 1 • VERHANDLUNGSNERVEN PRÜFEN (1 = RUHIG, 5 = HOCHSPANNUNG)",
    "step1Title": "Was macht das Gespräch über ein faires Gehalt für dich am schwersten?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein konkretes Ergebnis oder Messwert, den ich dieses Jahr geliefert habe (100 % lokal):",
    "ctaBtn": "Mein ruhiges Gehalts-Skript bauen",
    "resultBadge": "SCHRITT 2 • DEIN FAKTENBASIERTER VERHANDLUNGSPLAN",
    "noteTitle": "Mein zentraler Leistungs-Anker",
    "meterLabel": "Verhandlungs-Gelassenheit",
    "scriptTitle": "Ruhige 3-Zeilen-Wert- & Spannen-Formulierung",
    "stepsTitle": "3 Taktiken für eine ruhige Stimme im Gehaltsgespräch",
    "stickyTitle": "Treibt Unterbezahlung bei hoher Last still in Richtung Burnout?",
    "stickySub": "Kostenlosen 2-Min-Burnout-Check starten",
    "stickyBtn": "Burnout-Test →"
  },
  "fr": {
    "title": "Négociation Salariale Sans Trac : Script de Valeur en 3 Lignes | DopaBrain",
    "heroTitle": "Calme en Négociation Salariale & Script en 3 Lignes",
    "heroLead": "Demander une augmentation vous noue la gorge ? Démêlez 5 blocages en local et repartez avec un argumentaire factuel en 3 lignes ancré sur le marché.",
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
    "metaDesc": "Le cœur qui s’emballe à l’idée de demander une juste rémunération ? Auditez 5 pièges anxieux en local et préparez un script posé en 3 lignes basé sur vos preuves.",
    "kicker": "SÉRÉNITÉ CARRIÈRE • PRÉPA NÉGOCIATION SALARIALE",
    "chip1": "5 pièges de trac",
    "chip2": "Script en 3 lignes",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LE TRAC AVANT NÉGOCIATION (1 = CALME, 5 = TENDU)",
    "step1Title": "Qu’est-ce qui rend la demande d’une juste rémunération si difficile ?",
    "step1Sub": "Vos chiffres et réponses restent 100 % locaux dans votre navigateur.",
    "inputLabel": "Optionnel : Un résultat concret ou chiffre clé livré cette année (100 % local) :",
    "ctaBtn": "Construire mon script posé",
    "resultBadge": "ÉTAPE 2 • VOTRE TRAME DE NÉGOCIATION PAR LES PREUVES",
    "noteTitle": "Mon chiffre d’impact central",
    "meterLabel": "Maîtrise en négociation",
    "scriptTitle": "Formule calme en 3 lignes : impact + fourchette marché",
    "stepsTitle": "3 réflexes pour garder la voix stable pendant l’échange",
    "stickyTitle": "Le déséquilibre effort/récompense vous pousse-t-il vers le burn-out ?",
    "stickySub": "Faire le test gratuit Burn-out en 2 min",
    "stickyBtn": "Test Burn-out →"
  },
  "ru": {
    "title": "Подготовка к переговорам о зарплате и скрипт из 3 фраз | DopaBrain",
    "heroTitle": "Подготовка к переговорам о зарплате и скрипт из 3 фраз",
    "heroLead": "Снимите волнение и соберите спокойный аргументированный скрипт на фактах.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "सैलरी नेगोशिएशन शांत तैयारी और 3-लाइन स्क्रिप्ट | DopaBrain",
    "heroTitle": "सैलरी नेगोशिएशन शांत तैयारी और 3-लाइन स्क्रिप्ट",
    "heroLead": "वेतन बातचीत की घबराहट कम करें और साक्ष्य-आधारित 3-लाइन स्क्रिप्ट तैयार करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Persiapan Tenang & Skrip Negosiasi Gaji | DopaBrain",
    "heroTitle": "Persiapan Tenang & Skrip Negosiasi Gaji",
    "heroLead": "Redakan gugup minta kenaikan gaji dengan skrip 3 baris berbasis kontribusi nyata.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Maaş Pazarlığı Sakinlik ve 3 Satırlık Senaryo | DopaBrain",
    "heroTitle": "Maaş Pazarlığı Sakinlik ve 3 Satırlık Senaryo",
    "heroLead": "Görüşme heyecanını yatıştırın ve somut başarıya dayalı 3 satırlık metin hazırlayın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "apology_reflex",
    "en": "Over-Apologizing Reflex — Feeling greedy simply for citing market rates",
    "ko": "과잉 사과 반사 — 시장 평균을 제시하면서도 괜히 미안한 마음이 듦",
    "zh": "过度愧疚道歉反射——只是引用市场平均价位却觉得自己像在“贪心讨要”",
    "ja": "過剰な謝罪反射——市場相場を挙げるだけなのに自分が強欲な気がして恐縮してしまう",
    "de": "Entschuldigungs-Reflex: sich allein für das Nennen von Marktpreisen gierig fühlen",
    "fr": "Réflexe d’excuse : se sentir cupide rien qu’en citant les grilles du marché",
    "es": "Reflejo de Disculparte en Exceso — Sentirte codicioso solo por citar tarifas de mercado",
    "pt": "Reflexo de Pedir Desculpas — Sentir-se ganancioso apenas por citar valores de mercado"
  },
  {
    "id": "silence_panic",
    "en": "Filling Awkward Silence — Dropping my own ask before the manager even responds",
    "ko": "침묵 불안 — 상대가 답하기 전에 내가 먼저 조건을 낮춰 버림",
    "zh": "填补沉默恐慌——说完期待数额后对方刚停顿3秒，就慌忙自己主动降价让步",
    "ja": "沈黙へのパニック——相手が返事をする前に気まずさに耐えきれず自分から条件を下げてしまう",
    "de": "Stille nicht aushalten: selbst den Wunsch senken, bevor die Führungskraft überhaupt antwortet",
    "fr": "Panique du silence : baisser son propre montant avant même la réponse du manager",
    "es": "Llenar el Silencio Incómodo — Bajar tu propia cifra antes de que tu jefe responda",
    "pt": "Preencher o Silêncio — Baixar a própria pedida antes mesmo da liderança responder"
  },
  {
    "id": "vague_impact_memory",
    "en": "Blanking on Wins — Forgetting concrete results once the meeting starts",
    "ko": "성과 기억 증발 — 막상 자리에 앉으면 내가 해낸 수치들이 떠오르지 않음",
    "zh": "上场失忆忘记战绩——一坐进会议室，全年立下的硬核数据和成果全想不起来",
    "ja": "本番での実績忘却——いざ面談室に座ると自分が上げた成果の数字が頭から飛ぶ",
    "de": "Blackout bei Erfolgen: im Gespräch selbst keine konkreten Ergebnisse parat haben",
    "fr": "Trou de mémoire : oublier ses réalisations concrètes une fois assis en entretien",
    "es": "Quedarte en Blanco con tus Logros — Olvidar resultados concretos al iniciar la reunión",
    "pt": "Dar Branco nas Conquistas — Esquecer resultados concretos quando a reunião começa"
  },
  {
    "id": "rejection_catastrophe",
    "en": "All-or-Nothing Fear — Assuming a \"not right now\" means they dislike me",
    "ko": "거절 파국화 — \"지금은 어렵다\"는 답을 인격 거절로 받아들임",
    "zh": "将“暂缓调薪”灾难化——把对方说“这一轮预算紧张”解读成“老板不喜欢我”",
    "ja": "断りの破局解釈——「今回は難しい」を「自分の人間性や価値の否定」と受け止めてしまう",
    "de": "Absagen katastrophisieren: ein „Jetzt nicht“ so deuten, als lehne man mich als Mensch ab",
    "fr": "Catastropher le refus : prendre un « pas ce cycle » pour une remise en cause personnelle",
    "es": "Miedo Todo-o-Nada — Asumir que un \"ahora no\" significa que no te valoran",
    "pt": "Medo Tudo-ou-Nada — Achar que um \"agora não dá\" significa rejeição pessoal"
  },
  {
    "id": "zero_market_range",
    "en": "Unanchored Range — Entering the room without a clear market target band",
    "ko": "시장 범위 미준비 — 객관적 희망 구간 없이 막연하게 들어감",
    "zh": "毫无市场区间锚点——没有提前查清同行合理区间就蒙头硬着头皮进场谈",
    "ja": "市場レンジ未設定——客観的な相場レンジを持たずに感覚だけで交渉に入ってしまう",
    "de": "Fehlender Markt-Anker: ohne recherchierte Zielspanne ins Gespräch gehen",
    "fr": "Fourchette floue : entrer en discussion sans repère salarial objectif du marché",
    "es": "Rango Sin Ancla — Entrar a la sala sin una banda salarial de mercado clara",
    "pt": "Faixa Sem Âncora — Entrar na sala sem uma banda salarial de mercado definida"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Negotiation Nerves — Bring a Written 1-Page Impact Card & Hold 5 Seconds of Silence",
      "D": "Negotiation psychology (Fisher & Ury; Bowles et al.) shows framing compensation as a shared problem-solving conversation—backed by 3 written outcomes—shifts your nervous system from pleading to collaborating.",
      "S": "\"Over the past year I delivered [key outcome] and expanded scope into [area]. Based on market benchmarks for this impact, I’d like to discuss moving my compensation into [range]. How can we work toward that?\"",
      "L": [
        "Write 3 measurable wins + your target range on a neat note so working memory never blanks.",
        "Practice saying your number out loud 3 times slowly, then pause silently for 5 seconds.",
        "If the answer is \"not this cycle,\" ask calmly: \"What exact milestones in 6 months unlock that band?\""
      ]
    },
    "ko": {
      "T": "협상 긴장 높음 — 1장 성과 메모를 들고 들어가고 제안 뒤 5초 침묵을 지키세요",
      "D": "협상 심리학 연구에 따르면 보상을 부탁이 아니라 \"성과와 역할 확장의 공동 설계\"로 프레이밍하고 3가지 수치를 적어 가면 긴장이 크게 낮아집니다.",
      "S": "\"지난 1년간 [핵심 성과]를 만들었고 [영역]까지 역할을 확장했습니다. 시장 기준과 기여도를 고려해 [희망 구간] 조정을 논의하고 싶은데, 어떤 로드맵으로 맞춰갈 수 있을까요?\"",
      "L": [
        "측정 가능한 성과 3가지와 희망 범위를 메모에 적어 가 백지화를 막으세요.",
        "희망 금액을 소리 내어 3번 천천히 연습하고, 말한 뒤 5초간 조용히 기다리세요.",
        "당장 어렵다는 답이 오면 \"6개월 내 어떤 지표를 달성하면 가능할까요?\"로 전환하세요."
      ]
    },
    "zh": {
      "T": "高谈薪紧绷——带一张单页成果卡进场，报完数字稳住沉默5秒",
      "D": "谈判心理学研究(Fisher & Ury; Bowles等)证实，把调薪框架成“对照3条书面成果的共同解题”，能立刻把神经系统从“卑微乞求”拉回“专业合作”。",
      "S": "“过去一年我主导交付了[核心成果]，并将职责拓展到了[领域]。对照这一贡献度的市场基准，我想讨论把薪酬区间对齐到[目标范围]。您看我们可以如何协同推进？”",
      "L": [
        "把3条量化成果 + 目标区间清清楚楚写在一张小纸卡上带进场，彻底防止临场大脑空白",
        "独自慢速出声练习3遍你的期待区间，讲完数字后稳稳沉默数5秒不主动撤回",
        "若对方说“这轮难推进”，冷静追问：“那么未来6个月达成哪几个明确里程碑就能解锁该区间？”"
      ]
    },
    "ja": {
      "T": "交渉の緊張が高い状態——「実績1枚メモ」を持参し、提示後5秒は沈黙を保つ",
      "D": "交渉心理学(Fisher & Ury; Bowlesら)では、報酬交渉を「お願い」ではなく「3つの実績に基づく共通の課題解決」と捉えるだけで神経の緊張が和らぐことが知られています。",
      "S": "「この1年間で［主要成果］を創出し、役割も［担当領域］へ広がりました。この貢献と市場水準を踏まえ、報酬を［目標レンジ］へ引き上げる相談をさせてください。どう進められるでしょうか？」",
      "L": [
        "3つの数値実績＋希望レンジを小さなメモ1枚に書いて持参し、頭が真っ白になるのを防ぐ",
        "希望額をゆっくり声に出して3回練習し、提示した後は5秒間黙って相手の返答を待つ",
        "「今期は難しい」と言われたら落ち着いて「半年後に達成すれば届く具体的な指標は何ですか？」と聞く"
      ]
    },
    "de": {
      "T": "Hohe Verhandlungs-Nervosität — 1-Seiten-Erfolgskarte mitnehmen & 5 Sek. Stille halten",
      "D": "Verhandlungsforschung (Fisher & Ury; Bowles) zeigt: Wer Vergütung als gemeinsames Problem-Lösen anhand von 3 schriftlichen Resultaten rahmt, verlässt sofort den Bittsteller-Modus.",
      "S": "„Im letzten Jahr habe ich [Kern-Ergebnis] geliefert und meinen Bereich um [Thema] erweitert. Gemessen an Marktbenchmarks möchte ich mein Gehalt Richtung [Zielspanne] entwickeln. Wie können wir darauf hinarbeiten?“",
      "L": [
        "3 messbare Erfolge + deine Zielspanne sauber auf eine Karte schreiben (kein Blackout möglich)",
        "Deine Zahl 3-mal ruhig laut üben und nach dem Nennen volle 5 Sekunden schweigen",
        "Bei „Diesen Zyklus nicht“ ruhig fragen: „Welche konkreten Meilensteine schalten diese Spanne in 6 Monaten frei?“"
      ]
    },
    "fr": {
      "T": "Forte appréhension — Apportez 1 fiche de preuves & tenez 5 secondes de silence",
      "D": "Les travaux en négociation (Fisher & Ury ; Bowles) montrent que cadrer la discussion comme une résolution conjointe appuyée sur 3 résultats écrits apaise immédiatement le système nerveux.",
      "S": "« Sur l’année écoulée, j’ai livré [résultat clé] et élargi mon périmètre sur [domaine]. Au regard des repères du marché pour cet impact, j’aimerais aligner ma rémunération vers [fourchette]. Comment pouvons-nous avancer vers cet objectif ? »",
      "L": [
        "Noter 3 réussites chiffrées + votre fourchette cible sur une fiche pour ne jamais avoir de trou de mémoire",
        "Répéter votre chiffre à voix haute 3 fois puis tenir 5 secondes de silence après l’avoir dit",
        "Si la réponse est « pas ce cycle », demander calmement : « Quels jalons précis sur 6 mois débloqueront cette tranche ? »"
      ]
    },
    "es": {
      "T": "Nervios Altos al Negociar — Lleva 1 Ficha Escrita de Logros y Sostén 5 Segundos de Silencio",
      "D": "La psicología de la negociación (Fisher y Ury; Bowles et al.) muestra que plantear la compensación como una conversación conjunta de resolución de problemas —con 3 resultados por escrito— saca al sistema nervioso del modo súplica y lo pasa a colaboración.",
      "S": "\"Durante el último año entregué [resultado clave] y amplié mi alcance a [área]. Según referencias de mercado para este impacto, me gustaría conversar sobre llevar mi compensación hacia [rango]. ¿Cómo podemos avanzar hacia esa meta?\"",
      "L": [
        "Escribe 3 logros medibles y tu rango objetivo en una nota ordenada para que la memoria nunca falle.",
        "Practica decir tu cifra en voz alta 3 veces despacio y luego haz una pausa en silencio de 5 segundos.",
        "Si la respuesta es \"no en este ciclo\", pregunta con calma: \"¿Qué hitos exactos en 6 meses desbloquean esa banda?\""
      ]
    },
    "pt": {
      "T": "Nervosismo Alto — Leve 1 Cartão de Resultados e Sustente 5 Segundos de Silêncio",
      "D": "Pesquisas de negociação (Fisher & Ury; Bowles et al.) mostram que enquadrar salário como resolução conjunta de problemas — apoiada por 3 entregas escritas — tira o corpo do modo súplica e o leva para colaboração.",
      "S": "\"No último ano entreguei [resultado principal] e ampliei minha atuação para [área]. Com base em referências de mercado para esse impacto, gostaria de conversar sobre ajustar minha remuneração para [faixa]. Como podemos construir esse caminho?\"",
      "L": [
        "Anote 3 vitórias mensuráveis e sua faixa-alvo em uma ficha limpa para evitar branco na hora.",
        "Pratique dizer o valor em voz alta 3 vezes devagar e depois faça 5 segundos de silêncio firme.",
        "Se a resposta for \"neste ciclo não\", pergunte com calma: \"Quais marcos exatos em 6 meses destravam essa faixa?\""
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Steady Base — Tighten Your Market Range & 6-Month Milestone Fallback",
      "D": "You have clear value to present; locking in your opening sentence and secondary perks keeps the conversation smooth.",
      "S": "\"Lead with impact, anchor with market data, stay warm and collaborative.\"",
      "L": [
        "Send a brief 3-bullet recap agenda 24 hours before the review.",
        "Anchor slightly above your comfortable midpoint with calm posture.",
        "Follow up in writing summarizing agreed next steps."
      ]
    },
    "ko": {
      "T": "안정적 준비 — 객관적 시장 구간과 대안(보너스·유연근무·6개월 리뷰)만 보강하세요",
      "D": "근거는 충분합니다. 첫 문장과 비금전적 대안(리뷰 일정·유연근무)만 미리 정해 두면 아주 매끄럽게 진행됩니다.",
      "S": "\"성과로 열고, 시장 데이터로 기준을 세우며, 차분하게 협업한다.\"",
      "L": [
        "미팅 24시간 전에 핵심 성과 3줄을 가볍게 공유해 두세요.",
        "편안한 호흡으로 목표치 상단 구간을 담백하게 제시하세요.",
        "미팅 후 합의된 다음 일정을 짧은 메일로 깔끔히 남기세요."
      ]
    },
    "zh": {
      "T": "底气平稳——打磨市场区间表述与6个月阶段备用台阶",
      "D": "你手里已经有清晰过硬的价值筹码；把开场第一句和备用方案（弹性/培训/奖金）预备好，整场会顺畅许多。",
      "S": "“以成果开局，用市场数据锚定，态度始终温和且合作。”",
      "L": [
        "面谈前24小时发一封简练的3条战绩预热议程",
        "姿态放松、语速从容，把报价锚定在让你舒服区间的偏上沿",
        "谈完当晚用文字邮件礼貌确认双方达成的时间节点与下一步"
      ]
    },
    "ja": {
      "T": "安定した土台——市場レンジと6ヶ月後の代替ステップを整える",
      "D": "伝えるべき価値は揃っています。切り出しの一文と次のマイルストーン確認を持っておけばスムーズに進みます。",
      "S": "「成果で切り出し、市場データで支え、姿勢は穏やかに協働する。」",
      "L": [
        "面談24時間前に実績3点の簡単な事前メモを共有する",
        "落ち着いた姿勢で納得ラインのやや上側から基準を提示する",
        "面談後に合意した次の確認時期をメールで丁寧に記録する"
      ]
    },
    "de": {
      "T": "Stabile Basis — Zielspanne schärfen & 6-Monats-Meilenstein als Plan B",
      "D": "Dein Wert steht fest; ein sauberer Einstiegssatz und Nebenleistungen halten das Gespräch entspannt.",
      "S": "„Mit Wirkung starten, mit Marktdaten ankern, im Ton warm und kooperativ bleiben.“",
      "L": [
        "24 Std. vorab eine knappe 3-Punkte-Agenda senden",
        "Leicht über deinem Wohlfühl-Mittelwert ruhig ansetzen",
        "Vereinbarte nächste Schritte kurz schriftlich per Mail festhalten"
      ]
    },
    "fr": {
      "T": "Base solide — Affinez votre fourchette marché & le palier à 6 mois",
      "D": "Votre valeur est claire ; verrouiller votre phrase d’ouverture et vos options annexes fluidifie tout l’échange.",
      "S": "« Ouvrir sur l’impact, ancrer avec le marché, rester chaleureux et constructif. »",
      "L": [
        "Envoyer 24h avant un bref mémo de 3 résultats clés",
        "Ancrez légèrement au-dessus de votre point médian confortable avec calme",
        "Confirmer par écrit les jalons convenus après l’entretien"
      ]
    },
    "es": {
      "T": "Base Sólida — Ajusta tu Rango de Mercado y un Plan B de Revisión a 6 Meses",
      "D": "Tienes valor claro para mostrar; fijar tu frase de apertura y beneficios secundarios mantiene la charla fluida.",
      "S": "\"Empieza por el impacto, ancla con datos de mercado y mantén un tono cálido y colaborativo.\"",
      "L": [
        "Envía una breve agenda de 3 puntos con logros 24 horas antes de la reunión.",
        "Ancla ligeramente por encima de tu punto medio cómodo con postura serena.",
        "Haz seguimiento por escrito resumiendo los próximos pasos acordados."
      ]
    },
    "pt": {
      "T": "Base Firme — Afine sua Faixa de Mercado e um Marco Alternativo de 6 Meses",
      "D": "Você já tem valor claro para mostrar; travar a frase inicial e alternativas de pacote deixa a conversa tranquila.",
      "S": "\"Abrir com impacto, ancorar com dados de mercado e manter tom cordial e colaborativo.\"",
      "L": [
        "Envie uma pauta breve de 3 tópicos com entregas 24h antes da conversa.",
        "Ancore levemente acima do seu ponto médio confortável com postura serena.",
        "Formalize por escrito o resumo dos próximos passos combinados."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Composed Negotiator — Ready for a High-Trust Executive Conversation",
      "D": "Your grounding and evidence preparation are strong. Enter calmly and treat the talk as a routine business alignment.",
      "S": "\"Fair compensation aligns long-term value for both sides.\"",
      "L": [
        "Frame next year’s roadmap alongside your ask.",
        "Stay curious about team priorities and budget timing.",
        "Celebrate advocating clearly for your craft."
      ]
    },
    "ko": {
      "T": "노련한 평정심 — 신뢰 기반의 프로페셔널한 대화가 준비되어 있습니다",
      "D": "근거와 평정심이 모두 탄탄합니다. 일상적인 비즈니스 조율처럼 여유 있게 임하세요.",
      "S": "\"공정한 보상은 나와 조직 모두의 장기 성과를 높이는 조율이다.\"",
      "L": [
        "내년 기여 로드맵과 보상을 자연스럽게 연결해 제안하세요.",
        "조직의 예산 주기와 우선순위를 함께 경청하세요.",
        "스스로의 가치를 당당히 표현한 자신을 격려하세요."
      ]
    },
    "zh": {
      "T": "从容专业谈判者——完全胜任高信任度商业对齐对话",
      "D": "你的心态稳健且证据完备，把这次谈薪看作一次再正常不过的年度商业价值校准即可。",
      "S": "“合理的薪酬回报，让双方的长期价值对齐得更稳固。”",
      "L": [
        "把你的下一年度贡献规划顺理成章地与期待回报并列呈现",
        "同时带着好奇心倾听团队下一阶段优先级与预算节奏",
        "大方肯定自己敢于为专业手艺坦然发声的成熟心态"
      ]
    },
    "ja": {
      "T": "落ち着いた交渉力——高い信頼関係の上で対話できる状態",
      "D": "根拠の準備も心の落ち着きも十分です。通常のビジネス調整として淡々と臨みましょう。",
      "S": "「適正な報酬は、双方の長期的な価値貢献を真っ直ぐに揃えるもの。」",
      "L": [
        "翌年の貢献ロードマップと希望条件を並べて提示する",
        "チームの優先事項や予算タイミングにも関心を持って耳を傾ける",
        "自身の専門性にしっかり値段をつけて語れたことを誇りに思う"
      ]
    },
    "de": {
      "T": "Souveräner Verhandler — bereit für ein Gespräch auf Augenhöhe",
      "D": "Deine Vorbereitung und innere Ruhe sind stark — behandle das Gespräch wie einen ganz normalen Business-Abgleich.",
      "S": "„Faire Vergütung verbindet langfristige Wertschöpfung für beide Seiten.“",
      "L": [
        "Deine Roadmap fürs kommende Jahr direkt neben deinem Gehaltsziel zeigen",
        "Offen nach Team-Prioritäten und Budgetzyklen fragen",
        "Anerkennen, wie klar du für deine Leistung einstehst"
      ]
    },
    "fr": {
      "T": "Négociateur posé — prêt pour un échange stratégique serein",
      "D": "Votre ancrage et vos preuves sont solides : abordez ce rendez-vous comme un alignement business normal.",
      "S": "« Une juste rémunération aligne durablement la valeur pour les deux parties. »",
      "L": [
        "Présenter votre feuille de route de l’an prochain en regard de votre demande",
        "Rester curieux des priorités d’équipe et du calendrier budgétaire",
        "Féliciter votre clarté à défendre la valeur de votre métier"
      ]
    },
    "es": {
      "T": "Negociador Sereno — Listo para una Conversación Ejecutiva de Alta Confianza",
      "D": "Tu calma y tu preparación con evidencia son firmes. Entra tranquilo y trata la reunión como un alineamiento profesional habitual.",
      "S": "\"Una compensación justa alinea el valor a largo plazo para ambas partes.\"",
      "L": [
        "Presenta tu hoja de ruta del próximo año junto con tu solicitud.",
        "Mantente curioso sobre las prioridades del equipo y los tiempos presupuestarios.",
        "Reconoce tu claridad al defender el valor real de tu trabajo."
      ]
    },
    "pt": {
      "T": "Negociador Sereno — Pronto para uma Conversa Executiva de Alta Confiança",
      "D": "Sua calma e preparação com evidências são sólidas. Entre tranquilo e trate o papo como um alinhamento de rotina.",
      "S": "\"Remuneração justa alinha valor sustentável para os dois lados.\"",
      "L": [
        "Apresente seu plano de entregas do próximo ano junto com a pedida.",
        "Mostre curiosidade sobre prioridades do time e calendário orçamentário.",
        "Reconheça sua firmeza ao defender com clareza o valor do seu trabalho."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_salary_negotiation_prep_v1";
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
      window.gtag('event', "salary_negotiation_prep_complete", {
        tool_slug: "salary-negotiation-nerves-prep",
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
      var shareUrl = "https://dopabrain.com/portal/tools/salary-negotiation-nerves-prep.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "salary-negotiation-nerves-prep",
        filename: "dopabrain-salary-negotiation-nerves-prep-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#0ea5e9",
        accent2: "#10b981"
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
