/* Dating App Burnout, Swipe Fatigue & Rejection Recovery Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Dating App Burnout, Swipe Fatigue & Rejection Recovery Reset | DopaBrain",
    "metaDesc": "Numb from endless swiping, dry \"hey\" chats, and algorithm rejection loops? Diagnose choice-overload burnout and build a joyful 7-day dating-app reset locally.",
    "kicker": "MODERN DATING WELLBEING • SWIPE FATIGUE & APP BURNOUT RESET",
    "heroTitle": "Dating App Burnout, Swipe Fatigue & Rejection Recovery Reset",
    "heroLead": "Numb from endless swiping, dry \"hey\" chats, and algorithm rejection loops? Diagnose choice-overload burnout and build a joyful 7-day dating-app reset locally.",
    "chip1": "5 Burnout Loops",
    "chip2": "7-Day App Pause",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR DATING-APP FATIGUE SIGNALS (1 = FRESH, 5 = BURNED OUT)",
    "step1Title": "Has looking for connection turned into an exhausting, cynical second job?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One offline real-world place or hobby I genuinely enjoy showing up to (100% local):",
    "ctaBtn": "Audit My Swipe Fatigue & Get 7-Day Reset",
    "resultBadge": "STEP 2 • YOUR DATING-APP RECOVERY & ENERGY RESET",
    "noteTitle": "My Real-World Joy Anchor",
    "meterLabel": "Dating Energy & Warmth",
    "scriptTitle": "App-Pause Mantra (Quality Over Algorithmic Volume)",
    "stepsTitle": "3 Research-Backed Moves to Cure Swipe Fatigue",
    "stickyTitle": "Know what secure connection actually feels like for your type",
    "stickySub": "Free Attachment Style Test",
    "stickyBtn": "Attachment Style →",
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
    "title": "소개팅 앱 번아웃·스와이프 피로 & 거절감 7일 리셋 | DopaBrain",
    "metaDesc": "끝없는 스와이프와 스몰톡 피로·냉소주의를 진단하고 건강한 7일 앱 휴식·저자극 규칙을 설계합니다.",
    "kicker": "현대 연애 심리 · 소개팅 앱 번아웃·스와이프 피로 & 거절감 7일 리셋",
    "heroTitle": "소개팅 앱 번아웃·스와이프 피로 & 거절감 7일 리셋",
    "heroLead": "끝없는 스와이프와 스몰톡 피로·냉소주의를 진단하고 건강한 7일 앱 휴식·저자극 규칙을 설계합니다.",
    "chip1": "5가지 앱 번아웃",
    "chip2": "7일 휴식 설계",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 소개팅 앱 피로도와 번아웃 신호 점검 (1 = 여유, 5 = 완전 소진)",
    "step1Title": "인연을 찾는 시간이 설렘 대신 냉소적이고 지치는 야근처럼 느껴지고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 앱 대신 오프라인에서 즐겁게 에너지를 채울 취미·공간 1곳 (100% 로컬):",
    "ctaBtn": "앱 번아웃 진단 & 7일 리셋 보기",
    "resultBadge": "2단계 • 소개팅 앱 피로 회복 & 에너지 리셋 플랜",
    "noteTitle": "나의 오프라인 에너지 공간",
    "meterLabel": "연애 에너지·여유 지수",
    "scriptTitle": "알고리즘 피로에서 벗어나는 1문장 기준",
    "stepsTitle": "스와이프 피로와 냉소를 씻어내는 3단계 전략",
    "stickyTitle": "지치는 스와이프 대신 내 애착유형에 맞는 건강한 연애 패턴을 알아볼까요?",
    "stickySub": "무료 애착유형 테스트 바로가기",
    "stickyBtn": "애착유형 테스트 →",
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
    "title": "交友软件倦怠、划屏疲劳与拒绝感 7 天重置 | DopaBrain",
    "heroTitle": "交友软件倦怠、划屏疲劳与拒绝感 7 天重置",
    "heroLead": "无休止划屏和尬聊让你麻木疲惫？本地评估选择过载倦怠并制定 7 天恢复计划。",
    "metaDesc": "无休止划屏和尬聊让你麻木疲惫？本地评估选择过载倦怠并制定 7 天恢复计划。"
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
    "title": "マッチングアプリ疲れ・スワイプ疲労7日間リセット診断 | DopaBrain",
    "heroTitle": "マッチングアプリ疲れ・スワイプ疲労7日間リセット診断",
    "heroLead": "終わらないスワイプと定型文メッセージの消耗を整理し、7日間の休息と健全ルールを設計します。",
    "metaDesc": "終わらないスワイプと定型文メッセージの消耗を整理し、7日間の休息と健全ルールを設計します。"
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
    "title": "Reset de Agotamiento por Apps de Citas y Fatiga de Swipe | DopaBrain",
    "heroTitle": "Reset de Agotamiento por Apps de Citas y Fatiga de Swipe",
    "heroLead": "Diagnostica la sobrecarga de opciones y crea una pausa saludable de 7 días localmente.",
    "metaDesc": "Diagnostica la sobrecarga de opciones y crea una pausa saludable de 7 días localmente."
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
    "title": "Reset de Burnout de Apps de Namoro e Fadiga de Swipe | DopaBrain",
    "heroTitle": "Reset de Burnout de Apps de Namoro e Fadiga de Swipe",
    "heroLead": "Recupere a leveza após excesso de matches rasos com um plano local de 7 dias.",
    "metaDesc": "Recupere a leveza após excesso de matches rasos com um plano local de 7 dias."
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
    "title": "Dating-App-Burnout & Swipe-Müdigkeit 7-Tage-Reset | DopaBrain",
    "heroTitle": "Dating-App-Burnout & Swipe-Müdigkeit 7-Tage-Reset",
    "heroLead": "Erkenne Auswahl-Überforderung und starte eine entspannte 7-Tage-App-Pause im Browser.",
    "metaDesc": "Erkenne Auswahl-Überforderung und starte eine entspannte 7-Tage-App-Pause im Browser."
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
    "title": "Reset Burn-out des Apps de Rencontre & Fatigue du Swipe | DopaBrain",
    "heroTitle": "Reset Burn-out des Apps de Rencontre & Fatigue du Swipe",
    "heroLead": "Identifiez la surcharge de choix et planifiez une pause apaisante de 7 jours en local.",
    "metaDesc": "Identifiez la surcharge de choix et planifiez une pause apaisante de 7 jours en local."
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
    "title": "Сброс выгорания от дейтинг-приложений за 7 дней | DopaBrain",
    "heroTitle": "Сброс выгорания от дейтинг-приложений за 7 дней",
    "heroLead": "Оцените усталость от свайпов и соберите спокойный план перезагрузки локально.",
    "metaDesc": "Оцените усталость от свайпов и соберите спокойный план перезагрузки локально."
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
    "title": "डेटिंग ऐप बर्नआउट और स्वाइप थकान 7-दिन रीसेट | DopaBrain",
    "heroTitle": "डेटिंग ऐप बर्नआउट और स्वाइप थकान 7-दिन रीसेट",
    "heroLead": "लगातार स्वाइपिंग और चैट थकान से बाहर निकलने का 7-दिन का लोकल प्लान बनाएं।",
    "metaDesc": "लगातार स्वाइपिंग और चैट थकान से बाहर निकलने का 7-दिन का लोकल प्लान बनाएं।"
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
    "title": "Reset Burnout Aplikasi Kencan & Lelah Swipe 7 Hari | DopaBrain",
    "heroTitle": "Reset Burnout Aplikasi Kencan & Lelah Swipe 7 Hari",
    "heroLead": "Atasi kelelahan swipe dan obrolan hambar dengan rencana jeda 7 hari secara lokal.",
    "metaDesc": "Atasi kelelahan swipe dan obrolan hambar dengan rencana jeda 7 hari secara lokal."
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
    "title": "Flört Uygulaması Tükenmişliği & Swipe Yorgunluğu 7 Günlük Reset | DopaBrain",
    "heroTitle": "Flört Uygulaması Tükenmişliği & Swipe Yorgunluğu 7 Günlük Reset",
    "heroLead": "Seçenek yorgunluğunu analiz edin ve 7 günlük sağlıklı mola planı oluşturun.",
    "metaDesc": "Seçenek yorgunluğunu analiz edin ve 7 günlük sağlıklı mola planı oluşturun."
  }
};
  var AXES = [
    {
      "id": "choice_overload",
      "en": "Paradox of Choice Numbness — Treating real humans like interchangeable shopping profiles",
      "ko": "선택 과부하 마비 — 수백 명의 프로필을 넘기며 사람을 쇼핑몰 상품처럼 느끼게 됨",
      "zh": "选择过载麻木 — 像逛电商目录一样机械左滑右滑真实的人",
      "ja": "選択過多の麻痺 — 人のプロフィールを通販商品のように機械的に流している",
      "es": "Anestesia por exceso de opciones — Tratar personas reales como perfiles intercambiables",
      "pt": "Anestesia por excesso de escolha — Tratar pessoas reais como perfis descartáveis",
      "de": "Auswahl-Überforderung — Echte Menschen wie Shopping-Artikel wegwischen",
      "fr": "Surcharge de choix — Faire défiler des humains comme un catalogue en ligne"
    },
    {
      "id": "validation_swipe",
      "en": "Boredom / Ego Swiping — Opening apps at night just for a match dopamine ping, not a real date",
      "ko": "심심풀이·자존감 스와이프 — 실제 만남보다 매칭 알림 도파민을 확인하려고 밤에 앱을 켬",
      "zh": "无聊/求赞滑屏 — 深夜打开只为配对多巴胺提示，并没打算真见面",
      "ja": "暇つぶしスワイプ — 会う気よりマッチ通知の承認刺激を求めて開く",
      "es": "Deslizar por aburrimiento o ego — Abrir apps de noche solo por un match, no por una cita real",
      "pt": "Deslizar por tédio ou ego — Abrir apps à noite só pelo estímulo do match, não por um encontro real",
      "de": "Langeweile-Swipen — Nachts nur für den Match-Kick wischen ohne Date-Lust",
      "fr": "Swipe validation — Ouvrir l’app le soir juste pour un match, sans envie de date"
    },
    {
      "id": "smalltalk_dread",
      "en": "Small-Talk Exhaustion — Dreading repeating the same \"How was your weekend?\" script 12 times",
      "ko": "스몰톡 탈진 — 매번 똑같은 자기소개와 \"주말 잘 보내셨어요?\"를 반복하는 게 너무 지겨움",
      "zh": "寒暄聊天气竭 — 一想到又要重复第 12 遍“周末干嘛了”就头皮发麻",
      "ja": "スモールトーク疲労 — 同じ自己紹介と週末トークの繰り返しにうんざり",
      "es": "Agotamiento de charla trivial — Temer repetir \"¿qué tal tu fin de semana?\" 12 veces seguidas",
      "pt": "Exaustão de papo furado — Desanimar só de repetir \"como foi seu fim de semana?\" 12 vezes",
      "de": "Smalltalk-Erschöpfung — Keine Kraft mehr für die zwölfte „Wie war dein Wochenende?“-Runde",
      "fr": "Épuisement du small talk — Ras-le-bol de répéter la même présentation 12 fois"
    },
    {
      "id": "cynicism_creep",
      "en": "Rising Cynicism — Assuming every new match will flake or disappoint before meeting",
      "ko": "냉소주의 상승 — 만나기도 전에 \"어차피 또 흐지부지되겠지\"라고 미리 방어벽을 침",
      "zh": "冷漠防备上升 — 还没见面就默认对方肯定会放鸽子或敷衍",
      "ja": "冷笑主義の上昇 — 会う前から「どうせまた自然消滅する」と構えてしまう",
      "es": "Cinismo creciente — Asumir que cada nuevo match cancelará o decepcionará antes de verse",
      "pt": "Cinismo crescente — Assumir que todo novo match vai sumir ou decepcionar antes mesmo do café",
      "de": "Wachsender Zynismus — Schon vor dem Treffen Enttäuschung erwarten",
      "fr": "Cynisme grandissant — Supposer d’avance que chaque match va décevoir"
    },
    {
      "id": "algorithm_worth",
      "en": "Algorithm Self-Esteem — Letting match counts dictate how attractive or worthy you feel",
      "ko": "알고리즘 자존감 — 매칭 수와 좋아요 개수로 나의 매력을 무의식중에 평가함",
      "zh": "算法绑架自尊 — 用匹配数量和点赞数暗自给自己的魅力打分",
      "ja": "アルゴリズム自尊心 — マッチ数やいいね数で自分の価値を測ってしまう",
      "es": "Autoestima según el algoritmo — Dejar que la cantidad de matches dicte cuánto vales",
      "pt": "Autoestima no algoritmo — Deixar o número de matches ditar o quanto você se sente atraente",
      "de": "Algorithmus-Selbstwert — Match-Zahlen bestimmen dein Attraktivitätsgefühl",
      "fr": "Estime algorithmique — Laisser le nombre de matchs définir votre valeur"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Full Dating-App Burnout — Snooze All Profiles for 7 Full Days",
      "enD": "Barry Schwartz’s Paradox of Choice research shows endless options slash satisfaction and raise cynicism. A 7-day snooze resets your warmth so you don’t miss a great person while exhausted.",
      "enS": "\"Taking 7 days off the apps is not giving up on love—it is protecting my warmth for someone real.\"",
      "enL": [
        "Turn on Pause/Snooze mode on every dating app for 7 days starting tonight.",
        "Spend zero minutes swiping in bed—reclaim 30 minutes of sleep.",
        "Show up to 1 real-life social hobby or friend hangout this week with zero romantic pressure."
      ],
      "koT": "완전한 소개팅 앱 번아웃 — 지금 7일간 프로필을 숨기고 완전히 쉬세요",
      "koD": "배리 슈워츠의 선택의 역설 연구처럼 끝없는 선택지는 만족도를 낮추고 냉소만 키웁니다. 지친 상태에선 좋은 사람을 만나도 알아보지 못합니다. 7일 완전 휴식으로 감각부터 되살리세요.",
      "koS": "\"7일간 앱을 쉬는 건 연애 포기가 아니라, 진짜 좋은 사람을 알아볼 수 있는 내 따뜻함을 회복하는 시간이다.\"",
      "koL": [
        "오늘 밤 모든 소개팅 앱을 7일간 휴면(숨김) 모드로 전환하세요.",
        "침대에서 스와이프하던 30분을 온전히 숙면과 휴식으로 돌려주세요.",
        "이번 주 연애 목적 없이 순수하게 즐거운 오프라인 취미나 친구 모임에 1번 나가세요."
      ],
      "zhT": "重度交友软件倦怠 — 立刻把所有资料静默暂停 7 天",
      "zhD": "巴里·施瓦茨的“选择悖论”证明：无限选项反而拉低满意度并催生冷漠。精疲力竭时遇到对的人也会错过——7 天完全暂停能快速恢复温度。",
      "zhS": "“暂停 7 天不是放弃爱情，而是把我的热情与温柔留给真正值得的人。”",
      "zhL": [
        "今晚把所有交友 App 切换为暂停/隐藏模式满 7 天。",
        "把床上刷软件的 30 分钟全部还给睡眠。",
        "本周去参加 1 次纯粹好玩的线下兴趣活动或朋友聚会，零相亲压力。"
      ],
      "jaT": "完全なアプリ疲れ — 7日間すべてのプロフィールを休止（非表示）にしましょう",
      "jaD": "バリー・シュワルツの「選択のパラドックス」の通り、無限の選択肢は満足度を下げ冷笑を生みます。まず7日間の休息で温かさを回復しましょう。",
      "jaS": "「7日間アプリを休むのは諦めではなく、素敵な人を見抜く感性を守る時間。」",
      "jaL": [
        "今夜すべてのマッチングアプリを7日間休止・非表示モードにします。",
        "ベッドでスワイプしていた30分をそのまま睡眠へ戻しましょう。",
        "今週は恋愛目的ゼロで純粋に楽しい趣味や友人の集まりに1回参加します。"
      ],
      "esT": "Agotamiento total de apps — Pausa todos los perfiles 7 días completos",
      "esD": "Barry Schwartz demostró en La paradoja de la elección que demasiadas opciones reducen la satisfacción y aumentan el cinismo. Una pausa de 7 días recupera tu calidez.",
      "esS": "\"Tomar 7 días fuera de las apps no es rendirme con el amor; es proteger mi calidez para alguien real.\"",
      "esL": [
        "Activa el modo Pausa en todas tus apps de citas por 7 días desde esta noche.",
        "Cero minutos deslizando en la cama; recupera 30 minutos de sueño.",
        "Ve a 1 actividad social o salida con amistades esta semana sin presión romántica."
      ],
      "ptT": "Esgotamento total de apps — Pause todos os perfis por 7 dias completos",
      "ptD": "O Paradoxo da Escolha de Barry Schwartz mostra que opções infinitas reduzem a satisfação e elevam o cinismo. Pausar por 7 dias restaura seu calor humano.",
      "ptS": "\"Tirar 7 dias de folga dos apps não é desistir do amor — é proteger meu afeto para alguém real.\"",
      "ptL": [
        "Ative o modo Pausa em todos os apps de namoro por 7 dias a partir de hoje.",
        "Zero minutos deslizando na cama — recupere 30 minutos de sono.",
        "Participe de 1 hobby presencial ou encontro com amigos nesta semana sem pressão."
      ],
      "deT": "Voller Dating-App-Burnout — Alle Profile für 7 volle Tage pausieren",
      "deD": "Das Paradoxon der Wahl (Barry Schwartz) zeigt: Endlose Optionen senken Zufriedenheit und fördern Zynismus. 7 Tage Pause stellen deine echte Wärme wieder her.",
      "deS": "„7 Tage App-Pause sind kein Aufgeben – sie schützen meine Wärme für jemand Echtes.“",
      "deL": [
        "Aktiviere heute Abend bei allen Dating-Apps den Pause-/Snooze-Modus für 7 Tage.",
        "Schenke dir die 30 Minuten Bett-Swipen als echten Schlaf zurück.",
        "Besuche diese Woche 1 entspanntes Offline-Hobby oder Freundetreffen ohne Dating-Druck."
      ],
      "frT": "Burn-out complet des apps — Mettez tous les profils en pause 7 jours",
      "frD": "Le paradoxe du choix (Barry Schwartz) montre que l’abondance infinie nourrit le cynisme. 7 jours de pause restaurent votre vraie curiosité.",
      "frS": "« Faire une pause de 7 jours n’est pas renoncer à l’amour, c’est préserver ma chaleur pour une vraie rencontre. »",
      "frL": [
        "Activez le mode Pause sur chaque app de rencontre pour 7 jours dès ce soir.",
        "Récupérez ces 30 minutes de swipe au lit pour vraiment dormir.",
        "Faites 1 sortie ou activité hors ligne cette semaine sans aucune pression romantique."
      ]
    },
    "mid": {
      "enT": "Rising Swipe Fatigue — Switch to the \"2 Active Chats Max\" Rule",
      "enD": "Juggling 8 lukewarm chats burns out your curiosity. Capping active conversations makes dating feel human again.",
      "enS": "\"Two real conversations beat twenty half-hearted matches.\"",
      "enL": [
        "Limit swiping to one 10-minute window on Sunday/Wednesday only.",
        "Cap active chats at 2 people at a time.",
        "Suggest a casual 45-minute coffee within 5 days to avoid endless pen-pal fatigue."
      ],
      "koT": "스와이프 피로 누적 — \"동시 대화 최대 2명\" 저자극 원칙으로 바꾸세요",
      "koD": "미지근한 대화 8개를 동시에 굴리면 호기심이 고갈됩니다. 동시 대화를 2명으로 제한하면 대화가 다시 사람답고 즐거워집니다.",
      "koS": "\"스무 명의 미지근한 매칭보다 두 사람과의 진솔한 대화가 훨씬 값지다.\"",
      "koL": [
        "앱 접속을 주 2회(수·일) 10분으로만 제한하세요.",
        "동시에 이어가는 대화는 최대 2명으로 상한을 두세요.",
        "끝없는 카톡 피로를 막기 위해 대화 5일 이내에 가벼운 45분 커피 만남을 제안해 보세요."
      ],
      "zhT": "划屏疲劳累积 — 切换到“最多同时聊 2 人”低耗能法则",
      "zhD": "同时应付 8 段半温不火的对话只会掏空好奇心，设上限立刻让交流回归人情味。",
      "zhS": "“两段真诚有趣的对话，胜过二十个走过场的匹配。”",
      "zhL": [
        "每周只固定两次（如周三、周日）各滑 10 分钟。",
        "同时保持活跃聊天不超过 2 人。",
        "聊得来就在 5 天内约一杯轻松的 45 分钟咖啡，告别无休止网聊。"
      ],
      "jaT": "スワイプ疲労蓄積 — 「同時チャット最大2人」の低消耗ルールへ切替えましょう",
      "jaD": "中途半端な8人とのやり取りは好奇心を枯らします。上限を2人にするだけで会話が人間らしく戻ります。",
      "jaS": "「20人の薄いマッチより、2人との誠実な会話の方がずっと豊か。」",
      "jaL": [
        "アプリを開くのは週2回（水・日）各10分だけに限定します。",
        "同時に続けるメッセージは最大2人までに絞りましょう。",
        "5日以内に軽い45分のお茶を提案して無限メッセージ疲れを防ぎます。"
      ],
      "esT": "Fatiga creciente de swipe — Cambia a la regla de \"Máximo 2 chats activos\"",
      "esD": "Llevar 8 chats tibios quema la curiosidad. Limitar conversaciones devuelve lo humano a las citas.",
      "esS": "\"Dos charlas reales valen más que veinte matches a medias.\"",
      "esL": [
        "Limita deslizar a una ventana de 10 minutos solo domingos y miércoles.",
        "Mantén máximo 2 conversaciones activas a la vez.",
        "Propón un café breve de 45 minutos en 5 días para evitar chats interminables."
      ],
      "ptT": "Fadiga crescente de swipe — Mude para a regra \"Máximo 2 conversas ativas\"",
      "ptD": "Manter 8 conversas mornas queima sua curiosidade. Limitar chats ativos torna os encontros humanos de novo.",
      "ptS": "\"Duas conversas reais vencem vinte matches mornos.\"",
      "ptL": [
        "Limite o swipe a uma janela de 10 minutos apenas domingo e quarta.",
        "Limite a no máximo 2 conversas ativas por vez.",
        "Sugira um café leve de 45 minutos em até 5 dias para evitar papo infinito."
      ],
      "deT": "Steigende Swipe-Müdigkeit — Wechsel zur „Maximal 2 aktive Chats“-Regel",
      "deD": "8 lauwarme Chats gleichzeitig rauben Neugier. Ein Limit von 2 Gesprächen macht Dating wieder menschlich.",
      "deS": "„Zwei echte Gespräche schlagen zwanzig halbherzige Matches.“",
      "deL": [
        "Begrenze Swipen auf 2 feste 10-Minuten-Fenster pro Woche.",
        "Halte maximal 2 aktive Chats gleichzeitig.",
        "Schlage innerhalb von 5 Tagen einen lockeren 45-Min-Kaffee vor."
      ],
      "frT": "Fatigue du swipe — Passez à la règle « 2 discussions actives max »",
      "frD": "Jongler avec 8 conversations tièdes épuise votre curiosité. Limiter à 2 redonne du sens aux échanges.",
      "frS": "« Deux vraies conversations valent mieux que vingt matchs sans suite. »",
      "frL": [
        "Limitez le swipe à deux créneaux de 10 minutes par semaine.",
        "Ne gardez que 2 discussions actives à la fois.",
        "Proposez un café simple de 45 min sous 5 jours pour éviter les échanges sans fin."
      ]
    },
    "high": {
      "enT": "Healthy, Grounded Pacing — Curious Without Being Drained",
      "enD": "You treat apps as one small side door while keeping a rich, fulfilling life outside your phone.",
      "enS": "\"My life is already full; I am simply open to someone who adds warmth.\"",
      "enL": [
        "Keep notifications off so you check only on your own terms.",
        "Protect your non-dating weekends and hobbies.",
        "Trust early green flags like consistency and ease."
      ],
      "koT": "건강하고 여유로운 페이스 — 지치지 않는 호기심 유지",
      "koD": "앱을 내 삶의 전부가 아닌 작은 창구 하나로만 두면서 오프라인 삶을 풍성하게 지키고 있습니다.",
      "koS": "\"내 일상은 이미 충분히 즐겁고, 여기에 따뜻함을 더해 줄 사람을 편하게 기다린다.\"",
      "koL": [
        "알림을 꺼 두고 내가 여유로울 때만 확인하는 습관을 유지하세요.",
        "주말의 절반은 온전히 나만의 취미와 휴식으로 남겨 두세요.",
        "편안함과 일관성 같은 초반 그린 플래그를 신뢰하세요."
      ],
      "zhT": "松弛健康的交友节奏 — 保持好奇但不内耗",
      "zhD": "你把软件当成一扇小门，同时牢牢拥有丰盈快乐的现实生活。",
      "zhS": "“我的生活本身已经很精彩，只是敞开门欢迎能增添温暖的人。”",
      "zhL": [
        "继续关闭软件推送，按自己的节奏查看。",
        "保护好属于朋友与爱好的周末时光。",
        "优先看重轻松感与行为一致性等早期绿旗。"
      ],
      "jaT": "健全で余裕あるペース — 疲れずに好奇心を保てています",
      "jaD": "アプリを生活の一部に留め、オフラインの充実をしっかり守れています。",
      "jaS": "「自分の毎日はすでに満たされていて、そこに温かさを足してくれる人を気楽に待つ。」",
      "jaL": [
        "通知オフのまま自分のタイミングで開く習慣を続けましょう。",
        "週末の半分は趣味や休養にしっかり残してください。",
        "安心感や一貫性などの初期グリーンフラッグを大切にしましょう。"
      ],
      "esT": "Ritmo sano y con los pies en la tierra — Curioso sin agotarte",
      "esD": "Usas las apps como una pequeña puerta lateral mientras conservas una vida plena fuera del móvil.",
      "esS": "\"Mi vida ya está llena; solo estoy abierto a quien sume calidez.\"",
      "esL": [
        "Mantén las notificaciones apagadas para entrar solo cuando tú elijas.",
        "Protege tus fines de semana y pasatiempos propios.",
        "Confía en señales verdes tempranas como constancia y naturalidad."
      ],
      "ptT": "Ritmo saudável e equilibrado — Curiosidade sem exaustão",
      "ptD": "Você trata os apps como uma portinha lateral enquanto cultiva uma vida rica fora do celular.",
      "ptS": "\"Minha vida já é plena; apenas estou aberto a quem soma afeto.\"",
      "ptL": [
        "Mantenha notificações desligadas para entrar só nos seus termos.",
        "Proteja seus fins de semana e hobbies fora dos encontros.",
        "Confie em sinais positivos iniciais como constância e leveza."
      ],
      "deT": "Gesundes Tempo — Neugierig ohne auszubrennen",
      "deD": "Du nutzt Apps als kleine Option neben einem erfüllten echten Leben.",
      "deS": "„Mein Leben ist bereits reich – ich bin einfach offen für echte Wärme.“",
      "deL": [
        "Lass Benachrichtigungen aus und schau nur nach eigener Lust rein.",
        "Schütze deine dating-freien Hobbys und Wochenenden.",
        "Achte früh auf Verlässlichkeit und Leichtigkeit."
      ],
      "frT": "Rythme sain et posé — Curieux sans vous épuiser",
      "frD": "Vous gardez les apps à leur juste place tout en vivant un quotidien épanoui.",
      "frS": "« Ma vie est déjà riche ; je suis simplement ouvert à quelqu’un qui y ajoute de la chaleur. »",
      "frL": [
        "Gardez les notifications coupées pour consulter à votre rythme.",
        "Préservez vos week-ends et loisirs personnels.",
        "Fiez-vous aux drapeaux verts de constance et de simplicité."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_swipe_fatigue_v1";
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
      window.gtag('event', "swipe_fatigue_reset_complete", { tool_slug: "dating-app-burnout-swipe-fatigue-reset", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/dating-app-burnout-swipe-fatigue-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "dating-app-burnout-swipe-fatigue-reset", filename: "dopabrain-dating-app-burnout-swipe-fatigue-reset-card.png",
        badge: "MODERN DATING WELLBEING • SWIPE FATIGUE & APP BURNOUT RESET", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#f43f5e", accent2: "#ec4899"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();