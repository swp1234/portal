/* Social Jetlag & Weekend Sleep-Debt Recovery Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Social Jetlag & Weekend Sleep-Debt Recovery Planner | DopaBrain",
    "metaDesc": "Sleeping until noon on Saturday and Sunday yet feeling wrecked every Monday morning? Audit 5 social-jetlag habits locally and build a smooth sleep-debt recovery weekend.",
    "kicker": "CIRCADIAN HEALTH • SOCIAL JETLAG & WEEKEND SLEEP RECOVERY",
    "heroTitle": "Social Jetlag & Weekend Sleep-Debt Recovery Planner",
    "heroLead": "Sleeping until noon on Saturday and Sunday yet feeling wrecked every Monday morning? Audit 5 social-jetlag habits locally and build a smooth sleep-debt recovery weekend.",
    "chip1": "5 Jetlag Traps",
    "chip2": "90-Min Anchor Rule",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR WEEKEND SLEEP-SHIFT PATTERNS (1 = STEADY, 5 = 3H+ SHIFT)",
    "step1Title": "How far does your weekend clock drift from Monday morning?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My weekday wake time & max +60–90 min weekend wake target (100% local):",
    "ctaBtn": "Build My Social-Jetlag Recovery Plan",
    "resultBadge": "STEP 2 • YOUR MONDAY-PROOF WEEKEND SLEEP PROTOCOL",
    "noteTitle": "My Weekend Wake-Time Anchor",
    "meterLabel": "Circadian Consistency",
    "scriptTitle": "Smart Sleep-Debt Rule (Early Bed + Short Nap)",
    "stepsTitle": "3 Chronobiology Rules That Erase Monday Social Jetlag",
    "stickyTitle": "Need help winding down 30 minutes earlier Sunday night?",
    "stickySub": "Open the free White Noise & Rain Sleep Mixer",
    "stickyBtn": "Sunday Sleep →",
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
    "title": "주말 몰아자기(사회적 시차) 교정 & 월요병 없는 수면 회복기 | DopaBrain",
    "metaDesc": "주말에 정오까지 몰아 잤는데 월요일 아침이 오히려 시차 적응처럼 멍한가요? 5가지 사회적 시차 습관을 점검하고 월요병 없이 피로를 갚는 주말 수면 회복 공식을 설계하세요.",
    "kicker": "일주기 건강 · 주말 몰아자기(사회적 시차) 회복 & 월요병 예방기",
    "heroTitle": "주말 몰아자기(사회적 시차) 교정 & 월요병 없는 수면 회복기",
    "heroLead": "주말에 정오까지 몰아 잤는데 월요일 아침이 오히려 시차 적응처럼 멍한가요? 5가지 사회적 시차 습관을 점검하고 월요병 없이 피로를 갚는 주말 수면 회복 공식을 설계하세요.",
    "chip1": "5가지 시차 함정",
    "chip2": "90분 기상 앵커",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 평일·주말 수면 리듬 격차 점검 (1 = 일정, 5 = 3시간+ 어긋남)",
    "step1Title": "평일과 주말 사이의 기상·취침 리듬이 가장 크게 벌어지는 부분은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 평일 기상 시각 & 주말 최대 +60~90분 기상 목표 (100% 로컬):",
    "ctaBtn": "내 사회적 시차 교정·주말 회복 플랜 보기",
    "resultBadge": "2단계 • 월요병을 없애는 주말 수면 회복 프로토콜",
    "noteTitle": "주말 기상 앵커 시각",
    "meterLabel": "생체시계 일관성 지수",
    "scriptTitle": "현명한 수면 부채 상환 공식",
    "stepsTitle": "월요일 아침 멍함을 지우는 3가지 시간생물학 원칙",
    "stickyTitle": "일요일 밤 30분 일찍 편안히 잠들도록 수면 사운드를 맞춰 볼까요?",
    "stickySub": "무료 빗소리·화이트 노이즈 수면 믹서 열기",
    "stickyBtn": "일요일 숙면 →",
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
    "title": "周末狂补觉(社交时差)矫正与防周一犯困规划器 | DopaBrain",
    "heroTitle": "周末狂补觉(社交时差)矫正与防周一犯困规划器",
    "heroLead": "平时缺觉指望周末大睡一场，结果越补越头昏、周日夜彻底失眠？本地识别5大社交时差陷阱，靠+90分钟上限锚点和早午25分钟小睡优雅还清睡债。",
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
    "metaDesc": "周六日睡到中午12点，结果周一早上反而像倒国际时差一样昏沉？本地排查5大社交时差误区，用科学节奏还清平日睡眠债而不撞毁生物钟。",
    "kicker": "昼夜节律健康 • 周末补觉社交时差修复",
    "chip1": "5大时差陷阱",
    "chip2": "90分钟起床锚点",
    "step1Badge": "第 1 步 • 评估工作日与周末睡眠节奏漂移度（1 = 稳定，5 = 差3小时+）",
    "step1Title": "周末生物钟通常是从哪个方向与周一早起拉开巨大鸿沟的？",
    "step1Sub": "全部评估与起床锚点仅存本地浏览器，不上传个人作息数据。",
    "inputLabel": "选填：我的工作日标准起床点 & 周末最多顺延+60到90分钟的起床锚点（100%本地）：",
    "ctaBtn": "生成我的社交时差无痛还债方案",
    "resultBadge": "第 2 步 • 你的周一零昏沉周末补觉协议",
    "noteTitle": "我的周末固定起床锚点",
    "meterLabel": "生物钟一致性得分",
    "scriptTitle": "不伤生物钟的“早睡+早午小憩”科学还债公式",
    "stepsTitle": "一举抹平周一早晨如隔时区晕眩感的3条时间生物学铁律",
    "stickyTitle": "需要周日晚提前30分钟温柔入睡的舒缓声景助眠吗？",
    "stickySub": "打开免费雨声与白噪音助眠混音器",
    "stickyBtn": "周日好眠 →"
  },
  "ja": {
    "title": "週末寝だめ（社会的時差ボケ）矯正＆月曜病ゼロ睡眠回復 | DopaBrain",
    "heroTitle": "週末寝だめ矯正＆月曜だるさゼロ睡眠プランナー",
    "heroLead": "平日の寝不足を週末にまとめて返そうとして逆に月曜が辛くなっていませんか？5つの時差トラップをローカル点検し、+90分起床アンカーで楽に負債を返します。",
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
    "metaDesc": "土日に昼まで寝だめしたのに月曜朝がかえって海外時差のように重だるいですか？5つの社会的時差ボケ習慣を点検し、月曜に響かない賢い睡眠負債の返し方を設計します。",
    "kicker": "概日リズムケア • 社会的時差ボケ＆週末回復プラン",
    "chip1": "5つの時差罠",
    "chip2": "90分起床アンカー",
    "step1Badge": "STEP 1 • 平日と週末のリズムズレを評価（1 = 安定、5 = 3時間以上のズレ）",
    "step1Title": "月曜の朝と週末の睡眠リズムが大きく離れてしまう主な習慣は何ですか？",
    "step1Sub": "回答や目標時刻はブラウザ内にのみ保存され、外部送信されることはありません。",
    "inputLabel": "任意：平日の起床時刻＆週末の最大＋60〜90分アンカー目標（100% ローカル）：",
    "ctaBtn": "社会的時差ボケ解消プランを作る",
    "resultBadge": "STEP 2 • 月曜朝の頭重感を消す週末リカバリー手順",
    "noteTitle": "週末に守る起床アンカー時刻",
    "meterLabel": "体内時計の一貫性スコア",
    "scriptTitle": "体内時計を壊さず睡眠負債を返す公式",
    "stepsTitle": "月曜の社会的時差ボケを消し去る3つの時間生物学ルール",
    "stickyTitle": "日曜夜30分早く心地よく眠りにつくための雨音・環境音を使いますか？",
    "stickySub": "無料のホワイトノイズ・雨音ミキサーを開く",
    "stickyBtn": "日曜安眠 →"
  },
  "es": {
    "title": "Planificador contra Jet Lag Social y Recuperación de Sueño | DopaBrain",
    "metaDesc": "¿Duermes hasta mediodía el sábado y domingo pero llegas destrozado el lunes? Audita 5 hábitos de jet lag social en local y recupera sueño sin arruinar tu lunes.",
    "kicker": "SALUD CIRCADIANA • JET LAG SOCIAL Y SUEÑO DE FIN DE SEMANA",
    "heroTitle": "Planificador de Jet Lag Social y Sueño de Fin de Semana",
    "heroLead": "¿Compensas la falta de sueño durmiendo hasta las 12 PM el domingo y el lunes no rindes? Evalúa 5 trampas circadianas en local y protege tu energía semanal.",
    "chip1": "5 Trampas de Jet Lag",
    "chip2": "Regla +90 Min",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TU DESFASE DE FIN DE SEMANA (1 = ESTABLE, 5 = +3H DESFASE)",
    "step1Title": "¿Cuánto se aleja tu horario del fin de semana respecto al lunes?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Mi hora habitual entre semana y tope de +60–90 min en fin de semana (100% local):",
    "ctaBtn": "Crear Mi Plan Contra Jet Lag Social",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE SUEÑO A PRUEBA DE LUNES",
    "noteTitle": "Mi Ancla de Despertar en Fin de Semana",
    "meterLabel": "Consistencia Circadiana",
    "scriptTitle": "Regla Inteligente de Deuda de Sueño (Dormir Antes + Siesta Breve)",
    "stepsTitle": "3 Reglas de Cronobiología para Borrar el Pesado Lunes",
    "stickyTitle": "¿Necesitas ayuda para bajar luces 30 min antes el domingo?",
    "stickySub": "Abre gratis Ruido Blanco y Lluvia para Dormir",
    "stickyBtn": "Sueño Domingo →",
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
    "title": "Planejador contra Jet Lag Social e Dívida de Sono | DopaBrain",
    "metaDesc": "Dormindo até meio-dia no sábado e domingo e acordando destruído na segunda-feira? Audite 5 hábitos de jet lag social no navegador e proteja sua energia da semana.",
    "kicker": "SAÚDE CIRCADIANA • JET LAG SOCIAL NO FIM DE SEMANA",
    "heroTitle": "Planejador de Jet Lag Social e Sono de Fim de Semana",
    "heroLead": "Compensa o cansaço dormindo até tarde no fim de semana e sofre toda segunda de manhã? Avalie 5 desvios circadianos localmente e ajuste sua recuperação.",
    "chip1": "5 Armadilhas Circadianas",
    "chip2": "Regra +90 Min",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE SEU DESVIO NO FIM DE SEMANA (1 = FIRME, 5 = +3H)",
    "step1Title": "Quanto seu relógio de sábado e domingo descola da segunda-feira?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Meu horário útil de acordar e teto de +60–90 min no fim de semana (100% local):",
    "ctaBtn": "Montar Meu Plano Anti-Jet Lag Social",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO À PROVA DE SEGUNDA-FEIRA",
    "noteTitle": "Minha Âncora de Despertar no Fim de Semana",
    "meterLabel": "Consistência Circadiana",
    "scriptTitle": "Regra Inteligente de Dívida de Sono (Dormir Cedo + Soneca Curta)",
    "stepsTitle": "3 Regras de Cronobiologia para Apagar a Ressaca da Segunda",
    "stickyTitle": "Quer ajuda para desacelerar 30 min antes no domingo à noite?",
    "stickySub": "Abra grátis Ruído Branco e Chuva",
    "stickyBtn": "Sono de Domingo →",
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
    "title": "Social Jetlag & Schlafschuld am Wochenende sanft abbauen | DopaBrain",
    "heroTitle": "Social Jetlag & Schlafschuld-Ausgleich Planer",
    "heroLead": "Wochentags zu wenig Schlaf und am Wochenende bis mittags nachholen — mit Montags-Kater? Analysiere 5 Rhythmus-Fallen lokal und zahle Schlafschuld ohne Uhr-Crash zurück.",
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
    "metaDesc": "Samstag & Sonntag bis mittags schlafen und montags trotzdem wie nach Langstreckenflug fühlen? Prüfe 5 Social-Jetlag-Fallen lokal für einen fitten Montag.",
    "kicker": "CHRONOBIOLOGIE • SOCIAL-JETLAG-ERHOLUNG",
    "chip1": "5 Jetlag-Fallen",
    "chip2": "90-Min-Anker",
    "step1Badge": "SCHRITT 1 • RHYTHMUS-VERSCHIEBUNG PRÜFEN (1 = KONSTANT, 5 = 3 STD.+ DRIFT)",
    "step1Title": "Wie weit driftet dein Wochenend-Takt vom Montagmorgen weg?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Meine Werktags-Aufstehzeit & max. +60–90 Min. Wochenend-Ziel (100 % lokal):",
    "ctaBtn": "Meinen Social-Jetlag-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN MONTAGS-SICHERES SCHLAF-PROTOKOLL",
    "noteTitle": "Mein Wochenend-Aufsteh-Anker",
    "meterLabel": "Zirkadiane Stabilität",
    "scriptTitle": "Kluge Schlafschuld-Regel (früher schlafen + kurzer Nap)",
    "stepsTitle": "3 chronobiologische Hebel gegen Montags-Jetlag",
    "stickyTitle": "Sonntagabend 30 Min. früher mit sanftem Regen & White Noise abschalten?",
    "stickySub": "Kostenlosen White-Noise- & Regen-Mixer öffnen",
    "stickyBtn": "Sonntagsschlaf →"
  },
  "fr": {
    "title": "Jetlag Social & Récupération de Dette de Sommeil Week-end | DopaBrain",
    "heroTitle": "Planificateur Anti-Jetlag Social du Week-end",
    "heroLead": "Rattraper la fatigue en faisant le tour du cadran samedi et dimanche dérègle lundi matin. Repérez 5 décalages en local et récupérez en douceur grâce à la règle des +90 min.",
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
    "metaDesc": "Dormir jusqu’à midi le week-end et se sentir groggy chaque lundi matin ? Auditez 5 pièges de jetlag social en local et remboursez votre dette sans casser votre horloge.",
    "kicker": "CHRONOBIOLOGIE • JETLAG SOCIAL & SOMMEIL",
    "chip1": "5 pièges de décalage",
    "chip2": "Ancre max +90 min",
    "step1Badge": "ÉTAPE 1 • MESURER LA DÉRIVE WEEK-END (1 = RÉGULIER, 5 = +3H DE DÉCALAGE)",
    "step1Title": "À quel point votre rythme du week-end s’écarte-t-il du lundi matin ?",
    "step1Sub": "Vos horaires et réponses restent 100 % locaux dans votre navigateur.",
    "inputLabel": "Optionnel : Mon heure de lever en semaine & objectif max +60–90 min le week-end (100 % local) :",
    "ctaBtn": "Construire mon plan anti-jetlag social",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE SOMMEIL ANTI-LUNDI DIFFICILE",
    "noteTitle": "Mon ancre de réveil le week-end",
    "meterLabel": "Régularité circadienne",
    "scriptTitle": "Formule intelligente (coucher plus tôt + micro-sieste)",
    "stepsTitle": "3 règles chronobiologiques qui effacent le jetlag du lundi",
    "stickyTitle": "Besoin d’un son doux de pluie dimanche soir pour vous coucher 30 min plus tôt ?",
    "stickySub": "Ouvrir notre Mixeur Bruit Blanc & Pluie gratuit",
    "stickyBtn": "Sommeil dimanche →"
  },
  "ru": {
    "title": "План восстановления сна и защиты от «социального джетлага» | DopaBrain",
    "heroTitle": "План восстановления сна и защиты от «социального джетлага»",
    "heroLead": "Избавьтесь от разбитости в понедельник с правилом сдвига пробуждения до +90 мин.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "सोशल जेटलैग और वीकेंड स्लीप रिकवरी प्लानर | DopaBrain",
    "heroTitle": "सोशल जेटलैग और वीकेंड स्लीप रिकवरी प्लानर",
    "heroLead": "वीकेंड जागने का अंतर +90 मिनट के भीतर रखकर सोमवार की सुस्ती दूर करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Pemulihan Social Jetlag & Tidur Akhir Pekan | DopaBrain",
    "heroTitle": "Perencana Pemulihan Social Jetlag & Tidur Akhir Pekan",
    "heroLead": "Hilangkan lemas Senin pagi dengan batas bangun akhir pekan +60–90 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Sosyal Jetlag ve Hafta Sonu Uyku Toparlanma Planı | DopaBrain",
    "heroTitle": "Sosyal Jetlag ve Hafta Sonu Uyku Toparlanma Planı",
    "heroLead": "Hafta sonu uyanma kaymasını +90 dakikada tutarak Pazartesi yorgunluğunu bitirin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "three_hour_sleep_in",
    "en": "3-Hour Weekend Sleep-In — Waking at 10–11 AM after 7 AM weekdays (3-timezone jetlag)",
    "ko": "3시간+ 주말 늦잠 — 평일 7시 기상인데 주말엔 10~11시 넘어 일어남",
    "zh": "周末赖床多睡3小时+——平时7点起、周六日十点半十一点起，相当于每周飞3个时区倒时差",
    "ja": "週末3時間以上の朝寝坊——平日7時起きなのに土日は10〜11時起きで時差3時間ぶんズレる",
    "de": "3 Std.+ Ausschlafen am Wochenende: 10–11 Uhr statt 7 Uhr (biologisch 3 Zeitzonen)",
    "fr": "Grasse matinée de +3h : se lever à 10h–11h contre 7h en semaine (3 fuseaux horaires)",
    "es": "Dormir 3 Horas Más en Fin de Semana — Despertar a las 10–11 AM tras levantarte a las 7 AM entre semana",
    "pt": "Dormir 3 Horas a Mais — Acordar às 10–11h após acordar às 7h nos dias úteis"
  },
  {
    "id": "sunday_night_insomnia",
    "en": "Sunday-Night Wide-Awake — Unable to sleep before 1 AM Sunday because of late Sunday waking",
    "ko": "일요일 밤 불면 — 일요일 늦잠 탓에 밤 1시까지 잠이 안 와 월요일을 망침",
    "zh": "周日晚凌晨一点还瞪眼——因为周日早晨起太晚，晚上根本攒不够困意把周一拖垮",
    "ja": "日曜深夜1時まで眠れない——日曜の遅起きで夜の眠気が貯まらず月曜に寝不足が持ち越す",
    "de": "Sonntag um 1 Uhr nachts hellwach, weil spätes Aufstehen am Sonntag den Schlafdruck löscht",
    "fr": "Insomnie le dimanche soir : impossible de dormir avant 1h à cause du réveil trop tardif",
    "es": "Insomnio de Domingo por la Noche — Quedar despejado hasta la 1 AM por haber despertado tarde",
    "pt": "Insônia de Domingo à Noite — Ficar ligado até 1h de segunda por ter acordado tarde"
  },
  {
    "id": "weekday_five_hour_burn",
    "en": "Weekday Sleep Starvation — Running on 5.5–6h Mon–Fri hoping Saturday fixes everything",
    "ko": "평일 수면 기아 — 주중에 5~6시간만 자고 토요일에 한꺼번에 갚으려 함",
    "zh": "工作日“睡眠饥荒”——周一到周五只睡5.5–6小时，指望周六一口气全补回来",
    "ja": "平日の睡眠飢餓——月〜金は5.5時間睡眠で耐え、土曜に一括返済しようとする",
    "de": "Werktags-Schlafhunger (5,5–6 Std. Mo–Fr) in der Hoffnung, Samstag alles aufzuholen",
    "fr": "Privation en semaine (5h30–6h lun–ven) en comptant sur le samedi pour tout compenser",
    "es": "Hambre de Sueño Lunes a Viernes — Dormir 5.5–6 h esperando que el sábado lo arregle todo",
    "pt": "Fome de Sono Segunda a Sexta — Rodar com 5,5–6h achando que sábado resolve tudo"
  },
  {
    "id": "late_friday_binge",
    "en": "2 AM Weekend Screens — Staying up 3 hours past weekday bedtime Friday & Saturday",
    "ko": "주말 새벽 2시 화면 — 금·토 밤 평일보다 3시간 이상 늦게까지 화면을 봄",
    "zh": "周五周六熬夜到凌晨两点滑手机——入睡点比工作日硬生生推迟3小时以上",
    "ja": "週末深夜2時の夜更かし画面——金・土の夜に平日より3時間以上遅くまで起き続ける",
    "de": "Freitags & samstags bis 2 Uhr am Bildschirm (3 Std. später als werktags im Bett)",
    "fr": "Veillée écrans jusqu’à 2h vendredi et samedi (+3h par rapport au coucher de semaine)",
    "es": "Pantallas hasta las 2 AM Viernes y Sábado — Recorrer 3 horas la hora de acostarte",
    "pt": "Telas até 2h Sexta e Sábado — Empurrar a hora de dormir em 3 horas no fim de semana"
  },
  {
    "id": "two_hour_sunday_nap",
    "en": "Long Late-Sunday Nap — Napping 2 hours at 4 PM Sunday, erasing Sunday-night sleep drive",
    "ko": "일요일 늦은 긴 낮잠 — 일요일 오후 4시에 2시간 자서 밤잠 압력을 지워 버림",
    "zh": "周日下午四点睡2小时长午觉——直接把周日晚的天然睡意一扫而空",
    "ja": "日曜夕方の2時間昼寝——16時頃から2時間寝てしまい日曜夜の睡眠圧を使い果たす",
    "de": "Langer 2-Std.-Nap am Sonntagnachmittag um 16 Uhr löscht den abendlichen Schlafdruck",
    "fr": "Sieste de 2h dimanche vers 16h qui annule la pression de sommeil du dimanche soir",
    "es": "Siesta Larga de Domingo — Dormir 2 horas a las 16:00 y borrar el sueño nocturno",
    "pt": "Soneca Longa no Domingo — Dormir 2 horas às 16h e apagar o sono da noite"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Heavy Social Jetlag — Keep Weekend Wake Within +60–90 Min & Repay Debt Earlier",
      "D": "Chronobiologist Till Roenneberg coined \"social jetlag\" because shifting your sleep midpoint by 3 hours every weekend is biologically identical to flying across 3 time zones every Friday and flying back every Monday.",
      "S": "\"Wake within 90 minutes of my weekday alarm, catch 15 minutes of morning light, and repay extra sleep with an early bedtime or 25-minute early-afternoon nap.\"",
      "L": [
        "Cap Saturday & Sunday wake time at +60 to +90 minutes past your weekday alarm.",
        "Repay weekday fatigue with a 20–25 minute early-afternoon power nap (before 2 PM) instead of sleeping till noon.",
        "Step into morning daylight Sunday and dim lights 60 minutes before your normal bedtime Sunday night."
      ]
    },
    "ko": {
      "T": "사회적 시차 큼 — 주말 기상을 +60~90분 이내로 지키고, 이른 취침+25분 낮잠으로 갚으세요",
      "D": "시간생물학자 틸 뢰네베르크의 \"사회적 시차\" 연구에 따르면 주말마다 3시간 늦게 자고 늦게 일어나는 것은 매주 금요일 3시간 시차 해외로 날아갔다 월요일에 돌아오는 것과 같습니다.",
      "S": "\"주말에도 평일 기상 +90분 이내에 일어나 햇빛을 쬐고, 부족한 잠은 일찍 자거나 오후 2시 전 25분 낮잠으로 갚는다.\"",
      "L": [
        "토·일 기상 시각을 평일 알람에서 최대 +60~90분 안쪽으로만 여유를 두세요.",
        "쌓인 피로는 정오 늦잠 대신 오후 2시 전 20~25분 파워냅이나 금요일 이른 취침으로 갚으세요.",
        "일요일 아침 자연광을 쬐고 일요일 밤엔 평소 취침 1시간 전부터 조명을 낮추세요."
      ]
    },
    "zh": {
      "T": "重度社交时差——周末起晚不超+60–90分钟，改用早睡或午初小睡还睡债",
      "D": "时间生物学家Till Roenneberg提出了“社交时差”：每周五晚睡晚起3小时、周一再强行拉回，身体感受就跟每周五跨3个时区出国、周一又飞回来一模一样！",
      "S": "“周末起床比工作日闹钟晚不超90分钟，出门晒15分钟清晨阳光，再用早点睡或下午2点前25分钟小憩补足睡眠债。”",
      "L": [
        "周六与周日起床时间严格锁死在平时闹钟的+60到+90分钟之内",
        "还平时欠下的疲惫债，改在午后早段（14:00前）小睡20–25分钟，不要一口气睡到正午12点",
        "周日上午早早走出门照15分钟自然日光，周日晚比平时早60分钟把室内灯调暗"
      ]
    },
    "ja": {
      "T": "強い社会的時差ボケ——週末起床は平日＋60〜90分以内、返済は早い昼寝と早寝で",
      "D": "時間生物学者Till Roennebergが名付けた「ソーシャル・ジェットラグ」とは、週末に3時間寝だめすることが毎週金曜に海外3タイムゾーン西へ飛び、月曜朝に戻ってくるのと同じ負担を体に強いる現象です。",
      "S": "「週末の起床は平日アラーム＋90分以内。朝の光を15分浴びて、不足分は早めの就寝か14時前の25分仮眠で返す。」",
      "L": [
        "土日の起床時刻は平日起床＋60〜90分以内を上限に固定する",
        "正午まで寝だめする代わりに、午後早め（14時まで）の20〜25分パワーナップで疲労を返す",
        "日曜午前に15分外の光を浴び、日曜夜は就寝60分前に部屋を暗くする"
      ]
    },
    "de": {
      "T": "Starker Social Jetlag — Wochenende max. +60–90 Min. verschieben & früher ausgleichen",
      "D": "Chronobiologe Till Roenneberg zeigte: 3 Stunden Verschiebung am Wochenende fühlt sich für deinen Körper biologisch genau so an, als würdest du jeden Freitag 3 Zeitzonen wegfliegen und Montag zurückfliegen.",
      "S": "„Maximal 90 Min. später als werktags aufstehen, 15 Min. Morgenlicht holen und Defizite über früheres Zubettgehen oder 25 Min. Power-Nap vor 14 Uhr ausgleichen.“",
      "L": [
        "Samstags & sonntags spätestens 60–90 Min. nach deiner Werktagszeit aufstehen",
        "Wochenschuld lieber mit einem 20–25-Min.-Nap vor 14 Uhr statt Ausschlafen bis Mittag tilgen",
        "Sonntagvormittag Tageslicht tanken & Sonntagabend 60 Min. vor dem Schlaf dimmen"
      ]
    },
    "fr": {
      "T": "Fort jetlag social — Plafonnez le réveil à +60–90 min & récupérez plus tôt",
      "D": "Le chronobiologiste Till Roenneberg a démontré qu’un décalage de 3h chaque week-end équivaut biologiquement à traverser 3 fuseaux horaires chaque vendredi puis revenir le lundi.",
      "S": "« Me lever à +90 min max de ma semaine, capter 15 min de soleil matinal et rembourser ma fatigue par un coucher avancé ou 25 min de sieste avant 14h. »",
      "L": [
        "Plafonner le lever samedi et dimanche à +60/+90 min maximum par rapport à la semaine",
        "Rembourser par une micro-sieste de 20–25 min avant 14h plutôt qu’en dormant jusqu’à midi",
        "Sortir à la lumière du matin dimanche et tamiser les lumières 60 min avant le coucher"
      ]
    },
    "es": {
      "T": "Jet Lag Social Fuerte — Despierta dentro de +60–90 Min y Paga Deuda Antes",
      "D": "El cronobiólogo Till Roenneberg acuñó \"jet lag social\" porque mover tu punto medio de sueño 3 horas cada fin de semana equivale biológicamente a volar 3 husos horarios cada viernes y regresar cada lunes.",
      "S": "\"Despertar dentro de 90 minutos de mi alarma semanal, tomar 15 min de luz matinal y pagar sueño extra acostándome antes o con siesta de 25 min temprana.\"",
      "L": [
        "Limita el despertar de sábado y domingo a +60 o +90 minutos máximo sobre tu alarma semanal.",
        "Repaga fatiga con una siesta breve de 20–25 min antes de las 14:00 en vez de dormir hasta mediodía.",
        "Sal a la luz matinal el domingo y atenúa luces 60 min antes de dormir el domingo por la noche."
      ]
    },
    "pt": {
      "T": "Jet Lag Social Alto — Trave o Despertar em +60–90 Min e Pague Antes",
      "D": "O cronobiologista Till Roenneberg criou o termo \"jet lag social\" porque deslocar o meio do sono em 3 horas todo fim de semana equivale biologicamente a cruzar 3 fusos na sexta e voltar na segunda.",
      "S": "\"Acordar em até 90 min do alarme útil, pegar 15 min de luz matinal e pagar sono extra deitando mais cedo ou com soneca de 25 min cedo.\"",
      "L": [
        "Limite o despertar de sábado e domingo a no máximo +60 a +90 minutos do alarme semanal.",
        "Pague o cansaço com soneca curta de 20–25 min antes das 14h em vez de dormir até meio-dia.",
        "Pegue sol matinal no domingo e reduza luzes 60 min antes de deitar no domingo à noite."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Weekend Drift — Anchor Sunday Morning Light & 25-Min Nap Limit",
      "D": "Saturday flexibility is fine when Sunday morning returns close to your weekday rhythm.",
      "S": "\"Sunday morning light guarantees an easy Monday morning.\"",
      "L": [
        "Wake within 60 minutes of your weekday time on Sunday morning.",
        "Get 15 minutes of outdoor sky light before noon Sunday.",
        "Avoid napping after 2:30 PM on Sunday."
      ]
    },
    "ko": {
      "T": "중간 시차 — 일요일 아침 햇빛과 25분 낮잠 상한만 지켜도 월요일이 상쾌해집니다",
      "D": "토요일은 조금 여유롭게 보내더라도 일요일 아침만 평일 리듬에 가깝게 맞춰 주면 월요병이 확 줄어듭니다.",
      "S": "\"일요일 아침의 15분 햇빛이 상쾌한 월요일을 보장한다.\"",
      "L": [
        "일요일 아침만이라도 평일 기상 +60분 이내에 일어나 보세요.",
        "일요일 오전 중 15분간 바깥 자연광을 쬐어 생체시계를 고정하세요.",
        "일요일 오후 2시 30분 이후에는 낮잠을 피하세요."
      ]
    },
    "zh": {
      "T": "中度节律漂移——死守周日上午出门见光 + 午觉不超25分钟",
      "D": "周六稍微晚一点没关系，只要周日上午迅速拉回接近工作日的节律，周一就不会难受。",
      "S": "“周日早上晒足太阳，换来轻轻松松的周一清晨。”",
      "L": [
        "周日早晨起床控制在平日闹钟+60分钟以内",
        "周日正午12点之前到户外接触15分钟天空自然光",
        "周日下午2:30以后绝不再补午觉"
      ]
    },
    "ja": {
      "T": "中程度の週末ドリフト——日曜朝の光＋25分昼寝上限で整える",
      "D": "土曜が少し遅くても、日曜の朝に平日近くへ戻せば月曜のダメージはほぼ防げます。",
      "S": "「日曜朝の光が、すっきり楽な月曜の朝を約束してくれる。」",
      "L": [
        "日曜朝の起床だけは平日の＋60分以内に戻す",
        "日曜正午までに15分間は屋外の自然光を浴びる",
        "日曜14:30以降の昼寝は避ける"
      ]
    },
    "de": {
      "T": "Moderater Wochenend-Drift — Sonntagmorgen-Licht & 25-Min-Nap-Limit setzen",
      "D": "Etwas Spielraum am Samstag schadet kaum, solange Sonntagmorgen wieder nah an deinem Werktag startet.",
      "S": "„Morgenlicht am Sonntag schenkt einen leichten Montag.“",
      "L": [
        "Sonntagmorgen höchstens 60 Min. nach Werktagszeit aufstehen",
        "Sonntags vor 12 Uhr 15 Minuten echtes Tageslicht im Freien tanken",
        "Sonntags nach 14:30 Uhr kein Nickerchen mehr machen"
      ]
    },
    "fr": {
      "T": "Dérive modérée — Calez la lumière du dimanche matin & limitez la sieste à 25 min",
      "D": "Un peu de souplesse samedi reste indolore si le dimanche matin revient près du rythme habituel.",
      "S": "« La lumière du dimanche matin garantit un lundi léger. »",
      "L": [
        "Se lever dimanche matin à +60 min max de votre horaire de semaine",
        "Prendre 15 min de lumière naturelle dehors avant midi dimanche",
        "Éviter toute sieste après 14h30 le dimanche"
      ]
    },
    "es": {
      "T": "Desfase Moderado — Ancla Luz de Domingo Mañana y Límite de Siesta 25 Min",
      "D": "Un poco de flexibilidad el sábado funciona bien si el domingo por la mañana vuelve cerca de tu hora habitual.",
      "S": "\"La luz de domingo por la mañana garantiza un lunes ligero.\"",
      "L": [
        "Despierta el domingo dentro de 60 minutos de tu horario laboral.",
        "Toma 15 minutos de luz natural exterior antes del mediodía el domingo.",
        "Evita siestas después de las 14:30 el domingo."
      ]
    },
    "pt": {
      "T": "Desvio Moderado — Ancore Luz de Domingo Cedo e Soneca Máxima de 25 Min",
      "D": "Folga leve no sábado funciona bem quando o domingo de manhã volta perto do ritmo da semana.",
      "S": "\"Luz da manhã de domingo garante uma segunda-feira leve.\"",
      "L": [
        "Acorde no domingo dentro de 60 minutos do horário útil.",
        "Pegue 15 minutos de luz natural externa antes do meio-dia no domingo.",
        "Evite cochilos após 14h30 no domingo."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Rock-Solid Circadian Rhythm — Smooth Weekday-to-Weekend Energy",
      "D": "Consistent wake timing is one of the strongest predictors of mood, metabolic health, and effortless sleep onset.",
      "S": "\"Steady rhythm, effortless Mondays.\"",
      "L": [
        "Keep protecting 7.5+ hours across weekdays so debt stays near zero.",
        "Enjoy natural morning light all week.",
        "Use brief 20-minute naps whenever extra recovery is needed."
      ]
    },
    "ko": {
      "T": "탄탄한 생체시계 일관성 — 평일과 주말 모두 맑은 컨디션입니다",
      "D": "일정한 기상 리듬은 기분 안정과 깊은 숙면의 가장 강력한 기반입니다.",
      "S": "\"일정한 생체 리듬, 가벼운 월요일 아침.\"",
      "L": [
        "평일에도 7시간 30분 안팎 수면을 지켜 주말 부채를 줄이세요.",
        "일주일 내내 아침 자연광 습관을 유지하세요.",
        "특별히 피곤한 날엔 20분 이내 짧은 낮잠으로 깔끔히 보충하세요."
      ]
    },
    "zh": {
      "T": "磐石般稳定的生物钟——工作日与周末平滑接轨",
      "D": "起床时间长期稳如钟表，是决定好情绪、代谢健康与秒睡体质的最强大保护因子。",
      "S": "“节律稳稳当当，每个周一自然神清气爽。”",
      "L": [
        "平时工作日也守住7.5小时以上充足睡眠，让睡眠债维持在零附近",
        "整周享受早晨自然阳光激活昼夜节律",
        "偶尔需要额外充电时随时来个短促高效的20分钟小睡"
      ]
    },
    "ja": {
      "T": "鉄壁のサーカディアンリズム——平日も休日も滑らかな活力",
      "D": "起床時刻の一貫性は、気分・代謝の健康・自然な入眠を保つ最も強力な予測因子の一つです。",
      "S": "「安定したリズムが、無理のない月曜の朝をつくる。」",
      "L": [
        "平日も7.5時間以上を確保し睡眠負債をほぼゼロに保つ",
        "週を通して朝の自然光を浴び続ける",
        "追加回復が必要なときは20分の短いパワーナップを活用する"
      ]
    },
    "de": {
      "T": "Felsenfester Schlafrhythmus — ruhige Energie die ganze Woche",
      "D": "Eine konstante Aufwachzeit zählt zu den stärksten Garanten für Stimmung, Stoffwechsel und leichtes Einschlafen.",
      "S": "„Konstanter Rhythmus, mühelose Montage.“",
      "L": [
        "Auch werktags ~7,5 Std. Schlaf schützen, damit kaum Schuld entsteht",
        "Die ganze Woche über natürliches Morgenlicht genießen",
        "Bei Extra-Bedarf auf kurze 20-Min-Power-Naps setzen"
      ]
    },
    "fr": {
      "T": "Rythme circadien solide comme un roc — énergie constante",
      "D": "La régularité du lever est l’un des meilleurs prédicteurs d’humeur stable, de santé métabolique et d’endormissement rapide.",
      "S": "« Rythme stable, lundis faciles. »",
      "L": [
        "Préserver 7h30+ de sommeil en semaine pour garder une dette proche de zéro",
        "Profiter de la lumière naturelle matinale toute la semaine",
        "Utiliser de courtes siestes de 20 min dès qu’un coup de recharge est utile"
      ]
    },
    "es": {
      "T": "Ritmo Circadiano Sólido — Energía Estable Toda la Semana",
      "D": "Despertar a una hora consistente es uno de los mayores predictores de ánimo estable, salud metabólica y sueño fácil.",
      "S": "\"Ritmo estable, lunes sin esfuerzo.\"",
      "L": [
        "Sigue cuidando 7.5+ horas entre semana para no acumular deuda.",
        "Disfruta luz natural de mañana todos los días.",
        "Usa siestas cortas de 20 min cuando necesites recuperación extra."
      ]
    },
    "pt": {
      "T": "Ritmo Circadiano Firme — Energia Estável da Semana ao Fim de Semana",
      "D": "Horário constante de despertar é um dos maiores preditores de bom humor, metabolismo e sono fácil.",
      "S": "\"Ritmo estável, segundas-feiras leves.\"",
      "L": [
        "Preserve 7,5h+ nos dias úteis para quase zerar dívida de sono.",
        "Curta luz natural pela manhã a semana toda.",
        "Use cochilos breves de 20 minutos quando precisar de fôlego extra."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_weekend_sleep_recovery_v1";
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
      window.gtag('event', "weekend_sleep_recovery_complete", {
        tool_slug: "weekend-sleep-debt-recovery",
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
      var shareUrl = "https://dopabrain.com/portal/tools/weekend-sleep-debt-recovery.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "weekend-sleep-debt-recovery",
        filename: "dopabrain-weekend-sleep-debt-recovery-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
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
