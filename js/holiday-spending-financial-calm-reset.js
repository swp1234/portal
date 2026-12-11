/* Year-End Spending Guilt & 2027 Money Calm Triage
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Year-End Spending Guilt & 2027 Money Calm Triage | DopaBrain",
    "metaDesc": "Feeling December gift pressure, inflation fatigue, or January credit-card dread? Triage 5 money-anxiety loops and draft a calm 3-bucket 2027 financial boundary plan locally.",
    "kicker": "2026–2027 FINANCIAL WELLNESS • SPENDING GUILT & MONEY CALM",
    "heroTitle": "Year-End Spending Guilt & 2027 Money Calm Triage",
    "heroLead": "Feeling December gift pressure, inflation fatigue, or January credit-card dread? Triage 5 money-anxiety loops and draft a calm 3-bucket 2027 financial boundary plan locally.",
    "chip1": "5 Money-Stress Loops",
    "chip2": "3-Bucket Calm Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR YEAR-END & JANUARY MONEY STRESS SIGNALS (1 = CALM, 5 = HIGH)",
    "step1Title": "Where is year-end financial pressure hitting hardest right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One concrete 2027 spending cap or subscription cut I will make this week (100% local):",
    "ctaBtn": "Build My 2027 Money Calm Plan",
    "resultBadge": "STEP 2 • YOUR ZERO-SHAME FINANCIAL CLARITY PROTOCOL",
    "noteTitle": "My Concrete Money Boundary",
    "meterLabel": "Financial Calm & Clarity Index",
    "scriptTitle": "Warm, Zero-Awkwardness Script for Gift & Dinner Budgets",
    "stepsTitle": "3 Moves to Calm Year-End Money Anxiety in 15 Minutes",
    "stickyTitle": "Check how financial stress interacts with your overall stress load",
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
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "연말 지출 죄책감 & 2027 재정 안정(머니 캘름) 트리아지 | DopaBrain",
    "metaDesc": "12월 선물·물가 압박과 1월 카드값 불안을 10분 스냅샷과 3버킷 경계선으로 차분히 정리합니다.",
    "kicker": "2026–2027 재정 심리 · 연말 지출 죄책감 & 2027 머니 캘름 트리아지",
    "heroTitle": "연말 지출 죄책감 & 2027 재정 안정(머니 캘름) 트리아지",
    "heroLead": "12월 선물·물가 압박과 1월 카드값 불안을 10분 스냅샷과 3버킷 경계선으로 차분히 정리합니다.",
    "chip1": "5가지 지출 불안",
    "chip2": "3버킷 안정 플랜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 연말 지출·1월 카드값 불안 신호 점검 (1 = 여유, 5 = 매우 불안)",
    "step1Title": "연말연시 재정 스트레스가 가장 크게 느껴지는 부분은 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 정리할 2027년 지출 상한선 또는 구독 해지 1가지 (100% 로컬):",
    "ctaBtn": "내 2027 재정 안정 플랜 만들기",
    "resultBadge": "2단계 • 자책 없는 연말·2027 재정 명료화 프로토콜",
    "noteTitle": "이번 주 실행할 재정 경계",
    "meterLabel": "재정 평온·명료 지수",
    "scriptTitle": "선물·연말 모임 예산을 부담 없이 제안하는 1문장",
    "stepsTitle": "15분 만에 연말연시 돈 불안을 가라앉히는 3단계 실행법",
    "stickyTitle": "재정 스트레스가 전체 스트레스 지수에 미치는 영향을 확인해 볼까요?",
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
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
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
    "title": "年末消费愧疚与2027财务减压分诊器 | DopaBrain",
    "heroTitle": "年末消费愧疚与2027财务减压分诊器",
    "heroLead": "缓解年底送礼压力与一月账单焦虑，本地制定无羞耻的三桶2027财务边界计划。",
    "metaDesc": "缓解年底送礼压力与一月账单焦虑，本地制定无羞耻的三桶2027财务边界计划。"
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
    "title": "年末の出費ストレス＆2027マネー安心トリアージ | DopaBrain",
    "heroTitle": "年末の出費ストレス＆2027マネー安心トリアージ",
    "heroLead": "年末の交際費や1月のカード請求不安を整理し、3バケットの安心予算プランを作ります。",
    "metaDesc": "年末の交際費や1月のカード請求不安を整理し、3バケットの安心予算プランを作ります。"
  },
  "es": {
    "title": "Culpa por Gastos de Fin de Año y Calma Financiera 2027 | DopaBrain",
    "metaDesc": "¿Sientes presión de regalos en diciembre, fatiga por precios o temor al extracto de enero? Ordena 5 bucles de estrés financiero en un plan simple de 3 bloques.",
    "kicker": "BIENESTAR FINANCIERO 2026–2027 • GASTOS Y CALMA ECONÓMICA",
    "heroTitle": "Plan de Calma Financiera ante Gastos de Fin de Año 2027",
    "heroLead": "¿Presión por regalos de diciembre, inflación o miedo a mirar la tarjeta en enero? Revisa 5 bucles de estrés económico y arma tu presupuesto sereno en 3 cubos.",
    "chip1": "5 Bucles de dinero",
    "chip2": "Plan de 3 bloques",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU ESTRÉS FINANCIERO DE FIN DE AÑO (1 = SERENO, 5 = ALTO)",
    "step1Title": "¿Dónde presiona más el bolsillo ahora mismo?",
    "step1Sub": "Tus datos nunca salen de tu navegador local.",
    "inputLabel": "Opcional: Un tope de gasto o cancelación de suscripción que haré esta semana:",
    "ctaBtn": "Crear mi plan de calma financiera 2027",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CLARIDAD ECONÓMICA SIN CULPA",
    "noteTitle": "Mi límite financiero concreto esta semana",
    "meterLabel": "Índice de calma y claridad financiera",
    "scriptTitle": "Guion amable sin incomodidad para regalos o cenas",
    "stepsTitle": "3 pasos para calmar la ansiedad económica en 15 minutos",
    "stickyTitle": "Mira cómo el estrés financiero impacta tu carga global de tensión",
    "stickySub": "Haz gratis el Test de Estrés en 2 minutos",
    "stickyBtn": "Test de estrés →",
    "skip": "Ir a la herramienta",
    "back": "← Los 220 Laboratorios",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar guion",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Guion copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
  },
  "pt": {
    "title": "Culpa nos Gastos de Fim de Ano e Calma Financeira 2027 | DopaBrain",
    "metaDesc": "Sentindo pressão de presentes em dezembro, aperto de preços ou receio da fatura de janeiro? Organize 5 ciclos de estresse num plano simples de 3 potes.",
    "kicker": "SAÚDE FINANCEIRA 2026–2027 • GASTOS E CALMA COM DINHEIRO",
    "heroTitle": "Plano de Calma Financeira nos Gastos de Fim de Ano 2027",
    "heroLead": "Pressão por presentes de fim de ano, inflação ou receio de abrir o app do banco em janeiro? Mapeie 5 gatilhos localmente e organize 3 potes simples.",
    "chip1": "5 Ciclos de estresse",
    "chip2": "Plano de 3 potes",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • CHEQUE SEUS SINAIS DE APERTO FINANCEIRO (1 = CALMO, 5 = ALTO)",
    "step1Title": "Onde a pressão financeira está pesando mais agora?",
    "step1Sub": "Suas respostas permanecem 100% no navegador local.",
    "inputLabel": "Opcional: Um teto de gasto ou corte de assinatura que farei esta semana (100% local):",
    "ctaBtn": "Gerar meu plano de calma financeira 2027",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE CLAREZA FINANCEIRA SEM CULPA",
    "noteTitle": "Meu limite financeiro concreto",
    "meterLabel": "Índice de calma e clareza financeira",
    "scriptTitle": "Fala leve e sem climão para combinar presentes ou jantares",
    "stepsTitle": "3 ações para acalmar a ansiedade financeira em 15 minutos",
    "stickyTitle": "Veja como o estresse financeiro soma na sua carga geral",
    "stickySub": "Faça o Check-up de Estresse gratuito em 2 min",
    "stickyBtn": "Check-up →",
    "skip": "Ir para a ferramenta",
    "back": "← Todos os 220 Laboratórios",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar roteiro",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Marcos psicológicos e referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Roteiro copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!"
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
    "title": "Jahresend-Ausgabenstress & 2027 Finanz-Ruhe-Check | DopaBrain",
    "heroTitle": "Jahresend-Ausgabenstress & 2027 Finanz-Ruhe-Check",
    "heroLead": "Löse Dezember-Geschenkdruck und Januar-Kontostress mit einem ruhigen 3-Töpfe-Plan lokal.",
    "metaDesc": "Löse Dezember-Geschenkdruck und Januar-Kontostress mit einem ruhigen 3-Töpfe-Plan lokal."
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
    "title": "Apaisement Dépenses Fêtes & Budget Calme 2027 | DopaBrain",
    "heroTitle": "Apaisement Dépenses Fêtes & Budget Calme 2027",
    "heroLead": "Calmez la pression des cadeaux et des factures de janvier avec un plan local en 3 enveloppes.",
    "metaDesc": "Calmez la pression des cadeaux et des factures de janvier avec un plan local en 3 enveloppes."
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
    "title": "Финансовое спокойствие: итоги 2026 и план 2027 | DopaBrain",
    "heroTitle": "Финансовое спокойствие: итоги 2026 и план 2027",
    "heroLead": "Снимите тревогу из-за декабрьских трат и соберите спокойный план из 3 корзин на 2027 год.",
    "metaDesc": "Снимите тревогу из-за декабрьских трат и соберите спокойный план из 3 корзин на 2027 год."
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
    "title": "साल के अंत का खर्च तनाव और 2027 मनी काम प्लान | DopaBrain",
    "heroTitle": "साल के अंत का खर्च तनाव और 2027 मनी काम प्लान",
    "heroLead": "दिसंबर के खर्च और जनवरी के बिल तनाव को 3-बकेट बजट से शांत करें।",
    "metaDesc": "दिसंबर के खर्च और जनवरी के बिल तनाव को 3-बकेट बजट से शांत करें।"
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
    "title": "Triase Stres Pengeluaran Akhir Tahun & Tenang 2027 | DopaBrain",
    "heroTitle": "Triase Stres Pengeluaran Akhir Tahun & Tenang 2027",
    "heroLead": "Redakan tekanan belanja Desember & susun rencana keuangan 3 pos yang tenang untuk 2027.",
    "metaDesc": "Redakan tekanan belanja Desember & susun rencana keuangan 3 pos yang tenang untuk 2027."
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
    "title": "Yıl Sonu Harcama Kaygısı ve 2027 Finansal Sakinlik | DopaBrain",
    "heroTitle": "Yıl Sonu Harcama Kaygısı ve 2027 Finansal Sakinlik",
    "heroLead": "Aralık harcama stresini ve Ocak fatura kaygısını 3 bölmeli sakin planla azaltın.",
    "metaDesc": "Aralık harcama stresini ve Ocak fatura kaygısını 3 bölmeli sakin planla azaltın."
  }
};

  var AXES = [
  {
    "id": "statement_avoidance",
    "en": "Ostrich Avoidance — Avoiding opening your banking app because you fear the December total",
    "ko": "명세서 회피(타조 효과) — 12월 합계 보기 두려워 은행·카드 앱을 열지 못함",
    "zh": "账单鸵鸟效应 — 年末花完不敢点开银行和信用卡账单",
    "ja": "明細ダチョウ効果 — 年末の出費が怖くてカード明細を開けない",
    "de": "Kontoauszug-Vermeidung — Angst, nach den Feiertagen den Kontostand zu öffnen",
    "fr": "Effet autruche bancaire — Peur d’ouvrir le relevé de carte après les fêtes",
    "es": "Efecto avestruz — Evitar abrir la app del banco por miedo a ver el saldo de diciembre",
    "pt": "Efeito avestruz — Evitar abrir o aplicativo do banco por medo do total de dezembro"
  },
  {
    "id": "gift_comparison",
    "en": "Gift & Gathering Pressure — Overspending to match others’ holiday generosity or expectations",
    "ko": "선물·모임 체면 지출 — 주변 기대치에 맞추려 예산 밖 지출을 감행함",
    "zh": "送礼面子攀比 — 怕显得小气而超出预算买礼物或请客",
    "ja": "ギフト・交際費の見栄 — ケチに見られたくなくて予算を超えてしまう",
    "de": "Geschenk-Vergleich — Aus Höflichkeit mehr ausgeben als geplant",
    "fr": "Pression des cadeaux — Dépasser son budget par peur de paraître radin",
    "es": "Presión de regalos y encuentros — Gastar de más por igualar expectativas ajenas",
    "pt": "Pressão por presentes e festas — Gastar além da conta para acompanhar os outros"
  },
  {
    "id": "inflation_fatigue",
    "en": "Living-Cost Squeeze — Constant background tension about groceries, rent, and 2027 prices",
    "ko": "물가 피로감 — 식비·주거비와 2027년 생활비 전망에 대한 만성 긴장",
    "zh": "物价疲惫感 — 感觉今年过节样样更贵，心里隐隐发慌",
    "ja": "物価高疲れ — 例年より何でも高く感じ、漠然とした焦りがある",
    "de": "Preis-Erschöpfung — Gefühl, alles sei spürbar teurer geworden",
    "fr": "Fatigue inflation — Impression que tout coûte plus cher, tension sourde",
    "es": "Fatiga del costo de vida — Tensión constante por compras diarias, alquiler y tarifas",
    "pt": "Fadiga do custo de vida — Tensão constante com mercado, moradia e preços altos"
  },
  {
    "id": "late_night_spiral",
    "en": "2 AM Money Rumination — Running worst-case math in your head instead of on paper",
    "ko": "새벽 재정 반추 — 종이에 정리하지 않고 머릿속으로만 최악의 계산을 반복함",
    "zh": "深夜算账焦虑 — 躺床上脑补一月账单压力越想越睡不着",
    "ja": "深夜のお金不安 — 布団の中で1月の引き落としを想像して眠れない",
    "de": "Nächtliches Geldgrübeln — Im Bett über Januar-Rechnungen wachliegen",
    "fr": "Angoisse nocturne — Ruminer les factures de janvier au lit",
    "es": "Cuentas catastróficas a las 2 AM — Hacer sumas de miedo en la cabeza en vez de papel",
    "pt": "Contas às 2h da manhã — Fazer previsões trágicas na cabeça em vez do papel"
  },
  {
    "id": "post_purchase_guilt",
    "en": "Spending Guilt Hangover — Beating yourself up over past purchases instead of planning forward",
    "ko": "지출 후 자책 — 이미 쓴 돈을 곱씹으며 1월 회복 계획을 미룸",
    "zh": "消费后强烈自责 — 买完本该开心的东西却被愧疚感淹没",
    "ja": "購入後の強い罪悪感 — 楽しいはずの出費のあとに自己嫌悪が押し寄せる",
    "de": "Kaufreue & Schuld — Selbstvorwürfe statt Freude nach Feiertagsausgaben",
    "fr": "Culpabilité post-achat — Regrets lourds après des dépenses festives",
    "es": "Resaca de culpa al gastar — Castigarte por compras pasadas en lugar de ajustar hacia adelante",
    "pt": "Ressaca de culpa pós-gasto — Se culpar por compras antigas em vez de ajustar o mês"
  }
];

  var TIERS = {
  "low": {
    "enT": "High Money Tension — Replace Vague Dread With a 10-Minute Numbers Snapshot",
    "koT": "재정 불안 높음 — 막연한 공포를 10분 \"숫자 직면 스냅샷\"으로 바꾸세요",
    "enD": "Unseen numbers always feel 2x scarier in your head than on paper. One 10-minute daytime look plus a calm 3-bucket January recovery plan immediately drops cortisol.",
    "koD": "보지 않은 숫자는 머릿속에서 실제보다 두 배 이상 무섭게 커집니다. 낮 시간에 딱 10분 현황을 적고 3버킷 1월 회복안을 세우면 불안이 즉각 줄어듭니다.",
    "enS": "\"I’m keeping things simple and cozy this season—how about we skip gift exchanges and just grab coffee or do a $20 secret swap?\"",
    "koS": "\"올해 연말은 서로 부담 없이 소박하게 보내고 싶어요. 선물 교환 대신 따뜻한 식사나 2만 원 이하 작은 교환으로 해볼까요?\"",
    "enL": [
      "Open your banking app for 10 minutes in daylight (never at midnight) and list exact totals.",
      "Cancel 2 unused recurring subscriptions right now for an instant 2027 cashflow win.",
      "Set a simple 3-bucket January plan: Essentials, Mini-Debt/Buffer, Guilt-Free Fun."
    ],
    "koL": [
      "밤이 아닌 낮 시간에 딱 10분 앱을 열어 정확한 숫자를 종이에 적으세요.",
      "안 쓰는 정기구독 2개를 지금 바로 해지해 즉각적인 2027년 여유 현금을 만드세요.",
      "1월 예산을 필수·비상금/상환·죄책감 없는 소확행 3버킷으로 단순화하세요."
    ],
    "zhT": "高财务回避压力 — 5 分钟无羞耻看清总数，把模糊恐惧变成 1 张一月计划",
    "zhD": "行为经济学中的“鸵鸟效应”显示：逃避看账单会让想象中的恐惧膨胀两倍。白天花 5 分钟平静记下真实数字，焦虑立刻下降一半（本工具仅作行为心理反思，非理财建议）。",
    "zhS": "“账单数字只是中性事实，不是对我人品的审判。看清事实，我就立刻拿回了主动权。”",
    "zhL": [
      "选明天白天泡杯热茶，花 5 分钟看清实际总额并写在一张纸上。",
      "一月前两周安排轻松有趣的“低消费清冰箱/居家周”平稳回血。",
      "立刻取消 2 个年底不再需要的自动续费订阅。"
    ],
    "jaT": "強いお金の回避ストレス — 5分で事実だけ見て漠然不安を1月プランへ変えましょう",
    "jaD": "行動経済学の「ダチョウ効果」では、明細を見ないほど想像の不安が膨らみます。明るい昼に5分数字を見るだけで心の重荷は半分になります（投資・金融助言ではありません）。",
    "jaS": "「数字は自分を責める採点表ではなく、ただの事実。事実を見た瞬間に主導権は自分へ戻る。」",
    "jaL": [
      "明日の昼に温かい飲み物を用意し、5分だけ明細を確認して紙にメモします。",
      "1月前半はゲーム感覚で楽しむ「軽めの節約・自炊ウィーク」を1週だけ設定しましょう。",
      "不要な定期課金を今日2つ解約して固定費を軽くします。"
    ],
    "deT": "Hoher Geld-Vermeidungsstress — 5-Min-Klarheit ohne Scham statt Kopf-Panik",
    "deD": "Der „Ostrich Effect“ zeigt: Wegschauen verdoppelt die gefühlte Angst. Ein ruhiger 5-Minuten-Blick bei Tageslicht halbiert den Druck sofort (keine Finanzberatung).",
    "deS": "„Zahlen sind neutrale Fakten, kein Urteil über mich. Sobald ich klar hinsehe, habe ich wieder die Kontrolle.“",
    "deL": [
      "Schau morgen bei Tageslicht 5 Minuten ruhig auf die Gesamtsumme – ohne Selbstvorwürfe.",
      "Plane im Januar eine entspannte „Low-Spend-Woche“ zum gemütlichen Ausgleich.",
      "Kündige heute 2 ungenutzte Abos als sofortigen Rückenwind."
    ],
    "frT": "Forte évitement financier — 5 minutes de clarté sans honte pour reprendre la main",
    "frD": "L’effet autruche montre qu’éviter le relevé double l’angoisse imaginée. Un coup d’œil posé de 5 minutes en journée divise le stress par deux (hors conseil financier).",
    "frS": "« Les chiffres sont des faits neutres, pas un jugement sur ma valeur. Voir clair me rend aussitôt le pouvoir d’agir. »",
    "frL": [
      "Regardez calmement le total demain en journée pendant 5 minutes avec une boisson chaude.",
      "Prévoyez une « semaine douce petit budget » en janvier pour rééquilibrer sereinement.",
      "Coupez 2 abonnements dormants dès aujourd’hui."
    ],
    "esT": "Tensión alta — Cambia el miedo vago por una foto real de números en 10 minutos",
    "esD": "Los números ocultos siempre parecen el doble de graves en la mente que en papel. Mirarlos 10 minutos con luz del día y armar 3 bloques para enero baja de inmediato la alerta.",
    "esS": "\"Este año estoy simplificando gastos y cuidando tranquilidad: ¿te parece si omitimos regalos grandes y solo nos vemos a tomar un café o hacemos amigo secreto de tope bajo?\"",
    "esL": [
      "Abre la app bancaria 10 minutos a plena luz del día (nunca de madrugada) y anota totales reales.",
      "Cancela ahora mismo 2 suscripciones sin uso para liberar flujo inmediato en 2027.",
      "Divide enero en 3 bloques simples: Esenciales, Colchón/Deuda mínima y Gustos sin culpa."
    ],
    "ptT": "Tensão alta — Troque o medo vago por um retrato dos números em 10 minutos",
    "ptD": "Números não vistos parecem 2x piores na cabeça do que no papel. Olhar o extrato por 10 minutos de dia e dividir janeiro em 3 potes reduz o alerta na hora.",
    "ptS": "\"Estou mantendo esse fim de ano bem simples por aqui — topa pular troca de presentes caros e só tomar um café juntos ou fazer amigo oculto com limite baixinho?\"",
    "ptL": [
      "Abra os apps bancários por 10 minutos à luz do dia (nunca de madrugada) e anote os totais exatos.",
      "Cancele agora 2 assinaturas paradas para ganhar alívio imediato no caixa de 2027.",
      "Monte janeiro em 3 potes: Essenciais, Dívida/Reserva e Lazer sem culpa."
    ]
  },
  "mid": {
    "enT": "Manageable Squeeze — Pre-Commit Your Cap & Automate One January Reset",
    "koT": "관리 가능한 압박 — 지출 상한선을 먼저 정하고 1월 저축을 자동화하세요",
    "enD": "Setting a single visible ceiling for December removes decision guilt and protects your January peace.",
    "koD": "12월 총액 상한선 하나만 미리 정해 두면 죄책감 없는 소비와 편안한 1월이 동시에 지켜집니다.",
    "enS": "\"I’m focusing on a calm 2027 savings goal, so I’m sticking to a set budget for gatherings this month.\"",
    "koS": "\"2027년 재정 목표를 차분히 지키기 위해 이번 달 모임 예산을 정해 두고 참여하고 있어요.\"",
    "enL": [
      "Use a 24-hour cooling-off rule for any non-essential online cart.",
      "Schedule a 15-minute Sunday Money Admin check once a week.",
      "Automate even a tiny $25/week transfer on Jan 2 to build momentum."
    ],
    "koL": [
      "비필수 온라인 장바구니는 24시간 보류 규칙을 적용하세요.",
      "매주 일요일 15분 재정 점검 루틴을 고정하세요.",
      "1월 2일부터 아주 작은 금액이라도 자동이체를 걸어 추진력을 만드세요."
    ],
    "zhT": "轻度节后紧绷 — 一周轻松简朴节奏即可平滑回正",
    "zhD": "情况完全可控，设定清晰的 1 月小额缓冲就能轻松安心。",
    "zhS": "“温柔调整两周，就能清爽开启 2027。”",
    "zhL": [
      "为剩下来的节日送礼定一个温和透明的上限。",
      "把 1 月前 10 天设为无冲动网购缓冲期。",
      "记住：真正珍贵的回忆往往不靠贵重标价。"
    ],
    "jaT": "中程度の年末引き締め — 1月の軽い調整で十分整います",
    "jaD": "十分コントロール可能です。少しのルール調整で安心して年を越せます。",
    "jaS": "「1月の穏やかな2週間調整で、2027年を気持ちよく整える。」",
    "jaL": [
      "残りの年末年始出費にシンプルな上限を1つ決めます。",
      "1月最初の10日間はネット衝動買いお休み期間にしましょう。",
      "大切な思い出は金額の大小ではないことを思い出してください。"
    ],
    "deT": "Leichte Feiertags-Spannung — Mit einer ruhigen Januar-Woche entspannt ausgleichen",
    "deD": "Alles ist steuerbar; ein kleiner Januar-Puffer bringt rasch Ruhe zurück.",
    "deS": "„Zwei entspannte, bewusste Wochen reichen für einen klaren Start in 2027.“",
    "deL": [
      "Setze für restliche Einkäufe eine klare, freundliche Obergrenze.",
      "Gönne dir 10 Tage ohne spontanes Online-Shopping Anfang Januar.",
      "Erinnere dich: Echte Wärme entsteht durch Zeit, nicht Preisschilder."
    ],
    "frT": "Légère tension post-fêtes — Une semaine simple en janvier suffit à rééquilibrer",
    "frD": "La situation reste maîtrisée ; un petit tampon calme en janvier suffira.",
    "frS": "« Deux semaines conscientes et simples suffisent pour bien lancer 2027. »",
    "frL": [
      "Fixez un plafond clair et serein pour les derniers achats.",
      "Offrez-vous 10 jours sans achats impulsifs début janvier.",
      "Souvenez-vous : les meilleurs souvenirs ne dépendent pas du prix."
    ],
    "esT": "Aprieto manejable — Fija un tope previo y automatiza un ajuste de enero",
    "esD": "Tener un techo claro en diciembre quita culpa al decidir y protege la calma en enero.",
    "esS": "\"Este año priorizo una meta tranquila de ahorro 2027, así que mantengo un tope fijo este mes.\"",
    "esL": [
      "Aplica regla de espera de 24 horas antes de compras online no esenciales.",
      "Agenda una revisión financiera rápida de 15 minutos cada domingo.",
      "Programa el 2 de enero aunque sea una transferencia automática pequeña para crear inercia."
    ],
    "ptT": "Aperto controlável — Trave um teto agora e automatize um ajuste em janeiro",
    "ptD": "Definir um teto visível para dezembro elimina culpa na hora das compras.",
    "ptS": "\"Estou focando numa meta calma de reserva para 2027, então fechei um orçamento fixo para festas.\"",
    "ptL": [
      "Use regra de espera de 24 horas para qualquer carrinho online não essencial.",
      "Faça uma checagem dominical de 15 minutos das contas uma vez por semana.",
      "Automatize no dia 2 de janeiro até um valor pequeno semanal para criar ritmo."
    ]
  },
  "high": {
    "enT": "Grounded Financial Composure — Clear Boundaries & Calm 2027 Outlook",
    "koT": "안정적인 재정 평온 — 명확한 기준과 건강한 2027 전망",
    "enD": "Your spending matches your values without shame spirals. Do a quick annual subscription audit to start 2027 lean.",
    "koD": "불안이나 자책 없이 가치에 맞는 지출 기준을 지키고 있습니다. 연말 구독 정리만 가볍게 더해 보세요.",
    "enS": "\"Clarity beats perfection—every calm check-in builds financial trust with myself.\"",
    "koS": "\"완벽함보다 명료함이 중요하다. 차분한 점검이 나에 대한 재정 신뢰를 만든다.\"",
    "enL": [
      "Audit annual auto-renewals before Dec 31.",
      "Set one joyful, guilt-free mini-budget for January.",
      "Review your 2027 emergency buffer quarterly."
    ],
    "koL": [
      "12월 31일 전 연간 자동결제 항목을 한 번 점검하세요.",
      "1월에 죄책감 없이 즐길 작은 여가 예산을 따로 배정하세요.",
      "분기마다 2027 비상금 버퍼를 가볍게 확인하세요."
    ],
    "zhT": "平静透明的金钱边界 — 安心享受年末温暖",
    "zhD": "你的预算清晰、心态平和，没有被消费内疚或攀比绑架。",
    "zhS": "“清晰的边界让我既能大方分享，也能安稳入眠。”",
    "zhL": [
      "保持当前轻松愉快的消费节奏。",
      "把年末预算的小心得记下来明年直接复用。",
      "无愧疚地享受每一份真心准备的温暖。"
    ],
    "jaT": "穏やかで明確なお金の境界 — 安心して年末年始を楽しめています",
    "jaD": "見栄や罪悪感に振り回されず、納得感のある良いバランスです。",
    "jaS": "「明確な境界があるからこそ、心から贈り物も休息も楽しめる。」",
    "jaL": [
      "今の落ち着いた管理リズムをそのまま保ちましょう。",
      "うまくいった工夫を来年用に1行メモしておきます。",
      "罪悪感なく年末年始の温かな時間を味わってください。"
    ],
    "deT": "Ruhige finanzielle Klarheit — Entspannt durch die Feiertage",
    "deD": "Du bleibst klar in deinen Grenzen und genießt die Zeit ohne Reue.",
    "deS": "„Klare Grenzen erlauben mir Großzügigkeit und ruhigen Schlaf zugleich.“",
    "deL": [
      "Behalte deinen ruhigen, klaren Überblick bei.",
      "Notiere kurz, was dieses Jahr gut funktioniert hat.",
      "Genieße die Feiertage ganz ohne schlechtes Gewissen."
    ],
    "frT": "Sérénité financière claire — Fêtes vécues sans culpabilité",
    "frD": "Vos limites sont claires et vous profitez pleinement sans pression.",
    "frS": "« Des limites claires me permettent d’offrir avec joie et de dormir en paix. »",
    "frL": [
      "Conservez votre suivi simple et apaisé.",
      "Notez une astuce réussie à réutiliser l’an prochain.",
      "Profitez de chaque moment chaleureux l’esprit léger."
    ],
    "esT": "Temple financiero sólido — Límites claros rumbo a 2027",
    "esD": "Tu gasto acompaña tus valores sin espirales de vergüenza. Haz una limpieza rápida de renovaciones anuales.",
    "esS": "\"Claridad gana a perfección: cada revisión serena refuerza mi confianza financiera.\"",
    "esL": [
      "Revisa renovaciones automáticas anuales antes del 31 de diciembre.",
      "Fija un pequeño presupuesto alegre sin culpa para enero.",
      "Revisa tu fondo de imprevistos una vez por trimestre."
    ],
    "ptT": "Equilíbrio financeiro sólido — Limites claros rumo a 2027",
    "ptD": "Seu consumo conversa com seus valores sem culpa. Revise assinaturas anuais antes da virada.",
    "ptS": "\"Clareza vence perfeição — cada revisão calma fortalece minha segurança.\"",
    "ptL": [
      "Audite renovações automáticas anuais antes de 31 de dezembro.",
      "Separe um pequeno orçamento alegre para janeiro sem culpa.",
      "Revise sua reserva de emergência trimestralmente."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_holiday_money_2026_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "holiday_money_2026_complete", {
        tool_slug: "holiday-spending-financial-calm-reset",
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
      var lk = locKey(); lbl.textContent = ax[lk] || ax.en;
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
    var lk = locKey();

    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;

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
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/holiday-spending-financial-calm-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "holiday-spending-financial-calm-reset",
        filename: "dopabrain-holiday-spending-financial-calm-reset-card.png",
        badge: "2026–2027 FINANCIAL WELLNESS • SPENDING GUILT & MONEY CALM",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#10b981",
        accent2: "#0ea5e9"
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