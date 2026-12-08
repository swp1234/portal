/* Short-Form (Reels/TikTok/Shorts) 2 AM Scroll-Trance Breaker
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Short-Form (Reels/TikTok/Shorts) 2 AM Scroll-Trance Breaker | DopaBrain",
    "metaDesc": "Said \"just one more video\" 45 minutes ago and now your thumb won’t stop? Break the variable-reward dopamine trance in 90 seconds with a physical exit cue locally.",
    "kicker": "DIGITAL DOPAMINE RESET • 2 AM SHORT-FORM TRANCE BREAKER",
    "heroTitle": "Short-Form (Reels/TikTok/Shorts) 2 AM Scroll-Trance Breaker",
    "heroLead": "Said \"just one more video\" 45 minutes ago and now your thumb won’t stop? Break the variable-reward dopamine trance in 90 seconds with a physical exit cue locally.",
    "chip1": "5 Scroll Hooks",
    "chip2": "90s Physical Exit",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT WHAT LOCKED YOUR THUMB INTO AUTO-SCROLL (1 = LOW, 5 = TRANCE)",
    "step1Title": "Why is stopping this short-form feed feeling weirdly impossible right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The exact 10-second physical action I will do right after closing this screen (100% local):",
    "ctaBtn": "Break My Scroll Trance Now",
    "resultBadge": "STEP 2 • YOUR 90-SECOND VARIABLE-REWARD PATTERN INTERRUPT",
    "noteTitle": "My 10-Second Exit Move",
    "meterLabel": "Scroll-Exit Control Index",
    "scriptTitle": "Anti-Algorithm Reality Cue (The Next Clip Won’t Satisfy Either)",
    "stepsTitle": "3 Physical Pattern Interrupts That Beat Infinite Feeds Fast",
    "stickyTitle": "Discover what hooks your brain’s reward & novelty loops",
    "stickySub": "Take the free Dopamine Type Test",
    "stickyBtn": "Dopamine Type →",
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
    "title": "새벽 2시 릴스·쇼츠·틱톡 숏폼 트랜스 90초 탈출기 | DopaBrain",
    "metaDesc": "\"딱 하나만 더\" 하다 1시간을 날리는 숏폼 무한 스크롤 최면을 90초 물리적 인터럽트로 끊어 냅니다.",
    "kicker": "디지털 도파민 리셋 · 새벽 2시 릴스·쇼츠·틱톡 숏폼 트랜스 90초 탈출기",
    "heroTitle": "새벽 2시 릴스·쇼츠·틱톡 숏폼 트랜스 90초 탈출기",
    "heroLead": "\"딱 하나만 더\" 하다 1시간을 날리는 숏폼 무한 스크롤 최면을 90초 물리적 인터럽트로 끊어 냅니다.",
    "chip1": "5가지 숏폼 훅",
    "chip2": "90초 물리적 탈출",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 지금 엄지손가락을 숏폼에 묶어 둔 훅 점검 (1 = 낮음, 5 = 완전 몰입)",
    "step1Title": "지금 \"딱 하나만 더\" 하면서 숏폼을 끄지 못하는 진짜 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이 화면을 닫고 10초 안에 실행할 물리적 행동 1가지 (100% 로컬):",
    "ctaBtn": "90초 숏폼 트랜스 탈출 플랜 보기",
    "resultBadge": "2단계 • 90초 숏폼 도파민 루프 물리적 차단 프로토콜",
    "noteTitle": "10초 물리적 탈출 동작",
    "meterLabel": "스크롤 주도권 지수",
    "scriptTitle": "알고리즘 최면을 깨는 1문장 현실 자각",
    "stepsTitle": "무한 스크롤을 90초 만에 끊는 3단계 물리적 인터럽트",
    "stickyTitle": "내 뇌가 왜 유독 숏폼·새 자극에 약한지 도파민 성향을 확인해 볼까요?",
    "stickySub": "무료 도파민 유형 테스트 바로가기",
    "stickyBtn": "도파민 유형 →",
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
    "title": "凌晨2点短视频刷屏催眠90秒逃脱器 | DopaBrain",
    "heroTitle": "凌晨2点短视频刷屏催眠90秒逃脱器",
    "heroLead": "说了“最后一个视频”却停不下来？用90秒物理中断法打破变比率多巴胺循环。",
    "metaDesc": "说了“最后一个视频”却停不下来？用90秒物理中断法打破变比率多巴胺循环。"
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
    "title": "深夜2時のショート動画無限スクロール90秒脱出機 | DopaBrain",
    "heroTitle": "深夜2時のショート動画無限スクロール90秒脱出機",
    "heroLead": "「あと1本だけ」が止まらない夜に、物理的パターン遮断で90秒でスマホを置くプロトコル。",
    "metaDesc": "「あと1本だけ」が止まらない夜に、物理的パターン遮断で90秒でスマホを置くプロトコル。"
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
    "title": "Cortador de Trance en Reels/TikTok/Shorts a las 2 AM | DopaBrain",
    "metaDesc": "¿Dijiste «un vídeo más» hace 45 minutos y tu pulgar sigue bajando? Rompe el trance dopaminérgico en 90s con una salida física clara.",
    "kicker": "RESET DE DOPAMINA DIGITAL • CORTAR TRANCE DE 2 AM",
    "heroTitle": "Cortador de Trance en Videos Cortos (2 AM)",
    "heroLead": "¿Dijiste «solo un vídeo más» hace 45 minutos y el pulgar no frena? Corta el trance de recompensa variable en 90 segundos con una señal física real.",
    "chip1": "5 ganchos de scroll",
    "chip2": "Salida física 90s",
    "step1Badge": "PASO 1 • DETECTA QUÉ ATRAPÓ TU PULGAR EN AUTO-SCROLL (1 = BAJO, 5 = TRANCE)",
    "step1Title": "¿Por qué te cuesta tanto soltar estos vídeos cortos ahora?",
    "step1Sub": "Tus respuestas quedan 100% privadas en este navegador; no se guarda nada fuera.",
    "inputLabel": "Opcional: acción física exacta de 10 segundos apenas cierre la pantalla (100% local):",
    "ctaBtn": "Cortar Mi Trance de Scroll Ya",
    "resultBadge": "PASO 2 • TU INTERRUPCIÓN DE PATRÓN EN 90 SEGUNDOS",
    "noteTitle": "Mi Acción Física de Salida (10s)",
    "meterLabel": "Índice de Control para Soltar el Móvil",
    "scriptTitle": "Recordatorio Antialgoritmo (El Siguiente Clip Tampoco Llena)",
    "stepsTitle": "3 Cortes Físicos que Vencen al Feed Infinito Rápido",
    "stickyTitle": "Descubre qué engancha los circuitos de novedad de tu cerebro",
    "stickySub": "Haz gratis el Test de Tipo de Dopamina",
    "stickyBtn": "Tipo de Dopamina →"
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
    "title": "Quebrador de Transe em Reels/TikTok/Shorts às 2h | DopaBrain",
    "metaDesc": "Disse “só mais um vídeo” há 45 minutos e o dedão não para? Quebre o transe de recompensa variável em 90 segundos com uma ação física.",
    "kicker": "DETOX DE DOPAMINA DIGITAL • CORTAR TRANSE DAS 2H",
    "heroTitle": "Quebrador de Transe em Vídeos Curtos (2h)",
    "heroLead": "Falou “só mais um vídeo” há 45 minutos e não consegue largar a tela? Interrompa o transe da recompensa variável em 90 segundos direto no navegador.",
    "chip1": "5 ganchos de scroll",
    "chip2": "Saída física 90s",
    "step1Badge": "PASSO 1 • VEJA O QUE TRAVOU SEU DEDÃO NO AUTOMÁTICO (1 = BAIXO, 5 = TRANSE)",
    "step1Title": "Por que parar de rolar esses vídeos curtos parece quase impossível agora?",
    "step1Sub": "Suas respostas ficam 100% privadas neste navegador — nada é enviado.",
    "inputLabel": "Opcional: ação física exata de 10 segundos assim que eu fechar esta tela (100% local):",
    "ctaBtn": "Quebrar Meu Transe de Scroll Agora",
    "resultBadge": "PASSO 2 • SUA INTERRUPÇÃO DE PADRÃO EM 90 SEGUNDOS",
    "noteTitle": "Minha Ação Física de Saída (10s)",
    "meterLabel": "Índice de Controle para Largar o Celular",
    "scriptTitle": "Lembrete Antialgoritmo (O Próximo Clipe Também Não Vai Saciar)",
    "stepsTitle": "3 Cortes Físicos que Vencem o Feed Infinito Rápido",
    "stickyTitle": "Descubra o que fisga os circuitos de novidade do seu cérebro",
    "stickySub": "Faça grátis o Teste de Tipo de Dopamina",
    "stickyBtn": "Tipo de Dopamina →"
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
    "title": "2-Uhr-Kurzvideo-Scroll-Trance-Stopper (90s) | DopaBrain",
    "heroTitle": "2-Uhr-Kurzvideo-Scroll-Trance-Stopper (90s)",
    "heroLead": "„Nur noch ein Reel“ vor 45 Minuten? Durchbrich die Dopamin-Schleife lokal in 90 Sekunden.",
    "metaDesc": "„Nur noch ein Reel“ vor 45 Minuten? Durchbrich die Dopamin-Schleife lokal in 90 Sekunden."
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
    "title": "Coupe-Transe Reels/TikTok 2h du Matin (90s) | DopaBrain",
    "heroTitle": "Coupe-Transe Reels/TikTok 2h du Matin (90s)",
    "heroLead": "« Encore une dernière vidéo » il y a 45 minutes ? Brisez la transe dopaminergique en 90 secondes.",
    "metaDesc": "« Encore une dernière vidéo » il y a 45 minutes ? Brisez la transe dopaminergique en 90 secondes."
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
    "title": "Выход из транса Reels/TikTok в 2 часа ночи за 90с | DopaBrain",
    "heroTitle": "Выход из транса Reels/TikTok в 2 часа ночи за 90с",
    "heroLead": "«Ещё одно видео» длится уже 45 минут? Прервите дофаминовую петлю физическим сбросом.",
    "metaDesc": "«Ещё одно видео» длится уже 45 минут? Прервите дофаминовую петлю физическим сбросом."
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
    "title": "रात 2 बजे रील्स/शॉर्ट्स स्क्रॉल-ट्रांस 90-सेकंड ब्रेकर | DopaBrain",
    "heroTitle": "रात 2 बजे रील्स/शॉर्ट्स स्क्रॉल-ट्रांस 90-सेकंड ब्रेकर",
    "heroLead": "\"बस एक और वीडियो\" लूप को 90 सेकंड के फिजिकल इंटरप्ट से लोकल तोड़ें।",
    "metaDesc": "\"बस एक और वीडियो\" लूप को 90 सेकंड के फिजिकल इंटरप्ट से लोकल तोड़ें।"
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
    "title": "Pemutus Trans Scroll Reels/TikTok Jam 2 Pagi (90d) | DopaBrain",
    "heroTitle": "Pemutus Trans Scroll Reels/TikTok Jam 2 Pagi (90d)",
    "heroLead": "Bilang \"satu video lagi\" sejak 45 menit lalu? Putus jebakan dopamin dalam 90 detik.",
    "metaDesc": "Bilang \"satu video lagi\" sejak 45 menit lalu? Putus jebakan dopamin dalam 90 detik."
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
    "title": "Gece 2 Reels/TikTok Kaydırma Transı 90sn Kırıcı | DopaBrain",
    "heroTitle": "Gece 2 Reels/TikTok Kaydırma Transı 90sn Kırıcı",
    "heroLead": "45 dakika önce \"son bir video\" dediniz mi? 90 saniyelik fiziksel kesintiyle ekranı kapatın.",
    "metaDesc": "45 dakika önce \"son bir video\" dediniz mi? 90 saniyelik fiziksel kesintiyle ekranı kapatın."
  }
};
  var AXES = [
  {
    "id": "slot_machine_next",
    "en": "Slot-Machine Anticipation — Swiping past 6 mediocre clips chasing 1 great dopamine hit",
    "ko": "슬롯머신 기대감 — 별로인 영상 6개를 넘기며 \"다음엔 대박 재밌는 거\"를 계속 찾음",
    "zh": "老虎机式下滑 — 总觉得“下一条肯定更精彩”而停不下来",
    "ja": "スロット式スワイプ — 「次の1本はもっと面白いはず」と指が止まらない",
    "de": "Spielautomaten-Swipe — Glauben, der nächste Clip sei der Treffer",
    "fr": "Swipe machine à sous — Croire que le prochain clip sera enfin le bon",
    "es": "Tragaperras del siguiente — Pasar 6 clips mediocres buscando 1 gran golpe de dopamina",
    "pt": "Caça-níquel do próximo — Passar 6 vídeos mornos caçando 1 grande pico de dopamina"
  },
  {
    "id": "revenge_me_time",
    "en": "Revenge Bedtime Freedom — Refusing to sleep because daytime felt controlled by obligations",
    "ko": "보복성 자유 시간 — 낮에 내 시간이 없었던 억울함에 잠을 미루며 폰을 놓지 못함",
    "zh": "报复性熬夜补偿 — 觉得只有凌晨刷视频的时间才真正属于自己",
    "ja": "リベンジ自由時間 — 深夜のスクロールだけが自分の時間に思えてしまう",
    "de": "Rache-Me-Time — Gefühl, nur nachts gehöre dir die Zeit wirklich",
    "fr": "Temps libre vengeur — Sentir que seule la nuit vous appartient vraiment",
    "es": "Procrastinación vengativa del sueño — Negarse a dormir por sentir el día robado",
    "pt": "Procrastinação de vingança — Recusar dormir porque o dia inteiro foi só obrigação"
  },
  {
    "id": "zombie_numbness",
    "en": "Zombie Dissociation — Not even enjoying the clips anymore, just numbing exhaustion",
    "ko": "좀비 멍때리기 — 솔직히 재미도 없는데 끄고 자는 전환 자체가 귀찮아서 계속 넘김",
    "zh": "僵尸麻木滑屏 — 视频其实早已无聊，却没有力气按退出键",
    "ja": "ゾンビ視聴 — もう面白くないのにアプリを閉じる気力すら出ない",
    "de": "Zombie-Scrollen — Clips machen keinen Spaß mehr, aber du kannst nicht stoppen",
    "fr": "Scroll zombie — Les vidéos ne vous plaisent plus, mais impossible de fermer",
    "es": "Disociación zombi — Ni siquiera disfrutar los vídeos, solo anestesiar el cansancio",
    "pt": "Dissociação zumbi — Nem curtir mais os clipes, apenas anestesiar a exaustão"
  },
  {
    "id": "cliffhanger_hook",
    "en": "3-Second Hook Trap — Getting pulled into Part 2 drama, rankings, or shocking endings",
    "ko": "3초 훅·2편 낚시 — 자극적인 도입부나 결말 궁금증에 계속 붙잡힘",
    "zh": "自动连播悬念钩子 — 刚想退出就被下一条前 2 秒的强刺激钩住",
    "ja": "自動再生フック — 閉じようとした瞬間に次の冒頭2秒に引き込まれる",
    "de": "Autoplay-Haken — Die ersten 2 Sekunden des nächsten Clips fangen dich sofort",
    "fr": "Piège lecture auto — Accroché par les 2 premières secondes du clip suivant",
    "es": "Gancho de 3 segundos — Quedarse atrapado en «Parte 2», rankings o finales en suspenso",
    "pt": "Gancho de 3 segundos — Ficar preso(a) em “Parte 2”, rankings ou suspense artificial"
  },
  {
    "id": "hand_proximity",
    "en": "Pillow-Edge Reach — Phone sitting 10 cm from your face in pitch darkness",
    "ko": "침대 위 초근접 — 어두운 방에서 스마트폰이 얼굴 10cm 앞에 놓여 있음",
    "zh": "枕边零距离 — 手机就在黑暗枕边，翻个身手指就自动解锁",
    "ja": "枕元ゼロ距離 — 暗い部屋で手が届く位置にスマホがある",
    "de": "Handy am Kissen — In Griffweite im Dunkeln direkt neben dem Kopf",
    "fr": "Téléphone sur l’oreiller — À portée de main dans le noir",
    "es": "Alcance en la almohada — El móvil a 10 cm de la cara completamente a oscuras",
    "pt": "Alcance do travesseiro — Celular a 10 cm do rosto no escuro total"
  }
];
  var TIERS = {
  "low": {
    "enT": "Deep Scroll Trance — Use a 5-4-3-2-1 Physical Stand-Up & Flip Phone Face-Down Now",
    "koT": "깊은 숏폼 트랜스 — 의지로 끄려 하지 말고 5초 카운트 후 몸부터 일으키세요",
    "enD": "Infinite feeds exploit variable-ratio reinforcement so your brain never receives a \"stopping cue\" (unlike the end of a book chapter). Only a physical pattern interrupt—putting the screen face-down and standing up—breaks the trance.",
    "koD": "무한 숏폼은 책의 한 챕터처럼 \"끝 신호\"가 없도록 설계되어 뇌가 스스로 멈추지 못합니다. 생각을 바꾸려 하지 말고 5-4-3-2-1을 세며 화면을 뒤집고 물리적으로 자리에서 일어나는 것이 유일한 해법입니다.",
    "enS": "\"The next 15-second clip will not give me the satisfaction the last 40 clips didn’t. Phone face-down on 3... 2... 1.\"",
    "koS": "\"방금 본 40개 영상이 채워 주지 못한 만족감을 다음 15초 영상이 줄 리 없다. 셋, 둘, 하나에 화면을 뒤집는다.\"",
    "enL": [
      "Count 5-4-3-2-1 out loud, lock your phone, and place it face-down out of arm’s reach.",
      "Switch on Grayscale / Sleep Focus right now so colors lose their slot-machine pull.",
      "Take 3 deep exhales in the dark and let your eyes rest—tomorrow morning’s energy starts now."
    ],
    "koL": [
      "속으로 5-4-3-2-1을 세고 잠금 버튼을 누른 뒤 팔이 닿지 않는 곳에 뒤집어 두세요.",
      "지금 바로 흑백 모드(수면 집중 모드)를 켜서 화면의 시각적 유혹을 없애세요.",
      "불을 끄고 길게 3번 내쉬며 눈을 감으세요—내일 아침 컨디션이 지금 결정됩니다."
    ],
    "zhT": "深度自动连播催眠 — 立刻执行 5-4-3-2-1 物理打断把手机面朝下放下",
    "zhD": "亚当·奥尔特与安娜·伦布克的研究表明，无限短视频刻意移除了“停止信号”。别和算法拼意志力——靠站起、锁屏、放远 2 米用物理动作 90 秒破局。",
    "zhS": "“算法永远不会替我喊停，我来做那个按下停止键的人。倒数 5-4-3-2-1，锁屏，面朝下放下。”",
    "zhL": [
      "大声或默念 5-4-3-2-1，立刻按侧边电源键锁屏并屏幕朝下。",
      "起身喝两口水，把充电器插在离床 2 米远的地方。",
      "若嫌太安静，只开 15 分钟闭眼听的雨声/白噪音助眠。"
    ],
    "jaT": "深い自動再生トランス — 5-4-3-2-1の物理動作で今すぐ画面を伏せてください",
    "jaD": "無限ショート動画は意図的に「終了合図」を消しています。意志力ではなく、電源ボタン→伏せる→2m離すの物理スイッチが90秒で効きます。",
    "jaS": "「アルゴリズムは永遠に止めてくれない。自分で止める。5・4・3・2・1、ロックして画面を伏せる。」",
    "jaL": [
      "5-4-3-2-1と数えて電源ボタンで画面をロックし、裏返して置きます。",
      "一度立ち上がって水を飲み、スマホをベッドから2m離して充電しましょう。",
      "静かすぎる時は目を閉じて聴ける雨音・ホワイトノイズ15分タイマーに切替えます。"
    ],
    "deT": "Tiefe Autoplay-Trance — Sofort 5-4-3-2-1 physischer Stopp & Bildschirm umdrehen",
    "deD": "Endlos-Feeds entfernen gezielt jedes Stoppsignal (Adam Alter). Nicht Willenskraft, sondern ein physischer Musterbruch beendet die Trance in 90 Sekunden.",
    "deS": "„Der Feed wird niemals für mich aufhören – ich bin der Stopp-Knopf. 5-4-3-2-1, Sperrtaste, Display nach unten.“",
    "deL": [
      "Zähle 5-4-3-2-1, drücke sofort die Sperrtaste und drehe das Handy um.",
      "Stehe kurz auf, trinke Wasser und lade das Handy 2 Meter vom Bett entfernt.",
      "Wechsle bei Bedarf auf geschlossene Augen + 15 Min Regen-/White-Noise-Audio."
    ],
    "frT": "Transe de défilement profonde — Coupure physique 5-4-3-2-1 immédiate",
    "frD": "Les flux infinis suppriment volontairement tout signal d’arrêt (Adam Alter). Seul un geste physique net brise la transe en 90 secondes.",
    "frS": "« L’algorithme ne s’arrêtera jamais pour moi — c’est moi le bouton stop. 5-4-3-2-1, je verrouille et je retourne l’écran. »",
    "frL": [
      "Comptez 5-4-3-2-1, verrouillez l’écran et posez le téléphone face cachée.",
      "Levez-vous boire de l’eau et branchez le chargeur à 2 mètres du lit.",
      "Si besoin, passez à un bruit de pluie yeux fermés (minuteur 15 min)."
    ],
    "esT": "Trance profundo — Cuenta 5-4-3-2-1, levántate y pon el móvil boca abajo ya",
    "esD": "Los feeds infinitos usan refuerzo variable para que tu cerebro nunca reciba señal de cierre (a diferencia de un capítulo de libro). Solo una interrupción física corta el hipnotismo.",
    "esS": "«El próximo clip de 15 segundos tampoco me dará la satisfacción que no me dieron los últimos 40. Móvil boca abajo en 3… 2… 1.»",
    "esL": [
      "Cuenta 5-4-3-2-1 en voz alta, bloquea la pantalla y deja el móvil boca abajo fuera de alcance.",
      "Activa Escala de Grises o Modo Sueño ahora para quitar el anzuelo de colores.",
      "Haz 3 exhalaciones profundas a oscuras: la energía de mañana empieza en este minuto."
    ],
    "ptT": "Transe profundo — Conte 5-4-3-2-1, levante e vire o celular para baixo já",
    "ptD": "Feeds infinitos exploram reforço variável para o cérebro nunca receber sinal de fim (ao contrário de um capítulo de livro). Só uma ruptura física quebra o transe.",
    "ptS": "“O próximo vídeo de 15 segundos não vai me dar a satisfação que os últimos 40 não deram. Celular virado para baixo em 3… 2… 1.”",
    "ptL": [
      "Conte 5-4-3-2-1 em voz alta, trave a tela e coloque o aparelho virado para baixo longe do braço.",
      "Ative Escala de Cinza ou Foco Sono agora para tirar o apelo visual das cores.",
      "Solte 3 expirações fundas no escuro — sua energia de amanhã começa neste minuto."
    ]
  },
  "mid": {
    "enT": "Mild Drift — Add a Hard Stopping Cue & Move Charger Across the Room",
    "koT": "가벼운 숏폼 끌림 — 충전기를 침대 밖으로 옮겨 종료 신호를 만드세요",
    "enD": "You caught the loop early. One tiny friction change tonight saves 45 minutes of sleep.",
    "koD": "루프를 일찍 알아차렸습니다. 오늘 밤 충전 위치 하나만 바꿔도 45분의 숙면을 지킵니다.",
    "enS": "\"I choose deep rest over endless borrowed novelty tonight.\"",
    "koS": "\"오늘 밤은 끝없는 남의 자극 대신 내 깊은 휴식을 선택한다.\"",
    "enL": [
      "Set an automatic 15-min app timer for short-form apps.",
      "Swap the last 10 minutes before sleep for audio-only or paper.",
      "Plug your phone charger outside arm’s reach tonight."
    ],
    "koL": [
      "숏폼 앱에 15분 자동 시간 제한을 걸어 두세요.",
      "취침 전 마지막 10분은 화면 없는 오디오나 종이책으로 바꾸세요.",
      "오늘 밤 충전기를 침대에서 2걸음 떨어진 곳에 꽂으세요."
    ],
    "zhT": "中度惯性刷屏 — 开启黑白灰度模式，瞬间降低屏幕多巴胺诱惑",
    "zhD": "你已经察觉自己在消耗时间，只需加一道小小摩擦就能轻松停下。",
    "zhS": "“最后一条之后永远还有下一条，现在停下就赢回了明天的精力。”",
    "zhL": [
      "打开手机“颜色滤镜/黑白灰度”模式，让短视频立刻失去色彩刺激。",
      "给短视频 App 设置晚上 11 点自动限额锁。",
      "伸展双肩 30 秒，直接准备洗漱入睡。"
    ],
    "jaT": "中程度の惰性スクロール — 画面をグレースケールにして刺激を下げましょう",
    "jaD": "気づけた時点で抜け出せます。小さな物理摩擦を1つ足すだけで止まりやすくなります。",
    "jaS": "「あと1本の次は永遠にある。今閉じるだけで明日の元気を1時間取り戻せる。」",
    "jaL": [
      "スマホのカラーフィルタ（白黒モード）をオンにして視覚刺激を落とします。",
      "ショート動画アプリに23時の自動時間制限をかけましょう。",
      "肩を30秒伸ばしてそのまま就寝準備に入ります。"
    ],
    "deT": "Moderates Weiterwischen — Graustufen aktivieren & Reibung erhöhen",
    "deD": "Du hast es früh gemerkt – eine kleine Barriere reicht jetzt, um entspannt auszusteigen.",
    "deS": "„Nach dem letzten Clip kommt immer noch einer – jetzt aufzuhören schenkt mir morgen Energie.“",
    "deL": [
      "Aktiviere Graustufen / Schlafmodus am Handy.",
      "Setze ein automatisches 23-Uhr-App-Limit für Kurzvideos.",
      "Strecke deine Schultern 30 Sekunden und geh entspannt schlafen."
    ],
    "frT": "Défilement modéré — Passez en niveaux de gris pour couper l’attrait visuel",
    "frD": "Vous avez repéré la boucle tôt : une petite friction suffit pour fermer sans effort.",
    "frS": "« Après le dernier clip il y en a toujours un autre : fermer maintenant m’offre de l’énergie demain. »",
    "frL": [
      "Activez le mode niveaux de gris dès 23h.",
      "Fixez une limite quotidienne automatique sur les apps de vidéos courtes.",
      "Étirez vos épaules 30 secondes et préparez-vous à dormir."
    ],
    "esT": "Desvío leve — Pon señal de corte y carga el móvil al otro lado",
    "esD": "Pillas el bucle a tiempo. Un pequeño ajuste físico esta noche te devuelve 45 minutos de sueño.",
    "esS": "«Elijo descanso real por encima de novedad prestada sin fin esta noche.»",
    "esL": [
      "Activa un límite automático de 15 min para apps de vídeo corto.",
      "Cambia los últimos 10 minutos antes de dormir por audio o papel.",
      "Enchufa el cargador lejos de la cama hoy."
    ],
    "ptT": "Desvio leve — Crie um sinal firme de parada e carregue fora da cama",
    "ptD": "Você percebeu o ciclo cedo. Um ajuste físico pequeno hoje devolve 45 minutos de sono real.",
    "ptS": "“Hoje eu escolho descanso profundo no lugar de novidade sem fim.”",
    "ptL": [
      "Defina limite automático de 15 min para apps de vídeos curtos.",
      "Troque os últimos 10 minutos antes de dormir por áudio calmo ou papel.",
      "Deixe o carregador fora do alcance da cama hoje à noite."
    ]
  },
  "high": {
    "enT": "High Digital Sovereignty — You Control the Screen",
    "koT": "높은 디지털 주권 — 알고리즘 위에서 시간을 통제하고 있습니다",
    "enD": "You notice algorithmic hooks early and exit cleanly without losing your evening.",
    "koD": "알고리즘 훅을 빠르게 알아차리고 원할 때 깔끔하게 빠져나오고 있습니다.",
    "enS": "\"My attention is too valuable to rent out for free at 2 AM.\"",
    "koS": "\"내 주의력은 새벽 2시에 공짜로 내어 주기엔 너무 귀한 자산이다.\"",
    "enL": [
      "Keep your phone-free bedroom boundary.",
      "Enjoy intentional long-form stories instead of random feeds.",
      "Celebrate waking up rested."
    ],
    "koL": [
      "침실 밖 충전 경계를 꾸준히 유지하세요.",
      "무작위 피드 대신 내가 고른 긴 호흡의 콘텐츠를 즐기세요.",
      "개운하게 깨어나는 아침을 스스로 칭찬하세요."
    ],
    "zhT": "清醒掌控注意力 — 算法拉不走你的睡眠",
    "zhD": "你能有意识地决定何时看、何时停，牢牢守住了大脑多巴胺基线与夜间休息。",
    "zhS": "“我的注意力和睡眠由我自己掌舵。”",
    "zhL": [
      "保持床头无手机的黄金习惯。",
      "睡前 20 分钟优先阅读纸质书或听轻音乐。",
      "安心睡个好觉，迎接神清气爽的明天。"
    ],
    "jaT": "主導権を握れています — アルゴリズムに睡眠を奪われていません",
    "jaD": "見る時間と終わる時間を自分で選べています。この心地よいペースを守りましょう。",
    "jaS": "「自分の注意力と睡眠は自分で舵を握る。」",
    "jaL": [
      "枕元にスマホを置かない習慣を続けましょう。",
      "寝る前20分は紙の本や静かな音で過ごします。",
      "ぐっすり眠って爽やかな朝を迎えてください。"
    ],
    "deT": "Klare Aufmerksamkeits-Kontrolle — Dein Schlaf gehört dir",
    "deD": "Du bestimmst bewusst, wann du zuschaust und wann Schluss ist.",
    "deS": "„Meine Aufmerksamkeit und mein Schlaf gehören mir.“",
    "deL": [
      "Behalte das handyfreie Schlafzimmer bei.",
      "Genieße ruhige 20 Minuten ohne Bildschirm vor dem Schlafen.",
      "Starte morgen erholt und klar in den Tag."
    ],
    "frT": "Maîtrise sereine de l’attention — Votre sommeil reste protégé",
    "frD": "Vous décidez consciemment quand regarder et quand fermer l’écran.",
    "frS": "« Mon attention et mon sommeil m’appartiennent. »",
    "frL": [
      "Gardez le téléphone hors du lit.",
      "Savourez 20 minutes calmes sans écran avant de dormir.",
      "Profitez d’une vraie nuit réparatrice."
    ],
    "esT": "Alta soberanía digital — Tú mandas sobre la pantalla",
    "esD": "Detectas rápido los ganchos algorítmicos y sales limpio/a sin regalar tu noche.",
    "esS": "«Mi atención vale demasiado como para alquilarla gratis a las 2 de la mañana.»",
    "esL": [
      "Mantén el dormitorio libre de pantallas de mano.",
      "Elige historias largas intencionales en lugar de feeds aleatorios.",
      "Disfruta despertar con verdadera lucidez."
    ],
    "ptT": "Alta soberania digital — Você comanda a tela",
    "ptD": "Você reconhece iscas algorítmicas cedo e sai com leveza sem perder a noite.",
    "ptS": "“Minha atenção é valiosa demais para alugar de graça às 2h da manhã.”",
    "ptL": [
      "Mantenha o quarto livre de telas na cama.",
      "Prefira histórias longas escolhidas por você em vez de feeds aleatórios.",
      "Curta acordar realmente descansado(a)."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_shortform_2am_v1";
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
      window.gtag('event', "shortform_2am_complete", { tool_slug: "shortform-2am-scroll-trance-breaker", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/shortform-2am-scroll-trance-breaker.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "shortform-2am-scroll-trance-breaker", filename: "dopabrain-shortform-2am-scroll-trance-breaker-card.png",
        badge: "DIGITAL DOPAMINE RESET • 2 AM SHORT-FORM TRANCE BREAKER", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#0ea5e9", accent2: "#8b5cf6"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();