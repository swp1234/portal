/* Overwhelming Group-Chat Noise & Polite Mute Boundary Plan
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Overwhelming Group-Chat Noise & Polite Mute Boundary Plan | DopaBrain",
    "metaDesc": "Waking up to 148 unread messages, heated side-arguments, or family/parent group-chat chaos? Audit 5 group-chat stress traps locally and set a calm mute + digest rhythm without burning bridges.",
    "kicker": "DIGITAL RELATIONSHIPS • OVERWHELMING GROUP-CHAT MUTE & BOUNDARY PLAN",
    "heroTitle": "Overwhelming Group-Chat Noise & Polite Mute Boundary Plan",
    "heroLead": "Waking up to 148 unread messages, heated side-arguments, or family/parent group-chat chaos? Audit 5 group-chat stress traps locally and set a calm mute + digest rhythm without burning bridges.",
    "chip1": "5 Group-Chat Drains",
    "chip2": "Mute & Digest Rhythm",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR GROUP-CHAT STRESS SIGNALS (1 = PEACEFUL, 5 = BUZZING)",
    "step1Title": "What makes active group chats drain your mental battery?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The ONE noisy group chat I will mute today and check only once daily (100% local):",
    "ctaBtn": "Build My Group-Chat Calm Boundary",
    "resultBadge": "STEP 2 • YOUR ZERO-DRAMA GROUP-CHAT PROTOCOL",
    "noteTitle": "My Muted Digest Chat",
    "meterLabel": "Messaging Peace",
    "scriptTitle": "Warm Exit or Low-Availability Line (Zero Drama)",
    "stepsTitle": "3 Digital Moves That Silence Group-Chat Chaos Politely",
    "stickyTitle": "Check how constant digital pings affect your baseline stress.",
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
    "savedCard": "1080×1920 PNG Summary Card saved!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Mode"
  },
  "ko": {
    "title": "시끄러운 단톡방 피로 완화 & 죄책감 없는 무음·응답 경계 플래너 | DopaBrain",
    "metaDesc": "눈 뜨자마자 쌓인 단톡방 148개 메시지와 논쟁·눈치 보기 때문에 지치시나요? 5가지 단톡방 피로 패턴을 점검하고 관계를 해치지 않는 무음·요약 확인 규칙을 세팅하세요.",
    "kicker": "디지털 관계 · 시끄러운 단톡방 피로 완화 & 눈치 없는 무음·정리 가이드",
    "heroTitle": "시끄러운 단톡방 피로 완화 & 죄책감 없는 무음·응답 경계 플래너",
    "heroLead": "눈 뜨자마자 쌓인 단톡방 148개 메시지와 논쟁·눈치 보기 때문에 지치시나요? 5가지 단톡방 피로 패턴을 점검하고 관계를 해치지 않는 무음·요약 확인 규칙을 세팅하세요.",
    "chip1": "5가지 단톡 피로",
    "chip2": "무음·일괄 확인",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 단톡방 알림·감정 피로 신호 점검 (1 = 편안, 5 = 시달림)",
    "step1Title": "여러 명이 모인 단톡방에서 가장 크게 지치는 순간은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 바로 무음 처리하고 하루 1번만 확인할 단톡방 1곳 (100% 로컬):",
    "ctaBtn": "내 단톡방 평화 경계 플랜 보기",
    "resultBadge": "2단계 • 관계를 지키면서 알림 피로를 끄는 프로토콜",
    "noteTitle": "무음 + 1일 1회 확인 단톡방",
    "meterLabel": "메신저 평온 지수",
    "scriptTitle": "서운함 없이 응답 빈도를 낮추거나 조용히 나오는 1줄",
    "stepsTitle": "단톡방 소음을 정중하게 잠재우는 3가지 기술",
    "stickyTitle": "끊임없는 디지털 알림이 내 기본 스트레스에 미치는 영향을 확인해 보세요.",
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
    "savedCard": "1080×1920 요약 카드를 저장했습니다!",
    "cardIdxLabel": "지수",
    "cardModeLabel": "단계"
  },
  "zh": {
    "title": "群聊刷屏轰炸与体面免打扰边界计划 | DopaBrain",
    "heroTitle": "群聊刷屏轰炸与体面免打扰边界计划",
    "heroLead": "一睁眼就有上百条未读、阴阳怪气争论或群通知响个不停？在本地梳理5大群聊内耗点，体面开启永久静音与定时概览，不撕破脸也不被信息流绑架。",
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
    "metaDesc": "醒来手机就堆了148条群消息、隔空互怼或家长群焦虑？在本地排查5大群聊耗电点，定好不伤感情的免打扰与每日集中查看节奏。",
    "kicker": "数字社交 • 群聊免打扰与边界静心方案",
    "chip1": "5大群聊耗电",
    "chip2": "静音与定时看",
    "step1Badge": "第 1 步 • 评估群聊通知消耗（1 = 清静，5 = 嗡嗡炸裂）",
    "step1Title": "活跃群聊的哪种情况最消耗你的精神电量？",
    "step1Sub": "全部评估与群名备注仅保留在当前浏览器本地，绝无外传。",
    "inputLabel": "选填：今天我决定设为免打扰、每天只看一次的那个吵闹群（100%本地）：",
    "ctaBtn": "生成我的群聊免打扰平静计划",
    "resultBadge": "第 2 步 • 你的零内耗群聊边界协议",
    "noteTitle": "我的静音摘要群",
    "meterLabel": "消息通信清静度",
    "scriptTitle": "温和少在线 / 体面退群说明（零冲突）",
    "stepsTitle": "3个不伤人又能清静下来的群聊设定",
    "stickyTitle": "看看高频数字提示音是否拉高了你的基础压力。",
    "stickySub": "做一次免费的2分钟压力自测",
    "stickyBtn": "压力测试 →"
  },
  "ja": {
    "title": "グループLINE疲れ＆角の立たない通知オフ・境界プラン | DopaBrain",
    "heroTitle": "グループチャット疲れ・角の立たない通知オフ計画",
    "heroLead": "止まらない連投通知、微妙な空気のやり取り、全部読まなきゃという罪悪感…5つの負担をローカル点検し、友情を保ったまま静寂を取り戻す文面を用意。",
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
    "metaDesc": "朝起きたら未読148件、不毛な議論や保護者・職場グループの嵐に疲れていませんか？5つの消耗原因をローカル診断し、揉めずに距離を取る静音ルールを作成。",
    "kicker": "デジタル人間関係 • グループチャット通知オフ＆境界設計",
    "chip1": "5つの通知疲れ",
    "chip2": "静音＆まとめ見",
    "step1Badge": "STEP 1 • グループ通知のストレス度を確認（1 = 静穏、5 = 通知疲れ）",
    "step1Title": "アクティブなグループチャットの何が一番メンタルを削っていますか？",
    "step1Sub": "入力内容はすべてローカル保存のみ。外部サーバーへの送信はありません。",
    "inputLabel": "任意：今日ミュートにして1日1回だけ確認すると決めた騒がしいグループ（100%ローカル）：",
    "ctaBtn": "平穏なチャット境界プランを作る",
    "resultBadge": "STEP 2 • トラブルゼロの通知コントロール指針",
    "noteTitle": "ミュート指定チャット",
    "meterLabel": "メッセージ平穏度",
    "scriptTitle": "角の立たない「低浮上・個別DM歓迎」メッセージ",
    "stepsTitle": "人間関係を壊さず通知地獄を止める3つのデジタル術",
    "stickyTitle": "絶え間ないデジタル通知が普段のストレスを底上げしていないか確認。",
    "stickySub": "無料の2分ストレスチェックを受ける",
    "stickyBtn": "ストレス診断 →"
  },
  "es": {
    "title": "Plan para Silenciar Chats Grupales Saturados con Tacto | DopaBrain",
    "metaDesc": "¿Despiertas con 148 mensajes sin leer, discusiones calientes o caos en chats familiares? Audita 5 desgastes y arma tu rutina de silencio sin drama ni peleas.",
    "kicker": "RELACIONES DIGITALES • LÍMITES Y SILENCIO EN CHATS GRUPALES",
    "heroTitle": "Plan para Silenciar Chats Grupales sin Drama ni Culpa",
    "heroLead": "¿Amaneces con 150 mensajes acumulados o debates tensos en grupos de trabajo o familia? Mapea 5 drenajes y configura un ritmo de silencio limpio sin roces.",
    "chip1": "5 Drenajes de grupo",
    "chip2": "Silencio y resumen",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU ESTRÉS EN CHATS GRUPALES (1 = EN PAZ, 5 = SATURADO)",
    "step1Title": "¿Qué hace que los grupos activos vacíen tu batería mental?",
    "step1Sub": "Tus respuestas son 100% privadas en tu navegador.",
    "inputLabel": "Opcional: El ÚNICO grupo ruidoso que silenciaré hoy para mirar solo 1 vez al día:",
    "ctaBtn": "Crear mi límite tranquilo para chats grupales",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE GRUPOS SIN DRAMA",
    "noteTitle": "Mi chat silenciado para resumen diario",
    "meterLabel": "Tranquilidad de mensajería",
    "scriptTitle": "Frase amable de baja disponibilidad o salida sin drama",
    "stepsTitle": "3 pasos digitales que cortan el ruido grupal con elegancia",
    "stickyTitle": "Revisa cómo las alertas digitales constantes elevan tu estrés diario.",
    "stickySub": "Haz el Test gratuito de Estrés en 2 minutos",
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
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Plano para Silenciar Grupos Barulhentos com Elegância | DopaBrain",
    "metaDesc": "Acordando com 148 mensagens não lidas, discussões acaloradas ou caos em grupos de família? Audite 5 gatilhos e ajuste rotina de mudo sem climão.",
    "kicker": "CONVÍVIO DIGITAL • LIMITE E SILÊNCIO EM GRUPOS DE MENSAGEM",
    "heroTitle": "Plano para Silenciar Grupos Barulhentos sem Climão",
    "heroLead": "Acordando com 150 mensagens ou discussões cansativas em grupos? Mapeie 5 desgastes locais e adote um ritmo calmo sem queimar pontes.",
    "chip1": "5 Drenos de grupo",
    "chip2": "Mudo e checagem única",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • CHEQUE SEUS SINAIS DE CANSAÇO EM GRUPOS (1 = EM PAZ, 5 = VIBRANDO)",
    "step1Title": "O que faz grupos muito ativos drenarem sua bateria mental?",
    "step1Sub": "Suas respostas ficam 100% no navegador local.",
    "inputLabel": "Opcional: O ÚNICO grupo barulhento que vou silenciar hoje para ver 1x ao dia:",
    "ctaBtn": "Gerar meu limite calmo para grupos",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE GRUPOS SEM DRAMA",
    "noteTitle": "Meu grupo silenciado em modo resumo",
    "meterLabel": "Paz nas mensagens",
    "scriptTitle": "Aviso leve de baixa disponibilidade ou saída sem atrito",
    "stepsTitle": "3 ajustes digitais que silenciam o caos em grupos com elegância",
    "stickyTitle": "Veja como alertas digitais frequentes afetam sua carga de estresse.",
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
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Gruppenchat-Überflutung & höfliche Stummschalt-Grenzen | DopaBrain",
    "heroTitle": "Gruppenchat-Chaos stoppen & höflich stummschalten",
    "heroLead": "Dauerbimmeln, endlose Debatten und der Zwang, alles nachzulesen? Prüfe 5 Chat-Stressoren lokal und richte ohne Drama deinen ruhigen Sammel-Check ein.",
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
    "metaDesc": "Morgens schon 148 ungelesene Nachrichten, hitzige Seitenhiebe oder Eltern-Chat-Chaos? Prüfe 5 Chat-Stressoren lokal und etabliere eine entspannte Mute-Routine.",
    "kicker": "DIGITALE GRENZEN • GRUPPENCHAT-RUHEPLAN",
    "chip1": "5 Chat-Fresser",
    "chip2": "Mute-Rhythmus",
    "step1Badge": "SCHRITT 1 • CHAT-BELASTUNG PRÜFEN (1 = RUHIG, 5 = DAUERALARM)",
    "step1Title": "Was an aktiven Gruppenchats saugt deinen Akku am schnellsten leer?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Der EINE laute Gruppenchat, den ich heute stummschalte (100 % lokal):",
    "ctaBtn": "Meinen ruhigen Gruppenchat-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN DRAMAFREIES NACHRICHTEN-PROTOKOLL",
    "noteTitle": "Mein stummgeschalteter Chat",
    "meterLabel": "Digitale Ruhe",
    "scriptTitle": "Freundlicher Hinweis auf weniger Gruppen-Präsenz",
    "stepsTitle": "3 digitale Schritte gegen Gruppenchat-Stress",
    "stickyTitle": "Prüfe, wie Dauer-Pings dein Grundstress-Level beeinflussen.",
    "stickySub": "Starte den kostenlosen 2-Min-Stresscheck",
    "stickyBtn": "Stresstest →"
  },
  "fr": {
    "title": "Saturation des Groupes WhatsApp & Mise en Sourdine Polie | DopaBrain",
    "heroTitle": "Calmer le Bruit des Groupes & Poser une Limite Polie",
    "heroLead": "Notifications en rafale, piques passives-agressives ou culpabilité à tout lire ? Auditez 5 fuites d’énergie en local et adoptez un rythme serein.",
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
    "metaDesc": "148 messages non lus dès le réveil, débats tendus ou chaos familial ? Auditez 5 pièges des chats en local et adoptez une routine silencieuse sans fâcher personne.",
    "kicker": "RELATIONS NUMÉRIQUES • PLAN SOURDINE SANS DRAME",
    "chip1": "5 sources d’usure",
    "chip2": "Rythme sourdine",
    "step1Badge": "ÉTAPE 1 • MESURER LA FATIGUE DES GROUPES (1 = CALME, 5 = SATURÉ)",
    "step1Title": "Qu’est-ce qui vide le plus votre batterie mentale dans les chats de groupe ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : LE groupe bruyant que je mets en sourdine aujourd’hui (100 % local) :",
    "ctaBtn": "Créer mon protocole de groupe serein",
    "resultBadge": "ÉTAPE 2 • VOTRE RÈGLE ZÉRO DRAME POUR LES GROUPES",
    "noteTitle": "Mon groupe en lecture différée",
    "meterLabel": "Sérénité numérique",
    "scriptTitle": "Message chaleureux pour annoncer moins de présence",
    "stepsTitle": "3 gestes numériques pour couper poliment le brouhaha",
    "stickyTitle": "Voyez comment les alertes continues affectent votre stress global.",
    "stickySub": "Faites le bilan de stress gratuit en 2 min",
    "stickyBtn": "Test de stress →"
  },
  "ru": {
    "title": "План спокойствия и беззвучного режима для шумных групповых чатов | DopaBrain",
    "heroTitle": "План спокойствия и беззвучного режима для шумных групповых чатов",
    "heroLead": "Отключите шум чатов вежливо с постоянным беззвучным режимом и правилом последних 5 строк.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "शोरगुल ग्रुप-चैट थकान और विनम्र म्यूट बाउंड्री प्लान | DopaBrain",
    "heroTitle": "शोरगुल ग्रुप-चैट थकान और विनम्र म्यूट बाउंड्री प्लान",
    "heroLead": "स्थायी म्यूट और आखिरी 5 संदेश नियम से ग्रुप चैट तनाव शांत करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Rencana Tenang & Batas Mute Grup Chat Ramai | DopaBrain",
    "heroTitle": "Rencana Tenang & Batas Mute Grup Chat Ramai",
    "heroLead": "Redam ratusan notifikasi grup dengan mute permanen, aturan 5 pesan terakhir, dan info sopan.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Yoğun Grup Sohbeti Gürültüsü ve Sessize Alma Planı | DopaBrain",
    "heroTitle": "Yoğun Grup Sohbeti Gürültüsü ve Sessize Alma Planı",
    "heroLead": "Sürekli sessiz ve son 5 mesaj kuralıyla kalabalık sohbet yorgunluğunu nazikçe bitirin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "rapid_ping_flood",
    "en": "40-Ping Rapid Floods — Phone buzzing nonstop during work or dinner over trivial banter",
    "ko": "연속 폭탄 알림 — 일하거나 식사하는 내내 잡담 알림이 40개씩 울림",
    "zh": "连环40条刷屏——工作或吃饭时手机为无关闲聊不停震动",
    "ja": "40件連投の洪水 — 仕事や食事中に雑談でスマホが鳴り止まない",
    "de": "40er-Ping-Wellen — Dauerbrummen beim Arbeiten oder Essen wegen Smalltalk",
    "fr": "Rafales de 40 alertes — Téléphone qui vibre non-stop pendant le travail ou le dîner",
    "es": "Ráfagas de 40 avisos — El móvil vibra sin parar en trabajo o cena por charlas triviales",
    "pt": "Rajadas de 40 alertas — Celular vibrando sem parar no trabalho ou jantar"
  },
  {
    "id": "political_drama_bait",
    "en": "Heated Debate Bait — Watching passive-aggressive arguments unfold and feeling pulled in",
    "ko": "논쟁·정치 떡밥 — 예민한 논쟁이 벌어질 때 마음이 불편해지고 휘말릴까 긴장됨",
    "zh": "争论/站队诱饵——看着阴阳怪气的争执上演，怕被卷进去表态",
    "ja": "議論・火種の罠 — ギスギスした応酬を見て巻き込まれないか緊張する",
    "de": "Debatten-Köder — Passiv-aggressiven Streits zusehen und hineingezogen werden",
    "fr": "Appât à polémiques — Voir monter des joutes passives-agressives et craindre d’y être mêlé",
    "es": "Debates encendidos — Discusiones pasivo-agresivas que intentan arrastrarte a opinar",
    "pt": "Iscas de debate quente — Discussões acesas tentando puxar sua resposta"
  },
  {
    "id": "read_every_line_guilt",
    "en": "Scroll-Back Guilt — Feeling obligated to read all 180 missed messages word for word",
    "ko": "정독 강박 — 밀린 180개 대화를 처음부터 끝까지 다 읽어야 할 것 같은 의무감",
    "zh": "爬楼强迫症——觉得必须把错过的180条聊天一字不漏全看完",
    "ja": "未読完読の義務感 — 見逃した180件を全部上から読まないと落ち着かない",
    "de": "Nachlese-Zwang — Sich verpflichtet fühlen, alle 180 verpassten Zeilen zu lesen",
    "fr": "Culpabilité du fil — Se sentir obligé de remonter et lire les 180 messages ratés",
    "es": "Culpa por no leer todo — Sentir obligación de leer palabra por palabra 180 mensajes viejos",
    "pt": "Culpa de ler tudo atrás — Sentir obrigação de ler 180 mensagens acumuladas"
  },
  {
    "id": "emoji_validation_pressure",
    "en": "Instant-Reaction Pressure — Worrying people will be mad if you do not react to every photo",
    "ko": "즉각 호응 압박 — 올라오는 사진·공지마다 바로 이모티콘을 안 누르면 미안함",
    "zh": "秒回点赞压力——担心每张照片不点表情回应就会得罪人",
    "ja": "即レス・リアクション圧 — 全写真に絵文字を押さないと怒られそうで怖い",
    "de": "Reaktions-Druck — Sorge, ohne Emoji auf jedes Foto unhöflich zu wirken",
    "fr": "Pression de réaction — Crainte qu’on vous en veuille si vous ne réagissez pas à chaque photo",
    "es": "Presión de reacción instantánea — Temer molestia si no reaccionas con emoji a cada foto",
    "pt": "Pressão de reação imediata — Medo de acharem ruim se não reagir a toda foto"
  },
  {
    "id": "afraid_to_exit",
    "en": "Fear of Exiting Dormant/Toxic Chats — Staying trapped in an outdated group to avoid an exit notice",
    "ko": "나가기 눈치 — 끝난 모임이나 불편한 방인데 \"나갔습니다\" 문구가 뜰까 봐 못 나감",
    "zh": "怕退群提示尴尬——为了不弹出“某某已退出”，硬着头皮留在死群/消耗群",
    "ja": "退室通知への恐怖 — 「退会しました」が出るのが気まずくて不毛な群に残る",
    "de": "Austritts-Angst — Aus Sorge vor der Austritts-Meldung in toxischen Gruppen bleiben",
    "fr": "Peur de quitter — Rester piégé dans un groupe épuisant pour éviter la notif de départ",
    "es": "Miedo a salir de chats muertos — Seguir atrapado para evitar el aviso público de salida",
    "pt": "Receio de sair de grupos parados — Ficar preso só para não aparecer aviso de saída"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Group-Chat Fatigue — Mute Forever, Archive Out of Sight & Use the \"Last 5 Messages\" Rule",
      "D": "Group chats are asynchronous broadcasts, not live emergencies. Permanently muting notifications, dropping the urge to read 150 back-messages, and replying selectively protects both your peace and genuine 1:1 friendships.",
      "S": "\"Hey everyone, keeping my phone on quiet mode for work/focus lately so I’ll be way slower in group chats—always feel free to DM me directly if you need me!\"",
      "L": [
        "Mute noisy group chats permanently (not just 8 hours) and disable badge counts—check once daily at 7 PM if you want.",
        "Use the \"Last 5 Messages Rule\": skim only the bottom screen; if something truly involves you, someone will @mention or DM you.",
        "Decline heated group debates 100% of the time—silence is dignified and drains zero energy."
      ]
    },
    "ko": {
      "T": "단톡 피로 높음 — 즉시 영구 무음·상단 고정 해제·\"최근 5줄만 훑기\" 규칙을 적용하세요",
      "D": "단톡방은 실시간 비상 호출이 아니라 비동기 게시판입니다. 알림을 영구 무음으로 두고 밀린 150줄을 전부 읽지 않아도 실제 인간관계는 흔들리지 않습니다.",
      "S": "\"요즘 업무·집중 시간 확보하려고 단톡방 알림을 꺼 두어서 확인이 많이 늦을 수 있어요! 급하거나 중요한 용건은 편하게 개인 톡으로 주세요 :)\"",
      "L": [
        "시끄러운 단톡방은 8시간이 아니라 \"영구 무음\"으로 두고 원할 때 저녁 7시에 한 번만 열어 보세요.",
        "\"마지막 5줄 규칙\"을 쓰세요: 맨 아래 화면만 훑고 정말 내가 필요한 일은 멘션(@)이나 개인 톡이 오도록 맡기세요.",
        "단톡방 내 감정 논쟁에는 100% 침묵을 유지하세요—가장 품위 있고 에너지를 아끼는 선택입니다."
      ]
    },
    "zh": {
      "T": "重度群聊过载 — 开启永久静音、折叠免看，采用“只看最后5条原则”",
      "D": "群聊本质是异步广播而非紧急呼救。永久静音红点、戒掉爬百条历史消息的冲动、真有急事的人自然会私聊，才能守住心神与一对一的真友情。",
      "S": "“大家最近我工作专注常开勿扰，群消息看得慢，有急事直接私信/@我就好，随时在！”",
      "L": [
        "把吵闹群设为永久静音（不是静音8小时）并关掉角标红点，想看时每晚7点统一扫一眼即可。",
        "执行「只看最后5条法则」：只瞄一眼最新屏幕，真和你有关的事大家自会@你或私信。",
        "100%拒绝参与群内情绪化争论——体面的沉默零耗能。"
      ]
    },
    "ja": {
      "T": "グループ疲れ高 — 永久ミュート＋アーカイブ＋「直近5件だけ」ルールへ",
      "D": "グループチャットは緊急通報ではなく非同期掲示板です。通知バッジを消し過去ログ遡りをやめれば、平穏も1対1の本当の友情も守れます。",
      "S": "「最近仕事や集中タイムで通知をオフにしているためグループ返信が遅めです。用件がある時は遠慮なく個別で連絡ください！」",
      "L": [
        "騒がしいグループは8時間ではなく永久ミュート＋バッジ非表示にし、見るなら夜19時に1回だけ。",
        "「最後の5件ルール」：一番下の一画面だけ確認。本当に必要な件はメンションかDMが来ます。",
        "グループ内の不毛な論争には100%乗らない——静かなスルーが最も上品で省エネです。"
      ]
    },
    "de": {
      "T": "Hohe Chat-Müdigkeit — Dauer-Stumm, Archivieren & „Letzte-5-Nachrichten“-Regel",
      "D": "Gruppenchats sind asynchrone Pinnwände, keine Notrufe. Dauerhaftes Stummschalten ohne rote Zähler schützt deinen Fokus und echte 1:1-Kontakte.",
      "S": "„Hey ihr lieben, ich habe das Handy für Arbeit & Fokus auf leise und sehe Gruppen deutlich seltener – schreibt mir bei Wichtigem gern direkt!“",
      "L": [
        "Laute Chats dauerhaft (nicht nur 8 Std.) stummschalten und Badges deaktivieren – bei Bedarf 1× abends kurz reinschauen.",
        "„Letzte-5-Nachrichten-Regel“: Nur das letzte Bildschirm-Ende scannen; wer dich braucht, @erwähnt dich oder schreibt direkt.",
        "Hitzige Gruppendebatten zu 100 % auslassen – würdevolles Schweigen kostet null Energie."
      ]
    },
    "fr": {
      "T": "Forte saturation — Sourdine permanente, archivage et règle des « 5 derniers messages »",
      "D": "Un groupe est un tableau asynchrone, pas une ligne d’urgence. Couper badges et remontée de fil protège votre calme et vos vraies amitiés en tête-à-tête.",
      "S": "« Coucou tout le monde, je laisse mon téléphone en silencieux pour bosser et souffler un peu, je réponds au compte-gouttes ici — écrivez-moi en privé si besoin ! »",
      "L": [
        "Mettez les groupes bruyants en sourdine permanente (pas juste 8 h) sans pastille, et ouvrez au plus 1× le soir.",
        "Règle des 5 derniers messages : survolez juste le bas de l’écran ; ce qui vous concerne arrivera par @mention ou MP.",
        "Abstenez-vous à 100 % des débats tendus de groupe : un silence posé consomme zéro énergie."
      ]
    },
    "es": {
      "T": "Saturación alta — Silencia para siempre, archiva y aplica la regla de \"últimos 5 mensajes\"",
      "D": "Los chats grupales son transmisiones asincrónicas, no emergencias en vivo. Silenciar avisos permanentemente y leer solo el último tramo cuida tu paz sin descuidar amistades 1 a 1.",
      "S": "\"¡Hola a todos! Últimamente dejo el móvil en silencio por trabajo y foco, así que responderé lento por grupos — si necesitan algo puntual escríbanme por privado cuando quieran!\"",
      "L": [
        "Silencia los grupos ruidosos \"para siempre\" (no solo 8 horas), quita globos numéricos y revisa solo 1 vez al día.",
        "Aplica la regla de los \"Últimos 5 mensajes\": mira solo la pantalla final; si algo te incumbe te mencionarán o escribirán directo.",
        "Evita entrar al 100% en debates tensos grupales: el silencio ahorra energía y cuida tu dignidad."
      ]
    },
    "pt": {
      "T": "Cansaço alto — Silencie para sempre, arquive e adote a regra das \"5 últimas mensagens\"",
      "D": "Grupos de mensagem são fluxos assíncronos, não plantão de emergência. Silenciar notificações de vez e parar de ler 150 mensagens antigas preserva sua calma e suas conversas individuais.",
      "S": "\"Oi pessoal! Tenho deixado o celular no silencioso para focar no trabalho, então vou responder bem devagar nos grupos — se precisarem de algo direto, podem chamar no privado!\"",
      "L": [
        "Silencie grupos barulhentos permanentemente, desligue contadores de bolinha e olhe só 1 vez ao dia.",
        "Use a regra das \"5 últimas mensagens\": leia apenas o final da tela — se for urgente com você, alguém marca ou chama no privado.",
        "Recuse 100% de debates inflamados em grupo: o silêncio poupa energia e evita desgaste."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Noise — Mute High-Volume Rooms & Favor 1:1 Check-Ins",
      "D": "Muting broadcasts lets you enjoy friends when you actually have bandwidth.",
      "S": "\"Muted notifications, warm heart.\"",
      "L": [
        "Mute chats with >15 daily messages.",
        "Use a single quick emoji react instead of forced long banter.",
        "Leave finished event groups quietly after 2 weeks."
      ]
    },
    "ko": {
      "T": "중간 알림 소음 — 대화가 잦은 방만 무음 처리하고 1:1 소통 비중을 높이세요",
      "D": "알림만 꺼 두어도 여유 있을 때 훨씬 반갑게 대화에 참여할 수 있습니다.",
      "S": "\"알림은 무음으로, 마음은 여유롭게.\"",
      "L": [
        "하루 15개 이상 울리는 방은 기본 무음으로 두세요.",
        "억지 긴 답장 대신 가벼운 공감 이모티콘 하나로 충분합니다.",
        "행사가 끝난 단톡방은 2주 뒤 자연스럽게 정리하세요."
      ]
    },
    "zh": {
      "T": "中度噪音干扰 — 静音高频大群，多用1对1问候保持连接",
      "D": "关掉广播群的提示音后，反而在精力和心情好的时候更能真诚互动。",
      "S": "“消息静音了，关心不打折。”",
      "L": [
        "日均超过15条消息的群一律设免打扰。",
        "用单个点赞表情回应，不必勉强长篇大论。",
        "活动结束两周后的临时群静静退出整理。"
      ]
    },
    "ja": {
      "T": "中程度のノイズ — 高頻度グループをミュートし1対1連絡を大切に",
      "D": "全体チャットを静音にするからこそ、余力のある時に気持ちよく友人と向き合えます。",
      "S": "「通知はオフでも、心は温かいまま。」",
      "L": [
        "1日15通以上のグループは基本ミュートにする。",
        "無理な長文返信の代わりに、気軽なスタンプ・絵文字を1つ添える。",
        "終わったイベント用グループは2週間後に静かに退出する。"
      ]
    },
    "de": {
      "T": "Mäßiges Rauschen — Vielschreiber-Räume muten & 1:1 pflegen",
      "D": "Stille Sammelchats geben dir den Raum, Freunde dann zu genießen, wenn du Energie hast.",
      "S": "„Stille Benachrichtigungen, warmes Herz.“",
      "L": [
        "Chats mit >15 Nachrichten pro Tag stummschalten.",
        "Ein kurzer Emoji-Tap reicht statt erzwungenem Smalltalk.",
        "Abgeschlossene Event-Gruppen nach 2 Wochen ruhig verlassen."
      ]
    },
    "fr": {
      "T": "Bruit modéré — Coupez les salons bavards et privilégiez le 1:1",
      "D": "Mettre les diffusions en sourdine vous permet de savourer vos amis quand vous êtes disponible.",
      "S": "« Notifications coupées, affection intacte. »",
      "L": [
        "Passez en sourdine tout groupe dépassant 15 messages/jour.",
        "Un simple émoji de réaction suffit au lieu d’une réponse forcée.",
        "Quittez discrètement les groupes d’événements passés après 2 semaines."
      ]
    },
    "es": {
      "T": "Ruido moderado — Silencia salas activas y prioriza mensajes 1 a 1",
      "D": "Silenciar grupos te permite disfrutar a tus amigos cuando realmente tienes energía.",
      "S": "\"Avisos silenciados, afecto intacto.\"",
      "L": [
        "Silencia chats con más de 15 mensajes diarios.",
        "Usa una sola reacción rápida cuando baste en lugar de conversación larga.",
        "Sal con calma de grupos de eventos terminados tras dos semanas."
      ]
    },
    "pt": {
      "T": "Barulho moderado — Silencie os mais ativos e priorize conversas 1:1",
      "D": "Silenciar alertas deixa você curtir os amigos quando realmente estiver com bateria.",
      "S": "\"Notificações mudas, carinho preservado.\"",
      "L": [
        "Silencie grupos que passam de 15 mensagens diárias.",
        "Use uma reação rápida quando bastar em vez de alongar papo forçado.",
        "Saia com leveza de grupos temporários após o evento terminar."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Calm Digital Boundaries — Clean & Intentional Messaging",
      "D": "You connect on your terms without constant buzz fatigue.",
      "S": "\"My phone notifies me only for people and moments I choose.\"",
      "L": [
        "Keep group alerts selective.",
        "Nurture deeper 1:1 voice notes or coffees.",
        "Review muted/archived chats monthly."
      ]
    },
    "ko": {
      "T": "건강한 메신저 경계 — 단톡방에 휘둘리지 않는 쾌적한 소통입니다",
      "D": "불필요한 알림 소음 없이 원하는 속도로 따뜻하게 소통하고 있습니다.",
      "S": "\"내 휴대폰은 내가 허락한 사람과 순간에만 울린다.\"",
      "L": [
        "선별적 알림 설정을 계속 유지하세요.",
        "단톡방 대신 깊이 있는 1:1 대화를 더 챙겨 보세요.",
        "월 1회 불필요한 채팅방을 가볍게 정리하세요."
      ]
    },
    "zh": {
      "T": "清净的数字边界 — 自主掌控、清醒从容的沟通习惯",
      "D": "你按自己的节奏真诚连接重要的人，不被无止境的弹窗牵着走。",
      "S": "“我的手机只为我选择的人和时刻亮起。”",
      "L": [
        "保持精选通知白名单。",
        "多用更有温度的1对1语音或约喝咖啡交流。",
        "每月清理并归档一次不再活跃的群组。"
      ]
    },
    "ja": {
      "T": "健やかなデジタル境界 — 自分でペースを握る心地よい交流",
      "D": "絶え間ない通知に振り回されず、自分のタイミングで大切な人と繋がれています。",
      "S": "「通知が鳴るのは、自分で選んだ人と瞬間だけ。」",
      "L": [
        "通知オンのチャットを厳選したまま保つ。",
        "グループ雑談より濃い1対1の通話やカフェ時間を育てる。",
        "月1回ミュート・アーカイブ済みチャットを見直す。"
      ]
    },
    "de": {
      "T": "Ruhige digitale Grenzen — Klare & bewusste Kommunikation",
      "D": "Du entscheidest über deine Erreichbarkeit statt Dauer-Alarm.",
      "S": "„Mein Handy klingelt nur für Menschen und Momente meiner Wahl.“",
      "L": [
        "Gruppen-Alarme weiterhin streng selektiv halten.",
        "Tiefe 1:1-Sprachnachrichten oder Kaffeepausen pflegen.",
        "Archivierte Chats monatlich aufräumen."
      ]
    },
    "fr": {
      "T": "Limites numériques sereines — Échanges choisis et apaisés",
      "D": "Vous gardez la main sur votre attention sans subir les alertes continues.",
      "S": "« Mon téléphone ne sonne que pour les personnes et moments que je choisis. »",
      "L": [
        "Gardez des alertes de groupe strictement sélectives.",
        "Privilégiez de vrais échanges 1:1 ou cafés.",
        "Triez chaque mois vos discussions archivées."
      ]
    },
    "es": {
      "T": "Límites digitales sanos — Mensajería intencional",
      "D": "Conectas bajo tus términos sin fatiga constante por notificaciones.",
      "S": "\"Mi teléfono solo suena por personas y momentos que elijo.\"",
      "L": [
        "Mantén alertas grupales selectivas.",
        "Cultiva audios o cafés más profundos uno a uno.",
        "Depura chats archivados una vez al mes."
      ]
    },
    "pt": {
      "T": "Limites digitais tranquilos — Mensagens com escolha",
      "D": "Você se conecta no seu ritmo sem fadiga constante de vibrações.",
      "S": "\"Meu celular me chama apenas para o que eu escolho.\"",
      "L": [
        "Mantenha alertas de grupos seletivos.",
        "Valorize encontros e áudios individuais.",
        "Revise grupos arquivados uma vez por mês."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_group_chat_v1";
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
      window.gtag('event', "group_chat_boundary_complete", {
        tool_slug: "group-chat-drama-mute-boundary",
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
      var shareUrl = "https://dopabrain.com/portal/tools/group-chat-drama-mute-boundary.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "group-chat-drama-mute-boundary",
        filename: "dopabrain-group-chat-drama-mute-boundary-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#8b5cf6",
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
