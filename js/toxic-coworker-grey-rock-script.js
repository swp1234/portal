/* Difficult Coworker Professional Grey-Rock Script Builder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Difficult Coworker Professional Grey-Rock Script Builder | DopaBrain",
    "metaDesc": "Dealing with passive-aggressive jabs, credit-stealing, or relentless office drama? Audit 5 baiting patterns locally and copy boringly polite, drama-proof professional scripts.",
    "kicker": "WORKPLACE BOUNDARIES • DIFFICULT COWORKER GREY-ROCK SCRIPTS",
    "heroTitle": "Difficult Coworker Professional Grey-Rock Script Builder",
    "heroLead": "Dealing with passive-aggressive jabs, credit-stealing, or relentless office drama? Audit 5 baiting patterns locally and copy boringly polite, drama-proof professional scripts.",
    "chip1": "5 Baiting Traps",
    "chip2": "Drama-Proof Scripts",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHICH COWORKER PATTERNS DRAIN YOU (1 = UNAFFECTED, 5 = HOOKED)",
    "step1Title": "How does workplace drama pull you into unnecessary stress?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One recurring bait or topic I will respond to with neutral brevity (100% local):",
    "ctaBtn": "Build My Professional Grey-Rock Scripts",
    "resultBadge": "STEP 2 • YOUR CALM WORKPLACE GREY-ROCK PLAYBOOK",
    "noteTitle": "My Neutral-Response Target",
    "meterLabel": "Emotional Shield Score",
    "scriptTitle": "Polite, Boring, Unhookable Professional Lines",
    "stepsTitle": "3 Professional Grey-Rock Rules That Starve Office Drama",
    "stickyTitle": "Notice how relational conflict triggers your stress response?",
    "stickySub": "Take the free 2-Min Attachment Style Check",
    "stickyBtn": "Attachment Test →",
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
    "title": "까다로운 동료·가십 차단 프로페셔널 그레이 락(Grey Rock) 스크립트 | DopaBrain",
    "metaDesc": "은근한 비아냥·공 가로채기·사내 가십에 에너지를 빼앗기고 있나요? 5가지 감정 도발 패턴을 점검하고 정중하면서도 지루할 만큼 단호한 프로페셔널 그레이 락 멘트를 준비하세요.",
    "kicker": "직장 인간관계 · 까다로운 동료 감정 소모 차단(그레이 락) 스크립트",
    "heroTitle": "까다로운 동료·가십 차단 프로페셔널 그레이 락(Grey Rock) 스크립트",
    "heroLead": "은근한 비아냥·공 가로채기·사내 가십에 에너지를 빼앗기고 있나요? 5가지 감정 도발 패턴을 점검하고 정중하면서도 지루할 만큼 단호한 프로페셔널 그레이 락 멘트를 준비하세요.",
    "chip1": "5가지 도발 함정",
    "chip2": "정중한 차단 멘트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 직장 내 감정 소모 유발 패턴 점검 (1 = 무덤덤, 5 = 크게 흔들림)",
    "step1Title": "까다로운 동료와의 마찰에서 가장 크게 신경 쓰이는 지점은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 앞으로 감정 없이 짧고 정중하게 넘길 단골 도발·가십 주제 1가지 (100% 로컬):",
    "ctaBtn": "내 프로페셔널 그레이 락 스크립트 보기",
    "resultBadge": "2단계 • 품위와 에너지를 지키는 그레이 락 응대법",
    "noteTitle": "무반응·중립 응대 적용 대상",
    "meterLabel": "감정 방패 지수",
    "scriptTitle": "감정 먹이를 주지 않는 정중·건조 프로 멘트",
    "stepsTitle": "사내 드라마의 연료를 끊는 3가지 그레이 락 원칙",
    "stickyTitle": "대인 갈등에서 내 관계 반응 패턴이 어떻게 작동하는지 알아볼까요?",
    "stickySub": "무료 2분 애착 유형 테스트 바로가기",
    "stickyBtn": "애착 테스트 →",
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
    "title": "难缠同事与办公室八卦“职业灰岩话术”生成器 | DopaBrain",
    "heroTitle": "难缠同事与办公室八卦职业灰岩话术生成器",
    "heroLead": "遇上刺耳试探、口头反悔或扯人站队的抱怨吐槽？本地排查5大高冲突钓鱼圈套，换上像光溜鹅卵石般零情绪燃料的BIFF体面回复。",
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
    "metaDesc": "面对阴阳怪气、抢功甩锅或无止境的办公室政治八卦耗尽心神？本地识别5大情感钓鱼陷阱，复制礼貌却如灰色鹅卵石般平淡无隙的专业应对句。",
    "kicker": "职场心理盾牌 • 难缠同事“职业灰岩(Grey Rock)”话术",
    "chip1": "5大钓鱼陷阱",
    "chip2": "防卷入话术",
    "step1Badge": "第 1 步 • 评估同事摩擦让你内耗的程度（1 = 无动于衷，5 = 被挑起）",
    "step1Title": "办公室的是非与难缠互动通常是怎么把你拖入无谓消耗的？",
    "step1Sub": "全部评估与应对对象仅留在本地浏览器，绝不外流任何职场信息。",
    "inputLabel": "选填：我决定以后只用“极简中性短句”挡回去的1个固定挑衅或八卦话题（100%本地）：",
    "ctaBtn": "生成我的职业灰岩防护脚本",
    "resultBadge": "第 2 步 • 你的职场不沾是非“灰岩”应对指南",
    "noteTitle": "今后严格中立简答的触发话题",
    "meterLabel": "情绪盾牌稳固度",
    "scriptTitle": "礼貌、克制、零情绪把柄的专业体面回应",
    "stepsTitle": "瞬间抽干办公室戏剧化内耗燃料的3条灰岩原则",
    "stickyTitle": "想看看人际冲突平时如何悄悄触发你的情感应激模式吗？",
    "stickySub": "体验免费2分钟依恋类型测评",
    "stickyBtn": "依恋测评 →"
  },
  "ja": {
    "title": "苦手な同僚・職場ゴシップ遮断「グレイロック」台本メーカー | DopaBrain",
    "heroTitle": "苦手な同僚＆職場ゴシップ対策グレイロック台本",
    "heroLead": "皮肉や面倒な政治に巻き込まれそうになっていませんか？5つの「感情エサ」パターンをローカルで診断し、相手が興ざめするほど礼儀正しく淡白なBIFF返信を用意します。",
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
    "metaDesc": "嫌味・手柄の横取り・終わらない愚痴大会に心を削られていませんか？5つの感情釣り針パターンをローカル点検し、丁寧かつ退屈で付け入る隙のない返し方を用意します。",
    "kicker": "職場の感情防衛 • プロのグレイロック（無反応石）会話術",
    "chip1": "5つの挑発罠",
    "chip2": "無害・丁寧スクリプト",
    "step1Badge": "STEP 1 • 職場の対人摩擦で消耗する度合いを評価（1 = 平気、5 = 揺さぶられる）",
    "step1Title": "職場の人間関係トラブルで、何が一番余計なストレスを生んでいますか？",
    "step1Sub": "回答や対策メモはブラウザ内だけに保存され、外部に送信されません。",
    "inputLabel": "任意：これから短く事務的に流すと決めた定番の嫌味・噂話テーマ1つ（100% ローカル）：",
    "ctaBtn": "プロ用グレイロック台本を作る",
    "resultBadge": "STEP 2 • 品位を守りつつ巻き込まれない職場プレイブック",
    "noteTitle": "無感情・事務的に流す対象テーマ",
    "meterLabel": "感情シールド堅牢度",
    "scriptTitle": "礼儀正しく、淡白で、付け入る隙のない実務フレーズ",
    "stepsTitle": "職場のドラマから燃料（反応）を断つ3つの原則",
    "stickyTitle": "対人摩擦で自分の愛着・ストレス反応がどう動くかも見てみますか？",
    "stickySub": "無料の2分愛着スタイル診断へ",
    "stickyBtn": "愛着診断 →"
  },
  "es": {
    "title": "Guiones Profesionales de Piedra Gris Para Colegas Difíciles | DopaBrain",
    "metaDesc": "¿Lidiando con puyas pasivo-agresivas, robo de crédito o drama en la oficina? Audita 5 anzuelos en local y copia respuestas aburridas, corteses y a prueba de drama.",
    "kicker": "LÍMITES LABORALES • GUIONES PROFESIONALES PIEDRA GRIS",
    "heroTitle": "Guiones Profesionales de Piedra Gris Para Colegas Difíciles",
    "heroLead": "¿Cansado de comentarios pasivo-agresivos o chismes de oficina que te drenan el foco? Evalúa 5 anzuelos de drama en local y copia líneas corteses e inmunes.",
    "chip1": "5 Anzuelos de Drama",
    "chip2": "Guiones Corteses",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA QUÉ CONDUCTAS DE COLEGAS TE ENGANCHAN (1 = INMUNE, 5 = ENGANCHADO)",
    "step1Title": "¿Cómo te arrastra el drama laboral hacia estrés innecesario?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Un tema o provocación frecuente al que responderé breve y neutro (100% local):",
    "ctaBtn": "Crear Mis Guiones de Piedra Gris",
    "resultBadge": "PASO 2 • TU MANUAL SERENO DE PIEDRA GRIS PROFESIONAL",
    "noteTitle": "Mi Objetivo de Respuesta Neutra",
    "meterLabel": "Blindaje Emocional Laboral",
    "scriptTitle": "Frases Corteses, Breves e Imposibles de Provocar",
    "stepsTitle": "3 Reglas de Piedra Gris que Matan el Drama de Oficina",
    "stickyTitle": "¿Notas cómo el conflicto relacional activa tu estrés?",
    "stickySub": "Haz gratis el Check de Estilo de Apego en 2 Min",
    "stickyBtn": "Test de Apego →",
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
    "title": "Roteiros Profissionais de Pedra Cinza Para Colega Difícil | DopaBrain",
    "metaDesc": "Lidando com alfinetadas passivo-agressivas, roubo de crédito ou intrigas no trabalho? Audite 5 iscas localmente e copie respostas educadas, entediantes e à prova de drama.",
    "kicker": "LIMITES NO TRABALHO • ROTEIROS PEDRA CINZA",
    "heroTitle": "Roteiros Profissionais de Pedra Cinza Para Colega Difícil",
    "heroLead": "Cansado de indiretas ou fofoca no escritório drenando seu foco? Mapeie 5 iscas emocionais no navegador e use falas neutras e impecáveis.",
    "chip1": "5 Iscas de Conflito",
    "chip2": "Falas Imunes a Drama",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VEJA QUAIS PADRÕES DE COLEGAS FISGAM VOCÊ (1 = IMUNE, 5 = FISGADO)",
    "step1Title": "Como o drama no trabalho puxa você para estresse desnecessário?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Uma isca ou assunto recorrente ao qual responderei breve e neutro (100% local):",
    "ctaBtn": "Montar Meus Roteiros de Pedra Cinza",
    "resultBadge": "PASSO 2 • SEU GUIA CALMO DE PEDRA CINZA PROFISSIONAL",
    "noteTitle": "Meu Alvo de Resposta Neutra",
    "meterLabel": "Escudo Emocional no Trabalho",
    "scriptTitle": "Falas Educadas, Curtas e Impossíveis de Provocar",
    "stepsTitle": "3 Regras de Pedra Cinza que Secam o Drama no Escritório",
    "stickyTitle": "Percebe como conflito relacional dispara sua resposta de estresse?",
    "stickySub": "Faça grátis o Check de Estilo de Apego em 2 Min",
    "stickyBtn": "Teste de Apego →",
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
    "title": "Schwierige Kollegen & Office-Drama: Grey-Rock-Skripte | DopaBrain",
    "heroTitle": "Schwierige Kollegen: Professioneller Grey-Rock-Generator",
    "heroLead": "Passive Spitzen oder Büro-Politik rauben dir Fokus? Analysiere 5 emotionale Köder lokal und kontere mit makellos höflichen, sachlichen BIFF-Sätzen ohne Angriffsfläche.",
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
    "metaDesc": "Ständige Spitzen, Lorbeeren-Klau oder zermürbender Flurfunk? Prüfe 5 Provokations-Fallen lokal und kopiere höfliche, sachlich-langweilige Profi-Antworten.",
    "kicker": "JOB-GRENZEN • GREY-ROCK-KOMMUNIKATION",
    "chip1": "5 Köder-Fallen",
    "chip2": "Drama-freie Skripte",
    "step1Badge": "SCHRITT 1 • REAKTIONSDRUCK PRÜFEN (1 = IMMUN, 5 = ANGEHAKT)",
    "step1Title": "Wie ziehen dich Reibereien im Büro in unnötigen Stress hinein?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein wiederkehrender Köder, den ich künftig neutral kurz abblocke (100 % lokal):",
    "ctaBtn": "Meine Grey-Rock-Skripte bauen",
    "resultBadge": "SCHRITT 2 • DEIN RUHIGES GREY-ROCK-PLAYBOOK",
    "noteTitle": "Mein neutral abzublockendes Thema",
    "meterLabel": "Emotionaler Schutzschild",
    "scriptTitle": "Höfliche, sachliche Sätze ohne emotionale Angriffsfläche",
    "stepsTitle": "3 Profi-Regeln, die Büro-Drama sofort austrocknen",
    "stickyTitle": "Willst du sehen, wie Beziehungskonflikte deinen Stress triggern?",
    "stickySub": "Kostenlosen 2-Min-Bindungstest machen",
    "stickyBtn": "Bindungstest →"
  },
  "fr": {
    "title": "Collègue Toxique & Ragots : Scripts Grey-Rock Pro | DopaBrain",
    "heroTitle": "Générateur de Scripts Grey-Rock au Travail",
    "heroLead": "Les piques subtiles et potins vous pompent de l’énergie ? Repérez 5 pièges relationnels en local et répondez de façon impeccablement polie, brève et neutre.",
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
    "metaDesc": "Remarques passives-agressives, récupération de crédit ou drames de bureau ? Auditez 5 hameçons émotionnels en local et copiez des réponses polies mais inattaquables.",
    "kicker": "PROTECTION AU TRAVAIL • MÉTHODE GREY-ROCK PRO",
    "chip1": "5 pièges à réaction",
    "chip2": "Scripts anti-drame",
    "step1Badge": "ÉTAPE 1 • ÉVALUER L’IMPACT DES FRICTIONS (1 = IMPERTURBABLE, 5 = HAPPÉ)",
    "step1Title": "Comment les tensions relationnelles au bureau vous absorbent-elles ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Un sujet piège récurrent auquel je répondrai brièvement et neutrement (100 % local) :",
    "ctaBtn": "Créer mes scripts Grey-Rock",
    "resultBadge": "ÉTAPE 2 • VOTRE GUIDE GREY-ROCK PROFESSIONNEL",
    "noteTitle": "Sujet ciblé en réponse neutre",
    "meterLabel": "Solidité du bouclier émotionnel",
    "scriptTitle": "Réponses polies, factuelles et sans prise émotionnelle",
    "stepsTitle": "3 règles Grey-Rock qui coupent court aux drames de bureau",
    "stickyTitle": "Observer comment votre style d’attachement réagit aux conflits ?",
    "stickySub": "Faire le test gratuit Attachement en 2 min",
    "stickyBtn": "Test Attachement →"
  },
  "ru": {
    "title": "Профессиональные скрипты «Серого камня» для трудных коллег | DopaBrain",
    "heroTitle": "Профессиональные скрипты «Серого камня» для трудных коллег",
    "heroLead": "Остановите офисную драму вежливыми, короткими и деловыми ответами BIFF.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "मुश्किल सहकर्मी के लिए प्रोफेशनल ग्रे-रॉक स्क्रिप्ट | DopaBrain",
    "heroTitle": "मुश्किल सहकर्मी के लिए प्रोफेशनल ग्रे-रॉक स्क्रिप्ट",
    "heroLead": "ऑफिस ड्रामा और तानों को विनम्र, संक्षिप्त और तथ्य-आधारित जवाबों से शांत करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Skrip Grey Rock Profesional untuk Rekan Kerja Sulit | DopaBrain",
    "heroTitle": "Skrip Grey Rock Profesional untuk Rekan Kerja Sulit",
    "heroLead": "Hentikan drama kantor dan sindiran halus dengan jawaban singkat, sopan, dan faktual.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Zor İş Arkadaşı için Profesyonel Gri Kaya (Grey Rock) Metinleri | DopaBrain",
    "heroTitle": "Zor İş Arkadaşı için Profesyonel Gri Kaya (Grey Rock) Metinleri",
    "heroLead": "Ofis dramasını ve pasif-agresif iğnelemeleri nazik, kısa ve net yanıtlarla durdurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "over_explaining",
    "en": "JADE Over-Explaining — Justifying, Arguing, Defending, or Explaining every small choice",
    "ko": "과잉 해명(JADE) — 사소한 트집에도 길게 변명·설득·방어하느라 진이 빠짐",
    "zh": "陷入“JADE过度解释”陷阱——对着无端挑刺反复辩解、争论、自证与长篇说明",
    "ja": "JADE過剰説明——些細な言いがかりに必死に正当化・反論・弁解して消耗してしまう",
    "de": "JADE-Übererklären: sich bei jeder Stichelei endlos rechtfertigen, argumentieren, verteidigen",
    "fr": "Sur-justification (JADE) : argumenter et se défendre sans fin devant la moindre pique",
    "es": "Sobreexplicar (JADE) — Justificar, discutir, defender o explicar cada decisión menor",
    "pt": "Explicar Demais (JADE) — Justificar, discutir, defender ou explicar cada escolha simples"
  },
  {
    "id": "gossip_pull",
    "en": "Venting & Gossip Traps — Getting pulled into complaining sessions that backfire later",
    "ko": "가십·험담 덫 — 동조해 주려다 원치 않는 사내 정치와 뒷담화에 말려듦",
    "zh": "被拉入抱怨站队八卦局——本想礼貌附和几句，结果事后成了背后传话的背锅侠",
    "ja": "愚痴とゴシップの罠——愛想で相槌を打ったら後で社内政治の巻き添えを食う",
    "de": "Läster-Sog: in Beschwerde-Runden rutschen, die einem später auf die Füße fallen",
    "fr": "Engrenage des potins : entrer dans des discussions négatives qui se retournent ensuite",
    "es": "Trampas de Desahogo y Chisme — Entrar a quejas de pasillo que luego se vuelven en contra",
    "pt": "Armadilha de Desabafo e Fofoca — Entrar em reclamações que depois voltam contra você"
  },
  {
    "id": "passive_aggressive_hook",
    "en": "Passive-Aggressive Hooks — Taking subtle jabs personally and stewing all afternoon",
    "ko": "수동공격 미끼 — 비꼬는 한마디를 종일 곱씹으며 업무 집중을 놓침",
    "zh": "中了阴阳怪气鱼钩——把一句暗讽记挂在心上郁闷整下午、工作全走神",
    "ja": "受動攻撃の釣り針——嫌味な一言を真に受けて午後ずっと引きずってしまう",
    "de": "Passiv-aggressive Köder: spitzen Satz persönlich nehmen und den ganzen Nachmittag grübeln",
    "fr": "Hameçon passif-agressif : rumines tout l’après-midi une remarque sournoise",
    "es": "Anzuelos Pasivo-Agresivos — Tomarte personal una puya sutil y rumiar toda la tarde",
    "pt": "Iscas Passivo-Agressivas — Levar alfinetadas sutis para o pessoal e ruminar a tarde inteira"
  },
  {
    "id": "verbal_only_promises",
    "en": "Undocumented Verbal Agreements — Relying on hallway chats that later get twisted",
    "ko": "구두 합의 함정 — 복도에서 말로만 맞춘 내용이 나중에 다르게 전달됨",
    "zh": "吃没留文字的口头亏——走廊里口头拍板的事情事后全被对方抵赖歪曲",
    "ja": "口頭合意の落とし穴——廊下や口頭だけで決めたことが後から都合よく歪められる",
    "de": "Undokumentierte Flur-Zusagen, die später verdreht oder bestritten werden",
    "fr": "Accords oraux de couloir ensuite déformés faute de trace écrite",
    "es": "Acuerdos Verbales Sin Registro — Confiar en charlas de pasillo que después tergiversan",
    "pt": "Combinados Só de Boca — Confiar em papos de corredor que depois mudam de versão"
  },
  {
    "id": "personal_oversharing",
    "en": "Sharing Personal Vulnerability — Giving sensitive personal details to an untrustworthy peer",
    "ko": "사생활 과다 공유 — 신뢰하기 어려운 동료에게 개인적인 고민까지 털어놓음",
    "zh": "对不值得信任的人交心——把自己的软肋或生活私事聊给了爱搬弄是非的同事",
    "ja": "個人情報の過剰開示——信頼できない同僚に自分の悩みや弱みまで話してしまう",
    "de": "Zu viel Privates teilen: vertrauliche Details an unzuverlässige Kollegen preisgeben",
    "fr": "Trop se confier : livrer ses vulnérabilités personnelles à un collègue peu fiable",
    "es": "Compartir Vulnerabilidad Personal — Dar detalles íntimos a un colega poco confiable",
    "pt": "Abrir Vulnerabilidade Pessoal — Entregar assuntos íntimos a um colega pouco confiável"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Drama Drain — Switch to BIFF (Brief, Informative, Friendly, Firm) & Written Recaps",
      "D": "High-conflict colleagues feed on emotional reactions, long justifications, and gossip. Professional Grey-Rocking stays impeccably polite yet as uninteresting as a smooth grey pebble—starving drama while protecting your reputation.",
      "S": "\"Thanks for flagging—I’ll stick to the agreed sprint plan and share the status doc in Slack at 3 PM. Let’s keep focus on deliverable #2.\"",
      "L": [
        "Drop JADE (never Justify, Argue, Defend, or Explain emotionally)—answer only factual work questions in 1–2 neutral sentences.",
        "Move messy verbal requests to email/Slack (\"Just recapping our alignment in writing so nothing slips!\").",
        "Keep small talk strictly boring (weather, coffee, calendar logistics)—zero personal vulnerability."
      ]
    },
    "ko": {
      "T": "감정 소모 높음 — BIFF(짧고·사실 중심·정중·단호) 응대와 텍스트 기록으로 즉시 전환하세요",
      "D": "갈등 유발형 동료는 상대의 감정 동요와 긴 해명에서 에너지를 얻습니다. 프로페셔널 그레이 락은 예의는 완벽히 지키되 조약돌처럼 건조하고 사실 중심으로만 답해 드라마의 연료를 차단합니다.",
      "S": "\"말씀 감사합니다. 합의된 일정대로 진행해서 오후 3시에 공유 문서에 업데이트해 두겠습니다. 그럼 2번 안건부터 마무리할게요.\"",
      "L": [
        "감정적 해명·설득(JADE)을 멈추고 업무 사실 질문에만 1~2문장으로 건조하고 정중하게 답하세요.",
        "모호한 구두 요청은 반드시 \"누락 방지용 정리\" 명목으로 메일·슬랙에 짧게 남기세요.",
        "잡담은 날씨·일정 같은 지루한 주제로만 유지하고 사적인 고민은 절대 공유하지 마세요."
      ]
    },
    "zh": {
      "T": "戏剧内耗高发——切换到BIFF短句原则(简练·真实·友善·坚定) + 书面纪要",
      "D": "高冲突同事最爱看你的情绪起伏、长篇自证和拉帮结派。“职业灰岩法”表面礼貌得体，内核却像一块不起眼的灰色鹅卵石——完全无趣可挑衅。",
      "S": "“谢谢提示——我会按原定冲刺排期推进，下午3点前把最新进展发在Slack文档里。我们继续聚焦2号交付物吧。”",
      "L": [
        "彻底戒掉JADE（绝不情绪化自证/争论/辩解）——只用1–2句冷静态事实回工作",
        "把所有模糊口头要求统统转进邮件/工作群（“写下来留个同步纪要免得遗漏啦！”）",
        "茶水间闲聊只停在天气、咖啡和日程表层——绝不暴露个人脆弱隐私"
      ]
    },
    "ja": {
      "T": "ドラマ消耗が高い状態——BIFF（簡潔・事実・丁寧・毅然）＋文書記録へ切替",
      "D": "トラブルメーカーは相手の感情反応や長い言い訳をエサにします。グレイロック法は非の打ち所なく丁寧でありながら「小石のように反応がつまらない」姿勢を保ちます。",
      "S": "「ご指摘ありがとうございます。予定通りの計画で進め、15時にSlackへ進捗を共有しますね。納品物2番に集中しましょう。」",
      "L": [
        "JADE（言い訳・反論・防衛・過剰説明）を手放し、事実の業務質問だけに1〜2文で返す",
        "口頭の曖昧な依頼はすぐ「漏れ防止のためテキストでも共有しますね！」と文章へ移す",
        "雑談は天気・コーヒー・予定の話題だけに留め、私生活の弱みは見せない"
      ]
    },
    "de": {
      "T": "Hoher Drama-Abfluss — Wechsel zu BIFF (Brief, Informative, Friendly, Firm) & Doku",
      "D": "Konfliktfreudige Kollegen leben von emotionalen Reaktionen und langen Rechtfertigungen. Professionelles Grey-Rocking bleibt makellos höflich und zugleich so reizlos wie ein grauer Kiesel.",
      "S": "„Danke für den Hinweis — ich halte mich an den vereinbarten Plan und teile den Status um 15 Uhr schriftlich. Lass uns auf Ergebnis #2 fokussieren.“",
      "L": [
        "JADE streichen (nie emotional rechtfertigen oder streiten) — nur sachlich in 1–2 Sätzen antworten",
        "Unklare Flur-Absprachen direkt per Mail/Chat festhalten („Kurz schriftlich zur Sicherheit!“)",
        "Smalltalk strikt banal halten (Wetter, Kaffee, Termine) — null Privates öffnen"
      ]
    },
    "fr": {
      "T": "Forte usure relationnelle — Passez au BIFF (Bref, Factuel, Cordial, Ferme) & à l’écrit",
      "D": "Les collègues conflictuels se nourrissent de vos réactions vives et longues justifications. Le Grey-Rock pro reste impeccablement poli mais aussi terne qu’un galet gris sans prise.",
      "S": "« Merci pour le rappel — je reste sur le plan convenu et je poste l’avancement écrit à 15h. Gardons le cap sur le livrable #2. »",
      "L": [
        "Bannir JADE (jamais de justification émotionnelle ou débat) : répondre factuellement en 1–2 phrases",
        "Basculer à l’écrit toute demande orale floue (« Petit mémo écrit pour ne rien oublier ! »)",
        "Garder le small-talk banal (météo, café, agenda) sans jamais livrer de vulnérabilité perso"
      ]
    },
    "es": {
      "T": "Desgaste Alto de Drama — Pasa a BIFF (Breve, Informativo, Amable, Firme) y Actas Escritas",
      "D": "Quienes generan alto conflicto se alimentan de reacciones emocionales, justificaciones largas y chismes. La Piedra Gris profesional se mantiene impecablemente amable y tan aburrida como un canto rodado, protegiendo tu paz y reputación.",
      "S": "\"Gracias por avisar: me mantendré en el plan acordado del sprint y subo el documento de avance a Slack a las 15:00. Sigamos enfocados en el entregable #2.\"",
      "L": [
        "Suelta JADE (nunca Justifiques, Discutas, Defiendas ni Expliques de más): responde datos laborales en 1–2 frases neutras.",
        "Pasa pedidos verbales confusos a texto (\"¡Dejo por escrito nuestro acuerdo para que no se pierda ningún detalle!\").",
        "Mantén la charla informal aburrida (clima, café, agenda): cero información personal vulnerable."
      ]
    },
    "pt": {
      "T": "Dreno Alto de Intriga — Use BIFF (Breve, Informativo, Cordial, Firme) e Resumos Escritos",
      "D": "Pessoas de alto conflito se alimentam de reação emocional, justificativas longas e fofoca. A Pedra Cinza profissional segue educadíssima e tão sem graça quanto uma pedra lisa — secando o drama e protegendo sua imagem.",
      "S": "\"Obrigado por sinalizar — vou seguir o plano combinado da sprint e coloco o status no Slack às 15h. Vamos manter foco na entrega #2.\"",
      "L": [
        "Corte JADE (nunca Justifique, Discuta, Defenda ou Explique com emoção) — responda fatos de trabalho em 1–2 frases neutras.",
        "Leve pedidos verbais confusos para e-mail ou Slack (\"Registrando nosso alinhamento por escrito para nada escapar!\").",
        "Mantenha papo leve estritamente entediante (clima, café, agenda) — zero exposição pessoal."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mostly Shielded — Tighten Written Follow-Ups & Shorten Replies",
      "D": "Your instincts are solid; keeping replies under 2 sentences prevents hook-ins.",
      "S": "\"Polite tone, short facts, zero emotional fuel.\"",
      "L": [
        "Wait 10 minutes before replying to snarky messages.",
        "Redirect gossip smoothly (\"Sounds tricky—I’ve gotta jump into this report!\").",
        "Save venting for trusted friends outside work."
      ]
    },
    "ko": {
      "T": "어느 정도 방어 중 — 답변 길이만 절반으로 줄이고 기록 습관을 더하세요",
      "D": "감정 거리 조절이 꽤 좋습니다. 답변을 2문장 이내로만 유지하면 훨씬 편해집니다.",
      "S": "\"말투는 정중하게, 내용은 사실만 짧게, 감정 연료는 제로로.\"",
      "L": [
        "날 선 메시지에는 10분 숨 고른 뒤 건조하게 답하세요.",
        "가십이 시작되면 \"아, 저 지금 마감 건이 있어서 먼저 들어가 볼게요\"로 자연스럽게 빠지세요.",
        "속풀이는 직장 밖 신뢰하는 지인과만 나누세요."
      ]
    },
    "zh": {
      "T": "防护较好——收紧书面跟进，压短回复字数",
      "D": "你的边界直觉不错；只要把回复控制在2句以内，就没人勾得住你的情绪。",
      "S": "“语气温和，只陈述简短事实，绝不添一把情绪干柴。”",
      "L": [
        "看到阴阳怪气的消息先放凉10分钟再回复",
        "遇到八卦拉扯自然转身滑走（“听起来挺棘手——抱歉我这会儿得先去赶那份报告啦！”）",
        "想吐槽委屈时留到下班找职场圈外的真朋友倾诉"
      ]
    },
    "ja": {
      "T": "概ね防御できている——返信を2文以内・記録徹底で完全無力化",
      "D": "直感はしっかり働いています。返信を2文以内に抑えるだけで相手にエサを与えません。",
      "S": "「丁寧なトーン、短い事実、感情の燃料はゼロ。」",
      "L": [
        "トゲのあるチャットを見てもすぐ返さず10分置いてから返信する",
        "噂話には滑らかに抜ける（「大変そうですね、すみません今ちょうど締切の資料が！」）",
        "愚痴は職場の外にいる信頼できる友人だけに話す"
      ]
    },
    "de": {
      "T": "Gut abgeschirmt — schriftliche Recaps schärfen & Antworten kürzen",
      "D": "Dein Gespür stimmt; unter 2 Sätzen pro Antwort findet kein Haken mehr Halt.",
      "S": "„Höflicher Ton, knappe Fakten, null emotionaler Treibstoff.“",
      "L": [
        "Auf spitzige Nachrichten erst nach 10 Minuten Pause reagieren",
        "Lästerei geschmeidig umlenken („Klingt knifflig — ich muss fix an den Bericht!“)",
        "Dampf ablassen nur bei vertrauten Freunden außerhalb der Firma"
      ]
    },
    "fr": {
      "T": "Bonne protection — Verrouillez l’écrit et raccourcissez vos réponses",
      "D": "Vos réflexes sont justes ; rester sous 2 phrases coupe court à toute tentative d’hameçon.",
      "S": "« Ton poli, faits brefs, zéro carburant émotionnel. »",
      "L": [
        "Laisser passer 10 min avant de répondre à tout message piquant",
        "Couper les ragots avec tact (« Pas simple — excuse-moi, je file boucler ce dossier ! »)",
        "Garder vos confidences pour vos proches hors travail"
      ]
    },
    "es": {
      "T": "Mayormente Protegido — Ajusta Seguimientos Escritos y Acorta Respuestas",
      "D": "Tu instinto es bueno; mantener respuestas bajo 2 líneas impide que enganchen drama.",
      "S": "\"Tono amable, hechos cortos y cero combustible emocional.\"",
      "L": [
        "Espera 10 minutos antes de contestar mensajes con tono ácido.",
        "Redirige chismes suave (\"Suena complejo — ¡justo entro a cerrar este informe!\").",
        "Guarda el desahogo real solo para amigos de confianza fuera del trabajo."
      ]
    },
    "pt": {
      "T": "Bem Protegido — Aperte Registros Escritos e Encurte Respostas",
      "D": "Seus reflexos são bons; manter respostas abaixo de 2 frases evita ser fisgado.",
      "S": "\"Tom cordial, fatos curtos e zero combustível emocional.\"",
      "L": [
        "Espere 10 minutos antes de responder mensagens provocativas.",
        "Desvie fofoca com leveza (\"Parece complexo — preciso correr para fechar este relatório!\").",
        "Deixe desabafos só para amigos de confiança fora do trabalho."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Unshakeable Professional Calm — Clean Workplace Boundaries",
      "D": "You keep interactions courteous, factual, and drama-free.",
      "S": "\"My peace at work is not up for negotiation.\"",
      "L": [
        "Keep documenting key handoffs cleanly.",
        "Invest energy in supportive allies.",
        "Leave office politics at the door at 6 PM."
      ]
    },
    "ko": {
      "T": "흔들리지 않는 프로 평정심 — 건강한 직장 경계를 지키고 있습니다",
      "D": "예의와 사실 중심 소통으로 불필요한 사내 소모전을 완벽히 피하고 있습니다.",
      "S": "\"직장에서의 내 평정심은 타인의 기분에 휘둘리지 않는다.\"",
      "L": [
        "핵심 인수인계 기록 습관을 이어 가세요.",
        "건강하고 신뢰할 수 있는 동료들에게 에너지를 쓰세요.",
        "퇴근과 함께 사내 정치는 문 밖에 두고 나오세요."
      ]
    },
    "zh": {
      "T": "稳如泰山的职场定力——干净清爽的人际边界",
      "D": "你总能让所有互动停留在礼貌、事实、无抓马的高职业度轨道上。",
      "S": "“我在上班时间的心灵平静，不容许拿去与人无意义交易。”",
      "L": [
        "保持关键交付跨团队节点留痕写清的职业素养",
        "把温暖能量倾注给真正靠谱共事的同盟队友",
        "每天准点把职场政治全留在公司门里，轻装回家"
      ]
    },
    "ja": {
      "T": "揺るがない職場の平穏——プロとして見事な境界線",
      "D": "やり取りを常に礼儀正しく事実ベースに保てており、無駄なドラマを寄せ付けません。",
      "S": "「仕事中の心の平穏は、誰のドラマにも譲り渡さない。」",
      "L": [
        "重要な引き継ぎや合意事項の明確な記録をそのまま続ける",
        "協力的で信頼できる仲間との時間へエネルギーを注ぐ",
        "18時には職場の人間関係をオフィスのドアの内側に置いて帰る"
      ]
    },
    "de": {
      "T": "Unerschütterliche Berufsruhe — saubere Grenzen gewahrt",
      "D": "Deine Kommunikation bleibt sachlich, freundlich und vollständig frei von unnötigem Drama.",
      "S": "„Mein innerer Frieden im Job steht nicht zur Verhandlung.“",
      "L": [
        "Wichtige Übergaben weiterhin sauber dokumentieren",
        "Energie in unterstützende Verbündete investieren",
        "Büropolitik abends konsequent an der Tür abstreifen"
      ]
    },
    "fr": {
      "T": "Sérénité professionnelle solide — limites nettes",
      "D": "Vos échanges restent courtois, factuels et parfaitement préservés des intrigues.",
      "S": "« Ma paix d’esprit au travail n’est pas négociable. »",
      "L": [
        "Continuer à documenter clairement vos passations clés",
        "Investir votre énergie auprès de collègues fiables et positifs",
        "Laisser la politique de bureau derrière la porte à la fin de la journée"
      ]
    },
    "es": {
      "T": "Calma Profesional Firme — Límites Laborales Limpios",
      "D": "Mantienes un trato cortés, factual y libre de enredos.",
      "S": "\"Mi paz en el trabajo no es negociable.\"",
      "L": [
        "Sigue documentando entregas clave con claridad.",
        "Invierte energía en aliados colaboradores.",
        "Deja la política de oficina en la puerta a las 18:00."
      ]
    },
    "pt": {
      "T": "Calma Profissional Inabalável — Limites Limpos no Trabalho",
      "D": "Você mantém interações cordiais, objetivas e livres de intrigas.",
      "S": "\"Minha paz no trabalho não entra em negociação.\"",
      "L": [
        "Continue registrando entregas-chave com clareza.",
        "Invista energia em aliados cooperativos.",
        "Deixe política de escritório na porta às 18h."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_coworker_grey_rock_v1";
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
      window.gtag('event', "coworker_grey_rock_complete", {
        tool_slug: "toxic-coworker-grey-rock-script",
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
      var shareUrl = "https://dopabrain.com/portal/tools/toxic-coworker-grey-rock-script.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "toxic-coworker-grey-rock-script",
        filename: "dopabrain-toxic-coworker-grey-rock-script-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#64748b",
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
