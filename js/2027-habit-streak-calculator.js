/* 2027 Habit Streak Resilience Calculator — 2-Minute Rule */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "2027 Habit Streak Resilience Calculator — 2-Minute Rule | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "BEHAVIORAL HABITS • 2027 STREAK RESILIENCE",
    "heroTitle": "2027 Habit Streak Resilience Calculator — 2-Minute Rule",
    "heroLead": "Will your January 2027 habit still be standing in March? Rate 5 friction factors locally and unlock a bad-day 2-minute floor.",
    "chip1": "5 Friction Factors",
    "chip2": "2-Min Bad-Day Floor",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE HABIT DESIGN STRENGTH (1 = FRAGILE WILLPOWER, 5 = LOW-FRICTION DESIGN)",
    "step1Title": "How realistic is your habit setup on tired weekdays?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Name 1 small 2027 habit & its 2-minute version (100% local):",
    "ctaBtn": "Calculate My 90-Day Habit Survival Rate",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR 90-DAY STREAK ODDS & NEVER-MISS-TWICE RULE",
    "noteTitle": "Your Private Local Note",
    "meterLabel": "2027 90-Day Habit Survival Odds",
    "scriptTitle": "Bad-Day 2-Minute Anchor (Prevents Quitting Twice)",
    "stepsTitle": "3 Friction Tweaks To Beat February Drop-Off",
    "storyBtn": "Save 1080×1920 Habit Card (PNG)",
    "copyBtn": "Copy Anchor",
    "shareBtn": "Challenge a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "See how tiny 2-minute habits compound across 10 years?",
    "stickySub": "Explore the free Future Self Continuity Test",
    "stickyBtn": "Future Self →",
    "metaDesc": "Test if your 2027 habit plan survives Quitter’s Day and busy workweeks. Get a 2-Minute Minimum Floor & 1080×1920 Card.",
    "copied": "Habit anchor copied!",
    "shared": "Challenge link copied!",
    "savedCard": "Habit Card saved!"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "기준 복사",
    "shareBtn": "친구와 챌린지",
    "copied": "습관 문장을 복사했습니다!",
    "shared": "챌린지 링크를 복사했습니다!",
    "savedCard": "2027 습관 카드를 저장했습니다!",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "step1Sub": "모든 입력값은 내 브라우저 안에만 저장되며 외부 서버로 절대 전송되지 않습니다.",
    "noteTitle": "내 비공개 메모",
    "storyBtn": "1080×1920 습관 카드 저장 (PNG)",
    "title": "2027 습관 유지력·작심삼일 생존 계산기 (2분 룰) | DopaBrain",
    "metaDesc": "내가 세운 2027 새해 습관이 3월에도 살아남을지 5가지 마찰 요인으로 계산하고 2분 최소 루틴 카드를 받으세요.",
    "kicker": "행동 심리학 • 2027 습관 생존율 계산기",
    "heroTitle": "2027 습관 유지력·작심삼일 생존 계산기",
    "heroLead": "의지력이 아닌 환경 마찰로 90일 생존율을 점검하고, 지친 날에도 끊기지 않는 ‘2분 최소 버전’을 만들어 보세요.",
    "step1Title": "가장 피곤한 평일 저녁에도 이 습관은 얼마나 현실적인가요?",
    "ctaBtn": "내 90일 습관 생존율 계산하기",
    "meterLabel": "2027년 90일 습관 생존 확률",
    "scriptTitle": "포기 방지 2분 최소 루틴 규칙",
    "stepsTitle": "2월 중도 포기 막는 3가지 마찰 줄이기",
    "stickyTitle": "작은 2분 습관이 10년 뒤 나를 어떻게 바꿀까요?",
    "stickySub": "무료 미래의 나 테스트 (3분)",
    "stickyBtn": "미래의 나 →",
    "chip1": "5가지 마찰 요인",
    "chip2": "피곤한 날 2분 규칙",
    "step1Badge": "1단계 • 습관 설계 강도 체크 (1 = 의지력 의존, 5 = 낮은 마찰 설계)",
    "inputLabel": "선택: 2027년 작은 습관 1가지 & 2분 버전 (100% 로컬):",
    "resultBadge": "2단계 • 90일 습관 생존율 & 연속 2회 빠지지 않는 규칙"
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
    "title": "2027年 習慣継続レジリエンス計算機（2分ルール）| DopaBrain",
    "heroTitle": "2027年 習慣継続・三日坊主防止計算機",
    "ctaBtn": "90日継続確率を計算する",
    "meterLabel": "2027 90日習慣サバイバル率",
    "storyBtn": "1080×1920 カード保存 (PNG)",
    "metaDesc": "2027年の習慣プランが2月の挫折壁を越えて続くか診断。疲れた日用の「2分ミニマム基準」と1080×1920カードを生成。",
    "kicker": "行動習慣設計 • 2027 継続レジリエンス",
    "heroLead": "1月に立てた2027年の習慣は3月も続いているでしょうか？5つの摩擦要因を採点し、疲れた日でも途切れない「2分基準」を作ります。",
    "chip1": "5つの摩擦チェック",
    "chip2": "2分ミニマムルール",
    "step1Badge": "STEP 1 • 習慣設計の強さを評価（1 = 意志力頼み, 5 = 低摩擦設計）",
    "inputLabel": "任意：2027年の小習慣と「2分版」（100%ローカル）：",
    "resultBadge": "STEP 2 • 90日生存率 & 2回連続で休まないルール",
    "scriptTitle": "疲れた日の2分アンカー（2連続スキップ防止）",
    "stepsTitle": "2月の挫折を防ぐ3つの摩擦調整",
    "stickyTitle": "小さな2分習慣が10年後にどう積み上がるか確認しませんか？",
    "stickySub": "無料の「未来の自分」連続性テストを見る",
    "stickyBtn": "未来の自分 →",
    "step1Title": "疲れた平日でも続けられる現実的な設計ですか？"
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
    "title": "2027 习惯韧性与两分钟规则计算器 | DopaBrain",
    "heroTitle": "2027 习惯韧性测试（告别二月放弃）",
    "ctaBtn": "计算我的 90 天习惯存活率",
    "meterLabel": "2027 90天习惯留存概率",
    "storyBtn": "保存 1080×1920 习惯卡 (PNG)",
    "metaDesc": "测试你的 2027 习惯计划能否撑过忙碌周与放弃高发期，获取疲惫日「2分钟最低线」与 1080×1920 卡片。",
    "kicker": "行为习惯设计 • 2027 连续性韧性",
    "heroLead": "1月立下的2027习惯到3月还能坚持吗？本地评估5项阻力因子，为你设定累极了也能完成的「2分钟底线」。",
    "chip1": "5项阻力因子",
    "chip2": "2分钟底线法则",
    "step1Badge": "STEP 1 • 评估习惯设计强度（1 = 全靠意志力，5 = 低阻力顺滑设计）",
    "inputLabel": "选填：1个2027微习惯及它的「2分钟极简版」（仅本地）：",
    "resultBadge": "STEP 2 • 90天存活概率 & 不连续漏两次规则",
    "scriptTitle": "低能量日 2 分钟保底句（防止彻底断更）",
    "stepsTitle": "突破 2 月倦怠期的 3 个减阻微调",
    "stickyTitle": "想看看微小的 2 分钟习惯在 10 年后会带来什么变化吗？",
    "stickySub": "免费体验「未来的自己」连续性测试",
    "stickyBtn": "未来的自己 →",
    "step1Title": "在疲惫的工作日里，你的习惯设计够轻松吗？"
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
    "title": "Calculadora de Hábitos 2027 (Regla 2 Minutos) | DopaBrain",
    "heroTitle": "Calculadora de Supervivencia de Hábitos 2027",
    "ctaBtn": "Calcular Probabilidad a 90 Días",
    "meterLabel": "Probabilidad de Éxito 90 Días",
    "storyBtn": "Guardar Tarjeta 1080×1920",
    "metaDesc": "Comprueba si tu hábito 2027 sobrevive semanas agotadoras y obtén un mínimo de 2 minutos + tarjeta 1080×1920.",
    "kicker": "HÁBITOS CONDUCTUALES • RESILIENCIA DE RACHA 2027",
    "heroLead": "¿Seguirá vivo tu hábito de enero en marzo? Evalúa 5 factores de fricción en local y define un suelo mínimo de 2 minutos para días duros.",
    "chip1": "5 Factores de Fricción",
    "chip2": "Suelo de 2 Minutos",
    "step1Badge": "PASO 1 • EVALÚA EL DISEÑO DE TU HÁBITO (1 = FRÁGIL, 5 = BAJA FRICCIÓN)",
    "inputLabel": "Opcional: Tu hábito 2027 y su versión de 2 minutos (100% local):",
    "resultBadge": "PASO 2 • PROBABILIDAD A 90 DÍAS Y REGLA DE NO FALLAR DOS VECES",
    "scriptTitle": "Ancla de 2 minutos para días agotadores",
    "stepsTitle": "3 ajustes de fricción para superar febrero",
    "stickyTitle": "¿Cómo se acumulan hábitos de 2 minutos durante 10 años?",
    "stickySub": "Explora el Test gratuito de Continuidad del Yo Futuro",
    "stickyBtn": "Yo Futuro →",
    "step1Title": "¿Qué tan realista es tu hábito en días cansados?"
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
    "title": "Calculadora de Consistência de Hábitos 2027 | DopaBrain",
    "heroTitle": "Calculadora de Sobrevivência de Hábitos 2027",
    "ctaBtn": "Calcular Chance de 90 Dias",
    "meterLabel": "Índice de Consistência 2027",
    "storyBtn": "Salvar Card 1080×1920",
    "metaDesc": "Teste se seu hábito 2027 sobrevive às semanas corridas e defina um piso de 2 minutos + card 1080×1920.",
    "kicker": "DESIGN DE HÁBITOS • RESILIÊNCIA DE SEQUÊNCIA 2027",
    "heroLead": "Seu hábito de janeiro ainda estará de pé em março? Avalie 5 fatores de atrito localmente e crie um piso mínimo de 2 minutos.",
    "chip1": "5 Fatores de Atrito",
    "chip2": "Piso de 2 Minutos",
    "step1Badge": "PASSO 1 • AVALIE SEU DESIGN DE HÁBITO (1 = FRÁGIL, 5 = BAIXO ATRITO)",
    "inputLabel": "Opcional: Seu hábito 2027 e a versão de 2 minutos (100% local):",
    "resultBadge": "PASSO 2 • CHANCE EM 90 DIAS & REGRA DE NÃO FALHAR DUAS VEZES",
    "scriptTitle": "Âncora de 2 minutos para dias difíceis",
    "stepsTitle": "3 ajustes de atrito para passar de fevereiro",
    "stickyTitle": "Veja como hábitos de 2 minutos se acumulam em 10 anos",
    "stickySub": "Faça o Teste gratuito de Continuidade do Eu Futuro",
    "stickyBtn": "Eu Futuro →",
    "step1Title": "Quão realista é seu hábito em dias úteis cansativos?"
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
    "title": "2027 Gewohnheits-Rechner (2-Minuten-Regel) | DopaBrain",
    "heroTitle": "2027 Gewohnheits-Resilienz-Rechner",
    "ctaBtn": "90-Tage-Überlebenschance berechnen",
    "meterLabel": "2027 90-Tage-Erfolgsquote",
    "storyBtn": "1080×1920 Karte speichern",
    "metaDesc": "Prüfe lokal, ob deine Gewohnheit 2027 volle Arbeitswochen überlebt – mit 2-Minuten-Minimum und 1080×1920 Karte.",
    "kicker": "VERHALTENSDESIGN • 2027 GEWOHNHEITS-RESILIENZ",
    "heroLead": "Steht dein Januar-Vorsatz auch im März noch? Bewerte 5 Reibungspunkte lokal und sichere dir ein entspanntes 2-Minuten-Minimum.",
    "chip1": "5 Reibungsfaktoren",
    "chip2": "2-Min-Minimum",
    "step1Badge": "SCHRITT 1 • GEWOHNHEITSDESIGN PRÜFEN (1 = REINE WILLENSKRAFT, 5 = LEICHTGÄNGIG)",
    "inputLabel": "Optional: Eine kleine 2027-Gewohnheit & ihre 2-Minuten-Version:",
    "resultBadge": "SCHRITT 2 • 90-TAGE-CHANCE & NIE-ZWEIMAL-AUSSETZEN-REGEL",
    "scriptTitle": "2-Minuten-Anker für müde Tage",
    "stepsTitle": "3 Reibungstricks gegen das Februar-Tief",
    "stickyTitle": "Wie wirken winzige 2-Minuten-Gewohnheiten über 10 Jahre?",
    "stickySub": "Kostenlosen Zukunfts-Ich-Kontinuitätstest entdecken",
    "stickyBtn": "Zukunfts-Ich →",
    "step1Title": "Wie realistisch ist deine Gewohnheit an müden Werktagen?"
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
    "title": "Calculateur de Tenue d’Habitudes 2027 | DopaBrain",
    "heroTitle": "Calculateur d’Endurance d’Habitudes 2027",
    "ctaBtn": "Calculer mes Chances à 90 Jours",
    "meterLabel": "Probabilité de Tenue à 90 Jours",
    "storyBtn": "Enregistrer la carte 1080×1920",
    "metaDesc": "Vérifiez si votre habitude 2027 tiendra face aux semaines chargées et débloquez un minimum de 2 minutes + carte 1080×1920.",
    "kicker": "HABITUDES DURABLES • RÉSILIENCE DE SÉRIE 2027",
    "heroLead": "Votre résolution de janvier tiendra-t-elle en mars ? Évaluez 5 frictions en local et créez un seuil minimal de 2 minutes.",
    "chip1": "5 Frictions Clés",
    "chip2": "Seuil 2 Minutes",
    "step1Badge": "ÉTAPE 1 • TESTEZ VOTRE DESIGN D’HABITUDE (1 = FRAGILE, 5 = FLUIDE)",
    "inputLabel": "Optionnel : 1 petite habitude 2027 et sa version 2 minutes (local) :",
    "resultBadge": "ÉTAPE 2 • TAUX SUR 90 JOURS & RÈGLE DU JAMAIS DEUX FOIS",
    "scriptTitle": "Ancre de 2 minutes pour les jours de fatigue",
    "stepsTitle": "3 réglages de friction pour passer le cap de février",
    "stickyTitle": "Voir l’effet composé d’habitudes de 2 minutes sur 10 ans ?",
    "stickySub": "Essayez le test gratuit de continuité avec votre Futur Soi",
    "stickyBtn": "Futur Soi →",
    "step1Title": "Votre habitude tient-elle les jours de fatigue ?"
  }
};
  var AXES = [
  {
    "id": "floor",
    "en": "Can you shrink today’s rep to <= 2 minutes on exhausting days?",
    "ko": "피곤한 날엔 딱 2분 미만 최소 버전으로 줄일 수 있나요?",
    "ja": "疲れた日は2分未満の最小版に縮小できますか？",
    "zh": "状态差时能把它缩成 2 分钟保底版吗？",
    "es": "¿Puedes reducirlo a 2 minutos en días agotadores?",
    "pt": "Consegue reduzir para 2 minutos nos dias cansados?",
    "de": "Lässt es sich an müden Tagen auf 2 Minuten schrumpfen?",
    "fr": "Pouvez-vous réduire à 2 minutes les jours de fatigue ?"
  },
  {
    "id": "cue",
    "en": "Linked directly to an existing anchor (coffee, brushing teeth, work shutdown)",
    "ko": "기존 고정 행동(모닝커피·양치·퇴근 직후) 바로 뒤에 붙였나요?",
    "ja": "既存の習慣（コーヒー・歯磨き等）の直後に紐づけていますか？",
    "zh": "是否已紧贴一个现有固定触发器（如喝水/刷牙后）？",
    "es": "¿Va ligado justo después de un ancla diaria fija?",
    "pt": "Está ligado logo após um hábito fixo já existente?",
    "de": "Direkt an einen bestehenden Anker gekoppelt?",
    "fr": "Lié juste après un rituel déjà ancré ?"
  },
  {
    "id": "prep",
    "en": "Tools pre-staged the night before (shoes out, book open, water ready)",
    "ko": "도구·장비(운동화, 책, 물)가 전날 밤 이미 꺼내져 있나요?",
    "ja": "道具は前夜からすぐ手に取れる位置に置いてありますか？",
    "zh": "所需物品是否已在前晚放在顺手零阻碍的位置？",
    "es": "¿Tienes todo preparado desde la noche anterior?",
    "pt": "O ambiente fica pronto na noite anterior?",
    "de": "Liegen die Utensilien schon abends griffbereit?",
    "fr": "Tout est-il prêt dès la veille au soir ?"
  },
  {
    "id": "miss",
    "en": "Zero perfectionism: willing to resume cleanly after missing 1 day",
    "ko": "하루 빠져도 자책 없이 다음 날 바로 복귀할 마음 준비",
    "ja": "1日休んでも自己嫌悪せず翌日すぐ戻れる柔軟さ",
    "zh": "断签1天也不内耗、次日无痛重启的心态",
    "es": "Capacidad de retomar sin culpa tras fallar 1 día",
    "pt": "Disposição para retomar no dia seguinte sem culpa",
    "de": "Bereitschaft, nach 1 Pause ohne Schuld weiterzumachen",
    "fr": "Capacité à reprendre sans culpabilité après 1 oubli"
  },
  {
    "id": "env",
    "en": "Distracting notifications or scrolling cues removed from your trigger zone",
    "ko": "습관 시작 시간대 주변에서 폰·알림 방해 요소를 치웠나요?",
    "ja": "開始時間帯のスマホ・通知の誘惑を遠ざけていますか？",
    "zh": "行动窗口期是否已屏蔽手机弹出通知的干扰？",
    "es": "¿Eliminaste distracciones y alertas del entorno?",
    "pt": "Eliminou distrações de tela do horário do hábito?",
    "de": "Störende Handy-Benachrichtigungen aus der Zone entfernt?",
    "fr": "Notifications gênantes éloignées de la zone d’action ?"
  }
];
  var TIERS = {
  "low": {
    "enT": "High February Drop-Off Risk (Too Much Willpower Required)",
    "enD": "Your habit setup depends heavily on high-mood motivation—which collapses in busy weeks. Shrink the entry barrier to 2 minutes tonight.",
    "enS": "\"On hard days I shrink the scope—not the commitment. Two minutes still counts 100%.\"",
    "enL": [
      "Shrink Day 1–14 to an embarrassingly easy 2-minute floor.",
      "Place the physical cue visibly where you walk past it at the exact anchor time.",
      "Use Never-Miss-Twice: missing once is rest, missing twice is a system tweak."
    ],
    "koT": "작심삼일 주의보 (의지력 의존도 과다)",
    "koD": "현재 설계는 컨디션이 좋은 날에만 버틸 수 있습니다. 바쁜 평일 저녁을 위해 진입 장벽을 ‘2분 최소 버전’으로 낮추세요.",
    "koS": "“힘든 날엔 크기를 줄일 뿐 끈을 놓지 않는다. 딱 2분만 해도 오늘 성공은 100%다.”",
    "koL": [
      "첫 2주는 우스울 만큼 쉬운 ‘2분 최소 버전’으로 목표를 확 낮추세요.",
      "퇴근 후 바로 눈에 띄는 자리에 운동복·책 등 물리적 신호를 두세요.",
      "하루 빠지더라도 이틀 연속 빠지지 않는 ‘Never-Miss-Twice’ 규칙만 지키세요."
    ],
    "jaT": "三日坊主リスク高め（意志力頼み設計）",
    "jaD": "疲労した平日に耐えられる最小2分ラインをまず作りましょう。",
    "jaS": "「疲れた日は量を減らし、習慣の火だけは2分守る。」",
    "jaL": [
      "最初の2週間は2分ルールに縮小。",
      "前夜に道具を見える位置へ置く。",
      "2日連続では休まない設計にする。"
    ],
    "zhT": "二月断签高风险（过度依赖意志力）",
    "zhD": "当前设定对高精力依赖太重，先把保底动作缩到2分钟以内。",
    "zhS": "“疲惫日缩小动作体积，不中断身份连续性。做2分钟也算100%完成。”",
    "zhL": [
      "前两周先锁定2分钟无痛保底动作。",
      "前晚就把物品摆在动线上。",
      "牢记“绝不连续两天断签”。"
    ],
    "esT": "Riesgo Alto en Febrero",
    "esD": "Reduce hoy mismo el mínimo a 2 minutos reales.",
    "esS": "\"Dos minutos en un día malo mantienen vivo el hábito.\"",
    "esL": [
      "Fija mínimo de 2 min.",
      "Prepara el entorno de noche.",
      "No falles dos días seguidos."
    ],
    "ptT": "Alto Risco de Desistir",
    "ptD": "Baixe a régua para 2 minutos nos dias corridos.",
    "ptS": "\"Dois minutos no dia ruim valem 100% para a constância.\"",
    "ptL": [
      "Reduza o piso para 2 min.",
      "Deixe tudo visível à noite.",
      "Nunca falhe dois dias seguidos."
    ],
    "deT": "Hohes Abbruch-Risiko",
    "deD": "Senke die Hürde heute auf echte 2 Minuten.",
    "deS": "„Zwei Minuten am müden Tag halten das System stabil.“",
    "deL": [
      "2-Minuten-Minimum festlegen.",
      "Utensilien abends bereitlegen.",
      "Nie zweimal in Folge aussetzen."
    ],
    "frT": "Risque Élevé en Février",
    "frD": "Réduisez le seuil dès ce soir à 2 minutes.",
    "frS": "« Deux minutes un jour difficile protègent la série. »",
    "frL": [
      "Fixer un seuil à 2 min.",
      "Préparer la veille.",
      "Ne jamais rater 2 jours de suite."
    ]
  },
  "mid": {
    "enT": "Steady Contender (One Friction Tweak From Unbreakable)",
    "enD": "Solid base! Removing one tiny setup step on tired evenings locks this habit cleanly past Quitter’s Day.",
    "enS": "\"Prepped the night before, anchored to coffee, and never missing twice.\"",
    "enL": [
      "Tighten pre-staging tonight so starting takes under 15 seconds.",
      "Track wins cleanly without punishing occasional rest days.",
      "Invite a #friend accountability check-in partner."
    ],
    "koT": "순항 가능 구간 (마찰 1개만 더 줄이면 완성)",
    "koD": "좋은 기반을 갖췄습니다! 시작 전 준비 시간을 15초 이내로 줄이면 3개월 이상 무난히 이어집니다.",
    "koS": "“전날 밤 세팅 완료, 모닝 루틴에 찰싹 붙이기, 그리고 이틀 연속 휴식 금지.”",
    "koL": [
      "습관 시작까지 걸리는 준비 시간을 15초 이내로 단축하세요.",
      "달력에 완벽한 연속 숫자 대신 주 4~5회 넉넉한 리듬을 체크하세요.",
      "친구 챌린지 링크로 가벼운 인증 파트너를 만들어 보세요."
    ],
    "jaT": "安定圏（あと1つ摩擦を減らせば定着）",
    "jaD": "良い設計です。前夜セッティングで着手15秒以内を目指しましょう。",
    "jaS": "「前夜準備×既存ルーチン接続で迷わず着火。」",
    "jaL": [
      "着手15秒以内の環境整備。",
      "週4-5回ペースで十分合格とする。",
      "友達と結果シェアで継続。"
    ],
    "zhT": "稳步进阶区（再砍 1 处摩擦即可稳态）",
    "zhD": "设计很不错，只要再减少晚间启动阻力就能轻松撑过90天。",
    "zhS": "“前晚预设好，15秒无痛启动，绝不连续两天跳过。”",
    "zhL": [
      "把启动准备压到15秒以内。",
      "允许每周1-2天弹性休息。",
      "发给好友互相打卡鼓励。"
    ],
    "esT": "Buen Ritmo",
    "esD": "Ajusta un paso previo para hacerlo automático.",
    "esS": "\"Listo desde la noche anterior en 15 segundos.\"",
    "esL": [
      "Prepara en 15s.",
      "Flexibilidad sin culpa.",
      "Comparte con un amigo."
    ],
    "ptT": "Bom Ritmo",
    "ptD": "Simplifique 1 passo prévio para automatizar.",
    "ptS": "\"Ambiente pronto à noite em 15 segundos.\"",
    "ptL": [
      "Inicie em menos de 15s.",
      "Celebre consistência semanal.",
      "Compartilhe com amigo."
    ],
    "deT": "Stabile Basis",
    "deD": "Senke noch 1 Einstiegs-Hürde für Volltreffer-Quote.",
    "deS": "„Abends vorbereitet, in 15 Sekunden startklar.“",
    "deL": [
      "Start unter 15s halten.",
      "Wochenrhythmus zählen.",
      "Freund als Buddy einladen."
    ],
    "frT": "Bonne Base",
    "frD": "Simplifiez une dernière friction ce soir.",
    "frS": "« Préparé la veille, lancé en 15 secondes. »",
    "frL": [
      "Démarrage sous 15s.",
      "Rythme hebdo souple.",
      "Partager à un ami."
    ]
  },
  "high": {
    "enT": "Anti-Fragile 2027 Habit Architecture",
    "enD": "Friction-light cues, smart anchors, and clean bad-day resilience—your habit compounds steadily all year without willpower burnout.",
    "enS": "\"Tiny daily reps, zero drama—my 2027 systems run cleanly on autopilot.\"",
    "enL": [
      "Hold steady for 21 days before gently increasing scope by 10%.",
      "Save your Habit Card PNG and challenge a friend to match it.",
      "Pair your open focus window with the Screen-Time Calculator below."
    ],
    "koT": "단단한 자동화 습관 설계 (2027 장기 지속형)",
    "koD": "낮은 마찰, 확실한 앵커, 유연한 회복력까지 모두 갖춘 최상위 습관 구조입니다. 의지력 소모 없이 1년 내내 굴러갑니다.",
    "koS": "“극적인 결심 대신 조용한 매일의 2분. 나의 2027 습관은 자동으로 굴러간다.”",
    "koL": [
      "욕심내지 말고 최소 21일간 현재 강도를 그대로 유지하세요.",
      "습관 카드를 저장해 친구와 함께 가볍게 90일 완주에 도전하세요.",
      "아래 스크린타임 계산기로 하루에 돌려받은 시간까지 확인해 보세요."
    ],
    "jaT": "盤石な2027習慣システム（自走レベル）",
    "jaD": "意志力ゼロで続く理想的な環境設計です。最初の3週間は増やさず維持しましょう。",
    "jaS": "「劇的な根性ではなく静かな毎日の積み上げ。」",
    "jaL": [
      "まずは21日間現状ペース維持。",
      "カードを保存し友人と共有。",
      "浮いた時間を次の楽しみに使う。"
    ],
    "zhT": "反脆弱 2027 习惯飞轮（自动运转）",
    "zhD": "几乎不费意志力的完美设计，先稳稳跑完前21天再考虑加量。",
    "zhS": "“不靠硬撑与激情，只靠轻巧稳定每日自动运转。”",
    "zhL": [
      "前21天稳住别轻易加码。",
      "保存习惯卡片对比好友。",
      "用下面工具算算攒回来的专注时间。"
    ],
    "esT": "Sistema Antifrágil 2027",
    "esD": "Tu diseño rueda en piloto automático sin quemarte.",
    "esS": "\"Repeticiones pequeñas, cero drama todo 2027.\"",
    "esL": [
      "Mantén 21 días sin subir peso.",
      "Guarda tu tarjeta.",
      "Mide tu tiempo recuperado."
    ],
    "ptT": "Sistema Antifrágil 2027",
    "ptD": "Leveza e gatilhos claros prontos para o ano inteiro.",
    "ptS": "\"Pequenos passos diários, zero exaustão.\"",
    "ptL": [
      "Sustente 21 dias antes de ampliar.",
      "Salve seu card.",
      "Recupere horas longe das telas."
    ],
    "deT": "Antifragiles 2027-System",
    "deD": "Läuft ruhig ohne Willenskraft-Verschleiß das ganze Jahr.",
    "deS": "„Kleine Schritte, kein Drama – mein System trägt mich.“",
    "deL": [
      "21 Tage ruhig stabilisieren.",
      "Karte speichern & teilen.",
      "Bildschirmzeit-Gewinn messen."
    ],
    "frT": "Système Antifragile 2027",
    "frD": "Zéro friction inutile : votre routine tiendra toute l’année.",
    "frS": "« Petits gestes calmes, zéro drame en 2027. »",
    "frL": [
      "Stabiliser 21 jours.",
      "Télécharger la carte.",
      "Mesurer le temps récupéré."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_2027_habit_streak_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }
  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { var lk = locKey(); return (UI[lk] && UI[lk][key]) || UI.en[key] || ''; }
  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    var lk = locKey();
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
    var sum = 0;
    AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round((sum / 25) * 100);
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
    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit && typeof window.gtag === 'function') {
      window.gtag('event', "habit_streak_2027_complete", { tool_slug: "2027-habit-streak-calculator", result_band: res.band, locale: state.lang });
    }
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals); if (typeof p.note === 'string') state.note = p.note; } catch (_) {} }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var val = t(el.getAttribute('data-i18n')); if (!val) return; if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val; });
    var back = document.getElementById('backLink'); if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    document.querySelectorAll('.bridge-card[href], .revenue-sticky-cta[href]').forEach(function (a) { try { var u = new URL(a.getAttribute('href'), window.location.origin); if (state.lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', state.lang); a.setAttribute('href', u.pathname + u.search + u.hash); } catch (_) {} });
    buildAxes();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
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
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/2027-habit-streak-calculator.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "2027-habit-streak-calculator", filename: "dopabrain-2027-habit-streak-calculator-card.png",
          footerUrl: "dopabrain.com/portal/tools/2027-habit-streak-calculator.html",
          emoji: "🌱", badge: "BEHAVIORAL HABITS • 2027 STREAK RESILIENCE",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [{ label: "Survival Rate", pct: res.pct, valueText: res.pct + '%', color: "#10b981" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#10b981", accent2: "#38bdf8"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
