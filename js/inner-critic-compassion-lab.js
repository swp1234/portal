/* Inner Critic & Self-Compassion Reframer (Kristin Neff 3-Pillar + IFS Parts Lens)
 * 100% client-side, XSS-safe (textContent only), privacy-safe, 12-language support.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
  "en": {
    "title": "Inner Critic & Self-Compassion Reframer | DopaBrain",
    "metaDesc": "Free 12-language Inner Critic & Self-Compassion workspace grounded in Kristin Neff's 3-pillar model and IFS parts work.",
    "skip": "Skip to Self-Compassion Lab",
    "back": "← Tools Catalog",
    "langLabel": "Language:",
    "kicker": "SELF-COMPASSION & PARTS WORK LAB",
    "heroTitle": "Inner Critic & Self-Compassion Reframer",
    "heroLead": "Notice the harsh inner voice, understand what protective fear drives it, and rewrite it into a grounded 3-pillar self-compassion response — 100% locally in your browser.",
    "chip1": "5 Critic Archetypes",
    "chip2": "3-Pillar Neff Reframe",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • IDENTIFY THE ACTIVE INNER CRITIC",
    "step1Title": "Which inner critic voice is loudest today?",
    "step1Sub": "Select the archetype that sounds most like your harsh self-talk right now.",
    "inputLabel": "Optional: What harsh sentence is repeating in your mind? (stays 100% local):",
    "reframeBtn": "Build Self-Compassion Reframe",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR 3-PILLAR ALLY RESPONSE",
    "capturedTitle": "Harsh Thought Externalized (Not Your Identity)",
    "intentTitle": "Hidden Protective Intention (IFS Lens)",
    "pillarsTitle": "3-Pillar Self-Compassion Response",
    "allyTitle": "Grounded Inner Ally Statement",
    "storyBtn": "Save 1080×1920 Story Card (PNG)",
    "copyBtn": "Copy Reframe",
    "shareBtn": "Share Tool",
    "bridgeCbtTitle": "CBT Thought Reframer",
    "bridgeCbtDesc": "Fact-check distorted thinking traps with Socratic evidence testing.",
    "bridgeImposterTitle": "Imposter Syndrome Proof Vault",
    "bridgeImposterDesc": "Counter self-doubt with a local vault of your real evidence & wins.",
    "bridgeBoundaryTitle": "Boundary Script Generator",
    "bridgeBoundaryDesc": "Replace guilt and people-pleasing with calm, assertive limits.",
    "refTitle": "Scientific Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer",
    "discText": "This self-compassion tool is an educational reflection exercise inspired by compassion-focused psychology and IFS, not clinical therapy or diagnosis.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Challenge looping negative thoughts",
    "stickySub": "Test cognitive distortions with our Socratic CBT Reframer",
    "stickyBtn": "CBT Reframer →",
    "copied": "Self-compassion reframe copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 Story Card saved!"
  },
  "ko": {
    "title": "내면 비판가 해체 & 자기연민 리프레이머 | DopaBrain",
    "metaDesc": "크리스틴 네프의 자기연민 3요소와 IFS 내면가족체계 관점으로 가혹한 자기비판을 따뜻한 내면 동맹의 언어로 전환하세요.",
    "skip": "자기연민 리프레이머로 이동",
    "back": "← 도구 목록",
    "langLabel": "언어:",
    "kicker": "자기연민 & 내면아이 치유 랩",
    "heroTitle": "내면 비판가 & 자기연민 리프레이머",
    "heroLead": "스스로를 몰아세우는 가혹한 내면의 목소리를 포착하고, 그 뒤에 숨은 보호 의도를 이해한 뒤 3단계 자기연민 응답으로 재구성하세요.",
    "chip1": "5가지 내면 비판가 유형",
    "chip2": "네프 3요소 리프레임",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 오늘 가장 큰 내면 비판가 선택",
    "step1Title": "지금 머릿속에서 어떤 비판의 목소리가 가장 큰가요?",
    "step1Sub": "현재 내 자기비판 패턴과 가장 비슷한 유형을 선택하세요.",
    "inputLabel": "선택: 머릿속에서 맴도는 가혹한 문장 (100% 로컬에만 남음):",
    "reframeBtn": "자기연민 응답 생성하기",
    "resetBtn": "초기화",
    "resultBadge": "2단계 • 나의 3단계 내면 동맹 응답",
    "capturedTitle": "외부화한 비판 문장 (이것은 내 정체성이 아닙니다)",
    "intentTitle": "숨어 있는 보호 의도 (IFS 관점)",
    "pillarsTitle": "3요소 자기연민 재구성",
    "allyTitle": "따뜻하고 단단한 내면 동맹 선언문",
    "storyBtn": "1080×1920 스토리 카드 저장 (PNG)",
    "copyBtn": "응답 복사",
    "shareBtn": "도구 공유",
    "bridgeCbtTitle": "CBT 인지왜곡 리프레이머",
    "bridgeCbtDesc": "소크라테스식 질문으로 흑백논리·파국화를 팩트체크합니다.",
    "bridgeImposterTitle": "가면 증후군 증거 금고",
    "bridgeImposterDesc": "객관적인 성취 기록으로 자기 의심을 차분히 반박합니다.",
    "bridgeBoundaryTitle": "거절·경계선 스크립트 빌더",
    "bridgeBoundaryDesc": "죄책감 대신 명확하고 건강한 대인관계 경계를 세웁니다.",
    "refTitle": "과학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내",
    "discText": "본 자기연민 도구는 심리학 교육용 자기성찰 워크스페이스이며 임상 심리치료나 의학적 진단이 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "stickyTitle": "반복되는 부정적 생각을 점검해 보세요",
    "stickySub": "CBT 인지왜곡 리프레이머로 자동적 사고를 객관화합니다",
    "stickyBtn": "CBT 리프레이머 →",
    "copied": "자기연민 응답을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 스토리 카드를 저장했습니다!"
  },
  "zh": {
    "title": "内在批评者与自我关怀重构器 | DopaBrain",
    "metaDesc": "基于克里斯汀·内夫自我关怀三支柱与IFS内在家庭系统视角的12语言练习区，在本地把苛刻自责转化为温和而坚定的内在盟友回应。",
    "skip": "跳至自我关怀练习区",
    "back": "← 工具目录",
    "langLabel": "语言：",
    "kicker": "自我关怀与内在部分探索实验室",
    "heroTitle": "内在批评者与自我关怀重构器",
    "heroLead": "察觉脑海中苛刻的自责声音，读懂它背后试图保护你的恐惧，并用自我关怀三支柱重写为脚踏实地的回应——100% 在本地浏览器运行。",
    "chip1": "5种内在批评原型",
    "chip2": "Neff三支柱重构",
    "chip3": "100% 本地私密",
    "step1Badge": "第 1 步 • 识别此刻最响亮的内在批评者",
    "step1Title": "今天脑海里哪种批评声音最大？",
    "step1Sub": "选择最贴近你此刻苛刻自我对话的原型。",
    "inputLabel": "可选：脑海中反复出现的一句自责的话（100% 仅存本地）：",
    "reframeBtn": "生成自我关怀回应",
    "resetBtn": "重置",
    "resultBadge": "第 2 步 • 你的三支柱内在盟友回应",
    "capturedTitle": "已外化的苛刻念头（这不等于真实的你）",
    "intentTitle": "隐藏的保护意图（IFS 视角）",
    "pillarsTitle": "自我关怀三支柱重构",
    "allyTitle": "温和稳固的内在盟友宣言",
    "storyBtn": "保存 1080×1920 卡片 (PNG)",
    "copyBtn": "复制回应",
    "shareBtn": "分享工具",
    "bridgeCbtTitle": "CBT 认知扭曲重构器",
    "bridgeCbtDesc": "用苏格拉底式提问检验非黑即白与灾难化思维。",
    "bridgeImposterTitle": "冒充者综合征证据库",
    "bridgeImposterDesc": "用真实的成就记录本地反驳自我怀疑。",
    "bridgeBoundaryTitle": "边界话术生成器",
    "bridgeBoundaryDesc": "用冷静坚定的边界取代讨好与内疚。",
    "refTitle": "科学理论框架与参考文献",
    "discTitle": "编辑与自我反思声明",
    "discText": "本自我关怀练习受慈悲聚焦心理学与IFS启发，仅为教育性自我反思工具，不替代临床心理治疗或诊断。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "stickyTitle": "想继续挑战循环的消极想法？",
    "stickySub": "使用苏格拉底式 CBT 重构器检验自动化思维",
    "stickyBtn": "CBT 重构 →",
    "copied": "已复制自我关怀回应！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 分享卡片！"
  },
  "ja": {
    "title": "インナー・クリティック＆セルフコンパッション変換ツール | DopaBrain",
    "metaDesc": "クリスティン・ネフの3要素モデルとIFS（内的家族システム）に基づき、厳しい自己批判を温かい内的味方の言葉へローカル変換する12言語ワークスペース。",
    "skip": "セルフコンパッション・ラボへ",
    "back": "← ツール一覧",
    "langLabel": "言語：",
    "kicker": "セルフコンパッション＆パーツワーク・ラボ",
    "heroTitle": "内なる批判者＆セルフコンパッション",
    "heroLead": "厳しい内なる批判の声に気づき、その裏にある「守ろうとする恐れ」を理解したうえで、3つの柱に基づく温かいセルフコンパッション応答へ書き換えます。",
    "chip1": "5つの批判者タイプ",
    "chip2": "ネフの3要素リフレーム",
    "chip3": "100% ローカル非公開",
    "step1Badge": "ステップ 1 • 今いちばん強い内なる批判者を選ぶ",
    "step1Title": "今、頭の中でどの批判者の声が一番大きいですか？",
    "step1Sub": "今の自己批判パターンに最も近いアーキタイプを選んでください。",
    "inputLabel": "任意：頭の中で繰り返されている厳しい言葉（100%ローカル保存）：",
    "reframeBtn": "セルフコンパッション応答を作成",
    "resetBtn": "リセット",
    "resultBadge": "ステップ 2 • 3つの柱による味方のレスポンス",
    "capturedTitle": "外在化した思考（あなた自身の本質ではありません）",
    "intentTitle": "隠れた保護の意図（IFSの視点）",
    "pillarsTitle": "セルフコンパッション3要素リフレーム",
    "allyTitle": "落ち着いた内なる味方の宣言",
    "storyBtn": "1080×1920 カード保存 (PNG)",
    "copyBtn": "応答をコピー",
    "shareBtn": "ツールを共有",
    "bridgeCbtTitle": "CBT 認知の歪みリフレーマー",
    "bridgeCbtDesc": "ソクラテス式質問で白黒思考や破局化を客観検証します。",
    "bridgeImposterTitle": "インポスター症候群・根拠ログ",
    "bridgeImposterDesc": "実際の成果の記録で根拠のない自己疑念を静かに反証します。",
    "bridgeBoundaryTitle": "境界線スクリプトビルダー",
    "bridgeBoundaryDesc": "罪悪感や過剰適応を、落ち着いた境界線の言葉へ置き換えます。",
    "refTitle": "科学的フレームワーク・参考文献",
    "discTitle": "編集および自己理解に関するご案内",
    "discText": "本ワークスペースは心理学的な自己理解・教育目的の演習であり、臨床心理療法や医療診断ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "stickyTitle": "繰り返す否定的な思考を見直したいですか？",
    "stickySub": "CBTリフレーマーで自動思考の根拠を確かめます",
    "stickyBtn": "CBT変換へ →",
    "copied": "セルフコンパッション応答をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 カードを保存しました！"
  },
  "de": {
    "title": "Innerer Kritiker & Selbstmitgefühl-Lab | DopaBrain",
    "metaDesc": "Kostenloses 12-Sprachen-Lab auf Basis von Kristin Neffs 3-Säulen-Modell und IFS-Anteilearbeit. Verwandle harte Selbstkritik lokal in geerdetes Selbstmitgefühl.",
    "skip": "Zum Selbstmitgefühl-Lab springen",
    "back": "← Katalog",
    "langLabel": "Sprache:",
    "kicker": "SELBSTMITGEFÜHL & ANTEILEARBEIT",
    "heroTitle": "Innerer Kritiker & Selbstmitgefühl",
    "heroLead": "Nimm die harte innere Stimme wahr, erkenne ihre schützende Angst dahinter und formuliere eine geerdete Antwort aus 3 Säulen des Selbstmitgefühls — 100% lokal im Browser.",
    "chip1": "5 Kritiker-Archetypen",
    "chip2": "3-Säulen-Reframe (Neff)",
    "chip3": "100% Privat (Lokal)",
    "step1Badge": "SCHRITT 1 • AKTIVEN INNEREN KRITIKER ERKENNEN",
    "step1Title": "Welche innere Kritiker-Stimme ist heute am lautesten?",
    "step1Sub": "Wähle den Archetyp, der deinem aktuellen inneren Monolog am ehesten ähnelt.",
    "inputLabel": "Optional: Welcher harte Satz wiederholt sich im Kopf? (bleibt 100% lokal):",
    "reframeBtn": "Mitgefühls-Antwort erstellen",
    "resetBtn": "Zurücksetzen",
    "resultBadge": "SCHRITT 2 • DEINE 3-SÄULEN-VERBÜNDETEN-ANTWORT",
    "capturedTitle": "Harter Gedanke externalisiert (nicht deine Identität)",
    "intentTitle": "Verborgene Schutzabsicht (IFS-Perspektive)",
    "pillarsTitle": "Antwort nach den 3 Säulen des Selbstmitgefühls",
    "allyTitle": "Geerdete innere Verbündeten-Aussage",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Antwort kopieren",
    "shareBtn": "Tool teilen",
    "bridgeCbtTitle": "KVT-Gedanken-Reframer",
    "bridgeCbtDesc": "Prüfe kognitive Verzerrungen mit sokratischer Evidenz.",
    "bridgeImposterTitle": "Imposter-Beweis-Tresor",
    "bridgeImposterDesc": "Setze Selbstzweifeln eigene echte Erfolge entgegen.",
    "bridgeBoundaryTitle": "Grenzen-Skript-Builder",
    "bridgeBoundaryDesc": "Ersetze Schuldgefühle durch ruhige, klare Abgrenzung.",
    "refTitle": "Wissenschaftliche Modelle & Quellen",
    "discTitle": "Redaktioneller Selbstreflexions-Hinweis",
    "discText": "Dieses Werkzeug dient der pädagogischen Selbstreflexion nach Prinzipien von Selbstmitgefühl und IFS, ersetzt aber keine klinische Therapie oder Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "stickyTitle": "Kreisende negative Gedanken hinterfragen?",
    "stickySub": "Prüfe Denkmuster mit unserem sokratischen KVT-Reframer",
    "stickyBtn": "KVT-Reframer →",
    "copied": "Selbstmitgefühls-Antwort kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 Karte gespeichert!"
  },
  "fr": {
    "title": "Critique Intérieur et Autocompassion | DopaBrain",
    "metaDesc": "Espace gratuit en 12 langues inspiré des 3 piliers de Kristin Neff et du modèle IFS pour transformer l’autocritique sévère en soutien intérieur apaisé.",
    "skip": "Aller au labo d’autocompassion",
    "back": "← Catalogue",
    "langLabel": "Langue :",
    "kicker": "LABO AUTOCOMPASSION & TRAVAIL DES PARTS",
    "heroTitle": "Critique Intérieur & Autocompassion",
    "heroLead": "Repérez votre voix intérieure sévère, comprenez la peur protectrice qui l’anime et réécrivez-la en une réponse d’autocompassion en 3 piliers — 100% en local.",
    "chip1": "5 Archétypes Critiques",
    "chip2": "3 Piliers de Neff",
    "chip3": "100% Privé (Local)",
    "step1Badge": "ÉTAPE 1 • IDENTIFIER LE CRITIQUE INTÉRIEUR ACTIF",
    "step1Title": "Quelle voix critique résonne le plus fort aujourd’hui ?",
    "step1Sub": "Choisissez l’archétype qui ressemble le plus à votre discours intérieur actuel.",
    "inputLabel": "Facultatif : quelle phrase dure tourne en boucle ? (reste 100% local) :",
    "reframeBtn": "Générer une réponse bienveillante",
    "resetBtn": "Réinitialiser",
    "resultBadge": "ÉTAPE 2 • VOTRE RÉPONSE ALLIÉE EN 3 PILIERS",
    "capturedTitle": "Pensée dure externalisée (ce n’est pas votre identité)",
    "intentTitle": "Intention protectrice cachée (Approche IFS)",
    "pillarsTitle": "Réponse d’Autocompassion en 3 Piliers",
    "allyTitle": "Déclaration d’Allié Intérieur Ancrée",
    "storyBtn": "Enregistrer carte 1080×1920 (PNG)",
    "copyBtn": "Copier",
    "shareBtn": "Partager",
    "bridgeCbtTitle": "Recadrage Cognitif TCC",
    "bridgeCbtDesc": "Testez les pièges mentaux par le questionnement socratique.",
    "bridgeImposterTitle": "Coffre à Preuves (Imposteur)",
    "bridgeImposterDesc": "Répondez au doute par vos réalisations concrètes en local.",
    "bridgeBoundaryTitle": "Constructeur de Limites",
    "bridgeBoundaryDesc": "Remplacez la culpabilité par des limites calmes et fermes.",
    "refTitle": "Cadres Scientifiques & Références",
    "discTitle": "Avertissement d’Auto-Réflexion",
    "discText": "Cet exercice s’inspire de la psychologie de l’autocompassion et de l’IFS à des fins éducatives ; il ne remplace ni un diagnostic ni une thérapie clinique.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "stickyTitle": "Remettre en question les pensées négatives en boucle ?",
    "stickySub": "Testez les distorsions cognitives avec notre outil TCC",
    "stickyBtn": "Reframer TCC →",
    "copied": "Réponse d’autocompassion copiée !",
    "shared": "Lien copié !",
    "savedCard": "Carte 1080×1920 enregistrée !"
  },
  "es": {
    "title": "Reencuadre del Crítico Interno y Autocompasión | DopaBrain",
    "metaDesc": "Herramienta gratuita en 12 idiomas para transformar la autocrítica severa con 5 arquetipos y los 3 pilares de autocompasión de Kristin Neff.",
    "skip": "Ir al laboratorio de autocompasión",
    "back": "← Catálogo de herramientas",
    "langLabel": "Idioma:",
    "kicker": "LABORATORIO DE COMPASIÓN BASADO EN IFS Y NEFF",
    "heroTitle": "Laboratorio del Crítico Interno",
    "heroLead": "La voz más dura en tu cabeza suele ser un protector torpe intentando evitar vergüenza o fracaso. Identifica qué arquetipo habla hoy y reencuádralo con los 3 pilares de autocompasión.",
    "chip1": "5 arquetipos críticos",
    "chip2": "3 pilares de Neff",
    "chip3": "100% privado (local)",
    "step1Badge": "PASO 1 • IDENTIFICA LA VOZ INTERIOR",
    "step1Title": "¿Qué crítico interno suena más fuerte hoy?",
    "step1Sub": "Elige la voz más parecida al pensamiento que te castiga ahora.",
    "inputLabel": "Opcional: frase cruda que está repitiendo esa voz (nunca sale del navegador):",
    "reframeBtn": "Reencuadrar con Autocompasión",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASO 2 • TU REENCUADRE COMPASIVO",
    "capturedTitle": "Pensamiento Crítico Capturado",
    "intentTitle": "Intención Protectora Oculta (IFS)",
    "pillarsTitle": "Reencuadre en 3 Pilares de Autocompasión",
    "allyTitle": "Declaración de Aliado Interior",
    "storyBtn": "Guardar Tarjeta de Compasión 1080×1920 (PNG)",
    "copyBtn": "Copiar Reencuadre",
    "shareBtn": "Compartir",
    "bridgeCbtTitle": "Reencuadre de Distorsiones TCC",
    "bridgeCbtDesc": "Cuestiona pensamientos todo-o-nada y lectura de mente.",
    "bridgeImposterTitle": "Auditoría Síndrome del Impostor",
    "bridgeImposterDesc": "Separa los hechos reales de las narrativas internas de duda.",
    "bridgeBoundaryTitle": "Generador de Límites Sanos",
    "bridgeBoundaryDesc": "Di no sin que tu crítico interno te llene de culpa.",
    "refTitle": "Referencias en Psicología Compasiva",
    "discTitle": "Aviso de autorreflexión editorial",
    "discText": "Este espacio usa marcos de autocompasión consciente (Kristin Neff) e IFS para reflexión cotidiana; no reemplaza terapia clínica.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "stickyTitle": "¿Tu crítico alimenta ansiedad por complacer a todos?",
    "stickySub": "Combina esto con nuestros Guiones de Límites Sin Culpa",
    "stickyBtn": "Guiones sin culpa →",
    "copied": "¡Reencuadre compasivo copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta 1080×1920 guardada!"
  },
  "pt": {
    "title": "Laboratório do Crítico Interno e Autocompaixão | DopaBrain",
    "metaDesc": "Ferramenta gratuita em 12 idiomas para ressignificar a voz autocrítica severa com 5 arquétipos protetores e os 3 pilares de Kristin Neff.",
    "skip": "Ir para o laboratório de autocompaixão",
    "back": "← Catálogo de Ferramentas",
    "langLabel": "Idioma:",
    "kicker": "LABORATÓRIO DE COMPAIXÃO BASEADO EM IFS E NEFF",
    "heroTitle": "Laboratório do Crítico Interno",
    "heroLead": "A voz mais dura na sua cabeça costuma ser um protetor desajeitado tentando evitar vergonha ou fracasso. Identifique o arquétipo falando hoje e transforme-o com os 3 pilares da autocompaixão.",
    "chip1": "5 arquétipos críticos",
    "chip2": "3 pilares de Neff",
    "chip3": "100% privado (local)",
    "step1Badge": "PASSO 1 • IDENTIFIQUE A VOZ INTERNA",
    "step1Title": "Qual crítico interno está falando mais alto hoje?",
    "step1Sub": "Escolha a voz mais parecida com a cobrança que pesa agora.",
    "inputLabel": "Opcional: frase exata que essa voz está repetindo (nunca sai do navegador):",
    "reframeBtn": "Ressignificar com Autocompaixão",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASSO 2 • SEU REENQUADRAMENTO COMPASSIVO",
    "capturedTitle": "Pensamento Crítico Capturado",
    "intentTitle": "Intenção Protetora Oculta (IFS)",
    "pillarsTitle": "Reenquadramento nos 3 Pilares da Autocompaixão",
    "allyTitle": "Declaração do Aliado Interior",
    "storyBtn": "Salvar Card de Compaixão 1080×1920 (PNG)",
    "copyBtn": "Copiar Texto",
    "shareBtn": "Compartilhar",
    "bridgeCbtTitle": "Reenquadramento TCC",
    "bridgeCbtDesc": "Questione pensamentos tudo-ou-nada e catastrofização.",
    "bridgeImposterTitle": "Auditoria Síndrome do Impostor",
    "bridgeImposterDesc": "Separe conquistas reais das narrativas de autossabotagem.",
    "bridgeBoundaryTitle": "Gerador de Limites Saudáveis",
    "bridgeBoundaryDesc": "Diga não sem deixar o crítico interno gerar culpa.",
    "refTitle": "Referências Científicas",
    "discTitle": "Aviso de autorreflexão editorial",
    "discText": "Este espaço utiliza princípios de autocompaixão (Kristin Neff) e IFS para reflexão cotidiana. Não substitui terapia clínica.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "stickyTitle": "Seu crítico gera culpa toda vez que você coloca limites?",
    "stickySub": "Combine com nosso Gerador de Limites Sem Culpa",
    "stickyBtn": "Limites sem culpa →",
    "copied": "Reenquadramento copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card 1080×1920 salvo!"
  },
  "ru": {
    "title": "Внутренний критик и самосострадание | DopaBrain",
    "heroTitle": "Внутренний критик и самосострадание",
    "reframeBtn": "Создать ответ поддержки",
    "resetBtn": "Сбросить",
    "storyBtn": "Сохранить карточку (PNG)",
    "copyBtn": "Копировать",
    "shareBtn": "Поделиться",
    "back": "← Каталог",
    "stickyBtn": "КПТ-рефрейминг →"
  },
  "hi": {
    "title": "इनर क्रिटिक और सेल्फ-कंपैशन रिफ्रेमर | DopaBrain",
    "heroTitle": "इनर क्रिटिक और आत्म-करुणा लैब",
    "reframeBtn": "आत्म-करुणा उत्तर बनाएं",
    "resetBtn": "रीसेट",
    "storyBtn": "1080×1920 कार्ड सेव करें (PNG)",
    "copyBtn": "कॉपी करें",
    "shareBtn": "शेयर करें",
    "back": "← टूल्स कैटलॉग",
    "stickyBtn": "CBT रिफ्रेमर →"
  },
  "id": {
    "title": "Reframer Kritik Batin & Welas Asih Diri | DopaBrain",
    "heroTitle": "Lab Kritik Batin & Self-Compassion",
    "reframeBtn": "Buat Respons Welas Asih",
    "resetBtn": "Reset",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin",
    "shareBtn": "Bagikan",
    "back": "← Katalog Alat",
    "stickyBtn": "Reframer CBT →"
  },
  "tr": {
    "title": "İç Eleştirmen ve Öz Şefkat Laboratuvarı | DopaBrain",
    "heroTitle": "İç Eleştirmen ve Öz Şefkat",
    "reframeBtn": "Öz Şefkat Yanıtı Oluştur",
    "resetBtn": "Sıfırla",
    "storyBtn": "1080×1920 Kartı Kaydet (PNG)",
    "copyBtn": "Kopyala",
    "shareBtn": "Paylaş",
    "back": "← Katalog",
    "stickyBtn": "BDT Aracı →"
  }
};

  var ARCHETYPES = [
  {
    "id": "perfectionist",
    "emoji": "🎯",
    "name": {
      "en": "The Perfectionist",
      "ko": "완벽주의 감시자",
      "zh": "完美主义监工",
      "ja": "完璧主義の監視者",
      "de": "Der Perfektionist",
      "fr": "Le Perfectionniste",
      "es": "El Perfeccionista",
      "pt": "O Perfeccionista"
    },
    "cue": {
      "en": "\"One flaw ruins everything. Nothing is ever good enough.\"",
      "ko": "\"작은 실수 하나가 전부를 망쳤어. 아직 한참 부족해.\"",
      "zh": "“一个小失误就毁了全部，永远都不够好。”",
      "ja": "「小さなミスひとつで台無しだ。まだ全然足りない。」",
      "de": "„Ein Fehler ruiniert alles. Nichts ist jemals gut genug.“",
      "fr": "« Une seule erreur gâche tout. Ce n’est jamais assez bien. »",
      "es": "«Un solo error arruina todo. Nada es suficiente.»",
      "pt": "“Um único erro estraga tudo. Nunca está bom o bastante.”"
    },
    "desc": {
      "en": "Sets impossibly high bars and treats ordinary learning curves as personal failure.",
      "ko": "비현실적으로 높은 기준을 세우고 자연스러운 시행착오를 개인의 결함으로 몰아갑니다.",
      "zh": "设定高不可攀的标准，把正常的试错成长当成个人缺陷。",
      "ja": "非現実的な高い基準を掲げ、自然な試行錯誤を個人の欠陥として責め立てます。",
      "de": "Setzt unerreichbare Maßstäbe und wertet normale Lernkurven als persönliches Versagen.",
      "fr": "Place la barre à un niveau impossible et traite l’apprentissage normal comme un échec personnel.",
      "es": "Fija listones imposibles y trata la curva normal de aprendizaje como fracaso personal.",
      "pt": "Cria réguas impossíveis e trata a curva normal de aprendizado como falha pessoal."
    },
    "intent": {
      "en": "This part is actually trying to protect you from public shame, rejection, or criticism by demanding flawlessness beforehand.",
      "ko": "이 내면 파트는 사실 남들의 비난이나 거절, 수치심으로부터 당신을 미리 방어하려고 완벽을 강요하고 있습니다.",
      "zh": "你体内的这一部分其实是在用“事先要求完美”的方式，试图保护你免受公开羞愧、拒绝或批评。",
      "ja": "このパーツは実は、他人からの非難や拒絶・恥からあなたを事前に守ろうとして完璧さを要求しています。",
      "de": "Dieser innere Anteil möchte dich eigentlich vor öffentlicher Scham, Ablehnung oder Kritik schützen, indem er Makellosigkeit erzwingt.",
      "fr": "Cette part essaie en réalité de vous protéger de la honte, du rejet ou des critiques en exigeant la perfection à l’avance.",
      "es": "En el fondo intenta protegerte de la vergüenza pública, el rechazo o la crítica exigiendo cero fallos por adelantado.",
      "pt": "No fundo tenta proteger você da vergonha pública, rejeição ou crítica exigindo perfeição prévia."
    },
    "pillars": {
      "en": [
        "Mindfulness: \"I notice my Perfectionist part is loud right now because this outcome matters to me.\"",
        "Common Humanity: \"Every skilled human iterates through messy drafts — flawless performance does not exist.\"",
        "Self-Kindness: \"Done, honest, and learning beats paralyzed by impossible standards.\""
      ],
      "ko": [
        "마음챙김: \"이 일이 중요하기 때문에 지금 완벽주의 파트가 유독 크게 걱정하고 있구나.\"",
        "보편적 인간성: \"숙련된 사람들도 모두 엉성한 초안과 실수를 거쳐 성장한다. 무결점은 환상이다.\"",
        "자기친절: \"불가능한 완벽함 때문에 멈추기보다, 정직하게 시도하고 배우는 내가 훨씬 용감하다.\""
      ],
      "zh": [
        "正念觉察：“我注意到完美主义部分现在很焦虑，因为这件事对我确实重要。”",
        "共通人性：“所有熟练的人都经历过粗糙的草稿和失误，绝对无瑕并不存在。”",
        "自我善意：“坦诚完成并从中学习，远胜于被不可能的标准彻底瘫痪。”"
      ],
      "ja": [
        "マインドフルネス：「この結果が大切だからこそ、完璧主義パーツが今強く心配しているのだと気づく。」",
        "共通の人間性：「熟練した人も皆、荒削りな下書きや失敗を経て成長する。完全無欠は存在しない。」",
        "自分への優しさ：「不可能な完璧さで立ち止まるより、誠実に試して学ぶ姿勢の方がずっと価値がある。」"
      ],
      "de": [
        "Achtsamkeit: „Ich bemerke, wie laut mein Perfektionist gerade ist, weil mir das Ergebnis wichtig ist.“",
        "Geteilte Menschlichkeit: „Jeder erfahrene Mensch lernt über unperfekte Entwürfe — Fehlerfreiheit existiert nicht.“",
        "Selbstfreundlichkeit: „Ehrlich erledigt und lernend ist besser als durch unmögliche Ansprüche blockiert.“"
      ],
      "fr": [
        "Pleine conscience : « Je remarque que ma part perfectionniste parle fort parce que ce résultat compte pour moi. »",
        "Humanité commune : « Tout être humain compétent passe par des brouillons imparfaits — la perfection n’existe pas. »",
        "Bienveillance envers soi : « Fait honnêtement et apprenant vaut mieux que paralysé par des exigences impossibles. »"
      ],
      "es": [
        "Atención plena: «Noto que mi parte Perfeccionista habla fuerte porque este resultado me importa.»",
        "Humanidad compartida: «Toda persona hábil mejora mediante borradores imperfectos.»",
        "Amabilidad: «Hecho, honesto y aprendiendo vale más que paralizado por un estándar imposible.»"
      ],
      "pt": [
        "Atenção plena: “Percebo minha parte Perfeccionista falando alto porque este resultado importa para mim.”",
        "Humanidade comum: “Qualquer pessoa habilidosa evolui por meio de rascunhos imperfeitos.”",
        "Autobondade: “Feito, honesto e aprendendo vence ficar paralisado por padrões impossíveis.”"
      ]
    },
    "ally": {
      "en": "I thank my Perfectionist part for wanting to keep me safe, and I choose \"good enough and growing\" today.",
      "ko": "나를 지키려 애쓴 완벽주의 파트에게 고맙지만, 오늘 나는 완벽 대신 \"충분히 괜찮고 성장하는 나\"를 선택한다.",
      "zh": "谢谢完美主义部分想保护我，但今天我选择“足够好且在成长”的自己。",
      "ja": "守ろうとしてくれた完璧主義パーツに感謝しつつ、今日は完璧ではなく「十分よくやっていて成長中の私」を選ぶ。",
      "de": "Ich danke meinem Perfektionisten-Anteil für seinen Schutzwillen und wähle heute „gut genug und lernend“.",
      "fr": "Je remercie ma part perfectionniste de vouloir me protéger, et je choisis aujourd’hui « assez bien et en progression ».",
      "es": "Agradezco a mi Perfeccionista querer cuidarme, y hoy elijo «suficientemente bueno y en crecimiento».",
      "pt": "Agradeço ao meu Perfeccionista por querer me proteger e hoje escolho “bom o bastante e em evolução”."
    }
  },
  {
    "id": "taskmaster",
    "emoji": "⏱️",
    "name": {
      "en": "The Taskmaster",
      "ko": "채찍질 감독관",
      "zh": "严苛监工",
      "ja": "鞭打ち監督官",
      "de": "Der Antreiber",
      "fr": "Le Contremaître",
      "es": "El Capataz",
      "pt": "O Feitor Implacável"
    },
    "cue": {
      "en": "\"You are lazy. Rest is only allowed after every list is empty.\"",
      "ko": "\"넌 너무 게을러. 할 일을 다 끝내기 전엔 쉴 자격이 없어.\"",
      "zh": "“你太懒了，清空所有待办前不准休息。”",
      "ja": "「お前は怠け者だ。リストを全部片づけるまで休む資格はない。」",
      "de": "„Du bist faul. Pause gibt es erst, wenn jede Liste leer ist.“",
      "fr": "« Tu es paresseux. Le repos n’est permis qu’une fois toutes les listes vides. »",
      "es": "«Eres vago/a. Solo descansas cuando toda la lista esté vacía.»",
      "pt": "“Você é preguiçoso(a). Só merece descansar quando zerar a lista.”"
    },
    "desc": {
      "en": "Equates your entire human worth with nonstop output and treats fatigue as moral weakness.",
      "ko": "인간으로서의 가치를 오직 끊임없는 생산성과 성과로만 평가하며 피로를 나태함으로 낙인찍습니다.",
      "zh": "把你整个人生价值完全捆绑在不停产出上，将疲惫视为道德软弱。",
      "ja": "人間の価値を途切れない生産性だけで測り、疲労を怠慢の印のように責めます。",
      "de": "Setzt deinen gesamten Menschenwert mit Dauerleistung gleich und deutet Müdigkeit als Schwäche.",
      "fr": "Réduit toute votre valeur humaine à la productivité continue et juge la fatigue comme une faiblesse morale.",
      "es": "Iguala tu valor humano completo a producir sin parar y trata el cansancio como debilidad moral.",
      "pt": "Iguala todo o seu valor humano a produtividade infinita e trata o cansaço como defeito moral."
    },
    "intent": {
      "en": "This part fears that if you slow down for even one hour, you will fall behind, lose stability, or become unworthy.",
      "ko": "이 파트는 잠시라도 속도를 늦추면 뒤처지거나 안전과 인정을 잃을까 봐 두려워하며 당신을 몰아붙입니다.",
      "zh": "这一部分害怕只要你放慢一小时，就会落后、失去稳定或变得不再被认可。",
      "ja": "このパーツは、一時間でもペースを落とせば遅れを取り、安定や価値を失うのではないかと恐れています。",
      "de": "Dieser Anteil fürchtet, dass schon eine Stunde Pause bedeutet, zurückzufallen oder Sicherheit zu verlieren.",
      "fr": "Cette part craint que ralentir même une heure ne vous fasse prendre du retard ou perdre votre stabilité.",
      "es": "Teme que si bajas el ritmo aunque sea una hora te quedes atrás, pierdas estabilidad o valgas menos.",
      "pt": "Teme que se você desacelerar por uma hora fique para trás, perca segurança ou perca valor."
    },
    "pillars": {
      "en": [
        "Mindfulness: \"I hear urgency and exhaustion colliding inside me right now.\"",
        "Common Humanity: \"Humans are cyclical organisms, not machines — recovery is part of sustainable work.\"",
        "Self-Kindness: \"My worth does not drop to zero when I pause to refuel my nervous system.\""
      ],
      "ko": [
        "마음챙김: \"지금 내 안에서 조급함과 깊은 피로가 동시에 부딪히고 있다는 걸 알아차린다.\"",
        "보편적 인간성: \"인간은 기계가 아니라 리듬을 가진 생명체다. 회복 없이는 지속 가능한 성과도 없다.\"",
        "자기친절: \"잠시 쉬어간다고 해서 내 가치나 성실함이 사라지지 않는다. 휴식도 책임 있는 선택이다.\""
      ],
      "zh": [
        "正念觉察：“我听见内心的紧迫感和深层疲惫正在同时冲撞。”",
        "共通人性：“人类是有节律的生命体而不是机器——恢复是可持续工作的组成部分。”",
        "自我善意：“停下来给神经系统充能时，我的价值并不会归零。”"
      ],
      "ja": [
        "マインドフルネス：「今、自分の中で焦りと深い疲労が同時にぶつかっているのに気づく。」",
        "共通の人間性：「人間は機械ではなくリズムを持つ生き物だ。回復は持続可能な働きの大切な一部。」",
        "自分への優しさ：「神経を休めるために立ち止まっても、私の価値がゼロになるわけではない。」"
      ],
      "de": [
        "Achtsamkeit: „Ich nehme wahr, wie Dringlichkeit und Erschöpfung gerade in mir aufeinanderprallen.“",
        "Geteilte Menschlichkeit: „Menschen arbeiten zyklisch, nicht wie Maschinen — Erholung gehört zu nachhaltiger Leistung.“",
        "Selbstfreundlichkeit: „Mein Wert fällt nicht auf null, wenn ich pausiere, um mein Nervensystem aufzutanken.“"
      ],
      "fr": [
        "Pleine conscience : « J’entends l’urgence et l’épuisement s’entrechoquer en moi en ce moment. »",
        "Humanité commune : « L’être humain est cyclique, pas une machine — la récupération fait partie du travail durable. »",
        "Bienveillance envers soi : « Ma valeur ne tombe pas à zéro quand je m’arrête pour recharger mon système nerveux. »"
      ],
      "es": [
        "Atención plena: «Oigo urgencia y agotamiento chocando dentro de mí ahora.»",
        "Humanidad compartida: «Somos organismos cíclicos, no máquinas; descansar sostiene el trabajo.»",
        "Amabilidad: «Mi valor no baja a cero cuando paro a recargar mi sistema nervioso.»"
      ],
      "pt": [
        "Atenção plena: “Sinto urgência e exaustão colidindo aqui dentro agora.”",
        "Humanidade comum: “Humanos são cíclicos, não máquinas — recuperação faz parte do trabalho sustentável.”",
        "Autobondade: “Meu valor não zera quando pauso para reabastecer meu sistema nervoso.”"
      ]
    },
    "ally": {
      "en": "Rest is not the enemy of my goals — it is the fuel that lets me show up steady tomorrow.",
      "ko": "휴식은 목표의 적이 아니라, 내일 다시 흔들리지 않고 나아가기 위한 필수 연료다.",
      "zh": "休息不是目标的敌人，而是让我明天依然稳健前行的燃料。",
      "ja": "休息は目標の敵ではなく、明日また安定して力を発揮するための燃料だ。",
      "de": "Ruhe ist nicht der Feind meiner Ziele — sie ist der Treibstoff, mit dem ich morgen stabil da bin.",
      "fr": "Le repos n’est pas l’ennemi de mes objectifs — c’est le carburant qui me permet d’avancer sereinement demain.",
      "es": "Descansar no es enemigo de mis metas: es el combustible para volver firme mañana.",
      "pt": "Descansar não é inimigo dos meus objetivos — é o combustível que me mantém firme amanhã."
    }
  },
  {
    "id": "guilt_tripper",
    "emoji": "⚖️",
    "name": {
      "en": "The Guilt-Tripper",
      "ko": "죄책감 재판관",
      "zh": "内疚审判官",
      "ja": "罪悪感の裁判官",
      "de": "Der Schuld-Richter",
      "fr": "Le Juge de Culpabilité",
      "es": "El Culpabilizador",
      "pt": "O Cobrador da Culpa"
    },
    "cue": {
      "en": "\"You let people down. You should have known better back then.\"",
      "ko": "\"네가 사람들을 실망시켰어. 그때 더 잘했어야지.\"",
      "zh": "“你让大家失望了，当时你本该更懂事的。”",
      "ja": "「みんなを失望させた。あの時もっと上手くやれたはずだ。」",
      "de": "„Du hast andere enttäuscht. Damals hättest du es besser wissen müssen.“",
      "fr": "« Tu as déçu les gens. Tu aurais dû faire mieux à l’époque. »",
      "es": "«Decepcionaste a la gente. Debiste haberlo sabido entonces.»",
      "pt": "“Você decepcionou todo mundo. Deveria ter previsto isso antes.”"
    },
    "desc": {
      "en": "Replays past mistakes on an endless loop, confusing healthy repair with permanent self-punishment.",
      "ko": "과거의 실수를 끝없이 재상영하며, 건강한 반성과 영원한 자기처벌을 혼동합니다.",
      "zh": "无休止地回放过去失误，把健康弥补与永久自我惩罚混为一谈。",
      "ja": "過去の失敗を延々と再生し続け、健全な修復と終わりのない自己処罰を取り違えます。",
      "de": "Spielt alte Fehler endlos ab und verwechselt Wiedergutmachung mit dauerhafter Selbstbestrafung.",
      "fr": "Rejoue les erreurs passées en boucle et confond réparation saine et autopunition perpétuelle.",
      "es": "Repite errores pasados en bucle confundiendo reparar sanamente con castigarse de por vida.",
      "pt": "Reprise erros passados em loop, confundindo reparação saudável com punição perpétua."
    },
    "intent": {
      "en": "This part cares deeply about integrity and connection, and believes harsh guilt is the only way to keep you from hurting others.",
      "ko": "이 파트는 관계와 도덕성을 소중히 여기며, 강한 죄책감으로 괴롭혀야만 실수를 반복하지 않을 거라 믿고 있습니다.",
      "zh": "这一部分非常看重诚信与关系，误以为只有用强烈的内疚折磨你，才能防止你再伤害他人。",
      "ja": "このパーツは誠実さとつながりを大切にしており、強い罪悪感で縛らないと同じ過ちを防ぐことができないと信じています。",
      "de": "Dieser Anteil schätzt Integrität und Verbundenheit sehr und glaubt, nur harte Schuld bewahre dich vor weiteren Fehlern.",
      "fr": "Cette part tient profondément à l’intégrité et croit qu’une culpabilité sévère est le seul moyen d’éviter de blesser autrui.",
      "es": "Valora muchísimo la integridad y los vínculos, y cree que la culpa dura es el único freno para no herir a nadie.",
      "pt": "Preza muito pela integridade e pelas relações, achando que culpa pesada impede você de machucar outros."
    },
    "pillars": {
      "en": [
        "Mindfulness: \"This pang of regret shows I have empathy — it does not mean I am irredeemable.\"",
        "Common Humanity: \"Every caring person makes missteps with the limited information they had at the time.\"",
        "Self-Kindness: \"I can take one clean repair step or extract one lesson, and release endless self-trial.\""
      ],
      "ko": [
        "마음챙김: \"이 후회와 쓰라림은 내게 공감과 양심이 살아있다는 증거이지, 내가 나쁜 사람이라는 뜻이 아니다.\"",
        "보편적 인간성: \"누구나 당시의 제한된 정보와 여유 속에서 실수를 저지른다.\"",
        "자기친절: \"필요한 사과나 배움 한 가지를 챙겼다면, 끝없는 자기 재판은 여기서 종료해도 된다.\""
      ],
      "zh": [
        "正念觉察：“这份懊悔说明我仍有同理心，并不代表我无可救药。”",
        "共通人性：“每个重情重义的人都会在当时有限的信息与精力中犯错。”",
        "自我善意：“只要我迈出一步弥补或汲取一条教训，就可以结束无止境的自我审判。”"
      ],
      "ja": [
        "マインドフルネス：「この後悔の痛みは共感や良心がある証であり、私が取り返しのつかない人間という意味ではない。」",
        "共通の人間性：「思いやりのある人でも、その時の限られた情報と余裕の中で判断を誤ることがある。」",
        "自分への優しさ：「必要な修復や学びを一つ拾えたなら、終わりのない自己裁判はここで閉廷してよい。」"
      ],
      "de": [
        "Achtsamkeit: „Dieser Stich von Reue zeigt mein Mitgefühl — er bedeutet nicht, dass ich verdorben bin.“",
        "Geteilte Menschlichkeit: „Jeder einfühlsame Mensch macht mit den damaligen Informationen irgendwann Fehler.“",
        "Selbstfreundlichkeit: „Ich kann einen klaren Schritt zur Klärung oder eine Lehre mitnehmen und das endlose Gericht beenden.“"
      ],
      "fr": [
        "Pleine conscience : « Ce pincement de regret prouve mon empathie — il ne signifie pas que je suis irrécupérable. »",
        "Humanité commune : « Toute personne bienveillante fait des faux pas avec les informations limitées du moment. »",
        "Bienveillance envers soi : « Je peux poser un geste de réparation ou retenir une leçon, puis clore ce procès sans fin. »"
      ],
      "es": [
        "Atención plena: «Este pinchazo de pesar muestra que tengo empatía, no que sea irremediable.»",
        "Humanidad compartida: «Toda persona comete tropiezos con la información limitada que tenía entonces.»",
        "Amabilidad: «Puedo dar un paso limpio de reparación o aprendizaje y cerrar el juicio eterno.»"
      ],
      "pt": [
        "Atenção plena: “Esse aperto mostra que tenho empatia — não que eu seja imperdoável.”",
        "Humanidade comum: “Todo ser humano erra com as informações limitadas que tinha naquela hora.”",
        "Autobondade: “Posso fazer uma reparação simples ou extrair uma lição e encerrar o julgamento eterno.”"
      ]
    },
    "ally": {
      "en": "I did the best I could with what I knew then; now I can learn cleanly without punishing myself forever.",
      "ko": "그때의 나는 당시 알던 범위 안에서 최선이었다. 이제 자기처벌 대신 배움과 회복을 선택한다.",
      "zh": "当时的我已在已知范围内尽力了；如今我可以坦然学习成长，而不必永远惩罚自己。",
      "ja": "あの時の私は当時の視野の中で精一杯だった。これからは自己処罰ではなく学びと回復を選ぶ。",
      "de": "Ich tat damals mit meinem Wissen mein Bestes; heute darf ich klar dazulernen, ohne mich ewig zu strafen.",
      "fr": "J’ai fait de mon mieux avec ce que je savais alors ; je peux aujourd’hui apprendre sereinement sans me punir pour toujours.",
      "es": "Hice lo mejor que pude con lo que sabía entonces; hoy aprendo limpio sin castigarme para siempre.",
      "pt": "Fiz o melhor que pude com o que sabia na época; agora aprendo com clareza sem me punir para sempre."
    }
  },
  {
    "id": "molder",
    "emoji": "🎭",
    "name": {
      "en": "The Conformist / Molder",
      "ko": "눈치·비교 조형가",
      "zh": "迎合与比较塑形者",
      "ja": "同調・比較の成形者",
      "de": "Der Anpasser / Vergleicher",
      "fr": "Le Conformiste / Mouleur",
      "es": "El Conformista",
      "pt": "O Conformista"
    },
    "cue": {
      "en": "\"Everyone else is ahead. Don't stand out or be too much.\"",
      "ko": "\"남들은 다 앞서가는데 나만 뒤처졌어. 튀면 안 돼.\"",
      "zh": "“别人都跑在前面，别太显眼，别给别人添麻烦。”",
      "ja": "「周りはみんな先に進んでいる。悪目立ちしたり、主張しすぎたりするな。」",
      "de": "„Alle anderen sind weiter. Fall nicht auf und sei nicht zu viel.“",
      "fr": "« Tout le monde est en avance. Ne te fais pas remarquer, ne sois pas trop. »",
      "es": "«Todos van más adelantados. No destaques ni molestes.»",
      "pt": "“Todo mundo está na frente. Não chame atenção nem destoe.”"
    },
    "desc": {
      "en": "Measures your life against curated external timelines and polices your authenticity to fit in.",
      "ko": "타인의 편집된 하이라이트와 나를 비교하며 소속감을 지키기 위해 본래의 개성을 억누릅니다.",
      "zh": "拿别人精修过的人生进度条丈量自己，为了合群不断压抑真实个性。",
      "ja": "他人の切り取られたハイライトと自分を比べ、居場所を守るために本来の個性を抑え込みます。",
      "de": "Misst dein Leben an fremden Hochglanz-Zeitplänen und zensiert deine Echtheit, um dazuzugehören.",
      "fr": "Compare votre vie aux vitrines des autres et censure votre authenticité pour rentrer dans le moule.",
      "es": "Mide tu vida contra escaparates externos y recorta tu autenticidad para encajar.",
      "pt": "Mede sua vida por vitrines editadas alheias e poda sua autenticidade para caber."
    },
    "intent": {
      "en": "This part learned early that belonging meant blending in, and is trying to keep you accepted by the group.",
      "ko": "이 파트는 과거에 튀지 않고 맞춰야 안전하고 사랑받을 수 있다고 배웠기에, 당신이 고립되지 않도록 단속합니다.",
      "zh": "这一部分早年学到“合群就得收起棱角”，因此努力管束你以防你被群体孤立。",
      "ja": "このパーツは過去に「周りに合わせれば安全で愛される」と学んだため、孤立しないよう必死に調整しています。",
      "de": "Dieser Anteil hat früh gelernt, dass Zugehörigkeit Anpassung verlangt, und will dich vor Ausgrenzung schützen.",
      "fr": "Cette part a appris tôt qu’appartenir signifiait se fondre dans la masse, et tente d’éviter que vous soyez rejeté.",
      "es": "Aprendió pronto que pertenecer exigía mimetizarse, e intenta protegerte del rechazo grupal.",
      "pt": "Aprendeu cedo que pertencer significava se misturar e tenta proteger você de ser excluído(a)."
    },
    "pillars": {
      "en": [
        "Mindfulness: \"Comparison is making me feel small right now, even though I am seeing only others' highlights.\"",
        "Common Humanity: \"No two nervous systems or life paths unfold on the same schedule.\"",
        "Self-Kindness: \"Real belonging comes from honesty, not shrinking myself into a mold.\""
      ],
      "ko": [
        "마음챙김: \"타인의 겉모습과 내 속마음을 비교하면서 지금 마음이 위축되고 있다는 걸 알아차린다.\"",
        "보편적 인간성: \"모든 사람의 삶의 속도와 계절은 다르며, 정해진 단일 시간표는 존재하지 않는다.\"",
        "자기친절: \"나를 억지로 틀에 맞춰 줄일 때가 아니라 솔직한 내 모습일 때 진짜 연결이 시작된다.\""
      ],
      "zh": [
        "正念觉察：“盲目比较正让我此刻感到渺小，但我看到的不过是别人筛选后的高光。”",
        "共通人性：“没有任何两个神经系统或人生轨迹会按照同一张时间表展开。”",
        "自我善意：“真正的归属感来自坦诚做自己，而不是把自己塞进模子里缩小。”"
      ],
      "ja": [
        "マインドフルネス：「他人の表向きのハイライトと自分を比べて、今心が縮こまっているのに気づく。」",
        "共通の人間性：「同じタイムラインやペースで人生が展開する人はひとりもいない。」",
        "自分への優しさ：「無理に型に嵌めて自分を小さくするより、誠実な姿でいる方が本当のつながりに近づく。」"
      ],
      "de": [
        "Achtsamkeit: „Der Vergleich macht mich gerade klein, obwohl ich bei anderen nur die Highlight-Fassade sehe.“",
        "Geteilte Menschlichkeit: „Keine zwei Nervensysteme oder Lebenswege folgen demselben Zeitplan.“",
        "Selbstfreundlichkeit: „Echte Zugehörigkeit entsteht durch Ehrlichkeit, nicht dadurch, mich kleinzumachen.“"
      ],
      "fr": [
        "Pleine conscience : « La comparaison me rétrécit en ce moment, alors que je ne vois que les temps forts des autres. »",
        "Humanité commune : « Aucun système nerveux ni parcours de vie ne se déploie selon le même calendrier. »",
        "Bienveillance envers soi : « La vraie appartenance vient de l’authenticité, pas de se rétrécir pour plaire. »"
      ],
      "es": [
        "Atención plena: «Compararme me empequeñece ahora aunque solo vea los logros editados de otros.»",
        "Humanidad compartida: «No hay dos caminos ni sistemas nerviosos con el mismo calendario.»",
        "Amabilidad: «La pertenencia real nace de ser honesto/a, no de encogerme en un molde.»"
      ],
      "pt": [
        "Atenção plena: “A comparação me diminui agora, mesmo vendo só os bastidores editados dos outros.”",
        "Humanidade comum: “Nenhum caminho ou sistema nervoso amadurece no mesmo calendário.”",
        "Autobondade: “Pertencimento real nasce da autenticidade, não de me encolher em um molde.”"
      ]
    },
    "ally": {
      "en": "My timeline is allowed to look different; I do not need to shrink myself to earn belonging.",
      "ko": "내 삶의 속도는 남과 달라도 괜찮다. 사랑받기 위해 나를 억지로 축소할 필요는 없다.",
      "zh": "我的人生时间表可以和别人不同；我不需要缩小自己去换取归属感。",
      "ja": "私の人生のペースは人と違って構わない。居場所を得るために自分を小さくする必要はない。",
      "de": "Mein Zeitplan darf anders aussehen; ich muss mich nicht kleinmachen, um dazuzugehören.",
      "fr": "Mon rythme de vie a le droit d’être différent ; je n’ai pas à me rétrécir pour mériter ma place.",
      "es": "Mi ritmo vital tiene derecho a verse distinto; no necesito achicarme para pertenecer.",
      "pt": "Meu tempo pode ser diferente; não preciso diminuir quem sou para merecer pertencimento."
    }
  },
  {
    "id": "underminer",
    "emoji": "🌫️",
    "name": {
      "en": "The Underminer",
      "ko": "자신감 약화자",
      "zh": "信心拆台者",
      "ja": "自信を削ぐ懐疑者",
      "de": "Der Entmutiger",
      "fr": "Le Sapeur de Confiance",
      "es": "El Saboteador",
      "pt": "O Minador"
    },
    "cue": {
      "en": "\"Why even try? You'll probably fail anyway.\"",
      "ko": "\"해봤자 어차피 안 될 텐데 왜 힘 빼?\"",
      "zh": "“试了又有什么用？反正大概率会失败。”",
      "ja": "「やってみてもどうせ失敗するのに、なぜ頑張るの？」",
      "de": "„Warum es überhaupt versuchen? Du scheiterst doch sowieso.“",
      "fr": "« À quoi bon essayer ? Tu vas probablement échouer de toute façon. »",
      "es": "«¿Para qué intentarlo? Seguro vas a fallar igual.»",
      "pt": "“Para que tentar? Você provavelmente vai falhar mesmo.”"
    },
    "desc": {
      "en": "Preemptively drains confidence before you take risks so disappointment won't catch you off guard.",
      "ko": "실패의 충격을 피하기 위해 도전하기도 전에 미리 자신감과 의욕을 꺾어버립니다.",
      "zh": "在你冒险之前提前抽干你的信心，只为让你在失望来临时不至于措手不及。",
      "ja": "失敗のショックを避けるために、挑戦する前から自信と意欲を先回りして削ぎ落とします。",
      "de": "Entzieht dir vor jedem Risiko präventiv das Vertrauen, damit dich Enttäuschung nicht unvorbereitet trifft.",
      "fr": "Sape votre confiance avant même de tenter quoi que ce soit pour vous éviter le choc d’une déception.",
      "es": "Drena tu confianza antes de arriesgarte para que la decepción no te pille desprevenido/a.",
      "pt": "Drena a confiança antes de você tentar algo para evitar ser pego(a) de surpresa pela frustração."
    },
    "intent": {
      "en": "This part is trying to cushion your inner child from the sting of hope followed by rejection or failure.",
      "ko": "이 파트는 기대했다가 상처받던 과거의 아픔을 다시 겪지 않도록 미리 기대치를 낮춰 당신을 보호하려 합니다.",
      "zh": "这一部分是想替你的内在小孩提前铺好缓冲垫，免得满怀希望后又遭拒绝或失败的刺痛。",
      "ja": "このパーツは、期待した末に傷ついた過去の痛みを繰り返さないよう、あらかじめ期待値を下げて守ろうとしています。",
      "de": "Dieser Anteil möchte dein inneres Kind vor dem Schmerz schützen, erst zu hoffen und dann zu scheitern.",
      "fr": "Cette part cherche à protéger votre enfant intérieur de la douleur d’espérer puis d’être rejeté ou de chuter.",
      "es": "Intenta amortiguar la posible herida de ilusionarte y luego sufrir rechazo o fracaso.",
      "pt": "Tenta proteger você da dor de ter esperança seguida por rejeição ou falha."
    },
    "pillars": {
      "en": [
        "Mindfulness: \"My Underminer voice is really just fear of disappointment speaking in disguise.\"",
        "Common Humanity: \"Feeling self-doubt right before stretching into new territory is a universal human reflex.\"",
        "Self-Kindness: \"I can take one low-stakes experimental step without needing guaranteed perfection.\""
      ],
      "ko": [
        "마음챙김: \"어차피 안 될 거라는 목소리는 사실 실망이 두려운 마음이 변장한 것이다.\"",
        "보편적 인간성: \"새로운 도전을 앞두고 자기 의심이 올라오는 것은 누구나 겪는 자연스러운 반응이다.\"",
        "자기친절: \"결과를 100% 보장받지 않아도, 부담 없는 작은 실험 한 걸음은 충분히 해볼 가치가 있다.\""
      ],
      "zh": [
        "正念觉察：“那个唱衰的声音，其实只是害怕失望伪装后的样子。”",
        "共通人性：“在迈向新领域之前感到自我怀疑，是人类非常普遍的本能反应。”",
        "自我善意：“不需要百分百保证成功，我完全可以先迈出低风险的一小步实验。”"
      ],
      "ja": [
        "マインドフルネス：「どうせ無理という声は、実は落胆を恐れる気持ちが姿を変えたものだ。」",
        "共通の人間性：「新しい領域へ踏み出す直前に自己疑念が湧くのは、誰にでも起こる自然な反応だ。」",
        "自分への優しさ：「結果の保証がなくても、負担の少ない小さな実験の一歩には十分な価値がある。」"
      ],
      "de": [
        "Achtsamkeit: „Die entmutigende Stimme ist eigentlich nur verkleidete Angst vor Enttäuschung.“",
        "Geteilte Menschlichkeit: „Selbstzweifel vor neuen Schritten sind ein völlig normaler menschlicher Reflex.“",
        "Selbstfreundlichkeit: „Ich darf einen kleinen, risikoarmen Testschritt gehen, ohne Garantie auf Perfektion.“"
      ],
      "fr": [
        "Pleine conscience : « Cette voix décourageante n’est en réalité que la peur de la déception déguisée. »",
        "Humanité commune : « Douter juste avant de sortir de sa zone connue est un réflexe humain universel. »",
        "Bienveillance envers soi : « Je peux tenter une petite expérience sans enjeu, sans garantie de perfection. »"
      ],
      "es": [
        "Atención plena: «La voz del Saboteador es solo miedo a la decepción disfrazado.»",
        "Humanidad compartida: «Sentir duda justo antes de pisar terreno nuevo es un reflejo universal.»",
        "Amabilidad: «Puedo probar un experimento pequeño de bajo riesgo sin garantía de perfección.»"
      ],
      "pt": [
        "Atenção plena: “Essa voz de descrédito é apenas o medo da frustração falando disfarçado.”",
        "Humanidade comum: “Sentir dúvida antes de entrar em território novo é um reflexo humano universal.”",
        "Autobondade: “Posso dar um passo experimental de baixo risco sem exigir garantia de perfeição.”"
      ]
    },
    "ally": {
      "en": "Self-doubt is just a nervous passenger, not the driver — I can try one small experiment today.",
      "ko": "자기 의심은 불안한 동승자일 뿐 운전자가 아니다. 오늘 나는 작은 실험 한 걸음을 시도해 본다.",
      "zh": "自我怀疑只是紧张的乘客，不是方向盘上的司机——今天我可以试着迈出一小步。",
      "ja": "自己疑念は不安な同乗者にすぎず、運転手ではない。今日、小さな実験をひとつ試してみよう。",
      "de": "Selbstzweifel sind nur ein nervöser Beifahrer, nicht der Fahrer — heute wage ich ein kleines Experiment.",
      "fr": "Le doute n’est qu’un passager nerveux, pas le conducteur — je peux tenter une petite expérience aujourd’hui.",
      "es": "La duda es solo una pasajera nerviosa, no quien conduce — puedo intentar un paso pequeño hoy.",
      "pt": "A dúvida é só uma passageira nervosa, não a motorista — posso fazer um pequeno teste hoje."
    }
  }
];

  var currentLang = 'en';
  var selectedId = 'perfectionist';
  var currentResult = null;

  function detectLang() {
    try {
      var sp = new URLSearchParams(window.location.search);
      var q = (sp.get('lang') || '').toLowerCase().slice(0, 2);
      if (SUPPORTED.indexOf(q) !== -1) return q;
      var saved = (localStorage.getItem('dopabrain_lang') || '').toLowerCase().slice(0, 2);
      if (SUPPORTED.indexOf(saved) !== -1) return saved;
      var nav = (navigator.language || 'en').toLowerCase().slice(0, 2);
      if (SUPPORTED.indexOf(nav) !== -1) return nav;
    } catch (e) {}
    return 'en';
  }

  function t(key) {
    return (UI[currentLang] && UI[currentLang][key]) || UI.en[key] || key;
  }

  function pickLang(obj) {
    if (!obj) return '';
    return obj[currentLang] || obj.en || '';
  }

  function updateLinks() {
    var anchors = document.querySelectorAll('a[href^="/"]');
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      var raw = a.getAttribute('href');
      if (!raw || raw.indexOf('#') === 0) continue;
      try {
        var u = new URL(raw, window.location.origin);
        u.searchParams.set('lang', currentLang);
        a.setAttribute('href', u.pathname + u.search + u.hash);
      } catch (e) {}
    }
  }

  function renderGrid() {
    var grid = document.getElementById('criticGrid');
    if (!grid) return;
    grid.textContent = '';

    for (var i = 0; i < ARCHETYPES.length; i++) {
      (function (arc) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'toggle-card' + (selectedId === arc.id ? ' active' : '');
        btn.setAttribute('data-critic', arc.id);
        btn.setAttribute('aria-pressed', selectedId === arc.id ? 'true' : 'false');

        var title = document.createElement('strong');
        title.textContent = arc.emoji + ' ' + pickLang(arc.name);
        var cue = document.createElement('span');
        cue.textContent = pickLang(arc.cue);
        btn.appendChild(title);
        btn.appendChild(cue);

        btn.addEventListener('click', function () {
          selectedId = arc.id;
          renderGrid();
        });
        grid.appendChild(btn);
      })(ARCHETYPES[i]);
    }
  }

  function toast(msg) {
    var el = document.createElement('div');
    el.className = 'wl-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2600);
  }

  function findArchetype(id) {
    for (var i = 0; i < ARCHETYPES.length; i++) {
      if (ARCHETYPES[i].id === id) return ARCHETYPES[i];
    }
    return ARCHETYPES[0];
  }

  function buildReframe() {
    var rawLine = (document.getElementById('criticLineInput')?.value || '').trim();
    currentResult = { id: selectedId, criticLine: rawLine };
    renderResult();

    var card = document.getElementById('resultCard');
    if (card) {
      card.hidden = false;
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (typeof window.gtag === 'function') {
      try {
        window.gtag('event', 'inner_critic_reframe_complete', {
          event_category: 'wellness_tool',
          tool_slug: 'inner-critic-compassion-lab',
          language: currentLang
        });
      } catch (e) {}
    }
  }

  function renderResult() {
    if (!currentResult) return;
    var arc = findArchetype(currentResult.id);

    var titleEl = document.getElementById('verdictTitle');
    var descEl = document.getElementById('verdictDesc');
    if (titleEl) titleEl.textContent = arc.emoji + ' ' + pickLang(arc.name);
    if (descEl) descEl.textContent = pickLang(arc.desc);

    var capBox = document.getElementById('capturedBox');
    var capOut = document.getElementById('capturedCriticOut');
    if (capBox && capOut) {
      if (currentResult.criticLine) {
        capBox.hidden = false;
        capOut.textContent = currentResult.criticLine;
      } else {
        capBox.hidden = true;
        capOut.textContent = '';
      }
    }

    var intentEl = document.getElementById('protectiveIntent');
    if (intentEl) intentEl.textContent = pickLang(arc.intent);

    var list = document.getElementById('pillarsList');
    if (list) {
      list.textContent = '';
      var pillars = pickLang(arc.pillars);
      for (var i = 0; i < pillars.length; i++) {
        var li = document.createElement('li');
        li.textContent = pillars[i];
        list.appendChild(li);
      }
    }

    var allyEl = document.getElementById('allyVoiceOut');
    if (allyEl) allyEl.textContent = pickLang(arc.ally);
  }

  function applyLang(lang) {
    currentLang = SUPPORTED.indexOf(lang) !== -1 ? lang : 'en';
    document.documentElement.lang = currentLang;
    try { localStorage.setItem('dopabrain_lang', currentLang); } catch (e) {}

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (el.tagName === 'META') el.setAttribute('content', val);
      else if (el.tagName === 'TITLE') document.title = val;
      else el.textContent = val;
    }

    var sel = document.getElementById('langSelect');
    if (sel) sel.value = currentLang;
    updateLinks();
    renderGrid();
    if (currentResult) renderResult();
  }

  window.i18n = {
    getLanguage: function () { return currentLang; },
    setLanguage: function (l) { applyLang(l); },
    t: t
  };

  function bindEvents() {
    var sel = document.getElementById('langSelect');
    if (sel) {
      sel.addEventListener('change', function () {
        applyLang(sel.value);
        try {
          var u = new URL(window.location.href);
          u.searchParams.set('lang', currentLang);
          window.history.replaceState({}, '', u.toString());
        } catch (e) {}
      });
    }

    var reframeBtn = document.getElementById('reframeBtn');
    if (reframeBtn) reframeBtn.addEventListener('click', buildReframe);

    var resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        selectedId = 'perfectionist';
        currentResult = null;
        var inp = document.getElementById('criticLineInput');
        if (inp) inp.value = '';
        renderGrid();
        var card = document.getElementById('resultCard');
        if (card) card.hidden = true;
      });
    }

    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!currentResult) return;
        var arc = findArchetype(currentResult.id);
        var pillars = pickLang(arc.pillars);
        var txt = pickLang(arc.name) + '\n\n' + pillars.join('\n') + '\n\n' + pickLang(arc.ally);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () { toast(t('copied')); }).catch(function () { toast(t('copied')); });
        } else {
          toast(t('copied'));
        }
      });
    }

    var shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var shareUrl = 'https://dopabrain.com/portal/tools/inner-critic-compassion-lab.html?lang=' + currentLang;
        if (navigator.share) {
          navigator.share({ title: document.title, url: shareUrl }).catch(function () {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(function () { toast(t('shared')); }).catch(function () { toast(t('shared')); });
        } else {
          toast(t('shared'));
        }
      });
    }

    var storyBtn = document.getElementById('storyBtn');
    if (storyBtn) {
      storyBtn.addEventListener('click', function () {
        if (!currentResult || !window.DopaBrainStoryCard) return;
        var arc = findArchetype(currentResult.id);
        var ok = window.DopaBrainStoryCard.downloadStoryCard({
          slug: 'inner-critic-compassion-lab',
          badge: t('kicker'),
          emoji: arc.emoji,
          toolName: t('heroTitle'),
          headline: pickLang(arc.name),
          subtitle: pickLang(arc.intent),
          accent: '#ec4899',
          accent2: '#8b5cf6',
          takeawayLabel: t('allyTitle'),
          takeaway: pickLang(arc.ally),
          footerUrl: 'dopabrain.com/portal/tools/inner-critic-compassion-lab.html'
        });
        if (ok) toast(t('savedCard'));
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(detectLang());
    bindEvents();
  });
})();
