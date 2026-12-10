/* Financial Stress & Money-Worry Action Triage
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Financial Stress & Money-Worry Action Triage | DopaBrain",
    "metaDesc": "Lying awake calculating bills or avoiding banking apps out of dread? Separate controllable money steps from runaway catastrophic loops locally in 60 seconds.",
    "kicker": "MONEY ANXIETY RELIEF • ACTION TRIAGE",
    "heroTitle": "Financial Stress & Money-Worry Action Triage",
    "heroLead": "Lying awake calculating bills or avoiding banking apps out of dread? Separate controllable money steps from runaway catastrophic loops locally in 60 seconds.",
    "chip1": "5 Money Stressors",
    "chip2": "1-Step Calm Triage",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE YOUR CURRENT MONEY-STRESS SIGNALS (1 = LOW, 5 = HIGH)",
    "step1Title": "Which money-worry patterns are driving tension right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One concrete 10-minute money admin step I can do in daylight (100% local):",
    "ctaBtn": "Build My Money-Calm Triage",
    "resultBadge": "STEP 2 • YOUR FINANCIAL WORRY CALM PROTOCOL",
    "noteTitle": "My Daylight 10-Minute Action Anchor",
    "meterLabel": "Financial Calm & Clarity Index",
    "scriptTitle": "Late-Night Worry Containment Line",
    "stepsTitle": "3 Grounded Moves to Replace Money Dread with Clarity",
    "stickyTitle": "Want to measure how money stress affects your nervous system?",
    "stickySub": "Take the free 60-second Stress Check next",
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
    "title": "금전 스트레스·돈 걱정 현실 행동 트리아지 | DopaBrain",
    "metaDesc": "고지서와 통장 잔고 생각에 밤잠을 설치거나 앱 열기조차 두려운가요? 통제 가능한 현실 행동과 과장된 불안을 60초 만에 비공개로 분리하세요.",
    "kicker": "금전 불안 진정 · 현실 행동 트리아지",
    "heroTitle": "금전 스트레스·돈 걱정 현실 행동 트리아지",
    "heroLead": "고지서와 통장 잔고 생각에 밤잠을 설치거나 앱 열기조차 두려운가요? 통제 가능한 현실 행동과 과장된 불안을 60초 만에 비공개로 분리하세요.",
    "chip1": "5가지 금전 스트레스",
    "chip2": "1단계 현실 정리",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 현재 금전 불안 신호 점검 (1 = 낮음, 5 = 높음)",
    "step1Title": "지금 마음을 가장 무겁게 누르는 돈 걱정 패턴은 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 낮 시간에 10분만 투자해 확인할 구체적 금전 행동 1가지 (100% 로컬):",
    "ctaBtn": "내 금전 불안 진정 플랜 만들기",
    "resultBadge": "2단계 • 금전 불안 진정 및 실행 프로토콜",
    "noteTitle": "낮 시간에 실행할 10분 금전 행동 앵커",
    "meterLabel": "금전 평온·명료도 지수",
    "scriptTitle": "밤중 돈 걱정을 멈추는 현실 문장",
    "stepsTitle": "막연한 불안을 현실 통제감으로 바꾸는 3단계",
    "stickyTitle": "금전 걱정이 현재 스트레스 지수에 얼마나 영향을 주는지 확인해 볼까요?",
    "stickySub": "무료 60초 스트레스 체크로 전체 긴장도 점검하기",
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
    "title": "财务压力与金钱焦虑 60 秒行动分流 | DopaBrain",
    "heroTitle": "财务压力与金钱焦虑行动分流器",
    "heroLead": "躺着反复算账到睡不着，或一见账单提醒就条件反射不敢点开？在本地用 60 秒把失控灾难幻想与明天白天能做的 1 件可控小事切分开。",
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
    "metaDesc": "夜里醒着算账单，或因为害怕干脆不敢打开银行软件？60 秒本地拆分可控理财小步与失控灾难幻想。",
    "kicker": "缓解金钱焦虑 • 理性行动分流",
    "chip1": "5 大财务压力源",
    "chip2": "单步理性分流",
    "step1Badge": "第 1 步 • 评估此刻金钱焦虑信号（1 = 较低，5 = 较高）",
    "step1Title": "现在是哪种用钱焦虑模式最让你神经紧绷？",
    "step1Sub": "回答与数字记录 100% 仅保存在本地浏览器，绝不上传给任何人或机构。",
    "inputLabel": "选填：明天白天花 10 分钟就能确认或处理的 1 件具体财务小事（100% 本地）：",
    "ctaBtn": "生成我的财务情绪分流方案",
    "resultBadge": "第 2 步 • 你的财务担忧镇定协议",
    "noteTitle": "明天白天的 10 分钟落地动作锚点",
    "meterLabel": "财务平静与清晰度",
    "scriptTitle": "叫停深夜算账的现实隔离句",
    "stepsTitle": "用清晰掌控感替代财务恐慌的 3 个动作",
    "stickyTitle": "想测一测经济压力此刻对神经紧绷度有多大影响吗？",
    "stickySub": "打开免费 60 秒综合压力检测",
    "stickyBtn": "压力检测 →"
  },
  "ja": {
    "title": "お金のストレス・金銭不安 60秒行動トリアージ | DopaBrain",
    "heroTitle": "お金の不安・ストレス 60秒行動トリアージ",
    "heroLead": "布団の中で支払いの計算が止まらなかったり、残高を見るのが怖くて避けていませんか？コントロールできる昼の小さな一歩と夜の暴走不安を60秒で切り分けましょう。",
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
    "metaDesc": "請求書や残高を考えて眠れず銀行アプリを開くのさえ怖いですか？60秒で「今すぐできる昼間の具体的1ステップ」と深夜の破局思考を切り分けます。",
    "kicker": "金銭不安の緩和 • 現実行動トリアージ",
    "chip1": "5つの金銭ストレス",
    "chip2": "1ステップ冷静整理",
    "step1Badge": "STEP 1 • 現在のお金の不安サインを評価（1 = 低い、5 = 高い）",
    "step1Title": "今、心を最も重く圧迫しているお金の不安パターンはどれですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部サーバーには一切送信されません。",
    "inputLabel": "任意：明日の昼に10分だけ確認・処理する具体的アクション1つ（100% ローカル）：",
    "ctaBtn": "お金の不安整理プランを作成",
    "resultBadge": "STEP 2 • 金銭ストレス鎮静＆実行プロトコル",
    "noteTitle": "昼間に実行する10分お金アクション",
    "meterLabel": "金銭面の落ち着き・見通し指数",
    "scriptTitle": "深夜のお金計算を止める現実フレーズ",
    "stepsTitle": "漠然とした恐れをコントロール感に変える 3 ステップ",
    "stickyTitle": "お金の不安が今の神経疲労にどれほど影響しているか測りますか？",
    "stickySub": "無料60秒のストレスチェックで全体負担を確認",
    "stickyBtn": "ストレスチェック →"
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
    "title": "Triaje de Ansiedad Financiera y Pasos Prácticos | DopaBrain",
    "heroTitle": "Triaje de Estrés Financiero y Acción Tranquila",
    "heroLead": "¿Calculando gastos de madrugada o evitando mirar cuentas por angustia? Separa acciones controlables de miedos catastróficos en local en solo 60 segundos.",
    "metaDesc": "¿Despierto haciendo cuentas o evitando abrir la app del banco por miedo? Separa pasos económicos manejables de bucles catastróficos en local en 60 segundos.",
    "kicker": "ALIVIO DE ESTRÉS ECONÓMICO • TRIAJE DE ACCIÓN",
    "chip1": "5 Focos de Tensión",
    "chip2": "Triaje de 1 Paso",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TU TENSIÓN FINANCIERA ACTUAL (1 = BAJA, 5 = ALTA)",
    "step1Title": "¿Qué patrones de preocupación económica están generando más tensión hoy?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato financiero sale de aquí.",
    "inputLabel": "Opcional: Un paso práctico de 10 minutos que puedo hacer mañana con luz del día (100 % local):",
    "ctaBtn": "Crear mi Triaje de Calma Financiera",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CALMA ANTE PREOCUPACIÓN ECONÓMICA",
    "noteTitle": "Mi Acción Práctica de 10 Minutos de Día",
    "meterLabel": "Índice de Calma y Claridad Financiera",
    "scriptTitle": "Límite Nocturno Contra Preocupación de Dinero",
    "stepsTitle": "3 Pasos Concretos para Cambiar Angustia por Claridad",
    "stickyTitle": "¿Quieres medir cómo afecta el estrés económico a tu sistema nervioso?",
    "stickySub": "Haz después el Test gratuito de Estrés (60 segundos)",
    "stickyBtn": "Test Estrés →"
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
    "title": "Triagem de Estresse Financeiro e Ação Prática | DopaBrain",
    "heroTitle": "Triagem de Estresse Financeiro e Ação Tranquila",
    "heroLead": "Fazendo contas de madrugada ou adiando olhar faturas por aperto no peito? Separe passos controláveis de medos catastróficos localmente em 60 segundos.",
    "metaDesc": "Acordando no meio da noite fazendo contas ou evitando abrir o aplicativo do banco por medo? Separe passos práticos de espirais catastróficas localmente em 60 segundos.",
    "kicker": "ALÍVIO DE ANSIEDADE FINANCEIRA • TRIAGEM DE AÇÃO",
    "chip1": "5 Gatilhos Financeiros",
    "chip2": "Triagem de 1 Passo",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • MEÇA SEUS SINAIS DE ESTRESSE FINANCEIRO (1 = BAIXO, 5 = ALTO)",
    "step1Title": "Quais padrões de preocupação com dinheiro estão pesando mais agora?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nenhum dado financeiro é enviado.",
    "inputLabel": "Opcional: Uma tarefa objetiva de 10 minutos que farei à luz do dia amanhã (100 % local):",
    "ctaBtn": "Gerar Minha Triagem de Calma Financeira",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE CLAREZA E CALMA FINANCEIRA",
    "noteTitle": "Minha Ação Diurna de 10 Minutos",
    "meterLabel": "Índice de Calma e Clareza Financeira",
    "scriptTitle": "Limite Noturno Contra Ruminação de Dinheiro",
    "stepsTitle": "3 Passos Práticos para Trocar Pavor por Clareza",
    "stickyTitle": "Quer medir como o estresse financeiro afeta seu sistema nervoso?",
    "stickySub": "Faça grátis o Check-up de Estresse em 60 segundos",
    "stickyBtn": "Check Estresse →"
  },
  "de": {
    "title": "Finanzstress- & Geldsorgen-Triage (60 Sek.) | DopaBrain",
    "heroTitle": "Finanzstress- & Geldsorgen-Triage",
    "heroLead": "Du grübelst nachts über Kontostände oder meidest aus Angst Rechnungen und Apps? Trenne in 60 Sekunden lokal reale kleine Schritte von nächtlicher Panik.",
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
    "metaDesc": "Wachliegen über Rechnungen oder aus Angst keine Banking-App mehr öffnen? Trenne in 60 Sekunden machbare Tages-Schritte von nächtlichem Katastrophendenken.",
    "kicker": "FINANZSTRESS SENKEN • AKTIONS-TRIAGE",
    "chip1": "5 Geld-Stressoren",
    "chip2": "1-Schritt-Triage",
    "step1Badge": "SCHRITT 1 • GELDSTRESS-SIGNALE PRÜFEN (1 = NIEDRIG, 5 = HOCH)",
    "step1Title": "Welche Geldsorgen-Muster erzeugen gerade die größte innere Anspannung?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein konkreter 10-Minuten-Geldpunkt morgen bei Tageslicht (100 % lokal):",
    "ctaBtn": "Meinen Geld-Ruhe-Plan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN PROTOKOLL FÜR FINANZIELLE RUHE",
    "noteTitle": "Mein 10-Minuten-Tageslicht-Anker",
    "meterLabel": "Finanzielle Ruhe & Klarheit",
    "scriptTitle": "Begrenzungssatz gegen nächtliches Zahlenkreisen",
    "stepsTitle": "3 geerdete Schritte von Angst zu Klarheit",
    "stickyTitle": "Prüfen, wie sehr Geldsorgen dein Nervensystem belasten?",
    "stickySub": "Mache als Nächstes den kostenlosen 60-Sek-Stresscheck",
    "stickyBtn": "Stresscheck →"
  },
  "fr": {
    "title": "Triage Stress Financier & Clarté d’Action | DopaBrain",
    "heroTitle": "Triage Stress Financier & Action Calme",
    "heroLead": "Éveillé(e) à refaire vos comptes la nuit ou incapable d’ouvrir vos relevés par peur ? Séparez en 60 s en local les vrais gestes de jour de l’angoisse nocturne.",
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
    "metaDesc": "Compter vos factures la nuit ou fuir votre appli bancaire par angoisse ? Séparez en 60 secondes un geste concret de jour des spirales nocturnes catastrophistes.",
    "kicker": "APAISER L’ANXIÉTÉ FINANCIÈRE • TRIAGE",
    "chip1": "5 stress financiers",
    "chip2": "Tri calme 1 étape",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES SIGNAUX D’ANGOISSE FINANCIÈRE (1 = FAIBLE, 5 = FORT)",
    "step1Title": "Quels réflexes autour de l’argent pèsent le plus sur votre sérénité ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Un petit point administratif de 10 min à faire de jour (100 % local) :",
    "ctaBtn": "Créer mon triage calme financier",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE D’APAISEMENT FINANCIER",
    "noteTitle": "Mon action concrète de 10 min en journée",
    "meterLabel": "Indice de calme et clarté budgétaire",
    "scriptTitle": "Phrase-stop contre les comptes nocturnes",
    "stepsTitle": "3 gestes concrets pour remplacer l’angoisse par la clarté",
    "stickyTitle": "Mesurer l’impact de cette charge sur votre niveau de stress ?",
    "stickySub": "Passez le Test de Stress gratuit en 60 secondes",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "title": "Триаж финансовой тревоги и ясности | DopaBrain",
    "heroTitle": "Триаж финансовой тревоги и ясности",
    "heroLead": "Отделите реальный шаг по финансам от ночной паники за 60 секунд локально.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "फाइनेंशियल स्ट्रेस व मनी-वरी ट्रायेज | DopaBrain",
    "heroTitle": "फाइनेंशियल स्ट्रेस व मनी-वरी ट्रायेज",
    "heroLead": "रात की पैसे की चिंता को 60 सेकंड में दिन के एक ठोस कदम से अलग करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Triase Stres Finansial & Ketenangan | DopaBrain",
    "heroTitle": "Triase Stres Finansial & Ketenangan",
    "heroLead": "Pisahkan langkah keuangan nyata dari kepanikan larut malam secara privat dalam 60 detik.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Finansal Stres ve Para Kaygısı Triyajı | DopaBrain",
    "heroTitle": "Finansal Stres ve Para Kaygısı Triyajı",
    "heroLead": "Gece para kaygısını 60 saniyede kontrol edilebilir tek bir gündüz adımına ayırın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "account_avoidance",
    "en": "Ostrich Avoidance — Putting off opening banking apps, statements, or bills out of fear",
    "ko": "통장·명세서 회피 — 불안감 때문에 앱이나 고지서 확인을 계속 미룸",
    "zh": "鸵鸟式逃避 — 害怕面对结果，迟迟不敢打开网银、账单或信用卡软件",
    "ja": "ダチョウ回避 — 現実を見るのが怖くて銀行アプリや明細を開くのを先延ばしにする",
    "de": "Vogel-Strauß-Vermeidung — Banking-App, Kontostand oder Rechnungen aus Angst meiden",
    "fr": "Évitement de l’autruche — Repousser l’ouverture de l’appli bancaire ou des factures",
    "es": "Evitación tipo avestruz — Postergar abrir el banco, recibos o estados de cuenta por temor",
    "pt": "Evitação avestruz — Adiar abrir o aplicativo do banco, faturas ou extratos por medo"
  },
  {
    "id": "late_night_math",
    "en": "Midnight Mental Math — Re-running worst-case numbers in bed when nothing can be solved",
    "ko": "새벽 머릿속 계산 — 해결할 수 없는 밤중에 최악의 숫자를 반복 계산함",
    "zh": "深夜床上心算 — 半夜躺着在毫无办法解决的时刻反复推演最坏数字",
    "ja": "深夜の布団内計算 — 何も動けない真夜中に最悪の数字ばかり頭で計算し続ける",
    "de": "Mitternachts-Kopfrechnen — Im Bett Worst-Case-Zahlen wälzen, obwohl nichts lösbar ist",
    "fr": "Calculs de minuit — Ressasser les pires scénarios chiffrés au lit sans issue possible",
    "es": "Cuentas de medianoche — Repetir peores escenarios en la cama cuando nada se puede resolver",
    "pt": "Contas de madrugada — Ficar simulando piores cenários na cama quando nada se resolve ali"
  },
  {
    "id": "income_comparison",
    "en": "Social Wealth Comparison — Feeling behind peers after seeing lifestyle posts online",
    "ko": "타인 자산 비교 — 주변이나 SNS 소비를 보며 뒤처졌다는 압박감을 느낌",
    "zh": "同辈消费比较 — 刷完朋友圈或社交动态的精致生活就焦虑自己落后太多",
    "ja": "SNS・周囲との資産比較 — 他人の暮らしぶりを見て出遅れた焦りが膨らむ",
    "de": "Wohlstandsvergleich — Sich nach Social-Media-Einblicken abgehängt und gedrängt fühlen",
    "fr": "Comparaison sociale — Se sentir en retard après avoir vu le train de vie des autres",
    "es": "Comparación patrimonial — Sentirte atrás al ver estilos de vida ajenos en redes",
    "pt": "Comparação de renda — Sentir-se para trás ao ver padrões de vida alheios nas redes"
  },
  {
    "id": "impulse_relief",
    "en": "Stress-Spending Loop — Small convenience buys used to soothe exhaustion, followed by guilt",
    "ko": "스트레스 소비 루프 — 지친 마음을 달래려 소액 결제 후 다시 죄책감을 느낌",
    "zh": "情绪安慰消费 — 疲惫时靠买点小东西麻醉减压，付完钱又开始愧疚自责",
    "ja": "ストレス解消買いループ — 疲れを紛らわす小さな散財のあと強い罪悪感が来る",
    "de": "Frustkauf-Schleife — Kleine Käufe gegen Erschöpfung, gefolgt von schlechtem Gewissen",
    "fr": "Achats réconfort suivis de gêne — Petits achats pour calmer l’épuisement puis culpabilité",
    "es": "Gasto para aliviar estrés — Pequeñas compras impulsivas por cansancio seguidas de culpa",
    "pt": "Gasto para aliviar tensão — Comprinhas de conveniência por exaustão seguidas de culpa"
  },
  {
    "id": "unclear_numbers",
    "en": "Foggy Baseline — Not knowing exact monthly essentials vs. optional expenses",
    "ko": "흐릿한 고정비 기준 — 한 달 필수 지출과 선택 지출의 정확한 경계를 모름",
    "zh": "账目基准模糊 — 自己并不清楚每月刚性必需开支和可选开支的准确界线",
    "ja": "固定費ラインが曖昧 — 毎月の絶対必要な支出と選択的支出の正確な境界がぼやけている",
    "de": "Unklare Basisdaten — Feste Grundkosten vs. freiwillige Ausgaben nicht genau kennen",
    "fr": "Repères budgétaires flous — Ignorer l’écart exact entre besoins vitaux et extras",
    "es": "Base poco clara — No distinguir con exactitud tus gastos fijos esenciales de los opcionales",
    "pt": "Base nebulosa — Não saber exatamente quanto são seus essenciais mensais vs. opcionais"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Money-Stress Fog — Shrink the Problem to One Daylight Number",
      "D": "Behavioral finance research shows financial avoidance amplifies anxiety far more than knowing the exact number. You do not need a 5-year plan tonight—only one calm 10-minute daylight check-in.",
      "S": "\"No financial problem has ever been solved at midnight. Tomorrow at 10 AM I will spend 10 calm minutes on one concrete step.\"",
      "L": [
        "Write down ONLY your 4 bare-minimum monthly survival costs (housing, food, utilities, transport).",
        "Pick one small win for tomorrow morning (cancel one unused subscription or call one billing desk).",
        "Ban financial math after 9 PM—park any number on paper and close the notebook."
      ]
    },
    "ko": {
      "T": "금전 불안 안개 짙음 — 문제를 낮 시간의 숫자 1개로 축소하세요",
      "D": "행동재무 연구에 따르면 정확한 숫자를 마주하는 것보다 외면할 때 불안이 훨씬 커집니다. 오늘 밤 5년 계획을 세울 필요는 없습니다. 낮에 단 10분만 현실 숫자 1개를 확인하세요.",
      "S": "\"새벽 침대 위에서 해결된 돈 문제는 없어. 내일 낮 10시에 딱 10분만 차분하게 한 가지부터 확인할게.\"",
      "L": [
        "주거·식비·공과금·교통비 등 최소 생존 고정비 4가지만 종이에 적어보세요.",
        "내일 오전 10분 안에 끝낼 작은 승리 1개(안 쓰는 구독 해지 등)를 고르세요.",
        "밤 9시 이후에는 금전 계산을 금지하고 떠오른 생각은 메모장에만 적어 덮으세요."
      ]
    },
    "zh": {
      "T": "财务焦虑迷雾较浓 — 先把庞大问题缩成白天看的 1 个真实数字",
      "D": "行为金融学发现，“拒绝去面对具体数字”比看到不理想的真实余额更能成倍放大焦虑。今晚不需做出五年财务规划——只要留出明天白天安稳的 10 分钟核对一次即可。",
      "S": "“没有任何账务问题是在半夜床上想通的。明天上午 10 点，我会平心静气花 10 分钟处理这一个具体小动作。”",
      "L": [
        "只列 4 项最底线的月度生存成本（房租/住房、饮食、水电燃气、通勤）。",
        "挑 1 件明早 10 分钟就能拿下的小胜利（退订一个闲置会员或致电核实一笔账单）。",
        "晚上 9 点后严禁心算金钱数字——冒出念头一律只写上本子合起盖子。"
      ]
    },
    "ja": {
      "T": "お金の霧が濃い状態 — 問題を「昼に見る数字1つ」まで縮小しよう",
      "D": "行動ファイナンスでは、現実の数字を知ること以上に「見ないように避けること」が不安を増幅させると示されています。今夜5年計画は不要、明日の昼に10分だけ確認しましょう。",
      "S": "「真夜中のベッドの上で解決したお金の問題は一つもない。明日の朝10時に10分だけ落ち着いて最初の1歩を確認する。」",
      "L": [
        "家賃・食費・光熱費・交通費の「最低限の生存固定費4つ」だけを紙に書き出す。",
        "明日の朝10分で終わる小さな勝ち1つ（不要なサブスク1件解約など）を選ぶ。",
        "夜21時以降は頭での計算を禁止し、浮かんだ数字はメモ帳に書いて閉じる。"
      ]
    },
    "de": {
      "T": "Dichter Geldstress-Nebel — Problem auf eine Tageslicht-Zahl schrumpfen",
      "D": "Verhaltensökonomie zeigt: Wegsehen vergrößert Finanzangst stärker als die echte Zahl. Heute Nacht brauchst du keinen 5-Jahres-Plan – nur 10 ruhige Minuten bei Tageslicht.",
      "S": "„Kein Finanzproblem wurde je um Mitternacht im Bett gelöst. Morgen um 10 Uhr widme ich genau 10 ruhige Minuten einem konkreten Schritt.“",
      "L": [
        "Notiere NUR deine 4 minimalen Überlebenskosten pro Monat (Wohnen, Essen, Energie, Weg).",
        "Wähle einen Mini-Erfolg für morgen früh (1 ungenutztes Abo kündigen oder kurz anrufen).",
        "Verbanne Geld-Rechnen nach 21 Uhr – alles auf Papier parken und Heft schließen."
      ]
    },
    "fr": {
      "T": "Brouillard financier dense — Réduisez l’enjeu à un chiffre concret de jour",
      "D": "La finance comportementale montre que l’évitement amplifie l’angoisse bien plus que la réalité du solde. Pas besoin de plan sur 5 ans ce soir : juste 10 min posées demain de jour.",
      "S": "« Aucun souci d’argent ne s’est jamais réglé à minuit au lit. Demain à 10h, j’accorde 10 minutes calmes à un seul geste concret. »",
      "L": [
        "Notez UNIQUEMENT vos 4 coûts vitaux du mois (logement, alimentation, charges, transport).",
        "Choisissez une petite victoire pour demain matin (résilier un abonnement inutile, appeler un service).",
        "Bannissez les calculs après 21h : notez le chiffre sur papier et refermez le carnet."
      ]
    },
    "es": {
      "T": "Niebla alta por dinero — Reduce el problema a una cifra diurna clara",
      "D": "La economía conductual muestra que evitar los números dispara más ansiedad que conocer el dato exacto. No necesitas resolver 5 años esta noche — solo 10 minutos tranquilos de día.",
      "S": "«Ningún problema financiero se ha resuelto a medianoche. Mañana a las 10 AM dedicaré 10 minutos serenos a un paso concreto.»",
      "L": [
        "Anota SOLO tus 4 gastos esenciales mínimos al mes (vivienda, comida, servicios, transporte).",
        "Elige una victoria breve para mañana por la mañana (cancelar una suscripción sin uso o llamar a un proveedor).",
        "Prohíbe hacer cuentas después de las 9 PM — apunta la cifra en papel y cierra la libreta."
      ]
    },
    "pt": {
      "T": "Névoa alta com dinheiro — Encolha o problema para um número à luz do dia",
      "D": "Estudos de finanças comportamentais mostram que evitar números gera mais ansiedade do que saber o valor exato. Você não precisa de um plano de 5 anos à noite — só 10 minutos calmos de dia.",
      "S": "«Nenhum problema financeiro foi resolvido à meia-noite. Amanhã às 10h vou dedicar 10 minutos serenos a um passo prático.»",
      "L": [
        "Anote APENAS seus 4 custos mensais básicos de sobrevivência (moradia, comida, contas essenciais, transporte).",
        "Escolha uma pequena vitória para amanhã cedo (cancelar uma assinatura parada ou ligar para negociar).",
        "Proíba contas após as 21h — registre a dúvida no papel e feche o caderno."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Manageable Tension — Set a Weekly 15-Minute Money Date",
      "D": "You have solid awareness, yet sporadic worry leaks into daily focus. Giving money admin a fixed weekly container keeps it from hijacking every afternoon.",
      "S": "\"Money belongs in my Sunday 15-minute review, not in every spare moment of my week.\"",
      "L": [
        "Schedule a recurring 15-minute weekly \"money clarity\" slot with coffee or tea.",
        "Automate minimum bill alerts so memory load drops to zero.",
        "Replace one stress-scroll shopping app with a 24-hour wishlist pause rule."
      ]
    },
    "ko": {
      "T": "관리 가능한 긴장 — 주 1회 15분 머니 데이트로 불안을 격리하세요",
      "D": "현실 감각은 좋지만 수시로 떠오르는 걱정이 일상 집중력을 흐립니다. 주 1회 고정 점검 시간을 정하면 나머지 6일이 훨씬 가벼워집니다.",
      "S": "\"돈 계산은 일요일 15분 점검 시간에만 다루고, 평일 내내 머릿속에 띄워두지 않을게.\"",
      "L": [
        "차 한 잔과 함께 매주 15분 고정 금전 점검 루틴을 캘린더에 등록하세요.",
        "자동이체·납부 알림을 설정해 머릿속 기억 부담을 0으로 줄이세요.",
        "충동 구매 전 24시간 장바구니 보류 규칙을 적용해 죄책감 루프를 끊으세요."
      ]
    },
    "zh": {
      "T": "可控范围的紧绷 — 固定每周 15 分钟“财务约会”把焦虑隔离",
      "D": "你对实际状况把握清晰，只是零星冒出的担心总爱干扰日常工作专注。给账目固定一个每周专属窗口，其余六天都能轻松不少。",
      "S": "“管钱只需要待在我周日那 15 分钟对账时刻里，不准占据平时的每一刻。”",
      "L": [
        "选定每周日端杯茶/咖啡的 15 分钟固定做清晰盘点，写入日历循环。",
        "把基本账单设为自动扣款或提前提醒，把大脑记忆负担降至零。",
        "购物软件换上“加入心愿单冷静 24 小时”规则，替掉疲劳冲动下单。"
      ]
    },
    "ja": {
      "T": "管理できる範囲の緊張 — 週1回15分の「マネー点検タイム」で隔離しよう",
      "D": "現実感覚はしっかりしていますが、ふとしたお金の不安が日中の集中を削っています。週1回だけ確認枠を決めると残りの日がずっと軽くなります。",
      "S": "「お金の調整は日曜の15分チェック枠だけに任せて、平日の頭を乗っ取らせない。」",
      "L": [
        "お茶やコーヒーを飲みながら毎週15分の定期家計チェックをカレンダーに固定する。",
        "引き落としや支払い通知を自動化し、頭で覚えておく負担をゼロにする。",
        "疲れからくる衝動買いを防ぐため24時間カート保留ルールを導入する。"
      ]
    },
    "de": {
      "T": "Handhabbare Spannung — Wöchentliches 15-Minuten-Geld-Date festlegen",
      "D": "Du hast guten Überblick, nur verstreute Sorgen stören den Alltag. Ein festes Wochenfenster hält Finanzkram aus den restlichen Nachmittagen fern.",
      "S": "„Geldfragen gehören in meinen festen 15-Minuten-Sonntagstermin, nicht in jede freie Minute.“",
      "L": [
        "Lege einen festen 15-Min-Wochenslot bei Kaffee oder Tee für ruhige Übersicht fest.",
        "Automatisiere Rechnungs-Erinnerungen, damit dein Gedächtnis komplett frei bleibt.",
        "Ersetze Stress-Shopping durch eine feste 24-Stunden-Wunschlisten-Pause."
      ]
    },
    "fr": {
      "T": "Tension maîtrisable — Fixez un rendez-vous budget de 15 min par semaine",
      "D": "Vous gardez le sens des réalités mais des soucis diffus grignotent vos journées. Donner un créneau hebdomadaire fixe libère le reste de la semaine.",
      "S": "« L’argent a son créneau de 15 min le dimanche, pas le droit d’envahir chacun de mes après-midis. »",
      "L": [
        "Bloquez 15 min fixes chaque semaine avec café ou thé pour faire le point sereinement.",
        "Automatisez alertes et échéances pour libérer totalement votre charge mentale.",
        "Remplacez l’achat réflexe de fatigue par une règle d’attente de 24 heures."
      ]
    },
    "es": {
      "T": "Tensión manejable — Fija una cita semanal de 15 minutos con tus cuentas",
      "D": "Ya tienes conciencia de tus finanzas, pero preocupaciones sueltas invaden tu foco diario. Darles un horario fijo semanal evita que secuestren toda la semana.",
      "S": "«El dinero pertenece a mi revisión semanal de 15 minutos, no a cada rato libre de la semana.»",
      "L": [
        "Agenda una cita fija semanal de 15 minutos con café o té para revisar cuentas con calma.",
        "Automatiza alertas de vencimiento para descargar tu memoria.",
        "Sustituye una app de compras por estrés con la regla de esperar 24 horas en lista de deseos."
      ]
    },
    "pt": {
      "T": "Tensão administrável — Marque um encontro semanal de 15 min com suas finanças",
      "D": "Você tem boa noção financeira, mas preocupações soltas vazam para o foco do dia. Dar um horário fixo na semana impede que invadam todas as tardes.",
      "S": "«Assuntos de dinheiro pertencem à minha revisão de 15 minutos na semana, não a todo instante livre.»",
      "L": [
        "Reserve um bloco semanal recorrente de 15 minutos com café ou chá para olhar tudo em paz.",
        "Ative lembretes automáticos de contas para zerar o peso na memória.",
        "Troque um impulso de compra por cansaço pela regra de esperar 24 horas na lista de desejos."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Grounded Financial Calm — Keep Simple Systems Doing the Heavy Lifting",
      "D": "Your emotional relationship with money is steady and proactive. Maintain your lightweight routines and guard against lifestyle comparison noise.",
      "S": "\"My financial plan matches my real life, not someone else’s highlight reel.\"",
      "L": [
        "Keep your monthly essentials snapshot updated in 5 minutes once a month.",
        "Mute finance-comparison feeds that trigger unnecessary urgency.",
        "Acknowledge one tangible area where your steady habits already protected you."
      ]
    },
    "ko": {
      "T": "안정적인 금전 평온 — 단순한 시스템으로 지금의 명료함을 유지하세요",
      "D": "돈에 대한 정서적 거리와 현실 통제감이 건강하게 균형을 이루고 있습니다. 가벼운 점검 루틴을 유지하며 외부 비교 소음만 차단하세요.",
      "S": "\"나의 재정 리듬은 타인의 하이라이트가 아니라 내 실제 삶에 맞춰져 있어.\"",
      "L": [
        "월 1회 5분만 투자해 필수 고정비 스냅샷을 최신 상태로 유지하세요.",
        "불필요한 조급함을 유발하는 비교성 피드는 과감히 뮤트하세요.",
        "꾸준한 습관이 나를 지켜준 구체적인 성과 1가지를 스스로 인정해 주세요."
      ]
    },
    "zh": {
      "T": "踏实稳健的财务心态 — 让简单靠谱的系统自动运转",
      "D": "你和金钱之间保持着理性又主动的从容关系。继续坚持轻量盘点习惯，别被外界奢华展示杂音打乱节奏。",
      "S": "“我的收支安排贴合我自己的真实生活，不必去追别人的高光滤镜。”",
      "L": [
        "每月一次花 5 分钟更新固定必需支出简表即可。",
        "屏蔽容易激发无谓焦虑或攀比冲动的理财炫耀信息流。",
        "有意识肯定 1 处你稳健习惯已经替自己兜底保驾的具体收获。"
      ]
    },
    "ja": {
      "T": "落ち着いた金銭感覚 — シンプルな仕組みに安心して任せ続けよう",
      "D": "お金との距離感や現実的な見通しが安定して保てています。軽い点検習慣を保ちつつ、SNSの比較ノイズだけ遠ざけておきましょう。",
      "S": "「私の予算リズムは他人の見栄ではなく、私自身のリアルな暮らしに合っている。」",
      "L": [
        "月1回5分だけ必須固定費メモを最新にアップデートする習慣を続ける。",
        "不要な焦りを煽る比較系のSNS・ニュースフィードは思い切ってミュートする。",
        "これまでの堅実な習慣が自分を守ってくれた具体例を1つ認めてあげる。"
      ]
    },
    "de": {
      "T": "Geerdete Finanzruhe — Schlichte Systeme weiter für dich arbeiten lassen",
      "D": "Dein Umgang mit Geld ist ruhig und proaktiv. Pflege deine schlanken Routinen weiter und blende Vergleichsdruck von außen aus.",
      "S": "„Mein Finanzplan passt zu meinem echten Leben, nicht zum Highlight-Reel anderer.“",
      "L": [
        "Aktualisiere monatlich in 5 Minuten kurz deine Übersicht der Grundkosten.",
        "Schalte Vergleichs-Feeds stumm, die nur künstlichen Zeitdruck erzeugen.",
        "Würdige konkret einen Bereich, in dem deine ruhigen Gewohnheiten dich bereits schützen."
      ]
    },
    "fr": {
      "T": "Sérénité budgétaire solide — Laissez vos systèmes simples œuvrer",
      "D": "Votre rapport aux finances est posé et proactif. Gardez vos routines légères à l’abri du bruit de comparaison sociale.",
      "S": "« Mon plan financier correspond à ma vraie vie, pas aux apparences des autres. »",
      "L": [
        "Mettez à jour en 5 min une fois par mois votre aperçu de charges essentielles.",
        "Coupez les fils financiers anxiogènes qui nourrissent l’urgence artificielle.",
        "Reconnaissez un domaine concret où vos habitudes régulières vous protègent déjà."
      ]
    },
    "es": {
      "T": "Calma financiera firme — Deja que tus sistemas simples trabajen por ti",
      "D": "Tu relación emocional con el dinero es estable y proactiva. Mantén rutinas ligeras y cuídate del ruido comparativo.",
      "S": "«Mi plan financiero refleja mi vida real, no el escaparate ajeno.»",
      "L": [
        "Actualiza en 5 minutos una vez al mes el resumen de tus gastos esenciales.",
        "Silencia cuentas de redes que disparen comparaciones o urgencia innecesaria.",
        "Reconoce un área concreta donde tus hábitos constantes ya te dieron tranquilidad."
      ]
    },
    "pt": {
      "T": "Calma financeira consistente — Deixe sistemas simples fazerem o trabalho pesado",
      "D": "Sua relação emocional com dinheiro está firme e proativa. Mantenha rotinas leves e bloqueie o ruído de comparação.",
      "S": "«Meu plano financeiro combina com minha vida real, não com o palco editado de outra pessoa.»",
      "L": [
        "Atualize seu resumo mensal de essenciais em 5 minutos uma vez por mês.",
        "Silencie perfis financeiros que geram comparação ou urgência desnecessária.",
        "Reconheça uma área prática em que seus hábitos constantes já protegeram você."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_financial_worry_triage_v1";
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
      window.gtag('event', "financial_worry_triage_complete", {
        tool_slug: "financial-worry-action-triage",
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
      var shareUrl = "https://dopabrain.com/portal/tools/financial-worry-action-triage.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "financial-worry-action-triage",
        filename: "dopabrain-financial-worry-action-triage-card.png",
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
