/* Bitcoin, Crypto & Stock FOMO Revenge-Trading Breaker
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Bitcoin, Crypto & Stock FOMO Revenge-Trading Breaker | DopaBrain",
    "metaDesc": "Tempted to chase a sudden 12% green candle or revenge-trade after a red-day loss? Audit 5 behavioral-finance impulse loops and activate a 15-minute cooling-off shield locally.",
    "kicker": "BEHAVIORAL FINANCE PSYCHOLOGY • FOMO & REVENGE-TRADING BREAKER",
    "heroTitle": "Bitcoin, Crypto & Stock FOMO Revenge-Trading Breaker",
    "heroLead": "Tempted to chase a sudden 12% green candle or revenge-trade after a red-day loss? Audit 5 behavioral-finance impulse loops and activate a 15-minute cooling-off shield locally.",
    "chip1": "5 Trading Traps",
    "chip2": "15-Min Cool-Off",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR TRADING IMPULSE SIGNALS BEFORE TAPPING BUY/SELL (1 = CALM, 5 = TILTED)",
    "step1Title": "How strongly are FOMO, loss aversion, or chart adrenaline pulling your hand right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My pre-written rule before making any trade (educational self-note, 100% local):",
    "ctaBtn": "Run My 15-Min Trading Calm Check",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL-FINANCE IMPULSE SHIELD",
    "noteTitle": "My Personal Trading Guardrail",
    "meterLabel": "Decision Composure Index",
    "scriptTitle": "15-Minute Anti-Tilt Rule (Pause Before Acting on Adrenaline)",
    "stepsTitle": "3 Behavioral-Finance Moves to Prevent Regretful Trades",
    "stickyTitle": "Are market swings spiking your daily stress load?",
    "stickySub": "Check your 5-axis Stress Profile (Free 2 Min)",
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
    "title": "비트코인·코인·주식 FOMO & 뇌동매매·복구매매 차단기 | DopaBrain",
    "metaDesc": "급등 추격 포모와 손실 직후 복구매매 충동을 행동재무 심리학으로 점검하고 15분 쿨다운을 실행합니다.",
    "kicker": "행동재무 심리 · 비트코인·코인·주식 FOMO & 뇌동매매·복구매매 차단기",
    "heroTitle": "비트코인·코인·주식 FOMO & 뇌동매매·복구매매 차단기",
    "heroLead": "급등 추격 포모와 손실 직후 복구매매 충동을 행동재무 심리학으로 점검하고 15분 쿨다운을 실행합니다.",
    "chip1": "5가지 뇌동매매 함정",
    "chip2": "15분 쿨다운 프로토콜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 매수·매도 버튼 누르기 전 충동 신호 점검 (1 = 냉정, 5 = 흥분/패닉)",
    "step1Title": "지금 차트 급등락·포모(FOMO)·손실 복구 심리가 얼마나 강하게 올라오고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 매매 버튼 전 스스로 지킬 나만의 원칙 1줄 (교육용 개인 메모, 100% 로컬):",
    "ctaBtn": "내 뇌동매매 쿨다운 진단 보기",
    "resultBadge": "2단계 • 행동재무학 기반 뇌동매매 차단 프로토콜",
    "noteTitle": "나의 매매 원칙 메모",
    "meterLabel": "투자 판단 냉정 지수",
    "scriptTitle": "아드레날린 매매를 멈추는 15분 쿨다운 1문장 원칙",
    "stepsTitle": "후회하는 뇌동매매를 막는 3단계 행동심리 수칙",
    "stickyTitle": "코인·주식 급등락이 일상 스트레스까지 흔들고 있나요?",
    "stickySub": "무료 2분 5영역 스트레스 체크 바로가기",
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
    "title": "比特币与股票FOMO及报复性交易冷静中断器 | DopaBrain",
    "heroTitle": "比特币与股票FOMO及报复性交易冷静中断器",
    "heroLead": "评估追涨FOMO与亏损后报复性交易冲动，本地启动15分钟行为金融冷静盾。",
    "metaDesc": "评估追涨FOMO与亏损后报复性交易冲动，本地启动15分钟行为金融冷静盾。"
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
    "title": "ビットコイン・株FOMO＆リベンジ売買ストッパー | DopaBrain",
    "heroTitle": "ビットコイン・株FOMO＆リベンジ売買ストッパー",
    "heroLead": "急騰への焦りや損失直後の取り返し売買衝動を点検し、15分クールダウンを実行します。",
    "metaDesc": "急騰への焦りや損失直後の取り返し売買衝動を点検し、15分クールダウンを実行します。"
  },
  "es": {
    "chip3": "100% privado (local)",
    "skip": "Ir a la herramienta",
    "back": "← Mental Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar Tarjeta Resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar Guion",
    "shareBtn": "Compartir",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso de autorreflexión editorial:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión; no constituye diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "copied": "¡Plan copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta resumen 1080×1920 guardada!",
    "title": "Freno al FOMO en Cripto/Bolsa y Trading de Venganza | DopaBrain",
    "metaDesc": "¿Tentado/a a perseguir una vela verde +12% o recuperar pérdidas impulsivamente? Audita 5 trampas de finanzas conductuales y activa un escudo de 15 min.",
    "kicker": "PSICOLOGÍA FINANCIERA • FRENO AL FOMO Y VENGANZA",
    "heroTitle": "Freno al FOMO y Trading de Venganza",
    "heroLead": "¿Sientes impulso de perseguir una subida repentina o doblar apuesta tras perder? Audita 5 sesgos emocionales en local y activa un enfriamiento de 15 minutos antes de operar.",
    "chip1": "5 trampas de trading",
    "chip2": "Enfriamiento 15 min",
    "step1Badge": "PASO 1 • MIDE TU IMPULSO ANTES DE TOCAR COMPRAR/VENDER (1 = CALMA, 5 = TILT)",
    "step1Title": "¿Cuánto tiran de tu mano el FOMO, la aversión a perder o el gráfico?",
    "step1Sub": "Tus respuestas permanecen 100% privadas en este navegador; nunca se envía nada.",
    "inputLabel": "Opcional: mi regla escrita antes de cualquier operación (nota privada 100% local):",
    "ctaBtn": "Ejecutar Chequeo de Calma 15 Min",
    "resultBadge": "PASO 2 • TU ESCUDO DE PSICOLOGÍA CONDUCTUAL",
    "noteTitle": "Mi Regla Personal de Protección",
    "meterLabel": "Índice de Serenidad al Decidir",
    "scriptTitle": "Regla Anti-Tilt de 15 Minutos (Pausa Antes de Adrenalina)",
    "stepsTitle": "3 Pasos de Finanzas Conductuales para Evitar Arrepentimientos",
    "stickyTitle": "¿La volatilidad está disparando tu estrés diario?",
    "stickySub": "Revisa tu perfil de estrés de 5 ejes gratis en 2 min",
    "stickyBtn": "Test de Estrés →"
  },
  "pt": {
    "chip3": "100% privado (local)",
    "skip": "Ir para a ferramenta",
    "back": "← Mental Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Salvar Card Resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar Script",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências Psicológicas e Científicas",
    "discTitle": "Aviso de autorreflexão editorial:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão; não substitui diagnóstico clínico nem tratamento médico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "copied": "Plano copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card resumo 1080×1920 salvo!",
    "title": "Freio de FOMO em Cripto/Bolsa e Trade de Vingança | DopaBrain",
    "metaDesc": "Tentado(a) a correr atrás de um candle verde de +12% ou recuperar prejuízo no impulso? Audite 5 armadilhas comportamentais e ative pausa de 15 min.",
    "kicker": "FINANÇAS COMPORTAMENTAIS • FREIO DE FOMO E VINGANÇA",
    "heroTitle": "Freio de FOMO e Trade de Vingança",
    "heroLead": "Sentindo urgência para comprar uma alta súbita ou dobrar risco após perder? Audite 5 impulsos financeiros no navegador e ative um escudo de resfriamento de 15 minutos.",
    "chip1": "5 armadilhas de trade",
    "chip2": "Pausa fria 15 min",
    "step1Badge": "PASSO 1 • CHEQUE SEUS IMPULSOS ANTES DE COMPRAR/VENDER (1 = CALMO, 5 = TILT)",
    "step1Title": "Quanto o FOMO, aversão à perda ou gráfico estão puxando sua mão agora?",
    "step1Sub": "Suas respostas ficam 100% privadas no navegador — nada é enviado.",
    "inputLabel": "Opcional: minha regra pré-escrita antes de operar (nota pessoal 100% local):",
    "ctaBtn": "Rodar Check de Calma 15 Min",
    "resultBadge": "PASSO 2 • SEU ESCUDO DE FINANÇAS COMPORTAMENTAIS",
    "noteTitle": "Minha Regra Pessoal de Proteção",
    "meterLabel": "Índice de Serenidade na Decisão",
    "scriptTitle": "Regra Anti-Tilt de 15 Minutos (Pausa Antes da Adrenalina)",
    "stepsTitle": "3 Atitudes Comportamentais para Evitar Trades Arrependidos",
    "stickyTitle": "Oscilações do mercado estão disparando seu estresse diário?",
    "stickySub": "Veja seu perfil de estresse em 5 eixos (grátis em 2 min)",
    "stickyBtn": "Check de Estresse →"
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
    "title": "Krypto- & Aktien-FOMO / Revenge-Trading-Stopper | DopaBrain",
    "heroTitle": "Krypto- & Aktien-FOMO / Revenge-Trading-Stopper",
    "heroLead": "Prüfe 5 Verhaltensfinanz-Impulse lokal und aktiviere eine 15-Minuten-Abkühlpause vor jedem Order-Klick.",
    "metaDesc": "Prüfe 5 Verhaltensfinanz-Impulse lokal und aktiviere eine 15-Minuten-Abkühlpause vor jedem Order-Klick."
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
    "title": "Coupe-Circuit FOMO Crypto/Bourse & Revenge Trading | DopaBrain",
    "heroTitle": "Coupe-Circuit FOMO Crypto/Bourse & Revenge Trading",
    "heroLead": "Évaluez 5 pièges de finance comportementale en local et activez une pause calme de 15 minutes.",
    "metaDesc": "Évaluez 5 pièges de finance comportementale en local et activez une pause calme de 15 minutes."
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
    "title": "Стоп-кран для крипто/биржевого FOMO и тильта | DopaBrain",
    "heroTitle": "Стоп-кран для крипто/биржевого FOMO и тильта",
    "heroLead": "Оцените 5 импульсов поведенческих финансов и включите 15-минутную паузу до сделки.",
    "metaDesc": "Оцените 5 импульсов поведенческих финансов и включите 15-минутную паузу до сделки."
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
    "title": "क्रिप्टो/स्टॉक FOMO और रिवेंज-ट्रेडिंग ब्रेकर | DopaBrain",
    "heroTitle": "क्रिप्टो/स्टॉक FOMO और रिवेंज-ट्रेडिंग ब्रेकर",
    "heroLead": "बाज़ार के आवेग और FOMO को जांचें और कोई भी कदम उठाने से पहले 15-मिनट शांत ब्रेक लें।",
    "metaDesc": "बाज़ार के आवेग और FOMO को जांचें और कोई भी कदम उठाने से पहले 15-मिनट शांत ब्रेक लें।"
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
    "title": "Pemutus FOMO Kripto/Saham & Revenge Trading | DopaBrain",
    "heroTitle": "Pemutus FOMO Kripto/Saham & Revenge Trading",
    "heroLead": "Audit 5 jebakan psikologi trading secara lokal dan aktifkan jeda tenang 15 menit sebelum transaksi.",
    "metaDesc": "Audit 5 jebakan psikologi trading secara lokal dan aktifkan jeda tenang 15 menit sebelum transaksi."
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
    "title": "Kripto ve Borsa FOMO / İntikam İşlemi Kırıcı | DopaBrain",
    "heroTitle": "Kripto ve Borsa FOMO / İntikam İşlemi Kırıcı",
    "heroLead": "5 davranışsal finans dürtüsünü kontrol edin ve işlem öncesi 15 dakikalık sakinleşme molası verin.",
    "metaDesc": "5 davranışsal finans dürtüsünü kontrol edin ve işlem öncesi 15 dakikalık sakinleşme molası verin."
  }
};
  var AXES = [
  {
    "id": "green_candle_fomo",
    "en": "Green-Candle FOMO — Feeling panicked that everyone else is getting rich right now if you don’t jump in",
    "ko": "급등 추격 포모(FOMO) — 지금 안 사면 나만 벼락거지 될 것 같은 극심한 조급함",
    "zh": "暴涨踏空焦虑（FOMO）— 感觉不立刻追高就要错过暴富机会",
    "ja": "急騰飛びつきFOMO — 今買わないと自分だけ取り残される焦り",
    "de": "Grüne-Kerzen-FOMO — Panik, eine Rallye zu verpassen, wenn man nicht sofort kauft",
    "fr": "FOMO bougie verte — Panique de rater une hausse si vous n’achetez pas à la seconde",
    "es": "FOMO de vela verde — Pánico a perder dinero mientras parece que todos ganan ahora",
    "pt": "FOMO de candle verde — Pânico de ficar de fora enquanto outros parecem lucrar agora"
  },
  {
    "id": "revenge_loss_chase",
    "en": "Revenge-Trading Urge — Wanting to immediately double risk to win back today’s red-day loss",
    "ko": "복구매매 충동 — 방금 본 손실을 오늘 안에 바로 만회하려고 레버리지·비중을 키우고 싶음",
    "zh": "报复性回本冲动 — 亏损后想立刻加大仓位或杠杆当天翻盘",
    "ja": "リベンジ売買衝動 — 今日の損失をすぐ取り返そうとリスクを上げたくなる",
    "de": "Revenge-Trading-Drang — Nach Verlusten sofort Risiko verdoppeln wollen",
    "fr": "Revenge trading — Envie de doubler la mise pour effacer une perte du jour",
    "es": "Trading de venganza — Querer doblar riesgo al instante para borrar la pérdida de hoy",
    "pt": "Trade de vingança — Vontade de dobrar a mão já para apagar a perda de hoje"
  },
  {
    "id": "one_min_chart_glued",
    "en": "1-Minute Chart Trance — Staring at live ticks and feeling your heart race on every 0.5% wiggle",
    "ko": "1분봉 중독 — 실시간 호가창에서 눈을 떼지 못하고 작은 등락마다 심장이 뜀",
    "zh": "1 分钟 K 线盯盘催眠 — 死盯实时波动，每跳动 0.5% 心率飙升",
    "ja": "1分足チャート依存 — リアルタイム値動きから目が離せず動悸がする",
    "de": "1-Minuten-Chart-Trance — Auf jeden Tick starren bei rasendem Puls",
    "fr": "Transe du graphique 1 min — Yeux collés aux ticks avec cœur qui s’emballe",
    "es": "Hipnosis del gráfico de 1m — Mirar cada tick con el corazón acelerado por un 0,5 %",
    "pt": "Transe do gráfico de 1m — Ficar vidrado em cada tick com o coração acelerando por 0,5%"
  },
  {
    "id": "social_hype_trigger",
    "en": "Social-Feed Hype — Acting on a viral X/YouTube/Telegram screenshot instead of your own thesis",
    "ko": "커뮤니티·숏폼 선동 — 수익 인증샷이나 자극적 썸네일을 보고 충동적으로 흔들림",
    "zh": "社区晒单与喊单诱导 — 被 X / YouTube / 群里的盈利截图牵着鼻子走",
    "ja": "SNS煽り・爆益スクショ反応 — 自分の根拠より煽り投稿に揺さぶられる",
    "de": "Social-Hype-Trigger — Auf virale Gewinn-Screenshots statt eigenen Plan reagieren",
    "fr": "Hype réseaux sociaux — Réagir à des captures de gains plutôt qu’à votre plan",
    "es": "Hype de redes — Actuar por una captura viral en X/YouTube/Telegram en vez de tu plan",
    "pt": "Hype de redes — Agir por print viral no X/YouTube/Telegram em vez do próprio plano"
  },
  {
    "id": "sleep_deprived_trade",
    "en": "Late-Night Fatigue — Making money decisions past midnight when prefrontal impulse control is lowest",
    "ko": "심야 피로 매매 — 전전두엽 판단력이 바닥난 밤 11시 이후에 큰 결정을 내리려 함",
    "zh": "深夜疲惫决策 — 晚上 11 点后前额叶自控力耗尽时仍想做资金决定",
    "ja": "深夜の疲労判断 — 判断力が落ちた23時以降に大きな売買をしようとする",
    "de": "Spätabend-Müdigkeit — Nach 23 Uhr bei erschöpfter Selbstkontrolle handeln",
    "fr": "Fatigue nocturne — Prendre des décisions financières après 23h en étant épuisé",
    "es": "Fatiga nocturna — Tomar decisiones de dinero de madrugada con autocontrol agotado",
    "pt": "Fadiga noturna — Tomar decisões financeiras de madrugada com autocontrole esgotado"
  }
];
  var TIERS = {
  "low": {
    "enT": "High Emotional Tilt — Lock the App for 15 Minutes Before Touching Any Order",
    "koT": "강한 감정 흥분(틸트) — 지금 당장 앱을 15분 닫고 손부터 떼세요",
    "enD": "Kahneman & Tversky’s Prospect Theory shows losses hurt ~2.25x more than equal gains feel good, hijacking rational risk control. Stepping away for 15 minutes saves more money than any indicator.",
    "koD": "카너먼과 트버스키의 전망이론에 따르면 손실의 고통은 같은 이익의 기쁨보다 약 2.25배 크게 뇌를 강타합니다. 지금 15분만 화면에서 손을 떼는 것이 어떤 차트 지표보다 자산을 크게 지킵니다.",
    "enS": "\"The market will still be open in 15 minutes. I never place an order while my heart rate is elevated or right after a loss.\"",
    "koS": "\"시장은 15분 뒤에도 열려 있다. 심장이 뛰거나 손실 직후 흥분한 상태에서는 절대 주문을 넣지 않는다.\"",
    "enL": [
      "Close the 1-minute chart and put your phone in another room for 15 full minutes.",
      "Drink a glass of cold water and take 3 slow physiological sighs (double inhale, long exhale).",
      "Write down your thesis and maximum downside on paper before ever reopening the app."
    ],
    "koL": [
      "지금 바로 1분봉·호가창을 닫고 15분간 스마트폰을 다른 방에 두세요.",
      "찬물 한 잔을 마시고 생리적 한숨 호흡(짧게 두 번 들이마시고 길게 내쉬기)을 3회 하세요.",
      "앱을 다시 열기 전, 진입 근거와 감당 가능한 최대 손실을 종이에 3줄 적어 보세요."
    ],
    "zhT": "高情绪失控（Tilt）— 立刻关闭交易 App 15 分钟，先让手离开屏幕",
    "zhD": "卡尼曼与特沃斯基的前景理论证明：亏损痛苦约为同等收益快乐的 2.25 倍，会瞬间劫持理性风控。现在离开屏幕 15 分钟比任何指标都更能保护本金。",
    "zhS": "“市场 15 分钟后依然开着。我绝不在心跳加速或刚亏损的激动状态下点击下单。”",
    "zhL": [
      "立刻关闭 1 分钟 K 线，把手机放到另一个房间静置满 15 分钟。",
      "喝一杯冷水并做 3 次生理性叹息呼吸（短吸两次，长呼一次）。",
      "在重新打开 App 前，先用纸写下你的客观逻辑与可承受最大波动。"
    ],
    "jaT": "強い感情ティルト — 今すぐアプリを15分閉じ、注文ボタンから手を離してください",
    "jaD": "カーネマンのプロスペクト理論では損失の痛みは利益の約2.25倍強く脳を揺さぶります。今15分画面から離れることが最良の防御です。",
    "jaS": "「相場は15分後も開いている。心拍が高い時や損失直後の興奮状態では絶対に注文しない。」",
    "jaL": [
      "今すぐ1分足チャートを閉じ、スマホを別室に15分間置いてください。",
      "冷たい水を1杯飲み、生理的ため息呼吸を3回ゆっくり行います。",
      "再開する前に、根拠と許容できる最大変動を紙に3行書き出しましょう。"
    ],
    "deT": "Starker emotionaler Tilt — App sofort für 15 Minuten schließen & Hände weg",
    "deD": "Laut Kahnemans Prospect Theory schmerzen Verluste ~2,25x stärker als gleiche Gewinne. 15 Minuten Abstand schützen dich jetzt besser als jeder Indikator.",
    "deS": "„Der Markt ist auch in 15 Minuten noch offen. Ich platziere niemals eine Order mit erhöhtem Puls oder direkt nach einem Verlust.“",
    "deL": [
      "Schließe den 1-Minuten-Chart und lege dein Handy für 15 Minuten in ein anderes Zimmer.",
      "Trinke ein Glas kaltes Wasser und mache 3 ruhige physiologische Seufzer.",
      "Schreibe deine nüchterne These auf Papier, bevor du die App je wieder öffnest."
    ],
    "frT": "Tilt émotionnel fort — Fermez l’app 15 minutes avant de toucher un ordre",
    "frD": "La théorie des perspectives de Kahneman montre que la perte fait ~2,25x plus mal qu’un gain équivalent. 15 minutes de pause protègent mieux que n’importe quel indicateur.",
    "frS": "« Le marché sera encore ouvert dans 15 minutes. Je ne passe jamais d’ordre le cœur battant ou juste après une perte. »",
    "frL": [
      "Fermez le graphique 1 minute et laissez le téléphone dans une autre pièce 15 minutes.",
      "Buvez un verre d’eau fraîche et faites 3 soupirs physiologiques lents.",
      "Notez votre thèse calme sur papier avant de rouvrir l’application."
    ],
    "esT": "Alto tilt emocional — Bloquea la app 15 minutos antes de tocar ninguna orden",
    "esD": "La Teoría Prospectiva de Kahneman y Tversky muestra que perder duele ~2,25x más de lo que alegra ganar, secuestrando el control de riesgo. Alejarte 15 minutos protege más que cualquier indicador.",
    "esS": "«El mercado seguirá abierto en 15 minutos. Jamás ejecuto una orden con el pulso alto o justo después de una pérdida.»",
    "esL": [
      "Cierra el gráfico de 1 minuto y deja el móvil en otra habitación 15 minutos completos.",
      "Bebe agua fría y haz 3 suspiros fisiológicos lentos (doble inhalación, exhalación larga).",
      "Escribe tu tesis y riesgo máximo en papel antes de volver a abrir la app."
    ],
    "ptT": "Alto tilt emocional — Feche o app por 15 minutos antes de tocar em qualquer ordem",
    "ptD": "A Teoria dos Prospectos de Kahneman e Tversky mostra que perdas doem ~2,25x mais que ganhos equivalentes, sequestrando o controle de risco. Afastar-se 15 minutos protege mais que qualquer indicador.",
    "ptS": "“O mercado continuará aberto em 15 minutos. Eu nunca coloco uma ordem com o coração acelerado ou logo após um prejuízo.”",
    "ptL": [
      "Feche o gráfico de 1 minuto e deixe o celular em outro cômodo por 15 minutos inteiros.",
      "Beba um copo de água fria e faça 3 suspiros fisiológicos lentos (duas puxadas pelo nariz, soltura longa).",
      "Anote no papel sua tese e risco máximo antes de reabrir o aplicativo."
    ]
  },
  "mid": {
    "enT": "Elevated Market Noise — Zoom Out to Weekly Timeframe & Mute Hype Feeds",
    "koT": "시장 소음 과다 — 일봉/주봉으로 시야를 넓히고 자극적 커뮤니티를 닫으세요",
    "enD": "Your impulses are manageable, but noisy social alerts and short-timeframe charts are creating artificial urgency.",
    "koD": "아직 통제 가능하지만, 실시간 알림과 커뮤니티 소음이 가짜 긴급함을 만들고 있습니다.",
    "enS": "\"Noise moves prices by the minute; calm written rules protect capital by the year.\"",
    "koS": "\"소음은 분 단위로 마음을 흔들지만, 미리 적어 둔 원칙은 연 단위로 나를 지킨다.\"",
    "enL": [
      "Turn off real-time price-alert push notifications today.",
      "Zoom charts out from 5-min ticks to daily/weekly context.",
      "Set a strict rule: zero financial decisions after 10 PM."
    ],
    "koL": [
      "오늘 바로 실시간 가격 급등락 푸시 알림을 끄세요.",
      "분봉 대신 일봉·주봉 단위로만 시야를 넓혀 보세요.",
      "밤 10시 이후엔 절대 매매 버튼을 누르지 않는 원칙을 고정하세요."
    ],
    "zhT": "市场噪音偏高 — 切回日线/周线视角并静音煽动信息流",
    "zhD": "目前仍在可控范围，但高频推送和短周期波动正在制造虚假的紧迫感。",
    "zhS": "“噪音按分钟拉扯情绪，提前写好的冷静规则按年守护自己。”",
    "zhL": [
      "今天立刻关闭实时涨跌幅推送提醒。",
      "把 5 分钟图切回日线或周线视角。",
      "固定一条底线：晚上 10 点后不做任何资金操作。"
    ],
    "jaT": "相場ノイズ過多 — 日足・週足に引き、煽りタイムラインを閉じてください",
    "jaD": "まだ制御可能ですが、リアルタイム通知とSNSノイズが偽の緊急感を作っています。",
    "jaS": "「ノイズは分単位で心を揺らすが、事前に書いたルールは年単位で自分を守る。」",
    "jaL": [
      "今日すぐリアルタイム価格アラート通知をオフにしましょう。",
      "短期足ではなく日足・週足の広い視点に切り替えます。",
      "22時以降は一切の売買操作をしないルールを固定しましょう。"
    ],
    "deT": "Erhöhtes Marktrauschen — Auf Tages-/Wochenchart zoomen & Hype stummschalten",
    "deD": "Dein Impuls ist steuerbar, doch Live-Alerts und Social-Hype erzeugen künstliche Dringlichkeit.",
    "deS": "„Lärm bewegt Kurse im Minutentakt; ruhige schriftliche Regeln schützen mich übers Jahr.“",
    "deL": [
      "Schalte heute alle Echtzeit-Preis-Push-Alerts aus.",
      "Wechsle vom 5-Minuten-Chart auf Tages- oder Wochenansicht.",
      "Halte fest: keine Finanzentscheidungen nach 22 Uhr."
    ],
    "frT": "Bruit de marché élevé — Passez en vue jour/semaine et coupez le hype",
    "frD": "Vos impulsions restent gérables, mais les alertes en direct créent une fausse urgence.",
    "frS": "« Le bruit agite les prix à la minute ; les règles écrites à froid protègent sur l’année. »",
    "frL": [
      "Désactivez dès aujourd’hui les alertes push de prix en temps réel.",
      "Passez des bougies 5 min à une vue journalière ou hebdomadaire.",
      "Fixez une règle simple : aucune décision financière après 22h."
    ],
    "esT": "Ruido de mercado elevado — Pasa a escala semanal y silencia alertas",
    "esD": "Tus impulsos son manejables, pero alertas en tiempo real y marcos de minutos crean falsa urgencia.",
    "esS": "«El ruido mueve el precio al minuto; las reglas serenas protegen el capital al año.»",
    "esL": [
      "Desactiva hoy notificaciones push de alertas de precio.",
      "Aleja los gráficos de velas de 5m a contexto diario o semanal.",
      "Fija regla estricta: cero decisiones financieras tras las 22:00."
    ],
    "ptT": "Ruído de mercado elevado — Abra o gráfico semanal e silencie alertas",
    "ptD": "Seus impulsos ainda estão sob controle, mas alertas em tempo real e tempos gráficos curtos criam falsa urgência.",
    "ptS": "“Ruído move preços por minuto; regras calmas no papel protegem patrimônio ao longo do ano.”",
    "ptL": [
      "Desative hoje notificações push de alerta de preço.",
      "Mude gráficos de 5 minutos para visão diária ou semanal.",
      "Defina regra firme: zero decisões financeiras após as 22h."
    ]
  },
  "high": {
    "enT": "Calm Behavioral Discipline — Process Over Adrenaline",
    "koT": "냉정한 행동 규율 — 아드레날린이 아닌 원칙 중심의 판단",
    "enD": "You are observing market volatility with emotional distance rather than impulsive chasing.",
    "koD": "변동성 속에서도 감정에 휘둘리지 않고 원칙과 거리두기를 잘 유지하고 있습니다.",
    "enS": "\"Skipping an impulsive trade is also a winning decision.\"",
    "koS": "\"충동 매매를 건너뛴 하루도 훌륭한 승리다.\"",
    "enL": [
      "Log one calm non-trade decision you are proud of.",
      "Keep fixed check-in windows (max 2x/day).",
      "Remember: this tool is behavioral self-reflection only, not financial advice."
    ],
    "koL": [
      "오늘 충동을 참고 지킨 원칙 1줄을 기록해 두세요.",
      "시세 확인은 하루 최대 2회 정해진 시간으로만 유지하세요.",
      "참고: 본 도구는 행동심리 자기성찰 도구이며 투자 자문이 아닙니다."
    ],
    "zhT": "冷静行为纪律 — 遵循规则而非肾上腺素",
    "zhD": "你正以平稳客观的距离观察波动，没有被短线狂热或恐慌牵着走。",
    "zhS": "“主动跳过一次冲动操作，本身就是一次漂亮的胜利。”",
    "zhL": [
      "记录 1 次今天成功克制冲动的冷静决定。",
      "保持每天最多 2 次固定查看窗口。",
      "提示：本工具仅为行为心理学自我反思，不构成任何投资建议。"
    ],
    "jaT": "冷静な行動規律 — アドレナリンよりルールを優先できています",
    "jaD": "値動きに振り回されず、落ち着いた距離感を保てています。",
    "jaS": "「衝動的な売買を見送れた一日も、立派な勝利である。」",
    "jaL": [
      "今日衝動を抑えられた冷静な判断を1行記録しておきましょう。",
      "相場確認は1日2回の固定時間枠を維持してください。",
      "注記：本ツールは行動心理セルフチェックであり投資助言ではありません。"
    ],
    "deT": "Ruhige Verhaltensdisziplin — Prozess statt Adrenalin",
    "deD": "Du beobachtest Schwankungen mit klarer emotionaler Distanz statt impulsiv hinterherzujagen.",
    "deS": "„Einen impulsiven Trade auszulassen ist ebenfalls eine gewinnende Entscheidung.“",
    "deL": [
      "Notiere eine ruhige Nicht-Handlung, auf die du stolz bist.",
      "Behalte maximal 2 feste Check-Zeitfenster pro Tag bei.",
      "Hinweis: Bildungsorientierte Verhaltensreflexion, keine Finanzberatung."
    ],
    "frT": "Discipline calme — Processus plutôt qu’adrénaline",
    "frD": "Vous observez la volatilité avec recul sans céder à la poursuite impulsive.",
    "frS": "« Éviter un ordre impulsif est déjà une excellente décision. »",
    "frL": [
      "Notez une décision calme dont vous êtes fier aujourd’hui.",
      "Gardez 2 créneaux de consultation fixes maximum par jour.",
      "Rappel : outil éducatif de psychologie comportementale, pas un conseil financier."
    ],
    "esT": "Disciplina serena — Proceso por encima de adrenalina",
    "esD": "Observas la volatilidad con distancia emocional en lugar de perseguir velas.",
    "esS": "«No entrar en una operación impulsiva también es una decisión ganadora.»",
    "esL": [
      "Anota una buena decisión de NO operar de la que estés orgulloso/a.",
      "Mantén ventanas fijas de revisión (máximo 2 veces al día).",
      "Recuerda: esto es autorreflexión conductual, nunca asesoría financiera."
    ],
    "ptT": "Disciplina calma — Processo acima da adrenalina",
    "ptD": "Você observa a volatilidade com distância emocional em vez de perseguir movimentos.",
    "ptS": "“Deixar de entrar em um trade impulsivo também é uma decisão vencedora.”",
    "ptL": [
      "Registre uma boa decisão de NÃO operar da qual você se orgulha.",
      "Mantenha horários fixos de checagem (máximo 2x/dia).",
      "Lembrete: esta ferramenta é apenas autorreflexão comportamental, não recomendação financeira."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_crypto_fomo_v1";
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
      window.gtag('event', "crypto_fomo_breaker_complete", { tool_slug: "crypto-fomo-revenge-trading-breaker", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/crypto-fomo-revenge-trading-breaker.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "crypto-fomo-revenge-trading-breaker", filename: "dopabrain-crypto-fomo-revenge-trading-breaker-card.png",
        badge: "BEHAVIORAL FINANCE PSYCHOLOGY • FOMO & REVENGE-TRADING BREAKER", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#f59e0b", accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();