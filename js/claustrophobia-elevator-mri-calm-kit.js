/* Elevator, Tunnel & MRI Enclosed-Space Calm Protocol
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Elevator, Tunnel & MRI Enclosed-Space Calm Protocol | DopaBrain",
    "metaDesc": "Chest tightening the second elevator doors close or an MRI scan approaches? Audit 5 enclosed-space panic loops locally and build a sensory-anchor + air-flow calm script.",
    "kicker": "SITUATIONAL CALM • ELEVATOR, TUNNEL & MRI ENCLOSED-SPACE KIT",
    "heroTitle": "Elevator, Tunnel & MRI Enclosed-Space Calm Protocol",
    "heroLead": "Chest tightening the second elevator doors close or an MRI scan approaches? Audit 5 enclosed-space panic loops locally and build a sensory-anchor + air-flow calm script.",
    "chip1": "5 Trapped Loops",
    "chip2": "Sensory & Breath Anchor",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR ENCLOSED-SPACE STRESS SIGNALS (1 = STEADY, 5 = PANICKY)",
    "step1Title": "What spikes your enclosed-space alarm fastest?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The upcoming enclosed situation + one comfort support I will request (100% local):",
    "ctaBtn": "Build My Enclosed-Space Calm Protocol",
    "resultBadge": "STEP 2 • YOUR GROUNDED ENCLOSED-SPACE CALM KIT",
    "noteTitle": "My Comfort Plan Anchor",
    "meterLabel": "Enclosed-Space Steadiness",
    "scriptTitle": "1-Line Tech / Companion Comfort Request (Zero Embarrassment)",
    "stepsTitle": "3 Somatic Anchors That Defuse the \"Trapped\" Alarm Fast",
    "stickyTitle": "Want to understand your core anxiety trigger pattern?",
    "stickySub": "Take the free 2-Min Anxiety Type Test",
    "stickyBtn": "Anxiety Type Test →",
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
    "title": "엘리베이터·MRI·터널 밀폐 공간 답답함 완화 & 안심 프로토콜 | DopaBrain",
    "metaDesc": "엘리베이터 문이 닫히거나 MRI 검사·긴 터널에 들어설 때 숨이 턱 막히나요? 5가지 밀폐 불안 패턴을 점검하고 시선·호흡·스태프 요청 안심 프로토콜을 준비하세요.",
    "kicker": "상황 불안 케어 · 엘리베이터·MRI·터널 밀폐 공간 안심 프로토콜",
    "heroTitle": "엘리베이터·MRI·터널 밀폐 공간 답답함 완화 & 안심 프로토콜",
    "heroLead": "엘리베이터 문이 닫히거나 MRI 검사·긴 터널에 들어설 때 숨이 턱 막히나요? 5가지 밀폐 불안 패턴을 점검하고 시선·호흡·스태프 요청 안심 프로토콜을 준비하세요.",
    "chip1": "5가지 밀폐 불안",
    "chip2": "감각·호흡 앵커",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 밀폐 공간 불안·답답함 신호 점검 (1 = 편안, 5 = 극도 답답)",
    "step1Title": "밀폐 공간에서 심박과 답답함을 가장 빠르게 키우는 순간은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 다가오는 상황 + 미리 챙길 안심 도구 1가지 (예: MRI 귀마개·눈가리개, 100% 로컬):",
    "ctaBtn": "내 밀폐 공간 안심 프로토콜 보기",
    "resultBadge": "2단계 • 숨통을 넓혀 주는 밀폐 공간 안심 프로토콜",
    "noteTitle": "나의 사전 안심 요청 메모",
    "meterLabel": "밀폐 공간 안정 지수",
    "scriptTitle": "검사 기사님·동행에게 미리 건네는 1줄 안심 요청",
    "stepsTitle": "\"갇혔다\"는 뇌 경보를 빠르게 낮추는 3가지 감각 기술",
    "stickyTitle": "내 불안이 어떤 유형에서 가장 민감하게 반응하는지 확인해 볼까요?",
    "stickySub": "무료 2분 불안 유형 테스트 바로가기",
    "stickyBtn": "불안 유형 테스트 →",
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
    "title": "电梯、隧道与核磁共振（MRI）幽闭空间稳心方案 | DopaBrain",
    "heroTitle": "电梯、隧道与MRI密闭空间稳心方案",
    "heroLead": "电梯门一关或想到做核磁共振就呼吸发紧？在本地梳理5大被困焦虑循环，备好不尴尬的技师沟通句、闭眼意象和长呼气定心步骤。",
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
    "metaDesc": "电梯门刚合上或即将进MRI检查舱就觉得胸口发紧？在本地排查5大密闭恐惧循环，准备凉风通气请求、时间报数与长呼气稳心步骤。",
    "kicker": "情境稳心 • 电梯、隧道与MRI幽闭缓释包",
    "chip1": "5大密闭恐惧",
    "chip2": "感官与呼气锚",
    "step1Badge": "第 1 步 • 检视密闭环境触发焦虑的信号（1 = 稳当，5 = 发慌）",
    "step1Title": "在狭窄或密闭空间里，哪个瞬间最容易引爆警报？",
    "step1Sub": "全部评估与舒适度要求备注仅保留在本地浏览器，绝无泄露。",
    "inputLabel": "选填：近期要面对的密闭场景 + 1项我会主动要求的辅助支持（100%本地）：",
    "ctaBtn": "生成我的密闭空间稳心协议",
    "resultBadge": "第 2 步 • 你的着地型密闭场景镇定工具包",
    "noteTitle": "我的舒适辅助锚点",
    "meterLabel": "密闭空间稳度",
    "scriptTitle": "1句话跟技师或同伴提前打招呼（零羞耻感）",
    "stepsTitle": "快速熄灭“被困住”假警报的3个体感定心锚",
    "stickyTitle": "想进一步摸清你的核心焦虑触发模式吗？",
    "stickySub": "体验免费的2分钟焦虑类型测评",
    "stickyBtn": "焦虑测评 →"
  },
  "ja": {
    "title": "エレベーター・トンネル・MRI閉所不安 鎮静プロトコル | DopaBrain",
    "heroTitle": "エレベーター・MRIなど閉所不安 鎮静ガイド",
    "heroLead": "閉まった空間で息が苦しくなる感覚に怯えていませんか？5つの閉所不安ループをローカル点検し、技師への遠慮ゼロの配慮依頼と体感グラウンディング手順を用意。",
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
    "metaDesc": "エレベーターのドアが閉まった瞬間やMRI検査を思うと胸が苦しくなる？5つの閉所パニックループをローカル整理し、送風依頼・カウント法・長い呼気プロトコルを作成。",
    "kicker": "状況別カーム • エレベーター・トンネル・MRI安心キット",
    "chip1": "5つの閉所トリガー",
    "chip2": "呼吸＆時間アンカー",
    "step1Badge": "STEP 1 • 閉所でのストレス反応を確認（1 = 安定、5 = パニック気味）",
    "step1Title": "狭い空間や閉ざされた場所で、一番早くアラームが鳴るのはどの瞬間ですか？",
    "step1Sub": "回答内容はブラウザ内のみで処理され、外部送信されることはありません。",
    "inputLabel": "任意：これから予定している閉所場面＋事前に頼む安心サポート1つ（100%ローカル）：",
    "ctaBtn": "閉所鎮静プロトコルを作る",
    "resultBadge": "STEP 2 • 落ち着きを保つ閉所対策プロトコル",
    "noteTitle": "事前の安心リクエスト",
    "meterLabel": "閉所での落ち着きスコア",
    "scriptTitle": "技師・同行者へ気負わず伝える1行リクエスト",
    "stepsTitle": "「閉じ込められた！」の誤報を素早く鎮める3つの体感アンカー",
    "stickyTitle": "あなたの不安がどのようなパターンで出やすいか確認してみませんか？",
    "stickySub": "無料の2分不安タイプ診断へ",
    "stickyBtn": "不安診断 →"
  },
  "es": {
    "title": "Protocolo de Calma en Ascensor, Túnel y Resonancia (RM) | DopaBrain",
    "metaDesc": "¿Se cierra el pecho al cerrarse las puertas del ascensor o acercarse una resonancia magnética? Audita 5 bucles de pánico en espacios cerrados y prepara tu ancla sensorial.",
    "kicker": "CALMA SITUACIONAL • ASCENSOR, TÚNEL Y RESONANCIA MAGNÉTICA",
    "heroTitle": "Kit de Calma en Ascensor, Túnel y Espacios Cerrados",
    "heroLead": "¿Se te acelera el pulso al cerrarse un ascensor o antes de una resonancia magnética? Audita 5 bucles de claustrofobia y prepara aire fresco, anclaje visual y un guion sereno.",
    "chip1": "5 Bucles de encierro",
    "chip2": "Ancla sensorial y aire",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TUS SEÑALES EN ESPACIOS CERRADOS (1 = ESTABLE, 5 = PÁNICO)",
    "step1Title": "¿Qué dispara más rápido tu alarma en espacios cerrados?",
    "step1Sub": "Tus respuestas son 100% privadas en tu navegador.",
    "inputLabel": "Opcional: Próxima situación cerrada + un apoyo que pediré con calma (100% local):",
    "ctaBtn": "Crear mi protocolo de calma en espacios cerrados",
    "resultBadge": "PASO 2 • TU KIT DE CALMA Y CONTROL EN ESPACIOS CERRADOS",
    "noteTitle": "Mi ancla de comodidad planificada",
    "meterLabel": "Estabilidad en espacios cerrados",
    "scriptTitle": "Petición breve al técnico o acompañante (sin vergüenza)",
    "stepsTitle": "3 anclajes somáticos que desactivan rápido la sensación de encierro",
    "stickyTitle": "¿Quieres conocer el patrón central de tus detonantes de ansiedad?",
    "stickySub": "Haz el Test gratuito de Tipo de Ansiedad (2 min)",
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
    "title": "Protocolo de Calma para Elevador, Túnel e Ressonância | DopaBrain",
    "metaDesc": "Peito apertando quando a porta do elevador fecha ou antes de uma ressonância? Audite 5 gatilhos de espaços fechados e prepare fluxo de ar, âncora visual e roteiro calmo.",
    "kicker": "CALMA SITUACIONAL • ELEVADOR, TÚNEL E RESSONÂNCIA",
    "heroTitle": "Kit de Calma para Elevador, Túnel e Espaços Fechados",
    "heroLead": "Coração dispara quando a porta do elevador fecha ou antes de entrar na ressonância magnética? Mapeie 5 gatilhos localmente e leve âncoras de ar e respiração.",
    "chip1": "5 Ciclos de aperto",
    "chip2": "Âncora sensorial",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • AVALIE SEUS SINAIS EM LUGARES FECHADOS (1 = FIRME, 5 = PÂNICO)",
    "step1Title": "O que dispara mais rápido o alarme em espaços fechados?",
    "step1Sub": "Suas respostas permanecem 100% no seu navegador local.",
    "inputLabel": "Opcional: Próxima situação fechada + um pedido de conforto que farei (100% local):",
    "ctaBtn": "Montar meu protocolo de calma em lugares fechados",
    "resultBadge": "PASSO 2 • SEU KIT DE ESTABILIDADE EM ESPAÇOS FECHADOS",
    "noteTitle": "Minha âncora combinada de conforto",
    "meterLabel": "Firmeza em espaços fechados",
    "scriptTitle": "Pedido de 1 linha para técnico ou acompanhante (zero vergonha)",
    "stepsTitle": "3 âncoras físicas que desligam rápido a sensação de sufoco",
    "stickyTitle": "Quer mapear seu padrão principal de gatilhos de ansiedade?",
    "stickySub": "Faça o Teste gratuito de Tipo de Ansiedade (2 min)",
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
    "title": "Aufzug, Tunnel & MRT: Ruhig bei Platzangst bleiben | DopaBrain",
    "heroTitle": "Ruhe-Protokoll für Aufzug, Tunnel & MRT-Röhre",
    "heroLead": "Beklemmung sobald Türen schließen? Analysiere 5 Auslöser lokal und packe eine kurze Techniker-Bitte samt ruhigem Ausatem-Anker ein.",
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
    "metaDesc": "Kaum schließt die Aufzugtür oder steht ein MRT an, wird die Brust eng? Prüfe 5 Enge-Schleifen lokal mit Luftstrom-Bitte, Augen-zu-Technik und langem Ausatmen.",
    "kicker": "SITUATIVE RUHE • AUFZUG, TUNNEL & MRT-KIT",
    "chip1": "5 Enge-Schleifen",
    "chip2": "Atem- & Zeitanker",
    "step1Badge": "SCHRITT 1 • ENGE-SIGNALE PRÜFEN (1 = RUHIG, 5 = PANISCH)",
    "step1Title": "Was löst in engen Räumen bei dir am schnellsten Alarm aus?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Bevorstehende Situation + eine kleine Hilfe-Bitte (100 % lokal):",
    "ctaBtn": "Mein Enge-Ruheprotokoll bauen",
    "resultBadge": "SCHRITT 2 • DEIN GEERDETES ENGE-RUHE-KIT",
    "noteTitle": "Mein Komfort-Anker vorab",
    "meterLabel": "Innere Stabilität bei Enge",
    "scriptTitle": "1-Satz-Bitte an MRT-Personal oder Begleitung",
    "stepsTitle": "3 körperliche Anker gegen das „Eingeschlossen“-Signal",
    "stickyTitle": "Willst du dein generelles Angst-Muster besser verstehen?",
    "stickySub": "Starte den kostenlosen 2-Min-Angsttypen-Test",
    "stickyBtn": "Angsttyp-Test →"
  },
  "fr": {
    "title": "Ascenseur, Tunnel & IRM : Protocole Calme Claustrophobie | DopaBrain",
    "heroTitle": "Protocole Calme pour Ascenseur, Tunnel & IRM",
    "heroLead": "L’espace clos déclenche vite l’alerte ? Démêlez 5 réflexes de panique en local et préparez une demande simple au manipulateur ainsi que vos ancrages sensoriels.",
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
    "metaDesc": "Poitrine qui se serre dès que l’ascenseur ferme ou avant une IRM ? Auditez 5 boucles en local avec demande de ventilation, repères temporels et longue expiration.",
    "kicker": "CALME SITUATIONNEL • KIT ASCENSEUR, TUNNEL & IRM",
    "chip1": "5 boucles d’enfermement",
    "chip2": "Ancrage souffle & temps",
    "step1Badge": "ÉTAPE 1 • MESURER LES SIGNAUX D’ESPACE CLOS (1 = POSÉ, 5 = PANIQUÉ)",
    "step1Title": "Qu’est-ce qui déclenche le plus vite l’alarme en lieu clos ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Prochaine situation close + 1 petit confort à demander (100 % local) :",
    "ctaBtn": "Créer mon protocole lieu clos",
    "resultBadge": "ÉTAPE 2 • VOTRE KIT D’ANCRAGE EN ESPACE CLOS",
    "noteTitle": "Mon repère de confort",
    "meterLabel": "Stabilité en espace clos",
    "scriptTitle": "Phrase simple pour le technicien ou votre proche (zéro gêne)",
    "stepsTitle": "3 ancrages corporels qui désamorcent vite la peur d’être coincé",
    "stickyTitle": "Envie de connaître votre profil principal face à l’anxiété ?",
    "stickySub": "Faites le test Type d’Anxiété gratuit en 2 min",
    "stickyBtn": "Test anxiété →"
  },
  "ru": {
    "title": "Протокол спокойствия в лифте, тоннеле и на МРТ | DopaBrain",
    "heroTitle": "Протокол спокойствия в лифте, тоннеле и на МРТ",
    "heroLead": "Снимите чувство тесноты с помощью выдоха 4-6, обдува и чёткой просьбы специалисту.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "लिफ्ट, सुरंग और MRI बंद-स्थान शांत प्रोटोकॉल | DopaBrain",
    "heroTitle": "लिफ्ट, सुरंग और MRI बंद-स्थान शांत प्रोटोकॉल",
    "heroLead": "4-6 धीमी सांस और स्पष्ट सहायता अनुरोध से बंद जगह की घबराहट शांत करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Tenang Ruang Sempit: Lift, Terowongan & MRI | DopaBrain",
    "heroTitle": "Kit Tenang Ruang Sempit: Lift, Terowongan & MRI",
    "heroLead": "Redakan rasa sesak ruang tertutup dengan napas 4-6 dan permintaan kenyamanan singkat.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Asansör, Tünel ve MR Kapalı Alan Sakinlik Kiti | DopaBrain",
    "heroTitle": "Asansör, Tünel ve MR Kapalı Alan Sakinlik Kiti",
    "heroLead": "4-6 nefes ritmi ve teknisyen iletişim cümlesiyle kapalı alan gerginliğini azaltın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "door_close_spike",
    "en": "Door-Latch Spike — Instant adrenaline surge the moment doors click shut",
    "ko": "문 닫힘 경보 — 문이 닫히거나 벨트가 채워지는 순간 심박이 급상승함",
    "zh": "门锁合上瞬间飙升——门一“咔哒”关紧就立刻肾上腺素狂飙",
    "ja": "ドア閉鎖スパイク — 扉がカチッと閉まった瞬間にアドレナリンが急上昇する",
    "de": "Tür-Klick-Schock — Adrenalinschub exakt beim Einrasten der Tür",
    "fr": "Pic à la fermeture — Montée d’adrénaline dès le déclic de porte close",
    "es": "Pico al cerrarse la puerta — Descarga súbita de adrenalina en el segundo que hace clic",
    "pt": "Pico ao fechar a porta — Adrenalina súbita no segundo em que a porta trava"
  },
  {
    "id": "air_hunger_myth",
    "en": "Air-Hunger Catastrophizing — Shallow chest breathing feeling like \"there isn’t enough air\"",
    "ko": "산소 부족 착각 — 얕은 흉식 호흡 때문에 공기가 부족하다고 느끼며 더 헐떡임",
    "zh": "假性缺氧错觉——胸口浅快喘气让人错觉“里面空气不够呼吸了”",
    "ja": "酸欠の錯覚 — 浅く速い呼吸のせいで「空気が足りない」と感じてしまう",
    "de": "Luftmangel-Mythos — Flaches Brustatmen fühlt sich wie Sauerstoffmangel an",
    "fr": "Illusion de manque d’air — Respiration haute donnant l’impression d’étouffer",
    "es": "Mito de \"falta de aire\" — Respiración torácica corta que hace sentir que falta oxígeno",
    "pt": "Mito de \"falta de ar\" — Respiração curta no peito simulando falta de oxigênio"
  },
  {
    "id": "no_time_marker",
    "en": "Time-Distortion Dread — Feeling like 45 seconds or a 10-min scan lasts forever",
    "ko": "시간 왜곡 공포 — 30초 엘리베이터나 10분 검사가 영원처럼 길게 느껴짐",
    "zh": "时间拉长恐慌——觉得短短45秒或10分钟扫描像过了永远一样漫长",
    "ja": "時間感覚の歪み — 45秒の乗車や10分検査が永遠に続くように感じる",
    "de": "Zeitverzerrungs-Angst — 45 Sek. Fahrt oder 10 Min Scan wirken endlos",
    "fr": "Distorsion du temps — Impression que 45 secondes ou 10 min durent une éternité",
    "es": "Distorsión del tiempo — Sentir que 45 segundos o 10 minutos de examen duran una eternidad",
    "pt": "Distorção de tempo — Sentir que 45 segundos ou 10 min de exame parecem eternos"
  },
  {
    "id": "silent_endurance",
    "en": "Hiding Discomfort — Not telling the MRI tech or companion you feel tight beforehand",
    "ko": "혼자 참기 — 부끄러워서 검사 전 미리 불편함을 말하지 못함",
    "zh": "硬憋不肯说——不好意思提前告诉MRI技师或同伴自己有点紧张",
    "ja": "我慢して言えない — 技師や同行者に不安を事前共有せず黙って耐える",
    "de": "Stilles Durchhalten — MRT-Personal oder Begleitung vorab nichts sagen",
    "fr": "Endurance silencieuse — Cacher son malaise au lieu d’avertir avant l’examen",
    "es": "Aguantar en silencio — No avisar al técnico de RM o acompañante antes de entrar",
    "pt": "Aguentar calado — Não avisar ao técnico ou acompanhante sobre seu desconforto antes"
  },
  {
    "id": "total_avoidance",
    "en": "Growing Avoidance — Skipping checkups or climbing 12 flights to avoid every lift",
    "ko": "회피 확대 — 불안 때문에 필요한 검사나 이동을 계속 미루게 됨",
    "zh": "回避雪球越滚越大——为了躲电梯或检查宁愿爬12层楼或推掉体检",
    "ja": "回避の拡大 — エレベーターを避けて12階まで歩いたり検診を先延ばしにする",
    "de": "Wachsende Vermeidung — Lieber 12 Stockwerke laufen oder Vorsorge auslassen",
    "fr": "Évitement croissant — Grimper 12 étages ou annuler un bilan par crainte",
    "es": "Evitación creciente — Saltar controles médicos o subir 12 pisos por evitar ascensores",
    "pt": "Evitação crescente — Adiar exames ou subir 12 lances de escada para evitar elevador"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Enclosed-Space Alarm — Pair Cool Airflow, Closed-Eye Visualization & Timed Check-Ins",
      "D": "Anxiety feels like suffocation because rapid chest breaths blow off CO2—not because oxygen is actually low. Elevators and MRI bores are continuously ventilated; requesting cool bore airflow, keeping eyes gently closed before entering, and exhaling slowly for 6 counts settles the alarm.",
      "S": "\"Hi, I get a little claustrophobic in tight spaces—could we turn the bore fan on, hand me the squeeze ball first, and let me know every 3 minutes how much time is left?\"",
      "L": [
        "Exhale longer than you inhale (4-sec gentle inhale through nose, 6–7 sec soft exhale) to end air-hunger.",
        "For MRIs: close your eyes BEFORE the table slides in, picture a wide sunny beach or mountain ridge, and keep a hand near the call bulb so agency stays tangible.",
        "For elevators/tunnels: count floors or seconds down aloud/silently and press feet firmly into the floor."
      ]
    },
    "ko": {
      "T": "밀폐 경보 높음 — 시원한 바람·눈 감고 공간 확장 이미지·시간 카운트다운 요청을 결합하세요",
      "D": "밀폐 공간의 숨막힘은 실제 산소 부족이 아니라 빠른 흉식 호흡으로 인한 과호흡 신호입니다. 엘리베이터와 MRI 기기는 상시 환기되므로, 진입 전 눈을 감고 시원한 송풍·시간 안내·6초 길게 내쉬기를 쓰면 경보가 빠르게 진정됩니다.",
      "S": "\"안녕하세요, 제가 좁은 공간에서 조금 긴장하는 편이라서요—송풍 바람을 켜 주시고, 중간중간 남은 시간을 3분마다 알려 주실 수 있을까요?\"",
      "L": [
        "숨이 막힐수록 들이마시기보다 \"4초 코로 들이쉬고 6~7초 입으로 천천히 내쉬기\"로 과호흡을 푸세요.",
        "MRI는 테이블이 들어가기 전 미리 눈을 감고 탁 트인 바다·산을 떠올리며, 비상 호출 버튼을 손에 쥐고 통제감을 유지하세요.",
        "엘리베이터·터널에서는 층수나 초를 거꾸로 세고 양발바닥을 바닥에 단단히 눌러 접지하세요."
      ]
    },
    "zh": {
      "T": "强密闭警报 — 请求开启凉风循环 + 进舱前先闭眼 + 定时报剩余时间 + 长呼气",
      "D": "焦虑时觉得窒息并非真的缺氧，而是胸腔快速呼吸把体内CO₂呼走太多引起。电梯和MRI舱体都持续强制通风；开启舱内凉风、进去前先轻轻闭眼并把呼气拉长到6秒，能稳稳平息假警报。",
      "S": "“您好，我在狭窄空间容易有点紧张，麻烦可以帮我把舱内风扇开大一点、先把呼叫球放我手里，并且每过3分钟告诉我一声还剩多久吗？”",
      "L": [
        "呼气比吸气长（鼻子轻吸4秒，嘴巴轻轻吹气6–7秒），迅速消散假缺氧感。",
        "做MRI时，在检查床滑进去【之前】就轻闭双眼，在脑海画面里置身开阔的海滩或山脊，手轻握紧急呼叫球保持掌控感。",
        "坐电梯或过隧道时默默或轻声倒数楼层/秒数，双脚稳稳踩实地面借重力着地。"
      ]
    },
    "ja": {
      "T": "閉所アラーム強 — 送風ON＋事前閉眼＋定期タイム告知＋長めの呼気をセット",
      "D": "窒息しそうな感覚は酸素不足ではなく、速い胸呼吸でCO2が抜けすぎることによる生理現象です。エレベーターもMRIも常に換気されています。風を当て、入る前に目を閉じ、6秒かけて息を吐くことで警報は鎮まります。",
      "S": "「少し閉所が苦手なので、検査中の送風をつけていただき、コールボタンを先に手に握らせて、3分ごとに残り時間を教えてもらえますか？」",
      "L": [
        "吸うより長く吐く（鼻から優しく4秒吸い、6〜7秒かけて細く吐く）で息苦しさを解除。",
        "MRIは寝台が中に入る「前」に目を閉じ、広い海辺や草原を思い浮かべながら手元にコール球を握っておく。",
        "エレベーターやトンネルでは階数・秒数を数え、足裏で床をぎゅっと踏みしめて現実感（グラウンディング）を保つ。"
      ]
    },
    "de": {
      "T": "Starker Enge-Alarm — Kühler Luftstrom, vorher Augen zu, Zeit-Ansagen & langes Ausatmen",
      "D": "Beklemmung entsteht durch schnelles Brustatmen (CO2-Verlust), nicht durch Sauerstoffmangel. Aufzüge und MRTs sind dauerbelüftet; kühler Luftstrom, geschlossene Augen vor dem Einfahren und 6-Sek-Ausatmen beruhigen rasch.",
      "S": "„Hallo, ich bin in engen Räumen etwas angespannt – könnten wir die Lüftung einschalten, mir den Notball in die Hand geben und alle 3 Minuten kurz die Restzeit ansagen?“",
      "L": [
        "Länger aus- als einatmen (4 Sek. sanft ein, 6–7 Sek. weich aus) stoppt Lufthunger.",
        "Beim MRT die Augen schließen BEVOR der Tisch einfährt, einen weiten Strand vorstellen & Klingelball halten.",
        "Im Aufzug/Tunnel Etagen oder Sekunden zählen und die Füße fest in den Boden drücken."
      ]
    },
    "fr": {
      "T": "Forte alarme en lieu clos — Air frais, yeux fermés avant l’entrée, points temps & longue expiration",
      "D": "La sensation d’étouffer vient d’une respiration haute rapide, pas d’un manque d’oxygène : ascenseurs et IRM sont ventilés en continu. Demandez le ventilateur, fermez les yeux avant d’entrer et expirez 6 secondes.",
      "S": "« Bonjour, je suis un peu claustrophobe — pourriez-vous mettre la ventilation de l’appareil, me confier la poire d’appel et me dire toutes les 3 minutes combien de temps il reste ? »",
      "L": [
        "Expirez plus longtemps que vous n’inspirez (4 sec nez / 6–7 sec bouche) pour calmer la soif d’air.",
        "En IRM, fermez les yeux AVANT que le lit ne rentre, visualisez une vaste plage et gardez la poire en main.",
        "En ascenseur/tunnel, comptez étages ou secondes et ancrez fermement vos pieds au sol."
      ]
    },
    "es": {
      "T": "Alarma intensa — Combina aire fresco, ojos cerrados previos y avisos de tiempo",
      "D": "La sensación de ahogo viene de exhalar CO₂ demasiado rápido con respiraciones altas, no de falta de oxígeno. Tanto ascensores como equipos de RM tienen ventilación continua; pedir aire fresco, cerrar los ojos antes de entrar y exhalar en 6 tiempos calma el circuito.",
      "S": "\"Hola, me pongo un poco nervioso en espacios estrechos: ¿podemos encender el ventilador del equipo, darme la perilla de aviso primero y decirme cada 3 minutos cuánto falta?\"",
      "L": [
        "Exhala más largo de lo que inhalas (4 s suaves por nariz, 6–7 s de exhalación lenta).",
        "En resonancias: cierra los ojos ANTES de que entre la camilla, imagina una playa abierta o cumbre soleada y mantén el pulsador en la mano.",
        "En ascensores o túneles: cuenta pisos o segundos descendentes y presiona firme las plantas contra el suelo."
      ]
    },
    "pt": {
      "T": "Alarme intenso — Combine ar frio, olhos fechados antes de entrar e contagem de tempo",
      "D": "A sensação de falta de ar vem da respiração rápida no peito eliminando CO₂, não da falta de oxigênio. Elevadores e máquinas de RM são continuamente ventilados; pedir ventilação, fechar os olhos antes da maca deslizar e expirar longo em 6 tempos desarma o alarme.",
      "S": "\"Oi, fico um pouco ansioso em espaços apertados — podemos ligar o ventilador interno, me dar a perinha de chamada antes e avisar a cada 3 minutos quanto tempo falta?\"",
      "L": [
        "Expire mais longo que inspira (4s suaves pelo nariz, 6–7s soltando devagar) para cortar a falsa falta de ar.",
        "Em ressonância: feche os olhos ANTES da mesa deslizar, visualize um campo aberto ao sol e segure o botão de chamada para sentir controle.",
        "Em elevadores e túneis: conte andares ou segundos de cima para baixo e apoie firme os pés no chão."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Tightness — Pre-Plan Airflow, Music & Countdown Anchors",
      "D": "Knowing the exact duration and holding a rhythmic exhale keeps nerves comfortably manageable.",
      "S": "\"Ventilated space, timed minutes, steady long exhales.\"",
      "L": [
        "Ask for headphones/music during scans.",
        "Focus on slow 6-second exhales before doors close.",
        "Celebrate every calm completed ride or checkup."
      ]
    },
    "ko": {
      "T": "중간 긴장감 — 송풍·음악·남은 시간 안내 3가지만 미리 챙기세요",
      "D": "정확한 소요 시간과 긴 내쉬기 리듬만 챙겨도 훨씬 수월하게 통과할 수 있습니다.",
      "S": "\"공기는 충분하고 시간은 흐르며, 나는 길게 내쉬고 있다.\"",
      "L": [
        "검사 시 헤드폰·음악과 송풍을 편히 요청하세요.",
        "문이 닫히기 전부터 6초 내쉬기를 미리 시작하세요.",
        "무사히 통과한 작은 성공을 꼭 스스로 인정해 주세요."
      ]
    },
    "zh": {
      "T": "中度紧绷 — 预先备好通风、耳机音乐与倒计时锚点",
      "D": "明确知道检查时长加上规律长呼气，足以让绝大多数日常密闭情景平稳过关。",
      "S": "“空间有持续新风、时间精确已知，我在稳稳地长呼气。”",
      "L": [
        "检查时主动询问是否可戴播放音乐的降噪耳机。",
        "关门前先练习两口缓慢的6秒呼气。",
        "每次顺利搭完或检查完都认真夸赞自己一次。"
      ]
    },
    "ja": {
      "T": "中程度の緊張 — 送風・音楽・カウントダウンのアンカーを事前準備",
      "D": "所要時間を把握し一定のリズムで息を吐き続けるだけで、大半の場面は落ち着いて乗り切れます。",
      "S": "「換気された空間、限られた分数、ゆったりした長い呼吸。」",
      "L": [
        "検査中は音楽用ヘッドホンの有無を尋ねてみる。",
        "扉が閉まる前に6秒かけたのんびり呼気を2回済ませておく。",
        "落ち着いて乗れた・検査できた経験を毎回しっかりねぎらう。"
      ]
    },
    "de": {
      "T": "Mäßige Enge — Luftstrom, Musik & Countdown vorab einplanen",
      "D": "Klare Zeitdauer und langsames Ausatmen halten das Nervensystem ruhig.",
      "S": "„Belüfteter Raum, feste Minuten, ruhiges langes Ausatmen.“",
      "L": [
        "Beim Scan nach Musik-Kopfhörern fragen.",
        "Vor dem Türschließen zweimal ruhig 6 Sek. ausatmen.",
        "Jede souverän gemeisterte Fahrt/Prüfung anerkennen."
      ]
    },
    "fr": {
      "T": "Tension modérée — Prévoyez ventilation, musique et repère de durée",
      "D": "Connaître le timing exact et garder une expiration rythmée suffisent à rester maître de soi.",
      "S": "« Espace ventilé, minutes comptées, longues expirations posées. »",
      "L": [
        "Demandez un casque avec musique pendant l’examen.",
        "Faites deux longues expirations de 6 sec avant la fermeture.",
        "Félicitez-vous après chaque trajet ou bilan réussi."
      ]
    },
    "es": {
      "T": "Opresión moderada — Planifica flujo de aire, música y cuenta atrás",
      "D": "Saber la duración exacta y sostener una exhalación rítmica mantiene los nervios bajo control cómodo.",
      "S": "\"Espacio ventilado, minutos medidos y exhalaciones largas y constantes.\"",
      "L": [
        "Pide auriculares o música durante el estudio.",
        "Comienza exhalaciones lentas de 6 segundos antes de que cierre la puerta.",
        "Reconoce cada trayecto o estudio completado con calma."
      ]
    },
    "pt": {
      "T": "Aperto moderado — Combine ventilação, música e contagem de tempo",
      "D": "Saber o tempo exato de duração e manter expiração ritmada deixa o trajeto bem gerenciável.",
      "S": "\"Ambiente ventilado, minutos contados e soltura longa de ar.\"",
      "L": [
        "Peça fones ou música durante exames de imagem.",
        "Inicie expirações de 6 segundos antes mesmo da porta fechar.",
        "Valorize cada ida tranquila de elevador ou exame concluído."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Steady & Grounded — Strong Situational Regulation",
      "D": "Your breath pacing and realistic self-talk keep enclosed situations routine.",
      "S": "\"Uncomfortable is temporary—not unsafe.\"",
      "L": [
        "Keep using long exhales on crowded lifts.",
        "Continue routine health checkups confidently.",
        "Share calm prep tips with anxious friends."
      ]
    },
    "ko": {
      "T": "안정적인 조절력 — 좁은 공간에서도 호흡과 감각이 차분합니다",
      "D": "차분한 호흡과 현실적인 자기 대화가 잘 작동하고 있습니다.",
      "S": "\"잠깐의 불편함은 위험이 아니라 지나가는 감각일 뿐이다.\"",
      "L": [
        "붐비는 엘리베이터에서도 긴 내쉬기 습관을 유지하세요.",
        "정기 건강검진도 편안하게 이어 가세요.",
        "긴장하는 지인에게도 사전 요청 팁을 나눠 보세요."
      ]
    },
    "zh": {
      "T": "平稳着地 — 强大的情境调节力",
      "D": "你良好的呼吸节奏和客观自我对话，让电梯与体检保持平常心。",
      "S": "“一时有点窄闷只是暂时的感觉，并不代表危险。”",
      "L": [
        "人多闷热坐电梯时继续随手用长呼气。",
        "自信按期做好各项日常健康体检。",
        "把好用的稳心小技巧分享给容易紧张的朋友。"
      ]
    },
    "ja": {
      "T": "安定・グラウンディング良好 — 強い状況コントロール力",
      "D": "呼吸ペースと現実的な声かけが、閉所での落ち着きを自然に支えています。",
      "S": "「少し窮屈なのは一時的な感覚であって、危険のサインではない。」",
      "L": [
        "混雑したエレベーターでも長い呼気を習慣として続ける。",
        "定期健康診断を安心して受診し続ける。",
        "落ち着くコツを苦手な友人に優しくシェアしてあげる。"
      ]
    },
    "de": {
      "T": "Ruhig & geerdet — Starke Situations-Regulation",
      "D": "Atempacing und sachliches Selbstgespräch halten Aufzug und MRT entspannt.",
      "S": "„Unangenehm ist nur vorübergehend – nicht unsicher.“",
      "L": [
        "In vollen Aufzügen weiter ruhig ausatmen.",
        "Vorsorgetermine souverän wahrnehmen.",
        "Gute Beruhigungs-Tipps bei Bedarf teilen."
      ]
    },
    "fr": {
      "T": "Posé(e) et ancré(e) — Excellente régulation en situation",
      "D": "Votre souffle et votre dialogue intérieur réaliste gardent ces moments ordinaires.",
      "S": "« Inconfortable est passager — pas dangereux. »",
      "L": [
        "Gardez les expirations longues dans les ascenseurs bondés.",
        "Poursuivez vos examens médicaux de routine avec sérénité.",
        "Partagez vos astuces calmes à vos proches anxieux."
      ]
    },
    "es": {
      "T": "Estable y centrado — Buena regulación situacional",
      "D": "Tu ritmo respiratorio y tu diálogo interno realista hacen manejables los espacios cerrados.",
      "S": "\"Incómodo es pasajero — no es peligroso.\"",
      "L": [
        "Sigue usando exhalaciones largas en ascensores llenos.",
        "Mantén al día tus chequeos preventivos con tranquilidad.",
        "Comparte consejos prácticos con amigos que sientan nervios."
      ]
    },
    "pt": {
      "T": "Estável e seguro — Boa regulação situacional",
      "D": "Seu ritmo respiratório e leitura realista tornam lugares fechados rotineiros.",
      "S": "\"Desconforto é passageiro — não é perigo.\"",
      "L": [
        "Mantenha expirações longas em elevadores cheios.",
        "Siga cuidando dos exames preventivos com tranquilidade.",
        "Compartilhe técnicas de conforto com pessoas próximas."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_enclosed_calm_v1";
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
      window.gtag('event', "enclosed_space_calm_complete", {
        tool_slug: "claustrophobia-elevator-mri-calm-kit",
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
      var shareUrl = "https://dopabrain.com/portal/tools/claustrophobia-elevator-mri-calm-kit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "claustrophobia-elevator-mri-calm-kit",
        filename: "dopabrain-claustrophobia-elevator-mri-calm-kit-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#ef4444",
        accent2: "#f97316"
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
