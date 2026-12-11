/* Multitasking Context-Switch Audit & Single-Thread Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Multitasking Context-Switch Audit & Single-Thread Planner | DopaBrain",
    "metaDesc": "Busy for 8 straight hours yet finishing almost nothing meaningful? Audit 5 attention-residue leaks locally and switch to 3 clean single-thread focus blocks.",
    "kicker": "DEEP WORK • CONTEXT-SWITCH RECOVERY & SINGLE-THREAD PLANNER",
    "heroTitle": "Multitasking Context-Switch Audit & Single-Thread Planner",
    "heroLead": "Busy for 8 straight hours yet finishing almost nothing meaningful? Audit 5 attention-residue leaks locally and switch to 3 clean single-thread focus blocks.",
    "chip1": "5 Switch Leaks",
    "chip2": "3-Block Single-Thread",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR CONTEXT-SWITCHING LEAKS (1 = SINGLE-THREAD, 5 = PING-PONG)",
    "step1Title": "Where is rapid task-switching silently eating your day?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My ONE protected 45-minute single-thread block tomorrow morning (100% local):",
    "ctaBtn": "Build My Single-Thread Focus Schedule",
    "resultBadge": "STEP 2 • YOUR ZERO-RESIDUE SINGLE-THREAD PROTOCOL",
    "noteTitle": "My Protected 45-Min Thread",
    "meterLabel": "Single-Thread Clarity",
    "scriptTitle": "2-Line Team Focus-Block Status Note",
    "stepsTitle": "3 Habits That Cut Attention-Residue Tax in Half",
    "stickyTitle": "Run one distraction-free single-thread sprint right now.",
    "stickySub": "Launch Free Pomodoro Focus Timer",
    "stickyBtn": "Start Single-Thread →",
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
    "title": "멀티태스킹 전환 비용 점검 & 단일 스레드 3블록 집중 플래너 | DopaBrain",
    "metaDesc": "하루 8시간 쉴 새 없이 바빴는데 정작 끝낸 핵심 일이 없나요? 5가지 주의 잔류(Context Switch) 누수를 점검하고 하루 3개의 깔끔한 단일 스레드 집중 블록으로 재설계하세요.",
    "kicker": "싱글태스킹 · 멀티태스킹 전환 비용 점검 & 단일 스레드 집중 설계",
    "heroTitle": "멀티태스킹 전환 비용 점검 & 단일 스레드 3블록 집중 플래너",
    "heroLead": "하루 8시간 쉴 새 없이 바빴는데 정작 끝낸 핵심 일이 없나요? 5가지 주의 잔류(Context Switch) 누수를 점검하고 하루 3개의 깔끔한 단일 스레드 집중 블록으로 재설계하세요.",
    "chip1": "5가지 전환 누수",
    "chip2": "단일 스레드 3블록",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 멀티태스킹·작업 전환 비용 점검 (1 = 단일 집중, 5 = 수시 전환)",
    "step1Title": "하루 집중 시간을 가장 많이 갉아먹는 작업 전환 패턴은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 내일 오전 딱 1개만 몰입할 45분 단일 스레드 작업 (100% 로컬):",
    "ctaBtn": "내 단일 스레드 집중 스케줄 보기",
    "resultBadge": "2단계 • 전환 피로를 줄이는 단일 스레드 프로토콜",
    "noteTitle": "내일 오전 45분 단일 스레드",
    "meterLabel": "단일 집중 명료도",
    "scriptTitle": "방해받지 않고 45분 집중하기 위한 팀 상태 안내 1줄",
    "stepsTitle": "주의 잔류(전환 피로)를 절반으로 줄이는 3가지 습관",
    "stickyTitle": "지금 바로 방해 없는 단일 스레드 집중 타이머를 시작해 보세요.",
    "stickySub": "무료 집중 타이머 바로가기",
    "stickyBtn": "단일 집중 시작 →",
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
    "title": "多任务切换损耗审计与单线程专注重建 | DopaBrain",
    "heroTitle": "多任务切换损耗审计与单线程专注重建",
    "heroLead": "人脑并不存在真正并行处理。在本地排查5大上下文频繁打断源，估算每日注意力残留黑洞，打造45分钟零切换单线程专注块。",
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
    "metaDesc": "忙了一整天却什么大块产出都没有？本地排查5大多任务切换损耗点，计算注意力残留成本并恢复45分钟单线程心流。",
    "kicker": "深度工作 • 多任务上下文切换审计",
    "chip1": "5大切换损耗",
    "chip2": "45分钟单线程",
    "step1Badge": "第 1 步 • 评估日常任务切换频率（1 = 很少打断，5 = 频繁跳跃）",
    "step1Title": "是什么把你的一整天切成了碎片化的“忙碌假象”？",
    "step1Sub": "所有输入仅存在本地浏览器中，安全无痕。",
    "inputLabel": "选填：我接下来45分钟只锁死完成的那唯一1件事（100%本地）：",
    "ctaBtn": "审计我的切换损耗成本",
    "resultBadge": "第 2 步 • 你的单线程焦点找回方案",
    "noteTitle": "本轮45分钟唯一单线程任务",
    "meterLabel": "单线程深度专注力",
    "scriptTitle": "防中断自保过渡语",
    "stepsTitle": "用纸笔“分心停靠区”消灭注意力残留的3个步骤",
    "stickyTitle": "准备开启45分钟零切换、纯单线程深度计时吗？",
    "stickySub": "打开免费番茄专注计时器锁定单线程时段",
    "stickyBtn": "45分钟心流 →"
  },
  "ja": {
    "title": "マルチタスク切り替えコスト診断＆シングルタスク再設計 | DopaBrain",
    "heroTitle": "マルチタスク切り替えコスト診断＆単一集中設計",
    "heroLead": "人間の脳は本当の意味での同時処理ができません。5つの切り替え損失要因をローカルで点検し、注意残余をなくす45分単一タスク枠を組み立てます。",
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
    "metaDesc": "1日中忙しかったのに何も完了していない感覚はありませんか？5つの注意切り替え損失をローカル診断し、45分単一スレッド集中を取り戻します。",
    "kicker": "ディープワーク • コンテキスト切替コスト診断",
    "chip1": "5つの損失源",
    "chip2": "45分単一集中",
    "step1Badge": "STEP 1 • タスク切り替えの頻度を評価（1 = 一貫、5 = 頻繁）",
    "step1Title": "どの習慣があなたの「1日のやり切り感」を奪っていますか？",
    "step1Sub": "回答とタスクメモはブラウザ内にのみ保存され、外部へ送信されません。",
    "inputLabel": "任意：これから45分間、他の全てを閉じて終わらせる唯一の1タスク（100% ローカル）：",
    "ctaBtn": "切り替えコストを診断する",
    "resultBadge": "STEP 2 • 単一スレッド集中を取り戻す行動プラン",
    "noteTitle": "45分間ロックする唯一タスク",
    "meterLabel": "シングルタスク集中度",
    "scriptTitle": "中断しないための引き継ぎメモ例",
    "stepsTitle": "紙の「気散りパーキングメモ」で集中を取り戻す3ステップ",
    "stickyTitle": "45分タイマーをセットして今すぐ1タスクだけ完了させますか？",
    "stickySub": "無料のポモドーロ集中タイマーを開く",
    "stickyBtn": "45分集中 →"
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
    "title": "Auditoría de Multitarea y Plan Monohilo | DopaBrain",
    "heroTitle": "Auditoría de Cambio de Contexto en Multitarea y Plan Monohilo",
    "heroLead": "¿8 horas saltando entre chats y tareas sin acabar lo clave? Diagnostica 5 fugas de residuo atencional en local y protege 3 bloques limpios de enfoque.",
    "metaDesc": "¿Ocupado 8 horas seguidas pero terminando casi nada importante? Audita 5 fugas por cambio de contexto en local y pasa a 3 bloques limpios de una sola tarea.",
    "kicker": "TRABAJO PROFUNDO • RECUPERACIÓN MONOHILO",
    "chip1": "5 Fugas de Cambio",
    "chip2": "3 Bloques Monohilo",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TUS FUGAS DE CAMBIO DE CONTEXTO (1 = MONOHILO, 5 = PING-PONG)",
    "step1Title": "¿Dónde te está devorando el día el cambio rápido de tareas?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Mi ÚNICO bloque protegido de 45 min mañana por la mañana (100 % local):",
    "ctaBtn": "Crear mi Horario Monohilo de Enfoque",
    "resultBadge": "PASO 2 • TU PROTOCOLO MONOHILO SIN RESIDUO ATENCIONAL",
    "noteTitle": "Mi Hilo Protegido de 45 Minutos",
    "meterLabel": "Claridad Monohilo",
    "scriptTitle": "Mensaje de Estado de 2 Líneas Para el Equipo",
    "stepsTitle": "3 Hábitos Que Reducen a la Mitad el Costo de Cambiar de Contexto",
    "stickyTitle": "Ejecuta un sprint de una sola tarea sin distracciones ahora mismo.",
    "stickySub": "Abrir Temporizador Pomodoro de Enfoque",
    "stickyBtn": "Empezar Bloque →"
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
    "title": "Auditoria de Multitarefa e Plano de Foco Único | DopaBrain",
    "heroTitle": "Auditoria de Multitarefa e Planejador de Tarefa Única",
    "heroLead": "8 horas ocupado sem avançar no que realmente importa? Mapeie 5 vazamentos de atenção localmente e proteja 3 blocos de foco em linha única.",
    "metaDesc": "Ocupado 8 horas seguidas sem concluir quase nada importante? Audite 5 vazamentos de troca de contexto localmente e passe para 3 blocos limpos de tarefa única.",
    "kicker": "FOCO PROFUNDO • TROCA DE CONTEXTO E THREAD ÚNICA",
    "chip1": "5 Vazamentos de Troca",
    "chip2": "3 Blocos Únicos",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SUAS TROCAS DE CONTEXTO (1 = ÚNICA TAREFA, 5 = PINGUE-PONGUE)",
    "step1Title": "Onde as trocas rápidas de tarefa estão engolindo seu dia em silêncio?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Meu ÚNICO bloco protegido de 45 min amanhã cedo (100 % local):",
    "ctaBtn": "Montar Agenda de Foco Único",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE THREAD ÚNICA SEM RESÍDUO",
    "noteTitle": "Meu Bloco Protegido de 45 Minutos",
    "meterLabel": "Clareza de Foco Único",
    "scriptTitle": "Status Curto de Bloco Focado Para a Equipe",
    "stepsTitle": "3 Hábitos Que Cortam pela Metade o Custo da Troca de Contexto",
    "stickyTitle": "Rode um sprint focado em tarefa única sem distrações agora.",
    "stickySub": "Abrir Timer Pomodoro Gratuito",
    "stickyBtn": "Iniciar Foco →"
  },
  "de": {
    "title": "Multitasking-Wechselkosten-Audit & Single-Thread-Planer | DopaBrain",
    "heroTitle": "Multitasking-Audit & Single-Thread-Fokusplaner",
    "heroLead": "Unser Gehirn verarbeitet komplexe Aufgaben seriell. Bewerte 5 häufige Wechselkosten-Fallen lokal und baue deinen geschützten 45-Minuten-Einzelspur-Block.",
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
    "metaDesc": "Den ganzen Tag beschäftigt, aber abends kaum etwas abgeschlossen? Analysiere 5 Kontextwechsel-Treiber lokal für 45-Min-Single-Thread-Fokus.",
    "kicker": "DEEP WORK • KONTEXTWECHSEL-AUDIT",
    "chip1": "5 Wechsel-Fallen",
    "chip2": "45-Min-Einzelspur",
    "step1Badge": "SCHRITT 1 • WECHSEL-HÄUFIGKEIT PRÜFEN (1 = RUHIG, 5 = ZERFLÜCKT)",
    "step1Title": "Was zerschneidet deinen Arbeitstag in teure Kontextwechsel?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Die EINE Sache, an der ich die nächsten 45 Min. allein arbeite (100 % lokal):",
    "ctaBtn": "Meine Wechselkosten prüfen",
    "resultBadge": "SCHRITT 2 • DEIN SINGLE-THREAD-ERHOLUNGSPLAN",
    "noteTitle": "Meine gewählte 45-Min-Einzelaufgabe",
    "meterLabel": "Single-Thread-Fokustiefe",
    "scriptTitle": "1-Zeilen-Notiz vor jedem unvermeidbaren Switch",
    "stepsTitle": "3 Methoden gegen Attention Residue im Arbeitsalltag",
    "stickyTitle": "45-Minuten-Timer ohne Chat-Wechsel direkt starten?",
    "stickySub": "Kostenlosen Pomodoro-Timer öffnen",
    "stickyBtn": "45m Deep Focus →"
  },
  "fr": {
    "title": "Audit Coût du Multitâche & Plan Mono-Tâche | DopaBrain",
    "heroTitle": "Audit Coût du Multitâche & Mono-Tâche",
    "heroLead": "Le cerveau ne fait pas de vrai multitâche cognitif. Évaluez 5 sources d’interruptions en local et protégez un bloc de 45 minutes sur une seule tâche.",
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
    "metaDesc": "Occupé toute la journée mais peu de vrais résultats le soir ? Auditez 5 fuites d’attention par changement de contexte en local pour retrouver 45 min de mono-flux.",
    "kicker": "TRAVAIL PROFOND • AUDIT MULTITÂCHE",
    "chip1": "5 coûts cachés",
    "chip2": "Bloc mono-flux 45m",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES CHANGEMENTS DE CONTEXTE (1 = STABLE, 5 = MORCELÉ)",
    "step1Title": "Qu’est-ce qui fractionne votre journée en micro-interruptions coûteuses ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : L’UNIQUE tâche que je veux boucler pendant les 45 prochaines min (100 % local) :",
    "ctaBtn": "Auditer mes coûts de bascule",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE RECONQUÊTE MONO-TÂCHE",
    "noteTitle": "Mon objectif unique de 45 minutes",
    "meterLabel": "Profondeur de concentration",
    "scriptTitle": "Note de reprise en 1 ligne avant interruption",
    "stepsTitle": "3 habitudes pour éliminer le résidu attentionnel",
    "stickyTitle": "Lancer un bloc de 45 minutes en plein écran sans messagerie ?",
    "stickySub": "Ouvrir notre Minuteur Pomodoro gratuit",
    "stickyBtn": "Bloc 45m →"
  },
  "ru": {
    "title": "Аудит переключений контекста и однозадачный план | DopaBrain",
    "heroTitle": "Аудит переключений контекста и однозадачный план",
    "heroLead": "Снизьте потери от прерываний с 45-минутными блоками и листком для парковки идей.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "मल्टीटास्किंग कॉन्टेक्स्ट-स्विच और सिंगल-थ्रेड प्लानर | DopaBrain",
    "heroTitle": "मल्टीटास्किंग कॉन्टेक्स्ट-स्विच और सिंगल-थ्रेड प्लानर",
    "heroLead": "45-मिनट सिंगल-थ्रेड ब्लॉक और डिस्ट्रैक्शन पार्किंग पैड से एकाग्रता दोगुनी करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Audit Biaya Multitasking & Perencana Fokus Tunggal | DopaBrain",
    "heroTitle": "Audit Biaya Multitasking & Perencana Fokus Tunggal",
    "heroLead": "Potong biaya perpindahan konteks dengan blok fokus 45 menit dan catatan parkir distraksi.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Çoklu Görev Bağlam Değiştirme ve Tek Odak Planlayıcı | DopaBrain",
    "heroTitle": "Çoklu Görev Bağlam Değiştirme ve Tek Odak Planlayıcı",
    "heroLead": "45 dakikalık tek görev blokları ve dikkat park notuyla kesinti maliyetini azaltın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "chat_every_6min",
    "en": "6-Minute Chat Peeking — Interrupting deep work 30 times/day for non-urgent messages",
    "ko": "6분마다 메신저 확인 — 급하지 않은 채팅 때문에 하루 30번 이상 흐름이 끊김",
    "zh": "每5–10分钟就切换去看看聊天软件或邮件红点",
    "ja": "5〜10分おきにチャットや通知をチラ見してしまう",
    "de": "Alle 5–10 Min. kurzer Blick in Chat, Slack oder E-Mails",
    "fr": "Vérifier chat ou e-mails toutes les 5 à 10 minutes",
    "es": "Espiar el chat cada 6 min — Cortar trabajo profundo 30 veces al día por mensajes no urgentes",
    "pt": "Espiar chat a cada 6 min — Interromper foco profundo 30x ao dia por recados não urgentes"
  },
  {
    "id": "dual_monitor_distraction",
    "en": "Second-Screen Temptation — Keeping inbox, news, or video open beside active work",
    "ko": "보조 모니터 유혹 — 작업 화면 옆에 메일·뉴스·영상을 늘 띄워 둠",
    "zh": "副屏开着参考信息或聊天，不断把余光拉偏",
    "ja": "サブ画面のチャットやSNSが常に視界に入り集中が逸れる",
    "de": "Zweitbildschirm-Chats oder Feeds ziehen ständig den Blick ab",
    "fr": "Écran secondaire avec chat ou flux qui capte le regard en continu",
    "es": "Tentación de segunda pantalla — Dejar bandeja, noticias o vídeo abiertos junto a tu tarea",
    "pt": "Tentação da segunda tela — Deixar e-mail, notícias ou vídeo abertos ao lado do trabalho"
  },
  {
    "id": "mid_task_errands",
    "en": "Impulse Micro-Errands — Stopping mid-paragraph to pay a bill or answer a text",
    "ko": "충동 잔심부름 — 문단을 쓰다 갑자기 택배 조회나 답장을 하러 이탈함",
    "zh": "写到一半想起“查个快递/改个小图”就立刻跳出主线",
    "ja": "作業途中に別件を思い出すとすぐ脱線して手を出してしまう",
    "de": "Mitten in der Aufgabe spontan Kleinkram dazwischenschieben",
    "fr": "Couper sa tâche en cours pour une broutille qui passe par la tête",
    "es": "Recados impulsivos a mitad — Parar a medio párrafo para pagar una factura o contestar chat",
    "pt": "Pendências impulsivas no meio — Parar no meio de um parágrafo para pagar boleto ou responder"
  },
  {
    "id": "zero_parking_pad",
    "en": "No Capture Scratchpad — Switching immediately whenever a random thought pops up",
    "ko": "아이디어 주차 메모 부재 — 문득 떠오른 일을 적어 두지 않고 즉시 탭을 바꿈",
    "zh": "脑海冒出杂念直接切窗口查，没用纸笔先记下来",
    "ja": "浮かんだ雑念を紙に逃がさず、すぐ別タブで調べてしまう",
    "de": "Kein Papier-Parkplatz: Spontane Ideen werden sofort gegoogelt",
    "fr": "Aucun bloc-notes papier : chaque idée entraîne un nouvel onglet",
    "es": "Sin libreta de captura — Saltar de ventana en cuanto aparece una idea suelta",
    "pt": "Sem bloquinho de captura — Trocar de tela na hora sempre que surge uma ideia aleatória"
  },
  {
    "id": "unbatched_admin",
    "en": "Sprinkled Admin Chaos — Mixing tiny 2-minute tasks throughout peak morning energy",
    "ko": "오전 잡무 혼재 — 두뇌가 가장 맑은 오전에 자잘한 2분 잡무를 섞어 처리함",
    "zh": "零碎审批、表格填报和私信散落在全天每个小时",
    "ja": "雑務・承認・返信を1日中バラバラに差し込んで処理する",
    "de": "Kleinst-Admin & Rückfragen über jede Stunde des Tages verteilt",
    "fr": "Tâches administratives et messages éparpillés sur chaque heure",
    "es": "Caos de micro-trámites — Mezclar recados de 2 minutos en tu pico energético de la mañana",
    "pt": "Admin picotado — Misturar microtarefas de 2 minutos no seu pico de energia da manhã"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Heavy Context-Switch Tax — Protect One 45-Min Morning Block + Keep a Paper Capture Pad",
      "D": "Sophie Leroy’s attention-residue research and Gloria Mark’s interruption studies show each unscheduled switch takes 15–23 minutes to regain full depth. Protecting just two 45-minute single-thread blocks daily doubles real output.",
      "S": "\"Heads-down on [Project] until 10:30 AM (notifications paused)—will catch up on all messages right at 10:30!\"",
      "L": [
        "Keep a paper \"Distraction Parking Pad\" next to your keyboard: jot random thoughts down in 3 words instead of switching windows.",
        "Close Slack/mail completely for 45 minutes, then batch ALL tiny replies together in one 15-min admin window.",
        "Finish each focus block by writing 1 line (\"Next micro-step: ...\") so restarting later costs zero mental friction."
      ]
    },
    "ko": {
      "T": "전환 비용 높음 — 오전 45분 단일 블록 잠금 + 옆에 종이 \"떠오른 일 주차장\" 메모를 두세요",
      "D": "소피 르로이(Attention Residue)와 글로리아 마크의 연구에 따르면 예고 없는 작업 전환 1회당 깊은 몰입 복구에 15~23분이 듭니다. 하루 45분 단일 블록 2개만 지켜도 실질 산출물이 2배로 늘어납니다.",
      "S": "\"[핵심 업무] 집중 작업으로 오전 10시 30분까지 알림을 잠시 꺼 둡니다. 10시 반에 메시지 일괄 확인하겠습니다!\"",
      "L": [
        "키보드 옆에 \"잡생각 주차 메모지\"를 두고 떠오른 일은 탭을 바꾸지 말고 3단어만 적어 둔 뒤 계속 작업하세요.",
        "45분간 메신저·메일 창을 완전히 닫고, 직후 15분 잡무 배치 창에서 답장을 몰아 처리하세요.",
        "블록을 마칠 때 \"다음 첫 행동 1줄\"을 남겨 두면 나중에 이어서 할 때 시동 비용이 0이 됩니다."
      ]
    },
    "zh": {
      "T": "高切换损耗警报——立刻恢复45分钟单线程块",
      "D": "Sophie Leroy与Gloria Mark研究证明，被打断后完全重回专注平均需15–23分钟。别在伪忙碌中耗尽能量。",
      "S": "“我先把突发念头写上便利贴，把这45分钟主线做完再集中看那张纸。”",
      "L": [
        "键盘旁放一张纸质“分心停靠垫”：冒出杂事写纸上，绝不新开标签页",
        "每天上午固定1个45分钟全屏只开1个文件、彻底退出聊天窗口的专注块",
        "离开手头任务前用1行字写明“回来第一句/下一步写什么”"
      ]
    },
    "ja": {
      "T": "切替コスト過多——今日から45分単一スレッドを死守",
      "D": "Sophie LeroyとGloria Markの研究では、一度中断された集中が元の深さに戻るまで平均15〜23分かかります。",
      "S": "「浮かんだ別件は付箋に書き留め、この45分の本丸が終わってからまとめて見る。」",
      "L": [
        "PC横に紙の「気散りパーキングメモ」を置き、検索欲を紙へ逃がす",
        "毎日45分間だけチャットを閉じ、作業ファイル1枚だけを全画面にする",
        "席を立つ前に「戻る時はここから始める」と1行残すルールを作る"
      ]
    },
    "de": {
      "T": "Hoher Wechsel-Verlust — 45-Min-Einzelspur sofort schützen",
      "D": "Nach Sophie Leroy und Gloria Mark kostet jede Unterbrechung 15–23 Minuten Anlaufzeit durch Attention Residue.",
      "S": "„Spontane Gedanken kommen erst auf meinen Papier-Block — erst nach 45 Minuten wird geschaltet.“",
      "L": [
        "Papier-„Parkplatz“-Zettel neben die Tastatur legen (keine neuen Tabs)",
        "Täglich einen 45-Min-Block mit nur 1 Fenster & beendetem Chat-Client",
        "Vor jedem nötigen Wechsel 1 Zeile zum genauen Wiedereinstieg notieren"
      ]
    },
    "fr": {
      "T": "Hémorragie attentionnelle — restaurez un bloc 45 min mono-tâche",
      "D": "Selon Sophie Leroy et Gloria Mark, chaque interruption crée un résidu d’attention coûtant 15 à 23 minutes de reprise.",
      "S": "« Je note cette idée sur mon papier-parking et je ne quitte pas mon document pendant 45 minutes. »",
      "L": [
        "Poser un papier-parking près du clavier pour noter sans ouvrir d’onglet",
        "Tenir 1 bloc de 45 min par jour avec 1 seule fenêtre et le chat fermé",
        "Noter 1 ligne de point de reprise avant toute pause forcée"
      ]
    },
    "es": {
      "T": "Impuesto alto por cambio — Protege 1 bloque matinal de 45 min + libreta física al lado",
      "D": "Sophie Leroy y Gloria Mark demostraron que cada interrupción cuesta 15–23 min para recuperar profundidad. Proteger solo dos bloques diarios de 45 min en tarea única duplica la entrega real.",
      "S": "«Enfocado en [Proyecto] hasta las 10:30 AM (avisos en pausa) — respondo todos los mensajes juntos a las 10:30.»",
      "L": [
        "Ten una hoja física «Aparcamiento» junto al teclado: anota en 3 palabras cualquier idea suelta en vez de cambiar de ventana.",
        "Cierra Slack/correo 45 min y agrupa TODAS las respuestas breves luego en un bloque de 15 min.",
        "Termina cada bloque escribiendo 1 línea («Siguiente micro-paso: …») para retomar después sin fricción."
      ]
    },
    "pt": {
      "T": "Taxa alta de troca — Blinde 1 bloco de 45 min cedo + bloquinho de papel ao lado",
      "D": "Pesquisas de Sophie Leroy e Gloria Mark mostram que cada interrupção exige 15–23 min para retomar profundidade. Proteger dois blocos de 45 min por dia em tarefa única dobra a entrega real.",
      "S": "«Focado em [Projeto] até 10h30 (notificações pausadas) — respondo todas as mensagens às 10h30!»",
      "L": [
        "Deixe um bloquinho de papel ao lado do teclado: anote ideias aleatórias em 3 palavras sem trocar de aba.",
        "Feche chat e e-mail por 45 min, depois responda tudo de uma vez numa janela de 15 min.",
        "Termine cada bloco anotando 1 linha («Próximo micropasso: …») para retomar sem atrito."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Switching — Batch Small Admin Into Two Daily Windows",
      "D": "Moving tiny pings out of your morning peak immediately unlocks smoother flow.",
      "S": "\"Deep work first, admin batch second.\"",
      "L": [
        "Mute desktop popups during morning focus.",
        "Park side ideas on paper until break time.",
        "Keep one active app full-screen."
      ]
    },
    "ko": {
      "T": "중간 전환 빈도 — 자잘한 잡무만 하루 2번 배치 창으로 묶어 주세요",
      "D": "오전 골든타임에서 자잘한 알림만 분리해도 몰입도가 크게 좋아집니다.",
      "S": "\"오전엔 굵직한 단일 집중, 잡무는 정해진 시간에 한꺼번에.\"",
      "L": [
        "오전 집중 시간엔 데스크톱 팝업 알림을 꺼 두세요.",
        "옆길 아이디어는 쉬는 시간까지 종이에만 모아 두세요.",
        "지금 작업하는 앱 1개만 화면에 띄워 보세요."
      ]
    },
    "zh": {
      "T": "把零碎杂务打包，留住上午完整黄金块",
      "D": "你的深度工作能力还在，只是下午的零碎审批和私信在不知不觉啃食你的连续时间。",
      "S": "“上午保留单线程做核心产出，下午茶后专门开启30分钟批量消灭杂务。”",
      "L": [
        "在日历上明确区分“深潜时段”和“杂务打包时段”",
        "做主要项目时使用全屏模式隐藏通知与副屏闲杂信息",
        "把每日必做小事合并到两个15分钟批处理时段里"
      ]
    },
    "ja": {
      "T": "雑務をひとまとめにして午前の深掘りを守る段階",
      "D": "集中力自体は保たれていますが、午後の細切れ連絡や事務作業が時間を少しずつ削っています。",
      "S": "「午前はコア作業を単一スレッドで進め、雑務は午後の固定枠にまとめる。」",
      "L": [
        "1日2回、細かい連絡・申請をまとめて捌くバッチ枠を置く",
        "メイン作業中は通知とサブ画面を完全に隠す",
        "新しいタスクを開く前に前の1件に区切りマークをつける"
      ]
    },
    "de": {
      "T": "Kleinkram bündeln & Vormittagsblock verteidigen",
      "D": "Deine Fokusfähigkeit ist intakt, aber verstreuter Admin-Kleinkram zersplittert den Nachmittag.",
      "S": "„Tiefe Arbeit läuft am Stück; Admin-Fragen landen im festen Nachmittags-Batch.“",
      "L": [
        "Alle Mini-Aufgaben auf zwei feste 15-Min-Fenster pro Tag bündeln",
        "Bei Hauptaufgaben Vollbildmodus aktivieren",
        "Zwischen Aufgaben 60 Sekunden bewussten Abschluss setzen"
      ]
    },
    "fr": {
      "T": "Regrouper l’administratif pour défendre vos blocs profonds",
      "D": "Votre concentration tient bon, mais les micro-tâches dispersées grignotent votre après-midi.",
      "S": "« Le travail de fond se fait en continu ; les broutilles attendent la plage groupée. »",
      "L": [
        "Regrouper les petites tâches sur deux fenêtres de 15 min par jour",
        "Travailler en mode plein écran sur les dossiers principaux",
        "Prendre 60 secondes de clôture entre deux gros sujets"
      ]
    },
    "es": {
      "T": "Cambio moderado — Agrupa tareas administrativas en dos horarios diarios",
      "D": "Sacar pequeños avisos de tu pico de la mañana libera fluidez continua al instante.",
      "S": "«Trabajo profundo primero, bloque de mensajes después.»",
      "L": [
        "Silencia avisos de escritorio durante el enfoque de mañana.",
        "Estaciona ideas laterales en papel hasta el descanso.",
        "Mantén una sola app activa en pantalla completa."
      ]
    },
    "pt": {
      "T": "Troca moderada — Agrupe pequenas tarefas admin em duas janelas do dia",
      "D": "Tirar pingos pequenos do seu pico matinal destrava fluxo contínuo imediatamente.",
      "S": "«Foco profundo primeiro, respostas em lote depois.»",
      "L": [
        "Silencie pop-ups da área de trabalho durante a manhã.",
        "Anote ideias paralelas no papel até o intervalo.",
        "Use apenas um aplicativo aberto em tela cheia."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Single-Thread Mastery — Clean, High-Leverage Focus",
      "D": "Your focus boundaries protect deep thinking and calm evenings.",
      "S": "\"One thread at a time finishes twice as fast.\"",
      "L": [
        "Keep defending your morning focus block.",
        "Continue batching chat & email cleanly.",
        "Protect short offline breaks between sprints."
      ]
    },
    "ko": {
      "T": "단일 스레드 달인 — 전환 손실 없는 높은 몰입력을 유지 중입니다",
      "D": "주의 잔류 없이 깔끔한 집중과 여유로운 마무리를 모두 지키고 있습니다.",
      "S": "\"한 번에 한 가닥씩 풀면 결국 두 배 더 빨리 끝난다.\"",
      "L": [
        "오전 핵심 집중 블록을 꾸준히 지켜 나가세요.",
        "메신저·메일 일괄 처리 리듬을 유지하세요.",
        "스프린트 사이 짧은 화면 휴식도 꼭 챙기세요."
      ]
    },
    "zh": {
      "T": "出色单线程掌控力——高质量心流节拍",
      "D": "你深知深度产出靠的是减少切换而非拉长工时，能稳稳把任务一件件推过终点线。",
      "S": "“一次做透一件事，比同时开工五件事更快也更轻松。”",
      "L": [
        "继续把全天最核心产出的第一个小时完全留给自己",
        "保持工作结束后留“明日首步备忘”的清晰收尾",
        "定期审视日历拒绝不必要的碎片化同步会"
      ]
    },
    "ja": {
      "T": "優れたシングルタスク力——質の高いフロー状態",
      "D": "労働時間ではなく「切り替えを減らすこと」が成果を生むと体得できています。",
      "S": "「5つを同時に進めるより、1つずつ終わらせる方がずっと速くて楽。」",
      "L": [
        "朝の最初の1時間を必ず核心タスクへ充てる習慣を継続",
        "作業終わりに明日の最初の一歩をメモして閉じる",
        "不要な細切れミーティングを適宜整理して余白を守る"
      ]
    },
    "de": {
      "T": "Starke Single-Thread-Disziplin — Flow-Rhythmus halten",
      "D": "Du schützt tiefe Arbeitsphasen konsequent vor Zerstückelung und bringst Dinge sauber zu Ende.",
      "S": "„Eine Sache sauber abschließen schlägt fünf halb offene Baustellen.“",
      "L": [
        "Die erste Arbeitsstunde weiter für das wichtigste Ergebnis schützen",
        "Tagesabschluss mit klarer 1-Satz-Notiz für morgen beibehalten",
        "Kalender regelmäßig auf unnötige Unterbrecher-Termine prüfen"
      ]
    },
    "fr": {
      "T": "Excellente maîtrise du mono-tâche — rythme de flow solide",
      "D": "Vous protégez efficacement votre attention contre le morcellement et terminez ce que vous engagez.",
      "S": "« Finir une chose à fond va plus vite que d’en entamer cinq à la fois. »",
      "L": [
        "Conserver la première heure de la journée pour le livrable clé",
        "Clôturer la journée par une note claire pour reprendre le lendemain",
        "Protéger votre agenda contre les réunions fragmentées inutiles"
      ]
    },
    "es": {
      "T": "Dominio monohilo — Enfoque limpio y de alto impacto",
      "D": "Tus límites protegen el pensamiento profundo y tardes más despejadas.",
      "S": "«Una tarea a la vez termina el doble de rápido.»",
      "L": [
        "Sigue defendiendo tu bloque matinal de enfoque.",
        "Continúa agrupando correo y chat de forma limpia.",
        "Protege pausas breves offline entre bloques."
      ]
    },
    "pt": {
      "T": "Maestria em tarefa única — Foco limpo e alto impacto",
      "D": "Suas fronteiras protegem o raciocínio profundo e noites tranquilas.",
      "S": "«Uma coisa de cada vez termina duas vezes mais rápido.»",
      "L": [
        "Continue defendendo seu bloco matinal de foco.",
        "Mantenha chats e e-mails agrupados com clareza.",
        "Proteja pausas curtas longe de telas entre blocos."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_context_switch_v1";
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
      window.gtag('event', "context_switch_audit_complete", {
        tool_slug: "multitasking-context-switch-audit",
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
      var shareUrl = "https://dopabrain.com/portal/tools/multitasking-context-switch-audit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "multitasking-context-switch-audit",
        filename: "dopabrain-multitasking-context-switch-audit-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#6366f1",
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
