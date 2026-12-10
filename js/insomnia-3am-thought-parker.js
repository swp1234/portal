/* 3 AM Middle-of-the-Night Awakening & Thought Parker
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "3 AM Middle-of-the-Night Awakening & Thought Parker | DopaBrain",
    "metaDesc": "Wide awake at 3 AM staring at the clock while tomorrow’s problems feel huge? Offload racing midnight thoughts locally and follow a calm CBT-I return-to-sleep reset.",
    "kicker": "MIDDLE-OF-THE-NIGHT WAKING • CBT-I CALM",
    "heroTitle": "3 AM Middle-of-the-Night Awakening & Thought Parker",
    "heroLead": "Wide awake at 3 AM staring at the clock while tomorrow’s problems feel huge? Offload racing midnight thoughts locally and follow a calm CBT-I return-to-sleep reset.",
    "chip1": "5 Awakening Triggers",
    "chip2": "CBT-I Re-Entry Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHAT IS KEEPING YOU AWAKE RIGHT NOW (1 = CALM, 5 = RACING)",
    "step1Title": "What happened right after you woke up in the middle of the night?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Park the #1 looping thought here so your brain can let it go until morning (100% local):",
    "ctaBtn": "Park Thought & Start Calm Reset",
    "resultBadge": "STEP 2 • YOUR 3 AM GENTLE RETURN-TO-SLEEP PLAN",
    "noteTitle": "Safely Parked Until Morning",
    "meterLabel": "Sleep-Reentry Calm Index",
    "scriptTitle": "No-Pressure Rest Permission Line",
    "stepsTitle": "3 CBT-I Moves for 3 AM Wakeups",
    "stickyTitle": "Want gentle brown noise or rain to quiet a 3 AM mind?",
    "stickySub": "Open the free White Noise Sound Mixer with sleep timer",
    "stickyBtn": "Sleep Sounds →",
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
    "title": "새벽 3시 깨어남·잡념 주차 및 재입면 프로토콜 | DopaBrain",
    "metaDesc": "새벽 3시에 눈이 떠져 시계만 보며 내일 걱정이 눈덩이처럼 커지나요? 떠오른 생각을 비공개로 주차하고 CBT-I 기반 재입면 안정 루틴으로 돌아가세요.",
    "kicker": "새벽 3시 각성 진정 · 생각 주차 프로토콜",
    "heroTitle": "새벽 3시 깨어남·잡념 주차 및 재입면 프로토콜",
    "heroLead": "새벽 3시에 눈이 떠져 시계만 보며 내일 걱정이 눈덩이처럼 커지나요? 떠오른 생각을 비공개로 주차하고 CBT-I 기반 재입면 안정 루틴으로 돌아가세요.",
    "chip1": "5가지 새벽 각성 요인",
    "chip2": "CBT-I 재입면 루틴",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 지금 새벽 각성을 유지시키는 요인 점검 (1 = 잔잔함, 5 = 심함)",
    "step1Title": "새벽에 눈을 뜬 직후 어떤 패턴이 잠을 더 달아나게 만들고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "아침까지 뇌가 붙잡지 않아도 되도록 가장 맴도는 생각 1줄을 여기에 주차하세요 (100% 로컬):",
    "ctaBtn": "생각 주차하고 재입면 안정 플랜 보기",
    "resultBadge": "2단계 • 새벽 3시 부드러운 재입면 프로토콜",
    "noteTitle": "아침까지 안전하게 주차된 생각",
    "meterLabel": "재입면 이완 지수",
    "scriptTitle": "억지로 자려 애쓰지 않는 이완 문장",
    "stepsTitle": "새벽 각성 시 뇌를 다시 재우는 CBT-I 3단계",
    "stickyTitle": "새벽 3시 잡념을 부드럽게 덮어줄 빗소리·브라운노이즈가 필요하신가요?",
    "stickySub": "무료 화이트노이즈 사운드 믹서 & 수면 타이머 바로 열기",
    "stickyBtn": "수면 사운드 →",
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
    "title": "凌晨 3 点惊醒与思绪暂存回睡指南 | DopaBrain",
    "heroTitle": "凌晨 3 点惊醒与思绪暂存站",
    "heroLead": "凌晨三点半忽然睁眼盯着钟表，越想睡着反而越清醒、越替明天发愁？把脑中绕圈的念头安全暂存在本地，配合 CBT-I 步骤轻松卸力回睡。",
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
    "metaDesc": "半夜三点骤醒盯着时钟，明天的问题在黑暗里无限放大？本地暂存飞转念头，并用温柔的 CBT-I 失眠认知原则重新稳稳入睡。",
    "kicker": "半夜骤醒安抚 • CBT-I 温柔回睡",
    "chip1": "5 大半夜清醒诱因",
    "chip2": "CBT-I 回睡方案",
    "step1Badge": "第 1 步 • 看看此刻是什么让你保持清醒（1 = 平稳，5 = 思绪狂奔）",
    "step1Title": "半夜醒来那一瞬间，紧接着发生了什么把睡意赶走了？",
    "step1Sub": "所有输入 100% 仅存储在你的浏览器本地——没有任何内容外传。",
    "inputLabel": "把反复缠绕你的那 1 个念头停放在这儿，好让大脑放心等天亮（100% 本地）：",
    "ctaBtn": "停放杂念并启动平静回睡",
    "resultBadge": "第 2 步 • 你的凌晨 3 点温柔回睡方案",
    "noteTitle": "已安稳停放至明天早晨",
    "meterLabel": "重新入睡平静度",
    "scriptTitle": "放弃逼迫自己入睡的自我宽慰句",
    "stepsTitle": "半夜醒来重归安眠的 3 个 CBT-I 核心动作",
    "stickyTitle": "需要柔和棕色白噪音或雨声覆盖凌晨 3 点的杂念吗？",
    "stickySub": "打开免费白噪音自然音效器（带定时关闭）",
    "stickyBtn": "助眠白噪音 →"
  },
  "ja": {
    "title": "午前3時の中途覚醒・思考パーキング＆再入眠 | DopaBrain",
    "heroTitle": "午前3時の中途覚醒＆思考パーキング",
    "heroLead": "深夜3時に目が冴えてしまい時計と明日の不安ばかり浮かびますか？脳内を回る思考をローカルに預け、CBT-Iの優しい手順で無理なく眠りへ戻りましょう。",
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
    "metaDesc": "夜中の3時に目が覚めて時計ばかり見ながら明日の不安が膨らみますか？浮かぶ思考をローカルに預け、CBT-Iベースの穏やかな再入眠へ戻ります。",
    "kicker": "深夜の途中覚醒ケア • CBT-I 安眠サポート",
    "chip1": "5つの覚醒要因",
    "chip2": "CBT-I 再入眠手順",
    "step1Badge": "STEP 1 • 今、目を冴えさせている要因をチェック（1 = 穏やか、5 = 過回転）",
    "step1Title": "夜中に目が覚めた直後、どんな反応が眠りを遠ざけていますか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "朝まで脳が握りしめなくて済むよう、一番浮かぶ考え1つをここに預けましょう（100% ローカル）：",
    "ctaBtn": "思考を預けて穏やかリセットへ",
    "resultBadge": "STEP 2 • 午前3時のやさしい再入眠プロトコル",
    "noteTitle": "朝まで安全に預けた思考メモ",
    "meterLabel": "再入眠リラックス指数",
    "scriptTitle": "無理に寝ようと焦らない休息許可フレーズ",
    "stepsTitle": "深夜覚醒から落ち着いて再び眠る CBT-I 3ステップ",
    "stickyTitle": "午前3時の静けさを守るブラウンノイズや雨音を使いますか？",
    "stickySub": "タイマー付きの無料ホワイトノイズミキサーを開く",
    "stickyBtn": "睡眠サウンド →"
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
    "title": "Despertar a las 3 AM y Aparcamiento Mental TCC-I | DopaBrain",
    "heroTitle": "Despertar a las 3 AM y Aparcamiento de Pensamientos",
    "heroLead": "¿Muy despierto a las 3 de la mañana calculando horas mientras los problemas crecen? Aparca el bucle mental en local y aplica un protocolo TCC-I suave para volver a dormir.",
    "metaDesc": "¿Despierto a las 3 AM mirando el reloj mientras todo parece enorme? Aparca pensamientos nocturnos en local y sigue un reinicio TCC-I para volver a dormir.",
    "kicker": "DESPERTAR NOCTURNO • CALMA TCC-I",
    "chip1": "5 Detonantes de 3 AM",
    "chip2": "Reingreso TCC-I",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • REVISA QUÉ TE MANTIENE DESPIERTO AHORA (1 = CALMA, 5 = ALERTA)",
    "step1Title": "¿Qué pasó justo después de despertarte en mitad de la noche?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Aparca aquí el pensamiento repetitivo #1 para soltarlo hasta la mañana (100 % local):",
    "ctaBtn": "Aparcar Pensamiento e Iniciar Calma",
    "resultBadge": "PASO 2 • TU PLAN SUAVE PARA VOLVER A DORMIR A LAS 3 AM",
    "noteTitle": "Aparcado a Salvo Hasta la Mañana",
    "meterLabel": "Índice de Calma para Volver a Dormir",
    "scriptTitle": "Permiso de Descanso Sin Presión",
    "stepsTitle": "3 Pasos TCC-I para Despertares de las 3 AM",
    "stickyTitle": "¿Quieres ruido marrón suave o lluvia para aquietar la madrugada?",
    "stickySub": "Abre gratis el Mezclador de Ruido Blanco con temporizador",
    "stickyBtn": "Sonidos →"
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
    "title": "Despertar às 3h da Manhã e Estacionamento Mental TCC-I | DopaBrain",
    "heroTitle": "Despertar às 3h da Manhã e Cofre de Pensamentos",
    "heroLead": "Bem acordado às 3h calculando horas enquanto qualquer problema parece enorme? Estacione o loop mental localmente e aplique um retorno calmo TCC-I ao sono.",
    "metaDesc": "Acordado às 3h encarando o relógio enquanto problemas parecem gigantes? Estacione pensamentos localmente e siga um reset calmo de TCC-I para voltar a dormir.",
    "kicker": "DESPERTAR DE MADRUGADA • CALMA TCC-I",
    "chip1": "5 Gatilhos das 3h",
    "chip2": "Retorno TCC-I",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • VEJA O QUE MANTÉM VOCÊ ACORDADO AGORA (1 = CALMO, 5 = LIGADO)",
    "step1Title": "O que aconteceu logo após acordar no meio da noite?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nenhum dado pessoal sai do aparelho.",
    "inputLabel": "Estacione aqui o pensamento repetitivo #1 até de manhã (100 % local):",
    "ctaBtn": "Estacionar Pensamento e Acalmar",
    "resultBadge": "PASSO 2 • SEU PLANO GENTIL PARA VOLTAR A DORMIR ÀS 3h",
    "noteTitle": "Guardado em Segurança Até de Manhã",
    "meterLabel": "Índice de Calma para Retorno ao Sono",
    "scriptTitle": "Frase de Permissão para Descansar Sem Pressão",
    "stepsTitle": "3 Movimentos TCC-I para Acordar às 3h",
    "stickyTitle": "Quer ruído marrom suave ou chuva para acalmar a madrugada?",
    "stickySub": "Abra grátis o Mixer de Ruído Branco com timer de sono",
    "stickyBtn": "Sons Sono →"
  },
  "de": {
    "title": "3-Uhr-Wachliegen & Gedanken-Parkplatz (CBT-I) | DopaBrain",
    "heroTitle": "3-Uhr-Wachliegen & Gedanken-Parkplatz",
    "heroLead": "Mitten in der Nacht hellwach und auf die Uhr schauend, während Probleme riesig erscheinen? Parke Nachtgedanken lokal und gleite mit sanften CBT-I-Schritten zurück.",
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
    "metaDesc": "Um 3 Uhr wach im Dunkeln auf den Wecker starren, während Sorgen riesig wirken? Parke kreisende Nachtgedanken lokal und finde per CBT-I sanft zurück in den Schlaf.",
    "kicker": "MITTERNACHTS-WACHLIEGEN • CBT-I RUHE",
    "chip1": "5 Wachhalte-Trigger",
    "chip2": "CBT-I Schlafplan",
    "step1Badge": "SCHRITT 1 • WAS HÄLT DICH GERADE WACH? (1 = RUHIG, 5 = RASEND)",
    "step1Title": "Was passierte direkt nach dem Aufwachen mitten in der Nacht?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Parke hier den einen kreisenden Gedanken bis zum Morgen (100 % lokal):",
    "ctaBtn": "Gedanken parken & sanften Reset starten",
    "resultBadge": "SCHRITT 2 • DEIN SANFTER 3-UHR-WIEDEREINSCHLAF-PLAN",
    "noteTitle": "Sicher geparkt bis morgen früh",
    "meterLabel": "Ruhe-Index zum Wiedereinschlafen",
    "scriptTitle": "Druckfreier Erlaubnissatz zum Ausruhen",
    "stepsTitle": "3 CBT-I-Schritte für ruhiges Wiedereinschlafen um 3 Uhr",
    "stickyTitle": "Sanftes Rauschen oder Regen gegen das nächtliche Grübeln?",
    "stickySub": "Öffne den kostenlosen White-Noise-Mixer mit Sleep-Timer",
    "stickyBtn": "Schlafklänge →"
  },
  "fr": {
    "title": "Réveil à 3h du Matin & Parking à Pensées CBT-I | DopaBrain",
    "heroTitle": "Réveil à 3h & Parking à Pensées TCC-I",
    "heroLead": "Grand ouvert les yeux à 3h du matin à fixer l’heure pendant que les soucis enflent ? Déposez votre pensée en boucle en local et revenez vers le sommeil sans forcer.",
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
    "metaDesc": "Réveillé(e) à 3h devant le réveil avec des soucis géants ? Déposez vos pensées nocturnes en local et appliquez les gestes doux de la TCC-I pour vous rendormir.",
    "kicker": "RÉVEIL NOCTURNE • CALME TCC-I",
    "chip1": "5 freins au rendormissement",
    "chip2": "Protocole TCC-I",
    "step1Badge": "ÉTAPE 1 • QU’EST-CE QUI VOUS MAINTIENT ÉVEILLÉ(E) ? (1 = CALME, 5 = AGITÉ)",
    "step1Title": "Que s’est-il passé juste après votre réveil en milieu de nuit ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est envoyé.",
    "inputLabel": "Garez ici la pensée #1 qui tourne en rond jusqu’au matin (100 % local) :",
    "ctaBtn": "Garer la pensée & apaiser la nuit",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE RENDORMISSEMENT À 3H",
    "noteTitle": "Garé en sûreté jusqu’au matin",
    "meterLabel": "Indice de calme nocturne",
    "scriptTitle": "Phrase d’autorisation sans pression de dormir",
    "stepsTitle": "3 gestes TCC-I face aux réveils de 3h du matin",
    "stickyTitle": "Besoin de pluie douce ou bruit brun pour apaiser l’esprit ?",
    "stickySub": "Ouvrir le Mixeur Bruit Blanc gratuit avec minuteur nuit",
    "stickyBtn": "Sons sommeil →"
  },
  "ru": {
    "title": "Пробуждение в 3 ночи и парковка мыслей | DopaBrain",
    "heroTitle": "Пробуждение в 3 ночи и парковка мыслей",
    "heroLead": "Отложите ночные тревожные мысли локально и мягко вернитесь ко сну по CBT-I.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "रात 3 बजे जागना व थॉट पार्कर (CBT-I) | DopaBrain",
    "heroTitle": "रात 3 बजे जागना व थॉट पार्कर (CBT-I)",
    "heroLead": "आधी रात के दौड़ते विचारों को स्थानीय रूप से पार्क करें और शांत होकर दोबारा सोएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Terbangun Jam 3 Pagi & Parkir Pikiran | DopaBrain",
    "heroTitle": "Reset Terbangun Jam 3 Pagi & Parkir Pikiran",
    "heroLead": "Parkir pikiran gelisah tengah malam secara lokal dan kembali tidur dengan teknik CBT-I.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Gece 3 Uyanması ve Düşünce Parkı | DopaBrain",
    "heroTitle": "Gece 3 Uyanması ve Düşünce Parkı",
    "heroLead": "Gece yarışan düşünceleri yerel olarak park edin ve sakin CBT-I adımlarıyla uykuya dönün.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "clock_math",
    "en": "Clock-Watching Math — Calculating exact hours left until your alarm rings",
    "ko": "시계 역산 습관 — 알람까지 몇 시간 남았는지 시계를 계속 확인하며 계산함",
    "zh": "盯钟表倒计时 — 一看表就忍不住算离闹钟响还剩几小时几分钟",
    "ja": "時計の逆算チェック — アラームまであと何時間眠れるか何度も時計を見る",
    "de": "Uhrzeit-Kopfrechnen — Berechnen, wie viele Stunden exakt bis zum Wecker bleiben",
    "fr": "Calcul face au réveil — Compter combien d’heures exactes il reste avant l’alarme",
    "es": "Cuentas con el reloj — Calcular cuántas horas exactas faltan para la alarma",
    "pt": "Contas no relógio — Calcular quantas horas exatas faltam para o despertador"
  },
  {
    "id": "phone_glow",
    "en": "Phone Check Reflex — Grabbing your bright phone screen to scroll or check messages",
    "ko": "스마트폰 확인 반사 — 습관처럼 밝은 화면을 켜서 알림이나 피드를 확인함",
    "zh": "抓手机开亮屏 — 下意识伸手亮屏刷通知或资讯打断褪黑素",
    "ja": "スマホの眩しい光 — 無意識に明るい画面をつけて通知やSNSを見てしまう",
    "de": "Handy-Lichtreflex — Im Dunkeln zum grellen Smartphone greifen",
    "fr": "Réflexe écran lumineux — Attraper le téléphone vif pour vérifier messages ou actus",
    "es": "Reflejo de mirar el móvil — Agarrar la pantalla brillante para ver redes o mensajes",
    "pt": "Reflexo do celular — Pegar a tela brilhante para rolar feed ou checar mensagens"
  },
  {
    "id": "problem_solving",
    "en": "3 AM Problem Solving — Trying to rehearse conversations or fix tomorrow’s stress in bed",
    "ko": "새벽 문제 해결 모드 — 침대 위에서 내일 할 일이나 대화를 미리 시뮬레이션함",
    "zh": "凌晨三点解难题 — 躺在被窝里提前排练明天谈判或解决生活烦事",
    "ja": "午前3時の問題解決モード — 布団の中で明日の対話や悩みをシミュレーションする",
    "de": "3-Uhr-Problemlösung — Im Bett Gespräche proben oder morgigen Stress lösen wollen",
    "fr": "Résolution à 3h du matin — Répéter des discussions ou régler demain au fond du lit",
    "es": "Resolver problemas a las 3 AM — Ensayar charlas o solucionar el día desde la cama",
    "pt": "Resolver problemas às 3h — Ensaiar conversas difíceis ou resolver amanhã na cama"
  },
  {
    "id": "sleep_effort",
    "en": "Forcing Sleep — Getting frustrated and ordering yourself to fall asleep right now",
    "ko": "억지 수면 압박 — 빨리 자야 한다는 초조함에 오히려 심장이 더 빨라짐",
    "zh": "强迫自己秒睡 — 因为睡不着而烦躁命令自己“必须马上睡着”",
    "ja": "無理やり寝ようとする焦り — 眠れない苛立ちから「今すぐ寝ろ」と自分に圧をかける",
    "de": "Schlaf erzwingen — Ungeduldig werden und sich befehlen, sofort einzuschlafen",
    "fr": "Forcer le sommeil — S’énerver contre soi-même en exigeant de dormir tout de suite",
    "es": "Forzar el sueño — Frustrarte y ordenarte dormir ya mismo",
    "pt": "Forçar o sono — Ficar irritado e exigir que seu corpo durma imediatamente"
  },
  {
    "id": "body_heat",
    "en": "Restless Body Tension — Clenched jaw, warm room, or tossing and turning in place",
    "ko": "신체 긴장·열감 — 턱에 힘이 들어가고 몸이 더워져 계속 뒤척임",
    "zh": "身体发燥紧绷 — 咬牙切齿、被窝燥热或不停翻来覆去辗转",
    "ja": "体の火照り・こわばり — 噛みしめや寝苦しい暑さで何度も寝返りを打つ",
    "de": "Unruhe & Körperhitze — Fester Kiefer, zu warmes Bett oder ständiges Hin- und Herwälzen",
    "fr": "Tension & chaleur corporelle — Mâchoire serrée, chaleur excessive ou retournements",
    "es": "Tensión física e inquietud — Mandíbula apretada, calor o dar vueltas sin parar",
    "pt": "Agitação corporal — Maxilar travado, calor no quarto ou se virar sem parar"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Alertness Spike — Step Out of the Struggle (CBT-I 20-Min Rule)",
      "D": "Brief middle-of-the-night awakenings are biologically normal between 90-minute sleep cycles. Fighting to sleep triggers adrenaline; shifting to calm rest lets sleep pressure return naturally.",
      "S": "\"Quiet horizontal rest still restores my body. I do not have to force sleep—my brain knows how to drift back when I stop watching the clock.\"",
      "L": [
        "Turn your clock face away and place your phone face-down across the room.",
        "Try cognitive shuffling: mentally picture random neutral objects (apple, bridge, cloud, lantern) for 2 minutes.",
        "If still wide awake after ~20 minutes, sit in dim light with a dull paper book until your eyelids feel heavy."
      ]
    },
    "ko": {
      "T": "각성도 급상승 — 침대 위 씨름을 멈추고 CBT-I 20분 규칙을 쓰세요",
      "D": "90분 수면 주기 사이의 짧은 각성은 자연스러운 생리 현상입니다. 억지로 자려 애쓸수록 아드레날린이 나오므로, \"휴식만 해도 충분하다\"로 전환하면 잠이 다시 찾아옵니다.",
      "S": "\"눈을 감고 고요히 누워 쉬는 것만으로도 몸은 회복돼. 시계를 보지 않고 힘을 빼면 잠은 알아서 돌아와.\"",
      "L": [
        "시계 화면을 돌려놓고 스마트폰은 손이 닿지 않는 곳에 엎어 두세요.",
        "인지 셔플링: 관련 없는 평범한 단어(사과·다리·구름·우산)를 2분간 천천히 떠올려 보세요.",
        "20분 이상 말똥말똥하면 어두운 조명 아래 앉아 지루한 종이책을 읽다 졸릴 때 다시 누우세요."
      ]
    },
    "zh": {
      "T": "警觉度飙升 — 停止和失眠硬碰硬（CBT-I 20 分钟原则）",
      "D": "在 90 分钟睡眠周期的衔接处短暂醒来本是完全正常的生理现象。拼命强逼自己睡觉只会诱发肾上腺素飙升；把目标改为“闭眼平躺安心休息就够”，自然睡意反而回来。",
      "S": "“静静平躺闭目养神同样能恢复身体。我不必强迫入睡——只要不看表、松开紧绷，大脑自己知道怎样滑回睡眠。”",
      "L": [
        "立刻把闹钟朝别处转过去，手机扣放于床边够不着之处。",
        "用 2 分钟做“认知洗牌法”：脑中慢慢随机想象中性无害事物（苹果、木桥、云朵、灯笼）。",
        "若 20 分钟左右仍清醒精神，起身到微光下看几页平淡纸质书直到眼皮发沉再回床。"
      ]
    },
    "ja": {
      "T": "覚醒度の急上昇 — 布団での格闘を止めよう（CBT-I 20分ルール）",
      "D": "90分ごとの睡眠サイクルの切れ目で短く目が覚めるのはごく自然な生理現象です。寝ようと力むほどアドレナリンが出るため「ただ横になって体を休めるだけで十分」と切り替えると眠気が戻ります。",
      "S": "「静かに横になっているだけでも身体はしっかり回復している。時計を見ずに力を抜けば、眠りは自然と戻ってくる。」",
      "L": [
        "時計の文字盤を見えない向きにし、スマホは手の届かない場所に伏せて置く。",
        "2分間の認知シャッフル：脈絡のない穏やかな映像（りんご・橋・雲・灯り）を順番に浮かべる。",
        "20分ほど経っても目が冴えている場合は、薄暗い部屋で退屈な紙の本を眠くなるまで読む。"
      ]
    },
    "de": {
      "T": "Wach-Spitze — Kampf im Bett beenden (CBT-I 20-Minuten-Regel)",
      "D": "Kurzes Erwachen zwischen 90-Minuten-Schlafzyklen ist biologisch völlig normal. Schlaf erzwingen weckt mit Adrenalin; ruhiges Ausruhen lässt den Schlafdruck von selbst zurückkehren.",
      "S": "„Ruhiges Liegen regeneriert meinen Körper bereits. Ich muss Schlaf nicht erzwingen – ohne Uhrblick findet mein Gehirn zurück.“",
      "L": [
        "Drehe den Wecker weg und lege das Handy mit Display nach unten außer Reichweite.",
        "Probiere 2 Minuten „Cognitive Shuffling“: Bunte, zusammenhanglose Dinge (Apfel, Brücke, Wolke, Laterne) vorstellen.",
        "Bist du nach ca. 20 Minuten noch hellwach, lies bei gedimmtem Licht ein ruhiges Buch bis zur Bettschwere."
      ]
    },
    "fr": {
      "T": "Pic d’éveil — Sortez de la lutte au lit (règle TCC-I des 20 minutes)",
      "D": "Se réveiller brièvement entre cycles de 90 min est biologiquement normal. Forcer le sommeil déclenche l’adrénaline ; passer au repos calme sans pression laisse revenir le sommeil.",
      "S": "« Le simple repos allongé au calme régénère déjà mon corps. Je n’ai pas à forcer : sans regarder l’heure, le sommeil revient seul. »",
      "L": [
        "Détournez le réveil et posez le téléphone face cachée hors de portée.",
        "Faites 2 min de brassage cognitif : visualisez des objets neutres aléatoires (pomme, pont, nuage, lanterne).",
        "Si vous restez bien réveillé(e) après ~20 min, lisez quelques pages tranquilles à la lumière douce."
      ]
    },
    "es": {
      "T": "Pico de alerta — Sal de la lucha (Regla TCC-I de los 20 minutos)",
      "D": "Despertar breve entre ciclos de 90 minutos es biológicamente normal. Pelear por dormir dispara adrenalina; pasar a reposo sereno deja regresar la presión de sueño.",
      "S": "«El descanso tranquilo horizontal igual repara mi cuerpo. No tengo que forzar el sueño; vuelve solo cuando suelto el reloj.»",
      "L": [
        "Voltea el reloj fuera de tu vista y deja el teléfono boca abajo al otro lado del cuarto.",
        "Haz barajado cognitivo: visualiza objetos neutros al azar (manzana, puente, nube, farol) durante 2 minutos.",
        "Si sigues despierto tras ~20 minutos, siéntate con luz muy tenue y un libro tranquilo hasta sentir párpados pesados."
      ]
    },
    "pt": {
      "T": "Pico de alerta — Saia da luta (Regra TCC-I dos 20 minutos)",
      "D": "Despertares breves entre ciclos de 90 minutos são biologicamente normais. Brigar para dormir libera adrenalina; aceitar repouso tranquilo traz a sonolência de volta.",
      "S": "«O repouso silencioso deitado também restaura meu corpo. Não preciso forçar o sono — o cérebro volta quando paro de vigiar o relógio.»",
      "L": [
        "Vire o relógio para longe e deixe o celular virado para baixo do outro lado do quarto.",
        "Experimente embaralhamento cognitivo: imagine objetos neutros aleatórios (maçã, ponte, nuvem, lanterna) por 2 min.",
        "Se continuar bem acordado após ~20 minutos, sente-se em luz bem baixa com leitura calma até pesar as pálpebras."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Light Wakefulness — Park the Thought & Cool Down Your Nervous System",
      "D": "Your sleep pressure is still close. Dropping cognitive problem-solving and lengthening your exhale usually brings sleep back within 10–15 minutes.",
      "S": "\"This thought is safely written down for 9 AM. Right now my only job is soft breathing.\"",
      "L": [
        "Unclench your jaw, drop your shoulders, and exhale 2 counts longer than you inhale for 6 breaths.",
        "Stick one foot slightly outside the blanket to let core temperature dip gently.",
        "Keep your eyes softly closed without checking the time again."
      ]
    },
    "ko": {
      "T": "가벼운 새벽 각성 — 생각을 주차하고 호흡과 체온을 살짝 낮추세요",
      "D": "아직 수면 압력이 충분히 남아 있습니다. 머릿속 계산을 멈추고 날숨만 길게 늘려도 10~15분 안에 다시 잠들 수 있습니다.",
      "S": "\"이 생각은 아침 9시용으로 안전하게 적어 두었어. 지금 내가 할 일은 부드럽게 숨 내쉬기뿐이야.\"",
      "L": [
        "턱 힘과 어깨를 툭 풀고 들이마시는 숨보다 내쉬는 숨을 2박자 길게 6회 쉬세요.",
        "이불 밖으로 발 하나를 살짝 내어 심부 체온을 부드럽게 낮춰 주세요.",
        "시간을 다시 확인하지 말고 눈꺼풀에 힘을 뺀 채 편안히 머무세요."
      ]
    },
    "zh": {
      "T": "轻度夜醒清醒 — 停好念头，顺便降一降呼吸与体温",
      "D": "你的困意其实离得很近。停止在被窝里“想办法解决”，并把呼气拉长一点，通常 10～15 分钟内就会重回睡乡。",
      "S": "“这个念头已经稳稳记给明早九点了。此刻我唯一的工作就是柔柔地呼气。”",
      "L": [
        "松开咬紧的牙关、垂下双肩，连续 6 口气把呼气比吸气多拉长两拍。",
        "试着把一只脚稍微伸出被子外，帮助核心体温微微下降助眠。",
        "轻轻合上眼帘休息，不要再点亮看表。"
      ]
    },
    "ja": {
      "T": "軽度の中途覚醒 — 思考を預け、呼吸と深部体温を少し下げよう",
      "D": "眠気はまだすぐ近くにあります。頭での解決モードを手放して吐く息を長くすると、多くの場合10〜15分で再び眠れます。",
      "S": "「この考えは朝9時のためにしっかり書き留めた。今やることは柔らかく息を吐くだけ。」",
      "L": [
        "奥歯の噛みしめと肩をゆるめ、吸う息より2拍長く吐く呼吸を6回行う。",
        "布団の外へ片足先を少しだけ出して体の熱をほんのり逃がす。",
        "時刻を再確認せず、まぶたの力を抜いて静かに横たわる。"
      ]
    },
    "de": {
      "T": "Leichtes Aufwachen — Gedanken parken & Nervensystem leicht abkühlen",
      "D": "Dein Schlafdruck ist noch ganz nah. Wenn du das Grübeln abstellst und länger ausatmest, kehrt der Schlaf oft binnen 10–15 Minuten zurück.",
      "S": "„Dieser Gedanke ist sicher bis 9 Uhr geparkt. Gerade ist weiches Ausatmen meine einzige Aufgabe.“",
      "L": [
        "Löse Kiefer und Schultern und atme 6 Atemzüge lang je 2 Zählzeiten länger aus als ein.",
        "Strecke einen Fuß leicht unter der Decke hervor, um sanft abzukühlen.",
        "Halte die Augen locker geschlossen, ohne noch einmal nach der Uhrzeit zu schauen."
      ]
    },
    "fr": {
      "T": "Éveil léger — Garez la pensée et rafraîchissez doucement le corps",
      "D": "La pression de sommeil reste toute proche. Couper la résolution mentale et allonger l’expiration ramène généralement le sommeil en 10 à 15 minutes.",
      "S": "« Cette idée est notée pour 9h demain. Là tout de suite, mon seul rôle est d’expirer doucement. »",
      "L": [
        "Desserrez mâchoire et épaules puis expirez 2 temps plus long que l’inspiration sur 6 cycles.",
        "Sortez légèrement un pied de la couette pour faire baisser doucement la température.",
        "Gardez les paupières souples et fermées sans revérifier l’heure."
      ]
    },
    "es": {
      "T": "Despertar ligero — Aparca la idea y enfría tu sistema nervioso",
      "D": "Tu sueño sigue cerca. Soltar el análisis y alargar la exhalación suele devolverte al descanso en 10–15 minutos.",
      "S": "«Esta idea ya quedó anotada para las 9 AM. Ahora mi único trabajo es respirar suave.»",
      "L": [
        "Relaja mandíbula y hombros y exhala 2 tiempos más largo de lo que inhalas por 6 respiraciones.",
        "Saca un pie ligeramente de la manta para bajar suavemente la temperatura central.",
        "Mantén ojos cerrados con suavidad sin volver a mirar la hora."
      ]
    },
    "pt": {
      "T": "Vigília leve — Estacione o pensamento e esfrie o sistema nervoso",
      "D": "Sua pressão de sono ainda está perto. Largar a tentativa de resolver coisas e alongar a expiração costuma trazer o sono em 10–15 minutos.",
      "S": "«Esse pensamento está salvo para as 9h. Agora meu único trabalho é respirar devagar.»",
      "L": [
        "Solte o maxilar, abaixe os ombros e solte o ar 2 tempos mais longo que a inspiração por 6 ciclos.",
        "Deixe um pé levemente fora do cobertor para ajudar o corpo a esfriar.",
        "Mantenha os olhos suavemente fechados sem conferir a hora de novo."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Calm Night Transition — Let Natural Drowsiness Carry You Back",
      "D": "You caught the awakening early before stress escalated. Put the screen away now and enjoy calm, pressure-free rest.",
      "S": "\"Waking briefly between sleep cycles is normal; I drift back easily.\"",
      "L": [
        "Lock your screen right now to preserve melatonin.",
        "Let your breathing find its slow, automatic rhythm.",
        "Picture a calm, familiar place with zero agenda until morning."
      ]
    },
    "ko": {
      "T": "안정적인 새벽 이완 — 자연스러운 졸림에 몸을 맡기세요",
      "D": "불안이 커지기 전에 아주 잘 멈추셨습니다. 지금 화면을 끄고 부담 없는 고요한 휴식으로 돌아가세요.",
      "S": "\"수면 주기 사이 잠깐 깨는 건 자연스러운 일이야. 편안하게 다시 잠들 수 있어.\"",
      "L": [
        "멜라토닌 분비를 지키기 위해 지금 바로 화면을 잠그세요.",
        "호흡을 조절하려 하지 말고 저절로 느려지는 리듬에 맡기세요.",
        "아침까지 아무 계획 없는 평온한 장면을 떠올리며 쉬세요."
      ]
    },
    "zh": {
      "T": "平和的夜间过渡 — 顺着自然涌回的睡意重新睡着",
      "D": "你在焦虑起势前就及时叫停得非常漂亮。现在就熄灭屏幕，安然回到无压休息里吧。",
      "S": "“睡眠周期之间偶尔短暂转醒非常正常；我能舒舒服服再次入梦。”",
      "L": [
        "马上锁屏关光，保护褪黑素持续分泌。",
        "不必刻意数呼吸，任由呼吸自行慢慢变缓。",
        "脑海中留一幅熟悉安宁、天亮前没有任何任务的画面。"
      ]
    },
    "ja": {
      "T": "落ち着いた夜の切り替え — 自然な眠気に身を預けて戻ろう",
      "D": "不安が大きくなる前にとても上手に止められました。今すぐ画面を閉じてプレッシャーのない休息に戻りましょう。",
      "S": "「睡眠の切れ目で一時的に目が覚めるのは自然なこと。無理なくまた眠りに戻れる。」",
      "L": [
        "メラトニンを守るため今すぐスマホの画面を閉じる。",
        "呼吸をコントロールしようとせず、自然にゆっくりになるリズムに任せる。",
        "朝まで何の予定もない安心できる風景を思い浮かべて休む。"
      ]
    },
    "de": {
      "T": "Ruhiger Nachtübergang — Von natürlicher Müdigkeit zurücktragen lassen",
      "D": "Du hast das Wachwerden abgefangen, bevor Stress entstand. Sperre jetzt das Display und gleite druckfrei zurück.",
      "S": "„Kurzes Aufwachen zwischen Schlafzyklen ist normal – ich drifte ganz leicht zurück.“",
      "L": [
        "Sperre sofort den Bildschirm, um dein Melatonin zu schützen.",
        "Lasse deinen Atem von selbst in seinen ruhigen Takt finden.",
        "Denke an einen vertrauten, ruhigen Ort ganz ohne To-dos bis zum Morgen."
      ]
    },
    "fr": {
      "T": "Transition nocturne calme — Laissez l’assoupissement vous reprendre",
      "D": "Vous avez stoppé l’éveil avant que l’anxiété ne monte. Verrouillez vite l’écran et savourez un repos sans attente.",
      "S": "« Se réveiller brièvement entre deux cycles est normal ; je glisse doucement à nouveau. »",
      "L": [
        "Éteignez votre écran tout de suite pour préserver votre mélatonine.",
        "Laissez votre respiration trouver d’elle-même son rythme lent.",
        "Évoquez un lieu calme familier sans rien à prévoir jusqu’au matin."
      ]
    },
    "es": {
      "T": "Transición nocturna tranquila — Deja que la somnolencia te lleve",
      "D": "Frenaste el despertar a tiempo antes de que creciera la tensión. Apaga la pantalla ya y disfruta un descanso sin presión.",
      "S": "«Despertar brevemente entre ciclos es normal; vuelvo a dormir con facilidad.»",
      "L": [
        "Bloquea la pantalla ahora mismo para cuidar la melatonina.",
        "Deja que tu respiración siga su ritmo lento y automático.",
        "Imagina un lugar sereno y conocido sin nada que hacer hasta el amanecer."
      ]
    },
    "pt": {
      "T": "Transição tranquila na madrugada — Deixe a sonolência levar você",
      "D": "Você percebeu o despertar cedo antes do estresse subir. Feche a tela agora e aproveite o descanso sem cobrança.",
      "S": "«Acordar brevemente entre ciclos é natural; volto a adormecer com facilidade.»",
      "L": [
        "Bloqueie a tela imediatamente para preservar sua melatonina.",
        "Deixe a respiração encontrar seu ritmo lento e automático.",
        "Visualize um lugar calmo e familiar sem nenhuma tarefa até o amanhecer."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_insomnia_3am_v1";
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
      window.gtag('event', "insomnia_3am_complete", {
        tool_slug: "insomnia-3am-thought-parker",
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
      var shareUrl = "https://dopabrain.com/portal/tools/insomnia-3am-thought-parker.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "insomnia-3am-thought-parker",
        filename: "dopabrain-insomnia-3am-thought-parker-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#38bdf8",
        accent2: "#6366f1"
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
