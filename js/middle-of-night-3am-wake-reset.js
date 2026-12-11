/* 3 AM Middle-of-Night Wakeup & Clock-Watching Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "3 AM Middle-of-Night Wakeup & Clock-Watching Reset | DopaBrain",
    "metaDesc": "Wide awake at 3:14 AM calculating how many hours remain before your alarm? Audit 5 nighttime wakefulness traps locally and build a calm CBT-I 3 AM return-to-sleep protocol.",
    "kicker": "CBT-I SLEEP SCIENCE • 3 AM MIDDLE-OF-NIGHT WAKEUP RESET",
    "heroTitle": "3 AM Middle-of-Night Wakeup & Clock-Watching Reset",
    "heroLead": "Wide awake at 3:14 AM calculating how many hours remain before your alarm? Audit 5 nighttime wakefulness traps locally and build a calm CBT-I 3 AM return-to-sleep protocol.",
    "chip1": "5 Wake Traps",
    "chip2": "CBT-I 3 AM Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR 3 AM WAKEUP HABITS (1 = RARE, 5 = EVERY NIGHT)",
    "step1Title": "What turns a brief normal wakeup into an hour of wide-awake frustration?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My boring, screen-free 3 AM reset anchor (book, audio, or cognitive shuffle — 100% local):",
    "ctaBtn": "Build My Calm 3 AM Return-to-Sleep Plan",
    "resultBadge": "STEP 2 • YOUR CBT-I 3 AM WAKEUP PROTOCOL",
    "noteTitle": "My Screen-Free 3 AM Plan",
    "meterLabel": "Nighttime Sleep Ease",
    "scriptTitle": "3 AM Calm Reassurance Cue",
    "stepsTitle": "3 CBT-I Moves That Take the Pressure Off 3 AM Wakeups",
    "stickyTitle": "Want steady low-volume rain or brown noise to mask 3 AM silence?",
    "stickySub": "Open the free Rain & Brown Noise Mixer",
    "stickyBtn": "Sleep Sounds →",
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
    "title": "새벽 3시 중도 각성 & 시계 계산 불안 진정 프로토콜 | DopaBrain",
    "metaDesc": "새벽 3시 14분에 눈이 번쩍 떠져 알람까지 남은 시간을 계산하며 괴로워하고 있나요? 5가지 야간 각성 악순환을 점검하고 CBT-I 기반 새벽 재입면 프로토콜을 준비하세요.",
    "kicker": "수면 인지행동 · 새벽 3시 중도 각성·시계 확인 멈춤 프로토콜",
    "heroTitle": "새벽 3시 중도 각성 & 시계 계산 불안 진정 프로토콜",
    "heroLead": "새벽 3시 14분에 눈이 번쩍 떠져 알람까지 남은 시간을 계산하며 괴로워하고 있나요? 5가지 야간 각성 악순환을 점검하고 CBT-I 기반 새벽 재입면 프로토콜을 준비하세요.",
    "chip1": "5가지 새벽 함정",
    "chip2": "CBT-I 재입면 플랜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 새벽에 깼을 때의 습관 점검 (1 = 드묾, 5 = 자주 반복)",
    "step1Title": "잠깐 깬 상태를 1시간 넘게 말똥말똥한 각성으로 키워 버리는 행동은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 새벽에 깼을 때 폰 대신 쓸 지루한 저자극 수단 1가지 (100% 로컬):",
    "ctaBtn": "내 새벽 3시 재입면 프로토콜 보기",
    "resultBadge": "2단계 • CBT-I 새벽 3시 각성 진정 프로토콜",
    "noteTitle": "스마트폰 없는 새벽 3시 대처법",
    "meterLabel": "야간 재입면 평온도",
    "scriptTitle": "새벽 3시 나에게 건네는 안심 1줄",
    "stepsTitle": "새벽 각성 압박을 풀고 다시 잠들게 돕는 3단계",
    "stickyTitle": "새벽 적막과 잡생각을 부드럽게 덮어 줄 잔잔한 빗소리를 준비해 둘까요?",
    "stickySub": "무료 빗소리·브라운 노이즈 수면 믹서 열기",
    "stickyBtn": "수면 사운드 →",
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
    "title": "凌晨3点夜醒与看表计算焦虑重置方案 | DopaBrain",
    "heroTitle": "凌晨3点夜醒与看表焦虑平静重置",
    "heroLead": "半夜三点骤醒，一看表“离起床只剩三小时了！”越算越心惊睡不着？本地排查 5 大夜醒放大陷阱，用 CBT-I 法则与 2 分钟认知洗牌轻松回睡。",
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
    "metaDesc": "半夜3点14分彻底清醒盯着闹钟计算“还能睡几小时”？本地自查 5 类夜醒焦虑恶性循环，跑一套温和的 CBT-I 回睡认知洗牌协议。",
    "kicker": "CBT-I 睡眠科学 • 凌晨3点夜醒平静重置",
    "chip1": "5 大夜醒陷阱",
    "chip2": "CBT-I 回睡协议",
    "step1Badge": "第 1 步 • 检查 3 点夜醒习惯（1 = 少见，5 = 每晚如此）",
    "step1Title": "是什么把本来正常的一瞬间转醒，拉长成一小时的干瞪眼煎熬？",
    "step1Sub": "所有输入100%仅保存在本地浏览器，绝不外泄个人作息信息。",
    "inputLabel": "选填：凌晨3点醒来不用手机的平淡助眠锚点（纸质书、听雨或认知洗牌 — 100% 本地）：",
    "ctaBtn": "生成我的凌晨3点平静回睡计划",
    "resultBadge": "第 2 步 • 你的 CBT-I 凌晨3点夜醒重置协议",
    "noteTitle": "我的无屏幕凌晨3点预案",
    "meterLabel": "夜间再入睡从容度",
    "scriptTitle": "凌晨3点安慰自己放松卸力的句子",
    "stepsTitle": "替半夜醒来撤掉压迫感的 3 个 CBT-I 核心动作",
    "stickyTitle": "需要平稳低音量的雨声或棕色噪音掩盖深夜寂静吗？",
    "stickySub": "打开免费雨声与棕色白噪音混音器",
    "stickyBtn": "助眠声景 →"
  },
  "ja": {
    "title": "午前3時の中途覚醒＆時計確認不安リセット | DopaBrain",
    "heroTitle": "午前3時の中途覚醒・時計確認リセット",
    "heroLead": "深夜3時に目が覚めてスマホの時計を見たら余計眠れなくなりましたか？5つの夜間悪循環を整理し、CBT-Iルールと2分の認知シャッフルで力を抜きましょう。",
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
    "metaDesc": "深夜3時14分に目が覚めてアラームまであと何時間か計算してしまいますか？5つの夜中覚醒ループを点検し、CBT-Iベースの穏やかな再入眠プランを作ります。",
    "kicker": "CBT-I 睡眠科学 • 午前3時中途覚醒リセット",
    "chip1": "5つの覚醒罠",
    "chip2": "CBT-I 再入眠手順",
    "step1Badge": "STEP 1 • 午前3時覚醒時の習慣をチェック（1 = 稀、5 = 毎晩）",
    "step1Title": "自然な短い目覚めを1時間のつらい覚醒へ変えている行動は何ですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：深夜3時にスマホを見ないための地味な工夫（本・雨音・認知シャッフル — 100% ローカル）：",
    "ctaBtn": "午前3時の穏やかな再入眠プランを作成",
    "resultBadge": "STEP 2 • CBT-I 午前3時覚醒プロトコル",
    "noteTitle": "スマホなしの午前3時対策",
    "meterLabel": "夜間の再入眠リラックス度",
    "scriptTitle": "午前3時の自分へ届ける安心の一言",
    "stepsTitle": "深夜目覚めのプレッシャーを外す CBT-I 3ステップ",
    "stickyTitle": "深夜の静けさや雑念をそっと包む小さな雨音やブラウンノイズを使いますか？",
    "stickySub": "無料の雨音＆ブラウンノイズ・ミキサーを開く",
    "stickyBtn": "睡眠サウンド →"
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
    "title": "Reinicio TCC-I para Despertar a las 3 AM y Mirar el Reloj | DopaBrain",
    "heroTitle": "Reinicio para Despertar a las 3 AM y Dejar de Vigilar el Reloj",
    "heroLead": "¿Desvelado a las 3:14 AM contando cuántas horas te quedan hasta el despertador? Audita 5 trampas de vigilia en local y vuelve a dormir con TCC-I.",
    "metaDesc": "¿Despierto a las 3:14 AM calculando horas antes de la alarma? Audita 5 trampas nocturnas en local y aplica un protocolo TCC-I sereno para volver a dormir.",
    "kicker": "CIENCIA TCC-I • DESPERTAR A LAS 3 AM",
    "chip1": "5 Trampas de Vigilia",
    "chip2": "Plan TCC-I 3 AM",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TUS HÁBITOS AL DESPERTAR A LAS 3 AM (1 = RARO, 5 = CADA NOCHE)",
    "step1Title": "¿Qué convierte un micro-despertar normal en una hora de frustración?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Mi ancla aburrida y sin pantallas a las 3 AM (libro, audio o barajado cognitivo — 100 % local):",
    "ctaBtn": "Crear mi Plan Tranquilo para Volver a Dormir a las 3 AM",
    "resultBadge": "PASO 2 • TU PROTOCOLO TCC-I PARA LAS 3 AM",
    "noteTitle": "Mi Plan Sin Pantallas para las 3 AM",
    "meterLabel": "Facilidad Nocturna de Sueño",
    "scriptTitle": "Frase de Calma para las 3 AM",
    "stepsTitle": "3 Pasos TCC-I Que Quitan la Presión al Despertar de Madrugada",
    "stickyTitle": "¿Quieres lluvia continua o ruido marrón suave para suavizar el silencio de las 3 AM?",
    "stickySub": "Abre gratis el Mezclador de Lluvia y Ruido Marrón",
    "stickyBtn": "Sonidos →"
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
    "title": "Reset TCC-I para Acordar às 3h e Ficar Olhando o Relógio | DopaBrain",
    "heroTitle": "Reset para Despertar às 3h da Manhã e Parar de Olhar o Relógio",
    "heroLead": "Bem acordado às 3h14 calculando quanto resta antes do alarme? Audite 5 armadilhas noturnas localmente e volte ao sono com passos TCC-I.",
    "metaDesc": "Acordado às 3h14 calculando quantas horas faltam até o despertador? Audite 5 armadilhas noturnas localmente e aplique um protocolo TCC-I calmo para voltar a dormir.",
    "kicker": "CIÊNCIA TCC-I • RESET PARA ACORDAR ÀS 3H",
    "chip1": "5 Armadilhas das 3h",
    "chip2": "Plano TCC-I 3h",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SEUS HÁBITOS AO ACORDAR ÀS 3H (1 = RARO, 5 = TODA NOITE)",
    "step1Title": "O que transforma um breve despertar normal em uma hora de tensão?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Minha âncora entediante e sem tela às 3h (livro leve, áudio ou jogo mental — 100 % local):",
    "ctaBtn": "Montar Plano Calmo de Retorno ao Sono (3h)",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO TCC-I PARA MADRUGADA",
    "noteTitle": "Meu Plano Sem Tela às 3h",
    "meterLabel": "Facilidade de Retorno ao Sono",
    "scriptTitle": "Sinal de Acolhimento para as 3h",
    "stepsTitle": "3 Passos TCC-I Que Tiram a Pressão ao Acordar de Madrugada",
    "stickyTitle": "Quer chuva suave ou ruído marrom contínuo para suavizar o silêncio das 3h?",
    "stickySub": "Abra grátis o Mixer de Chuva e Ruído Marrom",
    "stickyBtn": "Sons Sono →"
  },
  "de": {
    "title": "3-Uhr-Nachts-Aufwachen & Uhr-Check-Stopp | DopaBrain",
    "heroTitle": "3-Uhr-Nachts-Aufwachen & Uhr-Check-Reset",
    "heroLead": "Mitten in der Nacht hellwach und auf die Uhr starren? Prüfe 5 typische Wachhalte-Schleifen lokal mit CBT-I-Regeln und 2-Minuten-Cognitive-Shuffle.",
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
    "metaDesc": "Um 3:14 Uhr wach und rechnen, wie viele Stunden bis zum Wecker bleiben? Prüfe 5 Wachhalte-Fallen lokal für ein ruhiges CBT-I Wiedereinschlaf-Protokoll.",
    "kicker": "CBT-I SCHLAFWISSENSCHAFT • 3-UHR-RESET",
    "chip1": "5 Wach-Fallen",
    "chip2": "CBT-I 3-Uhr-Plan",
    "step1Badge": "SCHRITT 1 • 3-UHR-GEWOHNHEITEN PRÜFEN (1 = SELTEN, 5 = JEDE NACHT)",
    "step1Title": "Was macht aus einem normalen kurzen Erwachen eine stundenlange Wachphase?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein bildschirmfreier 3-Uhr-Anker (Buch, Audio oder Cognitive Shuffle — 100 % lokal):",
    "ctaBtn": "Meinen ruhigen 3-Uhr-Schlafplan bauen",
    "resultBadge": "SCHRITT 2 • DEIN CBT-I 3-UHR-PROTOKOLL",
    "noteTitle": "Mein bildschirmfreier 3-Uhr-Plan",
    "meterLabel": "Nächtliche Schlaf-Gelassenheit",
    "scriptTitle": "Beruhigender 3-Uhr-Satz ohne Zeitdruck",
    "stepsTitle": "3 CBT-I-Handgriffe gegen den Leistungsdruck um 3 Uhr nachts",
    "stickyTitle": "Leisen Regen oder Brown Noise als ruhige Kulisse nutzen?",
    "stickySub": "Kostenlosen Regen- & Brown-Noise-Mixer öffnen",
    "stickyBtn": "Schlafklänge →"
  },
  "fr": {
    "title": "Réveil à 3h du Matin & Stop Calcul d’Heures CBT-I | DopaBrain",
    "heroTitle": "Protocole Réveil 3h & Calme CBT-I",
    "heroLead": "Grand ouvert les yeux à 3h14 à compter les heures restantes ? Évaluez 5 réflexes nocturnes en local pour appliquer les gestes CBT-I et le brassage cognitif en 2 minutes.",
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
    "metaDesc": "Réveillé(e) à 3h14 à calculer les heures avant la sonnerie ? Évaluez 5 pièges nocturnes en local pour retrouver le calme avec les règles CBT-I et le cognitive shuffle.",
    "kicker": "SCIENCE SOMMEIL CBT-I • RESET RÉVEIL 3H",
    "chip1": "5 pièges nocturnes",
    "chip2": "Plan CBT-I 3h",
    "step1Badge": "ÉTAPE 1 • ÉVALUER VOS RÉFLEXES À 3H (1 = RARE, 5 = CHAQUE NUIT)",
    "step1Title": "Qu’est-ce qui transforme un micro-réveil normal en une heure d’insomnie ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Mon ancre douce sans écran à 3h (livre papier, pluie ou brassage — 100 % local) :",
    "ctaBtn": "Créer mon protocole calme de 3h",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE CBT-I RÉVEIL DE 3H",
    "noteTitle": "Mon plan sans écran à 3h du matin",
    "meterLabel": "Sérénité nocturne de rendormissement",
    "scriptTitle": "Phrase apaisante sans pression à 3h du matin",
    "stepsTitle": "3 gestes CBT-I qui coupent la pression nocturne",
    "stickyTitle": "Un fond discret de pluie ou bruit brun pour adoucir le silence à 3h ?",
    "stickySub": "Ouvrir le Mixeur Pluie & Bruit Brun gratuit",
    "stickyBtn": "Sons sommeil →"
  },
  "ru": {
    "title": "Протокол спокойного возврата ко сну при пробуждении в 3 ночи | DopaBrain",
    "heroTitle": "Протокол спокойного возврата ко сну при пробуждении в 3 ночи",
    "heroLead": "Уберите тревожный подсчёт часов с помощью КПТ-И и когнитивного шаффла.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "सुबह 3 बजे जागने और घड़ी देखने की चिंता का रीसेट | DopaBrain",
    "heroTitle": "सुबह 3 बजे जागने और घड़ी देखने की चिंता का रीसेट",
    "heroLead": "CBT-I और कॉग्निटिव शफ़ल तकनीक से आधी रात दोबारा शांत नींद पाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Protokol Tenang Bangun Jam 3 Pagi & Stop Cek Jam | DopaBrain",
    "heroTitle": "Protokol Tenang Bangun Jam 3 Pagi & Stop Cek Jam",
    "heroLead": "Hentikan panik melihat jam dini hari dengan CBT-I dan teknik cognitive shuffle.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Gece 3 Uyanması ve Saate Bakma Kaygısı Sıfırlama | DopaBrain",
    "heroTitle": "Gece 3 Uyanması ve Saate Bakma Kaygısı Sıfırlama",
    "heroLead": "CBT-I kuralları ve bilişsel karıştırma ile gece uyanınca sakinleşip uyuyun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "clock_math_panic",
    "en": "Clock-Watching Math — Checking the phone clock and calculating \"only 3h 40m left!\"",
    "ko": "시계 계산 공포 — 폰 시계를 보고 \"알람까지 3시간 반밖에 안 남았어!\"라며 초조해함",
    "zh": "看钟倒推心算恐慌 — 摸起手机看一眼时间立刻焦虑“完蛋，只剩 3 小时 40 分钟了！”",
    "ja": "時計逆算パニック — スマホ時計を見て「あと3時間40分しかない！」と焦り出す",
    "de": "Uhr-Rechenpanik — Aufs Handy schauen und rechnen „Nur noch 3 Std. 40 Min. übrig!“",
    "fr": "Panique du calcul d’heure — Regarder l’heure et compter « plus que 3h40 ! »",
    "es": "Cuentas con el reloj — Mirar la hora en el móvil y calcular «¡solo quedan 3 h 40 m!»",
    "pt": "Matemática no relógio — Conferir a hora e calcular «só restam 3h40!»"
  },
  {
    "id": "blue_light_check",
    "en": "Quick Phone Peek — Opening news or messages \"until I feel sleepy again\"",
    "ko": "새벽 스마트폰 확인 — 다시 졸릴 때까지 뉴스나 피드를 켜서 눈을 밝힘",
    "zh": "借口“困了就关”偷看手机 — 点亮屏幕翻新闻或消息结果把睡意彻底照散",
    "ja": "ちょいスマホ閲覧 — 「また眠くなるまで」とニュースやSNSを開いて目が冴える",
    "de": "Kurzer Handy-Blick — News oder Nachrichten öffnen „bis ich wieder müde werde“",
    "fr": "Coup d’œil rapide au mobile — Ouvrir actus ou messages « en attendant de me rendormir »",
    "es": "Vistazo rápido al móvil — Abrir noticias o mensajes «mientras me vuelve el sueño»",
    "pt": "Espiadinha no celular — Abrir notícias ou mensagens «até dar sono de novo»"
  },
  {
    "id": "trying_too_hard",
    "en": "Forcing Sleep Effort — Tossing angrily trying to command yourself back to sleep",
    "ko": "억지 수면 압박 — \"빨리 자야 내일 망하지 않는데\"라며 뒤척이며 긴장함",
    "zh": "咬牙强迫赶快入睡 — 在被窝里焦躁翻身命令自己“赶紧给我睡着”",
    "ja": "無理やり眠ろうと力む — 「早く寝ないと明日がまずい」と焦って布団で緊張する",
    "de": "Schlaf erzwingen — Sich wütend hin- und herwerfen und Schlaf herbeibefehlen",
    "fr": "Forcer le sommeil — Se retourner agacé(e) en vous ordonnant de dormir vite",
    "es": "Forzar el sueño — Dar vueltas con rabia intentando obligarte a dormir",
    "pt": "Forçar dormir — Rolar irritado tentando mandar o corpo dormir à força"
  },
  {
    "id": "three_am_problem_solving",
    "en": "3 AM Life Audits — Solving work or money problems while your rational prefrontal lobe is offline",
    "ko": "새벽 인생 고민 — 전전두엽이 잠든 새벽에 일·돈·관계 걱정을 풀려 함",
    "zh": "凌晨三点复盘人生难题 — 趁前额叶断电的黑夜偏去想通工作、金钱或感情大事",
    "ja": "午前3時の人生会議 — 理性の前頭葉が休んでいる深夜に仕事・お金・悩みを解こうとする",
    "de": "3-Uhr-Lebensprüfung — Job- oder Geldsorgen lösen wollen, während der Präfrontalkortex schläft",
    "fr": "Bilans existentiels à 3h — Résoudre travail ou finances quand le cortex rationnel dort",
    "es": "Auditorías de vida a las 3 AM — Resolver trabajo o dinero con la corteza racional apagada",
    "pt": "Resolver a vida às 3h — Querer solucionar trabalho e contas com o cérebro cansado"
  },
  {
    "id": "late_alcohol_or_heat",
    "en": "Warm Room / Late Drink — Overheated bedroom or late alcohol fragmenting second-half sleep",
    "ko": "더운 방·야간 음주 — 침실 온도 상승이나 늦은 술이 새벽 수면을 끊어 놓음",
    "zh": "卧室燥热或睡前小酌 — 室温过暖或酒精代谢导致下半夜睡眠碎成几段",
    "ja": "部屋の暑さ・寝酒 — 高めの室温や遅いアルコールが夜半過ぎの眠りを分断する",
    "de": "Warmes Zimmer / später Alkohol — Überhitzter Raum oder Alkohol zerhacken die zweite Nachthälfte",
    "fr": "Chaleur ou alcool tardif — Chambre trop chaude ou verre tardif fragmentant la fin de nuit",
    "es": "Cuarto caluroso o copa tardía — Dormitorio caliente o alcohol fragmentando el segundo tramo",
    "pt": "Quarto quente ou bebida tardia — Calor no quarto ou álcool picotando o sono da madrugada"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High 3 AM Arousal Loop — Hide the Clock & Run the 2-Minute Cognitive Shuffle",
      "D": "CBT for Insomnia (CBT-I) shows brief 1–2 minute awakenings between sleep cycles are completely normal biology—checking the clock and worrying is what triggers adrenaline. Turning clocks away and using Luc Beaudoin’s Cognitive Shuffle gently cues sleep onset.",
      "S": "\"Brief wakeups are normal. Resting quietly in the dark still restores my body—no clock, no phone, no solving life at 3 AM.\"",
      "L": [
        "Turn your clock away and never check the time once in bed—trust your morning alarm.",
        "Try Cognitive Shuffle: pick a neutral word (e.g. \"GARDEN\") and picture 3 random harmless objects for each letter (G: giraffe, grape, guitar...) to interrupt worry.",
        "If wide awake and restless after ~20 minutes, sit in a dim chair reading a dull paperback until eyelids droop, then return to bed."
      ]
    },
    "ko": {
      "T": "새벽 각성 루프 강함 — 시계를 뒤집어 숨기고 \"인지 셔플(무작위 단어 떠올리기)\"로 생각을 끊으세요",
      "D": "불면증 인지행동치료(CBT-I)에 따르면 수면 주기 사이 잠깐 깨는 것은 지극히 정상입니다. 시계 확인과 내일 걱정이 아드레날린을 깨웁니다. 시계를 가리고 무작위 단어를 떠올리는 \"인지 셔플\"로 뇌를 다시 졸리게 유도하세요.",
      "S": "\"새벽에 잠깐 깨는 건 자연스러운 현상이다. 어둠 속에 조용히 누워 있는 것만으로도 몸은 회복된다. 시계도 폰도 보지 않는다.\"",
      "L": [
        "침대에 누운 뒤엔 절대 시계나 폰 시간을 보지 마세요. 기상은 알람에게만 맡기세요.",
        "인지 셔플을 해 보세요: \"가-나-다\" 또는 무작위 단어 글자마다 상관없는 사물(기린·구름·기타)을 머릿속으로 그리면 걱정이 끊깁니다.",
        "20분 넘게 말똥말똥하고 답답하면 어두운 의자에서 지루한 종이책을 몇 쪽 읽다 눈꺼풀이 무거워질 때 다시 눕세요."
      ]
    },
    "zh": {
      "T": "深夜警觉度拉高 — 遮住钟表并启动 2 分钟“认知洗牌术”",
      "D": "失眠认知行为疗法(CBT-I)证实：夜间周期交替时醒来 1～2 分钟完全属于正常生理节律——真正喷出肾上腺素的是“看表计算 + 担忧”。遵循认知科学家 Luc Beaudoin 发明的认知洗牌词想画面即可顺利切回困意。",
      "S": "“半夜短暂转醒再正常不过。暗处静躺本身就能休养身心——不看表、不摸手机、凌晨 3 点绝不审人生。”",
      "L": [
        "把闹钟背向转身藏起，上床后绝不确认现在几点——完全交给早上的闹铃叫你。",
        "试试认知洗牌法：随便挑一个中性词汇（例如“GARDEN/花园”），按字母想出毫不相干的画面（G：长颈鹿、葡萄、吉他…），瞬间截断逻辑忧虑。",
        "若 20 分钟左右依旧彻底清醒坐立难安，转去微光椅子读几页平淡纸质书直到眼皮发重再回床。"
      ]
    },
    "ja": {
      "T": "午前3時の覚醒ループ強 — 時計を隠し「2分認知シャッフル」で思考を止めよう",
      "D": "不眠症CBT-Iでは睡眠サイクル間の1〜2分の中途覚醒はごく正常で、時計確認と心配こそがアドレナリンを呼ぶ原因とされています。リュック・ボードワン博士の「認知シャッフル法」で優しく眠気へ導きましょう。",
      "S": "「短い途中覚醒は正常な現象。暗い中で静かに横になるだけでも体は回復する。時計も見ずスマホも見ない。」",
      "L": [
        "時計を裏返して布団に入った後は一度も時刻を見ず、起床は朝のアラームだけに任せる。",
        "認知シャッフル：適当な言葉（「あいうえお」や単語）1文字ごとに脈絡のない穏やかな物（アヒル・りんご・傘…）を頭で映像化する。",
        "約20分以上目が冴えて苦しい時は、薄暗い椅子で単調な紙の本を少し読み瞼が重くなったら寝床に戻る。"
      ]
    },
    "de": {
      "T": "Hohe 3-Uhr-Wachschleife — Uhr verstecken & 2-Min-Cognitive-Shuffle starten",
      "D": "Die CBT-I zeigt: 1–2 Minuten Erwachen zwischen Schlafzyklen sind völlig normal – erst Uhrcheck und Grübeln lösen Adrenalin aus. Luc Beaudoins Cognitive Shuffle leitet das Gehirn sanft zurück in den Schlaf.",
      "S": "„Kurzes Wachwerden ist normal. Ruhiges Liegen im Dunkeln regeneriert meinen Körper – keine Uhr, kein Handy, keine Nachtdebatten.“",
      "L": [
        "Wecker wegdrehen und im Bett nie auf die Uhr schauen – verlasse dich einfach auf den Morgenwecker.",
        "Cognitive Shuffle: Nimm ein Wort (z. B. GARTEN) und stelle dir pro Buchstabe 3 harmlose Dinge bildlich vor (Giraffe, Gitarre, Glas…).",
        "Nach ~20 Min. voller Wachheit ruhig im gedimmten Sessel ein schlichtes Buch lesen, bis die Lider schwer werden."
      ]
    },
    "fr": {
      "T": "Forte boucle d’éveil à 3h — Masquez l’heure & faites 2 min de brassage cognitif",
      "D": "La TCC-I montre que se réveiller 1–2 min entre cycles est normal ; c’est regarder l’heure et s’inquiéter qui libère l’adrénaline. Le brassage cognitif (Luc Beaudoin) ramène le sommeil en douceur.",
      "S": "« De courts réveils sont normaux. Me reposer au calme dans le noir régénère déjà mon corps — zéro montre, zéro téléphone à 3h. »",
      "L": [
        "Tournez le réveil et ne vérifiez jamais l’heure au lit : faites confiance à votre alarme du matin.",
        "Brassage cognitif : prenez un mot neutre (ex. JARDIN) et imaginez 3 objets sans lien par lettre pour couper le fil anxieux.",
        "Si vous restez bien réveillé(e) après ~20 min, lisez quelques pages tranquilles sous lampe douce avant de vous recoucher."
      ]
    },
    "es": {
      "T": "Bucle alto a las 3 AM — Oculta el reloj y haz 2 min de Barajado Cognitivo",
      "D": "La TCC-I muestra que micro-despertares de 1–2 min entre ciclos son normales; mirar la hora y preocuparse es lo que libera adrenalina. Voltear el reloj y usar el barajado cognitivo de Luc Beaudoin facilita volver al sueño.",
      "S": "«Despertar breve es normal. Descansar en silencio a oscuras sigue reparando mi cuerpo — sin reloj, sin móvil y sin resolver la vida a las 3 AM.»",
      "L": [
        "Gira el reloj lejos y nunca mires la hora en cama — confía en tu alarma matinal.",
        "Haz Barajado Cognitivo: elige una palabra neutra (ej. «JARDÍN») e imagina 3 objetos al azar por letra para cortar la lógica ansiosa.",
        "Si sigues despierto y tenso tras ~20 min, siéntate con luz tenue leyendo un libro tranquilo hasta que pesen los párpados."
      ]
    },
    "pt": {
      "T": "Alerta alto às 3h — Esconda o relógio e faça 2 min de Embaralhamento Cognitivo",
      "D": "A TCC para Insônia mostra que breves despertares de 1–2 min entre ciclos são normais; olhar o relógio e se frustrar é o que libera adrenalina. Virar o relógio e embaralhar imagens neutras devolve o sono.",
      "S": "«Breves despertares são normais. Repousar quieto no escuro continua restaurando meu corpo — sem relógio, sem celular, sem resolver a vida às 3h.»",
      "L": [
        "Vire o relógio para longe e não olhe as horas na cama — confie no alarme da manhã.",
        "Pratique Embaralhamento Cognitivo: escolha uma palavra neutra (ex.: «JARDIM») e visualize 3 objetos aleatórios por letra para interromper preocupações.",
        "Se continuar bem acordado e agitado após ~20 min, sente-se com luz bem baixa lendo papel leve até sentir os olhos pesarem."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Occasional 3 AM Wakeups — Cool Bedroom + Zero Clock Peeks",
      "D": "Small environmental tweaks keep brief between-cycle wakeups short and calm.",
      "S": "\"Cool room, dark clock, slow exhale.\"",
      "L": [
        "Keep bedroom cool (18–20°C / 65–68°F) and dark.",
        "Avoid alcohol within 3 hours of bed, which fragments second-half REM sleep.",
        "Use 4–6 slow exhales instead of checking your phone."
      ]
    },
    "ko": {
      "T": "간헐적 새벽 각성 — 시원한 침실 온도(18~20℃)와 시계 안 보기만 지켜도 금방 다시 잠듭니다",
      "D": "작은 환경 조정만으로도 잠깐 깬 뒤 5분 내에 부드럽게 재입면할 수 있습니다.",
      "S": "\"시원한 방, 가려진 시계, 느린 날숨.\"",
      "L": [
        "침실을 약간 서늘하게(18~20℃) 유지하면 새벽 각성이 줄어듭니다.",
        "취침 3시간 전 음주는 새벽 수면 분절의 주원인이므로 피하세요.",
        "깨더라도 폰 대신 4~6회 긴 날숨으로 다시 잠의 파도를 타세요."
      ]
    },
    "zh": {
      "T": "偶发半夜惊醒 — 凉爽卧室 + 坚持不看手机时间即可很快复睡",
      "D": "只需微调环境，睡眠周期中间的短醒就会控制在几分钟内安静过去。",
      "S": "“微凉卧室、遮光表盘、缓慢长呼气。”",
      "L": [
        "把卧室尽量保持偏凉（18～20℃）与遮光黑暗。",
        "睡前 3 小时内避开饮酒，因为酒精极易打碎后半夜睡眠。",
        "醒了别摸手机，连做 4～6 口缓慢深长呼气。"
      ]
    },
    "ja": {
      "T": "時折の3時覚醒 — 涼しい寝室(18〜20℃)＋時計を見ないだけで素早く戻れる",
      "D": "少しの環境調整で、睡眠サイクル間の短い目覚めも穏やかに5分ほどでやり過ごせます。",
      "S": "「涼しい部屋、見ない時計、長い吐息。」",
      "L": [
        "寝室を少し涼しく（18〜20℃）暗く保つ。",
        "後半のREM睡眠を分断する就寝3時間以内のアルコールを避ける。",
        "起きてもスマホに触らず、4〜6回のゆっくりした長い吐息を行う。"
      ]
    },
    "de": {
      "T": "Gelegentliches 3-Uhr-Erwachen — Kühles Zimmer + kein Uhrblick genügt oft",
      "D": "Kleine Umgebungs-Anpassungen halten nächtliche Zwischenstopps kurz und entspannt.",
      "S": "„Kühler Raum, verdeckte Uhr, langes Ausatmen.“",
      "L": [
        "Schlafzimmer kühl (18–20 °C) und dunkel halten.",
        "Alkohol in den letzten 3 Stunden vor dem Schlafen meiden.",
        "4–6 ruhige lange Ausatemzüge statt Blick aufs Handy."
      ]
    },
    "fr": {
      "T": "Réveils ponctuels — Chambre fraîche + zéro regard sur l’horloge",
      "D": "De simples réglages ambiants gardent ces micro-réveils courts et sereins.",
      "S": "« Pièce fraîche, horloge cachée, longue expiration. »",
      "L": [
        "Gardez la chambre fraîche (18–20 °C) et sombre.",
        "Évitez l’alcool dans les 3 heures précédant le coucher.",
        "Enchaînez 4 à 6 longues expirations lentes au lieu de regarder l’heure."
      ]
    },
    "es": {
      "T": "Despertares ocasionales a las 3 AM — Cuarto fresco y cero miradas al reloj",
      "D": "Ajustes ambientales simples hacen que los despertares entre ciclos duren apenas minutos.",
      "S": "«Cuarto fresco, reloj oculto, exhalación lenta.»",
      "L": [
        "Mantén el dormitorio fresco (18–20 °C) y oscuro.",
        "Evita alcohol 3 horas antes de dormir para no fragmentar el sueño REM.",
        "Haz 4–6 exhalaciones lentas en vez de tocar el teléfono."
      ]
    },
    "pt": {
      "T": "Despertares ocasionais às 3h — Quarto fresco e zero olhadas no relógio",
      "D": "Ajustes simples de ambiente mantêm os intervalos entre ciclos curtos e serenos.",
      "S": "«Quarto fresco, relógio escondido, respiração lenta.»",
      "L": [
        "Mantenha o quarto fresco (18–20 °C) e escuro.",
        "Evite álcool nas 3 horas antes de dormir para proteger o sono REM.",
        "Faça 4–6 expirações lentas em vez de pegar o celular."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Steady Continuous Sleep — Healthy Sleep Confidence",
      "D": "Your low-pressure attitude toward sleep protects continuous rest well. Keep honoring your consistent wake time.",
      "S": "\"Sleep comes naturally when I stop chasing it.\"",
      "L": [
        "Maintain your steady wake time and morning daylight.",
        "Keep screens out of bed.",
        "Trust occasional light nights without over-compensating."
      ]
    },
    "ko": {
      "T": "안정적인 통잠 리듬 — 건강한 수면 신뢰도를 유지하고 계십니다",
      "D": "잠에 대한 불필요한 압박이 없어 자연스러운 숙면이 잘 이어지고 있습니다.",
      "S": "\"억지로 쫓지 않을 때 잠은 가장 자연스럽게 찾아온다.\"",
      "L": [
        "일정한 기상 시간과 아침 햇빛 습관을 계속 지켜 주세요.",
        "침대는 오직 휴식과 수면의 공간으로 유지하세요.",
        "가끔 덜 잔 날이 있어도 다음 날 자연스럽게 회복됨을 믿으세요."
      ]
    },
    "zh": {
      "T": "连贯踏实的睡眠流 — 保持对入睡的松弛信任",
      "D": "你对睡眠保持低压轻松的态度，整夜连续深度休息保得非常好。",
      "S": "“当我不再死盯追逐睡眠，好眠反而会自然流回来。”",
      "L": [
        "继续保持固定的起床时间与清晨见光习惯。",
        "让床只关联放松和睡眠，屏幕留在床外。",
        "偶尔一晚睡浅时信任次日身体的自然代偿，不必过度焦虑。"
      ]
    },
    "ja": {
      "T": "安定した連続睡眠 — 健全な睡眠への安心感",
      "D": "眠りに対する過度なプレッシャーがなく、連続した深い休息がうまく守られています。",
      "S": "「追いかけないとき、眠りは一番自然に私の元へ戻ってくる。」",
      "L": [
        "一定の起床時間と朝日浴び習慣を続ける。",
        "ベッドの上をスクリーンフリーに保つ。",
        "たまに浅い夜があっても翌日の自然な回復力を信じる。"
      ]
    },
    "de": {
      "T": "Ruhiger Durchschlaf-Rhythmus — Gesundes Schlafvertrauen",
      "D": "Deine entspannte Haltung schützt durchgehende Erholung zuverlässig. Halte weiter deine feste Aufwachzeit.",
      "S": "„Schlaf kommt ganz von selbst, wenn ich ihn nicht mehr jage.“",
      "L": [
        "Stabile Aufwachzeit & Morgenlicht beibehalten.",
        "Bildschirme weiter aus dem Bett fernhalten.",
        "Einer vereinzelten unruhigen Nacht entspannt vertrauen."
      ]
    },
    "fr": {
      "T": "Sommeil continu régulier — Belle confiance nocturne",
      "D": "Votre attitude apaisée envers le sommeil protège très bien vos nuits continues.",
      "S": "« Le sommeil revient naturellement dès que je cesse de lui courir après. »",
      "L": [
        "Gardez votre heure de lever fixe et la lumière du matin.",
        "Maintenez les écrans hors du lit.",
        "Accueillez calmement une nuit plus légère à l’occasion sans compenser à l’excès."
      ]
    },
    "es": {
      "T": "Sueño continuo estable — Buena confianza nocturna",
      "D": "Tu actitud relajada protege muy bien la continuidad del descanso. Sigue cuidando una hora fija de despertar.",
      "S": "«El sueño llega solo cuando dejo de perseguirlo.»",
      "L": [
        "Mantén horario regular al despertar y luz natural matinal.",
        "Deja las pantallas fuera de la cama.",
        "No sobrecompenses tras alguna noche ocasionalmente ligera."
      ]
    },
    "pt": {
      "T": "Sono contínuo estável — Confiança saudável para dormir",
      "D": "Sua relação tranquila com o sono protege bem o descanso contínuo. Continue firme no horário de acordar.",
      "S": "«O sono vem naturalmente quando paro de correr atrás dele.»",
      "L": [
        "Mantenha horário constante para levantar e luz natural cedo.",
        "Conserve telas fora da cama.",
        "Encare eventuais noites mais leves sem tentar compensar à força."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_three_am_wake_reset_v1";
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
      window.gtag('event', "three_am_wake_reset_complete", {
        tool_slug: "middle-of-night-3am-wake-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/middle-of-night-3am-wake-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "middle-of-night-3am-wake-reset",
        filename: "dopabrain-middle-of-night-3am-wake-reset-card.png",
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
