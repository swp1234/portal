/* Revenge Bedtime Procrastination & "5 More Minutes" Phone-Drop Protocol
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Revenge Bedtime Procrastination & \"5 More Minutes\" Phone-Drop Protocol | DopaBrain",
    "metaDesc": "Exhausted all day yet stubbornly refusing to sleep at 1:30 AM because midnight is the only hour that feels truly yours? Break the autonomy-revenge loop and drop your phone gently.",
    "kicker": "SLEEP PSYCHOLOGY • REVENGE BEDTIME PROCRASTINATION BREAKER",
    "heroTitle": "Revenge Bedtime Procrastination & \"5 More Minutes\" Phone-Drop Protocol",
    "heroLead": "Exhausted all day yet stubbornly refusing to sleep at 1:30 AM because midnight is the only hour that feels truly yours? Break the autonomy-revenge loop and drop your phone gently.",
    "chip1": "5 Autonomy Loops",
    "chip2": "90s Phone-Drop",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHY YOU ARE RESISTING SLEEP TONIGHT (1 = READY TO SLEEP, 5 = WIDE AWAKE IN BED)",
    "step1Title": "Are you staying up because you aren’t tired—or because daytime gave you zero freedom?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One 15-minute guilt-free \"me-time\" pocket I will claim during daylight tomorrow (100% local):",
    "ctaBtn": "Run My Gentle Phone-Drop Protocol",
    "resultBadge": "STEP 2 • YOUR GENTLE PHONE-DROP & AUTONOMY RESET",
    "noteTitle": "Tomorrow’s Protected Me-Time",
    "meterLabel": "Sleep Readiness & Autonomy",
    "scriptTitle": "Kind Bedtime Permission Script (Reclaim Tomorrow Instead of Borrowing From Tonight)",
    "stepsTitle": "3 Gentle Steps to Put the Phone Down in 90 Seconds",
    "stickyTitle": "Swap bright screen scrolling for soothing rain or brown noise",
    "stickySub": "Open Free White Noise Player",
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
    "discText": "This interactive workspace is an educational behavioral-psychology self-reflection tool, not financial advice, clinical diagnosis, or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "보복성 취침 미루기 & \"딱 5분만 더\" 폰 내려놓기 프로토콜 | DopaBrain",
    "metaDesc": "낮에 빼앗긴 내 시간을 밤에 보상받느라 잠을 미루는 루프를 90초 만에 부드럽게 해제합니다.",
    "kicker": "수면 행동심리 · 보복성 취침 미루기 & \"딱 5분만 더\" 스마트폰 내려놓기 프로토콜",
    "heroTitle": "보복성 취침 미루기 & \"딱 5분만 더\" 폰 내려놓기 프로토콜",
    "heroLead": "낮에 빼앗긴 내 시간을 밤에 보상받느라 잠을 미루는 루프를 90초 만에 부드럽게 해제합니다.",
    "chip1": "5가지 취침 미루기",
    "chip2": "90초 폰 내려놓기",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 피곤한데도 잠들기 싫은 진짜 이유 점검 (1 = 수면 준비, 5 = 버티는 중)",
    "step1Title": "잠이 안 와서 깨어 있는 걸까요, 낮에 내 시간이 없어서 밤에 보복하듯 버티는 걸까요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 내일 낮에 당당히 확보할 나만의 15분 자유시간 1가지 (100% 로컬):",
    "ctaBtn": "보복성 취침 미루기 해제하기",
    "resultBadge": "2단계 • 죄책감 없이 스마트폰을 내려놓는 수면 프로토콜",
    "noteTitle": "내일 낮 예약된 내 자유시간",
    "meterLabel": "수면 전환 준비도",
    "scriptTitle": "오늘 밤을 갉아먹지 않고 편안히 눈 감는 1문장",
    "stepsTitle": "90초 안에 부드럽게 폰을 내려놓는 3단계 루틴",
    "stickyTitle": "밝은 스마트폰 화면 대신 빗소리·백색소음으로 5분 만에 잠들어 볼까요?",
    "stickySub": "무료 백색소음·수면 사운드 열기",
    "stickyBtn": "백색소음 →",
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
    "title": "报复性熬夜与“再刷5分钟”放下手机协议 | DopaBrain",
    "heroTitle": "报复性熬夜与“再刷5分钟”放下手机协议",
    "heroLead": "白天没自由所以凌晨舍不得睡？90 秒打破熬夜补偿循环，温和切换音频入睡。",
    "metaDesc": "白天没自由所以凌晨舍不得睡？90 秒打破熬夜补偿循环，温和切换音频入睡。"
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
    "title": "リベンジ夜更かし＆「あと5分」スマホ手放しプロトコル | DopaBrain",
    "heroTitle": "リベンジ夜更かし＆「あと5分」スマホ手放しプロトコル",
    "heroLead": "昼間の自由不足から深夜まで起きてしまう心理を解き、90秒で優しく入眠モードへ切り替えます。",
    "metaDesc": "昼間の自由不足から深夜まで起きてしまう心理を解き、90秒で優しく入眠モードへ切り替えます。"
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
    "title": "Protocolo para Procrastinación Vengativa del Sueño | DopaBrain",
    "heroTitle": "Protocolo para Procrastinación Vengativa del Sueño",
    "heroLead": "Rompe el bucle de \"5 minutos más\" a la 1 AM y deja el móvil suavemente en 90 segundos.",
    "metaDesc": "Rompe el bucle de \"5 minutos más\" a la 1 AM y deja el móvil suavemente en 90 segundos."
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
    "title": "Protocolo contra Procrastinação por Vingança na Hora de Dormir | DopaBrain",
    "heroTitle": "Protocolo contra Procrastinação por Vingança na Hora de Dormir",
    "heroLead": "Quebre o ciclo do \"só mais 5 minutos\" à 1h da manhã e largue o celular em 90s.",
    "metaDesc": "Quebre o ciclo do \"só mais 5 minutos\" à 1h da manhã e largue o celular em 90s."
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
    "title": "Revenge-Bedtime-Procrastination & Handy-Ablege-Protokoll | DopaBrain",
    "heroTitle": "Revenge-Bedtime-Procrastination & Handy-Ablege-Protokoll",
    "heroLead": "Durchbrich die „noch 5 Minuten“-Schleife um 1 Uhr nachts sanft in 90 Sekunden.",
    "metaDesc": "Durchbrich die „noch 5 Minuten“-Schleife um 1 Uhr nachts sanft in 90 Sekunden."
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
    "title": "Protocole Anti-Procrastination Vengeresse du Sommeil | DopaBrain",
    "heroTitle": "Protocole Anti-Procrastination Vengeresse du Sommeil",
    "heroLead": "Cassez la boucle « encore 5 minutes » à 1h du matin et posez le téléphone en 90s.",
    "metaDesc": "Cassez la boucle « encore 5 minutes » à 1h du matin et posez le téléphone en 90s."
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
    "title": "Протокол против «отложенного сна из мести» за 90 сек | DopaBrain",
    "heroTitle": "Протокол против «отложенного сна из мести» за 90 сек",
    "heroLead": "Прервите цикл «ещё 5 минут» в час ночи и спокойно отложите телефон локально.",
    "metaDesc": "Прервите цикл «ещё 5 минут» в час ночи и спокойно отложите телефон локально."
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
    "title": "रिवेंज बेडटाइम प्रोक्रेस्टिनेशन 90-सेकंड फोन-ड्रॉप प्रोटोकॉल | DopaBrain",
    "heroTitle": "रिवेंज बेडटाइम प्रोक्रेस्टिनेशन 90-सेकंड फोन-ड्रॉप प्रोटोकॉल",
    "heroLead": "रात 1 बजे \"बस 5 मिनट और\" की आदत को कोमलता से तोड़ें और आराम से सोएं।",
    "metaDesc": "रात 1 बजे \"बस 5 मिनट और\" की आदत को कोमलता से तोड़ें और आराम से सोएं।"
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
    "title": "Protokol 90 Detik Letakkan HP & Atasi Revenge Bedtime | DopaBrain",
    "heroTitle": "Protokol 90 Detik Letakkan HP & Atasi Revenge Bedtime",
    "heroLead": "Putus kebiasaan \"5 menit lagi\" jam 1 pagi dan alihkan otak ke mode tidur tenang.",
    "metaDesc": "Putus kebiasaan \"5 menit lagi\" jam 1 pagi dan alihkan otak ke mode tidur tenang."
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
    "title": "İntikam Uyku Ertelemesi & 90 Sn Telefon Bırakma Protokolü | DopaBrain",
    "heroTitle": "İntikam Uyku Ertelemesi & 90 Sn Telefon Bırakma Protokolü",
    "heroLead": "Gece 1’deki \"5 dakika daha\" döngüsünü nazikçe kırın ve uykuya geçiş yapın.",
    "metaDesc": "Gece 1’deki \"5 dakika daha\" döngüsünü nazikçe kırın ve uykuya geçiş yapın."
  }
};
  var AXES = [
    {
      "id": "daytime_autonomy_deficit",
      "en": "Zero Daytime Freedom — Feeling like work/chores owned your entire day until 11 PM",
      "ko": "낮 자율성 결핍 — 하루 종일 일·공부·눈치에 치여 밤 11시가 되어서야 비로소 내 시간 같음",
      "zh": "白天自由度归零 — 一整天都在应付工作琐事，只有晚上 11 点后才像自己",
      "ja": "昼の自由不足 — 一日中仕事や用事に追われ23時以降だけが自分の時間に感じる",
      "es": "Cero libertad diurna — Sentir que el trabajo y los deberes ocuparon todo tu día hasta las 23:00",
      "pt": "Zero autonomia diurna — Sentir que trabalho e tarefas dominaram seu dia até as 23h",
      "de": "Null Tages-Autonomie — Gefühl, erst ab 23 Uhr gehöre dir endlich deine Zeit",
      "fr": "Zéro liberté le jour — L’impression que la journée ne vous appartient qu’à 23h"
    },
    {
      "id": "five_more_minutes",
      "en": "\"5 More Minutes\" Loop — Promising to sleep at 11:30, then suddenly noticing it’s 1:45 AM",
      "ko": "\"딱 5분만 더\" 무한반복 — 11시 반에 잔다고 해놓고 정신 차리면 새벽 1시 45분임",
      "zh": "“再玩 5 分钟”死循环 — 说好 11:30 睡，一抬头已是凌晨 1:45",
      "ja": "「あと5分」無限ループ — 23時半に寝るつもりが気づけば深夜1時45分",
      "es": "Bucle de \"5 minutos más\" — Prometer dormir a las 23:30 y notar de golpe que son la 1:45 AM",
      "pt": "Loop dos \"só mais 5 minutos\" — Prometer dormir às 23h30 e perceber de repente que já é 1h45",
      "de": "„Noch 5 Minuten“-Schleife — 23:30 geplant, plötzlich ist es 1:45 Uhr",
      "fr": "Boucle « encore 5 minutes » — Prévu de dormir à 23h30, déjà 1h45"
    },
    {
      "id": "tomorrow_dread",
      "en": "Delaying Tomorrow — Feeling like falling asleep fast-forwards you straight back to the alarm",
      "ko": "내일 출근·등교 미루기 — 지금 눈을 감으면 눈 뜨자마자 또 바쁜 아침이 올 것 같아 버팀",
      "zh": "拖延明天到来 — 总觉得一闭眼就立刻快进到明早刺耳闹钟",
      "ja": "明日を先延ばし — 目を閉じたらすぐ朝の目覚ましに飛ぶ気がして起きてしまう",
      "es": "Aplazar el mañana — Sentir que dormirse te teletransporta directo de vuelta a la alarma",
      "pt": "Adiar o amanhã — Sentir que pegar no sono adianta direto para o próximo despertador",
      "de": "Morgen hinauszögern — Gefühl, Einschlafen spult direkt zum Wecker vor",
      "fr": "Retarder demain — Impression que fermer les yeux fait sonner le réveil aussitôt"
    },
    {
      "id": "low_energy_scroll",
      "en": "Zombie Scrolling — Not even enjoying the videos anymore, just too drained to close the app",
      "ko": "좀비 스크롤 — 영상이 재미있지도 않은데 앱을 끄고 자러 갈 에너지조차 없음",
      "zh": "疲惫僵尸刷屏 — 早已没有乐趣，只是累到懒得放下手机关灯",
      "ja": "ゾンビ視聴 — 楽しくもないのにスマホを置いて寝る気力が出ない",
      "es": "Scroll zombi — Ni siquiera disfrutar los videos, simplemente estar muy agotado para cerrar la app",
      "pt": "Scroll zumbi — Nem curtir mais os vídeos, apenas cansado demais para fechar o aplicativo",
      "de": "Zombie-Scrollen — Kein Spaß mehr, aber zu erschöpft zum Ausschalten",
      "fr": "Scroll épuisé — Plus aucun plaisir, juste trop vidé pour poser le téléphone"
    },
    {
      "id": "charger_in_bed",
      "en": "Pillow-Side Charger — Phone stays within arm’s reach in the dark",
      "ko": "베개 옆 충전기 — 불을 꺼도 팔 뻗으면 닿는 거리에 스마트폰이 있음",
      "zh": "枕边充电器 — 关了灯手机依然在伸手就能拿到的距离",
      "ja": "枕元の充電器 — 電気を消しても手が届く場所にスマホがある",
      "es": "Cargador junto a la almohada — El teléfono permanece al alcance de la mano en la oscuridad",
      "pt": "Carregador ao lado do travesseiro — O celular fica ao alcance da mão no escuro",
      "de": "Ladekabel am Bett — Handy liegt im Dunkeln direkt in Griffweite",
      "fr": "Chargeur sur l’oreiller — Téléphone à portée de main dans le noir"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Strong Revenge-Bedtime Loop — Claim Tomorrow’s 15 Min & Switch to Audio Only",
      "enD": "Sleep researcher Floor Kroese coined bedtime procrastination: when daytime autonomy is starved, we steal leisure from sleep. Switching from bright video to eyes-closed audio gives your brain comfort without blue-light hijacking.",
      "enS": "\"I deserve real rest tonight AND 15 minutes of guilt-free freedom in daylight tomorrow. Putting my phone down is an act of care, not punishment.\"",
      "enL": [
        "Plug your phone in 2 meters away from bed—start with screen face-down right now.",
        "Switch from glowing video to soothing rain/white noise with a 20-minute sleep timer.",
        "Protect 15 uninterrupted minutes of \"just for me\" time during daylight tomorrow so midnight stops feeling scarce."
      ],
      "koT": "강한 보복성 취침 미루기 — 내일 낮 15분을 예약하고 지금 \"소리 모드\"로 전환하세요",
      "koD": "수면 심리학자 플로어 크로제가 명명한 \"취침 미루기\"는 의지력 부족이 아니라 낮의 자율성 고갈 때문입니다. 갑자기 화면을 끄기 힘들다면 눈을 감고 듣는 백색소음·오디오로 전환하는 것이 가장 부드러운 탈출구입니다.",
      "koS": "\"나는 오늘 밤 푹 쉴 권리도, 내일 낮에 당당히 15분 쉴 권리도 있다. 폰을 내려놓는 건 참는 게 아니라 내일의 나를 아껴 주는 선물이다.\"",
      "koL": [
        "지금 당장 화면을 뒤집어 침대에서 팔이 안 닿는 거리에 충전기를 꽂으세요.",
        "밝은 영상 대신 빗소리·백색소음 20분 타이머를 틀고 눈만 감아 보세요.",
        "내일 낮에 15분만큼은 온전한 내 자유시간을 확보해 밤의 보상 심리를 줄이세요."
      ],
      "zhT": "典型报复性熬夜循环 — 给明天白天预约 15 分钟自由，现在切“闭眼音频”",
      "zhD": "睡眠心理学家 Floor Kroese 指出：熬夜并非懒惰，而是白天自主感饥饿。硬逼自己盯天花板很难，立刻从发光屏幕切换到闭眼雨声/白噪音是最温柔的过渡桥。",
      "zhS": "“我既值得今晚安稳入睡，也值得明天白天 15 分钟毫无愧疚的自由。放下手机是疼爱自己，不是惩罚。”",
      "zhL": [
        "现在把手机面朝下插在离床 2 米远的充电口。",
        "把刺眼视频换成 20 分钟定时关闭的雨声或白噪音，闭眼聆听。",
        "明天白天务必雷打不动抢回 15 分钟纯属自己的快乐时光。"
      ],
      "jaT": "強いリベンジ夜更かし — 明日の昼15分を予約し今すぐ「目を閉じる音」へ切替えましょう",
      "jaD": "睡眠心理学者クローゼの研究通り、夜更かしは怠慢ではなく昼の自律性不足です。画面から目を閉じる雨音・ホワイトノイズへ移るのが最も優しい着地です。",
      "jaS": "「今夜ぐっすり眠る権利も、明日昼に15分自由に休む権利もある。スマホを置くのは我慢ではなく自分への優しさ。」",
      "jaL": [
        "今すぐ画面を伏せ、ベッドから2m離れた場所で充電しましょう。",
        "明るい動画を閉じ、20分タイマーの雨音・ホワイトノイズを目を閉じて聴きます。",
        "明日の昼間に15分だけ自分のための自由時間を確保しましょう。"
      ],
      "esT": "Fuerte venganza nocturna — Reclama 15 min mañana y pasa solo a audio",
      "esD": "La investigadora Floor Kroese acuñó la procrastinación por venganza nocturna: sin autonomía diurna robamos ocio al sueño. Cambiar video brillante por audio con ojos cerrados calma sin luz azul.",
      "esS": "\"Merezco descanso real esta noche Y 15 minutos de libertad sin culpa a plena luz mañana. Soltar el móvil es cuidado, no castigo.\"",
      "esL": [
        "Enchufa el móvil a 2 metros de la cama; empieza poniéndolo boca abajo ahora mismo.",
        "Cambia video luminoso por sonido suave de lluvia o ruido blanco con temporizador de 20 minutos.",
        "Protege 15 minutos sin interrupciones \"solo para mí\" durante el día mañana para que la medianoche no se sienta escasa."
      ],
      "ptT": "Forte procrastinação de vingança — Reivindique 15 min amanhã e mude só para áudio",
      "ptD": "Floor Kroese descreveu a procrastinação noturna: quando falta autonomia de dia, roubamos lazer do sono. Trocar vídeo brilhante por áudio de olhos fechados acolhe sem luz azul.",
      "ptS": "\"Mereço descanso real hoje à noite E 15 minutos de liberdade sem culpa amanhã de dia. Largar o celular é cuidado, não punição.\"",
      "ptL": [
        "Ligue o carregador a 2 metros da cama; comece virando a tela para baixo agora.",
        "Troque vídeo brilhante por chuva suave ou ruído branco com timer de 20 minutos.",
        "Proteja 15 minutos contínuos \"só meus\" amanhã de dia para a madrugada não parecer escassa."
      ],
      "deT": "Starke Revenge-Bedtime-Schleife — 15 Min Tages-Freiheit sichern & auf Audio wechseln",
      "deD": "Schlafforscherin Floor Kroese zeigt: Schlaf-Prokrastination entsteht aus fehlender Tages-Autonomie. Der Wechsel von Licht-Screen zu Augen-zu-Audio macht das Abschalten sanft.",
      "deS": "„Ich verdiene heute Nacht echten Schlaf UND morgen 15 Minuten freie Ich-Zeit am Tag. Handy ablegen ist Fürsorge, keine Strafe.“",
      "deL": [
        "Stecke das Handy 2 Meter vom Bett entfernt an – Display nach unten.",
        "Wechsle von Video zu 20 Min Regen- oder White-Noise-Audio mit geschlossenen Augen.",
        "Reserviere dir morgen tagsüber fest 15 Minuten echte Ich-Zeit."
      ],
      "frT": "Forte procrastination du sommeil — Réclamez 15 min le jour et passez à l’audio",
      "frD": "La chercheuse Floor Kroese montre que l’on vole la nuit quand la journée manque de liberté. Passer de l’écran lumineux à un audio yeux fermés adoucit le décrochage.",
      "frS": "« Je mérite un vrai sommeil cette nuit ET 15 minutes de liberté demain en plein jour. Poser le téléphone est un cadeau, pas une punition. »",
      "frL": [
        "Branchez le téléphone à 2 mètres du lit, écran retourné.",
        "Passez de la vidéo à un bruit blanc ou de pluie (minuteur 20 min) yeux fermés.",
        "Protégez 15 minutes rien qu’à vous demain en journée."
      ]
    },
    "mid": {
      "enT": "Mild Sleep Drift — Create a 10-Minute Analog Landing Strip",
      "enD": "You want sleep, but jumping straight from high-speed feeds to a silent pillow feels jarring.",
      "enS": "\"Ten quiet minutes off-screen buys me two extra hours of energy tomorrow.\"",
      "enL": [
        "Enable grayscale/Night Shift automatically at 10:30 PM.",
        "Read 2 pages of a paper book or stretch your shoulders for 2 minutes.",
        "Leave tomorrow’s to-dos on paper so your brain stops holding them."
      ],
      "koT": "가벼운 취침 지연 — 자기 전 10분 아날로그 착륙 루틴을 만드세요",
      "koD": "자고 싶지만 빠른 영상 피드에서 곧장 어두운 침대로 넘어가려니 뇌가 어색해하고 있습니다.",
      "koS": "\"화면 끄고 보내는 10분의 여백이 내일의 2시간 활력을 만들어 준다.\"",
      "koL": [
        "밤 10시 30분 자동 흑백 모드·야간 모드를 예약해 두세요.",
        "종이책 2쪽 읽기나 2분 어깨 스트레칭으로 부드럽게 착륙하세요.",
        "내일 할 일 3줄을 종이에 적어 두고 머릿속을 비우세요."
      ],
      "zhT": "轻度入睡拖延 — 搭一条 10 分钟无屏幕降落跑道",
      "zhD": "你是想睡的，只是从高速信息流直接跳进黑暗枕头反差太大。",
      "zhS": "“睡前 10 分钟离线空白，换来明天多出两小时清爽精力。”",
      "zhL": [
        "设置晚 10:30 自动开启护眼/黑白模式。",
        "读 2 页纸质书或拉伸肩颈 2 分钟温和着陆。",
        "把明天待办写 3 行在纸上，让大脑放心交班。"
      ],
      "jaT": "軽い就寝遅れ — 寝る前10分のアナログ着陸ルーティンを作りましょう",
      "jaD": "高速フィードから急に真っ暗な布団へ移ると脳が切り替わりにくくなります。",
      "jaS": "「画面を閉じた静かな10分が、明日の2時間分の元気を生む。」",
      "jaL": [
        "22:30に自動で白黒・夜間モードになるよう設定します。",
        "紙の本を2ページ読むか2分肩を伸ばして着陸しましょう。",
        "明日の用事を紙に3行書き出して頭を空っぽにします。"
      ],
      "esT": "Desvío leve del sueño — Crea una pista de aterrizaje analógica de 10 minutos",
      "esD": "Quieres dormir, pero pasar de golpe de feeds veloces a una almohada silenciosa se siente brusco.",
      "esS": "\"Diez minutos tranquilos sin pantalla me compran dos horas extra de energía mañana.\"",
      "esL": [
        "Activa automáticamente escala de grises o Modo Noche a las 22:30.",
        "Lee 2 páginas de un libro en papel o estira los hombros 2 minutos.",
        "Deja los pendientes de mañana en papel para que tu mente los suelte."
      ],
      "ptT": "Desvio leve do sono — Crie uma pista analógica de pouso de 10 minutos",
      "ptD": "Você quer dormir, mas pular direto de feeds rápidos para o travesseiro em silêncio parece brusco.",
      "ptS": "\"Dez minutos calmos fora da tela me garantem duas horas extras de energia amanhã.\"",
      "ptL": [
        "Ative escala de cinza ou Luz Noturna automaticamente às 22h30.",
        "Leia 2 páginas em papel ou alongue os ombros por 2 minutos.",
        "Anote as pendências de amanhã no papel para o cérebro soltar o peso."
      ],
      "deT": "Leichtes Schlaf-Driften — 10-Minuten-Analog-Landebahn bauen",
      "deD": "Der Sprung vom schnellen Feed ins dunkle Kissen ist oft zu abrupt.",
      "deS": "„Zehn ruhige Minuten ohne Bildschirm schenken mir morgen zwei Stunden Klarheit.“",
      "deL": [
        "Aktiviere automatische Graustufen ab 22:30 Uhr.",
        "Lies 2 Seiten Papierbuch oder dehne 2 Minuten deine Schultern.",
        "Parke morgige Aufgaben auf Papier statt im Kopf."
      ],
      "frT": "Léger glissement du coucher — Créez une piste d’atterrissage analogique de 10 min",
      "frD": "Passer d’un flux rapide au silence noir est souvent trop brusque pour le cerveau.",
      "frS": "« Dix minutes calmes sans écran m’offrent deux heures d’énergie demain. »",
      "frL": [
        "Activez les niveaux de gris automatiquement à 22h30.",
        "Lisez 2 pages papier ou étirez vos épaules 2 minutes.",
        "Posez vos tâches de demain sur papier pour libérer votre esprit."
      ]
    },
    "high": {
      "enT": "Restorative Sleep Rhythm — Protecting Tomorrow’s Clarity",
      "enD": "You honor your need for both daytime joy and nighttime rest without borrowing from sleep.",
      "enS": "\"Good sleep is my quiet superpower.\"",
      "enL": [
        "Keep your consistent wake/sleep anchor.",
        "Enjoy a calm screen-free last 15 minutes tonight.",
        "Wake up proud of giving yourself real rest."
      ],
      "koT": "건강한 수면 리듬 — 내일의 맑은 정신을 잘 지키고 있습니다",
      "koD": "낮의 작은 즐거움과 밤의 회복을 균형 있게 지키며 건강한 수면 습관을 유지하고 있습니다.",
      "koS": "\"충분한 잠이 내일 하루를 가장 가볍게 만드는 조용한 초능력이다.\"",
      "koL": [
        "현재의 규칙적인 취침·기상 앵커를 유지하세요.",
        "오늘 밤도 화면 없는 편안한 마지막 15분을 즐기세요.",
        "잘 쉰 아침의 개운함을 기쁘게 느껴 보세요."
      ],
      "zhT": "滋养型睡眠节律 — 守护好明天的清透头脑",
      "zhD": "你平衡好了白天的自由愉悦与夜晚的修复休息，不靠透支睡眠找补。",
      "zhS": "“优质睡眠是我最安静的超能力。”",
      "zhL": [
        "继续保持规律的就寝与起床锚点。",
        "享受今晚最后 15 分钟无屏幕的松弛感。",
        "明早醒来为善待自己的夜晚点个赞。"
      ],
      "jaT": "心地よい睡眠リズム — 明日のクリアな頭を守れています",
      "jaD": "昼の楽しみと夜の休養をバランスよく大切にできています。",
      "jaS": "「良い睡眠こそ、明日を軽やかにする静かな超能力。」",
      "jaL": [
        "今の安定した就寝・起床リズムを維持しましょう。",
        "今夜も寝る前15分の穏やかなオフライン時間を味わってください。",
        "よく眠れた朝の爽快感を楽しみましょう。"
      ],
      "esT": "Ritmo reparador de descanso — Protegiendo la claridad de mañana",
      "esD": "Respetas tanto tu disfrute diurno como tu descanso nocturno sin pedir prestado horas al sueño.",
      "esS": "\"El buen sueño es mi superpoder silencioso.\"",
      "esL": [
        "Mantén fijo tu horario ancla de despertar y dormir.",
        "Disfruta unos últimos 15 minutos serenos sin pantallas esta noche.",
        "Despierta orgulloso de haberte regalado descanso real."
      ],
      "ptT": "Ritmo restaurador de sono — Protegendo a clareza de amanhã",
      "ptD": "Você honra tanto sua alegria diurna quanto seu descanso noturno sem tomar horas emprestadas do sono.",
      "ptS": "\"Bom sono é meu superpoder silencioso.\"",
      "ptL": [
        "Mantenha sua âncora consistente de horário para acordar e dormir.",
        "Aproveite os últimos 15 minutos desta noite longe das telas.",
        "Acorde orgulhoso de ter se dado descanso de verdade."
      ],
      "deT": "Erholsamer Schlafrhythmus — Klarheit für morgen geschützt",
      "deD": "Du achtest auf Freude am Tag und echte Erholung in der Nacht.",
      "deS": "„Guter Schlaf ist meine leiseste Superkraft.“",
      "deL": [
        "Halte deinen stabilen Schlaf-Wach-Anker bei.",
        "Genieße ruhige 15 Minuten ohne Bildschirm.",
        "Starte morgen stolz und ausgeruht."
      ],
      "frT": "Rythme de sommeil réparateur — Clarté de demain protégée",
      "frD": "Vous équilibrez plaisir en journée et vrai repos la nuit sans dette.",
      "frS": "« Un bon sommeil est mon super-pouvoir le plus discret. »",
      "frL": [
        "Gardez votre ancre régulière de coucher et lever.",
        "Savourez 15 minutes calmes sans écran ce soir.",
        "Profitez d’un réveil clair et reposé."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_revenge_bedtime_v1";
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
      window.gtag('event', "revenge_bedtime_complete", { tool_slug: "bedtime-revenge-procrastination-phone-drop", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/bedtime-revenge-procrastination-phone-drop.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "bedtime-revenge-procrastination-phone-drop", filename: "dopabrain-bedtime-revenge-procrastination-phone-drop-card.png",
        badge: "SLEEP PSYCHOLOGY • REVENGE BEDTIME PROCRASTINATION BREAKER", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#818cf8", accent2: "#06b6d4"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();