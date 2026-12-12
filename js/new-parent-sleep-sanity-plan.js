/* New Parent Fragmented-Sleep & Sanity Shift Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "New Parent Fragmented-Sleep & Sanity Shift Planner | DopaBrain",
    "metaDesc": "Running on 90-minute stretches of broken sleep while feeling foggy, tearful, or snappy? Audit 5 early-parenting exhaustion triggers locally and protect one uninterrupted 4-hour restorative shift.",
    "kicker": "NEW PARENT RECOVERY • FRAGMENTED-SLEEP SHIFT PLAN",
    "heroTitle": "New Parent Fragmented-Sleep & Sanity Shift Planner",
    "heroLead": "Running on 90-minute stretches of broken sleep while feeling foggy, tearful, or snappy? Audit 5 early-parenting exhaustion triggers locally and protect one uninterrupted 4-hour restorative shift.",
    "chip1": "5 Parent Sleep Drains",
    "chip2": "4-Hr Shift Block",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR CURRENT FRAGMENTED-SLEEP LOAD (1 = SUPPORTED, 5 = RUNNING ON FUMES)",
    "step1Title": "What is making broken sleep hardest to recover from right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One 4-hour uninterrupted sleep block or 1 chore to drop this week (100% local):",
    "ctaBtn": "Build My Parent Sleep-Sanity Plan",
    "resultBadge": "STEP 2 • YOUR REALISTIC NEW-PARENT SURVIVAL & REST PLAN",
    "noteTitle": "My Protected 4-Hour Sleep or Dropped Chore",
    "meterLabel": "Parent Recovery & Sanity Reserve",
    "scriptTitle": "Zero-Guilt Support & Shift Line",
    "stepsTitle": "3 Evidence-Based Moves for Broken-Sleep Survival",
    "stickyTitle": "Need gentle steady rain or brown noise to fall asleep fast between feeds?",
    "stickySub": "Open the free White Noise Sound Mixer next",
    "stickyBtn": "Sleep Audio →",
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
    "title": "신생아·육아 수면 부족 & 4시간 연속 수면 보호 플래너 | DopaBrain",
    "metaDesc": "90분마다 끊기는 쪽잠으로 머리가 멍하고 감정이 예민해졌나요? 5가지 초기 육아 수면 소진 요인을 점검하고 최소 4시간 연속 회복 수면 교대 플랜을 설계하세요.",
    "kicker": "육아 수면 부족 · 4시간 연속 수면 & 멘탈 보호 플랜",
    "heroTitle": "신생아·육아 수면 부족 & 4시간 연속 수면 보호 플래너",
    "heroLead": "90분마다 끊기는 쪽잠으로 머리가 멍하고 감정이 예민해졌나요? 5가지 초기 육아 수면 소진 요인을 점검하고 최소 4시간 연속 회복 수면 교대 플랜을 설계하세요.",
    "chip1": "5가지 육아 수면 소진",
    "chip2": "4시간 연속 수면",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 현재 육아 수면 부족·피로 부하 점검 (1 = 여유 있음, 5 = 한계 상태)",
    "step1Title": "지금 끊긴 수면에서 회복하기 가장 어렵게 만드는 요인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 확보할 4시간 연속 수면 구간 또는 과감히 내려놓을 집안일 1가지 (100% 로컬):",
    "ctaBtn": "내 육아 수면·멘탈 보호 플랜 보기",
    "resultBadge": "2단계 • 현실적인 육아 수면 및 멘탈 보호 플랜",
    "noteTitle": "이번 주 지킬 4시간 연속 수면 / 내려놓은 집안일",
    "meterLabel": "육아 회복·평온 여유 지수",
    "scriptTitle": "파트너·가족과 수면 교대를 나누는 명확한 문장",
    "stepsTitle": "쪽잠 시기 멘탈과 체력을 지키는 3가지 전략",
    "stickyTitle": "짧은 수면 틈에 빠르게 잠들 수 있도록 부드러운 빗소리·브라운노이즈가 필요하신가요?",
    "stickySub": "무료 화이트노이즈 믹서로 짧고 깊은 회복 수면 돕기",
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
    "title": "新手父母碎片睡眠与轮班护神规划器 | DopaBrain",
    "heroTitle": "新手父母碎片睡眠与轮班护神规划器",
    "heroLead": "每晚每隔一两个小时醒一次，没睡过一段整觉导致情绪濒临崩溃？在本地梳理5大育儿耗竭点，用两班制和砍家务护住连续4小时黄金修复睡眠。",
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
    "metaDesc": "连续按90分钟一小段拆着睡觉，整个人头昏眼花、动不动想哭或发火？在本地排查5大育儿睡眠消耗点，守住每天至少连续4小时整觉班次。",
    "kicker": "新手爸妈恢复 • 碎片睡眠轮班护神计划",
    "chip1": "5大育儿失眠痛点",
    "chip2": "4小时整觉轮班",
    "step1Badge": "第 1 步 • 评估近期碎片睡眠负荷（1 = 有人分担，5 = 靠意志硬撑）",
    "step1Title": "是什么让零碎断续的睡眠现在最难缓过来？",
    "step1Sub": "全部评估与个人分工计划只存在本地浏览器，绝无泄露。",
    "inputLabel": "选填：我这周要保住的一段4小时连续整觉时段 OR 彻底砍掉的一件家务（100%本地）：",
    "ctaBtn": "生成我的新手爸妈睡神护心计划",
    "resultBadge": "第 2 步 • 你的现实可用新手爸妈喘息睡眠方案",
    "noteTitle": "我的受保护4小时整觉或省去家务",
    "meterLabel": "父母恢复与情绪储备",
    "scriptTitle": "零负罪感的伴侣/家人换班开口句",
    "stepsTitle": "发展睡研证实扛过碎片睡眠期的3个稳招",
    "stickyTitle": "在两次喂夜奶间隙需要稳稳的雨声或褐噪音帮自己秒睡吗？",
    "stickySub": "打开免费白噪音助眠混音器",
    "stickyBtn": "助眠白噪音 →"
  },
  "ja": {
    "title": "乳幼児育児の細切れ睡眠・メンタル防衛シフト表 | DopaBrain",
    "heroTitle": "育児中の細切れ睡眠＆正気キープシフト計画",
    "heroLead": "1〜2時間ごとの夜泣き・授乳で一度もまとまって眠れていない？5つの消耗原因をローカル整理し、家事の一時停止と「連続4時間ブロック」で心身を守ります。",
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
    "metaDesc": "90分おきに細切れでしか眠れず頭がぼんやりしたり涙もろくなっていませんか？5つの育児消耗原因をローカル点検し、連続4時間まとまって眠るシフトを死守。",
    "kicker": "産後・育児リカバリー • 細切れ睡眠シフト防衛プラン",
    "chip1": "5つの睡眠消耗",
    "chip2": "4時間連続シフト",
    "step1Badge": "STEP 1 • 現在の細切れ睡眠ストレス負荷を確認（1 = 支えあり、5 = 限界寸前）",
    "step1Title": "断続的な睡眠から今一番回復しづらくしている要因は何ですか？",
    "step1Sub": "回答やメモはお使いのブラウザ内のみで処理され、外部送信されません。",
    "inputLabel": "任意：今週死守する「連続4時間睡眠枠」または手放す家事1つ（100%ローカル）：",
    "ctaBtn": "育児の睡眠＆メンタル防衛プランを作る",
    "resultBadge": "STEP 2 • 現実的に回る産後・育児の休息プロトコル",
    "noteTitle": "死守する4時間睡眠枠・手放す家事",
    "meterLabel": "親の回復・余裕リザーブ",
    "scriptTitle": "罪悪感ゼロでパートナーや家族に交代を頼むひと言",
    "stepsTitle": "細切れ睡眠期を乗り切る研究ベースの3原則",
    "stickyTitle": "授乳やおむつ替えの後すぐ入眠できるよう優しい雨音やブラウンノイズを使いませんか？",
    "stickySub": "無料のホワイトノイズ・サウンドミキサーを開く",
    "stickyBtn": "睡眠サウンド →"
  },
  "es": {
    "title": "Plan de Turnos de Sueño y Calma para Madres y Padres Recientes | DopaBrain",
    "metaDesc": "¿Despertando cada hora sin bloques seguidos de descanso? Evalúa 5 señales de agotamiento parental en tu navegador y diseña turnos protegidos de 4 horas de sueño.",
    "kicker": "CRIANZA TEMPRANA • DESCANSO POR TURNOS Y CUIDADO MENTAL",
    "heroTitle": "Plan de Turnos de Sueño para Padres Recientes",
    "heroLead": "¿La falta de sueño continuo nubla tu ánimo y genera discusiones en casa? Mide 5 señales de desgaste localmente y negocia bloques protegidos de 4 horas sin culpa.",
    "chip1": "Turno de 4 horas",
    "chip2": "Moratoria doméstica",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE EL DESGASTE DE ESTA SEMANA (1 = MANEJABLE, 5 = AL LÍMITE)",
    "step1Title": "¿Qué está drenando más sueño y estabilidad en esta etapa?",
    "step1Sub": "Todas tus respuestas quedan 100% privadas en tu dispositivo.",
    "inputLabel": "Opcional: El horario exacto de turno protegido que quieres acordar hoy (100% local):",
    "ctaBtn": "Diseñar mi plan de turnos de 4 horas",
    "resultBadge": "PASO 2 • TU ACUERDO DE DESCANSO CONTINUO Y TREGUA EN CASA",
    "noteTitle": "Bloque protegido elegido hoy",
    "meterLabel": "Reserva de descanso parental",
    "scriptTitle": "Frase amable para acordar turnos claros sin culpas",
    "stepsTitle": "3 reglas de supervivencia que protegen la salud mental posparto",
    "stickyTitle": "¿Te cuesta repartir la carga invisible del hogar como pareja?",
    "stickySub": "Ordena las responsabilidades diarias con equidad en 2 minutos",
    "stickyBtn": "Reparto justo →",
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
    "title": "Plano de Turnos de Sono e Calma para Pais e Mães Recentes | DopaBrain",
    "metaDesc": "Acordando de hora em hora sem um único bloco seguido de descanso? Mapeie 5 sinais de exaustão no navegador e negocie um turno protegido de 4 horas de sono.",
    "kicker": "PUERPÉRIO E BEBÊ • TURNOS DE SONO E EQUILÍBRIO",
    "heroTitle": "Plano de Turnos de Sono para Pais Recentes",
    "heroLead": "Sono picado derruba o humor e amplia qualquer atrito em casa. Audite 5 sinais de desgaste localmente e combine blocos reais de 4 horas seguidas.",
    "chip1": "Bloco de 4 horas",
    "chip2": "Trégua na casa",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA O DESGASTE DESTA SEMANA (1 = DÁ PARA LEVAR, 5 = NO LIMITE)",
    "step1Title": "O que mais está minando seu sono e paciência nesses dias?",
    "step1Sub": "Seus dados ficam 100% locais no navegador — nada é enviado.",
    "inputLabel": "Opcional: A janela de 4h protegida que você quer combinar hoje (100% local):",
    "ctaBtn": "Montar meu plano de turnos de sono",
    "resultBadge": "PASSO 2 • SEU ACORDO DE SONO CONTÍNUO E PAUSA NAS TAREFAS",
    "noteTitle": "Turno protegido que quero testar hoje",
    "meterLabel": "Reserva de recuperação",
    "scriptTitle": "Fala gentil para combinar o turno de descanso em casa",
    "stepsTitle": "3 regras práticas para proteger a saúde mental nessa fase",
    "stickyTitle": "Sentindo sobrecarga na divisão invisível das tarefas da casa?",
    "stickySub": "Revise a divisão justa com seu par em 2 minutos",
    "stickyBtn": "Divisão justa →",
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
    "title": "Frisch gebackene Eltern: Schichtplan gegen Schlafmangel | DopaBrain",
    "heroTitle": "Schichtplan für zerstückelten Baby-Schlaf & Nerven",
    "heroLead": "Alle zwei Stunden wach und völlig auf Reserve? Analysiere 5 Auslöser lokal und sichere dir sofort mindestens einen durchgehenden 4-Stunden-Schlafblock.",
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
    "metaDesc": "Alle 90 Minuten wach, nebelig im Kopf, den Tränen nah oder dünnhäutig? Prüfe 5 Erschöpfungs-Fallen lokal und schütze einen ungestörten 4-Stunden-Schlafblock.",
    "kicker": "ELTERN-ERHOLUNG • SCHLAFSCHICHT-PLANER",
    "chip1": "5 Schlaf-Fresser",
    "chip2": "4-Std-Schichtblock",
    "step1Badge": "SCHRITT 1 • AKTUELLE SCHLAFLAST PRÜFEN (1 = ENTLASTET, 5 = AUF RESERVE)",
    "step1Title": "Was macht die Erholung von zerstückelten Nächten gerade am schwersten?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein geschützter 4-Std-Block oder eine gestrichene Hausarbeit (100 % lokal):",
    "ctaBtn": "Meinen Eltern-Schlafplan bauen",
    "resultBadge": "SCHRITT 2 • DEIN REALISTISCHER ERHOLUNGS- & SCHICHTPLAN",
    "noteTitle": "Mein geschützter 4-Std-Block / gestrichenes To-do",
    "meterLabel": "Eltern-Erholungsreserve",
    "scriptTitle": "Schuldfreier Schichtwechsel-Satz für Partner oder Hilfe",
    "stepsTitle": "3 erforschte Überlebens-Strategien für zerstückelte Nächte",
    "stickyTitle": "Sanftes Regen- oder Braunrauschen zum schnellen Wiedereinschlafen?",
    "stickySub": "Kostenlosen Sound-Mixer öffnen",
    "stickyBtn": "Schlaf-Audio →"
  },
  "fr": {
    "title": "Jeunes Parents : Plan de Relais Sommeil Hâché | DopaBrain",
    "heroTitle": "Plan de Survie Sommeil Hâché pour Jeunes Parents",
    "heroLead": "Enchaîner les micros-réveils à bout de nerfs ? Démêlez 5 pièges en local et sécurisez un vrai créneau ininterrompu de 4 heures grâce aux tours de garde.",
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
    "metaDesc": "Réveils toutes les 90 minutes, brouillard mental et larmes faciles ? Auditez 5 fuites d’énergie en local et protégez au moins un bloc continu de 4 heures de sommeil.",
    "kicker": "RÉCUPÉRATION JEUNES PARENTS • RELAIS SOMMEIL",
    "chip1": "5 fuites de sommeil",
    "chip2": "Bloc continu 4 h",
    "step1Badge": "ÉTAPE 1 • MESURER VOTRE CHARGE DE SOMMEIL HÂCHÉ (1 = SOUTENU, 5 = À SEC)",
    "step1Title": "Qu’est-ce qui rend la récupération des nuits fragmentées si dure ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Mon bloc protégé de 4 h ou une corvée abandonnée cette semaine (100 % local) :",
    "ctaBtn": "Créer mon plan relais sommeil",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE RÉALISTE DE REPOS PARENTAL",
    "noteTitle": "Mon bloc de 4 h ou tâche supprimée",
    "meterLabel": "Réserve de récupération parentale",
    "scriptTitle": "Phrase sans culpabilité pour partager les tours de garde",
    "stepsTitle": "3 leviers validés pour tenir pendant les nuits fragmentées",
    "stickyTitle": "Besoin d’une pluie douce ou bruit brun pour vous rendormir vite entre deux réveils ?",
    "stickySub": "Ouvrir le mixeur Bruit Blanc gratuit",
    "stickyBtn": "Audio sommeil →"
  },
  "ru": {
    "title": "План сна и смен для молодых родителей | DopaBrain",
    "heroTitle": "План сна и смен для молодых родителей",
    "heroLead": "Оцените 5 факторов недосыпа и защитите один непрерывный 4-часовой блок сна.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "न्यू पेरेंट स्लीप व 4-आवर शिफ्ट प्लानर | DopaBrain",
    "heroTitle": "न्यू पेरेंट स्लीप व 4-आवर शिफ्ट प्लानर",
    "heroLead": "टुकड़ों में नींद की 5 थकान वजहें जांचें और लगातार 4 घंटे की सुरक्षित नींद प्लान करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Tidur & Kewarasan Orang Tua Baru | DopaBrain",
    "heroTitle": "Perencana Tidur & Kewarasan Orang Tua Baru",
    "heroLead": "Audit 5 pemicu lelah tidur terputus dan lindungi 1 blok tidur 4 jam tanpa gangguan.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Yeni Ebeveyn Uyku ve Vardiya Planlayıcı | DopaBrain",
    "heroTitle": "Yeni Ebeveyn Uyku ve Vardiya Planlayıcı",
    "heroLead": "Bölünmüş uykunun 5 etkisini ölçün ve kesintisiz 4 saatlik dinlenme bloğu oluşturun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "zero_4hr_block",
    "en": "Zero 4-Hour Unbroken Stretch — Waking every 1–2 hours with never one consolidated sleep cycle",
    "ko": "4시간 연속 수면 0회 — 1~2시간마다 깨어 단 한 번도 깊은 수면 주기를 못 채움",
    "zh": "从没睡过4小时整觉——每1–2小时醒一次，始终进不去完整深度周期",
    "ja": "4時間連続の空白ゼロ — 1〜2時間おきに起きて深い睡眠サイクルを一度も回せていない",
    "de": "Kein 4-Std-Block am Stück — Alle 1–2 Std. wach ohne durchgängigen Zyklus",
    "fr": "Zéro bloc continu de 4 h — Réveillé(e) toutes les 1–2 h sans cycle profond complet",
    "es": "Cero bloques de 4 horas — No juntar siquiera 4 horas seguidas sin despertar",
    "pt": "Zero blocos de 4 horas — Não conseguir emendar 4h seguidas de sono há dias"
  },
  {
    "id": "chore_during_nap",
    "en": "Chores Over Rest — Cleaning kitchen or folding laundry during every baby nap instead of resting",
    "ko": "아기 잘 때 집안일 — 아기가 잠든 귀한 틈에 쉬지 못하고 설거지·정리만 함",
    "zh": "宝宝睡了我洗碗——宝宝每次小睡都去收拾厨房叠衣服而不是跟着闭眼休息",
    "ja": "昼寝中の家事強迫 — 赤ちゃんが寝た瞬間に休まず洗い物や洗濯を始めてしまう",
    "de": "Putzen statt Ausruhen — In jedem Baby-Schläfchen aufräumen statt liegen",
    "fr": "Corvées au lieu de dormir — Faire vaisselle et lessive à chaque sieste du bébé",
    "es": "Autoexigencia doméstica — Intentar mantener orden y cocina perfectos igual",
    "pt": "Cobrança com a casa — Tentar manter louça, roupa e ordem como antes do bebê"
  },
  {
    "id": "middle_night_scroll",
    "en": "3 AM Feeding Doomscroll — Bright phone screens during night feeds keeping adrenaline up afterward",
    "ko": "새벽 수유 스마트폰 — 수유 중 밝은 폰 화면을 보다가 아기가 자도 나는 못 잠",
    "zh": "凌晨3点喂奶滑手机——刺眼蓝光亮屏让肾上腺素狂飙，放下孩子更睡不着",
    "ja": "深夜3時のスマホ見 — 夜の授乳中に明るい画面を見て目が冴えてしまう",
    "de": "3-Uhr-Handyscrollen — Helle Displays bei Nacht-Mahlzeiten vertreiben den Schlaf",
    "fr": "Écran à 3 h du matin — Lumière bleue pendant le biberon qui bloque le ré-endormissement",
    "es": "Aislamiento o falta de relevo — Sentir que nadie puede cubrirte ni 2 horas",
    "pt": "Falta de rede ou revezamento — Sentir que tudo depende exclusivamente de você"
  },
  {
    "id": "both_awake_always",
    "en": "Both Parents Awake — Both caregivers waking up for every single night wakeup instead of taking shifts",
    "ko": "동시 기상 비효율 — 교대 없이 새벽마다 두 사람이 동시에 깨어 같이 지침",
    "zh": "两个人每夜一起陪醒——本来一人可以分段扛，却每次夜醒两个大人全起来",
    "ja": "毎回ふたりとも起床 — 交代制にすれば片方眠れるのに夜泣きのたび全員起きてしまう",
    "de": "Immer beide wach — Beide Eltern stehen jedes Mal auf statt Schichten zu teilen",
    "fr": "Toujours réveillés à deux — Se lever tous les deux à chaque pleur au lieu de relayer",
    "es": "Hipervigilancia nocturna — Quedarte despierto escuchando ruidos aunque el bebé duerma",
    "pt": "Alerta noturno constante — Ficar acordado checando cada som mesmo com o bebê dormindo"
  },
  {
    "id": "perfect_home_pressure",
    "en": "Invisible Perfectionism — Trying to keep pre-baby standards for hosting, meals, and housekeeping",
    "ko": "출산 전 기준 고수 — 아기 전과 똑같은 집 정리·요리·손님맞이 기준을 유지하려 함",
    "zh": "隐形完美主妇/父压力——生了娃还硬要保持没生前的待客、做饭和整洁标准",
    "ja": "完璧な家維持の重圧 — 育児前と同じ料理・掃除・来客レベルを保とうとしてしまう",
    "de": "Unsichtbarer Perfektionismus — Haushalt & Kochen wie vor dem Baby erzwingen",
    "fr": "Perfectionnisme invisible — Tenir le même standard ménage/repas qu’avant bébé",
    "es": "Irritabilidad o llanto rápido — Notar el umbral emocional muy bajo por fatiga",
    "pt": "Pavio curto ou choro fácil — Perceber o limite emocional muito baixo pelo cansaço"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Severe Sleep Fragmentation — Protect One 4-Hour Uninterrupted Block Immediately",
      "D": "Perinatal sleep research (Montgomery-Downs et al.) shows getting even ONE consolidated 4-hour block of unbroken sleep protects mood and executive function far more than 6 scattered 45-minute naps. Drop non-essential chores immediately.",
      "S": "\"Getting one protected 4-hour sleep block isn’t a luxury—it keeps me patient, safe, and steady for our baby. Let’s split tonight into two shifts.\"",
      "L": [
        "Set up shift sleeping tonight (e.g., 8 PM–12:30 AM and 12:30 AM–5 AM) or invite 1 trusted helper for a 3-hour daytime relief window.",
        "Keep night lights warm/dim amber and avoid bright phone scrolling during night care so you fall back asleep in 5 minutes.",
        "Declare a temporary moratorium on folding laundry and fancy meals—eat easy one-handed nourishing food."
      ]
    },
    "ko": {
      "T": "심각한 수면 파편화 — 최우선으로 \"4시간 연속 비방해 수면 블록\" 1개를 즉시 확보하세요",
      "D": "산후·초기 육아 수면 연구에 따르면 45분씩 6번 자는 것보다 단 한 번이라도 \"4시간 연속 수면\"을 확보하는 것이 감정 안정과 회복에 훨씬 결정적입니다. 비필수 집안일은 지금 과감히 내려놓으세요.",
      "S": "\"4시간 연속 수면은 사치가 아니라 아이를 안전하고 따뜻하게 돌보기 위한 필수 안전장치야. 오늘 밤은 두 구간으로 나눠 교대하자.\"",
      "L": [
        "오늘 밤부터 교대 수면(예: 20:00~00:30 / 00:30~05:00)을 나누거나 주간 3시간 도우미·가족 지원을 요청하세요.",
        "새벽 돌봄 때는 은은한 호박색 수유등만 켜고 밝은 폰 화면을 피해야 직후 5분 안에 다시 잠들 수 있습니다.",
        "빨래 개기·복잡한 요리는 당분간 중단하고 한 손으로 먹을 수 있는 간편 영양식으로 에너지를 아끼세요."
      ]
    },
    "zh": {
      "T": "重度睡眠碎片化 — 今晚立刻守住「连续4小时无打扰整觉班次」",
      "D": "围产期睡眠研究（Montgomery-Downs 等）表明：只要拿到【哪怕1段】连续不受打扰的4小时睡眠，对保护情绪稳定和前额叶执行力的作用，远远胜过零碎拼凑6个45分钟小觉。非核心家务立刻全停！",
      "S": "“拿回连续4小时整觉不是矫情享受，是让我保持耐心、安全和情绪稳定的生理刚需。今晚我们分两班倒吧！”",
      "L": [
        "今晚启动两班睡法（如 20:00–00:30 与 00:30–05:00 各专责一班），或请1位信得过的亲友白天看娃3小时换你闭关整睡。",
        "夜里照料一律只用暖暗小夜灯，严禁刷刺眼亮屏手机，才能在5分钟内接上回笼觉。",
        "立刻对叠衣服、烧复杂硬菜按下暂停键——只吃单手就能抓着吃的有营养简餐。"
      ]
    },
    "ja": {
      "T": "重度の細切れ疲労 — 今夜すぐ「途切れない連続4時間睡眠枠」を死守する",
      "D": "周産期睡眠研究（Montgomery-Downsら）が示す通り、45分刻みの仮眠を6回取るより「たった1回の連続4時間睡眠」のほうが気分と脳機能を圧倒的に守ります。不要な家事は今すぐ停止を。",
      "S": "「連続4時間の睡眠ブロックは贅沢じゃなくて、私が安全に優しく赤ちゃんに向き合うための必需品。今夜は前半・後半でシフトを分けよう！」",
      "L": [
        "今夜から交代シフト制を導入（例：20時〜24時半／24時半〜5時）、または信頼できる家族に日中3時間だけ預けて一気に眠る。",
        "夜間ケアは暖かい豆電球だけにしてスマホ画面は見ない（5分で再入眠できる状態を保つ）。",
        "洗濯物畳みと手の込んだ料理はいったん全面休止宣言——片手で食べられる栄養食だけでOK。"
      ]
    },
    "de": {
      "T": "Starke Schlaffragmentierung — Sofort einen durchgehenden 4-Std-Block schützen",
      "D": "Forschung (Montgomery-Downs) zeigt: Schon EIN zusammenhängender 4-Std-Block schützt Stimmung und Konzentration weit besser als 6 zerstückelte Nickerchen. Unwichtige Hausarbeit sofort pausieren!",
      "S": "„Ein geschützter 4-Std-Schlafblock ist kein Luxus – er hält mich geduldig, sicher und stabil fürs Baby. Lass uns heute Nacht zwei Schichten teilen.“",
      "L": [
        "Heute Nacht Schichtschlaf starten (z. B. 20:00–00:30 & 00:30–05:00) oder tagsüber 3 Std. Hilfe zum Durchschlafen holen.",
        "Nachtlicht warm/bernsteinfarben halten und helles Scrollen meiden für schnelles Wiedereinschlafen.",
        "Wäsche-Falten und aufwendiges Kochen vorerst aussetzen – auf einfache, einhändige Kraftmahlzeiten setzen."
      ]
    },
    "fr": {
      "T": "Forte fragmentation — Sécurisez d’urgence un bloc continu de 4 heures",
      "D": "Les recherches périnatales montrent qu’UN seul bloc ininterrompu de 4 heures protège bien mieux l’humeur et le cerveau que 6 micro-siestes de 45 min. Laissez tomber les corvées non vitales.",
      "S": "« Avoir un bloc protégé de 4 h n’est pas un luxe — c’est ce qui me garde patient(e), sûr(e) et serein(e) pour notre bébé. On coupe la nuit en deux relais ce soir ? »",
      "L": [
        "Mettez en place deux quarts dès ce soir (ex. 20 h–00 h 30 et 00 h 30–5 h) ou demandez 3 h de relais de jour.",
        "Gardez une veilleuse ambrée et zéro écran vif la nuit pour vous rendormir en 5 min.",
        "Décrétez un moratoire sur le pliage de linge et la grande cuisine — mangez simple et nourrissant d’une main."
      ]
    },
    "es": {
      "T": "Deuda crítica de sueño — Hoy toca turno protegido de 4 horas y moratoria total",
      "D": "La neurociencia del sueño indica que un solo bloque continuo de 4–5 horas preserva mucho más la función ejecutiva y el ánimo que dormir 6 horas picadas cada 60 minutos. Esta semana es modo emergencia amable.",
      "S": "\"Necesito dormir un bloque seguido de 4 horas con puerta cerrada y tapones de 21:00 a 01:00; luego te relevo yo hasta las 05:00.\"",
      "L": [
        "Instala un turno protegido sagrado (ej. 21:00–01:00 y 01:00–05:00): quien descansa no escucha el monitor.",
        "Declara moratoria de tareas no esenciales 14 días: basta comida simple, ropa limpia mínima e higiene.",
        "Si el desánimo o angustia persisten más de 2 semanas incluso tras dormir, habla con tu pediatra u obstetra: mereces apoyo clínico temprano."
      ]
    },
    "pt": {
      "T": "Privação crítica — Turno sagrado de 4h seguidas e trégua nas tarefas hoje",
      "D": "Um único bloco contínuo de 4 a 5 horas protege muito mais o humor e a clareza mental do que 6 horas quebradas de hora em hora. Nesta semana, a regra única é sobreviver com gentileza.",
      "S": "\"Preciso muito dormir um bloco fechado de 4h com a porta fechada das 21h à 1h; depois eu assumo tudo até as 5h.\"",
      "L": [
        "Combinem um turno blindado (ex.: 21h–1h / 1h–5h): quem está descansando sai do quarto e não ouve a babá eletrônica.",
        "Apliquem moratória de casa por 14 dias: vale comida pronta, roupa apenas dobrada por cima e zero perfeição.",
        "Se tristeza profunda ou angústia persistirem por mais de 2 semanas mesmo após dormir, converse com seu médico — apoio precoce faz muita diferença."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Manageable Survival Stretch — Trade One Daily Chore for One Horizontal Rest",
      "D": "You have some structure working; remember that even 20 minutes of quiet horizontal rest with eyes closed lowers cortisol during daytime naps.",
      "S": "\"Dishes can wait until evening; my nervous system gets 20 quiet minutes right now.\"",
      "L": [
        "Use ONE baby nap per day purely for your own horizontal rest—zero chores allowed.",
        "Step outside for 10 minutes of daylight with the stroller to anchor both your and baby’s circadian cues.",
        "Accept specific help when offered (meals, groceries, or a 60-minute hold)."
      ]
    },
    "ko": {
      "T": "버틸 만한 생존 구간 — 하루 집안일 1개를 수평 휴식 20분과 맞바꾸세요",
      "D": "어느 정도 리듬이 잡혀 가고 있습니다. 아기 낮잠 때 꼭 잠들지 못하더라도 눈을 감고 20분 누워만 있어도 회복 효과가 큽니다.",
      "S": "\"설거지는 저녁에 해도 돼. 지금은 내 신경계가 20분 조용히 쉴 차례야.\"",
      "L": [
        "하루 아기 낮잠 중 최소 1회는 집안일 금지, 오직 내 휴식 시간으로 지정하세요.",
        "유모차나 아기띠로 하루 10분 자연광을 쬐면 부모와 아기의 생체시계가 함께 잡힙니다.",
        "주변에서 도울 일을 물으면 반찬·장보기·1시간 봐주기를 구체적으로 수락하세요."
      ]
    },
    "zh": {
      "T": "撑得住的过渡期 — 拿1件日常家务换回1次平躺闭眼小憩",
      "D": "节奏正在逐渐摸顺；记住白天宝宝睡着时就算睡不着，平躺闭眼放空20分钟也能大幅压低皮质醇。",
      "S": "“碗可以放到晚上再洗；我的神经系统现在先领20分钟安静平躺。”",
      "L": [
        "每天挑宝宝【其中一觉】，严格只用来自己平躺休息——严禁顺手做家务。",
        "推婴儿车下楼晒10分钟自然光，同时校准你和宝宝的昼夜节律。",
        "有人主动提出帮忙时具体收下（热饭菜、顺手买菜、或者帮忙抱娃60分钟）。"
      ]
    },
    "ja": {
      "T": "何とか回るサバイバル期 — 家事1つを手放して「横になる20分」と交換する",
      "D": "ある程度仕組みは回っています。日中の赤ちゃんの昼寝中に「眠れなくても目を閉じて横になる20分」を作るだけでコルチゾールが大きく下がります。",
      "S": "「皿洗いは夜で大丈夫。今この20分は私の神経の休息タイム。」",
      "L": [
        "1日のうち赤ちゃんの昼寝1回分だけは「家事禁止の完全横臥タイム」と決める。",
        "ベビーカーで10分だけ外の朝日を浴び、親子とも体内時計を整える。",
        "周囲の「何か手伝おうか？」に具体的なお願い（食事・買い物・1時間抱っこ）で甘える。"
      ]
    },
    "de": {
      "T": "Handhabbare Durchhalte-Phase — Eine Tagespflicht gegen echtes Hinlegen tauschen",
      "D": "Ein Grundgerüst steht; selbst 20 Min ruhiges Liegen mit geschlossenen Augen senkt tagsüber Cortisol.",
      "S": "„Das Geschirr wartet bis abends; mein Nervensystem bekommt jetzt 20 ruhige Minuten.“",
      "L": [
        "EIN Baby-Schläfchen pro Tag rein fürs eigene Hinlegen reservieren – Hausarbeits-Verbot.",
        "10 Min Tageslicht mit dem Kinderwagen tanken für beider Biorhythmus.",
        "Konkrete Hilfe dankbar annehmen (Essen, Einkauf oder 60 Min Babysitten)."
      ]
    },
    "fr": {
      "T": "Cap gérable — Troquez une corvée par jour contre un vrai repos allongé",
      "D": "Un rythme prend forme ; même 20 min allongé(e) yeux fermés sans dormir font baisser le cortisol.",
      "S": "« La vaisselle attendra ce soir ; mon système nerveux prend 20 min de calme maintenant. »",
      "L": [
        "Consacrez UNE sieste de bébé par jour uniquement à vous allonger — zéro tâche ménagère.",
        "Sortez 10 min à la lumière du jour en poussette pour recaler vos horloges.",
        "Acceptez l’aide concrète proposée (plats, courses ou 1 heure de relais)."
      ]
    },
    "es": {
      "T": "Fatiga acumulada — Afina relevos fijos y suelta perfeccionismo diario",
      "D": "Sostienes la rutina, pero los microdespertares van sumando cansancio invisible si no blindas siestas o turnos.",
      "S": "\"El sábado tú duermes hasta las 10 y el domingo me quedo yo descansando por la mañana.\"",
      "L": [
        "Acepta cualquier ayuda externa concreta (\"¿puedes traer comida o doblar una lavadora?\").",
        "Deja pantallas fuera de la toma o cambio de pañal nocturno para volver a dormir en 5 min.",
        "Recibe luz natural de mañana 10 minutos para anclar tu propio reloj biológico."
      ]
    },
    "pt": {
      "T": "Cansaço acumulado — Firme revezamentos previsíveis e reduza metas da casa",
      "D": "Vocês estão dando conta, mas noites picadas cobram juros silenciosos sem pausas reais.",
      "S": "\"Sábado você dorme até mais tarde sem culpa, e no domingo eu pego essa manhã para descansar.\"",
      "L": [
        "Aceite ajuda prática específica de quem se oferecer (\"pode trazer almoço ou segurar o bebê 40 min?\").",
        "Evite rolar o celular nas mamadas ou trocas da madrugada para voltar a dormir rápido.",
        "Tome 10 minutos de luz natural pela manhã para segurar seu próprio relógio biológico."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Steady New-Parent Pacing — Keep Guarding Shared Shifts & Kindness",
      "D": "You have built realistic, compassionate systems for an intense season. Keep communicating openly as sleep windows shift.",
      "S": "\"This season is temporary, and taking care of the parents takes care of the baby.\"",
      "L": [
        "Keep protecting each caregiver’s personal reset pocket every week.",
        "Celebrate small milestones instead of chasing impossible online ideals.",
        "Reach out promptly to a healthcare provider if persistent sadness or overwhelm lingers beyond two weeks."
      ]
    },
    "ko": {
      "T": "안정적인 육아 페이스 — 함께 나누는 교대와 자기 배려를 잘 지키고 있습니다",
      "D": "가장 힘든 시기를 현실적이고 다정한 시스템으로 잘 헤쳐 나가고 계십니다. 아이의 수면 패턴이 바뀔 때마다 가볍게 교대를 재조정하세요.",
      "S": "\"이 시기는 지나가고, 부모를 잘 돌보는 것이 곧 아이를 가장 잘 돌보는 일이다.\"",
      "L": [
        "매주 각자의 짧은 개인 재충전 시간을 꾸준히 지켜 주세요.",
        "SNS 속 완벽한 육아 이미지 대신 오늘의 작은 미소와 버팀을 축하하세요.",
        "혹시 깊은 우울감이나 압도감이 2주 이상 이어지면 주저하지 말고 전문 의료진과 상담하세요."
      ]
    },
    "zh": {
      "T": "稳当的新手父母节奏 — 继续守护共同分担与自我善待",
      "D": "你在高强度阶段里搭起了非常体谅人又务实的协作系统，宝宝作息变化时继续坦诚微调即可。",
      "S": "“这段特别忙的日子终会过去；照顾好爸爸妈妈，就是照顾好宝宝。”",
      "L": [
        "每周继续护住两位照护者各自喘息小歇的时间口袋。",
        "多庆祝今天平安度过的小里程碑，不去追网上虚幻的完美养育。",
        "如果持续低落或焦虑感超过两周仍挥之不去，请及时主动向专业医生寻求支持。"
      ]
    },
    "ja": {
      "T": "安定した育児ペース — シフト協力と優しさをこのまま守る",
      "D": "大変な時期に対して現実的で思いやりのある体制を作れています。成長に合わせて柔軟に調整を。",
      "S": "「この濃密な季節は一時的。親を大切にすることが赤ちゃんを守ること。」",
      "L": [
        "パートナー双方の「ひとりリフレッシュ枠」を毎週守り続ける。",
        "ネットの理想像ではなく日々の小さな成長を喜ぶ。",
        "気分の落ち込みや強い不安が2週間以上続く場合は早めに専門医療機関へ相談する。"
      ]
    },
    "de": {
      "T": "Stabiler Eltern-Takt — Schichten & Freundlichkeit weiter schützen",
      "D": "Du hast mitfühlende, alltagstaugliche Routinen gebaut. Bei neuen Schlafphasen offen nachjustieren.",
      "S": "„Diese Phase geht vorbei – gut für die Eltern zu sorgen heißt gut fürs Baby zu sorgen.“",
      "L": [
        "Wöchentliche kleine Ruheinseln für beide Bezugspersonen weiter schützen.",
        "Kleine Fortschritte feiern statt Online-Idealen nachzujagen.",
        "Fachliche Hilfe ansprechen, falls anhaltende Traurigkeit über 2 Wochen bleibt."
      ]
    },
    "fr": {
      "T": "Rythme parental posé — Protégez vos relais et la douceur",
      "D": "Vous avez bâti des repères réalistes et bienveillants pour cette phase intense.",
      "S": "« Cette saison est temporaire ; prendre soin des parents, c’est prendre soin du bébé. »",
      "L": [
        "Continuez à préserver chaque semaine une bulle personnelle pour chacun.",
        "Célébrez vos petites victoires plutôt que les modèles parfaits en ligne.",
        "Consultez un professionnel sans tarder si tristesse ou submergement durent plus de 2 semaines."
      ]
    },
    "es": {
      "T": "Ritmo de crianza sostenible — Protege lo que ya funciona",
      "D": "Lograron cuidar un equilibrio real entre cuidado del bebé y descanso adulto. Mantengan el hábito vivo.",
      "S": "\"Nuestro reparto de turnos de esta semana funcionó muy bien; ajustamos la hora solo si cambia la toma.\"",
      "L": [
        "Mantén una breve reunión de 5 minutos los domingos para ajustar horarios de la semana.",
        "Reserva 20 minutos al día sin labores de crianza ni pantallas solo para respirar.",
        "Recuerda que ninguna racha de mal sueño dura para siempre."
      ]
    },
    "pt": {
      "T": "Ritmo sustentável em casa — Proteja esse combinado",
      "D": "Vocês encontraram um bom equilíbrio de turnos. Continuem ajustando conforme as janelas do bebê mudam.",
      "S": "\"Nosso esquema de revezamento funcionou bem esta semana; vamos só revisar os horários domingo?\"",
      "L": [
        "Façam uma conversa rápida de 5 min no domingo para ajustar a semana.",
        "Protejam ao menos 20 minutos individuais por dia longe de telas e demandas.",
        "Lembrem-se: fases difíceis de sono passam mais rápido com equipe alinhada."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_new_parent_sanity_v1";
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
      window.gtag('event', "new_parent_sanity_complete", {
        tool_slug: "new-parent-sleep-sanity-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/new-parent-sleep-sanity-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "new-parent-sleep-sanity-plan",
        filename: "dopabrain-new-parent-sleep-sanity-plan-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#14b8a6",
        accent2: "#ec4899"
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
