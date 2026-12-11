/* Codependency & Interdependence Reset Audit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
  "en": {
    "title": "Codependency & Interdependence Reset Audit | DopaBrain",
    "metaDesc": "Free 12-language Codependency & Interdependence Reset Audit. Assess 6 over-responsibility and enmeshment habits locally to build a Detach-With-Love plan and Own-Lane script.",
    "skip": "Skip to Codependency Audit",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "INTERDEPENDENCE & EMOTIONAL SEPARATION",
    "heroTitle": "Codependency & Interdependence Reset Audit",
    "heroLead": "Constantly scanning other people’s moods, rescuing at your own expense, or feeling guilty when you prioritize yourself? Rate 6 relationship habits locally to build your Detach-With-Love plan and Own-Lane boundary script.",
    "chip1": "6 Enmeshment Axes",
    "chip2": "Detach-With-Love Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE 6 RELATIONSHIP HABITS (1 = RARELY, 5 = ALMOST ALWAYS)",
    "step1Title": "How often do these over-responsibility habits pull you off center?",
    "step1Sub": "Slide honestly—nothing is uploaded or tracked.",
    "needLabel": "Optional: 1 personal need I have postponed for someone else (stays 100% local):",
    "calcBtn": "Calculate Interdependence Balance",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR INTERDEPENDENCE RESET PLAN",
    "needBoxTitle": "The Personal Need I Am Reclaiming This Week",
    "meterInterdep": "Interdependence Balance",
    "scriptTitle": "Warm \"Stay in My Own Lane\" Script",
    "stepsTitle": "3 Detach-With-Love Shifts",
    "storyBtn": "Save 1080×1920 Reset Card (PNG)",
    "copyBtn": "Copy Own-Lane Script",
    "shareBtn": "Share Tool",
    "bridgeBoundaryTitle": "Boundary Script Builder",
    "bridgeBoundaryDesc": "Turn people-pleasing guilt into clear, respectful boundary statements.",
    "bridgeAttTitle": "Attachment Trigger Decoder",
    "bridgeAttDesc": "Decode anxious abandonment spikes and rehearse grounded responses.",
    "bridgeGasTitle": "Gaslighting Reality-Check",
    "bridgeGasDesc": "Distinguish healthy mutual care from manipulation or DARVO guilt hooks.",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This self-audit is an educational relationship-reflection aid inspired by differentiation-of-self and boundary principles, not clinical psychotherapy or medical diagnosis.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Ready to practice saying no without guilt?",
    "stickySub": "Build custom warm or firm scripts in our Boundary Builder",
    "stickyBtn": "Boundary Builder →",
    "copied": "Own-Lane script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 Interdependence Reset Card saved!",
    "cardBadge": "INTERDEPENDENCE · DETACH WITH LOVE",
    "cardSubPrefix": "Interdependence Balance: ",
    "cardBalLabel": "Balance",
    "cardModeLabel": "Mode",
    "cardModeVal": "Own Lane"
  },
  "ko": {
    "title": "공동의존·상호독립 리셋 감사 & 자기 경계 회복 플랜 | DopaBrain",
    "metaDesc": "타인의 기분을 살피며 내 욕구를 미루는 6가지 공동의존 습관을 비공개로 점검하고, 건강한 상호독립(Detach with Love) 실천 전략과 대화문을 받으세요.",
    "skip": "공동의존 감사로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "kicker": "건강한 상호독립 & 감정 분리 랩",
    "heroTitle": "공동의존·상호독립 리셋 감사",
    "heroLead": "상대의 표정과 기분을 수시로 살피고, 내 한계를 넘어 문제를 대신 해결하려다 지쳐 있나요? 6가지 과잉책임 습관을 로컬에서 점검하고 건강한 거리 두기(Detach with Love) 스크립트를 받아보세요.",
    "chip1": "6가지 과잉책임 축",
    "chip2": "내 레인 지키기 스크립트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 6가지 관계 습관 평가 (1 = 거의 없음, 5 = 거의 항상)",
    "step1Title": "아래 과잉책임 습관들이 나를 얼마나 자주 흔드나요?",
    "step1Sub": "솔직하게 조절해 보세요—어떠한 점수도 외부로 전송되지 않습니다.",
    "needLabel": "선택: 남을 배려하느라 미뤄온 나의 욕구 1가지 (100% 로컬 전용):",
    "calcBtn": "상호독립 균형 계산하기",
    "resetBtn": "초기화",
    "resultBadge": "2단계 • 나의 상호독립 회복 플랜",
    "needBoxTitle": "이번 주 내가 되찾을 나의 욕구 1가지",
    "meterInterdep": "건강한 상호독립 균형도",
    "scriptTitle": "따뜻하지만 선명한 \"내 레인 지키기\" 대화문",
    "stepsTitle": "사랑하면서도 분리하는 3가지 실천 전환",
    "storyBtn": "1080×1920 리셋 카드 저장 (PNG)",
    "copyBtn": "대화문 복사",
    "shareBtn": "도구 공유",
    "bridgeBoundaryTitle": "거절·경계선 스크립트 빌더",
    "bridgeBoundaryDesc": "미안함에 휩쓸리지 않고 정중하고 명확하게 거절하는 문장을 만듭니다.",
    "bridgeAttTitle": "애착 트리거 디코더",
    "bridgeAttDesc": "버림받을까 봐 생기는 불안 신호를 해독하고 안정형 소통을 연습합니다.",
    "bridgeGasTitle": "가스라이팅 현실 점검",
    "bridgeGasDesc": "건강한 배려와 죄책감 유발·조작 패턴을 명확히 구분합니다.",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 감사는 자기분화 및 경계 이론을 바탕으로 한 교육용 자기성찰 도구이며 임상 심리치료나 의학적 진단이 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "stickyTitle": "죄책감 없이 거절하는 연습이 필요하신가요?",
    "stickySub": "상황별 맞춤 경계 스크립트를 60초 만에 만들어 보세요",
    "stickyBtn": "경계 빌더 →",
    "copied": "내 레인 지키기 대화문을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 상호독립 리셋 카드를 저장했습니다!",
    "cardBadge": "상호독립 · 사랑하되 분리하기",
    "cardSubPrefix": "상호독립 균형도: ",
    "cardBalLabel": "균형도",
    "cardModeLabel": "원칙",
    "cardModeVal": "내 레인"
  },
  "zh": {
    "title": "共生依赖与健康互赖重置审计 | DopaBrain",
    "metaDesc": "免费12语言共生依赖重置审计。在本地评估6项过度负责与情绪纠缠习惯，生成“带着爱意抽离”计划与“守好自己赛道”边界话术。",
    "skip": "跳至共生依赖审计",
    "back": "← 心理健康实验室",
    "langLabel": "语言：",
    "kicker": "健康互赖与情绪分化",
    "heroTitle": "共生依赖与健康互赖审计",
    "heroLead": "总是紧盯他人脸色、不顾自身消耗去拯救别人，或一优先自己就内疚？在本地评估6项关系习惯，制定“带着爱意分离”计划与温柔坚定的边界脚本。",
    "chip1": "6项过度负责维度",
    "chip2": "守住自己赛道话术",
    "chip3": "100% 本地私密",
    "step1Badge": "第 1 步 • 评估6项关系习惯（1 = 很少，5 = 几乎总是）",
    "step1Title": "这些过度担责的习惯有多常让你偏离自己的中心？",
    "step1Sub": "如实滑动滑块——不会上传或追踪任何信息。",
    "needLabel": "可选：我为了顾全他人而一再推迟的1个个人需求（100% 本地）：",
    "calcBtn": "计算健康互赖平衡度",
    "resetBtn": "重置",
    "resultBadge": "第 2 步 • 你的健康互赖重置计划",
    "needBoxTitle": "本周我要重新收回的1个个人需求",
    "meterInterdep": "健康互赖平衡度",
    "scriptTitle": "温暖坚定的“守在自己赛道”边界话术",
    "stepsTitle": "爱而不包办的3个转变",
    "storyBtn": "保存 1080×1920 卡片 (PNG)",
    "copyBtn": "复制边界话术",
    "shareBtn": "分享工具",
    "bridgeBoundaryTitle": "健康边界话术生成器",
    "bridgeBoundaryDesc": "把讨好与内疚转化为清晰尊重的界限表达。",
    "bridgeAttTitle": "依恋触发解码器",
    "bridgeAttDesc": "解码被抛弃焦虑峰值并演练稳健回应。",
    "bridgeGasTitle": "煤气灯现实核查",
    "bridgeGasDesc": "区分健康相互关照与DARVO内疚操控。",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学理论与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本自我审计受自我分化与边界理论启发，仅为教育性关系反思工具，不构成临床心理治疗或医疗诊断。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "stickyTitle": "准备好练习不带内疚地说“不”了吗？",
    "stickySub": "用边界生成器在60秒内定制温和或坚定的拒绝脚本",
    "stickyBtn": "边界话术 →",
    "copied": "已复制边界话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 互赖重置卡片！",
    "cardBadge": "健康互赖 · 带着爱分离",
    "cardSubPrefix": "健康互赖平衡度：",
    "cardBalLabel": "平衡度",
    "cardModeLabel": "模式",
    "cardModeVal": "守住边界"
  },
  "ja": {
    "title": "共依存・健全な相互依存リセット診断 | DopaBrain",
    "metaDesc": "相手の顔色ばかり窺い自分を後回しにしてしまう6つの共依存パターンをローカルで点検し、愛情を持ちつつ境界を引く会話スクリプトを作成。",
    "skip": "共依存チェックへ",
    "back": "← ウェルネスラボ",
    "langLabel": "言語：",
    "kicker": "健全な相互依存＆感情の境界線",
    "heroTitle": "共依存リセット＆境界線診断",
    "heroLead": "常に他人の機嫌を読み、自分を犠牲にして助けようとしたり、自分を優先すると罪悪感を覚えますか？6つの過剰責任習慣を点検し、「愛しながら切り離す」会話文を作ります。",
    "chip1": "6つの境界線軸",
    "chip2": "自分のレーンを守る台本",
    "chip3": "100% ローカル非公開",
    "step1Badge": "ステップ 1 • 6つの人間関係習慣を評価（1 = めったにない、5 = ほぼいつも）",
    "step1Title": "これらの過剰責任パターンにどれくらい振り回されていますか？",
    "step1Sub": "正直に調整してください—入力値は一切外部送信されません。",
    "needLabel": "任意：誰かのために先送りしてきた自分自身の望み 1つ（100%ローカル）：",
    "calcBtn": "相互依存バランスを計算",
    "resetBtn": "リセット",
    "resultBadge": "ステップ 2 • 健全な相互依存リセットプラン",
    "needBoxTitle": "今週取り戻す私自身の大切なニーズ",
    "meterInterdep": "健全な相互依存バランス",
    "scriptTitle": "温かく明確な「自分のレーンを守る」会話スクリプト",
    "stepsTitle": "思いやりつつ抱え込まない3つのシフト",
    "storyBtn": "1080×1920 カード保存 (PNG)",
    "copyBtn": "スクリプトをコピー",
    "shareBtn": "ツールを共有",
    "bridgeBoundaryTitle": "境界線スクリプトビルダー",
    "bridgeBoundaryDesc": "顔色伺いの罪悪感を尊重ある明確な境界表現に変えます。",
    "bridgeAttTitle": "愛着トリガーデコーダー",
    "bridgeAttDesc": "見捨てられ不安を解読し落ち着いた対応を練習します。",
    "bridgeGasTitle": "ガスライティング現実確認",
    "bridgeGasDesc": "健全な思いやりと罪悪感を利用した操作を見分けます。",
    "faqTitle": "よくある質問",
    "refTitle": "心理学的フレームワーク・参考文献",
    "discTitle": "編集および自己理解に関するご案内：",
    "discText": "本診断は自己分化と境界線理論に基づく教育用セルフチェックであり、臨床心理療法や医療診断ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "stickyTitle": "罪悪感なしで断る練習を始めますか？",
    "stickySub": "境界線ビルダーで60秒で状況別の言い回しを作成できます",
    "stickyBtn": "境界線ビルダー →",
    "copied": "自分のレーンを守る台本をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 リセットカードを保存しました！",
    "cardBadge": "相互依存 · 愛して切り離す",
    "cardSubPrefix": "相互依存バランス：",
    "cardBalLabel": "バランス",
    "cardModeLabel": "指針",
    "cardModeVal": "自分の軸"
  },
  "de": {
    "title": "Co-Abhängigkeit & Interdependenz Audit | DopaBrain",
    "metaDesc": "Kostenloser 12-Sprachen-Check zu Co-Abhängigkeit und gesunder Interdependenz. Bewerte 6 Muster der Überverantwortung lokal und erhalte dein Abgrenzungs-Skript.",
    "skip": "Zum Co-Abhängigkeits-Audit",
    "back": "← Wellness-Lab",
    "langLabel": "Sprache:",
    "kicker": "INTERDEPENDENZ & EMOTIONALE ABGRENZUNG",
    "heroTitle": "Co-Abhängigkeit Reset-Audit",
    "heroLead": "Scannst du ständig die Stimmung anderer, rettest auf eigene Kosten oder fühlst dich schuldig, wenn du dich selbst priorisierst? Bewerte 6 Gewohnheiten lokal für dein „Mit Liebe abgrenzen“-Skript.",
    "chip1": "6 Verstrickungs-Achsen",
    "chip2": "Eigene-Spur-Skript",
    "chip3": "100% Privat (Lokal)",
    "step1Badge": "SCHRITT 1 • 6 BEZIEHUNGSGEWOHNHEITEN BEWERTEN (1 = SELTEN, 5 = FAST IMMER)",
    "step1Title": "Wie oft ziehen dich diese Überverantwortungs-Muster aus deiner Mitte?",
    "step1Sub": "Stelle ehrlich ein — nichts wird hochgeladen oder getrackt.",
    "needLabel": "Optional: 1 eigenes Bedürfnis, das ich für andere aufgeschoben habe (100% lokal):",
    "calcBtn": "Balance berechnen",
    "resetBtn": "Zurücksetzen",
    "resultBadge": "SCHRITT 2 • DEIN INTERDEPENDENZ-RESET-PLAN",
    "needBoxTitle": "Dieses eigene Bedürfnis hole ich mir diese Woche zurück",
    "meterInterdep": "Interdependenz-Balance",
    "scriptTitle": "Warmes „Ich bleibe in meiner Spur“-Skript",
    "stepsTitle": "3 Schritte zu liebevoller Abgrenzung",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Skript kopieren",
    "shareBtn": "Tool teilen",
    "bridgeBoundaryTitle": "Grenzen-Skript-Builder",
    "bridgeBoundaryDesc": "Verwandle Schuldgefühle in respektvolle, klare Grenzen.",
    "bridgeAttTitle": "Bindungs-Trigger-Decoder",
    "bridgeAttDesc": "Verstehe Verlustangst-Impulse und übe sichere Antworten.",
    "bridgeGasTitle": "Gaslighting-Realitäts-Check",
    "bridgeGasDesc": "Unterscheide echte Fürsorge von Schuld-Manipulation.",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Quellen",
    "discTitle": "Redaktioneller Selbstreflexions-Hinweis:",
    "discText": "Dieser Selbstcheck stützt sich auf Differenzierungs- und Grenzkonzepte zu Bildungszwecken und ersetzt keine klinische Psychotherapie oder Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "stickyTitle": "Bereit, ohne Schuldgefühle Nein zu sagen?",
    "stickySub": "Erstelle in 60 Sekunden warme oder feste Abgrenzungs-Skripte",
    "stickyBtn": "Grenzen-Skript →",
    "copied": "Abgrenzungs-Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 Reset-Karte gespeichert!",
    "cardBadge": "INTERDEPENDENZ · LIEBEVOLLE DISTANZ",
    "cardSubPrefix": "Balance: ",
    "cardBalLabel": "Balance",
    "cardModeLabel": "Fokus",
    "cardModeVal": "Eigene Spur"
  },
  "fr": {
    "title": "Audit Codépendance & Interdépendance Saine | DopaBrain",
    "metaDesc": "Audit gratuit en 12 langues sur la codépendance. Évaluez 6 réflexes de sur-responsabilité en local pour bâtir votre plan de détachement bienveillant.",
    "skip": "Aller à l’audit codépendance",
    "back": "← Laboratoire",
    "langLabel": "Langue :",
    "kicker": "INTERDÉPENDANCE & SÉPARATION ÉMOTIONNELLE",
    "heroTitle": "Audit de Codépendance",
    "heroLead": "Vous scrutez sans cesse l’humeur des autres, intervenez à vos dépens ou culpabilisez dès que vous vous écoutez ? Évaluez 6 habitudes en local pour retrouver votre propre voie avec bienveillance.",
    "chip1": "6 Axes de Fusion",
    "chip2": "Script « Rester dans sa voie »",
    "chip3": "100% Privé (Local)",
    "step1Badge": "ÉTAPE 1 • ÉVALUER 6 HABITUDES RELATIONNELLES (1 = RAREMENT, 5 = PRESQUE TOUJOURS)",
    "step1Title": "À quelle fréquence ces réflexes de sur-responsabilité vous décentrent-ils ?",
    "step1Sub": "Réglez sincèrement — rien n’est envoyé ni suivi.",
    "needLabel": "Facultatif : 1 besoin personnel que j’ai reporté pour quelqu’un d’autre (100% local) :",
    "calcBtn": "Calculer mon équilibre",
    "resetBtn": "Réinitialiser",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE RÉÉQUILIBRAGE",
    "needBoxTitle": "Le besoin personnel que je reprends cette semaine",
    "meterInterdep": "Équilibre d’Interdépendance",
    "scriptTitle": "Script Chaleureux « Je reste dans ma voie »",
    "stepsTitle": "3 Ajustements pour Se Détacher avec Bienveillance",
    "storyBtn": "Enregistrer carte 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager",
    "bridgeBoundaryTitle": "Constructeur de Limites",
    "bridgeBoundaryDesc": "Transformez la culpabilité en limites claires et respectueuses.",
    "bridgeAttTitle": "Décodeur de Déclencheurs d’Attachement",
    "bridgeAttDesc": "Décodez les pics d’angoisse d’abandon et répétez des réponses posées.",
    "bridgeGasTitle": "Vérificateur Gaslighting",
    "bridgeGasDesc": "Distinguez le soin mutuel sain des pièges de culpabilité DARVO.",
    "faqTitle": "Questions Fréquentes",
    "refTitle": "Cadres Psychologiques & Références",
    "discTitle": "Avertissement d’Auto-Réflexion :",
    "discText": "Cet auto-audit s’inspire de la différenciation de soi à des fins éducatives ; il ne constitue ni une psychothérapie clinique ni un diagnostic médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "stickyTitle": "Prêt à dire non sans culpabiliser ?",
    "stickySub": "Créez des scripts chaleureux ou fermes en 60 secondes",
    "stickyBtn": "Limites →",
    "copied": "Script copié !",
    "shared": "Lien copié !",
    "savedCard": "Carte 1080×1920 enregistrée !",
    "cardBadge": "INTERDÉPENDANCE · DÉTACHEMENT DOUX",
    "cardSubPrefix": "Équilibre : ",
    "cardBalLabel": "Équilibre",
    "cardModeLabel": "Voie",
    "cardModeVal": "Ma Voie"
  },
  "es": {
    "title": "Auditoría de Codependencia e Interdependencia Sana | DopaBrain",
    "metaDesc": "¿Escaneas el ánimo ajeno, rescatas a costa tuya o sientes culpa al priorizarte? Evalúa 6 hábitos relacionales en local y crea tu guion de desapego con cariño.",
    "skip": "Ir a la herramienta",
    "back": "← Los 220 Laboratorios",
    "langLabel": "Idioma:",
    "kicker": "INTERDEPENDENCIA Y SEPARACIÓN EMOCIONAL",
    "heroTitle": "Auditoría de Codependencia e Interdependencia Sana",
    "heroLead": "¿Vives midiendo el humor de los demás, rescatando a costa de tu energía o sintiendo culpa al decir no? Evalúa 6 hábitos relacionales y arma tu guion de carril propio.",
    "chip1": "6 Ejes de fusión",
    "chip2": "Guion desapego con afecto",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • EVALÚA 6 HÁBITOS EN TUS VÍNCULOS (1 = RARA VEZ, 5 = CASI SIEMPRE)",
    "step1Title": "¿Con qué frecuencia estos hábitos de exceso de responsabilidad te sacan de tu centro?",
    "step1Sub": "Responde con honestidad: nada se guarda ni se sube fuera.",
    "needLabel": "Opcional: 1 necesidad personal mía que pospuse por otra persona (100% local):",
    "calcBtn": "Calcular mi balance de interdependencia",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASO 2 • TU PLAN DE REINICIO HACIA LA INTERDEPENDENCIA",
    "needBoxTitle": "La necesidad personal que recupero esta semana",
    "meterInterdep": "Balance de interdependencia",
    "scriptTitle": "Guion cálido de \"me quedo en mi propio carril\"",
    "stepsTitle": "3 cambios de desapego con cariño",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar guion",
    "shareBtn": "Compartir herramienta",
    "bridgeBoundaryTitle": "Constructor de Límites",
    "bridgeBoundaryDesc": "Convierte la culpa de complacer en frases claras y respetuosas.",
    "bridgeAttTitle": "Decodificador de Apego",
    "bridgeAttDesc": "Desarma picos de miedo al abandono y ensaya respuestas firmes.",
    "bridgeGasTitle": "Chequeo de Gaslighting",
    "bridgeGasDesc": "Distingue cuidado mutuo sano de manipulación o culpa invertida.",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "stickyTitle": "¿Listo para practicar decir no sin culpa?",
    "stickySub": "Crea frases amables o firmes en el Constructor de Límites",
    "stickyBtn": "Ir a Límites →",
    "copied": "¡Guion copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardBadge": "INTERDEPENDENCIA · DESAPEGO CON AFECTO",
    "cardSubPrefix": "Balance de interdependencia: ",
    "cardBalLabel": "Balance",
    "cardModeLabel": "Modo",
    "cardModeVal": "Carril propio"
  },
  "pt": {
    "title": "Auditoria de Codependência e Interdependência Saudável | DopaBrain",
    "metaDesc": "Monitora o humor dos outros, resgata problemas alheios ou sente culpa ao se priorizar? Avalie 6 hábitos locais e crie seu roteiro de distanciamento com afeto.",
    "skip": "Ir para a ferramenta",
    "back": "← Todos os 220 Laboratórios",
    "langLabel": "Idioma:",
    "kicker": "INTERDEPENDÊNCIA E DIFERENCIAÇÃO EMOCIONAL",
    "heroTitle": "Auditoria de Codependência e Interdependência Saudável",
    "heroLead": "Vive vigiando o humor alheio, resolvendo tudo pelos outros ou sentindo culpa ao dizer não? Avalie 6 hábitos locais e monte seu plano de ficar na própria pista.",
    "chip1": "6 Eixos de fusão",
    "chip2": "Roteiro desapego afetuoso",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • AVALIE 6 HÁBITOS NAS RELAÇÕES (1 = RARAMENTE, 5 = QUASE SEMPRE)",
    "step1Title": "Com que frequência esses hábitos de excesso de cuidado tiram você do eixo?",
    "step1Sub": "Responda com sinceridade — nada é enviado ou rastreado.",
    "needLabel": "Opcional: 1 necessidade pessoal minha que adiei por alguém (100% local):",
    "calcBtn": "Calcular equilíbrio de interdependência",
    "resetBtn": "Redefinir",
    "resultBadge": "PASSO 2 • SEU PLANO DE INTERDEPENDÊNCIA SAUDÁVEL",
    "needBoxTitle": "A necessidade pessoal que resgato esta semana",
    "meterInterdep": "Equilíbrio de interdependência",
    "scriptTitle": "Roteiro gentil para permanecer na própria pista",
    "stepsTitle": "3 movimentos de desapego com carinho",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar roteiro",
    "shareBtn": "Compartilhar",
    "bridgeBoundaryTitle": "Construtor de Limites",
    "bridgeBoundaryDesc": "Transforme culpa em declarações de limite claras e respeitosas.",
    "bridgeAttTitle": "Decodificador de Apego",
    "bridgeAttDesc": "Decodifique picos de medo de abandono e ensaie respostas firmes.",
    "bridgeGasTitle": "Checagem de Gaslighting",
    "bridgeGasDesc": "Diferencie cuidado mútuo saudável de manipulação ou culpa invertida.",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Marcos psicológicos e referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "stickyTitle": "Pronto para praticar dizer não sem carregar culpa?",
    "stickySub": "Gere falas gentis ou firmes no Construtor de Limites",
    "stickyBtn": "Construtor de Limites →",
    "copied": "Roteiro copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardBadge": "INTERDEPENDÊNCIA · CUIDADO SEM FUSÃO",
    "cardSubPrefix": "Equilíbrio de interdependência: ",
    "cardBalLabel": "Equilíbrio",
    "cardModeLabel": "Modo",
    "cardModeVal": "Própria pista"
  },
  "ru": {
    "title": "Аудит созависимости и здоровой близости | DopaBrain",
    "heroTitle": "Аудит созависимости",
    "calcBtn": "Рассчитать баланс",
    "resetBtn": "Сбросить",
    "storyBtn": "Сохранить карточку (PNG)",
    "copyBtn": "Копировать",
    "shareBtn": "Поделиться",
    "back": "← Лаборатория",
    "stickyBtn": "Границы →"
  },
  "hi": {
    "title": "कोडिपेंडेंसी और स्वस्थ संबंध ऑडिट | DopaBrain",
    "heroTitle": "कोडिपेंडेंसी रीसेट ऑडिट",
    "calcBtn": "संतुलन की गणना करें",
    "resetBtn": "रीसेट",
    "storyBtn": "1080×1920 कार्ड सेव करें (PNG)",
    "copyBtn": "कॉपी करें",
    "shareBtn": "शेयर करें",
    "back": "← वेलनेस लैब",
    "stickyBtn": "सीमा स्क्रिप्ट →"
  },
  "id": {
    "title": "Audit Kodependensi & Kemandirian Emosional | DopaBrain",
    "heroTitle": "Audit Reset Kodependensi",
    "calcBtn": "Hitung Keseimbangan",
    "resetBtn": "Reset",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin",
    "shareBtn": "Bagikan",
    "back": "← Lab Kesehatan",
    "stickyBtn": "Skrip Batasan →"
  },
  "tr": {
    "title": "Karşılıklı Bağımlılık (Codependency) Denetimi | DopaBrain",
    "heroTitle": "Codependency Sıfırlama Denetimi",
    "calcBtn": "Dengeyi Hesapla",
    "resetBtn": "Sıfırla",
    "storyBtn": "1080×1920 Kartı Kaydet (PNG)",
    "copyBtn": "Kopyala",
    "shareBtn": "Paylaş",
    "back": "← Laboratuvar",
    "stickyBtn": "Sınır Oluşturucu →"
  }
};

  var AXES = [
  {
    "id": "mood_scan",
    "en": "Mood Scanning — Feeling responsible when someone else is quiet or upset",
    "ko": "기분 살피기 — 상대가 조용하거나 언짢으면 내 탓처럼 느껴짐",
    "zh": "察言观色 — 别人一沉默或不开心我就觉得是自己的错",
    "ja": "機嫌伺い — 相手が黙ったり不機嫌だと自分のせいだと感じる",
    "de": "Stimmungs-Scan — Mich schuldig fühlen, wenn jemand still oder verstimmt ist",
    "fr": "Scan d’humeur — Me sentir responsable dès que l’autre est silencieux ou contrarié",
    "es": "Radar de humor ajeno — Sentirte culpable cuando otra persona está callada o molesta",
    "pt": "Radar de humor alheio — Sentir culpa quando alguém fica quieto ou chateado"
  },
  {
    "id": "rescuing",
    "en": "Compulsive Rescuing — Jumping in to solve problems nobody asked me to fix",
    "ko": "과잉 구원 — 부탁받지 않은 상대의 문제까지 대신 해결하려 뛰어듦",
    "zh": "强迫性拯救 — 别人没开口求助我就抢着替对方解决难题",
    "ja": "過剰な救済 — 頼まれてもいない相手の問題まで背負って解決しようとする",
    "de": "Zwanghaftes Retten — Probleme lösen, um die mich niemand gebeten hat",
    "fr": "Sauvetage compulsif — Intervenir pour régler des problèmes qu’on ne m’a pas confiés",
    "es": "Rescate compulsivo — Saltar a resolver problemas que nadie te pidió solucionar",
    "pt": "Resgate compulsivo — Pular para resolver problemas que ninguém pediu ajuda"
  },
  {
    "id": "self_abandon",
    "en": "Self-Abandonment — Dropping my rest, budget, or plans to keep the peace",
    "ko": "자기 방기 — 갈등을 피하려고 내 휴식·시간·계획을 쉽게 포기함",
    "zh": "放弃自我 — 为求表面和平轻易牺牲自己的休息、预算或计划",
    "ja": "自己放棄 — 衝突を避けるために自分の休息や予定・予算を簡単に手放す",
    "de": "Selbstaufgabe — Meine Pause, mein Budget oder Pläne für den Frieden opfern",
    "fr": "Abandon de soi — Lâcher mon repos, mon budget ou mes plans pour garder la paix",
    "es": "Abandono propio — Soltar tu descanso, presupuesto o planes para mantener la paz",
    "pt": "Autoabandono — Abrir mão do seu descanso, dinheiro ou planos para manter a paz"
  },
  {
    "id": "approval",
    "en": "Approval Anchor — My calm depends heavily on whether they seem pleased with me",
    "ko": "승인 의존 — 상대의 만족 여부에 따라 내 하루 평온함이 크게 흔들림",
    "zh": "认可锚定 — 我内心平静与否极大取决于对方是否对我满意",
    "ja": "承認依存 — 相手が自分に満足しているかで一日の落ち着きが大きく揺れる",
    "de": "Anerkennungs-Anker — Meine Ruhe hängt stark davon ab, ob andere zufrieden mit mir sind",
    "fr": "Ancrage dans l’approbation — Mon calme dépend fortement du fait qu’on soit content de moi",
    "es": "Ancla en la aprobación — Tu calma depende de si la otra persona parece contenta contigo",
    "pt": "Âncora na aprovação — Sua calma depende de o outro parecer satisfeito com você"
  },
  {
    "id": "guilt_no",
    "en": "Guilt After Boundaries — Feeling selfish or cruel simply for saying \"no\"",
    "ko": "거절 죄책감 — 정당하게 거절하고도 이기적인 사람이 된 듯 괴로움",
    "zh": "设立边界后内疚 — 仅仅说一句“不”就觉得自己自私冷酷",
    "ja": "断る罪悪感 — 正当に「NO」と言っただけで自分が冷たい人間のようで苦しい",
    "de": "Schuld nach Grenzen — Mich egoistisch oder grausam fühlen, nur weil ich „Nein“ sage",
    "fr": "Culpabilité après une limite — Me sentir égoïste ou dur simplement pour avoir dit « non »",
    "es": "Culpa al poner límites — Sentirte egoísta o cruel solo por decir \"no\"",
    "pt": "Culpa após dizer não — Sentir-se egoísta ou frio apenas por impor um limite"
  },
  {
    "id": "conflict_fear",
    "en": "Conflict Avoidance — Swallowing honest needs until quiet resentment builds",
    "ko": "갈등 회피 — 솔직한 욕구를 삼키다 결국 속으로 원망이 쌓임",
    "zh": "回避冲突 — 咽下真实需求，直到心底默默积满怨气",
    "ja": "衝突回避 — 本音を飲み込み続け、静かな不満が溜まってしまう",
    "de": "Konfliktvermeidung — Ehrliche Bedürfnisse schlucken, bis stiller Groll wächst",
    "fr": "Évitement du conflit — Ravaler mes besoins sincères jusqu’à accumuler du ressentiment",
    "es": "Evitación del conflicto — Tragar necesidades reales hasta acumular rencor silencioso",
    "pt": "Evitação de conflito — Engolir necessidades honestas até acumular mágoa quieta"
  }
];

  var TIERS = {
  "high_enmeshment": {
    "title": {
      "en": "High Over-Responsibility Loop — Reclaim Your Emotional Lane",
      "ko": "높은 과잉책임 패턴 — \"사랑하되 분리하기\" 연습 필요",
      "zh": "高强度过度担责循环 — 收回自己的情绪主权",
      "ja": "高い過剰責任ループ — 自分の感情のレーンを取り戻す",
      "de": "Hohe Überverantwortungs-Schleife — Eigene Spur zurückholen",
      "fr": "Forte boucle de sur-responsabilité — Reprenez votre propre voie",
      "es": "Bucle alto de exceso de responsabilidad — Recupera tu carril emocional",
      "pt": "Ciclo alto de excesso de responsabilidade — Retome sua pista emocional"
    },
    "desc": {
      "en": "You are carrying emotional labor that belongs to other adults. Allowing others to feel disappointed while staying kind is the turning point toward sustainable intimacy.",
      "ko": "상대의 감정을 내 어깨에 짊어지느라 정작 나의 에너지와 욕구가 소진되고 있습니다. 돕는 것과 대신 짊어지는 것을 분리하면 관계가 오히려 더 건강해집니다.",
      "zh": "你正背负着本属于其他成年人的情绪劳动。允许他人感到失落同时保持善意，是走向可持续亲密关系的关键转折点。",
      "ja": "本来は他の大人が引き受けるべき感情労働まで背負い込んでいます。優しさを保ちつつ、相手が落胆する体験も相手に委ねることが健全な親密さへの転換点です。",
      "de": "Du trägst emotionale Arbeit, die anderen Erwachsenen gehört. Anderen Enttäuschung zuzumuten und dabei freundlich zu bleiben, ist der Wendepunkt zu gesunder Nähe.",
      "fr": "Vous portez une charge émotionnelle qui appartient à d’autres adultes. Laisser l’autre ressentir sa déception tout en restant aimable marque le tournant vers un lien durable.",
      "es": "Cargas con trabajo emocional que pertenece a otros adultos. Permitir que otros sientan decepción sin dejar de ser amable abre paso a vínculos sostenibles.",
      "pt": "Você carrega um peso emocional que pertence a outros adultos. Deixar que outros sintam frustração mantendo a gentileza abre caminho para intimidade saudável."
    },
    "script": {
      "en": "\"I care about you and I know this is stressful. I trust you to handle your part of this, and I need to protect my own energy tonight.\"",
      "ko": "\"네가 힘든 마음은 충분히 이해하고 응원해. 다만 이 결정과 해결은 네 몫이라 내가 대신 맡기는 어려워. 대신 내 시간을 지킨 뒤 편하게 이야기 나누자.\"",
      "zh": "“我很在乎你，也知道这让人压力很大。我相信你能处理好属于你的那部分，而今晚我需要保护好自己的精力。”",
      "ja": "「あなたの大変さはよく分かるし応援しているよ。ただ、この決定と対応はあなたの領域だから私は引き受けられないんだ。自分の時間を守った上でまた話そう。」",
      "de": "„Du bist mir wichtig und ich weiß, wie stressig das ist. Ich vertraue darauf, dass du deinen Teil regelst — heute Abend muss ich meine eigene Energie schützen.“",
      "fr": "« Je tiens à toi et je sais que c’est stressant. Je te fais confiance pour gérer ta part, et ce soir j’ai besoin de préserver mon énergie. »",
      "es": "\"Me importas y sé que esto estresa. Confío en que manejarás tu parte, y esta noche necesito cuidar mi propia energía.\"",
      "pt": "\"Eu me importo com você e sei que isso pesa. Confio que você cuida da sua parte, e hoje à noite preciso preservar a minha energia.\""
    },
    "steps": {
      "en": [
        "Pause 10 seconds before volunteering to fix a problem—ask \"Do you want listening or brainstorming?\"",
        "Let one minor moment of someone else’s disappointment pass without over-apologizing.",
        "Schedule and keep one non-negotiable personal recharge block this week."
      ],
      "ko": [
        "누군가 고민을 말할 때 \"내가 해결해야 하나?\" 대신 10초 멈추고 \"들어주기만 해도 충분하다\"고 되뇌세요.",
        "하루에 1번은 상대의 불편한 감정을 내가 고치지 않고 그대로 두는 작은 연습을 해보세요.",
        "이번 주 미뤄둔 내 휴식·약속 1가지를 달력에 최우선으로 고정하세요."
      ],
      "zh": [
        "在主动替人收拾摊子前先停10秒——改问一句：“你现在需要我倾听，还是需要一起想办法？”",
        "练习让别人一次小小的失落自然过去，不要立刻过度道歉或补救。",
        "本周在日历里锁定1个不可协商的个人充能时段并守住它。"
      ],
      "ja": [
        "問題解決を買って出る前に10秒立ち止まり、「ただ聴いてほしい？それとも一緒に考える？」と尋ねます。",
        "相手の小さな不満や落胆を、過剰に謝って埋め合わせせずにそのまま通す練習を1日1回行います。",
        "今週のカレンダーに譲れない自分の充電ブロックを1つ確保して守り抜きます。"
      ],
      "de": [
        "Pausiere 10 Sekunden, bevor du rettend einspringst — frage: „Möchtest du Zuhören oder Ideen?“",
        "Lass einen kleinen Moment fremder Enttäuschung vorübergehen, ohne dich übermäßig zu entschuldigen.",
        "Plane diese Woche einen unantastbaren persönlichen Erholungsblock fest ein."
      ],
      "fr": [
        "Faites une pause de 10 secondes avant de vouloir réparer — demandez : « Veux-tu juste une écoute ou des pistes ? »",
        "Laissez passer une petite déception chez l’autre sans vous sur-excuser ni compenser.",
        "Bloquez cette semaine un créneau non négociable pour recharger votre propre énergie."
      ],
      "es": [
        "Pausa 10 segundos antes de ofrecer soluciones y pregunta: \"¿Prefieres solo escucha o ideas?\".",
        "Deja pasar una pequeña molestia ajena sin disculparte en exceso ni compensar.",
        "Agenda y defiende un bloque personal innegociable de descanso esta semana."
      ],
      "pt": [
        "Pause 10 segundos antes de tentar consertar algo — pergunte \"Você quer desabafo ou ideias?\".",
        "Deixe passar uma pequena frustração alheia sem pedir desculpas em excesso.",
        "Bloqueie e cumpra um período pessoal inegociável de recarga esta semana."
      ]
    }
  },
  "transitional": {
    "title": {
      "en": "Transitional Balance — Strengthening Your Own Lane",
      "ko": "전환기 균형 — 눈치와 자기돌봄 사이의 줄다리기",
      "zh": "过渡平衡期 — 正在稳固自己的边界赛道",
      "ja": "移行期のバランス — 自分の軸を固めている段階",
      "de": "Übergangs-Balance — Eigene Spur weiter stärken",
      "fr": "Équilibre de Transition — Consolider votre propre voie",
      "es": "Equilibrio en transición — Fortaleciendo tu propio carril",
      "pt": "Equilíbrio em transição — Fortalecendo sua própria pista"
    },
    "desc": {
      "en": "You already hold healthy awareness, yet high-stress moments or close relationships still trigger rescuing or guilt. Consistent small boundaries lock in lasting change.",
      "ko": "건강한 경계의 필요성을 잘 알고 있지만, 스트레스가 높거나 가까운 관계일수록 옛 습관(과잉배려·죄책감)이 되살아나는 구간입니다.",
      "zh": "你已经具备健康边界意识，但高压时刻或亲密关系仍可能触发拯救欲或内疚。持续微小的边界练习会让改变真正落地。",
      "ja": "健全な境界線の必要性は理解していますが、強いストレスや身近な関係では古い顔色伺い・罪悪感が顔を出しやすい段階です。",
      "de": "Du hast bereits ein gutes Bewusstsein, doch Stress oder enge Beziehungen triggern noch Retten oder Schuld. Konsequente kleine Grenzen festigen die Veränderung.",
      "fr": "Vous avez déjà une belle lucidité, mais le stress ou les liens proches réveillent encore le sauvetage ou la culpabilité. De petites limites constantes ancrent le changement.",
      "es": "Ya tienes conciencia sana, aunque bajo estrés todavía aparece el impulso de rescatar o sentir culpa. Pequeños límites constantes consolidan el cambio.",
      "pt": "Você já tem boa consciência, mas em momentos tensos o resgate ou a culpa ainda aparecem. Pequenos limites consistentes firmam a mudança."
    },
    "script": {
      "en": "\"I want to be honest so resentment does not build—I cannot take this on right now, and I appreciate you understanding.\"",
      "ko": "\"내 의견과 일정도 중요해서 이번에는 어렵겠어. 대신 다음 주에 가능한 시간으로 맞춰보자.\"",
      "zh": "“我想对你坦诚以免日后积压怨气——我现在确实接不下这件事，感谢你的理解。”",
      "ja": "「不満を溜めないために正直に伝えると、今はこれを引き受ける余裕がないんだ。理解してくれると助かるよ。」",
      "de": "„Ich möchte ehrlich sein, damit kein Groll entsteht — ich kann das gerade nicht übernehmen und danke dir für dein Verständnis.“",
      "fr": "« Je préfère être honnête pour éviter tout ressentiment : je ne peux pas prendre cela en charge maintenant, merci de ta compréhension. »",
      "es": "\"Prefiero ser sincero para que no se acumule molestia: ahora mismo no puedo asumir esto, y agradezco tu comprensión.\"",
      "pt": "\"Prefiro ser honesto para não gerar ressentimento: não consigo assumir isso agora e agradeço pela compreensão.\""
    },
    "steps": {
      "en": [
        "Use a 1-hour pause before saying yes to new favors: \"Let me check my bandwidth first.\"",
        "State preferences directly instead of hoping others guess what you need.",
        "Separate empathy (\"I see you are upset\") from responsibility (\"It is my job to fix it\")."
      ],
      "ko": [
        "부탁을 받으면 즉답하지 말고 \"내 일정 확인해 보고 답할게\"로 1시간 여유를 두세요.",
        "거절 뒤 길게 변명하지 말고 따뜻한 한 문장으로 마무리하세요.",
        "상대의 기분과 내 하루 컨디션을 별개의 날씨로 바라보세요."
      ],
      "zh": [
        "答应新请求前给自己留1小时缓冲：“我先核对一下日程再回复你。”",
        "直接说出你的偏好，不再指望别人能凭空猜中你的需求。",
        "把共情（“我看见你很难受”）与担责（“必须由我来修好”）明确分开。"
      ],
      "ja": [
        "新しい頼み事に即答せず「予定を確認してから返事するね」と1時間の余白を置きます。",
        "察してもらうのを期待せず、自分の希望を穏やかに言葉で伝えます。",
        "共感（つらい気持ちは分かる）と責任（自分が解決すべきだ）を切り離します。"
      ],
      "de": [
        "Nutze vor neuen Zusagen eine 1-Stunden-Pause: „Ich prüfe erst meine Kapazität.“",
        "Sprich Wünsche direkt aus, statt zu hoffen, dass andere sie erraten.",
        "Trenne Empathie („Ich sehe, du bist traurig“) von Verantwortung („Es ist mein Job, das zu richten“)."
      ],
      "fr": [
        "Prenez 1 heure avant d’accepter un service : « Laisse-moi vérifier ma disponibilité d’abord. »",
        "Exprimez vos préférences directement au lieu d’espérer qu’on les devine.",
        "Séparez l’empathie (« je vois que tu es contrarié ») de la responsabilité (« c’est à moi de tout réparer »)."
      ],
      "es": [
        "Usa una pausa de 1 hora antes de aceptar favores nuevos: \"Déjame revisar mi tiempo primero\".",
        "Expresa preferencias directo en lugar de esperar que adivinen qué necesitas.",
        "Distingue empatía (\"Veo que estás mal\") de responsabilidad (\"Es mi deber arreglarlo\")."
      ],
      "pt": [
        "Adote pausa de 1 hora antes de aceitar favores: \"Vou checar meu tempo primeiro\".",
        "Diga o que prefere diretamente em vez de esperar que adivinhem.",
        "Separe empatia (\"Vejo que está difícil\") de obrigação (\"É meu dever resolver\")."
      ]
    }
  },
  "interdependent": {
    "title": {
      "en": "Grounded Interdependence Balance",
      "ko": "건강한 상호독립 균형 유지 중",
      "zh": "稳固的健康互赖平衡",
      "ja": "安定した健全な相互依存バランス",
      "de": "Geerdete Interdependenz-Balance",
      "fr": "Équilibre d’Interdépendance Saine",
      "es": "Equilibrio sólido de interdependencia",
      "pt": "Equilíbrio firme de interdependência"
    },
    "desc": {
      "en": "You maintain healthy emotional differentiation—offering care without abandoning your own needs. Keep checking in during high-stress seasons.",
      "ko": "따뜻한 연결과 건강한 자기 경계가 비교적 균형을 이루고 있습니다. 지치는 시기에도 이 기준을 지키는 것이 핵심입니다.",
      "zh": "你保持着良好的情绪分化——既能给予关怀，又不会丢弃自己的需求。在高压时期继续保持这份清醒即可。",
      "ja": "温かい思いやりと健全な自己境界のバランスが整っています。疲れが溜まる時期にもこの基準を保つことが鍵になります。",
      "de": "Du hältst eine gesunde emotionale Differenzierung — du schenkst Fürsorge, ohne dich selbst zu verlassen.",
      "fr": "Vous maintenez une différenciation émotionnelle saine : vous offrez du soutien sans renier vos propres besoins.",
      "es": "Sostienes diferenciación emocional sana: acompañas con afecto sin abandonar tus necesidades. Sigue revisándote en etapas de mucho estrés.",
      "pt": "Você sustenta diferenciação emocional saudável — oferece cuidado sem abandonar a si mesmo. Continue se observando em fases pesadas."
    },
    "script": {
      "en": "\"I value supporting each other openly—here is what works for me this week, and I would love to hear what works for you.\"",
      "ko": "\"서로 솔직하게 필요한 걸 말할 수 있어서 좋아. 나는 오늘 이렇게 쉬고 내일 다시 힘내볼게.\"",
      "zh": "“我很珍惜我们坦诚互相支持的状态——这是我这周舒服的安排，也很想听听你的节奏。”",
      "ja": "「お互いに率直に伝え合える関係が心地いいよ。今週の私はこう動くつもりだけど、そちらはどうかな？」",
      "de": "„Ich schätze unsere offene gegenseitige Unterstützung — das passt für mich diese Woche, und wie sieht es bei dir aus?“",
      "fr": "« J’apprécie qu’on se soutienne ouvertement : voici ce qui me convient cette semaine, et j’aimerais savoir ce qui te convient aussi. »",
      "es": "\"Valoro que nos apoyemos con claridad: esto funciona para mí esta semana y me encantará saber qué funciona para ti.\"",
      "pt": "\"Valorizo nosso apoio aberto — o que funciona para mim nesta semana é isso, e quero ouvir como fica melhor para você.\""
    },
    "steps": {
      "en": [
        "Reinforce what works by naming clear expectations early in new projects or friendships.",
        "Watch for fatigue dips—exhaustion is when old people-pleasing habits briefly return.",
        "Invest deeply in reciprocal relationships that celebrate your boundaries."
      ],
      "ko": [
        "건강하게 거절하고 지켜낸 순간들을 스스로 인정해 주세요.",
        "에너지가 떨어질 때만 과잉책임 습관이 올라오지 않는지 주 1회 점검하세요.",
        "상호 존중이 통하는 관계에 더 많은 시간을 투자하세요."
      ],
      "zh": [
        "在开启新合作或新友情早期就清晰沟通彼此期待，巩固有效模式。",
        "留意精力低谷期——极度疲惫时旧有的讨好惯性最容易短暂回潮。",
        "把更多精力投入那些尊重并欣赏你健康边界的双向关系。"
      ],
      "ja": [
        "新しい関係やプロジェクトの早い段階で期待値を言語化し、良い習慣を強化します。",
        "疲労が溜まった時だけ古い過剰配慮が顔を出さないか週1回振り返ります。",
        "あなたの境界線を尊重し喜んでくれる相互的な関係に時間を使いましょう。"
      ],
      "de": [
        "Bestärke das Gute, indem du Erwartungen in neuen Kontakten früh klar aussprichst.",
        "Achte auf Erschöpfungstiefs — dort melden sich alte People-Pleasing-Reflexe kurz zurück.",
        "Investiere tief in wechselseitige Beziehungen, die deine Grenzen feiern."
      ],
      "fr": [
        "Renforcez cet équilibre en posant tôt vos attentes dans les nouveaux projets ou liens.",
        "Surveillez les baisses d’énergie — la fatigue réveille parfois brièvement les vieux réflexes.",
        "Investissez dans des relations réciproques qui respectent et valorisent vos limites."
      ],
      "es": [
        "Refuerza acuerdos nombrando expectativas claras al iniciar proyectos o amistades nuevas.",
        "Vigila caídas por cansancio: la fatiga suele despertar viejos reflejos complacientes.",
        "Invierte tiempo en relaciones recíprocas que celebren tus límites."
      ],
      "pt": [
        "Reforce combinados claros logo no início de projetos e relações novas.",
        "Fique atento ao cansaço extremo, quando velhos hábitos de agradar costumam reaparecer.",
        "Invista em vínculos recíprocos que respeitem seus limites."
      ]
    }
  }
};

  var STORAGE_KEY = 'dopabrain_codependency_audit_v1';
  var state = {
    lang: 'en',
    scores: { mood_scan: 4, rescuing: 3, self_abandon: 4, approval: 3, guilt_no: 4, conflict_fear: 3 },
    need: ''
  };

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function pickLang(obj) {
    if (!obj) return '';
    return obj[state.lang] || obj.en || '';
  }

  function sendSafeEvent(tier, dominant) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'codependency_audit_complete', {
        tool_slug: 'codependency-reset-audit',
        balance_tier: tier,
        dominant_axis: dominant,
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
      lbl.textContent = pickLang(ax);
      var val = document.createElement('span');
      val.className = 'axis-val';
      val.id = 'val-' + ax.id;
      val.textContent = state.scores[ax.id] + ' / 5';
      head.appendChild(lbl);
      head.appendChild(val);

      var inp = document.createElement('input');
      inp.type = 'range';
      inp.min = '1';
      inp.max = '5';
      inp.value = String(state.scores[ax.id]);
      inp.id = 'ax-' + ax.id;
      inp.className = 'axis-range';
      inp.addEventListener('input', function () {
        state.scores[ax.id] = Number(inp.value);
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
    var dominant = AXES[0].id;
    var topScore = 0;
    AXES.forEach(function (ax) {
      var v = Number(state.scores[ax.id]) || 3;
      sum += v;
      if (v > topScore) { topScore = v; dominant = ax.id; }
    });
    var balancePct = Math.round(((30 - sum) / 24) * 100);
    var tier = balancePct < 40 ? 'high_enmeshment' : balancePct < 70 ? 'transitional' : 'interdependent';
    var data = TIERS[tier];
    return {
      balancePct: balancePct,
      tier: tier,
      dominant: dominant,
      title: pickLang(data.title),
      desc: pickLang(data.desc),
      script: pickLang(data.script),
      steps: pickLang(data.steps)
    };
  }

  function renderResult(emit) {
    var inp = document.getElementById('needInput');
    state.need = inp ? inp.value.trim() : '';
    var res = compute();

    document.getElementById('verdictTitle').textContent = res.title;
    document.getElementById('verdictDesc').textContent = res.desc;
    document.getElementById('balanceOut').textContent = res.balancePct + '%';
    document.getElementById('balanceBar').style.width = res.balancePct + '%';
    document.getElementById('ownLaneScript').textContent = res.script;

    var needBox = document.getElementById('needBox');
    var needOut = document.getElementById('needOut');
    if (state.need) {
      needOut.textContent = state.need;
      needBox.hidden = false;
    } else {
      needOut.textContent = '';
      needBox.hidden = true;
    }

    var list = document.getElementById('actionList');
    list.textContent = '';
    res.steps.forEach(function (s) {
      var li = document.createElement('li');
      li.textContent = s;
      list.appendChild(li);
    });

    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(res.tier, res.dominant);
  }

  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ scores: state.scores, need: state.need })); } catch (_) {}
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (p.scores && typeof p.scores === 'object') state.scores = Object.assign(state.scores, p.scores);
      if (typeof p.need === 'string') state.need = p.need;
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
    var needInput = document.getElementById('needInput');
    if (needInput && state.need) needInput.value = state.need;

    document.getElementById('calcBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      AXES.forEach(function (a) { state.scores[a.id] = 3; });
      state.need = '';
      if (needInput) needInput.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true;
      buildAxes();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('ownLaneScript').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = 'https://dopabrain.com/portal/tools/codependency-reset-audit.html' + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: 'codependency-reset-audit',
        filename: 'dopabrain-interdependence-reset-card.png',
        badge: t('cardBadge'),
        headline: res.title,
        subtitle: t('cardSubPrefix') + res.balancePct + '%',
        metrics: [
          { label: t('cardBalLabel'), value: res.balancePct + '%' },
          { label: t('cardModeLabel'), value: t('cardModeVal') }
        ],
        quote: res.script,
        accent: '#38bdf8',
        accent2: '#a855f7'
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
