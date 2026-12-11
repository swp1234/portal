/* 20-Minute Power Nap & Sleep-Inertia-Free Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "20-Minute Power Nap & Sleep-Inertia-Free Planner | DopaBrain",
    "metaDesc": "Wake up from afternoon naps feeling groggier and heavier than before—then unable to sleep at midnight? Lock the exact 20-minute Stage-2 window and pre-2 PM cutoff locally.",
    "kicker": "CIRCADIAN ENERGY • 20-MINUTE POWER NAP & NAPPUCCINO PLANNER",
    "heroTitle": "20-Minute Power Nap & Sleep-Inertia-Free Planner",
    "heroLead": "Wake up from afternoon naps feeling groggier and heavier than before—then unable to sleep at midnight? Lock the exact 20-minute Stage-2 window and pre-2 PM cutoff locally.",
    "chip1": "5 Nap Mistakes",
    "chip2": "20-Min Window",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR AFTERNOON NAP HABITS (1 = SHARP, 5 = GROGGY)",
    "step1Title": "What usually makes your afternoon naps backfire?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My ideal pre-2 PM 20-minute nap window & wake-up light cue (100% local):",
    "ctaBtn": "Build My Sleep-Inertia-Free Power Nap Plan",
    "resultBadge": "STEP 2 • YOUR ZERO-GROGGINESS POWER NAP PROTOCOL",
    "noteTitle": "My Optimal Power-Nap Window",
    "meterLabel": "Post-Nap Alertness Score",
    "scriptTitle": "20-Min Power Nap / Coffee-Nap Formula",
    "stepsTitle": "3 NASA & Circadian Rules for Crisp Afternoon Naps",
    "stickyTitle": "Pair your 20-minute power nap with soft rain or pink noise?",
    "stickySub": "Open the free Calm Nap Soundscape",
    "stickyBtn": "Play Nap Sound →",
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
    "title": "몽롱함 없는 20분 파워냅 & 커피냅(Nappuccino) 타이밍 설계기 | DopaBrain",
    "metaDesc": "낮잠 자고 일어나면 오히려 머리가 띵하고 밤엔 잠이 안 오나요? 수면 관성(몽롱함)을 피하는 정확한 20분 얕은 수면 창과 오후 2시 컷오프·커피냅 공식을 설계하세요.",
    "kicker": "오후 에너지 · 몽롱함 없는 20분 파워냅 & 커피냅 타이밍 설계기",
    "heroTitle": "몽롱함 없는 20분 파워냅 & 커피냅(Nappuccino) 타이밍 설계기",
    "heroLead": "낮잠 자고 일어나면 오히려 머리가 띵하고 밤엔 잠이 안 오나요? 수면 관성(몽롱함)을 피하는 정확한 20분 얕은 수면 창과 오후 2시 컷오프·커피냅 공식을 설계하세요.",
    "chip1": "5가지 낮잠 실수",
    "chip2": "20분 황금 창",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 오후 낮잠 습관 및 수면 관성 점검 (1 = 개운, 5 = 몽롱함)",
    "step1Title": "낮잠을 자고 난 뒤 오히려 컨디션이 무거워지는 원인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나에게 딱 맞는 오후 2시 전 20분 낮잠 시간대 & 기상 신호 (100% 로컬):",
    "ctaBtn": "내 몽롱함 없는 20분 파워냅 플랜 보기",
    "resultBadge": "2단계 • 수면 관성 제로 파워냅 프로토콜",
    "noteTitle": "내 황금 20분 낮잠 시간대",
    "meterLabel": "기상 개운함 지수",
    "scriptTitle": "바로 쓰는 20분 파워냅 · 커피냅 공식",
    "stepsTitle": "NASA·수면과학이 검증한 개운한 낮잠 3원칙",
    "stickyTitle": "20분 파워냅 동안 잔잔한 빗소리·핑크 노이즈를 틀어 두고 바로 쉬어 볼까요?",
    "stickySub": "무료 파워냅 빗소리·사운드 열기",
    "stickyBtn": "빗소리 열기 →",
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
    "title": "无昏沉20分钟高效午睡与咖啡小憩规划器 | DopaBrain",
    "heroTitle": "无昏沉20分钟午睡与咖啡小憩规划器",
    "heroLead": "午睡起来头更沉，到了深夜反而不困？在本地排查5大常见午睡雷区，精准卡住下午2点前“20分钟不入深睡”的清爽恢复窗口。",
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
    "metaDesc": "每次午睡醒来比睡前还沉重头晕，晚上到了十二点反而睡不着？本地锁定下午2点前的20分钟浅睡窗口与咖啡小憩节奏。",
    "kicker": "昼夜节律能量 • 20分钟午睡与咖啡小憩",
    "chip1": "5大午睡误区",
    "chip2": "20分钟黄金窗",
    "step1Badge": "第 1 步 • 诊断午睡习惯与起床昏沉感（1 = 清醒，5 = 极晕）",
    "step1Title": "是什么让你的午睡经常起反作用？",
    "step1Sub": "回答与时间设定100%仅保存在本地浏览器，绝不外泄。",
    "inputLabel": "选填：最适合我的14点前20分钟午睡时段及醒后见光暗号（100%本地）：",
    "ctaBtn": "生成无昏沉20分钟午睡方案",
    "resultBadge": "第 2 步 • 你的零睡眠惯性高效午睡协议",
    "noteTitle": "我的黄金20分钟午睡窗口",
    "meterLabel": "醒后清醒焕发度",
    "scriptTitle": "20分钟午睡 / 咖啡小憩黄金公式",
    "stepsTitle": "NASA与睡眠医学验证的3条清醒午睡法则",
    "stickyTitle": "想配合柔和雨声或粉红噪音安稳睡个20分钟午觉吗？",
    "stickySub": "打开免费午睡助眠白噪音音景",
    "stickyBtn": "播放午睡音 →"
  },
  "ja": {
    "title": "寝起きだるさゼロの20分パワーナップ＆コーヒーナップ設計 | DopaBrain",
    "heroTitle": "だるさゼロの20分パワーナップ＆コーヒーナップ設計",
    "heroLead": "昼寝で逆に頭が重くなり夜に眠気が来ないのは「深睡眠突入」が原因です。5つの昼寝失敗を点検し、14時前20分でスッキリ起きる手順を組めます。",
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
    "metaDesc": "昼寝のあと余計に重だるくなり夜眠れなくなっていませんか？睡眠慣性を防ぐ14時前の20分ステージ2窓とコーヒーナップ公式を設計します。",
    "kicker": "生体リズム回復 • 20分パワーナップ設計",
    "chip1": "5つの昼寝失敗",
    "chip2": "20分ゴールデン枠",
    "step1Badge": "STEP 1 • 昼寝の習慣と寝起き慣性をチェック（1 = スッキリ、5 = ぐったり）",
    "step1Title": "昼寝のあと余計にだるくなる原因は何ですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：14時前の理想の20分昼寝枠＆起床時の光合図（100% ローカル）：",
    "ctaBtn": "睡眠慣性ゼロの20分昼寝プラン作成",
    "resultBadge": "STEP 2 • だるさゼロのパワーナップ手順",
    "noteTitle": "私の最適20分パワーナップ枠",
    "meterLabel": "目覚めの明晰スコア",
    "scriptTitle": "すぐ使える20分パワーナップ／コーヒーナップ公式",
    "stepsTitle": "NASA・睡眠科学が示すスッキリ昼寝3原則",
    "stickyTitle": "20分パワーナップに穏やかな雨音やピンクノイズを合わせますか？",
    "stickySub": "無料の昼寝用サウンドを開く",
    "stickyBtn": "雨音を再生 →"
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
    "title": "Planificador de Siesta de 20 Minutos Sin Inercia del Sueño | DopaBrain",
    "heroTitle": "Planificador de Siesta Power Nap de 20 Minutos Sin Aturdimiento",
    "heroLead": "¿Te levantas de la siesta más espeso que antes y luego te desvelas a medianoche? Ajusta en local la ventana precisa de 20 min en Fase 2 antes de las 2 PM.",
    "metaDesc": "¿Despiertas de la siesta más pesado y aturdido que antes — y luego no duermes de noche? Fija tu ventana exacta de 20 min antes de las 2 PM en local.",
    "kicker": "ENERGÍA CIRCADIANA • SIESTA RÁPIDA DE 20 MIN",
    "chip1": "5 Errores de Siesta",
    "chip2": "Ventana 20 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TUS HÁBITOS DE SIESTA (1 = DESPEJADO, 5 = ATURDIDO)",
    "step1Title": "¿Qué suele hacer que tu siesta de tarde salga al revés?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Mi horario ideal de siesta de 20 min antes de las 2 PM + luz al despertar (100 % local):",
    "ctaBtn": "Crear mi Plan de Power Nap Sin Aturdimiento",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE SIESTA DE 20 MIN SIN INERCIA",
    "noteTitle": "Mi Ventana Óptima de Siesta Rápida",
    "meterLabel": "Claridad Tras la Siesta",
    "scriptTitle": "Fórmula de Siesta de 20 Min / Coffee-Nap",
    "stepsTitle": "3 Reglas de la NASA y Cronobiología para Siestas Nítidas",
    "stickyTitle": "¿Quieres combinar tu siesta de 20 minutos con lluvia suave o ruido rosa?",
    "stickySub": "Abre gratis el Sonido Calmante para Siesta",
    "stickyBtn": "Sonido Siesta →"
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
    "title": "Planejador de Cochilo Power Nap de 20 Min Sem Groguice | DopaBrain",
    "heroTitle": "Planejador de Power Nap de 20 Minutos Sem Inércia do Sono",
    "heroLead": "Acorda do cochilo da tarde mais lento que antes e perde o sono à noite? Ajuste localmente sua janela de 20 min (Estágio 2) antes das 14h.",
    "metaDesc": "Acorda da soneca da tarde mais grogue e pesado do que antes — e depois não dorme à meia-noite? Trave a janela exata de 20 min antes das 14h localmente.",
    "kicker": "ENERGIA CIRCADIANA • POWER NAP 20 MIN",
    "chip1": "5 Erros no Cochilo",
    "chip2": "Janela de 20 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SEUS HÁBITOS DE COCHILO (1 = DISPOSTO, 5 = GROGUE)",
    "step1Title": "O que costuma fazer seu cochilo da tarde sair pela culatra?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Minha janela ideal de 20 min antes das 14h + luz ao acordar (100 % local):",
    "ctaBtn": "Montar Plano de Power Nap Sem Groguice",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE POWER NAP DE 20 MIN",
    "noteTitle": "Minha Janela Ideal de Cochilo",
    "meterLabel": "Índice de Disposição Pós-Cochilo",
    "scriptTitle": "Fórmula de Power Nap 20 Min / Coffee-Nap",
    "stepsTitle": "3 Regras da NASA e Cronobiologia para Cochilos Nítidos",
    "stickyTitle": "Quer combinar seu cochilo de 20 min com chuva leve ou ruído rosa?",
    "stickySub": "Abra grátis a Paisagem Sonora para Soneca",
    "stickyBtn": "Som Soneca →"
  },
  "de": {
    "title": "20-Minuten-Powernap- & Schlafträgheits-Planer | DopaBrain",
    "heroTitle": "20-Minuten-Powernap- & Coffee-Nap-Planer",
    "heroLead": "Nachmittags zu lang geschlafen und abends wach? Prüfe 5 Nap-Fehler lokal und sichere das punktgenaue 20-Minuten-Leichtschlaf-Fenster vor 14 Uhr.",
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
    "metaDesc": "Nach dem Mittagsschlaf benommener als vorher und nachts um zwölf wach? Finde 5 Nap-Fallen lokal für das exakte 20-Minuten-Fenster vor 14 Uhr.",
    "kicker": "ZIRKADIANE KRAFT • 20-MINUTEN-POWERNAP",
    "chip1": "5 Nap-Fehler",
    "chip2": "20-Min-Fenster",
    "step1Badge": "SCHRITT 1 • MITTAGSSCHLAF-MUSTER PRÜFEN (1 = WACH, 5 = BENOMMEN)",
    "step1Title": "Was lässt deinen Nachmittagsschlaf meist nach hinten losgehen?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein ideales 20-Min-Fenster vor 14 Uhr + Lichtsignal (100 % lokal):",
    "ctaBtn": "Meinen wachmachenden Powernap-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN SCHLAFTRÄGHEITSFREIER POWERNAP",
    "noteTitle": "Mein optimales Powernap-Fenster",
    "meterLabel": "Wachheit nach dem Nap",
    "scriptTitle": "20-Min-Powernap- & Coffee-Nap-Formel",
    "stepsTitle": "3 NASA- & Schlafforschungs-Regeln für klare Powernaps",
    "stickyTitle": "Sanften Regen oder Pink Noise zu deinem 20-Minuten-Nap abspielen?",
    "stickySub": "Kostenlose Nap-Klangkulisse öffnen",
    "stickyBtn": "Nap-Klang →"
  },
  "fr": {
    "title": "Planificateur Micro-Sieste 20 Min & Coffee-Nap | DopaBrain",
    "heroTitle": "Planificateur Micro-Sieste 20 Min & Coffee-Nap",
    "heroLead": "Assommé(e) au réveil de la sieste et incapable de dormir le soir ? Évaluez 5 pièges classiques en local pour caler une pause nette de 20 minutes avant 14h.",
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
    "metaDesc": "Réveillé(e) encore plus vaseux après la sieste puis bloqué(e) à minuit ? Corrigez 5 erreurs en local pour verrouiller la fenêtre exacte de 20 min avant 14h.",
    "kicker": "ÉNERGIE CIRCADIENNE • SIESTE 20 MIN",
    "chip1": "5 pièges sieste",
    "chip2": "Créneau 20 min",
    "step1Badge": "ÉTAPE 1 • ÉVALUER VOS HABITUDES DE SIESTE (1 = FRAIS, 5 = LOURD)",
    "step1Title": "Qu’est-ce qui rend d’habitude vos siestes contre-productives ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est envoyé.",
    "inputLabel": "Optionnel : Mon créneau idéal de 20 min avant 14h + lumière au réveil (100 % local) :",
    "ctaBtn": "Créer mon plan micro-sieste sans lourdeur",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE MICRO-SIESTE 20 MIN",
    "noteTitle": "Mon créneau optimal de sieste éclair",
    "meterLabel": "Clarté après réveil",
    "scriptTitle": "Formule Micro-Sieste 20 min / Coffee-Nap",
    "stepsTitle": "3 règles NASA & sommeil pour une sieste vivifiante",
    "stickyTitle": "Ajouter une pluie douce ou un bruit rose pendant vos 20 minutes ?",
    "stickySub": "Ouvrir l’ambiance sonore sieste gratuite",
    "stickyBtn": "Son sieste →"
  },
  "ru": {
    "title": "Планировщик 20-минутного дневного сна без разбитости | DopaBrain",
    "heroTitle": "Планировщик 20-минутного дневного сна без разбитости",
    "heroLead": "Избегайте инерции сна с окном 20 минут до 14:00 и правилом яркого света.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "20-मिनट पावर नैप और कॉफी-नैप प्लानर | DopaBrain",
    "heroTitle": "20-मिनट पावर नैप और कॉफी-नैप प्लानर",
    "heroLead": "दोपहर 2 बजे से पहले 20 मिनट की सटीक झपकी से सुस्ती के बिना ताज़गी पाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Power Nap 20 Menit Bebas Pusing | DopaBrain",
    "heroTitle": "Perencana Power Nap 20 Menit Bebas Pusing",
    "heroLead": "Hindari bangun lemas dari tidur siang 45 menit dengan jendela 20 menit sebelum jam 2 siang.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Sersemliksiz 20 Dakikalık Power Nap Planlayıcı | DopaBrain",
    "heroTitle": "Sersemliksiz 20 Dakikalık Power Nap Planlayıcı",
    "heroLead": "Saat 14:00 öncesi 20 dakikalık ideal uyku penceresiyle öğleden sonra enerjinizi tazeleyin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "danger_45min_zone",
    "en": "The 45-Minute Trap — Napping 40–60 min and waking straight out of deep slow-wave sleep",
    "ko": "45분 함정 — 깊은 서파 수면에 막 진입한 40~60분 만에 깨어 심하게 몽롱함",
    "zh": "跌入45分钟深睡陷阱 — 睡足40～60分钟正好从深度慢波睡眠中被惊醒，昏沉翻倍",
    "ja": "45分の深い眠り罠 — 40〜60分寝て徐波睡眠の真っ最中に起きひどくぼんやりする",
    "de": "45-Minuten-Falle — Nach 40–60 Min. mitten aus dem Tiefschlaf gerissen aufwachen",
    "fr": "Piège des 45 minutes — Dormir 40–60 min et se réveiller en plein sommeil lent profond",
    "es": "Trampa de los 45 minutos — Dormir 40–60 min y despertar justo en sueño profundo lento",
    "pt": "Armadilha dos 45 minutos — Cochilar 40–60 min e acordar no meio do sono profundo"
  },
  {
    "id": "late_4pm_nap",
    "en": "Late 4–5 PM Napping — Stealing evening adenosine sleep pressure and wrecking midnight sleep",
    "ko": "오후 4~5시 늦은 낮잠 — 밤에 잠들 수면압을 다 써 버려 밤에 말똥말똥함",
    "zh": "下午4–5点才补觉 — 透支夜间腺苷睡眠驱动力，直接毁掉当晚入睡",
    "ja": "16〜17時の遅い昼寝 — 夜の眠気（アデノシン圧）を使い切って深夜に眠れなくなる",
    "de": "Spätes 16–17-Uhr-Nickerchen — Verbraucht Schlafdruck und ruiniert die Nachtruhe",
    "fr": "Sieste tardive à 16h–17h — Épuise la pression d’adénosine et gâche le coucher",
    "es": "Siesta tardía a las 4–5 PM — Robar presión nocturna de adenosina y arruinar la medianoche",
    "pt": "Cochilo tardio às 16h–17h — Roubar pressão de sono noturna e estragar a meia-noite"
  },
  {
    "id": "zero_fall_asleep_pad",
    "en": "No 5-Min Settling Pad — Setting a 20-min timer yet stressing \"I have to fall asleep NOW!\"",
    "ko": "입면 여유 누락 — 20분 타이머를 켜고 \"빨리 자야 해!\" 조급해하다 못 잠",
    "zh": "没留5分钟入睡缓冲 — 一上闹钟定20分钟就焦虑“赶紧睡着！”反而失眠",
    "ja": "5分の入眠余白なし — 20分タイマーと同時に「今すぐ寝なきゃ」と焦って眠れない",
    "de": "Kein 5-Min-Ankommen — 20-Min-Timer stellen und verkrampft „Sofort einschlafen!“ denken",
    "fr": "Zéro sas d’endormissement — Mettre 20 min et stresser de devoir dormir à la seconde",
    "es": "Sin margen de 5 min — Poner 20 min y estresarte pensando «¡tengo que dormirme YA!»",
    "pt": "Sem margem de 5 min — Marcar 20 min e se estressar pensando «preciso apagar AGORA!»"
  },
  {
    "id": "dark_bed_trap",
    "en": "Full Pitch-Black Pajama Trap — Sliding deep under heavy blankets and snoozing 90 minutes",
    "ko": "완전 취침 모드 — 이불 깊이 파고들어 알람을 끄고 90분씩 자 버림",
    "zh": "彻底拉黑钻被窝陷阱 — 钻进厚被子按掉闹钟直接昏睡90分钟",
    "ja": "本気ベッド潜り込み罠 — 暗い部屋で布団をかぶりアラームを止めて90分寝てしまう",
    "de": "Dunkel-Bett-Falle — Unter die dicke Decke kriechen, Schlummer drücken und 90 Min. schlafen",
    "fr": "Piège couette & obscurité — Se glisser sous la couette noire et dormir 90 minutes",
    "es": "Trampa de cama oscura y pijama — Meterte bajo mantas pesadas y dormir 90 minutos",
    "pt": "Armadilha do quarto escuro — Entrar sob cobertores pesados e dormir 90 minutos"
  },
  {
    "id": "zero_wake_light",
    "en": "Staying Horizontal After Alarm — Scrolling on the couch for 15 minutes instead of bright light + water",
    "ko": "기상 후 멍때리기 — 알람 후 빛·물 없이 15분간 누워 폰만 보며 더 처짐",
    "zh": "铃响后赖在原位 — 不见亮光不喝水继续躺沙发刷15分钟手机越刷越困",
    "ja": "起床後に横になったまま — 光も水も取らずソファで15分スマホを見て余計だるくなる",
    "de": "Nach Wecker liegenbleiben — 15 Min. auf dem Sofa scrollen statt Licht und Wasser",
    "fr": "Rester allongé(e) au réveil — Scroller 15 min sur le canapé sans lumière ni eau",
    "es": "Quedarte acostado tras la alarma — Mirar el móvil 15 minutos en vez de luz brillante y agua",
    "pt": "Ficar deitado após o alarme — Rolar celular no sofá em vez de luz clara e água"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Severe Nap Grogginess — Lock 20–25 Min Max Before 2 PM (Or Try a 20-Min Coffee Nap) + Bright Light on Wake",
      "D": "NASA pilot-alertness studies (Rosekind et al.) and sleep-inertia research (Brooks & Lack) show a 10–20 minute nap boosts alertness and memory for 2–3 hours with zero slow-wave grogginess, while 40–60 minute naps wake you mid-deep-sleep.",
      "S": "\"25-min timer (5 min settle + 20 min nap), eyes closed before 2 PM—even quiet non-sleep rest recharges 70% of the benefit.\"",
      "L": [
        "Keep total timer to 20–25 minutes (5 min to settle + 15–20 min Stage-2 rest) and NEVER nap past 2–3 PM.",
        "Optional \"Coffee Nap\" (if caffeine-tolerant before 2 PM): sip a small coffee right before lying down—caffeine kicks in right as your 20-minute alarm rings!",
        "Stand up immediately at the chime, drink cool water, and look at bright daylight for 60 seconds to clear any trace of grogginess."
      ]
    },
    "ko": {
      "T": "낮잠 몽롱함 심함 — 오후 2시 전 20~25분 상한 + 기상 직후 밝은 빛·찬물 1컵을 고정하세요",
      "D": "NASA 조종사 각성 연구와 수면 관성 연구에 따르면 10~20분 얕은 수면(Stage 2) 낮잠은 몽롱함 없이 2~3시간 집중력을 끌어올리는 반면, 40~60분 낮잠은 깊은 수면 도중 깨어 심한 피로를 유발합니다.",
      "S": "\"오후 2시 전 25분 타이머(5분 이완 + 20분 눈 감기). 꼭 깊이 잠들지 않아도 눈 감고 쉬는 것만으로 70% 회복된다.\"",
      "L": [
        "전체 타이머를 20~25분(이완 5분+낮잠 15~20분)으로 고정하고 오후 2~3시 이후엔 낮잠을 피하세요.",
        "선택 커피냅(오후 2시 이전): 눕기 직전 작은 커피를 마시면 20분 뒤 알람이 울릴 때쯤 카페인이 딱 작용해 개운하게 일어납니다.",
        "알람이 울리면 바로 일어나 찬물 한 컵을 마시고 창밖 밝은 빛을 60초 보며 각성 스위치를 켜세요."
      ]
    },
    "zh": {
      "T": "重度午睡后昏沉 — 下午2点前封顶20–25分钟（或搭配咖啡小憩）+ 醒后立刻见亮光",
      "D": "NASA 飞行员警觉性研究（Rosekind 等）与睡眠惯性实验（Brooks & Lack）显示：10～20 分钟 Stage-2 小睡能零昏沉提升随后 2～3 小时专注力；而 40～60 分钟会恰巧在深睡中段被迫醒来。",
      "S": "“14点前定好 25 分钟闹钟（5 分钟静心 + 20 分钟闭眼小睡）——即使没完全睡着，单纯闭目养神也能拿回七成恢复效果。”",
      "L": [
        "总闹钟严格设在 20～25 分钟，且绝对不在下午 2～3 点以后再小睡。",
        "可选“咖啡小憩”（仅限 14 点前且平时喝咖啡习惯者）：躺下前一分钟先快速喝小半杯黑咖啡，20 分钟铃响时咖啡因刚好起效助你清醒！",
        "闹钟一响立刻坐起身站立，喝半杯凉白开水并用 60 秒看窗外自然亮光彻底清零困意。"
      ]
    },
    "ja": {
      "T": "昼寝後の強いぼんやり — 14時前・最大20〜25分（またはコーヒーナップ）＋起床直後の光",
      "D": "NASAパイロット研究および睡眠慣性研究では、10〜20分の浅い睡眠はだるさゼロで2〜3時間の集中力を回復させる一方、40〜60分は深い睡眠途中で起きて逆効果になると証明されています。",
      "S": "「14時前に25分タイマー（入眠準備5分＋昼寝20分）。眠り切れなくても目を閉じて休むだけで7割の回復効果が得られる。」",
      "L": [
        "合計タイマーは20〜25分に固定し、14〜15時以降は昼寝しない。",
        "任意コーヒーナップ（14時前）：横になる直前に少量のコーヒーを飲むと、20分後に起きるタイミングでちょうど覚醒が始まります。",
        "アラームが鳴ったら即座に立ち上がり、冷たい水を飲んで60秒間明るい外の光を見る。"
      ]
    },
    "de": {
      "T": "Starke Nap-Benommenheit — Vor 14 Uhr max. 20–25 Min. + sofort helles Licht danach",
      "D": "NASA-Studien und Schlafträgheits-Forschung belegen: 10–20 Minuten Schlaf heben Aufmerksamkeit für 2–3 Stunden ohne Kater, während 40–60 Minuten direkt im Tiefschlaf wecken.",
      "S": "„25-Minuten-Timer vor 14 Uhr (5 Min. Ankommen + 20 Min. Nap) – selbst ruhiges Dösen ohne Schlaf bringt 70 % Erholung.“",
      "L": [
        "Timer fest auf 20–25 Minuten stellen und NIEMALS nach 14–15 Uhr schlafen.",
        "Optional „Coffee Nap“ (vor 14 Uhr): Vor dem Hinlegen kleinen Kaffee trinken – er wirkt exakt beim 20-Min-Klingeln.",
        "Beim Signal sofort aufstehen, kühles Wasser trinken und 60 Sekunden helles Tageslicht schauen."
      ]
    },
    "fr": {
      "T": "Forte lourdeur post-sieste — Plafonnez à 20–25 min avant 14h + lumière vive",
      "D": "Les études NASA (Rosekind) montrent qu’une sieste de 10 à 20 minutes recharge la vigilance pour 2 à 3 heures sans inertie, alors qu’une sieste de 40 à 60 min coupe le sommeil profond.",
      "S": "« Minuteur de 25 min avant 14h (5 min pour se poser + 20 min de sieste) — même sans dormir à fond, fermer les yeux restaure déjà 70 %. »",
      "L": [
        "Réglez un minuteur total de 20–25 min et ne faites JAMAIS de sieste après 14h–15h.",
        "Option « Coffee Nap » (avant 14h) : buvez un petit café juste avant de fermer les yeux pour vous réveiller net à 20 min.",
        "Levez-vous dès la sonnerie, buvez de l’eau fraîche et regardez la lumière du jour 60 secondes."
      ]
    },
    "es": {
      "T": "Inercia fuerte — Limita a 20–25 min antes de las 2 PM (o Coffee-Nap) + luz al despertar",
      "D": "Estudios de la NASA (Rosekind) y cronobiología (Brooks & Lack) prueban que 10–20 min elevan alerta y memoria 2–3 horas sin aturdimiento, mientras 40–60 min cortan sueño profundo.",
      "S": "«Alarma de 25 min (5 min para soltar + 20 min de reposo) antes de las 2 PM — incluso descansar con ojos cerrados ya recupera el 70 % del beneficio.»",
      "L": [
        "Limita el total a 20–25 minutos (5 min para acomodarte + 15–20 min ligeros) y NUNCA después de las 2–3 PM.",
        "Coffee-Nap opcional (antes de 2 PM): toma un café pequeño justo antes de acostarte; hace efecto justo al sonar la alarma de 20 min.",
        "Levántate al instante al sonar, bebe agua fresca y mira luz natural 60 segundos."
      ]
    },
    "pt": {
      "T": "Groguice alta — Trave em 20–25 min antes das 14h (ou Coffee-Nap) + luz ao acordar",
      "D": "Estudos da NASA (Rosekind) e de inércia do sono (Brooks & Lack) mostram que 10–20 min elevam alerta e memória por 2–3 horas sem groguice, ao contrário de 40–60 min.",
      "S": "«Timer de 25 min (5 min para desacelerar + 20 min de cochilo) antes das 14h — mesmo repousar em silêncio de olhos fechados já entrega 70 % do efeito.»",
      "L": [
        "Mantenha o timer total em 20–25 minutos e NUNCA cochile depois das 14h–15h.",
        "Opcional «Coffee Nap» (antes das 14h): tome um cafezinho logo antes de deitar — a cafeína age exatamente ao tocar o alarme de 20 min.",
        "Levante na hora do toque, beba água fresca e exponha os olhos à luz natural por 60 segundos."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Decent Nap Rhythm — Cap Duration at 25 Min & Add 60-Sec Bright Light on Wake",
      "D": "Stopping before the 30-minute slow-wave boundary keeps afternoons crisp and nights sleepy.",
      "S": "\"Short, early, bright wake-up—afternoon clarity without stealing tonight’s sleep.\"",
      "L": [
        "Rest slightly propped on a couch/chair instead of under deep bed covers.",
        "Remind yourself quiet eyes-closed NSDR works even if you don’t fully drift off.",
        "Track bedtime sleepiness if you nap after 2 PM."
      ]
    },
    "ko": {
      "T": "무난한 낮잠 — 25분 상한과 기상 직후 60초 햇빛만 더하면 훨씬 개운해집니다",
      "D": "30분 깊은 수면 경계선 전에만 끊어도 오후 집중력과 밤 숙면을 모두 지킬 수 있습니다.",
      "S": "\"짧고, 이르고, 밝게 깨기 — 밤잠을 뺏지 않는 깔끔한 오후 충전.\"",
      "L": [
        "깊은 이불 속보다 소파·의자에 살짝 기대어 쉬면 20분 만에 깨기 쉽습니다.",
        "완전히 잠들지 못해도 20분 눈 감기(NSDR)만으로 뇌 피로가 크게 줄어듭니다.",
        "오후 2시 이후 낮잠이 밤잠에 영향을 주는지 3일만 관찰해 보세요."
      ]
    },
    "zh": {
      "T": "午睡节奏接近达标 — 严卡 25 分钟上限加醒后 60 秒见光",
      "D": "只要在 30 分钟深睡临界点前及时起身，就能白天清爽、夜里照样好睡。",
      "S": "“短而早、醒来见亮光——不偷走今晚好眠的完美下午充值。”",
      "L": [
        "尽量半靠在沙发或扶手椅上小憩，不要钻进深黑主卧被窝。",
        "告诉自己就算全程没睡沉，静心闭目 NSDR 也已经大幅减轻脑疲劳。",
        "留心记录若 14 点后才睡是否影响到晚上准时入睡。"
      ]
    },
    "ja": {
      "T": "悪くない昼寝ペース — 25分上限と目覚め直後の60秒自然光を加えよう",
      "D": "30分の深い睡眠ラインの手前で起きられれば、午後の冴えと夜の快眠を両立できます。",
      "S": "「短く、早く、明るい目覚め — 今夜の睡眠を奪わないスマートな充電。」",
      "L": [
        "深い布団に潜らず、ソファやリクライニングで軽く背をもたれて休む。",
        "完全に眠れなくても20分目を閉じるだけで脳疲労は大きく取れると知る。",
        "14時以降に寝た日と夜の寝つきを3日だけ見比べて確認する。"
      ]
    },
    "de": {
      "T": "Solider Nap-Rhythmus — Bei 25 Min. deckeln & 60 Sek. Licht danach",
      "D": "Wer vor der 30-Minuten-Tiefschlafgrenze stoppt, hält Nachmittage wach und Abende müde.",
      "S": "„Kurz, früh, hell aufwachen – Nachmittags-Klarheit ohne Nachtschlafverlust.“",
      "L": [
        "Leichter auf Sofa oder Sessel ruhen statt tief unter der Bettdecke.",
        "Daran denken: Ruhige geschlossene Augen (NSDR) bringen auch ohne tiefen Schlaf starken Effekt.",
        "Beobachten, ob Naps nach 14 Uhr das Einschlafen abends verschieben."
      ]
    },
    "fr": {
      "T": "Bon rythme de sieste — Bornez à 25 min + 60 s de lumière au réveil",
      "D": "S’arrêter avant la barre des 30 minutes préserve la vivacité de l’après-midi et le sommeil du soir.",
      "S": "« Courte, tôt et lumière au réveil — la recharge nette sans voler la nuit. »",
      "L": [
        "Reposez-vous calé(e) sur un canapé ou fauteuil plutôt que sous la grande couette.",
        "Rappelez-vous que fermer les yeux 20 min calme le cerveau même sans dormir profondément.",
        "Observez sur 3 jours si dormir après 14h retarde votre endormissement."
      ]
    },
    "es": {
      "T": "Buen ritmo de siesta — Tope en 25 min + 60s de luz brillante al despertar",
      "D": "Parar antes de la frontera de 30 minutos mantiene tardes nítidas y noches con sueño.",
      "S": "«Corta, temprana y despertar con luz — claridad vespertina sin robar sueño nocturno.»",
      "L": [
        "Descansa algo reclinado en sofá o sillón en vez de meterte bajo edredones.",
        "Recuerda que cerrar los ojos en calma funciona aunque no te duermas del todo.",
        "Vigila si dormir tras las 2 PM retrasa tu sueño nocturno."
      ]
    },
    "pt": {
      "T": "Bom ritmo de soneca — Limite em 25 min e use 60s de luz clara ao acordar",
      "D": "Parar antes da marca de 30 minutos garante tarde produtiva e sono preservado à noite.",
      "S": "«Curto, cedo e despertar iluminado — clareza à tarde sem roubar sono à noite.»",
      "L": [
        "Descanse reclinado no sofá ou poltrona em vez de entrar fundo nos cobertores da cama.",
        "Lembre que descanso calmo de olhos fechados já recarrega mesmo sem apagar totalmente.",
        "Observe se cochilar depois das 14h atrasa sua sonolência à noite."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Precision Power-Napper — Crisp Afternoon Recharge",
      "D": "Your timing and duration hit the circadian sweet spot effortlessly.",
      "S": "\"Twenty intentional minutes unlock three focused afternoon hours.\"",
      "L": [
        "Keep preserving your pre-2 PM window.",
        "Pair wake-up with hydration and light.",
        "Enjoy sustained late-afternoon focus."
      ]
    },
    "ko": {
      "T": "완벽한 파워냅 리듬 — 오후 집중력과 밤 숙면을 모두 챙기고 있습니다",
      "D": "생체 리듬의 황금 시간대와 20분 공식을 정확히 활용하고 있습니다.",
      "S": "\"의도적인 20분 휴식이 오후 3시간의 선명한 집중을 열어 준다.\"",
      "L": [
        "오후 2시 이전 황금 낮잠 창을 계속 유지하세요.",
        "기상 직후 물 한 잔과 빛 쐬기 습관을 이어 가세요.",
        "상쾌한 오후 집중 시간을 만끽하세요."
      ]
    },
    "zh": {
      "T": "精准午睡大师 — 轻松拿下清醒下午",
      "D": "你的小睡时段和长度刚好命中昼夜节律的甜区。",
      "S": "“短短二十分钟，换来一下午三个小时的透亮专注。”",
      "L": [
        "继续稳稳守住下午 2 点前的短憩时间窗。",
        "坚持醒来顺手补水和看自然光。",
        "享受充沛稳定的晚午后高效专注时段。"
      ]
    },
    "ja": {
      "T": "精密パワーナッパー — 理想的な午後充電リズム",
      "D": "タイミングと長さが体内リズムのスイートスポットにぴったり合っています。",
      "S": "「意図的な20分の休息が、午後3時間のクリアな集中をひらいてくれる。」",
      "L": [
        "14時前までの理想的なパワーナップ時間帯を守り続ける。",
        "起きた直後の水分補給と光浴び習慣を続ける。",
        "夕方に向けたクリアで安定した集中力を存分に活かす。"
      ]
    },
    "de": {
      "T": "Präzisions-Powernapper — Sauberer Nachmittags-Recharge",
      "D": "Timing und Dauer treffen genau den zirkadianen Optimalpunkt.",
      "S": "„Zwanzig gezielte Minuten schalten drei wache Nachmittagsstunden frei.“",
      "L": [
        "Dein Fenster vor 14 Uhr konsequent beibehalten.",
        "Aufwachen weiter mit Wasser und Licht koppeln.",
        "Anhaltende Klarheit bis zum Feierabend genießen."
      ]
    },
    "fr": {
      "T": "Micro-sieste maîtrisée — Recharge idéale l’après-midi",
      "D": "Votre horaire et votre durée visent pile le créneau optimal de vigilance.",
      "S": "« Vingt minutes intentionnelles débloquent trois heures de clarté l’après-midi. »",
      "L": [
        "Préservez votre créneau avant 14h.",
        "Conservez hydratation et lumière naturelle au lever.",
        "Profitez d’une concentration nette jusqu’en fin d’après-midi."
      ]
    },
    "es": {
      "T": "Maestro de la siesta corta — Recarga limpia de tarde",
      "D": "Tu horario y duración aciertan con el punto óptimo circadiano sin esfuerzo.",
      "S": "«Veinte minutos conscientes desbloquean tres horas de enfoque limpio.»",
      "L": [
        "Sigue cuidando tu ventana previa a las 2 PM.",
        "Acompaña el despertar con agua y luz natural.",
        "Disfruta una tarde despejada y constante."
      ]
    },
    "pt": {
      "T": "Mestre do Power Nap — Recarga precisa à tarde",
      "D": "Seu horário e duração acertam o ponto ideal do ciclo circadiano sem esforço.",
      "S": "«Vinte minutos bem medidos destravam três horas de foco limpo à tarde.»",
      "L": [
        "Preserve sua janela antes das 14h.",
        "Combine o despertar com hidratação e claridade.",
        "Aproveite foco contínuo até o fim do dia."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_power_nap_planner_v1";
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
      window.gtag('event', "power_nap_planner_complete", {
        tool_slug: "afternoon-power-nap-timer-guide",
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
      var shareUrl = "https://dopabrain.com/portal/tools/afternoon-power-nap-timer-guide.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "afternoon-power-nap-timer-guide",
        filename: "dopabrain-afternoon-power-nap-timer-guide-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#f59e0b",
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
