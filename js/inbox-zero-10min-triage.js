/* 10-Minute Email & Message Overload Triage
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "10-Minute Email & Message Overload Triage | DopaBrain",
    "metaDesc": "Staring at 1,400 unread emails and 12 unreturned chats until guilt freezes you? Run a 10-minute 4-bucket triage locally (Archive / 2-Min / Defer / Unsubscribe) without perfectionism.",
    "kicker": "FOCUS HYGIENE • 10-MINUTE INBOX OVERLOAD TRIAGE",
    "heroTitle": "10-Minute Email & Message Overload Triage",
    "heroLead": "Staring at 1,400 unread emails and 12 unreturned chats until guilt freezes you? Run a 10-minute 4-bucket triage locally (Archive / 2-Min / Defer / Unsubscribe) without perfectionism.",
    "chip1": "5 Inbox Traps",
    "chip2": "4-Bucket Triage",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR INBOX OVERLOAD HABITS (1 = CLEAR, 5 = BURIED)",
    "step1Title": "What turns your inbox into a daily source of dread?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One avoided reply I will send in 2 honest sentences today (100% local):",
    "ctaBtn": "Build My 10-Minute Triage Protocol",
    "resultBadge": "STEP 2 • YOUR 10-MINUTE INBOX RELIEF PROTOCOL",
    "noteTitle": "First 2-Sentence Reply to Clear",
    "meterLabel": "Inbox Control Score",
    "scriptTitle": "Guilt-Free Late-Reply Opener",
    "stepsTitle": "The 10-Minute 4-Bucket Triage Sequence",
    "stickyTitle": "Ready to run a crisp 10-minute timed triage sprint?",
    "stickySub": "Open the free Distraction-Free Timer",
    "stickyBtn": "Start 10-Min Timer →",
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
    "title": "쌓인 이메일·메신저 10분 쾌속 트리아지 정리기 | DopaBrain",
    "metaDesc": "안 읽은 메일 수백 통·미답장 메시지 앞에서 죄책감에 마비되셨나요? 완벽주의 없이 10분 만에 보관·2분 답장·보류·구독 해지로 깔끔히 비우는 트리아지 플랜을 만드세요.",
    "kicker": "집중 위생 · 쌓인 메일·메신저 10분 쾌속 정리 트리아지",
    "heroTitle": "쌓인 이메일·메신저 10분 쾌속 트리아지 정리기",
    "heroLead": "안 읽은 메일 수백 통·미답장 메시지 앞에서 죄책감에 마비되셨나요? 완벽주의 없이 10분 만에 보관·2분 답장·보류·구독 해지로 깔끔히 비우는 트리아지 플랜을 만드세요.",
    "chip1": "5가지 인박스 함정",
    "chip2": "4분류 쾌속 정리",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 메일·메신저 과부하 패턴 점검 (1 = 쾌적, 5 = 파묻힘)",
    "step1Title": "받은편지함·메신저가 매일 부담이 되는 가장 큰 원인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 미뤄둔 답장 중 오늘 2줄로 솔직히 보낼 1건 (100% 로컬):",
    "ctaBtn": "내 10분 인박스 쾌속 정리 플랜 보기",
    "resultBadge": "2단계 • 10분 인박스 해방 트리아지 프로토콜",
    "noteTitle": "가장 먼저 끝낼 2줄 답장 1건",
    "meterLabel": "인박스 통제력",
    "scriptTitle": "늦은 답장 죄책감 없이 여는 1줄 멘트",
    "stepsTitle": "10분 만에 숨통을 트는 4분류 정리 순서",
    "stickyTitle": "지금 바로 10분 타이머를 켜고 한 번에 정리해 볼까요?",
    "stickySub": "무료 집중 타이머로 10분 정리 시작",
    "stickyBtn": "10분 타이머 →",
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
    "title": "10分钟邮箱与消息过载速清分类器 | DopaBrain",
    "heroTitle": "10分钟邮箱与消息过载速清分类器",
    "heroLead": "频繁刷新收件箱会把全天注意力切成碎片。在本地评估5大消息过载模式，10分钟按三步批量归档、两句话快回与提取待办。",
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
    "metaDesc": "未读邮件和群消息越看越焦虑？本地诊断5大收件箱拖延陷阱，10分钟批量归档广告邮件并完成3条微回复。",
    "kicker": "消息减压 • 10分钟收件箱速清分诊",
    "chip1": "5大消息消耗源",
    "chip2": "10分钟三段清",
    "step1Badge": "第 1 步 • 评估收件箱焦虑与分心程度（1 = 少见，5 = 极度干扰）",
    "step1Title": "是什么让你的邮箱和聊天软件变成全天压力来源？",
    "step1Sub": "回答仅保存在本地浏览器，不连接任何邮箱账号，零隐私外泄。",
    "inputLabel": "选填：那封我想今天2句话结束掉的积压消息是关于（100%本地）：",
    "ctaBtn": "生成我的10分钟速清协议",
    "resultBadge": "第 2 步 • 你的10分钟分批清理行动单",
    "noteTitle": "首要清零的卡壳消息",
    "meterLabel": "收件箱掌控度",
    "scriptTitle": "不愧疚的2句话高礼貌快回模板",
    "stepsTitle": "10分钟实现零堆积而不完美主义拖延的3步节奏",
    "stickyTitle": "用10分钟专注倒计时一口气清掉未读消息？",
    "stickySub": "打开免费番茄专注计时器（10分钟冲刺）",
    "stickyBtn": "10分钟清理 →"
  },
  "ja": {
    "title": "10分メール＆メッセージ過負荷トリアージ | DopaBrain",
    "heroTitle": "10分メール＆メッセージ過負荷トリアージ",
    "heroLead": "受信箱を1日中気にし続けると深い集中が削られます。5つの過負荷習慣をローカルで診断し、10分間で一括アーカイブ＋2行返信を終える手順を作成。",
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
    "metaDesc": "未読メールと通知の山を見るだけで疲弊していませんか？5つの受信箱ストレス要因を点検し、10分で広告一括整理・2行返信・行動抽出を終わらせます。",
    "kicker": "通知ストレス軽減 • 10分受信箱トリアージ",
    "chip1": "5つの消耗要因",
    "chip2": "10分トリアージ",
    "step1Badge": "STEP 1 • 受信箱の負荷度を評価（1 = 軽い、5 = 圧迫感）",
    "step1Title": "どの連絡習慣があなたの集中力と気分を削っていますか？",
    "step1Sub": "回答はブラウザ内のみに保存され、メール口座との連携や送信はありません。",
    "inputLabel": "任意：今日2行だけ返信してスッキリさせたい未対応連絡（100% ローカル）：",
    "ctaBtn": "10分トリアージ手順を作成",
    "resultBadge": "STEP 2 • 10分バッチ処理アクション計画",
    "noteTitle": "真っ先に片づける懸案メッセージ",
    "meterLabel": "受信箱コントロール度",
    "scriptTitle": "罪悪感なく返せる2行の丁寧返信テンプレート",
    "stepsTitle": "完璧主義を捨てて10分で未読を捌く3ステップ",
    "stickyTitle": "10分タイマーを起動して一気に受信箱を軽くしますか？",
    "stickySub": "無料のポモドーロタイマーを開く",
    "stickyBtn": "10分スプリント →"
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
    "title": "Triaje de 10 Min para Bandeja de Correo y Mensajes | DopaBrain",
    "heroTitle": "Triaje de 10 Minutos para Sobrecarga de Correo y Mensajes",
    "heroLead": "¿Frente a cientos de correos acumulados y mensajes pendientes que te paralizan por culpa? Resuelve lo clave en 10 min con 4 cubos claros en tu navegador.",
    "metaDesc": "¿Mirando 1,400 correos sin leer y 12 chats pendientes hasta quedar bloqueado? Aplica en local un triaje rápido de 10 minutos en 4 cubos sin perfeccionismo.",
    "kicker": "HIGIENE DE ENFOQUE • TRIAJE DE BANDEJA EN 10 MIN",
    "chip1": "5 Trampas de Bandeja",
    "chip2": "Triaje 4 Cubos",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TU SOBRECARGA DE BANDEJA (1 = DESPEJADA, 5 = ENTERRADO)",
    "step1Title": "¿Qué convierte tu bandeja de entrada en una fuente diaria de angustia?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Una respuesta evitada que enviaré hoy en 2 frases honestas (100 % local):",
    "ctaBtn": "Crear mi Protocolo de Triaje de 10 Min",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE ALIVIO DE BANDEJA EN 10 MIN",
    "noteTitle": "Primera Respuesta de 2 Frases por Enviar",
    "meterLabel": "Control de Bandeja de Entrada",
    "scriptTitle": "Apertura Amable Para Respuestas Atrasadas (Sin Culpa)",
    "stepsTitle": "La Secuencia 10-Min de 4 Cubos",
    "stickyTitle": "¿Listo para correr un bloque cronometrado de 10 minutos ahora?",
    "stickySub": "Abre gratis el Temporizador Sin Distracciones",
    "stickyBtn": "Timer 10 Min →"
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
    "title": "Triagem de 10 Min para Caixa de E-mail e Mensagens Lotadas | DopaBrain",
    "heroTitle": "Triagem de 10 Minutos para Sobrecarga de E-mail e Mensagens",
    "heroLead": "Travado olhando centenas de e-mails não lidos e chats atrasados por culpa? Limpe o essencial em 10 minutos com 4 baldes simples direto no navegador.",
    "metaDesc": "Encarando 1.400 e-mails não lidos e 12 chats pendentes até travar de culpa? Faça uma triagem de 10 minutos em 4 baldes localmente sem perfeccionismo.",
    "kicker": "HIGIENE DE FOCO • TRIAGEM DA CAIXA DE ENTRADA 10 MIN",
    "chip1": "5 Armadilhas na Caixa",
    "chip2": "Triagem 4 Baldes",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SUA SOBRECARGA NA CAIXA DE ENTRADA (1 = LIMPA, 5 = SOTERRADO)",
    "step1Title": "O que transforma sua caixa de mensagens em fonte diária de tensão?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Uma resposta adiada que vou enviar hoje em 2 frases diretas (100 % local):",
    "ctaBtn": "Montar Protocolo de Triagem em 10 Min",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE ALÍVIO DE CAIXA EM 10 MIN",
    "noteTitle": "Primeira Resposta de 2 Frases para Despachar",
    "meterLabel": "Índice de Controle da Caixa de Entrada",
    "scriptTitle": "Abertura Leve para Resposta Atrasada (Sem Culpa)",
    "stepsTitle": "Sequência de 10 Minutos em 4 Baldes",
    "stickyTitle": "Pronto para rodar um sprint cronometrado de 10 minutos agora?",
    "stickySub": "Abra grátis o Timer Livre de Distrações",
    "stickyBtn": "Timer 10 Min →"
  },
  "de": {
    "title": "10-Minuten-Posteingang- & Nachrichten-Triage | DopaBrain",
    "heroTitle": "10-Min-Posteingang- & Nachrichten-Triage",
    "heroLead": "Dauerndes Mail-Checken zerhackt den Arbeitstag. Bewerte 5 Nachrichten-Stressoren lokal für eine klare 10-Minuten-Triage: Archivieren, kurz antworten, blocken.",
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
    "metaDesc": "Ungelesene E-Mails und Chat-Flut erzeugen Dauerstress? Analysiere 5 Posteingangs-Fallen lokal für eine 10-Min-Triage mit 2-Satz-Antworten.",
    "kicker": "KOMMUNIKATION • 10-MIN-POSTEINGANG-TRIAGE",
    "chip1": "5 Stressoren",
    "chip2": "10-Min-Triage",
    "step1Badge": "SCHRITT 1 • POSTEINGANGS-DRUCK BEWERTEN (1 = RUHIG, 5 = ÜBERLASTET)",
    "step1Title": "Was macht dein Postfach und deine Chats zum Dauerstressor?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal — kein Mail-Zugriff nötig.",
    "inputLabel": "Optional: Die eine fällige Nachricht, die ich heute in 2 Sätzen abschließe (100 % lokal):",
    "ctaBtn": "Meinen 10-Min-Triage-Plan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN 10-MINUTEN-STAPELVERARBEITUNGS-PLAN",
    "noteTitle": "Mein blockierter Nachrichten-Knoten",
    "meterLabel": "Posteingangs-Kontrolle",
    "scriptTitle": "Höfliche 2-Satz-Antwort ohne Schuldgefühle",
    "stepsTitle": "3 Schritte für ein ruhigeres Postfach in nur 10 Minuten",
    "stickyTitle": "10-Minuten-Timer starten und direkt aufräumen?",
    "stickySub": "Kostenlosen Pomodoro-Timer öffnen",
    "stickyBtn": "10-Min-Timer →"
  },
  "fr": {
    "title": "Triage Boîte de Réception & Messages en 10 Min | DopaBrain",
    "heroTitle": "Triage Boîte de Réception en 10 Minutes",
    "heroLead": "Consulter sa boîte toute la journée fragmente l’attention. Évaluez 5 réflexes d’engorgement en local pour archiver, répondre en 2 phrases et extraire vos actions en 10 min.",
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
    "metaDesc": "Submergé par les e-mails non lus et notifications ? Auditez 5 pièges de messagerie en local pour lancer un triage 10 min avec réponses en 2 phrases.",
    "kicker": "SÉRÉNITÉ NUMÉRIQUE • TRIAGE BOÎTE 10 MIN",
    "chip1": "5 points de friction",
    "chip2": "Triage 10 min",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA SURCHARGE (1 = CALME, 5 = SATURÉ)",
    "step1Title": "Qu’est-ce qui transforme vos messages en source de stress continu ?",
    "step1Sub": "Vos réponses restent 100 % locales, sans aucune connexion à votre boîte mail.",
    "inputLabel": "Optionnel : Le message en attente que je veux solder en 2 phrases aujourd’hui (100 % local) :",
    "ctaBtn": "Générer mon triage en 10 min",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE TRAITEMENT PAR LOTS",
    "noteTitle": "Message prioritaire à débloquer",
    "meterLabel": "Maîtrise de la boîte de réception",
    "scriptTitle": "Modèle de réponse courte en 2 phrases",
    "stepsTitle": "3 tranches chrono pour vider le bruit en 10 minutes",
    "stickyTitle": "Lancer un chrono de 10 min pour traiter vos messages d’une traite ?",
    "stickySub": "Ouvrir notre Minuteur Pomodoro gratuit",
    "stickyBtn": "Sprint 10m →"
  },
  "ru": {
    "title": "10-минутный разбор завалов в почте и чатах | DopaBrain",
    "heroTitle": "10-минутный разбор завалов в почте и чатах",
    "heroLead": "Снимите паралич от непрочитанных сообщений за 4 шага и 2-строчные ответы.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "10-मिनट ईमेल और इनबॉक्स ट्रायेज | DopaBrain",
    "heroTitle": "10-मिनट ईमेल और इनबॉक्स ट्रायेज",
    "heroLead": "जमे हुए ईमेल के तनाव को 4-बकेट छंटाई और 2-वाक्य उत्तर से दूर करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Triase Cepat 10 Menit untuk Inbox Penuh | DopaBrain",
    "heroTitle": "Triase Cepat 10 Menit untuk Inbox Penuh",
    "heroLead": "Urai tumpukan email dan chat dengan 4 kategori dan balasan 2 kalimat tanpa rasa bersalah.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "10 Dakikalık Gelen Kutusu Yığılma Triyajı | DopaBrain",
    "heroTitle": "10 Dakikalık Gelen Kutusu Yığılma Triyajı",
    "heroLead": "Biriken e-postaları 4 hızlı kategori ve 2 cümlelik yanıtla 10 dakikada rahatlatın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "inbox_as_todo",
    "en": "Inbox-as-To-Do-List — Leaving 80 messages open as \"reminders\" until everything blurs",
    "ko": "할일 목록 겸용 — 기억하려고 80통을 계속 열어 두어 시야가 마비됨",
    "zh": "把“已读不标待办”的收件箱直接当成任务清单在看",
    "ja": "受信箱をそのままToDoリスト代わりにして何度も見返す",
    "de": "Posteingang als To-do-Liste nutzen und immer wieder lesen",
    "fr": "Utiliser la boîte de réception comme to-do list permanente",
    "es": "Bandeja como lista de tareas — Dejar 80 correos abiertos como «recordatorios» hasta confundir todo",
    "pt": "Caixa de entrada como lista — Deixar 80 e-mails abertos de lembrete até tudo virar ruído"
  },
  {
    "id": "perfect_reply_stall",
    "en": "Essay-Reply Perfectionism — Delaying a 2-sentence answer waiting for \"time to write properly\"",
    "ko": "장문 완벽주의 — 2줄이면 될 답장을 정성껏 쓰려다 2주씩 미룸",
    "zh": "因为想写一段满分长回复而把简单邮件一拖再拖",
    "ja": "丁寧すぎる長文を書こうとして簡単な返信を先延ばしにする",
    "de": "Einfache Mails aus Perfektionismus tagelang aufschieben",
    "fr": "Reporter des réponses simples par souci de perfection",
    "es": "Perfeccionismo al redactar — Retrasar una respuesta de 2 líneas esperando «tiempo para escribir bien»",
    "pt": "Perfeccionismo no texto — Adiar uma resposta de 2 linhas esperando «tempo para caprichar»"
  },
  {
    "id": "promo_noise",
    "en": "Newsletter Avalanche — Letting 40 daily promos bury 3 real human messages",
    "ko": "광고·뉴스레터 홍수 — 안 보는 홍보 메일이 중요한 메시지 3통을 덮어버림",
    "zh": "促销邮件、订阅周报与群消息淹没了真正重要的沟通",
    "ja": "メルマガ・プロモ通知に重要な連絡が埋もれている",
    "de": "Newsletter & Promo-Mails begraben wichtige Nachrichten",
    "fr": "Newsletters et promos noient les messages vraiment importants",
    "es": "Avalancha de boletines — Dejar que 40 promos diarias entierren 3 mensajes reales",
    "pt": "Avalanche de promoções — Deixar 40 newsletters diárias enterrarem 3 recados humanos reais"
  },
  {
    "id": "all_day_tab",
    "en": "Always-Open Email Tab — Checking every 9 minutes and shattering deep work",
    "ko": "상시 탭 열어두기 — 9분마다 새로고침하느라 깊은 집중이 끊김",
    "zh": "工作时一直常开邮箱和聊天窗口，新红点一亮就点开",
    "ja": "作業中ずっとメール・チャットタブを開きっぱなしで即反応する",
    "de": "Mail-Tab läuft den ganzen Tag offen & zieht ständig Blicke",
    "fr": "Onglet mail/chat ouvert en continu avec interruption immédiate",
    "es": "Pestaña siempre abierta — Revisar cada 9 minutos y partir el trabajo profundo",
    "pt": "Aba aberta o dia inteiro — Conferir a cada 9 minutos e picotar seu foco profundo"
  },
  {
    "id": "late_reply_shame",
    "en": "Late-Reply Shame Spiral — Feeling too guilty after 4 days to reply at all",
    "ko": "지연 답장 죄책감 — 며칠 늦어지니 미안해서 아예 열지도 못함",
    "zh": "回复晚了觉得不好意思，越内疚越不敢打开对话框",
    "ja": "返信が遅れた罪悪感でメッセージを開くのがさらに怖くなる",
    "de": "Schuldgefühl wegen später Antwort blockiert das Öffnen",
    "fr": "Honte d’avoir tardé à répondre qui empêche même d’ouvrir",
    "es": "Espiral de vergüenza al tardar — Sentir tanta culpa tras 4 días que prefieres no contestar",
    "pt": "Culpa pelo atraso — Ficar tão constrangido após 4 dias que evita responder de vez"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Inbox Paralysis — Bulk-Archive Anything Older Than 14 Days & Send One 2-Sentence Reply",
      "D": "Research on email-checking frequency (Kushlev & Dunn) found batching email to 2–3 daily windows significantly lowers daily stress compared to continuous monitoring.",
      "S": "\"Thanks for your patience! Here is the quick update: [2 crisp sentences]. Let me know if Thursday works.\"",
      "L": [
        "Minute 1–3: Search & bulk-archive unread promos/newsletters older than 14 days (zero guilt).",
        "Minute 4–7: Reply to 3 short messages in <=2 sentences each—done beats polished.",
        "Minute 8–10: Move remaining complex items onto a 3-item action list and close the email tab."
      ]
    },
    "ko": {
      "T": "인박스 마비 높음 — 14일 이전 알림은 일괄 보관하고 2줄 답장 1건부터 보내세요",
      "D": "이메일 빈도 연구(Kushlev & Dunn)에 따르면 수시 확인을 멈추고 하루 2~3회 묶어서 처리할 때 일일 스트레스가 뚜렷하게 낮아집니다.",
      "S": "\"기다려 주셔서 감사합니다! 핵심부터 바로 공유드립니다: [2줄 답변]. 목요일 오후에 확인 가능하실까요?\"",
      "L": [
        "1~3분: 14일 지난 홍보·알림 메일은 죄책감 없이 일괄 보관하고 3곳 구독 해지.",
        "4~7분: 2줄 이내로 끝낼 수 있는 답장 3건을 완벽주의 없이 바로 전송.",
        "8~10분: 긴 작업이 필요한 메일만 할 일 목록 3줄로 옮기고 메일 탭을 닫으세요."
      ]
    },
    "zh": {
      "T": "10分钟3-4-3批量清零战术",
      "D": "Kushlev & Dunn实证显示，定时批处理邮件比随时查看能显著降低全天皮质醇压力。",
      "S": "“抱歉这封略晚回复——已收到关键信息，我将在[时间]给你后续确认。”",
      "L": [
        "第1–3分钟：搜 14 天前且未读促销/通知，全选一键归档并退订3个",
        "第4–7分钟：给卡壳最久的3个人发不超过2句话的确认回复",
        "第8–10分钟：把剩下真正要办的事抄进3条待办清单，关闭邮箱窗口"
      ]
    },
    "ja": {
      "T": "10分間 3-4-3 一括トリアージを実行",
      "D": "Kushlev & Dunnの研究では、メールを随時チェックせず時間を決めてまとめて処理する方が日常ストレスが大きく下がります。",
      "S": "「ご返信が遅くなり失礼しました。内容を確認いたしましたので、[日時]までに改めてお返事いたします。」",
      "L": [
        "1〜3分：14日以上前の販促メールを一括アーカイブし3件配信停止",
        "4〜7分：溜まっていた重要3件に2行以内の短文返信だけ送る",
        "8〜10分：残る対応事項を3行のメモへ移し、受信箱タブを閉じる"
      ]
    },
    "de": {
      "T": "10-Min-Taktik: 3–4–3-Stapelverarbeitung",
      "D": "Kushlev & Dunn zeigten, dass gebündeltes Mail-Lesen deutlich weniger Alltagsstress erzeugt als ständiges Checken.",
      "S": "„Danke für deine Geduld! Habe deine Nachricht gesehen und melde mich bis [Tag] mit Details.“",
      "L": [
        "Min 1–3: Alte Promo-Mails (>14 Tage) gesammelt archivieren & 3 abbestellen",
        "Min 4–7: Maximal 3 fällige Antworten in jeweils 2 Sätzen absenden",
        "Min 8–10: Echte To-dos in max. 3 Punkte übertragen & Tab schließen"
      ]
    },
    "fr": {
      "T": "Protocole 10 min en 3–4–3 par lots",
      "D": "Les travaux de Kushlev & Dunn montrent que traiter ses messages par plages fixes réduit fortement le stress quotidien.",
      "S": "« Merci pour votre patience ! Bien reçu, je vous fais un retour complet d’ici [jour]. »",
      "L": [
        "Min 1–3 : Archiver en bloc les promos >14 jours et se désabonner de 3 listes",
        "Min 4–7 : Envoyer 3 réponses rapides de 2 phrases maximum",
        "Min 8–10 : Noter 3 actions réelles ailleurs puis fermer l’onglet mail"
      ]
    },
    "es": {
      "T": "Parálisis de bandeja — Archiva en bloque >14 días y envía hoy una respuesta de 2 frases",
      "D": "Estudios de Kushlev y Dunn demuestran que revisar correo en 2–3 tandas fijas reduce notablemente el estrés frente a vigilarlo continuamente.",
      "S": "«¡Gracias por tu paciencia! Aquí va la actualización rápida: [2 frases claras]. Avísame si el jueves te viene bien.»",
      "L": [
        "Min 1–3: Busca y archiva en bloque boletines o promociones no leídas con más de 14 días (cero culpa).",
        "Min 4–7: Responde 3 mensajes cortos en <=2 frases cada uno — enviado vence a perfecto.",
        "Min 8–10: Pasa los temas largos a una lista de 3 acciones y cierra la pestaña del correo."
      ]
    },
    "pt": {
      "T": "Paralisia na caixa — Arquive em massa acima de 14 dias e envie 1 resposta de 2 frases",
      "D": "Estudo de Kushlev & Dunn comprovou que checar e-mails em apenas 2–3 blocos por dia reduz de forma clara o estresse diário comparado ao monitoramento contínuo.",
      "S": "«Obrigado pela paciência! Segue o retorno rápido: [2 frases claras]. Me avise se quinta-feira funciona para você.»",
      "L": [
        "Min 1–3: Pesquise e arquive em lote promoções e newsletters antigas com +14 dias (zero culpa).",
        "Min 4–7: Responda 3 mensagens rápidas em <=2 frases cada — feito vence perfeito.",
        "Min 8–10: Passe pendências complexas para uma lista de 3 tarefas e feche a aba do e-mail."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Occasional Pile-Up — Batch Checks Into 2 Daily Windows & Unsubscribe 5 Lists",
      "D": "A tiny batching boundary will eliminate 80% of your inbox friction.",
      "S": "\"Batch twice daily, 2 sentences over essays, close the tab between sprints.\"",
      "L": [
        "Check email at 11 AM and 4 PM instead of first thing at 8:30 AM.",
        "Unsubscribe from 3 noisy lists every Friday.",
        "Turn off desktop toast popups during focus blocks."
      ]
    },
    "ko": {
      "T": "가끔 쌓임 — 하루 2회 묶음 확인 + 안 보는 구독 5개 해지로 쾌적해집니다",
      "D": "하루 두 번 정해진 시간에만 확인하는 규칙만 세워도 피로도가 확 줄어듭니다.",
      "S": "\"하루 2회 묶음 확인, 장문보다 2줄 답장, 처리 후엔 탭 닫기.\"",
      "L": [
        "아침 첫 1시간 대신 오전 11시·오후 4시 2회 묶음 확인으로 바꿔 보세요.",
        "매주 금요일 안 읽은 뉴스레터 3개씩 가볍게 구독 해지하세요.",
        "집중 블록 중에는 메일·메신저 팝업 알림을 꺼 두세요."
      ]
    },
    "zh": {
      "T": "建立每日两次固定批处理窗口",
      "D": "消息尚未彻底失控，但常开收件箱打断了你进入深度的速度。",
      "S": "“上午11点和下午4点各清一次收件箱，其余时间让大脑只盯手头一件事。”",
      "L": [
        "只在11:00和16:00集中查看与回复，其余时段关闭提示音",
        "每次只退订3个不再打开的新闻订阅号",
        "收到只要2分钟能办完的小事立刻处理或直接归档"
      ]
    },
    "ja": {
      "T": "1日2回の固定バッチ処理へ切り替える段階",
      "D": "破綻はしていませんが、常時開いたタブが集中への立ち上がりを遅らせています。",
      "S": "「11時と16時の2回だけ受信箱を開き、それ以外は目の前の1タスクに集中する。」",
      "L": [
        "メール確認を1日2〜3回の固定枠にまとめる",
        "週3件ペースで不要なメルマガを配信解除する",
        "2分以内で終わる返信はその場で片づけて残さない"
      ]
    },
    "de": {
      "T": "Auf 2 feste Postfach-Fenster pro Tag umstellen",
      "D": "Kein Totalchaos, aber permanente Erreichbarkeit kostet dich tiefe Arbeitsphasen.",
      "S": "„Ich checke Nachrichten gebündelt um 11 Uhr und 16 Uhr — dazwischen bleibt der Tab zu.“",
      "L": [
        "Zwei feste Prüf-Zeiten (z. B. 11:00 & 16:00) etablieren",
        "Jede Woche 3 überflüssige Newsletter abbestellen",
        "Antworten unter 2 Minuten sofort abhaken und archivieren"
      ]
    },
    "fr": {
      "T": "Passer à 2 plages fixes de messagerie par jour",
      "D": "La charge reste gérable, mais la consultation continue fragmente votre concentration.",
      "S": "« Je traite ma boîte à 11h et à 16h : entre les deux, l’onglet reste fermé. »",
      "L": [
        "Instaurer 2 créneaux fixes (11h00 et 16h00) onglet fermé le reste du temps",
        "Se désabonner de 3 newsletters inutiles chaque semaine",
        "Traiter ou archiver immédiatement tout message prenant moins de 2 min"
      ]
    },
    "es": {
      "T": "Acumulación ocasional — Agrupa revisiones en 2 horarios diarios y date de baja en 5 listas",
      "D": "Un pequeño límite de horarios elimina el 80 % de la fricción con tu bandeja.",
      "S": "«Dos tandas al día, 2 frases en lugar de ensayos y pestaña cerrada entre bloques.»",
      "L": [
        "Revisa correo a las 11 AM y 4 PM en vez de nada más abrir a las 8:30 AM.",
        "Cancela suscripción de 3 listas ruidosas cada viernes.",
        "Desactiva ventanas emergentes durante bloques de enfoque."
      ]
    },
    "pt": {
      "T": "Acúmulo pontual — Concentre leituras em 2 janelas por dia e saia de 5 listas",
      "D": "Uma cerca simples de horário corta 80 % do desgaste com e-mails e chats.",
      "S": "«Duas checagens ao dia, 2 frases em vez de redação longa e aba fechada entre blocos.»",
      "L": [
        "Abra e-mail às 11h e às 16h em vez de logo ao acordar às 8h30.",
        "Cancele 3 newsletters barulhentas toda sexta-feira.",
        "Desative avisos na tela durante blocos de foco."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Clean Communication Rhythm — Low Noise, High Focus",
      "D": "Your inbox works for you instead of dictating your mood.",
      "S": "\"Attention belongs to meaningful work, not real-time notifications.\"",
      "L": [
        "Keep notifications silent during deep-work mornings.",
        "Maintain short, warm replies.",
        "Review subscriptions once a quarter."
      ]
    },
    "ko": {
      "T": "쾌적한 커뮤니케이션 리듬 — 노이즈 없이 집중을 잘 지키고 있습니다",
      "D": "받은편지함에 끌려가지 않고 주도적으로 소통 리듬을 관리하고 있습니다.",
      "S": "\"내 주의력은 실시간 알림이 아니라 의미 있는 일에 쓰인다.\"",
      "L": [
        "오전 딥워크 시간의 무음 원칙을 계속 지키세요.",
        "짧고 따뜻한 답장 습관을 유지하세요.",
        "분기마다 불필요한 알림 채널을 정리하세요."
      ]
    },
    "zh": {
      "T": "高界限沟通习惯——收件箱只是信使而非老板",
      "D": "你非常清楚哪些消息值得立即回应，哪些该留在批量窗口处理。",
      "S": "“收件箱反映的是别人的日程，由我决定何时打开它。”",
      "L": [
        "维持非工作时间关闭角标与消息静音",
        "持续把需要超过10分钟处理的事项转进任务清单而非留在未读",
        "每周花2分钟清理过滤规则让通知越来越干净"
      ]
    },
    "ja": {
      "T": "健全な受信境界——受信箱を主人にしない姿勢",
      "D": "緊急と通常連絡の切り分けができており、通知に振り回されない強いペースを保っています。",
      "S": "「受信箱は他人の優先順位。開くタイミングは常に自分が決める。」",
      "L": [
        "通知オフとバッチ確認のリズムを引き続き守る",
        "10分以上かかる案件はタスク管理表へ移して受信箱を空に保つ",
        "自動振り分けフィルタを月1回微調整する"
      ]
    },
    "de": {
      "T": "Klare Kommunikationsgrenzen — souveräne Postfach-Routine",
      "D": "Du lässt dich kaum von fremder Dringlichkeit steuern und trennst Lesen sauber von Umsetzen.",
      "S": "„Mein Posteingang bildet fremde Prioritäten ab — wann ich ihn öffne, entscheide ich.“",
      "L": [
        "Stumme Benachrichtigungen und feste Fenster beibehalten",
        "Größere Aufgaben konsequent aus dem Postfach in deine Planung auslagern",
        "Filterregeln regelmäßig schlank nachschärfen"
      ]
    },
    "fr": {
      "T": "Limites de communication saines et maîtrisées",
      "D": "Vous séparez efficacement urgence réelle et bruit numérique sans laisser la boîte dicter votre journée.",
      "S": "« Ma boîte reflète les priorités des autres : je choisis quand je l’ouvre. »",
      "L": [
        "Maintenir les créneaux regroupés et notifications coupées",
        "Sortir les tâches de plus de 10 min vers votre liste dédiée",
        "Ajuster vos filtres automatiques une fois par mois"
      ]
    },
    "es": {
      "T": "Ritmo limpio de comunicación — Poco ruido y alto enfoque",
      "D": "Tu bandeja trabaja a tu servicio en lugar de dictar tu ánimo diario.",
      "S": "«Mi atención pertenece al trabajo importante, no a avisos en tiempo real.»",
      "L": [
        "Mantén notificaciones silenciadas en mañanas de trabajo profundo.",
        "Conserva respuestas breves y cordiales.",
        "Revisa suscripciones una vez al trimestre."
      ]
    },
    "pt": {
      "T": "Ritmo limpo de comunicação — Pouco ruído e foco alto",
      "D": "Sua caixa de entrada trabalha para você em vez de mandar no seu humor.",
      "S": "«Minha atenção pertence ao trabalho relevante, não a alertas em tempo real.»",
      "L": [
        "Mantenha alertas silenciados nas manhãs de foco profundo.",
        "Preserve respostas objetivas e gentis.",
        "Revise assinaturas uma vez por trimestre."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_inbox_10min_triage_v1";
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
      window.gtag('event', "inbox_10min_triage_complete", {
        tool_slug: "inbox-zero-10min-triage",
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
      var shareUrl = "https://dopabrain.com/portal/tools/inbox-zero-10min-triage.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "inbox-zero-10min-triage",
        filename: "dopabrain-inbox-zero-10min-triage-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#0ea5e9",
        accent2: "#f59e0b"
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
