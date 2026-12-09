/* Crypto Leverage, Margin-Call & Liquidation Shock Grounding Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Crypto Leverage, Margin-Call & Liquidation Shock Grounding Reset | DopaBrain",
    "metaDesc": "Heart pounding after a sudden flash-crash or liquidation wick? Cool acute sympathetic shock, stop revenge-deposit impulses, and reset your nervous system in 90 seconds locally.",
    "kicker": "BEHAVIORAL FINANCE PSYCHOLOGY • LIQUIDATION & MARGIN-SHOCK GROUNDING",
    "heroTitle": "Crypto Leverage, Margin-Call & Liquidation Shock Grounding Reset",
    "heroLead": "Heart pounding after a sudden flash-crash or liquidation wick? Cool acute sympathetic shock, stop revenge-deposit impulses, and reset your nervous system in 90 seconds locally.",
    "chip1": "5 Shock Signals",
    "chip2": "Zero-Deposit Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK ACUTE MARKET-SHOCK SIGNALS BEFORE DEPOSITING OR RE-ENTERING (1 = STEADY, 5 = PANIC)",
    "step1Title": "How strongly is post-loss adrenaline pushing you to deposit more or double leverage?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My mandatory cooling-off promise after any painful loss (educational self-note, 100% local):",
    "ctaBtn": "Activate My Post-Shock Grounding Shield",
    "resultBadge": "STEP 2 • YOUR POST-SHOCK BEHAVIORAL GROUNDING PROTOCOL",
    "noteTitle": "My Cooling-Off Promise",
    "meterLabel": "Nervous-System Composure",
    "scriptTitle": "24-Hour Capital-Preservation Script (Zero Revenge Deposits)",
    "stepsTitle": "3 Immediate Moves to Stop a Bad Hour From Becoming a Bad Year",
    "stickyTitle": "Are margin swings overloading your nervous system?",
    "stickySub": "Free 2-min 5-axis Stress Check",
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
    "title": "레버리지·청산 패닉 쇼크 & 복구 입금 충동 90초 진정기 | DopaBrain",
    "metaDesc": "급락·강제청산 직후의 패닉 쇼크와 추가 입금 충동을 90초 행동심리 프로토콜로 안전하게 진정시킵니다.",
    "kicker": "행동재무 심리 · 레버리지·강제청산 패닉 쇼크 & 복구 입금 충동 90초 진정기",
    "heroTitle": "레버리지·청산 패닉 쇼크 & 복구 입금 충동 90초 진정기",
    "heroLead": "급락·강제청산 직후의 패닉 쇼크와 추가 입금 충동을 90초 행동심리 프로토콜로 안전하게 진정시킵니다.",
    "chip1": "5가지 패닉 신호",
    "chip2": "추가 입금 차단 룰",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 추가 입금·재진입 버튼 전 급성 쇼크 신호 점검 (1 = 안정, 5 = 패닉)",
    "step1Title": "지금 급락·청산 직후의 아드레날린이 추가 입금이나 고배율 복구를 얼마나 밀어붙이고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 큰 손실 직후 내가 스스로 지킬 냉각 원칙 1줄 (교육용 메모, 100% 로컬):",
    "ctaBtn": "청산 패닉 진정 & 24시간 방패 켜기",
    "resultBadge": "2단계 • 행동재무학 기반 패닉 진정 & 추가 손실 차단 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "신경계 안정 지수",
    "scriptTitle": "복구 입금 충동을 끊는 24시간 보호 1문장",
    "stepsTitle": "한 시간의 손실이 1년의 후회로 번지지 않게 막는 3단계",
    "stickyTitle": "선물·레버리지 급등락이 일상 스트레스까지 흔들고 있나요?",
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
    "title": "合约爆仓恐慌与追损充值冲动 90 秒冷静器 | DopaBrain",
    "heroTitle": "合约爆仓恐慌与追损充值冲动 90 秒冷静器",
    "heroLead": "刚经历暴跌或强平心跳加速？基于行为金融心理学阻断冲动补仓，90 秒恢复神经冷静（非投资建议）。",
    "metaDesc": "刚经历暴跌或强平心跳加速？基于行为金融心理学阻断冲动补仓，90 秒恢复神经冷静（非投资建议）。"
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
    "title": "レバレッジ・ロスカットパニック＆追加入金衝動90秒リセット | DopaBrain",
    "heroTitle": "レバレッジ・ロスカットパニック＆追加入金衝動90秒リセット",
    "heroLead": "急落や強制決済直後の動揺と取り返し入金衝動を、行動心理学プロトコルで落ち着かせます（投資助言ではありません）。",
    "metaDesc": "急落や強制決済直後の動揺と取り返し入金衝動を、行動心理学プロトコルで落ち着かせます（投資助言ではありません）。"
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
    "title": "Calma 90s tras Pánico de Apalancamiento y Liquidación | DopaBrain",
    "heroTitle": "Calma 90s tras Pánico de Apalancamiento y Liquidación",
    "heroLead": "Detén el impulso de depositar más tras una caída fuerte con psicología conductual local (no es consejo financiero).",
    "metaDesc": "Detén el impulso de depositar más tras una caída fuerte con psicología conductual local (no es consejo financiero)."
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
    "title": "Reset de 90s para Pânico de Alavancagem e Liquidação | DopaBrain",
    "heroTitle": "Reset de 90s para Pânico de Alavancagem e Liquidação",
    "heroLead": "Interrompa o impulso de depositar por vingança após perdas com psicologia comportamental local (não é aconselhamento financeiro).",
    "metaDesc": "Interrompa o impulso de depositar por vingança após perdas com psicologia comportamental local (não é aconselhamento financeiro)."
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
    "title": "90s-Reset bei Hebel-Panik & Liquidations-Schock | DopaBrain",
    "heroTitle": "90s-Reset bei Hebel-Panik & Liquidations-Schock",
    "heroLead": "Stoppe Rache-Einzahlungen nach starken Kursverlusten mit Verhaltenspsychologie – 100 % lokal, keine Finanzberatung.",
    "metaDesc": "Stoppe Rache-Einzahlungen nach starken Kursverlusten mit Verhaltenspsychologie – 100 % lokal, keine Finanzberatung."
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
    "title": "Reset 90s Choc de Liquidation & Effet de Levier | DopaBrain",
    "heroTitle": "Reset 90s Choc de Liquidation & Effet de Levier",
    "heroLead": "Bloquez l’envie de redéposer sous le choc après une chute grâce à la psychologie comportementale (aucun conseil financier).",
    "metaDesc": "Bloquez l’envie de redéposer sous le choc après une chute grâce à la psychologie comportementale (aucun conseil financier)."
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
    "title": "Сброс паники после ликвидации и плеча за 90 сек | DopaBrain",
    "heroTitle": "Сброс паники после ликвидации и плеча за 90 сек",
    "heroLead": "Остановите импульс срочно пополнить счёт после убытка с помощью локального протокола поведенческой психологии.",
    "metaDesc": "Остановите импульс срочно пополнить счёт после убытка с помощью локального протокола поведенческой психологии."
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
    "title": "लीवरेज व लिक्विडेशन पैनिक 90-सेकंड काल्म रीसेट | DopaBrain",
    "heroTitle": "लीवरेज व लिक्विडेशन पैनिक 90-सेकंड काल्म रीसेट",
    "heroLead": "नुकसान के बाद तुरंत और पैसे डालने के आवेग को रोकें और 90 सेकंड में मन शांत करें (वित्तीय सलाह नहीं)।",
    "metaDesc": "नुकसान के बाद तुरंत और पैसे डालने के आवेग को रोकें और 90 सेकंड में मन शांत करें (वित्तीय सलाह नहीं)।"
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
    "title": "Reset 90 Detik Panik Leverage & Likuidasi | DopaBrain",
    "heroTitle": "Reset 90 Detik Panik Leverage & Likuidasi",
    "heroLead": "Hentikan impuls deposit balas dendam setelah rugi besar lewat psikologi perilaku lokal (bukan saran finansial).",
    "metaDesc": "Hentikan impuls deposit balas dendam setelah rugi besar lewat psikologi perilaku lokal (bukan saran finansial)."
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
    "title": "Kaldıraç & Likidasyon Paniği 90 Sn Sakinleştirici | DopaBrain",
    "heroTitle": "Kaldıraç & Likidasyon Paniği 90 Sn Sakinleştirici",
    "heroLead": "Sert düşüş sonrası intikam yatırımı dürtüsünü davranış psikolojisiyle durdurun (yatırım tavsiyesi değildir).",
    "metaDesc": "Sert düşüş sonrası intikam yatırımı dürtüsünü davranış psikolojisiyle durdurun (yatırım tavsiyesi değildir)."
  }
};
  var AXES = [
    {
      "id": "revenge_deposit",
      "en": "Revenge-Deposit Urge — Feeling compelled to transfer fresh cash right now to win it back",
      "ko": "복구 입금 충동 — 지금 바로 계좌에서 돈을 더 넣어 오늘 안에 만회하고 싶음",
      "zh": "报复性补仓充值 — 亏完立刻想从银行卡再转钱回本",
      "ja": "取り返し入金衝動 — 損失直後に銀行から追加入金したくなる",
      "es": "Impulso de depósito de revancha — Sentir urgencia de transferir más dinero ya para recuperarlo",
      "pt": "Impulso de depósito de revanche — Sentir urgência de transferir dinheiro agora para recuperar",
      "de": "Rache-Einzahlung — Sofort frisches Geld nachschießen wollen",
      "fr": "Dépôt de revanche — Envie de virer encore de l’argent pour se refaire"
    },
    {
      "id": "somatic_shock",
      "en": "Physical Adrenaline Spike — Tight chest, shallow breathing, or shaky hands staring at red PnL",
      "ko": "신체 쇼크 반응 — 빨간 손익창을 보며 가슴이 답답하고 숨이 얕아지며 손이 떨림",
      "zh": "躯体应激反应 — 盯着红色亏损失衡，胸口发闷、呼吸急促手发抖",
      "ja": "身体のショック反応 — 胸の締め付け・浅い呼吸・手の震えがある",
      "es": "Descarga física de adrenalina — Pecho apretado, respiración corta o manos temblorosas viendo P&L en rojo",
      "pt": "Pico físico de adrenalina — Peito apertado, respiração curta ou mãos trêmulas olhando o PnL vermelho",
      "de": "Körperlicher Schock — Enge Brust, flacher Atem oder zittrige Hände",
      "fr": "Choc physique — Poitrine serrée, souffle court ou mains qui tremblent"
    },
    {
      "id": "leverage_escalation",
      "en": "Leverage Escalation — Thinking higher leverage is the only shortcut back to break-even",
      "ko": "배율 상승 유혹 — 원금 회복을 위해 배율을 더 높여야 할 것 같은 위험한 조급함",
      "zh": "加倍杠杆诱惑 — 觉得只有拉高倍数才能快速回到成本价",
      "ja": "ハイレバ誘惑 — 倍率を上げないと元本回復できない気がする",
      "es": "Escalada de apalancamiento — Creer que subir el apalancamiento es el único atajo para empatar",
      "pt": "Escalada de alavancagem — Achar que aumentar alavancagem é o único atalho para voltar ao zero a zero",
      "de": "Hebel-Eskalation — Glauben, nur höherer Hebel rette den Break-Even",
      "fr": "Escalade du levier — Croire qu’un levier plus fort est la seule issue"
    },
    {
      "id": "shame_isolation",
      "en": "Secrecy & Shame Spiral — Hiding the screen and spiraling alone instead of stepping outside",
      "ko": "고립·자책 루프 — 아무에게도 말하지 못하고 어두운 방에서 혼자 화면만 노려봄",
      "zh": "隐瞒与自责孤立 — 不敢告诉任何人，独自躲在暗处死盯屏幕",
      "ja": "孤立と自責ループ — 誰にも言えず暗い部屋で画面だけ睨み続ける",
      "es": "Espiral de secreto y vergüenza — Ocultar la pantalla y angustiarse a solas en lugar de salir",
      "pt": "Espiral de segredo e vergonha — Esconder a tela e sofrer sozinho em vez de sair de perto",
      "de": "Scham & Isolation — Allein im Dunkeln vor dem Bildschirm grübeln",
      "fr": "Honte et isolement — Cacher l’écran et ruminer seul dans le noir"
    },
    {
      "id": "sleep_destruction",
      "en": "Overnight Watch — Sacrificing sleep to stare at 24/7 funding rates and liquidation levels",
      "ko": "밤샘 차트 감시 — 잠을 포기하고 새벽 내내 펀딩비와 청산가만 계산함",
      "zh": "通宵盯盘煎熬 — 牺牲睡眠整夜盯着 24 小时强平线与资金费率",
      "ja": "徹夜チャート監視 — 睡眠を削り深夜も清算価格と金利を見続ける",
      "es": "Vigilia nocturna — Sacrificar horas de sueño vigilando tasas de fondeo y liquidaciones 24/7",
      "pt": "Vigília noturna — Sacrificar o sono olhando taxas de funding e preços de liquidação 24/7",
      "de": "Schlafraub — Nachts wachbleiben wegen Liquidations- und Funding-Werten",
      "fr": "Nuit blanche — Sacrifier son sommeil pour surveiller la liquidation"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Acute Sympathetic Shock — Close the Exchange for 24 Hours & Protect Cash",
      "enD": "Loss-aversion neuroscience shows acute financial shock impairs prefrontal risk calculation for hours. The highest-EV move right now is zero transfers and physical nervous-system downshift.",
      "enS": "\"Today’s loss is already sunk. I refuse to let an adrenaline-hijacked hour steal next month’s peace or savings.\"",
      "enL": [
        "Lock bank-to-exchange transfers for 24 hours immediately.",
        "Leave the screen, splash cold water on your face, and walk 10 minutes without your phone.",
        "Eat real food and get 7+ hours of sleep before reviewing anything in daylight."
      ],
      "koT": "급성 교감신경 쇼크 — 지금 즉시 거래소를 24시간 닫고 현금부터 지키세요",
      "koD": "신경경제학 연구상 급격한 손실 쇼크 직후 몇 시간 동안은 전전두엽의 위험 계산 능력이 마비됩니다. 지금 가장 가치 있는 결정은 추가 입금 0원, 화면 종료, 신체 진정입니다.",
      "koS": "\"이미 지나간 손실은 오늘로 멈춘다. 아드레날린에 휩쓸린 1시간에게 다음 달의 평온과 생활비까지 내주지 않는다.\"",
      "koL": [
        "지금 당장 거래소 입금 앱을 24시간 닫고 이체 충동을 차단하세요.",
        "화면에서 벗어나 찬물로 세수하고 스마트폰 없이 10분간 걸으세요.",
        "따뜻한 식사와 7시간 숙면 후 내일 밝은 낮에 차분히 돌아보세요."
      ],
      "zhT": "急性交感神经休克 — 立刻锁死交易所 24 小时，优先保住现金",
      "zhD": "神经经济学证明：大额亏损休克后数小时内，前额叶风险计算能力几乎停摆。此刻最高价值的决定是零转账、离开屏幕、先恢复生理平稳。",
      "zhS": "“今天的损失已经止步于此。我绝不让被肾上腺素劫持的 1 小时，偷走下个月的平静与生活费。”",
      "zhL": [
        "立刻暂停银行向交易所的所有转账 24 小时。",
        "离开屏幕，冷水洗脸，不带手机出门散步 10 分钟。",
        "好好吃一顿热饭并睡满 7 小时，明天阳光下再复盘。"
      ],
      "jaT": "急性の交感神経ショック — 取引所を24時間閉じ、まず現金を守ってください",
      "jaD": "神経経済学では大きな損失ショック直後の数時間、前頭前野のリスク判断力は大きく低下します。今最善の行動は追加入金ゼロと画面終了です。",
      "jaS": "「今日の損失はここで止める。アドレナリンに奪われた1時間に、来月の平穏まで渡さない。」",
      "jaL": [
        "今すぐ銀行から取引所への送金を24時間ロックしてください。",
        "画面から離れて冷水で顔を洗い、スマホを持たず10分歩きましょう。",
        "温かい食事と7時間以上の睡眠をとり、明日の昼に落ち着いて見直します。"
      ],
      "esT": "Shock simpático agudo — Cierra el exchange 24 horas y protege tu efectivo",
      "esD": "El impacto financiero agudo deteriora durante horas el cálculo prefrontal de riesgo. La decisión de mayor valor ahora es cero transferencias y bajar la activación física.",
      "esS": "\"La pérdida de hoy ya está hundida. Me niego a dejar que una hora secuestrada por la adrenalina robe la paz o ahorros del próximo mes.\"",
      "esL": [
        "Bloquea transferencias bancarias al exchange durante 24 horas de inmediato.",
        "Aléjate de la pantalla, salpica agua fría en la cara y camina 10 minutos sin celular.",
        "Come algo real y duerme más de 7 horas antes de revisar nada a la luz del día."
      ],
      "ptT": "Choque simpático agudo — Feche a corretora por 24 horas e proteja seu caixa",
      "ptD": "O choque financeiro agudo prejudica por horas o cálculo pré-frontal de risco. A melhor atitude agora é zero transferências e desacelerar o corpo.",
      "ptS": "\"A perda de hoje já ficou no passado. Recuso deixar uma hora dominada pela adrenalina roubar a paz ou as reservas do mês que vem.\"",
      "ptL": [
        "Trave transferências bancárias para a corretora por 24 horas imediatamente.",
        "Afaste-se da tela, lave o rosto com água fria e caminhe 10 minutos sem celular.",
        "Coma comida de verdade e durma 7+ horas antes de analisar qualquer coisa de dia."
      ],
      "deT": "Akuter Schockzustand — Börse 24 Stunden schließen & Cash schützen",
      "deD": "Neuroökonomie zeigt: Nach akutem Verlustschock fällt rationale Risikobewertung stundenlang aus. Null Einzahlungen und Abstand sind jetzt der klügste Schritt.",
      "deS": "„Der heutige Verlust endet genau hier. Keine einzige Adrenalin-Stunde darf mir den Frieden nächsten Monat rauben.“",
      "deL": [
        "Sperre sofort für 24 Stunden jede Bank-Überweisung zur Börse.",
        "Geh vom Bildschirm weg, kaltes Wasser ins Gesicht, 10 Minuten ohne Handy gehen.",
        "Iss etwas Warmes und schlafe 7+ Stunden vor jeder weiteren Überlegung."
      ],
      "frT": "Choc sympathique aigu — Fermez la plateforme 24h et protégez votre cash",
      "frD": "La neuroéconomie montre qu’après une perte brutale, le jugement du risque s’effondre plusieurs heures. Zéro virement et distance physique sont la priorité.",
      "frS": "« La perte d’aujourd’hui s’arrête ici. Je refuse qu’une heure sous adrénaline vole la paix du mois prochain. »",
      "frL": [
        "Bloquez tout virement bancaire vers la plateforme pendant 24 heures.",
        "Quittez l’écran, eau fraîche sur le visage, marchez 10 minutes sans téléphone.",
        "Mangez un vrai repas et dormez 7h+ avant de réexaminer quoi que ce soit."
      ]
    },
    "mid": {
      "enT": "Elevated Volatility Stress — Step Back From 1-Min Ticks & Lower Stimulation",
      "enD": "You still have control, but rapid PnL swings are draining cognitive bandwidth and inviting impulsive sizing.",
      "enS": "\"No single candle defines my year. Calm clarity beats frantic screen time.\"",
      "enL": [
        "Mute liquidation-alert bots and Telegram hype groups tonight.",
        "Take 5 slow physiological sighs before touching any app.",
        "Remember: this is an educational behavioral tool, not financial advice."
      ],
      "koT": "변동성 스트레스 과다 — 실시간 호가창에서 물러나 자극을 낮추세요",
      "koD": "아직 통제력은 남아 있지만 실시간 손익 숫자에 주의력이 과도하게 소모되고 있습니다.",
      "koS": "\"단 하나의 캔들이 내 1년을 결정하지 않는다. 차분한 판단이 밤샘 화면 감시를 이긴다.\"",
      "koL": [
        "오늘 밤 시세 급등락 알림과 자극적 리딩·커뮤니티 방을 뮤트하세요.",
        "앱을 다시 열기 전 생리적 한숨 호흡을 5회 진행하세요.",
        "참고: 본 도구는 행동심리 자기성찰 도구이며 투자 자문이 아닙니다."
      ],
      "zhT": "波动压力偏高 — 远离 1 分钟实时跳动，降低感官刺激",
      "zhD": "你仍有自控力，但高频红绿盈亏正在快速耗空认知电量。",
      "zhS": "“没有任何一根 K 线能定义我的一年。冷静胜过通宵盯盘。”",
      "zhL": [
        "今晚静音爆仓播报机器人与喊单群。",
        "做 5 次缓慢的生理性叹息呼吸。",
        "提示：本工具仅为行为心理学自我反思，不构成投资建议。"
      ],
      "jaT": "変動ストレス上昇 — 1分足から離れ刺激を下げましょう",
      "jaD": "制御は保てていますが、激しい損益表示が集中力を消耗させています。",
      "jaS": "「たった1本のローソク足が自分の1年を決めるわけではない。」",
      "jaL": [
        "今夜は清算アラートBotや煽りグループをミュートします。",
        "アプリに触る前に生理的ため息呼吸を5回行いましょう。",
        "注記：行動心理の自己振り返りツールであり投資助言ではありません。"
      ],
      "esT": "Estrés elevado por volatilidad — Aléjate de velas de 1 min y baja estímulos",
      "esD": "Conservas control, pero los vaivenes rápidos de PnL agotan tu mente e invitan tamaños impulsivos.",
      "esS": "\"Ninguna vela define mi año. La claridad tranquila supera a las horas frente al gráfico.\"",
      "esL": [
        "Silencia esta noche bots de alertas de liquidación y grupos eufóricos de Telegram.",
        "Haz 5 suspiros fisiológicos lentos antes de abrir cualquier app.",
        "Recuerda: esto es una herramienta educativa de conducta, no consejo financiero."
      ],
      "ptT": "Estresse elevado por volatilidade — Afaste-se do gráfico de 1 min e reduza estímulos",
      "ptD": "Você ainda tem controle, mas oscilações rápidas drenam energia mental e induzem entradas impulsivas.",
      "ptS": "\"Nenhum candle define meu ano. Clareza calma vence tempo frenético de tela.\"",
      "ptL": [
        "Silencie bots de alerta de liquidação e grupos barulhentos hoje à noite.",
        "Faça 5 suspiros fisiológicos lentos antes de tocar em qualquer app.",
        "Lembre-se: ferramenta educativa comportamental, nunca recomendação financeira."
      ],
      "deT": "Erhöhter Volatilitäts-Stress — Weg vom Live-Tick & Reize senken",
      "deD": "Du hast noch Kontrolle, aber schnelle PnL-Sprünge erschöpfen deine Urteilskraft.",
      "deS": "„Keine einzelne Kerze definiert mein Jahr. Ruhe schlägt Dauer-Starren.“",
      "deL": [
        "Schalte Liquidations-Bots und Hype-Gruppen heute Abend stumm.",
        "Mache 5 ruhige physiologische Seufzer.",
        "Hinweis: Bildungsorientierte Verhaltensreflexion, keine Finanzberatung."
      ],
      "frT": "Stress de volatilité élevé — Éloignez-vous des ticks et baissez la stimulation",
      "frD": "Vous gardez la main, mais les variations rapides épuisent votre lucidité.",
      "frS": "« Aucune bougie ne définit mon année. Le calme bat le temps d’écran. »",
      "frL": [
        "Mettez en sourdine les bots d’alerte et groupes bruyants ce soir.",
        "Faites 5 soupirs physiologiques lents.",
        "Rappel : outil éducatif de psychologie comportementale, pas de conseil financier."
      ]
    },
    "high": {
      "enT": "Grounded Composure — Protecting Mind & Boundaries",
      "enD": "You are keeping healthy distance from market drama and protecting your sleep and daily routine.",
      "enS": "\"My peace of mind is my most valuable asset.\"",
      "enL": [
        "Keep strict offline hours after 10 PM.",
        "Spend 20 minutes on a non-screen physical activity today.",
        "Review decisions only when calm and well-rested."
      ],
      "koT": "안정적 평정심 — 감정과 자산을 건강한 경계 안에서 지키고 있습니다",
      "koD": "시장 소음과 거리를 두고 수면과 일상 루틴을 건강하게 지켜내고 있습니다.",
      "koS": "\"나의 평온한 일상과 판단력이 가장 소중한 자산이다.\"",
      "koL": [
        "밤 10시 이후 차트 오프라인 원칙을 계속 유지하세요.",
        "오늘 20분간 화면 없는 산책이나 가벼운 운동으로 환기하세요.",
        "충분히 쉰 맑은 상태에서만 중요한 계획을 점검하세요."
      ],
      "zhT": "情绪平稳笃定 — 守住了清醒与生活边界",
      "zhD": "你能把剧烈波动关在门外，稳稳守护好睡眠与日常节奏。",
      "zhS": "“我内心的平静与清醒判断，才是最值钱的资产。”",
      "zhL": [
        "坚持晚 10 点后彻底远离盘面。",
        "今天花 20 分钟做无屏幕户外散步或运动。",
        "只在休息充分、情绪平和时复盘计划。"
      ],
      "jaT": "落ち着いた平常心 — 感情と生活の境界をしっかり守れています",
      "jaD": "相場の喧騒と距離を保ち、睡眠と日常リズムを大切にできています。",
      "jaS": "「穏やかな日常と判断力こそが、最も大切な資産。」",
      "jaL": [
        "22時以降のオフライン原則を続けましょう。",
        "今日20分間画面を見ない散歩や運動でリフレッシュします。",
        "十分に休んだ明るい時間帯にだけ計画を確認しましょう。"
      ],
      "esT": "Compostura en tierra — Protegiendo mente y límites",
      "esD": "Mantienes distancia sana del drama del mercado y cuidas tu sueño y rutina diaria.",
      "esS": "\"Mi paz mental es mi activo más valioso.\"",
      "esL": [
        "Mantén horarios estrictos sin pantallas después de las 22:00.",
        "Dedica hoy 20 minutos a una actividad física lejos de pantallas.",
        "Revisa decisiones solo cuando estés descansado y sereno."
      ],
      "ptT": "Compostura firme — Protegendo mente e limites",
      "ptD": "Você mantém distância saudável do drama de mercado e preserva seu sono e rotina diária.",
      "ptS": "\"Minha paz de espírito é meu ativo mais valioso.\"",
      "ptL": [
        "Mantenha horário offline rígido após as 22h.",
        "Faça 20 minutos de atividade física longe das telas hoje.",
        "Revise decisões apenas descansado e calmo."
      ],
      "deT": "Geerdete Gelassenheit — Kopf & Grenzen im Griff",
      "deD": "Du hältst gesunden Abstand vom Marktlärm und schützt Schlaf und Alltag.",
      "deS": "„Mein innerer Frieden ist mein wertvollstes Gut.“",
      "deL": [
        "Halte deine Offline-Grenze nach 22 Uhr bei.",
        "Verbringe heute 20 Minuten aktiv ohne Bildschirm.",
        "Triff Pläne nur ausgeruht und ruhig."
      ],
      "frT": "Sang-froid solide — Esprit et limites protégés",
      "frD": "Vous gardez une distance saine face au bruit des marchés et protégez votre sommeil.",
      "frS": "« Ma paix d’esprit est mon actif le plus précieux. »",
      "frL": [
        "Maintenez vos horaires hors écran après 22h.",
        "Offrez-vous 20 minutes d’activité physique sans téléphone.",
        "Faites le point uniquement reposé et lucide."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_leverage_panic_v1";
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
      window.gtag('event', "leverage_panic_reset_complete", { tool_slug: "altcoin-leverage-liquidation-panic-reset", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/altcoin-leverage-liquidation-panic-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "altcoin-leverage-liquidation-panic-reset", filename: "dopabrain-altcoin-leverage-liquidation-panic-reset-card.png",
        badge: "BEHAVIORAL FINANCE PSYCHOLOGY • LIQUIDATION & MARGIN-SHOCK GROUNDING", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#f59e0b", accent2: "#ef4444"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();