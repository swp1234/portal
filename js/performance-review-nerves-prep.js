/* Performance Review & Appraisal Nerves Prep Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Performance Review & Appraisal Nerves Prep Kit | DopaBrain",
    "metaDesc": "Dreading your annual performance review or assuming one critical comment erases 12 months of work? Audit 5 review-anxiety loops and pack 3 concrete impact bullets locally.",
    "kicker": "CAREER CALM • PERFORMANCE REVIEW & APPRAISAL NERVES PREP KIT",
    "heroTitle": "Performance Review & Appraisal Nerves Prep Kit",
    "heroLead": "Dreading your annual performance review or assuming one critical comment erases 12 months of work? Audit 5 review-anxiety loops and pack 3 concrete impact bullets locally.",
    "chip1": "5 Review Traps",
    "chip2": "3-Bullet Impact Sheet",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR REVIEW-DAY ANXIETY SIGNALS (1 = GROUNDED, 5 = SPIRALING)",
    "step1Title": "What makes performance reviews feel heavy or threatening right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One quantifiable win from the past 6 months I must not forget (100% local):",
    "ctaBtn": "Build My Calm Review Prep Sheet",
    "resultBadge": "STEP 2 • YOUR CALM APPRAISAL PREP PROTOCOL",
    "noteTitle": "My Anchor Win",
    "meterLabel": "Review Composure Index",
    "scriptTitle": "Calm Response When Receiving Tough Feedback Live",
    "stepsTitle": "3 Moves for a Grounded, High-Trust Review Conversation",
    "stickyTitle": "Want to check your overall work tension before review week?",
    "stickySub": "Take the free 2-Min Stress Check",
    "stickyBtn": "Stress Check →",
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
    "title": "인사평가·연말 성과 면담 긴장 완화 & 3줄 성과 정리 키트 | DopaBrain",
    "metaDesc": "인사평가·성과 면담을 앞두고 사소한 실수 하나가 1년 노력을 지울 것 같아 불안하신가요? 5가지 면담 긴장 패턴을 점검하고 차분한 3줄 성과·성장 답변을 준비하세요.",
    "kicker": "커리어 안정 · 인사평가·성과 면담 긴장 완화 & 증거 3줄 준비 키트",
    "heroTitle": "인사평가·연말 성과 면담 긴장 완화 & 3줄 성과 정리 키트",
    "heroLead": "인사평가·성과 면담을 앞두고 사소한 실수 하나가 1년 노력을 지울 것 같아 불안하신가요? 5가지 면담 긴장 패턴을 점검하고 차분한 3줄 성과·성장 답변을 준비하세요.",
    "chip1": "5가지 면담 불안",
    "chip2": "3줄 성과 요약",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 성과 면담 긴장 신호 점검 (1 = 여유, 5 = 매우 긴장)",
    "step1Title": "인사평가 면담을 앞두고 가장 마음을 무겁게 누르는 요소는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 최근 6개월 동안 내가 기여한 구체적 성과 1가지 (100% 로컬):",
    "ctaBtn": "내 차분한 성과 면담 시트 보기",
    "resultBadge": "2단계 • 흔들리지 않는 성과 면담 프로토콜",
    "noteTitle": "핵심 기여 증거",
    "meterLabel": "면담 안정 지수",
    "scriptTitle": "아쉬운 피드백을 들었을 때 차분하게 받는 1문장",
    "stepsTitle": "신뢰를 높이는 성과 면담 3단계 실행법",
    "stickyTitle": "평가 주간 전 현재 직장 스트레스 지수를 점검해 볼까요?",
    "stickySub": "무료 2분 스트레스 테스트 바로가기",
    "stickyBtn": "스트레스 체크 →",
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
    "title": "绩效评估与年度考评焦虑降压及3条成绩卡 | DopaBrain",
    "heroTitle": "绩效评估与年度考评焦虑降压及3条成绩卡",
    "heroLead": "一到考核季就担心那点瑕疵遮住全年功劳？本地诊断5大考评恐慌心理，准备一张谁也无法忽视的“3条问题→行动→结果”战绩卡。",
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
    "metaDesc": "临近年度绩效考评就惴惴不安、怕上周一个小失误抹杀一整年辛苦？本地排查5大考评焦虑循环，快速打包3条硬核成绩子弹头。",
    "kicker": "考评镇定 • 年度绩效沟通与反馈抗压工具包",
    "chip1": "5大考评陷阱",
    "chip2": "3条战绩卡",
    "step1Badge": "第 1 步 • 评估面对绩效评估时的紧绷感（1 = 从容，5 = 脑内翻涌）",
    "step1Title": "是什么让这场绩效考核让人感觉沉重甚至充满威胁感？",
    "step1Sub": "全部评估与成绩记录仅保留在本地浏览器，绝不传出。",
    "inputLabel": "选填：过去半年我绝对不能忘记提的1项量化功劳（100%本地）：",
    "ctaBtn": "生成我的从容考评备战卡",
    "resultBadge": "第 2 步 • 你的稳健年度绩效面谈协议",
    "noteTitle": "我的核心高光战绩",
    "meterLabel": "考评现场沉着指数",
    "scriptTitle": "当场收到偏严格反馈时的“高情商冷静承接句”",
    "stepsTitle": "把考评面谈变成高信任度协作对话的3步动作",
    "stickyTitle": "进入考评周之前，要不要用2分钟摸一下当前职场整体紧绷度？",
    "stickySub": "做一次免费2分钟职场压力检查",
    "stickyBtn": "压力检查 →"
  },
  "ja": {
    "title": "人事評価・期末査定の緊張緩和＆実績3行準備キット | DopaBrain",
    "heroTitle": "人事評価・期末面談の緊張対策＆実績3行キット",
    "heroLead": "評価面談が近づくと重苦しい気分になりませんか？5つの不安思考をローカルで整理し、「課題・行動・成果」の3カードと落ち着いた返し方を用意します。",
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
    "metaDesc": "年次評価が近づくと先週の小さなミスだけで1年が否定されそうに感じますか？5つの評価不安ループをローカルで点検し、具体的な貢献3項目を整理します。",
    "kicker": "面談の落ち着き • 人事評価＆フィードバック準備キット",
    "chip1": "5つの評価不安",
    "chip2": "実績3行カード",
    "step1Badge": "STEP 1 • 評価日前の緊張サインを評価（1 = 安定、5 = 過敏）",
    "step1Title": "人事評価の場をとくに重く威圧的に感じさせている要因は何ですか？",
    "step1Sub": "回答や実績メモはブラウザ内にのみ保存され、外部へ送信されません。",
    "inputLabel": "任意：直近半年間で絶対に言い忘れたくない数値実績1つ（100% ローカル）：",
    "ctaBtn": "落ち着いた評価準備シートを作る",
    "resultBadge": "STEP 2 • 動じない期末評価・面談プロトコル",
    "noteTitle": "私の核となる成果メモ",
    "meterLabel": "評価面談の冷静度指数",
    "scriptTitle": "厳しい指摘を受けた場で使える落ち着いた返答例",
    "stepsTitle": "信頼を深める建設的な評価面談に変える3つの手",
    "stickyTitle": "評価週間の前に、職場の総合ストレス負荷も2分で測ってみますか？",
    "stickySub": "無料の2分ストレスチェックを開く",
    "stickyBtn": "ストレス診断 →"
  },
  "es": {
    "title": "Preparación Serena para Evaluación de Desempeño y 1:1 | DopaBrain",
    "metaDesc": "¿Nervios antes de tu evaluación anual o reunión 1:1? Evalúa 5 fuentes de ansiedad en tu navegador y arma una hoja rápida de 3 logros reales con impacto medible.",
    "kicker": "CARRERA SERENA • EVALUACIÓN DE DESEMPEÑO Y 1:1",
    "heroTitle": "Preparación sin Nervios para Evaluación Laboral",
    "heroLead": "¿Se acerca tu revisión de desempeño y te quedas en blanco pensando qué hiciste este semestre? Mide 5 nervios localmente y resume 3 victorias concretas con respaldo.",
    "chip1": "Hoja de 3 logros",
    "chip2": "Notas en vivo",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TUS NERVIOS ANTES DE LA REVISIÓN (1 = CALMO, 5 = TENSO)",
    "step1Title": "¿Qué parte de tu evaluación o 1:1 te genera más inseguridad hoy?",
    "step1Sub": "Tus logros y respuestas permanecen 100% privados en tu navegador.",
    "inputLabel": "Opcional: 1 logro concreto de este ciclo que no quieres olvidar citar (100% local):",
    "ctaBtn": "Armar mi guion de evaluación serena",
    "resultBadge": "PASO 2 • TU HOJA DE 3 LOGROS Y FRASES PARA EL 1:1",
    "noteTitle": "Logro ancla que quiero destacar",
    "meterLabel": "Seguridad profesional en la charla",
    "scriptTitle": "Apertura firme + respuesta serena ante feedback crítico",
    "stepsTitle": "3 trucos prácticos que bajan la defensividad y muestran criterio",
    "stickyTitle": "¿Temes que el síndrome del impostor te haga minimizarte?",
    "stickySub": "Descubre tus puntos fuertes reales y reenfoca tu valía",
    "stickyBtn": "Impostor →",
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
    "title": "Preparação Calma para Avaliação de Desempenho e 1:1 | DopaBrain",
    "metaDesc": "Nervoso antes da reunião de feedback ou avaliação anual? Mapeie 5 fontes de tensão no navegador e monte uma folha rápida com 3 conquistas e impacto concreto.",
    "kicker": "CARREIRA CALMA • AVALIAÇÃO DE DESEMPENHO E 1:1",
    "heroTitle": "Preparo sem Nervos para Avaliação de Desempenho",
    "heroLead": "A revisão semestral chegou e você não lembra do que entregou sob pressão? Audite 5 receios localmente e leve uma cola clara com 3 vitórias reais.",
    "chip1": "3 Conquistas claras",
    "chip2": "Notas ao vivo",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SEUS NERVOS ANTES DA REUNIÃO (1 = TRANQUILO, 5 = TENSO)",
    "step1Title": "O que mais gera apreensão antes da conversa de avaliação?",
    "step1Sub": "Suas anotações ficam 100% locais no navegador — nada é enviado.",
    "inputLabel": "Opcional: 1 entrega concreta do ciclo que merece destaque (100% local):",
    "ctaBtn": "Gerar meu roteiro de avaliação calma",
    "resultBadge": "PASSO 2 • SUA FOLHA DE 3 CONQUISTAS E RESPOSTAS DE FEEDBACK",
    "noteTitle": "Entrega principal para destacar",
    "meterLabel": "Firmeza na conversa de carreira",
    "scriptTitle": "Abertura segura + resposta madura a feedback difícil",
    "stepsTitle": "3 hábitos simples para conduzir bem a reunião sem se diminuir",
    "stickyTitle": "A sensação de síndrome do impostor costuma apagar seus méritos?",
    "stickySub": "Mapeie seus padrões e fortaleça a confiança profissional",
    "stickyBtn": "Impostor →",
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
    "title": "Mitarbeitergespräch & Beurteilung ohne Stress vorbereiten | DopaBrain",
    "heroTitle": "Mitarbeitergespräch-Angst lösen & 3-Punkte-Vorbereitung",
    "heroLead": "Kurz vor der Leistungsbeurteilung wirkt jeder kleine Fehler übergroß? Analysiere 5 typische Prüfungs-Schleifen lokal und sichere dir 3 harte Wirkungs-Bullets.",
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
    "metaDesc": "Angst vorm Jahresgespräch, als würde ein kleiner Patzer 12 Monate Arbeit löschen? Prüfe 5 Beurteilungs-Ängste lokal und packe 3 konkrete Erfolge ein.",
    "kicker": "GESPRÄCHSRUHE • BEURTEILUNG & FEEDBACK-PREP",
    "chip1": "5 Feedback-Fallen",
    "chip2": "3-Punkte-Erfolge",
    "step1Badge": "SCHRITT 1 • ANSPANNUNG VOR DER BEURTEILUNG PRÜFEN (1 = RUHIG, 5 = ALARM)",
    "step1Title": "Was macht das Leistungsgespräch gerade so schwer oder bedrohlich?",
    "step1Sub": "Alle Notizen bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein messbarer Erfolg der letzten 6 Monate, den ich keinesfalls vergesse (100 % lokal):",
    "ctaBtn": "Mein ruhiges Beurteilungs-Blatt bauen",
    "resultBadge": "SCHRITT 2 • DEIN SOUVERÄNES BEURTEILUNGS-PROTOKOLL",
    "noteTitle": "Mein wichtigster Erfolgs-Beleg",
    "meterLabel": "Gesprächs-Souveränität",
    "scriptTitle": "Ruhige Antwort bei unerwartet hartem Feedback",
    "stepsTitle": "3 Schritte für ein konstruktives Entwicklungsgespräch auf Augenhöhe",
    "stickyTitle": "Gesamte Arbeitsbelastung vor der Feedback-Woche in 2 Min. prüfen?",
    "stickySub": "Kostenlosen 2-Min-Stresscheck starten",
    "stickyBtn": "Stress-Check →"
  },
  "fr": {
    "title": "Préparer son Entretien Annuel sans Stress : Kit 3 Preuves | DopaBrain",
    "heroTitle": "Sérénité Entretien Annuel & Fiche 3 Preuves",
    "heroLead": "L’approche du bilan annuel vous noue le ventre ? Identifiez 5 biais mentaux en local et arrivez avec 3 réalisations concrètes impossibles à oublier.",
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
    "metaDesc": "Peur qu’une petite erreur récente efface 12 mois de travail lors de l’entretien annuel ? Auditez 5 pièges anxieux en local et préparez 3 résultats chiffrés.",
    "kicker": "CALME PRO • PRÉPA ENTRETIEN D’ÉVALUATION",
    "chip1": "5 pièges de bilan",
    "chip2": "Fiche 3 résultats",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA TENSION DU BILAN (1 = POSÉ, 5 = ENVAHISSANT)",
    "step1Title": "Qu’est-ce qui rend cette évaluation particulièrement pesante en ce moment ?",
    "step1Sub": "Vos réussites et réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Une réussite mesurable des 6 derniers mois à ne surtout pas oublier (100 % local) :",
    "ctaBtn": "Créer ma fiche d’entretien posée",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE D’ÉVALUATION SEREIN",
    "noteTitle": "Ma réussite phare ancrée",
    "meterLabel": "Assurance en entretien",
    "scriptTitle": "Réponse posée à chaud face à une critique constructive",
    "stepsTitle": "3 réflexes pour transformer le bilan en dialogue constructif",
    "stickyTitle": "Mesurer votre niveau de tension pro globale avant la semaine de bilans ?",
    "stickySub": "Faire le test gratuit Stress en 2 min",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "title": "Подготовка к Performance Review без паники | DopaBrain",
    "heroTitle": "Подготовка к Performance Review без паники",
    "heroLead": "Соберите 3 конкретных результата и спокойные фразы для обратной связи локально.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "परफ़ॉर्मेंस रिव्यू घबराहट और 3-पॉइंट तैयारी किट | DopaBrain",
    "heroTitle": "परफ़ॉर्मेंस रिव्यू घबराहट और 3-पॉइंट तैयारी किट",
    "heroLead": "3 ठोस उपलब्धियां और फ़ीडबैक शांत तरीके से लेने की स्क्रिप्ट लोकल तैयार करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Persiapan Tenang Review Kinerja & Evaluasi | DopaBrain",
    "heroTitle": "Persiapan Tenang Review Kinerja & Evaluasi",
    "heroLead": "Siapkan 3 pencapaian konkret dan kalimat tenang menerima masukan tanpa panik.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Performans Değerlendirme Heyecanı Hazırlık Kiti | DopaBrain",
    "heroTitle": "Performans Değerlendirme Heyecanı Hazırlık Kiti",
    "heroLead": "3 somut başarı maddesi ve geri bildirimleri sakin karşılama cümleleri hazırlayın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "recency_bias_dread",
    "en": "Recency Bias Trap — Remembering only last week’s tiny slip while forgetting 10 months of steady wins",
    "ko": "최근 편향 — 지난주 작은 실수만 크게 보이고 10개월의 꾸준한 성과는 잊힘",
    "zh": "近因偏见放大镜——满脑子只记得上周一个小瑕疵，彻底忘了前10个月稳定输出",
    "ja": "親近バイアス——直近の小さなミスだけが巨大に見え10ヶ月の堅実な成果を忘れる",
    "de": "Recency-Bias-Falle: nur den kleinen Patzer der Vorwoche sehen, 10 Monate Top-Arbeit vergessen",
    "fr": "Biais de récence : ne retenir que le petit accroc de la semaine passée et oublier 10 mois solides",
    "es": "Olvido por sesgo de actualidad — Recordar solo errores de la última semana",
    "pt": "Viés de memória recente — Lembrar só dos tropeços das últimas duas semanas"
  },
  {
    "id": "vague_memory_blank",
    "en": "Blank-Mind Bragging — Struggling to recall concrete metrics when asked \"What are you proud of?\"",
    "ko": "성과 기억 백지화 — 잘한 점을 물어볼 때 구체적 사례가 바로 떠오르지 않음",
    "zh": "一被问高光就空白——当主管问“过去半年最自豪哪件事”，突然脑子卡壳词穷",
    "ja": "実績のド忘れ——「今年一番胸を張れる成果は？」と聞かれて具体例が出ない",
    "de": "Leere bei „Worauf sind Sie stolz?“ — konkrete Zahlen fallen live nicht ein",
    "fr": "Trou noir devant « De quoi êtes-vous le plus fier ? » — chiffres impossibles à retrouver",
    "es": "Miedo a crítica sorpresa — Temer que saquen un punto ciego inesperado",
    "pt": "Receio de crítica surpresa — Medo de surgir algum ponto que você não esperava"
  },
  {
    "id": "criticism_sting",
    "en": "Constructive Feedback Sting — Hearing one growth note as total rejection of your competence",
    "ko": "피드백 과민 반응 — 보완점 1개를 내 전체 역량에 대한 부정으로 받아들임",
    "zh": "建设性建议刺痛感——把1条具体改进建议自动翻译成“彻底否定我的全部专业能力”",
    "ja": "指摘への過敏反応——改善提案1つを「自分の能力全体の否定」として痛く受け止める",
    "de": "Kritik-Stich: ein einziges Entwicklungsfeld als Totalablehnung der eigenen Kompetenz hören",
    "fr": "Piqûre de la critique : entendre une piste d’amélioration comme un rejet global",
    "es": "Incomodidad al hablar de logros — Sentir que mostrar hechos suena a presunción",
    "pt": "Desconforto ao mostrar entregas — Achar que citar fatos parece arrogância"
  },
  {
    "id": "comp_avoidance",
    "en": "Scope/Pay Hesitation — Avoiding clear growth or promotion questions to stay \"easy to work with\"",
    "ko": "보상·성장 질문 회피 — 부담 줄까 봐 다음 레벨 기준을 물어보지 못함",
    "zh": "回避谈晋升或发展标准——怕显得“太功利”而不敢明确问下一级到底看什么能力",
    "ja": "昇進・評価基準への遠慮——「やりづらく思われないか」と次の基準を聞けない",
    "de": "Scheu vor Wachstumsfragen: aus Harmoniebedürfnis nicht nach den Kriterien fürs nächste Level fragen",
    "fr": "Éviter d’aborder évolution ou critères du palier suivant pour paraître « facile à vivre »",
    "es": "Blanco si preguntan de crecimiento — No saber qué pedir para los próximos 6 meses",
    "pt": "Branco sobre próximos passos — Não saber o que pedir para os próximos 6 meses"
  },
  {
    "id": "post_meeting_replay",
    "en": "Post-Review Over-Replay — Replaying every word for days instead of focusing on 1 next-quarter goal",
    "ko": "면담 후 과반추 — 끝나고 나서도 말 한마디를 며칠씩 곱씹으며 소진됨",
    "zh": "会后连续数天反刍复读——散场后反复回放那几句话，迟迟走不出来",
    "ja": "面談後の長時間反芻——終わった後も数日間ひと言ずつ脳内再生して消耗する",
    "de": "Tagelanges Nach-Grübeln über einzelne Sätze statt Fokus auf das nächste Quartal",
    "fr": "Rumination après coup : rejouer chaque phrase pendant des jours après le bilan",
    "es": "Reacción física en vivo — Ruborizarse o hablar deprisa si hay tensión",
    "pt": "Reação física na hora — Falar rápido demais ou travar se vier crítica"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Review Tension — Bring a 3-Win Sheet, Take Notes Live & Ask 1 Forward Question",
      "D": "Writing 3 concrete achievements before walking in prevents memory blanks, and taking notes during feedback turns emotional sting into calm curiosity.",
      "S": "\"Thanks for sharing that specifically—I’m jotting it down so I can build a clear focus plan for next quarter. What would great progress look like in 60 days?\"",
      "L": [
        "List 3 concrete wins (problem -> action -> outcome) on a single index card before the meeting.",
        "If surprised by critique, pause 3 seconds, take notes, and say you will follow up with a short action summary tomorrow.",
        "Close by asking one forward-looking question about next-half priorities."
      ]
    },
    "ko": {
      "T": "면담 긴장 높음 — 3줄 성과 메모·현장 필기·다음 분기 질문 1개로 중심을 잡으세요",
      "D": "들어가기 전 3가지 기여 사례를 적어 두면 백지화를 막아 주고, 피드백을 들으며 메모하면 감정적 위축이 객관적 대화로 바뀝니다.",
      "S": "\"구체적으로 짚어 주셔서 감사합니다. 메모해 두고 다음 분기 개선 계획에 반영하겠습니다. 60일 뒤 어떤 모습이면 잘 개선됐다고 볼 수 있을까요?\"",
      "L": [
        "면담 전 메모지 1장에 3가지 기여 사례(문제→실행→결과)를 짧게 정리해 지참하세요.",
        "예상치 못한 지적을 들으면 3초 숨을 고르고 메모한 뒤 내일 짧은 정리 메일로 회신하세요.",
        "마무리에 다음 반기 최우선 기대치 1가지를 질문하며 주도적으로 닫으세요."
      ]
    },
    "zh": {
      "T": "高考评焦虑——自带“3条战绩卡” + 当场动笔记笔记 + 问1个未来问题",
      "D": "提前在卡片上写清3条实打实的成绩能彻底防住临场失忆；而听到严苛建议时拿笔低头记下来，会把大脑的受刺反应切换为冷静求知态。",
      "S": "“非常感谢您讲得这么具体——我先记下来好好规划下季度重点。顺便请教：60天内做到哪一步算是非常扎实的进步？”",
      "L": [
        "进门前在一张索引卡列出3条完整成果（背景问题 → 你的行动 → 可见结果）",
        "真遇到意外批评先停3秒缓缓记笔，只说一句明天会发简短改善行动跟进，不急着当场抢辩",
        "收尾主动抛出1个面向未来的提问对齐下半年核心聚焦点"
      ]
    },
    "ja": {
      "T": "評価緊張が強い状態——「実績3行メモ」持参＋メモ書き＋未来質問1つ",
      "D": "事前に成果を3点書き出して持参すれば記憶飛散を防げます。さらに指摘をその場でメモする動作だけで脳は「防御」から「観察モード」へ切り替わります。",
      "S": "「具体的に共有いただきありがとうございます。次の四半期計画に組み込むためメモさせていただきます。60日後にどの状態になっていれば良い進展と言えますか？」",
      "L": [
        "面談前に「課題→自分の行動→結果」の型で成果を3つカードに書き出しておく",
        "不意の指摘には3秒間を置いてメモを取り「整理して明日短いアクション案を送ります」と受け止める",
        "最後に「次の半期で一番注力すべき優先課題は何ですか？」と前向きに1問聞いて締める"
      ]
    },
    "de": {
      "T": "Hohe Beurteilungs-Nervosität — 3-Erfolgs-Karte mitnehmen, mitschreiben & 1 Zukunftsfrage stellen",
      "D": "3 vorab notierte Ergebnisse verhindern Blackouts, und aktives Mitschreiben während Kritik schaltet das Gehirn vom Schmerz- direkt in den neugierigen Arbeitsmodus.",
      "S": "„Danke für das konkrete Beispiel — ich notiere mir das direkt für meinen Quartalsplan. Woran erkennen wir in 60 Tagen einen klaren Fortschritt?“",
      "L": [
        "Vor dem Termin 3 Erfolge (Problem -> Aktion -> Ergebnis) auf einer Karte notieren",
        "Bei unerwarteter Kritik 3 Sekunden atmen, mitschreiben und morgen 3 kurze Umsetzungsschritte mailen",
        "Mit einer zukunftsgerichteten Frage nach den Top-Prioritäten des nächsten Halbjahrs schließen"
      ]
    },
    "fr": {
      "T": "Forte appréhension du bilan — Fiche 3 réussites + prise de notes + 1 question d’avenir",
      "D": "Écrire 3 succès avant d’entrer évite tout blanc, et noter les remarques en direct bascule le cerveau de l’émotion vers la curiosité pratique.",
      "S": "« Merci pour ce retour précis — je le note pour structurer mon plan du prochain trimestre. À quoi ressemblera un vrai progrès d’ici 60 jours ? »",
      "L": [
        "Lister 3 réussites concrètes (problème -> action -> résultat) sur une carte avant l’entretien",
        "En cas de remarque surprise, respirer 3 s, noter et proposer un court résumé d’action demain",
        "Clôturer par une question tournée vers l’avenir sur les priorités du prochain semestre"
      ]
    },
    "es": {
      "T": "Nervios fuertes — Lleva Hoja de 3 Logros impresa y toma notas en directo ante feedback",
      "D": "Tener hechos escritos a mano (Situación → Acción → Impacto) vence el sesgo de recuerdo reciente, y anotar durante una crítica da 5 segundos de oxígeno para responder con calma profesional en lugar de defenderte en automático.",
      "S": "\"Este ciclo destaco 3 entregas concretas: [Logro]. Sobre tu feedback en [punto], gracias por señalarlo: déjame anotarlo y confirmar cómo lo ves si ajustamos X el próximo mes.\"",
      "L": [
        "Redacta hoy en 5 minutos 3 victorias reales del semestre con números o efecto en el equipo.",
        "Ten cuaderno abierto delante: si llega una crítica sorpresa, anótala literal antes de contestar.",
        "Lleva 1 propuesta clara de desarrollo para tu siguiente trimestre (\"me gustaría asumir/aprender X\")."
      ]
    },
    "pt": {
      "T": "Nervos altos — Leve cola de 3 Conquistas e anote ao vivo durante o feedback",
      "D": "Levar fatos anotados (Situação → Ação → Impacto) derruba o viés dos últimos dias, e escrever no caderno enquanto ouve um feedback crítico compra 5 segundos preciosos de calma antes de responder.",
      "S": "\"Neste ciclo destaco 3 entregas objetivas: [Minha conquista]. Sobre esse ponto de melhoria, obrigado por trazer — anotei aqui e queria alinhar se ajustar X atende o esperado.\"",
      "L": [
        "Liste hoje em 5 minutos 3 entregas concretas do semestre com efeito prático no time ou cliente.",
        "Deixe papel e caneta abertos: diante de crítica inesperada, anote antes de falar.",
        "Leve 1 meta clara de evolução para pedir apoio ou escopo novo."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Steady Prep — Add 1 Quantifiable Win & 1 Forward Growth Question",
      "D": "One clear impact bullet and one forward question shift the conversation from judgment to partnership.",
      "S": "\"Here are the three outcomes I’m most proud of—where can my work create the highest leverage next quarter?\"",
      "L": [
        "Skim sent emails/PRs from the last 6 months for 5 minutes to refresh concrete wins.",
        "Keep a pen/notebook open to stay grounded during feedback.",
        "Summarize agreed next-quarter goals in 3 bullets afterward."
      ]
    },
    "ko": {
      "T": "안정적 준비 — 수치화된 성과 1개와 다음 반기 성장 질문 1개만 추가하세요",
      "D": "구체적 성과 1줄과 미래 지향 질문 1개만으로 면담 분위기가 협력적으로 바뀝니다.",
      "S": "\"이번 반기 가장 의미 있었던 결과 3가지입니다. 다음 분기에는 어디에 집중하면 팀에 가장 큰 도움이 될까요?\"",
      "L": [
        "최근 6개월 완료 업무를 5분만 훑어 구체적 성과를 떠올리세요.",
        "피드백을 들을 때 펜을 쥐고 적으며 감정을 객관화하세요.",
        "면담 후 합의된 다음 분기 목표를 3줄로 정리해 공유하세요."
      ]
    },
    "zh": {
      "T": "备战稳健——补齐1条量化成果和1个面向未来的成长问题",
      "D": "1条扎实数据和1个前瞻发问，瞬间就能把对话氛围从“被审判”转为“共商合作”。",
      "S": "“这是我过去最满意的三项产出——接下来一季度您看我的精力投在哪个环节杠杆最高？”",
      "L": [
        "会前花5分钟快速扫一眼过去半年的关键邮件或PR，刷新记忆数字",
        "桌上摊开笔记本和笔随时记录，保持平稳松弛",
        "面谈后用3行文字简单确认下一阶段商定的核心目标"
      ]
    },
    "ja": {
      "T": "安定した準備——数値実績1点と未来志向の成長質問1つを加える",
      "D": "確かな数字1つと先を見据えた質問1つで、面談は「査定」から「戦略会議」へと変わります。",
      "S": "「特に手応えがあった成果はこの3点です。来期はどの領域に力を注ぐのが最もインパクトが大きいでしょうか？」",
      "L": [
        "面談前に過去6ヶ月の送信メールや実績ログを5分だけ見返して記憶を戻す",
        "手元にノートとペンを開いておき落ち着いた姿勢を保つ",
        "終了後に決まった次期目標を3行の箇条書きで整理して残す"
      ]
    },
    "de": {
      "T": "Solide Vorbereitung — 1 Messzahl & 1 Zukunftsfrage ergänzen",
      "D": "Ein harter Beleg plus eine Vorwärtsfrage verwandeln die Prüfung sofort in ein Partnerschaftsgespräch.",
      "S": "„Hier sind die drei Ergebnisse, auf die ich am stolzesten bin — wo hat meine Arbeit im nächsten Quartal den größten Hebel?“",
      "L": [
        "5 Min. lang gesendete Mails oder Tickets der letzten 6 Monate kurz überfliegen",
        "Notizbuch bereithalten, um beim Feedback geerdet zu bleiben",
        "Vereinbarte Ziele anschließend knapp in 3 Stichpunkten festhalten"
      ]
    },
    "fr": {
      "T": "Préparation saine — Ajoutez 1 chiffre clé & 1 question d’avenir",
      "D": "Une preuve chiffrée et une question prospective suffisent à transformer l’évaluation en échange de partenariat.",
      "S": "« Voici les trois réalisations dont je suis le plus fier — où mon travail peut-il avoir le plus fort impact au trimestre prochain ? »",
      "L": [
        "Parcourir 5 min vos mails ou réalisations des 6 derniers mois pour rafraîchir les chiffres",
        "Garder un carnet ouvert devant vous pour rester ancré pendant les retours",
        "Résumer ensuite les objectifs du prochain trimestre en 3 points"
      ]
    },
    "es": {
      "T": "Inquietud manejable — Ordena evidencia objetiva y una petición de foco",
      "D": "Tu trabajo respalda la conversación; solo falta presentarlo con estructura clara sin restarle valor.",
      "S": "\"Aquí comparto los 3 focos que más impacto tuvieron y 1 área donde busco mentoría o apoyo.\"",
      "L": [
        "Sustituye \"solo ayudé en...\" por verbos precisos (\"coordiné, reduje, resolví, entregué\").",
        "Pregunta al final: \"¿Qué 1 hábito me acercaría aún más al siguiente nivel?\"",
        "Haz 3 exhalaciones lentas 2 minutos antes de entrar a la sala o videollamada."
      ]
    },
    "pt": {
      "T": "Ansiedade controlável — Organize fatos claros sem minimizar seu mérito",
      "D": "Seu trabalho sustenta bem a conversa; falta apenas colocar impacto em frases limpas.",
      "S": "\"Separei 3 resultados que fizeram diferença neste ciclo e 1 frente em que quero acelerar nos próximos meses.\"",
      "L": [
        "Troque \"eu só ajudei\" por verbos diretos (\"estruturei, destravei, reduzi, entreguei\").",
        "Pergunte no fechamento: \"Qual 1 ajuste me coloca pronto para o próximo degrau?\"",
        "Solte os ombros e faça 3 expirações lentas antes de entrar na sala ou call."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Grounded & Prepared — Constructive Career Dialogue",
      "D": "You treat performance reviews as a two-way calibration rather than a personal verdict.",
      "S": "\"Clear evidence + curious questions build trust fast.\"",
      "L": [
        "Keep a monthly 2-line brag doc all year.",
        "Celebrate one concrete skill you leveled up.",
        "Align on one stretch project for next half."
      ]
    },
    "ko": {
      "T": "단단한 면담 준비 — 성장 중심의 건강한 커리어 대화",
      "D": "평가를 인격 심판이 아닌 양방향 업무 조율로 건강하게 활용하고 있습니다.",
      "S": "\"객관적 증거와 호기심 있는 질문이 신뢰를 만든다.\"",
      "L": [
        "매달 2줄씩 월간 성과 로그를 쌓아 두세요.",
        "올해 성장한 핵심 역량 1가지를 스스로 인정하세요.",
        "다음 반기 도전 과제 1가지를 함께 합의하세요."
      ]
    },
    "zh": {
      "T": "从容笃定、有备而来——高质量的建设性职业校准对话",
      "D": "你早已把绩效评估看成双向校准工具，而不是对个人人生的打分裁判。",
      "S": "“清楚的数据证据 + 真诚的好奇提问，是最快建立职场信任的捷径。”",
      "L": [
        "坚持全年每月记2行“战绩备忘录”的省心好习惯",
        "认真肯定过去半年自己实打实提升的一门手艺",
        "借机对齐下一阶段一个有挑战、能带给你成就感的拉伸项目"
      ]
    },
    "ja": {
      "T": "落ち着きと準備万端——建設的なキャリアすり合わせができる状態",
      "D": "評価面談を「人格の審判」ではなく「双方の認識合わせの機会」として扱えています。",
      "S": "「確かな証拠と好奇心のある質問が、最も早く信頼を築く。」",
      "L": [
        "1年を通じた月1回・2行の実績メモ習慣をこのまま続ける",
        "この半年間で確実に伸ばしたスキル1つを自分でしっかり認める",
        "次の半期で挑むストレッチ目標を1つ前向きに合意する"
      ]
    },
    "de": {
      "T": "Souverän & gut vorbereitet — konstruktiver Karriere-Dialog",
      "D": "Du begreifst Beurteilungen als beidseitigen Abgleich statt als persönliches Urteil.",
      "S": "„Klare Belege und neugierige Fragen schaffen am schnellsten Vertrauen.“",
      "L": [
        "Das monatliche 2-Zeilen-Erfolgs-Log weiterführen",
        "Einen konkret gewachsenen Skill bewusst feiern",
        "Ein anspruchsvolles Entwicklungsprojekt fürs nächste Halbjahr vereinbaren"
      ]
    },
    "fr": {
      "T": "Posé et préparé — un dialogue professionnel constructif",
      "D": "Vous abordez le bilan comme un calibrage mutuel plutôt que comme un jugement personnel.",
      "S": "« Des preuves claires et des questions curieuses bâtissent vite la confiance. »",
      "L": [
        "Poursuivre votre journal mensuel de réussites en 2 lignes",
        "Célébrer une compétence que vous avez concrètement renforcée",
        "Vous aligner sur un projet motivant pour le prochain semestre"
      ]
    },
    "es": {
      "T": "Seguridad profesional clara — Dirige la charla hacia crecimiento",
      "D": "Llegas preparado y sereno. Aprovecha la instancia para negociar retos o responsabilidades.",
      "S": "\"Con estas 3 entregas cerradas, el próximo ciclo quiero enfocarme en liderar o escalar Y.\"",
      "L": [
        "Abre un documento vivo mensual para ir guardando logros apenas sucedan.",
        "Pide retroalimentación concreta sobre visibilidad interdepartamental.",
        "Agradece la claridad del espacio y confirma acuerdos por correo breve."
      ]
    },
    "pt": {
      "T": "Postura segura e madura — Conduza a conversa para evolução",
      "D": "Você chega bem preparado. Use a avaliação para alinhar projetos de maior alavanca.",
      "S": "\"Com essas entregas consolidadas, quero direcionar energia para liderar ou escalar Y no próximo ciclo.\"",
      "L": [
        "Mantenha um arquivo vivo mensal com pequenas vitórias e elogios recebidos.",
        "Alinhe prioridades estratégicas com sua liderança para evitar desgaste oculto.",
        "Registre os combinados em um resumo curto após a reunião."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_perf_review_v1";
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
      window.gtag('event', "perf_review_prep_complete", {
        tool_slug: "performance-review-nerves-prep",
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
      var shareUrl = "https://dopabrain.com/portal/tools/performance-review-nerves-prep.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "performance-review-nerves-prep",
        filename: "dopabrain-performance-review-nerves-prep-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#6366f1",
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
