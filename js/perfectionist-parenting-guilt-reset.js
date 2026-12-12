/* Good-Enough Parenting Guilt & Pressure Relief Check
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Good-Enough Parenting Guilt & Pressure Relief Check | DopaBrain",
    "metaDesc": "Ending the day replaying one impatient moment or comparing yourself to curated social-media parenting ideals? Audit 5 parenting-guilt traps locally and anchor in Winnicott’s \"good-enough\" repair.",
    "kicker": "GOOD-ENOUGH PARENTING • GUILT & PRESSURE RESET",
    "heroTitle": "Good-Enough Parenting Guilt & Pressure Relief Check",
    "heroLead": "Ending the day replaying one impatient moment or comparing yourself to curated social-media parenting ideals? Audit 5 parenting-guilt traps locally and anchor in Winnicott’s \"good-enough\" repair.",
    "chip1": "5 Parent Guilt Traps",
    "chip2": "Repair Over Perfect",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHICH PARENTING PRESSURES WEIGH HEAVIEST (1 = LIGHT, 5 = CRUSHING)",
    "step1Title": "Where is harsh parenting perfectionism draining your joy?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: 1 moment of real care or warmth I showed my child today (100% local):",
    "ctaBtn": "Reset My Parenting Guilt",
    "resultBadge": "STEP 2 • YOUR GOOD-ENOUGH PARENTING COMPASSION PLAN",
    "noteTitle": "Real Care I Already Showed Today",
    "meterLabel": "Parental Self-Compassion Index",
    "scriptTitle": "Simple, Healing Parent-Child Repair Line",
    "stepsTitle": "3 Research-Backed Truths of \"Good-Enough\" Parenting",
    "stickyTitle": "Want to check your overall parental stress & fatigue baseline?",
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
    "title": "완벽한 부모 강박·육아 죄책감 완화 & 회복 리셋 체크 | DopaBrain",
    "metaDesc": "아이에게 한 번 화낸 순간을 밤새 자책하거나 SNS 속 완벽한 육아와 비교하며 지치나요? 5가지 육아 죄책감 함정을 점검하고 \"충분히 좋은 부모\"의 회복 원칙으로 숨을 고르세요.",
    "kicker": "완벽주의 육아 죄책감 · \"충분히 좋은 부모\" 리셋",
    "heroTitle": "완벽한 부모 강박·육아 죄책감 완화 & 회복 리셋 체크",
    "heroLead": "아이에게 한 번 화낸 순간을 밤새 자책하거나 SNS 속 완벽한 육아와 비교하며 지치나요? 5가지 육아 죄책감 함정을 점검하고 \"충분히 좋은 부모\"의 회복 원칙으로 숨을 고르세요.",
    "chip1": "5가지 육아 죄책감",
    "chip2": "완벽보다 회복",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 지금 마음을 가장 무겁게 누르는 육아 압박 점검 (1 = 가벼움, 5 = 매우 무거움)",
    "step1Title": "지금 완벽주의 육아 기준이 에너지와 기쁨을 가장 크게 깎는 지점은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 내가 아이에게 진심으로 건넨 따뜻한 돌봄·순간 1가지 (100% 로컬):",
    "ctaBtn": "내 육아 죄책감 완화 & 회복 문장 보기",
    "resultBadge": "2단계 • \"충분히 좋은 부모\" 자기 자비 및 회복 플랜",
    "noteTitle": "오늘 내가 이미 건넨 진짜 사랑의 증거",
    "meterLabel": "부모 자기 자비·여유 지수",
    "scriptTitle": "실수 후 관계를 더 단단하게 만드는 1문장 사과",
    "stepsTitle": "발달심리학이 증명한 \"충분히 좋은 부모\" 3원칙",
    "stickyTitle": "육아와 일상 속에 쌓인 나의 전체 스트레스 지수도 점검해 볼까요?",
    "stickySub": "무료 60초 스트레스 체크로 회복 필요도 확인하기",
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
    "title": "“足够好”父母内疚与育儿完美主义自检 | DopaBrain",
    "heroTitle": "“足够好”父母内疚与完美主义减压自检",
    "heroLead": "睡前回放白天那一次没忍住发火，或刷完精致育儿日常觉得自己一无是处？在本地识别5大育儿自责陷阱，用温和修复取代不切实际的完美要求。",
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
    "metaDesc": "一到晚上睡前就反复懊恼白天的某次不耐烦，或者刷完美育儿博主对比到怀疑人生？在本地排查5大育儿愧疚陷阱，锚定温尼科特「足够好的父母」与修复力。",
    "kicker": "足够好父母 • 育儿内疚感与高压自责重置",
    "chip1": "5大育儿愧疚",
    "chip2": "修复胜于完美",
    "step1Badge": "第 1 步 • 检视最压弯你的育儿完美主义重担（1 = 轻松，5 = 沉重）",
    "step1Title": "苛刻的“完美爸妈标准”是在哪一处悄然榨干你的育儿喜悦的？",
    "step1Sub": "所有评估和今天做过的好事备注仅存于本地浏览器，绝对私密。",
    "inputLabel": "选填：今天我已经真诚给到孩子的1份关心或温暖陪伴瞬间（100%本地）：",
    "ctaBtn": "卸下过度育儿自责包袱",
    "resultBadge": "第 2 步 • 你的“足够好”自我关怀养育方案",
    "noteTitle": "今天我已经做到的温暖照护",
    "meterLabel": "父母自我慈悲指数",
    "scriptTitle": "简短却极其治愈的亲子「修复一句话」",
    "stepsTitle": "发展心理学证实的“足够好养育”3个真相",
    "stickyTitle": "想了解作为父母的整体基线压力与疲劳水平吗？",
    "stickySub": "体验免费的60秒压力水平检查",
    "stickyBtn": "压力检查 →"
  },
  "ja": {
    "title": "「ほどよい親」でいい — 育児の罪悪感＆完璧主義リセット | DopaBrain",
    "heroTitle": "育児の罪悪感・完璧主義プレッシャー軽減チェック",
    "heroLead": "寝顔を見ながら一度怒ってしまった自分を責め続けていませんか？5つの育児完璧主義トラップをローカル点検し、完璧さより温かな「仲直りと修復」へ軸を戻します。",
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
    "metaDesc": "寝る前に今日のたった一度のイライラを責め続けたり、SNSのキラキラ育児と比べて落ち込んでいませんか？5つの育児罪悪感ループをローカル整理し、温かい「修復」へ。",
    "kicker": "ほどよい子育て • 育児の罪悪感＆完璧主義リセット",
    "chip1": "5つの親の罪悪感",
    "chip2": "完璧より修復",
    "step1Badge": "STEP 1 • 重荷になっている育児プレッシャーを確認（1 = 軽い、5 = 押し潰されそう）",
    "step1Title": "厳しい親の完璧主義が、どこで子育ての喜びを奪っていますか？",
    "step1Sub": "回答や記録はすべてブラウザ内だけに保存され、外部送信はありません。",
    "inputLabel": "任意：今日すでにお子さんに注いだ温かなケア・愛情の瞬間1つ（100%ローカル）：",
    "ctaBtn": "育児の罪悪感をリセットする",
    "resultBadge": "STEP 2 • 「ほどよい親」セルフコンパッション・プラン",
    "noteTitle": "今日すでに見せた温かなケア",
    "meterLabel": "親のセルフコンパッション指数",
    "scriptTitle": "子どもの心を癒やす短い「仲直り・修復の一言」",
    "stepsTitle": "発達心理学が示す「ほどよい子育て（Good-Enough）」3つの真実",
    "stickyTitle": "親としての全体的なストレス・疲労ベースラインも確認してみませんか？",
    "stickySub": "無料の60秒ストレスチェックを受ける",
    "stickyBtn": "ストレス診断 →"
  },
  "es": {
    "title": "Reset de Culpa y Perfeccionismo en la Crianza (Suficientemente Bueno) | DopaBrain",
    "metaDesc": "¿Sientes que cualquier enfado o pantalla arruina tu crianza? Audita 5 trampas perfeccionistas en tu navegador y aplica la regla de reparación cálida de Winnicott y Tronick.",
    "kicker": "CRIANZA CONSCIENTE • CRIANZA SUFICIENTEMENTE BUENA Y REPARACIÓN",
    "heroTitle": "Reset contra la Culpa y el Perfeccionismo Parental",
    "heroLead": "¿Te castigas cada noche por haber perdido la paciencia o saltado una rutina ideal? Mide 5 exigencias irreales y cambia culpa estéril por reparación afectiva real.",
    "chip1": "Regla 30% + Reparar",
    "chip2": "Cero culpa estéril",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU AUTOEXIGENCIA PARENTAL (1 = SUAVE, 5 = MUY DURA)",
    "step1Title": "¿Qué pensamiento o ideal imposible está pesando más hoy?",
    "step1Sub": "Todas tus respuestas quedan 100% privadas en tu dispositivo.",
    "inputLabel": "Opcional: 1 momento de hoy que quieras reparar con sencillez (100% local):",
    "ctaBtn": "Generar mi frase de reparación amable",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE REPARACIÓN CÁLIDA Y SUFICIENTEMENTE BUENA",
    "noteTitle": "Situación elegida para reparar hoy",
    "meterLabel": "Compasión parental real",
    "scriptTitle": "Frase de reparación honesta que fortalece el vínculo",
    "stepsTitle": "3 principios científicos que disuelven el mito de la crianza perfecta",
    "stickyTitle": "¿La falta de descanso también dispara tu culpa diaria?",
    "stickySub": "Diseña turnos protegidos de 4 horas de sueño en casa",
    "stickyBtn": "Turnos de sueño →",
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
    "title": "Reset de Culpa e Perfeccionismo na Maternidade e Paternidade | DopaBrain",
    "metaDesc": "Sente culpa toda noite por ter perdido a paciência ou usado tela um pouco a mais? Mapeie 5 armadilhas perfeccionistas no navegador e pratique o reparo afetivo real.",
    "kicker": "CRIAÇÃO REAL • PARENTALIDADE SUFICIENTEMENTE BOA",
    "heroTitle": "Reset para Culpa e Perfeccionismo Parental",
    "heroLead": "Você se cobra perfeição absoluta o dia inteiro e vai dormir com culpa? Audite 5 pressões irreais localmente e troque autopunição por reparo amoroso.",
    "chip1": "Reparo afetivo",
    "chip2": "Sem culpa estéril",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SUA COBRANÇA INTERNA HOJE (1 = LEVE, 5 = PESADA)",
    "step1Title": "Qual comparação ou cobrança de perfeição mais dói em você hoje?",
    "step1Sub": "Seus dados ficam 100% locais no navegador — nada é compartilhado.",
    "inputLabel": "Opcional: 1 momento de hoje que você quer reparar com leveza (100% local):",
    "ctaBtn": "Gerar meu guia de reparo e compaixão",
    "resultBadge": "PASSO 2 • SEU ROTEIRO DE PARENTALIDADE SUFICIENTEMENTE BOA",
    "noteTitle": "Momento escolhido para reparar com afeto",
    "meterLabel": "Autocompaixão na criação",
    "scriptTitle": "Fala simples de reparo que ensina vínculo real",
    "stepsTitle": "3 fatos da psicologia que tiram o peso da criação perfeita",
    "stickyTitle": "O cansaço extremo sem dormir seguido também alimenta essa culpa?",
    "stickySub": "Combine turnos protegidos de 4h de sono com leveza",
    "stickyBtn": "Turnos de sono →",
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
    "title": "„Good-Enough“-Elternschaft: Schuldgefühle & Druck abbauen | DopaBrain",
    "heroTitle": "Eltern-Schuldgefühle & Perfektionsdruck abbauen",
    "heroLead": "Einen Moment laut geworden und abends zerfrisst dich das Gewissen? Analysiere 5 Schuld-Fallen lokal und tausche Perfektion gegen warme Reparatur.",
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
    "metaDesc": "Abends im Bett einen ungeduldigen Moment endlos bereuen oder perfekte Eltern-Feeds vergleichen? Prüfe 5 Schuld-Fallen lokal nach Winnicotts „hinreichend guter“ Reparatur.",
    "kicker": "GOOD-ENOUGH PARENTING • SCHULDGEFÜHL-RESET",
    "chip1": "5 Schuld-Fallen",
    "chip2": "Reparatur statt Perfekt",
    "step1Badge": "SCHRITT 1 • ELTERN-DRUCK PRÜFEN (1 = LEICHT, 5 = ERDRÜCKEND)",
    "step1Title": "Wo raubt strenger Perfektionismus dir die Freude am Elternsein?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: 1 Moment echter Wärme oder Fürsorge heute für mein Kind (100 % lokal):",
    "ctaBtn": "Mein Eltern-Schuldgefühl zurücksetzen",
    "resultBadge": "SCHRITT 2 • DEIN MITGEFÜHLS-PLAN FÜR HINREICHEND GUTE ELTERN",
    "noteTitle": "Echte Fürsorge, die ich heute schon gab",
    "meterLabel": "Eltern-Selbstmitgefühl",
    "scriptTitle": "Kurzer, heilsamer Reparatur-Satz mit deinem Kind",
    "stepsTitle": "3 erforschte Wahrheiten über „hinreichend gute“ Elternschaft",
    "stickyTitle": "Möchtest du dein allgemeines Stress- & Erschöpfungslevel prüfen?",
    "stickySub": "Starte den kostenlosen 60-Sek-Stresscheck",
    "stickyBtn": "Stresstest →"
  },
  "fr": {
    "title": "Parent « Suffisamment Bon » : Apaiser Culpabilité & Pression | DopaBrain",
    "heroTitle": "Alléger la Culpabilité & Pression du Parent Parfait",
    "heroLead": "Un moment d’énervement vous hante jusqu’au coucher ? Auditez 5 pièges en local et ancrez-vous dans la réparation chaleureuse plutôt que la perfection.",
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
    "metaDesc": "Le soir, vous ruminez un seul moment d’impatience ou vous comparez aux réseaux parfaits ? Auditez 5 pièges de culpabilité parentale en local selon Winnicott.",
    "kicker": "PARENTALITÉ BIENVEILLANTE • RESET CULPABILITÉ & PERFECTIONNISME",
    "chip1": "5 pièges parentaux",
    "chip2": "Réparer plutôt qu’être parfait",
    "step1Badge": "ÉTAPE 1 • MESURER LE POIDS DU PERFECTIONNISME (1 = LÉGER, 5 = ÉCRASANT)",
    "step1Title": "Où l’idéal du parent irréprochable épuise-t-il votre joie ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : 1 geste réel de chaleur ou d’attention offert à mon enfant aujourd’hui (100 % local) :",
    "ctaBtn": "Alléger ma culpabilité parentale",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN D’AUTOCOMPASSION PARENTALE",
    "noteTitle": "L’attention réelle déjà donnée aujourd’hui",
    "meterLabel": "Indice d’autocompassion parentale",
    "scriptTitle": "Phrase simple et réparatrice parent-enfant",
    "stepsTitle": "3 vérités scientifiques du parent « suffisamment bon »",
    "stickyTitle": "Envie de mesurer votre niveau global de fatigue et de stress parental ?",
    "stickySub": "Faites le Stress Check gratuit en 60 secondes",
    "stickyBtn": "Bilan stress →"
  },
  "ru": {
    "title": "Сброс родительской вины и перфекционизма | DopaBrain",
    "heroTitle": "Сброс родительской вины и перфекционизма",
    "heroLead": "Замените самобичевание на тёплое восстановление контакта и принцип «достаточно хорошего родителя».",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "पेरेंटिंग गिल्ट व गुड-इनफ़ रीसेट | DopaBrain",
    "heroTitle": "पेरेंटिंग गिल्ट व गुड-इनफ़ रीसेट",
    "heroLead": "माता-पिता के अपराधबोध को छोड़ें और स्नेहपूर्ण सुधार (रिपेयर) अपनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Rasa Bersalah Parenting Perfeksionis | DopaBrain",
    "heroTitle": "Reset Rasa Bersalah Parenting Perfeksionis",
    "heroLead": "Ganti rasa bersalah orang tua dengan perbaikan hangat dan standar yang manusiawi.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Mükemmeliyetçi Ebeveynlik Suçluluğu Sıfırlama | DopaBrain",
    "heroTitle": "Mükemmeliyetçi Ebeveynlik Suçluluğu Sıfırlama",
    "heroLead": "Anne-baba suçluluğunu sıcak onarım ve yeterince iyi ebeveynlik anlayışıyla hafifletin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "snap_guilt_replay",
    "en": "Impatience Replay — Beating yourself up all night over losing your cool once when tired",
    "ko": "화낸 순간 밤샘 자책 — 피곤해서 한 번 큰소리 낸 일을 밤새도록 곱씹으며 자책함",
    "zh": "失控瞬间循环播放——因疲惫吼了一句后，整晚自责反刍睡不着觉",
    "ja": "怒鳴った後悔ループ — 疲れて声を荒らげた1回を夜中ずっと悔やみ続ける",
    "de": "Ungedulds-Grübeln — Sich die ganze Nacht für einen lauten Moment geißeln",
    "fr": "Rejeu d’impatience — Se punir toute la nuit pour un seul haussement de ton",
    "es": "Mito de calma infinita — Creer que un buen padre jamás sube la voz ni se frustra",
    "pt": "Mito da paciência infinita — Achar que bom pai ou mãe nunca perde a paciência"
  },
  {
    "id": "curated_parent_feeds",
    "en": "Curated Parenting Comparison — Comparing real life to spotless aesthetic parenting feeds",
    "ko": "SNS 육아 비교 — 현실의 육아를 편집된 완벽한 육아 계정들과 비교하며 위축됨",
    "zh": "滤镜育儿对比——拿鸡飞狗跳的真实生活对比博主一尘不染的精致带娃图",
    "ja": "SNSキラキラ比較 — 泥臭い現実をSNSの完璧な育児投稿と比べて落ち込む",
    "de": "Hochglanz-Vergleich — Den echten Alltag an makellosen Eltern-Feeds messen",
    "fr": "Comparaison aux réseaux — Opposer la vraie vie fatigante aux comptes impeccables",
    "es": "Comparación con redes — Medir tu día real frente a rutinas editadas de internet",
    "pt": "Comparação com redes sociais — Comparar seu dia caótico com vídeos perfeitos"
  },
  {
    "id": "entertainer_pressure",
    "en": "Constant Entertainer Pressure — Feeling guilty if every hour isn’t an educational enrichment activity",
    "ko": "상시 교육·놀이 압박 — 매 시간 유익한 활동을 못 해주면 나쁜 부모 같아 불안함",
    "zh": "全天候陪玩开发压——觉得没把每小时排成早教启发游戏就是自己失职",
    "ja": "常時エンタメ圧 — 毎時間知育遊びをしないと親失格な気がして休めない",
    "de": "Dauer-Animateur-Druck — Schuldgefühl, wenn nicht jede Stunde pädagogisch wertvoll ist",
    "fr": "Pression d’animation — Culpabiliser dès qu’une heure n’est pas « éducative »",
    "es": "Rumiación nocturna — Repasar errores del día en la cama cuando por fin duermen",
    "pt": "Culpa na hora de dormir — Ficar remoendo cada erro do dia quando a casa silencia"
  },
  {
    "id": "work_home_split",
    "en": "Two-Way Split Guilt — Feeling behind at work when with kids, and guilty about kids while working",
    "ko": "양방향 죄책감 — 일할 땐 아이에게 미안하고, 아이와 있을 땐 밀린 일 때문에 초조함",
    "zh": "双线撕裂愧疚——陪娃时心慌工作没干完，工作时又愧疚陪娃时间少",
    "ja": "仕事・家庭の両面罪悪感 — 子と居ると仕事に焦り、仕事中は子に申し訳なくなる",
    "de": "Doppelte Zerrissenheit — Beim Kind im Arbeitsstress, im Job mit schlechtem Gewissen",
    "fr": "Double tiraillement — En retard au travail avec les enfants, coupable devant l’écran",
    "es": "Miedo a \"traumatizar\" — Temer que un día caótico borre meses de cariño",
    "pt": "Medo de marcar para sempre — Achar que um dia difícil apaga meses de cuidado"
  },
  {
    "id": "zero_parent_rest",
    "en": "Martyr Exhaustion — Skipping your own meals, water, and 15-minute breaks until patience runs dry",
    "ko": "부모 자기 돌봄 0 — 내 식사·휴식을 전부 미루다 인내심 바닥에서 폭발함",
    "zh": "自我牺牲式耗竭——省掉自己的三餐、喝水和15分钟喘息直到彻底耗光耐心",
    "ja": "自己犠牲の枯渇 — 自分の食事・水分・15分休憩すら削りきって余裕が尽きる",
    "de": "Märtyrer-Erschöpfung — Eigene Mahlzeiten, Wasser und 15-Min-Pausen auslassen",
    "fr": "Épuisement du martyr — Sauter repas, eau et pauses jusqu’à n’avoir plus de patience",
    "es": "Descuidar tus necesidades básicas — Saltar agua, pausa o comida creyendo que es egoísmo",
    "pt": "Zerar o autocuidado — Achar egoísmo parar 10 minutos para comer ou respirar"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Heavy Parental Guilt Load — Trade Perfection for Warm Repair (30% Rule)",
      "D": "Developmental researcher Ed Tronick found secure attachment requires attunement only ~30% of the time—what actually builds resilient kids is warm REPAIR after everyday mismatches, not robotic perfection. Caring this much already proves your deep love.",
      "S": "\"I got frustrated earlier and raised my voice—that wasn’t your fault. I love you, I’m sorry, and let’s try again together.\"",
      "L": [
        "Practice a 15-second warm repair instead of 3 hours of silent self-punishment—it models emotional maturity for your child.",
        "Unfollow 5 perfectionist parenting accounts that leave you feeling inadequate.",
        "Protect one 15-minute oxygen-mask pause today so you parent from steadier ground."
      ]
    },
    "ko": {
      "T": "육아 죄책감 과부하 — \"완벽한 부모\"를 내려놓고 따뜻한 회복(Repair)으로 전환하세요",
      "D": "발달심리학자 에드 트로닉의 연구에 따르면 안정 애착은 100% 완벽함이 아니라 약 30%의 조율과 어긋난 뒤의 \"따뜻한 회복(Repair)\"에서 자랍니다. 자책하는 그 마음 자체가 이미 깊은 사랑의 증거입니다.",
      "S": "\"아까 엄마/아빠가 피곤해서 목소리를 크게 냈네. 네 잘못이 아니야, 미안해. 사랑해, 우리 다시 차분하게 해보자.\"",
      "L": [
        "3시간 혼자 자책하는 대신 15초의 따뜻한 사과(Repair)를 건네세요—아이에게 최고의 감정 회복 본보기가 됩니다.",
        "볼 때마다 죄책감을 키우는 완벽주의 육아 계정 5개를 오늘 바로 언팔로우하세요.",
        "오늘 단 15분이라도 부모 자신의 산소마스크 휴식을 확보해야 아이에게 더 부드러워집니다."
      ]
    },
    "zh": {
      "T": "高育儿愧疚重负 — 用15秒真诚「修复」代替3小时无止境自我惩罚（30%合拍率原则）",
      "D": "发展心理学家 Ed Tronick 研究发现：安全型依恋只需要父母大约 30% 的时间与孩子情绪同频！真正养出高韧性孩子的不是机器般的零失误，而是情绪错位后温暖的「修复」。你会在意这件事本身就已证明了深深的爱。",
      "S": "“刚才妈妈/爸爸太累急躁了，声音大了点——那不是你的错。我非常爱你，对不起刚才那样说话，我们深呼吸一次重新来好不好？”",
      "L": [
        "用「15秒温暖修复对话」替代3小时深夜自我鞭笞——这恰恰是在给孩子示范情绪犯错后该如何成熟负责。",
        "果断取关5个总让你看完越看越焦虑自卑的“零瑕疵育儿”账号。",
        "今天无论如何替自己护住1个15分钟“先戴氧气面罩”的喘息空隙。"
      ]
    },
    "ja": {
      "T": "育児の罪悪感重め — 3時間の自己否定より15秒の温かい「修復」（30%同調ルール）",
      "D": "発達心理学者エド・トロニックの研究では、安定した愛着に必要な親の同調率はわずか約30%であり、子どもの回復力を育てるのは完璧さではなくズレた後の温かい「仲直り・修復」です。これほど悩むこと自体が深い愛情の証です。",
      "S": "「さっきはパパ（ママ）が疲れて強い言い方をしてごめんね。あなたのせいじゃないよ、大好きだよ。もう一度やり直そうね」",
      "L": [
        "夜の3時間の一人反省会をやめ「15秒の温かい修復」に切り替える——失敗の直後の誠実さこそ最高のお手本です。",
        "見るたびに自信を削られる完璧すぎるSNS育児アカウントを5つそっとミュートする。",
        "今日中に「まず親の酸素マスク」として15分だけ水を飲み息をつける時間死守する。"
      ]
    },
    "de": {
      "T": "Schwere Schuld-Last — Tausche 3 Std. Selbstgeißelung gegen 15 Sek. Reparatur (30-%-Regel)",
      "D": "Entwicklungsforscher Ed Tronick zeigte: Sichere Bindung braucht nur ca. 30 % exakte Einstimmung – was Kinder stark macht, ist warme REPARATUR nach Alltags-Reibungen, nicht roboterhafte Perfektion.",
      "S": "„Ich war vorhin überfordert und bin laut geworden – das war nicht deine Schuld. Ich hab dich lieb, es tut mir leid, lass uns neu starten.“",
      "L": [
        "15 Sek. ehrliche Entschuldigung/Umarmung statt 3 Std. innerem Gericht – das lehrt dein Kind echte Reife.",
        "5 überperfekten Eltern-Accounts entfolgen, die nur Minderwertigkeit auslösen.",
        "Heute eine feste 15-Min-Sauerstoffmasken-Pause für dich selbst schützen."
      ]
    },
    "fr": {
      "T": "Forte culpabilité parentale — Préférez 15 sec de réparation à 3 h d’auto-punition (règle des 30 %)",
      "D": "Ed Tronick a montré qu’un attachement sécure ne demande qu’environ 30 % d’accordage — ce qui rend les enfants résilients, c’est la RÉPARATION chaleureuse après les ratés, pas la perfection mécanique.",
      "S": "« Je me suis énervé(e) tout à l’heure et j’ai haussé le ton — ce n’était pas de ta faute. Je t’aime, je suis désolé(e), on recommence ensemble ? »",
      "L": [
        "Remplacez 3 h d’auto-flagellation par 15 sec de réparation vraie : vous modélisez la maturité émotionnelle.",
        "Désabonnez-vous de 5 comptes parentaux vitrines qui vous font sentir nul(le).",
        "Protégez dès aujourd’hui une pause « masque à oxygène » de 15 minutes pour vous."
      ]
    },
    "es": {
      "T": "Culpa perfeccionista intensa — Recuerda la regla de Tronick y haz 1 reparación breve",
      "D": "La investigación sobre apego seguro (Edward Tronick y Donald Winnicott) muestra que padres e hijos están desincronizados alrededor del 70% del tiempo: la seguridad nace de reparar después, no de ser robóticamente perfectos.",
      "S": "\"Antes levanté la voz porque estaba muy cansado/a. Fue mi error perder la calma, no es culpa tuya, y te quiero mucho. ¿Empezamos de nuevo con un abrazo?\"",
      "L": [
        "Cambia la perfección por la \"Reparación Cálida\" de 20 segundos: nombra tu error sin culpar al niño.",
        "Silencia durante 7 días cuentas de crianza idealizada que solo activan comparación.",
        "Recuerda que verte pedir perdón y regularte enseña a tus hijos resiliencia humana real."
      ]
    },
    "pt": {
      "T": "Culpa perfeccionista alta — Regra dos 30% de Tronick e reparo curto hoje",
      "D": "Pesquisas de apego seguro (Donald Winnicott e Edward Tronick) mostram que pais e filhos ficam fora de sintonia cerca de 70% do tempo: o vínculo seguro nasce justamente do reparo depois do erro, não da perfeição.",
      "S": "\"Mais cedo eu falei alto porque estava muito cansado(a). A responsabilidade de me acalmar é minha, não sua. Posso te dar um abraço e recomeçarmos?\"",
      "L": [
        "Pratique o Reparo Afetivo em 20 segundos: assuma sua parte com simplicidade sem culpar a criança.",
        "Silencie por 7 dias perfis de maternidade/paternidade editada que disparam comparação.",
        "Lembre-se: ver você pedir desculpa e respirar fundo ensina inteligência emocional real."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Pressure — Lower One Non-Essential Standard This Week",
      "D": "You are showing up with real devotion. Letting go of one exhausting \"should\" (like elaborate snacks or constant activities) creates a calmer home for everyone.",
      "S": "\"A calm, rested good-enough parent beats an exhausted perfectionist every single day.\"",
      "L": [
        "Allow healthy boredom—unstructured playtime actually sparks kids’ creativity.",
        "Keep weeknight meals and tidy standards simple and forgiving.",
        "Name one small genuine win every evening before lights out."
      ]
    },
    "ko": {
      "T": "중간 수준 압박 — 이번 주 비핵심 육아 기준 1가지만 과감히 낮추세요",
      "D": "이미 진심을 다해 잘 해내고 계십니다. 아이가 진짜 원하는 건 완벽한 이벤트가 아니라 조금 덜 지치고 웃어주는 부모입니다.",
      "S": "\"완벽하려다 지친 부모보다, 조금 여유 있고 편안한 충분히 좋은 부모가 아이에게 훨씬 좋다.\"",
      "L": [
        "아이가 잠시 심심해하는 자유 시간을 허용하세요—실제로 창의력을 키우는 소중한 시간입니다.",
        "평일 식사와 집 정리 기준을 한 단계 너그럽게 낮추세요.",
        "잠들기 전 오늘 아이와 나눈 소소한 좋은 순간 1가지를 꼭 떠올려 보세요."
      ]
    },
    "zh": {
      "T": "中度压力 — 这周主动放低1项无关紧要的标准，把精力还给好心情",
      "D": "你已经非常用心地陪伴孩子。主动删掉1件精疲力竭的“应该做”（比如繁复摆盘或满档早教活动），全家都会更松弛开心。",
      "S": "“情绪稳定、休息得够用的普通爸妈，每天都胜过筋疲力尽的完美主义者。”",
      "L": [
        "允许健康的“无聊发呆”——没有被塞满安排的自由玩耍最激发孩子创造力。",
        "工作日晚上饭菜和收纳标准调成宽容省力档。",
        "每天熄灯前说出1件自己今天真正做得温暖的小事。"
      ]
    },
    "ja": {
      "T": "中程度の圧力 — 今週1つだけ「やらなくていい完璧基準」を手放す",
      "D": "十分に愛情を注いでいます。手の込んだおやつや詰め込み予定を1つ手放すだけで家全体の空気が柔らかくなります。",
      "S": "「機嫌よく休めている“ほどよい親”は、疲れ果てた完璧主義者に毎日勝る。」",
      "L": [
        "子どもが退屈する余白を許す（予定のない自由時間が創造性を伸ばします）。",
        "平日の夕食や片付けの合格ラインを意識的に下げる。",
        "消灯前に「今日うまくできた小さな優しさ」を1つ言葉にする。"
      ]
    },
    "de": {
      "T": "Mäßiger Druck — Diese Woche einen unwichtigen Standard senken",
      "D": "Du gibst schon viel Liebe; ein gestrichenes „Man müsste“ (Aufwand-Snacks, Dauer-Programm) schenkt dem ganzen Haus Ruhe.",
      "S": "„Ein ruhiges, ausgeruhtes hinreichend gutes Elternteil schlägt jeden erschöpften Perfektionisten.“",
      "L": [
        "Gesunde Langeweile zulassen – freies Spiel fördert Kreativität am meisten.",
        "Unter der Woche einfache Mahlzeiten & Ordnung erlauben.",
        "Abends vor dem Schlafen einen kleinen echten Lichtblick nennen."
      ]
    },
    "fr": {
      "T": "Pression modérée — Baissez un critère non essentiel cette semaine",
      "D": "Votre dévouement est bien réel ; lâcher une injonction fatigante (goûters maison parfaits, sur-activités) apaise tout le foyer.",
      "S": "« Un parent reposé et suffisamment bon vaut tous les perfectionnistes épuisés. »",
      "L": [
        "Autorisez l’ennui sain : le jeu libre nourrit la créativité bien mieux qu’un planning plein.",
        "Simplifiez repas de semaine et exigences de rangement.",
        "Citez une petite réussite authentique chaque soir avant de dormir."
      ]
    },
    "es": {
      "T": "Autoexigencia moderada — Suelta dos reglas secundarias esta semana",
      "D": "Sostienes mucho cariño cotidiano, pero aún te cobras estándares altos incluso en días agotadores.",
      "S": "\"Hoy tocó cena sencilla y está perfecto: prioricé reírnos 10 minutos antes de dormir.\"",
      "L": [
        "Elige 1 momento ancla de conexión al día (10 min de cuento o juego) y suelta perfección el resto del día.",
        "Pide un relevo de 15 minutos antes de llegar al límite de irritabilidad.",
        "Háblate como le hablarías a tu mejor amiga en una noche difícil."
      ]
    },
    "pt": {
      "T": "Cobrança moderada — Afrouxe duas metas acessórias nesta semana",
      "D": "Você oferece cuidado diário sólido, mas ainda cobra demais de si mesmo em dias pesados.",
      "S": "\"Hoje foi dia de comida simples e tudo bem — garanto 10 minutos inteiros de brincadeira calma antes de dormir.\"",
      "L": [
        "Escolha 1 janela âncora por dia (10 min de história ou colo inteiro) e alivie a cobrança no resto.",
        "Peça 15 minutos de pausa antes de estourar o limite da paciência.",
        "Trate a si mesmo com a mesma gentileza que ofereceria a um amigo cansado."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Grounded Good-Enough Presence — Warm, Resilient Leadership",
      "D": "You balance love, boundaries, and human imperfection with healthy grace. Keep modeling kindness toward yourself right alongside your kids.",
      "S": "\"Connection and repair matter infinitely more than spotless perfection.\"",
      "L": [
        "Keep trusting your real-world intuition over noisy internet rules.",
        "Protect small pockets of personal joy outside the parenting role.",
        "Savor ordinary messy moments—they are the real memories."
      ]
    },
    "ko": {
      "T": "단단한 \"충분히 좋은 부모\" 중심 — 따뜻하고 회복력 있는 양육 리듬입니다",
      "D": "사랑과 경계, 그리고 인간적인 불완전함을 아주 건강하게 조화시키고 계십니다. 아이에게 보여주듯 스스로에게도 같은 다정함을 유지하세요.",
      "S": "\"티 없는 완벽함보다 따뜻한 연결과 솔직한 회복이 백 배 더 중요하다.\"",
      "L": [
        "시끄러운 인터넷 육아 공식보다 내 아이를 가장 잘 아는 나의 직관을 신뢰하세요.",
        "부모 역할 밖의 개인적 즐거움도 소중히 지켜 나가세요.",
        "조금 어수선하지만 따뜻한 오늘의 평범한 순간들을 마음껏 누리세요."
      ]
    },
    "zh": {
      "T": "沉稳松弛的“足够好父母” — 有温度又有韧性的家庭带领力",
      "D": "你能用恰到好处的温柔包容孩子、也同样善待会疲惫不完美的自己。",
      "S": "“连接与修复的分量，永远重过一尘不染的完美。”",
      "L": [
        "继续信任自己日常相处的直觉，胜过网络焦虑杂音。",
        "守住除父母角色之外属于你自己快乐的小角落。",
        "好好品味乱中有爱的日常——这些正是往后最珍贵的回忆。"
      ]
    },
    "ja": {
      "T": "落ち着いた「ほどよい存在」 — 温かくしなやかな親のリーダーシップ",
      "D": "愛情・境界線・人間らしい不完全さを健やかに両立できています。自分自身にもその優しさを向け続けてください。",
      "S": "「完璧な清潔さより、心の繋がりと仲直りのほうが何倍も大切。」",
      "L": [
        "ネットの騒がしい正論より、目の前の子どもを見る直感を信じ続ける。",
        "「親」以外の自分自身が喜ぶ小さな時間もしっかり守る。",
        "散らかった普通の日常のひとコマをそのまま味わう。"
      ]
    },
    "de": {
      "T": "Geerdete Präsenz — Warme, belastbare Begleitung",
      "D": "Du verbindest Liebe, Grenzen und Menschlichkeit mit gesunder Gelassenheit.",
      "S": "„Verbundenheit und Reparatur zählen unendlich mehr als Makellosigkeit.“",
      "L": [
        "Weiter der eigenen Beobachtung statt Internet-Dogmen vertrauen.",
        "Kleine persönliche Kraftinseln jenseits der Elternrolle schützen.",
        "Gewöhnliche, leicht chaotische Alltagsmomente genießen."
      ]
    },
    "fr": {
      "T": "Présence apaisée — Accompagnement chaleureux et solide",
      "D": "Vous alliez amour, limites et imperfection humaine avec grâce.",
      "S": "« Le lien et la réparation comptent infiniment plus que l’impeccable. »",
      "L": [
        "Faites confiance à votre intuition réelle plutôt qu’aux injonctions en ligne.",
        "Gardez des bulles de joie personnelles hors du rôle parental.",
        "Savourez les petits moments ordinaires un peu désordonnés."
      ]
    },
    "es": {
      "T": "Crianza suficientemente buena y sana — Cuida ese equilibrio real",
      "D": "Sabes combinar presencia amorosa con límites humanos reales y reparación cuando toca.",
      "S": "\"Un día con presencia real y errores humanos sigue siendo un hogar seguro.\"",
      "L": [
        "Conserva espacios propios de descanso sin culpas.",
        "Celebra pequeños gestos cotidianos antes de dormir en lugar de auditar fallos.",
        "Mantén expectativas ajustadas a la edad real de tus hijos y tu energía."
      ]
    },
    "pt": {
      "T": "Parentalidade suficientemente boa em prática — Proteja esse respiro",
      "D": "Você combina presença afetiva real com humanidade e capacidade de reparo.",
      "S": "\"Casa real tem tropeços, abraço de reparo e muito afeto — e isso já é ótimo.\"",
      "L": [
        "Mantenha janelas regulares de descanso próprio sem peso na consciência.",
        "Lembre-se de 2 momentos bons do dia antes de dormir.",
        "Continue ajustando expectativas ao seu nível real de energia."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_parenting_guilt_v1";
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
      window.gtag('event', "parenting_guilt_complete", {
        tool_slug: "perfectionist-parenting-guilt-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/perfectionist-parenting-guilt-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "perfectionist-parenting-guilt-reset",
        filename: "dopabrain-perfectionist-parenting-guilt-reset-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#f97316",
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
