/* Family Gathering & Holiday Boundary Phrase Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Family Gathering & Holiday Boundary Phrase Kit | DopaBrain",
    "metaDesc": "Dreading intrusive questions about marriage, career, parenting, or money at family dinners? Audit 5 gathering triggers locally and pack 3 warm, drama-free deflection lines plus an exit time.",
    "kicker": "FAMILY BOUNDARIES • GATHERING & HOLIDAY PHRASE KIT",
    "heroTitle": "Family Gathering & Holiday Boundary Phrase Kit",
    "heroLead": "Dreading intrusive questions about marriage, career, parenting, or money at family dinners? Audit 5 gathering triggers locally and pack 3 warm, drama-free deflection lines plus an exit time.",
    "chip1": "5 Family Triggers",
    "chip2": "3 Calm Deflections",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR FAMILY-GATHERING TRIGGERS (1 = RELAXED, 5 = DREADING)",
    "step1Title": "What drains your emotional battery fastest at family events?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My planned arrival/exit window & 1 kind topic-pivot line (100% local):",
    "ctaBtn": "Build My Calm Family Gathering Kit",
    "resultBadge": "STEP 2 • YOUR DRAMA-FREE FAMILY BOUNDARY PLAN",
    "noteTitle": "My Planned Time Cap & Topic Pivot",
    "meterLabel": "Gathering Emotional Cushion",
    "scriptTitle": "Warm \"Deflect + Redirect\" Phrase (Zero Arguing)",
    "stepsTitle": "3 Calm Moves That Protect Your Peace at Any Family Table",
    "stickyTitle": "Do loud multi-hour family gatherings drain your sensory battery too?",
    "stickySub": "Check your HSP sensitivity profile in 2 minutes",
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
    "title": "명절·가족 모임 스트레스 예방 & 부드러운 경계 문장 키트 | DopaBrain",
    "metaDesc": "가족 모임만 다가오면 결혼·연봉·육아 잔소리와 비교 질문 때문에 숨이 막히나요? 5가지 모임 스트레스를 점검하고 싸우지 않고 대화를 돌리는 따뜻한 3문장과 퇴장 시각을 준비하세요.",
    "kicker": "가족 경계 · 명절·가족 모임 스트레스 & 부드러운 선 긋기 키트",
    "heroTitle": "명절·가족 모임 스트레스 예방 & 부드러운 경계 문장 키트",
    "heroLead": "가족 모임만 다가오면 결혼·연봉·육아 잔소리와 비교 질문 때문에 숨이 막히나요? 5가지 모임 스트레스를 점검하고 싸우지 않고 대화를 돌리는 따뜻한 3문장과 퇴장 시각을 준비하세요.",
    "chip1": "5가지 모임 스트레스",
    "chip2": "부드러운 3문장",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 가족·친척 모임에서 가장 지치는 요소 점검 (1 = 편안, 5 = 극도 부담)",
    "step1Title": "모임 자리에서 감정 배터리를 가장 빠르게 소진시키는 상황은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 미리 정해 두는 머무는 시간 & 자연스럽게 화제를 돌릴 주제 1가지 (100% 로컬):",
    "ctaBtn": "내 평온한 가족 모임 경계 키트 보기",
    "resultBadge": "2단계 • 갈등 없는 가족 모임 경계 & 회복 프로토콜",
    "noteTitle": "나의 체류 시간 상한 & 화제 전환 카드",
    "meterLabel": "모임 감정 완충 지수",
    "scriptTitle": "싸우지 않고 넘기는 \"미소 + 화제 전환\" 1줄",
    "stepsTitle": "어떤 가족 식탁에서도 내 평온을 지키는 3가지 요령",
    "stickyTitle": "시끌벅적한 다인 모임이 감각 배터리까지 빠르게 방전시키나요?",
    "stickySub": "무료 2분 HSP 민감성 체크 + 회복 가이드",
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
    "title": "亲友聚会与节假日温柔挡箭牌话术包 | DopaBrain",
    "heroTitle": "亲友聚会与节假日温柔挡箭牌话术包",
    "heroLead": "一想到家庭聚餐会被追问婚姻、收入、育儿或催二胎就头疼？在本地梳理5大聚会消耗源，打包3句带笑转移话题又不吵架的挡箭牌和撤离时间。",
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
    "metaDesc": "害怕过年或家庭聚餐被轮番催婚、问薪资、问生娃、评头论足？在本地排查5大家庭触发点，备好3句温和无冲突的转移话术与离场时间锚点。",
    "kicker": "家庭边界 • 聚会与节假日温和接招话术",
    "chip1": "5大家庭雷区",
    "chip2": "3句温和挡箭",
    "step1Badge": "第 1 步 • 评估家庭聚会的紧张触发点（1 = 自在，5 = 犯怵）",
    "step1Title": "在亲友或婆家/娘家聚会上，什么最消耗你的情绪电量？",
    "step1Sub": "所有评价和应对台词仅在本地计算存储，零泄露风险。",
    "inputLabel": "选填：我设定的到达/离场时间窗口 + 1个顺滑换话题的引子（100%本地）：",
    "ctaBtn": "生成我的零争吵家庭聚会防身方案",
    "resultBadge": "第 2 步 • 你的从容不迫家庭边界计划",
    "noteTitle": "我的聚会时间上限与换题引子",
    "meterLabel": "聚会情绪缓冲垫",
    "scriptTitle": "温和「笑接 + 顺滑转场」话术（绝不争辩）",
    "stepsTitle": "在任何家庭饭桌上守住心情平和的3个稳招",
    "stickyTitle": "长达几小时的热闹家庭聚会是否也极快耗尽你的感官精力？",
    "stickySub": "用2分钟了解你的高敏感（HSP）特质",
    "stickyBtn": "高敏感自测 →"
  },
  "ja": {
    "title": "親戚・義実家の集まりを笑顔でかわす境界フレーズ集 | DopaBrain",
    "heroTitle": "親戚・義実家の集まり用 やわらか境界フレーズ集",
    "heroLead": "結婚や給料、キャリアに踏み込む質問が怖い？5つの消耗パターンをローカル整理し、揉めずに話題を切り替える温かい一言と滞在リミットを設定。",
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
    "metaDesc": "結婚・収入・仕事・子育てへの無神経な質問が憂鬱ですか？5つの帰省トリガーをローカル診断し、角を立てずに話を逸らす3つの一言と帰宅時刻ルールを用意。",
    "kicker": "家族バウンダリー • 親戚・帰省イベント回避フレーズ",
    "chip1": "5つの親戚地雷",
    "chip2": "穏便な受け流し3言",
    "step1Badge": "STEP 1 • 集まり前のストレス要因を確認（1 = 気楽、5 = 憂鬱）",
    "step1Title": "親戚や家族の食卓で、一番メンタルを削られるのはどんな瞬間ですか？",
    "step1Sub": "入力内容はすべてローカル保存のみで、外部に送信されることはありません。",
    "inputLabel": "任意：あらかじめ決めておく帰宅リミット＆無難な話題転換ネタ1つ（100%ローカル）：",
    "ctaBtn": "揉めない親戚対策キットを作る",
    "resultBadge": "STEP 2 • トラブルゼロの家族イベント防衛プラン",
    "noteTitle": "滞在リミット＆話題スイッチ",
    "meterLabel": "集まりの感情クッション",
    "scriptTitle": "笑顔で「受け流して話題を変える」一言（議論ゼロ）",
    "stepsTitle": "どんな親戚の席でも心を守る3つの落ち着いた動き",
    "stickyTitle": "数時間続く賑やかな集まりは感覚エネルギーも消耗させませんか？",
    "stickySub": "2分でわかる無料HSP繊細さ診断へ",
    "stickyBtn": "HSP診断 →"
  },
  "es": {
    "title": "Kit de Frases para Límites en Reuniones Familiares y Fiestas | DopaBrain",
    "metaDesc": "¿Temes preguntas invasivas sobre pareja, empleo, dinero o crianza en cenas familiares? Audita 5 detonantes y prepara 3 salidas cálidas sin discutir + hora de salida.",
    "kicker": "LÍMITES FAMILIARES • FRASES PARA REUNIONES Y FIESTAS",
    "heroTitle": "Kit de Frases para Límites en Reuniones Familiares",
    "heroLead": "¿Te tensan preguntas entrometidas sobre matrimonio, ingresos o hijos en comidas familiares? Audita 5 roces y lleva 3 desvíos cálidos sin peleas ni desgaste.",
    "chip1": "5 Detonantes familiares",
    "chip2": "3 Desvíos serenos",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TUS DETONANTES FAMILIARES (1 = RELAJADO, 5 = LO TEMO)",
    "step1Title": "¿Qué vacía más rápido tu batería emocional en eventos familiares?",
    "step1Sub": "Tus datos permanecen 100% locales en tu navegador.",
    "inputLabel": "Opcional: Mi horario límite de visita + 1 frase amable para cambiar de tema:",
    "ctaBtn": "Preparar mi kit de calma familiar",
    "resultBadge": "PASO 2 • TU PLAN DE LÍMITES FAMILIARES SIN DRAMA",
    "noteTitle": "Mi tope horario y desvío de tema",
    "meterLabel": "Colchón emocional para la reunión",
    "scriptTitle": "Frase cálida \"Sonrío + Desvío + Cambio de tema\" (cero discusión)",
    "stepsTitle": "3 pasos tranquilos para cuidar tu paz en cualquier mesa familiar",
    "stickyTitle": "¿Las reuniones ruidosas de varias horas también saturan tus sentidos?",
    "stickySub": "Revisa tu perfil sensorial HSP en 2 minutos",
    "stickyBtn": "Test HSP →",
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
    "title": "Kit de Frases para Limites em Reuniões de Família e Festas | DopaBrain",
    "metaDesc": "Receio de perguntas invasivas sobre casamento, carreira, filhos ou dinheiro nos encontros de família? Prepare 3 saídas elegantes sem briga + horário de saída.",
    "kicker": "LIMITES EM FAMÍLIA • FRASES PARA REUNIÕES E FESTAS",
    "heroTitle": "Kit de Frases para Limites em Encontros de Família",
    "heroLead": "Com receio de perguntas invasivas sobre trabalho, salário ou vida pessoal nos almoços de família? Audite 5 gatilhos e leve 3 desvios gentis sem discussão.",
    "chip1": "5 Gatilhos em família",
    "chip2": "3 Desvios elegantes",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • CHEQUE SEUS GATILHOS EM EVENTOS FAMILIARES (1 = TRANQUILO, 5 = TENSO)",
    "step1Title": "O que esgota mais depressa sua bateria emocional em encontros familiares?",
    "step1Sub": "Suas respostas ficam 100% no navegador local.",
    "inputLabel": "Opcional: Minha janela de horário combinada + 1 frase gentil para mudar de assunto:",
    "ctaBtn": "Gerar meu kit de calma em família",
    "resultBadge": "PASSO 2 • SEU PLANO DE LIMITES FAMILIARES SEM ATRITO",
    "noteTitle": "Meu limite de horário e troca de assunto",
    "meterLabel": "Amortecimento emocional no encontro",
    "scriptTitle": "Frase leve \"Sorrio + Desvio + Puxo outro tema\" (zero briga)",
    "stepsTitle": "3 movimentos calmos que preservam sua paz na mesa familiar",
    "stickyTitle": "Encontros barulhentos de várias horas também sobrecarregam seus sentidos?",
    "stickySub": "Veja seu perfil HSP gratuito em 2 minutos",
    "stickyBtn": "Teste HSP →",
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
    "title": "Familienfeiern & Feiertage: Freundliche Abwehr-Sätze | DopaBrain",
    "heroTitle": "Familienfeiern- & Feiertags-Abwehr-Kit ohne Drama",
    "heroLead": "Übergriffige Lebens-Tipps am Esstisch drohen? Analysiere 5 Auslöser lokal und packe 3 warme Ablenkungssätze plus ein festes Zeitlimit ein.",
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
    "metaDesc": "Angst vor indiskreten Fragen zu Ehe, Gehalt, Kindern oder Beruf beim Familienessen? Prüfe 5 Trigger lokal und nimm 3 ruhige Themenwechsel-Sätze samt Abfahrtszeit mit.",
    "kicker": "FAMILIENGRENZEN • FEIERTAGS- & BESUCHS-SKRIPTE",
    "chip1": "5 Familientrigger",
    "chip2": "3 ruhige Abwehr-Sätze",
    "step1Badge": "SCHRITT 1 • FEIERTAGS-STRESS PRÜFEN (1 = ENTSPANNT, 5 = ANGESPANNT)",
    "step1Title": "Was saugt bei Familientreffen deinen Akku am schnellsten leer?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein festes Zeitfenster & ein unverfängliches Ablenkungs-Thema (100 % lokal):",
    "ctaBtn": "Meinen entspannten Familien-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN DRAMAFREIER FEIERTAGS-SCHUTZ",
    "noteTitle": "Mein Zeitlimit & Themenwechsel",
    "meterLabel": "Emotionales Polster",
    "scriptTitle": "Warmer „Abprallen + Umleiten“-Satz (Null Streit)",
    "stepsTitle": "3 ruhige Taktiken für jeden Familientisch",
    "stickyTitle": "Zehren stundenlange Familienrunden auch an deinem Reizfilter?",
    "stickySub": "Mach den kostenlosen 2-Min-HSP-Test",
    "stickyBtn": "HSP-Test →"
  },
  "fr": {
    "title": "Réunions de Famille & Fêtes : Kit de Répartie Douce | DopaBrain",
    "heroTitle": "Kit de Limites Douces pour Fêtes & Repas de Famille",
    "heroLead": "Les questions intrusives à table vous tendent déjà ? Auditez 5 déclencheurs en local et préparez 3 esquives chaleureuses ainsi qu’un créneau de sortie fixé d’avance.",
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
    "metaDesc": "Redoutez-vous les questions indiscrètes sur le couple, le salaire ou les enfants ? Auditez 5 déclencheurs en local et emportez 3 pirouettes polies et votre heure de départ.",
    "kicker": "LIMITES FAMILIALES • KIT FÊTES & DÉJEUNERS DE FAMILLE",
    "chip1": "5 pièges familiaux",
    "chip2": "3 esquives calmes",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES TENSIONS DE RÉUNION (1 = SEREIN, 5 = REDOUTÉ)",
    "step1Title": "Qu’est-ce qui vide le plus vite votre batterie lors des repas familiaux ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Heure de départ prévue et 1 sujet léger pour dévier (100 % local) :",
    "ctaBtn": "Créer mon kit famille sans drame",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE LIMITES FAMILIALES SEREINES",
    "noteTitle": "Durée max & sujet de repli",
    "meterLabel": "Coussin émotionnel",
    "scriptTitle": "Formule « esquive souriante + redirection » (Zéro débat)",
    "stepsTitle": "3 réflexes calmes pour protéger votre paix à n’importe quelle table",
    "stickyTitle": "Les longs repas bruyants épuisent-ils aussi votre système sensoriel ?",
    "stickySub": "Faites le test HSP gratuit en 2 minutes",
    "stickyBtn": "Test HSP →"
  },
  "ru": {
    "title": "Набор спокойных фраз и границ для семейных встреч | DopaBrain",
    "heroTitle": "Набор спокойных фраз и границ для семейных встреч",
    "heroLead": "Подготовьте 3 мягких перевода темы и комфортное время ухода без конфликтов.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "पारिवारिक मिलन और त्योहार बाउंड्री फ़्रेज़ किट | DopaBrain",
    "heroTitle": "पारिवारिक मिलन और त्योहार बाउंड्री फ़्रेज़ किट",
    "heroLead": "असहज सवालों को विनम्रता से टालने के 3 शांत वाक्य और समय-सीमा तय करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Batasan & Kalimat Halus untuk Acara Keluarga | DopaBrain",
    "heroTitle": "Kit Batasan & Kalimat Halus untuk Acara Keluarga",
    "heroLead": "Siapkan 3 kalimat alihkan topik yang sopan agar kumpul keluarga tetap tenang.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Aile Toplantısı ve Bayram Sınır İfadeleri Kiti | DopaBrain",
    "heroTitle": "Aile Toplantısı ve Bayram Sınır İfadeleri Kiti",
    "heroLead": "Özel soruları tartışmadan nazikçe yönlendirecek 3 sakin cümle hazırlayın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "intrusive_questions",
    "en": "Intrusive Life Audits — Unsolicited questions on marriage, kids, weight, or pay",
    "ko": "선 넘는 질문 — 결혼·출산·연봉·외모에 대한 원치 않는 참견",
    "zh": "隐私盘问连环炮——没边界感地追问婚姻、催生、体重或薪资",
    "ja": "プライベート尋問 — 結婚・子ども・体型・年収への無遠慮な質問",
    "de": "Indiskrete Lebens-Verhöre — Fragen zu Ehe, Kindern, Gewicht oder Gehalt",
    "fr": "Interrogatoire privé — Questions insistantes sur mariage, enfants, poids ou salaire",
    "es": "Interrogatorios invasivos — Preguntas no pedidas sobre bodas, hijos, peso o salario",
    "pt": "Sabatinas invasivas — Perguntas fora de hora sobre casamento, filhos, peso ou salário"
  },
  {
    "id": "unending_visit_window",
    "en": "Open-Ended Stay — Arriving without a clear departure time until everyone is exhausted",
    "ko": "끝없는 체류 — 갈 시간을 안 정해 지쳐 쓰러질 때까지 앉아 있음",
    "zh": "没头没尾的久坐——没定离场时间，硬熬到所有人筋疲力尽",
    "ja": "終わりの見えない滞在 — 帰宅時間を決めず全員が疲れ切るまで居続ける",
    "de": "Offenes Ende — Ohne Abfahrtszeit bleiben, bis alle erschöpft sind",
    "fr": "Visite sans fin — Arriver sans heure de départ claire jusqu’à épuisement",
    "es": "Visitas sin hora de fin — Llegar sin salida fijada hasta terminar agotados",
    "pt": "Estadia sem hora para acabar — Chegar sem combinar saída até todos esgotarem"
  },
  {
    "id": "old_family_role_pull",
    "en": "Regression Trap — Falling back into old teenage defensiveness within 20 minutes",
    "ko": "어린 시절 역할 회귀 — 20분 만에 옛날의 방어적·예민한 태도로 돌아감",
    "zh": "退行回青春期——不到20分钟就莫名触发小时候的防御委屈情绪",
    "ja": "思春期モードへの逆戻り — 20分もしないうちに昔の反発心や萎縮が蘇る",
    "de": "Rückfall-Falle — Nach 20 Minuten wieder in alte Teenie-Abwehr rutschen",
    "fr": "Piège de régression — Retomber en 20 minutes dans les vieux réflexes défensifs d’ado",
    "es": "Regresión a viejo rol — Volver a reacciones adolescentes defensivas a los 20 minutos",
    "pt": "Regressão ao papel antigo — Cair em defensivas antigas depois de 20 minutos na sala"
  },
  {
    "id": "debate_baiting",
    "en": "Hot-Button Bait — Politics or generational critiques designed to provoke arguments",
    "ko": "논쟁 유도 — 정치·세대 비교 등 싸움 붙는 화제에 말려듦",
    "zh": "敏感辩论钓鱼——故意挑起代际冲突、社会或家事争端逼人吵架",
    "ja": "論争への釣り針 — 政治や世代論など言い争いを誘う挑発ネタ",
    "de": "Streit-Köder — Politik oder Generationen-Kritik, die Konflikte provoziert",
    "fr": "Appâts polémiques — Politique ou jugements générationnels faits pour provoquer",
    "es": "Anzuelos de debate — Comentarios de política o críticas generacionales buscando pelea",
    "pt": "Iscas de debate aceso — Cutucadas sobre política ou escolhas buscando discussão"
  },
  {
    "id": "zero_breathing_breaks",
    "en": "No Micro-Escapes — Staying glued to the table 4 hours without stepping outside",
    "ko": "중간 숨통 부재 — 4시간 내내 자리를 못 뜨고 바깥 바람을 한 번도 못 쐼",
    "zh": "零透气缝隙——在餐桌旁连坐4小时没起身出去吸口空气",
    "ja": "息抜きゼロ — 外の空気を吸うこともなく4時間テーブルに釘付け",
    "de": "Keine Atempausen — 4 Stunden am Tisch sitzen, ohne kurz frische Luft zu schnappen",
    "fr": "Aucune micro-pause — Rester cloué 4 heures à table sans sortir respirer",
    "es": "Cero micropausas — Pasar 4 horas pegado a la mesa sin salir a tomar aire",
    "pt": "Sem micropausas — Ficar 4 horas preso na mesa sem sair para respirar ar puro"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Gathering Tension — Set a Firm Time Cap + Pack 2 Warm Topic Pivots",
      "D": "Family-systems therapists (Tawwab, 2021) emphasize that boundaries don’t require convincing relatives to change—only deciding calmly how long you stay and which topics you decline to debate.",
      "S": "\"Thanks for caring—we’re keeping that chapter private for now! By the way, how did your garden / trip turn out?\"",
      "L": [
        "Announce your departure time warmly at the start (\"So happy to be here—we have to head out at 5 PM!\").",
        "Practice \"Smile + Brief Non-Answer + Curious Pivot Question\" so you never JADE (Justify, Argue, Defend, Explain).",
        "Take two 5-minute sensory resets (help carry dishes, step onto the porch, or wash hands slowly with cool water)."
      ]
    },
    "ko": {
      "T": "모임 긴장 높음 — 체류 시간 상한을 미리 알리고 따뜻한 화제 전환 2문장을 챙기세요",
      "D": "가족 경계 전문가(Tawwab, 2021)에 따르면 건강한 선 긋기는 상대를 설득해 바꾸는 것이 아니라, 내가 머무는 시간과 반응할 주제를 미리 정하고 차분히 지키는 것입니다.",
      "S": "\"신경 써 주셔서 감사해요, 그 부분은 저희끼리 차근차근 정하고 있어요! 그나저나 요즘 다니시는 운동/여행은 어떠셨어요?\"",
      "L": [
        "도착하자마자 웃으며 귀가 시각을 먼저 알리세요(\"오늘 반가워요! 저녁 일정 있어 5시에 일어나야 해요\").",
        "길게 해명·논쟁하지 말고 \"미소 + 짧은 마무리 + 상대 관심사 질문\"으로 가볍게 돌리세요.",
        "중간에 5분씩 두 번(바깥 공기 쐬기·찬물 세수·심부름) 자리를 비워 신경을 환기하세요."
      ]
    },
    "zh": {
      "T": "聚会高压警报 — 提前声明离场时间上限 + 备好2个温柔换话题句",
      "D": "家庭系统治疗师强调：设边界不需要说服亲戚改变看法，只需温和决定自己待多久，以及哪些话题绝不上钩辩论。",
      "S": "“谢谢关心呀~ 这件事我们心里有数，等时机到了自然跟大家报喜！对了，听说您最近种的花 / 那次旅行特别有意思，快聊聊？”",
      "L": [
        "一进门就笑着把走的时间自然点出来（“真开心见到大家！不过我们晚上5点得赶着走一趟”）。",
        "用「微笑 + 一句话虚接 + 好奇反问对方近况」组合，绝不做 JADE（自证、争辩、防守、长篇解释）。",
        "中间抽空安排2次5分钟透气时间：端碗进厨房、去阳台吹风或去洗手间用冷水冲冲手腕。"
      ]
    },
    "ja": {
      "T": "緊張度高め — 滞在上限を先に宣言し「笑顔の受け流し＋逆質問」を2つ用意",
      "D": "家族システム論では、境界線とは相手を説得して変えることではなく「自分が何時間いるか・どの議論に乗らないか」を静かに決めることです。",
      "S": "「気にかけてくれてありがとうございます！その件は自分たちで進めているので大丈夫ですよ。そういえば最近のガーデニング（ご旅行）はどうでした？」",
      "L": [
        "到着直後に明るく終了時刻を伝えておく（「お会いできて嬉しいです！今日は17時頃には失礼しますね」）。",
        "JADE（正当化・反論・防衛・長説明）をせず「笑顔＋一言スルー＋相手への興味ある質問」で切り替える。",
        "5分のクールダウンを2回挟む（皿下げの手伝い、ベランダに出る、洗面所で冷水に手を通す）。"
      ]
    },
    "de": {
      "T": "Hohe Anspannung — Klares Zeitlimit setzen + 2 warme Themenwechsel einpacken",
      "D": "Grenzen bedeuten nicht, Verwandte umzuerziehen, sondern ruhig festzulegen, wie lange man bleibt und worüber man nicht diskutiert.",
      "S": "„Danke, dass du mitdenkst – dieses Kapitel lassen wir gerade ganz privat für uns! Sag mal, wie lief eigentlich dein Garten / dein Urlaub?“",
      "L": [
        "Abfahrtszeit direkt zur Begrüßung warm ankündigen („Schön euch zu sehen – um 17 Uhr müssen wir leider wieder los!“).",
        "„Lächeln + knappe Nicht-Antwort + interessierte Gegenfrage“ nutzen – niemals rechtfertigen oder debattieren (kein JADE).",
        "Zwei 5-Minuten-Reizpausen einbauen (Geschirr tragen helfen, kurz vor die Tür gehen, Hände kühl abspülen)."
      ]
    },
    "fr": {
      "T": "Forte tension — Fixez une heure limite d’emblée + 2 pirouettes bienveillantes",
      "D": "Poser une limite ne veut pas dire convaincre sa famille de changer, seulement décider combien de temps vous restez et quels sujets restent hors débat.",
      "S": "« Merci de vous en soucier ! On garde ce projet tranquille pour nous en ce moment. Au fait, comment s’est passé votre voyage / votre jardin ? »",
      "L": [
        "Annoncez chaleureusement votre heure de départ dès l’arrivée (« Ravi de vous voir — on devra filer vers 17 h ! »).",
        "Pratiquez « Sourire + non-réponse brève + question curieuse sur eux » pour ne jamais vous justifier ni débattre.",
        "Prenez deux pauses sensorielles de 5 minutes (débarrasser, prendre l’air, vous passer les poignets à l’eau fraîche)."
      ]
    },
    "es": {
      "T": "Tensión alta — Define tope de tiempo + lleva 2 cambios amables de tema",
      "D": "Especialistas en límites familiares (Tawwab, 2021) destacan que poner límites no exige convencer a familiares de cambiar, sino decidir con calma cuánto tiempo te quedas y qué temas no debates.",
      "S": "\"¡Gracias por preguntar! Ese capítulo lo dejamos reservado por ahora — por cierto, ¿qué tal salió aquel viaje / tu jardín?\"",
      "L": [
        "Anuncia tu hora de salida con calidez apenas llegues (\"Qué gusto verlos — hoy salimos a las 17:00\").",
        "Aplica \"Sonrisa + No-respuesta breve + Pregunta amable\" para no justificar ni debatir de más.",
        "Toma dos respiros sensoriales de 5 minutos (ayudar en cocina, salir al patio o lavarte manos con agua fresca)."
      ]
    },
    "pt": {
      "T": "Tensão alta no encontro — Feche horário para ir embora + leve 2 desvios gentis",
      "D": "Especialistas em limites familiares (Tawwab, 2021) lembram que limite não depende de convencer parentes a mudarem — depende só de decidir com calma quanto tempo ficar e que temas não debater.",
      "S": "\"Obrigado pelo carinho! Essa parte estamos guardando no privado por enquanto — a propósito, como ficou aquela sua viagem / horta?\"",
      "L": [
        "Avise o horário de saída com leveza logo na chegada (\"Que bom ver vocês — às 17h precisamos ir!\").",
        "Use \"Sorriso + Resposta curta neutra + Pergunta curiosa sobre outra coisa\" sem se justificar demais.",
        "Faça duas micropausas de 5 minutos (ajudar a recolher louça, ir à varanda ou lavar o rosto/mãos com água fria)."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Manageable Friction — Pre-Plan One Walk Break & Post-Event Decompression",
      "D": "Most of the visit is warm; having a gentle topic pivot and a quiet evening afterward protects your mood.",
      "S": "\"Stay warm, skip the bait, leave while energy is still good.\"",
      "L": [
        "Offer a quick 10-minute neighborhood walk after the meal.",
        "Align privately with your partner on a subtle \"ready to wrap up\" signal.",
        "Keep the evening after the gathering completely unscheduled."
      ]
    },
    "ko": {
      "T": "관리 가능한 부담 — 중간 10분 산책과 귀가 후 휴식 시간만 확보하면 거뜬합니다",
      "D": "대체로 따뜻한 자리지만 중간 환기와 귀가 후 조용한 회복 시간을 미리 빼 두면 훨씬 편안합니다.",
      "S": "\"따뜻하게 웃되 논쟁 미끼는 삼키지 않고, 기분 좋을 때 일어선다.\"",
      "L": [
        "식사 후 가볍게 10분 동네 산책을 제안해 분위기를 환기하세요.",
        "동반자가 있다면 \"슬슬 일어날 신호\"를 미리 가볍게 맞춰 두세요.",
        "모임이 끝난 저녁이나 다음 날 오전은 완전히 비워 두고 쉬세요."
      ]
    },
    "zh": {
      "T": "可控摩擦 — 提前规划1次饭后散步与聚会当晚的留白放松",
      "D": "整体氛围还算融洽，准备一个温柔拐弯的话头，再把回家后的晚上彻底留空休息即可。",
      "S": "“保持微笑，不上钓鱼的钩，趁大家心情正好时体面告别。”",
      "L": [
        "饭后主动提议到小区/街边走10分钟消消食顺便透气。",
        "和伴侣事先约好一个“准备起身告辞”的眼神暗号。",
        "聚会结束后的晚上绝对不再排其他社交安排。"
      ]
    },
    "ja": {
      "T": "軽い摩擦レベル — 食後の散歩タイムと帰宅後の完全フリー時間を確保",
      "D": "大半は温かい時間なので、受け流しフレーズ1つと帰宅後の静かな余白があれば十分守れます。",
      "S": "「笑顔を保ち、挑発に乗らず、空気が温かいうちに切り上げる。」",
      "L": [
        "食後に10分だけ近所を歩く口実を作って外の空気を吸う。",
        "パートナーと「そろそろ帰る合図」を事前にこっそり決めておく。",
        "集まりが終わった夜の予定は完全に空白にしておく。"
      ]
    },
    "de": {
      "T": "Überschaubare Reibung — 1 Spazier-Pause & ruhigen Abend danach einplanen",
      "D": "Der Großteil ist herzlich; ein sanfter Themenwechsel plus ein freier Abend schützen deine Stimmung.",
      "S": "„Warm bleiben, Köder ignorieren, gehen solange die Stimmung gut ist.“",
      "L": [
        "Nach dem Essen einen 10-Minuten-Spaziergang anregen.",
        "Mit Partner ein diskretes „Wir brechen langsam auf“-Signal abstimmen.",
        "Den Abend danach komplett unverplant lassen."
      ]
    },
    "fr": {
      "T": "Frottement modéré — Prévoyez une balade digestive et une soirée vide ensuite",
      "D": "Le cœur du moment reste agréable ; une esquive douce et du calme au retour préservent votre humeur.",
      "S": "« Rester aimable, éviter l’hameçon, partir tant que l’ambiance est belle. »",
      "L": [
        "Proposez une marche de 10 minutes dans le quartier après le repas.",
        "Convenez d’un signal discret avec votre partenaire pour lever l’ancre.",
        "Gardez la soirée post-réunion entièrement libre de tout engagement."
      ]
    },
    "es": {
      "T": "Fricción manejable — Planifica un paseo corto y noche libre después",
      "D": "Buena parte del encuentro es grata; un cambio de tema suave y descanso posterior protegen tu humor.",
      "S": "\"Me mantengo cordial, esquivo anzuelos y me despido mientras la energía siga alta.\"",
      "L": [
        "Propón caminar 10 minutos por la calle después de comer.",
        "Acuerda con tu pareja una señal discreta de \"vamos cerrando\".",
        "Deja la noche posterior totalmente libre de compromisos."
      ]
    },
    "pt": {
      "T": "Atrito leve — Combine caminhada breve e noite livre depois",
      "D": "Grande parte do encontro flui bem; ter um desvio na manga e folga à noite protege o humor.",
      "S": "\"Fico gentil, não mordo isca e saio enquanto o clima ainda está ótimo.\"",
      "L": [
        "Sugira dar uma volta de 10 minutos no quarteirão após o almoço.",
        "Combine com seu par um sinal discreto de hora de encerrar.",
        "Deixe a noite pós-encontro completamente livre de tarefas."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Relaxed Family Rhythm — Warm Connection With Healthy Boundaries",
      "D": "You navigate family gatherings with steadiness and warmth. Enjoy the connection while keeping your pacing light.",
      "S": "\"Show up present, stay kind, honor my energy.\"",
      "L": [
        "Share warm curiosity across generations.",
        "Keep pacing visits so everyone leaves smiling.",
        "Enjoy low-pressure post-gathering downtime."
      ]
    },
    "ko": {
      "T": "편안한 가족 리듬 — 따뜻한 교류와 건강한 경계가 잘 서 있습니다",
      "D": "여유롭고 따뜻하게 모임을 즐기는 균형을 잘 잡고 계십니다.",
      "S": "\"온전히 함께하되 내 에너지의 경계도 부드럽게 지킨다.\"",
      "L": [
        "세대 간 따뜻한 호기심으로 기분 좋은 대화를 이끌어 보세요.",
        "모두가 웃을 때 깔끔하게 마무리하는 리듬을 유지하세요.",
        "모임 뒤 편안한 휴식 시간도 넉넉히 챙기세요."
      ]
    },
    "zh": {
      "T": "从容的家庭节奏 — 既有温暖陪伴又守得住自我步调",
      "D": "你在聚会中很稳也很柔和，保持好自己的精力节奏就能好好享受相聚。",
      "S": "“带着温度到场，守着真诚和精力离开。”",
      "L": [
        "多对跨代亲友展现温暖轻松的好奇与倾听。",
        "控制在大家还意犹未尽时舒服告别。",
        "聚会完享受一段零压力的独处慢时光。"
      ]
    },
    "ja": {
      "T": "穏やかな家族リズム — 温かな交流と健やかな境界の両立",
      "D": "落ち着きと温かさで親戚の場を楽しめています。自分のペースを大切に。",
      "S": "「今この場に温かく居て、自分のエネルギーも大切にする。」",
      "L": [
        "世代を超えた和やかな会話を楽しむ。",
        "お互いが笑顔のまま帰れるちょうど良い滞在時間を保つ。",
        "解散後はプレッシャーのないひとり時間でゆっくり休む。"
      ]
    },
    "de": {
      "T": "Entspannter Familien-Rhythmus — Herzlichkeit mit guten Grenzen",
      "D": "Du navigierst Familientreffen gelassen und warmherzig.",
      "S": "„Präsent sein, freundlich bleiben, meine Energie ehren.“",
      "L": [
        "Neugierig und entspannt quer durch die Generationen plaudern.",
        "Besuche so takten, dass alle gern daran zurückdenken.",
        "Danach ganz entspannt durchatmen."
      ]
    },
    "fr": {
      "T": "Rythme familial détendu — Chaleur et limites équilibrées",
      "D": "Vous traversez les réunions avec aplomb et douceur.",
      "S": "« Être présent, rester bienveillant, respecter mon énergie. »",
      "L": [
        "Cultivez une curiosité chaleureuse entre générations.",
        "Dosez la durée pour que chacun parte avec le sourire.",
        "Savourez un retour au calme sans pression."
      ]
    },
    "es": {
      "T": "Ritmo familiar relajado — Cercanía cálida con límites sanos",
      "D": "Transitas encuentros familiares con temple y buen trato.",
      "S": "\"Presente, amable y respetando mi propia energía.\"",
      "L": [
        "Comparte curiosidad genuina entre generaciones.",
        "Mantén visitas bien medidas para irte sonriendo.",
        "Disfruta descanso tranquilo al volver."
      ]
    },
    "pt": {
      "T": "Convívio leve em família — Afeto com limites saudáveis",
      "D": "Você atravessa almoços e festas com equilíbrio e bom humor.",
      "S": "\"Presente, gentil e respeitando meu limite de energia.\"",
      "L": [
        "Mantenha curiosidade afetuosa entre gerações.",
        "Paute visitas bem dosadas para sair ainda bem.",
        "Aproveite descanso leve depois."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_holiday_boundary_prep_v1";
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
      window.gtag('event', "holiday_boundary_prep_complete", {
        tool_slug: "in-law-holiday-boundary-prep",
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
      var shareUrl = "https://dopabrain.com/portal/tools/in-law-holiday-boundary-prep.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "in-law-holiday-boundary-prep",
        filename: "dopabrain-in-law-holiday-boundary-prep-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#a855f7",
        accent2: "#ec4899"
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
