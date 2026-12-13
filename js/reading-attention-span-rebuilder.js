/* Deep Reading Stamina & Attention Span Rebuilder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Deep Reading Stamina & Attention Span Rebuilder | DopaBrain",
    "metaDesc": "Used to devour books but now reach for your phone after two paragraphs? Audit 5 modern skimming habits locally and follow a gentle 4-week reading stamina ladder from 5 to 25 uninterrupted minutes.",
    "kicker": "DEEP READING • ATTENTION SPAN REBUILDER",
    "heroTitle": "Deep Reading Stamina & Attention Span Rebuilder",
    "heroLead": "Used to devour books but now reach for your phone after two paragraphs? Audit 5 modern skimming habits locally and follow a gentle 4-week reading stamina ladder from 5 to 25 uninterrupted minutes.",
    "chip1": "5 Skimming Traps",
    "chip2": "5→25 Min Ladder",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR READING STAMINA FRICTION (1 = SMOOTH, 5 = RESTLESS)",
    "step1Title": "What pulls you off the page fastest when reading?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The enjoyable book I will read for just 10 quiet minutes tonight (100% local):",
    "ctaBtn": "Build My 4-Week Reading Stamina Ladder",
    "resultBadge": "STEP 2 • YOUR 5→25 MINUTE DEEP READING LADDER",
    "noteTitle": "Tonight’s Enjoyable 10-Minute Book",
    "meterLabel": "Current Reading Stamina",
    "scriptTitle": "Zero-Guilt Reading Rule",
    "stepsTitle": "3 Gentle Steps That Restore Deep Reading Enjoyment",
    "stickyTitle": "Want quiet rain or library ambience while rebuilding reading focus?",
    "stickySub": "Open the free White Noise & Ambience Mixer",
    "stickyBtn": "Read Sounds →",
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
    "title": "짧아진 독서 집중력·문해 지구력 복원 플래너 (5→25분) | DopaBrain",
    "metaDesc": "예전엔 책 한 권을 거뜬히 읽었는데 요즘은 두 문단 만에 폰을 보게 되나요? 5가지 훑어읽기 습관을 점검하고 5분에서 25분까지 부담 없이 늘리는 4주 독서 지구력 사다리를 설계하세요.",
    "kicker": "깊은 독서 · 짧아진 문해·독서 집중력 복원 플래너",
    "heroTitle": "짧아진 독서 집중력·문해 지구력 복원 플래너 (5→25분)",
    "heroLead": "예전엔 책 한 권을 거뜬히 읽었는데 요즘은 두 문단 만에 폰을 보게 되나요? 5가지 훑어읽기 습관을 점검하고 5분에서 25분까지 부담 없이 늘리는 4주 독서 지구력 사다리를 설계하세요.",
    "chip1": "5가지 독서 이탈",
    "chip2": "5→25분 복원 사다리",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 책 읽을 때 집중이 끊기는 패턴 점검 (1 = 편안함, 5 = 바로 이탈)",
    "step1Title": "책을 펼쳤을 때 시선과 집중이 가장 빨리 떨어지는 순간은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 밤 딱 10분만 편하게 읽을 책 제목 (100% 로컬):",
    "ctaBtn": "내 4주 독서 집중력 복원 플랜 보기",
    "resultBadge": "2단계 • 5분→25분 깊은 독서 지구력 복원표",
    "noteTitle": "오늘 밤 10분 편안히 읽을 책",
    "meterLabel": "현재 독서 지구력",
    "scriptTitle": "부담 제로 독서 원칙",
    "stepsTitle": "읽는 즐거움과 집중력을 되살리는 3단계",
    "stickyTitle": "독서 집중력을 되살릴 때 잔잔한 빗소리·도서관 배경음을 켜 볼까요?",
    "stickySub": "무료 화이트 노이즈·빗소리 믹서로 독서 몰입",
    "stickyBtn": "독서 사운드 →",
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
    "title": "阅读专注力与深度读书耐力4周阶梯修复器(5→25分钟) | DopaBrain",
    "heroTitle": "阅读专注力与深度读书耐力4周修复(5→25分钟)",
    "heroLead": "眼神在纸面扫过却一个字没进脑子、翻两页就想摸手机？本地排查5大现代碎屏阅读退化点，从小而有趣的每周+5分钟阶梯重塑大脑深阅读神经回路。",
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
    "metaDesc": "曾经一下午就能啃完一本书，现在翻两段就忍不住摸手机？本地排查5大快餐扫读习惯，用5分钟→25分钟零压力四周阶梯找回沉浸读书乐趣。",
    "kicker": "深度阅读 • 读书注意力与阅读耐力修复计划",
    "chip1": "5大扫读退化",
    "chip2": "5→25分钟阶梯",
    "step1Badge": "第 1 步 • 评估静心看书时的专注打断点（1 = 顺畅，5 = 坐不住）",
    "step1Title": "翻开书页时，是什么最快把你的视线和心思勾走？",
    "step1Sub": "回答和今晚阅读清单100%留在本地浏览器。",
    "inputLabel": "选填：今晚我愿意轻松翻看10分钟的一本纯粹有趣的书（100%本地）：",
    "ctaBtn": "生成我的4周阅读耐力恢复阶梯",
    "resultBadge": "第 2 步 • 你的5→25分钟深度阅读复健阶梯",
    "noteTitle": "今晚的10分钟趣味选书",
    "meterLabel": "当前深阅读耐力值",
    "scriptTitle": "零负罪感读书启动原则",
    "stepsTitle": "让你重新爱上安静捧读半小时的3个温柔法子",
    "stickyTitle": "想边听极柔和雨声或图书馆微白噪音边找回沉浸读书节奏吗？",
    "stickySub": "打开免费白噪音与环境氛围混音器",
    "stickyBtn": "伴读白噪音 →"
  },
  "ja": {
    "title": "読書集中力＆深読み持久力・4週間リハビリ計画 (5→25分) | DopaBrain",
    "heroTitle": "読書集中力＆長文持久力 4週間リハビリ (5→25分)",
    "heroLead": "文字を追っているのに頭に入らず2ページでスマホへ伸びる手。5つの現代スキャン癖をローカルで点検し、楽しい1冊を1日7〜10分から戻す段階プランを作成。",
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
    "metaDesc": "以前は本を一気に読めたのに今は2段落でスマホを触っていませんか？5つの速読スキャン癖をローカル点検し、5分から25分へ無理なく戻す4週間ラダーを組みます。",
    "kicker": "ディープリーディング • 読書集中力の段階回復",
    "chip1": "5つの読書離脱",
    "chip2": "5→25分ラダー",
    "step1Badge": "STEP 1 • 読書中の集中切れパターンを評価（1 = スムーズ、5 = 落ち着かない）",
    "step1Title": "本を開いたとき、最も早くページから意識を引き剥がすものは何ですか？",
    "step1Sub": "回答と今夜の本メモはブラウザ内のみに保存され外部送信されません。",
    "inputLabel": "任意：今夜プレッシャーゼロで10分だけ楽しむ面白い本1冊（100% ローカル）：",
    "ctaBtn": "4週間・読書集中ラダーを作る",
    "resultBadge": "STEP 2 • 5分→25分へ戻すディープリーディング手順",
    "noteTitle": "今夜10分楽しむ1冊",
    "meterLabel": "現在の読書持久力スコア",
    "scriptTitle": "罪悪感ゼロで本を開くためのルール",
    "stepsTitle": "深い読書の楽しさを自然に取り戻す3つの優しいコツ",
    "stickyTitle": "読書リハビリ中に静かな雨音や図書館風の環境音を添えてみますか？",
    "stickySub": "無料のホワイトノイズ・環境音ミキサーを開く",
    "stickyBtn": "読書サウンド →"
  },
  "es": {
    "title": "Reconstructor de Lectura Profunda y Atención Sostenida | DopaBrain",
    "metaDesc": "¿Antes devorabas libros y hoy miras el celular tras dos párrafos? Audita 5 hábitos de lectura rápida en local y sigue una escalera suave de 5 a 25 minutos en 4 semanas.",
    "kicker": "LECTURA PROFUNDA • RECUPERADOR DE ATENCIÓN",
    "heroTitle": "Reconstructor de Lectura Profunda y Atención Sostenida",
    "heroLead": "¿Antes disfrutabas leer seguido y ahora agarras el teléfono tras dos párrafos? Audita 5 trampas de lectura superficial y sube de 5 a 25 minutos seguidos en 4 semanas.",
    "chip1": "5 Trampas de Escaneo",
    "chip2": "Escalera 5→25 Min",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TU FRICCIÓN AL LEER (1 = FLUIDO, 5 = INQUIETO)",
    "step1Title": "¿Qué te saca de la página más rápido cuando lees?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: El libro disfrutable que leeré solo 10 minutos tranquilos esta noche (100% local):",
    "ctaBtn": "Crear Mi Escalera de Lectura de 4 Semanas",
    "resultBadge": "PASO 2 • TU ESCALERA DE LECTURA PROFUNDA DE 5 A 25 MIN",
    "noteTitle": "Mi Libro Disfrutable de 10 Minutos Hoy",
    "meterLabel": "Resistencia Actual de Lectura",
    "scriptTitle": "Regla de Lectura Sin Culpa",
    "stepsTitle": "3 Pasos Suaves que Devuelven el Placer de Leer Profundo",
    "stickyTitle": "¿Quieres sonido suave de lluvia o biblioteca mientras lees?",
    "stickySub": "Abre gratis el Mezclador de Ruido Blanco",
    "stickyBtn": "Sonidos de Lectura →",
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
    "title": "Reconstrutor de Fôlego de Leitura Profunda e Atenção | DopaBrain",
    "metaDesc": "Costumava devorar livros e hoje pega o celular após dois parágrafos? Audite 5 hábitos de leitura rasa localmente e siga uma escada leve de 5 a 25 minutos em 4 semanas.",
    "kicker": "LEITURA PROFUNDA • RECUPERADOR DE ATENÇÃO",
    "heroTitle": "Reconstrutor de Leitura Profunda e Atenção Contínua",
    "heroLead": "Antes lia capítulos inteiros e agora corre para o celular após dois parágrafos? Mapeie 5 armadilhas de leitura rápida e suba de 5 a 25 minutos sem interrupção.",
    "chip1": "5 Armadilhas de Escaneio",
    "chip2": "Escada 5→25 Min",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE SEU ATRITO DE LEITURA (1 = FLUIDO, 5 = INQUIETO)",
    "step1Title": "O que tira você da página mais rápido durante a leitura?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: O livro gostoso que vou ler por apenas 10 minutos hoje à noite (100% local):",
    "ctaBtn": "Montar Minha Escada de Leitura de 4 Semanas",
    "resultBadge": "PASSO 2 • SUA ESCADA DE LEITURA PROFUNDA DE 5 A 25 MIN",
    "noteTitle": "Meu Livro Prazeroso de 10 Minutos Hoje",
    "meterLabel": "Resistência Atual de Leitura",
    "scriptTitle": "Regra de Leitura Sem Culpa",
    "stepsTitle": "3 Passos Suaves para Resgatar o Prazer da Leitura Profunda",
    "stickyTitle": "Quer som calmo de chuva ou biblioteca enquanto reconstrói o foco?",
    "stickySub": "Abra grátis o Mixer de Ruído Branco",
    "stickyBtn": "Sons para Ler →",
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
    "title": "Lesekonzentration & Lesedauer wieder aufbauen (5→25 Min) | DopaBrain",
    "heroTitle": "Lesedauer & Fokus-Ausdauer neu aufbauen (5→25 Min)",
    "heroLead": "Augen gleiten über Zeilen, während der Kopf abschweift? Prüfe 5 typische Bildschirm-Lese-Fallen lokal und trainiere mit der sanften 4-Wochen-Leiter zurück in echte Vertiefung.",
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
    "metaDesc": "Früher ganze Bücher verschlungen, heute nach zwei Absätzen schon am Handy? Prüfe 5 Skimming-Gewohnheiten lokal für deine sanfte 4-Wochen-Leiter auf 25 Min.",
    "kicker": "TIEFES LESEN • LESEKONZENTRATION AUFBAUEN",
    "chip1": "5 Skimming-Fallen",
    "chip2": "5→25-Min-Leiter",
    "step1Badge": "SCHRITT 1 • LESE-UNRUHE PRÜFEN (1 = FLIESSEND, 5 = RASTLOS)",
    "step1Title": "Was zieht deinen Blick beim Lesen am schnellsten wieder von der Seite weg?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Das spannende Buch für heute Abend ganz entspannte 10 Min. (100 % lokal):",
    "ctaBtn": "Meine 4-Wochen-Leseleiter bauen",
    "resultBadge": "SCHRITT 2 • DEINE 5→25-MINUTEN-TIEFENLESE-LEITER",
    "noteTitle": "Mein leichtes 10-Min-Buch heute Abend",
    "meterLabel": "Aktuelle Lese-Ausdauer",
    "scriptTitle": "Lese-Regel ohne schlechtes Gewissen",
    "stepsTitle": "3 sanfte Schritte zurück zu tiefer Lesefreude",
    "stickyTitle": "Sanften Regen oder ruhige Bibliotheks-Atmosphäre zum Lesen einblenden?",
    "stickySub": "Kostenlosen White-Noise- & Ambience-Mixer öffnen",
    "stickyBtn": "Leseklang →"
  },
  "fr": {
    "title": "Reconstruire sa Concentration de Lecture (5→25 Min) | DopaBrain",
    "heroTitle": "Rebâtir son Attention de Lecture en 4 Semaines (5→25 Min)",
    "heroLead": "Vos yeux parcourent les lignes sans retenir et le téléphone attire votre main ? Repérez 5 habitudes de lecture rapide en local et remontez graduellement vers 25 min de plaisir.",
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
    "metaDesc": "Vous dévoriez des livres mais saisissez votre téléphone au bout de deux paragraphes ? Auditez 5 réflexes de survol en local et remontez doucement à 25 min en 4 semaines.",
    "kicker": "LECTURE PROFONDE • ENDURANCE ATTENTIONNELLE",
    "chip1": "5 réflexes de survol",
    "chip2": "Palier 5→25 min",
    "step1Badge": "ÉTAPE 1 • ÉVALUER L’INSTABILITÉ DE LECTURE (1 = FLUIDE, 5 = AGITÉ)",
    "step1Title": "Qu’est-ce qui décroche le plus vite votre attention face à une page ?",
    "step1Sub": "Vos titres et réponses restent 100 % locaux dans votre navigateur.",
    "inputLabel": "Optionnel : Le livre plaisant que je lis sans pression 10 min ce soir (100 % local) :",
    "ctaBtn": "Créer mon programme lecture 4 semaines",
    "resultBadge": "ÉTAPE 2 • VOTRE PROGRESSION DE 5 À 25 MINUTES",
    "noteTitle": "Mon livre plaisir de 10 min ce soir",
    "meterLabel": "Endurance de lecture actuelle",
    "scriptTitle": "Règle zéro culpabilité pour reprendre goût",
    "stepsTitle": "3 gestes doux pour retrouver le plaisir de la lecture longue",
    "stickyTitle": "Accompagner votre reprise d’un bruit de pluie douce ou ambiance bibliothèque ?",
    "stickySub": "Ouvrir notre Mixeur Bruit Blanc & Ambiance gratuit",
    "stickyBtn": "Son lecture →"
  },
  "ru": {
    "title": "Восстановление глубины и выносливости чтения | DopaBrain",
    "heroTitle": "Восстановление глубины и выносливости чтения",
    "heroLead": "Верните спокойное чтение от 5 до 25 минут за 4 недели без перегрузки.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "डीप रीडिंग अटेंशन स्पैन रीबिल्डर | DopaBrain",
    "heroTitle": "डीप रीडिंग अटेंशन स्पैन रीबिल्डर",
    "heroLead": "4-सप्ताह की सरल सीढ़ी से 5 से 25 मिनट की गहरी पढ़ाई की क्षमता वापस पाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pemulih Rentang Fokus & Stamina Membaca | DopaBrain",
    "heroTitle": "Pemulih Rentang Fokus & Stamina Membaca",
    "heroLead": "Bangun kembali fokus baca buku dari 5 hingga 25 menit dalam 4 minggu.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Derin Okuma Odak Süresi Yenileyici | DopaBrain",
    "heroTitle": "Derin Okuma Odak Süresi Yenileyici",
    "heroLead": "4 haftalık yumuşak basamakla okuma odağınızı 5 dakikadan 25 dakikaya çıkarın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "skim_scan_reflex",
    "en": "F-Pattern Skimming — Eyes jumping down the page hunting bold keywords",
    "ko": "훑어읽기 반사 — 문장을 곱씹지 못하고 핵심 단어만 건너뛰며 찾음",
    "zh": "“F型扫读”反射——眼睛习惯性一行行跳过正文，专盯着加粗词汇急匆匆找结论",
    "ja": "斜め読み反射——文章を味わわず太字や結論のキーワードだけを急いで拾い読みしてしまう",
    "de": "F-Muster-Überfliegen: Augen jagen gehetzt nach fetten Stichwörtern statt Sätzen",
    "fr": "Balayage rapide en F : les yeux sautent d’un mot gras à l’autre sans lire vraiment",
    "es": "Lectura en F — Ojos saltando por la página buscando solo palabras en negrita",
    "pt": "Leitura em Padrão F — Olhos pulando pela página caçando só palavras em negrito"
  },
  {
    "id": "two_page_phone_itch",
    "en": "Two-Page Phone Itch — Checking messages after just 3–5 minutes of quiet reading",
    "ko": "3분 폰 충동 — 두 쪽만 넘겨도 무의식적으로 스마트폰에 손이 감",
    "zh": "“翻两页就摸手机”皮肤饥渴——安静阅读刚满3分钟手指就下意识想去看信息",
    "ja": "3分スマホの虫——本を2ページめくる頃には無意識にスマホの通知が気になり出す",
    "de": "2-Seiten-Handyjucken: nach nur 3–5 Min. ruhigem Lesen greift die Hand nach Nachrichten",
    "fr": "Démangeaison au bout de 2 pages : vérifier les messages dès 3 à 5 min de calme",
    "es": "Comezón de Teléfono a las Dos Páginas — Revisar mensajes tras apenas 3–5 minutos leyendo",
    "pt": "Coceira de Celular em Duas Páginas — Checar mensagens após 3–5 minutos de silêncio"
  },
  {
    "id": "homework_book_choice",
    "en": "Duty-Heavy Book Choice — Forcing dense self-help or dense textbooks when tired",
    "ko": "숙제 같은 책 선택 — 지친 저녁에 너무 딱딱한 자기계발서·전공서만 고름",
    "zh": "像交作业一样专挑大部头教材硬啃——下班已经很累还逼自己读晦涩枯燥的厚书",
    "ja": "宿題のような選書——疲れた夜に難解なビジネス書や専門書ばかり無理に開いてしまう",
    "de": "Pflichtlektüre-Wahl: sich abends müde an zähe Sach- oder Fachbücher zwingen",
    "fr": "Choix « devoir scolaire » : se forcer le soir sur un essai aride au lieu de lire par plaisir",
    "es": "Elección por Obligación — Forzar manuales densos cuando llegas cansado",
    "pt": "Livro por Obrigação — Forçar manuais pesados quando já está exausto"
  },
  {
    "id": "reading_only_exhausted",
    "en": "Midnight-Only Reading — Only opening books at 11:45 PM when eyes are closing",
    "ko": "잠들기 직전 독서 — 눈이 감기는 밤 12시에만 책을 펼쳐 늘 2쪽에서 졸음",
    "zh": "挑眼皮快打架的深夜23:45才拿书——每次才翻到第2页直接歪头困睡",
    "ja": "限界の深夜読書——まぶたが落ちる23:45にしか本を開かず毎回2ページで寝落ちする",
    "de": "Nur um 23:45 Uhr lesen, wenn den Augen ohnehin schon fast der Bildschirm zufällt",
    "fr": "N’ouvrir un livre qu’à 23h45 quand les paupières ferment dès la page 2",
    "es": "Leer Solo a Medianoche — Abrir libros recién a las 23:45 con ojos cerrándose",
    "pt": "Leitura Só de Madrugada — Abrir o livro às 23h45 com os olhos fechando"
  },
  {
    "id": "reread_blank_loop",
    "en": "Blank-Mind Re-Reading — Eyes moving over lines while thoughts drift elsewhere",
    "ko": "눈만 이동 현상 — 글자는 보는데 머릿속은 다른 생각 중이라 다시 읽음",
    "zh": "眼神滑行脑子走神循环——眼睛一路看到底行，却突然惊觉刚那页讲了啥全不知道",
    "ja": "目だけ滑りループ——文字は追っているのに別の考え事をしていて同じ段落を何度も読み直す",
    "de": "Leeres Wiederlesen: Augen wandern über Zeilen, während Gedanken ganz woanders sind",
    "fr": "Relire dans le vide : les yeux parcourent la page pendant que l’esprit est ailleurs",
    "es": "Relectura en Blanco — Seguir líneas con la vista mientras la mente divaga lejos",
    "pt": "Releitura no Vazio — Olhos passando pelas linhas enquanto a mente viaja longe"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Skimming Overload — Start With 7-Minute Paper Reading & Zero Phone in Room",
      "D": "Neuroscientist Maryanne Wolf (2018) notes that years of rapid screen skimming temporarily atrophy our \"deep reading circuit\"—yet neuroplasticity brings it right back within 2–4 weeks of short, enjoyable paper reading.",
      "S": "\"Seven uninterrupted minutes of a book I genuinely enjoy beats forcing an hour of homework reading.\"",
      "L": [
        "Week 1: Pick a genuinely gripping novel or short essays (drop boring \"obligation\" books guilt-free).",
        "Leave your phone in another room and read for a modest 7–10 minutes with a physical bookmark.",
        "Add just +5 minutes each week until 25-minute deep immersion feels effortless again."
      ]
    },
    "ko": {
      "T": "훑어읽기 피로 높음 — 폰 없는 7분 종이책·재미있는 이야기부터 근육을 깨우세요",
      "D": "신경과학자 메리앤 울프(2018)에 따르면 화면 훑어읽기가 길어지면 깊은 독서 회로가 일시적으로 약해지지만, 즐거운 종이책을 하루 7~10분씩만 읽어도 2~4주 만에 뇌 회로가 빠르게 회복됩니다.",
      "S": "\"억지로 버티는 1시간보다 진심으로 재밌는 책 7분 몰입이 독서 근육을 훨씬 빨리 키운다.\"",
      "L": [
        "1주차: 억지 의무감 책은 잠시 덮고 술술 넘어가는 소설·에세이부터 고르세요.",
        "스마트폰을 다른 방에 두고 딱 7~10분만 종이책(또는 전용 리더기)으로 읽으세요.",
        "매주 5분씩만 늘려 4주차에 자연스럽게 25분 몰입 구간을 되찾으세요."
      ]
    },
    "zh": {
      "T": "严重屏幕扫读退化——从7分钟有趣纸质书 + 手机放隔壁房间起步",
      "D": "神经阅读科学家Maryanne Wolf (2018) 指出：多年高频屏幕跳跃扫读会让大脑“深度阅读回路”暂时萎缩——但得益于神经可塑性，只要用短而有趣的纸书恢复2–4周，沉浸感很快回来！",
      "S": "“每天零负担专心读7分钟真正吸引我的故事，远胜于硬逼自己啃一小时枯燥任务书。”",
      "L": [
        "第1周：毫无负罪感丢开沉闷“必须读”书单，选一本真正抓住你的小说、推理或轻随笔",
        "直接把手机放进另一个房间，只带着实体书签看短短7–10分钟就停",
        "以后每周只温和加多+5分钟，直到无痛享受25分钟以上全神贯注沉浸感"
      ]
    },
    "ja": {
      "T": "斜め読み過多——「別の部屋にスマホ」＋「楽しい紙の本7分」から再開",
      "D": "脳科学者メアリアン・ウルフ(2018)が示す通り、画面の速読み習慣で「深読み回路」は一時的に弱まりますが、楽しめる短時間読書を2〜4週間続けるだけで神経可塑性によりしっかり戻ります。",
      "S": "「義務感で読む退屈な1時間より、心から楽しめる本を邪魔されず7分読むほうが価値がある。」",
      "L": [
        "第1週：難しい義務の本はいったん閉じ、素直に夢中になれる小説やエッセイを選ぶ",
        "スマホを別の部屋に置き、紙の本としおりだけで7〜10分だけ読んで気持ちよく終わる",
        "毎週＋5分ずつ無理なく伸ばし、25分の没入感を自然に取り戻す"
      ]
    },
    "de": {
      "T": "Starke Skimming-Überlastung — Mit 7 Min. Papierbuch & Handy im Nebenraum starten",
      "D": "Neurowissenschaftlerin Maryanne Wolf (2018) zeigt: Jahrelanges Bildschirm-Überfliegen schwächt den „Deep-Reading-Schaltkreis“ vorübergehend — doch durch kurzes, angenehmes Lesen auf Papier kehrt er binnen 2–4 Wochen zurück.",
      "S": "„Sieben ungestörte Minuten mit einem Buch, das mich wirklich packt, schlagen eine gequälte Pflichtstunde.“",
      "L": [
        "Woche 1: Langweilige „Pflichtbücher“ ohne Schuld weglegen und einen fesselnden Roman oder kurze Essays wählen",
        "Handy in einen anderen Raum verbannen & bescheidene 7–10 Minuten mit echtem Lesezeichen lesen",
        "Jede Woche nur +5 Minuten ergänzen, bis 25 Minuten Vertiefung wieder mühelos laufen"
      ]
    },
    "fr": {
      "T": "Forte habitude de survol — Reprenez avec 7 min de livre papier, mobile hors de la pièce",
      "D": "La neuroscientifique Maryanne Wolf (2018) montre que le survol sur écran met temporairement en veille le circuit de lecture profonde — mais 2 à 4 semaines de lecture papier plaisante suffisent à le réactiver.",
      "S": "« Sept minutes ininterrompues d’un livre qui m’captive valent mieux qu’une heure de lecture corvée. »",
      "L": [
        "Semaine 1 : poser sans culpabilité les livres « obligatoires » et choisir un vrai roman ou essai passionnant",
        "Laisser le téléphone dans une autre pièce et ne viser que 7–10 minutes avec un marque-page papier",
        "Ajouter juste +5 minutes par semaine jusqu’à retrouver aisément 25 min d’immersion"
      ]
    },
    "es": {
      "T": "Sobrecarga de Escaneo — Empieza con 7 Minutos en Papel y Teléfono en Otro Cuarto",
      "D": "La neurocientífica Maryanne Wolf (2018) señala que años de lectura rápida en pantallas atrofian temporalmente el \"circuito de lectura profunda\", pero la neuroplasticidad lo recupera en 2–4 semanas leyendo textos breves y placenteros en papel.",
      "S": "\"Siete minutos seguidos de un libro que realmente disfruto superan una hora forzada por obligación.\"",
      "L": [
        "Semana 1: Elige una novela atrapante o ensayos breves (suelta libros aburridos \"de deber\" sin culpa).",
        "Deja el celular en otra habitación y lee 7–10 minutos modestos con marcapáginas físico.",
        "Suma solo +5 minutos por semana hasta que 25 minutos inmersos vuelvan a sentirse naturales."
      ]
    },
    "pt": {
      "T": "Excesso de Escaneio — Comece com 7 Minutos em Papel e Celular em Outro Cômodo",
      "D": "A neurocientista Maryanne Wolf (2018) aponta que anos de leitura apressada em telas atrofiam o \"circuito de leitura profunda\", mas a neuroplasticidade o reativa em 2–4 semanas com leitura curta e prazerosa no papel.",
      "S": "\"Sete minutos inteiros de um livro de que gosto valem mais que uma hora forçada por obrigação.\"",
      "L": [
        "Semana 1: Escolha um romance envolvente ou contos curtos (abandone livros chatos \"por dever\" sem culpa).",
        "Deixe o celular em outro quarto e leia 7–10 minutos modestos com marcador físico.",
        "Some só +5 minutos por semana até 25 minutos imersos fluírem de novo."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Rebuilding Momentum — Anchor a 15-Minute Screen-Free Reading Slot",
      "D": "Your attention span responds quickly once phone interruptions are removed. Pairing 15 minutes of reading with morning coffee or early evening locks the habit in.",
      "S": "\"15 quiet minutes with a book before evening screens turn on.\"",
      "L": [
        "Keep your current book visibly open on the table where your phone usually sits.",
        "Use a pencil or finger pace gently if eyes start skimming.",
        "Track finished chapters rather than rigid page quotas."
      ]
    },
    "ko": {
      "T": "독서 근육 회복 중 — 하루 15분 화면 없는 고정 독서 슬롯을 심으세요",
      "D": "폰 방해만 치우면 집중력이 금방 살아납니다. 모닝 커피나 초저녁 15분 고정 슬롯과 묶으면 습관이 단단해집니다.",
      "S": "\"저녁 화면을 켜기 전, 조용한 종이책 15분.\"",
      "L": [
        "늘 폰을 두던 테이블 자리에 현재 읽는 책을 펼쳐 두세요.",
        "눈이 건너뛰려 할 때는 연필이나 손가락으로 천천히 줄을 따라가세요.",
        "억지 페이지 할당보다 챕터 하나 끝내는 즐거움에 집중하세요."
      ]
    },
    "zh": {
      "T": "动能稳步回归——固定每天15分钟全无屏幕阅读窗",
      "D": "拿走手机打扰后你的注意力很快就能接上电；把15分钟阅读跟早咖或晚饭后茶歇绑死就稳了。",
      "S": "“每天晚上打开电子屏幕之前，先给纸页留15分钟。”",
      "L": [
        "把正在读的书翻开亮在平时总顺手放手机的茶几C位上",
        "如果眼神又想快进跳行，拿一支铅笔或手指轻轻顺行带读慢下来",
        "只以“读完几章”感受满足，别拿机械的死板页数KPI压自己"
      ]
    },
    "ja": {
      "T": "回復軌道に乗っている——1日15分の画面なし読書枠を固定する段階",
      "D": "スマホの中断を外せば集中力はすぐ戻ります。朝のコーヒーか夕方の隙間時間に15分だけ組み込みましょう。",
      "S": "「夜のスクリーンをつける前に、まず本と過ごす静かな15分間を。」",
      "L": [
        "今読んでいる本を、いつもスマホを置きがちなテーブルの上へ開いて置いておく",
        "目が先走りそうなときは鉛筆や指でラインをなぞりリズムを整える",
        "厳しいノルマページ数ではなく「キリの良い章」を区切りに楽しむ"
      ]
    },
    "de": {
      "T": "Aufbau im Gang — Festes 15-Minuten-Lesefenster ohne Bildschirm ankern",
      "D": "Ohne Handy-Unterbrechung kehrt deine Ausdauer schnell zurück; kopple 15 Min. an den Morgenkaffee oder frühen Abend.",
      "S": "„15 ruhige Minuten Buch, bevor abends irgendein Bildschirm angeht.“",
      "L": [
        "Das aktuelle Buch sichtbar genau dorthin legen, wo sonst dein Handy liegt",
        "Mit Stift oder Finger sanft mitführen, falls die Augen wieder springen wollen",
        "Abgeschlossene Kapitel feiern statt starrer Seitenzahl-Quoten"
      ]
    },
    "fr": {
      "T": "Élan en reprise — Ancrez un créneau de 15 min sans écran chaque jour",
      "D": "Une fois les interruptions mobiles écartées, l’endurance revient vite ; associez 15 min au café du matin ou à la fin d’après-midi.",
      "S": "« 15 minutes calmes avec un livre avant d’allumer les écrans du soir. »",
      "L": [
        "Poser votre livre ouvert bien en vue à l’endroit où finit habituellement le téléphone",
        "Suivre doucement la ligne avec un crayon ou le doigt si l’œil veut accélérer",
        "Viser le plaisir de chapitres terminés plutôt qu’un quota strict de pages"
      ]
    },
    "es": {
      "T": "Recuperando Impulso — Fija un Bloque de 15 Minutos Sin Pantallas",
      "D": "Tu atención responde rápido al quitar interrupciones del móvil. Unir 15 minutos de lectura con el café o la tarde fija el hábito.",
      "S": "\"15 minutos tranquilos con un libro antes de encender pantallas nocturnas.\"",
      "L": [
        "Deja el libro abierto a la vista en la mesa donde suele quedar tu celular.",
        "Guía suavemente con lápiz o dedo si la vista empieza a saltar renglones.",
        "Mide capítulos disfrutados en lugar de cuotas rígidas de páginas."
      ]
    },
    "pt": {
      "T": "Retomando o Embalo — Trave 15 Minutos Sem Telas na Rotina",
      "D": "Sua atenção responde rápido ao tirar interrupções do telefone. Juntar 15 minutos de leitura ao café da manhã ou fim de tarde consolida o hábito.",
      "S": "\"15 minutos tranquilos com um livro antes de ligar telas à noite.\"",
      "L": [
        "Deixe o livro aberto à vista na mesa onde o celular costuma ficar.",
        "Acompanhe com lápis ou dedo se os olhos começarem a pular linhas.",
        "Acompanhe capítulos curtidos em vez de metas rígidas de páginas."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Strong Deep-Reading Circuit — Enjoy Long-Form Immersion",
      "D": "Your sustained reading stamina is strong—a rare cognitive superpower in an algorithmic era.",
      "S": "\"Deep reading keeps my thinking original, calm, and sharp.\"",
      "L": [
        "Jot 2-line margin reflections at the end of a chapter to boost retention.",
        "Alternate demanding non-fiction with restorative fiction.",
        "Protect your favorite quiet reading nook."
      ]
    },
    "ko": {
      "T": "탄탄한 깊은 독서 회로 — 긴 호흡의 독서 몰입을 마음껏 즐기세요",
      "D": "긴 글을 끝까지 소화하는 훌륭한 문해 지구력을 갖추고 계십니다. 이 귀한 집중 습관을 계속 지켜 나가세요.",
      "S": "\"깊은 독서가 내 사고를 차분하고 단단하게 만든다.\"",
      "L": [
        "챕터 끝에 여백에 2줄 소감을 적으면 기억과 사유가 훨씬 깊어집니다.",
        "지적인 비문학과 마음을 쉬게 하는 문학을 번갈아 읽어 보세요.",
        "가장 편안한 나만의 독서 자리를 계속 아껴 두세요."
      ]
    },
    "zh": {
      "T": "珍贵的深度阅读回路——尽情沉浸于长篇世界",
      "D": "在算法碎片统治的时代仍能保住持久长文沉浸耐力，是一种极其罕见珍贵的认知超能力。",
      "S": "“深度长阅读让我保持思维原创、神清气定且目光锐利。”",
      "L": [
        "每读完一章顺手在页边写2行私人感悟，理解留存瞬间拉满",
        "把烧脑非虚构专业书和治愈小说文学穿插搭配着读",
        "坚定守护好你最心爱的那一角安静阅读光阴"
      ]
    },
    "ja": {
      "T": "力強い深読み回路——長編への没入を存分に味わう",
      "D": "アルゴリズムの断片時代において長文を深く味わえる持久力は稀有な知的資産です。",
      "S": "「深い読書が、私の思考を独自で穏やかかつ鋭く保ってくれる。」",
      "L": [
        "章の終わりに余白へ2行だけ自分の感想を書くと記憶定着がさらに高まる",
        "歯ごたえのあるノンフィクションと心の栄養になるフィクションを交互に楽しむ",
        "お気に入りの静かな読書スポットと時間を守り続ける"
      ]
    },
    "de": {
      "T": "Starker Deep-Reading-Kreislauf — langes Eintauchen genießen",
      "D": "Ausdauerndes Lesen ist im Zeitalter kurzer Clips eine seltene kognitive Superkraft.",
      "S": "„Tiefes Lesen hält mein Denken eigenständig, ruhig und scharf.“",
      "L": [
        "Am Kapitelende kurz 2 eigene Gedanken an den Rand notieren",
        "Anspruchsvolle Sachbücher entspannt mit inspirierender Belletristik abwechseln",
        "Deine ruhige Lieblingsecke zum Lesen konsequent schützen"
      ]
    },
    "fr": {
      "T": "Circuit de lecture profonde solide — savourez les longs formats",
      "D": "Conserver une vraie endurance de lecture longue à l’ère des flux brefs est un précieux atout cognitif.",
      "S": "« La lecture profonde garde ma pensée singulière, posée et vive. »",
      "L": [
        "Noter 2 lignes de réflexion en marge à la fin de chaque chapitre",
        "Alterner essais exigeants et fiction ressourçante",
        "Protéger votre coin lecture calme favori"
      ]
    },
    "es": {
      "T": "Circuito de Lectura Firme — Disfruta Inmersión Larga",
      "D": "Tu resistencia sostenida al leer es un superpoder cognitivo poco común en la era algorítmica.",
      "S": "\"Leer profundo mantiene mi pensamiento original, sereno y afilado.\"",
      "L": [
        "Anota 2 líneas de reflexión al margen al cerrar un capítulo para reforzar memoria.",
        "Alterna no ficción exigente con ficción restauradora.",
        "Protege tu rincón tranquilo favorito para leer."
      ]
    },
    "pt": {
      "T": "Circuito de Leitura Firme — Aproveite Imersões Longas",
      "D": "Sua resistência contínua de leitura é um superpoder cognitivo raro na era dos feeds.",
      "S": "\"Leitura profunda mantém meu pensamento original, calmo e afiado.\"",
      "L": [
        "Anote 2 linhas na margem ao fechar um capítulo para fixar memória.",
        "Alterne não ficção exigente com ficção restauradora.",
        "Proteja seu cantinho silencioso de leitura."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_reading_span_rebuilder_v1";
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
      window.gtag('event', "reading_span_rebuilder_complete", {
        tool_slug: "reading-attention-span-rebuilder",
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
      var shareUrl = "https://dopabrain.com/portal/tools/reading-attention-span-rebuilder.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "reading-attention-span-rebuilder",
        filename: "dopabrain-reading-attention-span-rebuilder-card.png",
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
