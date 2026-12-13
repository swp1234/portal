/* Texting Anxiety, Read-Receipt & Reply-Pace Calm Guide
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Texting Anxiety, Read-Receipt & Reply-Pace Calm Guide | DopaBrain",
    "metaDesc": "Re-reading a 4-word text or checking \"last seen\" 12 times while your stomach knots? Audit 5 digital-attachment loops locally and choose a grounded non-anxious response pace.",
    "kicker": "DIGITAL RELATIONSHIPS • TEXTING ANXIETY & READ-RECEIPT CALM",
    "heroTitle": "Texting Anxiety, Read-Receipt & Reply-Pace Calm Guide",
    "heroLead": "Re-reading a 4-word text or checking \"last seen\" 12 times while your stomach knots? Audit 5 digital-attachment loops locally and choose a grounded non-anxious response pace.",
    "chip1": "5 Texting Loops",
    "chip2": "Grounded Pace",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR TEXTING-WAIT TRIGGERS (1 = RELAXED, 5 = SPIRALING)",
    "step1Title": "What digital cue pulls you into overthinking fastest?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One 15-minute offline activity I will switch to instead of re-checking chat (100% local):",
    "ctaBtn": "Build My Calm Texting & Wait Protocol",
    "resultBadge": "STEP 2 • YOUR DIGITAL ATTACHMENT CALM PROTOCOL",
    "noteTitle": "My 15-Min Phone-Down Redirect",
    "meterLabel": "Digital Attachment Steadiness",
    "scriptTitle": "Secure Low-Pressure Follow-Up Line",
    "stepsTitle": "3 Reality Checks That Break Read-Receipt Overthinking",
    "stickyTitle": "Want to see how your attachment style shapes texting reactions?",
    "stickySub": "Take the free Attachment Style Test next",
    "stickyBtn": "Attachment Test →",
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
    "cardIdxLabel": "Index",
    "cardModeLabel": "Mode"
  },
  "ko": {
    "title": "카톡·문자 답장 불안·읽씹 과해석 진정 & 건강한 페이스 가이드 | DopaBrain",
    "metaDesc": "짧은 답장이나 읽씹 상태를 10번씩 다시 보며 \"나한테 화났나?\" 가슴이 철렁하나요? 5가지 문자 과해석 루프를 점검하고 흔들리지 않는 건강한 답장 페이스를 세팅하세요.",
    "kicker": "관계 평온 · 답장 불안·읽씹 과해석 진정 & 페이스 가이드",
    "heroTitle": "카톡·문자 답장 불안·읽씹 과해석 진정 & 건강한 페이스 가이드",
    "heroLead": "짧은 답장이나 읽씹 상태를 10번씩 다시 보며 \"나한테 화났나?\" 가슴이 철렁하나요? 5가지 문자 과해석 루프를 점검하고 흔들리지 않는 건강한 답장 페이스를 세팅하세요.",
    "chip1": "5가지 문자 과해석",
    "chip2": "안정 답장 페이스",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 메신저·문자 대기 중 불안 신호 점검 (1 = 여유, 5 = 과해석 심함)",
    "step1Title": "메신저에서 가장 빠르게 불안을 자극하는 신호는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 채팅창 다시 여는 대신 바로 전환할 15분 오프라인 행동 1가지 (100% 로컬):",
    "ctaBtn": "내 흔들리지 않는 답장·대기 프로토콜 보기",
    "resultBadge": "2단계 • 디지털 과해석 차단 안정 프로토콜",
    "noteTitle": "채팅 확인 대신 실행할 15분 행동",
    "meterLabel": "디지털 관계 안정감",
    "scriptTitle": "집착·눈치 없이 담백하게 쓰는 안부·확인 멘트",
    "stepsTitle": "읽씹·단답 과해석을 바로 멈추는 3가지 현실 체크",
    "stickyTitle": "내 애착 유형이 연락 불안과 어떻게 연결되는지 2분 테스트로 볼까요?",
    "stickySub": "무료 2분 애착 유형 테스트 바로가기",
    "stickyBtn": "애착 유형 →",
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
    "cardIdxLabel": "지수",
    "cardModeLabel": "단계"
  },
  "zh": {
    "title": "发消息焦虑、已读不回与回复节奏稳心指南 | DopaBrain",
    "heroTitle": "发消息焦虑、已读不回与回复节奏稳心指南",
    "heroLead": "为了短短四个字反复脑补，一天点开聊天框看十几次“在线状态”？在本地排查5大数字依恋循环，用客观事实与离机动作安稳住回复节奏。",
    "back": "← 心理健康实验室",
    "chip3": "100% 本地隐私",
    "skip": "跳至工具正文",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制脚本",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本交互工作区为教育性自我反思工具，不构成临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制定制方案脚本！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 卡片！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "模式",
    "metaDesc": "反复重读对方那4个字、胃里发紧刷“最后上线时间”刷了12遍？在本地诊断5大数字依恋内耗循环，拿回稳当不慌的回复节奏。",
    "kicker": "数字亲密 • 发消息焦虑与已读稳心指南",
    "chip1": "5大消息循环",
    "chip2": "从容回复节奏",
    "step1Badge": "第 1 步 • 检视等回复时的焦虑触发点（1 = 平稳，5 = 疯狂脑补）",
    "step1Title": "屏幕上的哪个数字信号最容易让你一秒陷入胡思乱想？",
    "step1Sub": "全部评估与替代动作仅存在当前浏览器本地，绝对私密。",
    "inputLabel": "选填：我准备立刻切换去做的1件15分钟离机线下小事（100%本地）：",
    "ctaBtn": "生成我的发消息稳心协议",
    "resultBadge": "第 2 步 • 你的数字依恋稳心方案",
    "noteTitle": "我的15分钟离机切换动作",
    "meterLabel": "数字依恋稳度",
    "scriptTitle": "安全感十足的低压温和跟进句",
    "stepsTitle": "打破“已读不回脑补链”的3个清醒现实检查",
    "stickyTitle": "想了解你的核心依恋风格是如何影响等消息反应的吗？",
    "stickySub": "体验免费的依恋类型测评",
    "stickyBtn": "依恋测试 →"
  },
  "ja": {
    "title": "LINE返信待ちの不安・既読スルー妄想を鎮めるペースガイド | DopaBrain",
    "heroTitle": "LINE・メッセージ返信待ち不安＆ペース安定ガイド",
    "heroLead": "「うん。」の一言や既読スルーに胸がザワつき何度も画面を開いていませんか？5つのデジタル不安ループをローカル点検し、スマホから離れて心を整える具体策を用意。",
    "back": "← メンタルウェルネス・ラボ",
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カード保存 (PNG)",
    "copyBtn": "文面をコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己省察に関する注記:",
    "discText": "本ツールは教育目的の自己省察ワークスペースであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "カスタム文面をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNG カードを保存しました！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "モード",
    "metaDesc": "たった一言の短い返信を何度も読み返したりオンライン表示を12回見直して胃がキリキリする？5つのデジタル愛着ループをローカル整理し落ち着いた返信ペースへ。",
    "kicker": "デジタル恋愛・対人 • 返信待ち不安＆既読ストレス緩和",
    "chip1": "5つの不安ループ",
    "chip2": "落ち着いたペース",
    "step1Badge": "STEP 1 • 返信待ちストレスのトリガーを確認（1 = 穏やか、5 = 妄想ループ）",
    "step1Title": "画面のどんなサインが一番早く深読みの渦に引き込みますか？",
    "step1Sub": "回答はすべてローカル保存のみ。外部へ送信されることは一切ありません。",
    "inputLabel": "任意：トーク見直しの代わりに切り替える15分のオフライン行動（100%ローカル）：",
    "ctaBtn": "落ち着いた返信・待機プロトコルを作る",
    "resultBadge": "STEP 2 • デジタル愛着を落ち着かせる安定プロトコル",
    "noteTitle": "15分スマホオフの切り替え行動",
    "meterLabel": "デジタル愛着の安定度",
    "scriptTitle": "プレッシャーをかけない安心感のある追いメッセージ",
    "stepsTitle": "既読スルー深読みを断ち切る3つの現実チェック",
    "stickyTitle": "ご自身の愛着スタイルがメッセージへの反応にどう現れるか見ませんか？",
    "stickySub": "無料の愛着スタイル診断を受ける",
    "stickyBtn": "愛着診断 →"
  },
  "es": {
    "title": "Guía de Calma para Ansiedad al Responder Mensajes y Doble Check | DopaBrain",
    "metaDesc": "¿Relees un mensaje de 4 palabras o miras \"última vez\" 12 veces con nudo en el estómago? Audita 5 bucles de apego digital en local y elige un ritmo de respuesta sereno.",
    "kicker": "VÍNCULOS DIGITALES • CALMA CON MENSAJES Y DOBLE CHECK",
    "heroTitle": "Guía de Calma para Ansiedad al Responder Mensajes",
    "heroLead": "¿Analizas un \"Ok.\" seco o revisas si alguien estuvo en línea con el estómago tenso? Audita 5 bucles digitales en local y recupera un ritmo seguro sin ansiedad.",
    "chip1": "5 Bucles de Chat",
    "chip2": "Ritmo Seguro",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TUS DISPARADORES AL ESPERAR RESPUESTA (1 = RELAJADO, 5 = ESPIRAL)",
    "step1Title": "¿Qué señal del chat te empuja más rápido a sobrepensar?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Una actividad offline de 15 minutos a la que cambiaré en lugar de mirar el chat (100% local):",
    "ctaBtn": "Crear Mi Protocolo de Calma en Mensajes",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CALMA Y APEGO DIGITAL",
    "noteTitle": "Mi Redirección Offline de 15 Min",
    "meterLabel": "Estabilidad en Vínculo Digital",
    "scriptTitle": "Mensaje Seguro de Seguimiento Sin Presión",
    "stepsTitle": "3 Pruebas de Realidad que Cortan la Rumia del \"Visto\"",
    "stickyTitle": "¿Quieres ver cómo tu estilo de apego influye en tu reacción al chat?",
    "stickySub": "Haz gratis el Test de Estilo de Apego",
    "stickyBtn": "Test de Apego →",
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
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Guia de Calma para Ansiedade no WhatsApp e Visto por Último | DopaBrain",
    "metaDesc": "Relendo uma mensagem de 4 palavras ou checando \"online\" 12 vezes com aperto no estômago? Audite 5 ciclos de apego digital localmente e escolha um ritmo calmo.",
    "kicker": "LAÇOS DIGITAIS • CALMA COM MENSAGENS E RESPOSTAS",
    "heroTitle": "Guia de Calma para Ansiedade em Mensagens e Chat",
    "heroLead": "Lendo um \"Ok.\" seco como briga ou checando confirmação de leitura sem parar? Mapeie 5 ciclos de ansiedade no chat e recupere um ritmo seguro.",
    "chip1": "5 Ciclos de Chat",
    "chip2": "Ritmo Seguro",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE GATILHOS AO ESPERAR RESPOSTA (1 = LEVE, 5 = ESPIRAL)",
    "step1Title": "Qual sinal no aplicativo puxa você mais rápido para pensar demais?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Uma atividade offline de 15 minutos que farei em vez de checar o chat (100% local):",
    "ctaBtn": "Criar Meu Protocolo de Calma nas Mensagens",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE CALMA E APEGO DIGITAL",
    "noteTitle": "Meu Desvio Offline de 15 Minutos",
    "meterLabel": "Estabilidade no Vínculo Digital",
    "scriptTitle": "Mensagem Segura e Sem Pressão",
    "stepsTitle": "3 Choques de Realidade que Quebram a Ruminação do \"Visualizado\"",
    "stickyTitle": "Quer ver como seu estilo de apego molda sua reação às mensagens?",
    "stickySub": "Faça grátis o Teste de Estilo de Apego",
    "stickyBtn": "Teste de Apego →",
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
    "savedCard": "Cartão PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Texting-Angst, Lesebestätigung & ruhiges Antwort-Tempo | DopaBrain",
    "heroTitle": "Texting-Unruhe & Lesebestätigungs-Stress beruhigen",
    "heroLead": "Ein kurzes „Okay.“ löst sofort Kopfkino aus? Auditiere 5 digitale Grübel-Schleifen lokal und sichere dir einen geerdeten Offline-Wechsel samt entspanntem Follow-up.",
    "back": "← Mental-Wellness-Labor",
    "chip3": "100 % Privat (Lokal)",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Infokarte speichern (PNG)",
    "copyBtn": "Text kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Referenzen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieser interaktive Bereich dient der edukativen Selbstreflexion und ersetzt keine klinische Diagnose oder Behandlung.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Plan-Text kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Modus",
    "metaDesc": "Eine 4-Wort-Nachricht zwölfmal lesen oder „Zuletzt online“ checken mit flauem Magen? Prüfe 5 digitale Bindungsschleifen lokal und finde ein gelassenes Tempo.",
    "kicker": "DIGITALE BEZIEHUNGEN • TEXTING-ANGST & ANTWORT-TEMPO",
    "chip1": "5 Texting-Schleifen",
    "chip2": "Geerdetes Tempo",
    "step1Badge": "SCHRITT 1 • WARTE-TRIGGER PRÜFEN (1 = RUHIG, 5 = GRÜBEL-SPIRALE)",
    "step1Title": "Welches digitale Signal zieht dich am schnellsten ins Kopfkino?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine 15-Min-Offline-Sache statt ständig den Chat zu checken (100 % lokal):",
    "ctaBtn": "Mein ruhiges Texting-Protokoll bauen",
    "resultBadge": "SCHRITT 2 • DEIN DIGITALES BINDUNGS-GLEICHGEWICHT",
    "noteTitle": "Meine 15-Min-Handy-weg-Umlenkung",
    "meterLabel": "Digitale Gelassenheit",
    "scriptTitle": "Entspannte, druckfreie Nachfrage",
    "stepsTitle": "3 Realitäts-Checks gegen Lesebestätigungs-Kopfkino",
    "stickyTitle": "Sieh, wie dein Bindungsstil dein Texting-Erleben prägt.",
    "stickySub": "Starte den kostenlosen Bindungsstil-Test",
    "stickyBtn": "Bindungstest →"
  },
  "fr": {
    "title": "Anxiété des SMS, Accusés de Lecture & Rythme Serein | DopaBrain",
    "heroTitle": "Apaiser l’Anxiété des Messages & Trouver Son Rythme",
    "heroLead": "Un simple « Ok. » ou un vu sans réponse vous fait cogiter des heures ? Démêlez 5 boucles numériques en local et reprenez la main hors écran.",
    "back": "← Labo Bien-Être Mental",
    "chip3": "100 % Privé (Local)",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer carte Résumé 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques & références",
    "discTitle": "Avertissement éditorial d’autoréflexion :",
    "discText": "Cet espace interactif est un outil pédagogique d’autoréflexion, non un diagnostic clinique ni un traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "cardIdxLabel": "Indice",
    "cardModeLabel": "Mode",
    "metaDesc": "Relire 12 fois un message de 4 mots ou guetter « vu » l’estomac noué ? Auditez 5 boucles d’attachement numérique en local pour retrouver un rythme apaisé.",
    "kicker": "RELATIONS NUMÉRIQUES • CALME SMS & ACCUSÉS DE LECTURE",
    "chip1": "5 boucles SMS",
    "chip2": "Rythme posé",
    "step1Badge": "ÉTAPE 1 • REPÉRER LES DÉCLENCHEURS D’ATTENTE (1 = SEREIN, 5 = EN BOUCLE)",
    "step1Title": "Quel signal numérique vous fait partir le plus vite en sur-interprétation ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Une activité hors ligne de 15 min au lieu de rafraîchir le chat (100 % local) :",
    "ctaBtn": "Créer mon protocole SMS apaisé",
    "resultBadge": "ÉTAPE 2 • VOTRE ANCRAGE D’ATTACHEMENT NUMÉRIQUE",
    "noteTitle": "Ma diversion hors écran de 15 min",
    "meterLabel": "Stabilité numérique",
    "scriptTitle": "Relance sécurisante sans pression",
    "stepsTitle": "3 retours au réel pour couper le film mental du « vu »",
    "stickyTitle": "Voyez comment votre style d’attachement colore votre rapport aux SMS.",
    "stickySub": "Faites le test d’attachement gratuit",
    "stickyBtn": "Test attachement →"
  },
  "ru": {
    "title": "Гид спокойствия при тревоге из-за переписок и «прочитано» | DopaBrain",
    "heroTitle": "Гид спокойствия при тревоге из-за переписок и «прочитано»",
    "heroLead": "Остановите накручивание из-за задержки ответа с помощью проверки реальности.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "टेक्स्टिंग चिंता और रीड-रसीद शांत गाइड | DopaBrain",
    "heroTitle": "टेक्स्टिंग चिंता और रीड-रसीद शांत गाइड",
    "heroLead": "देर से जवाब या छोटे टेक्स्ट पर ओवरथिंकिंग रोकें और शांत संवाद गति अपनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Panduan Tenang Cemas Chat & Centang Biru | DopaBrain",
    "heroTitle": "Panduan Tenang Cemas Chat & Centang Biru",
    "heroLead": "Hentikan overthinking balasan singkat dengan cek realitas dan jeda 15 menit offline.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Mesajlaşma ve Görüldü Kaygısı Sakinlik Rehberi | DopaBrain",
    "heroTitle": "Mesajlaşma ve Görüldü Kaygısı Sakinlik Rehberi",
    "heroLead": "Kısa yanıt ve görüldü stresini gerçeklik kontrolüyle yerel olarak yatıştırın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "punct_mind_read",
    "en": "Punctuation Mind-Reading — Reading \"Okay.\" or a shorter reply as sudden anger",
    "ko": "말투·마침표 과해석 — \"응.\"이나 짧은 답장을 화난 신호로 단정함",
    "zh": "标点符号读心术——把“好的。”或简短回信脑补成对方突然生气冷战",
    "ja": "句読点・短文の深読み — 「了解。」の短さや句点を見て怒っていると解釈する",
    "de": "Satzzeichen-Gedankenlesen — „Okay.“ als plötzliche Wut deuten",
    "fr": "Lecture de ponctuation — Prendre un « Ok. » ou un message court pour de la colère",
    "es": "Lectura Mental de Puntuación — Interpretar un \"Ok.\" o frase corta como enojo repentino",
    "pt": "Leitura Mental da Pontuação — Ler \"Tudo bem.\" como raiva ou frieza súbita"
  },
  {
    "id": "compulsive_refresh",
    "en": "Compulsive Status Checking — Opening the app repeatedly to check online/read indicators",
    "ko": "접속·읽음 반복 확인 — 알림도 안 왔는데 몇 분마다 채팅창을 열어봄",
    "zh": "强迫性反复刷状态——每隔几分钟点开聊天窗口盯“在线/已读”提示",
    "ja": "ステータス強迫チェック — 既読やオンライン表示を何度も開き直して確認する",
    "de": "Zwanghaftes Status-Checken — Ständig Online-/Gelesen-Häkchen prüfen",
    "fr": "Vérification compulsive — Rouvrir l’appli sans cesse pour guetter « vu » ou en ligne",
    "es": "Revisión Compulsiva de Estado — Abrir el chat una y otra vez viendo si está en línea o leyó",
    "pt": "Checagem Compulsiva de Status — Abrir o app sem parar para ver online ou dois riscos azuis"
  },
  {
    "id": "double_text_panic",
    "en": "Urgent Double-Text Impulse — Sending follow-ups just to stop my own anxiety spike",
    "ko": "조급한 추가 전송 — 내 불안을 끄려고 확인 문자를 급히 덧보냄",
    "zh": "慌张连发追问——为了压下自己的焦虑冲动，忍不住连发第二三条消息",
    "ja": "焦りの追いLINE衝動 — 自分の不安を鎮めるためだけに連投してしまう",
    "de": "Doppel-Text-Panik — Aus reiner eigener Unruhe sofort nachlegen",
    "fr": "Panique du double SMS — Relancer juste pour calmer sa propre montée d’anxiété",
    "es": "Impulso Urgente de Doble Mensaje — Escribir otro texto solo para calmar tu propio pico de ansiedad",
    "pt": "Impulso de Mensagem Dupla — Mandar outro texto só para baixar a própria ansiedade"
  },
  {
    "id": "tone_rehearsal",
    "en": "Drafting 7 Versions — Over-editing a casual 1-line text for 20 minutes out of fear",
    "ko": "1줄 답장 20분 고민 — 거절당할까 봐 가벼운 문장을 일곱 번씩 고침",
    "zh": "一条短信改7遍——害怕用词不对，为一句家常话斟酌20分钟不敢点发送",
    "ja": "1行に7回推敲 — 嫌われないよう日常の1文を20分かけて書き直す",
    "de": "7 Entwürfe für 1 Zeile — 20 Min aus Angst an einer kurzen Nachricht feilen",
    "fr": "7 brouillons pour 1 ligne — Réécrire 20 min un petit mot banal par peur de déplaire",
    "es": "Editar 7 Borradores — Corregir 20 minutos una frase casual por miedo a sonar mal",
    "pt": "Rascunhar 7 Versões — Editar por 20 minutos uma frase simples com medo de soar mal"
  },
  {
    "id": "mood_hostage",
    "en": "Mood Held Hostage — Letting one delayed reply ruin my entire evening focus",
    "ko": "기분 저당잡힘 — 답장 지연 하나에 저녁 시간 전체 집중과 기분이 무너짐",
    "zh": "情绪被回复挟持——只因一条消息还没回，整个晚上的心情与专注全被毁掉",
    "ja": "気分の人質状態 — 返信が来ないだけで夜全体の気分と集中が崩れる",
    "de": "Stimmung in Geiselhaft — Eine späte Antwort verdirbt den ganzen Abend",
    "fr": "Humeur prise en otage — Laisser une réponse tardive gâcher toute sa soirée",
    "es": "Ánimo Secuestrado — Dejar que una respuesta demorada arruine toda tu tarde",
    "pt": "Humor Refém da Tela — Deixar uma resposta demorada estragar toda a sua noite"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Texting Spiral — List 3 Boring Explanations & Park Phone Face-Down for 20 Min",
      "D": "Relationship psychology shows text strips away 90% of vocal warmth and facial cues, prompting anxious brains to fill silence with rejection stories—when 9 out of 10 delays are simply meetings, driving, dead batteries, or low social energy.",
      "S": "\"No rush at all—just wanted to check in on Friday plans when you have a free moment!\"",
      "L": [
        "Name 3 mundane reasons for a slow reply (busy workday, driving, mentally tired—zero to do with you).",
        "Turn off read receipts / last-seen visibility if they trigger compulsive checking.",
        "Put your phone in another room for 20 minutes and shift into your offline activity immediately."
      ]
    },
    "ko": {
      "T": "문자 과해석 높음 — 평범한 이유 3가지를 떠올리고 폰을 20분간 다른 방에 두세요",
      "D": "관계 심리학에 따르면 텍스트는 목소리 톤과 표정의 90%가 빠진 매체입니다. 불안한 뇌는 침묵을 거절로 채우지만, 실제 지연의 90%는 회의·운전·배터리·피로 같은 평범한 이유입니다.",
      "S": "\"급한 건 아니야! 여유 있을 때 금요일 일정만 편하게 알려 줘 :)\"",
      "L": [
        "답장이 늦는 지극히 평범한 이유 3가지(업무·이동·피로)를 먼저 떠올려 보세요.",
        "강박적 확인을 부르는 접속 표시·알림 미리보기는 과감히 꺼 두세요.",
        "지금 당장 폰을 다른 방에 두고 미리 정한 15분 오프라인 행동으로 전환하세요."
      ]
    },
    "zh": {
      "T": "高消息内耗旋涡 — 列出3个平淡无奇的现实原因 + 立刻把手机倒扣放开20分钟",
      "D": "关系心理学指出：文字会剥离掉90%的语气温度和微表情，诱使焦虑的大脑用“被拒绝”填补空白——而实际上十有八九的晚回只是开会、开车、没电或下班太累。",
      "S": "“不着急回呀——就是顺便跟你说一声周五安排，你忙完有空再看就行！”",
      "L": [
        "马上数出3个普通到无聊的晚回理由（在忙工作、开车没看手机、单纯脑子累了——和你毫无关系）。",
        "如果“已读”或“最后上线”不断诱发强迫刷屏，果断在设置里关闭提示。",
        "把手机放去另一个房间20分钟，立刻起身去做你填好的那件线下小事。"
      ]
    },
    "ja": {
      "T": "返信スパイラル強 — 「退屈な理由を3つ挙げる」＆スマホを伏せて20分離す",
      "D": "文字だけのやり取りは声の温度や表情の90%を削ぎ落とすため、不安な脳は沈黙を「拒絶」と埋めがちです。しかし実際の遅延の9割は仕事・運転・充電切れ・疲労です。",
      "S": "「急ぎじゃないから大丈夫だよー！金曜の予定だけ共有しておくね、落ち着いたら見てみて！」",
      "L": [
        "遅れている平凡な理由を3つ挙げる（会議中・移動中・単に疲れて後回し——自分の価値とは無関係）。",
        "既読やオンライン表示が強迫チェックの引き金になるなら、設定からオフにしてみる。",
        "スマホを別室に置いて20分だけ先ほど決めたオフライン行動へすぐ移る。"
      ]
    },
    "de": {
      "T": "Starke Texting-Spirale — 3 banale Gründe nennen & Handy 20 Min weglegen",
      "D": "Text schluckt 90 % von Stimmwärme und Mimik – also füllt Angst die Lücke mit Ablehnung. 9 von 10 späten Antworten sind schlicht Meetings, Autofahrt, leerer Akku oder Müdigkeit.",
      "S": "„Kein Stress überhaupt – wollte nur kurz wegen Freitag durchgeben, melde dich einfach wenn es passt!“",
      "L": [
        "3 langweilige Alltagsgründe für Funkstille nennen (Arbeit, Fahren, müde – nichts mit dir).",
        "Lesebestätigungen / „Zuletzt online“ ausschalten, falls sie Check-Zwang triggern.",
        "Handy 20 Min in einen anderen Raum legen und sofort offline aktiv werden."
      ]
    },
    "fr": {
      "T": "Forte spirale SMS — Listez 3 raisons banales & posez le téléphone 20 min ailleurs",
      "D": "L’écrit supprime 90 % de la chaleur vocale : le cerveau anxieux remplit le silence par du rejet, alors que 9 délais sur 10 viennent juste d’une réunion, de la route ou de fatigue.",
      "S": "« Aucune urgence du tout — je voulais juste faire un petit point pour vendredi quand tu auras deux minutes ! »",
      "L": [
        "Nommez 3 raisons ordinaires au délai (boulot, trajet, batterie ou fatigue — rien contre vous).",
        "Désactivez les accusés de lecture / « vu en ligne » s’ils nourrissent la vérification.",
        "Laissez le téléphone dans une autre pièce 20 minutes et passez tout de suite à votre action hors ligne."
      ]
    },
    "es": {
      "T": "Espiral Alta en Mensajes — Nombra 3 Explicaciones Comunes y Deja el Móvil Boca Abajo 20 Min",
      "D": "La psicología relacional muestra que el texto elimina el 90% del tono cálido y gestos, llevando al cerebro ansioso a llenar silencios con rechazo cuando 9 de cada 10 demoras son reuniones, manejo, batería muerta o cansancio.",
      "S": "\"¡Sin nada de prisa! Solo confirmaba planes del viernes cuando tengas un momento libre.\"",
      "L": [
        "Nombra 3 motivos banales de una respuesta lenta (reunión, conduciendo, cansancio mental — nada que ver contigo).",
        "Desactiva confirmaciones de lectura o \"última vez\" si disparan revisión compulsiva.",
        "Deja el teléfono en otra habitación 20 minutos y pasa de inmediato a tu actividad offline."
      ]
    },
    "pt": {
      "T": "Espiral Alta no Chat — Liste 3 Explicações Comuns e Deixe o Celular Longe 20 Min",
      "D": "A psicologia relacional mostra que o texto corta 90% do tom vocal e expressão facial, levando o cérebro ansioso a preencher silêncios com rejeição quando 9 em 10 demoras são reunião, trânsito, bateria ou cansaço.",
      "S": "\"Sem pressa nenhuma — só passando para alinhar os planos de sexta quando você tiver um tempinho!\"",
      "L": [
        "Nomeie 3 motivos banais para a demora (reunião corrida, dirigindo, cansaço mental — nada contra você).",
        "Desative confirmação de leitura ou \"visto por último\" se dispararem checagem compulsiva.",
        "Deixe o celular em outro cômodo por 20 minutos e entre na atividade offline imediatamente."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Occasional Over-Reading — Pause 5 Minutes & Choose Voice Calls for Sensitive Topics",
      "D": "Text is great for logistics and terrible for nuance; moving tricky talks to voice removes 80% of misunderstandings.",
      "S": "\"Text is for logistics; tone belongs to voice or in-person warmth.\"",
      "L": [
        "Send warm, natural replies without 10 rewrites.",
        "Assume neutral-to-kind intent unless someone states an issue directly.",
        "Keep your own evenings anchored to hobbies you enjoy."
      ]
    },
    "ko": {
      "T": "가끔 과해석 — 5분 숨 고르기 + 민감한 대화는 통화로 옮기면 훨씬 편해집니다",
      "D": "텍스트는 일정 조율엔 좋지만 감정 전달엔 취약합니다. 미묘한 이야기는 2분 통화로 푸는 게 훨씬 안전합니다.",
      "S": "\"문자는 일정 확인용, 진짜 감정과 뉘앙스는 목소리와 얼굴로 확인한다.\"",
      "L": [
        "열 번 고치지 말고 자연스럽고 따뜻한 첫 문장을 보내 보세요.",
        "상대가 직접 말하기 전엔 중립·호의로 해석하는 기본값을 두세요.",
        "연락 여부와 무관하게 즐거운 나만의 저녁 루틴을 지키세요."
      ]
    },
    "zh": {
      "T": "偶尔过度解读 — 停5分钟冷静，敏感复杂的事改用语音或见面说",
      "D": "文字适合对齐时间地点，却最不擅长传达情绪分寸；把微妙对话移回电话能直接少掉80%误会。",
      "S": "“发消息只用来对齐日程，语气和温度留给语音或见面。”",
      "L": [
        "发出自然暖心的话就好，不要反复润色十遍。",
        "除非对方亲口提出问题，否则先默认对方态度中性偏善意。",
        "把每天晚上的重心稳稳锚在自己喜欢的兴趣生活里。"
      ]
    },
    "ja": {
      "T": "ときどき深読み — 5分置いてから送信し、微妙な話題は通話で話す",
      "D": "テキストは日時調整には便利でもニュアンス伝達には不向きです。大事な話は声に切り替えるだけで8割の誤解が消えます。",
      "S": "「文字は予定調整のため。温度感は声か対面で伝える。」",
      "L": [
        "10回書き直さず、自然で温かい文章をそのまま送る。",
        "相手がはっきり不満を言わない限り、中立〜好意的と受け取る。",
        "夜の過ごし方を自分の好きな趣味でしっかり満たす。"
      ]
    },
    "de": {
      "T": "Gelegentliches Überlesen — 5 Min atmen & Heikles per Sprache klären",
      "D": "Text taugt für Orga, schlecht für Zwischentöne. Sprachnachricht oder Telefonat räumt 80 % der Missverständnisse weg.",
      "S": "„Text für Orga; Zwischentöne gehören in Stimme oder Treffen.“",
      "L": [
        "Warm und natürlich schreiben ohne 10 Überarbeitungen.",
        "Neutral-freundliche Absicht annehmen, bis jemand konkret etwas sagt.",
        "Den eigenen Abend an Hobbys verankern, die Freude machen."
      ]
    },
    "fr": {
      "T": "Sur-interprétation ponctuelle — Pause de 5 min & vocal pour les sujets fins",
      "D": "Le texte sert à s’organiser mais gère mal les nuances ; passer à la voix évite 80 % des malentendus.",
      "S": "« Le texte pour la logistique ; la nuance appartient à la voix ou au réel. »",
      "L": [
        "Envoyez des messages simples sans 10 relectures.",
        "Supposez une intention neutre ou bienveillante sauf preuve contraire.",
        "Ancrez vos soirées dans des activités personnelles que vous aimez."
      ]
    },
    "es": {
      "T": "Sobrelectura Ocasional — Pausa 5 Min y Elige Voz para Temas Delicados",
      "D": "El chat sirve para logística y falla en matices; pasar temas sensibles a llamada o audio elimina el 80% de malentendidos.",
      "S": "\"El texto es para logística; los matices pertenecen a la voz o al encuentro presencial.\"",
      "L": [
        "Envía mensajes cálidos y naturales sin reescribir 10 veces.",
        "Asume intención neutra o amable salvo que alguien exprese un problema claro.",
        "Mantén tus tardes ancladas en hobbies que disfrutas."
      ]
    },
    "pt": {
      "T": "Leitura Exagerada Ocasional — Pause 5 Min e Use Voz em Assuntos Sensíveis",
      "D": "Texto funciona para logística e falha em nuances; levar conversas delicadas para ligação ou áudio corta 80% dos ruídos.",
      "S": "\"Texto serve para logística; tom e cuidado pertencem à voz ou ao encontro ao vivo.\"",
      "L": [
        "Mande respostas calorosas e naturais sem 10 reescritas.",
        "Presuma intenção neutra ou gentil até que alguém diga o contrário claramente.",
        "Mantenha suas noites ancoradas em hobbies de que você gosta."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Secure Digital Pace — Grounded, Warm & Unrushed",
      "D": "You treat texting as asynchronous convenience rather than a live barometer of your worth.",
      "S": "\"Real connection stays steady even across quiet hours.\"",
      "L": [
        "Keep enjoying calm asynchronous pacing.",
        "Use short voice notes when warmth matters.",
        "Model zero-pressure texting with friends and partners."
      ]
    },
    "ko": {
      "T": "안정적인 연락 페이스 — 여유롭고 건강한 디지털 관계를 유지 중입니다",
      "D": "메신저를 실시간 애정 시험대가 아니라 편리한 비동기 소통 도구로 건강하게 다루고 있습니다.",
      "S": "\"진짜 신뢰 관계는 몇 시간의 고요함 속에서도 단단히 유지된다.\"",
      "L": [
        "서두르지 않는 비동기 소통 페이스를 계속 지키세요.",
        "온기가 필요할 땐 짧은 통화나 음성 메시지를 활용해 보세요.",
        "서로 부담 없는 연락 문화를 자연스럽게 이어 가세요."
      ]
    },
    "zh": {
      "T": "安全安定的数字节奏 — 踏实、温和、不慌张",
      "D": "你把即时通讯看作便利的异步工具，而不是衡量自己价值的实时心电图。",
      "S": "“真正的连接，即使在各自安静忙碌的几小时里也稳如磐石。”",
      "L": [
        "保持这份不急不躁的异步互动节奏。",
        "想传递更多笑意和温度时顺手发一段短语音。",
        "在朋友圈里示范零压力的舒服沟通方式。"
      ]
    },
    "ja": {
      "T": "安定したデジタルペース — 落ち着いて温かくマイペース",
      "D": "メッセージを「自分の価値の判定機」ではなく便利な非同期ツールとして扱えています。",
      "S": "「本当の繋がりは、連絡が空く静かな時間があっても揺るがない。」",
      "L": [
        "今のゆったりした非同期リズムをそのまま続ける。",
        "温かみを届けたい時は短いボイスメッセージも活用する。",
        "友人やパートナーとプレッシャーのない心地よい連絡を育てる。"
      ]
    },
    "de": {
      "T": "Sicheres digitales Tempo — Geerdet, warm & unaufgeregt",
      "D": "Du nutzt Texten als praktisches Werkzeug, nicht als Live-Barometer deines Werts.",
      "S": "„Echte Verbundenheit bleibt auch in stillen Stunden stabil.“",
      "L": [
        "Das ruhige asynchrone Tempo beibehalten.",
        "Bei Bedarf kurze, herzliche Sprachnachrichten nutzen.",
        "Entspannten, druckfreien Kontakt vorleben."
      ]
    },
    "fr": {
      "T": "Rythme numérique sécure — Posé, chaleureux et sans urgence",
      "D": "Vous voyez le SMS comme un outil asynchrone pratique, pas comme le baromètre de votre valeur.",
      "S": "« Un lien solide reste stable même pendant les heures calmes. »",
      "L": [
        "Gardez ce rythme asynchrone paisible.",
        "Glissez un court vocal quand vous voulez transmettre de la chaleur.",
        "Montrez l’exemple d’échanges sans pression."
      ]
    },
    "es": {
      "T": "Ritmo Digital Seguro — Sereno, Cálido y Sin Prisa",
      "D": "Tratas los mensajes como comodidad asíncrona y no como barómetro en vivo de tu valía.",
      "S": "\"El vínculo real sigue estable incluso en horas de silencio.\"",
      "L": [
        "Sigue disfrutando un ritmo asíncrono tranquilo.",
        "Usa audios breves cuando importe transmitir calidez.",
        "Da ejemplo de cero presión al chatear con amistades y pareja."
      ]
    },
    "pt": {
      "T": "Ritmo Digital Seguro — Firme, Caloroso e Sem Pressa",
      "D": "Você trata mensagens como conveniência assíncrona, não como termômetro em tempo real do seu valor.",
      "S": "\"Conexão real segue firme mesmo em horas silenciosas.\"",
      "L": [
        "Continue curtindo ritmo assíncrono tranquilo.",
        "Use áudios curtos quando o calor humano importar.",
        "Modele mensagens sem pressão com amigos e par."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_texting_anxiety_pace_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function loc(o) {
    if (!o) return '';
    return o[state.lang] || o.en || '';
  }

  function pickTier(tierObj) {
    return tierObj[state.lang] || tierObj.en;
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "texting_anxiety_pace_complete", {
        tool_slug: "texting-anxiety-reply-pace-guide",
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
      lbl.textContent = loc(ax);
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
    var tObj = pickTier(res.tier);

    document.getElementById('verdictTitle').textContent = tObj.T;
    document.getElementById('verdictDesc').textContent = tObj.D;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = tObj.S;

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
    tObj.L.forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/texting-anxiety-reply-pace-guide.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "texting-anxiety-reply-pace-guide",
        filename: "dopabrain-texting-anxiety-reply-pace-guide-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#ec4899",
        accent2: "#6366f1"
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
