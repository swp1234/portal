/* Winter & Low-Sunlight Circadian Mood Light Plan
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Winter & Low-Sunlight Circadian Mood Light Plan | DopaBrain",
    "metaDesc": "Feeling sluggish, carb-craving, and hard to wake up when days turn short and gray? Audit 5 winter circadian light gaps locally and design a realistic morning brightness routine.",
    "kicker": "WINTER ENERGY DIP • CIRCADIAN LIGHT ROUTINE",
    "heroTitle": "Winter & Low-Sunlight Circadian Mood Light Plan",
    "heroLead": "Feeling sluggish, carb-craving, and hard to wake up when days turn short and gray? Audit 5 winter circadian light gaps locally and design a realistic morning brightness routine.",
    "chip1": "5 Sunlight Gaps",
    "chip2": "Morning Light Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR LOW-SUNLIGHT & WINTER ENERGY SIGNALS (1 = STEADY, 5 = SLUGGISH)",
    "step1Title": "Which dark-season habits are dampening your daily energy?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My concrete 15-minute outdoor or bright-window morning anchor (100% local):",
    "ctaBtn": "Build My Winter Light & Mood Plan",
    "resultBadge": "STEP 2 • YOUR LOW-SUNLIGHT CIRCADIAN BOOST PLAN",
    "noteTitle": "My Daily Morning Light Anchor",
    "meterLabel": "Circadian Brightness Alignment",
    "scriptTitle": "Cozy Winter Pacing Reframe",
    "stepsTitle": "3 Evidence-Based Moves for Dark, Short Days",
    "stickyTitle": "Want cozy fireplace or gentle morning rain audio for winter focus?",
    "stickySub": "Open the free Cozy Soundscapes & White Noise Mixer",
    "stickyBtn": "Cozy Sounds →",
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
    "title": "겨울철 무기력·일조량 부족 아침 빛 & 활력 루틴 플래너 | DopaBrain",
    "metaDesc": "해가 짧아지고 흐린 날이 늘면서 아침 기상이 힘들고 무기력해지나요? 5가지 겨울철 빛·리듬 공백을 점검하고 현실적인 아침 조도·활력 루틴을 설계하세요.",
    "kicker": "겨울철 기분 저하·일조량 부족 · 아침 빛 루틴 플래너",
    "heroTitle": "겨울철 무기력·일조량 부족 아침 빛 & 활력 루틴 플래너",
    "heroLead": "해가 짧아지고 흐린 날이 늘면서 아침 기상이 힘들고 무기력해지나요? 5가지 겨울철 빛·리듬 공백을 점검하고 현실적인 아침 조도·활력 루틴을 설계하세요.",
    "chip1": "5가지 일조량 공백",
    "chip2": "아침 빛 루틴",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 일조량 부족·겨울 무기력 신호 점검 (1 = 활기참, 5 = 매우 처짐)",
    "step1Title": "해가 짧은 계절에 에너지와 기분을 가장 크게 가라앉히는 요인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 매일 오전 실천할 15분 야외 산책 또는 밝은 창가 빛 앵커 (100% 로컬):",
    "ctaBtn": "내 겨울 아침 빛·활력 루틴 만들기",
    "resultBadge": "2단계 • 일조량 부족 극복 아침 빛 프로토콜",
    "noteTitle": "나의 매일 아침 빛 노출 앵커",
    "meterLabel": "생체시계 빛 정렬 지수",
    "scriptTitle": "어두운 계절을 지혜롭게 보내는 문장",
    "stepsTitle": "짧고 흐린 겨울날 활력을 지키는 3단계",
    "stickyTitle": "겨울날 포근한 장작불 소리나 잔잔한 배경음으로 집중과 휴식을 더해 볼까요?",
    "stickySub": "무료 화이트노이즈·포근한 사운드 믹서 열기",
    "stickyBtn": "포근한 소리 →",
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
    "title": "冬季与少日照季昼夜节律光照提神计划 | DopaBrain",
    "heroTitle": "冬季与少日照季昼夜节律光照情绪计划",
    "heroLead": "天短阴沉时一早醒不来、下午四点天黑就想昏睡还总想吃高碳水？在本地梳理5大冬季光照缺口，设置起床后1小时户外日光或亮窗补光锚点。",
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
    "metaDesc": "天黑得早、阴冷少光的时候总觉得浑身发懒、嗜碳水、早起极度困难？在本地排查5大冬季昼夜节律光照缺口，搭好早间日光与午间节律补光计划。",
    "kicker": "冬季低落应对 • 昼夜节律光照提神方案",
    "chip1": "5大日照缺口",
    "chip2": "晨间光照锚点",
    "step1Badge": "第 1 步 • 检视近期少日照与冬季低能量信号（1 = 稳定，5 = 犯困发沉）",
    "step1Title": "暗沉短日照季节的哪些习惯正在拉低你的白日精力？",
    "step1Sub": "全部评估与晨间户外小计划只存在当前浏览器本地，绝无泄露。",
    "inputLabel": "选填：我明早起床后15分钟到户外或坐在亮窗边的具体小动作（100%本地）：",
    "ctaBtn": "生成我的冬季光照与情绪提振计划",
    "resultBadge": "第 2 步 • 你的少日照季昼夜节律提振方案",
    "noteTitle": "我的每日晨间采光锚点",
    "meterLabel": "昼夜光节律对齐度",
    "scriptTitle": "接纳冬季慢节拍的温柔视角重塑",
    "stepsTitle": "应对阴冷短昼日的3个循证光照节律招式",
    "stickyTitle": "想在冬日工作时搭配壁炉炉火或轻雨白噪音陪伴专注吗？",
    "stickySub": "打开免费温暖声景与白噪音混音器",
    "stickyBtn": "温暖声音 →"
  },
  "ja": {
    "title": "冬の低日照・季節性気分落ち込み対策「朝の光」リズム計画 | DopaBrain",
    "heroTitle": "冬の低日照 体内時計＆気分リセット計画",
    "heroLead": "日照時間が短い季節にだるさや朝のだる重さが続く？5つの冬の光不足トリガーをローカル診断し、起床60分以内の屋外光と温かい社会的リズムを整えます。",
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
    "metaDesc": "日が短く曇りがちになると、朝起きられない・炭水化物が止まらない・夕方16時に眠気が来ませんか？5つの冬の日照ギャップをローカル点検し現実的な朝の光ルーティンを設計。",
    "kicker": "冬のエネルギー対策 • サーカディアン光ルーティン",
    "chip1": "5つの日照ギャップ",
    "chip2": "朝の光ルーティン",
    "step1Badge": "STEP 1 • 冬・低日照シーズンのエネルギー低下サインを確認（1 = 安定、5 = だるい）",
    "step1Title": "日が短い季節のどの習慣が一番日中の元気を奪っていますか？",
    "step1Sub": "回答や計画メモはお使いのブラウザ内のみで処理されます。",
    "inputLabel": "任意：明朝から始める15分の屋外または明るい窓際アンカー（100%ローカル）：",
    "ctaBtn": "冬の光＆気分リズムプランを作る",
    "resultBadge": "STEP 2 • 低日照シーズンの体内時計ブースト計画",
    "noteTitle": "毎日の朝の光アンカー",
    "meterLabel": "サーカディアン光同調度",
    "scriptTitle": "冬のペースを受け入れる優しいリフレーミング",
    "stepsTitle": "日照の少ない季節を乗り切る研究ベースの3ステップ",
    "stickyTitle": "冬の集中時間に心地よい焚き火や雨音を流しませんか？",
    "stickySub": "無料の心地よい環境音・ホワイトノイズを開く",
    "stickyBtn": "環境音を再生 →"
  },
  "es": {
    "title": "Plan de Luz Circadiana y Ánimo en Invierno de Poca Luz | DopaBrain",
    "metaDesc": "¿Sin energía, con antojos y costándote despertar cuando los días son cortos y grises? Audita 5 huecos de luz invernal en local y crea una rutina real matinal.",
    "kicker": "BAJÓN INVERNAL • RUTINA DE LUZ CIRCADIANA",
    "heroTitle": "Plan de Luz Circadiana y Ánimo para Invierno Gris",
    "heroLead": "¿Cuesta activar el cuerpo cuando oscurece temprano y falta sol? Evalúa 5 brechas circadianas de luz en local y arma una rutina matinal realista.",
    "chip1": "5 Brechas de Sol",
    "chip2": "Plan Luz Matinal",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA SEÑALES DE POCA LUZ INVERNAL (1 = ESTABLE, 5 = LENTO)",
    "step1Title": "¿Qué hábitos de días oscuros están apagando tu energía diaria?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Mi ancla concreta de 15 minutos afuera o junto a ventana luminosa (100% local):",
    "ctaBtn": "Crear Mi Plan de Luz y Ánimo",
    "resultBadge": "PASO 2 • TU PLAN CIRCADIANO PARA DÍAS DE POCA LUZ",
    "noteTitle": "Mi Ancla Matinal Diaria de Luz",
    "meterLabel": "Alineación de Luminosidad Circadiana",
    "scriptTitle": "Reencuadre Acogedor del Ritmo Invernal",
    "stepsTitle": "3 Pasos con Evidencia para Días Cortos y Oscuros",
    "stickyTitle": "¿Quieres audio cálido de chimenea o lluvia suave en mañanas grises?",
    "stickySub": "Abre gratis el Mezclador de Ruido Blanco y Sonidos",
    "stickyBtn": "Sonidos Cálidos →",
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
    "title": "Plano de Luz Circadiana e Humor para Inverno Cinzento | DopaBrain",
    "metaDesc": "Sentindo moleza, vontade de doces e dificuldade para acordar em dias curtos e nublados? Audite 5 brechas de luz no navegador e monte rotina matinal realista.",
    "kicker": "QUEDA DE INVERNO • ROTINA DE LUZ CIRCADIANA",
    "heroTitle": "Plano de Luz Circadiana e Humor em Dias de Pouco Sol",
    "heroLead": "Cansaço extra e falta de ânimo quando o dia encurta e fica cinzento? Avalie 5 brechas de luz no navegador e crie uma âncora matinal fácil.",
    "chip1": "5 Brechas de Sol",
    "chip2": "Plano de Luz Matinal",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE SINAIS DE POUCA LUZ (1 = FIRME, 5 = LENTO)",
    "step1Title": "Quais hábitos de dias escuros estão baixando sua disposição diária?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Minha âncora prática de 15 minutos fora ou perto de janela clara (100% local):",
    "ctaBtn": "Montar Meu Plano de Luz e Ânimo",
    "resultBadge": "PASSO 2 • SEU PLANO CIRCADIANO PARA DIAS DE POUCA LUZ",
    "noteTitle": "Minha Âncora Diária de Luz Matinal",
    "meterLabel": "Alinhamento de Claridade Circadiana",
    "scriptTitle": "Reenquadramento Acolhedor do Ritmo Sazonal",
    "stepsTitle": "3 Passos com Evidência para Dias Curtos e Nublados",
    "stickyTitle": "Quer som calmo de lareira ou chuva suave para focar melhor?",
    "stickySub": "Abra grátis o Mixer de Ruído Branco e Sons",
    "stickyBtn": "Sons Acolhedores →",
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
    "title": "Winter-Tief & wenig Sonne: Morgenlicht-Plan | DopaBrain",
    "heroTitle": "Winter-Stimmung & Morgenlicht-Plan bei wenig Sonne",
    "heroLead": "Graue Tage machen antriebslos und um 16 Uhr müde? Analysiere 5 Winter-Lücken lokal und verankere realistisches Morgenlicht samt Tagesrhythmus.",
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
    "metaDesc": "Wenn die Tage kurz und grau werden: träge, Heißhunger auf Kohlenhydrate und kaum aus dem Bett? Prüfe 5 Winter-Lichtlücken lokal für eine klare Morgenlicht-Routine.",
    "kicker": "WINTER-ENERGIE • ZIRKADIANE LICHTROUTINE",
    "chip1": "5 Lichtlücken",
    "chip2": "Morgenlicht-Plan",
    "step1Badge": "SCHRITT 1 • WINTER-ENERGIE PRÜFEN (1 = STABIL, 5 = SCHLAPP)",
    "step1Title": "Welche Gewohnheiten der dunklen Monate drücken deine Tageskraft?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein fester 15-Min-Anker draußen oder am hellen Fenster (100 % lokal):",
    "ctaBtn": "Meinen Winterlicht-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN ZIRKADIANER WINTER-BOOST-PLAN",
    "noteTitle": "Mein täglicher Morgenlicht-Anker",
    "meterLabel": "Zirkadiane Licht-Ausrichtung",
    "scriptTitle": "Entspannter Winter-Rhythmus-Satz",
    "stepsTitle": "3 erforschte Strategien für kurze, dunkle Tage",
    "stickyTitle": "Gemütliches Kamin- oder Regenrauschen für den Winterfokus?",
    "stickySub": "Kostenlosen Sound-Mixer öffnen",
    "stickyBtn": "Gemütliche Sounds →"
  },
  "fr": {
    "title": "Hiver & Manque de Lumière : Plan Rythme et Moral | DopaBrain",
    "heroTitle": "Plan Lumière & Moral pour l’Hiver et les Jours Courts",
    "heroLead": "Les journées sombres cassent votre élan dès 16 h ? Auditez 5 habitudes hivernales en local et recalez votre horloge interne dès le matin.",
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
    "metaDesc": "Fatigue, envies de glucides et réveil difficile quand les jours raccourcissent ? Auditez 5 déficits de lumière en local et bâtissez une routine matinale lumineuse.",
    "kicker": "BAISSE HIVERNALE • ROUTINE LUMIÈRE CIRCADIENNE",
    "chip1": "5 déficits lumière",
    "chip2": "Plan lumière matin",
    "step1Badge": "ÉTAPE 1 • MESURER L’IMPACT DES JOURS COURTS (1 = STABLE, 5 = RALENTI)",
    "step1Title": "Quelles habitudes de saison sombre freinent votre énergie ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Mon ancrage concret de 15 min dehors ou près d’une fenêtre (100 % local) :",
    "ctaBtn": "Créer mon plan lumière d’hiver",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE CIRCADIEN BASSE LUMINOSITÉ",
    "noteTitle": "Mon ancrage lumière du matin",
    "meterLabel": "Alignement lumière circadien",
    "scriptTitle": "Recadrage doux pour respecter le rythme hivernal",
    "stepsTitle": "3 gestes validés pour traverser les journées courtes et grises",
    "stickyTitle": "Envie d’un feu de cheminée doux ou d’une pluie calme pour travailler l’hiver ?",
    "stickySub": "Ouvrir le mixeur d’Ambiances & Bruit Blanc gratuit",
    "stickyBtn": "Sons cosy →"
  },
  "ru": {
    "title": "План утреннего света для зимнего тонуса | DopaBrain",
    "heroTitle": "План утреннего света для зимнего тонуса",
    "heroLead": "Закройте 5 зимних дефицитов дневного света с помощью простой утренней рутины.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "विंटर लो-सनलाइट मूड व लाइट प्लानर | DopaBrain",
    "heroTitle": "विंटर लो-सनलाइट मूड व लाइट प्लानर",
    "heroLead": "कम धूप वाले दिनों की 5 सर्केडियन कमियां जांचें और सुबह की ऊर्जा रूटीन बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Rencana Cahaya Pagi & Mood Musim Mendung | DopaBrain",
    "heroTitle": "Rencana Cahaya Pagi & Mood Musim Mendung",
    "heroLead": "Audit 5 celah ritme sirkadian kurang cahaya dan bangun rutinitas pagi yang segar.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Kış Mevsimi Gün Işığı ve Enerji Planı | DopaBrain",
    "heroTitle": "Kış Mevsimi Gün Işığı ve Enerji Planı",
    "heroLead": "Kısa kış günlerindeki 5 ışık boşluğunu ölçün ve sabah enerji rutininizi kurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "dark_wakeups",
    "en": "Pitch-Dark Wakeups — Rolling out of bed in dim light with zero bright cues until noon",
    "ko": "어두운 기상 — 정오가 될 때까지 흐릿한 실내등 아래서만 지냄",
    "zh": "摸黑起床无亮光——在昏暗室内起床直到中午都没见过像样的强光信号",
    "ja": "真っ暗な目覚め — 昼頃まで強い光を見ないまま薄暗い室内で過ごしてしまう",
    "de": "Dunkles Aufwachen — Im Halbdunkel aufstehen ohne helles Licht bis mittags",
    "fr": "Réveil dans le noir — Rester en lumière tamisée jusqu’à midi sans vrai signal lumineux",
    "es": "Despertar en Penumbra — Salir de la cama a oscuras sin señal luminosa hasta mediodía",
    "pt": "Acordar no Escuro — Levantar em luz fraca sem sinal luminoso claro até meio-dia"
  },
  {
    "id": "indoor_all_day",
    "en": "Zero Outdoor Sky Time — Working indoors from sunrise to sunset without stepping outside",
    "ko": "야외 자연광 0분 — 출근부터 퇴근까지 실내에만 있어 하늘 빛을 못 봄",
    "zh": "全天憋在室内零天光——从日出到天黑一直在室内，一整天没迈出户外看天",
    "ja": "終日インドア生活 — 日の出から日没まで室内だけで一度も空の下に出ていない",
    "de": "Ganztags drinnen — Von Sonnenauf- bis Untergang keinen Schritt ins Freie",
    "fr": "Intérieur toute la journée — Du lever au coucher du soleil sans sortir voir le ciel",
    "es": "Cero Cielo Abierto — Trabajar bajo techo del amanecer al ocaso sin salir un minuto",
    "pt": "Zero Céu Aberto — Ficar dentro de casa ou escritório do nascer ao pôr do sol"
  },
  {
    "id": "hibernation_sleep",
    "en": "Weekend Oversleep Drift — Sleeping 2–3 hours later on weekends, worsening Monday fog",
    "ko": "주말 과수면 밀림 — 주말마다 2~3시간 늦게 일어나 월요일 멍함이 심해짐",
    "zh": "周末暴睡越睡越晕——周末多睡2–3小时，把周一早晨直接变成昏沉时差",
    "ja": "週末の寝だめ時差ボケ — 土日に2〜3時間遅く起きて月曜のだるさを悪化させる",
    "de": "Wochenend-Verschiebung — Am Wochenende 2–3 Std. länger schlafen mit Montags-Nebel",
    "fr": "Décalage du week-end — Dormir 2 à 3 h plus tard le week-end et subir le brouillard du lundi",
    "es": "Desfase del Fin de Semana — Dormir 2–3 horas más sábado y domingo agravando la niebla del lunes",
    "pt": "Atraso no Fim de Semana — Dormir 2–3 horas a mais sábado e domingo piorando a segunda"
  },
  {
    "id": "cozy_isolation",
    "en": "Winter Social Hibernation — Canceling plans because cold dark evenings make leaving home hard",
    "ko": "겨울 사회적 동면 — 춥고 어두워 약속을 다 미루고 집에만 머무름",
    "zh": "冬日猫冬孤立——天一冷天一黑就取消所有外出见面，宅着宅着情绪往下掉",
    "ja": "冬の引きこもり孤立 — 寒くて暗い夜を理由に人との予定を全部断り孤立していく",
    "de": "Winter-Isolation — Abends wegen Kälte und Dunkelheit alle Treffen absagen",
    "fr": "Repli d’hiver — Annuler toutes les sorties à cause du froid et de la nuit précoce",
    "es": "Hibernación Social — Cancelar salidas porque el frío nocturno complica salir de casa",
    "pt": "Hibernação Social — Cancelar encontros porque sair no frio à noite dá preguiça"
  },
  {
    "id": "afternoon_slump",
    "en": "4 PM Sunset Crash — Feeling like bedtime at 5 PM as soon as the sky turns dark",
    "ko": "오후 5시 방전 — 해가 일찍 지면 오후 5시부터 밤처럼 에너지가 뚝 떨어짐",
    "zh": "下午四点天黑断电——刚到傍晚五点天一暗就觉得像深夜该睡觉一样犯困",
    "ja": "16時日没の失速 — 外が暗くなった途端、夕方17時なのに深夜のような眠気が来る",
    "de": "16-Uhr-Einbruch — Sobald es dunkel wird, fühlt sich 17 Uhr wie Schlafenszeit an",
    "fr": "Coup de barre à 16 h — Dès que le ciel noircit, avoir envie de dormir dès 17 h",
    "es": "Bajón de Ocaso a las 16:00 — Sentir ganas de acostarte a las 17:00 en cuanto oscurece",
    "pt": "Queda às 16h ao Escurecer — Sentir vontade de dormir às 17h assim que o céu fecha"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Deep Winter Circadian Drift — Anchor Bright Morning Light Within 60 Min of Waking",
      "D": "Even an overcast winter sky delivers 5,000–10,000 lux outdoors—over 10× brighter than typical indoor bulbs (~300 lux). Morning light triggers an immediate cortisol-awakening pulse and sets your melatonin timer 14–16 hours later.",
      "S": "\"My body isn’t lazy in winter—it’s simply hungry for morning brightness and warm rhythm.\"",
      "L": [
        "Step outdoors for 15–20 minutes within an hour of waking (even under clouds) or sit directly beside a bright window.",
        "Turn on crisp bright overhead/task lights until 2 PM, then shift to warm cozy lamps after sunset.",
        "Schedule one warm daytime social anchor (lunch walk or coffee) so dark evenings do not isolate you."
      ]
    },
    "ko": {
      "T": "겨울철 리듬 저하 심함 — 기상 1시간 이내 \"밝은 아침 빛\"을 최우선 앵커로 세팅하세요",
      "D": "흐린 겨울 하늘이라도 야외 조도는 5,000~10,000럭스로 일반 실내 조명(300럭스)보다 10배 이상 밝습니다. 기상 1시간 이내 야외 빛 15분만 쬐어도 낮 활력과 밤 숙면 리듬이 뚜렷하게 살아납니다.",
      "S": "\"겨울에 처지는 건 게을러서가 아니라 내 생체시계가 아침 햇빛과 따뜻한 리듬을 원하고 있기 때문이야.\"",
      "L": [
        "흐린 날이라도 기상 1시간 이내에 15~20분 밖을 걷거나 밝은 창가 바로 옆에 앉으세요.",
        "오후 2시까지는 실내를 밝게 유지하고 해가 진 뒤에는 따뜻한 간접등으로 전환하세요.",
        "저녁 외출이 부담스러운 겨울에는 낮 점심 산책이나 커피 약속 1개를 의도적으로 넣으세요."
      ]
    },
    "zh": {
      "T": "显著冬季节律漂移 — 醒后60分钟内立即接收晨间明亮自然光",
      "D": "即便冬季大阴天，户外自然光也高达 5,000–10,000 勒克斯——比普通室内灯光（~300勒克斯）亮10倍以上！晨间照光能立刻触发唤醒皮质醇脉冲，并替今晚14–16小时后的褪黑素定时。",
      "S": "“冬天身体不是变懒了，只是特别渴望清晨的亮光和温暖规律的节奏。”",
      "L": [
        "醒后1小时内到户外待15–20分钟（就算阴天云层厚也完全有效！）或者紧挨着大亮窗边坐下喝水。",
        "下午2点前放心开亮堂偏清爽的室内工作灯，日落后再切回柔和暖色小夜灯。",
        "每周故意把一次见朋友约在白天（午休散步或上午喝杯热咖啡），避免天黑让人越宅越孤单。"
      ]
    },
    "ja": {
      "T": "冬の体内時計ズレ強 — 起床60分以内に「屋外の朝の光」をしっかり浴びる",
      "D": "冬の曇り空でも屋外には5,000〜10,000ルクスの光量があり、室内照明（約300ルクス）の10倍以上です。朝の光が覚醒のコルチゾールを立ち上げ、14〜16時間後の夜メラトニンタイマーをセットします。",
      "S": "「冬に身体が重いのは怠けじゃない——ただ朝の明るさと温かなリズムを求めているだけ。」",
      "L": [
        "起床から1時間以内に15〜20分外に出る（曇りの日でも絶大な効果があります）か、明るい窓際すぐ横に座る。",
        "14時までは室内の明るい作業照明をしっかり点け、日没後に暖かい間接照明へ切り替える。",
        "寒い夜に孤立しないよう、ランチ散歩や昼のコーヒーなど「日中のお誘い」を意識的に入れる。"
      ]
    },
    "de": {
      "T": "Deutliche Winter-Drift — Binnen 60 Min nach dem Aufwachen helles Morgenlicht tanken",
      "D": "Selbst ein grauer Winterhimmel liefert draußen 5.000–10.000 Lux – über 10× heller als Innenlampen (~300 Lux). Morgenlicht setzt den wachen Puls und den Melatonin-Timer 14–16 Std. später.",
      "S": "„Mein Körper ist im Winter nicht faul – er hungert schlicht nach Morgenlicht und warmem Rhythmus.“",
      "L": [
        "Innerhalb einer Stunde nach dem Aufwachen 15–20 Min rausgehen (auch bei Wolken!) oder direkt ans helle Fenster setzen.",
        "Bis 14 Uhr klares helles Arbeitslicht nutzen, nach Sonnenuntergang auf warme Lampen wechseln.",
        "Einen sozialen Kontakt bewusst auf den Tag legen (Mittags-Spaziergang oder Kaffee), damit dunkle Abende nicht isolieren."
      ]
    },
    "fr": {
      "T": "Forte dérive hivernale — Prenez une vive lumière matinale dans les 60 min après le réveil",
      "D": "Même un ciel couvert d’hiver offre 5 000 à 10 000 lux dehors — soit 10× plus que les ampoules d’intérieur (~300 lux). La lumière du matin déclenche l’éveil et règle la mélatonine 14–16 h plus tard.",
      "S": "« Mon corps n’est pas paresseux en hiver — il a juste faim de lumière matinale et de rythme chaleureux. »",
      "L": [
        "Sortez 15–20 min dans l’heure suivant le réveil (même sous les nuages) ou installez-vous juste devant une fenêtre lumineuse.",
        "Gardez un éclairage vif jusqu’à 14 h puis passez aux lampes chaudes après le coucher du soleil.",
        "Planifiez un moment social de jour (marche de midi ou café) pour ne pas vous isoler le soir."
      ]
    },
    "es": {
      "T": "Desfase Circadiano Invernal — Busca Luz Matinal en los Primeros 60 Minutos",
      "D": "Incluso un cielo nublado de invierno entrega 5,000–10,000 lux afuera: más de 10 veces la luz interior (~300 lux). La luz matinal activa el pulso de despertar y programa la melatonina 14–16 horas después.",
      "S": "\"Mi cuerpo no es perezoso en invierno: simplemente pide brillo matinal y un ritmo más cálido.\"",
      "L": [
        "Sal al exterior 15–20 minutos dentro de la primera hora tras despertar (aunque esté nublado) o siéntate junto a ventana clara.",
        "Usa luz clara de trabajo hasta las 14:00 y cambia a lámparas cálidas tras el atardecer.",
        "Fija un contacto social diurno cálido (caminata o café) para que las tardes oscuras no aíslen."
      ]
    },
    "pt": {
      "T": "Desvio Circadiano Forte — Pegue Luz Matinal nos Primeiros 60 Minutos",
      "D": "Mesmo nublado, o céu externo entrega 5.000–10.000 lux — mais de 10x a luz interna (~300 lux). Luz matinal dispara o pulso de alerta e marca a melatonina 14–16h depois.",
      "S": "\"Meu corpo não é preguiçoso em dias cinzentos — ele só pede claridade matinal e ritmo mais quente.\"",
      "L": [
        "Vá lá fora por 15–20 minutos até uma hora após acordar (mesmo nublado) ou sente perto de janela bem clara.",
        "Use luz clara até as 14h e troque para abajures mornos após o pôr do sol.",
        "Marque um contato social diurno leve (almoço ou café) para não se isolar à noite."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Seasonal Dip — Protect Morning Light & Midday Movement",
      "D": "You handle shorter days reasonably well; pairing midday outdoor light with steady wake times prevents the late-afternoon slump.",
      "S": "\"Ten minutes of winter sky at lunch keeps my whole afternoon brighter.\"",
      "L": [
        "Keep wake time within 60 minutes on weekends to avoid winter social jet lag.",
        "Take a brisk 10-minute outdoor loop right around solar noon.",
        "Create one cozy evening ritual (warm tea, music, blanket) you genuinely enjoy."
      ]
    },
    "ko": {
      "T": "가벼운 계절 저하 — 오전 자연광과 점심 10분 걷기만 지켜도 활기가 돌아옵니다",
      "D": "짧은 해에도 비교적 잘 적응하고 있습니다. 점심시간 10분 야외 산책과 주말 기상 시각 유지(±1시간 이내)만 챙기면 오후 방전을 막을 수 있습니다.",
      "S": "\"점심때 10분 겨울 하늘을 보는 것만으로 오후 전체가 훨씬 맑아진다.\"",
      "L": [
        "주말 기상 시각을 평일 대비 1시간 이내로 유지해 월요일 시차 피로를 막으세요.",
        "해가 가장 높은 점심 무렵 10분 야외 산책을 고정 루틴으로 두세요.",
        "따뜻한 차·음악·조명처럼 어두운 겨울 저녁을 즐기는 나만의 코지 의식을 만드세요."
      ]
    },
    "zh": {
      "T": "轻度季节乏力 — 守住晨间光与中午户外散步",
      "D": "你对短昼天的适应还算稳；加上午间短时阳光散步与固定起床时间就能挡住傍晚犯困。",
      "S": "“中午晒10分钟冬日天空，就能照亮我整段下午精神头。”",
      "L": [
        "周末起床时间与平时相差控制在60分钟内，避开冬季社交时差。",
        "正午阳光最好时下楼快走10分钟晒晒日光。",
        "安排一个每天傍晚期待的小暖仪式（热茶、舒缓音乐、厚毛毯）。"
      ]
    },
    "ja": {
      "T": "軽い季節の落ち込み — 朝の光＋昼休みの外歩きをキープ",
      "D": "短い日照への適応力は悪くありません。昼の屋外光と起床リズムの固定で夕方の失速を防げます。",
      "S": "「ランチ時の10分間の冬の空が、午後全体を明るく保つ。」",
      "L": [
        "休日の起床時刻も平日と60分以内の差に収めて冬の時差ボケを防ぐ。",
        "日差しが一番高い正午前後に10分だけ外を早歩きする。",
        "夜が来るのが楽しみになる心地よい冬の習慣（温かいお茶・音楽・毛布）を用意する。"
      ]
    },
    "de": {
      "T": "Leichtes Winter-Tief — Morgenlicht & Mittagsbewegung schützen",
      "D": "Du kommst ordentlich durch kurze Tage; Mittagslicht und stabile Aufstehzeiten verhindern den Spätnachmittagsknick.",
      "S": "„Zehn Minuten Winterhimmel mittags halten meinen ganzen Nachmittag hell.“",
      "L": [
        "Aufstehzeit am Wochenende binnen 60 Min halten gegen Winter-Jetlag.",
        "Um die Mittagszeit 10 Min zügig an der frischen Luft drehen.",
        "Ein schönes Abendritual pflegen (Tee, Musik, Decke)."
      ]
    },
    "fr": {
      "T": "Léger coup de mou saisonnier — Protégez lumière du matin et marche de midi",
      "D": "Vous gérez assez bien les jours courts ; un peu de ciel à midi et un réveil stable coupent la baisse de 16 h.",
      "S": "« Dix minutes de ciel d’hiver à midi éclairent tout mon après-midi. »",
      "L": [
        "Gardez le lever du week-end à moins de 60 min d’écart pour éviter le décalage social.",
        "Marchez 10 min dehors vers midi solaire.",
        "Créez un rituel cosy du soir (tisane chaude, musique, plaid) vraiment agréable."
      ]
    },
    "es": {
      "T": "Bajón Estacional Leve — Protege Luz Matinal y Movimiento al Mediodía",
      "D": "Llevas bien los días cortos; sumar luz exterior al mediodía con despertar estable evita el bajón de media tarde.",
      "S": "\"Diez minutos de cielo invernal al almuerzo iluminan toda mi tarde.\"",
      "L": [
        "Mantén el despertar del fin de semana dentro de 60 minutos para evitar jet lag social.",
        "Da una caminata viva de 10 minutos al aire libre cerca del mediodía.",
        "Crea un ritual acogedor al final del día (té tibio, manta, audio calmo)."
      ]
    },
    "pt": {
      "T": "Queda Sazonal Leve — Proteja Luz da Manhã e Movimento ao Meio-Dia",
      "D": "Você lida bem com dias curtos; juntar luz externa no almoço e horário firme ao acordar evita a queda da tarde.",
      "S": "\"Dez minutos de céu aberto no almoço clareiam toda a minha tarde.\"",
      "L": [
        "Mantenha o despertar do fim de semana em até 60 min do dia útil.",
        "Faça uma caminhada leve de 10 minutos fora perto do meio-dia.",
        "Crie um ritual gostoso à noite (chá quente, manta, música calma)."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Strong Seasonal Resilience — Balanced Light & Cozy Rhythm",
      "D": "Your light and movement habits keep winter energy remarkably steady. Keep savoring the slower, cozier cadence of the season.",
      "S": "\"Bright mornings and cozy evenings make every season energizing.\"",
      "L": [
        "Keep your morning outdoor light walk active through the darkest weeks.",
        "Stay connected with friends via warm indoor gatherings or daytime walks.",
        "Consult a clinician if persistent low mood lasts weeks despite strong light habits."
      ]
    },
    "ko": {
      "T": "탄탄한 계절 회복력 — 밝은 낮과 포근한 밤의 조화가 아주 좋습니다",
      "D": "빛 노출과 움직임 루틴 덕분에 겨울철에도 에너지가 매우 안정적입니다. 지금의 좋은 리듬을 유지하며 계절 특유의 포근함을 즐기세요.",
      "S": "\"밝은 아침과 포근한 저녁이 어떤 계절에도 단단한 활력을 만들어 준다.\"",
      "L": [
        "해가 가장 짧은 몇 주 동안 아침 야외 빛 루틴을 꾸준히 이어 가세요.",
        "따뜻한 실내 모임이나 낮 산책으로 사람들과의 온기를 유지하세요.",
        "만약 생활 습관 개선에도 깊은 우울감이 수주 지속되면 전문가 상담을 받아 보세요."
      ]
    },
    "zh": {
      "T": "很棒的季节韧性 — 亮光节奏与冬日惬意兼顾",
      "D": "你的采光与作息习惯把冬日能量守得相当稳健，尽情享受慢下来又暖融融的季节韵律吧。",
      "S": "“明亮的清晨加上温暖的夜晚，让四季每一天都有滋有味。”",
      "L": [
        "在黑夜最长的几周也坚持早晨出门迎光走几步。",
        "多安排温暖室内小聚或白天散步和好友保持联系。",
        "若做到位仍连续数周持续情绪极度低落，记得及时找专业医生咨询评估。"
      ]
    },
    "ja": {
      "T": "強い季節レジリエンス — 光と温もりの良いバランス",
      "D": "光と運動の習慣が冬のエネルギーを見事に支えています。この季節ならではの穏やかさを味わってください。",
      "S": "「明るい朝と心地よい夜があれば、どの季節も力になる。」",
      "L": [
        "一番日が短い数週間も朝の屋外散歩を途切れさせずに続ける。",
        "昼の散歩や温かい室内集まりで友人との繋がりを保つ。",
        "光習慣を続けても数週間以上気分の落ち込みが続く場合は専門医へ相談を。"
      ]
    },
    "de": {
      "T": "Starke saisonale Resilienz — Gutes Licht & gemütlicher Takt",
      "D": "Deine Licht- und Bewegungsgewohnheiten halten die Winterkraft erstaunlich stabil.",
      "S": "„Helle Morgen und gemütliche Abende machen jede Jahreszeit stark.“",
      "L": [
        "Morgendliche Frischluft-Runde durch die dunkelsten Wochen beibehalten.",
        "Mit Freunden bei Tagesspaziergängen oder gemütlichen Treffen vernetzt bleiben.",
        "Bei anhaltendem Tief über Wochen trotz Lichtroutine ärztlichen Rat einholen."
      ]
    },
    "fr": {
      "T": "Belle résilience saisonnière — Équilibre lumière et chaleur",
      "D": "Vos habitudes maintiennent votre énergie hivernale remarquablement stable.",
      "S": "« Des matins lumineux et des soirées douces nourrissent chaque saison. »",
      "L": [
        "Gardez votre marche matinale durant les semaines les plus courtes.",
        "Restez relié(e) à vos amis par des balades de jour ou goûters chaleureux.",
        "Consultez un professionnel si une baisse persistante dure des semaines malgré la lumière."
      ]
    },
    "es": {
      "T": "Resiliencia Estacional Sólida — Luz y Ritmo Equilibrados",
      "D": "Tus hábitos de luz y movimiento mantienen la energía muy estable. Sigue disfrutando el ritmo más sereno de la estación.",
      "S": "\"Mañanas luminosas y noches cálidas hacen energética cada estación.\"",
      "L": [
        "Mantén activa tu caminata de luz matinal en las semanas más oscuras.",
        "Conecta con amigos en paseos diurnos o encuentros cálidos bajo techo.",
        "Consulta a un profesional si el desánimo persiste semanas pese a buena luz."
      ]
    },
    "pt": {
      "T": "Forte Resiliência Sazonal — Luz e Ritmo Equilibrados",
      "D": "Seus hábitos de luz e movimento mantêm o ânimo bem estável. Continue curtindo a cadência tranquila.",
      "S": "\"Manhãs claras e noites acolhedoras trazem energia em qualquer estação.\"",
      "L": [
        "Preserve sua caminhada matinal na luz externa nas semanas mais escuras.",
        "Mantenha encontros diurnos ou em ambientes aconchegantes com amigos.",
        "Procure um profissional de saúde se o desânimo persistir semanas apesar de boa luz."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_seasonal_light_plan_v1";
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
      window.gtag('event', "seasonal_light_plan_complete", {
        tool_slug: "seasonal-winter-mood-light-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/seasonal-winter-mood-light-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "seasonal-winter-mood-light-plan",
        filename: "dopabrain-seasonal-winter-mood-light-plan-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#f59e0b",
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
