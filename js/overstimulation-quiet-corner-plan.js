/* Rapid Home Overstimulation & Quiet-Corner Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Rapid Home Overstimulation & Quiet-Corner Planner | DopaBrain",
    "metaDesc": "Snapping at family because the kitchen fan, bright overheads, and phone pings all hit at once? Audit your 5 loudest home sensory triggers locally and design a 5-minute low-input quiet corner.",
    "kicker": "SENSORY CALM • HOME OVERSTIMULATION QUIET-CORNER PLANNER",
    "heroTitle": "Rapid Home Overstimulation & Quiet-Corner Planner",
    "heroLead": "Snapping at family because the kitchen fan, bright overheads, and phone pings all hit at once? Audit your 5 loudest home sensory triggers locally and design a 5-minute low-input quiet corner.",
    "chip1": "5 Sensory Triggers",
    "chip2": "5-Min Calm Kit",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR LOUDEST HOME SENSORY TRIGGERS (1 = CALM, 5 = OVERWHELMED)",
    "step1Title": "Which environmental inputs stack up and push you over the edge?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The one calm spot & 2 sensory items for my 5-minute quiet corner (100% local):",
    "ctaBtn": "Design My 5-Minute Quiet-Corner Reset",
    "resultBadge": "STEP 2 • YOUR 5-MINUTE SENSORY DECOMPRESSION BLUEPRINT",
    "noteTitle": "My Low-Input Quiet Spot",
    "meterLabel": "Home Sensory Comfort",
    "scriptTitle": "Kind 1-Line Household Boundary Cue",
    "stepsTitle": "3 Fast Environmental Swaps That Cut Overstimulation in Half",
    "stickyTitle": "Curious how strongly your nervous system processes sensory details?",
    "stickySub": "Take the free 2-min HSP Sensitivity Test",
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
    "title": "과자극 순간을 진정시키는 집 안 1평 쉼터·감각 리셋 설계기 | DopaBrain",
    "metaDesc": "주방 환풍기 소리, 눈부신 형광등, 알림음이 한꺼번에 쏟아져 이유 없이 예민해지나요? 5가지 집 안 감각 과부하를 점검하고 5분 만에 신경을 가라앉히는 나만의 1평 쉼터를 설계하세요.",
    "kicker": "감각 진정 · 과자극 집 안 1평 쉼터(콰이어트 코너) 설계기",
    "heroTitle": "과자극 순간을 진정시키는 집 안 1평 쉼터·감각 리셋 설계기",
    "heroLead": "주방 환풍기 소리, 눈부신 형광등, 알림음이 한꺼번에 쏟아져 이유 없이 예민해지나요? 5가지 집 안 감각 과부하를 점검하고 5분 만에 신경을 가라앉히는 나만의 1평 쉼터를 설계하세요.",
    "chip1": "5가지 감각 과부하",
    "chip2": "5분 진정 키트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 집 안에서 신경을 가장 거슬리게 하는 감각 자극 (1 = 편안, 5 = 과부하)",
    "step1Title": "동시에 겹치면 금방 짜증·피로가 치솟는 실내 감각 자극은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 5분 쉼터 자리 & 진정 소품 2가지 (100% 로컬):",
    "ctaBtn": "내 집 안 5분 감각 진정 쉼터 플랜 보기",
    "resultBadge": "2단계 • 5분 감각 감압 & 콰이어트 코너 설계도",
    "noteTitle": "나의 저자극 쉼터 세팅",
    "meterLabel": "실내 감각 쾌적도",
    "scriptTitle": "가족·동거인에게 부드럽게 쓰는 1줄 안내",
    "stepsTitle": "실내 과자극을 절반으로 줄이는 3가지 환경 전환",
    "stickyTitle": "나의 신경계가 빛·소리·자극에 얼마나 민감한지 확인해 볼까요?",
    "stickySub": "무료 2분 HSP 초민감성 테스트 진행하기",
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
    "title": "居家快速感官过载与5分钟安静角落规划器 | DopaBrain",
    "heroTitle": "居家感官过载与5分钟安静角落规划器",
    "heroLead": "抽油烟机声、惨白顶灯、外卖门铃加上满桌杂物让你一秒烦躁破防？在本地诊断5大居家感官叠加源，3招关灯降噪搭出专属于你的减压角。",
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
    "metaDesc": "油烟机响、刺眼白炽吊灯加上手机提示音一起来，突然冲家人发脾气？在本地排查5大居家高噪感官刺点，搭一个随时可躲的5分钟低刺激角落。",
    "kicker": "感官宁静 • 居家感官过载与安静角落设计",
    "chip1": "5大居家感官刺点",
    "chip2": "5分钟静心角",
    "step1Badge": "第 1 步 • 找出家里最快把你逼到临界点的感官噪音（1 = 舒适，5 = 炸毛）",
    "step1Title": "家里哪些环境刺激一叠在一起就让你瞬间想爆发？",
    "step1Sub": "所有评估和个人安静角落设置仅存当前浏览器本地，绝无泄露。",
    "inputLabel": "选填：我家里指定的1个安静小角落 + 2件减压安神小物（100%本地）：",
    "ctaBtn": "设计我的5分钟安静角落重启方案",
    "resultBadge": "第 2 步 • 你的5分钟居家感官降维解压蓝图",
    "noteTitle": "我的低输入安静角落",
    "meterLabel": "居家感官舒适度",
    "scriptTitle": "不伤家人和气的「感官超载暂避」1句话",
    "stepsTitle": "瞬间把家里感官压迫感砍半的3个环境微调",
    "stickyTitle": "好奇你的神经系统处理外界感官细节的强度有多高吗？",
    "stickySub": "体验免费的2分钟高敏感（HSP）自测",
    "stickyBtn": "HSP测评 →"
  },
  "ja": {
    "title": "おうち感覚過負荷（オーバーシミュレーション）5分静養コーナー設計 | DopaBrain",
    "heroTitle": "おうち感覚過負荷・5分間クールダウン角プランナー",
    "heroLead": "生活音・明るすぎるLED・散らかった視覚情報が重なって急にピリピリしていませんか？5つの環境ストレスをローカル整理し、家族に優しい一言と5分休息スポットを設定。",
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
    "metaDesc": "換気扇の音・白い天井照明・スマホ通知が一気に重なって家族にイライラが爆発しそう？家の5大感覚トリガーをローカル点検し、5分で神経を休める静かな特等席を設計。",
    "kicker": "感覚の静けさ • おうち過剰刺激＆静養コーナー設計",
    "chip1": "5つの環境刺激",
    "chip2": "5分リセット角",
    "step1Badge": "STEP 1 • 家の中で一番刺激が重なりやすい要素を確認（1 = 快適、5 = 限界）",
    "step1Title": "どんな自宅の環境刺激が積み重なると余裕が一気に切れますか？",
    "step1Sub": "回答や設定メモはお使いのブラウザ内のみで処理されます。",
    "inputLabel": "任意：自宅の落ち着いた1スポット＋感覚リセット用アイテム2つ（100%ローカル）：",
    "ctaBtn": "5分間クワイエットコーナーを作る",
    "resultBadge": "STEP 2 • 5分間の感覚デトックス設計図",
    "noteTitle": "低刺激の落ち着きスポット",
    "meterLabel": "おうち感覚快適度",
    "scriptTitle": "家族を傷つけず伝えられる「10分クールダウン」ひと言",
    "stepsTitle": "自宅の感覚過負荷を半分に減らす3つの環境スイッチ",
    "stickyTitle": "ご自身の神経が感覚刺激をどれくらい強く受け取りやすいか気になりませんか？",
    "stickySub": "無料の2分HSP繊細さ診断を受ける",
    "stickyBtn": "HSP診断 →"
  },
  "es": {
    "title": "Plan de Rincón Sensorial de Calma para Sobreestimulación en Casa | DopaBrain",
    "metaDesc": "¿Llegar a casa saturado de luces frías, ruido y notificaciones? Audita 5 cargas sensoriales localmente y diseña un rincón de 10 minutos con luz cálida y baja fricción.",
    "kicker": "REGULACIÓN SENSORIAL • RINCÓN DE DESCOMPRESIÓN EN CASA",
    "heroTitle": "Plan de Rincón Tranquilo contra Sobreestimulación",
    "heroLead": "¿Sientes irritabilidad física por luces fuertes, voces y pantallas al final del día? Identifica 5 cargas sensoriales y monta tu rincón de calma en 10 minutos.",
    "chip1": "Luz 2700K cálida",
    "chip2": "Pausa de 10 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU SATURACIÓN SENSORIAL DE HOY (1 = CALMO, 5 = SATURADO)",
    "step1Title": "¿Qué estímulos están rebasando tu sistema nervioso hoy?",
    "step1Sub": "Todas tus respuestas quedan 100% privadas en tu navegador.",
    "inputLabel": "Opcional: Tu lugar físico elegido para este rincón (sillón, alfombra, borde de cama — 100% local):",
    "ctaBtn": "Diseñar mi rincón sensorial de calma",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE RINCÓN SENSORIAL DE 10 MINUTOS",
    "noteTitle": "Mi punto físico elegido en casa",
    "meterLabel": "Reserva de calma sensorial",
    "scriptTitle": "Frase amable para pedir 10 minutos de silencio al llegar",
    "stepsTitle": "3 cambios inmediatos en tu espacio que bajan revoluciones",
    "stickyTitle": "¿Tu sensibilidad emocional o sensorial suele ser alta todo el día?",
    "stickySub": "Explora tu perfil de Persona Altamente Sensible (PAS) en 2 min",
    "stickyBtn": "Test PAS / HSP →",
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
    "title": "Plano de Cantinho Sensorial contra Hiperestimulação em Casa | DopaBrain",
    "metaDesc": "Chegando em casa exausto de luz branca, barulho e tela demais? Mapeie 5 sobrecargas sensoriais localmente e monte um cantinho de descompressão de 10 minutos.",
    "kicker": "REGULAÇÃO SENSORIAL • CANTINHO DE DESCOMPRESSÃO",
    "heroTitle": "Plano de Cantinho Calmo contra Hiperestimulação",
    "heroLead": "Luz forte, som alto e mil estímulos dão vontade de sumir? Audite 5 gatilhos sensoriais no navegador e prepare um refúgio rápido de 10 minutos em casa.",
    "chip1": "Luz 2700K quente",
    "chip2": "Buffer de 10 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SUA SATURAÇÃO SENSORIAL HOJE (1 = CALMO, 5 = NO TALO)",
    "step1Title": "Quais estímulos estão pesando mais no seu sistema nervoso agora?",
    "step1Sub": "Suas escolhas ficam 100% locais no navegador — nada é enviado.",
    "inputLabel": "Opcional: O ponto físico da sua casa para virar cantinho calmo (poltrona, tapete — 100% local):",
    "ctaBtn": "Montar meu cantinho sensorial de calma",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE DESCOMPRESSÃO DE 10 MINUTOS",
    "noteTitle": "Meu ponto escolhido na casa",
    "meterLabel": "Folga sensorial atual",
    "scriptTitle": "Aviso gentil para ter 10 minutos de silêncio ao chegar",
    "stepsTitle": "3 ajustes simples no ambiente para desacelerar rápido",
    "stickyTitle": "Você sente estímulos do mundo bem mais forte que a média?",
    "stickySub": "Descubra seu perfil de Pessoa Altamente Sensible (PAS/HSP)",
    "stickyBtn": "Teste PAS / HSP →",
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
    "title": "Zuhause überreizt? Dein 5-Minuten-Ruhe-Eck-Planer | DopaBrain",
    "heroTitle": "Überreizung zuhause stoppen: 5-Min-Ruhe-Ecke planen",
    "heroLead": "Du fährst die Familie an, weil Lärm, Deckenlicht und Unordnung kippen? Prüfe 5 sensorische Reiz-Stapel lokal für ein schnelles 10-Min-Abkühlen.",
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
    "metaDesc": "Dunstabzug, grelles Deckenlicht und Handy-Pings treffen gleichzeitig auf dich ein? Analysiere 5 Heim-Reize lokal und bau dir eine reizarme 5-Min-Ruheecke.",
    "kicker": "REIZ-ENTLASTUNG • ZUHAUSE ÜBERREIZUNG & RUHE-ECKE",
    "chip1": "5 Reiz-Faktoren",
    "chip2": "5-Min-Ruheecke",
    "step1Badge": "SCHRITT 1 • HAUS-REIZE PRÜFEN (1 = RUHIG, 5 = ÜBERREIZT)",
    "step1Title": "Welche Reiz-Kombination bringt dein Fass daheim zum Überlaufen?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein ruhiger Platz daheim + 2 reizarme Hilfsmittel (100 % lokal):",
    "ctaBtn": "Meine 5-Min-Ruheecke planen",
    "resultBadge": "SCHRITT 2 • DEIN 5-MIN-SENSORIK-RESET-PLAN",
    "noteTitle": "Mein reizarmer Ruheplatz",
    "meterLabel": "Wohn-Sinneskomfort",
    "scriptTitle": "Freundlicher 1-Zeiler an Mitbewohner oder Familie",
    "stepsTitle": "3 schnelle Raum-Anpassungen gegen Überreizung",
    "stickyTitle": "Wie intensiv verarbeitet dein Nervensystem Sinneseindrücke?",
    "stickySub": "Starte den kostenlosen 2-Min-HSP-Test",
    "stickyBtn": "HSP-Test →"
  },
  "fr": {
    "title": "Surstimulation à la Maison : Planifier un Coin Calme 5 Min | DopaBrain",
    "heroTitle": "Calmer la Surstimulation Maison en 5 Minutes",
    "heroLead": "Bruits d’appareils, lumières vives et bazar visuel vous mettent à bout de nerfs ? Auditez 5 surcharges en local et installez un sas apaisant immédiat.",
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
    "metaDesc": "Hotte, plafonniers crus et alertes s’accumulent jusqu’à vous faire craquer ? Auditez 5 déclencheurs domestiques en local et créez votre coin apaisement 5 min.",
    "kicker": "CALME SENSORIEL • PLANIFICATEUR DE COIN CALME MAISON",
    "chip1": "5 surcharges maison",
    "chip2": "Kit calme 5 min",
    "step1Badge": "ÉTAPE 1 • REPÉRER VOS SURCHARGES DOMESTIQUES (1 = PAISIBLE, 5 = SATURÉ)",
    "step1Title": "Quels stimuli de la maison s’empilent jusqu’à vous faire craquer ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Mon coin calme + 2 objets sensoriels apaisants (100 % local) :",
    "ctaBtn": "Créer mon coin calme 5 minutes",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE DÉCOMPRESSION EN 5 MINUTES",
    "noteTitle": "Mon recoin basse stimulation",
    "meterLabel": "Confort sensoriel maison",
    "scriptTitle": "Phrase douce d’avertissement pour le foyer",
    "stepsTitle": "3 ajustements rapides qui coupent la surstimulation de moitié",
    "stickyTitle": "Curieux de savoir avec quelle intensité vos sens captent le monde ?",
    "stickySub": "Faites le test HSP gratuit en 2 minutes",
    "stickyBtn": "Test HSP →"
  },
  "ru": {
    "title": "План «тихого уголка» дома при сенсорной перегрузке | DopaBrain",
    "heroTitle": "План «тихого уголка» дома при сенсорной перегрузке",
    "heroLead": "Снизьте шум и яркий свет дома, создав 5-минутную зону спокойствия.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "होम ओवरस्टिमुलेशन और क्वाइट-कॉर्नर प्लानर | DopaBrain",
    "heroTitle": "होम ओवरस्टिमुलेशन और क्वाइट-कॉर्नर प्लानर",
    "heroLead": "शोर व तेज़ रोशनी से राहत पाने के लिए 5-मिनट का शांत कोना तैयार करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Sudut Tenang Anti Overstimulasi Rumah | DopaBrain",
    "heroTitle": "Perencana Sudut Tenang Anti Overstimulasi Rumah",
    "heroLead": "Redakan kebisingan dan silau di rumah dengan sudut tenang 5 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Evde Aşırı Uyarılma ve Sessiz Köşe Planlayıcı | DopaBrain",
    "heroTitle": "Evde Aşırı Uyarılma ve Sessiz Köşe Planlayıcı",
    "heroLead": "Gürültü ve parlak ışığı azaltıp 5 dakikalık sakin bir dinlenme köşesi kurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "harsh_overhead_light",
    "en": "Harsh Overhead Glare — Cool-white ceiling LEDs running at night",
    "ko": "눈부신 천장 직사광 — 저녁에도 차가운 백색 형광등이 환하게 켜져 있음",
    "zh": "冷白顶灯强光——晚上还开着大亮晃眼的冷白吸顶灯",
    "ja": "まぶしい白い天井灯 — 夜になっても煌々とした白いLEDをつけたまま",
    "de": "Grelles Deckenlicht — Abends laufen noch harte kaltweiße LEDs",
    "fr": "Plafonniers crus — Lumières blanches froides encore allumées le soir",
    "es": "Iluminación fría superior — Luces blancas de techo que agotan vista y cabeza",
    "pt": "Luz branca de teto — Iluminação fria que cansa olhos e sistema nervoso"
  },
  {
    "id": "layered_noise_hum",
    "en": "Layered Background Noise — TV, appliances, notifications, and overlapping chatter",
    "ko": "겹치는 배경 소음 — TV·가전 소음·알림음·대화가 동시에 울림",
    "zh": "多层声音混响——电视、电器轰鸣、手机提示音加上几个人同时说话",
    "ja": "重なる生活音 — テレビ・家電の音・通知・複数の会話が同時に響く",
    "de": "Mehrschichtiger Lärm — TV, Gerätebrummen, Pings & Gespräche zugleich",
    "fr": "Bruits empilés — Télé, électroménager, alertes et discussions simultanées",
    "es": "Ruido simultáneo — Voces, tele, tráfico o electrodomésticos sonando a la vez",
    "pt": "Barulho acumulado — TV, notificações, trânsito e vozes ao mesmo tempo"
  },
  {
    "id": "visual_pile_clutter",
    "en": "Visual Clutter Density — Crowded counters and open piles pulling constant micro-attention",
    "ko": "시각적 어지러움 — 시야에 잡동사니와 미처리 물건이 가득함",
    "zh": "视觉杂物密度高——台面堆满东西，眼睛扫过去就被无数待办琐事勾走注意",
    "ja": "視覚的な散らかり — テーブルや棚の雑多な物が無意識に脳のメモリを食う",
    "de": "Visuelle Unruhe — Vollgestellte Flächen ziehen laufend Mikro-Aufmerksamkeit",
    "fr": "Encombrement visuel — Plans chargés et piles d’objets qui happent l’attention",
    "es": "Cero transición al llegar — Pasar directo de trabajo/calle a exigencias domésticas",
    "pt": "Zero transição ao chegar — Entrar da rua direto para cobranças da casa"
  },
  {
    "id": "uncomfortable_clothes",
    "en": "Tactile & Clothing Irritation — Tight waistbands, scratchy tags, or stuffy room temp",
    "ko": "촉각·온도 불쾌감 — 답답한 옷·실내 더위·건조함이 신경을 긁음",
    "zh": "衣物闷热勒感——紧绷裤腰、扎人标签或闷不透气的室温放大烦躁",
    "ja": "服・室温の不快感 — きついウエストやチクチクするタグ、蒸し暑さ",
    "de": "Kleidungs- & Temperaturreiz — Enge Bünde, kratzende Etiketten, stickige Luft",
    "fr": "Gêne tactile ou chaleur — Ceintures serrées, étiquettes qui grattent ou pièce étouffante",
    "es": "Texturas o ropa apretada — Etiquetas, cinturones o calzado incómodo aún puesto",
    "pt": "Roupa ou textura apertada — Cinto, sapato ou tecido desconfortável ainda no corpo"
  },
  {
    "id": "zero_transition_buffer",
    "en": "No Arrival Buffer — Jumping straight from commute/work into chores and requests",
    "ko": "귀가 완충 부재 — 퇴근하자마자 5분도 못 쉬고 바로 요청과 집안일에 투입됨",
    "zh": "零进门换挡缓冲区——刚下班回家直接一头扎进做饭、杂务和各种提问",
    "ja": "帰宅直後のクールダウン無し — 通勤・仕事から即座に家事や要求の渦に突入する",
    "de": "Kein Ankommens-Puffer — Vom Job direkt in Hausarbeit & Bitten stürzen",
    "fr": "Zéro sas de transition — Passer sans pause du trajet aux corvées et demandes",
    "es": "Reflejo de revisar el móvil — Abrir pantalla buscando \"descansar\" y saturarte más",
    "pt": "Impulso do celular — Tentar relaxar rolando feed e sair ainda mais estimulado"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Acute Sensory Stacking — Switch Off Overhead Glare & Claim 10 Quiet Minutes",
      "D": "Sensory-processing research (Aron, 1997; Dunn, 2001) shows irritation during overstimulation is a physiological threshold signal, not a character flaw. Lowering just 2 sensory channels (light + sound) rapidly calms sympathetic arousal.",
      "S": "\"My senses are maxed out right now—I’m taking 10 quiet minutes with a warm lamp so I can come back kind and present.\"",
      "L": [
        "Switch off cool overhead ceiling lights after sunset and use 1 warm 2700K floor/desk lamp.",
        "Keep earplugs or noise-canceling headphones in one dedicated spot for instant sound relief.",
        "Build a 1-chair \"quiet corner\" with soft fabric, water, and zero screens for a 10-minute post-work buffer."
      ]
    },
    "ko": {
      "T": "감각 과부하 누적 — 지금 천장등을 끄고 10분간 저자극 코너로 대피하세요",
      "D": "감각처리 연구(Aron, 1997; Dunn, 2001)에 따르면 과자극 시의 예민함은 성격 문제가 아니라 신경계 한계 신호입니다. 빛과 소리 2개 채널만 동시에 낮춰도 교감신경 흥분이 빠르게 가라앉습니다.",
      "S": "\"지금 감각이 꽉 차서 딱 10분만 조용한 방에서 숨 돌리고 밝은 얼굴로 다시 올게.\"",
      "L": [
        "해 진 뒤에는 차가운 천장등을 끄고 따뜻한 전구색(2700K) 스탠드 1개만 켜 두세요.",
        "귀마개나 노이즈캔슬링 이어폰을 늘 같은 자리에 두어 필요할 때 3초 만에 착용하세요.",
        "퇴근 후 10분간 화면 없이 앉을 수 있는 1인 의자·쿠션·물컵 쉼터를 정해 두세요."
      ]
    },
    "zh": {
      "T": "急性感官叠加警报 — 立刻关掉冷白顶灯，夺回10分钟完全安静时刻",
      "D": "感官加工研究（Aron 1997; Dunn 2001）证实：过载时控制不住想烦躁，是身体发出的生理阈值警报，绝不是性格坏。只要同时降下2个感官通道（光 + 声），交感神经就会飞快降温。",
      "S": "“我现在的感官电表已经顶格啦——先在暖光灯下安静待10分钟，马上就能带着好状态和耐心回来！”",
      "L": [
        "天黑后关掉冷白吸顶灯，只留1盏暖色（2700K）落地灯或床头小灯。",
        "在顺手常去的地方固定放一副耳塞或降噪耳机，一觉得吵立刻戴上。",
        "用1把软椅子、柔软抱枕和温水搭出一个零屏幕“安静角”，每天下班先坐10分钟再干活。"
      ]
    },
    "ja": {
      "T": "急性の感覚スタッキング — 天井の白灯を消し、10分の静かな避難時間を確保する",
      "D": "感覚処理研究（Aron; Dunn）が示す通り、刺激過多でのイライラは性格の欠点ではなく神経の許容量サインです。光と音の2チャンネルを下げるだけで交感神経の興奮は急速に引いていきます。",
      "S": "「今ちょっと音と光がいっぱいいっぱいになってるから、暖色ランプの下で10分だけ休んで穏やかな状態で戻ってくるね！」",
      "L": [
        "日没後は白い天井灯を消し、暖かい色（電球色）の間接照明・デスクランプ1灯へ切り替える。",
        "決まった定位置に耳栓またはノイキャンイヤホンを常備し、限界前にすぐ装着する。",
        "1脚の椅子＋柔らかいクッション＋お水＋画面ゼロの「クワイエット角」を作り、帰宅後10分の緩衝地帯にする。"
      ]
    },
    "de": {
      "T": "Akutes Reiz-Stapeln — Deckenlicht aus & 10 stille Minuten einfordern",
      "D": "Forschung (Aron; Dunn) zeigt: Gereiztheit bei Reizüberflutung ist ein biologisches Warnsignal, kein Charakterfehler. Nur 2 Reizkanäle (Licht + Ton) abzusenken beruhigt das Nervensystem sofort.",
      "S": "„Meine Sinne sind gerade voll auf Anschlag – ich nehme mir 10 stille Minuten bei warmem Lampenlicht und bin gleich wieder ganz ruhig da.“",
      "L": [
        "Nach Sonnenuntergang grelles Deckenlicht ausschalten und auf 1 warme Steh-/Schreibtischlampe (2700K) wechseln.",
        "Ohrstöpsel oder Noise-Canceling-Kopfhörer an einem festen Griffplatz bereithalten.",
        "Einen bildschirmfreien 1-Sessel-Ruheplatz (weiche Decke + Wasser) für 10 Min Ankommens-Puffer bauen."
      ]
    },
    "fr": {
      "T": "Surcharge aiguë — Coupez le plafonnier & prenez 10 minutes de calme absolu",
      "D": "Les recherches d’Aron et Dunn montrent que l’irritabilité en surcharge est un signal physiologique de saturation, pas un défaut. Baisser 2 canaux (lumière + son) suffit pour calmer vite le système.",
      "S": "« Mes sens saturent là — je prends 10 minutes au calme sous une lumière douce pour revenir détendu(e) et disponible. »",
      "L": [
        "Coupez les plafonniers blancs après le coucher du soleil au profit d’une lampe chaude (2700K).",
        "Gardez bouchons d’oreilles ou casque antibruit à portée fixe dès que le niveau sonore monte.",
        "Aménagez un coin calme sans écran (1 fauteuil doux + eau) pour un sas de 10 min en rentrant."
      ]
    },
    "es": {
      "T": "Sobreestimulación intensa — Apaga luces de techo y toma 10 min en modo cueva suave",
      "D": "El sistema nervioso saturado no necesita estímulos \"entretenidos\" (ni series ni feeds); necesita resta sensorial: luz cálida indirecta, presión suave y cero preguntas por 10 minutos.",
      "S": "\"Acabo de llegar con mucho ruido encima: me pongo ropa cómoda 10 minutos a oscuras y salgo con gusto.\"",
      "L": [
        "Sustituye la luz de techo por una sola lámpara indirecta cálida (2700K) al entrar en tu rincón.",
        "Cámbiate de inmediato a ropa suave sin costuras rígidas y ponte tapones o cancelación pasiva 10 minutos.",
        "Deja el teléfono fuera del rincón cargando en otra habitación para evitar microestímulos."
      ]
    },
    "pt": {
      "T": "Hiperestimulação forte — Apague a luz de teto e entre no refúgio por 10 min",
      "D": "Sistema nervoso saturado não descansa com mais estímulo (série ou feed); ele precisa de subtração sensorial: luz baixa amarelada, conforto tátil e zero demandas por 10 minutos.",
      "S": "\"Cheguei muito saturado da rua; vou ficar 10 minutinhos em silêncio de luz baixa e já volto 100%!\"",
      "L": [
        "Troque a luz branca de teto por um abajur quente indireto (2700K) assim que entrar no espaço.",
        "Vista roupa macia de imediato e use protetor auricular ou fone com cancelamento passivo por 10 min.",
        "Deixe o celular carregando longe desse cantinho para não cair em feed automático."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Sensory Friction — Tame Evening Lighting & Noise Layers",
      "D": "Your home baseline is fairly steady; turning off unused background media and softening evening light prevents end-of-day irritability.",
      "S": "\"One calm sound source, one warm lamp after 8 PM.\"",
      "L": [
        "Mute background TV/videos when nobody is actively watching.",
        "Clear one small visual landing zone (desk or dining table) each evening.",
        "Change into soft, comfortable clothes immediately upon getting home."
      ]
    },
    "ko": {
      "T": "중간 감각 마찰 — 저녁 조명 톤 다운과 배경 소음 정리만 해도 확 편안해집니다",
      "D": "전반적으로 무난하지만 저녁 조명과 배경 소음만 정리해도 하루 끝 피로감이 크게 줄어듭니다.",
      "S": "\"밤 8시 이후엔 따뜻한 조명 하나, 잔잔한 소리 하나.\"",
      "L": [
        "아무도 안 보는 배경 TV·영상 소리는 습관적으로 꺼 두세요.",
        "저녁마다 시선이 가장 자주 닿는 테이블 한 구역만 깔끔히 비우세요.",
        "귀가 즉시 조이지 않는 부드러운 홈웨어로 갈아입으세요."
      ]
    },
    "zh": {
      "T": "中度感官摩擦 — 调柔晚间灯光并清理闲置背景音",
      "D": "家里基础舒适度不错；只要关掉没人看的背景视频并换上暖光，就能有效防止傍晚莫名烦躁。",
      "S": "“晚上8点以后：只留1个柔和光源，只留1个平稳声源。”",
      "L": [
        "没人专心看时顺手关掉背景电视或自动连播视频。",
        "每天傍晚顺手把茶几或书桌1小块视线焦点区收净。",
        "一进家门先换成宽松柔软无勒痕的家居服。"
      ]
    },
    "ja": {
      "T": "中程度の摩擦 — 夜の照明を和らげ不要な背景音を止める",
      "D": "基本環境は悪くありません。誰も見ていないテレビを消し照明を温かくするだけで夕方のイライラを防げます。",
      "S": "「20時以降は、穏やかな音源1つ・暖かいランプ1つだけ。」",
      "L": [
        "誰も集中して見ていないテレビや動画の垂れ流しをオフにする。",
        "視界に入りやすいテーブルかデスクの1面だけ毎晩さっと片付ける。",
        "帰宅したらすぐ締め付けのない柔らかい部屋着に着替える。"
      ]
    },
    "de": {
      "T": "Mäßige Reiz-Reibung — Abendlicht dämpfen & Hintergrund-Ton beenden",
      "D": "Basis passt gut; ungenutzte Medien abschalten und warmes Licht schützen gegen Abend-Gereiztheit.",
      "S": "„Ab 20 Uhr: Eine ruhige Klangquelle, eine warme Lampe.“",
      "L": [
        "Hintergrund-TV/Videos ausschalten, wenn niemand aktiv zuschaut.",
        "Abends eine kleine Sichtfläche (Tisch/Schreibtisch) kurz freiräumen.",
        "Beim Heimkommen sofort bequeme, weiche Kleidung anziehen."
      ]
    },
    "fr": {
      "T": "Frottement modéré — Adoucissez lumière du soir et bruits de fond",
      "D": "Votre base est bonne ; couper les écrans inutiles et passer en lumière chaude évite la tension de fin de journée.",
      "S": "« Après 20 h : une seule source sonore calme, une seule lampe chaude. »",
      "L": [
        "Éteignez télé ou vidéos qui tournent en fond sans spectateur.",
        "Dégagez une petite zone visuelle (bureau ou table) chaque soir.",
        "Enfilez des vêtements doux et confortables dès l’arrivée."
      ]
    },
    "es": {
      "T": "Carga sensorial moderada — Crea una frontera clara de aterrizaje al volver",
      "D": "Aún conservas margen, pero saltarte la transición de entrada convierte molestias chicas en mal humor.",
      "S": "\"Voy por un vaso de agua tranquila y en 10 minutos retomamos todo.\"",
      "L": [
        "Deja una manta pesada o cojín firme fijo en ese rincón para asociar el sitio con calma.",
        "Lava cara y muñecas con agua tibia o fresca como señal física de cierre del día externo.",
        "Baja el brillo de pantallas al mínimo tras las 20:00."
      ]
    },
    "pt": {
      "T": "Carga sensorial média — Crie um ritual fixo de aterrissagem ao chegar",
      "D": "Você ainda tem reserva, mas pular os 10 minutos de transição transforma cansaço leve em irritação.",
      "S": "\"Vou tomar uma água com calma aqui no canto por 10 minutos e depois a gente resolve tudo.\"",
      "L": [
        "Deixe uma manta confortável ou almofada firme fixa ali para o corpo reconhecer segurança.",
        "Lave rosto e punhos para marcar fisicamente o fim do turno externo.",
        "Ative luz noturna em todas as telas após as 20h."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Restorative Sensory Sanctuary — Calm & Regulated Environment",
      "D": "Your home setup naturally supports nervous-system recovery. Keep honoring quiet transitions on busy weeks.",
      "S": "\"My home is designed to recharge my nervous system.\"",
      "L": [
        "Keep evening light warm and low-glare.",
        "Preserve your 10-minute arrival decompression ritual.",
        "Refresh calming scents or indoor greenery seasonally."
      ]
    },
    "ko": {
      "T": "편안한 감각 안식처 — 신경계가 잘 회복되는 공간입니다",
      "D": "집 안 환경이 신경계 회복을 아주 잘 돕고 있습니다. 바쁜 주간에도 이 고요한 완충 습관을 지켜 나가세요.",
      "S": "\"내 공간은 신경계를 부드럽게 충전하는 안식처다.\"",
      "L": [
        "저녁의 따뜻한 간접 조명 습관을 유지하세요.",
        "귀가 후 10분 조용한 전환 시간을 계속 지켜 주세요.",
        "계절에 맞는 은은한 향이나 식물로 공간의 생기를 더해 보세요."
      ]
    },
    "zh": {
      "T": "治愈系感官港湾 — 清静稳心的居家环境",
      "D": "你把家布置得很懂得滋养神经系统，忙碌周记得继续守住进门换挡小仪式。",
      "S": "“我的家，天生是为了帮我给神经系统温柔充电的地方。”",
      "L": [
        "傍晚继续坚持柔和暖色低眩光照明。",
        "护住下班回家的10分钟静静换挡小仪式。",
        "按季节偶尔换点喜欢的绿植或天然淡香。"
      ]
    },
    "ja": {
      "T": "回復を促す安心空間 — 整った感官サンクチュアリ",
      "D": "住まいが自然と神経の回復を支えています。忙しい週も帰宅後の静かな切り替え習慣を大切に。",
      "S": "「私の部屋は、神経をやさしく充電するために整えられている。」",
      "L": [
        "夜の落ち着いた暖色低グレア照明を保つ。",
        "帰宅後10分のクールダウン時間を守り続ける。",
        "季節ごとに心地よい観葉植物や穏やかな香りを少し取り入れる。"
      ]
    },
    "de": {
      "T": "Heilsames Reiz-Refugium — Ruhige, gut regulierte Umgebung",
      "D": "Dein Zuhause unterstützt deine Nerven-Erholung ganz natürlich.",
      "S": "„Mein Zuhause lädt mein Nervensystem wieder auf.“",
      "L": [
        "Abendliche warme Beleuchtung beibehalten.",
        "Dein 10-Min-Ankommensritual schützen.",
        "Jahreszeitlich angenehme Pflanzen oder Düfte auffrischen."
      ]
    },
    "fr": {
      "T": "Sanctuaire sensoriel apaisant — Environnement calme et régulateur",
      "D": "Votre intérieur soutient naturellement la récupération de votre système nerveux.",
      "S": "« Mon chez-moi est pensé pour recharger mon système nerveux. »",
      "L": [
        "Gardez une lumière du soir chaude et non éblouissante.",
        "Préservez votre sas de 10 min en rentrant.",
        "Renouvelez au fil des saisons plantes ou senteurs douces."
      ]
    },
    "es": {
      "T": "Sistema sensorial regulado — Cuida tu rincón preventivo",
      "D": "Tu carga sensorial está bien dosificada. Mantén ese espacio listo para días más ruidosos.",
      "S": "\"Mi rincón con luz cálida sigue siendo mi señal rápida de descanso cada tarde.\"",
      "L": [
        "Mantén tapones limpios o audio suave de lluvia siempre a mano en la mesa auxiliar.",
        "Ventila 5 minutos la estancia antes de caer la tarde.",
        "Usa ese rincón también para lectura tranquila o té sin prisa."
      ]
    },
    "pt": {
      "T": "Sistema sensorial equilibrado — Preserve esse espaço preventivo",
      "D": "Seus estímulos diários estão bem dosados. Deixe seu refúgio montado para dias mais cheios.",
      "S": "\"Abajur quente aceso e silêncio leve continuam sendo meu atalho diário de calma.\"",
      "L": [
        "Mantenha protetor auricular ou som de chuva sempre fácil no cantinho.",
        "Areje o cômodo por 5 minutos ao fim da tarde.",
        "Aproveite esse espaço também para leitura leve ou chá sem pressa."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_quiet_corner_plan_v1";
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
      window.gtag('event', "quiet_corner_plan_complete", {
        tool_slug: "overstimulation-quiet-corner-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/overstimulation-quiet-corner-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "overstimulation-quiet-corner-plan",
        filename: "dopabrain-overstimulation-quiet-corner-plan-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#14b8a6",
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
