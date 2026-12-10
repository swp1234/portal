/* Presentation & Public Speaking Nerves Reset Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Presentation & Public Speaking Nerves Reset Kit | DopaBrain",
    "metaDesc": "Heart racing or voice shaking before a presentation, team demo, or interview? Reframe 5 pre-stage adrenaline loops locally and lock in a steady 20-second opening line.",
    "kicker": "PERFORMANCE ANXIETY • EXCITEMENT REFRAME",
    "heroTitle": "Presentation & Public Speaking Nerves Reset Kit",
    "heroLead": "Heart racing or voice shaking before a presentation, team demo, or interview? Reframe 5 pre-stage adrenaline loops locally and lock in a steady 20-second opening line.",
    "chip1": "5 Stage Triggers",
    "chip2": "Excitement Reframe",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR PRE-SPEAKING NERVES (1 = STEADY, 5 = RACING)",
    "step1Title": "Which performance-anxiety signals show up most before you speak?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My calm, memorized first opening sentence (100% local):",
    "ctaBtn": "Build My Pre-Stage Calm Protocol",
    "resultBadge": "STEP 2 • YOUR 3-MINUTE BACKSTAGE RESET PROTOCOL",
    "noteTitle": "My Anchor Opening Line (Deliver 20% Slower)",
    "meterLabel": "Pre-Stage Composure Score",
    "scriptTitle": "Anxiety-to-Excitement Reframe Cue",
    "stepsTitle": "3 Science-Backed Moves 3 Minutes Before Speaking",
    "stickyTitle": "Want to check your overall nervous-system stress baseline?",
    "stickySub": "Take the free 60-second Stress Check next",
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
    "title": "발표 울렁증·면접 긴장 완화 & 오프닝 리셋 키트 | DopaBrain",
    "metaDesc": "발표·팀 데모·면접 직전 심장이 두근거리고 목소리가 떨릴까 봐 걱정되나요? 5가지 발표 긴장 신호를 흥분 에너지로 전환하고 안정적인 첫 20초 오프닝을 설계하세요.",
    "kicker": "발표 긴장·무대 공포 전환 · 자신감 리셋 키트",
    "heroTitle": "발표 울렁증·면접 긴장 완화 & 오프닝 리셋 키트",
    "heroLead": "발표·팀 데모·면접 직전 심장이 두근거리고 목소리가 떨릴까 봐 걱정되나요? 5가지 발표 긴장 신호를 흥분 에너지로 전환하고 안정적인 첫 20초 오프닝을 설계하세요.",
    "chip1": "5가지 발표 긴장",
    "chip2": "에너지 전환 루틴",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 발표·면접 직전 긴장 신호 점검 (1 = 차분함, 5 = 매우 떨림)",
    "step1Title": "발표나 면접을 앞두고 가장 크게 올라오는 긴장 신호는 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 어떤 상황에서도 천천히 내뱉을 나만의 첫 오프닝 문장 1줄 (100% 로컬):",
    "ctaBtn": "내 발표 직전 긴장 완화 플랜 보기",
    "resultBadge": "2단계 • 발표 3분 전 백스테이지 리셋 프로토콜",
    "noteTitle": "20% 천천히 말할 나의 첫 오프닝 문장",
    "meterLabel": "발표 평정심 지수",
    "scriptTitle": "불안을 에너지로 바꾸는 리프레임 문장",
    "stepsTitle": "발표 3분 전 목소리와 심박을 안정시키는 3단계",
    "stickyTitle": "평소 나의 스트레스 긴장도 기준선도 함께 확인해 볼까요?",
    "stickySub": "무료 60초 스트레스 체크로 전반적 긴장도 점검하기",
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
    "title": "公开演讲与面试怯场 3 分钟重置工具包 | DopaBrain",
    "heroTitle": "演讲紧张与面试怯场重置工具包",
    "heroLead": "上台汇报、项目 Demo 或面试前一刻心跳如鼓、怕突然脑子一片空白？本地梳理 5 大登台紧绷信号，3 分钟把焦虑转换成底气十足的开场状态。",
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
    "metaDesc": "汇报演示、团队分享或面试前心率狂飙、嗓音发紧发抖？在本地将 5 大上台肾上腺素焦虑重塑为兴奋动能，并定稳开场 20 秒首句。",
    "kicker": "临场表现焦虑 • 兴奋动能重塑",
    "chip1": "5 大登台信号",
    "chip2": "兴奋感重塑法",
    "step1Badge": "第 1 步 • 评估讲前紧张感（1 = 稳重，5 = 心跳飞快）",
    "step1Title": "在开口发言前，你身上最常出现哪几种临场怯场反应？",
    "step1Sub": "回答与发言台词 100% 仅保留在本地浏览器，绝不外泄。",
    "inputLabel": "选填：我背熟且准备降速说稳的那第一句开场白（100% 本地）：",
    "ctaBtn": "生成我的上台前镇定协议",
    "resultBadge": "第 2 步 • 你的登台前 3 分钟后台重置方案",
    "noteTitle": "准备放慢 20% 语速稳稳说出的开场首句",
    "meterLabel": "登台前镇定稳健度",
    "scriptTitle": "将焦虑转为兴奋热忱的自我暗示句",
    "stepsTitle": "开讲前 3 分钟迅速稳住声线与心跳的 3 步科学动作",
    "stickyTitle": "想顺便测一测自己日常神经系统的基础承压状态吗？",
    "stickySub": "打开免费 60 秒整体压力检测",
    "stickyBtn": "压力检测 →"
  },
  "ja": {
    "title": "人前スピーチ・面接緊張リセット＆冒頭20秒安定キット | DopaBrain",
    "heroTitle": "人前スピーチ＆面接緊張リセットキット",
    "heroLead": "発表や面接の直前、心臓が速くなり頭が真っ白になりそうですか？5つの本番緊張サインを整理し、3分で声と心を落ち着かせる冒頭ルールを整えましょう。",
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
    "metaDesc": "プレゼン・デモ・面接直前に心臓がバクバクして声が震えますか？5つの本番前アドレナリン反応を「ワクワク」へ書き換え、安定した最初の20秒を作ります。",
    "kicker": "本番プレッシャー対策 • 興奮リフレーミング",
    "chip1": "5つの舞台緊張",
    "chip2": "興奮エネルギー転換",
    "step1Badge": "STEP 1 • スピーチ前の緊張サインを評価（1 = 安定、5 = 急上昇）",
    "step1Title": "人前で話す直前、一番強く出やすい緊張反応はどれですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：どんな場面でも落ち着いて言い切れる「最初の一言」（100% ローカル）：",
    "ctaBtn": "本番3分前リセットプランを作成",
    "resultBadge": "STEP 2 • 舞台裏3分リラックス＆開始プロトコル",
    "noteTitle": "20%ゆっくり届ける最初のアンカー一文",
    "meterLabel": "本番前の落ち着き指数",
    "scriptTitle": "不安を「期待・ワクワク」へ変える一言",
    "stepsTitle": "開始3分前に声と心拍を安定させる科学的3ステップ",
    "stickyTitle": "日頃の神経系のストレス基準値もあわせて確認しますか？",
    "stickySub": "無料60秒のストレスチェックで全体状態を確認",
    "stickyBtn": "ストレスチェック →"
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
    "title": "Kit Contra Nervios al Hablar en Público y Exponer | DopaBrain",
    "heroTitle": "Kit para Calmar Nervios al Presentar y Hablar en Público",
    "heroLead": "¿Pulso rápido o voz tensa antes de exponer, hacer una demo o una entrevista? Reencuadra 5 señales previas de adrenalina en local y asegura tus primeros 20 segundos.",
    "metaDesc": "¿Corazón acelerado o voz temblorosa antes de una presentación o entrevista? Reencuadra 5 bucles de adrenalina en local y fija una apertura serena de 20s.",
    "kicker": "ANSIEDAD ESCÉNICA • REENCUADRE DE ENERGÍA",
    "chip1": "5 Señales Escénicas",
    "chip2": "Reencuadre Positivo",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TUS NERVIOS ANTES DE HABLAR (1 = FIRME, 5 = ACELERADO)",
    "step1Title": "¿Qué señales de nervios aparecen más antes de empezar a hablar?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de tu dispositivo.",
    "inputLabel": "Opcional: Mi primera frase de apertura memorizada con calma (100 % local):",
    "ctaBtn": "Crear mi Protocolo Previo al Escenario",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE 3 MINUTOS ANTES DE HABLAR",
    "noteTitle": "Mi Frase Ancla de Inicio (Dila 20 % Más Lento)",
    "meterLabel": "Compostura Previa a la Charla",
    "scriptTitle": "Señal de Reencuadre: De Ansiedad a Entusiasmo",
    "stepsTitle": "3 Pasos con Base Científica 3 Minutos Antes de Hablar",
    "stickyTitle": "¿Quieres revisar tu nivel general de estrés corporal?",
    "stickySub": "Haz después el Test gratuito de Estrés (60 segundos)",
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
    "title": "Kit para Nervosismo ao Falar em Público e Apresentar | DopaBrain",
    "heroTitle": "Kit de Calma para Falar em Público e Apresentações",
    "heroLead": "Coração disparado ou voz presa antes de apresentar um projeto ou entrevista? Reenquadre 5 sinais prévios localmente e estabilize os primeiros 20 segundos.",
    "metaDesc": "Coração acelerado ou voz tremendo antes de uma apresentação ou entrevista? Reenquadre 5 ciclos de adrenalina localmente e trave uma abertura calma de 20 segundos.",
    "kicker": "ANSIEDADE DE DESEMPENHO • REENQUADRE DE ENERGIA",
    "chip1": "5 Gatilhos de Palco",
    "chip2": "Reenquadre Positivo",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SEU NERVOSISMO PRÉ-FALA (1 = FIRME, 5 = ACELERADO)",
    "step1Title": "Quais sinais de ansiedade mais aparecem antes de começar a falar?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Minha primeira frase de abertura tranquila memorizada (100 % local):",
    "ctaBtn": "Montar Protocolo Pré-Apresentação",
    "resultBadge": "PASSO 2 • SEU RESET DE BASTIDORES EM 3 MINUTOS",
    "noteTitle": "Minha Frase-Âncora Inicial (Fale 20 % Mais Devagar)",
    "meterLabel": "Índice de Compostura Antes de Falar",
    "scriptTitle": "Virada de Ansiedade para Entusiasmo",
    "stepsTitle": "3 Ações Baseadas em Ciência 3 Minutos Antes de Falar",
    "stickyTitle": "Quer checar o nível geral de estresse no seu sistema nervoso?",
    "stickySub": "Faça grátis o Check-up de Estresse em 60 segundos",
    "stickyBtn": "Check Estresse →"
  },
  "de": {
    "title": "Lampenfieber- & Präsentations-Reset-Kit | DopaBrain",
    "heroTitle": "Lampenfieber- & Präsentations-Reset-Kit",
    "heroLead": "Herzklopfen oder wackelige Stimme kurz vor dem Vortrag oder Gespräch? Prüfe 5 Lampenfieber-Signale lokal und verankere einen ruhigen 20-Sekunden-Einstiegssatz.",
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
    "metaDesc": "Herzrasen oder zitternde Stimme vor Präsentation, Team-Demo oder Interview? Wandle 5 Adrenalin-Schleifen lokal um und sichere einen ruhigen 20-Sekunden-Einstieg.",
    "kicker": "AUFTRITTSANGST • BEGEISTERUNGS-REFRAME",
    "chip1": "5 Bühnen-Trigger",
    "chip2": "Energiewandel-Trick",
    "step1Badge": "SCHRITT 1 • VOR-AUFTRITTS-NERVOSITÄT PRÜFEN (1 = RUHIG, 5 = RASEND)",
    "step1Title": "Welche Signale von Auftrittsstress zeigen sich kurz vor dem Sprechen am stärksten?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein ruhiger, sicher beherrschter erster Eröffnungssatz (100 % lokal):",
    "ctaBtn": "Mein Backstage-Ruheprotokoll bauen",
    "resultBadge": "SCHRITT 2 • DEIN 3-MINUTEN-BACKSTAGE-RESET",
    "noteTitle": "Mein Anker-Eröffnungssatz (20 % langsamer sprechen)",
    "meterLabel": "Präsenz & Ruhe vor dem Start",
    "scriptTitle": "Vom Lampenfieber zur Vorfreude – innerer Satz",
    "stepsTitle": "3 erprobte Handgriffe 3 Minuten vor dem Sprechen",
    "stickyTitle": "Auch dein allgemeines Stresslevel des Nervensystems prüfen?",
    "stickySub": "Mache jetzt den kostenlosen 60-Sekunden-Stresscheck",
    "stickyBtn": "Stresscheck →"
  },
  "fr": {
    "title": "Kit Reset Trac & Prise de Parole en Public | DopaBrain",
    "heroTitle": "Kit Calme Prise de Parole & Présentation",
    "heroLead": "Cœur qui s’emballe ou peur du trou noir avant un oral ou entretien ? Recadrez 5 signaux de trac en local et sécurisez calmement vos 20 premières secondes.",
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
    "metaDesc": "Cœur qui bat fort ou voix tremblante avant une présentation, démo ou entretien ? Transformez 5 signaux d’adrénaline en local et posez des 20 premières secondes solides.",
    "kicker": "TRAC DE PERFORMANCE • RECADRAGE ÉLAN",
    "chip1": "5 signaux de trac",
    "chip2": "Recadrage en élan",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LE TRAC AVANT PAROLE (1 = POSÉ, 5 = EMBALLÉ)",
    "step1Title": "Quels signes de nervosité surgissent le plus juste avant de parler ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Ma toute première phrase d’ouverture apprise par cœur (100 % local) :",
    "ctaBtn": "Créer mon protocole calme pré-scène",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE COULISSES DE 3 MINUTES",
    "noteTitle": "Ma phrase d’ouverture (à dire 20 % plus lentement)",
    "meterLabel": "Indice de sang-froid avant scène",
    "scriptTitle": "Formule pour transformer l’anxiété en enthousiasme",
    "stepsTitle": "3 gestes scientifiques 3 minutes avant de prendre la parole",
    "stickyTitle": "Mesurer aussi votre niveau de stress nerveux général ?",
    "stickySub": "Passez gratuitement le Test de Stress en 60 s",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "title": "Снятие волнения перед выступлением | DopaBrain",
    "heroTitle": "Снятие волнения перед выступлением",
    "heroLead": "Переведите 5 сигналов сценического стресса в спокойную энергию и закрепите старт.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "पब्लिक स्पीकिंग व प्रेजेंटेशन काम किट | DopaBrain",
    "heroTitle": "पब्लिक स्पीकिंग व प्रेजेंटेशन काम किट",
    "heroLead": "मंच के 5 घबराहट संकेतों को सकारात्मक ऊर्जा में बदलें और शुरुआती 20 सेकंड स्थिर करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Reset Gugup Presentasi & Public Speaking | DopaBrain",
    "heroTitle": "Kit Reset Gugup Presentasi & Public Speaking",
    "heroLead": "Ubah 5 pemicu gugup panggung menjadi energi tenang dan kunci kalimat pembuka Anda.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Topluluk Önünde Konuşma Sakinlik Kiti | DopaBrain",
    "heroTitle": "Topluluk Önünde Konuşma Sakinlik Kiti",
    "heroLead": "5 sahne gerginliği işaretini sakin enerjiye çevirin ve ilk 20 saniyenizi sabitleyin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "spotlight_effect",
    "en": "Spotlight Illusion — Feeling every tiny pause or blush looks 10x bigger to the room",
    "ko": "조명 효과 착각 — 작은 말더듬이나 표정 변화가 청중에게 10배 크게 보일 거라 느낌",
    "zh": "聚光灯幻觉 — 总觉得自己一丝小卡壳或脸红在全场看来被放大了十倍",
    "ja": "スポットライト効果の錯覚 — 小さな噛みや赤面が聴衆に10倍大きく見えている気がする",
    "de": "Spotlight-Illusion — Das Gefühl, jedes Zögern oder Erröten wirke im Raum 10-mal größer",
    "fr": "Illusion du projecteur — Croire que la moindre hésitation paraît 10x énorme à la salle",
    "es": "Ilusión del foco — Sentir que cualquier pausa breve o rubor se nota 10 veces más en la sala",
    "pt": "Ilusão do holofote — Sentir que qualquer pausa ou rubor parece 10 vezes maior para a plateia"
  },
  {
    "id": "voice_adrenaline",
    "en": "Adrenaline Voice Tightness — Fast shallow breathing making your throat feel tight or shaky",
    "ko": "목소리 떨림·숨 가쁨 — 얕고 빠른 호흡으로 목이 잠기고 말 속도가 빨라짐",
    "zh": "肾上腺素锁喉 — 呼吸浅快导致喉咙发紧、尾音打颤、越讲语速越飙升",
    "ja": "アドレナリンによる声の震え — 浅く速い呼吸で喉が詰まり早口になってしまう",
    "de": "Adrenalin-Enge in der Stimme — Flacher Atem schnürt Hals zu oder lässt Stimme zittern",
    "fr": "Voix serrée par l’adrénaline — Respiration courte rendant la gorge nouée ou tremblante",
    "es": "Voz tensa por adrenalina — Respiración rápida que aprieta la garganta o tiembla al inicio",
    "pt": "Voz tensa por adrenalina — Respiração curta que aperta a garganta ou faz a voz oscilar"
  },
  {
    "id": "blank_mind_fear",
    "en": "Fear of Going Blank — Worrying you will forget your exact memorized script mid-slide",
    "ko": "머릿속 백지 공포 — 외워둔 대본을 중간에 까먹고 멈출까 봐 초조함",
    "zh": "突发忘词断片恐慌 — 担心讲到半途突然彻底忘记背好的逐字稿",
    "ja": "頭が真っ白になる恐怖 — 覚えた台本をプレゼン途中でド忘れして止まる心配",
    "de": "Blackout-Angst — Sorge, mitten auf der Folie den auswendigen Text komplett zu verlieren",
    "fr": "Peur du trou noir — Craindre d’oublier subitement le script appris au milieu du discours",
    "es": "Miedo a quedarse en blanco — Temer olvidar el texto exacto a mitad de la diapositiva",
    "pt": "Medo de dar branco — Temer esquecer o roteiro exato no meio do slide"
  },
  {
    "id": "hostile_room",
    "en": "Mind-Reading Judgment — Assuming neutral or tired audience faces mean disapproval",
    "ko": "청중 표정 확대 해석 — 무표정하거나 피곤한 얼굴을 부정적 평가로 오해함",
    "zh": "替台下眼神脑补差评 — 把台下疲惫或面无表情的面孔自动脑补成不认可或挑刺",
    "ja": "聴衆の表情のネガティブ深読み — 無表情や疲れた顔を「不満・ダメ出し」と受け取る",
    "de": "Abwertung reinlesen — Neutrale oder müde Gesichter im Publikum als Ablehnung deuten",
    "fr": "Procès d’intention — Interpréter les visages neutres ou fatigués comme une critique",
    "es": "Leer caras neutras como juicio — Interpretar rostros serios o cansados como desaprobación",
    "pt": "Ler rostos neutros como crítica — Presumir que expressões cansadas ou sérias são reprovação"
  },
  {
    "id": "perfection_delivery",
    "en": "Flawless Performance Pressure — Believing one stumble ruins the entire message",
    "ko": "무결점 발표 압박 — 한 번이라도 버벅이면 전체 발표가 망한다는 생각",
    "zh": "零瑕疵表现执念 — 认为只要打一个磕巴整场分享就彻底毁掉了",
    "ja": "ノーミス完璧プレッシャー — 一度でも噛んだら発表全体が台無しになると信じ込む",
    "de": "Perfekte-Show-Zwang — Überzeugung, ein einziger Versprecher ruiniere die ganze Rede",
    "fr": "Pression du sans-faute — Croire qu’un seul bafouillage gâche tout le message",
    "es": "Presión de perfección — Creer que un tropiezo arruina todo el mensaje",
    "pt": "Pressão por fala impecável — Achar que um pequeno tropeço estraga toda a apresentação"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Adrenaline Surge — Reframe to Excitement & Slow Your First 20 Seconds",
      "D": "Harvard Business School researcher Alison Wood Brooks found that telling yourself \"I am excited\" outperforms \"I need to calm down\" because both anxiety and excitement are high-arousal states—only the label flips from threat to opportunity.",
      "S": "\"My racing heart is just extra oxygen fueling my voice. I am excited to help this room with one clear idea.\"",
      "L": [
        "Do 3 physiological sighs (two short inhales through the nose, one long slow exhale through the mouth) to drop throat tightness.",
        "Deliver your very first opening sentence 20% slower than normal, then pause 2 full seconds to breathe.",
        "Shift focus outward: look for 1 friendly face and speak as if helping a single colleague."
      ]
    },
    "ko": {
      "T": "아드레날린 급상승 — \"흥분 에너지\"로 재해석하고 첫 20초만 천천히 시작하세요",
      "D": "하버드 경영대학원 연구에 따르면 긴장할 때 \"진정해\"라고 억누르는 것보다 \"나는 기대되고 에너지가 넘친다\"로 재명명할 때 발표 성과와 목소리 안정감이 훨씬 높아집니다.",
      "S": "\"두근거리는 심장은 내 목소리에 에너지를 실어주는 연료야. 완벽한 연기가 아니라 청중에게 도움이 되는 핵심 1가지를 전하러 가는 거야.\"",
      "L": [
        "생리적 한숨 3회(코로 짧게 2번 들이마시고 입으로 길게 내쉬기)로 목과 횡격막 긴장을 즉시 푸세요.",
        "첫 오프닝 문장은 평소보다 20% 천천히 말하고, 문장 끝에서 2초간 넉넉히 숨을 고르세요.",
        "시선을 내 안의 떨림이 아닌 청중 중 가장 편안한 얼굴 1명에게 맞추고 대화하듯 말하세요."
      ]
    },
    "zh": {
      "T": "肾上腺素狂飙 — 重塑为“上场兴奋感”，刻意压慢开场头 20 秒",
      "D": "哈佛商学院 Alison Wood Brooks 教授研究发现：临场告诉自己“我很兴奋很期待”，比硬憋“冷静冷静”表现好得多——因为焦虑和兴奋生理唤醒几乎同源，改换认知标签就能把威胁模式瞬间翻成进攻动能。",
      "S": "“心率加快是在往我嗓音里充氧输油。我不是去演完美木偶，我是怀着热忱来送给听众一个帮得上忙的清晰观点。”",
      "L": [
        "上台前连做 3 次“生理性叹息”（鼻子连吸两短口气，再用嘴巴缓慢长长吐出），迅速解开咽喉紧缩。",
        "开头第一句特意用比平时慢 20% 的稳健语速说完，句尾干脆停足 2 秒换口气。",
        "把注意力往外推：全场先锁定 1 张友善的面孔，只当作在耐心帮一位同行朋友讲清楚。"
      ]
    },
    "ja": {
      "T": "アドレナリン急上昇 — 「ワクワク興奮」に言い換え最初の20秒だけゆっくり話そう",
      "D": "ハーバード・ビジネススクールのA.ブルックス博士の研究では、「落ち着け」と抑えるより「ワクワクしてきた！」と言い換える方が声の安定と評価が大きく伸びることが示されています。",
      "S": "「速い鼓動は声に力を送る酸素燃料。完璧な演技ではなく、聴き手の役に立つ1つの視点を届けるため興奮しているだけ。」",
      "L": [
        "出番前に生理的ため息を3回（鼻から2回短く吸い、口から長くゆっくり吐く）行い喉の詰まりを取る。",
        "最初の一文だけは普段より20%ゆっくり話し、言い終えたら丸2秒とって息を整える。",
        "意識を内側ではなく外へ向け、会場内で一番優しそうな顔1人に向けて話しかけるつもりで始める。"
      ]
    },
    "de": {
      "T": "Hoher Adrenalinstoß — Auf „Vorfreude“ umschalten & die ersten 20 Sekunden dehnen",
      "D": "Harvard-Forscherin Alison Wood Brooks zeigte: „Ich bin gespannt/aufgeregt“ schlägt „Beruhige dich“ deutlich, weil Angst und Vorfreude dieselbe Körperenergie teilen – nur das Etikett ändert die Leistung.",
      "S": "„Mein schneller Puls liefert nur extra Sauerstoff für meine Stimme. Ich freue mich, diesem Raum einen klaren Gedanken mitzugeben.“",
      "L": [
        "Mache vorab 3 physiologische Seufzer (zweimal kurz durch die Nase ein, einmal lang aus), um den Hals zu lösen.",
        "Sprich deinen allerersten Satz 20 % langsamer als üblich, dann 2 volle Sekunden ruhig durchatmen.",
        "Schau ein einziges freundliches Gesicht an und erkläre es wie für eine nette Kollegin."
      ]
    },
    "fr": {
      "T": "Pic d’adrénaline — Recadrez en enthousiasme & ralentissez les 20 premières secondes",
      "D": "Alison Wood Brooks (Harvard) a montré que se dire « je suis excité(e) / enthousiaste » bat « calme-toi », car trac et enthousiasme partagent la même énergie corporelle.",
      "S": "« Mon cœur qui bat vite envoie simplement du carburant à ma voix. Je suis ravi(e) d’apporter une idée utile à la salle. »",
      "L": [
        "Faites 3 soupirs physiologiques (deux courtes inspires nasales, une longue expire buccale) pour dénouer la gorge.",
        "Prononcez votre toute première phrase 20 % plus lentement, puis faites une vraie pause de 2 secondes.",
        "Ancrez votre regard sur un visage bienveillant et parlez comme à un(e) collègue."
      ]
    },
    "es": {
      "T": "Adrenalina alta — Reencuadra como entusiasmo y desacelera los primeros 20s",
      "D": "Alison Wood Brooks (Harvard) halló que decirte «estoy entusiasmado» rinde mejor que «tengo que calmarme», porque ambos estados comparten activación y solo cambia amenaza por oportunidad.",
      "S": "«Este pulso rápido es oxígeno extra para mi voz. Estoy entusiasmado por ayudar a esta sala con una idea clara.»",
      "L": [
        "Haz 3 suspiros fisiológicos (dos inhalaciones cortas por nariz, una exhalación larga por boca) para soltar la garganta.",
        "Di tu primera frase un 20 % más lento de lo normal y haz una pausa limpia de 2 segundos para respirar.",
        "Busca un rostro amable en el público y habla como si ayudaras a un solo colega."
      ]
    },
    "pt": {
      "T": "Pico de adrenalina — Reenquadre como entusiasmo e desacelere os primeiros 20s",
      "D": "Alison Wood Brooks (Harvard) demonstrou que dizer «estou empolgado» supera «preciso me acalmar» porque ambas as emoções têm alta energia — só muda a leitura de ameaça para oportunidade.",
      "S": "«Meu coração batendo forte é oxigênio extra para minha voz. Estou animado para ajudar este grupo com uma ideia clara.»",
      "L": [
        "Faça 3 suspiros fisiológicos (duas puxadas curtas pelo nariz e uma expiração longa pela boca) para soltar a garganta.",
        "Entregue a primeira frase 20 % mais devagar que o normal e faça uma pausa de 2 segundos para respirar.",
        "Olhe para 1 rosto simpático na sala e fale como se ajudasse um colega próximo."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Normal Pre-Stage Butterflies — Anchor Your Opening & Key 3 Bullets",
      "D": "Moderate butterflies sharpen alertness and warmth. Anchoring your opening line and 3 simple signposts prevents blank-mind panic completely.",
      "S": "\"I don’t need a memorized script—I just guide the room through 3 clear takeaways.\"",
      "L": [
        "Hum gently for 15 seconds backstage to warm up your vocal cords.",
        "Plant both feet firmly on the floor and relax your shoulders before your cue.",
        "Keep a 3-word cue card visible so your brain knows you cannot get lost."
      ]
    },
    "ko": {
      "T": "자연스러운 발표 전 설렘 — 첫 문장과 핵심 3포인트만 앵커로 잡으세요",
      "D": "적당한 긴장은 목소리에 생동감을 더해 줍니다. 첫 문장과 핵심 키워드 3개만 손에 쥐고 있으면 머릿속이 하얘질 걱정이 사라집니다.",
      "S": "\"토씨 하나 안 틀리고 외울 필요 없어. 핵심 포인트 3가지만 친절하게 안내하면 충분해.\"",
      "L": [
        "발표 전 15초간 낮게 허밍해 성대와 목소리 울림을 부드럽게 열어 두세요.",
        "두 발을 바닥에 단단히 붙이고 어깨 힘을 툭 뺀 상태에서 시작하세요.",
        "핵심 단어 3개만 적은 메모를 시야에 두어 안전망을 확보하세요."
      ]
    },
    "zh": {
      "T": "正常的讲前小鹿乱撞 — 锁死首句加 3 个路标关键词",
      "D": "适度肾上腺素其实会让声音更生动有温度。只要握稳第一句开场白和三个简单核心路标，绝不会遇到脑子突然一片空白的危机。",
      "S": "“我不必一字不差背完全文——只要带大家清晰走完 3 个核心亮点就够了。”",
      "L": [
        "候场时用很轻的声音持续哼唱 15 秒，给声带温柔开嗓热身。",
        "站上台时双脚踏实踩稳地面，开口前先主动松下双肩。",
        "手里或讲台上放一张只写 3 个提示词的小卡当作心理安全网。"
      ]
    },
    "ja": {
      "T": "程よい本番前の高揚 — 最初の一文と3つの柱キーワードだけ握ろう",
      "D": "適度な緊張は声に張りと温かみを生みます。冒頭フレーズと3つの合図さえ握っていれば頭が真っ白になる恐れは消えます。",
      "S": "「一字一句暗記しなくていい。分かりやすい3つのポイントを丁寧に案内するだけで十分。」",
      "L": [
        "待機中に15秒ほど小さくハミングし、声帯と声の響きを優しく温めておく。",
        "両足を床にしっかり着け、肩の力をすとんと落としてから合図を待つ。",
        "キーワード3語だけ書いた小さなメモを見える所に置き安心感を作る。"
      ]
    },
    "de": {
      "T": "Normales Lampenfieber — Einstiegssatz & 3 klare Wegweiser festnageln",
      "D": "Moderates Adrenalin macht die Stimme lebendig und warm. Mit festem Einstieg und 3 schlichten Kernpunkten ist jeder Blackout vom Tisch.",
      "S": "„Ich brauche kein Wort-für-Wort-Skript – ich führe die Runde schlicht durch 3 klare Punkte.“",
      "L": [
        "Summe hinter der Bühne 15 Sekunden leise zum Aufwärmen der Stimmbänder.",
        "Stelle beide Füße fest auf den Boden und lasse die Schultern vor dem Start sinken.",
        "Halte eine kleine Karte mit nur 3 Stichwörtern als sichtbares Sicherheitsnetz bereit."
      ]
    },
    "fr": {
      "T": "Trac modéré utile — Ancrez votre première phrase et 3 repères clés",
      "D": "Un léger trac donne présence et chaleur à la voix. Tenir votre phrase d’attaque et 3 grands jalons élimine d’emblée le risque de page blanche.",
      "S": "« Pas besoin de réciter par cœur — je guide simplement la salle à travers 3 points limpides. »",
      "L": [
        "Fredonnez doucement 15 secondes avant d’entrer pour chauffer vos cordes vocales.",
        "Posez bien les deux pieds au sol et relâchez les épaules avant votre tour.",
        "Gardez sous les yeux une carte avec seulement 3 mots-clés comme filet de sûreté."
      ]
    },
    "es": {
      "T": "Mariposas habituales — Ancla tu apertura y solo 3 puntos clave",
      "D": "Una activación moderada da brillo y enfoque. Anclar la frase inicial y 3 ideas guía evita quedarse en blanco.",
      "S": "«No necesito un libreto memorizado — solo guío al grupo por 3 puntos claros.»",
      "L": [
        "Tararea suave 15 segundos antes de salir para calentar las cuerdas vocales.",
        "Apoya ambos pies firmes en el suelo y suelta los hombros antes de tu turno.",
        "Lleva una tarjeta con solo 3 palabras clave para saber que no te perderás."
      ]
    },
    "pt": {
      "T": "Frio na barriga normal — Ancore sua abertura e 3 tópicos-chave",
      "D": "Adrenalina moderada traz vivacidade e atenção. Ter a frase inicial e 3 marcos visuais impede qualquer branco.",
      "S": "«Não preciso decorar cada palavra — só vou guiar a sala por 3 pontos claros.»",
      "L": [
        "Faça um murmúrio suave («hmm») por 15 segundos nos bastidores para aquecer a voz.",
        "Plante os dois pés firmes no chão e solte os ombros antes de começar.",
        "Tenha 3 palavras-chave visíveis para garantir que nunca perderá o fio."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Grounded Speaker Presence — Focus on Value & Natural Pacing",
      "D": "Your composure is strong. Use intentional pauses after key points so listeners absorb your message effortlessly.",
      "S": "\"A calm 2-second pause sounds confident, never awkward.\"",
      "L": [
        "Sip room-temperature water 2 minutes before starting.",
        "Pause briefly after your headline takeaway so the room can digest it.",
        "End with one crisp closing line instead of trailing off."
      ]
    },
    "ko": {
      "T": "안정된 발표자 중심 — 내용의 가치와 자연스러운 호흡에 집중하세요",
      "D": "발표 평정심이 아주 단단합니다. 핵심 문장 뒤에 1~2초 여유 있는 쉼표를 넣으면 전달력이 한층 더 깊어집니다.",
      "S": "\"핵심 뒤에 2초 멈추는 여유는 어색함이 아니라 자신감으로 들린다.\"",
      "L": [
        "시작 2분 전 미지근한 물 한 모금으로 목을 가볍게 적시세요.",
        "가장 중요한 결론을 말한 뒤 2초 멈춰 청중이 소화할 틈을 주세요.",
        "끝맺음을 흐리지 말고 미리 정한 깔끔한 마무리 한 문장으로 닫으세요."
      ]
    },
    "zh": {
      "T": "稳重自如的讲者气场 — 专注交付价值与从容节奏留白",
      "D": "你的现场定力非常出色。试着在重点金句讲完后刻意停顿留白，听众会吸收得更深更顺。",
      "S": "“讲完重点沉稳停顿 2 秒听起来尽显底气，绝不会冷场尴尬。”",
      "L": [
        "开讲前 2 分钟抿一口常温温水润润喉。",
        "抛完最重要的核心结论后停顿两秒，给全场一个消化点头的空档。",
        "结尾用一句早已备好的干脆收官金句利落收尾，不虎头蛇尾越讲越小声。"
      ]
    },
    "ja": {
      "T": "落ち着いた話し手の存在感 — 内容の価値と自然な間（ま）を味わおう",
      "D": "本番での落ち着きがしっかり備わっています。大切な結論のあとに1〜2秒の余白を置くと、聴き手の理解と説得力が一段と深まります。",
      "S": "「要点のあとに2秒置ける静かな間は、気まずさではなく揺るぎない自信に聞こえる。」",
      "L": [
        "開始2分前に常温の水を一口飲んで喉を潤しておく。",
        "一番伝えたい結論を言ったあと2秒間を置き、会場が受け止める時間を作る。",
        "語尾を曖昧に流さず、あらかじめ決めた簡潔な締めの一言でピタッと終える。"
      ]
    },
    "de": {
      "T": "Souveräne Bühnenpräsenz — Auf Nutzen & ruhiges Sprechtempo setzen",
      "D": "Deine Ausstrahlung ist ruhig und gefestigt. Bewusste kurze Pausen nach Kernaussagen lassen Zuhörende mühelos folgen.",
      "S": "„Eine ruhige 2-Sekunden-Pause wirkt souverän und stark, niemals unangenehm.“",
      "L": [
        "Trinke 2 Minuten vor Beginn einen kleinen Schluck zimmerwarmes Wasser.",
        "Pausiere nach deinem wichtigsten Fazit kurz, damit der Gedanke wirken kann.",
        "Schließe mit einem klaren Schlusssatz statt leise auszulaufen."
      ]
    },
    "fr": {
      "T": "Présence d’orateur ancrée — Misez sur la valeur et les silences posés",
      "D": "Votre assurance est déjà très solide. Glisser de vraies respirations après vos points clés aide votre auditoire à tout retenir sans effort.",
      "S": "« Un silence calme de 2 secondes sonne toujours sûr de soi, jamais gênant. »",
      "L": [
        "Buvez une petite gorgée d’eau tempérée 2 minutes avant de parler.",
        "Faites une pause nette après votre idée phare pour la laisser infuser.",
        "Terminez sur une phrase finale affirmée plutôt que de laisser la voix s’éteindre."
      ]
    },
    "es": {
      "T": "Presencia firme de orador — Enfócate en el aporte y las pausas",
      "D": "Tu compostura es sólida. Usa pausas breves tras cada idea clave para que el público la asimile sin esfuerzo.",
      "S": "«Una pausa serena de 2 segundos suena segura, nunca incómoda.»",
      "L": [
        "Bebe agua a temperatura ambiente 2 minutos antes de empezar.",
        "Haz una breve pausa tras tu mensaje principal para que resuene.",
        "Cierra con una frase nítida en lugar de apagar la voz al final."
      ]
    },
    "pt": {
      "T": "Presença firme — Foque no valor da mensagem e em pausas naturais",
      "D": "Sua compostura está sólida. Use pausas intencionais após ideias centrais para o público absorver sem esforço.",
      "S": "«Uma pausa calma de 2 segundos transmite confiança, nunca insegurança.»",
      "L": [
        "Tome um gole de água em temperatura ambiente 2 minutos antes de começar.",
        "Faça uma pausa curta logo após a conclusão principal para dar peso.",
        "Termine com uma frase firme de encerramento sem deixar o final cair no vazio."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_public_speaking_reframe_v1";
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
      window.gtag('event', "public_speaking_reframe_complete", {
        tool_slug: "public-speaking-nerves-reframer",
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
      var shareUrl = "https://dopabrain.com/portal/tools/public-speaking-nerves-reframer.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "public-speaking-nerves-reframer",
        filename: "dopabrain-public-speaking-nerves-reframer-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#ef4444",
        accent2: "#f59e0b"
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
