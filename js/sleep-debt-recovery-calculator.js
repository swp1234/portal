/* Sleep Debt & Circadian Recovery Calculator */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Sleep Debt & Circadian Recovery Calculator | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "CIRCADIAN SCIENCE • SLEEP DEBT RECOVERY",
    "heroTitle": "Sleep Debt & Circadian Recovery Calculator",
    "heroLead": "Sleeping 12 hours on Sunday can worsen Monday grogginess. Rate 5 weekly sleep signals locally to compute a smooth 4-night recovery curve.",
    "chip1": "5 Sleep Signals",
    "chip2": "4-Night Recovery Curve",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WEEKLY SLEEP DRIFT (1 = WELL RESTED, 5 = SEVERE DEBT)",
    "step1Title": "How heavy did these 5 sleep-debt triggers feel this week?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Your ideal lights-out anchor time tonight (100% local):",
    "ctaBtn": "Calculate My Sleep Recovery Curve",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR CIRCADIAN RESERVE & 4-NIGHT REPAYMENT RULE",
    "noteTitle": "Your Private Local Note",
    "meterLabel": "Circadian Rest Reserve",
    "scriptTitle": "4-Night Repayment Rule (No Sunday Crash)",
    "stepsTitle": "3 Evidence-Based Circadian Reset Steps",
    "storyBtn": "Save 1080×1920 Sleep Card (PNG)",
    "copyBtn": "Copy Rule",
    "shareBtn": "Challenge a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Sleep debt often mirrors elevated daytime cortisol.",
    "stickySub": "Check your baseline load in the free Stress Check",
    "stickyBtn": "Stress Check →",
    "metaDesc": "Check weekly sleep deficit, weekend social jetlag, and caffeine timing locally—then get a gentle 4-night circadian repayment plan.",
    "copied": "Recovery rule copied!",
    "shared": "Challenge link copied!",
    "savedCard": "Sleep Card saved!"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "규칙 복사",
    "shareBtn": "친구와 공유",
    "copied": "수면 회복 규칙을 복사했습니다!",
    "shared": "공유 링크를 복사했습니다!",
    "savedCard": "수면 회복 카드를 저장했습니다!",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "step1Sub": "모든 입력값은 내 브라우저 안에만 저장되며 외부 서버로 절대 전송되지 않습니다.",
    "noteTitle": "내 비공개 메모",
    "storyBtn": "1080×1920 수면 회복 카드 (PNG)",
    "title": "수면 부채·생체리듬 회복 계산기 | DopaBrain",
    "metaDesc": "주중 부족한 잠을 주말 몰아자기로 풀다 월요병이 심해지나요? 5가지 수면 신호를 점검하고 4일 분할 회복 플랜을 받으세요.",
    "kicker": "일주기 생체리듬 • 수면 부채 계산기",
    "heroTitle": "수면 부채·생체리듬 4일 회복 계산기",
    "heroLead": "일요일 늦잠 몰아자기는 오히려 월요일 피로를 키웁니다. 5가지 수면 피로 신호를 점검해 부작용 없는 회복 곡선을 계산하세요.",
    "step1Title": "이번 주 나의 5가지 수면 부채 신호는 얼마나 강했나요?",
    "ctaBtn": "내 수면 부채 회복 곡선 계산하기",
    "meterLabel": "일주기 수면 여유 잔량",
    "scriptTitle": "월요병 없는 4일 분할 수면 상환 규칙",
    "stepsTitle": "생체시계를 바로잡는 3가지 실천",
    "stickyTitle": "수면 부채는 낮 시간 코르티솔 피로와 직결됩니다.",
    "stickySub": "3분 무료 스트레스 테스트로 긴장도 함께 보기",
    "stickyBtn": "스트레스 테스트 →",
    "chip1": "5가지 수면 신호",
    "chip2": "4일 회복 곡선",
    "step1Badge": "1단계 • 주간 수면 불균형 체크 (1 = 푹 잠, 5 = 심한 수면 빚)",
    "inputLabel": "선택: 오늘 밤 지킬 수 있는 현실적인 취침 기준 시각 (100% 로컬):",
    "resultBadge": "2단계 • 생체리듬 여유도 & 4일 분할 수면 빚 상환 규칙"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ移動",
    "back": "← メンタル・ウェルネスラボ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "copyBtn": "要点をコピー",
    "shareBtn": "友達にシェア",
    "copied": "クリップボードにコピーしました！",
    "shared": "共有リンクをコピーしました！",
    "savedCard": "1080×1920 カードを保存しました！",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "セルフチェックに関するご注意:",
    "discText": "本ツールは教育・自己理解を目的としたセルフチェックであり、医師による臨床診断や治療の代替ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "step1Sub": "入力内容はすべてブラウザ内で完結し、外部サーバーへ送信されることはありません。",
    "noteTitle": "ローカル記録メモ",
    "title": "睡眠負債・概日リズム回復計算機 | DopaBrain",
    "heroTitle": "睡眠負債・4日間リカバリー計算機",
    "ctaBtn": "睡眠負債の回復カーブを計算する",
    "meterLabel": "サーカディアン休息余力",
    "storyBtn": "1080×1920 カード保存 (PNG)",
    "metaDesc": "平日の睡眠不足・休日の寝溜め時差ボケ・カフェイン時間をローカル診断し、月曜に響かない4日間リカバリー計画を作成。",
    "kicker": "概日リズム科学 • 睡眠負債リカバリー",
    "heroLead": "日曜日に12時間寝溜めすると逆に月曜のだるさ（社会的時差ボケ）が悪化します。5つの睡眠サインから穏やかな4日間返済プランを計算します。",
    "chip1": "5つの睡眠サイン",
    "chip2": "4日間の回復曲線",
    "step1Badge": "STEP 1 • 今週の睡眠ズレをチェック（1 = 十分, 5 = 深刻な負債）",
    "inputLabel": "任意：今夜守りやすい理想の就寝アンカー時刻（100%ローカル）：",
    "resultBadge": "STEP 2 • 体内時計リザーブ & 4夜リセット法則",
    "scriptTitle": "4夜の返済ルール（日曜の寝溜め崩れ防止）",
    "stepsTitle": "エビデンスに基づく概日リセット 3ステップ",
    "stickyTitle": "睡眠負債の背景には、日中の高いストレス負荷が隠れていることが多いです。",
    "stickySub": "無料のストレスチェックで日中の負荷を見る",
    "stickyBtn": "ストレス診断 →",
    "step1Title": "今週、これら5つの睡眠負債サインはどのくらい重かったですか？"
  },
  "zh": {
    "chip3": "100% 本地隐私安全",
    "skip": "跳至工具正文",
    "back": "← 心理健康实验室",
    "langLabel": "语言:",
    "resetBtn": "重置",
    "copyBtn": "复制结果句",
    "shareBtn": "分享给好友",
    "copied": "已复制到剪贴板！",
    "shared": "分享链接已复制！",
    "savedCard": "1080×1920 图片已保存！",
    "faqTitle": "常见问题",
    "refTitle": "心理学依据与参考文献",
    "discTitle": "自我觉察免责声明:",
    "discText": "本交互工具仅用于日常自我觉察与心理科普，不构成临床诊断或医疗建议。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "step1Sub": "所有作答仅保存在你的本地浏览器中，不会上传任何个人数据。",
    "noteTitle": "我的本地私密笔记",
    "title": "睡眠负债与昼夜节律修复计算器 | DopaBrain",
    "heroTitle": "睡眠负债计算器（4晚温和还清方案）",
    "ctaBtn": "测算我的 4 晚睡眠修复计划",
    "meterLabel": "昼夜节律恢复储备",
    "storyBtn": "保存 1080×1920 睡眠卡 (PNG)",
    "metaDesc": "本地评估每周睡眠赤字、周末补觉「社会时差」与咖啡因节律，生成温和不反跳的 4 晚昼夜节律恢复曲线。",
    "kicker": "昼夜节律科学 • 睡眠负债恢复计算器",
    "heroLead": "周日一口气补觉12小时反而会加剧周一昏沉。本地检测5个每周睡眠信号，算出平滑的4晚还款恢复方案。",
    "chip1": "5项睡眠信号",
    "chip2": "4晚恢复曲线",
    "step1Badge": "STEP 1 • 检查本周睡眠偏移（1 = 充沛休息，5 = 严重负债）",
    "inputLabel": "选填：今晚最理想且可实现的熄灯锚点时间（仅本地）：",
    "resultBadge": "STEP 2 • 昼夜节律储备 & 4 晚平滑还款原则",
    "scriptTitle": "4晚温柔还清睡眠债规则（告别周日睡崩）",
    "stepsTitle": "3 个有循证依据的昼夜节律复位步骤",
    "stickyTitle": "睡眠欠账常常映射白天居高不下的压力水平。",
    "stickySub": "在免费压力测试中检查你的基线负荷",
    "stickyBtn": "压力测试 →",
    "step1Title": "这周这 5 个睡眠负债信号有多明显？"
  },
  "es": {
    "chip3": "100% Privado (Local)",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "copyBtn": "Copiar resumen",
    "shareBtn": "Retar a un amigo",
    "copied": "¡Copiado al portapapeles!",
    "shared": "¡Enlace compartido copiado!",
    "savedCard": "¡Tarjeta 1080×1920 guardada!",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Esta herramienta interactiva es educativa para la autorreflexión; no sustituye un diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de privacidad",
    "terms": "Términos",
    "step1Sub": "Tus respuestas permanecen 100% privadas en tu navegador local y nunca se envían a servidores externos.",
    "noteTitle": "Tu nota privada local",
    "title": "Calculadora de Deuda de Sueño | DopaBrain",
    "heroTitle": "Calculadora de Deuda de Sueño (4 Noches)",
    "ctaBtn": "Calcular Plan de Recuperación",
    "meterLabel": "Reserva de Descanso Circadiano",
    "storyBtn": "Guardar Tarjeta 1080×1920",
    "metaDesc": "Mide tu déficit semanal de sueño, jetlag social de fin de semana y café, y obtén un plan suave de recuperación en 4 noches.",
    "kicker": "CIENCIA CIRCADIANA • DEUDA DE SUEÑO",
    "heroLead": "Dormir 12 horas el domingo empeora la pesadez del lunes. Evalúa 5 señales en local para crear una curva suave de recuperación de 4 noches.",
    "chip1": "5 Señales de Sueño",
    "chip2": "Curva de 4 Noches",
    "step1Badge": "PASO 1 • DESFASE SEMANAL DE SUEÑO (1 = DESCANSADO, 5 = DÉFICIT ALTO)",
    "inputLabel": "Opcional: Tu hora ancla ideal para apagar luces hoy (local):",
    "resultBadge": "PASO 2 • TU RESERVA CIRCADIANA Y REGLA DE 4 NOCHES",
    "scriptTitle": "Regla de recuperación en 4 noches (sin atracón dominical)",
    "stepsTitle": "3 pasos circadianos basados en evidencia",
    "stickyTitle": "La deuda de sueño suele reflejar estrés diurno elevado.",
    "stickySub": "Revisa tu carga base en el Test de Estrés gratuito",
    "stickyBtn": "Test Estrés →",
    "step1Title": "¿Cuánto pesaron estas 5 señales de deuda de sueño esta semana?"
  },
  "pt": {
    "chip3": "100% Privado (Local)",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "copyBtn": "Copiar resumo",
    "shareBtn": "Convidar amigo",
    "copied": "Copiado para a área de transferência!",
    "shared": "Link compartilhado copiado!",
    "savedCard": "Card 1080×1920 salvo!",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Modelos Psicológicos e Referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Esta ferramenta interativa é educacional para autorreflexão e não substitui diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "step1Sub": "Suas respostas permanecem 100% privadas no navegador local e nunca são enviadas a servidores.",
    "noteTitle": "Sua nota privada local",
    "title": "Calculadora de Dívida de Sono | DopaBrain",
    "heroTitle": "Calculadora de Recuperação do Sono (4 Noites)",
    "ctaBtn": "Calcular Plano de Recuperação",
    "meterLabel": "Reserva Circadiana de Sono",
    "storyBtn": "Salvar Card 1080×1920",
    "metaDesc": "Avalie seu déficit semanal de sono e jetlag social do fim de semana localmente, e receba um plano suave de 4 noites.",
    "kicker": "CIÊNCIA CIRCADIANA • DÉBITO DE SONO",
    "heroLead": "Dormir 12 horas no domingo piora a lentidão da segunda-feira. Avalie 5 sinais localmente e monte um ajuste suave de 4 noites.",
    "chip1": "5 Sinais do Sono",
    "chip2": "Curva de 4 Noites",
    "step1Badge": "PASSO 1 • CHEQUE O DÉBITO SEMANAL (1 = DESCANSADO, 5 = EXAUSTO)",
    "inputLabel": "Opcional: Seu horário-âncora ideal para dormir hoje (local):",
    "resultBadge": "PASSO 2 • SUA RESERVA CIRCADIANA & REGRA 4 NOITES",
    "scriptTitle": "Regra de recuperação em 4 noites (sem exagerar no domingo)",
    "stepsTitle": "3 passos circadianos simples com evidência",
    "stickyTitle": "Débito de sono muitas vezes acompanha estresse alto de dia.",
    "stickySub": "Cheque seu nível base no Teste de Estresse gratuito",
    "stickyBtn": "Teste Estresse →",
    "step1Title": "Quanto pesaram esses 5 sinais de débito de sono esta semana?"
  },
  "de": {
    "chip3": "100% Lokal & Privat",
    "skip": "Direkt zum Tool",
    "back": "← Mental-Wellness-Labor",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "copyBtn": "Text kopieren",
    "shareBtn": "Freunde einladen",
    "copied": "In die Zwischenablage kopiert!",
    "shared": "Teilen-Link kopiert!",
    "savedCard": "1080×1920 Karte gespeichert!",
    "faqTitle": "Häufige Fragen",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der Bildung und Selbstreflexion und ersetzt keine klinische Diagnose oder Therapie.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "step1Sub": "Alle Angaben bleiben 100 % privat in deinem lokalen Browser und werden nirgendwohin übertragen.",
    "noteTitle": "Deine lokale Notiz",
    "title": "Schlafschuld- & Biorhythmus-Rechner | DopaBrain",
    "heroTitle": "Schlafschuld-Erholungs-Rechner (4 Nächte)",
    "ctaBtn": "4-Nächte-Erholungsplan berechnen",
    "meterLabel": "Zirkadiane Erholungs-Reserve",
    "storyBtn": "1080×1920 Karte speichern",
    "metaDesc": "Prüfe lokal Schlafdefizit, Wochenend-Jetlag und Koffein-Timing und erhalte einen sanften 4-Nächte-Erholungsplan ohne Montags-Kater.",
    "kicker": "CHRONOBIOLOGIE • SCHLAFSCHULD-RECHNER",
    "heroLead": "12 Stunden Sonntagsschlaf verstärkt oft die Montagsträgheit. Bewerte 5 Schlafsignale lokal für eine sanfte 4-Nächte-Rückzahlung.",
    "chip1": "5 Schlafsignale",
    "chip2": "4-Nächte-Kurve",
    "step1Badge": "SCHRITT 1 • SCHLAFVERSATZ PRÜFEN (1 = AUSGERUHT, 5 = STARKES DEFIZIT)",
    "inputLabel": "Optional: Deine realistische Licht-Aus-Ankerzeit heute Abend:",
    "resultBadge": "SCHRITT 2 • DEINE ZIRKADIANE RESERVE & 4-NÄCHTE-REGEL",
    "scriptTitle": "4-Nächte-Ausgleichsregel (ohne Sonntags-Crash)",
    "stepsTitle": "3 evidenzbasierte Schritte für deinen Schlafrhythmus",
    "stickyTitle": "Schlafschuld hängt oft eng mit hohem Tagesstress zusammen.",
    "stickySub": "Prüfe dein Grundlevel im kostenlosen Stresstest",
    "stickyBtn": "Stresstest →",
    "step1Title": "Wie stark zeigten sich diese 5 Schlafschuld-Signale diese Woche?"
  },
  "fr": {
    "chip3": "100% Privé (Local)",
    "skip": "Aller à l’outil",
    "back": "← Labo Bien-Être Mental",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "copyBtn": "Copier le résumé",
    "shareBtn": "Partager avec un ami",
    "copied": "Copié dans le presse-papiers !",
    "shared": "Lien de partage copié !",
    "savedCard": "Carte 1080×1920 enregistrée !",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres Psychologiques & Références",
    "discTitle": "Note éditoriale d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif d’auto-réflexion et ne constitue ni un diagnostic clinique ni un avis médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "step1Sub": "Vos réponses restent 100 % privées dans votre navigateur local et ne sont jamais transmises.",
    "noteTitle": "Votre note locale privée",
    "title": "Calculateur de Dette de Sommeil (4 Nuits) | DopaBrain",
    "heroTitle": "Calculateur de Dette de Sommeil & Récupération",
    "ctaBtn": "Calculer mon Plan 4 Nuits",
    "meterLabel": "Réserve de Récupération Circadienne",
    "storyBtn": "Enregistrer la carte 1080×1920",
    "metaDesc": "Évaluez votre dette de sommeil et le décalage du week-end en local pour obtenir un plan doux de rattrapage sur 4 nuits.",
    "kicker": "CHRONOBIOLOGIE • DETTE DE SOMMEIL",
    "heroLead": "Dormir 12 h le dimanche aggrave souvent la fatigue du lundi. Évaluez 5 signaux en local et lancez une courbe douce sur 4 nuits.",
    "chip1": "5 Signaux Sommeil",
    "chip2": "Courbe 4 Nuits",
    "step1Badge": "ÉTAPE 1 • DÉRIVE DE SOMMEIL (1 = REPOSÉ, 5 = DETTE FORTE)",
    "inputLabel": "Optionnel : Votre heure idéale pour éteindre ce soir (local) :",
    "resultBadge": "ÉTAPE 2 • RÉSERVE CIRCADIENNE & RÈGLE DES 4 NUITS",
    "scriptTitle": "Règle douce sur 4 nuits (éviter le décalage du dimanche)",
    "stepsTitle": "3 gestes circadiens validés par la recherche",
    "stickyTitle": "La dette de sommeil reflète souvent un stress élevé le jour.",
    "stickySub": "Mesurez votre charge de base avec le Test de Stress gratuit",
    "stickyBtn": "Test Stress →",
    "step1Title": "Quel poids ont eu ces 5 signaux de dette de sommeil cette semaine ?"
  }
};
  var AXES = [
  {
    "id": "short",
    "en": "Sleeping < 7 hours on work or school nights",
    "ko": "평일 7시간 미만 수면이 이어진 날이 많음",
    "ja": "平日に7時間未満の睡眠が続いた",
    "zh": "工作日睡眠不足 7 小时的夜晚偏多",
    "es": "Dormir menos de 7 horas entre semana",
    "pt": "Dormir menos de 7h nos dias úteis",
    "de": "Unter 7 Stunden Schlaf unter der Woche",
    "fr": "Moins de 7h de sommeil en semaine"
  },
  {
    "id": "jetlag",
    "en": "Weekend wake-up shifting 90+ minutes later than weekdays",
    "ko": "주말 기상 시간이 평일보다 90분 이상 늦어짐",
    "ja": "休日の起床が平日より90分以上遅れる",
    "zh": "周末起床比工作日推迟 90 分钟以上",
    "es": "Despertar 90+ min más tarde en fin de semana",
    "pt": "Acordar 90+ min mais tarde no fim de semana",
    "de": "Am Wochenende 90+ Min. später aufwachen",
    "fr": "Réveil le week-end décalé de 90+ min"
  },
  {
    "id": "screen",
    "en": "Bright screen scrolling within 45 minutes of bedtime",
    "ko": "잠들기 45분 전까지 밝은 스마트폰 화면 시청",
    "ja": "就寝45分前まで強い画面光を見ている",
    "zh": "睡前 45 分钟仍在看高亮手机屏幕",
    "es": "Pantallas brillantes dentro de 45 min antes de dormir",
    "pt": "Telas brilhantes nos 45 min antes de deitar",
    "de": "Heller Bildschirm 45 Min. vor dem Schlafen",
    "fr": "Écrans lumineux dans les 45 min avant le coucher"
  },
  {
    "id": "caff",
    "en": "Caffeine or heavy late meals within 8 hours of sleep",
    "ko": "취침 8시간 이내 카페인 또는 늦은 야식 섭취",
    "ja": "就寝8時間以内のカフェインや遅い食事",
    "zh": "睡前 8 小时内摄入咖啡因或较晚进食",
    "es": "Cafeína o cenas tardías a menos de 8h de dormir",
    "pt": "Cafeína ou refeição pesada perto da hora de dormir",
    "de": "Koffein oder spätes Essen <8 Std. vor Schlaf",
    "fr": "Caféine ou repas tardif à moins de 8h du lit"
  },
  {
    "id": "slump",
    "en": "Strong 2 PM brain fog or hitting snooze 2+ times",
    "ko": "오후 2시 강한 졸음이나 알람 스누즈 2회 이상 반복",
    "ja": "午後2時の強い眠気・スヌーズ2回以上",
    "zh": "下午两点严重困倦或连按两次以上贪睡闹钟",
    "es": "Bajón fuerte a las 14h o posponer alarma 2+ veces",
    "pt": "Sono forte às 14h ou apertar soneca 2+ vezes",
    "de": "Starkes Nachmittagstief oder 2× Schlummer-Taste",
    "fr": "Coup de barre à 14h ou réveil repoussé 2+ fois"
  }
];
  var TIERS = {
  "high": {
    "enT": "Synced Circadian Reserve (Low Sleep Debt)",
    "enD": "Your weekday/weekend clock aligns cleanly! Guard your wake-up anchor within +/- 45 minutes.",
    "enS": "\"Fixed wake-up within 45 minutes + morning sunlight keeps energy effortless.\"",
    "enL": [
      "Step outside into daylight for 10 minutes within 1 hour of waking.",
      "Hold your caffeine cutoff ~9 hours before bedtime.",
      "Share with a friend comparing sleep rhythms (#friend)."
    ],
    "koT": "안정적인 생체시계 (수면 부채 낮음)",
    "koD": "평일과 주말 리듬이 매우 잘 맞습니다! 기상 시각 오차를 45분 이내로만 유지하세요.",
    "koS": "“기상 시각 오차 45분 이내 + 기상 1시간 내 햇빛 10분이 하루 에너지를 지킨다.”",
    "koL": [
      "일어난 뒤 1시간 안에 창밖 햇빛을 10분 이상 쬐세요.",
      "카페인 마지노선을 취침 9시간 전으로 지키세요.",
      "친구에게 공유해 수면 리듬을 비교해 보세요."
    ],
    "jaT": "安定した生体リズム（負債小）",
    "jaD": "平日と休日の時計が整っています。起床誤差±45分以内をキープ。",
    "jaS": "「起床差45分以内＋朝の光10分。」",
    "jaL": [
      "起床後1時間以内に日光10分。",
      "カフェインは就寝9時間前まで。",
      "友達と共有。"
    ],
    "zhT": "节律稳态（睡眠负债极低）",
    "zhD": "作息非常同步！保持起床差在45分钟内即可。",
    "zhS": "“固定起床时间窗+早晨10分钟自然光。”",
    "zhL": [
      "醒后1小时内晒10分钟日光。",
      "睡前9小时停止咖啡因。",
      "发给好友对比。"
    ],
    "esT": "Ritmo Sincronizado",
    "esD": "Tu reloj biológico está firme; mantén margen de 45 min.",
    "esS": "\"Despertar estable + luz matinal de 10 minutos.\"",
    "esL": [
      "Luz natural 10m.",
      "Sin cafeína tarde.",
      "Comparte el test."
    ],
    "ptT": "Ritmo Alinhado",
    "ptD": "Seu relógio está firme; mantenha variação menor que 45 min.",
    "ptS": "\"Horário regular + 10 min de sol pela manhã.\"",
    "ptL": [
      "Luz natural 10m.",
      "Corte café cedo.",
      "Compartilhe."
    ],
    "deT": "Stabiler Rhythmus",
    "deD": "Wochentags- und Wochenenduhr laufen synchron.",
    "deS": "„Aufwachzeit im 45-Min-Fenster + Tageslicht.“",
    "deL": [
      "10 Min. Tageslicht morgens.",
      "Koffein früh stoppen.",
      "Mit Freunden teilen."
    ],
    "frT": "Rythme Synchronisé",
    "frD": "Votre horloge interne est stable à +/- 45 min.",
    "frS": "« Réveil régulier + 10 min de lumière matinale. »",
    "frL": [
      "Lumière du jour 10 min.",
      "Stop caféine tôt.",
      "Partager à un ami."
    ]
  },
  "mid": {
    "enT": "Moderate Debt (~4–6 Hours Deficit + Social Jetlag)",
    "enD": "Moderate weekday shortage is building weekend grogginess. Add +35 minutes earlier lights-out for 4 consecutive nights instead of sleeping past noon Sunday.",
    "enS": "\"Lights dim 35 minutes earlier for 4 nights instead of a 3-hour Sunday sleep-in.\"",
    "enL": [
      "Move wind-down 35 minutes earlier tonight through Thursday.",
      "Keep Sunday wake time <= 60 minutes later than workdays.",
      "Avoid bright vertical feeds in bed using a hallway charger."
    ],
    "koT": "중간 수준 수면 부채 (주 4~6시간 부족 + 사회적 시차)",
    "koD": "주중에 모자란 잠이 누적되어 피로가 남습니다. 일요일 늦잠 대신 앞으로 4일간 취침 시각을 35분만 앞당겨 보세요.",
    "koS": "“일요일 3시간 몰아자기 대신, 오늘부터 4일 밤 연속 35분 일찍 불을 끈다.”",
    "koL": [
      "오늘부터 연속 4일간 잠자리 준비를 35분 앞당기세요.",
      "주말 기상도 평일 대비 최대 1시간 이내로 고정하세요.",
      "휴대폰 충전기는 거실에 두고 침대 위 스크린을 차단하세요."
    ],
    "jaT": "中程度の睡眠負債（4〜6時間不足）",
    "jaD": "平日の不足が溜まっています。週末の寝溜めより「今夜から4日間35分早寝」が効果的。",
    "jaS": "「日曜の朝寝坊ではなく4日連続35分早めの消灯。」",
    "jaL": [
      "4日間35分早寝する。",
      "休日起床は+60分以内。",
      "枕元にスマホを置かない。"
    ],
    "zhT": "中度睡眠赤字（约欠 4–6 小时）",
    "zhD": "与其周末大补觉打乱生物钟，不如连续 4 晚提前 35 分钟熄灯。",
    "zhS": "“连续 4 晚提前 35 分钟入睡，拒绝周日睡到中午崩盘。”",
    "zhL": [
      "连着4晚提早35分钟休息。",
      "周末起床别晚过平时60分钟。",
      "手机放客厅充电。"
    ],
    "esT": "Déficit Moderado (4–6h)",
    "esD": "Adelanta 35 min el descanso por 4 noches seguidas.",
    "esS": "\"35 minutos antes por 4 noches en lugar de trasnochar y dormir de más.\"",
    "esL": [
      "Dormir 35m antes.",
      "No pasar +60m el finde.",
      "Móvil fuera de la cama."
    ],
    "ptT": "Déficit Moderado (4–6h)",
    "ptD": "Antecipe o sono em 35 min por 4 noites seguidas.",
    "ptS": "\"35 min mais cedo por 4 noites evita o cansaço de segunda.\"",
    "ptL": [
      "Deitar 35m mais cedo.",
      "Máximo +60m no domingo.",
      "Sem tela na cama."
    ],
    "deT": "Mittlere Schlafschuld (4–6 Std.)",
    "deD": "Geh 4 Nächte in Folge 35 Minuten früher schlafen.",
    "deS": "„4 Abende 35 Min. früher ins Bett statt Sonntags-Koma.“",
    "deL": [
      "35 Min. früher abdunkeln.",
      "Wochenende max. +60 Min.",
      "Handy aus dem Schlafzimmer."
    ],
    "frT": "Dette Modérée (4–6h)",
    "frD": "Couchez-vous 35 min plus tôt pendant 4 nuits de suite.",
    "frS": "« 35 minutes plus tôt sur 4 nuits plutôt qu’une grasse matinée de 3h. »",
    "frL": [
      "35 min plus tôt dès ce soir.",
      "Max +60 min le week-end.",
      "Zéro écran au lit."
    ]
  },
  "low": {
    "enT": "High Sleep Debt (7+ Hours Deficit — Cortisol Alert)",
    "enD": "Chronic short nights and late screens are taxing attention and mood regulation. Prioritize a gentle 60-minute wind-down window starting tonight.",
    "enS": "\"Treat tonight’s sleep window like an unmovable flight—screens off 45 minutes prior.\"",
    "enL": [
      "Move lights-out 45–60 minutes earlier for the next 4 consecutive nights.",
      "Cut caffeine completely after 1:00 PM during recovery.",
      "Pair evening recovery with our Deep Work Calculator so you stop overloading tired mornings."
    ],
    "koT": "고위험 수면 부채 (주 7시간 이상 누적 — 코르티솔 경보)",
    "koD": "만성적인 수면 부족과 취침 전 화면 노출이 감정 조절력과 집중력을 크게 깎고 있습니다. 오늘 밤부터 45분 일찍 화면 끄기를 최우선으로 두세요.",
    "koS": "“오늘 밤 취침 시간은 절대 바꿀 수 없는 비행기 출발 시간처럼 지킨다.”",
    "koL": [
      "향후 4일 밤 연속 취침 시각을 45~60분 앞당겨 분할 상환하세요.",
      "회복 기간 동안 오후 1시 이후 카페인을 전면 중단하세요.",
      "내일 오전 과부하를 줄이도록 아래 딥워크 계산기도 함께 확인해 보세요."
    ],
    "jaT": "高レベルの睡眠負債（7時間以上不足）",
    "jaD": "慢性的な寝不足が感情と集中力を削っています。今夜から45分早い消灯を最優先に。",
    "jaS": "「今夜の就寝時刻は乗り遅れ厳禁のフライトと同じ最優先予定。」",
    "jaL": [
      "4日連続45〜60分早寝。",
      "13時以降のカフェイン停止。",
      "明日の負荷を調整。"
    ],
    "zhT": "重度睡眠透支（周赤字 ≥ 7 小时）",
    "zhD": "长期熬夜加晚间蓝光已明显拖垮情绪与专注。从今晚起把熄灯当成头等大事。",
    "zhS": "“把今晚的关灯时间当作赶飞机一样绝对不改签。”",
    "zhL": [
      "连续4晚提前45–60分钟睡。",
      "下午1点后暂停所有咖啡因。",
      "下调明日低精力时段任务量。"
    ],
    "esT": "Deuda Alta (7+ Horas)",
    "esD": "Prioriza apagar pantallas 45 min antes durante 4 noches.",
    "esS": "\"Mi hora de dormir es innegociable esta semana.\"",
    "esL": [
      "Dormir 45-60m antes.",
      "Cero cafeína tras 13h.",
      "Bajar carga matinal."
    ],
    "ptT": "Dívida Alta (7+ Horas)",
    "ptD": "Desligue telas 45 min antes e antecipe o sono por 4 noites.",
    "ptS": "\"Meu horário de dormir é prioridade absoluta esta semana.\"",
    "ptL": [
      "Dormir 45-60m antes.",
      "Zero cafeína após 13h.",
      "Reduzir carga de manhã."
    ],
    "deT": "Hohe Schlafschuld (7+ Std.)",
    "deD": "Chronisches Defizit drückt Stimmung & Fokus. Heute 45–60 Min. früher ins Bett.",
    "deS": "„Meine Schlafenszeit ist diese Woche unantastbar.“",
    "deL": [
      "4 Nächte 45–60 Min. früher.",
      "Kein Koffein nach 13 Uhr.",
      "Morgenpensum entlasten."
    ],
    "frT": "Forte Dette de Sommeil (7h+)",
    "frD": "Priorité absolue : éteindre les écrans 45 min avant et dormir plus tôt 4 nuits.",
    "frS": "« Mon heure de coucher est non négociable cette semaine. »",
    "frL": [
      "45–60 min plus tôt sur 4 nuits.",
      "Zéro caféine après 13h.",
      "Alléger la matinée."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_sleep_debt_recovery_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });
  function detectLang() { var p = new URLSearchParams(window.location.search).get('lang'); if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase(); var nav = (navigator.language || 'en').slice(0, 2).toLowerCase(); return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en'; }
  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { var lk = locKey(); return (UI[lk] && UI[lk][key]) || UI.en[key] || ''; }
  function buildAxes() {
    var wrap = document.getElementById('axisList'); if (!wrap) return; wrap.textContent = ''; var lk = locKey();
    AXES.forEach(function (ax) {
      var row = document.createElement('div'); row.className = 'axis-row';
      var head = document.createElement('div'); head.className = 'axis-head';
      var lbl = document.createElement('label'); lbl.setAttribute('for', 'ax-' + ax.id); lbl.textContent = ax[lk] || ax.en;
      var val = document.createElement('span'); val.className = 'axis-val'; val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl); head.appendChild(val);
      var inp = document.createElement('input'); inp.type = 'range'; inp.min = '1'; inp.max = '5'; inp.value = String(state.vals[ax.id]); inp.id = 'ax-' + ax.id; inp.className = 'axis-range';
      inp.addEventListener('input', function () { state.vals[ax.id] = Number(inp.value); val.textContent = inp.value + ' / 5'; saveLocal(); });
      row.appendChild(head); row.appendChild(inp); wrap.appendChild(row);
    });
  }
  function compute() {
    var sum = 0; AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 42 ? 'low' : pct < 74 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }
  function renderResult(emit) {
    var inp = document.getElementById('noteInput'); state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'); var no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false; saveLocal();
    if (emit && typeof window.gtag === 'function') window.gtag('event', "sleep_debt_calc_complete", { tool_slug: "sleep-debt-recovery-calculator", result_band: res.band, locale: state.lang });
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals); if (typeof p.note === 'string') state.note = p.note; } catch (_) {} }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var val = t(el.getAttribute('data-i18n')); if (!val) return; if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val; });
    var back = document.getElementById('backLink'); if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    document.querySelectorAll('.bridge-card[href], .revenue-sticky-cta[href]').forEach(function (a) { try { var u = new URL(a.getAttribute('href'), window.location.origin); if (state.lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', state.lang); a.setAttribute('href', u.pathname + u.search + u.hash); } catch (_) {} });
    buildAxes(); if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) { select.value = state.lang; select.addEventListener('change', function () { state.lang = select.value; var u = new URL(window.location.href); u.searchParams.set('lang', state.lang); window.history.replaceState({}, '', u.toString()); applyI18n(); }); }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/sleep-debt-recovery-calculator.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "sleep-debt-recovery-calculator", filename: "dopabrain-sleep-debt-recovery-calculator-card.png",
          footerUrl: "dopabrain.com/portal/tools/sleep-debt-recovery-calculator.html",
          emoji: "🌙", badge: "CIRCADIAN SCIENCE • SLEEP DEBT RECOVERY",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [{ label: "Sleep Buffer", pct: res.pct, valueText: res.pct + '%', color: "#6366f1" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#6366f1", accent2: "#22d3ee"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
