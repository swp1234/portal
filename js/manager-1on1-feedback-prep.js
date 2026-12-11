/* Manager 1:1 & Performance Feedback Calm Prep
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Manager 1:1 & Performance Feedback Calm Prep | DopaBrain",
    "metaDesc": "Stomach dropping whenever a 1:1 or review appears on your calendar? Turn vague anxiety into a crisp 3-bullet agenda and calm non-defensive feedback responses locally.",
    "kicker": "WORKPLACE CALM • 1:1 & PERFORMANCE REVIEW PREP",
    "heroTitle": "Manager 1:1 & Performance Feedback Calm Prep",
    "heroLead": "Stomach dropping whenever a 1:1 or review appears on your calendar? Turn vague anxiety into a crisp 3-bullet agenda and calm non-defensive feedback responses locally.",
    "chip1": "5 1:1 Traps",
    "chip2": "3-Bullet Agenda",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR 1:1 ANXIETY TRIGGERS (1 = CALM, 5 = TENSE)",
    "step1Title": "What makes manager check-ins feel draining or stressful?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One blocker or priority trade-off I want clarity on (100% local):",
    "ctaBtn": "Build My Calm 1:1 Agenda & Script",
    "resultBadge": "STEP 2 • YOUR CALM 1:1 MEETING BLUEPRINT",
    "noteTitle": "My Top Priority Clarification",
    "meterLabel": "1:1 Composure & Clarity",
    "scriptTitle": "Non-Defensive Feedback & Trade-Off Line",
    "stepsTitle": "3 Moves That Turn 1:1s From Interrogation Into Partnership",
    "stickyTitle": "Want to check your overall work stress load in 2 minutes?",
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
    "title": "상사 1:1 면담·성과 피드백 긴장 완화 & 아젠다 준비기 | DopaBrain",
    "metaDesc": "캘린더에 1:1 면담이나 피드백 일정이 뜨면 속이 쓰리나요? 막연한 불안을 3줄 핵심 아젠다와 방어적이지 않은 차분한 피드백 응답으로 바꿔 보세요.",
    "kicker": "직장 소통 · 상사 1:1 면담·피드백 긴장 완화 준비기",
    "heroTitle": "상사 1:1 면담·성과 피드백 긴장 완화 & 아젠다 준비기",
    "heroLead": "캘린더에 1:1 면담이나 피드백 일정이 뜨면 속이 쓰리나요? 막연한 불안을 3줄 핵심 아젠다와 방어적이지 않은 차분한 피드백 응답으로 바꿔 보세요.",
    "chip1": "5가지 면담 함정",
    "chip2": "3줄 핵심 아젠다",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 1:1 면담·피드백 직전 긴장 포인트 점검 (1 = 여유, 5 = 긴장)",
    "step1Title": "상사와의 1:1 면담을 가장 부담스럽게 만드는 요소는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 면담에서 명확히 조율하고 싶은 우선순위·장애물 1가지 (100% 로컬):",
    "ctaBtn": "내 차분한 1:1 면담 아젠다·멘트 보기",
    "resultBadge": "2단계 • 흔들리지 않는 1:1 면담 프로토콜",
    "noteTitle": "핵심 우선순위 조율 항목",
    "meterLabel": "면담 주도권 지수",
    "scriptTitle": "피드백을 차분히 받고 우선순위를 조율하는 멘트",
    "stepsTitle": "1:1을 평가 자리가 아닌 협업 자리로 바꾸는 3단계",
    "stickyTitle": "전반적인 직장 스트레스 지수도 2분 만에 점검해 볼까요?",
    "stickySub": "무료 2분 스트레스 테스트 바로가기",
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
    "title": "上司1对1沟通与绩效反馈降压议程准备器 | DopaBrain",
    "heroTitle": "上司1对1沟通与绩效反馈降压议程准备器",
    "heroLead": "看到老板发来“聊几分钟”心里就咯噔一下？在本地整理5大1:1心理消耗点，带着简练的3条主动议程进场，把审讯感变成合伙沟通。",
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
    "metaDesc": "日历一弹出“1:1面谈”或“绩效沟通”就胃里发紧？本地把莫名紧张变成清晰3条议程和零防御感冷静回应句。",
    "kicker": "职场沟通镇定 • 1:1汇报与反馈应对准备",
    "chip1": "5大1:1焦虑点",
    "chip2": "3条主动议程",
    "step1Badge": "第 1 步 • 评估面对1对1面谈与反馈时的紧绷感（1 = 从容，5 = 紧张）",
    "step1Title": "是什么让老板的例行1对1和反馈变得格外耗神？",
    "step1Sub": "全部内容仅存当前浏览器本地，绝无公司与工作机密外流风险。",
    "inputLabel": "选填：我最想在这场1:1里敲清的一个卡点或优先级取舍（100%本地）：",
    "ctaBtn": "生成我的冷静1:1议程与话术",
    "resultBadge": "第 2 步 • 你的从容1对1面谈蓝图",
    "noteTitle": "本次首要对齐的优先级",
    "meterLabel": "1:1 镇定与掌控感",
    "scriptTitle": "不急着辩解的高情商接反馈/对齐话术",
    "stepsTitle": "把1对1从“受审现场”扭转为共赢合作的3个举动",
    "stickyTitle": "想用2分钟测一下当前整体的职场压力负荷吗？",
    "stickySub": "体验免费2分钟压力自测",
    "stickyBtn": "压力检查 →"
  },
  "ja": {
    "title": "上司1on1・評価フィードバック緊張緩和＆アジェンダ準備 | DopaBrain",
    "heroTitle": "上司1on1＆フィードバック平静アジェンダ準備",
    "heroLead": "「ちょっと話せますか」の通知だけで緊張していませんか？5つの面談ストレス要因をローカルで点検し、評価される側から対等な調整役へ切り替わる3行を用意。",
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
    "metaDesc": "カレンダーに「1on1」や「フィードバック」が入ると胃が重くなりませんか？漠然とした不安を3行のアジェンダと防衛的にならない返答フレーズに整理します。",
    "kicker": "職場の落ち着き • 1on1・評価面談準備",
    "chip1": "5つの1on1罠",
    "chip2": "3行アジェンダ",
    "step1Badge": "STEP 1 • 1on1前の緊張ポイントを評価（1 = 余裕、5 = 緊張）",
    "step1Title": "上司との面談を一番重苦しく感じさせている原因は何ですか？",
    "step1Sub": "入力内容はブラウザ内にのみ保存され、外部サーバーへ送信されることはありません。",
    "inputLabel": "任意：今回の面談で優先順位やブロッカーを明確にしたい1点（100% ローカル）：",
    "ctaBtn": "落ち着いた1on1アジェンダ＆返答を作る",
    "resultBadge": "STEP 2 • 主導権を失わない1on1面談設計図",
    "noteTitle": "優先順位を確認したい項目",
    "meterLabel": "1on1 余裕・主導感スコア",
    "scriptTitle": "言い訳せず優先順位を合わせる丁寧な返答フレーズ",
    "stepsTitle": "1on1を「査定の場」から「協働の場」へ変える3手順",
    "stickyTitle": "職場全体のストレス負荷も2分で確認しておきますか？",
    "stickySub": "無料の2分ストレスチェックへ",
    "stickyBtn": "ストレス診断 →"
  },
  "es": {
    "skip": "Ir a la herramienta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Preparación Calma para Reuniones 1:1 y Feedback | DopaBrain",
    "heroTitle": "Preparación Tranquila para Reuniones 1:1 y Feedback con Jefatura",
    "heroLead": "¿Te tensas cada vez que aparece una reunión 1:1 o revisión? Convierte la incertidumbre en 3 puntos concretos y respuestas sin defensividad en tu navegador.",
    "metaDesc": "¿Se te cierra el estómago al ver una 1:1 o evaluación en agenda? Transforma nervios vagos en una agenda clara de 3 puntos y respuestas serenas en local.",
    "kicker": "CALMA LABORAL • PREPARACIÓN 1:1 Y FEEDBACK",
    "chip1": "5 Trampas de 1:1",
    "chip2": "Agenda 3 Puntos",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TUS DETONANTES DE TENSIÓN EN 1:1 (1 = CALMA, 5 = TENSO)",
    "step1Title": "¿Qué vuelve pesadas o estresantes las reuniones individuales?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Un bloqueo o ajuste de prioridades que quiero aclarar (100 % local):",
    "ctaBtn": "Crear mi Agenda y Guion 1:1",
    "resultBadge": "PASO 2 • TU GUÍA DE CALMA PARA REUNIÓN 1:1",
    "noteTitle": "Mi Prioridad Clave a Aclarar",
    "meterLabel": "Claridad y Serenidad en 1:1",
    "scriptTitle": "Respuesta Serena Ante Feedback y Priorización",
    "stepsTitle": "3 Pasos Que Convierten la 1:1 de Interrogatorio en Alianza",
    "stickyTitle": "¿Quieres medir tu carga general de estrés laboral en 2 minutos?",
    "stickySub": "Haz gratis el Test de Estrés en 2 Minutos",
    "stickyBtn": "Test Estrés →"
  },
  "pt": {
    "skip": "Ir para a ferramenta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Preparação Calma para 1:1 com Gestor e Feedback | DopaBrain",
    "heroTitle": "Preparo Tranquilo para Reunião 1:1 com Gestor e Feedback",
    "heroLead": "Fica tenso toda vez que aparece um 1:1 ou conversa rápida no calendário? Transforme incerteza em pauta de 3 tópicos e respostas calmas no seu navegador.",
    "metaDesc": "Aperto no estômago sempre que surge um 1:1 ou avaliação na agenda? Transforme ansiedade vaga em uma pauta objetiva de 3 pontos e respostas sem defensividade localmente.",
    "kicker": "CALMA NO TRABALHO • PREPARO PARA 1:1 E FEEDBACK",
    "chip1": "5 Gatilhos de 1:1",
    "chip2": "Pauta 3 Tópicos",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SUA TENSÃO EM 1:1 (1 = CALMO, 5 = TENSO)",
    "step1Title": "O que torna as conversas 1:1 desgastantes ou estressantes?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Um gargalo ou troca de prioridade que quero esclarecer (100 % local):",
    "ctaBtn": "Montar Pauta e Script Calmo de 1:1",
    "resultBadge": "PASSO 2 • SEU ROTEIRO DE CLAREZA PARA A REUNIÃO 1:1",
    "noteTitle": "Minha Prioridade Chave Para Alinhar",
    "meterLabel": "Índice de Compostura e Clareza no 1:1",
    "scriptTitle": "Fala Não-Defensiva de Feedback e Priorização",
    "stepsTitle": "3 Movimentos Que Transformam 1:1 de Sabatina em Parceria",
    "stickyTitle": "Quer medir sua carga geral de estresse no trabalho em 2 minutos?",
    "stickySub": "Faça grátis o Check-up de Estresse em 2 Minutos",
    "stickyBtn": "Check Estresse →"
  },
  "de": {
    "title": "1:1-Gespräch & Feedback-Vorbereitung ohne Stress | DopaBrain",
    "heroTitle": "Manager-1:1 & Feedback-Ruhe-Vorbereitung",
    "heroLead": "Ein „Kurzer Austausch?“ im Kalender löst sofort Unruhe aus? Prüfe 5 1:1-Stressoren lokal und geh mit einer präzisen 3-Punkte-Agenda statt leerer Hände ins Gespräch.",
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
    "metaDesc": "Zieht sich dein Magen bei „1:1“ oder Feedback-Terminen zusammen? Verwandle vage Nervosität lokal in eine klare 3-Punkte-Agenda & ruhige Antworten.",
    "kicker": "JOB-SOUVERÄNITÄT • 1:1- & FEEDBACK-VORBEREITUNG",
    "chip1": "5 1:1-Fallen",
    "chip2": "3-Punkte-Agenda",
    "step1Badge": "SCHRITT 1 • 1:1-ANSPANNUNG PRÜFEN (1 = LOCKER, 5 = ANGESPANNT)",
    "step1Title": "Was macht Check-ins mit deiner Führungskraft so anstrengend?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein Blocker oder eine Prioritätsfrage für das nächste 1:1 (100 % lokal):",
    "ctaBtn": "Meine ruhige 1:1-Agenda & Antwort bauen",
    "resultBadge": "SCHRITT 2 • DEIN SOUVERÄNER 1:1-GESPRÄCHSLEITFADEN",
    "noteTitle": "Meine Top-Prioritätsfrage",
    "meterLabel": "1:1-Gelassenheit & Klarheit",
    "scriptTitle": "Nicht-defensive Feedback- & Prioritäten-Antwort",
    "stepsTitle": "3 Schritte vom Verhör-Gefühl zur echten Partnerschaft",
    "stickyTitle": "Möchtest du deine gesamte Arbeitsbelastung in 2 Min. einschätzen?",
    "stickySub": "Kostenlosen 2-Min-Stresscheck starten",
    "stickyBtn": "Stress-Check →"
  },
  "fr": {
    "title": "Préparer son 1:1 Manager & Retours Sans Stress | DopaBrain",
    "heroTitle": "Préparation Calme 1:1 Manager & Feedback",
    "heroLead": "Un « On se fait un point ? » suffit à vous tendre ? Auditez 5 pièges du 1:1 en local et arrivez avec un ordre du jour de 3 lignes qui replace l’échange d’égal à égal.",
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
    "metaDesc": "L’estomac se noue dès qu’un point 1:1 ou bilan apparaît à l’agenda ? Transformez l’appréhension floue en ordre du jour en 3 points et réponses posées.",
    "kicker": "CALME AU TRAVAIL • PRÉPA 1:1 & FEEDBACK",
    "chip1": "5 pièges du 1:1",
    "chip2": "Agenda en 3 points",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA TENSION DU 1:1 (1 = CALME, 5 = TENDU)",
    "step1Title": "Qu’est-ce qui rend vos points individuels éprouvants ou stressants ?",
    "step1Sub": "Vos notes restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Un blocage ou arbitrage de priorité à clarifier (100 % local) :",
    "ctaBtn": "Préparer mon agenda 1:1 apaisé",
    "resultBadge": "ÉTAPE 2 • VOTRE TRAME DE 1:1 SEREINE",
    "noteTitle": "Mon arbitrage prioritaire à clarifier",
    "meterLabel": "Assurance & clarté en 1:1",
    "scriptTitle": "Réponse posée au feedback sans être sur la défensive",
    "stepsTitle": "3 réflexes pour passer d’un interrogatoire à un partenariat",
    "stickyTitle": "Mesurer votre niveau global de stress professionnel en 2 min ?",
    "stickySub": "Faire le test gratuit Stress en 2 min",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "title": "Спокойная подготовка к 1:1 и фидбэку | DopaBrain",
    "heroTitle": "Спокойная подготовка к 1:1 и фидбэку",
    "heroLead": "Соберите чёткую повестку из 3 пунктов и спокойные ответы на обратную связь.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "मैनेजर 1:1 और फीडबैक शांत तैयारी | DopaBrain",
    "heroTitle": "मैनेजर 1:1 और फीडबैक शांत तैयारी",
    "heroLead": "1:1 घबराहट को 3-पॉइंट एजेंडा और शांत संवाद में बदलें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Persiapan Tenang 1:1 Manajer & Feedback | DopaBrain",
    "heroTitle": "Persiapan Tenang 1:1 Manajer & Feedback",
    "heroLead": "Ubah gugup 1:1 menjadi agenda 3 poin dan respons umpan balik yang tenang.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Yönetici 1:1 ve Geri Bildirim Sakin Hazırlık | DopaBrain",
    "heroTitle": "Yönetici 1:1 ve Geri Bildirim Sakin Hazırlık",
    "heroLead": "Görüşme stresini 3 maddelik net gündem ve savunmasız yanıtlara dönüştürün.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "catastrophic_invite",
    "en": "Mind-Reading Invites — Seeing \"Quick chat\" and immediately assuming I’m in trouble",
    "ko": "초대장 파국화 — \"잠깐 얘기해요\" 알림만 봐도 혼날 거라 단정함",
    "zh": "日程通知恐慌化——只要看到“聊一下”，就立刻默认自己要挨批",
    "ja": "予定通知の破局解釈——「少し話せますか」を見た瞬間怒られると決めつける",
    "de": "Kalender-Kopfkino: bei „Kurzer Call“ sofort denken, man habe Ärger",
    "fr": "Catastropher l’invitation : lire « Point rapide » et croire aussitôt à un reproche",
    "es": "Leer mente en invitaciones — Ver «Charla rápida» y asumir al instante que estás en problemas",
    "pt": "Catastrofizar convites — Ver «Bate-papo rápido» e presumir na hora que deu algo errado"
  },
  {
    "id": "no_written_agenda",
    "en": "Entering Empty-Handed — Waiting passively to be quizzed instead of bringing 3 bullets",
    "ko": "빈손 입장 — 3줄 아젠다 없이 수동적으로 질문만 기다림",
    "zh": "空手进会——没带3行书面议程，只能被动等待对方发问考自己",
    "ja": "手ぶら参加——3行の議題を持たず受け身で質問攻めを待つだけになる",
    "de": "Mit leeren Händen reingehen und passiv auf Fragen warten statt 3 Punkte mitzubringen",
    "fr": "Arriver les mains vides sans 3 points écrits et subir les questions",
    "es": "Entrar sin pauta — Esperar pasivamente preguntas en vez de llevar 3 puntos claros",
    "pt": "Entrar sem pauta — Ficar esperando perguntas passivamente em vez de levar 3 tópicos"
  },
  {
    "id": "defensive_spike",
    "en": "Instant Defensiveness — Rushing to explain away critique before hearing the core point",
    "ko": "방어 반사 — 피드백 핵심을 듣기 전에 변명부터 급하게 쏟아냄",
    "zh": "瞬间防御反射——还没听完核心意见就急着解释原因证明自己没错",
    "ja": "即座の防衛反応——指摘の核を聞く前に慌てて言い訳や事情説明を始める",
    "de": "Sofort-Verteidigung: noch während Kritik geäußert wird, hastig rechtfertigen",
    "fr": "Réflexe défensif immédiat : se justifier avant même d’avoir écouté le fond",
    "es": "Defensividad inmediata — Apresurarte a justificarte antes de oír el punto central",
    "pt": "Defensividade imediata — Correr para se explicar antes mesmo de ouvir a essência da crítica"
  },
  {
    "id": "hidden_overload",
    "en": "Hiding Bandwidth Limits — Saying \"all good!\" while silently drowning in 6 priorities",
    "ko": "과부하 숨기기 — 6가지 업무에 치이면서 습관적으로 \"괜찮습니다\"라고 답함",
    "zh": "隐瞒工作超载——明明压了6件事快喘不过气，嘴上还顺口说“都没问题！”",
    "ja": "過負荷の隠蔽——6件抱えて限界なのに反射的に「大丈夫です」と言ってしまう",
    "de": "Überlastung verstecken: mit 6 Prioritäten absaufen und trotzdem „Alles super!“ sagen",
    "fr": "Cacher la surcharge : dire « tout va bien ! » tout en noyant sous 6 priorités",
    "es": "Ocultar saturación — Decir «¡todo bien!» mientras te ahogas con 6 prioridades",
    "pt": "Esconder sobrecarga — Dizer «tudo certo!» enquanto se afoga com 6 prioridades"
  },
  {
    "id": "zero_next_step",
    "en": "Vague Wrap-Up — Leaving unsure what actually matters most before next week",
    "ko": "모호한 마무리 — 끝나고도 다음 주 최우선 순위가 뭔지 불명확함",
    "zh": "模糊散场——聊完关掉会议后仍不清楚下周到底哪1件事权重最高",
    "ja": "曖昧な終わり方——話したのに来週いちばん優先すべき1件が不明確なまま",
    "de": "Unklarer Abschluss: Gespräch endet ohne klare Top-1-Priorität für nächste Woche",
    "fr": "Conclusion floue : quitter l’appel sans savoir quelle est la priorité n°1",
    "es": "Cierre difuso — Salir sin saber qué importa realmente antes de la próxima semana",
    "pt": "Fechamento vago — Sair sem clareza do que realmente é prioridade até a semana que vem"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High 1:1 Tension — Bring a 3-Bullet Doc (Win / Blocker / Priority Trade-Off)",
      "D": "Organizational psychology shows bringing a short shared agenda shifts your brain from threatened subordinate to proactive partner—and prevents vague ambush anxiety.",
      "S": "\"Thanks for that perspective—let me note it down so I can apply it cleanly. Given X and Y on my plate this week, which one should take top priority?\"",
      "L": [
        "Send 3 bullets 2 hours before: 1 Win, 1 Blocker/Trade-Off, 1 Growth Question.",
        "When receiving tough feedback, breathe out once and say \"That helps—let me think on how to apply it.\"",
        "End by repeating the top 1–2 agreed priorities aloud so nothing stays fuzzy."
      ]
    },
    "ko": {
      "T": "면담 긴장 높음 — 성과 1·장애물 1·우선순위 질문 1의 3줄 메모로 주도권을 잡으세요",
      "D": "조직 심리학 연구에 따르면 짧은 3줄 아젠다를 먼저 공유하면 뇌가 \"평가받는 수동 모드\"에서 \"문제를 함께 푸는 파트너 모드\"로 전환되어 긴장이 급감합니다.",
      "S": "\"좋은 피드백 감사합니다, 메모해 두고 바로 반영하겠습니다. 이번 주 A와 B가 함께 걸려 있는데 어떤 쪽을 최우선으로 두면 좋을까요?\"",
      "L": [
        "면담 2시간 전 3줄을 공유하세요: 성과 1개, 조율할 장애물 1개, 질문 1개.",
        "따끔한 피드백이 오면 숨을 한 번 내쉬고 \"정리해서 적용해 보겠습니다\"로 시간을 버세요.",
        "마무리 시 합의된 최우선 과제 1~2개를 소리 내어 확인하고 끝내세요."
      ]
    },
    "zh": {
      "T": "高1:1紧张度——提前带好3条摘要进场（1成果 / 1取舍 / 1问题）",
      "D": "组织心理学表明，自带简短共享议程能把大脑从“受审下属”切换到“主动合作者”，当场消除突发突袭焦虑。",
      "S": "“谢谢您这个视角——我记下来好好落实。顺便确认一下：本周手里同时有X和Y两件，您看哪件应排在第一优先级？”",
      "L": [
        "提前2小时发3行极简议程：1条最近成果、1个需定夺的优先级取舍、1个请教问题",
        "听到刺耳建议时先缓缓吐一口气说：“这对我很有帮助，我梳理一下怎么落到下周动作里”",
        "结束前口头复述确认1–2件最高优待办，让散会零模糊"
      ]
    },
    "ja": {
      "T": "1on1の緊張が高い状態——「成果・取捨・質問」の3行メモを持参する",
      "D": "組織心理学では、事前に共有メモを用意するだけで脳が「査定される部下」から「主体的なパートナー」へ切り替わることが分かっています。",
      "S": "「貴重な視点をありがとうございます。メモして活かします。ちなみに今週のXとYではどちらを最優先にすべきでしょうか？」",
      "L": [
        "開始2時間前に「成果1つ・調整したい優先順位1つ・質問1つ」の3行を送る",
        "厳しい指摘を受けた時は一息吐いて「参考になります。改善案を整理します」と受け止める",
        "最後に決まった最優先事項1〜2件を口頭で復唱し認識を揃えて終える"
      ]
    },
    "de": {
      "T": "Hohe 1:1-Anspannung — 3-Punkte-Notiz mitbringen (Erfolg / Trade-off / Frage)",
      "D": "Organisationspsychologie zeigt: Eine kurze gemeinsame Agenda versetzt dein Gehirn vom bedrohten Untergebenen in den aktiven Partner-Modus.",
      "S": "„Danke für die Perspektive — das notiere ich mir direkt. Bei X und Y auf meinem Tisch diese Woche: was hat oberste Priorität?“",
      "L": [
        "2 Std. vorab 3 Bullets senden: 1 Erfolg, 1 Prioritäts-Trade-off, 1 Entwicklungsfrage",
        "Bei hartem Feedback einmal ausatmen und sagen: „Hilfreich — ich überlege, wie ich das sauber umsetze.“",
        "Am Ende die 1–2 vereinbarten Top-Prioritäten kurz laut zusammenfassen"
      ]
    },
    "fr": {
      "T": "Forte tension en 1:1 — Apportez une trame en 3 points (Succès / Arbitrage / Question)",
      "D": "La psychologie organisationnelle montre qu’arriver avec un mini ordre du jour sort votre cerveau de la posture défensive pour en faire un vrai dialogue de partenariat.",
      "S": "« Merci pour ce regard, je le note pour l’appliquer au mieux. Entre X et Y cette semaine, lequel doit passer en priorité absolue ? »",
      "L": [
        "Envoyer 2h avant 3 lignes : 1 réussite, 1 arbitrage/blocage, 1 question d’évolution",
        "Face à une critique, expirer d’abord puis dire : « Utile, je vais voir comment l’intégrer. »",
        "Conclure en reformulant à voix haute les 1 ou 2 priorités retenues"
      ]
    },
    "es": {
      "T": "Tensión alta en 1:1 — Lleva una nota breve de 3 puntos (Logro / Bloqueo / Prioridad)",
      "D": "La psicología organizacional muestra que llevar una agenda compartida breve saca al cerebro del rol amenazado hacia rol de socio activo — eliminando sorpresas.",
      "S": "«Gracias por ese punto — lo anoto para aplicarlo bien. Teniendo X e Y esta semana, ¿cuál prefieres que vaya primero?»",
      "L": [
        "Envía 3 puntos 2 horas antes: 1 Logro, 1 Bloqueo o compensación, 1 Pregunta de avance.",
        "Si recibes feedback exigente, exhala una vez y di: «Ayuda saberlo — déjame pensar cómo aplicarlo bien.»",
        "Cierra repitiendo en voz alta las 1–2 prioridades pactadas para evitar ambigüedades."
      ]
    },
    "pt": {
      "T": "Tensão alta no 1:1 — Leve uma nota de 3 pontos (Entrega / Gargalo / Prioridade)",
      "D": "A psicologia organizacional mostra que levar uma pauta curta tira seu cérebro do modo ameaçado e coloca em postura de parceiro ativo — cortando ansiedade de emboscada.",
      "S": "«Obrigado por essa visão — vou anotar para aplicar certinho. Com X e Y na minha semana, qual deve ficar como prioridade nº 1?»",
      "L": [
        "Envie 3 tópicos 2 horas antes: 1 Entrega, 1 Gargalo ou troca de escopo, 1 Pergunta de evolução.",
        "Ao ouvir feedback duro, solte o ar devagar uma vez e diga: «Faz sentido — vou pensar como ajustar na prática.»",
        "Encerre repetindo em voz alta as 1–2 prioridades combinadas para nada ficar vago."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Solid Check-In Base — Add Explicit Trade-Off Questions to Protect Focus",
      "D": "You handle check-ins reasonably well; surfacing workload trade-offs early prevents quiet burnout.",
      "S": "\"Clarity beats guessing—surface trade-offs early and calmly.\"",
      "L": [
        "Keep a running weekly wins note so review season takes 5 minutes.",
        "Ask one forward-looking career question once a month.",
        "Write down agreed action items immediately after the call."
      ]
    },
    "ko": {
      "T": "안정적 소통 — 업무 우선순위 트레이드오프 질문 1개만 추가해 보세요",
      "D": "기본 소통이 좋습니다. 업무가 겹칠 때 우선순위를 미리 묻는 습관만 더하면 훨씬 편해집니다.",
      "S": "\"추측보다 명확함이 낫다. 우선순위 충돌은 조용히, 일찍 꺼낸다.\"",
      "L": [
        "주간 성과 메모를 1줄씩 쌓아 두면 연말 평가 준비가 5분 만에 끝납니다.",
        "한 달에 한 번은 성장·커리어 방향 질문을 넣어 보세요.",
        "끝나자마자 합의 사항을 2줄로 정리해 남겨 두세요."
      ]
    },
    "zh": {
      "T": "沟通底座稳健——多问一句“优先级取舍”保护精力边界",
      "D": "你已能较好应对例行交流；更早把工作量取舍摆上台面，能帮你挡住隐形过劳。",
      "S": "“透明对齐胜过闷头猜——趁早冷静摊开优先级取舍。”",
      "L": [
        "平时随时攒一个“每周战绩小本”，年底考核5分钟交卷",
        "每月提一个面向中长期成长的开放性问题",
        "挂断后立刻记下商定好的下一步动作避免回头忘"
      ]
    },
    "ja": {
      "T": "安定した対話基盤——「優先順位の相談」を加えて過負荷を防ぐ",
      "D": "基本のやり取りは落ち着いています。業務量のトレードオフを早めに言葉にするだけで隠れ消耗を防げます。",
      "S": "「推測で抱え込むより、早めに優先順位の取捨選択を穏やかに相談する。」",
      "L": [
        "週ごとの成果メモを溜めておき評価面談を5分で準備する",
        "月1回は将来を見据えたキャリア質問を1つ入れてみる",
        "面談直後に合意事項を1分で書き留める習慣を続ける"
      ]
    },
    "de": {
      "T": "Solide Check-in-Basis — Explizite Prioritätsfragen schützen deinen Fokus",
      "D": "Du meisterst die Gespräche gut; wenn du Kapazitäts-Abwägungen früh ansprichst, verhinderst du stillen Burnout.",
      "S": "„Klarheit schlägt Raten — Trade-offs früh und ruhig ansprechen.“",
      "L": [
        "Wöchentliche Erfolgs-Notiz pflegen, damit Reviews in 5 Minuten stehen",
        "Einmal im Monat eine zukunftsgerichtete Karrierefrage stellen",
        "Vereinbarte To-dos direkt nach dem Call kurz schriftlich festhalten"
      ]
    },
    "fr": {
      "T": "Base d’échange solide — Posez tôt les questions d’arbitrage",
      "D": "Vous gérez bien ces points ; mettre tôt sur la table les choix de priorité évite l’épuisement silencieux.",
      "S": "« La clarté vaut mieux que les suppositions : posons tôt les arbitrages. »",
      "L": [
        "Tenir un suivi hebdomadaire de vos réussites pour préparer les bilans en 5 min",
        "Poser une question de projection carrière une fois par mois",
        "Noter les actions convenues juste après l’appel"
      ]
    },
    "es": {
      "T": "Base sólida — Añade preguntas explícitas de priorización",
      "D": "Manejas bien la reunión; visibilizar compensaciones de carga a tiempo evita desgaste silencioso.",
      "S": "«La claridad vence a suponer — alinear prioridades a tiempo protege el enfoque.»",
      "L": [
        "Guarda una nota semanal de logros para que las evaluaciones tomen 5 minutos.",
        "Haz una pregunta sobre proyección profesional una vez al mes.",
        "Anota acuerdos justo al terminar la llamada."
      ]
    },
    "pt": {
      "T": "Boa base — Inclua perguntas explícitas de troca de prioridade",
      "D": "Você conduz bem as conversas; colocar limites de capacidade cedo evita burnout silencioso.",
      "S": "«Clareza vence suposição — alinhar trocas cedo protege o foco.»",
      "L": [
        "Mantenha uma lista semanal de vitórias para facilitar ciclos de avaliação.",
        "Faça uma pergunta de visão de médio prazo uma vez por mês.",
        "Registre os combinados logo ao encerrar a chamada."
      ]
    }
  },
  "high": {
    "en": {
      "T": "High-Trust Partner Mindset — Calm, Proactive & Clear",
      "D": "Your preparation and emotional steadiness make 1:1s genuinely productive for both sides.",
      "S": "\"Feedback is data for craft, never a verdict on my worth.\"",
      "L": [
        "Continue sharing crisp written pre-reads.",
        "Use 1:1s to align on scope and visibility.",
        "Acknowledge teammates’ wins alongside your own."
      ]
    },
    "ko": {
      "T": "높은 신뢰의 협업 모드 — 차분하고 주도적인 1:1을 이끌고 있습니다",
      "D": "준비성과 평정심이 모두 탄탄해 면담을 실질적 성장의 기회로 잘 활용하고 있습니다.",
      "S": "\"피드백은 내 존재에 대한 판결이 아니라 일의 완성도를 높이는 데이터다.\"",
      "L": [
        "간결한 사전 메모 습관을 계속 유지하세요.",
        "면담을 업무 범위와 가시성을 맞추는 시간으로 활용하세요.",
        "동료의 기여도 함께 나누며 신뢰를 넓히세요."
      ]
    },
    "zh": {
      "T": "高信任协同沟通状态——淡定、主动且重点清晰",
      "D": "充分的事前准备与平稳情绪让你和主管的1对1真正产出价值，彼此省心高效。",
      "S": "“反馈只是打磨手艺的数据参考，绝不是对我个人价值的宣判。”",
      "L": [
        "延续事前发送简练书面背景的职业习惯",
        "借1对1进一步对齐项目跨度和关键资源可见度",
        "在汇报自己成绩的同时自然带出队友的协作贡献"
      ]
    },
    "ja": {
      "T": "高信頼パートナー姿勢——落ち着きと主体性が噛み合っている",
      "D": "事前準備と感情の安定により、1on1が双方にとって本当に生産的な場になっています。",
      "S": "「フィードバックは腕を磨くためのデータであり、人間性の評価ではない。」",
      "L": [
        "事前の簡潔な共有メモ習慣をそのまま続ける",
        "1on1を課題解決と可視性向上の場として引き続き活用する",
        "自身の成果だけでなくチーム仲間の貢献も自然に共有する"
      ]
    },
    "de": {
      "T": "Partnerschaftliches High-Trust-Mindset — ruhig, proaktiv & klar",
      "D": "Deine Vorbereitung und innere Ruhe machen 1:1s für beide Seiten spürbar produktiv.",
      "S": "„Feedback ist ein Messwert für meine Arbeit, kein Urteil über meinen Wert.“",
      "L": [
        "Kurze schriftliche Pre-Reads weiter beibehalten",
        "1:1s gezielt für Scope-Klarheit und Sichtbarkeit nutzen",
        "Neben eigenen Erfolgen auch Teambeiträge sichtbar anerkennen"
      ]
    },
    "fr": {
      "T": "Posture de partenaire fiable — calme, proactive et claire",
      "D": "Votre préparation et votre stabilité rendent les points 1:1 réellement utiles pour vous comme pour votre manager.",
      "S": "« Le feedback est une donnée pour affiner mon métier, pas un verdict sur ma valeur. »",
      "L": [
        "Continuer les brèves notes écrites envoyées en amont",
        "Utiliser les 1:1 pour ajuster le périmètre et la visibilité de vos projets",
        "Valoriser aussi les apports de vos collègues aux côtés des vôtres"
      ]
    },
    "es": {
      "T": "Mentalidad de socio confiable — Serena, proactiva y clara",
      "D": "Tu preparación y calma hacen las 1:1 productivas para ambos lados.",
      "S": "«El feedback es información para el oficio, nunca un juicio sobre mi valor.»",
      "L": [
        "Sigue enviando resúmenes previos breves y claros.",
        "Usa el 1:1 para alinear alcance y visibilidad.",
        "Reconoce también logros del equipo junto a los tuyos."
      ]
    },
    "pt": {
      "T": "Postura de parceiro confiável — Serena, proativa e clara",
      "D": "Sua preparação e calma tornam os 1:1 realmente produtivos para os dois lados.",
      "S": "«Feedback é dado de trabalho, nunca um veredicto sobre meu valor.»",
      "L": [
        "Continue enviando pré-leituras objetivas.",
        "Use o 1:1 para alinhar escopo e visibilidade.",
        "Reconheça conquistas de colegas junto com as suas."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_manager_1on1_prep_v1";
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
      window.gtag('event', "manager_1on1_prep_complete", {
        tool_slug: "manager-1on1-feedback-prep",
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
      var shareUrl = "https://dopabrain.com/portal/tools/manager-1on1-feedback-prep.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "manager-1on1-feedback-prep",
        filename: "dopabrain-manager-1on1-feedback-prep-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#6366f1",
        accent2: "#14b8a6"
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
