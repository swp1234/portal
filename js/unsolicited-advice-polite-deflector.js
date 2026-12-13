/* Unsolicited Advice Polite Deflector & Boundary Scripts
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Unsolicited Advice Polite Deflector & Boundary Scripts | DopaBrain",
    "metaDesc": "Tired of relatives, coworkers, or acquaintances lecturing you on marriage, career, parenting, or health when you never asked? Copy calm, non-defensive pivot lines locally.",
    "kicker": "CALM BOUNDARIES • UNSOLICITED LIFE ADVICE POLITE DEFLECTOR",
    "heroTitle": "Unsolicited Advice Polite Deflector & Boundary Scripts",
    "heroLead": "Tired of relatives, coworkers, or acquaintances lecturing you on marriage, career, parenting, or health when you never asked? Copy calm, non-defensive pivot lines locally.",
    "chip1": "5 Advice Traps",
    "chip2": "Graceful Pivot Lines",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT WHAT TRIGGERS YOU IN UNSOLICITED ADVICE (1 = EASY, 5 = DRAINING)",
    "step1Title": "Which kind of unsolicited \"helpful\" lecturing wears you down most?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The recurring topic people keep lecturing you about (100% local):",
    "ctaBtn": "Build My Graceful Deflector Lines",
    "resultBadge": "STEP 2 • YOUR ZERO-DEBATE PIVOT PROTOCOL",
    "noteTitle": "Protected Life Topic",
    "meterLabel": "Conversational Peace",
    "scriptTitle": "Warm, Unhookable Deflector + Topic Pivot (Copy)",
    "stepsTitle": "3 Moves That End Unsolicited Lectures in 10 Seconds",
    "stickyTitle": "Do intrusive comments leave your nervous system buzzing for hours?",
    "stickySub": "Take the free 2-Min HSP Sensitivity Check",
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
    "title": "원치 않는 훈수·인생 조언(\"너를 위해서 하는 말인데\") 우아하게 넘기는 답변 키트 | DopaBrain",
    "metaDesc": "물어보지도 않았는데 결혼·이직·육아·건강에 대해 \"다 너 잘되라고 하는 말이야\"라며 훈수 두는 대화에 지치셨나요? 싸우지 않고 우아하게 화제를 돌리는 1줄 방어 멘트를 준비하세요.",
    "kicker": "대화 경계선 · 원치 않는 훈수·오지랖 조언 우아하게 흘려보내는 답변 키트",
    "heroTitle": "원치 않는 훈수·인생 조언(\"너를 위해서 하는 말인데\") 우아하게 넘기는 답변 키트",
    "heroLead": "물어보지도 않았는데 결혼·이직·육아·건강에 대해 \"다 너 잘되라고 하는 말이야\"라며 훈수 두는 대화에 지치셨나요? 싸우지 않고 우아하게 화제를 돌리는 1줄 방어 멘트를 준비하세요.",
    "chip1": "5가지 훈수 패턴",
    "chip2": "우아한 화제 전환",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 원치 않는 조언·훈수 피로 점검 (1 = 무던함, 5 = 매우 지침)",
    "step1Title": "가장 에너지를 빼앗는 원치 않는 훈수·조언 상황은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 주변에서 자꾸 훈수 두는 단골 주제 1가지 (100% 로컬):",
    "ctaBtn": "우아한 훈수 넘기기 멘트 보기",
    "resultBadge": "2단계 • 논쟁 없이 끝내는 우아한 화제 전환 프로토콜",
    "noteTitle": "보호할 내 영역",
    "meterLabel": "대화 평온 지수",
    "scriptTitle": "상대 기분 상하지 않게 논쟁을 끝내는 1문장",
    "stepsTitle": "10초 만에 훈수 대화를 부드럽게 닫는 3가지 기술",
    "stickyTitle": "타인의 말과 참견이 오래 남는 감각 민감도를 점검해 볼까요?",
    "stickySub": "무료 2분 HSP 민감성 테스트 바로가기",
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
    "title": "高情商挡回不请自来的说教与边界话术 | DopaBrain",
    "heroTitle": "高情商挡回不请自来的说教与边界话术",
    "heroLead": "没开口请教却被亲戚、同事或半熟人连篇说教人生大事？在本地排查5大说教钩子，一键复制温和、让人没法接茬争辩的“微笑挡回 + 换话题”话术。",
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
    "metaDesc": "受够了亲戚、同事或熟人在你根本没问时，对你的婚恋、工作、育儿或健康指手画脚说教？在本地复制不硬怼也不内耗的优雅换话题句。",
    "kicker": "从容边界 • 礼貌挡回不请自来指教与说教",
    "chip1": "5大说教陷阱",
    "chip2": "优雅换题话术",
    "step1Badge": "第 1 步 • 检视哪种“为你好式说教”最消耗你（1 = 轻松，5 = 烦透了）",
    "step1Title": "面对不请自来的人生指点时，哪一环最让你消耗？",
    "step1Sub": "所有评估和受保护话题仅存于当前浏览器本地，绝无泄露。",
    "inputLabel": "选填：大家老爱反复对我说教的那1个固定话题（100%本地）：",
    "ctaBtn": "生成我的零辩论优雅挡箭话术",
    "resultBadge": "第 2 步 • 你的不上钩换话题边界协议",
    "noteTitle": "我的受保护个人议题",
    "meterLabel": "对话从容度",
    "scriptTitle": "温和却不上钩的「致谢挡回 + 换话题」金句（复制）",
    "stepsTitle": "10秒内优雅叫停不请自来长篇大论的3招",
    "stickyTitle": "冒犯性的多嘴点评是否常让你的神经系统紧绷好几个小时？",
    "stickySub": "做一次免费的2分钟高敏感（HSP）自测",
    "stickyBtn": "HSP测评 →"
  },
  "ja": {
    "title": "頼んでいないお節介助言・説教を上品にかわす境界フレーズ | DopaBrain",
    "heroTitle": "頼んでいないアドバイス・説教を笑顔でかわす会話術",
    "heroLead": "求めてもいない人生論や説教を延々と聞かされて疲弊していませんか？5つの巻き込まれ罠をローカル点検し、議論せず10秒で話題を変える上品フレーズを作成。",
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
    "metaDesc": "聞いてもいないのに結婚・仕事・子育て・健康に上から目線で説教してくる親戚や同僚に疲れていませんか？反論せず10秒で会話を逸らす上品な切り返しを作成。",
    "kicker": "穏やかな境界 • お節介アドバイス上品かわしキット",
    "chip1": "5つのお節介罠",
    "chip2": "上品な話題転換",
    "step1Badge": "STEP 1 • お節介アドバイスで消耗するポイントを確認（1 = 気楽、5 = 消耗）",
    "step1Title": "善意を装った「聞いてもいない助言」のどこが一番ストレスですか？",
    "step1Sub": "入力内容はすべてローカル保存のみ。外部へ送信されません。",
    "inputLabel": "任意：周囲から何度も口出しされがちな1つの話題（100%ローカル）：",
    "ctaBtn": "議論ゼロの上品かわしフレーズを作る",
    "resultBadge": "STEP 2 • 相手にフックを渡さない話題転換プロトコル",
    "noteTitle": "口出しを封じたい話題",
    "meterLabel": "会話の平穏度",
    "scriptTitle": "角を立てずスルッとかわす「受け流し＋逆質問」一言",
    "stepsTitle": "10秒でお節介トークを終わらせる3つの動き",
    "stickyTitle": "踏み込んだ言葉に何時間も神経がザワつきやすいか確かめてみませんか？",
    "stickySub": "無料の2分HSP繊細さチェックへ",
    "stickyBtn": "HSP診断 →"
  },
  "es": {
    "title": "Frases Corteses para Desviar Consejos No Pedidos y Límites | DopaBrain",
    "metaDesc": "¿Cansado de parientes, colegas o conocidos dando sermones sobre carrera, crianza o vida sin haberles preguntado? Copia en local respuestas amables que cambian el tema.",
    "kicker": "LÍMITES SERENOS • DESVÍO CORTÉS DE CONSEJOS NO PEDIDOS",
    "heroTitle": "Desvío Cortés de Consejos No Pedidos y Límites",
    "heroLead": "¿Familiares o conocidos te dan lecciones sobre trabajo, pareja o salud sin pedir opinión? Copia en tu navegador giros amables que cierran el sermón en 10 segundos.",
    "chip1": "5 Trampas de Sermón",
    "chip2": "Giros Elegantes",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • DETECTA QUÉ TE DESGASTA EN CONSEJOS NO PEDIDOS (1 = FÁCIL, 5 = AGOTADOR)",
    "step1Title": "¿Qué tipo de \"consejo por tu bien\" te desgasta más?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: El tema recurrente sobre el que suelen darte sermones (100% local):",
    "ctaBtn": "Crear Mis Frases Elegantes de Desvío",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE GIRO SIN DEBATE",
    "noteTitle": "Tema Protegido de Mi Vida",
    "meterLabel": "Paz en la Conversación",
    "scriptTitle": "Frase Amable Inmunizada + Cambio de Tema (Copiar)",
    "stepsTitle": "3 Pasos que Cierran Sermones No Pedidos en 10 Segundos",
    "stickyTitle": "¿Los comentarios invasivos dejan tu sistema nervioso acelerado horas?",
    "stickySub": "Haz gratis el Check HSP de Sensibilidad en 2 Min",
    "stickyBtn": "Test HSP →",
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
    "title": "Desvio Educado de Conselhos Não Pedidos e Limites | DopaBrain",
    "metaDesc": "Cansado de parentes, colegas ou conhecidos dando palestra sobre carreira, filhos ou vida sem ninguém perguntar? Copie localmente falas gentis que mudam de assunto.",
    "kicker": "LIMITES CALMOS • DESVIO EDUCADO DE PALPITES",
    "heroTitle": "Desvio Educado de Conselhos Não Pedidos e Palpites",
    "heroLead": "Parentes ou conhecidos dão lição de moral sem você pedir opinião? Copie no navegador respostas leves que encerram o sermão em 10 segundos sem briga.",
    "chip1": "5 Armadilhas de Sermão",
    "chip2": "Viradas Elegantes",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VEJA O QUE CANSA NOS PALPITES ALHEIOS (1 = LEVE, 5 = ESGOTANTE)",
    "step1Title": "Que tipo de \"conselho pro seu bem\" desgasta mais você?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: O assunto recorrente em que vivem dando palpite (100% local):",
    "ctaBtn": "Montar Minhas Falas Elegantes de Desvio",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE DESVIO SEM DEBATE",
    "noteTitle": "Assunto Protegido da Minha Vida",
    "meterLabel": "Paz na Conversa",
    "scriptTitle": "Fala Gentil Blindada + Troca de Assunto (Copiar)",
    "stepsTitle": "3 Passos que Encerram Palestras Não Pedidas em 10 Segundos",
    "stickyTitle": "Comentários invasivos deixam seu sistema nervoso ligado horas depois?",
    "stickySub": "Faça grátis o Check HSP em 2 Min",
    "stickyBtn": "Teste HSP →",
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
    "title": "Ungefragte Ratschläge höflich abprallen lassen | DopaBrain",
    "heroTitle": "Ungefragte Ratschläge charmant abprallen lassen",
    "heroLead": "Endlose Belehrungen, obwohl du nie gefragt hast? Analysiere 5 Gesprächs-Fallen lokal und kontere entspannt ohne Diskussion.",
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
    "metaDesc": "Genervt von Verwandten oder Kollegen, die ungefragt über Job, Ehe, Kinder oder Gesundheit belehren? Kopiere lokale ruhige Pivot-Sätze ohne Rechtfertigung.",
    "kicker": "RUHIGE GRENZEN • UNGEFRAGTE RATSCHLÄGE ABWEHREN",
    "chip1": "5 Ratschlag-Fallen",
    "chip2": "Elegante Schwenks",
    "step1Badge": "SCHRITT 1 • BELEHRUNGS-STRESS PRÜFEN (1 = LOCKER, 5 = NERVEND)",
    "step1Title": "Welche Art „gut gemeinter“ Belehrung kostet dich am meisten Kraft?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Das Thema, zu dem andere ständig ungefragt predigen (100 % lokal):",
    "ctaBtn": "Meine eleganten Konter-Sätze bauen",
    "resultBadge": "SCHRITT 2 • DEIN DISKUSSIONSFREIES PIVOT-PROTOKOLL",
    "noteTitle": "Mein geschütztes Lebens-Thema",
    "meterLabel": "Gesprächs-Gelassenheit",
    "scriptTitle": "Warmer, unangreifbarer Abprall- & Themenwechsel-Satz",
    "stepsTitle": "3 Schritte, um Vorträge binnen 10 Sekunden freundlich zu stoppen",
    "stickyTitle": "Hallt ein übergriffiger Kommentar oft stundenlang in dir nach?",
    "stickySub": "Starte den kostenlosen 2-Min-HSP-Test",
    "stickyBtn": "HSP-Test →"
  },
  "fr": {
    "title": "Esquiver Poliment les Conseils Non Sollicités | DopaBrain",
    "heroTitle": "Esquiver avec Tact les Conseils Non Sollicités",
    "heroLead": "Des leçons de vie non demandées qui vous usent les nerfs ? Auditez 5 pièges en local et coupez court en 10 secondes sans jamais entrer en débat.",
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
    "metaDesc": "Fatigué(e) des proches ou collègues qui vous font la leçon sur votre couple, travail ou santé sans rien demander ? Copiez en local des esquives calmes et polies.",
    "kicker": "LIMITES APAISÉES • ESQUIVER LES CONSEILS NON SOLLICITÉS",
    "chip1": "5 pièges de leçons",
    "chip2": "Pivots élégants",
    "step1Badge": "ÉTAPE 1 • REPÉRER CE QUI VOUS USE DANS CES LEÇONS (1 = LÉGER, 5 = ÉPUISANT)",
    "step1Title": "Qu’est-ce qui vous fatigue le plus dans ces conseils « pour votre bien » ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Le sujet sur lequel on vous fait sans cesse la leçon (100 % local) :",
    "ctaBtn": "Créer mes réparties élégantes",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE ZÉRO DÉBAT",
    "noteTitle": "Mon sujet privé protégé",
    "meterLabel": "Paix conversationnelle",
    "scriptTitle": "Formule chaleureuse mais ferme + changement de sujet",
    "stepsTitle": "3 réflexes qui stoppent un sermon en 10 secondes",
    "stickyTitle": "Les remarques intrusives vous laissent-elles à cran pendant des heures ?",
    "stickySub": "Faites le test HSP gratuit en 2 minutes",
    "stickyBtn": "Test HSP →"
  },
  "ru": {
    "title": "Вежливый уход от непрошеных советов (скрипты) | DopaBrain",
    "heroTitle": "Вежливый уход от непрошеных советов (скрипты)",
    "heroLead": "Закрывайте поучения за 10 секунд без оправданий мягким переводом темы локально.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "बिन माँगी सलाह को विनम्रता से टालने की स्क्रिप्ट | DopaBrain",
    "heroTitle": "बिन माँगी सलाह को विनम्रता से टालने की स्क्रिप्ट",
    "heroLead": "बहस या सफ़ाई दिए बिना 10 सेकंड में शालीनता से विषय बदलने के वाक्य बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Skrip Sopan Menangkis Nasihat Tanpa Diminta | DopaBrain",
    "heroTitle": "Skrip Sopan Menangkis Nasihat Tanpa Diminta",
    "heroLead": "Akhiri ceramah tak diminta dalam 10 detik tanpa debat dengan pengalihan topik halus.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "İstenmeyen Tavsiyeleri Kibarca Savuşturma Kiti | DopaBrain",
    "heroTitle": "İstenmeyen Tavsiyeleri Kibarca Savuşturma Kiti",
    "heroLead": "Savunmaya geçmeden 10 saniyede konuyu nazikçe değiştiren sınır cümleleri üretin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "jade_defending",
    "en": "JADE Trap — Justifying, Arguing, Defending, or Explaining your private choices for 20 minutes",
    "ko": "과잉 해명(JADE) — 내 선택이 틀리지 않았다고 20분씩 구구절절 설득하려 애씀",
    "zh": "落入 JADE 自证陷阱——花20分钟向对方证明、争辩、防守、解释你的私人决定",
    "ja": "JADEの罠 — 正当化・反論・防衛・説明に20分費やしてしまう",
    "de": "JADE-Falle — 20 Min rechtfertigen, argumentieren, verteidigen & erklären",
    "fr": "Piège JADE — Passer 20 min à justifier, argumenter, défendre et expliquer vos choix",
    "es": "Trampa JADE — Justificar, discutir, defender o explicar tus decisiones privadas 20 minutos",
    "pt": "Armadilha JADE — Justificar, discutir, defender ou explicar escolhas íntimas por 20 minutos"
  },
  {
    "id": "vent_vs_fix",
    "en": "Venting Turned Lecture — Sharing a tiny frustration only to get a 10-step unsolicited fix",
    "ko": "공감 기대→해결 훈수 — 그냥 속상하다고 말했을 뿐인데 10단계 훈수가 돌아옴",
    "zh": "吐槽变“听课”——本来只想倒倒苦水，对方立刻摆出10步指导方案",
    "ja": "愚痴が説教へ — ただ聞いてほしかっただけなのに10段階の改善策を押し付けられる",
    "de": "Dampf ablassen wird Vortrag — Aus kleinem Seufzer folgt eine 10-Schritte-Belehrung",
    "fr": "Défouloir transformé en cours — Confier un petit tracas et recevoir un plan en 10 leçons",
    "es": "Desahogo Convertido en Sermón — Contar una molestia menor y recibir 10 pasos no pedidos",
    "pt": "Desabafo Que Vira Palestra — Contar uma frustração leve e receber 10 ordens não pedidas"
  },
  {
    "id": "for_your_own_good",
    "en": "\"For Your Own Good\" Guilt — Feeling rude if you do not politely pretend to agree",
    "ko": "\"너 잘되라고\" 죄책감 — 맞장구쳐 주지 않으면 내가 예의 없는 사람처럼 느껴짐",
    "zh": "“都是为你好”绑架——担心如果不礼貌地假装赞同就会显得不知好歹",
    "ja": "「あなたのため」圧 — 頷くフリをしないと失礼に思われそうで苦しい",
    "de": "„Nur zu deinem Besten“-Schuld — Sorge, unhöflich zu wirken ohne Nicken",
    "fr": "Chantage du « pour ton bien » — Peur de paraître impoli sans acquiescer",
    "es": "Culpa del \"Es Por Tu Bien\" — Sentirte descortés si no finges estar de acuerdo",
    "pt": "Culpa do \"É Pro Seu Bem\" — Sentir grosseria por não fingir concordância educada"
  },
  {
    "id": "repeated_boundary_test",
    "en": "Same Lecture Every Visit — The exact same relative or peer revisiting your choice every month",
    "ko": "매번 같은 레퍼토리 — 만날 때마다 똑같은 인생 주제로 훈수가 반복됨",
    "zh": "每次见面必旧调重弹——同一个亲戚或熟人月月拿同一件事教育你",
    "ja": "毎回の定例説教 — 同じ親戚や知人が毎月のように同じ話題を持ち出してくる",
    "de": "Monatliche Wiederholung — Dieselbe Person wärmt jeden Monat dasselbe Thema auf",
    "fr": "Sermon récurrent — Le même proche remet votre choix sur le tapis tous les mois",
    "es": "Mismo Sermón en Cada Visita — El mismo familiar o colega insistiendo mes tras mes",
    "pt": "Mesmo Sermão Toda Visita — O mesmo parente ou colega revisitando sua escolha todo mês"
  },
  {
    "id": "lingering_rumination",
    "en": "Shower-Argument Replay — Rehearsing sharp comebacks for hours after the conversation ended",
    "ko": "뒷북 반추 — 대화가 끝난 뒤 \"아, 그렇게 말할걸!\" 하며 몇 시간씩 화가 남음",
    "zh": "事后洗澡反复懊恼——聊完好几个小时还在脑子里重演当初应该怎么狠狠怼回去",
    "ja": "ひとり反省・反論リプレイ — 会話が終わった後もシャワー中など何時間も言い返しを反芻する",
    "de": "Dusche-Grübelei — Stundenlang danach scharfe Konter im Kopf durchspielen",
    "fr": "Rejeu sous la douche — Répéter mentalement de bonnes répliques des heures après",
    "es": "Discusión en la Ducha — Ensayar respuestas afiladas horas después de terminar la charla",
    "pt": "Briga no Chuveiro — Ensaiar respostas afiadas horas depois de o papo acabar"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Lecture Fatigue — Drop Explaining (No JADE) & Use \"Thanks, I’ve Got It Handled + Pivot\"",
      "D": "Debating unsolicited advice only hands the other person more hooks to keep lecturing. A warm 1-sentence acknowledgment followed by an immediate topic question ends the lecture gracefully.",
      "S": "\"Thanks for caring enough to share your take—we’re happy with the plan we’ve got in place. By the way, how did your [trip/project/weekend] turn out?\"",
      "L": [
        "Never JADE (Justify, Argue, Defend, Explain)—your life choices do not need committee approval.",
        "Pair a 5-word warm acknowledgment (\"Appreciate the thought—all set!\") with an immediate question about THEM.",
        "When venting to friends, preface with: \"Do you have 2 minutes for just a vent? Not looking for fixes today.\""
      ]
    },
    "ko": {
      "T": "훈수 피로 높음 — 해명(JADE)을 멈추고 \"신경 써 줘서 고마워, 내가 잘 결정할게 + 화제 전환\"을 쓰세요",
      "D": "훈수에 반박하거나 해명할수록 상대에게 대화 꼬투리만 더 주게 됩니다. 짧은 감사 표현 직후 곧바로 상대방 근황 질문으로 화제를 넘기면 10초 만에 깔끔히 끝납니다.",
      "S": "\"신경 써서 말씀해 주셔서 감사해요! 이 부분은 제가 충분히 고민해서 제 방식대로 잘 정해 두었습니다. 그나저나 요즘 [여행/취미/근황]은 어떠세요?\"",
      "L": [
        "내 선택을 정당화·논쟁·변명·설명(JADE)하지 마세요. 내 인생에 위원회 승인은 필요 없습니다.",
        "\"관심 고마워요, 잘 정리해 뒀어요\" 한 마디 직후 곧장 상대방 이야기를 묻는 질문으로 넘기세요.",
        "가까운 지인에게 하소연할 땐 먼저 \"해결책 말고 2분만 그냥 들어줄래?\"라고 예고하세요."
      ]
    },
    "zh": {
      "T": "重度说教疲惫 — 停止解释（Zero JADE），用「谢谢关心，我有数 + 立即反问换题」",
      "D": "反驳不请自来的说教只会递给对方更多继续争论的抓手。一句温暖不卑不亢的“谢谢关心”紧跟一个关于对方近况的问题，就能优雅终结说教。",
      "S": "“谢谢您还这么惦记我！不过目前这样安排我挺满意挺适应的~ 对了，听说您最近那个 [旅行/项目/周末活动] 怎么样啦？”",
      "L": [
        "严禁 JADE（自证、争辩、防守、解释）——你的人生选择不需要开评审会通过。",
        "用5个字的温暖确认（“明白，谢谢惦记！”）立刻接一个指向对方的话题反问。",
        "以后找朋友倾诉前先开口约定：“能借我2分钟纯吐槽吗？今天先不需要出主意哈。”"
      ]
    },
    "ja": {
      "T": "お節介疲れ大 — 説明（JADE）をやめ「お気遣い感謝＋相手への逆質問」で即転換",
      "D": "頼んでいない助言に反論すると、相手にさらに議論する口実を与えてしまいます。短いお礼の直後に相手の近況へ質問を返すことで、争わずに会話を終えられます。",
      "S": "「気にかけてくださってありがとうございます！今のやり方で自分なりにうまく回っているので大丈夫です。そういえば最近の[ご旅行/ご趣味]はどうでしたか？」",
      "L": [
        "JADE（正当化・反論・防衛・長説明）をしない——自分の選択に審査委員会の承認は不要。",
        "短い肯定（「なるほど、ありがとうございます！」）と「相手についての興味ある質問」を必ずセットにする。",
        "友人に話すときは最初に「今日2分だけ解決策なしの愚痴を聞いてもらってもいい？」と宣言する。"
      ]
    },
    "de": {
      "T": "Hohe Belehrungs-Müdigkeit — Kein Erklären (Null JADE) & „Danke, läuft + Gegenfrage“",
      "D": "Über ungefragten Rat zu debattieren liefert nur neue Angriffsfläche. Ein warmer 1-Satz-Dank samt direkter Gegenfrage beendet den Vortrag souverän.",
      "S": "„Lieb von dir, dass du mitdenkst – wir fahren mit unserem Plan richtig gut! Apropos, wie lief eigentlich dein [Ausflug/Projekt] am Wochenende?“",
      "L": [
        "Niemals rechtfertigen oder debattieren (kein JADE) – dein Leben braucht kein Komitee.",
        "Kurzes warmes „Danke fürs Mitdenken!“ direkt mit einer Frage über DIE ANDERE Person paaren.",
        "Beim Dampf-Ablassen vorab sagen: „Hast du 2 Min zum reinen Zuhören ohne Lösungstipps?“"
      ]
    },
    "fr": {
      "T": "Forte lassitude des sermons — Zéro justification (pas de JADE) & « Merci + question pivot »",
      "D": "Débattre d’un conseil non sollicité donne encore plus de prise au sermon. Un merci bref et doux suivi aussitôt d’une question sur votre interlocuteur coupe court avec élégance.",
      "S": "« Merci de vous en soucier ! On est très contents de notre façon de faire actuelle. Au fait, comment s’est passé votre [voyage/projet] ce week-end ? »",
      "L": [
        "Ne vous justifiez jamais et ne débattez pas (pas de JADE) : vos choix n’ont pas besoin d’un jury.",
        "Enchaînez 5 mots aimables (« Merci pour l’intention, tout va bien ! ») + une vraie question sur EUX.",
        "Avant de vous confier à un ami, précisez : « Tu as 2 min pour m’écouter vider mon sac sans chercher de solution ? »"
      ]
    },
    "es": {
      "T": "Fatiga Alta de Sermones — Suelta Explicaciones (Cero JADE) y Usa \"Gracias, Lo Tenemos Cubierto + Pregunta\"",
      "D": "Debatir consejos no pedidos solo da más cuerda para seguir opinando. Un reconocimiento cálido de una frase seguido al instante por una pregunta sobre la otra persona termina el sermón con elegancia.",
      "S": "\"¡Gracias por el cariño de compartir tu vista! Ya estamos contentos con el plan que elegimos. Por cierto, ¿cómo salió tu [viaje/proyecto/finde]?\"",
      "L": [
        "Nunca entres a JADE (Justificar, Discutir, Defender, Explicar): tus elecciones no requieren aprobación de comité.",
        "Combina 5 palabras amables (\"¡Agradezco la idea — todo listo!\") con una pregunta inmediata sobre ELLOS.",
        "Al desahogarte con amigos, aclara antes: \"¿Tienes 2 minutos solo para escucharme? Hoy no busco soluciones.\""
      ]
    },
    "pt": {
      "T": "Cansaço Alto de Sermões — Corte Explicações (Zero JADE) e Use \"Obrigado, Já Resolvi + Pergunta\"",
      "D": "Debater palpite não pedido só dá mais corda para continuar. Um agradecimento gentil de 1 frase seguido na hora por uma pergunta sobre o outro encerra a palestra com classe.",
      "S": "\"Obrigado pelo carinho de compartilhar sua visão — estamos felizes com o plano que escolhemos. Aliás, como ficou aquela sua [viagem/obra/fim de semana]?\"",
      "L": [
        "Nunca entre no JADE (Justificar, Discutir, Defender, Explicar) — sua vida não precisa de aprovação de banca.",
        "Junte 5 palavras simpáticas (\"Agradeço a ideia — tudo certo!\") a uma pergunta imediata sobre ELES.",
        "Ao desabafar com amigos, avise antes: \"Tem 2 minutos só pra me ouvir? Hoje não quero soluções.\""
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Friction — Keep 1 Warm Pivot Line Ready & Request Listening Upfront",
      "D": "A lighthearted smile + topic pivot keeps dinners calm without sacrificing your autonomy.",
      "S": "\"Interesting angle—I’ll keep it in mind! Speaking of which, have you tried that new place yet?\"",
      "L": [
        "Use neutral curiosity (\"Interesting thought!\") without promising to follow it.",
        "Change the subject with a genuine question.",
        "Share sensitive plans only after they are already decided."
      ]
    },
    "ko": {
      "T": "중간 피로 — 1줄 화제 전환 멘트를 익히고 \"공감만 필요해\"를 먼저 말하세요",
      "D": "가벼운 미소와 화제 전환만으로 내 자율성을 지키며 편안한 분위기를 유지할 수 있습니다.",
      "S": "\"그런 관점도 있네요, 참고할게요! 그나저나 최근에 말씀하신 그 일은 잘 되셨어요?\"",
      "L": [
        "따르겠다는 약속 없이 \"그런 생각도 있네요\" 정도로 중립 수용하세요.",
        "자연스러운 질문으로 대화 방향을 돌리세요.",
        "민감한 결정은 이미 확정된 뒤에 가볍게 공유하세요."
      ]
    },
    "zh": {
      "T": "中度摩擦 — 常备1句温和换话题金句，倾诉前提前言明只求倾听",
      "D": "一个轻松微笑加换题提问，就能保住餐桌和气又不交出自主权。",
      "S": "“这角度挺有意思，我记下了！说起来那家新店你最近去试过吗？”",
      "L": [
        "只用中性好奇句（“挺有意思的想法！”），不必承诺照做。",
        "立刻用真诚好奇的新问题把话题自然拨走。",
        "敏感规划等落地定局后再与熟人分享。"
      ]
    },
    "ja": {
      "T": "中程度の摩擦 — 話題転換フレーズを1つ携帯＆愚痴は前置きする",
      "D": "軽い笑顔と話題切り替えで、食卓の雰囲気を壊さず自立心を守れます。",
      "S": "「面白い視点ですね、参考にします！そういえばあの新しいお店もう行かれました？」",
      "L": [
        "実行すると約束せず「なるほど、そういう見方もありますね！」と中立に受け止める。",
        "すかさず相手が話したくなる別の質問へ話題を移す。",
        "迷い中の繊細な計画は確定した後にだけ共有する。"
      ]
    },
    "de": {
      "T": "Mäßige Reibung — 1 lockeren Themenwechsel bereithalten & Zuhören erbitten",
      "D": "Ein entspanntes Lächeln samt Schwenk wahrt Frieden und Selbstbestimmung.",
      "S": "„Spannender Blickwinkel – merke ich mir! Apropos, warst du schon in dem neuen Café?“",
      "L": [
        "Neutrales „Interessanter Gedanke!“ nutzen, ohne Umsetzung zu versprechen.",
        "Sofort mit einer ehrlichen Frage das Thema wechseln.",
        "Heikle Pläne erst nach der Entscheidung teilen."
      ]
    },
    "fr": {
      "T": "Frottement modéré — Gardez 1 pirouette douce & demandez juste une écoute au besoin",
      "D": "Un sourire léger + un changement de sujet gardent le dîner serein sans céder votre liberté.",
      "S": "« Piste intéressante, je note ! Au fait, as-tu testé ce nouveau resto dont tu parlais ? »",
      "L": [
        "Restez neutre (« Idée intéressante ! ») sans promettre de suivre le conseil.",
        "Bifurquez tout de suite par une vraie question.",
        "Ne partagez vos plans sensibles qu’une fois décidés."
      ]
    },
    "es": {
      "T": "Fricción Moderada — Ten Lista 1 Frase de Giro y Pide Escucha Desde el Inicio",
      "D": "Una sonrisa ligera y cambio de tema cuidan las reuniones familiares sin ceder tu autonomía.",
      "S": "\"¡Buen punto — lo tendré en cuenta! Hablando de eso, ¿ya probaste aquel sitio nuevo?\"",
      "L": [
        "Usa curiosidad neutra (\"¡Qué ángulo interesante!\") sin prometer seguir el consejo.",
        "Cambia de asunto con una pregunta genuina.",
        "Comparte planes delicados solo cuando ya estén decididos."
      ]
    },
    "pt": {
      "T": "Atrito Moderado — Deixe 1 Virada Gentil Pronta e Peça Escuta Logo no Início",
      "D": "Um sorriso leve + troca de assunto preserva encontros sem abrir mão da sua autonomia.",
      "S": "\"Ângulo interessante — vou guardar aqui! Falando nisso, já foi naquele lugar novo?\"",
      "L": [
        "Use curiosidade neutra (\"Pensamento interessante!\") sem prometer seguir.",
        "Troque o assunto com uma pergunta genuína.",
        "Conte planos sensíveis apenas depois que já estiverem decididos."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Graceful Boundary Composure — Unbothered Autonomy",
      "D": "You filter helpful perspective from intrusive lecturing effortlessly.",
      "S": "\"I can hear an opinion without adopting it.\"",
      "L": [
        "Keep your 1-line pivot handy for holidays.",
        "Seek advice deliberately only from people whose results you admire.",
        "Release post-chat replaying quickly."
      ]
    },
    "ko": {
      "T": "우아한 대화 경계 — 흔들리지 않는 자율성",
      "D": "도움 되는 조언과 불필요한 참견을 감정 소모 없이 깔끔히 걸러내고 있습니다.",
      "S": "\"남의 의견을 듣는다고 해서 그대로 따를 의무는 없다.\"",
      "L": [
        "명절·모임용 1줄 화제 전환 멘트를 간직하세요.",
        "조언은 내가 정말 닮고 싶은 사람에게만 능동적으로 구하세요.",
        "대화 후 잔상은 빠르게 흘려보내세요."
      ]
    },
    "zh": {
      "T": "优雅笃定的边界定力 — 不卑不亢的自我主权",
      "D": "你能非常干脆地从有用视角和越界说教中筛选出真正有价值的参考。",
      "S": "“我可以听见别人的观点，同时不必全盘照收。”",
      "L": [
        "节假日随手备好那1句顺滑换题金句。",
        "只主动向你真正欣赏其生活结果的人请教建议。",
        "聊完迅速翻篇，不在脑中反复反刍回放。"
      ]
    },
    "ja": {
      "T": "しなやかな境界の余裕 — 揺るがない自律心",
      "D": "役立つ視点とただのお節介を軽やかに見分け、振り回されずに済んでいます。",
      "S": "「人の意見を聞くことと、それを採用することはまったく別。」",
      "L": [
        "連休の集まり用に一言スイッチ句を手元に置いておく。",
        "本当に生き方や結果を尊敬する人にだけ自分から助言を求める。",
        "会話の後の脳内再生をさっと手放す。"
      ]
    },
    "de": {
      "T": "Souveräne Grenz-Gelassenheit — Unerschütterte Eigenständigkeit",
      "D": "Du trennst wertvolle Impulse mühelos von übergriffigem Belehren.",
      "S": "„Ich kann eine Meinung hören, ohne sie zu übernehmen.“",
      "L": [
        "Den 1-Zeilen-Schwenk für Feiertage parat halten.",
        "Rat gezielt nur bei Menschen einholen, deren Ergebnisse dich überzeugen.",
        "Gedankenkarussell nach Gesprächen rasch loslassen."
      ]
    },
    "fr": {
      "T": "Aisance sereine dans vos limites — Autonomie tranquille",
      "D": "Vous triez naturellement les éclairages utiles des leçons intrusives.",
      "S": "« Je peux entendre un avis sans avoir à l’adopter. »",
      "L": [
        "Gardez votre pirouette courte en poche pour les fêtes.",
        "Demandez conseil uniquement aux personnes dont vous admirez les résultats.",
        "Lâchez vite prise après l’échange sans ruminer."
      ]
    },
    "es": {
      "T": "Temple Cortés de Límites — Autonomía Tranquila",
      "D": "Filtras con soltura aportes útiles de sermones invasivos.",
      "S": "\"Puedo escuchar una opinión sin adoptarla.\"",
      "L": [
        "Ten a mano tu giro de 1 línea para reuniones festivas.",
        "Pide consejo deliberadamente solo a quien admires en ese ámbito.",
        "Suelta rápido el repaso mental tras la charla."
      ]
    },
    "pt": {
      "T": "Firmeza Elegante nos Limites — Autonomia Tranquila",
      "D": "Você separa facilmente conselho útil de palestra invasiva.",
      "S": "\"Posso ouvir uma opinião sem precisar adotá-la.\"",
      "L": [
        "Guarde sua frase curta de desvio para festas de família.",
        "Peça conselho de propósito apenas a quem você admira naquela área.",
        "Solte rápido o replay mental após a conversa."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_unsolicited_advice_v1";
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
      window.gtag('event', "unsolicited_advice_complete", {
        tool_slug: "unsolicited-advice-polite-deflector",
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
      var shareUrl = "https://dopabrain.com/portal/tools/unsolicited-advice-polite-deflector.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "unsolicited-advice-polite-deflector",
        filename: "dopabrain-unsolicited-advice-polite-deflector-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#a855f7",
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
