/* 2-Minute Cognitive Warmup & Attention Primer
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "2-Minute Cognitive Warmup & Attention Primer | DopaBrain",
    "metaDesc": "Jumping straight from noisy messages into deep analysis leaves \"attention residue\" for 20+ minutes. Audit 5 focus leaks locally and run a crisp 2-minute cognitive warmup before deep work.",
    "kicker": "BRAIN TRAINING • 2-MINUTE COGNITIVE FOCUS WARMUP",
    "heroTitle": "2-Minute Cognitive Warmup & Attention Primer",
    "heroLead": "Jumping straight from noisy messages into deep analysis leaves \"attention residue\" for 20+ minutes. Audit 5 focus leaks locally and run a crisp 2-minute cognitive warmup before deep work.",
    "chip1": "5 Focus Leaks",
    "chip2": "2-Min Primer",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR PRE-SESSION ATTENTION RESIDUE (1 = LOCKED IN, 5 = SCATTERED)",
    "step1Title": "What is pulling cognitive RAM away before you start?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Single problem or study chapter I am priming my brain for (100% local):",
    "ctaBtn": "Build My 2-Minute Focus Warmup",
    "resultBadge": "STEP 2 • YOUR 2-MINUTE COGNITIVE ATTENTION PRIMER",
    "noteTitle": "Locked-In Session Target",
    "meterLabel": "Deep-Focus Readiness",
    "scriptTitle": "Pre-Session Launch Cue",
    "stepsTitle": "3 Fast Steps to Clear Attention Residue in 120 Seconds",
    "stickyTitle": "Brain warmed up? Lock into a focused countdown right now",
    "stickySub": "Open the free Pomodoro Focus Timer next",
    "stickyBtn": "Start Timer →",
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
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "2분 두뇌 집중 워밍업 & 주의력 예열 루틴 | DopaBrain",
    "metaDesc": "메신저와 잡무에서 바로 고난도 집중 작업으로 넘어가면 20분 넘게 주의력 잔여물이 남습니다. 5가지 집중 누수를 점검하고 2분 두뇌 예열 루틴으로 몰입 스위치를 켜세요.",
    "kicker": "두뇌 워밍업 · 2분 주의력 전환 & 집중 시동 플래너",
    "heroTitle": "2분 두뇌 집중 워밍업 & 주의력 예열 루틴",
    "heroLead": "메신저와 잡무에서 바로 고난도 집중 작업으로 넘어가면 20분 넘게 주의력 잔여물이 남습니다. 5가지 집중 누수를 점검하고 2분 두뇌 예열 루틴으로 몰입 스위치를 켜세요.",
    "chip1": "5가지 집중 누수",
    "chip2": "2분 예열 루틴",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 작업 직전 주의력 분산 신호 점검 (1 = 몰입 준비, 5 = 산만함)",
    "step1Title": "집중 시작 직전 머릿속 작업기억(RAM)을 가장 많이 차지하는 요소는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 예열 후 바로 몰입할 단일 과제나 학습 챕터 (100% 로컬):",
    "ctaBtn": "내 2분 집중 워밍업 루틴 보기",
    "resultBadge": "2단계 • 2분 두뇌 집중 예열 프로토콜",
    "noteTitle": "몰입 고정 목표",
    "meterLabel": "딥포커스 준비도",
    "scriptTitle": "집중 시작 트리거 문구",
    "stepsTitle": "120초 만에 주의력 잔여물을 비우는 3단계",
    "stickyTitle": "두뇌 예열이 끝났다면 바로 집중 타이머를 켜고 시작할까요?",
    "stickySub": "무료 뽀모도로 타이머로 즉시 몰입 실행",
    "stickyBtn": "타이머 시작 →",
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
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "chip3": "100% 本地隐私",
    "step1Sub": "所有作答与备注仅保存在你的本地浏览器中，绝不上传至任何服务器。",
    "skip": "跳至工具正文",
    "back": "← Wellness Lab",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制话术",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "编辑与自我觉察声明：",
    "discText": "本交互工作区仅为自我觉察与教育参考工具，不替代临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "服务条款",
    "copied": "已复制定制话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 总结卡片！",
    "title": "2分钟大脑专注热身与注意力清空器 | DopaBrain",
    "heroTitle": "2分钟大脑专注热身与注意力清空器",
    "heroLead": "120秒清除任务切换残留，快速进入深度专注状态。",
    "metaDesc": "从嘈杂消息直接切入深度分析会留下20分钟“注意力残留”。本地排查5项专注漏损，用2分钟清空热身进入专注流。",
    "kicker": "认知热身 • 2分钟大脑专注启动器",
    "chip1": "5项专注漏损",
    "chip2": "2分钟启动",
    "step1Badge": "第1步 • 检查工作前注意力残留（1 = 已就位，5 = 分散杂乱）",
    "step1Title": "开始前，是什么正在占用你的工作记忆空间？",
    "inputLabel": "可选：热身后立刻进入的 1 个核心问题或学习章节（100% 本地）：",
    "ctaBtn": "生成我的 2 分钟专注热身",
    "resultBadge": "第2步 • 你的 2 分钟注意力预热协议",
    "noteTitle": "本轮唯一锁定目标",
    "meterLabel": "深度专注就绪度",
    "scriptTitle": "进入专注前的启动提示语",
    "stepsTitle": "120 秒清空注意力残留的 3 个动作",
    "stickyTitle": "大脑热身好了？立即开启专注倒计时进入状态",
    "stickySub": "打开免费番茄钟计时器立刻开始",
    "stickyBtn": "启动计时器 →"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "step1Sub": "回答やメモはお使いのブラウザ内のみに保存され、外部サーバーへ送信されません。",
    "skip": "ツール本文へ",
    "back": "← Wellness Lab",
    "langLabel": "言語：",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 まとめカードを保存 (PNG)",
    "copyBtn": "文面をコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学的フレームワーク・参考文献",
    "discTitle": "編集および自己理解に関するご案内：",
    "discText": "本ツールは教育・自己理解のためのセルフケアツールであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "文面をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 まとめカードを保存しました！",
    "title": "2分間・脳の集中ウォームアップ＆注意リセット | DopaBrain",
    "heroTitle": "2分間・脳の集中ウォームアップ＆注意リセット",
    "heroLead": "作業前の注意残留を120秒で払い、深い集中モードへ切り替えます。",
    "metaDesc": "通知から即座に深い作業へ移ると「注意残留」が20分以上続きます。5つの集中漏れを点検し2分で脳をウォームアップ。",
    "kicker": "脳のウォームアップ • 2分集中プライマー",
    "chip1": "5つの集中漏れ",
    "chip2": "2分プライマー",
    "step1Badge": "ステップ1 • 作業前の注意残留をチェック（1 = 集中準備完了、5 = 散漫）",
    "step1Title": "開始直前、頭の作業メモリ(RAM)を奪っているものは何ですか？",
    "inputLabel": "任意：ウォームアップ後に取り組む1つの課題や章（100%ローカル）：",
    "ctaBtn": "2分間の集中ルーティンを作成",
    "resultBadge": "ステップ2 • 2分間コグニティブ・プライマー",
    "noteTitle": "セッションの単一ターゲット",
    "meterLabel": "ディープフォーカス準備度",
    "scriptTitle": "開始スイッチの短い宣言",
    "stepsTitle": "120秒で注意残留を消す3ステップ",
    "stickyTitle": "ウォームアップ完了？そのまま集中タイマーを始めましょう",
    "stickySub": "無料のポモドーロタイマーですぐに没入",
    "stickyBtn": "タイマー開始 →"
  },
  "es": {
    "title": "Calentamiento Cognitivo de 2 Minutos para Enfoque Profundo | DopaBrain",
    "metaDesc": "Saltar de chats ruidosos directo a análisis profundo deja \"residuo de atención\" por 20+ minutos. Audita 5 fugas de enfoque y ejecuta un calentamiento de 120 segundos.",
    "kicker": "ENTRENAMIENTO MENTAL • CALENTAMIENTO ATENCIONAL DE 2 MIN",
    "heroTitle": "Calentamiento Cognitivo y Preparación de Enfoque en 2 Minutos",
    "heroLead": "Saltar de notificaciones ruidosas directo a pensar profundo deja residuo mental por 20+ minutos. Detecta 5 fugas de atención y despeja la mente en 120 segundos.",
    "chip1": "5 Fugas de enfoque",
    "chip2": "Preparación 2 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU RESIDUO ATENCIONAL PREVIO (1 = ENFOCADO, 5 = DISPERSO)",
    "step1Title": "¿Qué está consumiendo memoria de trabajo antes de empezar?",
    "step1Sub": "Tus datos quedan 100% locales en tu navegador.",
    "inputLabel": "Opcional: El único tema o problema para el que preparo mi mente ahora (100% local):",
    "ctaBtn": "Crear mi calentamiento mental de 2 minutos",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE PREPARACIÓN COGNITIVA DE 2 MINUTOS",
    "noteTitle": "Objetivo único de esta sesión",
    "meterLabel": "Preparación para trabajo profundo",
    "scriptTitle": "Señal de arranque previa a la sesión",
    "stepsTitle": "3 pasos rápidos para limpiar residuo atencional en 120 segundos",
    "stickyTitle": "¿Mente lista? Activa ahora un bloque de cuenta atrás enfocado",
    "stickySub": "Abre gratis el Temporizador Pomodoro",
    "stickyBtn": "Iniciar bloque →",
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
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
  },
  "pt": {
    "title": "Aquecimento Cognitivo de 2 Minutos para Foco Profundo | DopaBrain",
    "metaDesc": "Pular direto de chats agitados para trabalho denso deixa \"resíduo de atenção\" por 20+ minutos. Audite 5 vazamentos e faça um aquecimento de 120 segundos.",
    "kicker": "TREINO COGNITIVO • AQUECIMENTO DE ATENÇÃO EM 2 MIN",
    "heroTitle": "Aquecimento Cognitivo e Preparo de Foco em 2 Minutos",
    "heroLead": "Sair de mensagens agitadas direto para raciocínio profundo deixa resíduo atencional por 20+ minutos. Mapeie 5 vazamentos e limpe a memória de trabalho em 120s.",
    "chip1": "5 Vazamentos de foco",
    "chip2": "Primer de 2 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SEU RESÍDUO DE ATENÇÃO ANTES DO BLOCO (1 = FOCADO, 5 = DISPERSO)",
    "step1Title": "O que está roubando memória RAM mental antes de você começar?",
    "step1Sub": "Tudo permanece 100% privado no navegador local.",
    "inputLabel": "Opcional: O único tema ou problema para o qual estou preparando o cérebro agora:",
    "ctaBtn": "Gerar meu aquecimento de foco de 2 minutos",
    "resultBadge": "PASSO 2 • SEU PRIMER COGNITIVO DE 2 MINUTOS",
    "noteTitle": "Alvo travado da sessão",
    "meterLabel": "Prontidão para foco profundo",
    "scriptTitle": "Comando de largada da sessão",
    "stepsTitle": "3 passos rápidos para limpar resíduo mental em 120 segundos",
    "stickyTitle": "Cérebro aquecido? Entre agora num bloco com contagem regressiva",
    "stickySub": "Abra o Timer Pomodoro gratuito em seguida",
    "stickyBtn": "Iniciar timer →",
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
    "savedCard": "Card PNG 1080×1920 salvo!"
  },
  "de": {
    "chip3": "100% Lokal & Privat",
    "step1Sub": "Alle Antworten und Notizen bleiben zu 100 % lokal in deinem Browser – nichts wird übertragen.",
    "skip": "Zum Tool springen",
    "back": "← Wellness Lab",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Skript kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Angebot dient der Selbstreflexion und ersetzt keine ärztliche oder psychotherapeutische Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "title": "2-Minuten Kognitives Fokus-Warmup | DopaBrain",
    "heroTitle": "2-Minuten Kognitives Fokus-Warmup",
    "heroLead": "Löse Aufmerksamkeitsreste in 120 Sekunden vor tiefem Arbeiten.",
    "metaDesc": "Direkt vom Chat in tiefe Analyse zu springen hinterlässt über 20 Min „Attention Residue“. Prüfe 5 Fokus-Lecks lokal und starte mit einem 2-Min-Warmup.",
    "kicker": "GEHIRN-WARMUP • 2-MINUTEN-FOKUS-PRIMER",
    "chip1": "5 Fokus-Lecks",
    "chip2": "2-Min-Primer",
    "step1Badge": "SCHRITT 1 • AUFMERKSAMKEITSRESTE PRÜFEN (1 = BEREIT, 5 = ZERSTREUT)",
    "step1Title": "Was belegt vor dem Start noch Arbeitsspeicher im Kopf?",
    "inputLabel": "Optional: Das eine Thema oder Kapitel für danach (100 % lokal):",
    "ctaBtn": "Meinen 2-Min-Fokus-Start bauen",
    "resultBadge": "SCHRITT 2 • DEIN 2-MINUTEN-FOKUS-PROTOKOLL",
    "noteTitle": "Klares Session-Ziel",
    "meterLabel": "Deep-Focus-Bereitschaft",
    "scriptTitle": "Start-Cue für den Arbeitsblock",
    "stepsTitle": "3 Schritte gegen Attention Residue in 120 Sekunden",
    "stickyTitle": "Kopf bereit? Direkt in einen ruhigen Fokus-Timer starten",
    "stickySub": "Kostenlosen Pomodoro-Timer öffnen",
    "stickyBtn": "Timer starten →"
  },
  "fr": {
    "chip3": "100% Local & Privé",
    "step1Sub": "Toutes vos réponses et notes restent strictement privées dans votre navigateur.",
    "skip": "Aller à l’outil",
    "back": "← Wellness Lab",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Avertissement d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif d’auto-réflexion et ne remplace ni un diagnostic clinique ni un avis médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte résumé 1080×1920 PNG enregistrée !",
    "title": "Échauffement Cognitif & Focus en 2 Minutes | DopaBrain",
    "heroTitle": "Échauffement Cognitif & Focus en 2 Minutes",
    "heroLead": "Évacuez le résidu attentionnel et lancez votre concentration profonde en 120 s.",
    "metaDesc": "Passer d’un chat bruyant à l’analyse profonde laisse un « résidu attentionnel » de 20 min. Auditez 5 fuites localement pour un échauffement de 2 min.",
    "kicker": "ENTRAÎNEMENT • ÉCHAUFFEMENT FOCUS 2 MIN",
    "chip1": "5 Fuites Focus",
    "chip2": "Amorce 2 Min",
    "step1Badge": "ÉTAPE 1 • MESUREZ LE RÉSIDU ATTENTIONNEL (1 = PRÊT, 5 = DISPERSÉ)",
    "step1Title": "Qu’est-ce qui occupe votre mémoire de travail avant de démarrer ?",
    "inputLabel": "Optionnel : L’unique problème ou chapitre visé ensuite (100 % local) :",
    "ctaBtn": "Créer mon échauffement de 2 min",
    "resultBadge": "ÉTAPE 2 • VOTRE AMORCE DE CONCENTRATION 2 MIN",
    "noteTitle": "Cible verrouillée de session",
    "meterLabel": "Disponibilité Deep-Focus",
    "scriptTitle": "Signal de lancement avant session",
    "stepsTitle": "3 gestes en 120 s pour vider le résidu attentionnel",
    "stickyTitle": "Esprit prêt ? Enchaînez directement avec un minuteur focus",
    "stickySub": "Ouvrir le minuteur Pomodoro gratuit",
    "stickyBtn": "Lancer Timer →"
  },
  "ru": {
    "title": "2-минутная когнитивная разминка для фокуса | DopaBrain",
    "heroTitle": "2-минутная когнитивная разминка для фокуса",
    "heroLead": "Уберите остаточное внимание за 120 секунд перед глубокой работой.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "2-मिनट कॉग्निटिव फोकस वार्मअप प्राइमर | DopaBrain",
    "heroTitle": "2-मिनट कॉग्निटिव फोकस वार्मअप प्राइमर",
    "heroLead": "120 सेकंड में ध्यान भटकाव साफ़ करें और डीप वर्क शुरू करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pemanasan Fokus Kognitif 2 Menit | DopaBrain",
    "heroTitle": "Pemanasan Fokus Kognitif 2 Menit",
    "heroLead": "Bersihkan sisa distraksi dan aktifkan mode kerja mendalam dalam 120 detik.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "2 Dakikalık Bilişsel Odak Isınma Rutini | DopaBrain",
    "heroTitle": "2 Dakikalık Bilişsel Odak Isınma Rutini",
    "heroLead": "Dikkat kalıntılarını 120 saniyede temizleyip derin çalışmaya geçin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "unfinished_chat_loop",
    "en": "Open Chat Residue — Mentally replaying an email or message I just read",
    "ko": "미결 메신저 잔상 — 방금 본 메시지·메일 답장이 머릿속에 맴돔",
    "zh": "未了消息残影 — 脑海还在回味刚读的邮件或聊天回复",
    "ja": "未処理チャットの残像 — さっき見た連絡や返信文が頭に残っている",
    "de": "Offener Chat-Rest — Gedanken kreisen um gerade gelesene Nachrichten",
    "fr": "Résidu de messagerie — Un message ou e-mail récent tourne encore en tête",
    "es": "Residuo de chats abiertos — Seguir repasando mentalmente un correo recién leído",
    "pt": "Resíduo de mensagens — Ficar reprocessando um e-mail ou chat recém-lido"
  },
  {
    "id": "visual_desk_clutter",
    "en": "Visual Screen Clutter — 15+ browser tabs and badges competing for eye focus",
    "ko": "시각적 탭 잡음 — 15개 이상 탭과 빨간 배지가 시야를 분산시킴",
    "zh": "屏幕视觉杂音 — 15+ 浏览器标签与红点角标争夺视线",
    "ja": "画面の視覚ノイズ — 15個以上のタブと通知バッジが視界に入っている",
    "de": "Visuelles Tab-Chaos — 15+ Tabs und rote Badges konkurrieren um den Blick",
    "fr": "Encombrement visuel — 15+ onglets et pastilles attirent le regard",
    "es": "Desorden visual en pantalla — 15+ pestañas y avisos compitiendo por tus ojos",
    "pt": "Poluição visual na tela — 15+ abas e emblemas disputando sua visão"
  },
  {
    "id": "undefined_first_move",
    "en": "Fuzzy First Action — Knowing the topic but not the exact first 60-second step",
    "ko": "첫 동작 모호함 — 주제는 아는데 첫 1분에 무엇부터 칠지 안 정해짐",
    "zh": "起手动作模糊 — 知道主题却没想好前 60 秒先敲什么",
    "ja": "最初の一手が曖昧 — テーマは決まっていても最初の60秒の作業が不明確",
    "de": "Unklarer erster Zug — Thema bekannt, aber die ersten 60 Sekunden sind vage",
    "fr": "Premier geste flou — Sujet connu mais les 60 premières secondes restent vagues",
    "es": "Primer paso difuso — Saber el tema general sin tener clara la acción de 60 segundos",
    "pt": "Primeiro passo vago — Saber o assunto sem definir a primeira ação de 60s"
  },
  {
    "id": "jittery_tempo",
    "en": "High-Speed Restlessness — Fast shallow breathing after rushing between tasks",
    "ko": "조급한 호흡 리듬 — 일정에 쫓겨 호흡이 얕고 마음이 급함",
    "zh": "急躁浅呼吸节律 — 刚匆忙切换过来，呼吸又浅又快",
    "ja": "焦りの浅い呼吸 — 慌ただしい切替直後で呼吸が速く落ち着かない",
    "de": "Gehetztes Tempo — Flache, schnelle Atmung nach hektischem Aufgabenwechsel",
    "fr": "Rythme agité — Respiration courte et rapide après avoir couru",
    "es": "Agitación residual — Respiración rápida tras ir corriendo entre tareas previas",
    "pt": "Ritmo agitado — Respiração curta após correr de uma tarefa para outra"
  },
  {
    "id": "phone_in_sight",
    "en": "Phone on Desk — Smartphone sitting face-up within peripheral vision",
    "ko": "시야 안의 스마트폰 — 책상 위 화면이 시야 끝에 계속 걸림",
    "zh": "手机留在视线内 — 智能手机屏幕朝上放在余光所及之处",
    "ja": "視界内のスマホ — デスクの上にスマホが表向きで置かれている",
    "de": "Handy im Sichtfeld — Smartphone liegt griffbereit im peripheren Blick",
    "fr": "Téléphone visible — Smartphone posé face visible dans le champ visuel",
    "es": "Móvil a la vista — Teléfono boca arriba dentro de tu visión periférica",
    "pt": "Celular no campo de visão — Aparelho virado para cima ao lado do teclado"
  }
];

  var TIERS = {
  "low": {
    "enT": "High Attention Residue — Run Full 2-Minute RAM Flush Before Starting",
    "koT": "주의력 잔여물 높음 — 2분 작업기억 비우기 후 시작해야 효율이 2배 오릅니다",
    "enD": "Sophie Leroy’s landmark attention-residue studies show switching tasks without closing open mental loops leaves substantial cognitive drag. A 120-second physical & visual flush clears your working-memory desk cleanly.",
    "koD": "소피 르로이의 주의력 잔여물 연구에 따르면 열린 생각의 고리를 닫지 않고 다음 작업으로 넘어가면 집중 효율이 크게 떨어집니다. 딱 2분간 시각·메모·시선 정리를 거치면 몰입 속도가 확 빨라집니다.",
    "enS": "\"Park every stray thought on paper, hide the phone, fix my gaze on one spot for 30 seconds, and begin.\"",
    "koS": "\"떠다니는 잡념은 메모에 주차하고, 폰을 치우고, 30초 한 점 응시 뒤 바로 시작한다.\"",
    "enL": [
      "Write any nagging errand on a sticky note so working memory stops rehearsing it.",
      "Move phone out of sight and switch your work window to full-screen mode.",
      "Hold a steady gaze on one visual anchor for 30 seconds while breathing slowly, then type line 1."
    ],
    "koL": [
      "신경 쓰이는 잡일은 포스트잇에 1줄 적어 작업기억에서 내려놓으세요.",
      "스마트폰을 시야 밖으로 치우고 작업 창을 전체 화면으로 전환하세요.",
      "한 점을 30초간 조용히 응시하며 천천히 숨을 고른 뒤 첫 줄을 바로 시작하세요."
    ],
    "zhT": "注意力残留偏高 — 先完成 2 分钟工作记忆清空再启动",
    "jaT": "注意残留が高め — 始める前に2分間のRAMクリアで効率が劇的に上がります",
    "deT": "Hoher Aufmerksamkeitsrest — Erst 2 Min Kopf-RAM leeren, dann starten",
    "frT": "Résidu attentionnel élevé — Faites d’abord un vidage mental de 2 min",
    "zhD": "注意力残留研究表明，不先收尾悬而未决的念头就切换任务，会产生明显的认知拖累。花 120 秒通过纸面暂存与全屏切换即可彻底理顺桌面。",
    "jaD": "ソフィー・ルロイの研究が示す通り、未完了の思考を閉じずに移ると集中力が長く奪われます。2分の書き出しと全画面化で一気に整います。",
    "deD": "Forschung zu „Attention Residue“ (Sophie Leroy) zeigt: offene Schleifen bremsen den Wechsel stark. 120 Sekunden Aufräumen machen den Arbeitsplatz im Kopf frei.",
    "frD": "Les travaux sur le résidu attentionnel montrent qu’enchaîner sans clore les boucles ouvertes freine le focus. Cent vingt secondes suffisent pour libérer la mémoire de travail.",
    "zhS": "“把杂念暂存纸上，收起手机，凝视一点静息 30 秒，然后直接写第一行。”",
    "jaS": "「雑念をメモに預け、スマホを隠し、一点を30秒見てから最初の一行へ。」",
    "deS": "„Offene Gedanken kurz notieren, Handy weglegen, 30 s ruhig fixieren und Zeile 1 starten.“",
    "frS": "« Déposer les pensées sur papier, ranger le téléphone, fixer un point 30 s et écrire la ligne 1. »",
    "zhL": [
      "把挂念的琐事写在一张便签上，让工作记忆安心放下复述。",
      "将手机移出视线，并把主工作窗口切换为全屏模式。",
      "平稳呼吸并凝视单一视觉锚点 30 秒，随即落下第一笔。"
    ],
    "jaL": [
      "気になる雑用を付箋に1行だけ書き出し、脳の記憶保持を終了します。",
      "スマホを視界外へ置き、作業ウィンドウを全画面表示に切り替えます。",
      "ゆっくり呼吸しながら一点を30秒見つめ、そのまま最初の1行を書き始めます。"
    ],
    "deL": [
      "Unerledigte Kleinigkeiten auf einen Zettel parken, damit das Gehirn loslässt.",
      "Smartphone außer Sichtweite legen und Arbeitsfenster auf Vollbild stellen.",
      "30 Sekunden ruhig auf einen Punkt blicken, tief atmen und sofort beginnen."
    ],
    "frL": [
      "Notez toute tâche en suspens sur un pense-bête pour libérer la mémoire de travail.",
      "Éloignez le téléphone de votre vue et passez votre fenêtre en plein écran.",
      "Fixez un point 30 s en respirant lentement, puis tapez la toute première ligne."
    ],
    "esT": "Residuo atencional alto — Haz limpieza completa de 2 minutos antes de empezar",
    "esD": "Los estudios de Sophie Leroy sobre residuo de atención muestran que cambiar de tarea sin cerrar cabos abiertos reduce notablemente el rendimiento. Limpiar vista y notas en 120s despeja tu mesa mental.",
    "esS": "\"Anoto cualquier pendiente suelto en papel, guardo el móvil, fijo la vista 30 segundos y empiezo.\"",
    "esL": [
      "Anota cualquier recado pendiente en un post-it para que la memoria deje de repetirlo.",
      "Guarda el teléfono fuera de vista y pon la ventana de trabajo a pantalla completa.",
      "Fija la mirada tranquila en un punto 30 segundos respirando lento y escribe la línea 1."
    ],
    "ptT": "Resíduo alto de atenção — Faça limpeza completa de 2 minutos antes de começar",
    "ptD": "Pesquisas de Sophie Leroy sobre resíduo de atenção mostram que pular entre tarefas sem fechar pontas soltas derruba o foco. Um flush de 120s limpa sua bancada mental.",
    "ptS": "\"Estaciono cada pensamento solto no papel, escondo o celular, fixo o olhar por 30 segundos e começo.\"",
    "ptL": [
      "Anote qualquer pendência num post-it para a memória parar de repetir o lembrete.",
      "Tire o celular de vista e coloque a janela de trabalho em tela cheia.",
      "Sustente o olhar calmo num ponto por 30 segundos respirando devagar e digite a linha 1."
    ]
  },
  "mid": {
    "enT": "Moderate Scatter — 60-Second Full-Screen & First-Step Lock",
    "koT": "가벼운 분산 — 60초 전체화면 전환 + 첫 동작 고정이면 충분합니다",
    "enD": "You are close to flow; hiding extra tabs and naming your exact opening move unlocks smooth concentration.",
    "koD": "몰입 문턱 바로 앞입니다. 여분 탭만 닫고 첫 1분 동작을 정하면 부드럽게 집중에 들어갑니다.",
    "enS": "\"One full-screen window, one exact first sentence.\"",
    "koS": "\"전체화면 창 하나, 명확한 첫 문장 하나.\"",
    "enL": [
      "Collapse extra windows into one minimized group.",
      "Name the exact first 2-minute action.",
      "Set a clean 25–45 minute focus timer."
    ],
    "koL": [
      "다른 창들은 한 번에 최소화해 시야를 비우세요.",
      "처음 2분 안에 할 아주 구체적인 동작 1개를 정하세요.",
      "25~45분 타이머를 켜고 첫 블록을 완주하세요."
    ],
    "zhT": "轻度分散 — 60 秒全屏与锁定第一步动作即可进入状态",
    "jaT": "軽い散漫状態 — 60秒の全画面化＋最初の1手固定で流れに乗れます",
    "deT": "Leichte Zerstreuung — 60 s Vollbild + exakten ersten Schritt festlegen",
    "frT": "Légère dispersion — 60 s de plein écran et un premier geste net suffisent",
    "zhD": "你离深度专注只差一步。收起多余窗口并说出开场两分钟的具体动作，就能顺滑切入状态。",
    "jaD": "集中の入り口まであと一歩です。余分なタブを隠し、最初の2分でやる具体的な動きを決めればスムーズに入れます。",
    "deD": "Sie stehen kurz vor dem Flow. Überflüssige Fenster minimieren und die genaue Starthandlung benennen genügt.",
    "frD": "Vous êtes tout près du flow : masquez les onglets secondaires et nommez l’action des 2 premières minutes.",
    "zhS": "“一个全屏窗口，一句具体的开头动作。”",
    "jaS": "「全画面の1ウィンドウ、明確な最初の一手。」",
    "deS": "„Ein Vollbildfenster, ein konkreter erster Satz.“",
    "frS": "« Une seule fenêtre plein écran, un tout premier geste précis. »",
    "zhL": [
      "将其余浏览器窗口一键最小化。",
      "写出或默念前 2 分钟要完成的具体微动作。",
      "开启一个 25–45 分钟的专注计时器。"
    ],
    "jaL": [
      "不要なウィンドウをまとめて最小化し視界を空けます。",
      "最初の2分で終える具体的な小ステップを1つ決めます。",
      "25〜45分の集中タイマーをスタートします。"
    ],
    "deL": [
      "Zusätzliche Fenster kompakt minimieren.",
      "Die exakte erste 2-Minuten-Aktion benennen.",
      "Einen klaren 25–45-Minuten-Timer starten."
    ],
    "frL": [
      "Réduisez les fenêtres annexes en une fois.",
      "Nommez précisément la toute première action de 2 minutes.",
      "Lancez un bloc minuté de 25 à 45 minutes."
    ],
    "esT": "Dispersión moderada — Pantalla completa y primer paso en 60 segundos",
    "esD": "Estás muy cerca del flujo: ocultar pestañas sobrantes y nombrar tu primer movimiento desbloquea la concentración.",
    "esS": "\"Una ventana a pantalla completa, una primera frase exacta.\"",
    "esL": [
      "Minimiza las ventanas ajenas en un grupo aparte.",
      "Nombra la acción exacta de los primeros 2 minutos.",
      "Activa un temporizador limpio de 25–45 minutos."
    ],
    "ptT": "Dispersão moderada — Tela cheia e 1º passo definido em 60s",
    "ptD": "Você está perto do foco: esconder abas extras e nomear o primeiro passo libera concentração rápida.",
    "ptS": "\"Uma janela em tela cheia, uma primeira frase exata.\"",
    "ptL": [
      "Recolha janelas extras em um grupo minimizado.",
      "Nomeie a ação concreta dos próximos 2 minutos.",
      "Ligue um timer limpo de 25 a 45 minutos."
    ]
  },
  "high": {
    "enT": "Clean Focus State — Enter Deep Work Immediately",
    "koT": "완벽한 집중 준비 상태 — 지금 바로 깊은 몰입에 들어가세요",
    "enD": "Minimal residue detected. Start your timer and stay in flow without over-preparing.",
    "koD": "주의력 누수가 거의 없습니다. 더 준비하지 말고 바로 타이머를 누르고 몰입하세요.",
    "enS": "\"Start now and protect the next 45 minutes.\"",
    "koS": "\"지금 바로 시작해 다음 45분을 지킨다.\"",
    "enL": [
      "Start immediately on the hardest piece first.",
      "Batch questions for after the block.",
      "Take a screen-free 5-minute walk when the timer ends."
    ],
    "koL": [
      "가장 어려운 핵심 부분부터 바로 손을 대세요.",
      "중간에 떠오른 잡일은 메모에만 적고 블록 뒤에 처리하세요.",
      "타이머가 끝나면 화면 없이 5분간 가볍게 움직이세요."
    ],
    "zhT": "极佳专注状态 — 现在即可直接进入深度工作",
    "jaT": "クリアな集中状態 — 準備不要ですぐに深い作業へ入れます",
    "deT": "Sauberer Fokus-Zustand — Direkt ins Deep Work starten",
    "frT": "État de concentration net — Entrez directement en travail profond",
    "zhD": "注意力残留极低，无需多余准备，直接按表推进核心难题吧。",
    "jaD": "注意漏れはほとんどありません。これ以上整えようとせずタイマーを押して没入しましょう。",
    "deD": "Kaum Aufmerksamkeitsrest vorhanden. Starten Sie ohne Umwege mit der anspruchsvollsten Aufgabe.",
    "frD": "Très peu de résidu attentionnel. Démarrez sans sur-préparation.",
    "zhS": "“现在就开始，并守住接下来的 45 分钟。”",
    "jaS": "「今すぐ開始し、次の45分間を静かに守り抜く。」",
    "deS": "„Jetzt starten und die nächsten 45 Minuten schützen.“",
    "frS": "« Commencer maintenant et protéger les 45 prochaines minutes. »",
    "zhL": [
      "直接从最硬核、最核心的那一段下手。",
      "中途想到的零碎问题先记在纸边，等块结束后统一看。",
      "计时结束后离开屏幕轻松走动 5 分钟。"
    ],
    "jaL": [
      "いちばん難しく重要な箇所から真っ先に手を付けます。",
      "途中で浮かんだ雑用はメモだけに留め、終了後に回します。",
      "タイマー後は画面から離れ5分ほど軽く歩きます。"
    ],
    "deL": [
      "Sofort mit dem anspruchsvollsten Kernstück beginnen.",
      "Zwischenfragen notieren und erst nach dem Block bearbeiten.",
      "Nach Ablauf 5 Minuten bildschirmfrei bewegen."
    ],
    "frL": [
      "Attaquez immédiatement par le morceau le plus exigeant.",
      "Notez les questions annexes pour après le bloc.",
      "Marchez 5 min sans écran à la fin du minuteur."
    ],
    "esT": "Mente despejada — Entra directo al trabajo profundo",
    "esD": "Residuo mínimo detectado. Arranca el reloj y entra en flujo sin sobreprepararte.",
    "esS": "\"Empiezo ahora y protejo los próximos 45 minutos.\"",
    "esL": [
      "Ataca primero el punto más exigente.",
      "Anota dudas en un margen para revisarlas tras el bloque.",
      "Camina 5 minutos sin pantalla al sonar la campana."
    ],
    "ptT": "Foco limpo — Entre direto no trabalho profundo",
    "ptD": "Resíduo mínimo detectado. Dispare o cronômetro e comece sem enrolação.",
    "ptS": "\"Começo agora e protejo os próximos 45 minutos.\"",
    "ptL": [
      "Comece logo pela parte mais desafiadora.",
      "Anote dúvidas rápidas para ver depois do bloco.",
      "Dê uma volta de 5 minutos sem telas ao fim do bloco."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_focus_warmup_drill_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function loc(o) {
    return (o && (o[state.lang] || o.en)) || '';
  }

  function pickTier(tier, suffix) {
    return (tier && (tier[state.lang + suffix] || tier['en' + suffix])) || '';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "focus_warmup_drill_complete", {
        tool_slug: "dual-n-back-focus-warmup",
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

    document.getElementById('verdictTitle').textContent = pickTier(res.tier, 'T');
    document.getElementById('verdictDesc').textContent = pickTier(res.tier, 'D');
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = pickTier(res.tier, 'S');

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
    (pickTier(res.tier, 'L') || []).forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/dual-n-back-focus-warmup.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "dual-n-back-focus-warmup",
        filename: 'dopabrain-dual-n-back-focus-warmup-card.png',
        badge: "BRAIN TRAINING • 2-MINUTE COGNITIVE FOCUS WARMUP",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#6366f1",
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
