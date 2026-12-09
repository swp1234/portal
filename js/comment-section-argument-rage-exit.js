/* Online Comment-Section Argument & Keyboard-Warrior Rage Exit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Online Comment-Section Argument & Keyboard-Warrior Rage Exit | DopaBrain",
    "metaDesc": "Halfway through typing a furious 4-paragraph reply to an anonymous stranger on X, Reddit, YouTube, or Threads? Save your blood pressure and 45 minutes of focus in 60 seconds.",
    "kicker": "DIGITAL ATTENTION PROTECTION • COMMENT-SECTION RAGE EXIT",
    "heroTitle": "Online Comment-Section Argument & Keyboard-Warrior Rage Exit",
    "heroLead": "Halfway through typing a furious 4-paragraph reply to an anonymous stranger on X, Reddit, YouTube, or Threads? Save your blood pressure and 45 minutes of focus in 60 seconds.",
    "chip1": "5 Outrage Hooks",
    "chip2": "Discard-Draft Rule",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK IF AN ALGORITHM JUST BAITED YOUR ATTENTION (1 = UNBOTHERED, 5 = FURIOUS)",
    "step1Title": "Will arguing with this stranger actually change their mind—or just harvest your mood?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Vent the angry reply here instead of posting it online (stays 100% local, zero drama):",
    "ctaBtn": "Activate My 60-Second Rage Exit",
    "resultBadge": "STEP 2 • YOUR ATTENTION-SOVEREIGNTY EXIT PROTOCOL",
    "noteTitle": "Safely Discarded Draft (Never Posted)",
    "meterLabel": "Attention Sovereignty",
    "scriptTitle": "The Zero-Engagement Victory Line (Starve the Algorithm)",
    "stepsTitle": "3 Research-Backed Facts That Instantly Kill the Urge to Reply",
    "stickyTitle": "Notice how online outrage silently inflates your daily stress",
    "stickySub": "Check your 5-axis Stress Profile",
    "stickyBtn": "Stress Check →",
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
    "discText": "This interactive workspace is an educational behavioral-psychology self-reflection tool, not financial advice, clinical diagnosis, or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "악플·댓글 싸움 & 키보드 배틀 60초 탈출기 | DopaBrain",
    "metaDesc": "익명의 댓글에 화가 나서 반박 글을 쓰려 할 때 분노 알고리즘의 낚시를 끊고 60초 만에 평정심을 되찾습니다.",
    "kicker": "디지털 집중 보호 · 악플·댓글 싸움 & 키보드 배틀 60초 탈출기",
    "heroTitle": "악플·댓글 싸움 & 키보드 배틀 60초 탈출기",
    "heroLead": "익명의 댓글에 화가 나서 반박 글을 쓰려 할 때 분노 알고리즘의 낚시를 끊고 60초 만에 평정심을 되찾습니다.",
    "chip1": "5가지 분노 낚시",
    "chip2": "초안 삭제 룰",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 댓글 전송 전 내가 알고리즘 분노 낚시에 물렸는지 점검 (1 = 무심, 5 = 분노 폭발)",
    "step1Title": "지금 이 익명의 댓글에 반박하면 상대가 바뀔까요, 내 기분과 1시간만 털릴까요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 댓글창에 올리는 대신 여기에 속마음만 적고 버리세요 (100% 로컬, 어디에도 안 올라감):",
    "ctaBtn": "60초 댓글 싸움 탈출하기",
    "resultBadge": "2단계 • 내 시간과 혈압을 지키는 댓글 탈출 프로토콜",
    "noteTitle": "안전하게 비워 낸 미게시 초안",
    "meterLabel": "주의력·평정심 방어력",
    "scriptTitle": "분노 알고리즘에게 먹이를 주지 않는 승리 선언 1문장",
    "stepsTitle": "댓글 반박 충동을 즉각 식혀 주는 3가지 팩트",
    "stickyTitle": "온라인 댓글 싸움이 일상 스트레스까지 끌어올리고 있나요?",
    "stickySub": "무료 2분 5영역 스트레스 체크",
    "stickyBtn": "스트레스 체크 →",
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
    "discText": "본 인터랙티브 도구는 교육용 행동심리 자기성찰 도구이며 투자 자문, 임상 진단 또는 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "copied": "맞춤 문장을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "back": "← 200 个心理健康实验室",
    "skip": "跳至工具正文",
    "langLabel": "语言：",
    "chip3": "100% 本地隐私",
    "step1Badge": "第 1 步 • 本地自测（1 = 平静稳定，5 = 冲动/高压）",
    "step1Sub": "您的所有选择与笔记均 100% 保存在本地浏览器中，绝不上传任何服务器。",
    "inputLabel": "可选：写下 1 句你此刻想守住的冷静原则（100% 本地保存，不上传）：",
    "ctaBtn": "生成我的本地冷静方案",
    "resultBadge": "第 2 步 • 您的专属行为心理学重置方案",
    "noteTitle": "我的个人冷静锚点",
    "meterLabel": "当下情绪稳定指数",
    "scriptTitle": "可直接复制的冷静原则 / 边界话术",
    "stepsTitle": "立即生效的 3 步行为重置行动",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制话术",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学理论框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本互动工具属于教育科普类行为心理学自我反思工作区，不构成金融投资建议、临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制冷静话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 总结卡片！",
    "stickyTitle": "想做一次 2 分钟免费深度心理自测？",
    "stickySub": "免登录 · 100% 浏览器本地隐私",
    "stickyBtn": "免费体验 →",
    "title": "评论区吵架与键盘侠愤怒 60 秒退出器 | DopaBrain",
    "heroTitle": "评论区吵架与键盘侠愤怒 60 秒退出器",
    "heroLead": "正准备打四段话反驳陌生杠精？本地发泄草稿、看清愤怒算法陷阱，60 秒保住好心情。",
    "metaDesc": "正准备打四段话反驳陌生杠精？本地发泄草稿、看清愤怒算法陷阱，60 秒保住好心情。"
  },
  "ja": {
    "back": "← 全200ウェルネスラボ",
    "skip": "ツール本文へスキップ",
    "langLabel": "言語：",
    "chip3": "100% ローカル非公開",
    "step1Badge": "STEP 1 • 現在の状態をチェック（1 = 落ち着いている、5 = 強い衝動）",
    "step1Sub": "入力した回答やメモはブラウザ内のみで処理され、外部サーバーには一切送信されません。",
    "inputLabel": "任意：今守りたい自分の冷静ルールを1行メモ（100%ローカル保存）：",
    "ctaBtn": "自分専用のリセットプランを作成",
    "resultBadge": "STEP 2 • 行動心理学リセットプロトコル",
    "noteTitle": "自分の冷静メモ",
    "meterLabel": "現在の落ち着き・安定指数",
    "scriptTitle": "すぐ使える冷静フレーズ・境界スクリプト",
    "stepsTitle": "今すぐ実行できる3ステップ行動リセット",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "フレーズをコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己振り返り注記：",
    "discText": "本ツールは教育目的の行動心理学セルフチェックであり、投資助言・臨床診断・医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "フレーズをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNGカードを保存しました！",
    "stickyTitle": "2分で終わる無料セルフチェックも試しませんか？",
    "stickySub": "登録不要・100%ブラウザローカル",
    "stickyBtn": "無料で開く →",
    "title": "SNSコメント欄の論争・怒り返信60秒エグジットツール | DopaBrain",
    "heroTitle": "SNSコメント欄の論争・怒り返信60秒エグジットツール",
    "heroLead": "見知らぬ相手への長文反論を打つ前に、怒りアルゴリズムの罠を見抜き60秒で平穏を守ります。",
    "metaDesc": "見知らぬ相手への長文反論を打つ前に、怒りアルゴリズムの罠を見抜き60秒で平穏を守ります。"
  },
  "es": {
    "back": "← Los 200 Laboratorios",
    "skip": "Ir a la herramienta",
    "langLabel": "Idioma:",
    "chip3": "100 % Privado Local",
    "step1Badge": "PASO 1 • EVALÚA TUS SEÑALES ACTUALES (1 = CALMA, 5 = INTENSO)",
    "step1Sub": "Tus respuestas permanecen 100 % privadas en tu navegador local; ningún dato sale de tu dispositivo.",
    "inputLabel": "Opcional: Mi regla personal de calma para hoy (100 % local):",
    "ctaBtn": "Ver mi plan de calma local",
    "resultBadge": "PASO 2 • TU PROTOCOLO CONDUCTUAL DE CALMA",
    "noteTitle": "Mi ancla personal",
    "meterLabel": "Índice de claridad y calma",
    "scriptTitle": "Frase de calma lista para copiar",
    "stepsTitle": "3 pasos prácticos para recuperar el equilibrio",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Nota editorial:",
    "discText": "Herramienta educativa de autorreflexión psicológica; no es asesoramiento financiero ni diagnóstico médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "stickyTitle": "¿Quieres hacer tu chequeo gratuito de 2 minutos?",
    "stickySub": "Sin registro · 100 % local",
    "stickyBtn": "Abrir gratis →",
    "title": "Salida Rápida de 60s para Peleas en Comentarios Online | DopaBrain",
    "heroTitle": "Salida Rápida de 60s para Peleas en Comentarios Online",
    "heroLead": "Descarta la respuesta furiosa a desconocidos y protege tu paz mental del rage-bait localmente.",
    "metaDesc": "Descarta la respuesta furiosa a desconocidos y protege tu paz mental del rage-bait localmente."
  },
  "pt": {
    "back": "← Todos os 200 Laboratórios",
    "skip": "Ir para a ferramenta",
    "langLabel": "Idioma:",
    "chip3": "100 % Privado Local",
    "step1Badge": "PASSO 1 • AVALIE SEUS SINAIS ATUAIS (1 = CALMO, 5 = INTENSO)",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador local; nenhum dado pessoal é enviado.",
    "inputLabel": "Opcional: Minha regra pessoal de calma para hoje (100 % local):",
    "ctaBtn": "Gerar meu plano de calma",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO COMPORTAMENTAL",
    "noteTitle": "Minha âncora pessoal",
    "meterLabel": "Índice de clareza e calma",
    "scriptTitle": "Frase pronta para copiar",
    "stepsTitle": "3 passos práticos para retomar o equilíbrio",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial:",
    "discText": "Ferramenta educativa de autorreflexão comportamental; não é aconselhamento financeiro nem diagnóstico médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "stickyTitle": "Quer fazer seu check-up gratuito de 2 minutos?",
    "stickySub": "Sem cadastro · 100 % local",
    "stickyBtn": "Abrir grátis →",
    "title": "Saída de 60s para Brigas em Comentários Online | DopaBrain",
    "heroTitle": "Saída de 60s para Brigas em Comentários Online",
    "heroLead": "Largue o textão raivoso para estranhos e proteja seu foco do algoritmo de indignação.",
    "metaDesc": "Largue o textão raivoso para estranhos e proteja seu foco do algoritmo de indignação."
  },
  "de": {
    "back": "← Alle 200 Wellness-Labs",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "chip3": "100 % Lokal & Privat",
    "step1Badge": "SCHRITT 1 • AKTUELLE IMPULS-SIGNALE PRÜFEN (1 = RUHIG, 5 = STARK)",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal in deinem Browser – es werden keine persönlichen Daten gesendet.",
    "inputLabel": "Optional: Meine persönliche Regel für heute (100 % lokal im Browser):",
    "ctaBtn": "Meinen persönlichen Reset-Plan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN VERHALTENSPSYCHOLOGISCHER RESET",
    "noteTitle": "Mein persönlicher Anker",
    "meterLabel": "Aktueller Ruhe- & Klarheits-Index",
    "scriptTitle": "Sofort nutzbares Ruhe- & Grenzen-Skript",
    "stepsTitle": "3 evidenzbasierte Schritte für sofortige Entlastung",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Skript kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufige Fragen (FAQ)",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der bildungsorientierten Selbstreflexion und ersetzt weder Finanzberatung noch medizinische Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "stickyTitle": "Möchtest du deinen kostenlosen 2-Minuten-Check starten?",
    "stickySub": "Ohne Anmeldung · 100 % lokal",
    "stickyBtn": "Gratis öffnen →",
    "title": "60-Sek-Ausstieg aus Kommentar-Streit & Online-Wut | DopaBrain",
    "heroTitle": "60-Sek-Ausstieg aus Kommentar-Streit & Online-Wut",
    "heroLead": "Verwirf wütende Antworten an Fremde und schütze deine Nerven vor Empörungs-Algorithmen.",
    "metaDesc": "Verwirf wütende Antworten an Fremde und schütze deine Nerven vor Empörungs-Algorithmen."
  },
  "fr": {
    "back": "← Les 200 Labos Bien-Être",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "chip3": "100 % Local & Privé",
    "step1Badge": "ÉTAPE 1 • ÉVALUEZ VOS SIGNAUX ACTUELS (1 = CALME, 5 = INTENSE)",
    "step1Sub": "Toutes vos réponses restent 100 % privées dans votre navigateur local — aucune donnée n’est envoyée.",
    "inputLabel": "Optionnel : Ma règle calme personnelle à garder en tête (100 % local) :",
    "ctaBtn": "Générer mon protocole de reset",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE COMPORTEMENTAL CALME",
    "noteTitle": "Mon ancre personnelle",
    "meterLabel": "Indice de calme et clarté",
    "scriptTitle": "Phrase calme prête à copier",
    "stepsTitle": "3 actions concrètes pour retrouver le contrôle",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Note éditoriale d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif de psychologie comportementale, ni conseil financier ni diagnostic médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "stickyTitle": "Envie de faire votre bilan gratuit en 2 minutes ?",
    "stickySub": "Sans inscription · 100 % local",
    "stickyBtn": "Ouvrir →",
    "title": "Sortie Rapide 60s Anti-Disputes en Commentaires | DopaBrain",
    "heroTitle": "Sortie Rapide 60s Anti-Disputes en Commentaires",
    "heroLead": "Effacez la réponse furieuse à un inconnu et privez l’algorithme de rage-bait de votre temps.",
    "metaDesc": "Effacez la réponse furieuse à un inconnu et privez l’algorithme de rage-bait de votre temps."
  },
  "ru": {
    "back": "← Все 200 практик",
    "skip": "Перейти к инструменту",
    "langLabel": "Язык:",
    "chip3": "100% локально",
    "step1Badge": "ШАГ 1 • ОЦЕНИТЕ ТЕКУЩИЕ СИГНАЛЫ (1 = СПОКОЙНО, 5 = СИЛЬНО)",
    "step1Sub": "Все ответы остаются на 100% в вашем локальном браузере и никуда не отправляются.",
    "inputLabel": "Необязательно: моё личное правило спокойствия на сегодня (100% локально):",
    "ctaBtn": "Собрать мой план перезагрузки",
    "resultBadge": "ШАГ 2 • ВАШ ПОВЕДЕНЧЕСКИЙ ПРОТОКОЛ",
    "noteTitle": "Мой личный ориентир",
    "meterLabel": "Индекс спокойствия и ясности",
    "scriptTitle": "Готовая фраза для копирования",
    "stepsTitle": "3 практических шага для восстановления баланса",
    "resetBtn": "Сбросить",
    "storyBtn": "Сохранить карточку 1080×1920 (PNG)",
    "copyBtn": "Копировать фразу",
    "shareBtn": "Поделиться",
    "faqTitle": "Частые вопросы",
    "refTitle": "Научные источники и модели",
    "discTitle": "Примечание:",
    "discText": "Интерактивный инструмент для образовательной саморефлексии — не финансовый совет и не медицинский диагноз.",
    "privacy": "Конфиденциальность",
    "terms": "Условия",
    "copied": "Фраза скопирована!",
    "shared": "Ссылка скопирована!",
    "savedCard": "PNG-карточка 1080×1920 сохранена!",
    "stickyTitle": "Хотите пройти бесплатную 2-минутную проверку?",
    "stickySub": "Без регистрации · 100% локально",
    "stickyBtn": "Открыть →",
    "title": "Выход из споров в комментариях за 60 секунд | DopaBrain",
    "heroTitle": "Выход из споров в комментариях за 60 секунд",
    "heroLead": "Остановите гневный ответ незнакомцу и защитите фокус от алгоритмов возмущения локально.",
    "metaDesc": "Остановите гневный ответ незнакомцу и защитите фокус от алгоритмов возмущения локально."
  },
  "hi": {
    "back": "← सभी 200 वेलनेस लैब",
    "skip": "टूल पर जाएँ",
    "langLabel": "भाषा:",
    "chip3": "100% लोकल प्राइवेट",
    "step1Badge": "चरण 1 • अपने वर्तमान संकेत जाँचें (1 = शांत, 5 = तीव्र)",
    "step1Sub": "आपके सभी उत्तर 100% आपके लोकल ब्राउज़र में रहते हैं—कोई भी निजी डेटा बाहर नहीं भेजा जाता।",
    "inputLabel": "वैकल्पिक: आज के लिए मेरा एक शांत नियम (100% लोकल):",
    "ctaBtn": "मेरा शांत रीसेट प्लान बनाएं",
    "resultBadge": "चरण 2 • आपका व्यवहार मनोविज्ञान प्रोटोकॉल",
    "noteTitle": "मेरा व्यक्तिगत नियम",
    "meterLabel": "स्थिरता और स्पष्टता सूचकांक",
    "scriptTitle": "तुरंत कॉपी करने योग्य शांत स्क्रिप्ट",
    "stepsTitle": "संतुलन वापस पाने के 3 व्यावहारिक कदम",
    "resetBtn": "रीसेट",
    "storyBtn": "1080×1920 कार्ड सहेजें (PNG)",
    "copyBtn": "स्क्रिप्ट कॉपी करें",
    "shareBtn": "टूल शेयर करें",
    "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
    "refTitle": "मनोवैज्ञानिक संदर्भ",
    "discTitle": "संपादकीय सूचना:",
    "discText": "यह केवल शैक्षिक आत्म-चिंतन उपकरण है—वित्तीय सलाह या चिकित्सकीय निदान नहीं।",
    "privacy": "गोपनीयता",
    "terms": "शर्तें",
    "copied": "स्क्रिप्ट कॉपी हो गई!",
    "shared": "टूल लिंक कॉपी हो गया!",
    "savedCard": "1080×1920 PNG कार्ड सहेजा गया!",
    "stickyTitle": "मुफ़्त 2-मिनट चेक आज़माना चाहते हैं?",
    "stickySub": "बिना लॉगिन · 100% लोकल",
    "stickyBtn": "मुफ़्त खोलें →",
    "title": "कमेंट-सेक्शन बहस और ऑनलाइन गुस्सा 60-सेकंड एग्जिट | DopaBrain",
    "heroTitle": "कमेंट-सेक्शन बहस और ऑनलाइन गुस्सा 60-सेकंड एग्जिट",
    "heroLead": "अजनबियों से बहस का ड्राफ्ट छोड़ें और 60 सेकंड में अपनी शांति और समय बचाएं।",
    "metaDesc": "अजनबियों से बहस का ड्राफ्ट छोड़ें और 60 सेकंड में अपनी शांति और समय बचाएं।"
  },
  "id": {
    "back": "← Semua 200 Wellness Lab",
    "skip": "Lompat ke alat",
    "langLabel": "Bahasa:",
    "chip3": "100% Privat Lokal",
    "step1Badge": "LANGKAH 1 • CEK SINYAL SAAT INI (1 = TENANG, 5 = KUAT)",
    "step1Sub": "Semua jawaban tetap 100% privat di browser lokal Anda—tidak ada data pribadi yang dikirim.",
    "inputLabel": "Opsional: Satu aturan tenang pribadi hari ini (100% lokal):",
    "ctaBtn": "Buat Rencana Tenang Saya",
    "resultBadge": "LANGKAH 2 • PROTOKOL PSIKOLOGI PERILAKU ANDA",
    "noteTitle": "Jangkar Pribadi Saya",
    "meterLabel": "Indeks Ketenangan & Kejernihan",
    "scriptTitle": "Kalimat Batasan Siap Salin",
    "stepsTitle": "3 Langkah Praktis Memulihkan Ketenangan",
    "resetBtn": "Atur Ulang",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin Teks",
    "shareBtn": "Bagikan Alat",
    "faqTitle": "Pertanyaan Umum",
    "refTitle": "Kerangka Psikologi & Referensi",
    "discTitle": "Catatan Editorial:",
    "discText": "Alat refleksi diri psikologi perilaku edukatif—bukan saran finansial atau diagnosis medis.",
    "privacy": "Privasi",
    "terms": "Ketentuan",
    "copied": "Teks disalin!",
    "shared": "Tautan alat disalin!",
    "savedCard": "Kartu PNG 1080×1920 tersimpan!",
    "stickyTitle": "Ingin cek profil lengkap gratis 2 menit?",
    "stickySub": "Tanpa login · 100% lokal",
    "stickyBtn": "Buka Gratis →",
    "title": "Keluar 60 Detik dari Debat Komentar & Emosi Online | DopaBrain",
    "heroTitle": "Keluar 60 Detik dari Debat Komentar & Emosi Online",
    "heroLead": "Hapus draf balasan marah ke orang asing dan lindungi ketenangan dari algoritma rage-bait.",
    "metaDesc": "Hapus draf balasan marah ke orang asing dan lindungi ketenangan dari algoritma rage-bait."
  },
  "tr": {
    "back": "← Tüm 200 Wellness Lab",
    "skip": "Araca geç",
    "langLabel": "Dil:",
    "chip3": "%100 Yerel Gizli",
    "step1Badge": "ADIM 1 • GÜNCEL SİNYALLERİ KONTROL ET (1 = SAKİN, 5 = YOĞUN)",
    "step1Sub": "Tüm yanıtlarınız %100 yerel tarayıcınızda kalır; hiçbir kişisel veri sunucuya gönderilmez.",
    "inputLabel": "İsteğe bağlı: Bugün koruyacağım sakinlik kuralı (%100 yerel):",
    "ctaBtn": "Sakinleşme Planımı Oluştur",
    "resultBadge": "ADIM 2 • DAVRANIŞSAL SAKİNLEŞME PROTOKOLÜNÜZ",
    "noteTitle": "Kişisel Çapam",
    "meterLabel": "Sakinlik ve Netlik İndeksi",
    "scriptTitle": "Kopyalanabilir Sakinlik Mesajı",
    "stepsTitle": "Dengeyi Geri Kazanmak İçin 3 Adım",
    "resetBtn": "Sıfırla",
    "storyBtn": "1080×1920 Özet Kartı Kaydet (PNG)",
    "copyBtn": "Metni Kopyala",
    "shareBtn": "Aracı Paylaş",
    "faqTitle": "Sık Sorulan Sorular",
    "refTitle": "Psikolojik Çerçeveler ve Kaynaklar",
    "discTitle": "Editoryal Uyarı:",
    "discText": "Bu araç eğitici bir davranış psikolojisi öz-yansıtma aracıdır; yatırım tavsiyesi veya tıbbi tanı değildir.",
    "privacy": "Gizlilik",
    "terms": "Koşullar",
    "copied": "Metin kopyalandı!",
    "shared": "Araç bağlantısı kopyalandı!",
    "savedCard": "1080×1920 PNG kart kaydedildi!",
    "stickyTitle": "Ücretsiz 2 dakikalık kontrolü denemek ister misiniz?",
    "stickySub": "Üyelik yok · %100 yerel",
    "stickyBtn": "Ücretsiz Aç →",
    "title": "Yorum Kavgası ve Klavye Öfkesinden 60 Sn Çıkış | DopaBrain",
    "heroTitle": "Yorum Kavgası ve Klavye Öfkesinden 60 Sn Çıkış",
    "heroLead": "Tanımadığınız kişilere öfkeli cevap yazmayı bırakın ve 60 saniyede sakinliğinizi koruyun.",
    "metaDesc": "Tanımadığınız kişilere öfkeli cevap yazmayı bırakın ve 60 saniyede sakinliğinizi koruyun."
  }
};
  var AXES = [
    {
      "id": "someone_wrong",
      "en": "\"Someone Is Wrong on the Internet\" Itch — Feeling physically unable to let a bad take stand",
      "ko": "\"저 틀린 말을 그냥 둘 수 없어\" 충동 — 황당한 댓글을 반박하지 않으면 속이 터질 것 같음",
      "zh": "“网上有人说错了”执念 — 看到离谱观点不反驳就浑身难受",
      "ja": "「間違った意見を放置できない」衝動 — 反論しないと気が済まない",
      "es": "Comezón de \"alguien está equivocado en internet\" — Sentirte incapaz de dejar pasar una mala opinión",
      "pt": "Coceira de \"alguém está errado na internet\" — Sentir-se incapaz de deixar uma besteira passar",
      "de": "„Jemand irrt im Internet“-Reflex — Schlechte Takes nicht stehen lassen können",
      "fr": "« Quelqu’un a tort sur Internet » — Impossible de laisser passer un mauvais avis"
    },
    {
      "id": "draft_rewriting",
      "en": "Mental Debate Loop — Drafting sharp comebacks in the shower or while trying to work",
      "ko": "머릿속 키배 루프 — 샤워하거나 일하면서도 더 통쾌한 반박 논리를 계속 짜고 있음",
      "zh": "脑内吵架排练 — 洗澡或工作时还在构思更犀利的回怼金句",
      "ja": "頭の中の論破ループ — 仕事中やシャワー中も反論を組み立ててしまう",
      "es": "Bucle de debate mental — Redactar respuestas afiladas en la ducha o mientras intentas trabajar",
      "pt": "Loop mental de debate — Ensaiar respostas afiadas no banho ou tentando trabalhar",
      "de": "Mentale Debatte — Unter der Dusche noch schärfere Konter formulieren",
      "fr": "Débat mental — Préparer des répliques cinglantes sous la douche ou au travail"
    },
    {
      "id": "notification_spike",
      "en": "Reply-Alert Adrenaline — Heart jumping every time the red notification dot lights up",
      "ko": "대댓글 알림 아드레날린 — 빨간 알림 배지가 뜰 때마다 심장이 쿵쾅거림",
      "zh": "红点回复肾上腺素 — 每次弹出回复小红点心率瞬间飙升",
      "ja": "返信通知アドレナリン — 赤い通知バッジが点くたび心臓が跳ねる",
      "es": "Adrenalina por notificación — El corazón da un salto cada vez que aparece el punto rojo",
      "pt": "Pico de adrenalina no alerta — O coração dispara cada vez que surge a bolinha vermelha de resposta",
      "de": "Antwort-Adrenalin — Herzschlag schnellt bei jedem roten Benachrichtigungspunkt hoch",
      "fr": "Adrénaline de notification — Cœur qui saute à chaque pastille rouge de réponse"
    },
    {
      "id": "bot_or_troll",
      "en": "Zero-Faith Opponent — Suspect it’s a troll, engagement farmer, or bot who thrives on your anger",
      "ko": "어그로·봇 의심 — 대화 의지가 전혀 없고 일부러 화나게 하려는 어그로·분노 낚시꾼 같음",
      "zh": "疑似杠精/引战水军 — 对方根本不想沟通，纯靠激怒你赚互动流量",
      "ja": "荒らし・煽りアカウント疑い — 対話ではなく怒りを引き出す目的の相手",
      "es": "Oponente sin buena fe — Sospechar que es un troll, cazador de clics o bot que vive de tu rabia",
      "pt": "Oponente sem boa-fé — Suspeitar que é troll, caçador de engajamento ou bot que lucra com sua raiva",
      "de": "Troll- oder Bot-Verdacht — Gegner sucht Streit und Reichweite statt Dialog",
      "fr": "Soupçon de troll ou bot — Profil qui cherche l’engagement par la colère, pas le dialogue"
    },
    {
      "id": "real_life_spill",
      "en": "Mood Spillover — Feeling tense toward real family, friends, or tasks after closing the app",
      "ko": "현실 기분 오염 — 앱을 닫고 나서도 가족·친구·내 일에 괜히 날카로워짐",
      "zh": "现实心情污染 — 关掉 App 后对身边家人朋友或工作莫名烦躁",
      "ja": "現実への気分汚染 — アプリを閉じた後も身近な人や仕事にイライラが残る",
      "es": "Contagio al mundo real — Sentirte tenso con familia, amistades o tareas tras cerrar la app",
      "pt": "Transbordamento real — Ficar tenso com família, amigos ou trabalho depois de fechar o app",
      "de": "Alltags-Überschwappen — Nach dem Schließen gereizt gegen echte Menschen sein",
      "fr": "Débordement réel — Rester tendu envers vos proches après avoir fermé l’app"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Algorithm Hooked — Hit \"Discard Draft\", Mute Replies & Keep Your Peace",
      "enD": "Research by Brady et al. (Science Advances) shows moral outrage spreads 20% faster per angry word because engagement algorithms reward heat, not truth. Deleting your draft is the only way you actually win.",
      "enS": "\"I do not donate free emotional labor and cortisol to strangers or outrage algorithms. Closing this tab is my victory.\"",
      "enL": [
        "Delete the unsent reply right now and tap \"Mute notifications\" on the thread.",
        "Stand up, stretch your arms overhead, and take 3 slow exhales.",
        "Redirect the next 15 minutes to a real person or project that actually matters to your life."
      ],
      "koT": "분노 알고리즘 포획 — 지금 \"작성 취소\" 누르고 내 시간과 혈압을 회수하세요",
      "koD": "브래디 박사 연구(Science Advances)에 따르면 온라인 플랫폼은 진실보다 분노·갈등 단어가 포함된 댓글을 훨씬 빠르게 확산시킵니다. 초안을 삭제하고 닫는 순간, 어그로가 아니라 당신이 이깁니다.",
      "koS": "\"나는 얼굴도 모르는 익명의 어그로와 분노 알고리즘에게 내 소중한 시간과 혈압을 무료로 기부하지 않는다. 탭을 닫는 지금 내가 이겼다.\"",
      "koL": [
        "지금 작성 중인 댓글을 지우고 해당 글의 알림을 즉시 끄세요.",
        "자리에서 일어나 기지개를 켜고 천천히 3번 길게 숨을 내쉬세요.",
        "아낀 15분을 내 현실의 소중한 사람이나 목표에 투자하세요."
      ],
      "zhT": "已被愤怒算法捕获 — 立刻点“放弃草稿”、静音通知、拿回好心情",
      "zhD": "PNAS 研究证明：每多一个愤怒词，帖子扩散率提升 20%，因为算法奖励冲突而非真相。删掉草稿关掉页面，才是你唯一真正赢下这一局的方式。",
      "zhS": "“我绝不把宝贵的专注力和血压免费捐给陌生杠精和愤怒算法。关掉这个标签页，我赢了。”",
      "zhL": [
        "现在就删掉还没发出的反驳草稿，并静音该帖通知。",
        "站起来伸个懒腰，缓慢长呼气 3 次。",
        "把省下来的 15 分钟留给现实里真正重要的人或事。"
      ],
      "jaT": "怒りアルゴリズムに捕獲 — 今すぐ「下書き破棄」＆通知ミュートで勝ち逃げしましょう",
      "jaD": "PNAS研究が示す通りSNSは真実より怒りや対立を拡散します。下書きを消して閉じる瞬間、煽りではなくあなたが勝利します。",
      "jaS": "「見知らぬ相手と怒りアルゴリズムに、自分の時間と血圧を無料寄付しない。タブを閉じた今、私の勝ち。」",
      "jaL": [
        "書きかけの反論を今すぐ削除し、そのスレッドの通知をミュートします。",
        "立ち上がって背伸びをし、ゆっくり3回長く息を吐きましょう。",
        "取り戻した15分を現実の大切な人や目標に使いましょう。"
      ],
      "esT": "Enganchado por el algoritmo — Pulsa \"Descartar borrador\", silencia y quédate con tu paz",
      "esD": "Estudios de Brady et al. (Science Advances) muestran que la indignación moral se propaga 20% más rápido por cada palabra airada. Borrar tu borrador es la única forma real de ganar.",
      "esS": "\"No regalo trabajo emocional ni cortisol gratis a desconocidos o algoritmos de ira. Cerrar esta pestaña es mi victoria.\"",
      "esL": [
        "Borra la respuesta sin enviar ahora mismo y pulsa \"Silenciar notificaciones\" en el hilo.",
        "Ponte de pie, estira los brazos hacia arriba y haz 3 exhalaciones lentas.",
        "Dedica los próximos 15 minutos a una persona o proyecto real que sí importa en tu vida."
      ],
      "ptT": "Fisgado pelo algoritmo — Toque em \"Descartar rascunho\", silencie e guarde sua paz",
      "ptD": "Pesquisas de Brady et al. (Science Advances) mostram que indignação moral se espalha 20% mais rápido por palavra raivosa porque algoritmos premiam calor, não verdade. Apagar seu rascunho é o único jeito de vencer.",
      "ptS": "\"Não doo trabalho emocional nem cortisol de graça para estranhos ou algoritmos de raiva. Fechar esta aba é minha vitória.\"",
      "ptL": [
        "Apague a resposta não enviada agora mesmo e toque em \"Silenciar notificações\" do tópico.",
        "Levante-se, estique os braços para o alto e faça 3 expirações lentas.",
        "Direcione os próximos 15 minutos a alguém ou algo real que importa na sua vida."
      ],
      "deT": "Vom Empörungs-Algorithmus geködert — „Entwurf verwerfen“ & Ruhe behalten",
      "deD": "PNAS-Studien zeigen: Empörung verbreitet sich 20 % schneller pro Wutwort, weil Algorithmen Hitze belohnen. Den Entwurf zu löschen ist der einzige echte Sieg.",
      "deS": "„Ich spende Fremden und Empörungs-Algorithmen weder meinen Blutdruck noch meine Lebenszeit. Tab schließen = gewonnen.“",
      "deL": [
        "Lösche die ungesendete Antwort sofort und schalte den Thread stumm.",
        "Stehe auf, strecke dich und atme 3x langsam aus.",
        "Schenke die nächsten 15 Minuten einem echten Menschen oder deinem eigenen Projekt."
      ],
      "frT": "Capturé par le rage-bait — Supprimez le brouillon et gardez votre paix",
      "frD": "Des études PNAS montrent que l’indignation se propage 20 % plus vite par mot colérique. Effacer le brouillon et fermer l’onglet est la seule vraie victoire.",
      "frS": "« Je ne fais pas don gratuit de ma tension ni de mon temps à des inconnus ou aux algorithmes. Fermer l’onglet, c’est gagner. »",
      "frL": [
        "Effacez la réponse non envoyée et coupez les notifications du fil.",
        "Levez-vous, étirez-vous et faites 3 longues expirations.",
        "Consacrez les 15 prochaines minutes à un proche ou un projet réel."
      ]
    },
    "mid": {
      "enT": "Elevated Irritation — Apply the \"Will This Matter in 48 Hours?\" Filter",
      "enD": "You caught the hook early before losing an hour. Scroll past without commenting so the feed stops serving you rage bait.",
      "enS": "\"Not every bad opinion on the internet requires my attendance.\"",
      "enL": [
        "Do not comment, quote-repost, or even hover—scroll straight past.",
        "Tap \"Not interested\" to retrain your recommendation feed.",
        "Drink a glass of water and switch back to your own focus tab."
      ],
      "koT": "짜증 상승 구간 — \"48시간 뒤에도 이게 중요할까?\" 필터를 적용하세요",
      "koD": "1시간을 날리기 전에 낚시를 일찍 알아챘습니다. 댓글·싫어요조차 누르지 않고 지나가야 알고리즘이 비슷한 글을 멈춥니다.",
      "koS": "\"인터넷의 모든 틀린 의견에 내가 출석 체크할 필요는 없다.\"",
      "koL": [
        "반박 댓글은 물론 인용·반응도 남기지 말고 그대로 지나치세요.",
        "\"관심 없음\"을 눌러 추천 알고리즘을 차분하게 재학습시키세요.",
        "물 한 잔 마시고 내 원래 작업 화면으로 돌아오세요."
      ],
      "zhT": "情绪升温临界点 — 套用“48 小时后还重要吗？”过滤器",
      "zhD": "你在浪费 1 小时之前及时刹住了车，不留任何互动直接滑走才是最强降维打击。",
      "zhS": "“网上不是每一句错话，都需要我亲自到场批改。”",
      "zhL": [
        "不评论、不转发、不停留——直接滑过。",
        "点一下“不感兴趣”重新训练推荐流。",
        "喝口水切回自己原本专注的页面。"
      ],
      "jaT": "イライラ上昇ゾーン — 「48時間後も重要か？」フィルターをかけましょう",
      "jaD": "1時間を失う前に気づけました。無反応でスルーするのがアルゴリズムへの最強の対策です。",
      "jaS": "「ネット上のすべての間違いに、自分が出席して訂正する必要はない。」",
      "jaL": [
        "コメントも引用もせず、そのままスクロールして通り過ぎます。",
        "「興味なし」を押しておすすめ欄を整えましょう。",
        "水をひと口飲んで自分の作業へ戻ります。"
      ],
      "esT": "Irritación elevada — Aplica el filtro \"¿Importará esto en 48 horas?\"",
      "esD": "Detectaste el anzuelo a tiempo antes de perder una hora. Desliza de largo sin comentar para reeducar el feed.",
      "esS": "\"No toda mala opinión en internet requiere mi asistencia.\"",
      "esL": [
        "No comentes, no cites ni te detengas encima; pasa directo de largo.",
        "Pulsa \"No me interesa\" para reentrenar las recomendaciones.",
        "Toma un vaso de agua y vuelve a tu propia pestaña de enfoque."
      ],
      "ptT": "Irritação elevada — Aplique o filtro \"Isso vai importar em 48 horas?\"",
      "ptD": "Você notou o anzol cedo antes de perder uma hora. Passe direto sem comentar para o algoritmo parar de servir isca de raiva.",
      "ptS": "\"Nem toda opinião ruim na internet precisa da minha presença.\"",
      "ptL": [
        "Não comente, não cite nem pare em cima — role direto adiante.",
        "Toque em \"Não tenho interesse\" para retreinar suas recomendações.",
        "Beba um copo de água e volte para sua própria aba de foco."
      ],
      "deT": "Steigende Reizung — „Zählt das in 48 Stunden noch?“-Filter nutzen",
      "deD": "Früh erkannt, bevor eine Stunde weg ist. Ohne Reaktion weiterscrollen hungert Rage-Bait aus.",
      "deS": "„Nicht jede schlechte Meinung im Internet braucht meine Anwesenheit.“",
      "deL": [
        "Weder kommentieren noch zitieren – einfach weiterscrollen.",
        "Auf „Kein Interesse“ tippen, um den Feed umzutrainieren.",
        "Ein Glas Wasser trinken und zum eigenen Fokus zurückkehren."
      ],
      "frT": "Irritation montante — Appliquez le filtre « Est-ce important dans 48h ? »",
      "frD": "Vous avez vu le piège avant de perdre une heure. Passer sans interagir coupe l’élan du rage-bait.",
      "frS": "« Toutes les mauvaises opinions d’Internet n’exigent pas ma présence. »",
      "frL": [
        "Ne commentez ni ne citez — passez simplement.",
        "Touchez « Pas intéressé » pour rééduquer le fil.",
        "Buvez un verre d’eau et revenez à vos vraies tâches."
      ]
    },
    "high": {
      "enT": "Unshakeable Digital Calm — Immune to Outrage Farming",
      "enD": "You protect your cognitive bandwidth like gold and spend energy only where real dialogue exists.",
      "enS": "\"My attention belongs to my life, not to engagement bait.\"",
      "enL": [
        "Keep curating calm, high-signal feeds.",
        "Mute rage-heavy keywords permanently.",
        "Celebrate saving hours of mental clarity every week."
      ],
      "koT": "흔들리지 않는 디지털 평정심 — 분노 낚시에 면역된 상태",
      "koD": "나의 인지 에너지를 금처럼 아끼며 진짜 의미 있는 대화에만 집중하고 있습니다.",
      "koS": "\"나의 주의력은 분노 낚시가 아니라 내 삶에 속한다.\"",
      "koL": [
        "유익하고 차분한 피드 큐레이션을 계속 유지하세요.",
        "분노 유발 키워드는 아예 뮤트 목록에 넣어 두세요.",
        "매주 수 시간의 맑은 정신을 지켜내고 있음을 자축하세요."
      ],
      "zhT": "稳如磐石的数字定力 — 免疫引战流量陷阱",
      "zhD": "你把认知带宽看得比黄金还珍贵，只把精力留给有价值的真实对话。",
      "zhS": "“我的注意力属于我的生活，绝不属于流量饵料。”",
      "zhL": [
        "继续维护高质量、低噪音的关注列表。",
        "把高频引战关键词直接加入屏蔽词。",
        "欣喜于自己每周省下的数小时好心情。"
      ],
      "jaT": "揺るがないデジタル平常心 — 煽り投稿に完全耐性あり",
      "jaD": "自分の集中力を大切に守り、本当に価値ある対話にだけ時間を使えています。",
      "jaS": "「自分の注意力は煽り投稿ではなく、自分の人生のもの。」",
      "jaL": [
        "落ち着いた有益なタイムラインを保ちましょう。",
        "怒りを煽るキーワードはミュート設定に入れておきます。",
        "毎週何時間もの平穏を守れていることを誇ってください。"
      ],
      "esT": "Calma digital inquebrantable — Inmune a granjas de indignación",
      "esD": "Proteges tu ancho de banda cognitivo como oro y solo inviertes energía donde existe diálogo real.",
      "esS": "\"Mi atención pertenece a mi vida, no a anzuelos de interacción.\"",
      "esL": [
        "Sigue seleccionando feeds tranquilos de alta señal.",
        "Silencia palabras clave cargadas de rabia de forma permanente.",
        "Celebra ahorrar horas de claridad mental cada semana."
      ],
      "ptT": "Calma digital inabalável — Imune a fazendas de indignação",
      "ptD": "Você protege sua energia mental como ouro e só gasta força onde existe diálogo de verdade.",
      "ptS": "\"Minha atenção pertence à minha vida, não a iscas de engajamento.\"",
      "ptL": [
        "Continue escolhendo feeds calmos e de alto sinal.",
        "Silencie palavras-chave de raiva de forma permanente.",
        "Comemore economizar horas de lucidez mental toda semana."
      ],
      "deT": "Feste digitale Ruhe — Immun gegen Empörungs-Köder",
      "deD": "Du schützt deine geistige Energie klug und investierst sie nur in echte Gespräche.",
      "deS": "„Meine Aufmerksamkeit gehört meinem Leben, nicht dem Engagement-Köder.“",
      "deL": [
        "Pflege weiter ruhige, gehaltvolle Feeds.",
        "Stummschalten für typische Wut-Schlagwörter beibehalten.",
        "Genieße die gewonnene geistige Klarheit."
      ],
      "frT": "Calme numérique solide — Immunisé contre le rage-bait",
      "frD": "Vous protégez votre bande passante mentale comme de l’or.",
      "frS": "« Mon attention appartient à ma vie, pas aux appâts à colère. »",
      "frL": [
        "Continuez à curater des fils apaisants et utiles.",
        "Gardez les mots-clés anxiogènes en sourdine.",
        "Savourez des heures de clarté gagnées chaque semaine."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_comment_rage_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }
  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || ''; }
  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "comment_rage_exit_complete", { tool_slug: "comment-section-argument-rage-exit", result_band: band, locale: state.lang });
    }
  }
  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    AXES.forEach(function (ax) {
      var row = document.createElement('div'); row.className = 'axis-row';
      var head = document.createElement('div'); head.className = 'axis-head';
      var lbl = document.createElement('label'); lbl.setAttribute('for', 'ax-' + ax.id);
      var lk = locKey(); lbl.textContent = ax[lk] || ax.en;
      var val = document.createElement('span'); val.className = 'axis-val'; val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl); head.appendChild(val);
      var inp = document.createElement('input');
      inp.type = 'range'; inp.min = '1'; inp.max = '5'; inp.value = String(state.vals[ax.id]);
      inp.id = 'ax-' + ax.id; inp.className = 'axis-range';
      inp.addEventListener('input', function () { state.vals[ax.id] = Number(inp.value); val.textContent = inp.value + ' / 5'; saveLocal(); });
      row.appendChild(head); row.appendChild(inp); wrap.appendChild(row);
    });
  }
  function compute() {
    var sum = 0; AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 38 ? 'low' : pct < 70 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }
  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'), no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(res.band);
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {} }
  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return;
      var p = JSON.parse(raw);
      if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals);
      if (typeof p.note === 'string') state.note = p.note;
    } catch (_) {}
  }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n')); if (!val) return;
      if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val;
    });
    var back = document.getElementById('backLink');
    if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    buildAxes();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) {
      select.value = state.lang;
      select.addEventListener('change', function () {
        state.lang = select.value;
        var u = new URL(window.location.href); u.searchParams.set('lang', state.lang);
        window.history.replaceState({}, '', u.toString()); applyI18n();
      });
    }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true; buildAxes();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('scriptOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = "https://dopabrain.com/portal/tools/comment-section-argument-rage-exit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "comment-section-argument-rage-exit", filename: "dopabrain-comment-section-argument-rage-exit-card.png",
        badge: "DIGITAL ATTENTION PROTECTION • COMMENT-SECTION RAGE EXIT", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#f97316", accent2: "#ef4444"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();