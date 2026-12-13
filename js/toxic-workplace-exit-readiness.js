/* Toxic Workplace Reality Check & Calm Exit Readiness
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Toxic Workplace Reality Check & Calm Exit Readiness | DopaBrain",
    "metaDesc": "Not sure whether a rough job is just a busy quarter or a genuinely unhealthy environment? Audit 5 objective workplace red flags locally and map a calm, financially safe exit timeline.",
    "kicker": "WORKPLACE REALITY CHECK • CALM EXIT PLANNER",
    "heroTitle": "Toxic Workplace Reality Check & Calm Exit Readiness",
    "heroLead": "Not sure whether a rough job is just a busy quarter or a genuinely unhealthy environment? Audit 5 objective workplace red flags locally and map a calm, financially safe exit timeline.",
    "chip1": "5 Culture Red Flags",
    "chip2": "Safe Exit Roadmap",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT OBJECTIVE WORKPLACE CONDITIONS (1 = HEALTHY, 5 = CHRONIC RED FLAG)",
    "step1Title": "Which systemic workplace patterns are eroding your health?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One concrete exit-readiness step I can complete privately this week (100% local):",
    "ctaBtn": "Assess Culture & Exit Readiness",
    "resultBadge": "STEP 2 • YOUR CALM WORKPLACE PROTECTION & EXIT PLAN",
    "noteTitle": "My Private This-Week Readiness Step",
    "meterLabel": "Workplace Psychological Safety",
    "scriptTitle": "Calm Emotional Detachment Boundary",
    "stepsTitle": "3 Practical Moves to Protect Your Health & Leverage",
    "stickyTitle": "Check how deeply this workplace is affecting your burnout score",
    "stickySub": "Take the free 90-second Burnout Test next",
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
    "title": "유해 직장·조직 스트레스 현실 점검 & 차분한 이직 준비도 | DopaBrain",
    "metaDesc": "지금 직장의 고통이 일시적 성수기인지, 구조적으로 건강하지 않은 환경인지 헷갈리나요? 5가지 객관적 조직 위험 신호를 점검하고 안전한 탈출 준비 단계를 설계하세요.",
    "kicker": "유해 직장 현실 점검 · 차분한 탈출 준비 플래너",
    "heroTitle": "유해 직장·조직 스트레스 현실 점검 & 차분한 이직 준비도",
    "heroLead": "지금 직장의 고통이 일시적 성수기인지, 구조적으로 건강하지 않은 환경인지 헷갈리나요? 5가지 객관적 조직 위험 신호를 점검하고 안전한 탈출 준비 단계를 설계하세요.",
    "chip1": "5가지 조직 위험신호",
    "chip2": "안전한 탈출 로드맵",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 객관적 직장 환경 신호 점검 (1 = 건강함, 5 = 만성 위험)",
    "step1Title": "지금 건강과 자존감을 갉아먹고 있는 구조적 조직 패턴은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 조용히 완료할 수 있는 구체적 탈출 준비 1단계 (100% 로컬):",
    "ctaBtn": "조직 현실 진단 & 안전한 준비 플랜 보기",
    "resultBadge": "2단계 • 차분한 자기 보호 및 이직 준비 로드맵",
    "noteTitle": "이번 주 조용히 실행할 준비 1단계",
    "meterLabel": "직장 심리적 안전감 지수",
    "scriptTitle": "조직 혼란과 나를 분리하는 심리 경계 문장",
    "stepsTitle": "건강과 협상력을 동시에 지키는 3단계",
    "stickyTitle": "현재 직장 환경이 내 번아웃 지수에 얼마나 영향을 주는지 확인해 볼까요?",
    "stickySub": "무료 90초 번아웃 테스트로 현재 소진 단계 측정",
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
    "title": "有毒职场文化鉴别与稳健退场准备度审计 | DopaBrain",
    "heroTitle": "有毒职场文化鉴别与稳健退场准备度审计",
    "heroLead": "搞不清眼下的痛苦究竟是忙季正常抗压，还是制度性有毒内耗？在本地对照5条客观危险红灯，把硬扛转成冷静保存战绩、护住身心与现金流的体面退场。",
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
    "metaDesc": "分不清现在这份工作只是季度繁忙期，还是结构性有毒正在消耗健康？本地对照5条客观组织红旗，画出安全不恐慌的现金流与跳槽退场路线。",
    "kicker": "职场真相核查 • 有毒文化识别与从容退场准备",
    "chip1": "5大红旗信号",
    "chip2": "稳健退场路径",
    "step1Badge": "第 1 步 • 审计客观组织生态红旗（1 = 健康，5 = 长期红灯）",
    "step1Title": "有哪些系统性、重复发生的职场模式正在侵蚀你的健康？",
    "step1Sub": "全部评估与个人秘密退场准备步100%存本地，绝不触碰任何公司网络。",
    "inputLabel": "选填：我本周可以在私人时间悄悄做完的1件退场准备（100%本地）：",
    "ctaBtn": "评估职场环境 & 制定安全护身退场计划",
    "resultBadge": "第 2 步 • 你的身心防护与冷静撤退路线图",
    "noteTitle": "本周私人推进的首要安全筹码",
    "meterLabel": "职场心理安全感指数",
    "scriptTitle": "将个人尊严与组织混乱彻彻底底切开的心理边界宣言",
    "stepsTitle": "同步保住健康身体与外面市场谈判筹码的3步行动",
    "stickyTitle": "查查看当下环境到底在多大程度上拉高了你的职业倦怠分数",
    "stickySub": "做一次免费90秒倦怠风险速测",
    "stickyBtn": "倦怠检查 →"
  },
  "ja": {
    "title": "有害職場の現実チェック＆安全な脱出準備度プラン | DopaBrain",
    "heroTitle": "有害職場の見極め＆安全な脱出ロードマップ",
    "heroLead": "「もう少し我慢すべきか、逃げるべきか」を感覚ではなく基準で見極めます。5つの組織危険サインをローカルで査定し、心と生活費を守りながら選択肢を作る手順を設計。",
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
    "metaDesc": "今の苦しさが一時的な繁忙期なのか、構造的に不健康な職場なのか迷っていませんか？5つの客観的な組織レッドフラッグを点検し、家計と心を守る脱出計画を描きます。",
    "kicker": "職場の見極め • 有害環境チェック＆落ち着いた転職準備",
    "chip1": "5つの危険サイン",
    "chip2": "安全な脱出計画",
    "step1Badge": "STEP 1 • 客観的な職場環境の赤信号を評価（1 = 健全、5 = 慢性赤信号）",
    "step1Title": "個人の頑張りでは変えられない、どの組織パターンが健康を削っていますか？",
    "step1Sub": "回答や秘密の転職メモは個人のブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：今週プライベート時間で静かに完了させる準備1ステップ（100% ローカル）：",
    "ctaBtn": "環境を診断して安全脱出プランを見る",
    "resultBadge": "STEP 2 • 冷静に身を守りながら次へ移るロードマップ",
    "noteTitle": "今週静かに進める私的準備ステップ",
    "meterLabel": "職場の心理的安全性スコア",
    "scriptTitle": "職場の混乱と自分の人格を切り離す心の境界フレーズ",
    "stepsTitle": "健康と市場価値（交渉力）を同時に守る3つの行動",
    "stickyTitle": "この職場環境があなたのバーンアウト指数にどれだけ影響しているか測りますか",
    "stickySub": "無料の90秒バーンアウトテストへ",
    "stickyBtn": "燃え尽き診断 →"
  },
  "es": {
    "title": "Evaluación de Trabajo Tóxico y Plan de Salida Serena | DopaBrain",
    "metaDesc": "¿No sabes si tu empleo pasa por una mala racha o es un entorno dañino? Audita 5 señales objetivas en local y traza un plan de salida tranquilo y seguro.",
    "kicker": "REALIDAD LABORAL • PLANIFICADOR DE SALIDA SERENA",
    "heroTitle": "Evaluación de Trabajo Tóxico y Plan de Salida Serena",
    "heroLead": "¿Dudas si tu trabajo atraviesa un trimestre intenso o es un ambiente crónicamente tóxico? Evalúa 5 señales objetivas en tu navegador y diseña una transición financiera segura.",
    "chip1": "5 Señales de Alerta",
    "chip2": "Hoja de Ruta Segura",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • AUDITA CONDICIONES OBJETIVAS (1 = SANO, 5 = ALERTA CRÓNICA)",
    "step1Title": "¿Qué patrones sistémicos del trabajo están desgastando tu salud?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Un paso concreto de preparación de salida que puedo hacer en privado esta semana (100% local):",
    "ctaBtn": "Evaluar Cultura y Plan de Salida",
    "resultBadge": "PASO 2 • TU PLAN DE PROTECCIÓN LABORAL Y SALIDA SERENA",
    "noteTitle": "Mi Paso Privado de Esta Semana",
    "meterLabel": "Seguridad Psicológica Laboral",
    "scriptTitle": "Límite de Desapego Emocional Sereno",
    "stepsTitle": "3 Acciones Prácticas para Proteger tu Salud y Margen de Maniobra",
    "stickyTitle": "Mira cuánto está afectando este trabajo a tu nivel de desgaste",
    "stickySub": "Haz el Test de Burnout gratuito de 90 segundos",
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
    "title": "Check de Trabalho Tóxico e Plano de Saída Calma | DopaBrain",
    "metaDesc": "Em dúvida se o trabalho atravessa uma fase corrida ou um ambiente nocivo? Audite 5 sinais objetivos localmente e trace um roteiro de saída seguro.",
    "kicker": "REALIDADE NO TRABALHO • ROTEIRO DE SAÍDA CALMA",
    "heroTitle": "Check de Trabalho Tóxico e Plano de Saída Calma",
    "heroLead": "Não sabe se o emprego vive apenas um trimestre difícil ou um ambiente cronicamente tóxico? Avalie 5 sinais objetivos no navegador e monte um plano de saída seguro.",
    "chip1": "5 Sinais de Alerta",
    "chip2": "Roteiro Seguro",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • AUDITE CONDIÇÕES OBJETIVAS (1 = SAUDÁVEL, 5 = ALERTA CRÔNICO)",
    "step1Title": "Quais padrões sistêmicos do trabalho estão corroendo sua saúde?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Um passo prático de preparação para saída que posso fazer em sigilo esta semana (100% local):",
    "ctaBtn": "Avaliar Cultura e Plano de Saída",
    "resultBadge": "PASSO 2 • SEU PLANO DE PROTEÇÃO E SAÍDA SERENA",
    "noteTitle": "Meu Passo Sigiloso Desta Semana",
    "meterLabel": "Segurança Psicológica no Trabalho",
    "scriptTitle": "Limite Calmo de Desapego Emocional",
    "stepsTitle": "3 Passos Práticos para Proteger Saúde e Poder de Escolha",
    "stickyTitle": "Veja o quanto esse trabalho está pesando no seu nível de burnout",
    "stickySub": "Faça o Teste de Burnout gratuito em 90 segundos",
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
    "title": "Toxisches Arbeitsumfeld Realitätscheck & Ausstiegsplan | DopaBrain",
    "heroTitle": "Toxische Arbeitskultur-Check & Ausstiegsbereitschaft",
    "heroLead": "Nur ein anstrengendes Quartal oder ein ungesundes System? Bewerte 5 objektive Kultur-Warnsignale lokal und baue einen finanziell sicheren, ruhigen Ausstiegspfad.",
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
    "metaDesc": "Unsicher, ob der harte Job nur eine stressige Phase ist oder strukturell ungesund? Prüfe 5 objektive Warnsignale lokal für einen sicheren, ruhigen Ausstieg.",
    "kicker": "ARBEITSUMFELD-CHECK • SICHERER AUSSTIEGSPLANER",
    "chip1": "5 Warnsignale",
    "chip2": "Sicherer Ausstieg",
    "step1Badge": "SCHRITT 1 • OBJEKTIVE WARNSIGNALE PRÜFEN (1 = GESUND, 5 = CHRONISCH)",
    "step1Title": "Welche strukturellen Muster im Unternehmen zehren an deiner Gesundheit?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat auf deinem privaten Gerät.",
    "inputLabel": "Optional: Ein konkreter Ausstiegs-Schritt, den ich diese Woche privat erledige (100 % lokal):",
    "ctaBtn": "Kultur prüfen & sicheren Exit-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN SELBSTSCHUTZ- & AUSSTIEGSPLAN",
    "noteTitle": "Mein privater Vorbereitungsschritt",
    "meterLabel": "Psychologische Sicherheit am Arbeitsplatz",
    "scriptTitle": "Ruhige innere Grenze gegen Organisations-Chaos",
    "stepsTitle": "3 Schritte für deine Gesundheit und Marktmacht",
    "stickyTitle": "Prüfe, wie stark dieses Umfeld bereits deinen Burnout-Wert treibt",
    "stickySub": "Kostenlosen 90-Sek-Burnout-Check starten",
    "stickyBtn": "Burnout-Test →"
  },
  "fr": {
    "title": "Environnement de Travail Toxique : Bilan & Plan de Sortie | DopaBrain",
    "heroTitle": "Bilan Travail Toxique & Préparation de Sortie",
    "heroLead": "Période intense passagère ou culture toxique chronique ? Évaluez 5 signaux rouges objectifs en local pour protéger votre santé et préparer vos options dehors.",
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
    "metaDesc": "Doute entre un trimestre chargé normal et un cadre structurellement malsain ? Auditez 5 signaux objectifs en local et bâtissez une sortie calme et sécurisée.",
    "kicker": "DIAGNOSTIC CADRE PRO • PLAN DE SORTIE SEREIN",
    "chip1": "5 signaux d’alerte",
    "chip2": "Sortie sécurisée",
    "step1Badge": "ÉTAPE 1 • AUDITER LES SIGNAUX OBJECTIFS (1 = SAIN, 5 = ALERTE)",
    "step1Title": "Quels dysfonctionnements structurels entament votre santé au travail ?",
    "step1Sub": "Vos réponses restent 100 % privées et locales sur votre propre appareil.",
    "inputLabel": "Optionnel : Une action concrète de sortie à boucler discrètement cette semaine (100 % local) :",
    "ctaBtn": "Évaluer le cadre & préparer ma sortie",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE PROTECTION & REBOND CALME",
    "noteTitle": "Mon étape discrète de la semaine",
    "meterLabel": "Sécurité psychologique du cadre",
    "scriptTitle": "Phrase frontière contre le chaos organisationnel",
    "stepsTitle": "3 gestes concrets pour protéger santé et levier externe",
    "stickyTitle": "Mesurez à quel point ce poste affecte déjà votre score de burn-out",
    "stickySub": "Faire le test gratuit Burn-out en 90 s",
    "stickyBtn": "Test Burn-out →"
  },
  "ru": {
    "title": "Проверка токсичной работы и план выхода | DopaBrain",
    "heroTitle": "Проверка токсичной работы и план выхода",
    "heroLead": "Оцените 5 объективных красных флагов культуры и составьте спокойный 90-дневный план.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "टॉक्सिक वर्कप्लेस व शांत एग्ज़िट प्लानर | DopaBrain",
    "heroTitle": "टॉक्सिक वर्कप्लेस व शांत एग्ज़िट प्लानर",
    "heroLead": "5 कार्यस्थल रेड फ्लैग जांचें और सुरक्षित 90-दिन की नौकरी बदलाव योजना बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Cek Lingkungan Kerja Toksik & Kesiapan Pindah | DopaBrain",
    "heroTitle": "Cek Lingkungan Kerja Toksik & Kesiapan Pindah",
    "heroLead": "Audit 5 tanda budaya kerja tidak sehat secara lokal dan susun rencana pindah 90 hari.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Toksik İş Yeri Kontrolü ve Sakin Çıkış Planı | DopaBrain",
    "heroTitle": "Toksik İş Yeri Kontrolü ve Sakin Çıkış Planı",
    "heroLead": "5 nesnel iş kültürü uyarısını ölçün ve 90 günlük güvenli geçiş planı hazırlayın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "moving_goalposts",
    "en": "Moving Goalposts & Blame — Expectations shift unpredictably with public blame instead of coaching",
    "ko": "변덕스러운 기준·책임 전가 — 명확한 기준 없이 결과가 안 좋으면 공개적으로 탓함",
    "zh": "标准乱变且公开甩锅——目标说变就变，出了问题不帮复盘先当众指责",
    "ja": "ゴールポスト移動＆責任転嫁——基準がコロコロ変わり失敗すると人前で責められる",
    "de": "Wandernde Zielpfosten & öffentliche Schuldzuweisung statt fairem Coaching",
    "fr": "Règles mouvantes & blâme public au lieu d’un accompagnement clair",
    "es": "Metas Cambiantes y Culpa — Las expectativas cambian sin aviso con reproches públicos en vez de guía",
    "pt": "Regras que Mudam e Culpa — Expectativas mudam sem aviso com cobrança pública em vez de orientação"
  },
  {
    "id": "chronic_boundary_breach",
    "en": "Always-On Boundary Violation — Routine late-night or weekend urgency for non-emergencies",
    "ko": "만성 경계 침범 — 진짜 긴급 건도 아닌데 야간·주말 즉시 응답을 당연시함",
    "zh": "全天候边界践踏——完全不是紧急事故，却习惯把深夜和周末秒回当成理所当然",
    "ja": "常時接続の強要——緊急でもないのに夜間や週末の即レスが当たり前になっている",
    "de": "Dauerhafte Grenzverletzung durch abendliche/Wochenend-Dringlichkeit ohne echten Notfall",
    "fr": "Violation chronique des horaires : urgences factices le soir ou le week-end",
    "es": "Invasión Constante de Horarios — Urgencias nocturnas o de fin de semana que no son reales",
    "pt": "Invasão Contínua de Horário — Urgências de madrugada ou fim de semana sem emergência real"
  },
  {
    "id": "psych_unsafe",
    "en": "Fear of Speaking Up — Raising realistic risks triggers defensiveness or retaliation",
    "ko": "심리적 안전감 부재 — 현실적 리스크를 말하면 방어적 반응이나 불이익이 돌아옴",
    "zh": "失去发声安全感——一坦诚提出合理项目风险，迎来的就是防御反击或穿小鞋",
    "ja": "発言の安全性ゼロ——現実的なリスクを伝えると防衛的な反発や報復的態度が返る",
    "de": "Keine psychologische Sicherheit: das Benennen realer Risiken löst Gegenwind aus",
    "fr": "Insécurité psychologique : signaler un risque réel attire méfiance ou représailles",
    "es": "Miedo a Hablar Claro — Señalar riesgos reales genera actitud defensiva o represalias",
    "pt": "Medo de Falar Riscos — Apontar problemas reais gera postura defensiva ou retaliação"
  },
  {
    "id": "body_sunday_dread",
    "en": "Physical Somatic Signals — Persistent stomach knots, headaches, or dread every Sunday afternoon",
    "ko": "신체 경보 신호 — 매주 일요일 오후부터 두통·소화불량·심한 압박감이 반복됨",
    "zh": "身体拉响长期警报——每逢周日下午就固定胃绞痛、头痛或喘不过气的心悸感",
    "ja": "身体のSOS信号——毎週日曜の夕方になると決まって胃痛や頭痛・息苦しさが起きる",
    "de": "Körperliche Warnsignale: jeden Sonntagnachmittag Magendruck, Kopfschmerz oder Grauen",
    "fr": "Signaux somatiques : nœuds à l’estomac ou maux de tête récurrents dès le dimanche",
    "es": "Señales Físicas en el Cuerpo — Nudo en el estómago, dolores de cabeza o angustia cada domingo",
    "pt": "Sinais Físicos no Corpo — Aperto no estômago, dor de cabeça ou angústia todo domingo"
  },
  {
    "id": "zero_repair",
    "en": "Broken Promises — Repeated commitments on workload, pay, or support quietly vanish",
    "ko": "반복되는 빈 약속 — 인력 충원·처우 개선·업무 조정 약속이 계속 무산됨",
    "zh": "口头画饼屡次食言——关于减负、加人手或调薪的承诺一次次悄悄蒸发不见",
    "ja": "空約束の常態化——人員補充や業務調整、処遇改善の約束が毎回うやむやに消える",
    "de": "Gebrochene Zusagen zu Entlastung, Bezahlung oder Team-Hilfe versanden immer wieder",
    "fr": "Promesses non tenues : les engagements d’effectif ou de salaire disparaissent sans suite",
    "es": "Promesas Rotas — Acuerdos repetidos sobre carga, sueldo o apoyo que desaparecen sin más",
    "pt": "Promessas Quebradas — Combinados repetidos sobre carga, salário ou apoio que somem em silêncio"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Chronically Unhealthy Culture — Shift to Quiet Self-Protection & 90-Day Exit Prep",
      "D": "Organizational psychologist Amy Edmondson’s work shows chronically low psychological safety cannot be fixed by working harder as an individual. Shift from trying to \"earn fairness\" to calmly documenting your achievements and building outside options.",
      "S": "\"My job is a contract, not my identity. While I build my next chapter quietly, I will deliver steady B+ work and stop donating my nervous system.\"",
      "L": [
        "Start a private personal log of 5 measurable achievements and key metrics (never on work devices).",
        "Pull back from unpaid emotional over-functioning—meet written expectations cleanly and log off.",
        "Check your personal cash buffer and start 2 low-pressure networking or recruiter chats per month."
      ]
    },
    "ko": {
      "T": "만성 유해 환경 신호 — 감정적 소모를 멈추고 90일 조용한 탈출 준비에 착수하세요",
      "D": "심리적 안전감 연구에 따르면 구조적으로 망가진 조직 문화는 개인이 더 열심히 일한다고 바뀌지 않습니다. 억울함을 증명하려 에너지를 쓰기보다, 조용히 내 성과를 정리하고 안전한 외부 선택지를 구축하세요.",
      "S": "\"직장은 계약 관계이지 내 존재 가치 자체가 아니야. 다음 챕터를 조용히 준비하는 동안, 무리한 과몰입 대신 안정적인 선만 지킬게.\"",
      "L": [
        "회사 기기가 아닌 개인 노트에 내가 만든 정량적 성과 5가지를 지금부터 정리해 두세요.",
        "보상 없는 감정 과잉 헌신을 멈추고, 명시된 핵심 업무만 깔끔히 끝낸 뒤 정시 로그오프하세요.",
        "개인 비상금 여유를 확인하고 월 2건 정도 부담 없는 업계 커피챗·탐색을 시작하세요."
      ]
    },
    "zh": {
      "T": "系统性不健康环境——立刻转入“低调自我保护 + 90天安全退场准备”",
      "D": "组织心理学家Amy Edmondson的研究反复说明：长期缺乏心理安全感的组织无法靠个人多拼命来修好。别再试图用吃苦“换公平”，马上冷静备份成果、在外面铺设选择权。",
      "S": "“工作只是一份商业合约，绝不代表我的人生价值。在我低调铺好下一章退路之前，我只稳稳交付及格线以上的B+工作，再也不拿神经系统免费倒贴。”",
      "L": [
        "用个人私人设备建文档记下5项量化成果和战绩数据（绝对不用公司电脑存！）",
        "抽离无偿的情绪兜底过劳——严格按照书面清单交付完就干净下线",
        "算清个人应急现金月份，并开始每月轻松推进2场同行咖啡聊或猎头接触"
      ]
    },
    "ja": {
      "T": "慢性的な有害文化——「静かな自己防衛＋90日脱出準備」へシフト",
      "D": "組織心理学者エイミー・エドモンドソンの研究通り、心理的安全性が欠如した組織を個人の努力や残業だけで直すことは不可能です。公正を勝ち取ろうと消耗するのをやめ、静かに外部の選択肢を築きましょう。",
      "S": "「仕事は契約であって私の人格そのものではない。次の扉を静かに準備する間、安定した80点（B+）の仕事だけを返し、自分の神経系を削り出すのはやめる。」",
      "L": [
        "会社PCではない個人端末に、自身の数値実績5つと成果メモをプライベート記録する",
        "無償の感情フォローや過剰奉仕を手放し、書面の期待範囲だけ整えて退勤する",
        "生活防衛資金の月数を確認し、月に2件ペースで緩やかに外部の相談や情報収集を始める"
      ]
    },
    "de": {
      "T": "Chronisch ungesunde Kultur — Auf Selbstschutz & 90-Tage-Exit-Plan umschalten",
      "D": "Organisationspsychologin Amy Edmondson zeigt: Chronisch niedrige psychologische Sicherheit lässt sich durch noch härtere Einzelarbeit nicht heilen. Richte Energie auf deine externen Optionen.",
      "S": "„Mein Job ist ein Vertrag, nicht meine Identität. Während ich leise mein nächstes Kapitel vorbereite, liefere ich solide 80 % und opfere nicht mehr mein Nervensystem.“",
      "L": [
        "Auf privaten Geräten (niemals Firmen-Laptop!) ein Erfolgs-Log mit 5 Messzahlen starten",
        "Unbezahlte emotionale Retter-Rollen beenden und nach schriftlicher Erwartung sauber abmelden",
        "Eigenes Cash-Polster prüfen und pro Monat 2 entspannte Markt-/Netzwerk-Gespräche starten"
      ]
    },
    "fr": {
      "T": "Culture chroniquement malsaine — Passez en protection discrète & sortie sous 90 jours",
      "D": "Les travaux d’Amy Edmondson montrent qu’on ne répare pas une insécurité psychologique chronique par plus d’abnégation individuelle. Documentez vos acquis et préparez vos portes de sortie.",
      "S": "« Mon emploi est un contrat, pas mon identité. Pendant que je prépare discrètement la suite, je livre un solide 80 % sans sacrifier mon système nerveux. »",
      "L": [
        "Tenir un journal privé (jamais sur le matériel d’entreprise) de vos 5 succès chiffrés",
        "Cesser de compenser émotionnellement : livrer ce qui est écrit puis déconnecter",
        "Vérifier votre trésorerie et lancer 2 échanges réseau détendus par mois"
      ]
    },
    "es": {
      "T": "Cultura Crónicamente Dañina — Pasa a Autoprotección Discreta y Plan de Salida de 90 Días",
      "D": "La investigación de Amy Edmondson demuestra que una seguridad psicológica crónicamente baja no se arregla esforzándote más a nivel individual. Deja de intentar \"ganar justicia\" y enfócate en documentar logros y abrir opciones externas.",
      "S": "\"Mi empleo es un contrato, no mi identidad. Mientras construyo mi próximo paso en silencio, entregaré un trabajo sólido sin regalar mi sistema nervioso.\"",
      "L": [
        "Lleva un registro privado personal con 5 logros medibles y métricas (nunca en equipos de la empresa).",
        "Retira el sobreesfuerzo emocional no pagado: cumple lo acordado por escrito y desconéctate a tu hora.",
        "Revisa tu colchón de ahorro e inicia 2 conversaciones tranquilas al mes con contactos o reclutadores."
      ]
    },
    "pt": {
      "T": "Cultura Cronicamente Nociva — Passe para Autoproteção Discreta e Saída em 90 Dias",
      "D": "Pesquisas de Amy Edmondson mostram que segurança psicológica cronicamente baixa não se resolve com esforço individual extra. Pare de tentar \"conquistar justiça\", documente entregas e construa opções externas.",
      "S": "\"Meu emprego é um contrato, não minha identidade. Enquanto preparo meu próximo capítulo em silêncio, entrego um trabalho estável sem doar meu sistema nervoso.\"",
      "L": [
        "Mantenha um registro pessoal privado com 5 entregas mensuráveis e métricas (nunca em dispositivos da empresa).",
        "Corte o excesso emocional não pago: cumpra o combinado por escrito e desconecte no horário.",
        "Revise sua reserva financeira e faça 2 conversas leves por mês com colegas de área ou recrutadores."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Strained Culture — Run a 60-Day Boundary Test Before Deciding",
      "D": "Some friction may come from disorganized management rather than malice. Testing clear written priorities for 60 days reveals quickly whether things improve or confirm an exit.",
      "S": "\"To deliver [Project A] well by Friday, which of these other two items should we move to next week?\"",
      "L": [
        "Put workload trade-offs in writing politely so priorities stay visible.",
        "Set a 60-day calendar checkpoint to re-score these 5 workplace signals objectively.",
        "Keep your resume and portfolio updated twice a year regardless of job status."
      ]
    },
    "ko": {
      "T": "긴장된 조직 환경 — 최종 결정 전 60일 명확한 경계선 테스트를 해보세요",
      "D": "악의보다는 체계 부족에서 온 혼란일 수도 있습니다. 60일간 서면 우선순위 합의와 정시 경계를 테스트해 보면 남을지 떠날지가 명확해집니다.",
      "S": "\"금요일까지 [프로젝트 A]를 제대로 끝내기 위해 나머지 두 업무 중 무엇을 다음 주로 조정하면 좋을까요?\"",
      "L": [
        "업무 과부하 조율은 구두가 아닌 짧은 메일·메신저로 남겨 우선순위를 투명하게 하세요.",
        "60일 뒤 캘린더에 알림을 걸어 이 5가지 신호가 개선됐는지 객관적으로 재점검하세요.",
        "이직 여부와 무관하게 반기 1회 이력서·포트폴리오를 최신화해 선택권을 유지하세요."
      ]
    },
    "zh": {
      "T": "紧绷文化观察期——先做一次60天书面边界压力测试再拍板",
      "D": "有些内耗源于管理混乱而非恶意；坚持用60天把优先级置换摆上台面写清，很快能看出是真有改善还是确定该撤。",
      "S": "“为了确保周五高质交付[项目A]，您看另外两项里哪一件挪到下周合适？”",
      "L": [
        "用礼貌简短的书面消息摊开工作量取舍让责任看得见",
        "在日历60天后定一个闹钟，届时重新客观复评这5个组织红旗信号",
        "不管换不换工作，每年至少两次保持简历与作品集新鲜完好"
      ]
    },
    "ja": {
      "T": "緊張気味の環境——決断前に「60日間の文書境界テスト」を試す",
      "D": "悪意ではなくマネジメントの不備から摩擦が起きている場合もあります。60日間だけ文書ベースで線引きし改善の有無を冷静に見極めましょう。",
      "S": "「金曜日に［案件A］をしっかり仕上げるため、残り2件のうちどちらを来週へ回すべきでしょうか？」",
      "L": [
        "業務量のトレードオフを丁寧なテキストで可視化して合意をとる",
        "60日後のカレンダーに再評価予定を入れ、この5つの指標を客観的に測り直す",
        "転職の有無にかかわらず年2回は職務経歴書を最新に保っておく"
      ]
    },
    "de": {
      "T": "Angespannte Kultur — Erst 60-Tage-Grenzen-Test fahren bevor du entscheidest",
      "D": "Manche Reibung entsteht aus Chaos statt Böswilligkeit. 60 Tage klare schriftliche Priorisierung zeigen rasch, ob Besserung eintritt.",
      "S": "„Um [Projekt A] bis Freitag sauber zu liefern — welchen dieser zwei Punkte schieben wir auf nächste Woche?“",
      "L": [
        "Kapazitäts-Trade-offs ruhig schriftlich festhalten",
        "Einen Kalender-Checkpunkt in 60 Tagen setzen, um diese 5 Signale erneut zu prüfen",
        "Lebenslauf und Portfolio unabhängig vom Jobstatus zweimal jährlich aktualisieren"
      ]
    },
    "fr": {
      "T": "Climat tendu — Menez un test de limites écrites de 60 jours avant de trancher",
      "D": "Une partie des tensions vient parfois de désorganisation plus que de malveillance ; 60 jours de cadrage écrit révèlent vite la vraie tendance.",
      "S": "« Pour bien livrer [Projet A] d’ici vendredi, lequel des deux autres sujets reporte-t-on à la semaine prochaine ? »",
      "L": [
        "Formaliser poliment les arbitrages de charge par écrit",
        "Poser un bilan objectif à J+60 sur ces 5 signaux d’alerte",
        "Mettre à jour votre CV et vos réussites deux fois par an par principe"
      ]
    },
    "es": {
      "T": "Cultura Tensa — Haz una Prueba de Límites de 60 Días Antes de Decidir",
      "D": "Parte de la fricción puede venir de desorden en la gestión más que de mala fe. Probar prioridades claras por escrito durante 60 días revela rápido si hay mejora real o toca salir.",
      "S": "\"Para entregar bien [Proyecto A] el viernes, ¿cuál de estos otros dos temas movemos a la próxima semana?\"",
      "L": [
        "Deja por escrito con amabilidad los intercambios de carga para que las prioridades sean visibles.",
        "Fija un recordatorio en 60 días para volver a evaluar estas 5 señales con objetividad.",
        "Mantén tu currículum y portafolio actualizados dos veces al año sin importar tu empleo actual."
      ]
    },
    "pt": {
      "T": "Cultura Sob Tensão — Faça um Teste de Limites de 60 Dias Antes de Decidir",
      "D": "Parte do atrito pode vir de gestão desorganizada e não de má-fé. Testar prioridades escritas por 60 dias mostra rápido se há melhora ou se vale sair.",
      "S": "\"Para entregar bem o [Projeto A] até sexta, qual destes outros dois itens movemos para a próxima semana?\"",
      "L": [
        "Registre trocas de prioridade por escrito com educação para deixar o escopo visível.",
        "Marque no calendário um checkpoint em 60 dias para reavaliar estes 5 sinais.",
        "Mantenha currículo e portfólio atualizados duas vezes por ano independentemente do emprego."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Fundamentally Healthy Environment — Focus on Normal Pacing & Growth",
      "D": "Your workplace shows solid respect and psychological safety. Address temporary workload spikes through open communication and regular rest.",
      "S": "\"A busy sprint in a respectful team is manageable when I communicate early and rest afterward.\"",
      "L": [
        "Communicate bandwidth early during crunch weeks.",
        "Appreciate supportive teammates and keep strong recovery habits.",
        "Invest saved emotional energy in craft growth."
      ]
    },
    "ko": {
      "T": "기본적으로 건강한 조직 — 일시적 피로 관리와 성장에 집중하세요",
      "D": "심리적 안전감과 기본 존중이 잘 유지되는 환경입니다. 일시적인 바쁜 시기는 솔직한 소통과 휴식 루틴으로 충분히 관리할 수 있습니다.",
      "S": "\"존중이 있는 팀에서의 바쁜 시기는 조기 소통과 사후 휴식으로 충분히 회복할 수 있다.\"",
      "L": [
        "바쁜 주간에는 한계에 닿기 전 미리 리소스 상황을 공유하세요.",
        "건강한 동료 관계를 지키며 규칙적인 휴식 습관을 유지하세요.",
        "아낀 감정 에너지를 본인의 전문성 성장에 투자하세요."
      ]
    },
    "zh": {
      "T": "本质健康的职场土壤——专注稳健成长与正常配速",
      "D": "你所在的团队具备珍贵的尊重感与心理安全度，偶有忙碌只需提前沟通并好好休整就能消化。",
      "S": "“在彼此尊重的团队里，忙季只要早对齐、事后补觉就能稳稳驾驭。”",
      "L": [
        "高压冲刺周一开始就坦诚沟通各自承载极限",
        "多向给力的战友表达认可并保持健康下班习惯",
        "把省下来的内耗精力投入到打磨真本事中去"
      ]
    },
    "ja": {
      "T": "基本的に健全な環境——通常の成長ペースと回復を大切にする",
      "D": "互いへの敬意と心理的安全性がしっかり機能している職場です。繁忙期は早めの相談と休息で乗り切れます。",
      "S": "「敬意のあるチームなら、忙しい時期も早めに相談し後で休めば十分に回せる。」",
      "L": [
        "忙しい週ほど早めに現在の稼働キャパを共有する",
        "支え合える同僚に感謝を伝えつつ良い休息習慣を保つ",
        "浮いた心のエネルギーを自分の専門スキル磨きへ投資する"
      ]
    },
    "de": {
      "T": "Grundlegend gesundes Umfeld — Fokus auf Wachstum & normales Tempo",
      "D": "Dein Team zeigt spürbaren Respekt und psychologische Sicherheit; Lastspitzen lassen sich offen regeln.",
      "S": "„Ein voller Sprint in einem fairen Team bleibt machbar, wenn ich früh kommuniziere und danach ausruhe.“",
      "L": [
        "Kapazitäten in Spitzenwochen früh ansprechen",
        "Unterstützende Kollegen wertschätzen & Erholung schützen",
        "Gesparte Nerven in echte fachliche Entwicklung stecken"
      ]
    },
    "fr": {
      "T": "Environnement globalement sain — misez sur votre rythme & progression",
      "D": "Votre équipe offre respect et sécurité psychologique ; les pics passagers se gèrent par un dialogue simple.",
      "S": "« Un sprint intense dans une équipe respectueuse reste sain quand j’alerte tôt et récupère ensuite. »",
      "L": [
        "Communiquer tôt votre charge en période intense",
        "Valoriser vos coéquipiers fiables et protéger votre récupération",
        "Investir l’énergie préservée dans la progression de votre métier"
      ]
    },
    "es": {
      "T": "Entorno Sano en lo Esencial — Enfócate en Ritmo Normal y Crecimiento",
      "D": "Tu lugar de trabajo muestra respeto y seguridad psicológica sólidos. Maneja picos puntuales hablando a tiempo y cuidando tu descanso.",
      "S": "\"Un sprint intenso en un equipo respetuoso es manejable cuando comunico pronto y descanso después.\"",
      "L": [
        "Comunica tu capacidad con anticipación en semanas fuertes.",
        "Valora a los colegas solidarios y sostén buenos hábitos de recuperación.",
        "Invierte la energía emocional ahorrada en tu crecimiento profesional."
      ]
    },
    "pt": {
      "T": "Ambiente Essencialmente Saudável — Foque em Ritmo Normal e Evolução",
      "D": "Seu trabalho demonstra respeito e segurança psicológica sólidos. Lide com picos temporários comunicando cedo e mantendo descanso regular.",
      "S": "\"Uma semana corrida em time respeitoso é administrável quando comunico cedo e descanso depois.\"",
      "L": [
        "Sinalize sua capacidade cedo em semanas de pico.",
        "Valorize colegas parceiros e preserve seus hábitos de recuperação.",
        "Invista a energia emocional poupada no seu desenvolvimento técnico."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_toxic_workplace_exit_v1";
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
      window.gtag('event', "toxic_workplace_exit_complete", {
        tool_slug: "toxic-workplace-exit-readiness",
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
      var shareUrl = "https://dopabrain.com/portal/tools/toxic-workplace-exit-readiness.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "toxic-workplace-exit-readiness",
        filename: "dopabrain-toxic-workplace-exit-readiness-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#f97316",
        accent2: "#ef4444"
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
