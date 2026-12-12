/* Background Audio & Podcast Focus Interference Audit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Background Audio & Podcast Focus Interference Audit | DopaBrain",
    "metaDesc": "Playing podcasts, lyric playlists, or YouTube talk shows while writing or coding—then re-reading the same sentence 4 times? Match the right soundscape to each cognitive task locally.",
    "kicker": "COGNITIVE ACOUSTICS • PODCAST & BACKGROUND AUDIO FOCUS AUDIT",
    "heroTitle": "Background Audio & Podcast Focus Interference Audit",
    "heroLead": "Playing podcasts, lyric playlists, or YouTube talk shows while writing or coding—then re-reading the same sentence 4 times? Match the right soundscape to each cognitive task locally.",
    "chip1": "5 Audio Traps",
    "chip2": "Task-Sound Matcher",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR BACKGROUND AUDIO HABITS (1 = MATCHED, 5 = COMPETING)",
    "step1Title": "How is background audio currently competing with your working memory?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The task I need deep verbal/coding focus for right now (100% local):",
    "ctaBtn": "Match My Optimal Focus Sound",
    "resultBadge": "STEP 2 • YOUR COGNITIVE SOUND-TASK MATCH",
    "noteTitle": "Target Focus Task",
    "meterLabel": "Auditory Focus Clarity",
    "scriptTitle": "Golden Acoustic Rule for Deep Work",
    "stepsTitle": "3 Sound Shifts That Instantly Double Reading & Writing Speed",
    "stickyTitle": "Ready to swap talking tabs for clean brown noise or gentle rain?",
    "stickySub": "Open the free Rain & Brown Noise Mixer",
    "stickyBtn": "Play Rain / Noise →",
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
    "title": "유튜브·팟캐스트 배경 소리 집중 간섭 점검 & 작업별 사운드 매칭 랩 | DopaBrain",
    "metaDesc": "글쓰기·코딩·공부할 때 유튜브 토크나 가사 있는 노래를 틀어 두었다가 같은 문장을 4번씩 다시 읽고 계신가요? 작업 유형별 최적 집중 사운드를 60초 만에 매칭하세요.",
    "kicker": "집중 음향 · 팟캐스트·유튜브 배경 소리 집중력 간섭 점검 & 사운드 매칭 랩",
    "heroTitle": "유튜브·팟캐스트 배경 소리 집중 간섭 점검 & 작업별 사운드 매칭 랩",
    "heroLead": "글쓰기·코딩·공부할 때 유튜브 토크나 가사 있는 노래를 틀어 두었다가 같은 문장을 4번씩 다시 읽고 계신가요? 작업 유형별 최적 집중 사운드를 60초 만에 매칭하세요.",
    "chip1": "5가지 청각 간섭",
    "chip2": "작업별 사운드 매칭",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 배경 소리·음향 습관 점검 (1 = 최적 매칭, 5 = 집중 방해)",
    "step1Title": "지금 틀어 둔 배경 소리가 작업 기억과 충돌하는 방식은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 지금 깊은 집중이 필요한 핵심 작업 1가지 (100% 로컬):",
    "ctaBtn": "내 작업별 최적 집중 사운드 보기",
    "resultBadge": "2단계 • 작업 기억을 살리는 사운드 매칭 처방",
    "noteTitle": "목표 집중 작업",
    "meterLabel": "청각 집중 명료도",
    "scriptTitle": "딥워크 음향 황금 규칙",
    "stepsTitle": "읽기·쓰기 속도를 바로 끌어올리는 3가지 음향 전환",
    "stickyTitle": "말소리 탭을 끄고 깔끔한 백색소음·빗소리로 바로 전환해 볼까요?",
    "stickySub": "무료 백색소음·빗소리 플레이어 열기",
    "stickyBtn": "백색소음 열기 →",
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
    "title": "工作学习背景音与播客注意力干扰审计 | DopaBrain",
    "heroTitle": "背景音、播客与人声专注干扰审计工具",
    "heroLead": "写方案、读书或写代码总开着脱口秀或流行人声歌，同一页看五遍都记不住？在本地排查5大听觉抢脑信号，把纯人声与深度读写拆开。",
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
    "metaDesc": "写报告或写代码时爱放着人声播客、歌词热歌或视频聊天当背景音，结果同一句话读4遍没进脑子？在本地匹配适合当前任务的声景方案。",
    "kicker": "认知声学 • 播客与背景音专注干扰审计",
    "chip1": "5大听觉陷阱",
    "chip2": "任务声景匹配",
    "step1Badge": "第 1 步 • 检视背景音频与大脑工作记忆抢道程度（1 = 契合，5 = 互相打架）",
    "step1Title": "现在的背景声是如何悄悄偷走你阅读和思考带宽的？",
    "step1Sub": "全部评估与手头核心任务备注仅保存在本地浏览器，绝无泄露。",
    "inputLabel": "选填：我现在急需高文字或逻辑专注的1项核心任务（100%本地）：",
    "ctaBtn": "匹配我的最佳专注声景方案",
    "resultBadge": "第 2 步 • 你的认知声景-任务精准匹配表",
    "noteTitle": "当前目标深度专注任务",
    "meterLabel": "听觉专注清澈度",
    "scriptTitle": "深度工作黄金声学守则",
    "stepsTitle": "瞬间让读写和写代码速度翻倍的3个声景切换",
    "stickyTitle": "准备好把聊天网页标签换成纯净褐噪音或细雨声了吗？",
    "stickySub": "打开免费细雨与褐噪音混音器",
    "stickyBtn": "播放雨声/褐噪 →"
  },
  "ja": {
    "title": "作業中BGM・ポッドキャスト集中干渉チェック | DopaBrain",
    "heroTitle": "作業BGM・ポッドキャスト集中干渉チェック",
    "heroLead": "ラジオや歌詞付きBGMを流しながら読み書きして集中が途切れていませんか？5つのワーキングメモリ競合をローカル整理し、作業別の最適サウンドをマッチング。",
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
    "metaDesc": "文章作成やプログラミング中に人の話し声・ボーカル曲・ラジオを流して同じ1文を4回読み直していませんか？認知負荷に合う最適な音環境をローカル診断。",
    "kicker": "認知音響 • ポッドキャスト・作業用BGM干渉チェック",
    "chip1": "5つの音の罠",
    "chip2": "作業別音マッチ",
    "step1Badge": "STEP 1 • 作業音と言語ワーキングメモリの競合度を確認（1 = 快適、5 = 干渉大）",
    "step1Title": "今のBGMや動画音声はどのように思考のメモリとぶつかっていますか？",
    "step1Sub": "回答やタスクメモはお使いのブラウザ内のみで処理されます。",
    "inputLabel": "任意：今すぐ言語・論理的集中が必要なメイン作業1つ（100%ローカル）：",
    "ctaBtn": "最適な集中サウンドをマッチする",
    "resultBadge": "STEP 2 • 認知タスク別サウンド最適化ガイド",
    "noteTitle": "集中したい対象タスク",
    "meterLabel": "聴覚集中のクリア度",
    "scriptTitle": "ディープワークのための黄金音響ルール",
    "stepsTitle": "読み書き・開発スピードを一気に上げる3つの音シフト",
    "stickyTitle": "おしゃべりタブを閉じて静かなブラウンノイズや雨音に切り替えませんか？",
    "stickySub": "無料の雨音＆ブラウンノイズミキサーを開く",
    "stickyBtn": "雨音/ノイズ再生 →"
  },
  "es": {
    "title": "Auditoría de Podcasts, Ruido de Fondo y Foco Profundo | DopaBrain",
    "metaDesc": "¿Pones podcasts o videos de fondo para trabajar y relees la misma línea cuatro veces? Evalúa el efecto de habla irrelevante en 5 ejes y elige sonido instrumental sin voz.",
    "kicker": "ATENCIÓN PROFUNDA • EFECTO DEL HABLA IRRELEVANTE",
    "heroTitle": "Auditoría de Podcasts y Audio de Fondo en el Foco",
    "heroLead": "¿Sientes que \"necesitas ruido\" para no aburrirte, pero tu mente tropieza al leer o redactar? Audita 5 señales del efecto de habla irrelevante y ajusta tu entorno sonoro.",
    "chip1": "Efecto Baddeley",
    "chip2": "Sonido sin voz",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE CÓMO AFECTA EL AUDIO A TU TRABAJO (1 = NADA, 5 = MUCHO)",
    "step1Title": "¿Qué pasa cuando intentas concentrarte con podcasts o letras de fondo?",
    "step1Sub": "Todas tus respuestas permanecen 100% locales en tu navegador.",
    "inputLabel": "Opcional: La tarea que quieres terminar hoy sin voces en los oídos (100% local):",
    "ctaBtn": "Auditar mi perfil sonoro de foco",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE AUDIO SIN INTERFERENCIA LINGÜÍSTICA",
    "noteTitle": "Tarea elegida para bloque limpio",
    "meterLabel": "Pureza de memoria de trabajo",
    "scriptTitle": "Regla exacta según tipo de tarea (hablado vs. sin voz)",
    "stepsTitle": "3 cambios sonoros rápidos para duplicar comprensión lectora",
    "stickyTitle": "¿Quieres probar un audio continuo sin palabras para estudiar ahora?",
    "stickySub": "Abre nuestro generador gratuito de ruido blanco, rosa y marrón",
    "stickyBtn": "Ruido blanco →",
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
    "title": "Auditoria de Podcasts, Áudio de Fundo e Foco Profundo | DopaBrain",
    "metaDesc": "Coloca podcast de fundo para trabalhar e acaba relendo a mesma frase 4 vezes? Mapeie 5 sinais do efeito da fala irrelevante e escolha áudio sem voz para leitura e escrita.",
    "kicker": "FOCO PROFUNDO • EFEITO DA FALA IRRELEVANTE",
    "heroTitle": "Auditoria de Podcasts e Ruído de Fundo no Foco",
    "heroLead": "Parece que o podcast ajuda a não entediar, mas a escrita trava toda hora? Avalie 5 sinais no navegador e separe áudio falado de tarefas com texto.",
    "chip1": "Efeito Baddeley",
    "chip2": "Áudio sem voz",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA O IMPACTO DO ÁUDIO NO SEU TRABALHO (1 = ZERO, 5 = ALTO)",
    "step1Title": "O que acontece ao tentar ler ou escrever com alguém falando no fone?",
    "step1Sub": "Seus dados ficam 100% locais no navegador — nada sai daqui.",
    "inputLabel": "Opcional: A tarefa verbal de hoje que merece áudio sem voz (100% local):",
    "ctaBtn": "Auditar meu ambiente sonoro de foco",
    "resultBadge": "PASSO 2 • SEU MAPA SONORO SEM ROUBO DE ATENÇÃO",
    "noteTitle": "Tarefa reservada para bloco sem voz",
    "meterLabel": "Clareza da memória de trabalho",
    "scriptTitle": "Regra direta de áudio por tipo de tarefa",
    "stepsTitle": "3 ajustes imediatos no fone para render o dobro em textos",
    "stickyTitle": "Quer ligar um som contínuo sem voz nem letra agora mesmo?",
    "stickySub": "Abra nosso gerador gratuito de ruído branco, rosa e chuva",
    "stickyBtn": "Ruído branco →",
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
    "title": "Podcasts & Musik beim Arbeiten: Fokus-Störungs-Check | DopaBrain",
    "heroTitle": "Podcast & Hintergrund-Audio Fokus-Check",
    "heroLead": "Sprache oder Songtexte im Ohr bremsen heimlich dein Leseverständnis? Prüfe 5 Hör-Fallen lokal und trenne Wortarbeit sauber von Wort-Audio.",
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
    "metaDesc": "Podcasts, Gesang oder Talk-Videos beim Schreiben oder Coden laufen – und denselben Satz 4× lesen? Ordne jeder Denkarbeit lokal die passende Klangkulisse zu.",
    "kicker": "KOGNITIVE AKUSTIK • FOKUS-SOUND-CHECK",
    "chip1": "5 Audio-Fallen",
    "chip2": "Sound-zu-Aufgabe",
    "step1Badge": "SCHRITT 1 • HÖR-KONKURRENZ PRÜFEN (1 = PASSEND, 5 = STÖREND)",
    "step1Title": "Wie konkurriert dein Hintergrundton aktuell mit deinem Arbeitsgedächtnis?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Die Aufgabe, für die ich jetzt echten Text-/Code-Fokus brauche (100 % lokal):",
    "ctaBtn": "Optimalen Fokus-Sound finden",
    "resultBadge": "SCHRITT 2 • DEIN KOGNITIVER SOUND-AUFGABEN-PLAN",
    "noteTitle": "Meine Ziel-Fokus-Aufgabe",
    "meterLabel": "Auditive Fokus-Klarheit",
    "scriptTitle": "Goldene Akustik-Regel für Deep Work",
    "stepsTitle": "3 Audio-Wechsel, die Lese- & Schreibtempo sofort verdoppeln",
    "stickyTitle": "Bereit, Talk-Tabs gegen sauberes Braunrauschen oder Regen zu tauschen?",
    "stickySub": "Kostenlosen Regen- & Braunrauschen-Mixer öffnen",
    "stickyBtn": "Regen / Rauschen →"
  },
  "fr": {
    "title": "Podcasts & Audio de Fond : Audit d’Interférence Focus | DopaBrain",
    "heroTitle": "Podcasts & Audio de Fond : Est-ce que ça Freine Votre Focus ?",
    "heroLead": "La voix humaine dans les écouteurs sabote secrètement votre boucle de lecture ? Auditez 5 pièges sonores en local pour fluidifier rédaction et code.",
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
    "metaDesc": "Écouter podcasts, chansons à paroles ou vidéos parlées en écrivant ou codant — puis relire la même phrase 4 fois ? Associez en local le bon fond sonore à chaque tâche.",
    "kicker": "ACOUSTIQUE COGNITIVE • AUDIT AUDIO & CONCENTRATION",
    "chip1": "5 pièges audio",
    "chip2": "Accord son/tâche",
    "step1Badge": "ÉTAPE 1 • MESURER LA CONCURRENCE SONORE (1 = ADAPTÉ, 5 = PARASITE)",
    "step1Title": "Comment l’audio de fond concurrence-t-il votre mémoire de travail ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : La tâche de lecture, rédaction ou code à protéger maintenant (100 % local) :",
    "ctaBtn": "Associer mon son de focus idéal",
    "resultBadge": "ÉTAPE 2 • VOTRE ACCORD SONORE POUR LE TRAVAIL PROFOND",
    "noteTitle": "Tâche cible à protéger",
    "meterLabel": "Clarté de concentration auditive",
    "scriptTitle": "Règle d’or acoustique pour le Deep Work",
    "stepsTitle": "3 changements audio qui doublent vite votre vitesse de lecture/écriture",
    "stickyTitle": "Prêt à troquer les onglets parlés contre une pluie douce ou du bruit brun ?",
    "stickySub": "Ouvrir le mixeur gratuit Pluie & Bruit Brun",
    "stickyBtn": "Lancer Pluie / Bruit →"
  },
  "ru": {
    "title": "Аудит фонового аудио и подкастов для фокуса | DopaBrain",
    "heroTitle": "Аудит фонового аудио и подкастов для фокуса",
    "heroLead": "Проверьте речевую интерференцию при работе с текстом и подберите идеальный фоновый звук.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "पॉडकास्ट और बैकग्राउंड ऑडियो फ़ोकस ऑडिट | DopaBrain",
    "heroTitle": "पॉडकास्ट और बैकग्राउंड ऑडियो फ़ोकस ऑडिट",
    "heroLead": "पढ़ते/कोडिंग करते समय बोलने वाले ऑडियो की रुकावट जाँचें और सही शांत ध्वनि चुनें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Audit Gangguan Fokus Podcast & Audio Latar | DopaBrain",
    "heroTitle": "Audit Gangguan Fokus Podcast & Audio Latar",
    "heroLead": "Kenali benturan audio bicara saat menulis/coding dan pilih suara fokus tanpa lirik.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Podcast ve Arka Plan Sesi Odak Denetimi | DopaBrain",
    "heroTitle": "Podcast ve Arka Plan Sesi Odak Denetimi",
    "heroLead": "Yazarken konuşma sesinin odak bölmesini ölçün ve sözsüz odak sesini eşleştirin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "verbal_podcast_clash",
    "en": "Talk/Podcast During Writing — Listening to human speech while trying to read, write, or code",
    "ko": "글쓰기 중 말소리 — 읽기·쓰기·코딩하면서 팟캐스트나 유튜브 토크를 틀어 둠",
    "zh": "读写时听人声播客——一边阅读、写作或敲代码一边耳边有人不停说话",
    "ja": "読み書き中の話し声 — 文章・読書・コード作成中に人の会話音声を流している",
    "de": "Sprache beim Schreiben — Podcasts oder Talk hören beim Lesen, Schreiben, Coden",
    "fr": "Voix parlée en écrivant — Écouter des podcasts en essayant de lire, écrire ou coder",
    "es": "Releer la misma frase — Pasar la vista 3 veces por un párrafo escuchando charla",
    "pt": "Reler a mesma frase — Passar o olho 3 vezes no parágrafo ouvindo conversa"
  },
  {
    "id": "new_lyrics_distraction",
    "en": "Unfamiliar Vocal Tracks — Playing brand-new lyric songs that pull attention onto the singer",
    "ko": "새로운 가사 음악 — 처음 듣는 가사 있는 노래로 언어 뇌가 계속 분산됨",
    "zh": "不熟的新歌词抓耳——放没听过的新歌，注意力总被歌手唱的词勾走",
    "ja": "新しい歌詞の誘惑 — 歌詞のある新曲を流して歌の内容に注意を奪われる",
    "de": "Ungewohnte Songtexte — Neue Lieder mit Gesang ziehen Aufmerksamkeit ab",
    "fr": "Paroles nouvelles — Passer des titres chantés inconnus qui captent l’attention",
    "es": "Miedo al silencio completo — Sentir incomodidad o dispersión en habitaciones quietas",
    "pt": "Incômodo com silêncio puro — Sentir tédio rápido sem nenhum som ambiente"
  },
  {
    "id": "autoplay_rabbit_hole",
    "en": "YouTube Tab Switching — Spending 8 minutes hunting for the \"perfect focus video\" every half hour",
    "ko": "BGM 탐색 루프 — 30분마다 \"딱 맞는 플리\"를 찾느라 유튜브 탭을 헤맴",
    "zh": "每半小时找8分钟BGM——不停切视频标签只为挑一个“完美背景音乐”",
    "ja": "神BGM探し沼 — 30分ごとに動画タブを行き来して8分曲探しをしてしまう",
    "de": "Tab-Hopping für Musik — Alle 30 Min acht Minuten den „perfekten Track“ suchen",
    "fr": "Chasse à la playlist — Perdre 8 min toutes les demi-heures à chercher la vidéo parfaite",
    "es": "Mezclar voz con escritura — Usar podcasts o canciones con letra al redactar o programar",
    "pt": "Misturar voz e escrita — Deixar música cantada ou vídeo falado enquanto redige"
  },
  {
    "id": "ad_volume_jolt",
    "en": "Mid-Roll Audio Ads — Sudden loud commercial breaks jolting you out of flow state",
    "ko": "중간 광고 충격 — 몰입할 때쯤 갑자기 터지는 광고 소리에 흐름이 끊김",
    "zh": "插播高分贝广告惊跳——正进入心流突然一声大吼广告直接把专注炸散",
    "ja": "広告音量の急襲 — 集中に乗ってきた瞬間に爆音CMが流れて思考が吹き飛ぶ",
    "de": "Laute Zwischen-Werbung — Plötzliche laute Clips reißen dich aus dem Flow",
    "fr": "Coupure pub brutale — Une pub sonore soudaine casse net votre état de flux",
    "es": "Pausas para cambiar pista — Perder 10 minutos buscando el episodio perfecto",
    "pt": "Trocar de faixa toda hora — Gastar 10 minutos escolhendo o episódio perfeito"
  },
  {
    "id": "silence_restlessness",
    "en": "Silence Under-Stimulation — Feeling restless in dead silence without steady low-level ambient noise",
    "ko": "완전 무음 불안 — 너무 조용하면 오히려 잡생각이 늘어 일정한 배경음이 필요함",
    "zh": "死寂环境下烦躁坐不住——完全无声时反而发慌，需要均匀低声底衬托才稳",
    "ja": "完全無音のソワソワ — シーンとしすぎると逆に落ち着かず一定の環境音が要る",
    "de": "Stille-Unruhe — In völliger Stille rastlos werden ohne sanftes Grundrauschen",
    "fr": "Agitation dans le silence — Se sentir fébrile sans un léger fond sonore régulier",
    "es": "Fatiga mental vespertina — Llegar a la tarde con ruido mental de doble flujo verbal",
    "pt": "Cansaço auditivo à tarde — Terminar o dia exausto por processar duas falas juntas"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Verbal Interference — Pause Speech/Lyrics & Switch to Rain, Brown Noise, or 1 Loop Track",
      "D": "Cognitive psychology (\"irrelevant speech effect\", Baddeley) shows human speech directly collides with your phonological loop—cutting reading comprehension and writing fluency while feeling deceptively cozy.",
      "S": "\"Save podcasts for chores, walks, and admin; give reading, writing, and coding wordless brown noise, rain, or steady instrumental loops.\"",
      "L": [
        "Close YouTube talk tabs before writing and open one wordless rain/brown-noise stream.",
        "Reserve podcasts and lyric albums strictly for physical/routine tasks (dishes, commuting, sorting files).",
        "Use a single familiar game soundtrack or ambient track on repeat so you stop playlist-hunting."
      ]
    },
    "ko": {
      "T": "언어 간섭 높음 — 말소리·가사를 끄고 빗소리·브라운노이즈 또는 익숙한 연주곡 1개로 전환하세요",
      "D": "인지심리학의 \"무관한 말소리 효과(Baddeley)\"에 따르면 사람의 목소리와 가사는 읽기·쓰기를 담당하는 음운 회로를 직접 점유해 이해력과 속도를 크게 떨어뜨립니다.",
      "S": "\"팟캐스트·토크는 산책·설거지·단순 정리에 아껴 두고, 읽기·쓰기·코딩에는 가사 없는 빗소리·브라운노이즈를 켜세요.\"",
      "L": [
        "글쓰기·공부 전 말소리 탭을 닫고 가사 없는 빗소리·브라운노이즈 1개만 켜 두세요.",
        "팟캐스트와 노래는 산책·청소·단순 파일 정리 시간의 보상으로 남겨 두세요.",
        "플리 탐색을 막기 위해 익숙한 연주곡 1개나 단색 노이즈를 고정 루프로 쓰세요."
      ]
    },
    "zh": {
      "T": "重度语言听觉干扰 — 暂停人声与歌词，改放雨声、褐噪音或单曲循环纯器乐",
      "D": "认知心理学（「无关言语效应」Baddeley）明确证明：人声说话会直接在语音回路里跟阅读、写作抢占同一条带宽——表面听着舒坦，实际理解力和打字流畅度暴跌。",
      "S": "“把播客留给洗碗、散步和机械归档；阅读、写作和写代码一律交给无字褐噪音、雨声或单曲循环纯伴奏。”",
      "L": [
        "动笔写东西前果断关掉人声视频标签页，打开一个纯净无广告的雨声/褐噪音播放流。",
        "把心爱的播客和人声专辑专门留给体力活或杂务（刷碗、通勤、整理文件）。",
        "只挑1首最熟悉的游戏原声或轻纯音乐单曲循环，彻底治好隔半小时挑歌的毛病。"
      ]
    },
    "ja": {
      "T": "言語干渉レベル高 — 会話・歌詞を一時停止し、雨音・ブラウンノイズ・1曲ループへ",
      "D": "認知心理学（バッデリーの「無関連音声効果」）が証明する通り、人の話し声は読書や文章作成とまったく同じ「音韻ループ」を奪い合います。心地よく感じても読解速度・筆の進みは大幅に落ちます。",
      "S": "「ポッドキャストは家事・散歩・単純作業へ。読む・書く・コード作業には言葉のないブラウンノイズや雨音、インスト1曲ループを。」",
      "L": [
        "書く前にトーク動画タブを閉じ、言葉なしの雨音・ブラウンノイズストリームを1つだけ開く。",
        "好きなラジオや歌詞付き曲は「身体や単純作業タイム」（皿洗い・通勤・ファイル整理）専用にする。",
        "毎回曲探しで時間を溶かさないよう、馴染みのゲームサントラ等1トラックをリピート固定する。"
      ]
    },
    "de": {
      "T": "Starke Sprach-Interferenz — Sprache/Gesang pausieren & auf Regen, Braunrauschen oder 1 Loop wechseln",
      "D": "Kognitionspsychologie („Irrelevant Speech Effect“, Baddeley) zeigt: Menschliche Sprache kollidiert direkt mit deiner phonologischen Schleife – es wirkt gemütlich, halbiert aber Lese- und Schreibfluss.",
      "S": "„Podcasts gehören zu Hausarbeit, Spaziergang und Routine; Lesen, Schreiben und Coden bekommen wortloses Rauschen, Regen oder Instrumental-Loops.“",
      "L": [
        "Talk-Tabs vorm Schreiben schließen und einen wortlosen Regen-/Braunrauschen-Stream öffnen.",
        "Podcasts und Vocal-Alben fest für körperliche Routinen reservieren (Abwasch, Pendeln, Sortieren).",
        "Einen vertrauten Game-Soundtrack oder Ambient-Track auf Endlosschleife stellen gegen Playlist-Suche."
      ]
    },
    "fr": {
      "T": "Forte interférence verbale — Coupez voix/paroles pour pluie, bruit brun ou boucle instrumentale",
      "D": "La psychologie cognitive (« effet de parole non pertinente », Baddeley) montre que la voix humaine sature directement votre boucle phonologique — réduisant lecture et fluidité d’écriture même si cela semble cosy.",
      "S": "« Les podcasts pour les corvées, la marche et le tri ; la lecture, l’écriture et le code reçoivent bruit brun sans paroles, pluie ou boucle instrumentale. »",
      "L": [
        "Fermez les onglets parlés avant d’écrire et lancez un flux continu de pluie ou bruit brun sans pub.",
        "Réservez podcasts et chansons à paroles aux tâches manuelles ou trajets (vaisselle, rangement, marche).",
        "Mettez en boucle une bande-son familière sans paroles pour stopper la chasse aux playlists."
      ]
    },
    "es": {
      "T": "Choque verbal alto — Separa Podcasts (tareas manuales) de Ruido Marrón / Lluvia (texto)",
      "D": "El modelo de memoria de trabajo de Alan Baddeley demostró el \"Efecto del Habla Irrelevante\": aunque creas ignorar un podcast, el bucle fonológico procesa palabras automáticamente y compite con tu lectura, código o escritura.",
      "S": "\"Si la tarea usa letras o decisiones: ruido marrón, lluvia o instrumental sin voz. Guardo podcasts solo para caminar, cocinar u ordenar.\"",
      "L": [
        "Cambia durante 3 días tu podcast habitual de trabajo por ruido marrón o lluvia suave al leer y escribir.",
        "Reserva tus podcasts favoritos como premio exclusivo para tareas físicas (doblar ropa, caminar, limpiar).",
        "Si necesitas ritmo sin texto, usa música instrumental repetitiva (ambient o videojuegos) a volumen bajo."
      ]
    },
    "pt": {
      "T": "Conflito verbal forte — Separe Podcasts (mãos) de Ruído Marrom / Chuva (texto)",
      "D": "O modelo de memória de trabalho de Alan Baddeley descreve o \"Efeito da Fala Irrelevante\": mesmo no fundo, o cérebro decodifica palavras faladas e disputa o mesmo canal usado para ler, programar ou escrever.",
      "S": "\"Tem texto ou raciocínio complexo? Ruído marrom, chuva ou instrumental sem letra. Podcast vai só para caminhada, louça ou academia.\"",
      "L": [
        "Teste por 3 dias trocar podcasts de trabalho por ruído marrom ou chuva contínua ao ler e escrever.",
        "Use seus podcasts preferidos como recompensa exclusiva de tarefas manuais ou deslocamentos.",
        "Se gostar de música, prefira trilhas instrumentais estáveis em volume baixo."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Audio Drift — Match Wordless Audio to Writing & Save Podcasts for Routine Tasks",
      "D": "Separating verbal tasks from verbal audio clears surprising mental friction immediately.",
      "S": "\"Wordless sound for word-heavy work.\"",
      "L": [
        "Keep 1 bookmarked brown-noise or rain page.",
        "Mute auto-playing video queues.",
        "Use instrumental lo-fi only at low background volume."
      ]
    },
    "ko": {
      "T": "가벼운 청각 분산 — 글쓰기엔 무가사 사운드, 단순 작업엔 팟캐스트로 분리하세요",
      "D": "언어 작업과 말소리 콘텐츠만 분리해도 집중 밀도가 체감될 만큼 올라갑니다.",
      "S": "\"글을 다루는 작업에는 말 없는 소리를.\"",
      "L": [
        "빗소리·브라운노이즈 탭 1개를 즐겨찾기해 두세요.",
        "자동 재생 영상 대기열을 꺼 두세요.",
        "연주곡 BGM도 말소리보다 낮은 잔잔한 볼륨으로 유지하세요."
      ]
    },
    "zh": {
      "T": "轻度听觉抢道 — 文字任务配纯声景，播客留给机械事务",
      "D": "只要把带词音频和文字任务拆开，脑内顺滑度立刻能肉眼可见地提升一大截。",
      "S": "“用无字的声景，陪伴文字密集的思考。”",
      "L": [
        "收藏1个顺手一点就开的纯净褐噪音或雨声书签。",
        "关掉视频网站的自动连播队列。",
        "听 Lo-Fi 纯伴奏时也把音量压在温柔背景档位。"
      ]
    },
    "ja": {
      "T": "軽い音声ズレ — 言葉の作業には無言サウンド、ポッドキャストは作業専用へ",
      "D": "文字作業と言葉のある音声を分けるだけで、驚くほど頭の引っかかりが消えます。",
      "S": "「言葉を扱う仕事には、言葉のない音を。」",
      "L": [
        "ワンクリックで開けるブラウンノイズ・雨音ページを1つブックマークする。",
        "動画サイトの自動再生をオフにしておく。",
        "インストLo-Fiを使う場合も音量は控えめなBGMレベルに留める。"
      ]
    },
    "de": {
      "T": "Leichte Hör-Abdrift — Textarbeit wortlos vertonen, Podcasts für Routine nutzen",
      "D": "Sprach-Aufgaben von Sprach-Audio zu trennen beseitigt sofort spürbare Reibung.",
      "S": "„Wortloser Klang für wortreiche Arbeit.“",
      "L": [
        "Eine feste Rausch- oder Regenseite bookmarken.",
        "Autoplay-Warteschlangen stummschalten.",
        "Instrumentales Lo-Fi nur leise im Hintergrund spielen."
      ]
    },
    "fr": {
      "T": "Légère dérive sonore — Réservez le sans-paroles au texte et les podcasts aux routines",
      "D": "Séparer tâches verbales et audio parlé supprime aussitôt une étonnante friction mentale.",
      "S": "« Un son sans mots pour le travail avec des mots. »",
      "L": [
        "Gardez 1 page de pluie ou bruit brun en favori.",
        "Coupez la lecture automatique des vidéos.",
        "Utilisez du lo-fi instrumental uniquement à bas volume."
      ]
    },
    "es": {
      "T": "Interferencia parcial — Usa instrumental o sonido continuo en sprints de 25 min",
      "D": "Notas distracción en tareas exigentes, aunque ya disfrutas silencio en ratos puntuales.",
      "S": "\"25 minutos con audio sin voz para pensar claro; luego 5 min libres.\"",
      "L": [
        "No busques listas nuevas en mitad de un sprint: guarda 1 sola pista continua fija.",
        "Baja el volumen de música cantada o cámbiala cuando te toque redactar algo delicado.",
        "Apaga pestañas de video en segundo plano para evitar giros de mirada."
      ]
    },
    "pt": {
      "T": "Interferência moderada — Áudio neutro fixo em blocos de 25 minutos",
      "D": "Você já percebe perda de fluência em textos mais densos quando há voz ou letra competindo.",
      "S": "\"Bloco de 25 min sem nenhuma fala no fone para destravar mais rápido.\"",
      "L": [
        "Deixe 1 única trilha neutra favoritada para não perder tempo escolhendo áudio.",
        "Desative vídeos em segundo plano que roubam atenção visual de canto de olho.",
        "Se notar releitura repetida, pause o áudio na mesma hora."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Clean Acoustic Hygiene — Flow-Friendly Soundscape",
      "D": "Your audio choices protect verbal working memory and eliminate playlist friction.",
      "S": "\"Consistent sound cues trigger fast flow.\"",
      "L": [
        "Use the same rain/ambient cue to start deep blocks.",
        "Keep volume gentle to avoid ear fatigue.",
        "Enjoy favorite podcasts guilt-free on walks."
      ]
    },
    "ko": {
      "T": "깔끔한 음향 위생 — 몰입에 최적화된 사운드 환경",
      "D": "작업 성격에 맞는 음향 선택으로 언어 작업 기억을 잘 보호하고 있습니다.",
      "S": "\"일관된 소리 신호가 빠른 몰입을 부른다.\"",
      "L": [
        "딥워크 시작 시 항상 같은 빗소리·환경음을 신호로 쓰세요.",
        "귀 피로를 막기 위해 낮은 볼륨을 유지하세요.",
        "산책 시간에 좋아하는 팟캐스트를 마음껏 즐기세요."
      ]
    },
    "zh": {
      "T": "干净清澈的声学习惯 — 极度护航心流状态",
      "D": "你选择的背景声音很好地保护了语言工作记忆，也没有反复挑歌的内耗。",
      "S": "“固定不变的声音信号，能最快速把大脑拉进深专注心流。”",
      "L": [
        "继续用同一段雨声/环境音作为进入深度工作的开场信号。",
        "音量调得温和舒耳，护好长期听力疲劳。",
        "散步和通勤时再零内疚地尽情畅听最爱的播客。"
      ]
    },
    "ja": {
      "T": "クリーンな音響衛生 — フローに入りやすい音環境",
      "D": "言語ワーキングメモリを守りつつ、選曲迷いの摩擦もしっかり防げています。",
      "S": "「一定の音スイッチが、最短で深いフロー状態へ導いてくれる。」",
      "L": [
        "集中ブロック開始の合図として毎回同じ雨音・環境音を使う。",
        "耳が疲れないよう優しい音量設定を保つ。",
        "お気に入りのポッドキャストは散歩中に罪悪感なく存分に楽しむ。"
      ]
    },
    "de": {
      "T": "Saubere Audio-Hygiene — Flow-freundliche Klangwelt",
      "D": "Deine Audio-Wahl schützt das Arbeitsgedächtnis und spart nerviges Playlist-Suchen.",
      "S": "„Feste Klang-Signale zünden schnellen Flow.“",
      "L": [
        "Denselben Regen-/Ambient-Anker zum Start von Deep-Work-Blöcken nutzen.",
        "Lautstärke sanft halten für entspannte Ohren.",
        "Lieblingspodcasts schuldfrei beim Spaziergang genießen."
      ]
    },
    "fr": {
      "T": "Hygiène acoustique propre — Paysage propice au Flow",
      "D": "Vos choix préservent votre mémoire verbale sans perte de temps en recherche musicale.",
      "S": "« Des repères sonores stables déclenchent vite l’état de flux. »",
      "L": [
        "Gardez le même repère pluie/ambiance pour ouvrir vos blocs de concentration.",
        "Gardez un volume doux pour éviter la fatigue auditive.",
        "Savourez vos podcasts sans culpabilité lors de vos marches."
      ]
    },
    "es": {
      "T": "Higiene auditiva limpia — Sigue reservando silencio para trabajo complejo",
      "D": "Ya diferencias muy bien cuándo usar audio hablado y cuándo proteger tu bucle fonológico.",
      "S": "\"Voz en movimiento, sonido neutro en pantalla profunda.\"",
      "L": [
        "Usa el mismo sonido instrumental como disparador pavloviano de foco.",
        "Regálate 15 minutos sin auriculares al salir a caminar.",
        "Protege tus oídos evitando volúmenes altos sostenidos."
      ]
    },
    "pt": {
      "T": "Boa higiene sonora — Continue protegendo blocos verbais limpos",
      "D": "Você separa muito bem áudio recreativo de tarefas que exigem memória de trabalho.",
      "S": "\"Fala na caminhada, som estável sem letra na tela.\"",
      "L": [
        "Use a mesma faixa instrumental como gatilho rápido de concentração.",
        "Tire o fone por 15 minutos durante pausas ao ar livre.",
        "Cuide da audição mantendo volume moderado."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_audio_focus_v1";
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
      window.gtag('event', "audio_focus_audit_complete", {
        tool_slug: "podcast-background-noise-focus-audit",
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
      var shareUrl = "https://dopabrain.com/portal/tools/podcast-background-noise-focus-audit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "podcast-background-noise-focus-audit",
        filename: "dopabrain-podcast-background-noise-focus-audit-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#8b5cf6",
        accent2: "#3b82f6"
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
