/* Highway & Bridge Driving Anxiety Grounding Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Highway & Bridge Driving Anxiety Grounding Kit | DopaBrain",
    "metaDesc": "Palms sweating at highway merge ramps, bridges, or fast-lane traffic? Audit 5 driving-anxiety triggers BEFORE driving and build a calm right-lane, exit-ladder confidence plan locally.",
    "kicker": "ANXIETY RELIEF • HIGHWAY & BRIDGE DRIVING CALM KIT",
    "heroTitle": "Highway & Bridge Driving Anxiety Grounding Kit",
    "heroLead": "Palms sweating at highway merge ramps, bridges, or fast-lane traffic? Audit 5 driving-anxiety triggers BEFORE driving and build a calm right-lane, exit-ladder confidence plan locally.",
    "chip1": "5 Road Triggers",
    "chip2": "Graded Exit Ladder",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR DRIVING ANXIETY TRIGGERS (PREP BEFORE DRIVING!)",
    "step1Title": "Which road situation spikes tension most before or during a drive?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One tiny 1-exit practice route I can try on a quiet weekend morning (100% local):",
    "ctaBtn": "Build My Pre-Drive Calm & Exit-Ladder Plan",
    "resultBadge": "STEP 2 • YOUR PRE-DRIVE GROUNDING & GRADED EXPOSURE PLAN",
    "noteTitle": "My Low-Traffic 1-Exit Practice Route",
    "meterLabel": "Driving Calm Readiness",
    "scriptTitle": "Pre-Drive Steering-Wheel Grounding Cue",
    "stepsTitle": "3 Safe CBT Habits That Rebuild Highway Confidence",
    "stickyTitle": "Want to map how your nervous system responds to trapped-space fears?",
    "stickySub": "Take the free Anxiety Type Test next",
    "stickyBtn": "Anxiety Test →",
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
    "title": "고속도로·터널·교량 운전 불안 진정 & 단계별 자신감 키트 | DopaBrain",
    "metaDesc": "고속도로 합류 구간·터널·큰 다리만 떠올려도 손에 땀이 나고 핸들을 꽉 쥐게 되나요? 운전 전 5가지 운전 불안을 점검하고 안전한 1~2구간 점진적 노출 플랜을 세워 보세요.",
    "kicker": "불안 완화 · 고속도로·교량 운전 공포 진정 & 점진 노출 키트",
    "heroTitle": "고속도로·터널·교량 운전 불안 진정 & 단계별 자신감 키트",
    "heroLead": "고속도로 합류 구간·터널·큰 다리만 떠올려도 손에 땀이 나고 핸들을 꽉 쥐게 되나요? 운전 전 5가지 운전 불안을 점검하고 안전한 1~2구간 점진적 노출 플랜을 세워 보세요.",
    "chip1": "5가지 운전 불안",
    "chip2": "단계별 출구 사다리",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 운전 전 미리 점검하는 도로 불안 요소 (반드시 주행 전 확인)",
    "step1Title": "주행 전이나 도로 위에서 긴장을 가장 크게 올리는 상황은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 한적한 주말 오전에 연습해 볼 1구간 짧은 코스 (100% 로컬):",
    "ctaBtn": "내 주행 전 안심 & 1구간 연습 플랜 보기",
    "resultBadge": "2단계 • 주행 전 안심 세팅 & 단계별 자신감 프로토콜",
    "noteTitle": "한적한 시간대 1구간 연습 코스",
    "meterLabel": "주행 평온 준비도",
    "scriptTitle": "출발 전 운전석에서 되뇌는 안심 앵커",
    "stepsTitle": "고속도로·교량 자신감을 안전하게 되찾는 3가지 CBT 습관",
    "stickyTitle": "긴장 유발 패턴을 무료 2분 불안 유형 테스트로 확인해 볼까요?",
    "stickySub": "무료 2분 불안 유형 테스트 바로가기",
    "stickyBtn": "불안 유형 →",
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
    "title": "高速并线与大桥隧道驾驶焦虑分级脱敏包 | DopaBrain",
    "heroTitle": "高速并线与大桥隧道驾驶焦虑分级脱敏包",
    "heroLead": "快车道与高架桥让你喘不过气甚至只能绕小路45分钟？注意：务必只在停车拉手刹时使用本工具预习，从最右慢行道 + 1个出口短程渐进练回自由！",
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
    "metaDesc": "一上高速匝道并线、大跨江大桥或长隧道就手心出汗、死抠方向盘？请在停车状态预查5大行车恐惧源，制定安静周日“1个出口阶梯练习”重建自信。",
    "kicker": "行车舒压 • 高速、高架大桥与长隧道驾驶稳心包",
    "chip1": "5大行车恐惧",
    "chip2": "1出口阶梯练",
    "step1Badge": "第 1 步 • 评估行车焦虑触发点（请务必在出发停车时完成！）",
    "step1Title": "开车前或路上哪种道路场景最让你瞬间绷紧发慌？",
    "step1Sub": "仅限停车安全状态本地填用，100%保留在本机浏览器。",
    "inputLabel": "选填：我计划选某个清静周末早间试跑的1条只有“1个出口”超短练习路线（100%本地）：",
    "ctaBtn": "生成我的开车前稳心与1出口阶梯计划",
    "resultBadge": "第 2 步 • 你的出发前心理锚定与渐进驾驶计划",
    "noteTitle": "我的低车流1出口短途练习路线",
    "meterLabel": "安全行车镇定就绪度",
    "scriptTitle": "出发前握上方向盘时的稳心锚定句",
    "stepsTitle": "用安全认知行为(CBT)微习惯重塑高速自信的3步法",
    "stickyTitle": "想顺便看看自己神经系统在“封闭不易停靠空间”里是如何应激的吗？",
    "stickySub": "做一次免费2分钟焦虑类型测试",
    "stickyBtn": "焦虑测试 →"
  },
  "ja": {
    "title": "高速道路・橋・トンネル運転不安グラウンディングキット | DopaBrain",
    "heroTitle": "高速・橋・トンネル運転不安＆段階練習キット",
    "heroLead": "追い越し車線や出口までの区間が怖くて45分遠回りしていませんか？必ず停車中に5つの恐怖トリガーをローカルで点検し、空いた日曜朝の1区間練習から安全に回復。",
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
    "metaDesc": "高速の合流、大きな橋、長いトンネルを思うだけで手に汗をかきますか？（必ず駐車中に！）5つの運転不安を点検し、右車線＋1区間練習で自信を取り戻します。",
    "kicker": "安全運転ケア • 高速・橋・トンネル不安の段階的克服",
    "chip1": "5つの道路恐怖",
    "chip2": "1区間はしご練習",
    "step1Badge": "STEP 1 • 運転不安の引き金を点検（必ず出発前の停車中に！）",
    "step1Title": "運転前や走行中、どの道路場面がいちばん緊張を跳ね上げますか？",
    "step1Sub": "必ず安全な駐車中にご利用ください。内容はブラウザ内にのみ保存されます。",
    "inputLabel": "任意：空いた週末の朝に試してみる「1出口分だけ」の短い練習ルート（100% ローカル）：",
    "ctaBtn": "運転前安心＆1区間練習プランを作る",
    "resultBadge": "STEP 2 • 運転前の落ち着きセット＆段階エクスポージャー計画",
    "noteTitle": "交通量の少ない1出口練習ルート",
    "meterLabel": "安全運転の落ち着き準備度",
    "scriptTitle": "出発前ハンドルを握って唱える安心フレーズ",
    "stepsTitle": "高速道路の自信を安全に取り戻す3つのCBT習慣",
    "stickyTitle": "逃げ場のない空間への神経反応パターンも見てみますか？",
    "stickySub": "無料の不安タイプ診断へ",
    "stickyBtn": "不安診断 →"
  },
  "es": {
    "title": "Kit de Calma para Ansiedad en Autopista y Puentes | DopaBrain",
    "metaDesc": "¿Sudan las manos en incorporaciones rápidas, puentes o carriles de autopista? Prepara ANTES de conducir tu plan de carril derecho y salidas graduales en local.",
    "kicker": "ALIVIO DE ANSIEDAD • KIT DE CALMA EN AUTOPISTA Y PUENTES",
    "heroTitle": "Kit de Calma contra Ansiedad al Conducir en Autopista",
    "heroLead": "¿Se tensan los hombros en accesos rápidos, puentes o tráfico de autopista? Audita 5 detonantes ANTES de arrancar y diseña tu plan de carril derecho y salidas cortas.",
    "chip1": "5 Detonantes viales",
    "chip2": "Escalera de salidas",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • REVISA TUS DETONANTES AL CONDUCIR (¡PREPARA CON EL COCHE ESTACIONADO!)",
    "step1Title": "¿Qué situación en carretera dispara más tensión antes o durante el trayecto?",
    "step1Sub": "Tus datos quedan 100% privados en tu navegador local.",
    "inputLabel": "Opcional: Un tramo corto de 1 salida que pueda practicar una mañana tranquila (100% local):",
    "ctaBtn": "Crear mi plan previo y escalera de salidas",
    "resultBadge": "PASO 2 • TU PLAN PREVIO DE ANCLAJE Y EXPOSICIÓN GRADUAL",
    "noteTitle": "Mi ruta corta de práctica de 1 salida",
    "meterLabel": "Preparación serena al volante",
    "scriptTitle": "Frase de anclaje en el volante antes de salir",
    "stepsTitle": "3 hábitos seguros con respaldo TCC para recuperar confianza vial",
    "stickyTitle": "¿Quieres ver cómo reacciona tu sistema nervioso ante espacios sin salida rápida?",
    "stickySub": "Haz gratis el Test de Tipo de Ansiedad",
    "stickyBtn": "Test de ansiedad →",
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
    "title": "Kit de Calma para Ansiedade em Rodovia e Pontes | DopaBrain",
    "metaDesc": "Mãos suando em alças de acesso, pontes ou faixas rápidas? Mapeie 5 gatilhos ANTES de dirigir e monte um plano gradual pela faixa da direita e saídas próximas.",
    "kicker": "ALÍVIO DE ANSIEDADE • CALMA EM RODOVIA E PONTES",
    "heroTitle": "Kit de Calma para Ansiedade ao Dirigir em Rodovia",
    "heroLead": "Ombros travando em acessos rápidos, pontes altas ou trânsito veloz? Audite 5 gatilhos com o carro parado e planeje trechos curtos seguros pela direita.",
    "chip1": "5 Gatilhos na via",
    "chip2": "Escada de saídas",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • CHEQUE SEUS GATILHOS NA ESTRADA (PREPARE COM O CARRO PARADO!)",
    "step1Title": "Que situação no trânsito dispara mais tensão antes ou durante o percurso?",
    "step1Sub": "Suas respostas ficam 100% no navegador local.",
    "inputLabel": "Opcional: Um treino curto de apenas 1 saída numa manhã tranquila (100% local):",
    "ctaBtn": "Gerar meu plano pré-direção e escada de saídas",
    "resultBadge": "PASSO 2 • SEU PLANO DE ATERRAMENTO E EXPOSIÇÃO GRADUAL",
    "noteTitle": "Minha rota leve de treino com 1 saída",
    "meterLabel": "Prontidão calma ao volante",
    "scriptTitle": "Lembrete firme no volante antes de arrancar",
    "stepsTitle": "3 hábitos seguros de TCC para retomar confiança na rodovia",
    "stickyTitle": "Quer mapear como seu corpo responde ao medo de ficar sem saída?",
    "stickySub": "Faça o Teste gratuito de Tipo de Ansiedade",
    "stickyBtn": "Tipo de ansiedade →",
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
    "title": "Autobahn-, Brücken- & Tunnel-Fahrangst sicher meistern | DopaBrain",
    "heroTitle": "Autobahn- & Brücken-Fahrangst Erdungs-Kit",
    "heroLead": "Lieber 45 Min. Umweg fahren aus Angst vor der nächsten Ausfahrt? Analysiere 5 Straßen-Trigger sicher im Stand und übe entspannt mit 1-Ausfahrt-Schritten auf der rechten Spur.",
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
    "metaDesc": "Schwitzige Hände bei Autobahn-Auffahrten, hohen Brücken oder Tunneln? Prüfe 5 Fahrangst-Trigger VOR der Fahrt (nur im Parken!) für deine 1-Ausfahrt-Leiter.",
    "kicker": "FAHRRUHE • AUTOBAHN- & BRÜCKEN-ANGST-KIT",
    "chip1": "5 Straßen-Trigger",
    "chip2": "1-Ausfahrt-Leiter",
    "step1Badge": "SCHRITT 1 • FAHRANGST PRÜFEN (NUR VOR ABFAHRT IM PARKEN NUTZEN!)",
    "step1Title": "Welche Verkehrssituation löst vor oder während der Fahrt größte Anspannung aus?",
    "step1Sub": "Nur im stehenden Auto nutzen! Alle Notizen bleiben lokal in deinem Browser.",
    "inputLabel": "Optional: Eine ruhige 1-Ausfahrt-Übungsstrecke für Sonntagmorgen früh (100 % lokal):",
    "ctaBtn": "Meinen Vorab-Ruhe- & Ausfahrt-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN VORAB-ERDUNGS- & EXPOSITIONSPLAN",
    "noteTitle": "Meine verkehrsarme 1-Ausfahrt-Übung",
    "meterLabel": "Fahrruhe-Bereitschaft",
    "scriptTitle": "Erdungssatz am Lenkrad vor dem Losfahren",
    "stepsTitle": "3 sichere CBT-Schritte für neues Autobahnvertrauen",
    "stickyTitle": "Neugierig, wie dein Nervensystem auf enge Situationen ohne Ausweg reagiert?",
    "stickySub": "Kostenlosen Angsttyp-Test machen",
    "stickyBtn": "Angsttyp-Test →"
  },
  "fr": {
    "title": "Anxiété Autoroute, Ponts & Tunnels : Plan d’Apaisement | DopaBrain",
    "heroTitle": "Kit Calme Conduite Autoroute, Ponts & Tunnels",
    "heroLead": "Faire 45 min de détour pour éviter la voie rapide ? Préparez-vous toujours à l’arrêt en local : auditez 5 peurs routières et progressez à votre rythme sur 1 seule sortie.",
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
    "metaDesc": "Mains moites sur les bretelles d’insertion, grands ponts ou voies rapides ? Auditez 5 déclencheurs à l’arrêt AVANT de conduire pour reprendre confiance sortie après sortie.",
    "kicker": "CONDUITE SEREINE • KIT AUTOROUTE & PONTS",
    "chip1": "5 déclencheurs route",
    "chip2": "Progression 1 sortie",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES FREINS DE CONDUITE (À FAIRE À L’ARRÊT UNIQUEMENT !)",
    "step1Title": "Quelle situation routière fait grimper la tension avant ou pendant le trajet ?",
    "step1Sub": "À utiliser strictement garé avant de démarrer ; tout reste 100 % local.",
    "inputLabel": "Optionnel : Un mini-trajet d’1 sortie à tester un dimanche matin calme (100 % local) :",
    "ctaBtn": "Construire mon plan calme & 1 sortie",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN D’APAISEMENT & EXPOSITION DOUCE",
    "noteTitle": "Mon parcours fluide sur 1 sortie",
    "meterLabel": "Sérénité avant conduite",
    "scriptTitle": "Phrase d’ancrage au volant avant de quitter le stationnement",
    "stepsTitle": "3 habitudes TCC sûres pour retrouver la confiance sur voie rapide",
    "stickyTitle": "Découvrir comment votre système nerveux réagit aux espaces sans sortie immédiate ?",
    "stickySub": "Faire le test gratuit Type d’Anxiété",
    "stickyBtn": "Test Anxiété →"
  },
  "ru": {
    "title": "Набор спокойствия при страхе вождения по трассе и мостам | DopaBrain",
    "heroTitle": "Набор спокойствия при страхе вождения по трассе и мостам",
    "heroLead": "Подготовьте до поездки план правой полосы и пошаговую практику на 1 съезд.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "हाईवे और ब्रिज ड्राइविंग चिंता शांत किट | DopaBrain",
    "heroTitle": "हाईवे और ब्रिज ड्राइविंग चिंता शांत किट",
    "heroLead": "ड्राइविंग से पहले शांत लेन एंकर और 1-एग्ज़िट अभ्यास सीढ़ी तैयार करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Tenang Cemas Mengemudi di Tol & Jembatan | DopaBrain",
    "heroTitle": "Kit Tenang Cemas Mengemudi di Tol & Jembatan",
    "heroLead": "Siapkan sebelum berangkat rencana jalur tenang dan latihan bertahap 1 pintu keluar.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Otoyol ve Köprü Sürüş Kaygısı Sakinlik Kiti | DopaBrain",
    "heroTitle": "Otoyol ve Köprü Sürüş Kaygısı Sakinlik Kiti",
    "heroLead": "Sürüş öncesi sağ şerit sakinlik planı ve 1 çıkışlık kademeli güven adımları kurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "trapped_between_exits",
    "en": "Trapped-Between-Exits Fear — Worrying \"what if I panic and can’t pull over right away?\"",
    "ko": "출구 사이 고립 불안 — \"중간에 심장이 뛰면 바로 못 세우면 어쩌지?\" 하는 공포",
    "zh": "两个高速出口之间的“困住无路可停”恐慌——总怕万一心慌想立刻靠边停却没出口",
    "ja": "出口間の閉じ込め不安——「もしパニックになったらすぐ路肩に停められないのでは」と怖い",
    "de": "Ausfahrten-Falle: Angst „Was, wenn ich nervös werde und nicht sofort anhalten kann?“",
    "fr": "Peur entre deux sorties : craindre de paniquer sans pouvoir se garer aussitôt",
    "es": "Miedo entre salidas — Pensar \"¿y si me da pánico y no puedo apartarme enseguida?\"",
    "pt": "Medo entre saídas — Pensar \"e se eu passar mal sem acostamento imediato?\""
  },
  {
    "id": "merge_fast_lanes",
    "en": "High-Speed Merging & Trucks — Tensing shoulders around heavy trucks or fast highway traffic",
    "ko": "고속 합류·대형차 긴장 — 합류 구간이나 큰 화물차 옆에서 어깨가 바짝 굳음",
    "zh": "高速匝道加速并线与大货车压迫——旁边大卡车或快车道疾驰而过时两肩死死耸起",
    "ja": "合流と大型トラック緊張——合流車線や大きなトラックの横で肩がガチガチに固まる",
    "de": "Hohe Geschwindigkeiten beim Einfädeln & neben schweren Lkw verkrampfte Schultern",
    "fr": "Insertion rapide et poids lourds : épaules crispées au milieu du trafic rapide",
    "es": "Incorporaciones rápidas y camiones — Tensarte junto a tráfico veloz o vehículos pesados",
    "pt": "Faixas rápidas e caminhões — Travar ombros perto de caminhões ou velocidade alta"
  },
  {
    "id": "bridges_tunnels",
    "en": "Bridges, Overpasses & Tunnels — Feeling dizzy or hyper-aware of heights and enclosed lanes",
    "ko": "교량·고가·터널 어지러움 — 높은 다리나 긴 터널에서 시야가 좁아지고 답답함",
    "zh": "跨水高架大桥与长隧道视觉窄化——面对高落差或长封闭隧道突然头晕发怵",
    "ja": "長い橋・高架・トンネル——高い場所や閉鎖された長い車線で視界が狭まりクラッとする",
    "de": "Brücken, Überführungen & Tunnel lösen Höhen- oder Enge-Schwindel aus",
    "fr": "Ponts, viaducs et tunnels : vertige ou sensation d’étouffement en voie fermée",
    "es": "Puentes, pasos elevados y túneles — Sentir mareo o hiperalerta por altura o encierro",
    "pt": "Pontes, viadutos e túneis — Tontura ou alerta máximo em alturas ou vias fechadas"
  },
  {
    "id": "white_knuckle_grip",
    "en": "White-Knuckle Grip & Shallow Breath — Gripping the wheel hard and holding breath without realizing",
    "ko": "핸들 꽉 쥐기·얕은 호흡 — 무의식중에 핸들을 힘껏 쥐고 숨을 얕게 쉼",
    "zh": "手掌发白死扣方向盘 + 悄悄憋气——越紧张握得越死、呼吸浅到自己毫无察觉",
    "ja": "白くなるほどハンドル強握＆浅い呼吸——無意識に力んで息を止めている",
    "de": "Verkrampfte Knöchel am Lenkrad & flaches Luftanhalten ohne es zu merken",
    "fr": "Mains crispées à blanc sur le volant et souffle coupé sans même s’en rendre compte",
    "es": "Agarre rígido y apnea — Apretar el volante con fuerza conteniendo el aire sin notarlo",
    "pt": "Mão travada no volante — Segurar com força e prender a respiração sem perceber"
  },
  {
    "id": "avoidance_shrink",
    "en": "Shrinking Driving Radius — Taking 45-min detours or avoiding trips entirely to stay safe",
    "ko": "운전 반경 축소 — 우회도로만 고집하거나 외출 자체를 피하게 됨",
    "zh": "行车活动半径越缩越小——宁可多绕小路45分钟甚至干脆取消出门只求逃避上快速路",
    "ja": "行動範囲の縮小——高速を避けて45分遠回りしたり外出自体を控えるようになってきた",
    "de": "Schrumpfender Fahrradius: 45-Min-Umwege fahren oder Fahrten ganz absagen",
    "fr": "Rayon de conduite réduit : accepter 45 min de détour ou annuler des déplacements",
    "es": "Radio de conducción reducido — Dar rodeos de 45 min o cancelar viajes por seguridad",
    "pt": "Raio reduzido de direção — Fazer desvios de 45 min ou evitar trajetos para ficar seguro"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Road Anxiety — Use Quiet-Hour 1-Exit Reps, Right-Lane Pace & Cool AC Air (Prep Parked Only!)",
      "D": "CBT exposure therapy for driving anxiety (Taylor et al.) shows avoidance keeps fear growing, while short, calm, low-traffic 1-exit drives with relaxed grip and cool airflow retrain your nervous system safely. Always plan while parked—never look at screens while driving.",
      "S": "\"I stay calmly in the right lane at a safe speed, keep my grip soft, breathe out slowly, and the next exit is always just minutes away.\"",
      "L": [
        "Before shifting out of Park: set GPS audio-only, aim cool AC vent toward your face, and cue a familiar calm podcast/playlist.",
        "Loosen your wheel grip slightly, drop your shoulders, and focus eyes smoothly down the center of your lane—not on rear bumpers.",
        "Practice one quiet Sunday morning 1-exit highway hop and celebrate the rep so your radius expands step by step."
      ]
    },
    "ko": {
      "T": "운전 불안 높음 — 한적한 시간 1구간 연습 + 우측 차로 정속 + 시원한 송풍 세팅을 활용하세요",
      "D": "운전 불안 CBT 노출 연구에 따르면 회피가 길어질수록 공포가 커집니다. 차가 적은 시간대에 우측 차로로 딱 1개 출구만 왕복하는 짧은 성공 경험이 뇌의 안전 회로를 빠르게 복구합니다(모든 점검은 반드시 주차 상태에서!).",
      "S": "\"우측 차로에서 내 안전한 속도로 달린다. 손힘을 풀고 길게 내쉬면 다음 출구는 늘 몇 분 안에 나온다.\"",
      "L": [
        "출발 전 주차 상태에서 내비 음성 안내·시원한 에어컨 송풍·익숙한 라디오/음악을 미리 세팅하세요.",
        "주행 중엔 어깨를 내리고 핸들 힘을 살짝 풀며, 앞차 범퍼가 아니라 차로 먼 중앙을 부드럽게 바라보세요.",
        "한적한 주말 오전 1개 출구만 왕복하는 짧은 연습을 반복하며 안전 반경을 넓혀 가세요."
      ]
    },
    "zh": {
      "T": "高行车焦虑——仅在停车状态规划！用冷风 + 最右道配速 + 周日早晨1出口短练突破",
      "D": "驾驶焦虑CBT暴露疗法(Taylor et al.)指出：一味绕路回避会让大脑不断确认“那确实太危险”；而在车流最稀少时段安全跑短短“1个出口”、放松握盘与吹面颊凉风，能稳妥重训神经系统。严禁行车途中看手机屏幕！",
      "S": "“我安心稳居最右侧慢车道按安全车速行驶，手掌轻轻搭住方向盘、缓缓吐气，下一个安全出口永远只有短短几分钟。”",
      "L": [
        "挂出P档前就全部调好：仅开启语音导航听播报，冷风口吹向面部降温，放上熟悉舒缓歌单或播客",
        "刻意松开5%紧扣方向盘的指力、沉下双肩，眼神温柔望向本车道前方远端中心（别死盯前车尾灯）",
        "挑一个安静清早跑一次仅有“1个出口”的极短高速路段，下匝道后认真给自己喝彩扩半径"
      ]
    },
    "ja": {
      "T": "運転不安が強め——（操作は必ず停車中のみ！）右車線＋冷風＋日曜朝1区間練習から",
      "D": "運転不安のCBTエクスポージャー研究(Taylorら)では、避け続けるほど恐怖が強化される一方、空いた時間の「1出口だけの短い走行」とリラックス姿勢が神経系を安全に再学習させると示されています。運転中は画面を見ないでください。",
      "S": "「私は安全な速度で左車線（走行車線）を落ち着いて走り、力を抜いてゆっくり息を吐く。次の出口はすぐ数分先にある。」",
      "L": [
        "Pレンジの停車中にすべて設定完了する：ナビは音声案内のみにし、涼しいエアコンの風を顔へ当て、聞き慣れた穏やかな音声を流す",
        "ハンドルの握りをほんの少し緩めて肩を落とし、前の車のブレーキランプではなく自分の車線の少し先をなめらかに見る",
        "交通量の少ない日曜朝に「1出口だけ」乗って降りる練習を行い、安全半径を少しずつ広げる"
      ]
    },
    "de": {
      "T": "Hohe Fahrangst — Nur im Parken vorbereiten! Rechte Spur, kühle Luft & 1-Ausfahrt-Übung",
      "D": "CBT-Expositionsstudien (Taylor et al.) zeigen: Vermeidung füttert die Angst, während kurze, ruhige 1-Ausfahrt-Fahrten bei wenig Verkehr das Nervensystem sicher umtrainieren. Niemals während der Fahrt aufs Display schauen!",
      "S": "„Ich bleibe ruhig in sicherem Tempo auf der rechten Spur, halte locker, atme langsam aus — und die nächste Ausfahrt ist immer nur Minuten entfernt.“",
      "L": [
        "Noch im Stand (P) einrichten: nur Sprach-Navi aktivieren, kühle Lüftung leicht ins Gesicht richten & ruhige Playlist starten",
        "Griff am Lenkrad minimal lockern, Schultern fallen lassen und ruhig weit voraus in die eigene Spurmitte schauen",
        "An einem ruhigen Sonntagmorgen eine Mini-Runde von nur 1 Ausfahrt üben und den Erfolg bewusst verbuchen"
      ]
    },
    "fr": {
      "T": "Forte anxiété au volant — Préparez garé uniquement ! Voie de droite, air frais & 1 sortie",
      "D": "Les travaux TCC sur l’anxiété de conduite (Taylor et al.) montrent que l’évitement nourrit la peur, alors que de courts trajets fluides d’une seule sortie rééduquent vite le système nerveux. Ne consultez jamais l’écran en roulant.",
      "S": "« Je reste sereinement à droite à allure sûre, mains souples, expiration lente : la prochaine sortie n’est jamais qu’à quelques minutes. »",
      "L": [
        "Tout régler à l’arrêt (mode P) : guidage vocal seul, aération fraîche vers le visage et audio familier apaisant",
        "Desserrer légèrement les doigts sur le volant, relâcher les épaules et regarder loin au centre de sa voie",
        "Pratiquer un dimanche matin très calme sur juste 1 sortie d’autoroute et célébrer cette étape"
      ]
    },
    "es": {
      "T": "Nervios altos al conducir — Practica 1 salida en hora tranquila, carril derecho y aire fresco (solo planifica estacionado)",
      "D": "La exposición gradual TCC (Taylor et al.) muestra que evitar el volante agranda el miedo, mientras trayectos breves de 1 salida con poco tráfico y hombros relajados reentrenan el sistema nervioso. Planifica siempre estacionado y nunca mires pantallas en marcha.",
      "S": "\"Me mantengo tranquilo en el carril derecho a velocidad segura, suavizo las manos, exhalo lento y la próxima salida siempre está cerca.\"",
      "L": [
        "Antes de quitar Parking: pon solo voz en el GPS, dirige aire fresco hacia el rostro y elige un pódcast tranquilo.",
        "Afloja un poco el agarre del volante, baja los hombros y mira suave hacia el centro lejano de tu carril.",
        "Practica un domingo temprano un tramo corto de 1 sola salida y celebra el logro para ampliar tu radio poco a poco."
      ]
    },
    "pt": {
      "T": "Tensão alta na via — Faça treinos curtos de 1 saída em horário vazio, faixa direita e ar frio (planeje só parado!)",
      "D": "A terapia cognitivo-comportamental para direção (Taylor et al.) mostra que evitar o volante alimenta o medo, enquanto percursos curtos com pouco movimento e ombros soltos reeducam o corpo. Configure tudo parado — jamais olhe tela dirigindo.",
      "S": "\"Sigo tranquilo na faixa da direita em velocidade segura, solto a pegada, expiro devagar e a próxima saída está sempre perto.\"",
      "L": [
        "Antes de engatar a marcha: deixe GPS só em áudio, direcione ar frio no rosto e ponha um podcast calmo.",
        "Afrouxe a mão no volante, solte os ombros e leve o olhar suave lá na frente da sua faixa.",
        "Treine num domingo cedo um trecho de apenas 1 saída e comemore o avanço gradual."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Manageable Road Nerves — Preview Route Map Ahead & Own the Right Lane",
      "D": "Knowing which exit lane to hold ahead of time removes 80% of split-second road stress.",
      "S": "\"No rush to match fast lanes—steady, predictable driving is safest.\"",
      "L": [
        "Preview tricky merges on street view while parked at home.",
        "Leave 10 minutes early so time pressure never spikes adrenaline.",
        "Keep cool water handy for red lights or rest stops."
      ]
    },
    "ko": {
      "T": "가벼운 도로 긴장 — 출발 전 합류·출구 미리 보기와 우측 차로 정속으로 충분합니다",
      "D": "어느 차로로 빠질지만 출발 전에 미리 익혀 두어도 순간 긴장의 80%가 사라집니다.",
      "S": "\"추월 차로 속도에 맞출 필요 없다. 일정하고 예측 가능한 주행이 가장 안전하다.\"",
      "L": [
        "복잡한 합류·분기점은 집에서 출발 전에 미리 지도로 한 번 확인하세요.",
        "10분 일찍 출발해 시간 압박이 운전 긴장에 겹치지 않게 하세요.",
        "휴게소나 정차 시 마실 시원한 물을 챙겨 두세요."
      ]
    },
    "zh": {
      "T": "行车小紧张可控——在家先用实景看图预习并线，出发稳守最右道",
      "D": "上车前脑子里先对要走哪根匝道出口心里有底，就能当场抹掉80%的临时慌乱紧张。",
      "S": "“不用去跟快车道较劲——平稳好预测的行驶才最安全高明。”",
      "L": [
        "出门前在家用地图街景预看几眼复杂岔路口并线标记",
        "永远多预留10分钟出发余量，避免赶时间放大心率焦躁",
        "副驾手边放瓶冰凉饮用水等红灯或进服务区顺手润喉"
      ]
    },
    "ja": {
      "T": "調整できる運転緊張——事前ルート予習＋走行車線キープで8割楽になる",
      "D": "どの車線を走ってどこで降りるか事前に分かっているだけで、走行中の急な焦りが激減します。",
      "S": "「速い流れに合わせる必要はない。予測可能で落ち着いた運転が一番安全。」",
      "L": [
        "出かける前に自宅の地図・ストリートビューで複雑な合流や分岐を予習しておく",
        "焦りで心拍が上がらないよう常に10分早めに出発する",
        "信号待ちやSAで飲める冷たい水を手元に置いておく"
      ]
    },
    "de": {
      "T": "Steuerbare Fahrnerven — Strecke vorab ansehen & rechts bleiben",
      "D": "Zu wissen, welche Spur zur Ausfahrt führt, nimmt 80 % des spontanen Stresses sofort weg.",
      "S": "„Kein Zwang zur linken Spur — ruhiges, berechenbares Fahren ist am sichersten.“",
      "L": [
        "Knifflige Auffahrten schon zuhause ruhig per Street-View anschauen",
        "Immer 10 Min. früher losfahren, damit Zeitdruck kein Adrenalin triggert",
        "Kühles Wasser für Ampeln oder Rastplätze griffbereit halten"
      ]
    },
    "fr": {
      "T": "Appréhension modérée — Repérez l’itinéraire avant & tenez la droite",
      "D": "Connaître sa file d’avance supprime 80 % du stress soudain au moment de sortir.",
      "S": "« Nul besoin de suivre la file rapide : une conduite calme et prévisible est la plus sûre. »",
      "L": [
        "Visualiser les échanges complexes sur carte/Street View à la maison garé",
        "Partir 10 min en avance pour ne jamais ajouter d’adrénaline horaire",
        "Garder de l’eau fraîche à portée pour les feux rouges ou aires d’arrêt"
      ]
    },
    "es": {
      "T": "Tensión manejable — Revisa la ruta de antemano y quédate en tu carril cómodo",
      "D": "Saber exactamente qué carril seguir antes de salir elimina el 80% de la prisa de último segundo.",
      "S": "\"Sin prisa por igualar carriles rápidos: conducir estable y predecible es lo más seguro.\"",
      "L": [
        "Consulta incorporaciones complicadas en el mapa mientras estás en casa.",
        "Sal 10 minutos antes para que la prisa no dispare adrenalina.",
        "Lleva agua fresca para descansos o paradas seguras."
      ]
    },
    "pt": {
      "T": "Nervosismo controlável — Veja o mapa antes e assuma a faixa da direita",
      "D": "Saber com antecedência em qual faixa ficar elimina quase todo estresse de última hora.",
      "S": "\"Sem pressa para acompanhar faixa rápida — dirigir constante e previsível é mais seguro.\"",
      "L": [
        "Visualize alças de acesso difíceis no mapa ainda estacionado em casa.",
        "Saia 10 minutos mais cedo para evitar adrenalina por atraso.",
        "Mantenha água fresca acessível para paradas de descanso."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Steady Confident Driver — Calm Focus & Safe Margin",
      "D": "You keep steady posture, calm breathing, and safe following distances on the road.",
      "S": "\"Calm attention and generous following distance make every trip smooth.\"",
      "L": [
        "Keep preserving generous following margins.",
        "Take a 5-minute stretch break every 2 hours on road trips.",
        "Enjoy stress-free music or audiobooks safely."
      ]
    },
    "ko": {
      "T": "여유로운 안전 운전 — 차분한 시야와 여유를 잘 유지 중입니다",
      "D": "안정된 자세·호흡·안전거리로 편안하게 도로를 다루고 있습니다.",
      "S": "\"차분한 시야와 넉넉한 안전거리가 모든 이동을 평온하게 만든다.\"",
      "L": [
        "넉넉한 앞차 간격과 여유 출발 습관을 유지하세요.",
        "장거리 주행 시 2시간마다 5분 스트레칭 휴식을 챙기세요.",
        "안전하게 오디오북이나 음악과 함께 이동을 즐기세요."
      ]
    },
    "zh": {
      "T": "从容自信驾驶者——稳健焦点与充足安全车距",
      "D": "你在路上已能保持舒适放松的坐姿、平稳呼吸以及非常充裕的跟车安全余量。",
      "S": "“专注平和的视线与足够宽敞的安全跟车距离，让每一趟自驾都稳稳顺顺。”",
      "L": [
        "继续坚守你引以为豪的宽裕跟车安全距离",
        "长途自驾每满2小时进服务区轻松拉伸走动5分钟",
        "伴着喜爱的轻音乐或有声书安全舒心出行"
      ]
    },
    "ja": {
      "T": "落ち着いて自信あるドライバー——安定した視界と車間余裕",
      "D": "リラックスした姿勢・深い呼吸・安全な車間距離がしっかり身についています。",
      "S": "「穏やかな注意と十分な車間距離が、あらゆるドライブを快適にしてくれる。」",
      "L": [
        "ゆとりある安全な車間距離の習慣をそのまま保つ",
        "長距離では2時間ごとにサービスエリアで5分ストレッチする",
        "お気に入りの音楽やオーディオブックと安全にドライブを楽しむ"
      ]
    },
    "de": {
      "T": "Sicherer, ruhiger Fahrer — guter Fokus & großzügiger Abstand",
      "D": "Du fährst mit lockerer Haltung, ruhigem Atem und sauberem Sicherheitsabstand.",
      "S": "„Ruhige Aufmerksamkeit und großzügiger Abstand machen jede Fahrt angenehm.“",
      "L": [
        "Weiterhin großzügige Sicherheitsabstände wahren",
        "Auf längeren Strecken alle 2 Std. 5 Min. Beine vertreten",
        "Entspannte Musik oder Hörbücher sicher genießen"
      ]
    },
    "fr": {
      "T": "Conducteur posé et confiant — attention fluide & bonne marge",
      "D": "Vous gardez posture souple, souffle calme et distances généreuses sur la route.",
      "S": "« Une attention calme et une belle distance de sécurité rendent chaque trajet doux. »",
      "L": [
        "Maintenir vos distances de sécurité généreuses",
        "Faire une pause d’étirement de 5 min toutes les 2h sur longs trajets",
        "Profiter en sécurité de vos musiques ou livres audio"
      ]
    },
    "es": {
      "T": "Conductor sereno y seguro — Atención calma y distancia prudente",
      "D": "Mantienes postura suelta, respiración fluida y amplia distancia de seguridad.",
      "S": "\"Atención calma y distancia generosa hacen cada viaje suave.\"",
      "L": [
        "Sigue cuidando amplios márgenes de distancia.",
        "Haz pausas de 5 minutos para estirar cada 2 horas en viajes largos.",
        "Disfruta audio tranquilo manteniendo atención plena en la vía."
      ]
    },
    "pt": {
      "T": "Direção confiante e calma — Boa postura e folga segura",
      "D": "Você preserva respiração tranquila e distância segura na estrada.",
      "S": "\"Atenção serena e boa distância tornam qualquer trajeto leve.\"",
      "L": [
        "Continue mantendo folga generosa para o carro da frente.",
        "Faça pausas rápidas a cada 2 horas em viagens longas.",
        "Aproveite música calma sempre com foco na pista."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_driving_highway_calm_v1";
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
      window.gtag('event', "driving_highway_calm_complete", {
        tool_slug: "driving-highway-anxiety-calm-kit",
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
      var shareUrl = "https://dopabrain.com/portal/tools/driving-highway-anxiety-calm-kit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "driving-highway-anxiety-calm-kit",
        filename: "dopabrain-driving-highway-anxiety-calm-kit-card.png",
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
