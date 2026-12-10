/* Pre-Sleep Racing Thoughts Brain-Dump Vault
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Pre-Sleep Racing Thoughts Brain-Dump Vault | DopaBrain",
    "metaDesc": "Head hits the pillow and your brain suddenly lists every awkward memory and tomorrow’s to-dos? Audit 5 bedtime thought loops locally and park them safely until morning.",
    "kicker": "NIGHTTIME MIND OFF-LOAD • 100% LOCAL VAULT",
    "heroTitle": "Pre-Sleep Racing Thoughts Brain-Dump Vault",
    "heroLead": "Head hits the pillow and your brain suddenly lists every awkward memory and tomorrow’s to-dos? Audit 5 bedtime thought loops locally and park them safely until morning.",
    "chip1": "5 Nighttime Loops",
    "chip2": "Morning Parking Vault",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE TONIGHT’S MENTAL NOISE (1 = QUIET, 5 = RACING)",
    "step1Title": "What is keeping your mind spinning at bedtime tonight?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Park tomorrow’s #1 nagging thought here so your brain can let go tonight (100% local):",
    "ctaBtn": "Lock Thoughts Until Morning",
    "resultBadge": "STEP 2 • YOUR BEDTIME MIND OFF-LOAD COMPLETE",
    "noteTitle": "Safely Parked Until Tomorrow Morning",
    "meterLabel": "Bedtime Cognitive Quiet",
    "scriptTitle": "Nighttime Mental Closure Cue",
    "stepsTitle": "3 Gentle Wind-Down Steps After Locking Your Vault",
    "stickyTitle": "Want gentle ambient rain or brown noise to drift off?",
    "stickySub": "Open the free White Noise Soundscape Mixer next",
    "stickyBtn": "White Noise →",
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
    "title": "잠들기 전 꼬리 무는 생각 비우기 금고 | DopaBrain",
    "metaDesc": "베개에 머리만 대면 내일 할 일과 온갖 걱정이 몰려오나요? 5가지 취침 전 생각 루프를 비공개로 점검하고 내일 아침까지 안전하게 보관해 두세요.",
    "kicker": "취침 전 머릿속 비우기 · 100% 로컬 금고",
    "heroTitle": "잠들기 전 꼬리 무는 생각 비우기 금고",
    "heroLead": "베개에 머리만 대면 내일 할 일과 온갖 걱정이 몰려오나요? 5가지 취침 전 생각 루프를 비공개로 점검하고 내일 아침까지 안전하게 보관해 두세요.",
    "chip1": "5가지 야간 생각 루프",
    "chip2": "아침 보관 금고",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 오늘 밤 머릿속 소음 점검 (1 = 고요함, 5 = 복잡함)",
    "step1Title": "오늘 밤 잠들기 전 머릿속을 가장 바쁘게 돌리는 생각은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "오늘 밤 뇌가 붙잡고 있는 내일 걱정 1가지를 여기에 보관하세요 (100% 로컬):",
    "ctaBtn": "내일 아침까지 생각 안전 보관하기",
    "resultBadge": "2단계 • 취침 전 머릿속 비우기 완료",
    "noteTitle": "내일 아침까지 안전하게 맡겨둔 메모",
    "meterLabel": "취침 전 마음 고요 지수",
    "scriptTitle": "뇌에 하루 마감을 알리는 문장",
    "stepsTitle": "생각을 보관한 뒤 바로 이어가는 3단계 이완",
    "stickyTitle": "부드러운 빗소리나 브라운 노이즈로 편안히 잠들어 볼까요?",
    "stickySub": "무료 백색소음·자연 소리 믹서로 숙면 환경 만들기",
    "stickyBtn": "수면 사운드 →",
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
    "title": "睡前思绪清空与担忧寄存保险箱 | DopaBrain",
    "heroTitle": "睡前思绪清空与担忧寄存保险箱",
    "heroLead": "一躺到床上脑子反而异常清醒，把尴尬往事和明天任务循环播放？在本地梳理 5 类夜间思绪噪音，放心寄存到天亮再处理。",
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
    "metaDesc": "刚沾枕头脑子就开始回放白天的尴尬和明天的待办清单？在本地自查 5 种睡前思绪循环，安全寄存杂念直到明天清晨。",
    "kicker": "夜间卸下思绪 • 100% 本地保险箱",
    "chip1": "5 类夜间循环",
    "chip2": "天亮再取寄存箱",
    "step1Badge": "第 1 步 • 评估今晚睡前脑内噪音（1 = 平静，5 = 飞速运转）",
    "step1Title": "今晚躺在床上最让大脑停不下来的是什么念头？",
    "step1Sub": "所有输入 100% 保存在本地浏览器中——不会向外界发送任何隐私信息。",
    "inputLabel": "把今晚最绕心的那 1 件明日待办先存进这里，让大脑今晚放手（100% 本地）：",
    "ctaBtn": "锁定杂念直到明早清醒再取",
    "resultBadge": "第 2 步 • 你的睡前思绪卸载已完成",
    "noteTitle": "已安全寄存至明天早上",
    "meterLabel": "睡前心智宁静度",
    "scriptTitle": "告知大脑“今晚关门打烊”的收尾句",
    "stepsTitle": "寄存思绪后的 3 个温和助眠步骤",
    "stickyTitle": "想搭配柔雨声或棕色白噪音更好入睡吗？",
    "stickySub": "打开免费白噪音自然声景混音器",
    "stickyBtn": "助眠声景 →"
  },
  "ja": {
    "title": "就寝前のぐるぐる思考デトックス・ブレインダンプ | DopaBrain",
    "heroTitle": "就寝前の思考デトックス・ブレインダンプ",
    "heroLead": "布団に入ると急に明日のタスクや反省会が頭を回り始めますか？5つの夜間思考ループをローカルで整理し、翌朝まで安心して思考を預けましょう。",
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
    "metaDesc": "枕に頭をつけた途端に明日の予定や気まずい記憶が浮かんで眠れませんか？5つの就寝前思考ループを整理し、翌朝まで安全に思考を預けます。",
    "kicker": "就寝前の脳内オフロード • 100% ローカル金庫",
    "chip1": "5つの夜間ループ",
    "chip2": "朝まで預ける金庫",
    "step1Badge": "STEP 1 • 今夜の寝る前の思考ノイズを評価（1 = 静か、5 = 過回転）",
    "step1Title": "今夜、眠りにつく前の頭を最も忙しく回しているものは何ですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "今夜脳が手放せない明日の気がかりを1つここに預けておきましょう（100% ローカル）：",
    "ctaBtn": "翌朝まで思考を安全にロックする",
    "resultBadge": "STEP 2 • 就寝前の頭の中オフロード完了",
    "noteTitle": "明日の朝まで安全に預けたメモ",
    "meterLabel": "就寝前の心の静けさ",
    "scriptTitle": "脳に「今日は閉店」を伝える区切りの一言",
    "stepsTitle": "思考を預けた後にすぐ行う 3 つの穏やか入眠ステップ",
    "stickyTitle": "穏やかな雨音やブラウンノイズで眠りにつきやすくしますか？",
    "stickySub": "無料のホワイトノイズ・自然音ミキサーを開く",
    "stickyBtn": "睡眠サウンド →"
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
    "title": "Bóveda Nocturna para Mente Acelerada Antes de Dormir | DopaBrain",
    "heroTitle": "Bóveda Nocturna para Descargar Pensamientos Antes de Dormir",
    "heroLead": "¿Tocas la almohada y tu cerebro empieza a enumerar pendientes y recuerdos incómodos? Evalúa 5 bucles nocturnos en local y apárcalos con calma hasta mañana.",
    "metaDesc": "¿Apoyas la cabeza y tu mente repasa errores y pendientes de mañana? Audita 5 bucles nocturnos en local y déjalos guardados con seguridad hasta el amanecer.",
    "kicker": "DESCARGA MENTAL NOCTURNA • 100 % PRIVADO",
    "chip1": "5 Bucles Nocturnos",
    "chip2": "Aparcamiento Matinal",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • EVALÚA EL RUIDO MENTAL DE ESTA NOCHE (1 = CALMA, 5 = ACELERADO)",
    "step1Title": "¿Qué mantiene girando tu mente a la hora de dormir hoy?",
    "step1Sub": "Tus respuestas permanecen 100 % privadas en tu navegador; nada personal sale de aquí.",
    "inputLabel": "Aparca aquí el pensamiento #1 de mañana para que tu cerebro suelte esta noche (100 % local):",
    "ctaBtn": "Guardar Pensamientos Hasta Mañana",
    "resultBadge": "PASO 2 • DESCARGA MENTAL NOCTURNA COMPLETADA",
    "noteTitle": "Guardado a Salvo Hasta Mañana por la Mañana",
    "meterLabel": "Calma Cognitiva Antes de Dormir",
    "scriptTitle": "Señal Nocturna de Cierre Mental",
    "stepsTitle": "3 Gestos Suaves Tras Cerrar tu Bóveda Nocturna",
    "stickyTitle": "¿Quieres lluvia suave o ruido marrón para conciliar el sueño?",
    "stickySub": "Abre gratis el Mezclador de Ruido Blanco para Dormir",
    "stickyBtn": "Sonidos →"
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
    "title": "Cofre Noturno para Mente Acelerada Antes de Dormir | DopaBrain",
    "heroTitle": "Cofre Noturno de Pensamentos Acelerados Antes de Dormir",
    "heroLead": "Bota a cabeça no travesseiro e a mente lista cada erro passado e tarefa de amanhã? Avalie 5 ciclos noturnos localmente e estacione tudo até a manhã.",
    "metaDesc": "Encosta a cabeça no travesseiro e o cérebro dispara memórias e tarefas de amanhã? Audite 5 ciclos noturnos localmente e estacione tudo até de manhã.",
    "kicker": "DESCARREGO MENTAL NOTURNO • COFRE 100 % LOCAL",
    "chip1": "5 Ciclos Noturnos",
    "chip2": "Estacionamento Matinal",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE O BARULHO MENTAL DESTA NOITE (1 = CALMO, 5 = ACELERADO)",
    "step1Title": "O que está mantendo sua mente girando na hora de deitar hoje?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Estacione aqui o pensamento #1 de amanhã para sua mente soltar hoje (100 % local):",
    "ctaBtn": "Trancar Pensamentos Até Amanhã",
    "resultBadge": "PASSO 2 • DESCARGA MENTAL NOTURNA CONCLUÍDA",
    "noteTitle": "Estacionado com Segurança Até Amanhã de Manhã",
    "meterLabel": "Silêncio Cognitivo Noturno",
    "scriptTitle": "Sinal de Encerramento Mental da Noite",
    "stepsTitle": "3 Passos Suaves Após Fechar Seu Cofre",
    "stickyTitle": "Quer chuva leve ou ruído marrom para adormecer?",
    "stickySub": "Abra grátis o Mixer de Ruído Branco Noturno",
    "stickyBtn": "Sons Sono →"
  },
  "de": {
    "title": "Gedanken-Tresor vor dem Einschlafen | DopaBrain",
    "heroTitle": "Gedanken-Tresor vor dem Einschlafen",
    "heroLead": "Im Bett gehen plötzlich alle Aufgaben von morgen im Kopf los? Prüfe 5 typische Einschlafloops lokal und schließe sie sicher bis morgen früh weg.",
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
    "metaDesc": "Kaum liegt der Kopf auf dem Kissen, rattert das Gehirn To-dos und peinliche Momente ab? Prüfe 5 abendliche Grübelschleifen lokal und parke sie bis zum Morgen.",
    "kicker": "ABEND-ENTLASTUNG • 100 % LOKALER TRESOR",
    "chip1": "5 Nacht-Schleifen",
    "chip2": "Morgen-Parkplatz",
    "step1Badge": "SCHRITT 1 • GEDANKENLÄRM HEUTE ABEND PRÜFEN (1 = RUHIG, 5 = RASEND)",
    "step1Title": "Was hält dein Gedankenkarussell vor dem Schlafen gerade am Laufen?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Parke hier den einen lästigen Gedanken für morgen, damit dein Kopf loslässt (100 % lokal):",
    "ctaBtn": "Gedanken bis morgen sicher verschließen",
    "resultBadge": "SCHRITT 2 • DEIN ABEND-ENTLASTUNGSPROTOKOLL STEHT",
    "noteTitle": "Sicher geparkt bis morgen früh",
    "meterLabel": "Abendliche Gedankenruhe",
    "scriptTitle": "Klare gedankliche Nachtruhe-Formel",
    "stepsTitle": "3 sanfte Runterfahr-Schritte nach dem Wegschließen",
    "stickyTitle": "Sanften Regen oder Brown Noise zum Einschlafen nutzen?",
    "stickySub": "Öffne als Nächstes den kostenlosen White-Noise-Mixer",
    "stickyBtn": "Schlafklänge →"
  },
  "fr": {
    "title": "Coffre Vide-Tête Avant de Dormir | DopaBrain",
    "heroTitle": "Coffre Vide-Tête Avant de Dormir",
    "heroLead": "Dès que vous éteignez la lumière, les tâches de demain ou souvenirs gênants défilent ? Repérez 5 boucles du coucher en local et mettez-les en consigne jusqu’à demain matin.",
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
    "metaDesc": "La tête touche l’oreiller et votre cerveau déroule déjà la liste de demain ? Auditez 5 boucles mentales du soir en local et garez-les en sûreté jusqu’au matin.",
    "kicker": "DÉCHARGE MENTALE DU SOIR • COFFRE LOCAL",
    "chip1": "5 boucles nocturnes",
    "chip2": "Consigne jusqu’au matin",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LE BRUIT MENTAL CE SOIR (1 = CALME, 5 = AGITÉ)",
    "step1Title": "Qu’est-ce qui fait encore tourner votre esprit au coucher ce soir ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est envoyé.",
    "inputLabel": "Déposez ici la préoccupation #1 de demain pour que le cerveau lâche prise (100 % local) :",
    "ctaBtn": "Verrouiller ces pensées jusqu’au matin",
    "resultBadge": "ÉTAPE 2 • DÉCHARGE MENTALE DU SOIR TERMINÉE",
    "noteTitle": "En sûreté jusqu’à demain matin",
    "meterLabel": "Calme cognitif au coucher",
    "scriptTitle": "Phrase de fermeture mentale de la journée",
    "stepsTitle": "3 gestes doux pour glisser vers le sommeil ensuite",
    "stickyTitle": "Envie d’un bruit brun ou de pluie douce pour vous endormir ?",
    "stickySub": "Ouvrir notre Mixeur Bruit Blanc & Ambiances gratuit",
    "stickyBtn": "Sons sommeil →"
  },
  "ru": {
    "title": "Хранилище мыслей перед сном | DopaBrain",
    "heroTitle": "Хранилище мыслей перед сном",
    "heroLead": "Проверьте 5 ночных мысленных петель и отложите завтрашние заботы до утра.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "प्री-स्लीप ब्रेन-डम्प वॉल्ट | DopaBrain",
    "heroTitle": "प्री-स्लीप ब्रेन-डम्प वॉल्ट",
    "heroLead": "सोने से पहले के 5 विचार लूप जांचें और कल की चिंताओं को सुबह तक सुरक्षित रखें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Brankas Curhat Pikiran Sebelum Tidur | DopaBrain",
    "heroTitle": "Brankas Curhat Pikiran Sebelum Tidur",
    "heroLead": "Audit 5 lingkaran pikiran malam dan simpan kekhawatiran besok secara privat hingga pagi.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Uyku Öncesi Zihin Boşaltma Kasası | DopaBrain",
    "heroTitle": "Uyku Öncesi Zihin Boşaltma Kasası",
    "heroLead": "5 gece düşünce döngüsünü kontrol edin ve yarının kaygılarını sabaha dek park edin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "tomorrow_tasks",
    "en": "Tomorrow’s To-Do Rehearsal — Repeating tasks in your head so you won’t forget",
    "ko": "내일 할 일 리허설 — 잊을까 봐 머릿속으로 계속 되뇌임",
    "zh": "明日待办彩排 — 生怕明天忘了，一直在脑子里默背任务表",
    "ja": "明日の予定リハーサル — 忘れないように頭の中で何度もタスクを反芻する",
    "de": "Morgen-To-do-Probe — Aufgaben im Kopf wiederholen, um nichts zu vergessen",
    "fr": "Répétition du programme de demain — Réciter la liste pour ne rien oublier",
    "es": "Ensayo de pendientes de mañana — Repetir tareas mentalmente para no olvidarlas",
    "pt": "Ensaio das tarefas de amanhã — Repetir listas na cabeça para não esquecer nada"
  },
  {
    "id": "social_replay",
    "en": "Awkward Conversation Replay — Re-editing something you said earlier today",
    "ko": "대화 되감기 — 낮에 했던 말이나 표정을 반복해서 다시 편집함",
    "zh": "尴尬对话回放 — 反复重写白天下意识说出口的话或表情",
    "ja": "会話の気まずい再生 — 昼に言った言葉や反応を頭の中で何度も修正する",
    "de": "Peinliche Gesprächs-Wiederholung — Gesagtes von heute gedanklich endlos neu schneiden",
    "fr": "Rediffusion sociale — Rééditer en boucle ce que vous avez dit plus tôt",
    "es": "Repetición de charlas incómodas — Re-editar algo que dijiste durante el día",
    "pt": "Replay de conversas — Ficar reeditando na mente algo que você disse mais cedo"
  },
  {
    "id": "clock_pressure",
    "en": "Sleep-Math Anxiety — Calculating \"If I fall asleep right now I get X hours...\"",
    "ko": "수면 시간 계산 불안 — \"지금 자면 몇 시간 자지?\" 시계를 계속 확인함",
    "zh": "算睡眠时长焦虑 — “要是现在睡着还能睡 X 小时……”反复看表心算",
    "ja": "睡眠時間の逆算不安 — 「今寝たらあと何時間眠れるか」時計を見て計算する",
    "de": "Schlafzeit-Rechenstress — Ständig rechnen: „Wenn ich jetzt schlafe, bleiben X Stunden…“",
    "fr": "Calcul anxieux du sommeil — Compter les heures restantes si vous vous endormez là",
    "es": "Cálculo de horas de sueño — Contar «si me duermo ahora alcanzo X horas…»",
    "pt": "Matemática do relógio — Ficar calculando «se dormir agora terei X horas…»"
  },
  {
    "id": "late_scrolling",
    "en": "Bedtime Screen Stimulation — Reading intense news or feeds right before lights out",
    "ko": "취침 직전 자극 스크롤 — 불 끄기 직전까지 뉴스·영상을 시청함",
    "zh": "关灯前强刺激刷屏 — 临睡前还在刷刺激新闻或短视频流",
    "ja": "消灯直前までのスマホ刺激 — 寝る直前まで刺激の強いニュースやSNSを見る",
    "de": "Spätes Bildschirm-Scrollen — Kurz vorm Lichtaus noch aufwühlende Feeds lesen",
    "fr": "Écran stimulant tardif — Scroller actualités vives ou réseaux juste avant d’éteindre",
    "es": "Estímulo de pantalla tardío — Leer noticias o redes intensas justo antes de apagar la luz",
    "pt": "Tela intensa antes de deitar — Ler notícias ou feeds agitados logo antes de apagar a luz"
  },
  {
    "id": "unresolved_worry",
    "en": "Open-Ended \"What If\" Loops — Trying to solve big life questions in the dark",
    "ko": "막연한 \"만약에\" 걱정 — 어둠 속에서 답 없는 큰 고민을 풀려 함",
    "zh": "黑夜无解“万一” — 关了灯后在黑暗里试图想通人生大难题",
    "ja": "暗闇での「もしも」思考 — 真っ暗な中で答えの出ない大きな悩みを解こうとする",
    "de": "Offene „Was wäre wenn“-Schleifen — Im Dunkeln große Lebensfragen lösen wollen",
    "fr": "Boucles « Et si… » nocturnes — Tenter de résoudre de grands dilemmes dans le noir",
    "es": "Bucles abiertos de «¿y si…?» — Intentar resolver grandes dilemas de vida a oscuras",
    "pt": "Ciclos de «e se…?» — Tentar resolver grandes questões da vida no escuro da cama"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Racing Bedtime Mind — Offload to Paper & Switch to Cognitive Shuffling",
      "D": "Research by Scullin et al. (2018) found spending 5 minutes writing a specific to-do list before bed measurably shortens sleep onset by ending mental rehearsal.",
      "S": "\"Every open loop is safely written down for tomorrow morning. Nothing needs to be solved in the dark tonight.\"",
      "L": [
        "Turn your clock face away from view—checking the time spikes alertness hormones.",
        "Dim screens and try 60 seconds of slow 4-in / 6-out exhales to cue sleep readiness.",
        "Use gentle \"cognitive shuffling\": picture random neutral objects (apple, bench, cloud, lantern) to interrupt logical worry."
      ]
    },
    "ko": {
      "T": "야간 생각 과열 상태 — 메모 보관 후 뇌를 쉬게 하는 인지 셔플로 전환하세요",
      "D": "스컬린(2018) 연구에 따르면 잠들기 전 내일 할 일을 구체적으로 적어 내려놓기만 해도 뇌의 반복 리허설이 멈춰 입면 시간이 뚜렷하게 단축됩니다.",
      "S": "\"모든 할 일과 걱정은 내일 아침을 위해 안전하게 적어두었어. 오늘 밤 어둠 속에서 해결해야 할 일은 아무것도 없어.\"",
      "L": [
        "시계나 스마트폰 시간을 보이지 않게 돌려두세요—시간 확인 자체가 각성을 부릅니다.",
        "화면을 끄고 4초 들숨 / 6초 날숨을 1분간 천천히 이어가세요.",
        "논리적 걱정을 끊기 위해 무관한 평온한 사물(사과, 구름, 나무, 등불)을 하나씩 떠올려 보세요."
      ]
    },
    "zh": {
      "T": "睡前思绪过热 — 写入寄存后改用“认知洗牌”温柔助眠",
      "D": "睡眠研究（Scullin 等，2018）证实：睡前花 5 分钟把明天具体待办落到纸面，能显著终止脑内预演并缩短入睡耗时。",
      "S": "“所有未完的事都已经稳妥写下留给明早。今晚关灯后的黑暗里没有任何非解决不可的急事。”",
      "L": [
        "把床头闹钟或手机屏幕扣转到看不见的角度——盯着时间看只会触发清醒激素。",
        "关暗屏幕，做 60 秒“吸 4 秒 / 呼 6 秒”的缓长呼吸发出就寝信号。",
        "用轻柔的“认知洗牌法”：脑中随机慢慢浮现毫无逻辑的日常名词（苹果、长椅、白云、灯笼）来打断忧虑。"
      ]
    },
    "ja": {
      "T": "就寝前の思考過熱 — 紙に預けたら「認知シャッフル法」へ切り替えよう",
      "D": "スカリンら（2018）の研究では、寝る前に5分間明日の具体的タスクを書き出すだけで脳のリハーサルが止まり入眠が早まると報告されています。",
      "S": "「やりかけの予定はすべて明日の朝のために書き留めた。今夜の暗闇で解決すべき急用は何もない。」",
      "L": [
        "時計やスマホの表示が見えない向きに伏せる（時刻確認そのものが覚醒を招きます）。",
        "画面を消し、4秒吸って6秒吐くゆっくりした呼吸を60秒間続ける。",
        "論理的思考を断つ「認知シャッフル」：関係ない穏やかな言葉（りんご・雲・橋・灯り）を順番に思い浮かべる。"
      ]
    },
    "de": {
      "T": "Rasender Abendkopf — Auf Papier parken & kognitives Mischen nutzen",
      "D": "Die Schlafforschung (Scullin et al., 2018) zeigt: 5 Minuten lang konkrete To-dos für morgen aufzuschreiben verkürzt nachweislich das Einschlafen, weil Kopfschleifen enden.",
      "S": "„Alles Offene liegt sicher für morgen früh notiert. Heute Nacht im Dunkeln muss nichts mehr gelöst werden.“",
      "L": [
        "Drehe Wecker und Handy aus dem Blickfeld – auf die Uhr schauen weckt sofort auf.",
        "Dimme Screens und atme 60 Sekunden ruhig 4 Sekunden ein / 6 Sekunden aus.",
        "Nutze sanftes „Cognitive Shuffling“: Stelle dir lockere, zusammenhanglose Dinge vor (Apfel, Bank, Wolke, Laterne)."
      ]
    },
    "fr": {
      "T": "Esprit agité au coucher — Posez sur papier puis passez au brassage cognitif",
      "D": "Les travaux de Scullin et al. (2018) montrent qu’écrire 5 minutes sa liste concrète pour demain accélère nettement l’endormissement en coupant la répétition mentale.",
      "S": "« Chaque boucle ouverte est notée en lieu sûr pour demain matin. Rien n’a besoin d’être résolu dans le noir ce soir. »",
      "L": [
        "Tournez votre réveil ou téléphone hors de vue — regarder l’heure relance l’éveil.",
        "Coupez les écrans et faites 60 secondes d’expiration longue (4 s inspir / 6 s expir).",
        "Pratiquez le brassage cognitif : visualisez des images neutres sans lien (pomme, banc, nuage, lanterne)."
      ]
    },
    "es": {
      "T": "Mente nocturna acelerada — Descarga en papel y cambia a barajado cognitivo",
      "D": "Scullin et al. (2018) demostraron que anotar una lista concreta 5 min antes de dormir acelera el sueño al cortar el ensayo mental.",
      "S": "«Todo cabo suelto ya quedó guardado para mañana por la mañana. Nada se resuelve a oscuras esta noche.»",
      "L": [
        "Gira el reloj fuera de tu vista: mirar la hora dispara alertas de vigilia.",
        "Atenúa pantallas y haz 60 segundos de respiración lenta (4 inhalar / 6 exhalar).",
        "Usa «barajado cognitivo»: imagina objetos neutros al azar (manzana, banco, nube, farol) para cortar el análisis."
      ]
    },
    "pt": {
      "T": "Mente noturna acelerada — Despeje no papel e use embaralhamento cognitivo",
      "D": "Pesquisa de Scullin et al. (2018) mostrou que escrever tarefas concretas por 5 min antes de deitar reduz o tempo até dormir ao encerrar o ensaio mental.",
      "S": "«Cada pendência está anotada para amanhã cedo. Nada precisa ser resolvido no escuro hoje.»",
      "L": [
        "Vire o relógio para longe da vista — checar horas eleva hormônios de alerta.",
        "Reduza luzes e faça 60 segundos de respiração calma (4 seg inspirando / 6 seg soltando).",
        "Pratique «embaralhamento cognitivo»: visualize objetos neutros aleatórios (maçã, ponte, nuvem, lanterna) para distrair a lógica."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Bedtime Chatter — Close the Day With One Clear Shutdown Ritual",
      "D": "Your mind just needs a clear \"closed for the night\" signal. Writing one next-morning step releases lingering alertness smoothly.",
      "S": "\"Today is done; tomorrow’s first step is already waiting safely on my list.\"",
      "L": [
        "Place your phone on charge across the room before climbing into bed.",
        "Pair low ambient sound or 5 pages of light paper reading to transition smoothly.",
        "Release shoulders and unclench your tongue from the roof of your mouth as you exhale."
      ]
    },
    "ko": {
      "T": "가벼운 야간 잡념 — 짧은 하루 마감 의식으로 머리를 정리하세요",
      "D": "뇌에 \"오늘 영업 종료\" 신호만 분명히 주면 금세 가라앉는 상태입니다. 내일 첫 행동 1줄을 적어두고 가볍게 하루를 닫으세요.",
      "S": "\"오늘은 충분히 끝났어. 내일의 첫걸음은 이미 메모에 안전하게 준비되어 있어.\"",
      "L": [
        "잠자리에 들기 전 스마트폰은 손이 닿지 않는 곳에서 충전하세요.",
        "은은한 자연 소리나 가벼운 종이책 몇 페이지로 자연스럽게 수면 모드로 넘어가세요.",
        "숨을 내쉬며 어깨와 턱, 혀끝의 긴장을 부드럽게 풀어주세요."
      ]
    },
    "zh": {
      "T": "轻度睡前杂念 — 用一句明确的收尾仪式替今天关门",
      "D": "你的大脑只需要一个清楚的“今日休业”暗号。写下明天早上头一件要做的事，残留警觉就能温和消退。",
      "S": "“今天已经够好了；明天的第一步已经安稳躺在备忘里等我。”",
      "L": [
        "上床前先把手机放到卧室够不着的桌面上充电。",
        "借柔和环境白噪音或翻几页纸质书平稳过渡入睡状态。",
        "长长呼出一口气时，顺便把肩膀沉下来、舌尖离开上颚放松。"
      ]
    },
    "ja": {
      "T": "軽度の夜の雑念 — 「今日の業務終了」の合図を明確にして閉じよう",
      "D": "頭に必要なのは「今日はもう終わり」という明確な合図だけです。翌朝の最初の一歩を1行残せば余韻の覚醒がすっと引きます。",
      "S": "「今日はこれで十分終わった。明日最初の一歩はもう安全にメモへ預けてある。」",
      "L": [
        "ベッドに入る前にスマホを手の届かない場所で充電しておく。",
        "穏やかな環境音か軽い紙の本を数ページ読み、眠りのリズムへつなげる。",
        "息を吐くのと同時に肩の力を抜き、舌先や顎の緊張もほどく。"
      ]
    },
    "de": {
      "T": "Leichtes Abend-Gedankenrauschen — Mit klarem Tagesabschluss schließen",
      "D": "Dein Kopf braucht nur ein deutliches „Feierabend“-Signal. Ein einziger notierter Morgenschritt baut die Restanspannung ruhig ab.",
      "S": "„Heute ist getan; der erste Schritt für morgen liegt bereits sicher auf meinem Zettel.“",
      "L": [
        "Lade dein Handy über Nacht außer Reichweite auf der anderen Seite des Zimmers.",
        "Wechsle mit leisem Hintergrundklang oder 5 Seiten Papierbuch sanft in den Schlaf.",
        "Lockere beim Ausatmen bewusst Schultern, Kiefer und Zunge."
      ]
    },
    "fr": {
      "T": "Légère agitation du soir — Clôturez la journée par un sas net",
      "D": "Votre esprit a juste besoin d’un signal clair de fermeture. Noter une première action pour demain matin relâche en douceur l’éveil résiduel.",
      "S": "« La journée est finie ; mon premier geste de demain attend déjà en sûreté sur ma liste. »",
      "L": [
        "Mettez votre téléphone à charger hors d’atteinte avant de vous coucher.",
        "Accompagnez la transition avec un son doux ou quelques pages de livre papier.",
        "Relâchez épaules, mâchoire et langue à chaque lente expiration."
      ]
    },
    "es": {
      "T": "Charla mental leve — Cierra el día con una señal clara de descanso",
      "D": "Tu cerebro solo pide una señal de «cerrado por hoy». Anotar el primer paso de mañana libera el estado de alerta residual.",
      "S": "«Hoy terminó; el primer paso de mañana ya espera a salvo en mi lista.»",
      "L": [
        "Deja el móvil cargando al otro lado del cuarto antes de acostarte.",
        "Usa sonido ambiente suave o lee 5 páginas en papel ligero para bajar revoluciones.",
        "Afloja hombros y separa la lengua del paladar al exhalar."
      ]
    },
    "pt": {
      "T": "Tagarelice mental leve — Feche o dia com um sinal claro de pausa",
      "D": "Sua mente só precisa de um aviso claro de «encerrado por hoje». Anotar o primeiro passo da manhã desfaz o alerta residual suavemente.",
      "S": "«Hoje acabou; o primeiro passo de amanhã já está guardado em segurança na lista.»",
      "L": [
        "Coloque o celular carregando do outro lado do quarto antes de deitar.",
        "Combine som ambiente baixo ou 5 páginas leves em papel para desacelerar.",
        "Solte os ombros e desencoste a língua do céu da boca ao expirar."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Calm Pre-Sleep Mind — Enjoy Restorative Deep Rest",
      "D": "Your cognitive wind-down is smooth and quiet tonight. Keep honoring this gentle transition between evening wrap-up and bed.",
      "S": "\"My mind is quiet and ready for deep, effortless rest tonight.\"",
      "L": [
        "Keep bedroom cool, dark, and quiet.",
        "Let sleep arrive naturally without forcing it.",
        "Wake tomorrow to your parked note only after your first sip of water."
      ]
    },
    "ko": {
      "T": "고요한 취침 컨디션 — 편안하고 깊은 숙면을 누리세요",
      "D": "마음이 아주 차분하게 정리된 밤입니다. 지금의 부드러운 취침 전환 리듬을 편안하게 즐기세요.",
      "S": "\"마음이 고요하게 정돈되어 오늘 밤 편안하고 깊은 휴식을 맞을 준비가 됐어.\"",
      "L": [
        "침실을 서늘하고 어둡고 조용하게 유지하세요.",
        "억지로 자려 애쓰지 말고 자연스럽게 잠이 오도록 맡기세요.",
        "내일 아침 물 한 잔을 마신 뒤 보관해 둔 메모를 가볍게 확인하세요."
      ]
    },
    "zh": {
      "T": "安宁的睡前心境 — 尽情享受深沉修复的睡眠",
      "D": "你今晚的睡前过渡平顺又安稳。保持这份白天收尾和安寝之间的轻松边界。",
      "S": "“此刻我的大脑很安静，已准备好迎接一场安稳舒睡。”",
      "L": [
        "保持卧室凉爽、昏暗和静谧。",
        "不去强迫睡意，自然让睡眠水到渠成到来。",
        "明天起床先喝第一口水，再去翻看今晚暂存的那条便签。"
      ]
    },
    "ja": {
      "T": "穏やかな就寝前コンディション — 深い回復の眠りを味わおう",
      "D": "今夜のクールダウンはとても静かで順調です。夜と眠りの間の心地よい余白をそのまま楽しんでください。",
      "S": "「心はとても静かで、今夜ぐっすり深く休む準備が整っている。」",
      "L": [
        "寝室を涼しく暗く静かな状態に保つ。",
        "無理に寝ようと力まず、眠気が自然に訪れるのに身を任せる。",
        "明日の朝、まず一口水を飲んでから今夜預けたメモを開く。"
      ]
    },
    "de": {
      "T": "Ruhiger Abendgeist — Erholsamen Tiefschlaf genießen",
      "D": "Dein abendlicher Übergang verläuft heute ruhig und klar. Genieße genau diese sanfte Schwelle zwischen Abend und Schlaf.",
      "S": "„Mein Geist ist ruhig und bereit für tiefen, mühelosen Schlaf heute Nacht.“",
      "L": [
        "Halte das Schlafzimmer angenehm kühl, dunkel und ruhig.",
        "Erzwinge den Schlaf nicht – lass die Müdigkeit natürlich kommen.",
        "Schau morgen erst nach deinem ersten Glas Wasser auf die geparkte Notiz."
      ]
    },
    "fr": {
      "T": "Esprit apaisé au coucher — Savourez un sommeil profond réparateur",
      "D": "Votre sas du soir est calme et fluide ce soir. Savourez simplement cette douce transition vers la nuit.",
      "S": "« Mon esprit est calme et prêt pour un repos profond et naturel cette nuit. »",
      "L": [
        "Gardez la chambre fraîche, sombre et silencieuse.",
        "Laissez venir le sommeil naturellement sans chercher à le forcer.",
        "Ne rouvrez votre note demain qu’après votre premier verre d’eau."
      ]
    },
    "es": {
      "T": "Mente serena antes de dormir — Disfruta un descanso profundo",
      "D": "Tu transición nocturna está tranquila y ordenada hoy. Sigue honrando ese puente suave entre cerrar el día y dormir.",
      "S": "«Mi mente está tranquila y lista para un descanso profundo y natural.»",
      "L": [
        "Mantén el cuarto fresco, oscuro y silencioso.",
        "Deja llegar el sueño de forma natural sin forzarlo.",
        "Vuelve a tu nota aparcada mañana solo después de tomar agua al despertar."
      ]
    },
    "pt": {
      "T": "Mente calma antes de dormir — Aproveite um descanso restaurador",
      "D": "Sua transição para o sono está leve e silenciosa hoje. Continue honrando essa passagem gentil entre o fim do dia e a cama.",
      "S": "«Minha mente está tranquila e pronta para um sono profundo e natural hoje.»",
      "L": [
        "Mantenha o quarto fresco, escuro e silencioso.",
        "Deixe o sono chegar naturalmente sem forçar.",
        "Abra sua nota estacionada amanhã somente após seu primeiro copo de água."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_presleep_vault_v1";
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
      window.gtag('event', "presleep_vault_complete", {
        tool_slug: "pre-sleep-brain-dump-vault",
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
      var shareUrl = "https://dopabrain.com/portal/tools/pre-sleep-brain-dump-vault.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "pre-sleep-brain-dump-vault",
        filename: "dopabrain-pre-sleep-brain-dump-vault-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#818cf8",
        accent2: "#38bdf8"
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
