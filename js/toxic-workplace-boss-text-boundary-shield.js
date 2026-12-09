/* Late-Night Boss Text & Passive-Aggressive Slack Boundary Shield
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Late-Night Boss Text & Passive-Aggressive Slack Boundary Shield | DopaBrain",
    "metaDesc": "Stomach knotted by a 9:40 PM \"Quick question...\" Slack or vague \"We need to talk tomorrow\" text? Cool threat-rumination fast and copy a polite, rock-solid boundary reply locally.",
    "kicker": "WORKPLACE BOUNDARIES • LATE-NIGHT BOSS TEXT & SLACK SHIELD",
    "heroTitle": "Late-Night Boss Text & Passive-Aggressive Slack Boundary Shield",
    "heroLead": "Stomach knotted by a 9:40 PM \"Quick question...\" Slack or vague \"We need to talk tomorrow\" text? Cool threat-rumination fast and copy a polite, rock-solid boundary reply locally.",
    "chip1": "5 Threat Loops",
    "chip2": "Polite Firm Replies",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR WORK-MESSAGE THREAT LEVEL BEFORE REPLYING (1 = ROUTINE, 5 = HIJACKED)",
    "step1Title": "How hard is an after-hours ping or passive-aggressive message hijacking your evening?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The exact time I will handle this calmly during work hours tomorrow (100% local):",
    "ctaBtn": "Cool Work Panic & Get Polite Boundary Reply",
    "resultBadge": "STEP 2 • YOUR CALM WORKPLACE BOUNDARY PROTOCOL",
    "noteTitle": "Tomorrow’s Work-Hours Slot",
    "meterLabel": "Off-Duty Peace Index",
    "scriptTitle": "Polite, High-Professionalism Boundary Script (Zero Guilt, Zero Snark)",
    "stepsTitle": "3 Moves to Reclaim Your Nervous System After Work Hours",
    "stickyTitle": "Is after-hours workplace tension pushing you toward burnout?",
    "stickySub": "Take the free Burnout Level Check",
    "stickyBtn": "Burnout Check →",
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
    "title": "퇴근 후 상사 카톡·압박 슬랙 불안 진정 & 정중한 선 긋기 멘트 | DopaBrain",
    "metaDesc": "밤늦은 업무 메시지와 애매한 압박 말투로 인한 불안을 진정시키고 프로페셔널한 경계 답장을 제공합니다.",
    "kicker": "직장 심리·경계 · 퇴근 후 상사 카톡·압박 슬랙 불안 진정 & 정중한 선 긋기 멘트",
    "heroTitle": "퇴근 후 상사 카톡·압박 슬랙 불안 진정 & 정중한 선 긋기 멘트",
    "heroLead": "밤늦은 업무 메시지와 애매한 압박 말투로 인한 불안을 진정시키고 프로페셔널한 경계 답장을 제공합니다.",
    "chip1": "5가지 직장 긴장",
    "chip2": "정중한 선 긋기 답장",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 성급히 답장하기 전 퇴근 후 업무 알림 스트레스 점검 (1 = 평온, 5 = 과긴장)",
    "step1Title": "퇴근 후 업무 메시지나 애매한 압박 멘트가 지금 내 저녁 시간을 얼마나 흔들고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 내일 출근 후 차분히 처리할 정확한 시간 1줄 (100% 로컬):",
    "ctaBtn": "직장 불안 진정 & 정중한 답장 보기",
    "resultBadge": "2단계 • 퇴근 후 평온을 지키는 정중한 직장 경계 프로토콜",
    "noteTitle": "내일 업무시간 처리 예약",
    "meterLabel": "퇴근 후 평온 지수",
    "scriptTitle": "기분 나쁘지 않으면서도 확실히 선을 긋는 프로페셔널 1문장",
    "stepsTitle": "퇴근 후 업무 알림에서 신경계를 지키는 3단계",
    "stickyTitle": "퇴근 후 업무 카톡·눈치가 번아웃으로 쌓이고 있나요?",
    "stickySub": "무료 번아웃 자가 점검 바로가기",
    "stickyBtn": "번아웃 체크 →",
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
    "title": "下班后老板微信与工作群消息焦虑缓冲器 | DopaBrain",
    "heroTitle": "下班后老板微信与工作群消息焦虑缓冲器",
    "heroLead": "晚上9点收到“明天聊一下”心慌？本地平息职场反刍焦虑并复制体面边界回复。",
    "metaDesc": "晚上9点收到“明天聊一下”心慌？本地平息职场反刍焦虑并复制体面边界回复。"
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
    "title": "退勤後の上司連絡・夜間チャット不安リセット＆丁寧な境界フレーズ | DopaBrain",
    "heroTitle": "退勤後の上司連絡・夜間チャット不安リセット＆丁寧な境界フレーズ",
    "heroLead": "夜間の業務連絡による動悸や考えすぎを鎮め、感じよく線引きする返信文を作成します。",
    "metaDesc": "夜間の業務連絡による動悸や考えすぎを鎮め、感じよく線引きする返信文を作成します。"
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
    "title": "Escudo para Mensajes Nocturnos del Jefe y Límites en Slack | DopaBrain",
    "heroTitle": "Escudo para Mensajes Nocturnos del Jefe y Límites en Slack",
    "heroLead": "Calma la ansiedad laboral fuera de horario y copia una respuesta profesional y firme localmente.",
    "metaDesc": "Calma la ansiedad laboral fuera de horario y copia una respuesta profesional y firme localmente."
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
    "title": "Escudo contra Mensagens Noturnas do Chefe e Limites no Slack | DopaBrain",
    "heroTitle": "Escudo contra Mensagens Noturnas do Chefe e Limites no Slack",
    "heroLead": "Alivie a ansiedade fora do expediente e copie uma resposta educada e firme localmente.",
    "metaDesc": "Alivie a ansiedade fora do expediente e copie uma resposta educada e firme localmente."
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
    "title": "Feierabend-Schutzschild gegen späte Chef-Nachrichten & Slack | DopaBrain",
    "heroTitle": "Feierabend-Schutzschild gegen späte Chef-Nachrichten & Slack",
    "heroLead": "Stoppe Arbeitsgrübeln am Abend und kopiere eine höfliche, klare Antwort 100 % lokal.",
    "metaDesc": "Stoppe Arbeitsgrübeln am Abend und kopiere eine höfliche, klare Antwort 100 % lokal."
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
    "title": "Bouclier Messages Tardifs du Boss & Droit à la Déconnexion | DopaBrain",
    "heroTitle": "Bouclier Messages Tardifs du Boss & Droit à la Déconnexion",
    "heroLead": "Calmez le stress professionnel du soir et copiez une réponse polie et ferme en local.",
    "metaDesc": "Calmez le stress professionnel du soir et copiez une réponse polie et ferme en local."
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
    "title": "Защита от вечерних сообщений начальника и выгорания | DopaBrain",
    "heroTitle": "Защита от вечерних сообщений начальника и выгорания",
    "heroLead": "Успокойте тревогу от рабочих чатов после смены и скопируйте вежливый ответ локально.",
    "metaDesc": "Успокойте тревогу от рабочих чатов после смены и скопируйте вежливый ответ локально."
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
    "title": "देर रात बॉस मैसेज और ऑफिस स्लैक बाउंड्री शील्ड | DopaBrain",
    "heroTitle": "देर रात बॉस मैसेज और ऑफिस स्लैक बाउंड्री शील्ड",
    "heroLead": "ऑफिस के बाद आने वाले मैसेज की घबराहट शांत करें और विनम्र प्रोफेशनल जवाब पाएं।",
    "metaDesc": "ऑफिस के बाद आने वाले मैसेज की घबराहट शांत करें और विनम्र प्रोफेशनल जवाब पाएं।"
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
    "title": "Perisai Chat Bos Larut Malam & Batasan Kerja Sehat | DopaBrain",
    "heroTitle": "Perisai Chat Bos Larut Malam & Batasan Kerja Sehat",
    "heroLead": "Redakan cemas pesan kerja di luar jam kantor dan salin balasan sopan yang tegas secara lokal.",
    "metaDesc": "Redakan cemas pesan kerja di luar jam kantor dan salin balasan sopan yang tegas secara lokal."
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
    "title": "Mesai Dışı Patron Mesajı & Slack Sınır Kalkanı | DopaBrain",
    "heroTitle": "Mesai Dışı Patron Mesajı & Slack Sınır Kalkanı",
    "heroLead": "Akşam gelen iş mesajlarının kaygısını azaltın ve nazik, net bir yanıt şablonu alın.",
    "metaDesc": "Akşam gelen iş mesajlarının kaygısını azaltın ve nazik, net bir yanıt şablonu alın."
  }
};
  var AXES = [
    {
      "id": "instant_reply_reflex",
      "en": "Instant-Reply Panic — Feeling guilty if you don’t answer a 9 PM message within 3 minutes",
      "ko": "즉답 강박 — 밤 9시 연락에 3분 안에 답하지 않으면 큰일이 날 것 같은 죄책감",
      "zh": "秒回内疚反射 — 晚 9 点收到工作消息，3 分钟不回就焦虑自责",
      "ja": "即レス強迫 — 21時の連絡に3分以内に返さないと罪悪感が湧く",
      "es": "Pánico de respuesta inmediata — Sentir culpa si no contestas un mensaje de las 21:00 en 3 minutos",
      "pt": "Pânico de resposta imediata — Sentir culpa se não responder um recado das 21h em 3 minutos",
      "de": "Sofort-Antwort-Reflex — Schuldgefühle, wenn man um 21 Uhr nicht sofort antwortet",
      "fr": "Réflexe de réponse immédiate — Culpabilité si vous ne répondez pas à 21h"
    },
    {
      "id": "vague_dread",
      "en": "Vague-Message Catastrophizing — Spinning worst-case scenarios over \"Can we sync tomorrow?\"",
      "ko": "애매한 말 확대해석 — \"내일 잠깐 얘기하자\" 한 줄에 최악의 시나리오를 밤새 돌림",
      "zh": "模糊消息灾难化 — 一句“明天聊一下”就能在脑中演完最坏剧本",
      "ja": "曖昧メッセージの拡大解釈 — 「明日少し話そう」で最悪の想像を巡らせる",
      "es": "Catastrofismo por mensaje vago — Imaginar el peor escenario ante \"¿Podemos hablar mañana?\"",
      "pt": "Catastrofismo por mensagem vaga — Imaginar o pior cenário ao ler \"Podemos falar amanhã?\"",
      "de": "Vage-Nachricht-Kopfkino — „Wir müssen morgen reden“ erzeugt Katastrophenfilme",
      "fr": "Catastrophisme flou — Un « On se parle demain » déclenche le pire scénario"
    },
    {
      "id": "passive_tone",
      "en": "Passive-Aggressive Sting — Replaying a curt \"Per my last email\" or cold tone for hours",
      "ko": "차가운 말투 곱씹기 — 무례하거나 비꼬는 뉘앙스의 메시지를 몇 시간씩 되새김질함",
      "zh": "阴阳语气反复反刍 — 对方生硬或带刺的一句话在脑中循环几小时",
      "ja": "冷たい口調の反芻 — 突き放すような文面を何時間も頭の中で繰り返す",
      "es": "Punzada pasivo-agresiva — Repasar horas un \"Según mi correo anterior\" o un tono frío",
      "pt": "Alfinetada passivo-agressiva — Ficar horas remoendo um \"Conforme meu e-mail anterior\" ou tom frio",
      "de": "Passiv-aggressiver Nachhall — Kurzer, kalter Ton beschäftigt dich stundenlang",
      "fr": "Rumination du ton sec — Rejouer un message passif-agressif pendant des heures"
    },
    {
      "id": "weekend_intrusion",
      "en": "Always-On Vigilance — Checking Slack/work chat on weekends \"just in case\"",
      "ko": "주말 상시 대기 — 쉬는 날에도 \"혹시 급한 일 있나\" 싶어 업무 메신저를 계속 켬",
      "zh": "周末隐形待命 — 休息日也忍不住点开工作群“以防万一”",
      "ja": "週末の常時待機 — 休日も「念のため」と仕事チャットを開いてしまう",
      "es": "Vigilancia constante — Revisar Slack o chat laboral en fin de semana \"por si acaso\"",
      "pt": "Vigilância contínua — Checar Slack/chat de trabalho no fim de semana \"só por garantia\"",
      "de": "Wochenend-Wachsamkeit — Auch samstags „zur Sicherheit“ Slack/Mail prüfen",
      "fr": "Vigilance week-end — Vérifier Slack ou ses mails le week-end « au cas où »"
    },
    {
      "id": "sleep_hijack",
      "en": "Work-Dream Sleep Loss — Rehearsing defensive speeches in bed instead of resting",
      "ko": "수면 침탈 — 침대에 누워서도 내일 회의 변명·반박 시뮬레이션을 하느라 잠을 설침",
      "zh": "睡前辩解排练 — 躺在床上还在反复演练明天怎么解释或反驳",
      "ja": "布団での会議リハーサル — 寝る前に明日の言い訳や反論を脳内練習する",
      "es": "Insomnio laboral — Ensayar discursos defensivos en la cama en lugar de descansar",
      "pt": "Insônia de trabalho — Ensaiar discursos defensivos na cama em vez de descansar",
      "de": "Schlafraub-Proben — Im Bett schon Verteidigungsreden für morgen üben",
      "fr": "Répétitions au lit — Préparer des justifications mentales au lieu de dormir"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "High Threat-Hijack — Do NOT Reply Tonight; Schedule 9:05 AM Professional Response",
      "enD": "Organizational psychology shows replying at 10 PM trains others to expect 24/7 availability while raising your cortisol. A calm, crisp morning reply projects far higher competence and authority.",
      "enS": "\"Thanks for flagging this! I’m offline for the evening and will review this first thing at 9:00 AM tomorrow and share an update right away.\"",
      "enL": [
        "Pause Slack/Teams notifications from 7 PM to 8:30 AM permanently.",
        "Write down one factual sentence for tomorrow morning, then close the work app.",
        "Do a 60-second exhale reset to shift your body out of threat mode."
      ],
      "koT": "강한 직장 위협 반응 — 오늘 밤 즉답하지 말고 내일 오전 9시 5분으로 예약하세요",
      "koD": "조직심리학 연구상 밤 10시 즉답은 \"언제든 연락 가능한 사람\"이라는 기대를 학습시키고 번아웃만 키웁니다. 내일 아침 9시 정각의 명료하고 차분한 답장이 훨씬 프로페셔널해 보입니다.",
      "koS": "\"공유 감사합니다! 현재 퇴근 후 개인 일정 중이라 내일 오전 9시 출근 즉시 최우선으로 확인하고 바로 회신드리겠습니다.\"",
      "koL": [
        "업무 메신저 알림을 오후 7시~오전 8시 30분 자동 방해금지로 영구 설정하세요.",
        "내일 아침 보낼 사실 중심 답장 1줄만 메모하고 업무 앱을 닫으세요.",
        "60초간 길게 내쉬는 호흡으로 몸의 긴장 모드를 먼저 해제하세요."
      ],
      "zhT": "强烈职场威胁劫持 — 今晚绝不秒回，预约明早 9:05 体面回复",
      "zhD": "组织心理学证明：晚 10 点秒回只会训练出“全天候待命”预期并加速倦怠；明早 9 点准时、清晰、专业的答复反而更显稳重可靠。",
      "zhS": "“收到，感谢同步！目前下班后正处理个人安排，明早 9:00 到岗后我第一时间优先核对并立即向您反馈进度。”",
      "zhL": [
        "把工作软件永久设置为晚 7 点至早 8:30 自动免打扰。",
        "只记下 1 句明早要发的事实回复，立刻关闭工作 App。",
        "做 60 秒长呼气放松，把身体从职场戒备模式切回休息模式。"
      ],
      "jaT": "強い職場アラーム — 今夜は即レスせず翌朝9:05のプロ返信を予約しましょう",
      "jaD": "組織心理学では夜22時の即レスは「24時間待機」を学習させ燃え尽きを招きます。翌朝9時ちょうどに明快に返す方がプロとしての信頼は高まります。",
      "jaS": "「ご連絡ありがとうございます。現在退勤後のため、明朝9:00に最優先で確認してすぐにご報告いたします。」",
      "jaL": [
        "仕事チャットの通知を19:00〜8:30の自動おやすみモードに設定します。",
        "明朝送る事実ベースの1文だけメモして仕事アプリを閉じましょう。",
        "60秒長く息を吐き、体の緊張モードをオフにします。"
      ],
      "esT": "Secuestro alto por amenaza — NO respondas esta noche; programa respuesta a las 9:05 AM",
      "esD": "La psicología organizacional muestra que responder a las 22:00 entrena disponibilidad 24/7 y eleva tu cortisol. Una respuesta firme a las 9 AM proyecta mucha más autoridad.",
      "esS": "\"¡Gracias por avisar! Ya estoy desconectado por la tarde; lo reviso a primera hora mañana a las 9:00 AM y te comparto actualización de inmediato.\"",
      "esL": [
        "Pausa notificaciones de Slack/Teams de 19:00 a 8:30 AM de forma permanente.",
        "Anota una frase objetiva para mañana por la mañana y cierra la app laboral.",
        "Haz 60 segundos de exhalación lenta para sacar tu cuerpo del modo amenaza."
      ],
      "ptT": "Alerta alto de ameaça — NÃO responda hoje; agende resposta profissional às 9h05",
      "ptD": "A psicologia organizacional mostra que responder às 22h treina disponibilidade 24/7 enquanto sobe seu cortisol. Uma resposta clara às 9h transmite muito mais autoridade.",
      "ptS": "\"Obrigado por sinalizar! Já encerrei por hoje e reviso logo às 9h de amanhã para enviar uma atualização em seguida.\"",
      "ptL": [
        "Pause notificações de Slack/Teams das 19h às 8h30 de forma permanente.",
        "Anote uma frase objetiva para amanhã de manhã e feche o app de trabalho.",
        "Faça 60 segundos de expiração longa para tirar o corpo do modo ameaça."
      ],
      "deT": "Starker Arbeits-Alarm — Heute NICHT antworten; 9:05 Uhr professionell reagieren",
      "deD": "Organisationspsychologie zeigt: Antworten um 22 Uhr trainieren 24/7-Erwartungen. Eine klare, ruhige Antwort um 9 Uhr wirkt deutlich souveräner.",
      "deS": "„Danke für den Hinweis! Ich bin für heute im Feierabend und schaue mir das morgen direkt um 9:00 Uhr als Erstes an.“",
      "deL": [
        "Aktiviere dauerhafte Ruhezeiten für Slack/Mail von 19:00 bis 8:30 Uhr.",
        "Notiere einen sachlichen Satz für morgen früh und schließe die Job-App.",
        "Mache 60s langes Ausatmen, um aus dem Bedrohungsmodus zu wechseln."
      ],
      "frT": "Alerte pro intense — Ne répondez PAS ce soir ; réponse pro à 9h05 demain",
      "frD": "La psychologie du travail montre que répondre à 22h installe une disponibilité 24h/24. Une réponse nette à 9h renforce bien plus votre crédibilité.",
      "frS": "« Merci pour ce point ! Je suis déconnecté pour la soirée et je regarde cela dès 9h00 demain matin en priorité. »",
      "frL": [
        "Programmez le mode Ne Pas Déranger pro de 19h à 8h30.",
        "Notez une phrase factuelle pour demain matin et fermez l’application.",
        "Prenez 60s d’expirations longues pour sortir du mode alerte."
      ]
    },
    "mid": {
      "enT": "Boundary Creep — Clarify Urgency & Protect Evening Recovery",
      "enD": "You handle work well, yet occasional off-hours pings are quietly blurring work and rest.",
      "enS": "\"Got it—I’ll slot this into my morning priority block tomorrow at 9:30 AM.\"",
      "enL": [
        "Use scheduled send for 9:00 AM so you never reward late-night threads.",
        "Keep work apps in a secondary folder off your home screen.",
        "Separate facts from tone when reading rushed messages."
      ],
      "koT": "경계 침범 주의 — 긴급도를 명확히 분리하고 저녁 회복을 지키세요",
      "koD": "업무 역량은 탄탄하지만 간헐적인 퇴근 후 연락이 휴식의 질을 조금씩 흐리고 있습니다.",
      "koS": "\"확인했습니다! 내일 오전 9시 30분 첫 우선순위 블록에 넣어 깔끔히 처리하겠습니다.\"",
      "koL": [
        "답장을 미리 써 두더라도 오전 9시 예약 전송을 활용하세요.",
        "업무 앱은 스마트폰 첫 화면에서 빼서 두 번째 폴더로 옮기세요.",
        "바쁜 상대의 짧은 말투를 개인적 공격으로 확대해석하지 마세요."
      ],
      "zhT": "职场边界轻微渗透 — 区分真正紧急与习惯性打扰，守住晚间恢复",
      "zhD": "你的专业度很强，但零星下班消息正在悄悄模糊工作与生活的分界线。",
      "zhS": "“明白！我已排进明天上午 9:30 的第一优先级时段处理。”",
      "zhL": [
        "哪怕提前写好回复，也用明早 9:00 定时发送。",
        "把工作软件移出手机首屏放进二级文件夹。",
        "把对方忙碌时的简短语气与针对你个人分开看待。"
      ],
      "jaT": "境界のじわじわ侵食 — 緊急度を分け夜の回復を守りましょう",
      "jaD": "仕事はしっかりできていますが、時々の時間外連絡が休養の質を削っています。",
      "jaS": "「承知しました！明朝9:30の最優先枠に入れて対応いたします。」",
      "jaL": [
        "下書きを書いても翌朝9:00の予約送信を活用しましょう。",
        "仕事アプリはホーム画面から外し2ページ目のフォルダへ移します。",
        "忙しい相手の短い文面を個人攻撃と受け取らないよう切り分けましょう。"
      ],
      "esT": "Desgaste de límites — Aclara urgencias y protege tu descanso nocturno",
      "esD": "Manejas bien el trabajo, pero avisos ocasionales fuera de horario borran poco a poco la línea entre empleo y descanso.",
      "esS": "\"Recibido; lo integro mañana a las 9:30 AM en mi bloque de prioridades.\"",
      "esL": [
        "Usa envío programado a las 9:00 AM para no premiar hilos nocturnos.",
        "Mueve las apps laborales a una carpeta secundaria fuera de la pantalla principal.",
        "Separa los hechos del tono al leer mensajes escritos con prisa."
      ],
      "ptT": "Erosão leve de limites — Esclareça urgência e proteja o descanso noturno",
      "ptD": "Você lida bem com o trabalho, mas mensagens esporádicas fora do expediente vêm misturando trabalho e descanso.",
      "ptS": "\"Recebido — coloco no meu bloco prioritário amanhã às 9h30.\"",
      "ptL": [
        "Use envio agendado para 9h para nunca recompensar conversas noturnas.",
        "Deixe apps de trabalho numa pasta secundária fora da tela inicial.",
        "Separe fatos do tom ao ler mensagens apressadas."
      ],
      "deT": "Schleichende Grenzverschiebung — Dringlichkeit klären & Abend schützen",
      "deD": "Du arbeitest zuverlässig, doch gelegentliche Abend-Pings verwischen Feierabend und Job.",
      "deS": "„Verstanden – ich plane das direkt für meinen 9:30-Uhr-Fokusblock morgen ein.“",
      "deL": [
        "Nutze „Später senden“ für 9:00 Uhr statt nachts zu antworten.",
        "Verschiebe Arbeits-Apps vom ersten Bildschirm.",
        "Trenne kurze hektische Tonalität von persönlichen Angriffen."
      ],
      "frT": "Glissement de frontière — Clarifiez l’urgence et protégez vos soirées",
      "frD": "Vous assurez au travail, mais quelques pings tardifs brouillent votre récupération.",
      "frS": "« Bien noté, je le place dans mon créneau prioritaire demain à 9h30. »",
      "frL": [
        "Utilisez l’envoi programmé à 9h00 plutôt que de répondre le soir.",
        "Sortez les apps pro de votre écran d’accueil.",
        "Séparez un ton pressé d’une critique personnelle."
      ]
    },
    "high": {
      "enT": "Strong Professional Boundaries — Rested & Respected",
      "enD": "You protect off-duty recovery cleanly without guilt, which sustains sharp performance all week.",
      "enS": "\"Rested boundaries produce better work than exhausted availability.\"",
      "enL": [
        "Keep your scheduled notification quiet hours intact.",
        "Model healthy non-urgent async habits for teammates.",
        "Enjoy your evening completely off the clock."
      ],
      "koT": "단단한 직장 경계 — 쉴 때 쉬고 일할 때 빛나는 상태",
      "koD": "죄책감 없이 퇴근 후 회복을 지켜내며 업무 효율과 멘탈을 모두 건강히 유지하고 있습니다.",
      "koS": "\"지친 24시간 대기보다 잘 쉰 사람의 명료한 8시간이 훨씬 뛰어난 성과를 만든다.\"",
      "koL": [
        "유지 중인 방해금지 시간표를 계속 지켜 주세요.",
        "급하지 않은 연락은 업무시간에 보내는 건강한 문화를 이어가세요.",
        "오늘 저녁은 온전히 나만의 시간으로 편안히 쉬세요."
      ],
      "zhT": "稳健的职业边界 — 休息充分且受人尊重",
      "zhD": "你能坦然守护下班恢复时间，这也让你在工作时段保持更锋利的高效状态。",
      "zhS": "“充分休息后的清醒 8 小时，远胜筋疲力尽的 24 小时待命。”",
      "zhL": [
        "保持现有的定时免打扰习惯。",
        "在团队里示范非紧急事项工作时段沟通的健康节奏。",
        "心无旁骛地享受今晚完全属于自己的时光。"
      ],
      "jaT": "確かなプロフェッショナル境界 — 休みと成果を両立できています",
      "jaD": "罪悪感なくオフ時間を守り、仕事時間の高いパフォーマンスを支えています。",
      "jaS": "「疲弊した24時間待機より、しっかり休んだ明快な8時間が最大の成果を生む。」",
      "jaL": [
        "今の通知オフ時間割をそのまま守りましょう。",
        "急ぎでない連絡は勤務時間内に行う健全な文化を続けてください。",
        "今夜は完全にオフとして心地よく休みましょう。"
      ],
      "esT": "Límites profesionales firmes — Descansado y respetado",
      "esD": "Proteges tu recuperación fuera de horario sin culpa, sosteniendo un rendimiento nítido toda la semana.",
      "esS": "\"Un descanso con límites produce mejor trabajo que la disponibilidad agotada.\"",
      "esL": [
        "Mantén intactas tus horas silenciosas programadas.",
        "Modela hábitos asíncronos sanos en mensajes no urgentes.",
        "Disfruta tu tarde completamente desconectado."
      ],
      "ptT": "Limites profissionais sólidos — Descansado e respeitado",
      "ptD": "Você protege seu descanso fora do expediente sem culpa, sustentando alta performance a semana toda.",
      "ptS": "\"Limites bem descansados entregam trabalho melhor do que disponibilidade exausta.\"",
      "ptL": [
        "Mantenha suas horas silenciosas agendadas intactas.",
        "Dê exemplo de comunicação assíncrona saudável no que não é urgente.",
        "Aproveite sua noite totalmente fora do expediente."
      ],
      "deT": "Starke berufliche Grenzen — Erholt & respektiert",
      "deD": "Du schützt deine Erholung ohne Schuldgefühle und bleibst genau dadurch leistungsstark.",
      "deS": "„Ausgeruhte Grenzen liefern bessere Arbeit als erschöpfte Dauererreichbarkeit.“",
      "deL": [
        "Halte deine festen Ruhezeiten zuverlässig bei.",
        "Lebe gesunde asynchrone Kommunikation im Team vor.",
        "Genieße deinen Feierabend vollständig offline."
      ],
      "frT": "Frontières pro solides — Reposé et respecté",
      "frD": "Vous préservez votre déconnexion sans culpabilité, ce qui nourrit votre efficacité.",
      "frS": "« Des limites reposées produisent un meilleur travail qu’une disponibilité épuisée. »",
      "frL": [
        "Maintenez vos plages silencieuses actives.",
        "Montrez l’exemple d’une communication asynchrone saine.",
        "Profitez pleinement de votre soirée hors ligne."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_boss_text_shield_v1";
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
      window.gtag('event', "boss_text_shield_complete", { tool_slug: "toxic-workplace-boss-text-boundary-shield", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/toxic-workplace-boss-text-boundary-shield.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "toxic-workplace-boss-text-boundary-shield", filename: "dopabrain-toxic-workplace-boss-text-boundary-shield-card.png",
        badge: "WORKPLACE BOUNDARIES • LATE-NIGHT BOSS TEXT & SLACK SHIELD", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#6366f1", accent2: "#0ea5e9"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();