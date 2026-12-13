/* Blank-Page Freeze & 5-Minute Ugly-First-Draft Starter
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Blank-Page Freeze & 5-Minute Ugly-First-Draft Starter | DopaBrain",
    "metaDesc": "Staring at a blinking cursor for 40 minutes editing Sentence 1 in your head? Audit 5 perfectionist drafting blocks locally and unlock a 5-minute ugly-draft launch.",
    "kicker": "CREATIVE FLOW • BLANK-PAGE FREEZE & UGLY-FIRST-DRAFT KIT",
    "heroTitle": "Blank-Page Freeze & 5-Minute Ugly-First-Draft Starter",
    "heroLead": "Staring at a blinking cursor for 40 minutes editing Sentence 1 in your head? Audit 5 perfectionist drafting blocks locally and unlock a 5-minute ugly-draft launch.",
    "chip1": "5 Drafting Blocks",
    "chip2": "5-Min Ugly Draft",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR BLANK-PAGE PARALYSIS TRIGGERS (1 = FLOWING, 5 = FROZEN)",
    "step1Title": "What freezes your hands before paragraph one?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Write ONE messy, zero-pressure opening sentence or bullet right now (100% local):",
    "ctaBtn": "Launch My 5-Minute Ugly-Draft Protocol",
    "resultBadge": "STEP 2 • YOUR ANTI-PERFECTIONISM DRAFTING LAUNCH",
    "noteTitle": "My Unfiltered Starting Seed",
    "meterLabel": "Drafting Momentum",
    "scriptTitle": "Editor-Off Permission Cue (Separates Drafting From Editing)",
    "stepsTitle": "3 Tricks That Break Blinking-Cursor Paralysis in 5 Minutes",
    "stickyTitle": "Ready to type nonstop without pressing Backspace for 10 minutes?",
    "stickySub": "Launch the free Distraction-Free Timer",
    "stickyBtn": "Start Writing Timer →",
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
    "title": "백지 공포 탈출 & 5분 거친 초안(Ugly Draft) 시동 키트 | DopaBrain",
    "metaDesc": "깜빡이는 커서 앞에서 첫 문장만 40분째 고치며 멈춰 있나요? 5가지 완벽주의 집필 브레이크를 점검하고 5분 \"거친 초안\" 시동 루틴으로 손가락을 먼저 움직이세요.",
    "kicker": "창작 몰입 · 백지 공포 탈출 & 5분 거친 초안 시동 키트",
    "heroTitle": "백지 공포 탈출 & 5분 거친 초안(Ugly Draft) 시동 키트",
    "heroLead": "깜빡이는 커서 앞에서 첫 문장만 40분째 고치며 멈춰 있나요? 5가지 완벽주의 집필 브레이크를 점검하고 5분 \"거친 초안\" 시동 루틴으로 손가락을 먼저 움직이세요.",
    "chip1": "5가지 백지 브레이크",
    "chip2": "5분 거친 초안",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 백지 공포·집필 마비 원인 점검 (1 = 술술, 5 = 완전 정지)",
    "step1Title": "첫 문단을 쓰기 전에 손을 가장 세게 멈추게 하는 습관은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 완벽하지 않아도 되는 거친 첫 문장이나 키워드 1줄을 지금 바로 적어 보기 (100% 로컬):",
    "ctaBtn": "내 5분 거친 초안 시동 프로토콜 보기",
    "resultBadge": "2단계 • 완벽주의 브레이크를 푸는 5분 시동 프로토콜",
    "noteTitle": "이미 시작된 나의 첫 문장 씨앗",
    "meterLabel": "초안 추진력 지수",
    "scriptTitle": "편집자 뇌를 잠시 끄는 초안 허가 문구",
    "stepsTitle": "5분 안에 깜빡이는 커서 마비를 깨는 3가지 기술",
    "stickyTitle": "백스페이스 없이 10분간 거친 초안만 쏟아낼 타이머를 켜 볼까요?",
    "stickySub": "무료 집중 타이머 바로 시작",
    "stickyBtn": "글쓰기 타이머 →",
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
    "title": "空白文档冻结与“5分钟丑陋初稿”启动器 | DopaBrain",
    "heroTitle": "空白文档冻结与5分钟丑陋初稿启动器",
    "heroLead": "为了写出一句惊艳开场白僵坐一小时？在本地找出5大“内心编辑上岗太早”阻力，用[TK]占位符与禁退格5分钟草稿先把泥坯甩上拉坯机。",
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
    "metaDesc": "盯着闪动光标40分钟在脑海里反复打磨第1句话却敲不出第二行？本地诊断5大写作完美主义卡点，瞬间解锁“5分钟不退格丑陋初稿”破冰启动。",
    "kicker": "写作心流 • 空白页冻结与5分钟丑陋初稿激活",
    "chip1": "5大起笔阻力",
    "chip2": "5分钟丑初稿",
    "step1Badge": "第 1 步 • 评估面对空白页的瘫痪卡死度（1 = 顺畅，5 = 冻结不动）",
    "step1Title": "在敲出第一段之前，什么把你的双手死死锁在键盘上？",
    "step1Sub": "回答和粗糙起稿种子句100%存本地，零羞耻安全起跑。",
    "inputLabel": "选填：此刻不带任何压力随便敲下的一句粗糙开头或要点（100%本地）：",
    "ctaBtn": "启动我的5分钟丑陋初稿协议",
    "resultBadge": "第 2 步 • 你的反完美主义5分钟动笔方案",
    "noteTitle": "已经落纸的免修改开篇种子",
    "meterLabel": "起笔流动推进力",
    "scriptTitle": "彻底关掉“挑刺编辑”大脑权限的一句话",
    "stepsTitle": "5分钟内打破闪烁光标魔咒的3个实用写手秘诀",
    "stickyTitle": "准备开启10分钟禁止按退格键(Backspace)的畅写计时吗？",
    "stickySub": "打开免费无干扰写作专注计时器",
    "stickyBtn": "开写计时 →"
  },
  "ja": {
    "title": "白紙フリーズ脱出＆5分「雑な初稿」起動キット | DopaBrain",
    "heroTitle": "白紙フリーズ脱出＆5分「雑な初稿」キット",
    "heroLead": "最初から名文を書こうとして手が止まっていませんか？5つの執筆ブロックをローカル診断し、「編集者脳」をオフにして5分で泥をろくろに乗せる手順を作ります。",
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
    "metaDesc": "点滅するカーソルの前で最初の1文だけを頭の中で40分も練り直していませんか？5つの完璧主義ブレーキを点検し5分間バックスペース禁止の粗稿モードを起動します。",
    "kicker": "ライティング起動 • 白紙フリーズ脱出＆5分粗稿",
    "chip1": "5つの執筆ブレーキ",
    "chip2": "5分雑ドラフト",
    "step1Badge": "STEP 1 • 白紙の前で手が止まるトリガーを評価（1 = 滑らか、5 = 凍結）",
    "step1Title": "第1段落を書く前に、最も強く指を止めてしまう癖は何ですか？",
    "step1Sub": "回答や粗い書き出しメモはブラウザ内にのみ保存され外部送信されません。",
    "inputLabel": "任意：完璧でなくてよい荒削りな書き出し1文や箇条書きを今ここで書く（100% ローカル）：",
    "ctaBtn": "5分・雑な初稿プロトコルを起動",
    "resultBadge": "STEP 2 • 完璧主義ブレーキを外す5分執筆スターター",
    "noteTitle": "すでに生まれている無編集スタートの種",
    "meterLabel": "執筆モーメンタム指数",
    "scriptTitle": "編集者モードをオフにする許可フレーズ",
    "stepsTitle": "5分で点滅カーソルの呪縛を解く3つの書き方トリック",
    "stickyTitle": "10分間バックスペース禁止で言葉を一気に吐き出すタイマーを起動しますか？",
    "stickySub": "無料の集中ライティングタイマーを開く",
    "stickyBtn": "執筆タイマー →"
  },
  "es": {
    "title": "Kit Anti-Bloqueo de Hoja en Blanco y Borrador Feo en 5 Minutos | DopaBrain",
    "metaDesc": "¿40 minutos mirando el cursor parpadear y corrigiendo la frase 1? Audita 5 bloqueos perfeccionistas en local y destraba un borrador feo de 5 minutos.",
    "kicker": "FLUJO CREATIVO • KIT DE HOJA EN BLANCO Y PRIMER BORRADOR",
    "heroTitle": "Kit Anti-Bloqueo de Hoja en Blanco y Borrador en 5 Min",
    "heroLead": "¿Llevas 40 minutos borrando la primera oración antes de escribir la segunda? Audita 5 frenos perfeccionistas en local y lanza un borrador libre en 5 minutos.",
    "chip1": "5 Bloqueos al Redactar",
    "chip2": "Borrador Feo 5 Min",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TUS BLOQUEOS DE HOJA EN BLANCO (1 = FLUIDO, 5 = CONGELADO)",
    "step1Title": "¿Qué te paraliza las manos antes del primer párrafo?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Escribe UNA frase o viñeta suelta sin presión ahora (100% local):",
    "ctaBtn": "Lanzar Mi Protocolo de Borrador en 5 Min",
    "resultBadge": "PASO 2 • TU ARRANQUE ANTI-PERFECCIONISMO AL ESCRIBIR",
    "noteTitle": "Mi Semilla de Arranque Sin Filtro",
    "meterLabel": "Impulso de Redacción",
    "scriptTitle": "Permiso de Apagar al Editor (Separar Crear de Corregir)",
    "stepsTitle": "3 Trucos que Rompen la Parálisis del Cursor en 5 Minutos",
    "stickyTitle": "¿Listo para escribir 10 minutos seguidos sin pulsar Retroceso?",
    "stickySub": "Abre gratis el Temporizador Sin Distracciones",
    "stickyBtn": "Iniciar Timer →",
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
    "title": "Kit Anti-Bloqueio de Página em Branco e Rascunho em 5 Min | DopaBrain",
    "metaDesc": "Encarando o cursor piscando há 40 minutos editando a primeira frase na cabeça? Audite 5 travas perfeccionistas localmente e destrave um rascunho livre em 5 min.",
    "kicker": "FLUXO CRIATIVO • KIT DE PÁGINA EM BRANCO E RASCUNHO",
    "heroTitle": "Kit Anti-Bloqueio de Página em Branco e Rascunho Rápido",
    "heroLead": "Parado há 40 minutos lapidando a Frase 1 antes de existir a Frase 2? Mapeie 5 travas perfeccionistas no navegador e comece em 5 minutos sem filtro.",
    "chip1": "5 Travas de Escrita",
    "chip2": "Rascunho Livre 5 Min",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE GATILHOS DA PÁGINA EM BRANCO (1 = FLUINDO, 5 = TRAVADO)",
    "step1Title": "O que congela suas mãos antes do primeiro parágrafo?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Escreva UMA frase solta ou tópico sem pressão agora (100% local):",
    "ctaBtn": "Iniciar Meu Protocolo de Rascunho em 5 Min",
    "resultBadge": "PASSO 2 • SEU ARRANQUE ANTIPERFECCIONISMO NA ESCRITA",
    "noteTitle": "Minha Semente Inicial Sem Filtro",
    "meterLabel": "Embalo de Redação",
    "scriptTitle": "Permissão para Desligar o Editor (Criar vs. Corrigir)",
    "stepsTitle": "3 Truques que Quebram a Paralisia do Cursor em 5 Minutos",
    "stickyTitle": "Pronto para digitar 10 minutos sem encostar no Backspace?",
    "stickySub": "Abra grátis o Timer Sem Distrações",
    "stickyBtn": "Iniciar Timer →",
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
    "title": "Schreibblockade & Leere-Seite: 5-Min-Ugly-Draft-Starter | DopaBrain",
    "heroTitle": "Schreibblockade & 5-Min-Ugly-First-Draft-Starter",
    "heroLead": "Gleichzeitig kreativ formulieren und kritisch redigieren lähmt das Arbeitsgedächtnis. Prüfe 5 Blockaden lokal und schreib 5 Minuten lang bewusst unperfekt drauflos.",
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
    "metaDesc": "40 Minuten vor dem blinkenden Cursor im Kopf an Satz 1 gefeilt? Prüfe 5 Perfektionismus-Bremsen lokal und starte sofort deinen unzensierten 5-Minuten-Roh-Entwurf.",
    "kicker": "SCHREIB-FLOW • LEERE-SEITE- & UGLY-DRAFT-KIT",
    "chip1": "5 Schreib-Bremsen",
    "chip2": "5-Min-Ugly-Draft",
    "step1Badge": "SCHRITT 1 • SCHREIB-LÄHMUNG PRÜFEN (1 = IM FLUSS, 5 = BLOCKIERT)",
    "step1Title": "Was friert deine Hände vor dem allerersten Absatz fest?",
    "step1Sub": "Alle Rohentwürfe bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Einen völlig unperfekten, druckfreien ersten Satz oder Punkt jetzt hinschreiben (100 % lokal):",
    "ctaBtn": "Mein 5-Min-Ugly-Draft-Protokoll starten",
    "resultBadge": "SCHRITT 2 • DEIN ANTI-PERFEKTIONISMUS-SCHREIBSTART",
    "noteTitle": "Mein ungefilterter Startsatz",
    "meterLabel": "Schreib-Schwung",
    "scriptTitle": "Erlaubnis-Formel zum Abschalten des inneren Lektors",
    "stepsTitle": "3 Kniffe gegen Cursor-Lähmung in 5 Minuten",
    "stickyTitle": "Bereit, 10 Minuten lang nonstop ohne Rücktaste draufloszuschreiben?",
    "stickySub": "Kostenlosen ablenkungsfreien Schreib-Timer starten",
    "stickyBtn": "Schreib-Timer →"
  },
  "fr": {
    "title": "Page Blanche & Premier Jet Brut en 5 Min | DopaBrain",
    "heroTitle": "Kit Page Blanche & Premier Jet Brut en 5 Minutes",
    "heroLead": "Rédiger et corriger en même temps sature la mémoire de travail. Repérez 5 résistances en local et coupez l’éditeur intérieur le temps de poser la matière en 5 minutes.",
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
    "metaDesc": "40 minutes devant le curseur clignotant à retoucher la phrase 1 dans votre tête ? Auditez 5 freins perfectionnistes en local pour lancer un premier jet moche en 5 minutes.",
    "kicker": "ÉLAN D’ÉCRITURE • PREMIER JET EN 5 MIN",
    "chip1": "5 freins d’écriture",
    "chip2": "Jet brut 5 min",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA PARALYSIE DE PAGE BLANCHE (1 = FLUIDE, 5 = FIGÉ)",
    "step1Title": "Qu’est-ce qui fige vos mains avant même le premier paragraphe ?",
    "step1Sub": "Vos brouillons restent 100 % locaux dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Écrire tout de suite 1 phrase d’ouverture bancale et sans pression (100 % local) :",
    "ctaBtn": "Lancer mon protocole premier jet 5 min",
    "resultBadge": "ÉTAPE 2 • VOTRE DÉMARRAGE ANTI-PERFECTIONNISME",
    "noteTitle": "Mon amorce brute déjà posée",
    "meterLabel": "Élan de rédaction",
    "scriptTitle": "Permission explicite de couper l’éditeur interne",
    "stepsTitle": "3 astuces en 5 minutes pour briser le sort du curseur vide",
    "stickyTitle": "Prêt à écrire 10 min non-stop sans jamais toucher à la touche Retour ?",
    "stickySub": "Ouvrir notre Minuteur Focus sans distraction gratuit",
    "stickyBtn": "Timer Écriture →"
  },
  "ru": {
    "title": "Анти-страх чистого листа и черновик за 5 минут | DopaBrain",
    "heroTitle": "Анти-страх чистого листа и черновик за 5 минут",
    "heroLead": "Разделите написание и редактуру: 5 минут свободного черновика без кнопки Backspace.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "ब्लैंक-पेज फ्रीज़ और 5-मिनट रफ़ ड्राफ्ट स्टार्टर | DopaBrain",
    "heroTitle": "ब्लैंक-पेज फ्रीज़ और 5-मिनट रफ़ ड्राफ्ट स्टार्टर",
    "heroLead": "परफेक्शनिज़्म रोककर 5 मिनट के बेझिझक रफ़ ड्राफ्ट से लिखना शुरू करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Atasi Kaku Halaman Kosong & Draf 5 Menit | DopaBrain",
    "heroTitle": "Kit Atasi Kaku Halaman Kosong & Draf 5 Menit",
    "heroLead": "Pecahkan kebuntuan menulis dengan memisahkan draf cepat 5 menit dari proses sunting.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Boş Sayfa Donması ve 5 Dakikalık Taslak Başlatıcı | DopaBrain",
    "heroTitle": "Boş Sayfa Donması ve 5 Dakikalık Taslak Başlatıcı",
    "heroLead": "Yazma ve düzenlemeyi ayırarak 5 dakikalık özgür ilk taslakla akışı başlatın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "inner_editor_early",
    "en": "Premature Inner Editor — Deleting and polishing Sentence 1 ten times before Sentence 2 exists",
    "ko": "조기 편집자 개입 — 두 번째 문장도 쓰기 전에 첫 문장을 열 번씩 지우고 다듬음",
    "zh": "挑刺编辑早产介入——第2句话还没影子，就把第1句反复删改打磨十遍",
    "ja": "早すぎる編集者登場——2文目を書く前に1文目を10回も消して書き直してしまう",
    "de": "Vorschneller Lektor: Satz 1 zehnmal löschen & feilen, bevor Satz 2 überhaupt steht",
    "fr": "Éditeur prématuré : effacer et polir dix fois la phrase 1 avant d’écrire la phrase 2",
    "es": "Editor Interno Prematuro — Borrar y pulir diez veces la Frase 1 sin existir la Frase 2",
    "pt": "Editor Interno Precoce — Apagar e polir a Frase 1 dez vezes antes da Frase 2 nascer"
  },
  {
    "id": "opening_hook_pressure",
    "en": "Brilliant-Intro Pressure — Refusing to start until the opening line sounds publish-ready",
    "ko": "완벽한 도입부 강박 — 기가 막힌 첫 문장이 떠오를 때까지 시작을 미룸",
    "zh": "惊艳金句开头强迫症——不想到能直接印刷的完美开头第一句就不肯动指头",
    "ja": "完璧な書き出し強迫——いきなり公開できるレベルの名文が浮かぶまで書き始めない",
    "de": "Brillanter-Einstieg-Zwang: erst tippen wollen, wenn der erste Satz druckreif klingt",
    "fr": "Pression de l’accroche géniale : refuser de démarrer sans une première ligne publiable",
    "es": "Presión de Intro Brillante — Negarte a seguir hasta que el inicio suene publicable",
    "pt": "Pressão de Abertura Genial — Travar até a primeira linha soar pronta para publicar"
  },
  {
    "id": "research_procrastination",
    "en": "Endless \"One More Tab\" Research — Reading 12 extra sources to avoid typing 50 words",
    "ko": "자료 조사 회피 — 50자 쓰기를 피하려고 참고 자료만 12개 더 열어 봄",
    "zh": "借口“再查最后1篇资料”逃避写字——狂开12个参考网页只为躲避打50个字",
    "ja": "調べ物という名の先延ばし——50文字書くのを避けるためだけに参考タブを12枚開く",
    "de": "Endlose „Noch 1 Tab“-Recherche: 12 Quellen lesen, um keine 50 Wörter tippen zu müssen",
    "fr": "Procrastination par la recherche : lire 12 sources de plus pour éviter de taper 50 mots",
    "es": "Bucle de \"Una Pestaña Más\" — Leer 12 fuentes extra para evitar escribir 50 palabras",
    "pt": "Pesquisa Infinita de \"Só Mais Uma Aba\" — Ler 12 fontes para fugir de digitar 50 palavras"
  },
  {
    "id": "audience_judgment_fear",
    "en": "Imaginary Critic Gaze — Picturing a harsh boss, professor, or internet commenter reading live",
    "ko": "가상 비평가 시선 — 까다로운 상사·교수·독자가 실시간으로 평가하는 상상을 함",
    "zh": "想象严厉审稿人盯屏——像有一万个苛刻老板、导师或网友正实时直播审视你的草稿",
    "ja": "厳しい読者の幻影——細かい上司や教授・ネットの批判者が今リアルタイムで見ている気がする",
    "de": "Imaginärer Kritiker-Blick eines strengen Chefs, Profs oder Kommentators beim Tippen",
    "fr": "Regard du juge imaginaire (patron, prof ou commentateur) lisant chaque mot en direct",
    "es": "Mirada del Crítico Imaginario — Imaginar un jefe, profesor o lector severo mirando en vivo",
    "pt": "Olhar do Crítico Imaginário — Imaginar chefe, professor ou leitor severo assistindo ao vivo"
  },
  {
    "id": "blank_white_canvas",
    "en": "Empty Document Terror — Facing a stark blank screen with zero messy outline bullets",
    "ko": "하얀 백지 위압감 — 거친 뼈대 키워드 하나 없이 텅 빈 문서만 바라봄",
    "zh": "面对惨白空页无纲可依——连3条最丑的骨架关键词都没列，直面一页空白发怵",
    "ja": "真っ白な紙面の威圧感——雑な構成メモ3行すら置かないまま白紙と睨めっこしている",
    "de": "Schneeweiße Seite ohne 3 grobe Stichworte als Gerüst wirkt schlicht einschüchternd",
    "fr": "Page blanche intimidante abordée sans même 3 points d’ossature brouillons",
    "es": "Terror al Documento Vacío — Mirar una pantalla blanca sin un solo esquema sucio",
    "pt": "Pavor da Tela Vazia — Encarar documento branco sem nenhum tópico rascunhado"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Strong Blank-Page Freeze — Type \"[TK]\" Placeholders, Start at Section 2 & Ban Backspace for 5 Min",
      "D": "Cognitive writing studies show drafting (divergent) and editing (convergent) compete for working memory. Trying to do both simultaneously stalls output; writing a deliberately ugly 5-minute draft gets clay onto the wheel so editing becomes effortless.",
      "S": "\"Permission granted to write the worst first draft of my life for 5 minutes. I can always edit a messy page—I can never edit a blank one.\"",
      "L": [
        "Skip the intro completely—type \"[INTRO LATER]\" and write 3 messy bullets for the easiest middle point.",
        "Talk it out like texting a smart friend (\"Basically what I’m trying to say is...\") for 5 minutes with ZERO Backspace.",
        "Use \"[TK]\" for any missing stat or link so you never leave the document to open browser rabbit holes."
      ]
    },
    "ko": {
      "T": "백지 마비 높음 — 첫 문장은 건너뛰고 본문 중간부터 5분간 백스페이스 금지로 쏟아내세요",
      "D": "인지 글쓰기 연구에 따르면 초안 쓰기(발산)와 퇴고(수렴)를 동시에 하려 들면 작업 기억이 충돌해 멈춰 버립니다. 일부러 엉성한 5분 초안을 먼저 쏟아내면 이후 다듬기는 훨씬 쉬워집니다.",
      "S": "\"지금 5분은 내 인생에서 가장 엉성한 초안을 써도 좋다. 지저분한 문장은 고칠 수 있지만, 백지는 고칠 수 없다.\"",
      "L": [
        "서론은 과감히 건너뛰고 \"[서론 나중에]\"라 적은 뒤 가장 쓰기 쉬운 중간 내용부터 3줄 적으세요.",
        "친한 친구에게 카톡으로 설명하듯(\"쉽게 말하면 핵심은 이거야...\") 5분간 백스페이스 없이 타이핑하세요.",
        "정확한 수치나 출처가 막히면 검색하러 나가지 말고 \"[확인]\" 표시만 넣고 계속 쓰세요."
      ]
    },
    "zh": {
      "T": "重度空白页冻结——打上“[TK]占位符”，从第2节直接开写并禁退格5分钟",
      "D": "认知写作研究证实：发散起草与收敛改稿争夺同一份工作记忆。同时干两件事必然卡死；先允许自己花5分钟写出故意很丑的初稿把泥巴丢上转盘，后面的润色其实轻松极了。",
      "S": "“现在正式批准我在未来5分钟内写出这辈子最烂最乱的初稿。凌乱的一页纸总能改漂亮——但纯白一页纸永远改不出来。”",
      "L": [
        "彻底跳过开场引言——直接打上“[开头回头再补]”，挑中间最熟悉的一段先敲3条粗暴要点",
        "像给聪明朋友发微信一样口语碎碎念（“其实我真正想讲的是……”），连续打5分钟绝不按Backspace删字",
        "遇到缺失数据、引文或链接一律随手敲一个“[TK]”占位跳过去，绝不切出文档开浏览器黑洞"
      ]
    },
    "ja": {
      "T": "強い白紙フリーズ——「［要確認］」仮置き＋第2章スタート＋5分間バックスペース禁止",
      "D": "認知ライティング研究では、発散（書くこと）と収束（直すこと）は同じワーキングメモリを奪い合うため、同時に行うと手が止まると分かっています。まずはろくろに粘土を乗せましょう。",
      "S": "「これから5分間、人生で一番雑で下手な初稿を書いてよいと許可する。散らかった下書きは直せるが、白紙は編集できない。」",
      "L": [
        "導入文は完全に飛ばし「［冒頭あとで］」と書いて、一番書きやすい中盤の3点から打ち始める",
        "賢い友人にLINEで話しかける口調（「要するに言いたいのは…」）でバックスペース禁止のまま5分打つ",
        "足りない数字やリンクはその場で調べず「［TK］」と仮文字を入れてブラウザ検索脱線を防ぐ"
      ]
    },
    "de": {
      "T": "Starke Schreib-Starre — „[TK]“-Platzhalter tippen, in Teil 2 starten & Rücktaste 5 Min. verbannen",
      "D": "Schreibforschung zeigt: Rohes Entwerfen (divergent) und Redigieren (konvergent) konkurrieren um denselben Arbeitsspeicher. 5 Min. bewusst hässlich schreiben legt erst den Ton auf die Scheibe.",
      "S": "„Hiermit erlaubt: die schlechteste Rohfassung meines Lebens für 5 Minuten. Eine unordentliche Seite lässt sich polieren — eine leere nie.“",
      "L": [
        "Einleitung komplett überspringen („[INTRO SPÄTER]“) & 3 grobe Punkte für den leichtesten Mittelteil tippen",
        "5 Minuten schreiben, als würdest du einem klugen Freund chatten („Kurz gesagt meine ich…“), ohne Rücktaste",
        "Fehlende Zahlen oder Links strikt als „[TK]“ markieren statt im Browser abzudriften"
      ]
    },
    "fr": {
      "T": "Forte page blanche — Tapez des « [TK] », attaquez la section 2 & bannissez Retour 5 min",
      "D": "Les études cognitives sur l’écriture montrent que rédiger et corriger se disputent la même mémoire de travail. Écrire volontairement un jet brouillon de 5 min débloque aussitôt la suite.",
      "S": "« Permission accordée d’écrire le pire premier jet de ma vie pendant 5 minutes : on corrige toujours une page brouillonne, jamais une page blanche. »",
      "L": [
        "Sauter totalement l’intro (« [INTRO PLUS TARD] ») et taper 3 points faciles pour le milieu",
        "Écrire 5 min comme en parlant par message à un ami (« En gros ce que je veux dire c’est… ») sans touche Retour",
        "Utiliser « [TK] » pour tout chiffre ou lien manquant afin de ne jamais quitter la page pour fouiller le web"
      ]
    },
    "es": {
      "T": "Bloqueo Fuerte — Usa \"[PD]\" para Huecos, Empieza en Sección 2 y Prohíbe Borrar 5 Min",
      "D": "Estudios cognitivos de escritura muestran que redactar (divergente) y editar (convergente) compiten por la memoria de trabajo. Intentar ambos a la vez frena todo; un borrador deliberadamente feo pone arcilla en el torno.",
      "S": "\"Permiso concedido para escribir el peor primer borrador durante 5 minutos. Siempre se edita una página sucia; jamás una en blanco.\"",
      "L": [
        "Salta la introducción por completo: escribe \"[INTRO LUEGO]\" y pon 3 viñetas sueltas del punto medio más fácil.",
        "Redacta como enviando un audio a un amigo inteligente (\"Básicamente lo que quiero decir es...\") 5 min SIN Backspace.",
        "Escribe \"[DATO]\" en cualquier cifra o cita faltante para no abrir pestañas que roben el hilo."
      ]
    },
    "pt": {
      "T": "Bloqueio Forte — Use \"[VER]\" nos Furos, Comece na Seção 2 e Proíba Apagar por 5 Min",
      "D": "Estudos cognitivos de escrita mostram que rascunhar (divergente) e editar (convergente) disputam memória de trabalho. Fazer os dois juntos trava tudo; um rascunho feio põe argila na roda.",
      "S": "\"Permissão dada para escrever o pior rascunho da vida por 5 minutos. Sempre dá para editar página bagunçada — nunca página em branco.\"",
      "L": [
        "Pule a introdução — digite \"[INTRO DEPOIS]\" e jogue 3 tópicos rascunhados do meio mais fácil.",
        "Escreva como quem manda áudio a um amigo (\"Na real o que quero dizer é...\") 5 min SEM Backspace.",
        "Digite \"[VER]\" no lugar de qualquer dado ou link faltante para não abrir abas que quebram o fluxo."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Warming Up — Drop 3 Skeleton Bullets Before Drafting Prose",
      "D": "Once three rough headers exist on screen, the blank-page spell breaks immediately.",
      "S": "\"Bullets first, ugly draft second, crisp polish last.\"",
      "L": [
        "Write 3 ugly section headers in 60 seconds.",
        "Keep research tabs closed during the 10-min draft.",
        "Polish only after reaching the bottom of the page."
      ]
    },
    "ko": {
      "T": "시동 직전 — 문장을 쓰기 전 뼈대 키워드 3줄부터 던져 놓으세요",
      "D": "화면에 거친 소제목 3개만 올라가도 백지 공포의 80%가 즉시 사라집니다.",
      "S": "\"1단계 뼈대 3줄 → 2단계 거친 초안 → 3단계 퇴고로 완전히 분리한다.\"",
      "L": [
        "60초 안에 거친 소제목 3개만 먼저 적으세요.",
        "10분 초안 작성 동안은 참고 탭을 닫아 두세요.",
        "끝 문장까지 도달한 뒤에야 첫 문장을 다듬으세요."
      ]
    },
    "zh": {
      "T": "正在热身——正文动笔前先甩3个骨架小标题",
      "D": "屏幕上只要躺着三行粗糙的大纲提纲，空白页的魔咒立刻就破了一大半。",
      "S": "“先甩要点骨架，再狂飙丑草稿，最后才慢悠悠擦亮。”",
      "L": [
        "用60秒先敲出3个长得不怎么好看的段落小标题",
        "这10分钟起草阶段先把所有查资料的网页标签全关掉",
        "彻底写到文章最底端【之后】，再回来打磨修改每一句"
      ]
    },
    "ja": {
      "T": "ウォームアップ段階——本文の前に「雑な骨組み3行」を落とす",
      "D": "画面に3つの粗い見出しが並ぶだけで、白いキャンバスの圧迫感は一気に消えます。",
      "S": "「まず箇条書き、次に粗い下書き、磨き上げは最後。」",
      "L": [
        "60秒以内に不格好でいいので3つの見出し・箇条書きを打ち込む",
        "最初の10分ドラフト中は調べ物用のブラウザタブをすべて閉じる",
        "ページの最後まで書き切ってから初めて整え始める"
      ]
    },
    "de": {
      "T": "Aufwärmphase — Vor dem Fließtext erst 3 Skelett-Stichpunkte setzen",
      "D": "Sobald drei grobe Überschriften auf dem Schirm stehen, verliert das leere Blatt sofort seinen Schrecken.",
      "S": "„Erst Stichpunkte, dann grober Entwurf, ganz am Schluss Feinschliff.“",
      "L": [
        "In 60 Sekunden 3 unschöne Abschnitt-Überschriften tippen",
        "Recherche-Tabs während des 10-Min-Entwurfs geschlossen lassen",
        "Erst korrigieren, nachdem das untere Ende der Seite erreicht ist"
      ]
    },
    "fr": {
      "T": "Mise en chauffe — Posez d’abord 3 puces squelettes avant de rédiger",
      "D": "Dès que trois titres brouillons apparaissent à l’écran, le sort de la page blanche est rompu.",
      "S": "« D’abord l’ossature en puces, ensuite le premier jet brut, enfin la finition. »",
      "L": [
        "Poser 3 titres de sections imparfaits en 60 secondes",
        "Garder les onglets de recherche fermés pendant le premier jet de 10 min",
        "Ne relire et polir qu’une fois arrivé tout en bas de la page"
      ]
    },
    "es": {
      "T": "Calentando Motores — Tira 3 Subtítulos Esqueleto Antes de Redactar",
      "D": "En cuanto hay tres encabezados sucios en pantalla, el hechizo de la página vacía se rompe.",
      "S": "\"Viñetas primero, borrador feo después, pulido nítido al final.\"",
      "L": [
        "Escribe 3 títulos provisionales en 60 segundos.",
        "Mantén cerradas las pestañas de investigación durante el bloque de 10 minutos.",
        "Corrige solo tras llegar al final de la página."
      ]
    },
    "pt": {
      "T": "Aquecendo — Jogue 3 Subtítulos Esqueleto Antes de Escrever Parágrafos",
      "D": "Assim que três títulos rascunhados aparecem na tela, o feitiço da página vazia quebra na hora.",
      "S": "\"Tópicos primeiro, rascunho feio depois, acabamento limpo por último.\"",
      "L": [
        "Escreva 3 cabeçalhos provisórios em 60 segundos.",
        "Mantenha abas de pesquisa fechadas durante o bloco de 10 minutos.",
        "Revise somente após chegar ao pé da página."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Smooth Drafting Flow — Healthy Creator/Editor Separation",
      "D": "You get words onto the page fast and refine calmly afterward.",
      "S": "\"Momentum first, refinement second.\"",
      "L": [
        "Keep using [TK] placeholders during flow.",
        "Save one unfinished sentence for tomorrow’s easy start.",
        "Celebrate shipped drafts over endless tinkering."
      ]
    },
    "ko": {
      "T": "매끄러운 집필 흐름 — 창작자와 편집자의 역할 분리가 훌륭합니다",
      "D": "초안을 빠르게 쏟아낸 뒤 차분히 다듬는 이상적인 흐름을 갖추고 있습니다.",
      "S": "\"먼저 흐름을 만들고, 나중에 칼을 댄다.\"",
      "L": [
        "[확인] 플레이스홀더로 흐름 끊김을 계속 막으세요.",
        "내일 쉽게 이어 쓰도록 마지막 문장을 반만 남기고 멈춰 보세요.",
        "완벽한 미완성보다 완성해 낸 초안을 칭찬해 주세요."
      ]
    },
    "zh": {
      "T": "顺滑创作流动感——清晰的“创造者 / 编辑”双阶段切换",
      "D": "你能非常快地把思考变成落纸文字，然后再冷静回头雕琢成精品。",
      "S": "“先抓流动推进动能，后做精雕细琢打磨。”",
      "L": [
        "顺流写作卡壳瞬间继续随手用[TK]跳过不断拍子",
        "每天收尾故意留半截明早一眼能接上的顺手句子再停笔",
        "多给自己已经发版写完的成品鼓掌，别无限苛责微调"
      ]
    },
    "ja": {
      "T": "滑らかな執筆フロー——「書く自分」と「直す自分」の上手な分離",
      "D": "素早く言葉を画面へ出し、あとから落ち着いて質を高める理想的な手順ができています。",
      "S": "「まず勢い、あとから推敲。」",
      "L": [
        "集中フロー中の［TK］仮置きテクニックをそのまま続ける",
        "明日の自分すぐ書けるよう未完の1文をあえて残して終える",
        "永遠の手直しより「書き上げて出した数」をしっかり祝う"
      ]
    },
    "de": {
      "T": "Flüssiger Schreibfluss — saubere Trennung von Erzeugen & Redigieren",
      "D": "Du bekommst Gedanken zügig aufs Blatt und schleifst sie danach entspannt rund.",
      "S": "„Erst Bewegung, danach Verfeinerung.“",
      "L": [
        "Während des Schreibflusses weiter [TK]-Platzhalter nutzen",
        "Einen halbfertigen Satz als leichte Rampe für morgen stehen lassen",
        "Fertige Entwürfe stärker feiern als endloses Feintuning"
      ]
    },
    "fr": {
      "T": "Flux fluide — bonne séparation entre créateur et relecteur",
      "D": "Vous couchez vos idées rapidement sur la page avant de les affiner posément ensuite.",
      "S": "« D’abord l’élan, ensuite l’affinage. »",
      "L": [
        "Continuer d’utiliser des repères [TK] sans casser votre rythme",
        "Laisser une phrase entamée pour redémarrer sans effort demain",
        "Célébrer vos brouillons aboutis plutôt que de retoucher sans fin"
      ]
    },
    "es": {
      "T": "Flujo Sólido de Borrador — Buena Separación Creador/Editor",
      "D": "Pones palabras en página rápido y pules con calma después.",
      "S": "\"Impulso primero, refinamiento después.\"",
      "L": [
        "Sigue usando marcadores \"[DATO]\" mientras fluyes.",
        "Deja una oración a medias para arrancar fácil mañana.",
        "Celebra borradores terminados por encima del retoque eterno."
      ]
    },
    "pt": {
      "T": "Fluxo Sólido de Rascunho — Boa Separação Criador/Editor",
      "D": "Você coloca ideias na página rápido e lapida com calma depois.",
      "S": "\"Embalo primeiro, refinamento depois.\"",
      "L": [
        "Continue usando marcações \"[VER]\" durante o fluxo.",
        "Deixe uma frase inacabada para engatar fácil amanhã.",
        "Celebre textos concluídos acima de retoques sem fim."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_blank_page_v1";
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
      window.gtag('event', "blank_page_momentum_complete", {
        tool_slug: "writer-blank-page-momentum-kit",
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
      var shareUrl = "https://dopabrain.com/portal/tools/writer-blank-page-momentum-kit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "writer-blank-page-momentum-kit",
        filename: "dopabrain-writer-blank-page-momentum-kit-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#8b5cf6",
        accent2: "#ec4899"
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
