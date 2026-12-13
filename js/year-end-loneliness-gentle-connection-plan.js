/* Year-End & Holiday Loneliness Gentle Connection Plan
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Year-End & Holiday Loneliness Gentle Connection Plan | DopaBrain",
    "metaDesc": "Feeling isolated while social feeds showcase curated holiday parties? Ease December/New Year loneliness with 3 low-pressure micro-connection steps and warm solo rituals locally.",
    "kicker": "2026–2027 GENTLE CARE • HOLIDAY LONELINESS & WARM CONNECTION",
    "heroTitle": "Year-End & Holiday Loneliness Gentle Connection Plan",
    "heroLead": "Feeling isolated while social feeds showcase curated holiday parties? Ease December/New Year loneliness with 3 low-pressure micro-connection steps and warm solo rituals locally.",
    "chip1": "5 Isolation Loops",
    "chip2": "Low-Pressure Pings",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR YEAR-END DISCONNECTION SIGNALS (1 = WARM, 5 = HEAVY)",
    "step1Title": "What makes this year-end season feel lonely or heavy right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One low-pressure person I can text a 1-line warm wish to this week (100% local):",
    "ctaBtn": "Build My Gentle Connection Plan",
    "resultBadge": "STEP 2 • YOUR ZERO-PRESSURE YEAR-END WARMTH PROTOCOL",
    "noteTitle": "My Gentle Connection Step",
    "meterLabel": "Emotional Warmth & Grounding Index",
    "scriptTitle": "Zero-Pressure 1-Line Text That Opens Warm Connection",
    "stepsTitle": "3 Gentle Moves to Soften Holiday & New Year Loneliness",
    "stickyTitle": "Check in with your emotional temperature gently today",
    "stickySub": "Take the free Emotion Temperature Check",
    "stickyBtn": "Emotion Check →",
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
    "title": "연말연시 외로움 완화 & 따뜻한 마이크로 연결 플랜 | DopaBrain",
    "metaDesc": "SNS 비교로 쓸쓸해지는 12월·새해 전야를 부담 없는 1줄 안부와 포근한 의식으로 돌봅니다.",
    "kicker": "2026–2027 마음 돌봄 · 연말연시 외로움 완화 & 따뜻한 연결 플랜",
    "heroTitle": "연말연시 외로움 완화 & 따뜻한 마이크로 연결 플랜",
    "heroLead": "SNS 비교로 쓸쓸해지는 12월·새해 전야를 부담 없는 1줄 안부와 포근한 의식으로 돌봅니다.",
    "chip1": "5가지 외로움 루프",
    "chip2": "부담 없는 안부 핑",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 연말연시 외로움·비교 신호 점검 (1 = 편안함, 5 = 무거움)",
    "step1Title": "이번 연말연시에 마음을 가장 쓸쓸하게 만드는 순간은 언제인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 가볍게 1줄 안부를 보내고 싶은 사람 또는 나를 위한 따뜻한 의식 (100% 로컬):",
    "ctaBtn": "내 따뜻한 연말 연결 플랜 보기",
    "resultBadge": "2단계 • 부담 없는 연말연시 온기 회복 프로토콜",
    "noteTitle": "이번 주 작은 연결 한 걸음",
    "meterLabel": "마음 온기·안정 지수",
    "scriptTitle": "답장 부담 없이 따뜻한 연결을 여는 1줄 안부 문자",
    "stepsTitle": "연말연시 외로움을 부드럽게 녹이는 3가지 실천법",
    "stickyTitle": "오늘 내 마음의 감정 온도를 부드럽게 확인해 볼까요?",
    "stickySub": "무료 감정 온도 테스트 바로가기",
    "stickyBtn": "감정 온도 →",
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
    "title": "年末节日孤独感舒缓与温暖微连接计划 | DopaBrain",
    "heroTitle": "年末节日孤独感舒缓与温暖微连接计划",
    "heroLead": "远离社交媒体对比焦虑，用零压力问候与温暖独处仪式温柔度过岁末年初。",
    "metaDesc": "远离社交媒体对比焦虑，用零压力问候与温暖独处仪式温柔度过岁末年初。"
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
    "title": "年末年始の孤独感ケア＆やさしいマイクロ接続プラン | DopaBrain",
    "heroTitle": "年末年始の孤独感ケア＆やさしいマイクロ接続プラン",
    "heroLead": "SNS比較による寂しさを和らげ、負担のない一言連絡と心地よい年越し儀式を作ります。",
    "metaDesc": "SNS比較による寂しさを和らげ、負担のない一言連絡と心地よい年越し儀式を作ります。"
  },
  "es": {
    "title": "Plan de Conexión Amable Ante la Soledad de Fin de Año | DopaBrain",
    "metaDesc": "¿Te sientes aislado mientras las redes presumen fiestas perfectas? Alivia la soledad de diciembre y Año Nuevo con 3 micro-conexiones sin presión y rituales cálidos en local.",
    "kicker": "CUIDADO AMABLE 2026–2027 • SOLEDAD FESTIVA Y CONEXIÓN SUAVE",
    "heroTitle": "Plan de Conexión Amable para la Soledad de Fin de Año",
    "heroLead": "¿Sientes peso o distancia mientras el feed muestra fiestas ajenas? Suaviza la soledad de cierre de año en local con 3 gestos breves sin presión y rituales propios.",
    "chip1": "5 Bucles de Aislamiento",
    "chip2": "Mensajes Sin Presión",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA SEÑALES DE DESCONEXIÓN (1 = CÁLIDO, 5 = PESADO)",
    "step1Title": "¿Qué vuelve más solitario o pesado este cierre de año ahora mismo?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Una persona a quien puedo enviar un mensaje breve y cálido esta semana (100% local):",
    "ctaBtn": "Crear Mi Plan de Conexión Amable",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CALIDEZ SIN PRESIÓN",
    "noteTitle": "Mi Gesto de Conexión Amable",
    "meterLabel": "Índice de Calidez y Arraigo Emocional",
    "scriptTitle": "Mensaje de 1 Línea Sin Presión para Abrir Calidez",
    "stepsTitle": "3 Pasos Suaves para Aliviar la Soledad Festiva y de Año Nuevo",
    "stickyTitle": "Toma el pulso de tu temperatura emocional con suavidad hoy",
    "stickySub": "Haz gratis el Test de Temperatura Emocional",
    "stickyBtn": "Chequeo Emocional →",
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
    "title": "Plano de Conexão Gentil para Solidão de Fim de Ano | DopaBrain",
    "metaDesc": "Sentindo isolamento enquanto as redes exibem festas perfeitas? Alivie a solidão de dezembro e Ano Novo com 3 micro-contatos sem pressão e rituais acolhedores.",
    "kicker": "CUIDADO GENTIL 2026–2027 • SOLIDÃO FESTIVA E CONEXÃO LEVE",
    "heroTitle": "Plano de Conexão Gentil para a Solidão de Fim de Ano",
    "heroLead": "Sentindo distância enquanto o feed exibe festas perfeitas? Suavize o peso de fim de ano localmente com 3 gestos leves de contato e rituais acolhedores.",
    "chip1": "5 Ciclos de Isolamento",
    "chip2": "Mensagens Sem Pressão",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE SINAIS DE DESCONEXÃO (1 = AQUECIDO, 5 = PESADO)",
    "step1Title": "O que deixa este fim de ano mais solitário ou pesado agora?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Uma pessoa querida para quem posso mandar 1 linha gentil esta semana (100% local):",
    "ctaBtn": "Montar Meu Plano de Conexão Gentil",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE ACOLHIMENTO SEM PRESSÃO",
    "noteTitle": "Meu Passo Gentil de Conexão",
    "meterLabel": "Índice de Acolhimento e Presença",
    "scriptTitle": "Mensagem de 1 Linha Sem Pressão para Abrir Calor",
    "stepsTitle": "3 Passos Suaves para Aliviar a Solidão nas Festas e Virada",
    "stickyTitle": "Cheque sua temperatura emocional com gentileza hoje",
    "stickySub": "Faça grátis o Teste de Temperatura Emocional",
    "stickyBtn": "Check Emocional →",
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
    "title": "Jahresend-Einsamkeit & Sanfter Verbindungsplan | DopaBrain",
    "heroTitle": "Jahresend-Einsamkeit & Sanfter Verbindungsplan",
    "heroLead": "Löse Feiertags-Vergleichsstress mit leichten Mikro-Kontakten und wohltuenden Solo-Ritualen.",
    "metaDesc": "Löse Feiertags-Vergleichsstress mit leichten Mikro-Kontakten und wohltuenden Solo-Ritualen."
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
    "title": "Solitude des Fêtes & Plan de Connexion Douce | DopaBrain",
    "heroTitle": "Solitude des Fêtes & Plan de Connexion Douce",
    "heroLead": "Apaisez la solitude de fin d’année avec des micro-liens sans pression et des rituels chaleureux.",
    "metaDesc": "Apaisez la solitude de fin d’année avec des micro-liens sans pression et des rituels chaleureux."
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
    "title": "План мягкой связи при новогоднем одиночестве | DopaBrain",
    "heroTitle": "План мягкой связи при новогоднем одиночестве",
    "heroLead": "Смягчите декабрьскую тоску без давления с помощью тёплых микро-контактов и уютных ритуалов.",
    "metaDesc": "Смягчите декабрьскую тоску без давления с помощью тёплых микро-контактов и уютных ритуалов."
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
    "title": "साल के अंत का अकेलापन और कोमल जुड़ाव प्लान | DopaBrain",
    "heroTitle": "साल के अंत का अकेलापन और कोमल जुड़ाव प्लान",
    "heroLead": "सोशल मीडिया तुलना कम करें और हल्के माइक्रो-कनेक्शन से मन को गर्माहट दें।",
    "metaDesc": "सोशल मीडिया तुलना कम करें और हल्के माइक्रो-कनेक्शन से मन को गर्माहट दें।"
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
    "title": "Rencana Koneksi Hangat Atasi Kesepian Akhir Tahun | DopaBrain",
    "heroTitle": "Rencana Koneksi Hangat Atasi Kesepian Akhir Tahun",
    "heroLead": "Redakan kesepian Desember tanpa tekanan lewat sapaan ringan dan ritual nyaman lokal.",
    "metaDesc": "Redakan kesepian Desember tanpa tekanan lewat sapaan ringan dan ritual nyaman lokal."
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
    "title": "Yıl Sonu Yalnızlığı ve Nazik Bağlantı Planı | DopaBrain",
    "heroTitle": "Yıl Sonu Yalnızlığı ve Nazik Bağlantı Planı",
    "heroLead": "Sosyal medya kıyaslamasını bırakın, baskısız mikro bağlantılar ve sıcak ritüeller kurun.",
    "metaDesc": "Sosyal medya kıyaslamasını bırakın, baskısız mikro bağlantılar ve sıcak ritüeller kurun."
  }
};
  var AXES = [
  {
    "id": "feed_comparison",
    "en": "Highlight-Reel Comparison — Scrolling curated family and party photos and feeling left out",
    "ko": "SNS 비교 외로움 — 화려한 연말 파티·가족 사진 피드를 보며 나만 동떨어진 기분",
    "zh": "高光动态对比 — 刷着精心修饰的年末聚会和家庭照，觉得唯独自己被落下",
    "ja": "SNSハイライト比較 — 華やかな年末パーティーや家族写真を見て取り残された気分になる",
    "de": "Highlight-Reel-Vergleich — Beim Scrollen kuratierter Festtagsfotos das Gefühl, außen vor zu sein",
    "fr": "Comparaison aux réseaux — Défiler des photos de fêtes parfaites et se sentir mis à l’écart",
    "es": "Comparación con Escaparates — Ver fotos editadas de cenas y sentir que quedaste afuera",
    "pt": "Comparação com Vitrines — Rolar fotos editadas de festas e sentir exclusão"
  },
  {
    "id": "eve_pressure",
    "en": "Dec 31 Countdown Dread — Feeling like spending New Year’s Eve quietly means something is wrong",
    "ko": "연말 카운트다운 압박 — 조용히 혼자 보내는 12월 31일이 초라하게 느껴짐",
    "zh": "跨年倒计时压迫 — 觉得安静独处度过 12 月 31 日好像哪里不对劲",
    "ja": "大晦日カウントダウン圧迫 — 静かに一人で過ごす12月31日が寂しく思えてしまう",
    "de": "Silvester-Druck — Das Gefühl, ein ruhiger 31. Dezember allein sei irgendwie „falsch“",
    "fr": "Pression du 31 décembre — Croire qu’un réveillon calme en solo signifie que quelque chose cloche",
    "es": "Presión de Nochevieja — Creer que pasar el 31 en calma significa que algo anda mal contigo",
    "pt": "Pressão da Virada — Achar que passar 31 de dezembro quieto significa que algo está errado"
  },
  {
    "id": "reach_out_hesitation",
    "en": "Reach-Out Hesitation — Assuming friends are too busy and holding back from sending a simple hello",
    "ko": "연락 망설임 — 다들 바쁠 거라 미리 짐작하고 가벼운 안부조차 보내지 못함",
    "zh": "主动联系犹豫 — 预设朋友都很忙，连一句简单问候都不敢发",
    "ja": "連絡のためらい — みんな忙しいはずと決めつけ、軽い挨拶すら送れない",
    "de": "Zögern beim Melden — Annehmen, alle seien zu beschäftigt, und kein einfaches Hallo senden",
    "fr": "Hésitation à écrire — Présumer que vos amis sont trop occupés pour un simple bonjour",
    "es": "Duda para Escribir — Asumir que todos están ocupados y frenar un simple saludo",
    "pt": "Receio de Chamar — Supor que todos estão ocupados e segurar um simples oi"
  },
  {
    "id": "missing_third_place",
    "en": "Zero Ambient Presence — Spending multiple winter days completely indoors without casual human faces",
    "ko": "일상 접촉 공백 — 며칠씩 집에만 머물러 카페·서점 같은 가벼운 사람 온기조차 없음",
    "zh": "日常烟火气断档 — 连续几天窝在家里，连咖啡馆或书店里温和的人气都没接触",
    "ja": "日常の人の気配不足 — 何日も家から出ず、カフェや書店の穏やかな温もりすらない",
    "de": "Fehlender Dritter Ort — Mehrere Wintertage völlig drinnen ohne beiläufige menschliche Nähe",
    "fr": "Manque de tiers-lieu — Passer plusieurs jours chez soi sans présence humaine apaisante",
    "es": "Cero Presencia Compartida — Pasar varios días seguidos bajo techo sin ver rostros amables",
    "pt": "Zero Presença Compartilhada — Passar dias seguidos em casa sem ver rostos humanos leves"
  },
  {
    "id": "grief_anniversary",
    "en": "Seasonal Missing — Year-end amplifying memories of people, chapters, or versions of life you miss",
    "ko": "연말 그리움 증폭 — 한 해가 바뀔 때 떠나간 사람이나 지난 시절이 유독 크게 떠오름",
    "zh": "岁末思念放大 — 换年时刻特别容易勾起对逝去之人或过往章节的怀念",
    "ja": "年末の喪失感・懐かしさ — 年の瀬に大切な人や過ぎた日々の記憶が大きく浮かぶ",
    "de": "Saisonales Vermissen — Das Jahresende verstärkt Erinnerungen an vermisste Menschen oder Kapitel",
    "fr": "Nostalgie de fin d’année — Le passage d’année ravive le manque de proches ou d’anciens chapitres",
    "es": "Nostalgia de Fin de Año — Diciembre amplificando recuerdos de personas o etapas extrañadas",
    "pt": "Saudade Sazonal — Fim de ano amplificando memórias de pessoas ou fases queridas"
  }
];
  var TIERS = {
  "low": {
    "enT": "Heavy Seasonal Loneliness — Mute Highlight Feeds & Anchor 1 Warm Micro-Contact",
    "koT": "깊은 연말 외로움 — SNS 비교 피드를 잠시 끄고 가벼운 온기 접촉 1개를 먼저 만드세요",
    "enD": "Research shows holiday loneliness spikes most from passive social-media comparison. Stepping into a cozy third place (café, library) and sending one zero-pressure text shifts your nervous system quickly.",
    "koD": "연말 외로움은 실제 고립보다 SNS 비교 소비에서 가장 크게 증폭됩니다. 피드를 잠시 끄고 동네 서점·카페 같은 편안한 공간에 20분 머무는 것만으로도 신경계가 부드러워집니다.",
    "enS": "\"No need to reply right away—just saw something that reminded me of you and wanted to wish you a gentle end to 2026!\"",
    "koS": "\"바쁘면 답장 천천히 해도 돼! 문득 생각나서 2026년 연말 따뜻하게 잘 보내라고 인사 남기고 가.\"",
    "enL": [
      "Mute or log out of visual social feeds on Dec 24–25 and Dec 31–Jan 1.",
      "Visit a cozy public third place (bookshop, library, bakery) for 25 minutes of gentle ambient warmth.",
      "Plan one intentional solo comfort ritual (favorite meal, classic movie, warm bath) rather than waiting passively."
    ],
    "koL": [
      "12월 24~25일, 31일~1월 1일에는 비교를 부르는 SNS 앱 알림을 잠시 꺼 두세요.",
      "동네 서점·도서관·카페에서 25분간 부드러운 일상의 온기를 느껴 보세요.",
      "그냥 흘려보내기보다 좋아하는 음식·영화·반신욕으로 나만의 근사한 연말 의식을 예약하세요."
    ],
    "zhT": "较深岁末孤独感 — 先静音比较型动态，建立 1 个温暖微连接",
    "zhD": "研究表明节日孤独感最大的放大器是被动的社交媒体比较。走进书店或咖啡馆感受 25 分钟柔和烟火气，并发出一条零压力问候，神经系统很快会松弛下来。",
    "zhS": "“不用急着回消息——刚好看到一个小东西想起你，祝你 2026 年底温柔顺心！”",
    "zhL": [
      "在 12 月 24–25 日及 12 月 31 日–1 月 1 日暂时静音或退出视觉类社交软件。",
      "去社区书店、图书馆或烘焙店待 25 分钟，感受轻松不打扰的人间烟火。",
      "主动为自己安排 1 个专属治愈仪式（心仪美食、经典电影、热水澡），而非被动等待。"
    ],
    "jaT": "深い年末の孤独感 — SNS比較フィードを閉じ、温かいミニ接点を1つ作る",
    "jaD": "研究では年末年始の孤独感はSNSの受動的比較で最も増幅されます。カフェや書店で25分穏やかな空気を感じ、気負わない一言を送るだけで心が和らぎます。",
    "jaS": "「返信はいつでも大丈夫！ふと思い出して、2026年の年末を穏やかに過ごせますようにと挨拶だけ送るね。」",
    "jaL": [
      "12月24〜25日・31日〜1月1日は比較を招くSNSアプリ通知を一時オフにする。",
      "近所の書店・図書館・カフェで25分間、穏やかな日常の温もりを感じる。",
      "受け身で待つ代わりに、好きな食事・映画・入浴で自分だけの心地よい儀式を予約する。"
    ],
    "deT": "Starke saisonale Einsamkeit — Vergleichs-Feeds stumm schalten & 1 warmen Mikrokontakt setzen",
    "deD": "Studien zeigen: Feiertags-Einsamkeit wächst vor allem durch passives Social-Media-Vergleichen. 25 Minuten an einem gemütlichen Dritten Ort und eine druckfreie Nachricht beruhigen rasch.",
    "deS": "„Kein Stress mit dem Antworten – ich musste gerade an dich denken und wünsche dir einen sanften Ausklang für 2026!“",
    "deL": [
      "Visuelle Social-Media-Feeds am 24.–25. Dez. und 31. Dez.–1. Jan. stummschalten.",
      "25 Minuten in einem gemütlichen Café, einer Buchhandlung oder Bibliothek verbringen.",
      "Ein bewusstes Solo-Wohlfühlritual planen (Lieblingsessen, Film, warmes Bad) statt abzuwarten."
    ],
    "frT": "Solitude saisonnière marquée — Coupez les réseaux de comparaison et créez 1 micro-lien doux",
    "frD": "La solitude des fêtes s’amplifie surtout via la comparaison passive sur les réseaux. Passer 25 minutes dans un tiers-lieu chaleureux et envoyer un message sans pression apaise vite.",
    "frS": "« Pas besoin de répondre tout de suite : quelque chose m’a fait penser à toi et je te souhaite une douce fin 2026 ! »",
    "frL": [
      "Coupez les réseaux visuels les 24–25 déc. et 31 déc.–1er janv.",
      "Passez 25 minutes dans une librairie, bibliothèque ou café chaleureux.",
      "Planifiez un vrai rituel réconfort en solo (plat préféré, film, bain chaud) plutôt que de subir."
    ],
    "esT": "Soledad Estacional Fuerte — Silencia Feeds Festivos y Ancla 1 Micro-Contacto Cálido",
    "esD": "La investigación muestra que la soledad festiva crece más al mirar redes pasivamente. Salir 25 minutos a un \"tercer lugar\" acogedor (café, biblioteca) y mandar un mensaje sin presión cambia rápido el ánimo.",
    "esS": "\"¡Sin nada de prisa en responder! Solo vi algo que me recordó a ti y quería desearte un cierre sereno de 2026.\"",
    "esL": [
      "Silencia o cierra sesión de redes visuales el 24–25 y 31–1 de enero.",
      "Visita un tercer lugar cálido (librería, café, biblioteca) 25 minutos para sentir compañía ambiental suave.",
      "Prepara un ritual elegido a solas (comida favorita, película clásica, baño tibio) en lugar de esperar pasivamente."
    ],
    "ptT": "Solidão Sazonal Alta — Silencie Feeds de Festa e Ancore 1 Micro-Contato",
    "ptD": "Pesquisas mostram que a solidão nas festas sobe mais com uso passivo de redes. Ir 25 minutos a um \"terceiro lugar\" aconchegante (café, livraria) e mandar 1 mensagem leve muda rápido o estado interno.",
    "ptS": "\"Não precisa responder na hora — vi algo que lembrou você e passei para desejar um fim tranquilo de 2026!\"",
    "ptL": [
      "Silencie ou saia de redes visuais nos dias 24–25 e 31–1 de janeiro.",
      "Visite um terceiro lugar acolhedor (cafeteria, livraria, biblioteca) por 25 min para ter calor humano leve.",
      "Monte um ritual intencional solo (prato favorito, filme clássico, banho quente) em vez de esperar passivamente."
    ]
  },
  "mid": {
    "enT": "Tender Season — Blend Cozy Solitude With 2 Light Check-Ins",
    "koT": "마음이 말랑해지는 시기 — 포근한 혼자의 시간과 가벼운 안부 2개를 섞어 보세요",
    "enD": "A tiny reach-out often surprises you—many people feel quietly lonely in December and welcome a simple note.",
    "koD": "사실 12월에 조용히 외로움을 느끼는 사람이 매우 많습니다. 짧은 안부 하나가 서로에게 큰 온기가 됩니다.",
    "enS": "\"Want to do a low-key 30-min walk or coffee sometime in early January?\"",
    "koS": "\"1월 초에 부담 없이 30분 정도 커피나 산책 한 번 할래요?\"",
    "enL": [
      "Send 2 one-line thinking-of-you texts this week.",
      "Book one low-key January meetup to give yourself something warm to look forward to.",
      "Write down 1 kind thing you appreciated about yourself in 2026."
    ],
    "koL": [
      "이번 주 가벼운 1줄 안부를 딱 2명에게 보내 보세요.",
      "1월 초 가벼운 만남 1개를 미리 잡아 기대감을 만들어 두세요.",
      "2026년 한 해 동안 애쓴 나에게 따뜻한 말 1줄을 적어 주세요."
    ],
    "zhT": "柔软敏感季 — 把温馨独处与 2 条轻盈问候结合起来",
    "zhD": "一条极简的问候往往会带来惊喜——其实十二月里悄悄感到孤单、期待一句寒暄的人远比想象中多。",
    "zhS": "“一月初有空轻松散步 30 分钟或者喝杯咖啡吗？”",
    "zhL": [
      "本周给 2 个人各发一条“刚想起你”的一句话问候。",
      "提前约好 1 个一月初的轻松小聚，给自己留一份温暖期待。",
      "写下 1 件你在 2026 年很欣赏自己的温柔小事。"
    ],
    "jaT": "心が繊細になる時期 — 心地よい一人時間と軽い挨拶2通を組み合わせる",
    "jaD": "小さな一歩が意外な温かさを呼びます——12月に静かに寂しさを感じ、短い挨拶を待っている人は多いものです。",
    "jaS": "「1月初めに気軽に30分くらいお茶か散歩でもどう？」",
    "jaL": [
      "今週、2人だけに1行の気軽な近況メッセージを送ってみる。",
      "1月初めの気負わない予定を1つ入れ、温かい楽しみを作る。",
      "2026年に頑張った自分をねぎらう一言を1つ書き留める。"
    ],
    "deT": "Feinfühlige Jahreszeit — Gemütliches Alleinsein mit 2 leichten Grüßen verbinden",
    "deD": "Ein kurzer Gruß überrascht oft positiv – viele Menschen fühlen sich im Dezember leise einsam und freuen sich über ein einfaches Zeichen.",
    "deS": "„Lust auf einen entspannten 30-Minuten-Kaffee oder Spaziergang Anfang Januar?“",
    "deL": [
      "Diese Woche 2 kurze „Ich denk an dich“-Nachrichten senden.",
      "Ein lockeres Treffen für Anfang Januar vereinbaren als warmen Lichtblick.",
      "Eine freundliche Sache aufschreiben, die du 2026 an dir geschätzt hast."
    ],
    "frT": "Saison sensible — Mêlez solitude douce et 2 petits messages légers",
    "frD": "Un simple signe surprend souvent : beaucoup de gens se sentent discrètement seuls en décembre et accueillent volontiers un mot gentil.",
    "frS": "« Ça te dirait un café ou une balade tranquille de 30 minutes début janvier ? »",
    "frL": [
      "Envoyez 2 courts messages « je pense à toi » cette semaine.",
      "Prévoyez une petite rencontre sans pression début janvier pour avoir un horizon chaleureux.",
      "Notez une chose bienveillante que vous appréciez chez vous en 2026."
    ],
    "esT": "Temporada Sensible — Combina Soledad Acogedora con 2 Saludos Ligeros",
    "esD": "Un mensaje corto suele sorprenderte: mucha gente siente soledad discreta en diciembre y agradece un saludo sencillo.",
    "esS": "\"¿Te animas a una caminata breve de 30 min o un café tranquilo a inicios de enero?\"",
    "esL": [
      "Manda esta semana 2 mensajes de una línea diciendo que te acordaste de alguien.",
      "Agenda un encuentro sencillo en enero para tener algo cálido que esperar.",
      "Anota 1 gesto amable que agradeciste de ti mismo en 2026."
    ],
    "ptT": "Temporada Sensível — Misture Solitude Boa com 2 Contatos Leves",
    "ptD": "Um oi curto costuma surpreender: muita gente sente quietude solitária em dezembro e adora uma lembrança simples.",
    "ptS": "\"Topa uma caminhada curta de 30 min ou um café leve no começo de janeiro?\"",
    "ptL": [
      "Envie 2 mensagens de 1 linha esta semana dizendo que pensou em alguém.",
      "Combine um encontro simples em janeiro para ter algo gostoso na agenda.",
      "Escreva 1 atitude gentil que você apreciou em si mesmo em 2026."
    ]
  },
  "high": {
    "enT": "Grounded Warmth — Comfortable in Both Connection & Solitude",
    "koT": "단단한 마음 온기 — 연결과 고독 모두 편안히 누리는 상태",
    "enD": "You hold steady warmth without needing noisy crowds to validate the season.",
    "koD": "시끄러운 파티가 없어도 스스로의 온기와 소중한 연결을 건강하게 지키고 있습니다.",
    "enS": "\"Quiet, honest warmth beats loud, performative celebration.\"",
    "koS": "\"요란한 축하보다 조용하고 진심 어린 온기가 마음을 더 깊게 채운다.\"",
    "enL": [
      "Check in on one friend who might be having a quiet holiday.",
      "Keep your cozy winter reading or walking habit.",
      "Carry one gentle weekly reach-out habit into 2027."
    ],
    "koL": [
      "조용한 연말을 보내고 있을 친구 한 명에게 먼저 안부를 건네 보세요.",
      "나만의 포근한 겨울 산책·독서 루틴을 이어가세요.",
      "2027년에도 매주 1명 안부 묻기 습관을 가볍게 가져가 보세요."
    ],
    "zhT": "踏实的内在暖意 — 联结与独处皆感自在",
    "zhD": "无需喧闹派对的认证，你也能安稳守住内心的温度与真诚联结。",
    "zhS": "“安静而真诚的暖意，胜过喧嚣浮华的表演式庆祝。”",
    "zhL": [
      "主动问候一位可能正在安静过节的朋友。",
      "延续你专属的冬日阅读或散步小习惯。",
      "把每周问候 1 位朋友的轻习惯带进 2027。"
    ],
    "jaT": "落ち着いた心の温もり — つながりも一人の時間も心地よく楽しめる状態",
    "jaD": "騒がしいパーティーがなくても、自分らしい温かさと大切な縁を健やかに保てています。",
    "jaS": "「派手なお祝いより、静かで誠実な温もりの方が心を深く満たす。」",
    "jaL": [
      "静かな年末を過ごしていそうな友人1人に声をかけてみる。",
      "お気に入りの冬の読書・散歩習慣を続ける。",
      "2027年も週1回の軽い挨拶習慣を続けてみる。"
    ],
    "deT": "Geerdete Wärme — Wohlfühlen in Verbindung wie im Alleinsein",
    "deD": "Du trägst ruhige Wärme in dir, ohne laute Partys zur Bestätigung der Saison zu brauchen.",
    "deS": "„Ruhige, ehrliche Wärme schlägt laute, inszenierte Feiern.“",
    "deL": [
      "Dich bei einer Person melden, die ruhige Feiertage verbringt.",
      "Deine gemütliche Winter-Lese- oder Gehroutine beibehalten.",
      "Eine leichte wöchentliche Melde-Gewohnheit mit nach 2027 nehmen."
    ],
    "frT": "Chaleur ancrée — À l’aise autant dans le lien que dans la solitude",
    "frD": "Vous entretenez une chaleur stable sans avoir besoin de foules bruyantes pour valider la saison.",
    "frS": "« Une chaleur calme et sincère vaut mieux qu’une célébration bruyante. »",
    "frL": [
      "Prenez des nouvelles d’un proche qui passe peut-être des fêtes calmes.",
      "Poursuivez votre rituel hivernal de lecture ou de marche.",
      "Emportez en 2027 l’habitude d’un petit message doux par semaine."
    ],
    "esT": "Calidez Arraigada — Cómodo Tanto en Compañía Como Contigo",
    "esD": "Sostienes calidez genuina sin necesitar multitudes ruidosas para validar las fiestas.",
    "esS": "\"La calidez honesta y tranquila supera cualquier celebración forzada.\"",
    "esL": [
      "Escribe brevemente a alguna amistad que quizá esté pasando fiestas tranquilas.",
      "Mantén tu hábito invernal de paseo o lectura cálida.",
      "Lleva a 2027 el hábito de un saludo breve semanal."
    ],
    "ptT": "Calor Bem Ancorado — À Vontade na Companhia e na Solitude",
    "ptD": "Você sustenta afeto firme sem precisar de multidões barulhentas para validar a data.",
    "ptS": "\"Acolhimento quieto e honesto vale mais que festa forçada.\"",
    "ptL": [
      "Mande um oi para alguém que possa estar passando um feriado mais quieto.",
      "Mantenha seu hábito acolhedor de leitura ou caminhada.",
      "Leve para 2027 o costume semanal de 1 mensagem gentil."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_holiday_loneliness_2026_v1";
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
      window.gtag('event', "holiday_loneliness_2026_complete", {
        tool_slug: "year-end-loneliness-gentle-connection-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/year-end-loneliness-gentle-connection-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "year-end-loneliness-gentle-connection-plan",
        filename: "dopabrain-year-end-loneliness-gentle-connection-plan-card.png",
        badge: "2026–2027 GENTLE CARE • HOLIDAY LONELINESS & WARM CONNECTION",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#a855f7",
        accent2: "#38bdf8"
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