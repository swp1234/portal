/* Calendar Overcommitment & Polite "No" Audit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Calendar Overcommitment & Polite \"No\" Audit | DopaBrain",
    "metaDesc": "Saying \"yes\" to future favors because next month looks empty—then drowning in commitments when the week arrives? Audit 5 overcommitment traps locally and copy warm, respectful decline scripts.",
    "kicker": "CALENDAR OVERLOAD • POLITE \"NO\" AUDIT",
    "heroTitle": "Calendar Overcommitment & Polite \"No\" Audit",
    "heroLead": "Saying \"yes\" to future favors because next month looks empty—then drowning in commitments when the week arrives? Audit 5 overcommitment traps locally and copy warm, respectful decline scripts.",
    "chip1": "5 Yes-Traps",
    "chip2": "Warm \"No\" Scripts",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT WHY YOUR CALENDAR OVERFLOWS (1 = RARE, 5 = EVERY WEEK)",
    "step1Title": "Which automatic \"yes\" habits are crowding out your real priorities?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One optional commitment I will gracefully decline or reschedule this week (100% local):",
    "ctaBtn": "Audit Load & Generate Polite \"No\"",
    "resultBadge": "STEP 2 • YOUR CALENDAR PROTECTION & POLITE DECLINE KIT",
    "noteTitle": "Commitment to Reclaim This Week",
    "meterLabel": "Calendar Breathing Room Score",
    "scriptTitle": "Warm, Zero-Over-Explaining \"No\" Script",
    "stepsTitle": "3 Habits to Stop Future-Self Overbooking",
    "stickyTitle": "Is chronic overcommitment pushing you close to burnout?",
    "stickySub": "Take the free 90-second Burnout Test next",
    "stickyBtn": "Burnout Test →",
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
    "title": "무리한 약속·일정 과부하 점검 & 죄책감 없는 거절 툴 | DopaBrain",
    "metaDesc": "다음 달 달력이 비어 보여 쉽게 수락했다가 막상 그 주가 되면 일정에 치여 숨 막히나요? 5가지 과잉 수락 함정을 점검하고 관계를 해치지 않는 정중한 거절 멘트를 준비하세요.",
    "kicker": "과잉 수락·일정 과부하 점검 · 정중한 거절 스크립트",
    "heroTitle": "무리한 약속·일정 과부하 점검 & 죄책감 없는 거절 툴",
    "heroLead": "다음 달 달력이 비어 보여 쉽게 수락했다가 막상 그 주가 되면 일정에 치여 숨 막히나요? 5가지 과잉 수락 함정을 점검하고 관계를 해치지 않는 정중한 거절 멘트를 준비하세요.",
    "chip1": "5가지 수락 함정",
    "chip2": "정중한 거절 멘트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 일정이 넘치는 과잉 수락 원인 점검 (1 = 드묾, 5 = 매주 반복)",
    "step1Title": "정작 중요한 일과 휴식을 밀어내는 무의식적 수락 습관은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 정중히 거절하거나 일정을 조정할 비핵심 약속 1건 (100% 로컬):",
    "ctaBtn": "일정 과부하 진단 & 정중한 거절 멘트 보기",
    "resultBadge": "2단계 • 일정 보호 및 정중한 거절 프로토콜",
    "noteTitle": "이번 주 되찾을 나의 시간 항목",
    "meterLabel": "일정 여유·자율성 지수",
    "scriptTitle": "구구절절 변명 없는 정중한 거절 문장",
    "stepsTitle": "미래의 나를 과부하에서 지키는 3가지 습관",
    "stickyTitle": "거절하지 못한 일정들이 번아웃으로 쌓이고 있지는 않나요?",
    "stickySub": "무료 90초 번아웃 테스트로 현재 에너지 여력 확인",
    "stickyBtn": "번아웃 테스트 →",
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
    "title": "日程过载与不内疚礼貌说“不”审计工具 | DopaBrain",
    "heroTitle": "日程过载与不内疚礼貌说“不”审计工具",
    "heroLead": "看远期日历总觉得挺宽裕就满口答应，轮到本周兑现才恨不得分身？本地识别5大无意识点头惯性，生成简练暖心的“不解释型拒绝话术”。",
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
    "metaDesc": "看下个月日历还空着就顺口答应一堆人情，真到那周却累到喘不过气？本地诊断5大“瞎答应”陷阱，复制不伤感情的零废话拒绝脚本。",
    "kicker": "日程主权 • 过载承诺排查与礼貌拒绝话术",
    "chip1": "5大答应陷阱",
    "chip2": "暖心拒绝话术",
    "step1Badge": "第 1 步 • 排查日历总是爆满的惯性开关（1 = 少见，5 = 每周如此）",
    "step1Title": "哪些自动脱口而出的“好啊没问题”，正悄悄挤占你真正的人生优先级？",
    "step1Sub": "全部评估与本周想推掉的事项仅保存在本地浏览器。",
    "inputLabel": "选填：我这周打算礼貌推掉或改期的一项非核心承诺（100%本地）：",
    "ctaBtn": "审计负荷 & 生成我的礼貌拒绝句",
    "resultBadge": "第 2 步 • 你的日历缓冲保护与体面拒绝工具包",
    "noteTitle": "本周要赎回时间的一件事",
    "meterLabel": "日历呼吸空间得分",
    "scriptTitle": "温暖、不罗嗦找借口的 2 句话拒绝脚本",
    "stepsTitle": "别再拿“未来的自己”透支签单的3个习惯",
    "stickyTitle": "长期有求必应、满负荷运转是否已把你拉近职业倦怠？",
    "stickySub": "做一次免费90秒倦怠风险速测",
    "stickyBtn": "倦怠检查 →"
  },
  "ja": {
    "title": "予定詰め込み過多診断＆角を立てない丁寧な断り方ツール | DopaBrain",
    "heroTitle": "予定詰め込み診断＆罪悪感ゼロの断り方ツール",
    "heroLead": "先の予定はなぜか暇に見えて全部「OK」と言ってしまう癖はありませんか？5つの過剰承諾パターンをローカルで点検し、長い言い訳なしで角を立てずに断る文面を作成。",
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
    "metaDesc": "来月のカレンダーが空いて見えてつい引き受け、当日になってパンクしていませんか？5つの安請け合い習慣を点検し、言い訳しない温かい断り文面を作ります。",
    "kicker": "スケジュール防衛 • 安請け合い点検＆丁寧なNO",
    "chip1": "5つのOK癖",
    "chip2": "角なし断り文面",
    "step1Badge": "STEP 1 • 予定がパンクする原因を評価（1 = まれ、5 = 毎週）",
    "step1Title": "本当に大切な予定や休息を押し出している「反射的なOK」は何ですか？",
    "step1Sub": "診断内容や今週見直す予定メモはブラウザ内にのみ保存され、外部送信されません。",
    "inputLabel": "任意：今週、丁寧に辞退またはリスケする非中核の約束1件（100% ローカル）：",
    "ctaBtn": "負荷を診断して丁寧な断り文を作る",
    "resultBadge": "STEP 2 • カレンダー余白防衛＆丁寧なお断りプロトコル",
    "noteTitle": "今週取り戻す自分の時間枠",
    "meterLabel": "予定の余白・自律度スコア",
    "scriptTitle": "言い訳を並べず温かく断る2行スクリプト",
    "stepsTitle": "未来の自分に無理を押し付けない3つの習慣",
    "stickyTitle": "断れない予定の積み重ねがバーンアウトに近づいていませんか？",
    "stickySub": "無料の90秒バーンアウト診断で余力を確認",
    "stickyBtn": "燃え尽き診断 →"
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
    "title": "Auditoría de Agenda Sobrecargada y «No» Amable | DopaBrain",
    "heroTitle": "Auditoría de Sobrecarga en Agenda y Guiones de «No» Amable",
    "heroLead": "¿Aceptas todo el mes que viene porque el calendario luce vacío y luego sufres al llegar lunes? Evalúa 5 trampas del «sí» automático en local y protege tu tiempo.",
    "metaDesc": "¿Dices «sí» al mes próximo porque se ve vacío y luego colapsas cuando llega la semana? Audita 5 trampas en local y copia respuestas respetuosas para declinar.",
    "kicker": "AGENDA SATURADA • ARTE DEL «NO» AMABLE",
    "chip1": "5 Trampas del Sí",
    "chip2": "Guiones de «No»",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • DETECTA POR QUÉ SE DESBORDA TU AGENDA (1 = RARO, 5 = CADA SEMANA)",
    "step1Title": "¿Qué hábitos de «sí» automático están desplazando tus prioridades reales?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Un compromiso opcional que declinaré o reprogramaré esta semana con tacto (100 % local):",
    "ctaBtn": "Auditar Carga y Crear «No» Amable",
    "resultBadge": "PASO 2 • TU KIT DE PROTECCIÓN DE AGENDA Y DECLINACIÓN AMABLE",
    "noteTitle": "Compromiso a Recuperar Esta Semana",
    "meterLabel": "Margen de Respiro en Agenda",
    "scriptTitle": "Guion de «No» Cálido Sin Dar Mil Excusas",
    "stepsTitle": "3 Hábitos Para Dejar de Sobrecargar Tu Yo Futuro",
    "stickyTitle": "¿Aceptar de más te está llevando cerca del burnout crónico?",
    "stickySub": "Haz gratis el Test de Burnout en 90 segundos",
    "stickyBtn": "Test Burnout →"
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
    "title": "Auditoria de Agenda Lotada e «Não» Elegante | DopaBrain",
    "heroTitle": "Auditoria de Hipercompromisso na Agenda e «Não» Gentil",
    "heroLead": "Aceita compromissos para o mês que vem porque está vazio e depois trava quando a semana começa? Avalie 5 armadilhas localmente e proteja seu fôlego.",
    "metaDesc": "Diz «sim» ao próximo mês porque a agenda parece vazia e depois se afoga quando a semana chega? Audite 5 armadilhas localmente e copie recusas gentis.",
    "kicker": "AGENDA SOBRECARREGADA • «NÃO» ELEGANTE",
    "chip1": "5 Armadilhas do Sim",
    "chip2": "Scripts de «Não»",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • VEJA POR QUE SUA AGENDA TRANSBORDA (1 = RARO, 5 = TODA SEMANA)",
    "step1Title": "Quais hábitos de «sim» automático estão atropelando suas prioridades?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Um compromisso opcional que vou recusar ou remarcar com elegância esta semana (100 % local):",
    "ctaBtn": "Auditar Carga e Gerar «Não» Gentil",
    "resultBadge": "PASSO 2 • SEU KIT DE PROTEÇÃO DE AGENDA E RECUSA GENTIL",
    "noteTitle": "Compromisso Para Liberar Nesta Semana",
    "meterLabel": "Índice de Folga na Agenda",
    "scriptTitle": "Script de «Não» Acolhedor Sem Se Explicar Demais",
    "stepsTitle": "3 Hábitos Para Parar de Lotar Seu Eu Futuro",
    "stickyTitle": "Aceitar tudo está deixando você perto do burnout?",
    "stickySub": "Faça grátis o Teste de Burnout em 90 segundos",
    "stickyBtn": "Teste Burnout →"
  },
  "de": {
    "title": "Kalender-Überlastung & Höflich „Nein“ sagen Audit | DopaBrain",
    "heroTitle": "Überlastungs-Audit & Höflich „Nein“ sagen Kit",
    "heroLead": "Weit entfernte Wochen wirken immer herrlich frei, bis sie plötzlich vor der Tür stehen. Entlarve 5 automatische Ja-Reflexe lokal und kopiere respektvolle Absagen ohne Rechtfertigung.",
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
    "metaDesc": "Sagst du zukünftigen Bitten zu, weil der nächste Monat noch leer aussieht — und gehst dann in der Woche unter? Prüfe 5 Ja-Fallen lokal für warme Absage-Skripte.",
    "kicker": "KALENDER-SCHUTZ • HÖFLICH NEIN SAGEN",
    "chip1": "5 Ja-Fallen",
    "chip2": "Warme Absage-Texte",
    "step1Badge": "SCHRITT 1 • KALENDER-ÜBERFLUTUNG PRÜFEN (1 = SELTEN, 5 = JEDE WOCHE)",
    "step1Title": "Welche automatische Zusage verdrängt gerade deine echten Prioritäten?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine verzichtbare Verpflichtung, die ich diese Woche höflich absage (100 % lokal):",
    "ctaBtn": "Last prüfen & höfliches Nein generieren",
    "resultBadge": "SCHRITT 2 • DEIN KALENDERSCHUTZ & ABSAGE-PROTOKOLL",
    "noteTitle": "Zeitfenster, das ich zurückhole",
    "meterLabel": "Kalender-Atempause",
    "scriptTitle": "Herzliches Nein ohne langes Rechtfertigen",
    "stepsTitle": "3 Gewohnheiten gegen das Überbuchen deines Zukunfts-Ichs",
    "stickyTitle": "Treibt chronisches Alles-Zusagen dich in Richtung Burnout?",
    "stickySub": "Kostenlosen 90-Sek-Burnout-Test machen",
    "stickyBtn": "Burnout-Test →"
  },
  "fr": {
    "title": "Audit Surcharge d’Agenda & Savoir Dire « Non » avec Tact | DopaBrain",
    "heroTitle": "Audit Surcharge d’Agenda & Refus Poli",
    "heroLead": "Les semaines futures paraissent toujours spacieuses jusqu’à ce qu’elles arrivent. Repérez 5 réflexes d’acquiescement en local et préparez des « non » respectueux sans sur-justifier.",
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
    "metaDesc": "Vous dites « oui » quand le mois prochain semble vide, puis vous étouffez le jour J ? Auditez 5 pièges de sur-engagement en local et copiez des refus chaleureux.",
    "kicker": "PROTECTION AGENDA • REFUS POLI SANS CULPABILITÉ",
    "chip1": "5 pièges du Oui",
    "chip2": "Scripts de refus doux",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA SURCHARGE (1 = RARE, 5 = CHAQUE SEMAINE)",
    "step1Title": "Quels « oui » automatiques étouffent vos vraies priorités ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Un engagement facultatif à décliner ou reporter cette semaine (100 % local) :",
    "ctaBtn": "Auditer & générer mon « Non » poli",
    "resultBadge": "ÉTAPE 2 • VOTRE KIT DE PROTECTION D’AGENDA",
    "noteTitle": "Engagement à libérer cette semaine",
    "meterLabel": "Respiration de votre agenda",
    "scriptTitle": "Script de refus chaleureux sans longues excuses",
    "stepsTitle": "3 réflexes pour ne plus surcharger votre « moi futur »",
    "stickyTitle": "Cette sur-sollicitation chronique vous rapproche-t-elle du burn-out ?",
    "stickySub": "Faire le test gratuit Burn-out en 90 s",
    "stickyBtn": "Test Burn-out →"
  },
  "ru": {
    "title": "Аудит перегрузки дел и мягкого «нет» | DopaBrain",
    "heroTitle": "Аудит перегрузки дел и мягкого «нет»",
    "heroLead": "Остановите привычку соглашаться на всё и получите вежливые формулы отказа.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "ओवरकमिटमेंट व विनम्र \"नहीं\" ऑडिट | DopaBrain",
    "heroTitle": "ओवरकमिटमेंट व विनम्र \"नहीं\" ऑडिट",
    "heroLead": "भविष्य की ज़्यादा हामी भरना रोकें और 2-लाइन की विनम्र मनाही स्क्रिप्ट पाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Audit Overcommitment & Cara Menolak Sopan | DopaBrain",
    "heroTitle": "Audit Overcommitment & Cara Menolak Sopan",
    "heroLead": "Hentikan kebiasaan mudah mengiyakan jadwal dan siapkan kalimat menolak yang hangat.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Aşırı Taahhüt ve Nazik \"Hayır\" Denetimi | DopaBrain",
    "heroTitle": "Aşırı Taahhüt ve Nazik \"Hayır\" Denetimi",
    "heroLead": "Takvim aşırı yükünü 24 saat kuralı ve nazik ret cümleleriyle durdurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "future_self_illusion",
    "en": "Future-Self Illusion — Assuming next month’s you will magically have endless free time",
    "ko": "미래의 나 착시 — 다음 달의 나는 지금보다 훨씬 한가하고 체력이 넘칠 거라 착각함",
    "zh": "“未来的我”幻觉——总觉得下个月的我一定会魔法般清闲又有精神",
    "ja": "未来の自分錯覚——来月の自分はなぜか暇で体力も余っていると思い込む",
    "de": "Zukunfts-Ich-Illusion: glauben, im nächsten Monat sei man magisch frei und ausgeruht",
    "fr": "Illusion du moi futur : croire que le mois prochain vous aurez soudain tout votre temps",
    "es": "Ilusión del yo futuro — Suponer que el mes próximo tendrás magia y tiempo libre infinito",
    "pt": "Ilusão do eu futuro — Presumir que você do próximo mês terá tempo infinito sobrando"
  },
  {
    "id": "instant_yes_reflex",
    "en": "Instant \"Yes\" Reflex — Agreeing on the spot before checking your actual calendar or energy",
    "ko": "즉각 수락 반사 — 달력과 체력을 확인하기도 전에 그 자리에서 바로 \"네\"라고 답함",
    "zh": "当场秒答应反射——没低头核对实际日历和体力，就条件反射回“没问题”",
    "ja": "反射的即答OK——手帳や体力残量を見ないままその場で「いいですよ」と答える",
    "de": "Sofort-Ja-Reflex: zusagen, bevor Kalender und Energie überhaupt geprüft wurden",
    "fr": "Réflexe du oui instantané avant même de vérifier votre agenda ou votre énergie",
    "es": "Reflejo de «sí» al instante — Aceptar en el acto sin mirar agenda ni energía real",
    "pt": "Reflexo de «sim» imediato — Topar na hora antes de checar agenda e energia reais"
  },
  {
    "id": "over_explaining",
    "en": "Over-Explaining Guilt — Writing long excuses when declining, inviting counter-negotiation",
    "ko": "구구절절 변명 — 거절할 때 긴 핑계를 대다가 오히려 상대에게 설득당함",
    "zh": "愧疚式疯狂解释——拒绝别人时写一大段长理由，结果给对方留出讨价还价的空子",
    "ja": "罪悪感の長文言い訳——断る時に長い理由を書いてしまい相手に交渉の隙を与える",
    "de": "Über-Erklären aus Schuldgefühl: lange Ausreden laden zum Nachverhandeln ein",
    "fr": "Sur-justification par culpabilité qui invite l’autre à insister ou négocier",
    "es": "Culpa y excusas largas — Escribir párrafos de disculpa que invitan a insistirte",
    "pt": "Explicação excessiva por culpa — Escrever desculpas longas que abrem brecha para insistirem"
  },
  {
    "id": "zero_buffer_blocks",
    "en": "Wall-to-Wall Booking — Scheduling tasks back-to-back with zero margin for delays",
    "ko": "여백 없는 빽빽한 일정 — 돌발 변수나 이동·휴식 버퍼 없이 일정을 꽉 채움",
    "zh": "密不透风排期——事情一件紧挨一件排满，半点交通延误或喘息缓冲都没留",
    "ja": "余白ゼロのぎっしり予定——移動や遅延・休息のバッファなしでタスクを詰め込む",
    "de": "Nahtlos verplanter Kalender ohne Puffer für Verzögerungen oder Durchatmen",
    "fr": "Agenda collé-serré sans la moindre marge pour imprévus ou respiration",
    "es": "Agenda pared con pared — Encadenar tareas sin margen para imprevistos",
    "pt": "Agenda colada parede a parede — Marcar tudo seguido sem folga para atrasos"
  },
  {
    "id": "invisible_favors",
    "en": "Scope Creep Favors — Accepting \"quick 10-minute favors\" that routinely eat 2 hours",
    "ko": "작은 부탁 누적 — \"금방 끝나는 일\"이라며 수락한 부탁이 2시간씩 잡아먹음",
    "zh": "低估“小忙”体积——口头说是“10分钟小忙”，做起来每次稳吃掉2小时",
    "ja": "「10分の軽い頼み事」錯覚——引き受けるたびに毎回2時間コースに化ける",
    "de": "Versteckte Zeitfresser: „kurze 10-Min-Gefallen“, die jedes Mal 2 Stunden fressen",
    "fr": "Faveurs chronophages : les « petits services de 10 min » qui mangent 2 heures",
    "es": "Favores de «10 minutitos» — Aceptar mini-favores que siempre consumen 2 horas",
    "pt": "Favores de «10 minutinhos» — Aceitar favores pequenos que viram 2 horas de trabalho"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Chronically Overbooked — Adopt the 24-Hour Pause Rule & Trim 1 Item Today",
      "D": "Behavioral economists call overbooking future months the \"Yes-Damn Effect\" (Zauberman & Lynch, 2005): distant weeks always look spacious until they arrive. Never answer a new request on the spot—pause 24 hours and test whether you would say yes if it were TOMORROW.",
      "S": "\"Thank you so much for thinking of me! My plate is completely full right now so I have to pass to keep my current commitments solid—wishing you a great session!\"",
      "L": [
        "Adopt the 24-Hour Buffer Phrase: \"Let me check my calendar and get back to you tomorrow.\"",
        "Use the \"Tomorrow Test\": if you would dread doing it tomorrow, decline it for next month too.",
        "Renegotiate or drop 1 low-priority obligation already on this week’s calendar before Friday."
      ]
    },
    "ko": {
      "T": "만성 일정 과부하 — \"24시간 보류 규칙\"을 도입하고 오늘 1건부터 정중히 비우세요",
      "D": "행동경제학의 \"예스-댐 효과(Zauberman & Lynch, 2005)\"에 따르면 먼 미래의 시간은 실제보다 훨씬 넉넉해 보입니다. 앞으로 모든 요청은 즉답 대신 24시간 보류하고, \"내일 당장 해야 해도 수락할까?\"로 검증하세요.",
      "S": "\"먼저 떠올려 주셔서 정말 감사합니다! 현재 맡고 있는 핵심 일정에 집중해야 해서 이번에는 함께하기 어렵습니다. 멋진 진행 응원하겠습니다!\"",
      "L": [
        "즉답 대신 \"일정 확인 후 내일 말씀드리겠습니다\" 24시간 보류 문장을 기본값으로 쓰세요.",
        "\"내일 테스트\": 내일 당장 해야 한다면 부담스러울 일은 다음 달 일정이라도 지금 거절하세요.",
        "이번 주 이미 잡힌 비핵심 일정 1건을 정중히 조정하거나 취소해 숨통을 여세요."
      ]
    },
    "zh": {
      "T": "长期透支超载——立刻采用“24小时缓冲法则”并今天砍掉1项",
      "D": "行为经济学把对远期月份盲目答应的现象称为“Yes-Damn效应”(Zauberman & Lynch, 2005)：远看空白一片，近看窒息满档。永远别在被问当秒回答“好”，先停24小时并问一句“如果这件事明天就要做，我愿意吗？”",
      "S": "“特别感谢你想着我！但我近期手头排期实在已彻底满载，为了保住现有承诺的质量这次只能先婉拒了——祝你们这场顺利出彩！”",
      "L": [
        "把嘴边口头禅换成24小时缓冲句：“我先回去核对一下日程，明天给你准确回复”",
        "用“明天测试法”：只要一想“如果明天就要去干这事我会很烦”，下个月的邀请也直接婉拒",
        "周五前主动把本周日历里1件低优先级、其实不非做不可的事礼貌退掉或改期"
      ]
    },
    "ja": {
      "T": "慢性的オーバーブッキング——「24時間保留ルール」導入＆今日1件減らす",
      "D": "行動経済学では先の日程を安請け合いして後悔する現象を「Yes-Damn効果」(Zauberman & Lynch, 2005)と呼びます。「もし明日やるなら引き受けるか？」で必ず確認を。",
      "S": "「お声がけいただき本当にありがとうございます！ただ現在手持ちの予定が完全に埋まっており、既存の約束の質を守るため今回は見送らせてください。素敵な時間になりますように！」",
      "L": [
        "その場で答えず「予定を確認して明日お返事します」という24時間クッションを使う",
        "「明日が本番だとしたら本当にやりたいか？」テストで来月の誘いも精査する",
        "今週すでに予定表にある低優先度の義務を金曜までに1件だけ丁寧に手放す"
      ]
    },
    "de": {
      "T": "Chronisch überbucht — 24-Stunden-Pause einführen & 1 Punkt heute streichen",
      "D": "Die Verhaltensökonomie nennt es den „Yes-Damn-Effekt“ (Zauberman & Lynch, 2005): Künftige Wochen wirken leer, bis sie da sind. Antworte nie sofort, sondern teste: Würdest du es MORGEN auch zusagen?",
      "S": "„Vielen Dank, dass du an mich gedacht hast! Mein Kalender ist gerade komplett voll, daher muss ich leider passen, um meine laufenden Zusagen sauber zu halten — viel Erfolg dabei!“",
      "L": [
        "Den 24h-Puffersatz antrainieren: „Ich schaue kurz in meinen Kalender und melde mich morgen.“",
        "Den „Morgen-Test“ nutzen: Was dich morgen stressen würde, für nächsten Monat direkt ablehnen",
        "Noch vor Freitag eine verzichtbare Verpflichtung aus dieser Woche höflich zurückgeben"
      ]
    },
    "fr": {
      "T": "Surcharge chronique — Adoptez la règle des 24h & retirez 1 point aujourd’hui",
      "D": "L’économie comportementale nomme cela l’effet « Yes-Damn » (Zauberman & Lynch, 2005) : les mois lointains paraissent vides jusqu’à ce qu’ils arrivent. Faites toujours le « test de demain ».",
      "S": "« Merci beaucoup d’avoir pensé à moi ! Mon planning est complet en ce moment et je dois décliner pour tenir mes engagements en cours — belle réussite pour votre session ! »",
      "L": [
        "Adopter la phrase tampon de 24h : « Je vérifie mon agenda et je vous réponds demain. »",
        "Appliquer le « Test de Demain » : si vous redouteriez de le faire demain, refusez pour le mois prochain",
        "Annuler ou reporter avant vendredi 1 engagement peu prioritaire de cette semaine"
      ]
    },
    "es": {
      "T": "Sobrecarga crónica — Pausa 24 horas antes de aceptar y recorta 1 ítem hoy",
      "D": "Zauberman y Lynch (2005) llamaron a esto el «Efecto Sí-Maldición»: el futuro lejano siempre parece espacioso hasta que llega. Nunca respondas en el acto; pausa 24 horas y pregúntate si dirías sí si fuera MAÑANA.",
      "S": "«¡Muchísimas gracias por pensar en mí! Tengo esta etapa completamente llena y debo pasar esta vez para cumplir bien con lo actual — ¡les deseo un gran encuentro!»",
      "L": [
        "Adopta la frase colchón de 24 h: «Déjame revisar mi agenda y te confirmo mañana.»",
        "Usa el «Test de Mañana»: si te daría pereza hacerlo mañana, di no también para el mes próximo.",
        "Renegocia o baja 1 compromiso de baja prioridad ya agendado esta semana antes del viernes."
      ]
    },
    "pt": {
      "T": "Agenda cronicamente lotada — Regra de pausa de 24h e corte 1 item hoje",
      "D": "Economistas comportamentais chamam isso de «Efeito Sim-Que-Droga» (Zauberman & Lynch, 2005): meses futuros sempre parecem cheios de tempo até chegarem. Nunca responda na hora — espere 24h e teste se aceitaria se fosse AMANHÃ.",
      "S": "«Muito obrigado mesmo por lembrar de mim! Minha agenda está fechada no momento, então vou precisar declinar desta vez para honrar meus compromissos atuais — sucesso no encontro!»",
      "L": [
        "Adote a frase de respiro 24h: «Vou conferir minha agenda e te retorno amanhã.»",
        "Aplique o «Teste do Amanhã»: se você não toparia fazer isso amanhã, recuse também para o mês que vem.",
        "Renegocie ou cancele 1 compromisso de baixa prioridade desta semana antes de sexta."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Tight Calendar — Cap Daily Commitments & Keep 20% Open Buffer",
      "D": "You protect major priorities well, yet small ad-hoc favors keep eroding your margins. Blocking visible buffer slots stops accidental overbooking.",
      "S": "\"I can’t take on the full scope this week, though I can share a quick 5-minute tip on Wednesday.\"",
      "L": [
        "Block a visible 20% \"overflow/recovery\" buffer on your weekly calendar.",
        "Keep decline messages under 2 warm sentences—never over-explain.",
        "Audit recurring obligations once a month and sunset anything past its season."
      ]
    },
    "ko": {
      "T": "빠듯한 일정 — 하루 핵심 약속 상한과 20% 여백 버퍼를 잠가 두세요",
      "D": "큰 우선순위는 잘 지키지만 자잘한 부탁이 여유를 갉아먹고 있습니다. 캘린더에 눈에 보이는 \"여백 블록\"을 미리 잠가두면 과잉 수락이 확 줄어듭니다.",
      "S": "\"이번 주 전체를 맡기는 어렵지만 수요일에 5분 정도 간단한 방향 의견만 드리는 건 가능합니다.\"",
      "L": [
        "주간 캘린더에 20% \"여유·버퍼\" 블록을 미리 일정처럼 등록해 두세요.",
        "거절 메시지는 따뜻한 2문장 이내로 끝내고 긴 변명을 덧붙이지 마세요.",
        "월 1회 정기 모임·반복 약속을 점검해 유효기간이 끝난 항목을 정리하세요."
      ]
    },
    "zh": {
      "T": "排期偏紧——给每周强行锁留20%空白恢复缓冲带",
      "D": "大方向优先级你守得不错，主要是临时塞进来的“小帮忙”正在悄悄啃光留白。把缓冲时段直接写进日历可见区块即可止漏。",
      "S": "“这周实在腾不出完整时间配合全套，但我可以在周三抽5分钟分享几条小建议。”",
      "L": [
        "每周日历显眼地画出一块占20%的“意外溢流/恢复留白”块",
        "礼貌拒绝控制在前2句温暖的话内完成，绝不啰嗦辩解",
        "每月复盘清理一次不再适合当前阶段的例行固定承诺"
      ]
    },
    "ja": {
      "T": "ややタイトな予定——毎週20%の「空白バッファ」を予定表に確保",
      "D": "大きな優先順位は守れていますが、突発的な小さな頼み事が余白を少しずつ削っています。",
      "S": "「今週はフルで引き受けるのが難しいのですが、水曜日に5分ほどポイントだけ共有することはできます。」",
      "L": [
        "週の予定表に20%の「予備・回復バッファ」を目に見えるブロックとして入れておく",
        "断りの連絡は温かい2文以内に収め、理由をくどくど説明しない",
        "月1回、役割を終えた定例・定期的な約束を棚卸しして卒業する"
      ]
    },
    "de": {
      "T": "Straffer Kalender — 20 % sichtbaren Puffer gegen Kleinkram blocken",
      "D": "Deine Hauptprioritäten sitzen, doch spontane kleine Gefallen fressen still deine Luft. Ein sichtbarer Pufferblock stoppt das sofort.",
      "S": "„Den vollen Rahmen schaffe ich diese Woche nicht, gern teile ich Mittwoch kurz 5 Minuten ein paar Tipps.“",
      "L": [
        "Einen sichtbaren 20-%-„Puffer-/Erholungsblock“ fest im Wochenkalender blocken",
        "Absagen konsequent auf maximal 2 freundliche Sätze ohne Ausreden beschränken",
        "Einmal im Monat wiederkehrende Verpflichtungen ausmisten"
      ]
    },
    "fr": {
      "T": "Agenda serré — Bloquez 20 % de marge visible chaque semaine",
      "D": "Vous tenez l’essentiel, mais les petits services ponctuels grignotent vos marges. Bloquer un créneau tampon visible stoppe l’érosion.",
      "S": "« Je ne peux pas tout prendre cette semaine, mais je peux vous partager un conseil rapide en 5 min mercredi. »",
      "L": [
        "Bloquer visiblement 20 % de « marge imprévus / récupération » dans l’agenda",
        "Limiter vos messages de refus à 2 phrases chaleureuses sans sur-expliquer",
        "Auditer une fois par mois vos engagements récurrents pour clore ceux qui sont dépassés"
      ]
    },
    "es": {
      "T": "Agenda justa — Tope diario de citas y conserva 20 % libre",
      "D": "Proteges lo principal, pero pequeños favores sueltos van comiendo tu margen. Bloquear huecos visibles evita el exceso.",
      "S": "«No puedo tomar el proyecto completo esta semana, pero sí pasarte un apunte rápido el miércoles.»",
      "L": [
        "Bloquea un 20 % visible de «respiro/desborde» en tu calendario semanal.",
        "Mantén tus negativas amables en menos de 2 frases, sin dar mil excusas.",
        "Revisa compromisos recurrentes al mes y cierra lo que ya cumplió ciclo."
      ]
    },
    "pt": {
      "T": "Agenda apertada — Limite compromissos diários e proteja 20 % de folga",
      "D": "Você protege prioridades maiores, mas favores pontuais roem sua margem. Bloquear janelas visíveis impede sobrecarga.",
      "S": "«Não consigo assumir o escopo inteiro nesta semana, mas posso mandar uma dica rápida de 5 minutos na quarta.»",
      "L": [
        "Bloqueie 20 % visíveis de «folga/imprevistos» no calendário semanal.",
        "Mantenha recusas gentis em até 2 frases — nunca se justifique demais.",
        "Revise compromissos recorrentes todo mês e encerre os que já passaram da fase."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Intentional Calendar Stewardship — Strong Boundaries & High Impact",
      "D": "Your \"yes\" truly means yes because you protect your bandwidth honestly. Keep honoring your clear priorities.",
      "S": "\"Every clear no protects the quality of my most important yes.\"",
      "L": [
        "Keep using your 24-hour check-in before accepting new commitments.",
        "Protect your non-negotiable rest and deep-work blocks first.",
        "Enjoy delivering calm, unhurried quality on fewer, better priorities."
      ]
    },
    "ko": {
      "T": "주도적인 일정 관리 — 건강한 경계선과 높은 집중도를 유지하고 있습니다",
      "D": "나의 한계를 솔직하게 지키기 때문에 당신의 수락은 더욱 신뢰받습니다. 지금의 명료한 우선순위를 계속 유지하세요.",
      "S": "\"명확한 거절 하나가 내가 진짜 지키고 싶은 약속의 품질을 높여 준다.\"",
      "L": [
        "새로운 제안 전 하루 점검하는 여유를 계속 유지하세요.",
        "핵심 몰입과 휴식 블록을 늘 캘린더 최우선에 두세요.",
        "덜 채우고 더 깊게 완성하는 여유로운 리듬을 즐기세요."
      ]
    },
    "zh": {
      "T": "清醒的日程管家——边界笃定且产出从容高质",
      "D": "你答应的“好”之所以有分量，正因为你诚实地护住了自己的精力盘子。继续忠于真正重要的事。",
      "S": "“每一次干脆的拒绝，都在保护我最重要的那个‘好’的质量。”",
      "L": [
        "坚持接新任务前的24小时冷静核对惯例",
        "继续把不可谈判的睡眠休息与深度专注时段放在最前面",
        "享受在更少、更精的目标上从容交付高质量成果的节奏"
      ]
    },
    "ja": {
      "T": "見事な時間管理——揺るがない境界と質の高い成果",
      "D": "余力を正直に守っているからこそ、あなたの「はい」には確かな信頼と重みがあります。",
      "S": "「明確な『ノー』の一つひとつが、本当に大切な『イエス』の質を守っている。」",
      "L": [
        "新しい承諾前の24時間チェック習慣を引き続き維持する",
        "譲れない休息と深い集中時間を最優先で守り続ける",
        "数を絞った大事なテーマで落ち着いた高品質を楽しむ"
      ]
    },
    "de": {
      "T": "Bewusste Kalender-Führung — klare Grenzen & hohe Qualität",
      "D": "Dein „Ja“ ist verlässlich, weil du deine Kapazität ehrlich schützt. Bleib bei deinen klaren Prioritäten.",
      "S": "„Jedes klare Nein schützt die Qualität meines wichtigsten Ja.“",
      "L": [
        "Den 24h-Check vor neuen Zusagen weiter beibehalten",
        "Nicht verhandelbare Ruhe- und Deep-Work-Blöcke zuerst schützen",
        "Ruhige, unhetzte Qualität bei weniger und besseren Themen genießen"
      ]
    },
    "fr": {
      "T": "Maîtrise sereine de votre agenda — limites claires & fort impact",
      "D": "Votre « oui » a toute sa valeur parce que vous respectez honnêtement votre bande passante.",
      "S": "« Chaque non posé protège directement la qualité de mes oui essentiels. »",
      "L": [
        "Conserver le temps de réflexion de 24h avant tout nouvel accord",
        "Protéger en premier lieu vos plages de repos et de travail profond",
        "Savourer une qualité calme et posée sur un nombre choisi de priorités"
      ]
    },
    "es": {
      "T": "Custodia intencional del tiempo — Límites firmes y alto impacto",
      "D": "Tu «sí» vale de verdad porque proteges honestamente tu ancho de banda.",
      "S": "«Cada no claro protege la calidad de mi sí más importante.»",
      "L": [
        "Mantén tu pausa de 24 h antes de aceptar compromisos nuevos.",
        "Blinda primero descanso y trabajo profundo.",
        "Disfruta entregar calidad serena en menos metas mejor elegidas."
      ]
    },
    "pt": {
      "T": "Gestão intencional da agenda — Limites fortes e alto impacto",
      "D": "Seu «sim» tem peso real porque você respeita sua capacidade de verdade.",
      "S": "«Cada não claro protege a qualidade do meu sim mais importante.»",
      "L": [
        "Continue checando com pausa de 24h antes de aceitar novidades.",
        "Blinde primeiro seu descanso e blocos de foco profundo.",
        "Aproveite entregar qualidade calma em menos frentes bem escolhidas."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_overcommitment_audit_v1";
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
      window.gtag('event', "overcommitment_audit_complete", {
        tool_slug: "chronic-overcommitment-no-audit",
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
      var shareUrl = "https://dopabrain.com/portal/tools/chronic-overcommitment-no-audit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "chronic-overcommitment-no-audit",
        filename: "dopabrain-chronic-overcommitment-no-audit-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#f59e0b",
        accent2: "#14b8a6"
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
