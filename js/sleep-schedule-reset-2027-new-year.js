/* 2027 New Year Sleep-Clock & Post-Holiday Rhythm Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "2027 New Year Sleep-Clock & Post-Holiday Rhythm Reset | DopaBrain",
    "metaDesc": "Stayed up past 2 AM all holiday week and now staring at the ceiling before 2027 workdays? Shift your sleep clock back gently in 3–5 days without forcing sleepless tossing locally.",
    "kicker": "2027 NEW YEAR SLEEP • POST-HOLIDAY SLEEP-CLOCK RESET",
    "heroTitle": "2027 New Year Sleep-Clock & Post-Holiday Rhythm Reset",
    "heroLead": "Stayed up past 2 AM all holiday week and now staring at the ceiling before 2027 workdays? Shift your sleep clock back gently in 3–5 days without forcing sleepless tossing locally.",
    "chip1": "5 Clock Drifters",
    "chip2": "30-Min Step Shift",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR POST-HOLIDAY SLEEP DRIFT SIGNALS (1 = ALIGNED, 5 = SHIFTED)",
    "step1Title": "How far did your bedtime and wake clock drift over the holidays?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My target steady wake-up time for January 2027 (100% local):",
    "ctaBtn": "Build My 5-Day Sleep Clock Reset",
    "resultBadge": "STEP 2 • YOUR GENTLE 2027 CIRCADIAN SHIFT PROTOCOL",
    "noteTitle": "My January Anchor Wake Time",
    "meterLabel": "Sleep Clock Alignment Index",
    "scriptTitle": "Anti-Insomnia Rule (Anchor Wake Time, Never Force Early Sleep)",
    "stepsTitle": "3 Science-Backed Moves to Pull Your Sleep Clock Back Smoothly",
    "stickyTitle": "Wind down faster tonight with soothing sleep soundscapes",
    "stickySub": "Open free White Noise & Rain Sounds",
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
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "2027 신년 수면 시계 & 연휴 뒤바뀐 밤낮 5일 복구 플랜 | DopaBrain",
    "metaDesc": "연말연시 새벽 2시 취침으로 밀린 수면 시계를 억지 취침 없이 매일 30분씩 부드럽게 복구합니다.",
    "kicker": "2027 신년 수면 · 연말연시 뒤바뀐 밤낮·수면 시계 5일 복구 플랜",
    "heroTitle": "2027 신년 수면 시계 & 연휴 뒤바뀐 밤낮 5일 복구 플랜",
    "heroLead": "연말연시 새벽 2시 취침으로 밀린 수면 시계를 억지 취침 없이 매일 30분씩 부드럽게 복구합니다.",
    "chip1": "5가지 수면 지연 요인",
    "chip2": "매일 30분 단계 복구",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 연말연시 수면 리듬 밀림 신호 점검 (1 = 규칙적, 5 = 크게 밀림)",
    "step1Title": "연말 모임과 휴일 동안 수면 시간이 얼마나 밀려 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 2027년 1월에 고정할 나의 목표 기상 시간 (100% 로컬):",
    "ctaBtn": "내 5일 수면 시계 복구 플랜 보기",
    "resultBadge": "2단계 • 무리 없는 2027 수면 시계 5일 복구 프로토콜",
    "noteTitle": "내 1월 고정 기상 목표",
    "meterLabel": "수면 시계 정렬 지수",
    "scriptTitle": "억지로 눕지 않고 기상 시간으로 수면을 당기는 1문장 원칙",
    "stepsTitle": "뒤바뀐 수면 시계를 5일 만에 부드럽게 되돌리는 3단계",
    "stickyTitle": "오늘 밤 수면 리듬을 편안한 빗소리·백색소음과 함께 맞춰 볼까요?",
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
    "title": "2027新年睡眠生物钟与节后作息5天重置 | DopaBrain",
    "heroTitle": "2027新年睡眠生物钟与节后作息5天重置",
    "heroLead": "假期熬夜到凌晨两点？无需硬熬通宵，每天提前30分钟温和校准2027睡眠节律。",
    "metaDesc": "假期熬夜到凌晨两点？无需硬熬通宵，每天提前30分钟温和校准2027睡眠节律。"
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
    "title": "2027新年・連休明け睡眠リズム5日間リセット | DopaBrain",
    "heroTitle": "2027新年・連休明け睡眠リズム5日間リセット",
    "heroLead": "年末年始の夜更かしでズレた体内時計を、無理な早寝なしで毎日30分ずつ戻します。",
    "metaDesc": "年末年始の夜更かしでズレた体内時計を、無理な早寝なしで毎日30分ずつ戻します。"
  },
  "es": {
    "title": "Reinicio de Reloj de Sueño Año Nuevo 2027 en 5 Días | DopaBrain",
    "metaDesc": "¿Te acostaste pasadas las 2 AM todas las fiestas y ahora miras el techo antes de volver al trabajo? Recalca tu reloj de sueño en 3–5 días sin forzar el sueño.",
    "kicker": "SUEÑO AÑO NUEVO 2027 • REINICIO POST-FIESTAS",
    "heroTitle": "Reinicio de Reloj de Sueño Año Nuevo 2027 (5 Días)",
    "heroLead": "¿Trasnochaste todas las fiestas hasta las 2 AM? Ajusta tu reloj biológico con suavidad en pasos de 30 minutos durante 3–5 días sin pelearte con la almohada.",
    "chip1": "5 Factores de Desfase",
    "chip2": "Pasos de 30 Min",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TU DESFASE DE SUEÑO POST-FIESTAS (1 = ALINEADO, 5 = DESFASADO)",
    "step1Title": "¿Cuánto se recorrió tu horario de sueño y despertar en las fiestas?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Mi hora fija de despertar para enero 2027 (100% local):",
    "ctaBtn": "Crear Mi Reinicio de Sueño en 5 Días",
    "resultBadge": "PASO 2 • TU PROTOCOLO CIRCADIANO SUAVE 2027",
    "noteTitle": "Mi Hora Ancla de Despertar en Enero",
    "meterLabel": "Índice de Alineación del Sueño",
    "scriptTitle": "Regla Anti-Insomnio (Anclar Despertar, Nunca Forzar Sueño)",
    "stepsTitle": "3 Acciones Científicas para Adelantar tu Sueño sin Esfuerzo",
    "stickyTitle": "¿Quieres bajar revoluciones esta noche con sonidos suaves para dormir?",
    "stickySub": "Abre gratis Ruido Blanco y Lluvia",
    "stickyBtn": "Ruido Blanco →",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar Tarjeta Resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar Guion",
    "shareBtn": "Compartir Herramienta",
    "faqTitle": "Preguntas Frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso Editorial de Autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión y no sustituye diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "copied": "¡Guion del plan copiado!",
    "shared": "¡Enlace de la herramienta copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
  },
  "pt": {
    "title": "Reset do Relógio do Sono Ano Novo 2027 em 5 Dias | DopaBrain",
    "metaDesc": "Dormiu depois das 2h todas as festas e agora encara o teto antes da volta ao trabalho? Puxe seu ciclo circadiano de volta em 3–5 dias sem forçar sono.",
    "kicker": "SONO ANO NOVO 2027 • RESET PÓS-FERIADOS",
    "heroTitle": "Reset do Relógio do Sono Ano Novo 2027 (5 Dias)",
    "heroLead": "Ficou acordado até as 2h nos feriados e perdeu o ritmo? Recoloque seu relógio biológico nos trilhos em degraus de 30 minutos em 3–5 dias, sem insônia forçada.",
    "chip1": "5 Desreguladores",
    "chip2": "Degraus de 30 Min",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • CHECK DE DESVIO DO SONO (1 = ALINHADO, 5 = MUITO ATRASADO)",
    "step1Title": "Quanto seu horário de dormir e acordar escorregou nos feriados?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Meu horário fixo alvo para acordar em janeiro 2027 (100% local):",
    "ctaBtn": "Montar Meu Reset de 5 Dias do Sono",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO CIRCADIANO SUAVE 2027",
    "noteTitle": "Minha Hora Âncora de Acordar em Janeiro",
    "meterLabel": "Índice de Alinhamento do Sono",
    "scriptTitle": "Regra Anti-Insônia (Ancorar Despertar, Nunca Forçar Sono)",
    "stepsTitle": "3 Passos Científicos para Puxar o Sono Mais Cedo com Suavidade",
    "stickyTitle": "Quer desacelerar mais rápido hoje à noite com sons calmos?",
    "stickySub": "Abra grátis Ruído Branco e Chuva",
    "stickyBtn": "Ruído Branco →",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Salvar Cartão Resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar Roteiro",
    "shareBtn": "Compartilhar Ferramenta",
    "faqTitle": "Perguntas Frequentes",
    "refTitle": "Modelos Psicológicos e Referências",
    "discTitle": "Nota Editorial de Autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão e não substitui diagnóstico clínico ou tratamento médico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "copied": "Roteiro do plano copiado!",
    "shared": "Link da ferramenta copiado!",
    "savedCard": "Cartão PNG 1080×1920 salvo!"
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
    "title": "2027 Neujahrs-Schlafrhythmus 5-Tage-Reset | DopaBrain",
    "heroTitle": "2027 Neujahrs-Schlafrhythmus 5-Tage-Reset",
    "heroLead": "Feiertags-Jetlag sanft beheben: Schiebe deine innere Uhr lokal in 30-Minuten-Schritten zurück.",
    "metaDesc": "Feiertags-Jetlag sanft beheben: Schiebe deine innere Uhr lokal in 30-Minuten-Schritten zurück."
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
    "title": "Reset Horloge du Sommeil Nouvel An 2027 (5 Jours) | DopaBrain",
    "heroTitle": "Reset Horloge du Sommeil Nouvel An 2027 (5 Jours)",
    "heroLead": "Couché tard pendant les fêtes ? Recalez votre rythme circadien en douceur par paliers de 30 min.",
    "metaDesc": "Couché tard pendant les fêtes ? Recalez votre rythme circadien en douceur par paliers de 30 min."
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
    "title": "Восстановление режима сна 2027 за 5 дней | DopaBrain",
    "heroTitle": "Восстановление режима сна 2027 за 5 дней",
    "heroLead": "Сбили сон на праздниках? Мягко сдвиньте биологические часы назад по 30 минут в день без стресса.",
    "metaDesc": "Сбили сон на праздниках? Мягко сдвиньте биологические часы назад по 30 минут в день без стресса."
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
    "title": "2027 न्यू ईयर स्लीप क्लॉक 5-दिन रीसेट प्लान | DopaBrain",
    "heroTitle": "2027 न्यू ईयर स्लीप क्लॉक 5-दिन रीसेट प्लान",
    "heroLead": "छुट्टियों में बिगड़े सोने के समय को रोज़ 30 मिनट के शांत बदलाव से ठीक करें।",
    "metaDesc": "छुट्टियों में बिगड़े सोने के समय को रोज़ 30 मिनट के शांत बदलाव से ठीक करें।"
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
    "title": "Reset Jam Tidur Tahun Baru 2027 (5 Hari) | DopaBrain",
    "heroTitle": "Reset Jam Tidur Tahun Baru 2027 (5 Hari)",
    "heroLead": "Jam tidur berantakan saat liburan? Geser ulang ritme sirkadian perlahan 30 menit per hari.",
    "metaDesc": "Jam tidur berantakan saat liburan? Geser ulang ritme sirkadian perlahan 30 menit per hari."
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
    "title": "2027 Yeni Yıl Uyku Saati 5 Günlük Sıfırlama | DopaBrain",
    "heroTitle": "2027 Yeni Yıl Uyku Saati 5 Günlük Sıfırlama",
    "heroLead": "Tatil sonrası bozulan uyku düzenini zorlamadan günde 30 dakikalık adımlarla düzeltin.",
    "metaDesc": "Tatil sonrası bozulan uyku düzenini zorlamadan günde 30 dakikalık adımlarla düzeltin."
  }
};
  var AXES = [
  {
    "id": "late_wake_drift",
    "en": "2+ Hour Wake-Time Drift — Sleeping in past 10 AM on holiday mornings",
    "ko": "기상 시간 2시간 이상 지연 — 휴일마다 오전 10시 넘어 일어나 밤잠이 밀림",
    "zh": "起床时间后移 2 小时以上 — 假期每天睡到上午 10 点后，夜眠彻底推迟",
    "ja": "起床時刻が2時間以上後ろ倒し — 休日に朝10時過ぎまで寝て夜の眠気が消える",
    "de": "2+ Stunden Aufwach-Drift — An Feiertagen bis nach 10 Uhr ausschlafen",
    "fr": "Décalage du réveil de 2h+ — Se lever après 10h durant les congés et repousser la nuit",
    "es": "Despertar 2+ Horas Tarde — Levantarte después de las 10 AM en días festivos",
    "pt": "Despertar 2h+ Mais Tarde — Acordar depois das 10h nas manhãs de feriado"
  },
  {
    "id": "forced_early_bed",
    "en": "Forced Early Bedtime Trap — Lying in bed wide awake at 10 PM and getting frustrated",
    "ko": "억지 조기 취침 함정 — 졸리지도 않은데 밤 10시에 누워 천장만 보며 초조해짐",
    "zh": "硬逼早睡陷阱 — 晚上 10 点毫无睡意却硬躺床上越瞪眼越焦躁",
    "ja": "無理な早寝トラップ — 眠くないのに22時に布団に入り天井を見て焦る",
    "de": "Erzwungene Früh-Schlafenszeit — Um 22 Uhr hellwach im Bett liegen und frustriert werden",
    "fr": "Piège du coucher forcé — Rester éveillé au lit à 22h et s’agacer de ne pas dormir",
    "es": "Trampa de Acostarse Temprano a la Fuerza — Mirar el techo despierto a las 10 PM con frustración",
    "pt": "Armadilha de Deitar Cedo à Força — Ficar acordado às 22h no teto ficando frustrado"
  },
  {
    "id": "late_holiday_meals",
    "en": "Late-Night Eating & Drinks — Heavy dinners or drinks within 2 hours of bedtime",
    "ko": "늦은 야식·음주 — 취침 2시간 이내 식사나 음주로 깊은 수면이 깨짐",
    "zh": "深夜聚餐与饮酒 — 睡前 2 小时内进食油腻晚餐或饮酒打碎深睡",
    "ja": "遅い夜食・飲酒 — 就寝2時間以内の重い食事やお酒で深い睡眠が分断される",
    "de": "Spätes Essen & Drinks — Schwere Mahlzeiten oder Alkohol binnen 2 Std. vor dem Schlafen",
    "fr": "Repas tardifs et alcool — Dîners lourds ou verres moins de 2h avant le coucher",
    "es": "Cenas Pesadas o Alcohol Tarde — Comer fuerte o beber en las 2 horas previas a dormir",
    "pt": "Jantar Pesado ou Álcool Tarde — Refeição grande ou bebida a menos de 2h de dormir"
  },
  {
    "id": "bedroom_scrolling",
    "en": "Midnight Revenge Scrolling — Using bright feeds to stretch holiday freedom past 1 AM",
    "ko": "새벽 보복성 스크롤 — 휴일이 끝나는 게 아쉬워 새벽 1시 넘어까지 폰을 봄",
    "zh": "午夜报复性刷屏 — 舍不得假期结束，凌晨 1 点后仍盯着亮屏刷信息流",
    "ja": "深夜のリベンジ夜更かし — 休日の自由を惜しんで午前1時過ぎまで画面を見続ける",
    "de": "Mitternachts-Revenge-Scrolling — Helle Feeds nach 1 Uhr, um das Urlaubsgefühl zu strecken",
    "fr": "Scroll de revanche nocturne — Rester sur un écran lumineux après 1h pour prolonger les vacances",
    "es": "Scroll Nocturno de Venganza — Usar pantallas brillantes pasada la 1 AM para estirar el descanso",
    "pt": "Scroll Noturno de Revanche — Usar telas brilhantes após 1h para esticar o feriado"
  },
  {
    "id": "long_afternoon_nap",
    "en": "Long Afternoon Naps — 60+ minute late naps erasing nighttime sleep pressure",
    "ko": "긴 오후 낮잠 — 오후 늦게 1시간 이상 자서 밤 수면 압력이 사라짐",
    "zh": "午后超长补觉 — 下午晚些时候午睡 1 小时以上，把夜间睡眠压力清零",
    "ja": "長い午後の昼寝 — 夕方近い60分以上の昼寝で夜の睡眠圧が消える",
    "de": "Langer Nachmittagsschlaf — 60+ Minuten spätes Nickerchen löscht den Schlafdruck am Abend",
    "fr": "Longue sieste tardive — Sieste de 60+ minutes l’après-midi qui efface le besoin de dormir le soir",
    "es": "Siestas Largas de Tarde — Dormir 60+ minutos tarde y borrar el impulso de sueño nocturno",
    "pt": "Soneca Longa à Tarde — Dormir 60+ minutos tarde e apagar a pressão do sono noturno"
  }
];
  var TIERS = {
  "low": {
    "enT": "Major Clock Drift — Anchor Wake Time First & Shift 30 Minutes Per Day",
    "koT": "수면 시계 크게 밀림 — 억지 취침 대신 기상 시간을 매일 30분씩 앞당기세요",
    "enD": "Trying to jump from a 2 AM bedtime straight to 10 PM in one night triggers conditioned wakefulness. Anchoring morning wake-up + light pulls sleepiness earlier automatically in 3–5 days.",
    "koD": "새벽 2시에 자다 갑자기 밤 10시에 억지로 누우면 오히려 불면 각성이 생깁니다. 기상 시간과 아침 빛을 매일 30분씩 당기면 3~5일 만에 졸음이 자연스럽게 앞당겨집니다.",
    "enS": "\"I cannot force sleep at 10 PM, so I will anchor my wake-up time + bright morning light first and get into bed only when my eyelids feel genuinely heavy.\"",
    "koS": "\"잠은 억지로 부를 수 없으므로, 내일 기상 시간과 아침 빛부터 고정하고 밤에는 정말 졸릴 때만 침대에 눕겠다.\"",
    "enL": [
      "Move your wake-up alarm 30 minutes earlier each morning until hitting your January target.",
      "Get 10 minutes of bright light + light breakfast within 30 minutes of waking.",
      "Skip naps after 2 PM (or cap at 20 minutes) to rebuild strong nighttime sleep drive."
    ],
    "koL": [
      "목표 기상 시간에 닿을 때까지 매일 아침 알람을 30분씩만 앞당기세요.",
      "기상 30분 내 밝은 빛 노출과 가벼운 물·아침으로 체내 시계를 깨우세요.",
      "오후 2시 이후 낮잠을 피하고(필요시 20분 이내) 밤 수면 압력을 쌓으세요."
    ],
    "zhT": "睡眠生物钟显著后移 — 先固定起床时间，每天只提前 30 分钟",
    "zhD": "试图一晚从凌晨 2 点强跳到晚上 10 点只会触发条件性失眠。固定清晨起床 + 强光照射并每天前移 30 分钟，3–5 天内困意会自动提前到来。",
    "zhS": "“晚上 10 点无法强迫入睡，所以我先锚定明早起床时间与明亮晨光，晚上只等眼皮真正发沉再躺下。”",
    "zhL": [
      "每天把闹钟仅提前 30 分钟，稳步回到一月目标起床时间。",
      "起床 30 分钟内接受 10 分钟强光照射并喝水吃点清淡早餐。",
      "下午 2 点后不午睡（确需小憩控制在 20 分钟内），把夜间睡眠驱动力攒足。"
    ],
    "jaT": "睡眠時計が大きくズレ — 無理な早寝をやめ起床時刻を毎日30分ずつ前倒し",
    "jaD": "午前2時就寝から一夜で22時へ戻そうとすると覚醒条件づけが起きます。朝の起床と光を毎日30分ずつ早めれば3〜5日で自然に眠気が前倒しになります。",
    "jaS": "「22時に無理やり眠ることはできない。明朝の起床時刻と強い光をまず固定し、夜は本当に眠い時だけベッドに入ろう。」",
    "jaL": [
      "目標時刻に届くまで毎朝アラームを30分ずつ前倒しする。",
      "起床30分以内に10分の強い光と水分・軽い朝食で体内時計を起動する。",
      "午後2時以降の昼寝を避け（必要なら20分以内）、夜の睡眠圧をためる。"
    ],
    "deT": "Starke Uhr-Verschiebung — Erst Aufstehzeit verankern & täglich 30 Min. vorziehen",
    "deD": "Ein Sprung von 2 Uhr auf 22 Uhr in einer Nacht erzeugt Wach-Konditionierung. Feste Aufstehzeit + Morgenlicht ziehen die Müdigkeit in 3–5 Tagen automatisch vor.",
    "deS": "„Ich kann Schlaf um 22 Uhr nicht erzwingen – also verankere ich zuerst Aufstehzeit + helles Morgenlicht und gehe erst bei echter Müdigkeit ins Bett.“",
    "deL": [
      "Wecker jeden Morgen um genau 30 Minuten vorziehen bis zur Januar-Zielzeit.",
      "Binnen 30 Minuten nach dem Aufstehen 10 Min. helles Licht + leichtes Frühstück holen.",
      "Nach 14 Uhr keinen Mittagsschlaf mehr (oder max. 20 Min.), um Schlafdruck aufzubauen."
    ],
    "frT": "Décalage d’horloge fort — Ancrez d’abord l’heure de lever et avancez de 30 min/jour",
    "frD": "Passer de 2h du matin à 22h en une nuit déclenche une hypervigilance. Avancer le réveil + la lumière matinale de 30 minutes par jour ramène le sommeil naturellement en 3 à 5 jours.",
    "frS": "« Je ne peux pas forcer le sommeil à 22h : j’ancre mon lever et la lumière vive du matin, et je me couche seulement quand mes paupières pèsent. »",
    "frL": [
      "Avancez votre réveil de 30 minutes chaque matin jusqu’à votre heure cible.",
      "Prenez 10 minutes de lumière vive + un léger petit-déjeuner dans les 30 minutes.",
      "Évitez toute sieste après 14h (ou 20 min max) pour reconstruire la pression de sommeil."
    ],
    "esT": "Desfase Fuerte — Ancla Primero el Despertar y Adelanta 30 Minutos al Día",
    "esD": "Intentar pasar de las 2 AM a las 10 PM en una sola noche dispara alerta condicionada. Fijar el despertar matinal + luz brillante adelanta el sueño de forma automática en 3–5 días.",
    "esS": "\"No puedo forzar el sueño a las 10 PM; anclaré primero mi alarma matinal + luz de mañana y me acostaré solo cuando pesen los párpados.\"",
    "esL": [
      "Adelanta la alarma 30 minutos cada mañana hasta alcanzar tu meta de enero.",
      "Recibe 10 minutos de luz intensa + desayuno ligero dentro de los 30 min tras despertar.",
      "Evita siestas después de las 14:00 (o limítalas a 20 min) para acumular presión de sueño nocturno."
    ],
    "ptT": "Grande Desvio — Ancore Primeiro o Acordar e Antecipe 30 Minutos por Dia",
    "ptD": "Pular das 2h para as 22h em uma noite dispara estado de alerta condicionado. Fixar horário de acordar + luz forte pela manhã traz o sono mais cedo naturalmente em 3–5 dias.",
    "ptS": "\"Não posso forçar sono às 22h; vou ancorar meu despertar + luz da manhã primeiro e só deitar quando as pálpebras pesarem de verdade.\"",
    "ptL": [
      "Adiante o alarme 30 minutos por manhã até chegar ao alvo de janeiro.",
      "Pegue 10 minutos de luz forte + café leve em até 30 min após acordar.",
      "Evite sonecas após 14h (ou limite a 20 min) para acumular pressão de sono à noite."
    ]
  },
  "mid": {
    "enT": "Moderate Shift — Lock a 45-Min Dim-Light Buffer & Fixed Wake Anchor",
    "koT": "가벼운 리듬 밀림 — 취침 45분 전 조도 낮추기와 고정 기상만 챙기세요",
    "enD": "You are just 1–2 hours off target; dimming overhead lights and parking screens 45 minutes before bed restores your rhythm within 3 nights.",
    "koD": "목표와 1~2시간 차이뿐입니다. 취침 45분 전 조명 낮추기와 스크린 종료만 지켜도 3일 안에 복구됩니다.",
    "enS": "\"Dim lights at 10 PM tell my brain the holiday marathon is over and deep rest can begin.\"",
    "koS": "\"밤 10시 따뜻한 간접 조명이 뇌에 하루가 끝났다는 평온한 수면 신호를 보낸다.\"",
    "enL": [
      "Switch off overhead bright lights 45 minutes before target sleep.",
      "Charge your phone across the room starting tonight.",
      "Keep wake time steady for 5 consecutive days."
    ],
    "koL": [
      "목표 취침 45분 전 천장 등을 끄고 따뜻한 간접 조명만 켜세요.",
      "오늘 밤부터 스마트폰은 손이 닿지 않는 곳에서 충전하세요.",
      "5일 연속 일정한 기상 시간을 지켜 생체 시계를 고정하세요."
    ],
    "zhT": "中度节律偏移 — 锁住睡前 45 分钟暗光缓冲与固定起床锚点",
    "zhD": "离目标只差 1–2 小时；睡前 45 分钟关掉明亮顶灯并放下屏幕，3 晚内即可恢复节奏。",
    "zhS": "“晚上 10 点调暗灯光，告诉大脑假期马拉松结束了，深度修复可以开始了。”",
    "zhL": [
      "目标入睡前 45 分钟关闭刺眼顶灯，只留暖色弱光。",
      "今晚起把手机放到房间另一头充电。",
      "连续 5 天保持固定起床时间以锁牢生物钟。"
    ],
    "jaT": "中程度のズレ — 就寝45分前の減光バッファと固定起床だけで3日復帰",
    "jaD": "目標との差は1〜2時間だけです。就寝45分前の減光と画面オフだけで3晩以内に戻ります。",
    "jaS": "「夜10時の温かい間接照明が、脳に休日の終わりと深い休息の合図を送る。」",
    "jaL": [
      "目標就寝の45分前に天井灯を消し、暖色の間接照明へ切り替える。",
      "今夜からスマホはベッドから離れた場所で充電する。",
      "5日連続で同じ時刻に起き、体内時計を固定する。"
    ],
    "deT": "Moderater Versatz — 45-Min-Dimmlicht-Puffer & feste Aufstehzeit sichern",
    "deD": "Du liegst nur 1–2 Stunden daneben; Deckenlicht dimmen und Screens 45 Minuten vor dem Schlafen parken bringt den Takt in 3 Nächten zurück.",
    "deS": "„Gedimmtes Licht um 22 Uhr signalisiert meinem Gehirn, dass der Feiertagsmarathon vorbei ist.“",
    "deL": [
      "45 Minuten vor Ziel-Schlafenszeit helles Deckenlicht ausschalten.",
      "Das Handy ab heute Nacht außer Reichweite laden.",
      "Aufstehzeit 5 Tage in Folge konstant halten."
    ],
    "frT": "Décalage modéré — Verrouillez 45 min de lumière tamisée et un réveil fixe",
    "frD": "Vous n’avez qu’1 à 2 heures de décalage : tamiser les lumières et poser les écrans 45 minutes avant le lit remet le rythme en 3 nuits.",
    "frS": "« Tamiser la lumière à 22h indique à mon cerveau que le marathon des fêtes est fini. »",
    "frL": [
      "Éteignez les plafonniers vifs 45 minutes avant l’heure cible de sommeil.",
      "Chargez votre téléphone à l’autre bout de la pièce dès ce soir.",
      "Maintenez une heure de réveil constante 5 jours de suite."
    ],
    "esT": "Desfase Moderado — Luz Tenue 45 Min Antes y Despertar Fijo",
    "esD": "Estás a solo 1–2 horas de tu meta; bajar luces del techo y aparcar pantallas 45 min antes recupera el ritmo en 3 noches.",
    "esS": "\"Las luces tenues a las 10 PM avisan a mi cerebro que terminó la maratón festiva y empieza el descanso profundo.\"",
    "esL": [
      "Apaga luces fuertes del techo 45 minutos antes de tu hora objetivo.",
      "Carga el teléfono lejos de la cama desde esta noche.",
      "Mantén la misma hora de despertar 5 días seguidos."
    ],
    "ptT": "Desvio Moderado — Reduza Luzes 45 Min Antes e Trave o Despertar",
    "ptD": "Você está a apenas 1–2 horas do ideal; diminuir luzes do teto e pausar telas 45 min antes restaura o ritmo em 3 noites.",
    "ptS": "\"Luz baixa às 22h avisa ao cérebro que a maratona de festas acabou e o sono fundo pode começar.\"",
    "ptL": [
      "Desligue luzes fortes do teto 45 minutos antes da meta de sono.",
      "Carregue o celular longe da cama já hoje à noite.",
      "Mantenha o horário de acordar estável por 5 dias seguidos."
    ]
  },
  "high": {
    "enT": "Steady 2027 Sleep Anchor — Restorative Rhythm Intact",
    "koT": "탄탄한 2027 수면 시계 — 회복력 있는 리듬이 잘 유지되고 있습니다",
    "enD": "Your sleep foundation is strong—the single highest-leverage habit for mood, focus, and energy all year.",
    "koD": "한 해의 집중력·기분·체력을 지탱하는 가장 강력한 수면 기반이 탄탄합니다.",
    "enS": "\"Protecting my sleep anchor makes every other 2027 habit twice as easy.\"",
    "koS": "\"수면 앵커를 지키면 2027년의 다른 모든 습관이 두 배는 쉬워진다.\"",
    "enL": [
      "Guard your caffeine cutoff window.",
      "Keep weekend wake times within 60 minutes of weekdays.",
      "Enjoy calm audio or reading for your last 15 minutes at night."
    ],
    "koL": [
      "오후 카페인 컷오프 시간을 꾸준히 지키세요.",
      "주말 기상 시간도 평일과 1시간 이내 차이를 유지하세요.",
      "잠들기 전 15분은 편안한 오디오나 독서로 마무리하세요."
    ],
    "zhT": "稳固的 2027 睡眠锚点 — 修复节律完好在线",
    "zhD": "你的睡眠地基非常牢固——这是全年提升情绪、专注力与精力杠杆率最高的习惯。",
    "zhS": "“守住睡眠锚点，2027 年其他所有好习惯都会轻松一倍。”",
    "zhL": [
      "继续守好下午咖啡因截止时间。",
      "周末起床时间与工作日保持在 60 分钟以内。",
      "睡前最后 15 分钟留给舒缓音频或纸质阅读。"
    ],
    "jaT": "盤石な2027睡眠アンカー — 回復力の高いリズムが機能中",
    "jaD": "1年の気分・集中力・体力を支える最強の睡眠土台がしっかり整っています。",
    "jaS": "「睡眠アンカーを守れば、2027年の他の習慣はすべて2倍ラクになる。」",
    "jaL": [
      "午後のカフェイン・カットオフ時間を維持する。",
      "休日の起床ズレを平日比60分以内に保つ。",
      "就寝前15分は穏やかな音声や読書で締めくくる。"
    ],
    "deT": "Starker 2027-Schlafanker — Erholsamer Rhythmus intakt",
    "deD": "Dein Schlaffundament steht – der stärkste Hebel für Stimmung, Fokus und Energie im ganzen Jahr.",
    "deS": "„Meinen Schlafanker zu schützen macht jede andere 2027-Gewohnheit doppelt so leicht.“",
    "deL": [
      "Deinen Koffein-Cut-off am Nachmittag weiter schützen.",
      "Wochenend-Aufstehzeiten innerhalb von 60 Minuten zur Woche halten.",
      "Die letzten 15 Minuten abends mit ruhigem Audio oder Lesen genießen."
    ],
    "frT": "Ancrage de sommeil 2027 solide — Rythme réparateur intact",
    "frD": "Votre socle de sommeil est fort : c’est le meilleur levier de toute l’année pour l’humeur, le focus et l’énergie.",
    "frS": "« Protéger mon ancrage de sommeil rend toutes mes autres habitudes 2027 deux fois plus faciles. »",
    "frL": [
      "Préservez votre heure limite de caféine l’après-midi.",
      "Gardez vos réveils de week-end à moins de 60 minutes de la semaine.",
      "Savourez un audio calme ou de la lecture lors des 15 dernières minutes."
    ],
    "esT": "Ancla de Sueño 2027 Estable — Ritmo Reparador Intacto",
    "esD": "Tu base de sueño es sólida: el hábito de mayor impacto para ánimo, enfoque y energía todo el año.",
    "esS": "\"Proteger mi hora ancla de sueño hace dos veces más fáciles los demás hábitos de 2027.\"",
    "esL": [
      "Cuida tu hora límite de cafeína por la tarde.",
      "Mantén el despertar del fin de semana dentro de 60 minutos respecto a lunes–viernes.",
      "Disfruta lectura o audio calmo los últimos 15 minutos del día."
    ],
    "ptT": "Âncora de Sono 2027 Estável — Ritmo Reparador Intacto",
    "ptD": "Sua base de sono é forte — o hábito de maior impacto para humor, foco e energia o ano todo.",
    "ptS": "\"Proteger meu horário de sono torna cada outro hábito de 2027 duas vezes mais fácil.\"",
    "ptL": [
      "Respeite sua hora limite de cafeína à tarde.",
      "Mantenha o despertar do fim de semana dentro de 60 min do horário útil.",
      "Curta áudio calmo ou leitura nos últimos 15 minutos antes de dormir."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_sleep_reset_2027_v1";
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
      window.gtag('event', "sleep_reset_2027_complete", {
        tool_slug: "sleep-schedule-reset-2027-new-year",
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
      var shareUrl = "https://dopabrain.com/portal/tools/sleep-schedule-reset-2027-new-year.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "sleep-schedule-reset-2027-new-year",
        filename: "dopabrain-sleep-schedule-reset-2027-new-year-card.png",
        badge: "2027 NEW YEAR SLEEP • POST-HOLIDAY SLEEP-CLOCK RESET",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#6366f1",
        accent2: "#8b5cf6"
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