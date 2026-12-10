/* Working Memory & Focus Span Trainer
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Working Memory & Focus Span Trainer | DopaBrain",
    "metaDesc": "Losing your train of thought mid-sentence or rereading the same paragraph three times? Audit 5 working-memory drains locally and build a distraction-proof 15-minute focus sprint.",
    "kicker": "COGNITIVE BANDWIDTH • 2-MIN CALIBRATION",
    "heroTitle": "Working Memory & Focus Span Trainer",
    "heroLead": "Losing your train of thought mid-sentence or rereading the same paragraph three times? Audit 5 working-memory drains locally and build a distraction-proof 15-minute focus sprint.",
    "chip1": "5 Memory Drains",
    "chip2": "15-Min Focus Sprint",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE CURRENT MEMORY LOAD (1 = SHARP, 5 = OVERLOADED)",
    "step1Title": "What is saturating your working memory right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The ONE single task I will finish in my next 15-min focus block (100% local):",
    "ctaBtn": "Build My Focus Span Protocol",
    "resultBadge": "STEP 2 • YOUR WORKING MEMORY & FOCUS PLAN",
    "noteTitle": "My Next 15-Minute Single-Thread Target",
    "meterLabel": "Working Memory Headroom",
    "scriptTitle": "Focus Anchor Statement",
    "stepsTitle": "3 Immediate Moves to Free Up Mental RAM",
    "stickyTitle": "Curious how your cognitive strengths naturally operate?",
    "stickySub": "Take the free 2-min Brain Type Profile next",
    "stickyBtn": "Brain Type →",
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
    "title": "작업 기억력·집중 스팬 트레이너 | DopaBrain",
    "metaDesc": "문장을 읽다 자꾸 놓치거나 방금 하려던 일을 잊어버리나요? 5가지 작업 기억력 누수 요인을 비공개로 점검하고 방해 없는 15분 집중 루틴을 설계하세요.",
    "kicker": "작업 기억력 · 2분 집중 스팬 점검",
    "heroTitle": "작업 기억력·집중 스팬 트레이너",
    "heroLead": "문장을 읽다 자꾸 놓치거나 방금 하려던 일을 잊어버리나요? 5가지 작업 기억력 누수 요인을 비공개로 점검하고 방해 없는 15분 집중 루틴을 설계하세요.",
    "chip1": "5가지 기억 누수",
    "chip2": "15분 집중 스프린트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 현재 작업 기억 부하 점검 (1 = 또렷함, 5 = 과부하)",
    "step1Title": "지금 머릿속 작업 기억 용량을 가장 많이 차지하는 요소는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 다음 15분 집중 블록에서 딱 1가지만 끝낼 핵심 작업 (100% 로컬):",
    "ctaBtn": "내 집중 스팬 프로토콜 만들기",
    "resultBadge": "2단계 • 맞춤 작업 기억력 회복 플랜",
    "noteTitle": "다음 15분 단일 집중 목표",
    "meterLabel": "작업 기억 여유 공간",
    "scriptTitle": "집중력을 지키는 앵커 문장",
    "stepsTitle": "머릿속 RAM을 비우는 3가지 즉시 행동",
    "stickyTitle": "나의 두뇌 유형과 인지 강점이 궁금하신가요?",
    "stickySub": "무료 2분 브레인 타입 테스트로 인지 스타일 확인",
    "stickyBtn": "브레인 타입 →",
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
    "title": "工作记忆与专注跨度训练器 | DopaBrain",
    "heroTitle": "工作记忆与专注跨度训练器",
    "heroLead": "读着读着走神忘词，或刚想做什么转身就忘？在本地自查 5 大工作记忆耗损点，快速搭建防打扰的 15 分钟单核专注块。",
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
    "metaDesc": "读一句话读到一半忘词，或同一段反复看三遍？本地自查 5 大工作记忆耗损源，构建无干扰的 15 分钟单线程专注冲刺。",
    "kicker": "认知带宽 • 2 分钟专注校准",
    "chip1": "5 项记忆耗损",
    "chip2": "15 分钟专注块",
    "step1Badge": "第 1 步 • 评估当前工作记忆负载（1 = 清醒敏锐，5 = 严重过载）",
    "step1Title": "此刻究竟是什么在占满你的脑内工作记忆？",
    "step1Sub": "所有评分与笔记 100% 保存在本地浏览器中，绝不向外发送个人数据。",
    "inputLabel": "选填：在下一个 15 分钟专注块中我只完成这一件核心任务（100% 本地）：",
    "ctaBtn": "生成专注跨度清理方案",
    "resultBadge": "第 2 步 • 你的工作记忆与专注行动卡",
    "noteTitle": "下一个 15 分钟单线程唯一目标",
    "meterLabel": "工作记忆剩余容量",
    "scriptTitle": "护航专注的心理锚点宣言",
    "stepsTitle": "立刻释放“脑内内存”的 3 个动作",
    "stickyTitle": "想了解自己的天然认知优势如何运转吗？",
    "stickySub": "做一做免费 2 分钟大脑类型测评",
    "stickyBtn": "大脑类型 →"
  },
  "ja": {
    "title": "ワーキングメモリ＆集中スパン設計トレーナー | DopaBrain",
    "heroTitle": "ワーキングメモリ＆集中スパン設計",
    "heroLead": "話の途中で目的を忘れたり、同じ文を何度も読み返していませんか？5つの記憶消費源をローカルで点検し、邪魔の入らない15分スプリントを組めます。",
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
    "metaDesc": "文章の途中で見失ったり同じ段落を3回読み直したりしていませんか？作業記憶を圧迫する5要因を診断し、15分の深い単一集中ブロックを作成します。",
    "kicker": "認知帯域ケア • 2分キャリブレーション",
    "chip1": "5つの記憶ロス",
    "chip2": "15分集中ブロック",
    "step1Badge": "STEP 1 • 作業記憶の負荷をチェック（1 = 明晰、5 = 過負荷）",
    "step1Title": "今、あなたの脳内メモリ（作業記憶）を最も圧迫している要因は？",
    "step1Sub": "入力はすべてブラウザ内に完結し、外部サーバーには送信されません。",
    "inputLabel": "任意：次の15分集中ブロックで終わらせる「たった1つの作業」（100% ローカル）：",
    "ctaBtn": "集中スパン回復プロトコル作成",
    "resultBadge": "STEP 2 • ワーキングメモリ＆集中プラン",
    "noteTitle": "次の15分シングルタスク目標",
    "meterLabel": "作業記憶の空き容量",
    "scriptTitle": "集中を守るアンカー宣言文",
    "stepsTitle": "脳内RAMを即座に空ける 3 つの行動",
    "stickyTitle": "自分の認知スタイルの強みも見てみますか？",
    "stickySub": "無料2分のブレインタイプ診断へ進む",
    "stickyBtn": "脳タイプ診断 →"
  },
  "es": {
    "skip": "Ir a la herramienta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Entrenador de Memoria de Trabajo y Enfoque | DopaBrain",
    "heroTitle": "Entrenador de Memoria de Trabajo y Amplitud de Enfoque",
    "heroLead": "¿Pierdes el hilo a mitad de frase o relees el mismo párrafo tres veces? Audita 5 drenajes de memoria operativa en local y lanza un bloque limpio de 15 minutos.",
    "metaDesc": "¿Pierdes el hilo a mitad de frase o relees el mismo párrafo tres veces? Audita 5 fugas de memoria de trabajo en local y arma un sprint limpio de 15 minutos.",
    "kicker": "ANCHO DE BANDA COGNITIVO • CALIBRACIÓN 2 MIN",
    "chip1": "5 Fugas de Memoria",
    "chip2": "Sprint de 15 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • EVALÚA TU CARGA ACTUAL DE MEMORIA (1 = ÁGIL, 5 = SATURADA)",
    "step1Title": "¿Qué está saturando tu memoria de trabajo en este momento?",
    "step1Sub": "Tus respuestas permanecen 100 % privadas en tu navegador; no se envía ningún dato.",
    "inputLabel": "Opcional: La ÚNICA tarea concreta que terminaré en mi próximo bloque de 15 min (100 % local):",
    "ctaBtn": "Crear mi Protocolo de Enfoque",
    "resultBadge": "PASO 2 • TU PLAN DE MEMORIA DE TRABAJO Y ENFOQUE",
    "noteTitle": "Mi Único Objetivo para los Próximos 15 Minutos",
    "meterLabel": "Margen de Memoria Operativa",
    "scriptTitle": "Declaración de Anclaje Monotarea",
    "stepsTitle": "3 Pasos Inmediatos para Liberar RAM Mental",
    "stickyTitle": "¿Curiosidad por cómo operan tus fortalezas cognitivas?",
    "stickySub": "Haz después el Perfil gratuito de Tipo de Cerebro (2 min)",
    "stickyBtn": "Tipo Cerebral →"
  },
  "pt": {
    "skip": "Ir para a ferramenta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Treinador de Memória de Trabalho e Foco | DopaBrain",
    "heroTitle": "Treinador de Memória de Trabalho e Duração do Foco",
    "heroLead": "Perdendo o raciocínio no meio da frase ou relendo o mesmo parágrafo três vezes? Audite 5 drenos da memória de trabalho localmente e monte um bloco limpo de 15 minutos.",
    "metaDesc": "Perde o fio da meada no meio da frase ou relê o mesmo parágrafo três vezes? Audite 5 drenos da memória operacional localmente e rode um bloco de foco de 15 min.",
    "kicker": "LARGURA COGNITIVA • CALIBRAÇÃO 2 MIN",
    "chip1": "5 Drenos de Memória",
    "chip2": "Foco de 15 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SUA CARGA DE MEMÓRIA ATUAL (1 = LEVE, 5 = LOTADA)",
    "step1Title": "O que está saturando sua memória de trabalho agora?",
    "step1Sub": "Suas respostas permanecem 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: A ÚNICA tarefa que vou concluir no próximo bloco de 15 min (100 % local):",
    "ctaBtn": "Montar Protocolo de Amplitude de Foco",
    "resultBadge": "PASSO 2 • SEU PLANO DE MEMÓRIA OPERACIONAL E FOCO",
    "noteTitle": "Meu Alvo Único para os Próximos 15 Minutos",
    "meterLabel": "Folga de Memória de Trabalho",
    "scriptTitle": "Frase-Âncora de Tarefa Única",
    "stepsTitle": "3 Ações Imediatas para Liberar RAM Mental",
    "stickyTitle": "Quer descobrir como seus pontos fortes cognitivos funcionam?",
    "stickySub": "Faça o Perfil gratuito de Tipo Cerebral em 2 minutos",
    "stickyBtn": "Tipo Cerebral →"
  },
  "de": {
    "title": "Arbeitsgedächtnis- & Fokusspannen-Trainer | DopaBrain",
    "heroTitle": "Arbeitsgedächtnis- & Fokusspannen-Trainer",
    "heroLead": "Faden verloren oder gerade noch gewusst, was du tun wolltest? Bewerte 5 Speicherfresser lokal und starte einen ablenkungsfreien 15-Minuten-Fokusblock.",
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
    "metaDesc": "Faden mitten im Satz verloren oder denselben Absatz dreimal gelesen? Prüfe 5 Arbeitsgedächtnis-Lecks lokal und starte einen klaren 15-Min-Fokusblock.",
    "kicker": "KOGNITIVE BANDBREITE • 2-MIN-CHECK",
    "chip1": "5 Speicherfresser",
    "chip2": "15-Min-Fokussprint",
    "step1Badge": "SCHRITT 1 • ARBEITSSPEICHER-LAST PRÜFEN (1 = KLAR, 5 = ÜBERLASTET)",
    "step1Title": "Was verstopft dein Arbeitsgedächtnis genau jetzt am stärksten?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Die EINE Einzelaufgabe für meinen nächsten 15-Min-Block (100 % lokal):",
    "ctaBtn": "Mein Fokus-Protokoll erstellen",
    "resultBadge": "SCHRITT 2 • DEIN ARBEITSGEDÄCHTNIS- & FOKUSPLAN",
    "noteTitle": "Mein nächstes 15-Minuten-Einzelziel",
    "meterLabel": "Freier Speicher-Spielraum",
    "scriptTitle": "Fokus-Ankersatz vor dem Start",
    "stepsTitle": "3 Sofort-Schritte für mehr freien Kopf",
    "stickyTitle": "Neugierig auf deine natürlichen Denkstärken?",
    "stickySub": "Mache jetzt den kostenlosen 2-Minuten-Gehirntyp-Test",
    "stickyBtn": "Gehirntyp →"
  },
  "fr": {
    "title": "Entraîneur Mémoire de Travail & Durée d’Attention | DopaBrain",
    "heroTitle": "Entraîneur Mémoire de Travail & Focus",
    "heroLead": "Vous oubliez pourquoi vous avez ouvert un onglet ou relisez trois fois la même ligne ? Évaluez 5 fuites cognitives en local pour lancer un vrai bloc focus de 15 min.",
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
    "metaDesc": "Vous perdez le fil au milieu d’une phrase ou relisez trois fois le même paragraphe ? Auditez 5 fuites en local et lancez un sprint propre de 15 minutes.",
    "kicker": "BANDE PASSANTE MENTALE • CALIBRAGE 2 MIN",
    "chip1": "5 fuites évaluées",
    "chip2": "Sprint focus 15 min",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA CHARGE COGNITIVE (1 = CLAIR, 5 = SATURÉ)",
    "step1Title": "Qu’est-ce qui sature le plus votre mémoire de travail en ce moment ?",
    "step1Sub": "Vos réponses restent 100 % privées dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : L’UNIQUE tâche précise à boucler dans mes 15 prochaines min (100 % local) :",
    "ctaBtn": "Construire mon protocole Focus",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN MÉMOIRE & CONCENTRATION",
    "noteTitle": "Mon objectif monotâche pour les 15 prochaines min",
    "meterLabel": "Marge en mémoire de travail",
    "scriptTitle": "Phrase d’ancrage avant le bloc",
    "stepsTitle": "3 gestes immédiats pour libérer de la RAM mentale",
    "stickyTitle": "Curieux(se) de découvrir votre profil cognitif naturel ?",
    "stickySub": "Passez le profil Type de Cerveau gratuit en 2 min",
    "stickyBtn": "Type de Cerveau →"
  },
  "ru": {
    "title": "Тренажёр рабочей памяти и фокуса | DopaBrain",
    "heroTitle": "Тренажёр рабочей памяти и фокуса",
    "heroLead": "Проверьте 5 утечек внимания и соберите чистый 15-минутный фокус-спринт без помех.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "वर्किंग मेमोरी व फोकस स्पैन ट्रेनर | DopaBrain",
    "heroTitle": "वर्किंग मेमोरी व फोकस स्पैन ट्रेनर",
    "heroLead": "5 वर्किंग मेमोरी बाधाओं की जांच करें और 15-मिनट का साफ फोकस स्प्रिंट बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pelatih Memori Kerja & Rentang Fokus | DopaBrain",
    "heroTitle": "Pelatih Memori Kerja & Rentang Fokus",
    "heroLead": "Audit 5 penguras memori kerja dan buat blok fokus 15 menit bebas gangguan secara privat.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Çalışma Belleği ve Odak Süresi Planlayıcı | DopaBrain",
    "heroTitle": "Çalışma Belleği ve Odak Süresi Planlayıcı",
    "heroLead": "5 bellek yükünü analiz edin ve dikkat dağıtıcısız 15 dakikalık odak bloğu kurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "tab_overload",
    "en": "Open-Tab Overload — Switching across 5+ apps, messages, or unfinished tasks at once",
    "ko": "열린 탭 과부하 — 5개 이상 앱·창·미완성 할 일을 동시에 오감",
    "zh": "多标签页过载 — 同时在 5 个以上应用、消息和未完成任务间来回切",
    "ja": "タブ開きすぎ過負荷 — 5個以上のアプリや未完了タスクを同時並行で往復",
    "de": "Offene-Tabs-Überlast — Zwischen 5+ Apps, Chats und offenen Aufgaben springen",
    "fr": "Surcharge d’onglets — Jongler entre 5+ applis, messages et tâches ouvertes",
    "es": "Saturación de pestañas — Saltar entre 5 o más apps, mensajes o tareas abiertas a la vez",
    "pt": "Excesso de abas — Alternar entre 5+ aplicativos, mensagens ou tarefas inacabadas ao mesmo tempo"
  },
  {
    "id": "notification_chime",
    "en": "Alert Fragmentation — Checking pings every few minutes and losing deep thread",
    "ko": "알림 파편화 — 몇 분마다 알림을 확인해 몰입 흐름이 계속 끊김",
    "zh": "通知碎片化 — 每几分钟查看一次弹窗提示，深度思考被不断切碎",
    "ja": "通知の細切れ干渉 — 数分ごとの通知確認で深い思考の糸が切れる",
    "de": "Benachrichtigungs-Fragmentierung — Alle paar Minuten Pings prüfen und Faden verlieren",
    "fr": "Alertes fragmentées — Vérifier chaque ping et casser le fil de réflexion",
    "es": "Fragmentación por alertas — Mirar avisos cada pocos minutos y cortar el hilo profundo",
    "pt": "Fragmentação por alertas — Olhar notificações a cada poucos minutos e perder o fio profundo"
  },
  {
    "id": "mental_to_do",
    "en": "Unwritten Mental Sticky Notes — Trying to remember errands inside your head",
    "ko": "머릿속 메모 과잉 — 적지 않고 기억에만 의존해 계속 신경이 쓰임",
    "zh": "全靠脑子死记琐事 — 不愿落笔记录，一直在心里默念怕忘掉",
    "ja": "脳内付箋の抱え込み — メモに書かず頭の中で覚え続けようとして消耗",
    "de": "Ungeschriebene Kopf-Notizen — Alles im Kopf behalten wollen statt auszulagern",
    "fr": "Post-its mentaux non notés — Tout garder en tête au lieu de poser par écrit",
    "es": "Notas adhesivas mentales — Intentar retener recados sueltos dentro de la cabeza",
    "pt": "Post-its mentais não anotados — Tentar segurar pendências soltas dentro da cabeça"
  },
  {
    "id": "visual_clutter",
    "en": "Environmental Noise — Background chatter, clutter, or autoplay tabs pulling attention",
    "ko": "주변 자극 소음 — 배경 소음·어지러운 책상·자동재생 화면이 시선을 뺏음",
    "zh": "环境感官杂音 — 周围人声、杂乱桌面或自动播放窗口持续抢走余光",
    "ja": "環境ノイズの干渉 — 周囲の話し声・散らかった机・再生中画面が視線を奪う",
    "de": "Umgebungsrauschen — Stimmen, Chaos auf dem Schreibtisch oder Autoplay-Tabs",
    "fr": "Bruit visuel et sonore — Discussions, bureau encombré ou vidéos en arrière-plan",
    "es": "Ruido ambiental — Voces de fondo, desorden visual o pestañas con reproducción automática",
    "pt": "Ruído ambiental — Conversas de fundo, bagunça visual ou vídeos em segundo plano"
  },
  {
    "id": "fatigue_fog",
    "en": "Sustained-Screen Fatigue — Pushing past 90 minutes without hydration or eye break",
    "ko": "연속 화면 피로 — 90분 넘게 휴식·수분 섭취 없이 화면만 계속 응시",
    "zh": "持续盯屏疲劳 — 连续看屏幕超过 90 分钟不喝水也不让眼睛歇会儿",
    "ja": "連続画面疲労 — 90分以上水分や目の休憩なしで画面を見続けている",
    "de": "Dauerbildschirm-Müdigkeit — Über 90 Minuten durcharbeiten ohne Wasser oder Augenpause",
    "fr": "Fatigue d’écran prolongée — Plus de 90 min sans eau ni vraie pause visuelle",
    "es": "Fatiga continua de pantalla — Pasar de 90 minutos seguidos sin agua ni descanso visual",
    "pt": "Fadiga prolongada de tela — Passar de 90 minutos sem beber água ou descansar a vista"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Saturated Working Memory — Externalize Open Loops Before Starting",
      "D": "Human working memory holds roughly 4 chunks at once. Trying to focus while juggling unwritten tasks and live pings drains executive bandwidth rapidly.",
      "S": "\"My brain is for thinking, not storage. I will park every stray thought on paper and protect one clean 15-minute single-task block.\"",
      "L": [
        "Write every nagging open loop onto a single scratchpad so your brain stops rehearsing it.",
        "Close all unrelated tabs and place your phone face-down out of arm’s reach for 15 minutes.",
        "Drink a glass of water, blink/look 6 meters away for 20 seconds, then start only your single chosen task."
      ]
    },
    "ko": {
      "T": "작업 기억 포화 상태 — 시작 전 머릿속 열린 루프부터 비우세요",
      "D": "인간의 작업 기억은 한 번에 약 4개 덩어리만 유지할 수 있습니다. 적지 않은 할 일과 알림을 안고 집중하려 하면 뇌 에너지가 빠르게 고갈됩니다.",
      "S": "\"내 머리는 저장 장치가 아니라 생각하는 공간이야. 잡념은 종이에 옮겨 두고 딱 15분만 하나의 일에 집중할게.\"",
      "L": [
        "머릿속에 맴도는 할 일을 메모지에 모두 적어 뇌의 리허설을 멈추세요.",
        "관련 없는 탭을 모두 닫고 스마트폰을 손이 닿지 않는 곳에 15분간 두세요.",
        "물 한 잔을 마시고 20초간 먼 곳을 본 뒤 정해둔 딱 1가지 작업만 시작하세요."
      ]
    },
    "zh": {
      "T": "工作记忆已近饱和 — 开工前先把脑内未完事项倒出来",
      "D": "人类工作记忆一次大约只能稳妥容纳 4 个信息组块。一边挂念未记下的琐事一边顶着弹窗工作，很快就会榨干执行控制带宽。",
      "S": "“大脑是用来思考的，不是记事本。我把杂念全停靠到纸上，先用 15 分钟只推一件事。”",
      "L": [
        "拿一张空白便签把脑中所有挂念全部写出来，让大脑停止反复默念。",
        "关掉无关标签页，把手机屏幕朝下放到伸手拿不到的地方 15 分钟。",
        "喝一口水、闭眼或远眺 6 米外 20 秒，然后只启动你选好的那 1 件事。"
      ]
    },
    "ja": {
      "T": "作業記憶が飽和状態 — 開始前に頭の中の未完了をすべて外へ逃がそう",
      "D": "人間のワーキングメモリが同時に保持できるのは約4チャンクです。書き出していない用事と通知を抱えたまま集中しようとすると脳の帯域が即座に枯渇します。",
      "S": "「脳は保管庫ではなく考える場所。雑念はすべて紙に預けて、この15分だけは一つの作業だけに絞る。」",
      "L": [
        "頭に浮かぶやりかけを1枚のメモ用紙へ全部書き出し、脳のリハーサルを止める。",
        "無関係なタブを閉じ、スマホは画面を下にして手の届かない所へ15分置く。",
        "水を一杯飲み、20秒遠くを見て目を休めてから決めた1作業だけ始める。"
      ]
    },
    "de": {
      "T": "Arbeitsgedächtnis gesättigt — Erst offene Schleifen extern ablegen",
      "D": "Das Arbeitsgedächtnis hält nur etwa 4 Einheiten gleichzeitig. Mit unnotierten To-dos und Live-Pings brennt die exekutive Bandbreite extrem schnell aus.",
      "S": "„Mein Kopf ist zum Denken da, nicht als Festplatte. Alle losen Gedanken kommen aufs Papier, dann gehören 15 Minuten einer einzigen Sache.“",
      "L": [
        "Schreibe jede offene Aufgabe auf ein Blatt Papier, damit dein Gehirn sie loslässt.",
        "Schließe fremde Tabs und lege dein Handy 15 Minuten außer Reichweite mit dem Display nach unten.",
        "Trinke ein Glas Wasser, schaue 20 Sekunden in die Ferne und starte dann nur diese eine Aufgabe."
      ]
    },
    "fr": {
      "T": "Mémoire de travail saturée — Déposez d’abord vos boucles ouvertes par écrit",
      "D": "La mémoire de travail ne retient qu’environ 4 éléments à la fois. Vouloir avancer avec des tâches non notées et des notifications actives épuise vite la bande passante.",
      "S": "« Mon cerveau sert à réfléchir, pas à stocker. Je pose chaque pensée parasite sur papier et je protège 15 minutes monotâches propres. »",
      "L": [
        "Notez chaque tâche en suspens sur un brouillon unique pour arrêter la rumination.",
        "Fermez tous les onglets inutiles et posez votre téléphone hors de portée 15 minutes.",
        "Buvez un verre d’eau, regardez à 6 mètres pendant 20 s, puis lancez uniquement l’action choisie."
      ]
    },
    "es": {
      "T": "Memoria de trabajo saturada — Vacía cabos sueltos antes de empezar",
      "D": "La memoria operativa humana sostiene apenas unos 4 bloques activos. Intentar enfocarte cargando pendientes mentales y avisos en vivo agota la atención rápidamente.",
      "S": "«Mi mente es para pensar, no para almacenar. Estaciono cada pensamiento suelto en papel y protejo un bloque limpio de 15 minutos.»",
      "L": [
        "Anota todo pendiente que insiste en volver en una sola hoja para que tu mente deje de repasarlo.",
        "Cierra pestañas ajenas y deja el móvil boca abajo fuera del alcance durante 15 minutos.",
        "Bebe un vaso de agua, mira a 6 metros durante 20 segundos y arranca solo esa única tarea."
      ]
    },
    "pt": {
      "T": "Memória de trabalho saturada — Externalize pendências antes de começar",
      "D": "A memória operacional humana sustenta cerca de 4 blocos por vez. Tentar focar equilibrando tarefas soltas e alertas vivos esgota sua atenção depressa.",
      "S": "«Meu cérebro serve para pensar, não para ser arquivo. Estaciono cada ideia solta no papel e protejo 15 minutos em tarefa única.»",
      "L": [
        "Escreva cada pendência insistente em uma única folha de rascunho para parar de ensaiá-la.",
        "Feche abas sem relação e deixe o celular virado para baixo fora do alcance por 15 minutos.",
        "Beba um copo de água, olhe a 6 metros de distância por 20 segundos e comece só a tarefa escolhida."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Cognitive Load — Trim One Friction Source for Smooth Flow",
      "D": "You have solid mental capacity available, but minor background switching is adding unnecessary residue between steps.",
      "S": "\"One window, one 15-minute block, zero multitasking—then a clean 3-minute reset.\"",
      "L": [
        "Use full-screen mode on a single workspace window for the next 15 minutes.",
        "Batch message replies into one dedicated check after the timer ends.",
        "Note your exact stopping point before taking a 3-minute stretch break."
      ]
    },
    "ko": {
      "T": "중간 수준 인지 부하 — 마찰 요인 1개만 줄여도 집중이 살아납니다",
      "D": "충분한 집중 여력이 남아 있지만, 사소한 창 전환과 잔여 주의 분산이 몰입 효율을 깎고 있습니다.",
      "S": "\"창 하나, 15분 집중 블록, 멀티태스킹 금지—끝나면 3분 깔끔하게 쉬기.\"",
      "L": [
        "다음 15분 동안 작업 창 하나만 전체 화면으로 유지하세요.",
        "메시지 답장은 타이머가 끝난 뒤 한 번에 몰아서 처리하세요.",
        "3분 스트레칭 전에 다음 재개 지점을 한 줄 메모로 남겨두세요."
      ]
    },
    "zh": {
      "T": "中度认知负载 — 砍掉 1 个切换干扰即可顺滑入流",
      "D": "你具备足够的专注余力，只是微小的后台切换和注意力残留正在拉低效率。",
      "S": "“单窗口、15 分钟、零多任务——铃响后清爽休息 3 分钟。”",
      "L": [
        "接下来 15 分钟把主力工作窗口切到全屏模式。",
        "把零散回复攒到计时器结束后一次处理。",
        "休息 3 分钟前先写好一句续接标记，方便回来立刻上手。"
      ]
    },
    "ja": {
      "T": "中程度の認知負荷 — 摩擦を1つ減らせばスムーズに没入できる",
      "D": "十分な集中余力はありますが、細かな画面切り替えと注意の残留が効率を少し削っています。",
      "S": "「1ウィンドウ・15分ブロック・マルチタスクなし。終わったら3分すっきり休む。」",
      "L": [
        "次の15分間は作業用ウィンドウ1つだけを全画面表示にする。",
        "メッセージ返信はタイマー終了後にまとめて確認する。",
        "3分休憩に入る前に再開ポイントを1行メモしておく。"
      ]
    },
    "de": {
      "T": "Mittlere kognitive Last — Eine Reibungsquelle entfernen für glatten Flow",
      "D": "Solide Kapazität ist vorhanden, aber kleine Hintergrundwechsel erzeugen unnötigen Aufmerksamkeitsrückstand.",
      "S": "„Ein Fenster, ein sauberer 15-Minuten-Block, null Multitasking – danach 3 Minuten echte Pause.“",
      "L": [
        "Nutze in den nächsten 15 Minuten ein einziges Arbeitsfenster im Vollbild.",
        "Sammle kurze Antworten in einem einzigen Check nach Ablauf des Timers.",
        "Notiere kurz deinen Stopp-Punkt vor einer 3-minütigen Dehnpause."
      ]
    },
    "fr": {
      "T": "Charge cognitive modérée — Coupez une friction pour retrouver la fluidité",
      "D": "Vous avez de bonnes réserves, mais les micro-changements d’écran laissent un résidu d’attention évitable.",
      "S": "« Une fenêtre, un bloc net de 15 minutes, zéro multitâche — puis une vraie pause de 3 minutes. »",
      "L": [
        "Passez votre fenêtre de travail principale en plein écran pour 15 minutes.",
        "Groupez vos réponses aux messages en une seule vérification après le minuteur.",
        "Notez votre point exact de reprise avant de vous étirer 3 minutes."
      ]
    },
    "es": {
      "T": "Carga cognitiva moderada — Recorta una fuente de fricción para fluir",
      "D": "Tienes buena capacidad disponible, pero pequeños cambios en segundo plano dejan residuo atencional entre pasos.",
      "S": "«Una ventana, un bloque de 15 minutos, cero multitarea — y luego una pausa limpia de 3 minutos.»",
      "L": [
        "Usa modo pantalla completa en una sola ventana durante los próximos 15 minutos.",
        "Agrupa las respuestas de mensajes en una revisión fija al sonar el temporizador.",
        "Anota tu punto exacto de pausa antes de levantarte 3 minutos a estirar."
      ]
    },
    "pt": {
      "T": "Carga cognitiva moderada — Corte uma fonte de atrito para fluir melhor",
      "D": "Você tem boa capacidade mental livre, mas trocas pequenas em segundo plano deixam resíduo entre etapas.",
      "S": "«Uma janela, um bloco de 15 minutos, zero multitarefa — depois uma pausa real de 3 minutos.»",
      "L": [
        "Use tela cheia em apenas uma janela de trabalho pelos próximos 15 minutos.",
        "Agrupe respostas de mensagens em um único bloco após o alarme.",
        "Anote exatamente onde parou antes de fazer uma pausa de 3 minutos para alongar."
      ]
    }
  },
  "high": {
    "en": {
      "T": "High Working-Memory Clarity — Prime Window for Deep Work",
      "D": "Your cognitive headroom is clear and steady. Use this low-friction window for your most creative or analytical work before reactive inbox tasks.",
      "S": "\"My mind is clear right now—I will invest this peak focus window into what matters most.\"",
      "L": [
        "Start directly with your highest-leverage analytical or creative task for 25–45 minutes.",
        "Keep notifications paused until the first milestone is drafted.",
        "Protect this rhythm with a brief 5-minute non-screen recovery pause afterward."
      ]
    },
    "ko": {
      "T": "작업 기억 최상 컨디션 — 고난도 몰입 작업에 최적의 시간입니다",
      "D": "인지 여유 공간이 매우 쾌적합니다. 단순 응답 업무 전에 가장 창의적이거나 분석적인 핵심 과제를 배치하세요.",
      "S": "\"지금 머리가 가장 맑은 시간이니 단순 업무 대신 가장 중요한 핵심 과제에 먼저 투자할게.\"",
      "L": [
        "가장 가치가 높은 분석·창작 과제로 25~45분 바로 몰입하세요.",
        "첫 마일스톤 초안이 나올 때까지 알림을 꺼 두세요.",
        "집중 블록 후에는 화면 없는 5분 휴식으로 리듬을 유지하세요."
      ]
    },
    "zh": {
      "T": "工作记忆高度清透 — 深度创作的黄金窗口",
      "D": "你的脑内余量充足而平稳。趁着低摩擦高清醒状态，优先做最需要分析或创造的核心成果，再碰日常消息。",
      "S": "“此刻大脑状态最清透——我要把这段高光窗口投入到最关键的事上。”",
      "L": [
        "直接投入最高价值的分析或创作任务 25～45 分钟。",
        "在第一个里程碑初稿落地前保持通知静音。",
        "结束后花 5 分钟离开屏幕做短休息，延长峰值状态。"
      ]
    },
    "ja": {
      "T": "作業記憶がクリア — ディープワークに最適なゴールデンタイム",
      "D": "認知の余白が広く安定しています。受信箱対応の前に、最も創造的または分析的な本丸タスクを片付ける好機です。",
      "S": "「今いちばん頭が澄んでいる。このピーク時間帯を最重要タスクへ投資しよう。」",
      "L": [
        "最もレバレッジの高い分析・創作タスクに25〜45分すぐ着手する。",
        "最初の節目の下書きができるまで通知オフを維持する。",
        "完了後は画面から離れた5分休憩で良いリズムを保つ。"
      ]
    },
    "de": {
      "T": "Hohe Gedächtnisklarheit — Optimales Fenster für Deep Work",
      "D": "Dein kognitiver Spielraum ist frei und ruhig. Nutze diese klare Phase für anspruchsvolle kreative oder analytische Arbeit vor dem Posteingang.",
      "S": "„Mein Kopf ist jetzt klar – ich investiere dieses Top-Fokusfenster in das Wesentliche.“",
      "L": [
        "Starte sofort 25–45 Minuten an deiner wirkungsvollsten Analyse- oder Kreativaufgabe.",
        "Lasse Benachrichtigungen pausiert, bis der erste Meilenstein steht.",
        "Sichere den Rhythmus danach mit einer kurzen 5-Min-Bildschirmpause."
      ]
    },
    "fr": {
      "T": "Grande clarté cognitive — Fenêtre idéale pour le travail profond",
      "D": "Votre espace mental est dégagé et stable. Profitez de ce créneau sans friction pour votre tâche créative ou analytique la plus importante.",
      "S": "« Mon esprit est clair maintenant — j’investis ce pic de lucidité dans l’essentiel. »",
      "L": [
        "Attaquez tout de suite votre tâche d’analyse ou de création majeure pendant 25–45 min.",
        "Gardez les notifications en pause jusqu’au premier jet de votre jalon.",
        "Préservez cet élan avec 5 minutes de vraie pause loin des écrans ensuite."
      ]
    },
    "es": {
      "T": "Alta claridad operativa — Ventana ideal para trabajo profundo",
      "D": "Tu espacio cognitivo está despejado y estable. Aprovecha esta ventana sin fricción para tu tarea más creativa o analítica antes de abrir la bandeja.",
      "S": "«Tengo la mente despejada ahora mismo; invierto esta franja pico en lo que más importa.»",
      "L": [
        "Empieza de inmediato por la tarea analítica o creativa de mayor impacto durante 25–45 min.",
        "Mantén las notificaciones pausadas hasta completar el primer hito.",
        "Protege este ritmo después con una pausa breve de 5 min lejos de pantallas."
      ]
    },
    "pt": {
      "T": "Alta clareza operacional — Janela excelente para trabalho profundo",
      "D": "Seu espaço mental está limpo e estável. Aproveite esta janela de baixo atrito para seu trabalho analítico ou criativo principal antes das mensagens.",
      "S": "«Minha mente está nítida agora — vou investir esse pico de foco no que realmente importa.»",
      "L": [
        "Comece direto na sua tarefa criativa ou analítica de maior impacto por 25–45 minutos.",
        "Mantenha notificações silenciadas até concluir o primeiro rascunho ou marco.",
        "Proteja esse ritmo com 5 minutos longe de telas ao encerrar o bloco."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_memory_span_v1";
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
      window.gtag('event', "memory_span_complete", {
        tool_slug: "working-memory-span-trainer",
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
      var shareUrl = "https://dopabrain.com/portal/tools/working-memory-span-trainer.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "working-memory-span-trainer",
        filename: "dopabrain-working-memory-span-trainer-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#06b6d4",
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
