/* Situationship, Mixed Signals & Breadcrumbing Reality Decoder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Situationship, Mixed Signals & Breadcrumbing Reality Decoder | DopaBrain",
    "metaDesc": "Warm and intense one night, then cold and vague for 4 days? Decode intermittent reinforcement vs genuine busyness and copy a calm, dignified clarity script locally.",
    "kicker": "DATING & ATTACHMENT PSYCHOLOGY • MIXED SIGNALS REALITY DECODER",
    "heroTitle": "Situationship, Mixed Signals & Breadcrumbing Reality Decoder",
    "heroLead": "Warm and intense one night, then cold and vague for 4 days? Decode intermittent reinforcement vs genuine busyness and copy a calm, dignified clarity script locally.",
    "chip1": "5 Mixed-Signal Loops",
    "chip2": "Dignity Clarity Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT THE PATTERN (NOT JUST THEIR SWEETEST TEXT) (1 = CONSISTENT, 5 = HOT & COLD)",
    "step1Title": "What does their actual follow-through look like over the last 3 weeks?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My non-negotiable minimum standard for how I want to feel in dating (100% local):",
    "ctaBtn": "Decode This Pattern & Get My Script",
    "resultBadge": "STEP 2 • YOUR MIXED-SIGNALS CLARITY VERDICT",
    "noteTitle": "My Dating Standard Anchor",
    "meterLabel": "Relationship Clarity & Consistency",
    "scriptTitle": "Calm, High-Self-Respect Clarity Message (Zero Clinging, Zero Games)",
    "stepsTitle": "3 Moves to Break the Intermittent-Reinforcement Hook",
    "stickyTitle": "Understand why mixed signals hook your attachment system so hard",
    "stickySub": "Take the free Attachment Style Test",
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
    "title": "썸·어장·밀당(Mixed Signals) 현실 판독기 & 정리 멘트 | DopaBrain",
    "metaDesc": "냉온탕 연락과 브레드크럼빙의 간헐적 보상 중독을 판독하고 품위 있는 선 긋기 멘트를 생성합니다.",
    "kicker": "연애·이성관계 심리 · 썸·어장·밀당(Mixed Signals) 현실 판독기 & 품위 있는 정리 멘트",
    "heroTitle": "썸·어장·밀당(Mixed Signals) 현실 판독기 & 정리 멘트",
    "heroLead": "냉온탕 연락과 브레드크럼빙의 간헐적 보상 중독을 판독하고 품위 있는 선 긋기 멘트를 생성합니다.",
    "chip1": "5가지 어장·혼선 신호",
    "chip2": "품위 있는 확인 멘트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 말 한마디가 아닌 \"행동의 일관성\" 점검 (1 = 일관됨, 5 = 극심한 밀당)",
    "step1Title": "최근 3주간 상대의 \"말\"이 아니라 실제 \"행동과 일관성\"은 어땠나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 내가 연애·썸에서 절대 양보하지 않을 최소 기준 1가지 (100% 로컬):",
    "ctaBtn": "관계 패턴 판독 & 대화 멘트 보기",
    "resultBadge": "2단계 • 썸·밀당 현실 판독 및 품위 있는 대응 프로토콜",
    "noteTitle": "나의 연애 최소 기준",
    "meterLabel": "관계 일관성·안정 지수",
    "scriptTitle": "매달리거나 감정싸움 없이 품위 있게 선을 긋는 1문장",
    "stepsTitle": "간헐적 보상(어장·밀당) 중독에서 빠져나오는 3단계",
    "stickyTitle": "애매한 썸과 밀당이 왜 나를 유독 강하게 흔드는지 확인해 볼까요?",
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
    "title": "暧昧推拉与“面包屑”情感信号现实解码器 | DopaBrain",
    "heroTitle": "暧昧推拉与“面包屑”情感信号现实解码器",
    "heroLead": "忽冷忽热让你焦虑上瘾？本地识别间歇性强化陷阱并生成体面清晰的边界话术。",
    "metaDesc": "忽冷忽热让你焦虑上瘾？本地识别间歇性强化陷阱并生成体面清晰的边界话术。"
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
    "title": "曖昧な関係・脈あり脈なし現実チェッカー＆境界フレーズ | DopaBrain",
    "heroTitle": "曖昧な関係・脈あり脈なし現実チェッカー＆境界フレーズ",
    "heroLead": "急に冷たくなる駆け引き（間欠強化）を見抜き、品よく距離を整えるメッセージを作成します。",
    "metaDesc": "急に冷たくなる駆け引き（間欠強化）を見抜き、品よく距離を整えるメッセージを作成します。"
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
    "title": "Decodificador de Situacionship, Señales Mixtas y Migajas | DopaBrain",
    "metaDesc": "¿Cercanía intensa una noche y frialdad vaga 4 días? Distingue refuerzo intermitente de ocupación real y obtén un guion digno y sereno.",
    "kicker": "PSICOLOGÍA DE CITAS Y APEGO • CLARIDAD ANTE SEÑALES MIXTAS",
    "heroTitle": "Decodificador de Señales Mixtas y Breadcrumbing",
    "heroLead": "¿Cálido/a e intenso/a una noche y frío/a 4 días después? Distingue el refuerzo intermitente de estar ocupado/a de verdad y copia un guion sereno con amor propio.",
    "chip1": "5 bucles de señal mixta",
    "chip2": "Guion con dignidad",
    "step1Badge": "PASO 1 • AUDITA EL PATRÓN REAL (NO SOLO SU MENSAJE MÁS DULCE) (1 = CONSTANTE, 5 = FRÍO/CALIENTE)",
    "step1Title": "¿Cómo fue su coherencia real en las últimas 3 semanas?",
    "step1Sub": "Tus respuestas quedan 100% privadas en tu navegador; no se envía ningún dato.",
    "inputLabel": "Opcional: mi estándar mínimo innegociable en cómo quiero sentirme (100% local):",
    "ctaBtn": "Decodificar Patrón y Ver Guion",
    "resultBadge": "PASO 2 • TU VEREDICTO DE CLARIDAD Y CONSISTENCIA",
    "noteTitle": "Mi Estándar Mínimo al Salir con Alguien",
    "meterLabel": "Claridad y Constancia del Vínculo",
    "scriptTitle": "Mensaje Sereno de Alto Autorrespeto (Sin Apego Ansioso ni Juegos)",
    "stepsTitle": "3 Movimientos para Romper el Enganche por Refuerzo Intermitente",
    "stickyTitle": "Descubre por qué las señales mixtas activan tanto tu apego",
    "stickySub": "Haz gratis el Test de Estilo de Apego",
    "stickyBtn": "Estilo de Apego →"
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
    "title": "Decodificador de Sinais Mistos e Breadcrumbing | DopaBrain",
    "metaDesc": "Carinhoso(a) numa noite e frio(a) por 4 dias? Separe reforço intermitente de rotina ocupada e copie um script calmo com dignidade.",
    "kicker": "PSICOLOGIA AFETIVA • CLAREZA DIANTE DE SINAIS MISTOS",
    "heroTitle": "Decodificador de Sinais Mistos e Breadcrumbing",
    "heroLead": "Quente e intenso numa noite, frio e vago por 4 dias? Diferencie reforço intermitente de correria genuína no navegador e copie um script calmo de alto respeito próprio.",
    "chip1": "5 ciclos de sinal misto",
    "chip2": "Script com dignidade",
    "step1Badge": "PASSO 1 • AUDITE O PADRÃO REAL (NÃO SÓ A MENSAGEM MAIS FOFA) (1 = CONSTANTE, 5 = QUENTE/FRIO)",
    "step1Title": "Como foram as ações concretas dessa pessoa nas últimas 3 semanas?",
    "step1Sub": "Suas respostas ficam 100% privadas neste navegador — nada é enviado.",
    "inputLabel": "Opcional: meu padrão mínimo inegociável de como quero me sentir (100% local):",
    "ctaBtn": "Decodificar Padrão e Gerar Script",
    "resultBadge": "PASSO 2 • SEU VEREDITO DE CLAREZA E CONSISTÊNCIA",
    "noteTitle": "Meu Padrão Mínimo em Relações",
    "meterLabel": "Clareza e Consistência do Vínculo",
    "scriptTitle": "Mensagem Calma e Firme (Zero Carência, Zero Joguinhos)",
    "stepsTitle": "3 Atitudes para Quebrar o Gancho do Reforço Intermitente",
    "stickyTitle": "Entenda por que sinais mistos fisgam tanto seu sistema de apego",
    "stickySub": "Faça grátis o Teste de Estilo de Apego",
    "stickyBtn": "Estilo de Apego →"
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
    "title": "Situationship, Mixed Signals & Breadcrumbing Realitäts-Check | DopaBrain",
    "heroTitle": "Situationship, Mixed Signals & Breadcrumbing Realitäts-Check",
    "heroLead": "Mal warm, dann tagelang kalt? Entlarve intermittierende Verstärkung und kopiere klare Grenzen.",
    "metaDesc": "Mal warm, dann tagelang kalt? Entlarve intermittierende Verstärkung und kopiere klare Grenzen."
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
    "title": "Décodeur Situationship, Signaux Mixtes & Breadcrumbing | DopaBrain",
    "heroTitle": "Décodeur Situationship, Signaux Mixtes & Breadcrumbing",
    "heroLead": "Chaud un soir, distant 4 jours ? Repérez le renforcement intermittent et copiez une réponse digne.",
    "metaDesc": "Chaud un soir, distant 4 jours ? Repérez le renforcement intermittent et copiez une réponse digne."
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
    "title": "Детектор смешанных сигналов, situationship и бредкрамбинга | DopaBrain",
    "heroTitle": "Детектор смешанных сигналов, situationship и бредкрамбинга",
    "heroLead": "То тепло, то холод 4 дня? Распознайте прерывистое подкрепление и выберите достойный ответ.",
    "metaDesc": "То тепло, то холод 4 дня? Распознайте прерывистое подкрепление и выберите достойный ответ."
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
    "title": "सिचुएशनशिप, मिक्स्ड सिग्नल्स और ब्रेडक्रंबिंग रियलिटी चेक | DopaBrain",
    "heroTitle": "सिचुएशनशिप, मिक्स्ड सिग्नल्स और ब्रेडक्रंबिंग रियलिटी चेक",
    "heroLead": "गर्म-ठंडे व्यवहार के पैटर्न को पहचानें और सम्मानजनक स्पष्टता स्क्रिप्ट लोकल पाएं।",
    "metaDesc": "गर्म-ठंडे व्यवहार के पैटर्न को पहचानें और सम्मानजनक स्पष्टता स्क्रिप्ट लोकल पाएं।"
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
    "title": "Dekoder Situationship, Sinyal Campuran & Breadcrumbing | DopaBrain",
    "heroTitle": "Dekoder Situationship, Sinyal Campuran & Breadcrumbing",
    "heroLead": "Hangat semalam lalu dingin 4 hari? Kenali pola intermittent reinforcement & salin batas tegas.",
    "metaDesc": "Hangat semalam lalu dingin 4 hari? Kenali pola intermittent reinforcement & salin batas tegas."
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
    "title": "Situationship, Karışık Sinyaller ve Breadcrumbing Testi | DopaBrain",
    "heroTitle": "Situationship, Karışık Sinyaller ve Breadcrumbing Testi",
    "heroLead": "Bir gün sıcak bir gün soğuk mu? Aralıklı pekiştirme döngüsünü fark edin ve net sınır mesajı alın.",
    "metaDesc": "Bir gün sıcak bir gün soğuk mu? Aralıklı pekiştirme döngüsünü fark edin ve net sınır mesajı alın."
  }
};
  var AXES = [
  {
    "id": "hot_cold_whiplash",
    "en": "Hot-and-Cold Whiplash — Intense affection followed by sudden 3–5 day dry spells",
    "ko": "냉온탕 온도차 — 밤엔 다정하다가 며칠간 갑자기 차갑고 무성의해짐",
    "zh": "忽冷忽热过山车 — 一晚无比亲密，随后连续 3～5 天冷淡敷衍",
    "ja": "温度差のジェットコースター — 昨夜は優しかったのに急に3〜5日冷たくなる",
    "de": "Heiß-Kalt-Schleudertrauma — Erst intensiv nah, dann 3–5 Tage Funkstille",
    "fr": "Chaud-froid brutal — Intense un soir, puis distant pendant 3 à 5 jours",
    "es": "Vaivén frío-calor — Mucho afecto seguido de 3 a 5 días de sequía repentina",
    "pt": "Efeito quente-e-frio — Afeto intenso seguido de sumiço seco de 3 a 5 dias"
  },
  {
    "id": "late_night_only",
    "en": "Convenience-Only Effort — Reaching out mostly late at night or last-minute when bored",
    "ko": "편의성 연락 — 미리 약속 잡기보다 심심하거나 늦은 밤에만 갑작스럽게 연락함",
    "zh": "便利型联系 — 很少提前正式约会，大多在深夜或无聊时临时找你",
    "ja": "都合のいい連絡 — 事前予定は組まず深夜や暇な時だけ急に連絡が来る",
    "de": "Bequemlichkeits-Kontakt — Meldet sich meist nur spät nachts oder spontan",
    "fr": "Effort de convenance — Écrit surtout tard le soir ou à la dernière minute",
    "es": "Esfuerzo solo por conveniencia — Aparece tarde de noche o a última hora por aburrimiento",
    "pt": "Esforço só por conveniência — Aparece tarde da noite ou em cima da hora quando entediado(a)"
  },
  {
    "id": "label_allergy",
    "en": "Clarity Avoidance — Changing the subject or getting vague whenever you ask what you are",
    "ko": "관계 정의 회피 — 서로의 방향을 물으면 농담으로 넘기거나 모호하게 얼버무림",
    "zh": "回避关系定义 — 一问彼此方向就开玩笑岔开话题或含糊其辞",
    "ja": "関係性の定義回避 — 二人の方向を聞くと冗談ではぐらかされる",
    "de": "Klarheits-Allergie — Weicht aus, sobald du fragst, woran ihr seid",
    "fr": "Allergie à la clarté — Élude dès que vous demandez où va la relation",
    "es": "Alergia a definir — Cambia de tema o responde vago cuando preguntas qué sois",
    "pt": "Alergia a definir — Muda de assunto ou desconversa ao perguntar o que vocês têm"
  },
  {
    "id": "breadcrumb_timing",
    "en": "Breadcrumb Timing — Sending just one tiny emoji or Story like right as you start moving on",
    "ko": "떡밥(브레드크럼빙) 타이밍 — 내가 마음을 접으려 할 때쯤 스토리 좋아요·안부 1줄을 던짐",
    "zh": "精准投喂“面包屑” — 每当你准备放下时，刚好发个表情或点赞动态",
    "ja": "絶妙なパンくず（思わせぶり） — 諦めかけた頃にスタンプやいいねが来る",
    "de": "Breadcrumb-Timing — Ein kleines Emoji oder Story-Like genau dann, wenn du loslässt",
    "fr": "Timing breadcrumbing — Un petit like ou message juste quand vous passez à autre chose",
    "es": "Migajas calculadas — Manda un emoji o like justo cuando empiezas a soltarlo",
    "pt": "Migalhas cronometradas — Manda um emoji ou curtida bem quando você começa a desapegar"
  },
  {
    "id": "anxiety_as_chemistry",
    "en": "Confusion Mistaken for Spark — Spending hours decoding text timestamps with friends",
    "ko": "불안을 설렘으로 착각 — 답장 시간과 말투를 해석하느라 하루 에너지를 다 쏟음",
    "zh": "把焦虑误当心动 — 花几小时和朋友逐字分析回复时间与语气",
    "ja": "不安をときめきと錯覚 — 返信時間や文面の深読みで1日の体力を消耗する",
    "de": "Verwirrung als Chemie — Stundenlang Zeitstempel und Nachrichten analysieren",
    "fr": "Confusion prise pour alchimie — Passer des heures à décoder les temps de réponse",
    "es": "Confundir ansiedad con química — Pasar horas descifrando tiempos de respuesta",
    "pt": "Confundir confusão com química — Passar horas decifrando demora de resposta com amigos"
  }
];
  var TIERS = {
  "low": {
    "enT": "Strong Mixed-Signal / Breadcrumbing Pattern — Choose Clarity Over Guessing",
    "koT": "뚜렷한 간헐적 보상(어장·혼선) 패턴 — 해석을 멈추고 명료함을 선택하세요",
    "enD": "Behavioral psychology shows unpredictable \"hot-and-cold\" attention mimics a slot machine (intermittent reinforcement), triggering intense craving that feels like soulmate chemistry when it is actually nervous-system anxiety.",
    "koD": "심리학에서 예측 불가능한 다정함과 무관심의 반복은 슬롯머신과 같은 \"간헐적 보상\"을 일으킵니다. 지금 느끼는 강렬한 집착은 운명의 설렘이 아니라 신경계의 불안 반응일 가능성이 매우 높습니다.",
    "enS": "\"I’ve really enjoyed getting to know you, and I’m looking for consistent effort and clear direction. If you’re not in a place for that right now, no hard feelings—I’m going to step back and wish you well.\"",
    "koS": "\"함께한 시간은 즐거웠어요. 다만 저는 서로 마음이 헷갈리지 않고 일관성 있게 이어지는 관계를 원해요. 지금 그런 방향이 아니라면 서운함 없이 여기서 정리하고 응원할게요.\"",
    "enL": [
      "Stop decoding isolated sweet texts—judge strictly by 3-week behavioral consistency.",
      "Ask once clearly and calmly, then accept any vague answer as a clear \"no\".",
      "Mute their Stories for 14 days so breadcrumbs stop resetting your nervous system."
    ],
    "koL": [
      "예외적인 다정한 카톡 1개 해석을 멈추고, 최근 3주의 일관된 행동만 객관적으로 보세요.",
      "차분하게 딱 한 번 방향을 묻고, 또 애매한 답이 돌아오면 그것을 명확한 거절로 받아들이세요.",
      "마음을 정리하는 14일간 상대 SNS 스토리를 뮤트해 떡밥에 흔들리지 마세요."
    ],
    "zhT": "明显忽冷忽热 / 面包屑模式 — 停止猜谜，选择清晰与体面",
    "zhD": "斯金纳的“间歇性强化”表明，不可预测的忽冷忽热就像老虎机一样刺激多巴胺渴求——你此刻感受到的强烈执念往往是神经焦虑，而非灵魂契合。",
    "zhS": "“和你相处过得很愉快，但我期待的是稳定投入、不需要反复猜测的关系。如果你现在不在同一个节奏上，没关系，我就体面退后，祝你一切顺利。”",
    "zhL": [
      "停止反复重读某一条甜蜜聊天，只用近 3 周的行为一致性做判断。",
      "温和清晰地确认一次方向，任何模糊推脱都直接视为明确的“不”。",
      "静音对方动态 14 天，别让零星点赞不断重置你的戒断进度。"
    ],
    "jaT": "明確な間欠強化（思わせぶり）パターン — 推測をやめ、品よく明確さを選んでください",
    "jaD": "予測不能な優しさと放置の繰り返しはスロットマシンのような「間欠強化」を生み、不安を強い恋心と錯覚させます。",
    "jaS": "「一緒に過ごす時間は楽しかったです。ただ私は、迷わず安定して向き合える関係を望んでいます。今そのタイミングでないなら無理なく一歩引きますね。」",
    "jaL": [
      "たった1通の甘い言葉ではなく、直近3週間の行動の一貫性だけで見てください。",
      "穏やかに一度だけ方向を確認し、曖昧な返答は明確なNOとして受け止めましょう。",
      "14日間SNSストーリーをミュートし、思わせぶりな反応で心が揺れないようにしましょう。"
    ],
    "deT": "Klares Mixed-Signals- / Breadcrumbing-Muster — Wähle Klarheit statt Rätselraten",
    "deD": "Unberechenbare Heiß-Kalt-Aufmerksamkeit wirkt wie ein Spielautomat (intermittierende Verstärkung) und tarnt Nervensystem-Stress als große Chemie.",
    "deS": "„Ich habe die Zeit mit dir genossen, suche aber verlässliches Interesse und klare Richtung. Wenn das für dich gerade nicht passt, kein Problem – ich ziehe mich respektvoll zurück.“",
    "deL": [
      "Bewerte nicht einzelne süße Nachrichten, sondern 3 Wochen echtes Verhalten.",
      "Frage einmal ruhig nach Klarheit und akzeptiere vage Antworten als klares Nein.",
      "Schalte Storys für 14 Tage stumm, damit Breadcrumbs dich nicht zurückwerfen."
    ],
    "frT": "Schéma fort de signaux mixtes / breadcrumbing — Choisissez la clarté",
    "frD": "L’attention imprévisible fonctionne comme une machine à sous (renforcement intermittent) et fait passer l’anxiété pour de la passion.",
    "frS": "« J’ai apprécié nos moments, mais je recherche un engagement cohérent et clair. Si ce n’est pas ton moment, sans rancune, je préfère prendre du recul. »",
    "frL": [
      "Jugez uniquement sur 3 semaines de constance, pas sur un seul message doux.",
      "Demandez une fois calmement et traitez toute réponse floue comme un non.",
      "Mettez ses stories en sourdine 14 jours pour couper les miettes d’attention."
    ],
    "esT": "Patrón fuerte de señales mixtas / breadcrumbing — Elige claridad",
    "esD": "La psicología conductual muestra que la atención intermitente imita una tragaperras: dispara ansia que parece química especial cuando en realidad es ansiedad nerviosa.",
    "esS": "«Me gustó conocerte, y busco esfuerzo constante y una dirección clara. Si ahora mismo no estás en ese punto, sin rencores: doy un paso atrás y te deseo lo mejor.»",
    "esL": [
      "Deja de analizar mensajes bonitos aislados: juzga por constancia de 3 semanas.",
      "Pregunta una vez con calma y acepta cualquier respuesta vaga como un «no» claro.",
      "Silencia sus Stories 14 días para que las migajas dejen de reiniciar tu ansiedad."
    ],
    "ptT": "Padrão forte de sinais mistos / migalhas — Escolha clareza",
    "ptD": "A psicologia comportamental mostra que atenção imprevisível imita máquina caça-níquel: gera fissura que parece paixão intensa quando na verdade é ansiedade nervosa.",
    "ptS": "“Gostei de te conhecer, mas busco constância e direção clara. Se você não estiver nesse momento agora, tudo bem mesmo — vou dar um passo atrás e te desejar o melhor.”",
    "ptL": [
      "Pare de analisar mensagens fofas isoladas — julgue pela consistência de 3 semanas.",
      "Pergunte uma única vez com calma e aceite resposta vaga como um “não” claro.",
      "Silencie os Stories por 14 dias para migalhas pararem de reiniciar sua ansiedade."
    ]
  },
  "mid": {
    "enT": "Unclear Phase — Test Consistency With One Direct, Warm Request",
    "koT": "모호한 탐색 구간 — 눈치게임 대신 담백하고 따뜻한 요청 1번으로 확인하세요",
    "enD": "Sometimes genuine busyness looks like disinterest. One clear, low-drama check-in reveals whether they step up with real effort.",
    "koD": "단순한 바쁨인지 무관심인지는 눈치게임으로 알 수 없습니다. 담백하게 1번 표현했을 때 상대의 후속 행동이 정답을 보여 줍니다.",
    "enS": "\"I like spending time with you—let’s actually put a proper dinner or coffee on the calendar this week instead of playing it by ear.\"",
    "koS": "\"같이 보내는 시간이 좋아서요! 매번 즉흥적으로 맞추기보다 이번 주에 편한 날 하루 미리 정해서 식사할까요?\"",
    "enL": [
      "Propose one concrete advance plan and observe whether they match effort.",
      "Keep your own hobbies, friends, and sleep schedule fully intact.",
      "Remind yourself: genuine interest feels steady, not confusing."
    ],
    "koL": [
      "미리 날짜를 잡는 구체적 약속을 1번 제안하고 상대가 성의를 보이는지 관찰하세요.",
      "상대 연락을 기다리며 내 취미·친구·수면 루틴을 멈추지 마세요.",
      "진짜 호감은 불안하고 복잡하지 않고, 담백하고 편안합니다."
    ],
    "zhT": "关系模糊试探期 — 用一次温暖具体的正式邀约测试诚意",
    "zhD": "有时对方是真的忙碌，但靠猜永远没有答案。一次落落大方的具体邀约就能看清对方是否愿意双向奔赴。",
    "zhS": "“和你聊天挺开心的，与其每次临时碰运气，不如这周提前定个时间一起吃顿晚饭吧？”",
    "zhL": [
      "提出 1 次提前约好的具体计划，观察对方是否认真回应。",
      "保持自己的运动、朋友与睡眠节奏不被等待打乱。",
      "记住：真诚的喜欢让人安心舒展，而不是整天猜忌。"
    ],
    "jaT": "曖昧な探索ゾーン — 駆け引きではなく温かい具体的な誘い1回で確かめましょう",
    "jaD": "本当に忙しいだけかどうかも、一度だけ素直に具体的な予定を提案すれば行動が答えを教えてくれます。",
    "jaS": "「一緒にいる時間が好きなので、急な予定より今週どこかで落ち着いて食事でもしませんか？」",
    "jaL": [
      "事前に日時を決める具体的な誘いを1回だけ提案して反応を見ましょう。",
      "連絡待ちで自分の趣味や友人との予定を止めないでください。",
      "本物の好意は不安ではなく穏やかな安心感を連れてきます。"
    ],
    "deT": "Unklare Phase — Teste Verlässlichkeit mit einer warmen, konkreten Einladung",
    "deD": "Manchmal steckt echter Stress dahinter. Ein klarer, entspannter Vorschlag zeigt sofort, ob echtes Interesse da ist.",
    "deS": "„Ich verbringe gern Zeit mit dir – lass uns diese Woche einfach fest ein Abendessen oder Kaffee einplanen statt spontan zu schauen.“",
    "deL": [
      "Schlage ein konkretes Treffen im Voraus vor und beobachte die Initiative.",
      "Halte deine eigenen Hobbys, Freunde und deinen Schlaf intakt.",
      "Echtes Interesse fühlt sich ruhig und klar an, nicht verwirrend."
    ],
    "frT": "Phase floue — Testez la constance avec une proposition simple et chaleureuse",
    "frD": "Parfois un emploi du temps chargé brouille les pistes. Une invitation claire et posée révèle vite l’effort réel.",
    "frS": "« J’aime bien nos moments : on se cale un vrai dîner ou café cette semaine plutôt que de voir au dernier moment ? »",
    "frL": [
      "Proposez un rendez-vous planifié et observez la réciprocité.",
      "Gardez intactes vos sorties, amitiés et heures de sommeil.",
      "Un intérêt sincère apaise plus qu’il n’inquiète."
    ],
    "esT": "Fase poco clara — Pon a prueba la constancia con 1 propuesta concreta",
    "esD": "A veces estar muy ocupado/a parece desinterés. Una propuesta clara y sin drama revela si responde con hechos reales.",
    "esS": "«Disfruto pasando tiempo contigo; esta semana pongamos una cena o café concreto en agenda en vez de improvisar sobre la marcha.»",
    "esL": [
      "Propón un plan concreto con antelación y observa si iguala el esfuerzo.",
      "Mantén intactos tus hobbies, amistades y horas de sueño.",
      "Recuerda: el interés genuino se siente estable, no confuso."
    ],
    "ptT": "Fase nebulosa — Teste consistência com 1 convite concreto",
    "ptD": "Às vezes rotina corrida parece desinteresse. Um convite simples e direto revela rápido se há empenho real.",
    "ptS": "“Gosto da sua companhia — vamos marcar um café ou jantar certo na agenda esta semana em vez de deixar solto.”",
    "ptL": [
      "Proponha um plano concreto com antecedência e observe se há reciprocidade.",
      "Mantenha seus hobbies, amigos e rotina de sono intactos.",
      "Lembre-se: interesse genuíno traz paz, não confusão."
    ]
  },
  "high": {
    "enT": "Steady Mutual Effort — Grounded Connection Energy",
    "koT": "건강한 상호 일관성 — 불안 없는 안정적 호감 흐름",
    "enD": "Actions and words are aligned without guessing games. Enjoy getting to know each other at a calm pace.",
    "koD": "말과 행동이 일치하고 눈치게임이 없는 건강한 흐름입니다. 편안한 속도로 관계를 즐기세요.",
    "enS": "\"Consistency is the quietest and clearest green flag.\"",
    "koS": "\"일관된 태도는 가장 조용하지만 가장 확실한 그린 플래그다.\"",
    "enL": [
      "Notice how calm your nervous system feels around consistent people.",
      "Express appreciation directly when effort feels good.",
      "Keep healthy personal boundaries as closeness grows."
    ],
    "koL": [
      "일관된 사람 옆에서 내 신경계가 얼마나 편안한지 느껴 보세요.",
      "고마운 배려가 느껴질 때 솔직하게 표현해 주세요.",
      "가까워질수록 서로의 개인 시간과 경계도 건강히 지켜 주세요."
    ],
    "zhT": "稳定双向奔赴 — 踏实舒适的健康好感",
    "zhD": "言行一致、没有心理拉扯与猜谜游戏，安心享受彼此了解的过程。",
    "zhS": "“持续而稳定的一致性，是最安静也最清晰的绿旗。”",
    "zhL": [
      "感受与稳定的人相处时神经系统的松弛感。",
      "对方用心付出时大方表达欣赏与感谢。",
      "随着关系升温继续保持各自的独立空间。"
    ],
    "jaT": "安定した相互努力 — 不安のない健全な好意の流れ",
    "jaD": "言葉と行動が一致し駆け引きがありません。落ち着いたペースで関係を楽しめます。",
    "jaS": "「一貫した誠実さこそ、一番静かで確実なグリーンフラッグ。」",
    "jaL": [
      "安定した相手といる時の安心感を味わってください。",
      "嬉しい気遣いを感じた時は素直に感謝を伝えましょう。",
      "距離が近づいてもお互いの個人時間を大切に保ちましょう。"
    ],
    "deT": "Verlässliches gegenseitiges Interesse — Geerdete Verbindung",
    "deD": "Worte und Taten stimmen überein, ganz ohne Spielchen. Genieße das entspannte Kennenlernen.",
    "deS": "„Beständigkeit ist die leiseste und klarste Green Flag.“",
    "deL": [
      "Spüre, wie ruhig sich dein Nervensystem bei klaren Menschen anfühlt.",
      "Zeige Wertschätzung offen, wenn Einsatz gut tut.",
      "Bewahre gesunde persönliche Grenzen beim Näherkommen."
    ],
    "frT": "Effort mutuel constant — Connexion saine et sereine",
    "frD": "Les actes suivent les mots sans jeux de devinettes. Profitez de cette dynamique apaisée.",
    "frS": "« La constance est le drapeau vert le plus discret et le plus sûr. »",
    "frL": [
      "Savourez le calme ressenti face à quelqu’un de cohérent.",
      "Exprimez votre appréciation simplement.",
      "Gardez un bel équilibre personnel au fil du lien."
    ],
    "esT": "Esfuerzo mutuo estable — Energía de vínculo sano",
    "esD": "Palabras y hechos coinciden sin juegos mentales. Disfruta conociéndose a un ritmo tranquilo.",
    "esS": "«La constancia es la señal verde más silenciosa y clara.»",
    "esL": [
      "Nota lo tranquilo que se siente tu cuerpo junto a alguien coherente.",
      "Expresa gratitud directa cuando su esfuerzo te sienta bien.",
      "Conserva límites personales sanos mientras crece la cercanía."
    ],
    "ptT": "Esforço mútuo estável — Energia de conexão madura",
    "ptD": "Atitudes e palavras caminham juntas sem joguinhos. Aproveite para construir intimidade em ritmo leve.",
    "ptS": "“Consistência é a bandeira verde mais silenciosa e nítida que existe.”",
    "ptL": [
      "Perceba como seu sistema nervoso fica tranquilo perto de gente coerente.",
      "Valorize diretamente quando o empenho do outro faz bem.",
      "Mantenha limites saudáveis conforme a proximidade cresce."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_situationship_check_v1";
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
      window.gtag('event', "situationship_check_complete", { tool_slug: "situationship-mixed-signals-reality-check", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/situationship-mixed-signals-reality-check.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "situationship-mixed-signals-reality-check", filename: "dopabrain-situationship-mixed-signals-reality-check-card.png",
        badge: "DATING & ATTACHMENT PSYCHOLOGY • MIXED SIGNALS REALITY DECODER", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#ec4899", accent2: "#a855f7"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();