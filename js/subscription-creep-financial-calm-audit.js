/* Silent Subscription Creep & Financial Drag Audit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "chip3": "100% Private (Local)",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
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
    "title": "Silent Subscription Creep & Financial Drag Audit | DopaBrain",
    "metaDesc": "Spot forgotten recurring subscriptions, autopay guilt, and trial traps locally, then run a 15-minute guilt-free cancel sprint.",
    "kicker": "BEHAVIORAL FINANCE CALM • SUBSCRIPTION CREEP AUDIT",
    "heroTitle": "Silent Subscription Creep & Financial Drag Audit",
    "heroLead": "Wincing every time small auto-renewals hit your card? Audit 5 hidden subscription leaks locally and clear mental drag in 15 minutes.",
    "chip1": "5 Autopay Leaks",
    "chip2": "15-Min Cancel Sprint",
    "step1Badge": "STEP 1 • AUDIT SUBSCRIPTION DRAG (1 = CLEAN, 5 = LEAKING)",
    "step1Title": "How much invisible autopay clutter is weighing on your mind right now?",
    "inputLabel": "Optional: 1 recurring charge I will review or cancel today (100% local):",
    "ctaBtn": "Build My 15-Min Cancel Plan",
    "resultBadge": "STEP 2 • YOUR SUBSCRIPTION CLARITY & CANCEL SPRINT",
    "noteTitle": "First Charge to Review Today",
    "meterLabel": "Recurring Spend Clarity",
    "scriptTitle": "14-Day Zero-Guilt Cancel Rule (Resubscribe Only If Missed)",
    "stepsTitle": "3 Moves to Stop Autopay Creep & Reclaim Monthly Cash",
    "stickyTitle": "Feeling weighed down by overall life and money pressure?",
    "stickySub": "Check your stress pattern in 2 minutes (100% private)",
    "stickyBtn": "Stress Check →"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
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
    "title": "숨은 구독료 누수·자동결제 피로 15분 정리 감사 | DopaBrain",
    "metaDesc": "매달 빠져나가는 잊힌 구독료, 무료체험 자동결제, 해지 미루기 피로를 비공개로 점검하고 15분 만에 깔끔히 정리하세요.",
    "kicker": "행동재무 심리 · 숨은 구독료 누수 감사",
    "heroTitle": "숨은 구독료 누수·자동결제 피로 15분 정리 감사",
    "heroLead": "결제 문자가 올 때마다 \"아, 저거 해지해야 하는데\" 하며 찝찝하신가요? 5가지 구독 누수 신호를 점검하고 15분 해지 스프린트를 시작하세요.",
    "chip1": "5가지 자동결제 누수",
    "chip2": "15분 해지 스프린트",
    "step1Badge": "1단계 • 숨은 구독 피로 점검 (1 = 깔끔함, 5 = 누수 심함)",
    "step1Title": "지금 안 쓰는데 자동 결제되는 구독이 마음을 얼마나 무겁게 하나요?",
    "inputLabel": "선택: 오늘 카드 내역에서 바로 해지·점검할 구독 1개 (100% 로컬):",
    "ctaBtn": "내 15분 구독 정리 플랜 보기",
    "resultBadge": "2단계 • 구독 명료도 & 15분 해지 프로토콜",
    "noteTitle": "오늘 바로 정리할 1순위 구독",
    "meterLabel": "고정 지출 통제력 지수",
    "scriptTitle": "14일 미사용 즉시 해지 원칙 (아쉬우면 30초 만에 재가입 가능)",
    "stepsTitle": "고정 지출 누수와 결제 죄책감을 끝내는 3단계 행동",
    "stickyTitle": "돈·업무·일상 스트레스가 전반적으로 겹쳐 있나요?",
    "stickySub": "2분 무료 스트레스 패턴 체크 바로가기",
    "stickyBtn": "스트레스 체크 →"
  },
  "zh": {
    "chip3": "100% 本地隐私",
    "step1Sub": "您的所有选择与笔记均 100% 保存在本地浏览器中，绝不上传任何服务器。",
    "skip": "跳至工具正文",
    "back": "← 225 心理健康实验室",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制话术",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学理论框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本互动工具属于教育科普类自我反思工作区，不构成临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制实用话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 总结卡片！",
    "title": "隐形订阅账单泄漏与财务减负审计 | DopaBrain",
    "metaDesc": "本地排查忘记取消的自动续费、试用陷阱与拖延扣费，15 分钟一次性清理月度隐形支出。",
    "kicker": "行为理财减负 • 订阅泄漏审计",
    "heroTitle": "隐形订阅账单泄漏与财务减负审计",
    "heroLead": "每次收到小额自动扣费短信都隐隐懊恼？本地自查 5 项订阅泄漏信号，15 分钟彻底清理。",
    "chip1": "5 项自动扣费信号",
    "chip2": "15 分钟取消冲刺",
    "step1Badge": "第 1 步 • 评估订阅账单负担（1 = 清晰精简，5 = 严重泄漏）",
    "step1Title": "看不见的自动续费此刻在多大程度上消耗你的心力？",
    "inputLabel": "可选：今天就要检查或取消的 1 项订阅（100% 本地）：",
    "ctaBtn": "生成我的 15 分钟清理方案",
    "resultBadge": "第 2 步 • 你的订阅清晰度与清理计划",
    "noteTitle": "今天优先处理的扣费项",
    "meterLabel": "固定支出掌控指数",
    "scriptTitle": "14 天零内疚取消原则（真需要时 30 秒就能重开）",
    "stepsTitle": "堵住自动续费漏洞的 3 个果断动作",
    "stickyTitle": "最近整体压力和焦虑感偏高吗？",
    "stickySub": "开启 2 分钟免费压力模式自测",
    "stickyBtn": "压力测试 →"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "step1Sub": "入力した回答やメモはブラウザ内のみで処理され、外部サーバーには一切送信されません。",
    "skip": "ツール本文へスキップ",
    "back": "← 225ウェルネスラボ",
    "langLabel": "言語：",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "フレーズをコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己振り返り注記：",
    "discText": "本ツールは教育目的のセルフチェックであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "フレーズをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNGカードを保存しました！",
    "title": "隠れサブスク課金・自動引き落とし15分整理診断 | DopaBrain",
    "metaDesc": "使っていない月額課金や無料トライアルの自動更新漏れをローカルで点検し、15分でスッキリ解約する計画を作ります。",
    "kicker": "行動ファイナンスケア • サブスク整理診断",
    "heroTitle": "隠れサブスク課金・自動引き落とし15分整理診断",
    "heroLead": "利用明細を見るたび「解約しなきゃ」とモヤモヤしていませんか？5つの課金漏れサインを点検し、15分で手放す手順を作ります。",
    "chip1": "5つの課金漏れ",
    "chip2": "15分解約スプリント",
    "step1Badge": "STEP 1 • サブスク疲労を点検（1 = スッキリ、5 = 漏れ多い）",
    "step1Title": "使っていない自動課金が今どれだけ気になっていますか？",
    "inputLabel": "任意：今日チェック・解約するサブスクを1つメモ（100%ローカル）：",
    "ctaBtn": "15分解約プランを作成",
    "resultBadge": "STEP 2 • 支出クリア度＆解約スプリント計画",
    "noteTitle": "今日見直す1件目の課金",
    "meterLabel": "固定費コントロール指数",
    "scriptTitle": "14日未利用なら即解約ルール（必要なら30秒で再契約できる）",
    "stepsTitle": "自動引き落としのモヤモヤを断つ3ステップ",
    "stickyTitle": "仕事やお金など全体のストレス傾向も確認しませんか？",
    "stickySub": "2分で終わる無料ストレスチェックへ",
    "stickyBtn": "ストレス診断 →"
  },
  "es": {
    "chip3": "100% Privado (Local)",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador — no se envía ningún dato personal.",
    "skip": "Ir a la herramienta",
    "back": "← Los 225 Laboratorios",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar guion",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no un diagnóstico clínico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Guion copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "title": "Auditoría de Suscripciones Silenciosas y Calma Financiera | DopaBrain",
    "metaDesc": "Detecta pagos recurrentes olvidados, pruebas gratuitas y cargos automáticos de forma local y cancélalos en 15 minutos sin culpa.",
    "kicker": "CALMA FINANCIERA • AUDITORÍA DE SUSCRIPCIONES",
    "heroTitle": "Auditoría de Suscripciones Silenciosas y Calma Financiera",
    "heroLead": "¿Te incomoda ver microcargos automáticos cada mes por apps que apenas abres? Audita 5 fugas locales y limpia tus cobros en 15 minutos.",
    "chip1": "5 fugas recurrentes",
    "chip2": "Sprint de 15 min",
    "step1Badge": "PASO 1 • MIDE TU CARGA DE SUSCRIPCIONES (1 = CLARO, 5 = DESBORDADO)",
    "step1Title": "¿Cuánto peso mental te generan los cobros automáticos invisibles?",
    "inputLabel": "Opcional: 1 suscripción que revisaré o cancelaré hoy (100% local):",
    "ctaBtn": "Generar mi sprint de 15 minutos",
    "resultBadge": "PASO 2 • TU PLAN DE CLARIDAD Y CANCELACIÓN",
    "noteTitle": "Primer cargo a revisar hoy",
    "meterLabel": "Claridad de gastos fijos",
    "scriptTitle": "Regla de 14 días sin culpa (si la extrañas, vuelves en 30 segundos)",
    "stepsTitle": "3 pasos rápidos para frenar el goteo automático",
    "stickyTitle": "¿Sientes presión general por dinero o sobrecarga diaria?",
    "stickySub": "Evalúa tu patrón de estrés en 2 minutos",
    "stickyBtn": "Test de Estrés →"
  },
  "pt": {
    "chip3": "100% Privado (Local)",
    "step1Sub": "Suas respostas ficam 100% privadas no navegador local — nenhum dado pessoal é enviado.",
    "skip": "Ir para a ferramenta",
    "back": "← Todos os 225 Laboratórios",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar cartão resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar roteiro",
    "shareBtn": "Compartilhar ferramenta",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Marcos psicológicos e referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Roteiro copiado!",
    "shared": "Link copiado!",
    "savedCard": "Cartão PNG 1080×1920 salvo!",
    "title": "Auditoria de Assinaturas Ocultas e Calma Financeira | DopaBrain",
    "metaDesc": "Identifique cobranças recorrentes esquecidas e testes grátis vencidos localmente e faça uma limpeza em 15 minutos.",
    "kicker": "FINANÇAS COM CALMA • AUDITORIA DE ASSINATURAS",
    "heroTitle": "Auditoria de Assinaturas Ocultas e Calma Financeira",
    "heroLead": "Sente um incômodo toda vez que cai uma cobrança automática na fatura? Audite 5 vazamentos no navegador e limpe tudo em 15 minutos.",
    "chip1": "5 vazamentos comuns",
    "chip2": "Sprint de 15 min",
    "step1Badge": "PASSO 1 • AUDITE SUAS ASSINATURAS (1 = ENXUTO, 5 = VAZANDO)",
    "step1Title": "Quanto peso mental essas cobranças silenciosas geram hoje?",
    "inputLabel": "Opcional: 1 assinatura que vou revisar ou cancelar hoje (100% local):",
    "ctaBtn": "Montar meu sprint de 15 minutos",
    "resultBadge": "PASSO 2 • SEU PLANO DE CLAREZA FINANCEIRA",
    "noteTitle": "Primeira cobrança para revisar hoje",
    "meterLabel": "Clareza de gastos recorrentes",
    "scriptTitle": "Regra dos 14 dias sem culpa (se sentir falta, reativa em 30s)",
    "stepsTitle": "3 ações práticas para estancar cobranças silenciosas",
    "stickyTitle": "Sentindo sobrecarga geral com finanças e rotina?",
    "stickySub": "Faça o teste rápido de estresse em 2 min",
    "stickyBtn": "Teste de Estresse →"
  },
  "de": {
    "chip3": "100 % Lokal & Privat",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal in deinem Browser – es werden keine persönlichen Daten gesendet.",
    "skip": "Zum Tool springen",
    "back": "← Alle 225 Wellness-Labs",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Skript kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufige Fragen (FAQ)",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der bildungsorientierten Selbstreflexion und ersetzt keine medizinische Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "title": "Abo-Schleicheffekt & Finanzruhe-Audit | DopaBrain",
    "metaDesc": "Finde vergessene Dauerabos, Testabo-Fallen und stille Abbuchungen lokal und räume sie in einem 15-Minuten-Sprint auf.",
    "kicker": "FINANZKlarheit • ABO-CHECK",
    "heroTitle": "Abo-Schleicheffekt & Finanzruhe-Audit",
    "heroLead": "Zuckst du bei kleinen Monatsabbuchungen für kaum genutzte Apps zusammen? Prüfe 5 Abo-Lecks lokal und kläre sie in 15 Minuten.",
    "chip1": "5 Abo-Lecks",
    "chip2": "15-Min-Sprint",
    "step1Badge": "SCHRITT 1 • ABO-BALLAST PRÜFEN (1 = KLAR, 5 = ÜBERLADEN)",
    "step1Title": "Wie sehr drücken unsichtbare Dauerabbuchungen gerade aufs Gemüt?",
    "inputLabel": "Optional: 1 Abo, das ich heute direkt prüfe oder kündige (100 % lokal):",
    "ctaBtn": "Meinen 15-Min-Kündigungsplan bauen",
    "resultBadge": "SCHRITT 2 • DEIN KLARHEITS- & KÜNDIGUNGSPLAN",
    "noteTitle": "Mein erster Abo-Check heute",
    "meterLabel": "Fixkosten-Klarheitsindex",
    "scriptTitle": "14-Tage-ohne-Reue-Regel (Bei Bedarf in 30s neu buchbar)",
    "stepsTitle": "3 Schritte für ruhige Finanzen ohne stille Abbuchungen",
    "stickyTitle": "Spürst du insgesamt hohen Alltags- oder Finanzdruck?",
    "stickySub": "Kostenlosen 2-Minuten-Stresscheck öffnen",
    "stickyBtn": "Stresscheck →"
  },
  "fr": {
    "chip3": "100 % Local & Privé",
    "step1Sub": "Toutes vos réponses restent 100 % privées dans votre navigateur local — aucune donnée n’est envoyée.",
    "skip": "Aller à l’outil",
    "back": "← Les 225 Labos Bien-Être",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Note éditoriale d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif d’auto-réflexion, et non un diagnostic clinique.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "title": "Audit des Abonnements Fantômes & Sérénité Financière | DopaBrain",
    "metaDesc": "Repérez prélèvements oubliés et essais expirés localement et faites le ménage en 15 minutes sans culpabilité.",
    "kicker": "CALME FINANCIER • AUDIT ABONNEMENTS",
    "heroTitle": "Audit des Abonnements Fantômes & Sérénité Financière",
    "heroLead": "Agacé par des micro-prélèvements mensuels sur des applis oubliées ? Évaluez 5 fuites localement et libérez votre esprit en 15 min.",
    "chip1": "5 fuites fréquentes",
    "chip2": "Sprint 15 min",
    "step1Badge": "ÉTAPE 1 • MESUREZ VOTRE POIDS D’ABONNEMENTS (1 = ÉPURÉ, 5 = FUITES)",
    "step1Title": "Combien ces prélèvements silencieux pèsent-ils sur votre tranquillité ?",
    "inputLabel": "Optionnel : 1 abonnement que je vérifie ou résilie aujourd’hui (100 % local) :",
    "ctaBtn": "Créer mon sprint de résiliation 15 min",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE CLARTÉ BUDGÉTAIRE",
    "noteTitle": "Premier prélèvement à vérifier aujourd’hui",
    "meterLabel": "Indice de maîtrise des prélèvements",
    "scriptTitle": "Règle des 14 jours sans regret (réabonnement en 30s si besoin)",
    "stepsTitle": "3 gestes simples pour stopper l’hémorragie silencieuse",
    "stickyTitle": "Vous ressentez une pression globale au quotidien ?",
    "stickySub": "Faites votre bilan de stress gratuit en 2 min",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "chip3": "100% локально",
    "step1Sub": "Все ответы остаются на 100% в вашем браузере и никуда не отправляются.",
    "skip": "Перейти к инструменту",
    "back": "← Все 225 практик",
    "langLabel": "Язык:",
    "resetBtn": "Сбросить",
    "storyBtn": "Сохранить карточку 1080×1920 (PNG)",
    "copyBtn": "Копировать фразу",
    "shareBtn": "Поделиться",
    "faqTitle": "Частые вопросы",
    "refTitle": "Научные источники и модели",
    "discTitle": "Примечание:",
    "discText": "Интерактивный инструмент для образовательной саморефлексии — не медицинский диагноз.",
    "privacy": "Конфиденциальность",
    "terms": "Условия",
    "copied": "Фраза скопирована!",
    "shared": "Ссылка скопирована!",
    "savedCard": "PNG-карточка 1080×1920 сохранена!",
    "title": "Аудит скрытых подписок и финансового спокойствия | DopaBrain",
    "heroTitle": "Аудит скрытых подписок и финансового спокойствия",
    "heroLead": "Найдите забытые автосписания и снимите фоновый стресс за 15 минут.",
    "metaDesc": "Найдите забытые автосписания и снимите фоновый стресс за 15 минут."
  },
  "hi": {
    "chip3": "100% लोकल प्राइवेट",
    "step1Sub": "आपके सभी उत्तर 100% आपके लोकल ब्राउज़र में रहते हैं—कोई भी निजी डेटा बाहर नहीं जाता।",
    "skip": "टूल पर जाएँ",
    "back": "← सभी 225 वेलनेस लैब",
    "langLabel": "भाषा:",
    "resetBtn": "रीसेट",
    "storyBtn": "1080×1920 कार्ड सहेजें (PNG)",
    "copyBtn": "स्क्रिप्ट कॉपी करें",
    "shareBtn": "टूल शेयर करें",
    "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
    "refTitle": "मनोवैज्ञानिक संदर्भ",
    "discTitle": "संपादकीय सूचना:",
    "discText": "यह शैक्षिक आत्म-चिंतन उपकरण है—चिकित्सकीय निदान नहीं।",
    "privacy": "गोपनीयता",
    "terms": "शर्तें",
    "copied": "स्क्रिप्ट कॉपी हो गई!",
    "shared": "टूल लिंक कॉपी हो गया!",
    "savedCard": "1080×1920 PNG कार्ड सहेजा गया!",
    "title": "छिपे सब्सक्रिप्शन लीक और वित्तीय शांति ऑडिट | DopaBrain",
    "heroTitle": "छिपे सब्सक्रिप्शन लीक और वित्तीय शांति ऑडिट",
    "heroLead": "अनचाहे ऑटोपे सब्सक्रिप्शन की पहचान करें और 15-मिनट कैंसल स्प्रिंट से बोझ हल्का करें।",
    "metaDesc": "अनचाहे ऑटोपे सब्सक्रिप्शन की पहचान करें और 15-मिनट कैंसल स्प्रिंट से बोझ हल्का करें।"
  },
  "id": {
    "chip3": "100% Privat Lokal",
    "step1Sub": "Semua jawaban tetap 100% privat di browser lokal Anda—tidak ada data pribadi yang dikirim.",
    "skip": "Lompat ke alat",
    "back": "← Semua 225 Wellness Lab",
    "langLabel": "Bahasa:",
    "resetBtn": "Atur Ulang",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin Teks",
    "shareBtn": "Bagikan Alat",
    "faqTitle": "Pertanyaan Umum",
    "refTitle": "Kerangka Psikologi & Referensi",
    "discTitle": "Catatan Editorial:",
    "discText": "Alat refleksi diri edukatif—bukan diagnosis medis.",
    "privacy": "Privasi",
    "terms": "Ketentuan",
    "copied": "Teks disalin!",
    "shared": "Tautan alat disalin!",
    "savedCard": "Kartu PNG 1080×1920 tersimpan!",
    "title": "Audit Kebocoran Langganan & Ketenangan Finansial | DopaBrain",
    "heroTitle": "Audit Kebocoran Langganan & Ketenangan Finansial",
    "heroLead": "Lacak tagihan langganan otomatis yang jarang dipakai dan hentikan dalam sprint 15 menit.",
    "metaDesc": "Lacak tagihan langganan otomatis yang jarang dipakai dan hentikan dalam sprint 15 menit."
  },
  "tr": {
    "chip3": "%100 Yerel Gizli",
    "step1Sub": "Tüm yanıtlarınız %100 yerel tarayıcınızda kalır; hiçbir kişisel veri sunucuya gönderilmez.",
    "skip": "Araca geç",
    "back": "← Tüm 225 Wellness Lab",
    "langLabel": "Dil:",
    "resetBtn": "Sıfırla",
    "storyBtn": "1080×1920 Özet Kartı Kaydet (PNG)",
    "copyBtn": "Metni Kopyala",
    "shareBtn": "Aracı Paylaş",
    "faqTitle": "Sık Sorulan Sorular",
    "refTitle": "Psikolojik Çerçeveler ve Kaynaklar",
    "discTitle": "Editoryal Uyarı:",
    "discText": "Bu araç eğitici öz-yansıtma amaçlıdır; tıbbi tanı yerine geçmez.",
    "privacy": "Gizlilik",
    "terms": "Koşullar",
    "copied": "Metin kopyalandı!",
    "shared": "Araç bağlantısı kopyalandı!",
    "savedCard": "1080×1920 PNG kart kaydedildi!",
    "title": "Gizli Abonelik Sızıntısı ve Finansal Huzur Denetimi | DopaBrain",
    "heroTitle": "Gizli Abonelik Sızıntısı ve Finansal Huzur Denetimi",
    "heroLead": "Fark edilmeyen otomatik ödemeleri saptayın ve 15 dakikalık iptal sprintiyle rahatlayın.",
    "metaDesc": "Fark edilmeyen otomatik ödemeleri saptayın ve 15 dakikalık iptal sprintiyle rahatlayın."
  }
};

  var AXES = [
  {
    "id": "mystery_charges",
    "en": "Statement Blindspots — Seeing recurring charges you cannot immediately identify",
    "ko": "명세서 블라인드 — 카드 내역에 익숙하지 않은 소액 정기 결제가 보임",
    "zh": "账单盲区 — 看到定期扣费却一时想不起是什么服务",
    "ja": "明細の盲点 — 見覚えが曖昧な少額の定期課金が毎月引かれている",
    "de": "Konto-Blindfleck — Wiederkehrende Kleinstbeträge, die man kaum zuordnen kann",
    "fr": "Angles morts — Voir des prélèvements récurrents difficiles à identifier",
    "es": "Cargos difusos — Ver cobros recurrentes que cuesta identificar al instante",
    "pt": "Cobranças opacas — Ver débitos mensais que você nem lembra do que são"
  },
  {
    "id": "sunk_guilt",
    "en": "Aspirational Guilt — Keeping fitness, course, or productivity plans \"just in case\"",
    "ko": "이상주의 유지 — \"다음 주엔 쓰겠지\" 하며 안 쓰는 강의·운동·툴 구독을 계속 둠",
    "zh": "“万一会用”内疚 — 留着健身、课程或效率会员只因不想承认没在用",
    "ja": "「いつか使う」罪悪感 — 使わない学習や運動の課金をやめられず放置している",
    "de": "Vorsatz-Schuld — Kurse oder Fitness-Abos „für alle Fälle“ weiterzahlen",
    "fr": "Culpabilité du « au cas où » — Garder des applis inutilisées par espoir",
    "es": "Culpa aspiracional — Mantener cursos o apps sin uso \"por si acaso\" los retomas",
    "pt": "Culpa do \"vai que uso\" — Manter cursos ou apps parados esperando voltar"
  },
  {
    "id": "cancel_friction",
    "en": "Cancel Procrastination — Putting off cancellation because finding the button feels annoying",
    "ko": "해지 귀찮음 미루기 — 해지 메뉴 찾기가 번거로워 몇 달째 다음 달로 넘김",
    "zh": "退订拖延 — 因为找不到取消入口而连续多月多付钱",
    "ja": "解約先延ばし — 解約ページを探すのが面倒で何ヶ月も先送りしている",
    "de": "Kündigungs-Aufschub — Abos weiterlaufen lassen, weil der Button versteckt ist",
    "fr": "Procrastination de résiliation — Reporter faute de trouver le bouton",
    "es": "Pereza de cancelar — Posponer meses la baja porque el proceso es molesto",
    "pt": "Adiamento da baixa — Deixar rolar por meses só pela preguiça de cancelar"
  },
  {
    "id": "tier_bloat",
    "en": "Plan Over-Sizing — Paying for Pro/Family tiers when free or basic plans cover your use",
    "ko": "상위 요금제 과잉 — 무료나 기본 플랜으로 충분한데 관성으로 프로 요금제를 유지함",
    "zh": "套餐冗余 — 免费版已够用却惯性续费高级/家庭版",
    "ja": "プラン過剰 — 無料や下位プランで十分なのに上位プランのままにしている",
    "de": "Tarif-Übergröße — Pro-Paket zahlen, obwohl Basis oder Free völlig reicht",
    "fr": "Surdimensionnement — Payer une formule Pro alors que le gratuit suffirait",
    "es": "Plan sobredimensionado — Pagar versión Pro cuando la básica o gratis basta",
    "pt": "Plano exagerado — Pagar nível Pro quando o gratuito ou básico resolve"
  },
  {
    "id": "trial_drift",
    "en": "Trial Auto-Renewal — Forgetting free-trial end dates and absorbing surprise renewals",
    "ko": "무료체험 자동 전환 — 체험 종료일을 놓쳐 원치 않는 첫 달·연간 결제가 나간 적 있음",
    "zh": "试用期自动扣款 — 忘记免费试用截止日被自动扣走首月或年费",
    "ja": "無料体験の自動課金 — 解約期限を忘れて望まない請求が発生したことがある",
    "de": "Testabo-Falle — Kündigungsfrist verpasst und ungewollt Jahresbetrag gezahlt",
    "fr": "Piège d’essai gratuit — Oublier la fin d’essai et subir le renouvellement",
    "es": "Renovación sorpresa — Olvidar el fin de pruebas gratis y pagar el ciclo completo",
    "pt": "Renovação de teste grátis — Esquecer o prazo e levar cobrança inesperada"
  }
];

  var TIERS = {
  "low": {
    "enT": "High Subscription Drag — Run a 15-Minute Statement Sweep Today",
    "enD": "Invisible recurring charges quietly bleed both cash and mental bandwidth. One 15-minute calendar sweep saves months of background friction.",
    "enS": "\"If I didn’t open it in the last 14 days, I cancel today—if I miss it, I can rejoin in 30 seconds.\"",
    "enL": [
      "Open your last 30 days of card/App Store charges and highlight every recurring item.",
      "Cancel 2 unused or overlapping subscriptions immediately.",
      "Set a calendar alert for the day you sign up for any new free trial."
    ],
    "koT": "구독 누수 고부하 — 오늘 딱 15분 명세서 일괄 정리를 실행하세요",
    "koD": "소액 자동결제는 돈보다 \"정리해야 하는데\"라는 심리적 부채를 더 크게 남깁니다. 오늘 15분만 투자하면 몇 달치 찝찝함이 사라집니다.",
    "koS": "\"최근 14일 동안 안 썼다면 오늘 바로 해지한다. 진짜 필요하면 30초 만에 다시 결제하면 된다.\"",
    "koL": [
      "최근 30일 카드·앱스토어 내역을 열어 정기 결제 항목을 모두 표시하세요.",
      "역할이 겹치거나 14일간 안 쓴 구독 2개를 지금 즉시 해지하세요.",
      "앞으로 무료체험 신청 즉시 캘린더에 D-2 해지 알람을 등록하세요."
    ],
    "zhT": "高订阅拖累 — 今天立刻做一次 15 分钟账单清扫",
    "zhD": "隐形自动扣款不仅浪费钱，还制造持续的心理内疚。花 15 分钟集中清理即可彻底松绑。",
    "zhS": "“过去 14 天没打开过的付费项目今天就退订；真想用时 30 秒还能再开。”",
    "zhL": [
      "打开最近 30 天银行卡/应用商店账单标出所有定期扣费。",
      "立刻取消 2 个闲置或功能重复的订阅。",
      "今后开启任何免费试用时当场设置提前 2 天日历提醒。"
    ],
    "jaT": "サブスク漏れ高負荷 — 今日15分の明細スキャンを一気に実行",
    "jaD": "少額の自動課金は家計だけでなく「解約しなきゃ」という脳のメモリも奪います。15分の棚卸しで数ヶ月分の負担が消えます。",
    "jaS": "「直近14日使っていないなら今日解約する。本当に必要なら30秒で再契約できる。」",
    "jaL": [
      "過去30日のカード・アプリストア明細で定期課金をすべて拾い出す。",
      "使っていない、または重複しているサブスクを今すぐ2つ解約する。",
      "今後は無料体験を入れた瞬間に終了2日前のリマインダーを設定する。"
    ],
    "esT": "Fuga alta de suscripciones — Haz un barrido de 15 min hoy mismo",
    "esD": "Los cobros automáticos drenan dinero y energía mental por igual. Una limpieza de 15 minutos elimina meses de fricción silenciosa.",
    "esS": "\"Si no lo abrí en 14 días, cancelo hoy; si lo extraño, vuelvo en 30 segundos.\"",
    "esL": [
      "Revisa tus últimos 30 días de tarjeta/tienda de apps y marca todo cargo fijo.",
      "Cancela de inmediato 2 suscripciones repetidas o sin uso.",
      "Crea una alarma en el calendario el mismo día que inicies cualquier prueba gratis."
    ],
    "ptT": "Alto vazamento recorrente — Faça uma varredura de 15 min hoje",
    "ptD": "Cobranças automáticas corroem dinheiro e espaço mental. Uma checagem de 15 minutos elimina meses de incômodo.",
    "ptS": "\"Se não abri nos últimos 14 dias, cancelo hoje — se fizer falta, reativo em 30 segundos.\"",
    "ptL": [
      "Abra os últimos 30 dias da fatura/loja de apps e liste todo valor fixo.",
      "Cancele imediatamente 2 assinaturas paradas ou duplicadas.",
      "Agende um alerta no calendário no minuto em que iniciar qualquer teste grátis."
    ],
    "deT": "Hoher Abo-Ballast — Starte heute den 15-Minuten-Konto-Sweep",
    "deD": "Stille Abbuchungen kosten Geld und mentale Energie. Ein einziger 15-Minuten-Durchgang spart Monate an Unbehagen.",
    "deS": "„Was ich 14 Tage nicht geöffnet habe, kündige ich heute — bei Bedarf buche ich es in 30s neu.“",
    "deL": [
      "Prüfe deine letzten 30 Tage Konto-/App-Store-Buchungen auf Dauerposten.",
      "Kündige sofort 2 ungenutzte oder doppelte Abos.",
      "Setze bei jedem neuen Testabo sofort eine Kalender-Erinnerung."
    ],
    "frT": "Forte dérive d’abonnements — Faites un tri de 15 minutes aujourd’hui",
    "frD": "Les prélèvements silencieux pèsent sur le budget et l’esprit. Un tri ciblé de 15 minutes vous libère pour des mois.",
    "frS": "« Pas ouvert depuis 14 jours = résilié aujourd’hui ; si ça me manque, je réactive en 30s. »",
    "frL": [
      "Parcourez vos 30 derniers jours de relevés et repérez chaque prélèvement fixe.",
      "Résiliez dès maintenant 2 abonnements inutilisés ou redondants.",
      "Ajoutez une alerte agenda dès l’activation de tout nouvel essai gratuit."
    ]
  },
  "mid": {
    "enT": "Moderate Creep — Trim Overlapping Tiers & Lock Quarterly Audits",
    "enD": "Your baseline is manageable, with a few legacy plans coasting on inertia. One quarterly check keeps leaks out.",
    "enS": "\"Every paid plan earns its seat every 90 days or steps down to free.\"",
    "enL": [
      "Downgrade 1 Pro tier to basic or free for 30 days as a test.",
      "Consolidate cloud/AI/media tools where two apps do the same job.",
      "Put a 15-min \"Subscription Audit\" event on your calendar every 90 days."
    ],
    "koT": "중간 수준 구독 비대화 — 중복 요금제 낮추기 & 분기별 점검 고정",
    "koD": "전체 관리는 양호하지만 관성으로 유지 중인 상위 요금제가 몇 개 보입니다. 분기당 15분 점검이면 충분합니다.",
    "koS": "\"모든 유료 구독은 90일마다 내 실사용으로 가치를 증명하거나 무료 플랜으로 내려간다.\"",
    "koL": [
      "가장 덜 쓰는 프로 요금제 1개를 30일간 무료/기본 플랜으로 내려 보세요.",
      "기능이 겹치는 AI·클라우드·미디어 구독을 1개로 통합하세요.",
      "90일마다 15분 \"구독 점검\" 일정을 캘린더에 고정하세요."
    ],
    "zhT": "轻度订阅膨胀 — 降级冗余套餐并固定季度检查",
    "zhD": "你的整体控制不错，但仍有几项靠惯性续费的高阶套餐。每季度花 15 分钟复盘即可守住底线。",
    "zhS": "“每项付费订阅每 90 天都必须证明价值，否则降回免费版。”",
    "zhL": [
      "选 1 个高阶会员试降级到基础或免费版 30 天。",
      "合并功能重叠的云盘、AI 或影音订阅。",
      "每 90 天在日历中固定一次 15 分钟“订阅审计”。"
    ],
    "jaT": "中程度のサブスク肥大 — 重複プランを下げて四半期チェックへ",
    "jaD": "全体は保てていますが慣性で続く上位プランがいくつかあります。90日に1回の15分見直しで漏れを防げます。",
    "jaS": "「有料プランは90日ごとに利用価値を証明するか、無料プランへ戻す。」",
    "jaL": [
      "あまり使わないProプランを1つ、30日だけ無料/下位へ変更してみる。",
      "役割が重複する動画・AI・クラウドを1つに絞る。",
      "90日ごとに15分の「サブスク棚卸し」を予定に入れる。"
    ],
    "esT": "Fuga moderada — Baja planes sobredimensionados y audita cada 90 días",
    "esD": "Tu control general es bueno, con algunos planes activos por inercia. Una revisión trimestral evita el goteo.",
    "esS": "\"Cada suscripción paga gana su lugar cada 90 días o baja a plan gratuito.\"",
    "esL": [
      "Baja 1 plan Pro a básico o gratis por 30 días como prueba.",
      "Unifica herramientas duplicadas de nube, IA o streaming.",
      "Agenda 15 minutos de auditoría fija cada trimestre."
    ],
    "ptT": "Vazamento moderado — Reduza planos exagerados e revise a cada 90 dias",
    "ptD": "Sua base está sob controle, com alguns planos mantidos por inércia. Uma checagem trimestral mantém tudo enxuto.",
    "ptS": "\"Toda assinatura paga prova seu valor a cada 90 dias ou volta ao plano grátis.\"",
    "ptL": [
      "Rebaixe 1 plano Pro para básico/grátis por 30 dias para testar.",
      "Consolide ferramentas repetidas de nuvem, IA ou mídia.",
      "Crie um lembrete de 15 minutos a cada 90 dias para revisar faturas."
    ],
    "deT": "Moderater Schleicheffekt — Über-Tarife stutzen & Quartals-Check fixieren",
    "deD": "Deine Basis stimmt, einzelne Alt-Abos laufen aus Trägheit weiter. Ein Check alle 90 Tage hält alles sauber.",
    "deS": "„Jedes bezahlte Abo beweist alle 90 Tage seinen Nutzen – sonst geht es auf Free zurück.“",
    "deL": [
      "Stufe 1 Pro-Tarif testweise für 30 Tage auf Basis/Free herunter.",
      "Führe doppelte Cloud-, KI- oder Streaming-Abos zusammen.",
      "Trage alle 90 Tage einen 15-Minuten-Abo-Check ein."
    ],
    "frT": "Dérive modérée — Allégez les formules Pro et auditez tous les 90 jours",
    "frD": "Votre gestion reste saine, avec quelques formules conservées par inertie. Un point trimestriel suffit à garder le cap.",
    "frS": "« Chaque abonnement payant justifie sa place tous les 90 jours ou repasse en gratuit. »",
    "frL": [
      "Passez 1 formule Pro en basique ou gratuit pendant 30 jours pour tester.",
      "Fusionnez les outils doublons (cloud, IA, streaming).",
      "Planifiez un audit de 15 minutes tous les trimestres."
    ]
  },
  "high": {
    "enT": "Lean Financial Clarity — High Awareness & Zero Autopay Bloat",
    "enD": "You keep recurring commitments intentional and light. Maintain your clean single-card tracking habit.",
    "enS": "\"My recurring spend funds tools I actively love, never forgotten trials.\"",
    "enL": [
      "Keep all recurring bills on 1 dedicated card or virtual tag for instant visibility.",
      "Celebrate annual savings by redirecting unused fees to savings or joy.",
      "Keep the 14-day rule before adding any new monthly plan."
    ],
    "koT": "높은 구독 명료도 — 불필요한 누수 없이 깔끔하게 통제 중입니다",
    "koD": "고정 지출을 의도적으로 가볍게 유지하고 계십니다. 단일 결제 수단 관리와 정기 점검 습관을 이어가세요.",
    "koS": "\"내 정기 결제는 내가 실제로 아끼고 쓰는 도구에만 쓰인다.\"",
    "koL": [
      "모든 정기 결제는 한눈에 보이도록 전용 카드 1장에 모아 두세요.",
      "아낀 구독료는 비상금이나 기분 좋은 경험 예산으로 돌려주세요.",
      "새 구독 추가 전 14일 실사용 원칙만 유지하세요."
    ],
    "zhT": "高财务清晰度 — 几乎无隐形订阅浪费",
    "zhD": "你的定期支出非常清醒轻盈。继续保持单一账单追踪和克制加购的好习惯。",
    "zhS": "“我的每一笔自动扣费都流向我真心热爱并使用的工具。”",
    "zhL": [
      "把所有周期性扣款集中到同一张卡或虚拟卡便于一眼查看。",
      "把省下的续费金额转入储蓄或高质量体验基金。",
      "新增任何月费前继续坚持 14 天实用原则。"
    ],
    "jaT": "高い支出クリア度 — ムダなサブスク漏れがありません",
    "jaD": "固定費を意識的かつ軽やかに管理できています。専用カードでの一元管理とルールを続けましょう。",
    "jaS": "「私の定期支払いは、本当に愛用しているツールだけに使う。」",
    "jaL": [
      "すべてのサブスク決済を1枚のカードに集約して視認性を保つ。",
      "節約できた固定費を貯蓄や心地よい体験へ回す。",
      "新規課金前の14日間見極めルールを続ける。"
    ],
    "esT": "Alta claridad financiera — Cero lastre de suscripciones ocultas",
    "esD": "Mantienes tus compromisos fijos ligeros e intencionales. Conserva tu sistema limpio de seguimiento.",
    "esS": "\"Mis pagos recurrentes financian solo herramientas que uso y disfruto de verdad.\"",
    "esL": [
      "Centraliza todos tus cobros recurrentes en una sola tarjeta para verlos rápido.",
      "Redirige el ahorro mensual hacia metas reales o descanso.",
      "Mantén la regla de esperar 14 días antes de sumar un nuevo plan."
    ],
    "ptT": "Alta clareza financeira — Zero excesso de assinaturas",
    "ptD": "Você mantém compromissos recorrentes leves e conscientes. Continue com o controle simples em um só lugar.",
    "ptS": "\"Meus pagamentos recorrentes financiam apenas o que eu realmente uso.\"",
    "ptL": [
      "Concentre todas as assinaturas em um único cartão para visão rápida.",
      "Direcione o dinheiro economizado para reserva ou lazer real.",
      "Mantenha o critério de testar por 14 dias antes de assinar algo novo."
    ],
    "deT": "Hohe Finanzklarheit — Kein stiller Abo-Ballast",
    "deD": "Du hältst laufende Kosten schlank und bewusst. Behalte deine klare Übersicht auf einer Karte bei.",
    "deS": "„Meine Daueraufträge zahlen nur für Tools, die ich aktiv nutze und schätze.“",
    "deL": [
      "Bündele alle Abos auf einer Karte für sofortige Transparenz.",
      "Leite gesparte Beträge gezielt in Rücklagen oder Freude um.",
      "Bleibe vor jedem neuen Abo beim 14-Tage-Nutzen-Check."
    ],
    "frT": "Forte clarté financière — Zéro dérive d’abonnements",
    "frD": "Vos engagements mensuels restent légers et maîtrisés. Gardez votre suivi centralisé très simple.",
    "frS": "« Mes prélèvements financent uniquement des outils que j’utilise avec plaisir. »",
    "frL": [
      "Centralisez tous vos abonnements sur une seule carte dédiée.",
      "Réaffectez les économies réalisées vers votre épargne ou vos loisirs.",
      "Gardez le réflexe de pause avant tout nouvel engagement mensuel."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_subscription_creep_v1";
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
      window.gtag('event', "subscription_creep_complete", {
        tool_slug: "subscription-creep-financial-calm-audit",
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
      var shareUrl = "https://dopabrain.com/portal/tools/subscription-creep-financial-calm-audit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "subscription-creep-financial-calm-audit",
        filename: "dopabrain-subscription-creep-financial-calm-audit-card.png",
        badge: "BEHAVIORAL FINANCE CALM • SUBSCRIPTION CREEP AUDIT",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#f59e0b",
        accent2: "#22c55e"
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
