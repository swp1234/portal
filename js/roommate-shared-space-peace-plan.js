/* Roommate & Shared-Space Calm Agreement Builder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Roommate & Shared-Space Calm Agreement Builder | DopaBrain",
    "metaDesc": "Silently fuming over piled-up dishes, late-night noise, or unannounced guests? Audit 5 shared-living friction points locally and draft a friendly, zero-passive-aggressive house reset text.",
    "kicker": "SHARED LIVING • ROOMMATE & HOUSEHOLD CALM AGREEMENT BUILDER",
    "heroTitle": "Roommate & Shared-Space Calm Agreement Builder",
    "heroLead": "Silently fuming over piled-up dishes, late-night noise, or unannounced guests? Audit 5 shared-living friction points locally and draft a friendly, zero-passive-aggressive house reset text.",
    "chip1": "5 Shared Friction Points",
    "chip2": "Zero-Snark House Text",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR SHARED-SPACE FRICTION SIGNALS (1 = PEACEFUL, 5 = TENSE)",
    "step1Title": "Which unspoken household norm is creating tension?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The ONE specific, observable house request I want to align on kindly (100% local):",
    "ctaBtn": "Build My Calm Roommate Reset Script",
    "resultBadge": "STEP 2 • YOUR ZERO-DRAMA SHARED-SPACE AGREEMENT",
    "noteTitle": "My Clear House Request",
    "meterLabel": "Home Peace Score",
    "scriptTitle": "Friendly \"House Systems Check\" Text (No Passive-Aggressive Notes)",
    "stepsTitle": "3 Shared-Living Habits That Prevent Silent Resentment",
    "stickyTitle": "See how you naturally handle closeness, space, and everyday friction.",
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
    "title": "룸메이트·동거인 감정 상하지 않는 4대 생활 규칙 & 대화 키트 | DopaBrain",
    "metaDesc": "쌓인 설거지·심야 소음·사전 연락 없는 손님 때문에 속으로만 화가 쌓이고 있나요? 5가지 공동 주거 마찰 지점을 점검하고 감정 상하지 않는 깔끔한 생활 합의 멘트를 준비하세요.",
    "kicker": "공동 주거 평화 · 룸메이트·하우스메이트 갈등 없는 4대 생활 합의 키트",
    "heroTitle": "룸메이트·동거인 감정 상하지 않는 4대 생활 규칙 & 대화 키트",
    "heroLead": "쌓인 설거지·심야 소음·사전 연락 없는 손님 때문에 속으로만 화가 쌓이고 있나요? 5가지 공동 주거 마찰 지점을 점검하고 감정 상하지 않는 깔끔한 생활 합의 멘트를 준비하세요.",
    "chip1": "5가지 생활 마찰",
    "chip2": "부드러운 합의 문자",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 공동 주거 마찰·눈치 스트레스 점검 (1 = 평온, 5 = 팽팽함)",
    "step1Title": "말로 정해 두지 않아 가장 크게 불편함이 쌓이는 영역은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 감정 없이 구체적으로 맞추고 싶은 생활 규칙 1가지 (100% 로컬):",
    "ctaBtn": "내 부드러운 룸메이트 합의 스크립트 보기",
    "resultBadge": "2단계 • 어색함 없이 평화를 지키는 생활 합의 프로토콜",
    "noteTitle": "구체적으로 맞출 생활 규칙 1가지",
    "meterLabel": "공동 주거 평화 지수",
    "scriptTitle": "비난 없이 산뜻하게 꺼내는 \"생활 규칙 점검\" 1줄 문자",
    "stepsTitle": "집 안 냉전을 예방하는 3가지 공동 주거 원칙",
    "stickyTitle": "가까운 공간에서 갈등과 경계를 다루는 내 관계 성향을 살펴볼까요?",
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
    "title": "合租室友与公共空间和平公约生成器 | DopaBrain",
    "heroTitle": "合租室友与公共空间和平公约生成器",
    "heroLead": "水槽堆碗、深夜喧哗或突然带陌生人回家让你憋一肚子火？在本地定位5大隐形室友摩擦，写出友好直接、毫无冷战刺儿的房屋对齐短信。",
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
    "metaDesc": "对着满池子脏碗、深夜噪音或不打招呼带来的陌生访客默默上火？在本地排查5大合租摩擦，起草一条友好、零阴阳怪气的室友沟通短信。",
    "kicker": "合租共处 • 室友与公共空间和平公约工具",
    "chip1": "5大合租摩擦",
    "chip2": "零阴阳短信",
    "step1Badge": "第 1 步 • 评估合租空间里的隐形张力（1 = 清静自在，5 = 紧绷难熬）",
    "step1Title": "哪一条没挑明的生活习惯正在悄悄制造紧绷感？",
    "step1Sub": "所有评价和具体沟通项仅存在当前浏览器本地，绝无外传。",
    "inputLabel": "选填：我最希望彼此温和对齐的1条可观察具体规则（100%本地）：",
    "ctaBtn": "生成我的零冲突室友沟通话术",
    "resultBadge": "第 2 步 • 你的零暗战合租空间对齐公约",
    "noteTitle": "我的明确合租建议",
    "meterLabel": "居家清静舒适度",
    "scriptTitle": "友好「生活小校准」消息（告别冷战贴纸条）",
    "stepsTitle": "防止室友之间积怨成仇的3个合租好习惯",
    "stickyTitle": "看看你在亲近、空间边界与日常小摩擦里的天生应对方式。",
    "stickySub": "体验免费的2分钟依恋风格测评",
    "stickyBtn": "依恋测评 →"
  },
  "ja": {
    "title": "ルームシェア・同居空間の円満ルール作成プランナー | DopaBrain",
    "heroTitle": "ルームシェア・共有スペース円満ルール作成",
    "heroLead": "シンクの食器山積み、深夜の音漏れ、予告なしの来客に一人で溜め込んでいませんか？5つの摩擦点をローカル整理し、皮肉や嫌味ゼロでルールを揃えるメッセージを作成。",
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
    "metaDesc": "溜まった洗い物・深夜の物音・事前のない来客に無言でイライラしていませんか？5つの共有ストレスをローカル整理し、角の立たない相談LINEを作成。",
    "kicker": "共同生活 • ルームメイト＆共有スペース円満ルール",
    "chip1": "5つの共有摩擦",
    "chip2": "トゲなし相談文",
    "step1Badge": "STEP 1 • 共有空間でのストレス度を確認（1 = 快適、5 = 緊張感あり）",
    "step1Title": "言葉にしていない生活ルールのズレが緊張を生んでいるのはどこですか？",
    "step1Sub": "回答内容はすべてローカル処理され、外部へ送信されることはありません。",
    "inputLabel": "任意：優しくすり合わせたい具体的なハウスルール1つ（100%ローカル）：",
    "ctaBtn": "穏やかなルームメイト相談文を作る",
    "resultBadge": "STEP 2 • ギスギスゼロの共同生活合意プロトコル",
    "noteTitle": "相談したい明確な要望",
    "meterLabel": "おうち平穏スコア",
    "scriptTitle": "そのまま送れる「おうちシステム確認」メッセージ",
    "stepsTitle": "無言の不満蓄積を防ぐ共同生活の3つの知恵",
    "stickyTitle": "距離感や日常の小さなすれ違いへの向き合い方を探ってみませんか？",
    "stickySub": "無料の2分愛着スタイル診断へ",
    "stickyBtn": "愛着診断 →"
  },
  "es": {
    "title": "Constructor de Acuerdos de Convivencia con Roommates | DopaBrain",
    "metaDesc": "¿Molesto en silencio por platos sucios, ruido nocturno o visitas sin aviso? Audita 5 fricciones del hogar en local y redacta un mensaje amable sin notas pasivo-agresivas.",
    "kicker": "CONVIVENCIA • ACUERDOS DE PAZ EN PISO COMPARTIDO",
    "heroTitle": "Constructor de Acuerdos y Calma con Roommates en Casa",
    "heroLead": "¿Fregadero lleno, ruido tras medianoche o visitas sorpresa tensan tu piso? Evalúa 5 puntos de fricción en local y arma un mensaje cordial sin reproches.",
    "chip1": "5 Fricciones de Piso",
    "chip2": "Texto Sin Indirectas",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA FRICCIONES DE ESPACIO COMPARTIDO (1 = EN PAZ, 5 = TENSO)",
    "step1Title": "¿Qué norma no dicha del hogar está generando tensión?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: La ÚNICA petición concreta y observable que quiero acordar con tacto (100% local):",
    "ctaBtn": "Crear Mi Guion Amable de Convivencia",
    "resultBadge": "PASO 2 • TU ACUERDO DE CONVIVENCIA SIN DRAMA",
    "noteTitle": "Mi Petición Clara de Casa",
    "meterLabel": "Índice de Paz en el Hogar",
    "scriptTitle": "Mensaje Amable de \"Ajuste de Sistema del Piso\"",
    "stepsTitle": "3 Hábitos Compartidos que Evitan Resentimiento Silencioso",
    "stickyTitle": "Mira cómo manejas de forma natural cercanía, espacio y roces cotidianos.",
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
    "title": "Construtor de Acordos de Paz com Colegas de Quarto | DopaBrain",
    "metaDesc": "Fervendo em silêncio por louça empilhada, barulho tarde ou visitas sem aviso? Audite 5 atritos de moradia localmente e escreva uma mensagem leve sem alfinetadas.",
    "kicker": "MORADIA COMPARTILHADA • ACORDO DE PAZ NA CASA",
    "heroTitle": "Construtor de Acordos de Paz com Colegas de Casa",
    "heroLead": "Pia cheia, barulho tarde ou visitas surpresa criando clima pesado? Mapeie 5 pontos de atrito no navegador e monte uma mensagem cordial e objetiva.",
    "chip1": "5 Atritos da Casa",
    "chip2": "Texto Sem Indireta",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE ATRITOS DO ESPAÇO COMUM (1 = TRANQUILO, 5 = TENSO)",
    "step1Title": "Qual regra não dita da casa está criando tensão agora?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: O ÚNICO pedido concreto e observável que quero alinhar com calma (100% local):",
    "ctaBtn": "Montar Meu Roteiro Calmo da Casa",
    "resultBadge": "PASSO 2 • SEU ACORDO DE CONVIVÊNCIA SEM DRAMA",
    "noteTitle": "Meu Pedido Claro para a Casa",
    "meterLabel": "Índice de Paz no Lar",
    "scriptTitle": "Mensagem Amigável de \"Check dos Combinados da Casa\"",
    "stepsTitle": "3 Hábitos de Convivência que Evitam Ressentimento Silencioso",
    "stickyTitle": "Veja como você lida naturalmente com proximidade, espaço e atritos.",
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
    "title": "WG- & Mitbewohner-Friedensplan ohne Sticheleien | DopaBrain",
    "heroTitle": "WG- & Mitbewohner-Regeln freundlich neu abstimmen",
    "heroLead": "Geschirrberge, Lärm nach Mitternacht oder überraschende Gäste im Flur? Prüfe 5 WG-Konflikte lokal und sende eine freundliche Systems-Check-Nachricht ohne Spitzen.",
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
    "metaDesc": "Leiser Ärger über Spülberge, späte Lautstärke oder unangekündigte Gäste? Analysiere 5 WG-Reibungspunkte lokal und schreibe eine lockere Haus-Reset-Nachricht.",
    "kicker": "ZUSAMMENLEBEN • WG- & MITBEWOHNER-FRIEDENSPLAN",
    "chip1": "5 WG-Reibungen",
    "chip2": "Kein Zicken-Text",
    "step1Badge": "SCHRITT 1 • WG-SPANNUNG PRÜFEN (1 = ENTSPANNT, 5 = GEREIZT)",
    "step1Title": "Welche unausgesprochene Alltagsregel sorgt gerade für Druck?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Der EINE konkrete, beobachtbare Punkt zum freundlichen Abgleich (100 % lokal):",
    "ctaBtn": "Mein ruhiges WG-Gespräch planen",
    "resultBadge": "SCHRITT 2 • DEINE DRAMAFREIE WG-VEREINBARUNG",
    "noteTitle": "Meine klare Haus-Bitte",
    "meterLabel": "Wohn-Friedens-Score",
    "scriptTitle": "Freundliche „WG-System-Check“-Nachricht (ohne Passiv-Aggression)",
    "stepsTitle": "3 Gewohnheiten, die stillen WG-Groll verhindern",
    "stickyTitle": "Sieh, wie du mit Nähe, Raum und Alltagsreibung umgehst.",
    "stickySub": "Starte den kostenlosen 2-Min-Bindungstest",
    "stickyBtn": "Bindungstest →"
  },
  "fr": {
    "title": "Colocation & Espace Partagé : Accord Calme Sans Piques | DopaBrain",
    "heroTitle": "Plan d’Entente Calme pour Colocation & Espace Partagé",
    "heroLead": "Vaisselle dans l’évier, bruit tardif ou inconnus au réveil dans la cuisine ? Auditez 5 frictions en local et rédigez un petit point maison zéro passif-agressif.",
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
    "metaDesc": "Agacé(e) en silence par la vaisselle qui traîne, le bruit tardif ou les invités surprise ? Auditez 5 frictions de colocation en local et rédigez un message amical.",
    "kicker": "VIE PARTAGÉE • PLAN D’ENTENTE EN COLOCATION",
    "chip1": "5 frictions courantes",
    "chip2": "Message sans piques",
    "step1Badge": "ÉTAPE 1 • MESURER LES TENSIONS DU LOGEMENT (1 = PAISIBLE, 5 = TENDU)",
    "step1Title": "Quelle règle tacite crée de la tension sous le même toit ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : L’UNIQUE demande concrète sur laquelle s’aligner gentiment (100 % local) :",
    "ctaBtn": "Rédiger mon message colocation serein",
    "resultBadge": "ÉTAPE 2 • VOTRE ACCORD DE COLOCATION ZÉRO DRAME",
    "noteTitle": "Ma demande claire pour la maison",
    "meterLabel": "Sérénité à la maison",
    "scriptTitle": "Petit mot amical « point organisation » (sans post-it cinglant)",
    "stepsTitle": "3 réflexes de colocation qui évitent la rancœur silencieuse",
    "stickyTitle": "Découvrez comment vous gérez proximité, espace et petites frictions.",
    "stickySub": "Faites le test d’attachement gratuit en 2 min",
    "stickyBtn": "Test attachement →"
  },
  "ru": {
    "title": "Конструктор мирных правил для соседей по квартире | DopaBrain",
    "heroTitle": "Конструктор мирных правил для соседей по квартире",
    "heroLead": "Договоритесь о посуде, тишине и гостях доброжелательно и без пассивной агрессии.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "रूममेट और शेयर्ड-स्पेस पीस एग्रीमेंट बिल्डर | DopaBrain",
    "heroTitle": "रूममेट और शेयर्ड-स्पेस पीस एग्रीमेंट बिल्डर",
    "heroLead": "बर्तन, शोर और मेहमानों के नियम बिना मनमुटाव के विनम्रता से तय करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pembuat Kesepakatan Damai Teman Sekamar (4 Aturan) | DopaBrain",
    "heroTitle": "Pembuat Kesepakatan Damai Teman Sekamar (4 Aturan)",
    "heroLead": "Atasi gesekan cucian, suara, dan tamu dengan pesan sopan tanpa sindiran.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Ev Arkadaşı ve Ortak Alan Barış Anlaşması Oluşturucu | DopaBrain",
    "heroTitle": "Ev Arkadaşı ve Ortak Alan Barış Anlaşması Oluşturucu",
    "heroLead": "Bulaşık, gürültü ve misafir konularını gerginlik olmadan nazikçe netleştirin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "silent_dish_seething",
    "en": "Silent Sink Seething — Doing someone else’s dishes angrily while saying \"it’s fine\"",
    "ko": "속으로 삭히는 설거지 — 화를 참으며 남의 설거지를 해 주고 겉으론 \"괜찮아\"라 함",
    "zh": "默默怒洗碗——嘴上说“没事啊”，边替别人洗满池碗边在心里冒火",
    "ja": "無言の皿洗い怒り — 「大丈夫」と言いつつ他人の皿を怒りながら洗う",
    "de": "Wütendes Abwaschen — „Alles gut“ sagen, während man fremdes Geschirr schrubbt",
    "fr": "Vaisselle rageuse — Laver les assiettes de l’autre en fulminant sous un « c’est pas grave »",
    "es": "Rabia Silenciosa en el Fregadero — Lavar platos ajenos enfadado diciendo \"no pasa nada\"",
    "pt": "Raiva Muda na Pia — Lavar louça dos outros com rancor dizendo \"tá tudo bem\""
  },
  {
    "id": "unspoken_quiet_hours",
    "en": "Vague Quiet Hours — Assuming everyone shares the same 11 PM sleep/noise standard",
    "ko": "모호한 정숙 시간 — 말하지 않아도 밤 11시엔 조용히 할 거라 막연히 기대함",
    "zh": "静音时段全凭默契——以为大家都默认晚上11点该放轻声音",
    "ja": "曖昧な静寂タイム — 全員が23時以降は静かにする常識を共有していると思い込む",
    "de": "Unklare Ruhezeiten — Annehmen, jeder habe denselben 23-Uhr-Ruhestandard",
    "fr": "Heures calmes tacites — Supposer que tout le monde partage la limite de 23 h",
    "es": "Horas de Silencio Vagas — Dar por hecho que todos comparten la norma de las 23:00",
    "pt": "Horário de Silêncio Vago — Presumir que todos seguem o padrão das 23h"
  },
  {
    "id": "surprise_guests",
    "en": "Unannounced Guests — Walking out in pajamas to unexpected strangers in the kitchen",
    "ko": "예고 없는 손님 — 편한 차림으로 나왔는데 거실에 모르는 손님이 있어 당황함",
    "zh": "不打招呼带人回——穿着睡衣走出房门突然在厨房撞见陌生人",
    "ja": "抜き打ち来客 — パジャマでキッチンに出たら見知らぬ人が居て固まる",
    "de": "Überraschungsgäste — Im Pyjama morgens plötzlich Fremde in der Küche antreffen",
    "fr": "Invités surprise — Tomber en pyjama sur des inconnus dans la cuisine",
    "es": "Visitas Sin Aviso — Salir en pijama y hallar desconocidos en la cocina",
    "pt": "Visitas Sem Aviso — Sair de pijama e encontrar desconhecidos na cozinha"
  },
  {
    "id": "passive_sticky_notes",
    "en": "Snarky Sticky Notes — Leaving sharp notes instead of a warm 2-minute face-to-face reset",
    "ko": "날 선 메모지 — 2분 부드러운 대화 대신 비꼬는 쪽지나 단톡 메시지로 감정이 상함",
    "zh": "阴阳怪气便利贴——留下一张冷冰冰的小纸条，而不肯用温和口吻聊2分钟",
    "ja": "トゲのある付箋 — 2分穏やかに話す代わりに嫌味っぽいメモを残す",
    "de": "Spitze Zettelchen — Scharfe Klebezettel schreiben statt kurz warm zu reden",
    "fr": "Post-it passifs-agressifs — Laisser des mots secs au lieu d’échanger 2 min aimablement",
    "es": "Notitas Ácidas — Dejar notas cortantes en vez de una charla amable de 2 minutos",
    "pt": "Bilhetes Ácidos — Deixar recados ríspidos em vez de 2 minutos de conversa leve"
  },
  {
    "id": "shared_supply_drift",
    "en": "Shared-Supply Drift — One person quietly buying all toilet paper, soap, and trash bags",
    "ko": "공용 생필품 불균형 — 휴지·세제·종량제 봉투를 매번 한 사람만 사게 됨",
    "zh": "公用耗材失衡——卫生纸、洗手液和垃圾袋总由同一个人默默全买单",
    "ja": "消耗品の片寄り — トイレットペーパーや洗剤をいつも同じ人が黙って補充",
    "de": "Vorrats-Schieflage — Immer dieselbe Person kauft still Klopapier, Seife & Beutel",
    "fr": "Dérive des achats communs — Toujours la même personne qui paie papier, savon et sacs",
    "es": "Gastos Comunes Desiguales — Una sola persona comprando siempre jabón, papel y bolsas",
    "pt": "Desvio nos Itens Comuns — Só uma pessoa comprando sempre papel, sabão e saco de lixo"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Home Tension — Run a 10-Min \"House Systems Reset\" Using Specific Behavior + Shared Benefit",
      "D": "Living peacefully with roommates rarely requires becoming best friends—it requires explicit, observable defaults (sink cutoff time, quiet hours, guest heads-up, shared bill split app) agreed calmly during daylight.",
      "S": "\"Hey [Name]! Really appreciate living together—could we do a quick 5-min house systems check this weekend (sink rhythm, quiet hours, shared supplies) so we’re both super comfortable?\"",
      "L": [
        "Critique the SYSTEM, never the person (\"Let’s set a 24-hour sink rule\" instead of \"You’re messy\").",
        "Lock 4 concrete defaults: 1) Kitchen/dishes window · 2) Weekday quiet hours · 3) Guest heads-up text · 4) Shared supplies split app.",
        "Bring up small annoyances within 48 hours while your voice is still warm and light."
      ]
    },
    "ko": {
      "T": "집 안 긴장 높음 — 성격을 탓하지 말고 \"구체적 행동 + 서로의 편안함\" 10분 생활 점검을 제안하세요",
      "D": "공동 주거의 평화는 절친이 되는 게 아니라 눈에 보이는 기본 기준(싱크대 마감 시간·정숙 시간·손님 사전 공유·공용 물품 정산)을 밝은 낮에 부드럽게 합의하는 데서 나옵니다.",
      "S": "\"[이름]님, 같이 지내면서 편하게 잘 맞추고 싶어서요! 이번 주말에 5분만 설거지·정숙 시간·공용 생필품 기준을 서로 편한 쪽으로 가볍게 정리해 볼까요?\"",
      "L": [
        "사람 성격이 아니라 \"시스템\"을 말하세요(\"너 지저분해\" 대신 \"우리 싱크대는 취침 전 비우기 규칙으로 해 볼까?\").",
        "4대 기본 기준만 명확히 맞추세요: ①주방/설거지 마감 ②평일 정숙 시간 ③손님 사전 톡 ④공용 물품 1/N 정산.",
        "작은 불편은 쌓여서 터지기 전 48시간 안에 목소리가 부드러울 때 가볍게 꺼내세요."
      ]
    },
    "zh": {
      "T": "居家张力偏高 — 趁白天用10分钟开个「系统校准会」，只谈具体机制与共同舒适度",
      "D": "室友相处舒心并不需要成为闺蜜，只需要把几条可执行的默认规则摆上桌面（水槽清空时限、安静时段、来客提前说、公用记账工具）。",
      "S": "“嗨 [名字]！跟你们一起住挺省心的~ 这周末方便的话我们花5分钟对齐一下公用小习惯（碗槽时间、晚上静音、日用品记账）好吗？咱们都住得更舒服！”",
      "L": [
        "对「机制」不针对「人」（说“我们定个24小时清水槽规则”，而不是“你太邋遢了”）。",
        "锁定4个明确默认值：1) 餐具清洗窗口 · 2) 工作日夜间静音点 · 3) 访客提前发消息 · 4) 公用耗材AA软件。",
        "小别扭趁语气还能笑得出来时在48小时内开口对齐。"
      ]
    },
    "ja": {
      "T": "ストレス高め — 日中に10分だけ「おうちシステム確認」で具体ルールを揃える",
      "D": "円満なルームシェアに親友同士である必要はありません。観察できる4つのデフォルト（皿の期限・静寂時間・来客連絡・日用品精算）を落ち着いて決めるだけで劇的に楽になります。",
      "S": "「〇〇お疲れさま！一緒に住めて助かってます。今週末5分だけ、お互いもっと快適になるようにシンクや静かな時間・消耗品の簡単なルールをすり合わせない？」",
      "L": [
        "「人」ではなく「仕組み」を改善提案する（「だらしない」ではなく「シンクは24時間以内ルールにしよう」）。",
        "4つの具体基準を固定：1) 洗い物の期限 · 2) 平日の静寂タイム · 3) 来客の事前一言 · 4) 共用品アプリ精算。",
        "小さなモヤっとは、まだ笑って穏やかに話せる48時間以内に軽く伝える。"
      ]
    },
    "de": {
      "T": "Hohe Spannung — 10-Min-„Haus-System-Check“ mit konkreten Regeln bei Tageslicht",
      "D": "Für entspanntes Wohnen braucht man keine beste Freundschaft, sondern klare beobachtbare Standards (Spüle, Ruhezeit, Gäste-Info, Vorrats-App).",
      "S": "„Hey [Name], ich wohne echt gern mit dir zusammen! Wollen wir am Wochenende 5 Minuten kurz ein paar Haus-Standards (Spüle, Ruhezeit, Vorräte) für uns beide entspannt festlegen?“",
      "L": [
        "Das SYSTEM ansprechen, nie die Person („24-Std-Spülregel“ statt „Du bist unordentlich“).",
        "4 klare Defaults fixieren: 1) Spül-Fenster · 2) Nachtruhe unter der Woche · 3) Gäste-Vorabtext · 4) Vorrats-Split-App.",
        "Kleine Ärgernisse binnen 48 Stunden ansprechen, solange der Ton locker ist."
      ]
    },
    "fr": {
      "T": "Forte tension — Faites un « point organisation » de 10 min en journée sur le système",
      "D": "Bien cohabiter n’exige pas d’être meilleurs amis, mais des règles concrètes et observables (évier, heures calmes, préavis invités, appli dépenses).",
      "S": "« Salut [Prénom] ! Vraiment content de vivre ensemble — on se fait un rapide point de 5 min ce week-end (évier, calme le soir, achats communs) pour qu’on soit tous les deux super à l’aise ? »",
      "L": [
        "Critiquez le SYSTÈME, jamais la personne (« règle des 24 h pour l’évier » plutôt que « tu es désordonné »).",
        "Verrouillez 4 repères : 1) délai vaisselle · 2) calme semaine · 3) SMS avant invité · 4) appli dépenses partagées.",
        "Abordez les petits accrocs sous 48 h tant que le ton reste léger."
      ]
    },
    "es": {
      "T": "Tensión Alta en Casa — Haz un Ajuste de 10 Minutos Enfocando Conducta + Beneficio Común",
      "D": "Convivir en paz rara vez exige ser mejores amigos: requiere reglas observables explícitas (ventana de platos, silencio nocturno, aviso de visitas, app de gastos) acordadas con calma de día.",
      "S": "\"¡Hola [Nombre]! Qué gusto compartir piso — ¿hacemos un chequeo rápido de 5 min este finde (ritmo de cocina, horas de silencio, compras comunes) para que ambos estemos cómodos?\"",
      "L": [
        "Evalúa el SISTEMA, nunca a la persona (\"Fijemos regla de 24h en fregadero\" en lugar de \"Eres desordenado\").",
        "Acuerden 4 básicos concretos: 1) Ventana cocina/platos · 2) Silencio laboral · 3) Aviso de visitas · 4) App gastos comunes.",
        "Habla molestias pequeñas antes de las 48 horas mientras tu voz sigue ligera y cordial."
      ]
    },
    "pt": {
      "T": "Tensão Alta em Casa — Faça Um \"Reset de Combinados\" em 10 Min Focando Sistema + Benefício Mútuo",
      "D": "Morar em paz raramente exige virar melhor amigo: exige combinados claros e observáveis (prazo de pia, silêncio, aviso de visita, app de rateio) alinhados com calma durante o dia.",
      "S": "\"Oi [Nome]! Muito bom dividir casa contigo — topa um check rápido de 5 min no fim de semana (ritmo da pia, horário de silêncio, compras da casa) pra ficar super confortável pros dois?\"",
      "L": [
        "Critique o SISTEMA, nunca a pessoa (\"Vamos combinar regra de 24h na pia\" em vez de \"Você é bagunceiro\").",
        "Alinhem 4 padrões concretos: 1) Janela da cozinha/louça · 2) Silêncio na semana · 3) Aviso de visita · 4) App de rateio.",
        "Fale de incômodos pequenos em até 48h enquanto sua voz ainda está leve."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mostly Smooth — Clarify One Lingering Gray Area Over Coffee",
      "D": "Clarifying a single recurring snag early keeps your home genuinely restful.",
      "S": "\"Clear house rules make relaxed roommates.\"",
      "L": [
        "Use a simple split app for shared soap/trash bags.",
        "Send a friendly heads-up text before guests visit.",
        "Appreciate each other’s considerate habits aloud."
      ]
    },
    "ko": {
      "T": "대체로 원만함 — 애매한 1가지 기준만 가볍게 맞춰 두세요",
      "D": "반복되는 사소한 1가지만 일찍 맞추면 집이 훨씬 편안한 휴식처가 됩니다.",
      "S": "\"명확한 생활 규칙이 오히려 가장 편하고 유쾌한 동거를 만든다.\"",
      "L": [
        "공용 생필품은 정산 앱이나 공동 통장으로 자동화해 보세요.",
        "손님이 올 땐 먼저 가볍게 사전 톡을 보내는 문화를 여세요.",
        "상대가 배려해 준 사소한 행동에 고맙다고 한마디 건네 보세요."
      ]
    },
    "zh": {
      "T": "整体顺畅 — 喝咖啡时顺便把最后1个模糊地带聊透",
      "D": "趁1条常见小摩擦还没长大前尽早厘清，家才会真正变成能休息的港湾。",
      "S": "“家规清楚了，同居才会轻松。”",
      "L": [
        "洗手液、垃圾袋等公共消耗用记账软件随手平摊。",
        "带朋友回家前先在群里或私聊打声招呼。",
        "看见室友体贴的小举动时大方说出来表扬。"
      ]
    },
    "ja": {
      "T": "ほぼ順調 — 残る1つのグレーゾーンだけお茶しながら軽く確認",
      "D": "小さな引っかかりを早めに整えれば、家は本当の意味で休まる場所になります。",
      "S": "「ルールが明快だと、共同生活はずっと気楽になる。」",
      "L": [
        "洗剤やゴミ袋などの消耗品はシンプルな割り勘アプリで自動化。",
        "来客前にひと言だけ事前連絡テキストを送る。",
        "相手の気遣いに気づいたら言葉に出して感謝する。"
      ]
    },
    "de": {
      "T": "Meist harmonisch — Eine verbliebene Grauzone kurz klären",
      "D": "Frühe Klärung eines einzelnen Störpunkts erhält den Wohnfrieden.",
      "S": "„Klare Hausregeln machen entspannte Mitbewohner.“",
      "L": [
        "Seife und Müllbeutel über eine Split-App abrechnen.",
        "Vor Besuch kurz Bescheid geben.",
        "Rücksichtnahme ab und zu ausdrücklich wertschätzen."
      ]
    },
    "fr": {
      "T": "Plutôt fluide — Clarifiez la dernière zone grise autour d’un café",
      "D": "Régler tôt un dernier petit détail garde l’appartement vraiment reposant.",
      "S": "« Des règles claires font des colocs détendus. »",
      "L": [
        "Utilisez une appli simple pour savon, papier et sacs communs.",
        "Envoyez un petit message avant l’arrivée d’invités.",
        "Saluez à voix haute les petites attentions de l’autre."
      ]
    },
    "es": {
      "T": "Mayormente Fluido — Aclara Una Zona Gris Con Un Café",
      "D": "Aclarar un único roce repetido a tiempo mantiene tu casa genuinamente descansada.",
      "S": "\"Reglas claras hacen compañeros relajados.\"",
      "L": [
        "Usen una app sencilla de división para jabón y bolsas comunes.",
        "Envíen aviso amable antes de traer invitados.",
        "Reconozcan en voz alta los gestos considerados del otro."
      ]
    },
    "pt": {
      "T": "Quase Tudo Liso — Esclareça Uma Área Cinzenta Num Café",
      "D": "Alinhar um único ruído repetido cedo mantém o lar realmente descansado.",
      "S": "\"Regras claras fazem colegas tranquilos.\"",
      "L": [
        "Usem um app simples de divisão para sabão e sacos de lixo.",
        "Mandem um toque gentil antes de receber visitas.",
        "Elogiem em voz alta os cuidados um do outro."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Peaceful Shared Home — Respectful & Easygoing Living",
      "D": "Clear defaults and warm communication keep home stress-free.",
      "S": "\"Good boundaries make great neighbors under one roof.\"",
      "L": [
        "Do a friendly seasonal check-in once a quarter.",
        "Keep shared supplies effortless.",
        "Enjoy a calm, drama-free living space."
      ]
    },
    "ko": {
      "T": "평화로운 공동 주거 — 서로 존중하는 쾌적한 생활 리듬입니다",
      "D": "명확한 배려와 편안한 소통으로 집이 진정한 쉼터로 유지되고 있습니다.",
      "S": "\"건강한 선이 한 지붕 아래 최고의 평화를 지킨다.\"",
      "L": [
        "분기마다 5분 가볍게 생활 불편이 없는지 안부를 나눠 보세요.",
        "공용 물품 관리 루틴을 유지하세요.",
        "평온한 집 안 분위기를 계속 만끽하세요."
      ]
    },
    "zh": {
      "T": "清静舒适的合租家园 — 互相尊重又轻松自然",
      "D": "清晰的生活默认项和温和沟通，让同一个屋檐下的日子毫无内耗。",
      "S": "“清晰的边界，造就同住屋檐下的神仙室友。”",
      "L": [
        "每季度友好轻松地核对一次家务与费用小细节。",
        "保持公共补给顺手省心。",
        "尽情享受安静零冲突的居家生活。"
      ]
    },
    "ja": {
      "T": "穏やかなシェア空間 — 敬意と心地よい距離感",
      "D": "明確な基準と温かな連絡のおかげでストレスフリーな暮らしが守られています。",
      "S": "「良い境界線が、一つ屋根の下の最高の隣人をつくる。」",
      "L": [
        "季節ごとに1度ゆるく快適さを確認し合う。",
        "共用品の補充をストレスなく回す。",
        "トラブルゼロの穏やかな暮らしを楽しむ。"
      ]
    },
    "de": {
      "T": "Friedliche Wohngemeinschaft — Respektvoll & unkompliziert",
      "D": "Klare Standards und freundlicher Ton halten die Wohnung stressfrei.",
      "S": "„Gute Grenzen schaffen beste Nachbarn unter einem Dach.“",
      "L": [
        "Einmal pro Quartal kurz abstimmen.",
        "Vorräte unkompliziert teilen.",
        "Ein ruhiges Zuhause genießen."
      ]
    },
    "fr": {
      "T": "Foyer partagé apaisé — Respectueux et facile à vivre",
      "D": "Des repères clairs et une communication douce rendent la vie commune sereine.",
      "S": "« De bonnes limites font les meilleurs voisins sous un même toit. »",
      "L": [
        "Faites un petit point saisonnier par trimestre.",
        "Gardez la gestion des achats communs fluide.",
        "Profitez d’un logement calme et sans drame."
      ]
    },
    "es": {
      "T": "Hogar Compartido en Paz — Convivencia Respetuosa y Ligera",
      "D": "Los acuerdos claros y la charla cálida mantienen la casa libre de estrés.",
      "S": "\"Buenos límites hacen grandes vecinos bajo el mismo techo.\"",
      "L": [
        "Hagan un chequeo amistoso una vez por temporada.",
        "Mantengan sencillos los suministros compartidos.",
        "Disfruten un espacio tranquilo sin dramas."
      ]
    },
    "pt": {
      "T": "Casa Compartilhada em Paz — Convivência Leve e Respeitosa",
      "D": "Padrões claros e conversa gentil mantêm a moradia sem estresse.",
      "S": "\"Bons limites fazem ótimos vizinhos sob o mesmo teto.\"",
      "L": [
        "Façam um alinhamento amigável por trimestre.",
        "Mantenham os itens compartilhados simples.",
        "Curtam um espaço calmo e sem drama."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_roommate_peace_v1";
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
      window.gtag('event', "roommate_peace_plan_complete", {
        tool_slug: "roommate-shared-space-peace-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/roommate-shared-space-peace-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "roommate-shared-space-peace-plan",
        filename: "dopabrain-roommate-shared-space-peace-plan-card.png",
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
