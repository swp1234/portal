/* Social Comparison Spiral Grounding Lab
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Social Comparison Spiral Grounding Lab | DopaBrain",
    "metaDesc": "Feeling behind in life after scrolling highlight reels or peer milestones? Audit 5 comparison triggers locally and anchor back to your own real timeline.",
    "kicker": "SOCIAL COMPARISON • GROUNDING DETOX",
    "heroTitle": "Social Comparison Spiral Grounding Lab",
    "heroLead": "Feeling behind in life after scrolling highlight reels or peer milestones? Audit 5 comparison triggers locally and anchor back to your own real timeline.",
    "chip1": "5 Comparison Triggers",
    "chip2": "Own-Timeline Anchor",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • IDENTIFY ACTIVE COMPARISON TRIGGERS (1 = CALM, 5 = SPIRALING)",
    "step1Title": "Where is unfair comparison pulling your focus away from your own life?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One real sign of growth I have made in the last 12 months (100% local):",
    "ctaBtn": "Reset My Comparison Spiral",
    "resultBadge": "STEP 2 • YOUR OWN-LANE GROUNDING PLAN",
    "noteTitle": "My Real 12-Month Growth Evidence",
    "meterLabel": "Internal-Compass Grounding",
    "scriptTitle": "Perspective Re-Centering Line",
    "stepsTitle": "3 Immediate Moves to Step Out of Comparison",
    "stickyTitle": "Want a grounded daily self-compassion anchor?",
    "stickySub": "Open today’s Daily Affirmation Card next",
    "stickyBtn": "Affirmation →",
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
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "SNS·타인 비교 나선 차단 & 자기 기준 랩 | DopaBrain",
    "metaDesc": "SNS 하이라이트나 주변 소식을 본 뒤 나만 뒤처진 기분이 드나요? 5가지 비교 트리거를 비공개로 점검하고 나만의 실제 타임라인으로 중심을 되찾으세요.",
    "kicker": "비교 나선 차단 · 자기 기준 회복 랩",
    "heroTitle": "SNS·타인 비교 나선 차단 & 자기 기준 랩",
    "heroLead": "SNS 하이라이트나 주변 소식을 본 뒤 나만 뒤처진 기분이 드나요? 5가지 비교 트리거를 비공개로 점검하고 나만의 실제 타임라인으로 중심을 되찾으세요.",
    "chip1": "5가지 비교 트리거",
    "chip2": "내 기준 앵커",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 현재 작동 중인 비교 트리거 점검 (1 = 평온, 5 = 심함)",
    "step1Title": "지금 불공평한 비교가 내 시선과 마음을 가장 크게 흔드는 영역은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 지난 1년 동안 나만의 속도로 이뤄낸 실제 성장 1가지 (100% 로컬):",
    "ctaBtn": "비교 나선 멈추고 내 기준 회복하기",
    "resultBadge": "2단계 • 나만의 속도 회복 플랜",
    "noteTitle": "지난 1년 나의 실제 성장 증거",
    "meterLabel": "내면 나침반 안정도",
    "scriptTitle": "비교를 멈추는 관점 전환 문장",
    "stepsTitle": "비교의 늪에서 빠져나오는 3가지 행동",
    "stickyTitle": "매일 마음을 다잡아 주는 따뜻한 확언을 받아보실래요?",
    "stickySub": "오늘의 데일리 긍정 확언 카드로 내면 중심 세우기",
    "stickyBtn": "오늘의 확언 →",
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
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "chip3": "100% 本地隐私",
    "step1Sub": "所有作答与备注仅保存在你的本地浏览器中，绝不上传至任何服务器。",
    "skip": "跳至工具正文",
    "back": "← Wellness Lab",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制话术",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "编辑与自我觉察声明：",
    "discText": "本交互工作区仅为自我觉察与教育参考工具，不替代临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "服务条款",
    "copied": "已复制定制话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 总结卡片！",
    "title": "社交比较焦虑解脱实验室 | DopaBrain",
    "heroTitle": "社交比较焦虑解脱实验室",
    "heroLead": "识别5大向上比较陷阱，跳出他人高光滤镜，重新锚定自己的真实节奏。",
    "metaDesc": "刷完朋友圈高光或同龄人里程碑觉得自己全面落后？在本地排查5大比较触发点，重新锚定只属于你的真实成长线。",
    "kicker": "社会比较解脱 • 本我坐标锚定",
    "chip1": "5大比较陷阱",
    "chip2": "自有时间轴",
    "step1Badge": "第1步 • 识别正在拉扯情绪的比较触发点（1 = 平静，5 = 螺旋失衡）",
    "step1Title": "不公平的比较正在把你的关注从自己的人生拉往哪里？",
    "inputLabel": "可选：过去 12 个月里我按自己步调实现的 1 项真实成长（100% 本地）：",
    "ctaBtn": "打断比较螺旋并回到自己",
    "resultBadge": "第2步 • 你的本我赛道扎根方案",
    "noteTitle": "过去 12 个月我的真实成长证据",
    "meterLabel": "内在指南针稳固度",
    "scriptTitle": "拉回视角的自我稳定句",
    "stepsTitle": "立刻跳出比较陷阱的 3 个动作",
    "stickyTitle": "想要每天一句脚踏实地的自我慈悲锚点吗？",
    "stickySub": "打开今日正念肯定语卡片",
    "stickyBtn": "每日肯定语 →"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "step1Sub": "回答やメモはお使いのブラウザ内のみに保存され、外部サーバーへ送信されません。",
    "skip": "ツール本文へ",
    "back": "← Wellness Lab",
    "langLabel": "言語：",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 まとめカードを保存 (PNG)",
    "copyBtn": "文面をコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学的フレームワーク・参考文献",
    "discTitle": "編集および自己理解に関するご案内：",
    "discText": "本ツールは教育・自己理解のためのセルフケアツールであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "文面をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 まとめカードを保存しました！",
    "title": "SNS比較ループ解除＆自分軸ラボ | DopaBrain",
    "heroTitle": "SNS比較ループ解除＆自分軸ラボ",
    "heroLead": "5つの比較トリガーを整理し、他人のハイライトではなく自分のペースを取り戻します。",
    "metaDesc": "SNSのハイライトや同世代の報告を見て自分だけ遅れている気分に？5つの比較トリガーを整理し、自分のリアルな時間軸へ戻ります。",
    "kicker": "SNS比較デトックス • 自分軸ラボ",
    "chip1": "5つの比較トリガー",
    "chip2": "自分の時間軸",
    "step1Badge": "ステップ1 • 今の比較トリガーを確認（1 = 穏やか、5 = スパイラル中）",
    "step1Title": "不公平な比較が自分の人生から意識を奪っている領域はどこですか？",
    "inputLabel": "任意：この12か月で自分のペースで達成した確かな成長1つ（100%ローカル）：",
    "ctaBtn": "比較ループを止め自分軸を取り戻す",
    "resultBadge": "ステップ2 • マイペース回帰プラン",
    "noteTitle": "過去1年のリアルな成長の証",
    "meterLabel": "内なる羅針盤の安定度",
    "scriptTitle": "比較を止める視点リセットフレーズ",
    "stepsTitle": "比較の渦からすぐ抜ける3つの行動",
    "stickyTitle": "毎日心を整える現実的な肯定フレーズを受け取りますか？",
    "stickySub": "今日のデイリーアファメーションを開く",
    "stickyBtn": "今日の言葉 →"
  },
  "es": {
    "title": "Laboratorio contra la Espiral de Comparación Social | DopaBrain",
    "metaDesc": "¿Te sientes atrasado en la vida tras ver vitrinas ajenas en redes? Audita 5 detonantes de comparación en tu navegador y vuelve a tu propia línea temporal.",
    "kicker": "COMPARACIÓN SOCIAL • DESINTOXICACIÓN Y ANCLAJE",
    "heroTitle": "Guía para Salir de la Espiral de Comparación Social",
    "heroLead": "¿Sientes que vas tarde en la vida tras ver logros editados en redes? Audita 5 detonantes de comparación localmente y vuelve a tu propio ritmo real.",
    "chip1": "5 Detonantes de comparación",
    "chip2": "Ancla en tu propio ritmo",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • DETECTA QUÉ DISPARA LA COMPARACIÓN HOY (1 = CALMO, 5 = EN ESPIRAL)",
    "step1Title": "¿Dónde está desviando tu atención la comparación injusta hoy?",
    "step1Sub": "Tus datos permanecen 100% en tu navegador local.",
    "inputLabel": "Opcional: Un avance real que logré en los últimos 12 meses (100% local):",
    "ctaBtn": "Detener mi espiral de comparación",
    "resultBadge": "PASO 2 • TU PLAN DE ANCLAJE EN TU PROPIO CARRIL",
    "noteTitle": "Evidencia real de mi progreso en 12 meses",
    "meterLabel": "Anclaje en brújula interna",
    "scriptTitle": "Frase de reencuadre y perspectiva",
    "stepsTitle": "3 pasos inmediatos para salir de la comparación",
    "stickyTitle": "¿Quieres un refuerzo diario realista de autocompasión?",
    "stickySub": "Abre la tarjeta de Afirmación Diaria en seguida",
    "stickyBtn": "Afirmación →",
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
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
  },
  "pt": {
    "title": "Laboratório contra a Espiral de Comparação Social | DopaBrain",
    "metaDesc": "Sentindo-se atrasado na vida após rolar vitrines perfeitas nas redes? Audite 5 gatilhos de comparação localmente e retome a sua própria linha do tempo.",
    "kicker": "COMPARAÇÃO SOCIAL • DETOX E ATERRAMENTO",
    "heroTitle": "Guia para Sair da Espiral de Comparação Social",
    "heroLead": "Sentindo que está ficando para trás após ver vitrines nas redes? Mapeie 5 gatilhos de comparação localmente e ancore de volta na sua trajetória real.",
    "chip1": "5 Gatilhos de comparação",
    "chip2": "Âncora na própria linha",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • IDENTIFIQUE GATILHOS ATIVOS HOJE (1 = CALMO, 5 = EM ESPIRAL)",
    "step1Title": "Onde a comparação injusta está tirando o foco da sua própria vida?",
    "step1Sub": "Tudo fica 100% privado no navegador local.",
    "inputLabel": "Opcional: Um sinal real de crescimento meu nos últimos 12 meses (100% local):",
    "ctaBtn": "Interromper espiral de comparação",
    "resultBadge": "PASSO 2 • SEU PLANO DE VOLTA À PRÓPRIA PISTA",
    "noteTitle": "Evidência real do meu avanço em 12 meses",
    "meterLabel": "Firmeza na bússola interna",
    "scriptTitle": "Frase para recentrar a perspectiva",
    "stepsTitle": "3 atitudes imediatas para sair da comparação",
    "stickyTitle": "Quer uma âncora diária realista de autocompaixão?",
    "stickySub": "Abra seu cartão de Afirmação Diária em seguida",
    "stickyBtn": "Afirmação →",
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
    "savedCard": "Card PNG 1080×1920 salvo!"
  },
  "de": {
    "chip3": "100% Lokal & Privat",
    "step1Sub": "Alle Antworten und Notizen bleiben zu 100 % lokal in deinem Browser – nichts wird übertragen.",
    "skip": "Zum Tool springen",
    "back": "← Wellness Lab",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Skript kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Angebot dient der Selbstreflexion und ersetzt keine ärztliche oder psychotherapeutische Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "title": "Sozialer-Vergleich-Detox-Labor | DopaBrain",
    "heroTitle": "Sozialer-Vergleich-Detox-Labor",
    "heroLead": "Erkenne 5 Vergleichs-Trigger und kehre ruhig zu deiner eigenen Lebenslinie zurück.",
    "metaDesc": "Nach Highlight-Feeds das Gefühl, im Leben hinterherzuhängen? Prüfe 5 Vergleichs-Trigger lokal und verankere dich zurück in deiner eigenen Realität.",
    "kicker": "VERGLEICHS-DETOX • EIGENE ZEITLINIE",
    "chip1": "5 Vergleichs-Trigger",
    "chip2": "Eigener Kurs",
    "step1Badge": "SCHRITT 1 • AKTIVE VERGLEICHS-TRIGGER PRÜFEN (1 = RUHIG, 5 = SPIRALE)",
    "step1Title": "Wo zieht unfairer Vergleich den Fokus von deinem eigenen Weg ab?",
    "inputLabel": "Optional: Ein echtes Zeichen meines Wachstums in den letzten 12 Monaten (100 % lokal):",
    "ctaBtn": "Meine Vergleichsspirale stoppen",
    "resultBadge": "SCHRITT 2 • DEIN EIGENE-SPUR-ANKERPLAN",
    "noteTitle": "Mein realer 12-Monats-Wachstumsbeleg",
    "meterLabel": "Innerer Kompass",
    "scriptTitle": "Perspektiv-Zentrierungssatz",
    "stepsTitle": "3 sofortige Schritte raus aus dem Vergleich",
    "stickyTitle": "Lust auf einen geerdeten täglichen Selbstmitgefühls-Anker?",
    "stickySub": "Heutige Affirmationskarte öffnen",
    "stickyBtn": "Affirmation →"
  },
  "fr": {
    "chip3": "100% Local & Privé",
    "step1Sub": "Toutes vos réponses et notes restent strictement privées dans votre navigateur.",
    "skip": "Aller à l’outil",
    "back": "← Wellness Lab",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Avertissement d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif d’auto-réflexion et ne remplace ni un diagnostic clinique ni un avis médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte résumé 1080×1920 PNG enregistrée !",
    "title": "Labo Détox Comparaison Sociale | DopaBrain",
    "heroTitle": "Labo Détox Comparaison Sociale",
    "heroLead": "Repérez 5 déclencheurs de comparaison sociale et recentrez-vous sur votre propre rythme.",
    "metaDesc": "L’impression d’être en retard sur votre vie après avoir parcouru les réseaux ? Auditez 5 déclencheurs en local pour revenir à votre propre rythme.",
    "kicker": "COMPARAISON SOCIALE • DÉTOX & ANCRAGE",
    "chip1": "5 Déclencheurs",
    "chip2": "Propre Rythme",
    "step1Badge": "ÉTAPE 1 • DÉCLENCHEURS ACTIFS (1 = CALME, 5 = SPIRALE)",
    "step1Title": "Où la comparaison injuste détourne-t-elle votre attention de votre vie ?",
    "inputLabel": "Optionnel : Un progrès réel accompli ces 12 derniers mois (100 % local) :",
    "ctaBtn": "Réinitialiser ma spirale de comparaison",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN D’ANCRAGE SUR VOTRE VOIE",
    "noteTitle": "Ma preuve réelle de progrès sur 12 mois",
    "meterLabel": "Ancrage boussole intérieure",
    "scriptTitle": "Phrase de recentrage lucide",
    "stepsTitle": "3 gestes immédiats pour sortir de la comparaison",
    "stickyTitle": "Envie d’un ancrage quotidien bienveillant et réaliste ?",
    "stickySub": "Ouvrez la carte d’affirmation du jour",
    "stickyBtn": "Affirmation →"
  },
  "ru": {
    "title": "Детокс от спирали сравнений с другими | DopaBrain",
    "heroTitle": "Детокс от спирали сравнений с другими",
    "heroLead": "Найдите 5 триггеров сравнения в соцсетях и вернитесь к собственному темпу жизни.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "सोशल कम्पैरिज़न स्पाइरल डिटॉक्स लैब | DopaBrain",
    "heroTitle": "सोशल कम्पैरिज़न स्पाइरल डिटॉक्स लैब",
    "heroLead": "5 तुलना ट्रिगर्स पहचानें और दूसरों की हाइलाइट्स छोड़ अपनी गति पर लौटें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Lab Detox Spiral Perbandingan Sosial | DopaBrain",
    "heroTitle": "Lab Detox Spiral Perbandingan Sosial",
    "heroLead": "Audit 5 pemicu perbandingan sosial dan kembali tenang pada linimasa hidupmu sendiri.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Sosyal Kıyaslama Sarmalı Arınma Labı | DopaBrain",
    "heroTitle": "Sosyal Kıyaslama Sarmalı Arınma Labı",
    "heroLead": "5 kıyaslama tetikleyicisini fark edin ve kendi gerçek zaman çizelgenize dönün.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "highlight_reel",
    "en": "Highlight-Reel Distortion — Comparing your messy behind-the-scenes to curated posts",
    "ko": "하이라이트 왜곡 — 남의 편집된 결과물과 나의 거친 과정을 직접 비교함",
    "zh": "高光滤镜失真 — 拿自己凌乱真实的幕后过程直接对比别人精修后的成片",
    "ja": "ハイライト歪曲 — 自分のリアルな試行錯誤と他人の編集済みハイライトを比べてしまう",
    "de": "Highlight-Reel-Verzerrung — Dein echtes Chaos mit kuratierten Posts vergleichen",
    "fr": "Biais des moments forts — Comparer vos coulisses réelles aux vitrines choisies des autres",
    "es": "Distorsión del escaparate — Comparar tu detrás de cámaras real con 3 segundos editados ajenos",
    "pt": "Distorção de vitrine — Comparar seus bastidores reais com destaques editados alheios"
  },
  {
    "id": "age_timeline",
    "en": "Arbitrary Age Deadlines — Feeling \"too late\" compared to peers’ career or life timing",
    "ko": "나이·속도 압박 — 또래의 커리어·결혼·자산 시점과 비교하며 조급해짐",
    "zh": "武断的年龄时间线 — 对照同龄人买房、升职或婚恋进度觉得自己“太晚了”",
    "ja": "年齢・時期への焦り — 同世代のキャリアや節目を基準に「もう遅い」と感じてしまう",
    "de": "Willkürliche Alters-Deadlines — Sich gegenüber Gleichaltrigen „zu spät“ fühlen",
    "fr": "Échéances d’âge arbitraires — Se juger « en retard » par rapport au calendrier d’autrui",
    "es": "Plazos arbitrarios de edad — Sentir que vas \"tarde\" respecto a hitos de tus pares",
    "pt": "Prazos arbitrários de idade — Sentir que está \"atrasado\" perto de colegas"
  },
  {
    "id": "envy_as_shame",
    "en": "Turning Envy into Self-Attack — Judging yourself instead of reading envy as a clue",
    "ko": "부러움의 자책화 — 부러움을 욕구의 단서가 아닌 자기 비난으로 연결함",
    "zh": "把羡慕转化为自责 — 不把羡慕当成内在需求线索，反而用来抨击自己",
    "ja": "羨望の自己攻撃化 — 羨ましさを本音のヒントではなく自分責めに使ってしまう",
    "de": "Neid in Selbstkritik drehen — Sich abwerten statt Wünsche als Hinweis zu lesen",
    "fr": "Retourner l’envie contre soi — Se critiquer plutôt que d’y lire un désir personnel",
    "es": "Convertir envidia en autocastigo — Juzgarte duro en vez de leer qué valor te señala",
    "pt": "Inveja virando autocrítica — Atacar-se em vez de ler o desejo que ela revela"
  },
  {
    "id": "doomscroll_check",
    "en": "Passive Feed Checking — Opening feeds when tired or lonely and leaving feeling worse",
    "ko": "피곤할 때 피드 확인 — 외롭거나 지칠 때 SNS를 열었다가 더 우울해짐",
    "zh": "疲惫或孤单时刷动态 — 状态本低时随手打开主页，看完只觉心情更糟",
    "ja": "疲れ・孤独時のフィード閲覧 — 元気がない時にSNSを開きさらに落ち込んでしまう",
    "de": "Passives Feed-Checken — Müde oder einsam scrollen und sich danach schlechter fühlen",
    "fr": "Navigation passive — Ouvrir les fils par fatigue ou solitude et ressortir vidé",
    "es": "Revisión pasiva agotado — Abrir redes cansado o solo y cerrar sintiéndote peor",
    "pt": "Rolagem passiva no cansaço — Abrir feeds cansado ou sozinho e sair pior"
  },
  {
    "id": "scorekeeping",
    "en": "External Validation Scorekeeping — Measuring worth mostly by visible metrics or praise",
    "ko": "외부 지표 의존 — 내 가치를 숫자·조회수·타인의 인정으로만 평가함",
    "zh": "依赖外部计分板 — 主要靠看得见的粉丝数、赞美或头衔衡量自我价值",
    "ja": "外部指標への依存 — 数字やフォロワー・他人からの称賛だけで自己価値を測ってしまう",
    "de": "Externe Bewertungsskala — Selbstwert fast nur über sichtbare Zahlen oder Lob messen",
    "fr": "Scoreboard externe — Mesurer sa valeur surtout aux métriques ou applaudissements",
    "es": "Contabilidad externa — Medir tu valía casi solo por métricas o aplausos visibles",
    "pt": "Placar de validação externa — Medir valor próprio quase só por números ou elogios"
  }
];

  var TIERS = {
  "low": {
    "enT": "Active Comparison Spiral — Mute the Trigger & Translate Envy into Clarity",
    "koT": "비교 나선 활성화 상태 — 자극을 잠시 끄고 내 욕구의 단서로 번역하세요",
    "enD": "Upward social comparison spikes inadequacy because you only see others’ curated peaks without their hidden trade-offs. Stepping offline for 24 hours resets perspective quickly.",
    "koD": "상향 비교는 타인의 숨겨진 대가는 보지 못한 채 편집된 정점만 보기 때문에 무력감을 키웁니다. 24시간만 자극을 멀리해도 시야가 빠르게 돌아옵니다.",
    "enS": "\"I am comparing my full, unedited life to someone else’s 3-second highlight. My timeline only needs to fit me.\"",
    "koS": "\"나는 지금 편집되지 않은 내 삶 전체를 남의 3초짜리 하이라이트와 비교하고 있어. 내 속도는 나에게 맞으면 충분해.\"",
    "enL": [
      "Mute or temporarily hide 3 accounts that consistently leave you feeling drained (muting is quiet and reversible).",
      "Ask: \"What specific value is this feeling pointing to that I want more of in my own lane?\"",
      "Spend 10 minutes acting on one small goal of your own rather than watching someone else’s feed."
    ],
    "koL": [
      "볼 때마다 기운이 빠지는 계정 3개를 조용히 숨기기/뮤트하세요.",
      "\"이 부러움이 알려주는, 내가 내 삶에서 진짜 원하는 가치는 무엇일까?\" 질문해 보세요.",
      "남의 피드를 보는 대신 내 목표를 위한 10분짜리 작은 행동 1개를 바로 실행하세요."
    ],
    "zhT": "比较螺旋活跃期 — 先静音触发源，把羡慕翻译成自我线索",
    "jaT": "比較スパイラル活性化 — 刺激をミュートし羨望を自分のヒントへ翻訳しましょう",
    "deT": "Aktive Vergleichsspirale — Trigger stummschalten & Neid in Klarheit übersetzen",
    "frT": "Spirale active — Coupez le bruit et traduisez l’envie en clarté",
    "zhD": "向上社会比较之所以带来挫败感，是因为你只看到他人展示的高峰而看不到背后的隐形代价。离开推送信息流 24 小时，视角就会迅速回稳。",
    "jaD": "上方比較が無力感を生むのは、他人の裏側の苦労を見ずに華やかな頂点だけを見るためです。24時間フィードから離れるだけで視点がすぐ戻ります。",
    "deD": "Aufwärtsvergleiche schmerzen, weil man kuratierte Gipfel ohne unsichtbare Kosten sieht. 24 Stunden Abstand vom Feed stellen die Perspektive schnell wieder her.",
    "frD": "La comparaison ascendante blesse car elle montre des sommets sans montrer les compromis invisibles. Quitter les fils 24 heures rééquilibre vite le regard.",
    "zhS": "“我正拿自己完整未剪辑的人生，去对比别人 3 秒钟的精修片段。我的时间表只需适合我自己。”",
    "jaS": "「私は今、未編集の自分の人生全体と誰かの3秒ハイライトを比べているだけ。私のペースは私に合っていれば十分。」",
    "deS": "„Ich vergleiche mein ungeschnittenes Leben mit fremden 3-Sekunden-Highlights. Mein Tempo muss nur zu mir passen.“",
    "frS": "« Je compare ma vie entière non retouchée au montage de 3 secondes de quelqu’un d’autre. Mon calendrier n’a qu’à me convenir. »",
    "zhL": [
      "悄悄屏蔽或静音 3 个每次刷完都让你明显泄气的账号（完全静音且随时可恢复）。",
      "问自己一句：“这份羡慕其实指向了我自己在自己赛道上想多追求的哪项价值？”",
      "花 10 分钟亲手推进自己的一件小目标，不再盯着别人的动态看。"
    ],
    "jaL": [
      "見るたびに気が重くなるアカウントを3つだけ静かにミュート／非表示にします。",
      "「この羨ましさは、自分が自分の道で本当は何を望んでいるサインだろう？」と問いかけます。",
      "他人の投稿を見る代わりに、自分の目標に向けた10分の小さな行動を今すぐ1つ実行します。"
    ],
    "deL": [
      "3 Accounts stumm schalten, die Sie nach dem Lesen regelmäßig ausgelaugt zurücklassen.",
      "Fragen: „Auf welchen eigenen Wert zeigt dieses Gefühl, dem ich selbst Raum geben will?“",
      "10 Minuten an einem kleinen eigenen Ziel handeln statt fremde Feeds zu verfolgen."
    ],
    "frL": [
      "Mettez discrètement en sourdine 3 comptes qui vous vident systématiquement.",
      "Demandez-vous : « Quelle valeur précise ce sentiment me montre-t-il pour ma propre voie ? »",
      "Agissez 10 min sur un petit objectif personnel au lieu de regarder ailleurs."
    ],
    "esT": "Espiral activa — Silencia el detonante y traduce la envidia en dirección",
    "esD": "La comparación ascendente dispara insuficiencia porque ves cumbres editadas sin los sacrificios detrás. Bajar ruido 24 horas devuelve perspectiva rápidamente.",
    "esS": "\"Comparo mi vida completa y sin editar con 3 segundos elegidos de otro. Mi calendario solo tiene que servirme a mí.\"",
    "esL": [
      "Silencia temporalmente 3 cuentas que siempre te dejan vacío (es discreto y reversible).",
      "Pregúntate: \"¿Qué valor concreto señala esta punzada que quiero cultivar en mi propio camino?\".",
      "Actúa 10 minutos en una meta pequeña tuya en lugar de mirar vitrinas ajenas."
    ],
    "ptT": "Espiral ativa — Silencie gatilhos e traduza inveja em clareza",
    "ptD": "Comparação para cima dispara insuficiência porque você enxerga só o auge alheio sem os bastidores. Desacelerar 24 horas restaura a perspectiva.",
    "ptS": "\"Estou comparando minha vida inteira sem edição com 3 segundos selecionados de alguém. Meu tempo só precisa caber em mim.\"",
    "ptL": [
      "Silencie por alguns dias 3 perfis que sempre drenam seu ânimo (é discreto e reversível).",
      "Pergunte: \"Qual valor meu esse incômodo está apontando que quero construir na minha pista?\".",
      "Aja 10 minutos em uma meta sua antes de abrir qualquer rede."
    ]
  },
  "mid": {
    "enT": "Occasional Comparison Pinch — Shift From Spectatorship to Creation",
    "koT": "간헐적 비교 자극 — 구경하는 시간을 만드는 시간으로 돌리세요",
    "enD": "You have solid self-awareness, and reducing passive scrolling during tired hours will protect your mood and self-trust noticeably.",
    "koD": "자기 인식이 단단한 편입니다. 피곤한 시간대의 수동적 스크롤만 줄여도 기분과 자존감이 훨씬 안정됩니다.",
    "enS": "\"Inspiration feels energizing; comparison feels shrinking. I choose what builds my own craft.\"",
    "koS": "\"영감은 나를 움직이게 하고, 비교는 나를 움츠러들게 해. 나는 내 일에 집중할게.\"",
    "enL": [
      "Keep social apps off your phone’s first home screen.",
      "Measure progress against who you were 6 months ago, not strangers online.",
      "End tonight by noting 1 genuine effort you are proud of today."
    ],
    "koL": [
      "SNS 앱을 스마트폰 첫 화면에서 치워 무의식적 실행을 줄이세요.",
      "온라인 타인이 아니라 6개월 전의 나와 오늘의 나를 비교해 보세요.",
      "오늘 밤 내가 성실하게 노력한 점 1가지를 적으며 하루를 마무리하세요."
    ],
    "zhT": "偶发比较刺痛 — 从“围观他人”切回“亲手创造”",
    "jaT": "ときどき揺れる比較刺激 — 「眺める時間」を「自分の創作時間」へ戻しましょう",
    "deT": "Gelegentlicher Vergleichs-Stich — Vom Zuschauen zurück ins eigene Gestalten",
    "frT": "Pincement ponctuel — Passez de spectateur à acteur de votre projet",
    "zhD": "你的自我认知底座其实很稳；只要少在疲惫深夜被动刷屏，就能明显保护情绪和自信。",
    "jaD": "自己認識の土台はしっかりしています。疲れた時間帯の受動的なスクロールを減らすだけで気分と自信が大きく守られます。",
    "deD": "Ihre Selbstwahrnehmung ist solide; weniger passives Scrollen bei Müdigkeit schützt Stimmung und Selbstvertrauen sofort spürbar.",
    "frD": "Votre lucidité est solide : réduire le défilement passif quand vous êtes fatigué protégera aussitôt votre humeur et votre confiance.",
    "zhS": "“灵感让人充满动力，比较让人缩手缩脚；我选择把力气花在打磨自己的作品上。”",
    "jaS": "「インスピレーションは私を動かし、比較は私を縮こませる。私は自分の手元の作業を選ぶ。」",
    "deS": "„Inspiration gibt Energie, Vergleich macht klein. Ich investiere in mein eigenes Werk.“",
    "frS": "« L’inspiration donne de l’élan, la comparaison rétrécit. Je choisis ce qui nourrit ma propre voie. »",
    "zhL": [
      "把社交软件从手机第一屏主页面挪走，减少肌肉记忆误触。",
      "只拿今天的自己和 6 个月前的自己对比，而不是网络陌生人。",
      "今晚睡前记录 1 件今天认真踏实努力过的小事。"
    ],
    "jaL": [
      "SNSアプリをスマホの最初のホーム画面から外し、無意識タップを減らします。",
      "ネット上の他人ではなく「6か月前の自分」と今日の自分を比べます。",
      "今夜寝る前に今日誠実に取り組んだことを1つだけ書き留めます。"
    ],
    "deL": [
      "Social-Apps vom ersten Startbildschirm entfernen.",
      "Fortschritt mit sich selbst vor 6 Monaten vergleichen statt mit Fremden online.",
      "Heute Abend 1 ehrliche Anstrengung notieren, auf die Sie stolz sind."
    ],
    "frL": [
      "Retirez les réseaux de l’écran d’accueil principal de votre téléphone.",
      "Comparez votre chemin à vous-même il y a 6 mois, pas à des inconnus en ligne.",
      "Notez ce soir 1 effort sincère dont vous êtes fier aujourd’hui."
    ],
    "esT": "Punzón ocasional — Pasa de espectador a creador de tu propio ritmo",
    "esD": "Ya tienes buen criterio; reducir el scroll pasivo en horas de cansancio protegerá mucho tu confianza.",
    "esS": "\"La inspiración da energía; la comparación encoge. Elijo lo que nutre mi propio oficio.\"",
    "esL": [
      "Saca las apps sociales de la primera pantalla de inicio.",
      "Mide tu avance contra quien eras hace 6 meses, no contra desconocidos.",
      "Cierra la noche anotando 1 esfuerzo genuino del que te sientas orgulloso hoy."
    ],
    "ptT": "Aperto ocasional — Troque plateia passiva por ação própria",
    "ptD": "Você tem boa autopercepção; cortar feeds nas horas de cansaço protege muito sua autoconfiança.",
    "ptS": "\"Inspiração dá energia; comparação encolhe. Escolho o que fortalece meu próprio caminho.\"",
    "ptL": [
      "Tire redes sociais da primeira tela inicial do celular.",
      "Compare sua evolução com quem você era há 6 meses, não com estranhos.",
      "Termine o dia anotando 1 esforço genuíno seu que valeu a pena hoje."
    ]
  },
  "high": {
    "enT": "Strong Own-Lane Grounding — Stay Anchored to Your Values",
    "koT": "단단한 자기 기준 유지 — 지금의 건강한 관점을 계속 지켜가세요",
    "enD": "You are navigating peers’ milestones with healthy perspective and self-respect. Keep curating feeds that inspire curiosity rather than scarcity.",
    "koD": "주변의 성취를 건강한 시선으로 바라보며 나만의 중심을 잘 지키고 있습니다. 결핍이 아닌 호기심을 주는 환경 구성을 유지하세요.",
    "enS": "\"Someone else’s win does not shrink my space—there is room for my path too.\"",
    "koS": "\"다른 사람의 성취가 내 자리를 줄이지 않아. 내 길에도 충분한 공간이 있어.\"",
    "enL": [
      "Keep following creators who share honest process rather than perfection.",
      "Celebrate a friend’s win genuinely—abundance mindset reinforces calm.",
      "Protect weekly offline hobbies that exist purely for joy, not metrics."
    ],
    "koL": [
      "완벽한 결과보다 솔직한 과정을 나누는 콘텐츠 위주로 피드를 유지하세요.",
      "지인의 기쁜 소식을 진심으로 축하하며 여유로운 감각을 키워보세요.",
      "숫자나 평가와 무관하게 순수히 즐거운 오프라인 취미를 지켜가세요."
    ],
    "zhT": "扎根于自己赛道的稳健心态 — 继续锚定个人核心价值",
    "jaT": "確かな自分軸の安定 — 今の健全な視点と価値観を守り続けましょう",
    "deT": "Starke Verankerung auf der eigenen Spur — Werten treu bleiben",
    "frT": "Bel ancrage sur votre propre voie — Restez aligné sur vos valeurs",
    "zhD": "你能以健康的眼光和自尊面对同辈的里程碑。继续筛选那些激发好奇心而非匮乏感的关注列表吧。",
    "jaD": "周囲の節目を健全な距離感と自己尊重で受け止められています。欠乏感ではなく好奇心をくれる情報環境を保ちましょう。",
    "deD": "Sie begegnen fremden Meilensteinen mit gesunder Distanz und Selbstachtung. Kuratieren Sie Feeds weiterhin nach Neugier statt Mangel.",
    "frD": "Vous accueillez les réussites des autres avec recul et respect de vous-même. Continuez à choisir des contenus qui éveillent la curiosité plutôt que le manque.",
    "zhS": "“别人的成功不会挤压我的空间，属于我的路也有充裕天地。”",
    "jaS": "「誰かの成功が私の居場所を狭めることはない。私の道にも十分な場所がある。」",
    "deS": "„Der Erfolg anderer verkleinert meinen Raum nicht – auch für meinen Weg ist genug Platz.“",
    "frS": "« La réussite d’une autre personne ne rétrécit pas mon espace : il y a aussi toute la place pour mon parcours. »",
    "zhL": [
      "继续关注愿意分享真实过程而非只晒完美的创作者。",
      "真诚替朋友的好消息开心——丰盛心态让人越走越从容。",
      "保护每周纯为快乐而存在、不看指标的线下兴趣。"
    ],
    "jaL": [
      "完璧な結果だけでなく素直な過程を共有する発信者を中心にフォローを保ちます。",
      "友人の嬉しい知らせを素直に祝い、豊かな感覚を育てましょう。",
      "数字や評価と無関係に楽しめるオフラインの趣味を守り続けます。"
    ],
    "deL": [
      "Weiterhin Menschen folgen, die ehrliche Prozesse statt makelloser Fassaden teilen.",
      "Erfolge von Freunden echt mitfeiern – Fülle stärkt innere Ruhe.",
      "Wöchentliche Offline-Hobbys schützen, die frei von Kennzahlen sind."
    ],
    "frL": [
      "Continuez à suivre ceux qui partagent le vrai cheminement plutôt que la perfection.",
      "Réjouissez-vous sincèrement pour vos amis : l’abondance apaise.",
      "Protégez des loisirs hors ligne vécus pour la joie seule, sans métriques."
    ],
    "esT": "Firmeza en tu propio camino — Sigue anclado a tus valores",
    "esD": "Miras logros de pares con perspectiva sana y respeto propio. Sigue eligiendo referentes honestos.",
    "esS": "\"El logro de otra persona no reduce mi espacio: también hay sitio para mi ruta.\"",
    "esL": [
      "Sigue a creadores que muestren procesos honestos y no perfección.",
      "Alégrate genuinamente por un avance ajeno: refuerza la mente de abundancia.",
      "Cuida hobbies semanales offline solo por disfrute y sin métricas."
    ],
    "ptT": "Firmeza na própria trajetória — Ancorado nos seus valores",
    "ptD": "Você acompanha marcos de colegas com serenidade e autorrespeito.",
    "ptS": "\"A conquista de alguém não diminui meu espaço — há lugar para o meu caminho também.\"",
    "ptL": [
      "Acompanhe quem compartilha processo real em vez de perfeição.",
      "Torça de verdade pela vitória de amigos — abundância reduz comparação.",
      "Mantenha hobbies semanais offline sem números ou audiência."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_comparison_detox_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function loc(o) {
    return (o && (o[state.lang] || o.en)) || '';
  }

  function pickTier(tier, suffix) {
    return (tier && (tier[state.lang + suffix] || tier['en' + suffix])) || '';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "comparison_detox_complete", {
        tool_slug: "comparison-spiral-detox",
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

    document.getElementById('verdictTitle').textContent = pickTier(res.tier, 'T');
    document.getElementById('verdictDesc').textContent = pickTier(res.tier, 'D');
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = pickTier(res.tier, 'S');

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
    (pickTier(res.tier, 'L') || []).forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/comparison-spiral-detox.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "comparison-spiral-detox",
        filename: 'dopabrain-comparison-spiral-detox-card.png',
        badge: "SOCIAL COMPARISON • GROUNDING DETOX",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#0ea5e9",
        accent2: "#8b5cf6"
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
