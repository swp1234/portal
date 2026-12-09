/* Luxury Flex Envy & Algorithm Rage-Bait 3-Min Mood Detox
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Luxury Flex Envy & Algorithm Rage-Bait 3-Min Mood Detox | DopaBrain",
    "metaDesc": "Watched one 15-second wealth-flex or outrage clip and suddenly feel angry, behind in life, or inadequate? Disarm algorithmic emotional hijacking in 3 minutes locally.",
    "kicker": "ALGORITHMIC IMMUNITY • FLEX ENVY & RAGE-BAIT DETOX",
    "heroTitle": "Luxury Flex Envy & Algorithm Rage-Bait 3-Min Mood Detox",
    "heroLead": "Watched one 15-second wealth-flex or outrage clip and suddenly feel angry, behind in life, or inadequate? Disarm algorithmic emotional hijacking in 3 minutes locally.",
    "chip1": "5 Feed Triggers",
    "chip2": "3-Min Reality Filter",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT HOW ALGORITHMIC ENVY OR OUTRAGE HIJACKED YOUR MOOD (1 = IMMUNE, 5 = HOOKED)",
    "step1Title": "Which viral feed trigger is draining your peace right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One real-life thing in my own lane I actually value today (100% local):",
    "ctaBtn": "Clear Algorithmic Mood Hijack Now",
    "resultBadge": "STEP 2 • YOUR ALGORITHMIC IMMUNITY & REALITY FILTER",
    "noteTitle": "My Real-Life Anchor",
    "meterLabel": "Algorithmic Immunity Index",
    "scriptTitle": "3-Second Mental Shield Against Viral Flex & Rage-Bait",
    "stepsTitle": "3 Moves to Take Your Nervous System Back From Engagement Algorithms",
    "stickyTitle": "Check how social comparison & outrage feeds affect your stress",
    "stickySub": "Take the free 2-Min Stress Check",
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
    "title": "SNS 재력 과시 박탈감 & 분노유발(Rage-Bait) 3분 해독기 | DopaBrain",
    "metaDesc": "15초 과시·갈라치기 숏폼을 보고 무너진 기분과 상대적 박탈감을 3분 현실 필터로 해독합니다.",
    "kicker": "알고리즘 면역 · SNS 재력 과시·박탈감 & 분노유발(Rage-Bait) 3분 감정 해독기",
    "heroTitle": "SNS 재력 과시 박탈감 & 분노유발(Rage-Bait) 3분 해독기",
    "heroLead": "15초 과시·갈라치기 숏폼을 보고 무너진 기분과 상대적 박탈감을 3분 현실 필터로 해독합니다.",
    "chip1": "5가지 피드 자극",
    "chip2": "3분 현실 필터",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 방금 본 피드가 기분을 어떻게 흔들었는지 점검 (1 = 무덤덤, 5 = 크게 흔들림)",
    "step1Title": "지금 상대적 박탈감이나 불필요한 분노를 가장 강하게 자극한 콘텐츠는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 남의 쇼윈도가 아니라 내 실제 삶에서 소중한 것 1가지 (100% 로컬):",
    "ctaBtn": "3분 감정 해독 프로토콜 보기",
    "resultBadge": "2단계 • 상대적 박탈감·분노유발 차단 현실 필터",
    "noteTitle": "나의 진짜 현실 자산",
    "meterLabel": "알고리즘 면역력 지수",
    "scriptTitle": "자극적 과시·분노 쇼츠를 무력화하는 3초 현실 필터 1문장",
    "stepsTitle": "체류시간 알고리즘에게서 내 기분을 되찾는 3단계 해독법",
    "stickyTitle": "SNS 비교와 분노 유발 콘텐츠가 내 스트레스에 미치는 영향을 점검할까요?",
    "stickySub": "무료 2분 스트레스 체크 바로가기",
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
    "title": "炫富嫉妒与算法引战内容3分钟情绪解毒器 | DopaBrain",
    "heroTitle": "炫富嫉妒与算法引战内容3分钟情绪解毒器",
    "heroLead": "刷到炫富或引战短视频突然烦躁焦虑？3分钟本地拆解算法情绪劫持，找回平静。",
    "metaDesc": "刷到炫富或引战短视频突然烦躁焦虑？3分钟本地拆解算法情绪劫持，找回平静。"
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
    "title": "SNS自慢嫉妬＆炎上・怒り誘発（レイジベイト）3分解毒ラボ | DopaBrain",
    "heroTitle": "SNS自慢嫉妬＆炎上・怒り誘発（レイジベイト）3分解毒ラボ",
    "heroLead": "派手な成功自慢や煽り投稿で乱れた気分を、3分の現実フィルターで落ち着かせます。",
    "metaDesc": "派手な成功自慢や煽り投稿で乱れた気分を、3分の現実フィルターで落ち着かせます。"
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
    "title": "Detox 3 Min de Envidia de Lujo y Rage-Bait Algorítmico | DopaBrain",
    "heroTitle": "Detox 3 Min de Envidia de Lujo y Rage-Bait Algorítmico",
    "heroLead": "Desactiva la ira y la comparación provocadas por videos virales en 3 minutos en local.",
    "metaDesc": "Desactiva la ira y la comparación provocadas por videos virales en 3 minutos en local."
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
    "title": "Detox 3 Min de Inveja de Ostentação e Rage-Bait | DopaBrain",
    "heroTitle": "Detox 3 Min de Inveja de Ostentação e Rage-Bait",
    "heroLead": "Desarme o sequestro emocional de vídeos de ostentação e raiva algorítmica em 3 minutos.",
    "metaDesc": "Desarme o sequestro emocional de vídeos de ostentação e raiva algorítmica em 3 minutos."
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
    "title": "3-Min-Detox gegen Luxus-Neid & Algorithmus-Rage-Bait | DopaBrain",
    "heroTitle": "3-Min-Detox gegen Luxus-Neid & Algorithmus-Rage-Bait",
    "heroLead": "Entschärfe Neid und künstliche Empörung durch virale Clips lokal in 3 Minuten.",
    "metaDesc": "Entschärfe Neid und künstliche Empörung durch virale Clips lokal in 3 Minuten."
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
    "title": "Détox 3 Min Envie de Luxe & Rage-Bait Algorithmique | DopaBrain",
    "heroTitle": "Détox 3 Min Envie de Luxe & Rage-Bait Algorithmique",
    "heroLead": "Désamorcez la colère et la comparaison déclenchées par les vidéos virales en 3 minutes.",
    "metaDesc": "Désamorcez la colère et la comparaison déclenchées par les vidéos virales en 3 minutes."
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
    "title": "3-минутный детокс от зависти к «успешному успеху» и рейджбейта | DopaBrain",
    "heroTitle": "3-минутный детокс от зависти к «успешному успеху» и рейджбейта",
    "heroLead": "Сбросьте навязанное алгоритмами раздражение и сравнение за 3 минуты локально.",
    "metaDesc": "Сбросьте навязанное алгоритмами раздражение и сравнение за 3 минуты локально."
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
    "title": "सोशल फ्लेक्स ईर्ष्या और एल्गोरिदम रेज-बेट 3-मिनट डिटॉक्स | DopaBrain",
    "heroTitle": "सोशल फ्लेक्स ईर्ष्या और एल्गोरिदम रेज-बेट 3-मिनट डिटॉक्स",
    "heroLead": "वायरल दिखावे और गुस्से वाले वीडियो से बिगड़े मूड को 3 मिनट में शांत करें।",
    "metaDesc": "वायरल दिखावे और गुस्से वाले वीडियो से बिगड़े मूड को 3 मिनट में शांत करें।"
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
    "title": "Detoks 3 Menit Iri Flexing & Rage-Bait Algoritma | DopaBrain",
    "heroTitle": "Detoks 3 Menit Iri Flexing & Rage-Bait Algoritma",
    "heroLead": "Netralisir rasa tertinggal dan amarah akibat klip viral secara lokal dalam 3 menit.",
    "metaDesc": "Netralisir rasa tertinggal dan amarah akibat klip viral secara lokal dalam 3 menit."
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
    "title": "Gösteriş Kıskançlığı ve Algoritma Öfke Tuzağı 3dk Detoksu | DopaBrain",
    "heroTitle": "Gösteriş Kıskançlığı ve Algoritma Öfke Tuzağı 3dk Detoksu",
    "heroLead": "Viral gösteriş ve öfke videolarının bozduğu ruh halini 3 dakikada yerel olarak sıfırlayın.",
    "metaDesc": "Viral gösteriş ve öfke videolarının bozduğu ruh halini 3 dakikada yerel olarak sıfırlayın."
  }
};
  var AXES = [
    {
      "id": "wealth_flex_sting",
      "en": "Wealth & Success Flex — Seeing \"23-year-old retired millionaire\" clips and feeling suddenly behind",
      "ko": "재력·성공 과시 박탈감 — \"20대 수십억 달성\" 같은 과시 숏폼을 보고 갑자기 초라해짐",
      "zh": "炫富短片刺痛 — 刷到同龄人豪车豪宅或轻松月入十万瞬间觉得自己落后",
      "ja": "成功・富裕自慢の刺さり — 同世代の贅沢投稿を見て自分が小さく感じる",
      "es": "Presunción de riqueza — Ver clips de \"millonario a los 23\" y sentirte de pronto atrasado",
      "pt": "Ostentação de riqueza — Ver vídeos de \"milionário aos 23\" e se sentir subitamente atrasado",
      "de": "Luxus-Flex-Stich — Nach Reichtums-Clips fühlst du dich plötzlich abgehängt",
      "fr": "Piqûre du flex de luxe — Vous sentir en retard après des vidéos de richesse"
    },
    {
      "id": "rage_bait_heat",
      "en": "Rage-Bait Outrage — Reading deliberately provocative takes or comment wars that spike blood pressure",
      "ko": "분노유발(Rage-Bait) 갈등 — 일부러 싸움을 붙이는 혐오·갈라치기 글에 혈압이 오름",
      "zh": "引战愤怒上头 — 明知是刻意挑起对立的帖子却气得血压升高",
      "ja": "怒り誘発（レイジベイト）反応 — わざと煽る投稿と知りつつ腹が立つ",
      "es": "Indignación por rage-bait — Leer opiniones provocadoras o peleas que te suben la presión",
      "pt": "Raiva por rage-bait — Ler provocações deliberadas ou brigas que disparam sua pressão",
      "de": "Rage-Bait-Hitze — Polarierende Empörungs-Clips machen dich sofort wütend",
      "fr": "Chaleur rage-bait — Bouillir devant des vidéos conçues pour provoquer la colère"
    },
    {
      "id": "looks_lifestyle_envy",
      "en": "Curated Looks & Travel Envy — Comparing your normal Tuesday to filtered luxury highlight reels",
      "ko": "외모·여행 하이라이트 비교 — 필터와 연출이 가득한 남의 하이라이트와 내 평범한 화요일을 비교함",
      "zh": "精致滤镜自卑 — 把别人精心剪辑的 15 秒高光拿来对比自己的普通日常",
      "ja": "加工ハイライト比較 — 他人の15秒の演出と自分の普段の生活を比べてしまう",
      "es": "Envidia de imagen y viajes — Comparar tu martes normal con vidas editadas con filtro",
      "pt": "Inveja de estética e viagens — Comparar sua terça comum com destaques cheios de filtro",
      "de": "Highlight-Reel-Neid — Kuratierte 15-Sek-Clips mit deinem Alltag vergleichen",
      "fr": "Envie de vitrine — Comparer 15s de décor mis en scène à votre vrai quotidien"
    },
    {
      "id": "comment_war_pull",
      "en": "Comment-Section Quicksand — Spending 20 minutes reading angry strangers argue in replies",
      "ko": "댓글창 늪 — 얼굴도 모르는 사람들의 싸움 댓글을 20분째 읽으며 감정이 상함",
      "zh": "评论区拉扯冲动 — 忍不住点开争吵评论区越看心情越糟",
      "ja": "荒れたコメント欄巡り — 攻撃的なコメントを読んで気分まで曇る",
      "es": "Arenas movedizas de comentarios — Pasar 20 minutos leyendo desconocidos furiosos discutiendo",
      "pt": "Areia movediça dos comentários — Passar 20 minutos lendo estranhos irritados brigando",
      "de": "Kommentar-Sog — Toxische Kommentarspalten öffnen und Energie verlieren",
      "fr": "Aspiration des commentaires — Lire des débats toxiques qui gâchent votre humeur"
    },
    {
      "id": "post_scroll_emptiness",
      "en": "Post-Scroll Mood Drop — Closing the app feeling noticeably heavier than before opening it",
      "ko": "시청 후 기분 급락 — 앱을 열기 전보다 닫은 뒤에 훨씬 무겁고 지친 기분이 듦",
      "zh": "刷完后的空虚焦躁 — 明明想放松 10 分钟，关掉 App 后反而更累更焦虑",
      "ja": "視聴後の虚無感 — 休憩のはずが閉じた後にかえって疲れている",
      "es": "Bajón tras deslizar — Cerrar la app sintiéndote notablemente más pesado que al abrirla",
      "pt": "Queda de humor pós-scroll — Fechar o app sentindo-se visivelmente mais pesado do que antes",
      "de": "Leere nach dem Scrollen — Nach 10 Min Pause gestresster als vorher",
      "fr": "Vide après le scroll — Plus tendu et vidé qu’avant d’ouvrir l’application"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Strong Algorithmic Hijack — Tap \"Not Interested\" & Step Back Into Real Life for 10 Min",
      "enD": "Engagement algorithms intentionally boost envy and outrage because high-arousal negative emotions hold attention 2x longer than calm content. You are reacting to a staged business model, not real-world averages.",
      "enS": "\"Outrage and luxury flex clips are engineered to monetize my attention, not reflect reality. I refuse to donate my mood to a stranger’s engagement metric.\"",
      "enL": [
        "Immediately tap \"Not Interested\" or mute the 3 accounts that trigger envy or anger most.",
        "Never open comment sections on rage-bait posts—comments are where cortisol doubles.",
        "Look around your physical room and name 3 real things you are grateful to have today."
      ],
      "koT": "강한 알고리즘 피랍 — 지금 \"관심 없음\"을 누르고 10분간 현실 감각으로 돌아오세요",
      "koD": "추천 알고리즘은 평온한 글보다 박탈감·분노 같은 고각성 부정 감정이 체류시간을 2배 늘리기 때문에 의도적으로 자극을 증폭합니다. 지금 흔들린 건 내 인생의 문제가 아니라 연출된 클릭 비즈니스 모델입니다.",
      "koS": "\"분노유발과 과시 숏폼은 현실 평균이 아니라 내 체류시간을 수익화하려는 연출일 뿐이다. 남의 조회수에 내 하루 기분을 기부하지 않는다.\"",
      "koL": [
        "박탈감·분노를 가장 자주 유발하는 계정 3곳에 지금 \"관심 없음 / 숨기기\"를 누르세요.",
        "자극적인 게시물의 댓글창을 절대 열지 마세요(댓글창에서 분노 호르몬이 2배 치솟습니다).",
        "화면에서 눈을 떼고 지금 내 방·주변의 진짜 현실 자산 3가지를 떠올려 보세요."
      ],
      "zhT": "信息流情绪过载 — 立刻启用 3 分钟现实滤镜并大清洗 5 个触发账号",
      "zhD": "布雷迪等人的研究（Science Advances）证实：平台算法刻意放大“羡慕与愤怒”以延长停留。你的失落和怒火正是算法最想收割的产品。",
      "zhS": "“我看到的不是真实人生，而是经过剪辑、租赁和算法筛选的 15 秒商业广告。我拒绝把今天的好心情免费送给流量生意。”",
      "zhL": [
        "立刻取关或静音今天让你感到嫉妒、自卑或暴躁的 5 个账号。",
        "看到引战贴绝不点赞、不点踩、不评论——直接滑过并点“不感兴趣”。",
        "放下手机看一看身边 3 件真实、踏实、属于你自己生活的美好事物。"
      ],
      "jaT": "アルゴリズム感情汚染 — 3分現実フィルターを起動し5アカウントをミュートしましょう",
      "jaD": "Science Advancesの研究が示す通り、プラットフォームは滞在時間を伸ばすため羨望と怒りを意図的に増幅します。",
      "jaS": "「見ているのは他人の現実ではなく、滞在時間を稼ぐために編集された15秒の広告だ。自分の今日の機嫌は渡さない。」",
      "jaL": [
        "今日モヤモヤや怒りを感じたアカウントを今すぐ5つミュート・解除します。",
        "煽り投稿には反応もコメントもせず「興味なし」を押して素通りしましょう。",
        "スマホを置き、自分の現実の暮らしにある心地よい事実を3つ確認します。"
      ],
      "esT": "Secuestro algorítmico alto — Pulsa \"No me interesa\" y vuelve al mundo real 10 min",
      "esD": "Los algoritmos premian envidia e ira porque retienen atención el doble de tiempo. Estás reaccionando a un modelo de negocio guionizado, no a promedios reales.",
      "esS": "\"Los clips de indignación y lujo están diseñados para monetizar mi atención, no para reflejar la realidad. Me niego a regalar mi ánimo.\"",
      "esL": [
        "Pulsa \"No me interesa\" o silencia ahora las 3 cuentas que más envidia o rabia te generan.",
        "No abras nunca comentarios en publicaciones rage-bait: ahí se duplica el cortisol.",
        "Mira tu habitación y nombra 3 cosas reales que hoy agradeces tener."
      ],
      "ptT": "Sequestro algorítmico forte — Toque em \"Não tenho interesse\" e volte ao real por 10 min",
      "ptD": "Algoritmos impulsionam inveja e revolta porque prendem atenção 2x mais tempo. Você reage a um modelo de negócio encenado, não à realidade.",
      "ptS": "\"Vídeos de ostentação e revolta são feitos para monetizar minha atenção, não para refletir a vida real. Recuso doar meu humor a métricas alheias.\"",
      "ptL": [
        "Toque em \"Não tenho interesse\" ou silencie agora as 3 contas que mais geram inveja ou raiva.",
        "Nunca abra comentários em posts rage-bait — é ali que o cortisol dobra.",
        "Olhe ao redor do seu ambiente real e cite 3 coisas boas que você tem hoje."
      ],
      "deT": "Algorithmus-Überlastung — 3-Min-Realitätsfilter starten & 5 Trigger-Accounts stummschalten",
      "deD": "Studien (Science Advances) zeigen: Algorithmen verstärken gezielt Neid und Empörung für mehr Verweildauer. Deine Laune ist das Geschäftsmodell.",
      "deS": "„Was ich sehe, ist kein echtes Leben, sondern ein 15-Sekunden-Skript für Klicks. Meine Ruhe gebe ich dafür nicht her.“",
      "deL": [
        "Entfolge oder mute sofort 5 Accounts, die heute Neid oder Wut ausgelöst haben.",
        "Nicht kommentieren oder diskutieren – sofort auf „Kein Interesse“ tippen.",
        "Schau vom Bildschirm hoch und benenne 3 echte, gute Dinge in deinem realen Leben."
      ],
      "frT": "Surcharge algorithmique — Activez le filtre réalité 3 min et mutez 5 comptes",
      "frD": "Les études (Science Advances) montrent que les algorithmes amplifient envie et colère pour capter votre temps. Votre humeur est le produit.",
      "frS": "« Je ne regarde pas une vraie vie, mais un script de 15 secondes fait pour les clics. Je garde ma paix pour moi. »",
      "frL": [
        "Mettez en sourdine ou désabonnez-vous de 5 comptes anxiogènes dès maintenant.",
        "Ne commentez jamais un rage-bait : touchez « Pas intéressé » et passez.",
        "Levez les yeux de l’écran et notez 3 réalités concrètes dont vous êtes reconnaissant."
      ]
    },
    "mid": {
      "enT": "Moderate Feed Friction — Curate Your Feed Like Your Diet",
      "enD": "Prune 5 noisy accounts and follow 5 calm craft/nature/learning creators to retrain your feed within 48 hours.",
      "enS": "\"What I scroll daily becomes my emotional weather—so I curate it ruthlessly.\"",
      "enL": [
        "Run a 2-minute unfollow sweep on accounts that leave you feeling \"less than\".",
        "Avoid opening social feeds when tired or hungry.",
        "Remember: nobody posts their debt, loneliness, or ordinary stress on a 15-second reel."
      ],
      "koT": "중간 수준 피드 피로 — 식단처럼 알고리즘 피드를 의식적으로 정화하세요",
      "koD": "자극 계정 5개를 끊고 차분한 취미·배움·자연 계정 5개를 구독하면 48시간 만에 피드 공기가 달라집니다.",
      "koS": "\"매일 소비하는 피드가 내 마음의 날씨가 된다. 그러니 과감히 걸러낸다.\"",
      "koL": [
        "볼 때마다 기분이 가라앉는 계정을 2분만 투자해 정리하세요.",
        "피곤하거나 배고플 땐 SNS 피드를 열지 마세요.",
        "15초 과시 영상 뒤에 숨은 빚·불안·평범함은 아무도 올리지 않는다는 사실을 기억하세요."
      ],
      "zhT": "轻度比较疲劳 — 重新训练推荐流，少看“晒结果”多看“学技能”",
      "zhD": "你能识破部分滤镜，但零星炫耀和争论仍在悄悄拉低日常幸福感。",
      "zhS": "“我只允许让我平静、开心或学到东西的内容留在我的信息流里。”",
      "zhL": [
        "把容易引发比较的社交 App 放到手机第二页。",
        "有意识地多点赞 5 条自然、科普或技能类内容洗刷算法。",
        "每天留出一段无社交媒体的安静散步或阅读时间。"
      ],
      "jaT": "中程度の比較疲れ — おすすめ欄を学び・癒やし系へ再学習させましょう",
      "jaD": "冷静に気づけていますが、断片的な自慢投稿が少しずつ気分を削っています。",
      "jaS": "「自分を穏やかにしてくれるか、学びがある情報だけをタイムラインに残す。」",
      "jaL": [
        "比較しやすいSNSアプリをホーム画面から外します。",
        "自然・学び・料理など心が落ち着く投稿を5ついいねして推薦を整えましょう。",
        "毎日少しだけSNSを見ない静かな時間を確保してください。"
      ],
      "esT": "Fricción moderada del feed — Depura tu feed como cuidas tu alimentación",
      "esD": "Quita 5 cuentas ruidosas y sigue 5 creadores tranquilos de oficio o naturaleza para reentrenar el feed en 48 horas.",
      "esS": "\"Lo que consumo a diario moldea mi clima emocional; por eso lo selecciono sin piedad.\"",
      "esL": [
        "Haz un barrido de 2 minutos dejando de seguir cuentas que te hacen sentir inferior.",
        "Evita abrir redes sociales cuando tengas hambre o cansancio.",
        "Recuerda: nadie publica sus deudas, soledad ni estrés común en un reel de 15 segundos."
      ],
      "ptT": "Atrito moderado no feed — Faça curadoria do feed como faz com sua dieta",
      "ptD": "Remova 5 contas barulhentas e siga 5 criadores calmos de natureza ou ofício para retreinar o feed em 48 horas.",
      "ptS": "\"O que eu rolo todo dia vira meu clima emocional — por isso escolho sem piedade.\"",
      "ptL": [
        "Faça uma limpa de 2 minutos deixando de seguir contas que te diminuem.",
        "Evite abrir redes quando estiver com fome ou cansaço.",
        "Lembre-se: ninguém posta dívidas, solidão ou estresse comum num reel de 15 segundos."
      ],
      "deT": "Moderate Vergleichsmüdigkeit — Trainiere deinen Feed neu auf Ruhe & Wissen",
      "deD": "Du durchschaust vieles, aber einzelne Flex-Clips ziehen dennoch still an deiner Stimmung.",
      "deS": "„In meinem Feed bleiben nur Inhalte, die mich ruhiger oder klüger machen.“",
      "deL": [
        "Verschiebe Vergleichs-Apps vom ersten Bildschirm.",
        "Like bewusst 5 ruhige Lern- oder Natur-Beiträge, um den Feed zu reinigen.",
        "Plane täglich eine kurze social-media-freie Pause ein."
      ],
      "frT": "Fatigue comparative modérée — Réentraînez votre fil vers le calme et l’utile",
      "frD": "Vous gardez du recul, mais quelques clips de vitrine grignotent votre sérénité.",
      "frS": "« Je ne garde dans mon fil que ce qui m’apaise ou m’apprend quelque chose. »",
      "frL": [
        "Déplacez les apps de comparaison hors de l’écran principal.",
        "Aimez volontairement 5 contenus calmes ou éducatifs pour purifier l’algorithme.",
        "Gardez un moment quotidien sans réseaux sociaux."
      ]
    },
    "high": {
      "enT": "Strong Algorithmic Immunity — Grounded in Your Own Lane",
      "enD": "You spot staged flex and rage-bait instantly and keep your emotional peace intact.",
      "enS": "\"Quiet real progress beats loud online performance every single time.\"",
      "enL": [
        "Keep comment sections closed on heated topics.",
        "Use social apps for creation or real friends, not passive comparison.",
        "Revisit your own 2027 goals quarterly."
      ],
      "koT": "높은 알고리즘 면역력 — 나만의 속도와 기준을 단단히 지키고 있습니다",
      "koD": "연출된 과시와 분노 낚시를 단번에 간파하고 내 페이스를 안정적으로 지키고 있습니다.",
      "koS": "\"요란한 온라인 연출보다 조용한 현실의 성장이 언제나 이긴다.\"",
      "koL": [
        "과열된 논쟁 글의 댓글창은 닫아 두는 습관을 유지하세요.",
        "SNS를 수동 비교가 아니라 기록·진짜 친구 소통 도구로만 쓰세요.",
        "분기마다 남이 아닌 \"어제의 나\"와만 비교해 보세요."
      ],
      "zhT": "高度算法免疫力 — 不为滤镜焦虑，不为引战买单",
      "zhD": "你能一眼看穿流量剧本，把真实精力留给现实生活与自我成长。",
      "zhS": "“真实踏实的人生，不需要在别人的 15 秒镜头里找存在感。”",
      "zhL": [
        "继续保持干净克制的关注列表。",
        "专注打磨自己的真实节奏与长期目标。",
        "把好心态传递给身边的真实朋友。"
      ],
      "jaT": "高いアルゴリズム耐性 — 演出や煽りに惑わされない確かな軸",
      "jaD": "SNSの裏側を冷静に見抜き、自分の現実の幸福に集中できています。",
      "jaS": "「自分の確かな暮らしは、誰かの15秒動画と比べる必要がない。」",
      "jaL": [
        "厳選された心地よいフォローリストを維持しましょう。",
        "自分自身のペースと目標に集中し続けてください。",
        "リアルな人との穏やかな時間を大切にしましょう。"
      ],
      "esT": "Inmunidad algorítmica sólida — Centrado en tu propio camino",
      "esD": "Detectas al instante el teatro de ostentación y el rage-bait, preservando intacta tu calma.",
      "esS": "\"El progreso real y silencioso vence siempre al espectáculo ruidoso en línea.\"",
      "esL": [
        "Mantén cerrados los comentarios en temas polarizantes.",
        "Usa las redes para crear o ver amigos reales, no para compararte.",
        "Revisa tus metas personales de 2027 cada trimestre."
      ],
      "ptT": "Imunidade algorítmica forte — Firme na sua própria jornada",
      "ptD": "Você identifica encenações e rage-bait na hora e mantém sua paz intacta.",
      "ptS": "\"Progresso real e silencioso vence qualquer performance barulhenta online.\"",
      "ptL": [
        "Deixe os comentários fechados em temas acalorados.",
        "Use redes para criar ou falar com amigos reais, não para comparação passiva.",
        "Revise suas metas de 2027 a cada trimestre."
      ],
      "deT": "Hohe Algorithmus-Immunität — Frei von Neid- & Wut-Ködern",
      "deD": "Du erkennst inszenierte Clips sofort und bleibst klar bei deinen eigenen Werten.",
      "deS": "„Mein echtes Leben braucht keinen Vergleich mit 15-Sekunden-Inszenierungen.“",
      "deL": [
        "Halte deine ruhige, kuratierte Abo-Liste bei.",
        "Bleibe bei deinen eigenen langfristigen Zielen.",
        "Pflege echte Gespräche abseits des Feeds."
      ],
      "frT": "Forte immunité algorithmique — Insensible aux pièges d’envie et de colère",
      "frD": "Vous repérez instantanément la mise en scène et restez centré sur votre vraie vie.",
      "frS": "« Ma vraie vie n’a rien à prouver face à une mise en scène de 15 secondes. »",
      "frL": [
        "Conservez votre sélection d’abonnements apaisante.",
        "Poursuivez vos propres objectifs à votre rythme.",
        "Savourez des liens authentiques hors ligne."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_flex_ragebait_v1";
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
      window.gtag('event', "flex_ragebait_detox_complete", { tool_slug: "social-flex-ragebait-envy-detox", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/social-flex-ragebait-envy-detox.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "social-flex-ragebait-envy-detox", filename: "dopabrain-social-flex-ragebait-envy-detox-card.png",
        badge: "ALGORITHMIC IMMUNITY • FLEX ENVY & RAGE-BAIT DETOX", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#f97316", accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();