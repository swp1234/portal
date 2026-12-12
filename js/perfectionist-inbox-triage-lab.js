/* Perfectionist Task & Inbox Triage Lab
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Perfectionist Task & Inbox Triage Lab | DopaBrain",
    "metaDesc": "Spending 40 minutes rewriting a 3-line email or avoiding an overflowing inbox out of guilt? Audit 5 perfectionist bottlenecks locally and ship \"B+ done\" fast.",
    "kicker": "PERFECTIONISM RELIEF • GOOD-ENOUGH TRIAGE",
    "heroTitle": "Perfectionist Task & Inbox Triage Lab",
    "heroLead": "Spending 40 minutes rewriting a 3-line email or avoiding an overflowing inbox out of guilt? Audit 5 perfectionist bottlenecks locally and ship \"B+ done\" fast.",
    "chip1": "5 Perfectionist Traps",
    "chip2": "B+ Done Standard",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT PERFECTIONIST BOTTLENECKS (1 = LIGHT, 5 = PARALYZING)",
    "step1Title": "Where is over-polishing quietly stalling your workday?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One message or task I will finish to \"80% good enough\" in 10 minutes (100% local):",
    "ctaBtn": "Build My B+ Triage Plan",
    "resultBadge": "STEP 2 • YOUR PERFECTIONISM-FREE TRIAGE PROTOCOL",
    "noteTitle": "My 10-Minute \"80% Good Enough\" Ship Target",
    "meterLabel": "Shipping Agility Score",
    "scriptTitle": "Clean, Polite 2-Line Reply Template",
    "stepsTitle": "3 Immediate Moves to Clear Backlog Without Over-Polishing",
    "stickyTitle": "Ready to clear your top 3 triage items in one sprint?",
    "stickySub": "Launch the free Pomodoro Focus Timer next",
    "stickyBtn": "Focus Timer →",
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
    "title": "완벽주의 할 일·받은편지함 트리아지 랩 | DopaBrain",
    "metaDesc": "3줄짜리 메일을 40분째 고쳐 쓰거나 밀린 할 일 목록이 부담스러워 외면하게 되나요? 5가지 완벽주의 병목을 비공개로 점검하고 깔끔한 \"충분한 완료\" 기준으로 전환하세요.",
    "kicker": "완벽주의 작업 분류 · 충분함 기준 트리아지 랩",
    "heroTitle": "완벽주의 할 일·받은편지함 트리아지 랩",
    "heroLead": "3줄짜리 메일을 40분째 고쳐 쓰거나 밀린 할 일 목록이 부담스러워 외면하게 되나요? 5가지 완벽주의 병목을 비공개로 점검하고 깔끔한 \"충분한 완료\" 기준으로 전환하세요.",
    "chip1": "5가지 완벽주의 병목",
    "chip2": "충분한 완료 기준",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 완벽주의 병목 점검 (1 = 가벼움, 5 = 마비 수준)",
    "step1Title": "지금 과도한 완벽주의가 하루 실행 속도를 가장 크게 늦추는 곳은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 10분 안에 \"80%면 충분해\" 기준으로 바로 끝낼 메일·할 일 1건 (100% 로컬):",
    "ctaBtn": "내 B+ 빠른 완료 트리아지 플랜 만들기",
    "resultBadge": "2단계 • 완벽주의 탈출 트리아지 프로토콜",
    "noteTitle": "10분 안에 끝낼 나의 80% 완료 목표",
    "meterLabel": "실행·완료 민첩도",
    "scriptTitle": "과한 고민 없이 바로 쓰는 2줄 답장 템플릿",
    "stepsTitle": "과도한 수정 없이 밀린 일을 비우는 3단계",
    "stickyTitle": "분류한 핵심 3가지를 짧은 집중 스프린트로 바로 끝내볼까요?",
    "stickySub": "무료 뽀모도로 타이머로 10~25분 깔끔하게 실행하기",
    "stickyBtn": "집중 타이머 →",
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
    "title": "完美主义任务与收件箱分流实验室 | DopaBrain",
    "heroTitle": "完美主义任务与收件箱分流实验室",
    "heroLead": "为了回一封 3 行短信纠结改写 40 分钟，或因拖太久内疚干脆不敢打开邮箱？本地排查 5 个完美主义堵点，用清爽的“B+ 即交付”标准轻松推进。",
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
    "metaDesc": "三句话的邮件反复改写 40 分钟，或因为内疚不敢点开堆满的收件箱？本地排查 5 大完美主义卡点，用“80 分即完成”快速清零积压。",
    "kicker": "松绑完美主义 • 够好即可分流",
    "chip1": "5 大卡壳陷阱",
    "chip2": "B+ 完成标准",
    "step1Badge": "第 1 步 • 找出完美主义堵点（1 = 轻度，5 = 严重卡死）",
    "step1Title": "现在是哪种过度雕琢正在悄悄拖慢你全天节奏？",
    "step1Sub": "回答与笔记 100% 保留在本地浏览器中，没有任何内容会上传。",
    "inputLabel": "选填：我准备在 10 分钟内以“80 分够好就行”发掉的 1 封回复/小任务（100% 本地）：",
    "ctaBtn": "生成我的 B+ 快速分流方案",
    "resultBadge": "第 2 步 • 你的无完美主义负担分流协议",
    "noteTitle": "我 10 分钟内要发出的“80 分够用”目标",
    "meterLabel": "交付敏捷指数",
    "scriptTitle": "不纠结直接套用的 2 句礼貌回复模板",
    "stepsTitle": "不用死磕完美也能快速清仓的 3 步动作",
    "stickyTitle": "想一口气清掉分流出的前 3 件小事吗？",
    "stickySub": "打开免费番茄钟专注计时器开跑一小块",
    "stickyBtn": "专注计时器 →"
  },
  "ja": {
    "title": "完璧主義タスク＆受信箱トリアージラボ | DopaBrain",
    "heroTitle": "完璧主義タスク＆受信箱トリアージ",
    "heroLead": "たった3行の連絡に40分悩んだり、溜まったメールを見るだけで気が重くなりますか？5つの完璧主義の詰まりをローカルで整理し「B+で合格」の基準を取り戻しましょう。",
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
    "metaDesc": "3行のメールを40分かけて書き直したり返信遅れの罪悪感で受信箱を開けられずにいませんか？5つの完璧主義ボトルネックを点検し8割完了でサクッと片付けます。",
    "kicker": "完璧主義の緩和 • 「十分良い」仕分け",
    "chip1": "5つの詰まり要因",
    "chip2": "8割完了ルール",
    "step1Badge": "STEP 1 • 完璧主義のボトルネック点検（1 = 軽い、5 = 麻痺レベル）",
    "step1Title": "今、過剰なこだわりが1日の進みを最も遅らせているのはどこですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：10分以内に「80点でOK」と決めて終わらせるメール・作業1件（100% ローカル）：",
    "ctaBtn": "B+ 完了トリアージ計画を作成",
    "resultBadge": "STEP 2 • 完璧主義を手放す仕分けプロトコル",
    "noteTitle": "10分で送り出す「80点で十分」ターゲット",
    "meterLabel": "完了スピード・機動力",
    "scriptTitle": "悩まずそのまま使える丁寧な2行返信テンプレート",
    "stepsTitle": "磨きすぎずに滞留タスクを片付ける 3 ステップ",
    "stickyTitle": "仕分けた上位3件を短いスプリントで一気に片付けますか？",
    "stickySub": "無料ポモドーロタイマーで10〜25分さくっと実行",
    "stickyBtn": "集中タイマー →"
  },
  "es": {
    "title": "Laboratorio de Triaje de Bandeja de Entrada para Perfeccionistas | DopaBrain",
    "metaDesc": "¿Tardas 40 minutos puliendo un correo de 3 líneas y dejas acumular 50 mensajes? Audita 5 frenos perfeccionistas y aplica triaje de 10 minutos con regla B+ Listo.",
    "kicker": "PRODUCTIVIDAD SERENA • TRIAJE DE CORREOS SIN PERFECCIONISMO",
    "heroTitle": "Triaje de Correos para Perfeccionistas",
    "heroLead": "¿Cada mensaje sin leer te pesa porque quieres responder con el tono perfecto? Mide 5 frenos localmente y despeja tu bandeja en 10 minutos con el estándar B+ Listo.",
    "chip1": "Regla B+ Listo",
    "chip2": "3 frases máx.",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU BLOQUEO CON EL CORREO (1 = ÁGIL, 5 = PARALIZADO)",
    "step1Title": "¿Qué vuelve más pesado responder o vaciar tu bandeja hoy?",
    "step1Sub": "Tus datos permanecen 100% locales en tu navegador.",
    "inputLabel": "Opcional: 1 correo atascado que quieras sacar en 3 líneas hoy (sin datos sensibles — 100% local):",
    "ctaBtn": "Generar mi sprint de triaje B+ Listo",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE 10 MINUTOS (B+ LISTO)",
    "noteTitle": "Correo elegido para despachar ahora",
    "meterLabel": "Velocidad de envío sin culpa",
    "scriptTitle": "Plantilla universal de 3 líneas para responder en 2 minutos",
    "stepsTitle": "3 reglas antiperfeccionismo que devuelven paz mental",
    "stickyTitle": "¿El miedo a equivocarte también retrasa otras tareas clave?",
    "stickySub": "Descubre cómo soltar el perfeccionismo improductivo hoy",
    "stickyBtn": "Perfeccionismo →",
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
    "title": "Triagem de Caixa de Entrada para Perfeccionistas | DopaBrain",
    "metaDesc": "Gasta 35 minutos lapidando um e-mail simples e acumula dezenas de mensagens? Mapeie 5 travas perfeccionistas no navegador e faça triagem de 10 min com regra B+ Pronto.",
    "kicker": "FOCO CALMO • TRIAGEM DE E-MAIL SEM PERFECCIONISMO",
    "heroTitle": "Triagem de E-mails para Perfeccionistas",
    "heroLead": "A caixa lota porque você sente que cada resposta precisa soar impecável? Audite 5 travas localmente e limpe pendências em 10 minutos com padrão B+ Pronto.",
    "chip1": "Padrão B+ Pronto",
    "chip2": "Até 3 frases",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SUA TRAVA NA CAIXA DE ENTRADA (1 = RÁPIDO, 5 = PARADO)",
    "step1Title": "O que torna responder ou esvaziar mensagens tão pesado hoje?",
    "step1Sub": "Suas respostas ficam 100% locais no aparelho — nada é enviado.",
    "inputLabel": "Opcional: 1 assunto de e-mail travado para resolver em 3 frases hoje (100% local):",
    "ctaBtn": "Gerar meu sprint de triagem B+ Pronto",
    "resultBadge": "PASSO 2 • SEU ROTEIRO DE 10 MINUTOS (B+ PRONTO)",
    "noteTitle": "Pendência selecionada para enviar hoje",
    "meterLabel": "Agilidade sem perfeccionismo",
    "scriptTitle": "Modelo universal de 3 frases para responder em 2 minutos",
    "stepsTitle": "3 regras antiperfeccionismo que destravam a caixa",
    "stickyTitle": "O excesso de cobrança trava também outras entregas no trabalho?",
    "stickySub": "Teste o protocolo de perfeccionismo e destrave projetos hoje",
    "stickyBtn": "Perfeccionismo →",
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
    "title": "Perfektionismus-Aufgaben- & Inbox-Triage-Labor | DopaBrain",
    "heroTitle": "Perfektionismus- & Inbox-Triage-Labor",
    "heroLead": "40 Minuten an drei Zeilen feilen oder ein überfülltes Postfach aus schlechtem Gewissen meiden? Prüfe 5 Engpässe lokal und liefere entspannt nach „B+ erledigt“.",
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
    "metaDesc": "40 Minuten an einer 3-Zeilen-Mail feilen oder das volle Postfach aus Schuldgefühl meiden? Finde 5 Perfektionismus-Bremsen lokal für sauberes „80 % reicht“.",
    "kicker": "PERFEKTIONISMUS LÖSEN • GUT-GENUG-TRIAGE",
    "chip1": "5 Perfektions-Fallen",
    "chip2": "B+ Standard",
    "step1Badge": "SCHRITT 1 • PERFEKTIONISMUS-ENGPÄSSE PRÜFEN (1 = LEICHT, 5 = BLOCKIEREND)",
    "step1Title": "Wo bremst Über-Optimieren deinen Arbeitstag gerade am stärksten aus?",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal und privat in deinem Browser.",
    "inputLabel": "Optional: Eine Mail oder Aufgabe, die ich in 10 Min mit „80 % gut genug“ abschließe (100 % lokal):",
    "ctaBtn": "Meinen B+ Triage-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN PERFEKTIONSFREIES TRIAGE-PROTOKOLL",
    "noteTitle": "Mein 10-Minuten-„80 %-fertig“-Ziel",
    "meterLabel": "Umsetzungs-Agilität",
    "scriptTitle": "Klare, höfliche 2-Zeilen-Antwortvorlage",
    "stepsTitle": "3 sofortige Schritte, um Rückstände ohne Feinschliff abzubauen",
    "stickyTitle": "Bereit, die Top-3-Punkte in einem Sprint wegzuräumen?",
    "stickySub": "Starte als Nächstes den kostenlosen Pomodoro-Fokus-Timer",
    "stickyBtn": "Fokus-Timer →"
  },
  "fr": {
    "title": "Labo Triage Tâches & Boîte Mail pour Perfectionnistes | DopaBrain",
    "heroTitle": "Labo Triage Inbox & Perfectionnisme",
    "heroLead": "Passer 40 min sur trois lignes ou fuir une boîte pleine par culpabilité ? Identifiez 5 goulots en local et adoptez le standard « B+ envoyé » pour retrouver du souffle.",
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
    "metaDesc": "Passer 40 min à réécrire un e-mail de 3 lignes ou éviter une boîte pleine par culpabilité ? Auditez 5 blocages perfectionnistes en local et livrez vite à 80 %.",
    "kicker": "LÂCHER LE PARFAIT • TRIAGE EFFICACE",
    "chip1": "5 freins évalués",
    "chip2": "Standard B+ net",
    "step1Badge": "ÉTAPE 1 • REPÉRER LES GOULOTS PERFECTIONNISTES (1 = LÉGER, 5 = PARALYSANT)",
    "step1Title": "Où la sur-finition ralentit-elle le plus votre journée en silence ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Le message ou dossier à boucler à « 80 % suffisant » en 10 min (100 % local) :",
    "ctaBtn": "Créer mon plan de triage B+",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE SANS PERFECTIONNISME",
    "noteTitle": "Mon objectif « 80 % suffisant » en 10 min",
    "meterLabel": "Agilité d’exécution",
    "scriptTitle": "Modèle de réponse polie en 2 lignes prêtes à l’emploi",
    "stepsTitle": "3 gestes immédiats pour vider l’arriéré sans sur-polir",
    "stickyTitle": "Prêt(e) à régler vos 3 priorités d’un trait ?",
    "stickySub": "Lancer ensuite le minuteur Pomodoro gratuit",
    "stickyBtn": "Minuteur Focus →"
  },
  "ru": {
    "title": "Триаж задач и почты для перфекционистов | DopaBrain",
    "heroTitle": "Триаж задач и почты для перфекционистов",
    "heroLead": "Уберите 5 затыков перфекционизма и закрывайте рутинные дела по правилу 80%.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "परफेक्शनिस्ट टास्क व इनबॉक्स ट्रायेज लैब | DopaBrain",
    "heroTitle": "परफेक्शनिस्ट टास्क व इनबॉक्स ट्रायेज लैब",
    "heroLead": "5 परफेक्शनिज़्म बाधाएं पहचानें और 80% पर्याप्त नियम से काम तेज़ी से पूरा करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Lab Triase Tugas & Inbox Perfeksionis | DopaBrain",
    "heroTitle": "Lab Triase Tugas & Inbox Perfeksionis",
    "heroLead": "Audit 5 hambatan perfeksionis dan selesaikan tugas harian secara ringkas tanpa macet.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Mükemmeliyetçi Görev ve Gelen Kutusu Labı | DopaBrain",
    "heroTitle": "Mükemmeliyetçi Görev ve Gelen Kutusu Labı",
    "heroLead": "5 mükemmeliyetçi darboğazı çözün ve rutin işleri hızla temizleyin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "email_rewrite",
    "en": "Message Over-Editing — Re-reading short emails or texts 4+ times before hitting send",
    "ko": "메시지 과잉 수정 — 짧은 메일·톡을 보내기 전 4번 이상 다시 읽고 고침",
    "zh": "短消息反复润色 — 几行字的小邮件或信息发出去前重读改写 4 遍以上",
    "ja": "短文メールの過剰修正 — 短い連絡を送る前に4回以上読み直して書き換える",
    "de": "Nachrichten-Überarbeitung — Kurze Mails oder Chats 4+ Mal umschreiben vorm Senden",
    "fr": "Réécriture sans fin — Relire et corriger 4 fois+ un message court avant envoi",
    "es": "Reescribir 4 veces — Corregir tono y comas en correos sencillos de rutina",
    "pt": "Reescrever 4 vezes — Lapidar tom e vírgulas em mensagens simples do dia a dia"
  },
  {
    "id": "shame_backlog",
    "en": "Delayed-Reply Guilt — Avoiding an old message because apologizing for the delay feels awkward",
    "ko": "늦은 답장 회피 — 답장이 늦어졌다는 미안함 때문에 아예 열지 못함",
    "zh": "迟复愧疚逃避 — 觉得回晚了不好意思道歉，干脆拖着连打开都不敢",
    "ja": "遅れた返信の罪悪感 — 遅くなった謝罪が気まずくてメールを開くことすら避ける",
    "de": "Verzögerungs-Schuld — Alte Nachrichten meiden, weil das Entschuldigen unangenehm wirkt",
    "fr": "Culpabilité du retard — Éviter d’ouvrir un vieux message par gêne du délai",
    "es": "Miedo a sonar seco — Agregar disculpas largas si respondes breve",
    "pt": "Medo de parecer seco — Encher o texto de desculpas quando escreve curto"
  },
  {
    "id": "flat_priority",
    "en": "Treating Every Task as A+ — Giving routine admin the same perfectionism as flagship work",
    "ko": "모든 일에 A+ 기준 — 단순 행정 업무에도 핵심 프로젝트급 완벽함 요구",
    "zh": "事事追求 A+ — 把普通日常杂务也按核心招牌项目的完美标准死磕",
    "ja": "すべてにA+基準 — 簡単な事務作業にも主力プロジェクト並みの完璧さを求める",
    "de": "Alles als A+ behandeln — Routinekram denselben Anspruch aufdrücken wie Kernprojekten",
    "fr": "Tout traiter en A+ — Mettre la même exigence sur la routine que sur vos projets phares",
    "es": "Bandeja como lista infinita — Abrir mensajes y volver a marcarlos sin leer",
    "pt": "Caixa como lista infinita — Ler o e-mail e marcar como não lido de novo"
  },
  {
    "id": "endless_research",
    "en": "Preparation Loop — Reading one more article or organizing tools instead of shipping",
    "ko": "준비 단계 무한 반복 — 실행 대신 자료 조사·도구 정리만 계속 늘림",
    "zh": "准备环节停不下来 — 总是“再查一篇文章、再整理下工具”迟迟不肯出手",
    "ja": "下準備ループ — 実行する代わりにもう1本記事を読み続けたりツール整理ばかりする",
    "de": "Vorbereitungsschleife — Noch einen Artikel lesen oder Tools ordnen statt abzuschicken",
    "fr": "Boucle de préparation — Lire un article de plus ou ranger ses outils au lieu d’envoyer",
    "es": "Culpa por demora — Tardarse aún más por vergüenza de responder tarde",
    "pt": "Culpa pelo atraso — Adiar ainda mais só pela vergonha de responder depois"
  },
  {
    "id": "fear_tiny_typo",
    "en": "Micro-Mistake Catastrophizing — Treating a minor typo or brief tone as a reputation disaster",
    "ko": "작은 실수 확대 해석 — 사소한 오타나 간결한 말투를 큰 실수로 걱정함",
    "zh": "微小失误灾难化 — 把一个无关痛痒的小笔误或简洁语气想成声誉灾难",
    "ja": "小さなミスへの過剰反応 — 些細な誤字や簡潔な文面を大きな失態のように恐れる",
    "de": "Mikro-Fehler-Dramatisierung — Tippfehler oder knappen Ton als Rufschaden fürchten",
    "fr": "Drame de la coquille — Craindre qu’une micro-faute ou un ton bref ruine votre image",
    "es": "Perfección de todo o nada — Esperar una hora libre para \"vaciar todo junto\"",
    "pt": "Tudo ou nada — Esperar ter uma hora inteira livre só para abrir a caixa"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Perfectionism Bottleneck — Apply the 3-Bucket Triage & 10-Minute Cap",
      "D": "Research on maladaptive perfectionism shows treating routine tasks as high-stakes tests multiplies anxiety while slowing actual output. Reserve A+ craft for your top 20% work only.",
      "S": "\"Thanks for your patience! Here is the quick update on [X]: [1–2 clear sentences]. Let me know if you need anything else.\"",
      "L": [
        "Tag 80% of today’s inbox/tasks as \"B+ Done\" (clear, polite, under 3 minutes per reply).",
        "Set a hard 10-minute timer on your most avoided delayed message and hit send when it rings.",
        "Archive or snooze anything that does not need action in the next 72 hours."
      ]
    },
    "ko": {
      "T": "완벽주의 병목 심함 — 3단 분류와 10분 마감 제한을 바로 적용하세요",
      "D": "일상 업무까지 완벽을 요구하면 불안은 커지고 정작 중요한 성과는 느려집니다. A+ 완성도는 상위 20% 핵심 업무에만 아껴 쓰세요.",
      "S": "\"기다려 주셔서 감사합니다! [X] 건 핵심 내용 공유드립니다: [1~2문장]. 추가로 필요하신 점 있으시면 편히 말씀해 주세요.\"",
      "L": [
        "오늘 할 일의 80%에 \"B+ 완료(명확·친절·3분 이내)\" 라벨을 붙이세요.",
        "가장 미뤄둔 답장 1건에 10분 타이머를 맞추고 울리면 바로 전송하세요.",
        "72시간 안에 조치할 필요 없는 메일·작업은 과감히 보관함/보류로 치우세요."
      ]
    },
    "zh": {
      "T": "完美主义严重卡脖 — 立刻启动“三桶分流法”与 10 分钟强发倒计时",
      "D": "适应不良型完美主义研究指出：把日常小事也当成高风险考试，会让焦虑成倍放大、实际产出反而变慢。把 A+ 匠心留给最重要的前 20% 核心工作。",
      "S": "“感谢耐心等待！关于 [X] 的最新简报如下：[1~2 句要点]。如还需要补充请随时告诉我。”",
      "L": [
        "给今天 80% 的待办与邮件贴上“B+ 完成（清晰、礼貌、3 分钟搞定）”标签。",
        "挑出那封拖最久不敢回的邮件设 10 分钟硬闹钟，响铃就点击发送。",
        "凡是未来 72 小时内无需处理的信息一律先归档或延后，别占视野。"
      ]
    },
    "ja": {
      "T": "完璧主義ボトルネック強 — 3分類トリアージと10分送信ルールを今すぐ適用",
      "D": "日常の雑務まで本番テストのように扱うと不安ばかり増え成果が落ちることが知られています。A+のこだわりは上位20%の本丸業務だけに取っておきましょう。",
      "S": "「お待たせしてすみません！[X] の件、要点のみ取り急ぎ共有します：[1〜2文]。補足が必要でしたらお知らせください。」",
      "L": [
        "今日のメール・作業の80%に「B+でOK（明瞭・丁寧・3分以内）」のタグを貼る。",
        "一番先延ばししていた返信に10分タイマーをかけ、鳴ったら即送信する。",
        "今後72時間以内に動く必要がないものは迷わずアーカイブや保留へ移す。"
      ]
    },
    "de": {
      "T": "Perfektionismus-Engpass — Jetzt 3-Eimer-Triage & 10-Minuten-Limit starten",
      "D": "Forschung zu maladaptivem Perfektionismus zeigt: Routine wie eine Prüfung zu behandeln vervielfacht Stress und bremst Output. Hebe A+ nur für deine wichtigsten 20 % auf.",
      "S": "„Danke für die Geduld! Hier das kurze Update zu [X]: [1–2 klare Sätze]. Sag gern Bescheid, falls noch etwas fehlt.“",
      "L": [
        "Markiere 80 % heutiger Mails/Aufgaben als „B+ Erledigt“ (klar, höflich, unter 3 Min).",
        "Setze für deine meistvermiedene Antwort einen harten 10-Minuten-Timer und sende bei Ablauf.",
        "Archiviere oder verschiebe alles, was in den nächsten 72 Stunden keine Aktion braucht."
      ]
    },
    "fr": {
      "T": "Goulot perfectionniste — Appliquez le tri en 3 bacs & le chrono de 10 min",
      "D": "Traiter la routine comme un examen à haut risque multiplie l’anxiété et freine la sortie réelle. Réservez votre niveau A+ aux 20 % de dossiers à fort impact.",
      "S": "« Merci pour votre patience ! Voici le point rapide sur [X] : [1–2 phrases claires]. Dites-moi s’il vous faut autre chose. »",
      "L": [
        "Classez 80 % des e-mails et tâches du jour en « B+ fait » (clair, poli, moins de 3 min).",
        "Posez un minuteur ferme de 10 min sur votre réponse la plus évitée et envoyez à la sonnerie.",
        "Archivez ou reportez tout ce qui n’appelle aucune action sous 72 heures."
      ]
    },
    "es": {
      "T": "Parálisis perfeccionista — Sprint de 10 minutos, 3 frases máx. y B+ Listo",
      "D": "El 85% de los correos buscan claridad rápida, no prosa literaria. Aplicar un tope de 5 minutos y 3 frases (\"agradecimiento corto + respuesta directa + siguiente paso\") envía mucho más valor que un borrador perfecto sin mandar.",
      "S": "\"Hola [Nombre], gracias por la espera. [Respuesta directa en 1 frase]. Seguimos con [próximo paso / fecha], ¡un saludo!\"",
      "L": [
        "Pon temporizador de 10 minutos: despacha 3 correos fáciles en modo \"B+ Listo\" (claro y cordial, sin pulir 4 veces).",
        "Aplica tope de 3 frases por correo de rutina y 1 sola relectura rápida antes de pulsar Enviar.",
        "Archiva sin culpa newsletters viejas de más de 14 días: no eran obligaciones reales."
      ]
    },
    "pt": {
      "T": "Trava perfeccionista — Sprint de 10 min, máximo 3 frases e B+ Pronto",
      "D": "Quase todo e-mail busca clareza prática, não perfeição literária. Limitar a resposta a 3 frases objetivas em no máximo 5 minutos (\"abertura leve + resposta + próximo passo\") gera muito mais confiança do que segurar um rascunho por dias.",
      "S": "\"Oi [Nome], obrigado por aguardar! [Resposta direta em 1 frase]. Seguimos com [próximo passo / data]. Abraço!\"",
      "L": [
        "Ligue um timer de 10 min e envie 3 mensagens pendentes em nível B+ Pronto (claro, gentil e enviado).",
        "Limite rotinas a 3 frases e faça no máximo 1 revisão rápida antes de apertar Enviar.",
        "Arquive em bloco newsletters com mais de 14 dias sem peso na consciência."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Selective Over-Polishing — Cap Draft Passes at Two",
      "D": "Your standards drive good quality, and capping revision passes on routine items will hand you back an hour every day.",
      "S": "\"Clear and sent beats polished and stuck in Drafts.\"",
      "L": [
        "Limit routine replies to 1 draft + 1 quick read-through—then send.",
        "Separate \"flagship A+ work\" (max 1 item today) from \"B+ maintenance.\"",
        "Clear 5 oldest small items in one 15-minute sprint to shrink mental clutter."
      ]
    },
    "ko": {
      "T": "부분적 과잉 다듬기 — 초안 수정 횟수를 최대 2회로 제한하세요",
      "D": "높은 기준은 좋은 자산이지만, 일상 업무의 수정 횟수만 2회로 제한해도 매일 1시간 이상 여유가 생깁니다.",
      "S": "\"임시보관함에 갇힌 완벽한 글보다 지금 보낸 명확한 한 줄이 훨씬 가치 있어.\"",
      "L": [
        "일상 답장은 초안 1회 + 가벼운 확인 1회 후 즉시 발송하세요.",
        "오늘 A+ 완성도를 쓸 핵심 업무는 딱 1개만 지정하세요.",
        "15분 스프린트로 오래된 작은 항목 5개를 털어내어 머릿속 짐을 가볍게 하세요."
      ]
    },
    "zh": {
      "T": "选择性过度修稿 — 把日常初稿修改轮次封顶为 2 遍",
      "D": "高标准是你的好品质，只要替常规事务限定“最多改两遍”，每天就能多省出整整一小时。",
      "S": "“清楚发出去的半分钟便条，胜过躺在草稿箱里的满分文章。”",
      "L": [
        "日常回复限死为：写 1 遍草稿 + 快速通读 1 遍 → 立刻发送。",
        "分清今天“必须精雕 A+ 作品”（最多 1 件）和“B+ 常规维护”。",
        "开一个 15 分钟小冲刺一口气清掉 5 件放太久的小尾巴。"
      ]
    },
    "ja": {
      "T": "部分的な磨きすぎ — 日常の下書き修正を最大2回までに制限しよう",
      "D": "高い基準は素晴らしい資産ですが、通常業務の見直し回数を2回までに抑えるだけで毎日1時間以上の余裕が戻ります。",
      "S": "「下書きフォルダで完璧を待つ文章より、今届いた分かりやすい2行の方がずっと価値がある。」",
      "L": [
        "日常の返信は「下書き1回 ＋ ざっと見直し1回」で即送信する。",
        "今日A+の質を注ぐ主力1件と、B+で済ませる維持作業を明確に分ける。",
        "15分スプリントで溜まっていた小さな未処理5件を一気に片付ける。"
      ]
    },
    "de": {
      "T": "Selektives Überpolieren — Entwurfsrunden auf maximal zwei deckeln",
      "D": "Hohe Qualität ist stark, aber wenn du bei Routinen auf zwei Durchgänge begrenzt, gewinnst du täglich rund eine Stunde zurück.",
      "S": "„Klar abgeschickt schlägt perfekt im Entwurfsordner.“",
      "L": [
        "Routine-Antworten auf 1 Entwurf + 1 kurzen Check begrenzen – dann absenden.",
        "Trenne heute klar maximal 1 „A+ Fokusarbeit“ von „B+ Alltagspflege“.",
        "Räume 5 kleine Altlasten in einem 15-Minuten-Sprint komplett ab."
      ]
    },
    "fr": {
      "T": "Sur-finition ciblée — Plafonnez les relectures de routine à deux",
      "D": "Votre exigence est une force ; limiter les passes sur les tâches courantes vous rendra facilement une heure chaque jour.",
      "S": "« Clair et envoyé vaut toujours mieux que parfait et bloqué dans les brouillons. »",
      "L": [
        "Limitez les réponses courantes à 1 jet + 1 relecture rapide, puis envoyez.",
        "Séparez 1 seul dossier A+ du jour des tâches de maintenance B+.",
        "Liquidez 5 vieux petits points en un sprint de 15 minutes pour alléger votre tête."
      ]
    },
    "es": {
      "T": "Fricción moderada — Separa horarios fijos de triaje y escritura breve",
      "D": "Contestas lo urgente, pero los correos medianos quedan en borrador por querer redactarlos demasiado completos.",
      "S": "\"Recibido y anotado; te confirmo el detalle definitivo el jueves antes de las 12h.\"",
      "L": [
        "Cuando un correo requiera pensar, responde ya en 2 líneas diciendo cuándo contestarás y archívalo fuera de vista.",
        "Revisa la bandeja 2 veces al día a horas cerradas en lugar de tener la pestaña abierta.",
        "Elimina disculpas largas por demora: un simple \"gracias por tu paciencia\" basta."
      ]
    },
    "pt": {
      "T": "Atrito moderado — Separe janelas de triagem e confirmações rápidas",
      "D": "Você resolve o urgente, mas mensagens médias travam esperando tempo perfeito para escrever tudo.",
      "S": "\"Recebido por aqui! Te dou a confirmação final até quinta ao meio-dia.\"",
      "L": [
        "Se precisar pesquisar antes, mande resposta de 2 linhas dando prazo e mova para pendências.",
        "Abra o e-mail em 2 horários fechados por dia em vez de deixar a aba piscando.",
        "Troque desculpas longas por atraso por um direto \"obrigado pela paciência\"."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Healthy High Standards — Keep Matching Effort to Real Impact",
      "D": "You are balancing craftsmanship with momentum smoothly. Keep protecting deep craft for work that truly matters while letting routine admin stay crisp and light.",
      "S": "\"I invest deep craft where it counts and keep routine tasks simple and swift.\"",
      "L": [
        "Keep using short reusable templates for recurring messages.",
        "Batch inbox triage twice daily rather than keeping it open all day.",
        "Enjoy the extra bandwidth you freed up for creative thinking."
      ]
    },
    "ko": {
      "T": "건강한 고효율 기준 — 중요도에 맞는 에너지 배분을 잘 유지하고 있습니다",
      "D": "완성도와 실행 속도의 균형이 아주 좋습니다. 정말 중요한 일에는 깊이 몰입하고 일상 업무는 가볍게 처리하는 지금의 감각을 유지하세요.",
      "S": "\"정말 중요한 일에 깊은 정성을 쓰고, 일상 업무는 간결하고 빠르게 끝낸다.\"",
      "L": [
        "반복되는 안내 메시지는 짧은 템플릿으로 유지하세요.",
        "받은편지함은 상시 열어두지 말고 하루 2회 배치 처리하세요.",
        "아껴둔 시간과 에너지를 창의적인 핵심 작업에 투자하세요."
      ]
    },
    "zh": {
      "T": "健康高效的高标准 — 继续按实际影响力分配精力",
      "D": "你把精工细作和推进速度平衡得很好。把深度打磨留给真正关键的少数工作，其余保持轻快爽利即可。",
      "S": "“我只在真正决定成果的地方深耕细作，日常琐事越简明越轻巧。”",
      "L": [
        "常用高频回复继续复用简短顺手的现成模板。",
        "每天固定集中处理 2 次收件箱，不要一整天开着耗散神思。",
        "把省下来的心智余裕投入更有创造力的事情上。"
      ]
    },
    "ja": {
      "T": "健全な高い基準 — 重要度に見合った力の配分を維持しよう",
      "D": "丁寧さと推進スピードのバランスがとても良好です。本当に大切な仕事に深いこだわりを注ぎ、雑務は軽やかに流し続けましょう。",
      "S": "「本当に価値が決まる場所に丁寧さを注ぎ、日常業務はシンプルかつ迅速に回す。」",
      "L": [
        "繰り返しの連絡には短い再利用テンプレートを活用し続ける。",
        "受信箱を常時開いたままにせず1日2回のバッチ処理に留める。",
        "浮いた時間と集中力を創造的な企画やコア業務に回す。"
      ]
    },
    "de": {
      "T": "Gesunde hohe Standards — Aufwand weiter nach echter Wirkung steuern",
      "D": "Du balancierst Sorgfalt und Tempo souverän. Investiere tiefe Ruhe dort, wo Qualität zählt, und halte Routine angenehm schlank.",
      "S": "„Ich gebe Tiefe, wo es wirklich zählt, und halte Routine klar und zügig.“",
      "L": [
        "Nutze weiterhin knappe Textvorlagen für wiederkehrende Nachrichten.",
        "Bearbeite das Postfach zweimal täglich gebündelt statt dauerhaft offen.",
        "Nutze den freien Kopf gezielt für anspruchsvolles kreatives Denken."
      ]
    },
    "fr": {
      "T": "Exigence saine et réaliste — Gardez l’effort proportionné à l’impact",
      "D": "Vous équilibrez très bien qualité et élan. Préservez votre finesse là où l’enjeu est fort tout en gardant l’administratif léger.",
      "S": "« J’investis de la finesse là où ça compte vraiment et je garde la routine simple et rapide. »",
      "L": [
        "Continuez d’utiliser des modèles courts pour les demandes répétitives.",
        "Triez vos messages en deux créneaux par jour plutôt qu’en continu.",
        "Savourez la bande passante libérée pour vos réflexions créatives."
      ]
    },
    "es": {
      "T": "Flujo ágil y sano — Cuida no reabrir mensajes ya decididos",
      "D": "Tienes buen criterio para priorizar mensajes sin quedar atrapado en redacción excesiva.",
      "S": "\"Claro y directo en 3 líneas, archivo y a otra cosa.\"",
      "L": [
        "Mantén plantillas guardadas para 3 respuestas repetitivas.",
        "Usa la regla de los 2 minutos al inicio del bloque.",
        "Cierra la pestaña del correo durante trabajo profundo."
      ]
    },
    "pt": {
      "T": "Caixa sob controle — Preserve blocos de foco longe do e-mail",
      "D": "Você responde com objetividade sem cair na armadilha de revisar tudo infinitamente.",
      "S": "\"3 linhas claras, envio feito e caixa limpa.\"",
      "L": [
        "Salve 3 respostas-modelo para dúvidas frequentes.",
        "Use a regra dos 2 minutos no início da triagem.",
        "Feche o cliente de e-mail fora dos horários combinados."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_perfectionist_triage_v1";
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
      window.gtag('event', "perfectionist_triage_complete", {
        tool_slug: "perfectionist-inbox-triage-lab",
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
      var shareUrl = "https://dopabrain.com/portal/tools/perfectionist-inbox-triage-lab.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "perfectionist-inbox-triage-lab",
        filename: "dopabrain-perfectionist-inbox-triage-lab-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#f59e0b",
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
