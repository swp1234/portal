/* 1 AM Impulse Shopping & Buy-Now-Pay-Later 24-Hour Cart Cooler
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "1 AM Impulse Shopping & Buy-Now-Pay-Later 24-Hour Cart Cooler | DopaBrain",
    "metaDesc": "Thumb hovering over \"1-Click Buy\" or BNPL installments at midnight? Separate genuine need from tired dopamine-hunting and park the item in a 24-hour local wish-list cooler.",
    "kicker": "BEHAVIORAL SPENDING PSYCHOLOGY • 1 AM IMPULSE CART COOLER",
    "heroTitle": "1 AM Impulse Shopping & Buy-Now-Pay-Later 24-Hour Cart Cooler",
    "heroLead": "Thumb hovering over \"1-Click Buy\" or BNPL installments at midnight? Separate genuine need from tired dopamine-hunting and park the item in a 24-hour local wish-list cooler.",
    "chip1": "5 Checkout Traps",
    "chip2": "24-Hour Cooler",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHAT IS REALLY DRIVING THIS CHECKOUT CLICK (1 = PLANNED NEED, 5 = DOPAMINE URGE)",
    "step1Title": "Are you buying a real solution—or soothing a tired, stressed midnight brain?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Item name & price to park in your 24-hour cooler instead of buying tonight (100% local):",
    "ctaBtn": "Cool My Cart & Get 24-Hour Verdict",
    "resultBadge": "STEP 2 • YOUR 24-HOUR IMPULSE-SPENDING COOLER",
    "noteTitle": "Parked in 24-Hour Cooler (Not Bought Tonight)",
    "meterLabel": "Purchase Clarity Index",
    "scriptTitle": "The 24-Hour Rule Script (Beat Fake Urgency Timers)",
    "stepsTitle": "3 Behavioral Tricks That Cut Impulse Spending by 70%",
    "stickyTitle": "Is daily stress secretly fueling your late-night cart clicks?",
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
    "title": "새벽 1시 충동쇼핑·할부 결제 24시간 장바구니 냉각기 | DopaBrain",
    "metaDesc": "밤늦은 원클릭·할부 결제 충동을 도파민 착시에서 분리하고 24시간 냉각 리스트에 안전하게 보류합니다.",
    "kicker": "소비 행동심리 · 새벽 1시 충동쇼핑·할부 결제 24시간 장바구니 냉각기",
    "heroTitle": "새벽 1시 충동쇼핑·할부 결제 24시간 장바구니 냉각기",
    "heroLead": "밤늦은 원클릭·할부 결제 충동을 도파민 착시에서 분리하고 24시간 냉각 리스트에 안전하게 보류합니다.",
    "chip1": "5가지 결제 함정",
    "chip2": "24시간 냉각 룰",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 지금 결제 버튼을 누르려는 진짜 이유 점검 (1 = 계획된 필요, 5 = 충동/스트레스)",
    "step1Title": "지금 정말 필요한 물건을 사는 걸까요, 지친 밤 뇌를 위로하는 도파민 결제일까요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 밤 결제 대신 24시간 냉각 보관할 품목과 가격 (100% 로컬):",
    "ctaBtn": "장바구니 24시간 냉각 진단 보기",
    "resultBadge": "2단계 • 24시간 충동쇼핑 냉각 프로토콜",
    "noteTitle": "24시간 냉각 보관 품목",
    "meterLabel": "소비 명료도 지수",
    "scriptTitle": "가짜 마감 타이머를 이기는 24시간 냉각 1문장",
    "stepsTitle": "충동결제를 즉각 줄여 주는 3가지 행동경제학 습관",
    "stickyTitle": "낮 동안 쌓인 스트레스가 새벽 충동결제로 이어지고 있나요?",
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
    "title": "凌晨1点冲动购物与分期下单 24 小时冷静箱 | DopaBrain",
    "heroTitle": "凌晨1点冲动购物与分期下单 24 小时冷静箱",
    "heroLead": "深夜手滑想点“一键购买”或先享后付？拆解即时多巴胺陷阱，把商品本地暂存 24 小时再决定。",
    "metaDesc": "深夜手滑想点“一键购买”或先享后付？拆解即时多巴胺陷阱，把商品本地暂存 24 小时再决定。"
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
    "title": "深夜1時の衝動買い・後払い24時間カート冷却ツール | DopaBrain",
    "heroTitle": "深夜1時の衝動買い・後払い24時間カート冷却ツール",
    "heroLead": "真夜中のワンクリック購入衝動を冷静に見極め、24時間ローカル保留リストで無駄遣いを防ぎます。",
    "metaDesc": "真夜中のワンクリック購入衝動を冷静に見極め、24時間ローカル保留リストで無駄遣いを防ぎます。"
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
    "title": "Enfriador de 24 Horas para Compras Impulsivas a la 1 AM | DopaBrain",
    "heroTitle": "Enfriador de 24 Horas para Compras Impulsivas a la 1 AM",
    "heroLead": "Detén el clic compulsivo de medianoche y aparca el producto 24 horas en tu navegador local.",
    "metaDesc": "Detén el clic compulsivo de medianoche y aparca el producto 24 horas en tu navegador local."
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
    "title": "Resfriador de 24h para Compras por Impulso à 1h da Manhã | DopaBrain",
    "heroTitle": "Resfriador de 24h para Compras por Impulso à 1h da Manhã",
    "heroLead": "Separe necessidade real de dopamina noturna e deixe o carrinho descansar 24h localmente.",
    "metaDesc": "Separe necessidade real de dopamina noturna e deixe o carrinho descansar 24h localmente."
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
    "title": "24-Stunden-Warenkorb-Kühler gegen 1-Uhr-Impulskäufe | DopaBrain",
    "heroTitle": "24-Stunden-Warenkorb-Kühler gegen 1-Uhr-Impulskäufe",
    "heroLead": "Stoppe nächtliche 1-Klick-Käufe & Ratenzahlungs-Fallen mit dem lokalen 24h-Abkühltest.",
    "metaDesc": "Stoppe nächtliche 1-Klick-Käufe & Ratenzahlungs-Fallen mit dem lokalen 24h-Abkühltest."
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
    "title": "Refroidisseur de Panier 24h Anti-Achats Impulsifs à 1h | DopaBrain",
    "heroTitle": "Refroidisseur de Panier 24h Anti-Achats Impulsifs à 1h",
    "heroLead": "Distinguez vrai besoin et dopamine nocturne avant de cliquer sur Acheter en 1 clic.",
    "metaDesc": "Distinguez vrai besoin et dopamine nocturne avant de cliquer sur Acheter en 1 clic."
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
    "title": "24-часовой охладитель ночных импульсивных покупок | DopaBrain",
    "heroTitle": "24-часовой охладитель ночных импульсивных покупок",
    "heroLead": "Отложите спонтанный заказ в час ночи на 24 часа и проверьте реальную потребность локально.",
    "metaDesc": "Отложите спонтанный заказ в час ночи на 24 часа и проверьте реальную потребность локально."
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
    "title": "रात 1 बजे इम्पल्स शॉपिंग 24-घंटे कार्ट कूलर | DopaBrain",
    "heroTitle": "रात 1 बजे इम्पल्स शॉपिंग 24-घंटे कार्ट कूलर",
    "heroLead": "आधी रात के 1-क्लिक शॉपिंग आवेग को रोकें और 24 घंटे का कूलिंग टेस्ट लोकल चलाएं।",
    "metaDesc": "आधी रात के 1-क्लिक शॉपिंग आवेग को रोकें और 24 घंटे का कूलिंग टेस्ट लोकल चलाएं।"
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
    "title": "Pendingin Keranjang 24 Jam Anti Belanja Impulsif Jam 1 Pagi | DopaBrain",
    "heroTitle": "Pendingin Keranjang 24 Jam Anti Belanja Impulsif Jam 1 Pagi",
    "heroLead": "Pisahkan kebutuhan nyata dari dopamin tengah malam sebelum klik beli atau paylater.",
    "metaDesc": "Pisahkan kebutuhan nyata dari dopamin tengah malam sebelum klik beli atau paylater."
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
    "title": "Gece 1 İmpulsif Alışveriş 24 Saat Sepet Soğutucu | DopaBrain",
    "heroTitle": "Gece 1 İmpulsif Alışveriş 24 Saat Sepet Soğutucu",
    "heroLead": "Gece yarısı tek tık alışveriş dürtüsünü 24 saatlik yerel soğutma kuralıyla durdurun.",
    "metaDesc": "Gece yarısı tek tık alışveriş dürtüsünü 24 saatlik yerel soğutma kuralıyla durdurun."
  }
};
  var AXES = [
    {
      "id": "midnight_fatigue",
      "en": "Post-10 PM Decision Fatigue — Shopping from bed when self-control is drained",
      "ko": "심야 판단력 고갈 — 밤 10시 이후 침대에 누워 피곤한 상태로 쇼핑 앱을 켬",
      "zh": "晚 10 点后决策疲劳 — 躺在床上昏昏欲睡时刷购物 App",
      "ja": "22時以降の判断疲れ — ベッドの中で疲れたまま通販アプリを開いている",
      "es": "Fatiga decisional tras las 22:00 — Comprar desde la cama con el autocontrol agotado",
      "pt": "Fadiga decisória pós-22h — Comprar da cama com o autocontrole esgotado",
      "de": "Entscheidungsmüdigkeit nach 22 Uhr — Müde im Bett online shoppen",
      "fr": "Fatigue après 22h — Faire du shopping en ligne au lit, épuisé"
    },
    {
      "id": "stress_soothing",
      "en": "Emotional Retail Therapy — Buying to reward a rough day or distract from loneliness/stress",
      "ko": "감정 보상 결제 — 힘든 하루를 위로하거나 지루함·불안을 달래려 장바구니를 채움",
      "zh": "情绪补偿式消费 — 想靠买东西安抚白天的委屈、孤单或压力",
      "ja": "感情の穴埋め買い — ストレスや寂しさを買い物で紛らわせたい",
      "es": "Terapia de compras emocional — Comprar para premiar un mal día o distraerte del estrés",
      "pt": "Compras emocionais — Comprar para recompensar um dia difícil ou distrair da solidão/estresse",
      "de": "Emotionales Frust-Shopping — Kaufen, um Stress oder Müdigkeit zu betäuben",
      "fr": "Shopping émotionnel — Acheter pour apaiser une journée stressante ou solitaire"
    },
    {
      "id": "fake_scarcity",
      "en": "Countdown / \"Only 2 Left\" Panic — Feeling rushed by flash sales, live commerce, or coupons",
      "ko": "타임세일·마감 압박 — \"오늘만 특가\", \"품절 임박\" 문구에 쫓겨 급히 결제하려 함",
      "zh": "限时倒计时恐慌 — 被“仅剩 2 件”“今晚截单”或直播倒计时催着下单",
      "ja": "偽の希少性焦り — 「残りわずか」「本日限定」に急かされている",
      "es": "Pánico de \"Solo quedan 2\" — Sentir prisa por cuentas regresivas, directos o cupones flash",
      "pt": "Pânico de \"Só restam 2\" — Sentir pressa por contagens regressivas, lives ou cupons relâmpago",
      "de": "Künstliche Knappheit — Countdown-Timer oder „Nur noch 2 Stück“ erzeugen Druck",
      "fr": "Fausse urgence — Pressé par un compte à rebours ou « Plus que 2 en stock »"
    },
    {
      "id": "bnpl_illusion",
      "en": "Installment / 1-Click Numbness — Treating split payments or stored cards as \"painless\" money",
      "ko": "무이자 할부·원클릭 착시 — 분할 결제라 실제 지출 고통이 작아 보임",
      "zh": "分期/免密无痛错觉 — 觉得先享后付或一键免密扣款“没什么痛感”",
      "ja": "後払い・1クリック錯覚 — 分割払いや登録カードで支出の痛みが麻痺している",
      "es": "Anestesia de cuotas / 1 clic — Tratar pagos divididos o tarjetas guardadas como dinero \"indoloro\"",
      "pt": "Ilusão do parcelamento / 1 clique — Tratar parcelas ou cartões salvos como dinheiro sem custo",
      "de": "Raten-/1-Klick-Betäubung — Gespeicherte Karten oder Raten fühlen sich schmerzfrei an",
      "fr": "Illusion paiement en 4x — Le 1-clic anesthésie la douleur réelle de la dépense"
    },
    {
      "id": "hours_worked",
      "en": "Unchecked Work-Hour Cost — Not converting the price into actual hours of your life/labor",
      "ko": "노동시간 미환산 — 이 금액을 벌기 위해 일해야 할 시간을 계산해 보지 않음",
      "zh": "未换算工时成本 — 没算过这笔钱需要自己税后工作多少小时",
      "ja": "労働時間未換算 — この金額を稼ぐための労働時間を計算していない",
      "es": "Costo en horas sin calcular — No convertir el precio en horas reales de tu trabajo y vida",
      "pt": "Horas trabalhadas ignoradas — Não converter o preço em horas reais da sua vida e trabalho",
      "de": "Ungeprüfte Arbeitsstunden — Preis nicht in echte Lebensarbeitszeit umgerechnet",
      "fr": "Heures de travail oubliées — Prix non converti en heures de travail réelles"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "High Dopamine-Shopping Spike — Close the Tab & Park for 24 Hours",
      "enD": "Anticipatory dopamine peaks BEFORE you click Buy—not after the box arrives. Waiting 24 hours dissolves ~80% of midnight impulse cravings completely free.",
      "enS": "\"If it is genuinely worth my work hours, it will still be worth buying tomorrow at 6 PM in daylight.\"",
      "enL": [
        "Move the item to Saved/Wishlist and close the shopping app right now.",
        "Delete saved auto-fill credit cards from 1-click checkout.",
        "Convert the price into actual after-tax hours you must work to pay for it."
      ],
      "koT": "강한 새벽 도파민 결제 충동 — 지금 탭을 닫고 24시간 보류하세요",
      "koD": "뇌과학적으로 쇼핑 도파민은 택배를 뜯을 때가 아니라 \"결제 직전 탐색 순간\"에 정점을 찍습니다. 지금 결제하지 않고 24시간만 묵혀도 새벽 충동의 80%는 자연 소멸합니다.",
      "koS": "\"정말 내 노동시간의 가치가 있는 물건이라면 내일 오후 6시 밝은 낮에 봐도 여전히 필요할 것이다.\"",
      "koL": [
        "지금 바로 장바구니에서 찜 목록으로 옮기고 쇼핑 앱을 완전히 종료하세요.",
        "원클릭 간편결제 자동저장을 해제해 물리적 마찰을 1단계 추가하세요.",
        "이 가격을 내 세후 시급으로 나눠 \"몇 시간 일해야 하는지\" 계산해 보세요."
      ],
      "zhT": "强烈深夜多巴胺购物峰 — 立刻关闭页面，放进 24 小时冷静箱",
      "zhD": "脑科学表明购物多巴胺在“下单前浏览瞬间”达到顶峰，而不是拆快递时。把商品静置 24 小时能零成本化解 80% 的深夜后悔消费。",
      "zhS": "“如果它真的配得上我的工作小时，明天下午 6 点阳光下看依然值得买。”",
      "zhL": [
        "立刻移入收藏夹并完全关闭购物 App。",
        "删除一键免密自动填充，为冲动结账增加 1 步物理摩擦。",
        "把标价除以你的税后时薪，算一算它等于几小时的人生时间。"
      ],
      "jaT": "強い深夜ドーパミン購買波 — 今すぐタブを閉じ24時間保留してください",
      "jaD": "購買ドーパミンは開封時ではなく「注文直前の探索中」にピークに達します。24時間寝かせるだけで深夜の衝動買いの80%は消えます。",
      "jaS": "「本当に自分の労働時間に見合うなら、明日18時の明るい時間に見ても欲しいはず。」",
      "jaL": [
        "カートからお気に入りへ移し、通販アプリを完全に閉じましょう。",
        "ワンクリック決済の自動入力を外し、物理的なワンクッションを作ります。",
        "価格を手取り時給で割り「何時間分の労働か」換算してみてください。"
      ],
      "esT": "Pico alto de compra dopaminérgica — Cierra la pestaña y espera 24 horas",
      "esD": "La dopamina anticipatoria alcanza su máximo ANTES de pulsar Comprar, no al llegar la caja. Esperar 24 horas disuelve cerca del 80% de los impulsos nocturnos gratis.",
      "esS": "\"Si de verdad vale mis horas de trabajo, seguirá valiendo la pena comprarlo mañana a las 18:00 con luz del día.\"",
      "esL": [
        "Mueve el artículo a Favoritos/Guardados y cierra la tienda ahora mismo.",
        "Borra las tarjetas autocompletadas del pago en 1 clic.",
        "Convierte el precio en horas netas de trabajo que necesitas para pagarlo."
      ],
      "ptT": "Pico alto de compra dopaminérgica — Feche a aba e pause por 24 horas",
      "ptD": "A dopamina antecipatória atinge o auge ANTES do clique em Comprar, não quando a caixa chega. Esperar 24 horas dissolve cerca de 80% dos impulsos noturnos.",
      "ptS": "\"Se realmente vale minhas horas de trabalho, ainda vai valer a pena comprar amanhã às 18h à luz do dia.\"",
      "ptL": [
        "Mova o item para Salvos/Lista de desejos e feche o app da loja agora.",
        "Apague cartões salvos do checkout em 1 clique.",
        "Converta o preço em horas reais de trabalho líquido para pagar por ele."
      ],
      "deT": "Starker Mitternachts-Kaufimpuls — Tab schließen & 24 Stunden kühlen",
      "deD": "Vorfreude-Dopamin erreicht seinen Höhepunkt VOR dem Klick – nicht beim Auspacken. 24 Stunden Wartezeit lösen ~80 % aller Impulskäufe kostenlos auf.",
      "deS": "„Wenn es meine Arbeitsstunden wirklich wert ist, ist es das morgen um 18 Uhr bei Tageslicht auch noch.“",
      "deL": [
        "Verschiebe den Artikel auf die Merkliste und schließe die Shopping-App sofort.",
        "Lösche gespeicherte 1-Klick-Karten für eine kleine gesunde Hürde.",
        "Rechne den Preis in echte Netto-Arbeitsstunden um."
      ],
      "frT": "Pic d’achat impulsif nocturne — Fermez l’onglet et attendez 24 heures",
      "frD": "La dopamine culmine AVANT le clic « Acheter », pas à l’ouverture du colis. Attendre 24h dissout ~80 % des achats regrettés gratuitement.",
      "frS": "« Si cet objet vaut vraiment mes heures de travail, il les vaudra encore demain à 18h au grand jour. »",
      "frL": [
        "Placez l’article en favoris et fermez l’application immédiatement.",
        "Supprimez la carte enregistrée en 1 clic pour ajouter une friction utile.",
        "Convertissez le prix en heures réelles de travail net."
      ]
    },
    "mid": {
      "enT": "Borderline Want — Apply the \"Wait Until Tomorrow Afternoon\" Test",
      "enD": "It may be useful, but flash-sale friction is hurrying your judgment. One overnight pause confirms true value.",
      "enS": "\"Sales come back every month; my calm budget stays when I pause.\"",
      "enL": [
        "Check if you already own something covering 80% of this use.",
        "Sleep on it and check your cart once tomorrow afternoon.",
        "Unsubscribe from 3 promotional push notifications tonight."
      ],
      "koT": "애매한 욕구 구간 — 내일 오후까지 보류 테스트를 적용하세요",
      "koD": "쓸모가 있을 수도 있지만 할인 문구가 결정을 서두르게 만들고 있습니다. 하룻밤만 미루면 진짜 필요가 가려집니다.",
      "koS": "\"할인은 다음 달에도 돌아오지만, 한 번 멈춘 현금은 온전히 내 몫으로 남는다.\"",
      "koL": [
        "집에 이미 80% 이상 대체 가능한 물건이 있는지 떠올려 보세요.",
        "하룻밤 자고 내일 오후에 다시 봤을 때도 필요하면 그때 결정하세요.",
        "오늘 밤 쇼핑 앱 푸시 알림 3개를 바로 끄세요."
      ],
      "zhT": "模糊需求区间 — 套用“睡一觉明天下午再看”检验法",
      "zhD": "可能确实有用，但促销倒计时正在加速你的判断，过一晚就能看清真实价值。",
      "zhS": "“促销每个月都有，停下来守住的现金一直属于我。”",
      "zhL": [
        "先检查家里是否已有能满足 80% 用途的物品。",
        "睡一觉后明天下午再看一次购物车。",
        "今晚立刻关闭 3 个购物促销推送通知。"
      ],
      "jaT": "判断が揺れる境界 — 「明日の午後まで一晩置く」テストを適用しましょう",
      "jaD": "役立つ可能性はありますが、セール文言が判断を急がせています。一晩置けば本質が見えます。",
      "jaS": "「セールは毎月来る。立ち止まって守った現金は確実に自分の手元に残る。」",
      "jaL": [
        "すでに家で8割代用できるものがないか確認しましょう。",
        "一晩寝て明日の午後にもう一度だけカートを見直します。",
        "今夜ショッピングアプリの販促通知を3つオフにしましょう。"
      ],
      "esT": "Deseo dudoso — Aplica la prueba de \"Esperar hasta mañana por la tarde\"",
      "esD": "Puede ser útil, pero la prisa de la oferta nubla el juicio. Una pausa nocturna confirma su valor real.",
      "esS": "\"Las ofertas vuelven cada mes; mi tranquilidad financiera se queda cuando pauso.\"",
      "esL": [
        "Comprueba si ya tienes algo que cubra el 80% de este uso.",
        "Consúltalo con la almohada y mira el carrito una sola vez mañana por la tarde.",
        "Cancela 3 alertas promocionales esta noche."
      ],
      "ptT": "Desejo no limite — Aplique o teste de \"Esperar até amanhã à tarde\"",
      "ptD": "Pode ser útil, mas a urgência da oferta apressa o julgamento. Uma pausa noturna confirma o valor real.",
      "ptS": "\"Promoções voltam todo mês; minha calma financeira fica quando eu pauso.\"",
      "ptL": [
        "Veja se você já possui algo que cubra 80% dessa necessidade.",
        "Durma pensando nisso e olhe o carrinho uma vez amanhã à tarde.",
        "Cancele 3 notificações promocionais hoje à noite."
      ],
      "deT": "Grenzfall — „Bis morgen Nachmittag warten“-Test anwenden",
      "deD": "Vielleicht nützlich, aber Rabatt-Druck treibt zur Eile. Eine Nacht Schlaf klärt den echten Wert.",
      "deS": "„Rabatte kommen jeden Monat wieder; mein ruhiges Budget bleibt, wenn ich pausiere.“",
      "deL": [
        "Prüfe, ob du bereits etwas besitzt, das 80 % davon abdeckt.",
        "Schlafe eine Nacht darüber und schau morgen Nachmittag noch einmal.",
        "Deaktiviere heute Abend 3 Werbe-Benachrichtigungen."
      ],
      "frT": "Zone grise — Appliquez le test « attendre demain après-midi »",
      "frD": "L’objet peut être utile, mais la promo presse votre jugement. Une nuit suffit pour y voir clair.",
      "frS": "« Les promos reviennent chaque mois ; mon calme budgétaire reste quand je fais une pause. »",
      "frL": [
        "Vérifiez si vous possédez déjà un équivalent à 80 %.",
        "Dormez dessus et revérifiez demain après-midi.",
        "Coupez 3 notifications promotionnelles dès ce soir."
      ]
    },
    "high": {
      "enT": "Intentional Purchase — Calm, Planned & Within Boundaries",
      "enD": "This looks planned, budgeted, and free of midnight urgency traps. Enjoy your purchase guilt-free.",
      "enS": "\"I spend freely on what I planned, and pause calmly on what I didn’t.\"",
      "enL": [
        "Log the purchase in your monthly budget tracker.",
        "Keep your 24-hour rule active for unplanned deals.",
        "Celebrate skipping unnecessary add-on items at checkout."
      ],
      "koT": "계획된 합리적 소비 — 감정이 아닌 필요 중심의 결정",
      "koD": "충동이나 시간 압박 없이 계획적으로 검토된 소비입니다. 죄책감 없이 현명하게 사용하세요.",
      "koS": "\"계획한 소비에는 기쁘게 쓰고, 계획 없는 충동에는 가볍게 멈춘다.\"",
      "koL": [
        "이번 달 예산 메모에 깔끔하게 기록해 두세요.",
        "예고 없는 특가 상품에는 계속 24시간 룰을 유지하세요.",
        "무료배송 맞추기용 불필요한 추가 품목 없이 깔끔히 마무리하세요."
      ],
      "zhT": "清晰计划内消费 — 理性从容、安心享受",
      "zhD": "这笔消费规划清晰、预算可控，不受深夜紧迫感摆布。",
      "zhS": "“计划内的需要大方购买，计划外的冲动从容暂停。”",
      "zhL": [
        "记入本月预算账单保持透明。",
        "对临时促销继续保留 24 小时冷静习惯。",
        "跳过凑单免运费的多余小商品，利落结账。"
      ],
      "jaT": "計画的な納得購入 — 感情ではなく必要に基づく良い判断",
      "jaD": "衝動や深夜の焦りはなく、予算内で納得して選ばれています。",
      "jaS": "「計画した買い物には心地よく使い、予定外の衝動には軽く止まる。」",
      "jaL": [
        "今月の予算メモにすっきり記録しておきましょう。",
        "予定外のタイムセールには引き続き24時間ルールを活用します。",
        "送料無料合わせの不要な買い足しなしで気持ちよく完了しましょう。"
      ],
      "esT": "Compra intencional — Tranquila, planificada y dentro de tus límites",
      "esD": "Parece prevista, presupuestada y libre de trampas de urgencia nocturna. Disfrútala sin culpa.",
      "esS": "\"Gasto con libertad en lo que planifiqué y pauso con calma ante lo inesperado.\"",
      "esL": [
        "Registra la compra en tu presupuesto mensual.",
        "Mantén activa tu regla de 24 horas para ofertas imprevistas.",
        "Celebra haber evitado extras innecesarios al pagar."
      ],
      "ptT": "Compra intencional — Calma, planejada e dentro dos limites",
      "ptD": "Parece planejada, dentro do orçamento e livre de armadilhas da madrugada. Aproveite sem culpa.",
      "ptS": "\"Gasto livremente no que planejei e pauso com calma no que não planejei.\"",
      "ptL": [
        "Registre a compra no seu controle de orçamento mensal.",
        "Mantenha sua regra das 24 horas ativa para ofertas inesperadas.",
        "Comemore ter pulado itens extras desnecessários no caixa."
      ],
      "deT": "Bewusster, geplanter Kauf — Klar & im Budget",
      "deD": "Das wirkt gut überlegt, budgetiert und frei von nächtlichen Druck-Fallen.",
      "deS": "„Für Geplantes gebe ich gern aus, bei Ungeplantem pausiere ich entspannt.“",
      "deL": [
        "Trage den Kauf kurz in dein Monatsbudget ein.",
        "Behalte die 24h-Regel für spontane Angebote bei.",
        "Verzichte an der Kasse auf unnötige Füllartikel."
      ],
      "frT": "Achat réfléchi et planifié — Serein et maîtrisé",
      "frD": "Cet achat semble prévu, budgété et libre de toute urgence nocturne.",
      "frS": "« Je dépense sereinement pour ce qui est prévu, et je temporise pour le reste. »",
      "frL": [
        "Notez-le tranquillement dans votre suivi mensuel.",
        "Gardez la règle des 24h pour les offres imprévues.",
        "Évitez les ajouts inutiles au panier juste pour la livraison."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_cart_cooler_v1";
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
      window.gtag('event', "cart_cooler_complete", { tool_slug: "late-night-impulse-shopping-cart-cooler", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/late-night-impulse-shopping-cart-cooler.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "late-night-impulse-shopping-cart-cooler", filename: "dopabrain-late-night-impulse-shopping-cart-cooler-card.png",
        badge: "BEHAVIORAL SPENDING PSYCHOLOGY • 1 AM IMPULSE CART COOLER", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#ec4899", accent2: "#f59e0b"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();