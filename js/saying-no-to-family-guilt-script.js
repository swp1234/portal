/* Saying No to Family Without Guilt Script Builder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Saying No to Family Without Guilt Script Builder | DopaBrain",
    "metaDesc": "Saying \"yes\" to family money, favors, or weekend demands while quietly burning out—because saying \"no\" triggers crushing guilt? Build a warm, firm, non-apologetic family script locally.",
    "kicker": "FAMILY BOUNDARIES • SAYING NO WITHOUT GUILT SCRIPT BUILDER",
    "heroTitle": "Saying No to Family Without Guilt Script Builder",
    "heroLead": "Saying \"yes\" to family money, favors, or weekend demands while quietly burning out—because saying \"no\" triggers crushing guilt? Build a warm, firm, non-apologetic family script locally.",
    "chip1": "5 Guilt Traps",
    "chip2": "Warm-Firm Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR FAMILY GUILT TRIGGERS (1 = CLEAR, 5 = CRUSHING GUILT)",
    "step1Title": "What makes holding a limit with family feel hardest?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One request I want to decline warmly while offering a smaller alternative (100% local):",
    "ctaBtn": "Build My Warm, Guilt-Free Family Script",
    "resultBadge": "STEP 2 • YOUR WARM-FIRM FAMILY BOUNDARY SCRIPT",
    "noteTitle": "My Clear Limit / Smaller Alternative",
    "meterLabel": "Boundary Steadiness",
    "scriptTitle": "Warm-Firm Broken-Record Script",
    "stepsTitle": "3 Principles That Separate Love From Endless Self-Sacrifice",
    "stickyTitle": "Do you absorb family moods deeply as a Highly Sensitive Person?",
    "stickySub": "Take the free 2-Min HSP Sensitivity Test",
    "stickyBtn": "HSP Test →",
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
    "title": "가족의 무리한 부탁, 죄책감 없이 거절하는 따뜻한 대본 생성기 | DopaBrain",
    "metaDesc": "가족의 금전·주말·돌봄 부탁을 거절하면 불효나 이기심 같아 늘 \"알겠어\" 하고 속으로 지쳐가나요? 사랑은 지키되 무리한 선은 단호히 긋는 따뜻한 가족 거절 대본을 만드세요.",
    "kicker": "가족 경계선 · 가족 부탁 죄책감 없이 거절하는 따뜻한 대본",
    "heroTitle": "가족의 무리한 부탁, 죄책감 없이 거절하는 따뜻한 대본 생성기",
    "heroLead": "가족의 금전·주말·돌봄 부탁을 거절하면 불효나 이기심 같아 늘 \"알겠어\" 하고 속으로 지쳐가나요? 사랑은 지키되 무리한 선은 단호히 긋는 따뜻한 가족 거절 대본을 만드세요.",
    "chip1": "5가지 죄책감 함정",
    "chip2": "따뜻·단호 대본",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 가족 요청 거절 시 죄책감 패턴 점검 (1 = 담담, 5 = 큰 죄책감)",
    "step1Title": "가족에게 \"이번엔 어렵다\"고 말할 때 가장 발목을 잡는 마음은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 따뜻하게 거절하거나 작은 대안으로 조율할 요청 1가지 (100% 로컬):",
    "ctaBtn": "내 따뜻하고 단호한 가족 거절 대본 보기",
    "resultBadge": "2단계 • 사랑과 경계를 함께 지키는 가족 대본",
    "noteTitle": "내가 지킬 현실적 한계·대안",
    "meterLabel": "경계선 단단함 지수",
    "scriptTitle": "죄책감 없이 반복해 쓰는 따뜻한 거절 멘트",
    "stepsTitle": "사랑과 자기희생을 건강하게 분리하는 3원칙",
    "stickyTitle": "가족의 감정 기복을 남들보다 깊게 흡수하는 HSP 기질인지 확인해 볼까요?",
    "stickySub": "무료 2분 HSP 민감성 테스트 바로가기",
    "stickyBtn": "HSP 테스트 →",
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
    "title": "对家人无理要求不内疚温暖说“不”台词器 | DopaBrain",
    "heroTitle": "对家人无理要求不内疚温暖说“不”台词器",
    "heroLead": "明知道已经超出承受极限却怕被甩脸子、一声叹气就心软反悔？在本地破解5大亲情道德绑架愧疚开关，拿走“有爱 + 有界线 + 零长篇辩解”的破唱片暖心脚本。",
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
    "metaDesc": "每次面对亲戚家人的借钱、周末跑腿或过度要求都怕“不孝/自私”而硬答应，结果私下委屈烧光自己？在本地定制“保住爱也立住线”的温柔坚定话术。",
    "kicker": "家庭边界 • 不被亲情愧疚绑架的温柔拒绝台词",
    "chip1": "5大愧疚陷阱",
    "chip2": "温柔坚定台词",
    "step1Badge": "第 1 步 • 排查面对家人请求时引爆内疚的开关（1 = 坦然，5 = 极度内疚）",
    "step1Title": "对至亲家人说出“这次真的不行”时，心里最拽着你手脚的顾虑是什么？",
    "step1Sub": "全部评估与家族私密沟通台词100%留在本地，保护家庭隐私。",
    "inputLabel": "选填：我这次想温柔拒掉并同时顺手给个微小替代方案的1项家人请求（100%本地）：",
    "ctaBtn": "生成我的温暖零内疚家人拒绝对话台词",
    "resultBadge": "第 2 步 • 你的“有温度也有骨气”家庭边界脚本",
    "noteTitle": "我画清的温和底线 / 小幅替代方案",
    "meterLabel": "亲情边界笃定稳度",
    "scriptTitle": "温和却不动摇的“破唱片复读”拒绝标准台词",
    "stepsTitle": "把真正爱家人和无底线自我牺牲健康拆开的3条原则",
    "stickyTitle": "在大家庭相处里你是不是天生极容易吸饱别人情绪起伏的高敏感(HSP)体质？",
    "stickySub": "做一次免费2分钟高敏感HSP测评",
    "stickyBtn": "HSP测试 →"
  },
  "ja": {
    "title": "家族の無理な頼みを罪悪感なく断る・温かく毅然とした台本 | DopaBrain",
    "heroTitle": "家族の無理な頼みに罪悪感なく「No」と言う台本",
    "heroLead": "ため息一つで折れてしまい、後で静かに恨みや疲れを溜めていませんか？5つの家族罪悪感ワナをローカル点検し、「愛＋明確な線＋言い訳なし」の穏やかな台本を作成します。",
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
    "metaDesc": "家族からのお金・週末の用事・無理な頼み事に、冷たいと思われたくなくて毎回「いいよ」と抱え込んでいませんか？愛情は守りつつ線は引く温かい断り台本を作ります。",
    "kicker": "家族の境界線 • 罪悪感ゼロの温かい断り台本ビルダー",
    "chip1": "5つの罪悪感罠",
    "chip2": "温かく毅然な台本",
    "step1Badge": "STEP 1 • 家族に断る時の罪悪感トリガーを評価（1 = 落ち着き、5 = 強い罪悪感）",
    "step1Title": "家族に「今回は難しい」と伝えるとき、一番足を引っ張る気持ちは何ですか？",
    "step1Sub": "回答や家族への相談メモはブラウザ内にのみ保存され外部送信されません。",
    "inputLabel": "任意：温かく断りつつ小さな代替案を添えたい家族からの依頼1つ（100% ローカル）：",
    "ctaBtn": "温かく罪悪感のない家族台本を作る",
    "resultBadge": "STEP 2 • 愛情と境界線を両立する家族バウンダリー台本",
    "noteTitle": "私の明確な上限／小さな代替案",
    "meterLabel": "家族境界線の安定度",
    "scriptTitle": "温かくもブレない「壊れたレコード」反復台本",
    "stepsTitle": "愛情と際限ない自己犠牲を切り分ける3つの原則",
    "stickyTitle": "家族の機嫌や空気を人一倍深く吸い込んでしまうHSP気質か見てみますか？",
    "stickySub": "無料の2分HSP繊細さ診断へ",
    "stickyBtn": "HSP診断 →"
  },
  "es": {
    "title": "Creador de Guion para Decir No a la Familia Sin Culpa | DopaBrain",
    "metaDesc": "¿Dices \"sí\" a dinero, favores o planes familiares mientras te agotas porque decir \"no\" te llena de culpa? Construye en local un guion cálido, firme y sin excusas.",
    "kicker": "LÍMITES FAMILIARES • DECIR NO SIN CULPA",
    "heroTitle": "Creador de Guion para Decir No a la Familia Sin Culpa",
    "heroLead": "¿Aceptas favores, préstamos o visitas por miedo al reproche aunque estés agotado? Arma en tu navegador un guion afectuoso y firme sin pedir perdón de más.",
    "chip1": "5 Trampas de Culpa",
    "chip2": "Guion Cálido y Firme",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TUS DISPARADORES DE CULPA FAMILIAR (1 = CLARO, 5 = CULPA INTENSA)",
    "step1Title": "¿Qué vuelve más difícil sostener un límite con tu familia?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Un pedido que quiero rechazar con cariño ofreciendo una alternativa menor (100% local):",
    "ctaBtn": "Crear Mi Guion Familiar Sin Culpa",
    "resultBadge": "PASO 2 • TU GUION FAMILIAR CÁLIDO Y FIRME",
    "noteTitle": "Mi Límite Claro y Alternativa Posible",
    "meterLabel": "Firmeza en Límites",
    "scriptTitle": "Guion Cálido de Disco Rayado",
    "stepsTitle": "3 Principios que Separan el Amor del Sacrificio Sin Fondo",
    "stickyTitle": "¿Absorbes muy hondo los estados de ánimo familiares como PAS?",
    "stickySub": "Haz gratis el Test de Alta Sensibilidad (HSP)",
    "stickyBtn": "Test HSP →",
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
    "title": "Criador de Roteiro para Dizer Não à Família Sem Culpa | DopaBrain",
    "metaDesc": "Dizendo \"sim\" para dinheiro, favores ou encontros familiares por culpa enquanto se esgota? Monte localmente um roteiro afetuoso, firme e sem desculpas demais.",
    "kicker": "LIMITES NA FAMÍLIA • DIZER NÃO SEM CULPA",
    "heroTitle": "Criador de Roteiro para Dizer Não à Família Sem Culpa",
    "heroLead": "Aceita favores, gastos ou visitas no limite do cansaço porque negar dispara culpa enorme? Crie no navegador um roteiro gentil e firme sem precisar se justificar demais.",
    "chip1": "5 Armadilhas de Culpa",
    "chip2": "Fala Gentil e Firme",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE SEUS GATILHOS DE CULPA FAMILIAR (1 = FIRME, 5 = MUITA CULPA)",
    "step1Title": "O que torna sustentar um limite com a família mais difícil?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Um pedido que quero recusar com carinho oferecendo alternativa menor (100% local):",
    "ctaBtn": "Criar Meu Roteiro Familiar Sem Culpa",
    "resultBadge": "PASSO 2 • SEU ROTEIRO DE LIMITE FAMILIAR GENTIL E FIRME",
    "noteTitle": "Meu Limite Claro e Alternativa Possível",
    "meterLabel": "Firmeza nos Limites",
    "scriptTitle": "Roteiro Gentil de Disco Arranhado",
    "stepsTitle": "3 Princípios que Separam Amor de Autossacrifício Infinito",
    "stickyTitle": "Você absorve muito fundo os humores da família como Pessoa Altamente Sensível?",
    "stickySub": "Faça grátis o Teste de Alta Sensibilidade (HSP)",
    "stickyBtn": "Teste HSP →",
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
    "title": "Familie ohne Schuldgefühle „Nein“ sagen: Warm-Klare Skripte | DopaBrain",
    "heroTitle": "Familie liebevoll & ohne Schuld „Nein“ sagen Skript",
    "heroLead": "Ein enttäuschter Seufzer am Telefon reicht schon, damit du wieder nachgibst? Entlarve 5 familiäre Schuld-Fallen lokal für dein ruhiges „Liebe + Grenze“-Skript.",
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
    "metaDesc": "Bei Geld-, Gefallen- oder Wochenendwünschen der Familie aus lauter Schuldgefühlen „Ja“ sagen und leise ausbrennen? Baue dir ein warmes, klares Grenz-Skript lokal.",
    "kicker": "FAMILIENGRENZEN • NEIN SAGEN OHNE SCHULD",
    "chip1": "5 Schuld-Fallen",
    "chip2": "Warm-festes Skript",
    "step1Badge": "SCHRITT 1 • FAMILIEN-SCHULDGEFÜHLE PRÜFEN (1 = KLAR, 5 = SCHWERE SCHULD)",
    "step1Title": "Was macht das Halten einer Grenze innerhalb der Familie am schwersten?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine Bitte, die ich warm ablehne und ggf. durch eine kleine Alternative ersetze (100 % lokal):",
    "ctaBtn": "Mein warmes, schuldfreies Skript bauen",
    "resultBadge": "SCHRITT 2 • DEIN WARMES & KLARES FAMILIEN-SKRIPT",
    "noteTitle": "Meine klare Grenze / kleinere Alternative",
    "meterLabel": "Grenz-Festigkeit in der Familie",
    "scriptTitle": "Warm-festes „Schallplatten-Skript“ ohne Rechtfertigung",
    "stepsTitle": "3 Prinzipien, die echte Liebe von endloser Selbstaufopferung trennen",
    "stickyTitle": "Nimmst du als hochsensibler Mensch (HSP) Stimmungen in der Familie besonders stark auf?",
    "stickySub": "Kostenlosen 2-Min-HSP-Test starten",
    "stickyBtn": "HSP-Test →"
  },
  "fr": {
    "title": "Dire Non à sa Famille Sans Culpabilité : Scripts Chaleureux | DopaBrain",
    "heroTitle": "Dire Non à sa Famille Avec Chaleur et Fermeté",
    "heroLead": "Un simple soupir déçu suffit-il à vous faire céder ? Démêlez 5 pièges de culpabilité familiale en local et gardez une réponse « Affection + Limite claire + Zéro excuse ».",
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
    "metaDesc": "Dire « oui » aux demandes d’argent, services ou week-ends en famille par pure culpabilité tout en vous épuisant en silence ? Créez en local un script affectueux et ferme.",
    "kicker": "LIMITES FAMILIALES • DIRE NON SANS CULPABILISER",
    "chip1": "5 pièges de culpabilité",
    "chip2": "Script doux & ferme",
    "step1Badge": "ÉTAPE 1 • MESURER LA CULPABILITÉ FAMILIALE (1 = SEREIN, 5 = PESANT)",
    "step1Title": "Qu’est-ce qui rend le maintien d’une limite si difficile avec vos proches ?",
    "step1Sub": "Vos réponses restent 100 % privées et locales dans votre navigateur.",
    "inputLabel": "Optionnel : Une demande à refuser gentiment en proposant une petite alternative (100 % local) :",
    "ctaBtn": "Créer mon script familial serein",
    "resultBadge": "ÉTAPE 2 • VOTRE SCRIPT DE LIMITE AFFECTUEUSE",
    "noteTitle": "Ma limite claire / petite alternative",
    "meterLabel": "Solidité de vos limites familiales",
    "scriptTitle": "Script chaleureux et constant (« disque rayé »)",
    "stepsTitle": "3 principes pour distinguer amour sincère et sacrifice sans fin",
    "stickyTitle": "Absorbez-vous profondément les humeurs familiales par hypersensibilité (HSP) ?",
    "stickySub": "Faire le test gratuit HSP en 2 min",
    "stickyBtn": "Test HSP →"
  },
  "ru": {
    "title": "Скрипт: как сказать «нет» семье без чувства вины | DopaBrain",
    "heroTitle": "Скрипт: как сказать «нет» семье без чувства вины",
    "heroLead": "Мягко и твёрдо отказывайте в лишних просьбах без оправданий и обид.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "परिवार को बिना अपराधबोध ना कहने की स्क्रिप्ट | DopaBrain",
    "heroTitle": "परिवार को बिना अपराधबोध ना कहने की स्क्रिप्ट",
    "heroLead": "बिना लंबी सफाई दिए स्नेह और स्पष्टता के साथ परिवार की सीमा तय करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Skrip Menolak Permintaan Keluarga Tanpa Rasa Bersalah | DopaBrain",
    "heroTitle": "Skrip Menolak Permintaan Keluarga Tanpa Rasa Bersalah",
    "heroLead": "Tolak beban berlebihan dengan hangat, singkat, dan tetap menjaga kasih sayang.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Aileye Suçluluk Duymadan Hayır Deme Metni | DopaBrain",
    "heroTitle": "Aileye Suçluluk Duymadan Hayır Deme Metni",
    "heroLead": "Aşırı açıklama yapmadan sıcak ve net aile sınır cümleleri hazırlayın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "guilt_equals_wrong",
    "en": "Equating Guilt With Wrongdoing — Assuming \"if I feel guilty, my boundary must be selfish\"",
    "ko": "죄책감=잘못 등식 — \"마음이 불편하니까 내가 이기적인 거다\"라고 착각함",
    "zh": "把“心里愧疚”直接画等号为“我做错了”——以为觉得不好受就代表设边界太自私",
    "ja": "罪悪感＝悪の思い込み——「後ろめたい気がするから自分の線引きはわがままだ」と錯覚する",
    "de": "Schuld = Unrecht setzen: glauben, wenn man sich schuldig fühlt, sei die Grenze egoistisch",
    "fr": "Confondre culpabilité et faute : croire que si je culpabilise, ma limite est égoïste",
    "es": "Igualar Culpa con Maldad — Creer que \"si siento culpa, entonces mi límite es egoísta\"",
    "pt": "Confundir Culpa com Erro — Achar que \"se sinto culpa, meu limite deve ser egoísta\""
  },
  {
    "id": "silent_sigh_fold",
    "en": "Folding at Disappointment — Reversing my \"no\" the moment I hear a sigh or cold tone",
    "ko": "한숨에 철회 — 상대의 서운한 한숨이나 냉랭한 말투에 바로 말을 바꿈",
    "zh": "对方一叹气或语气变冷立刻心软撤回——还没坚持住半分钟就赶紧又答应了",
    "ja": "ため息や冷たい声ですぐ折れる——相手の残念そうな反応を見た瞬間「やっぱりいいよ」と撤回する",
    "de": "Beim ersten enttäuschten Seufzer oder kühlen Ton sofort wieder einknicken",
    "fr": "Céder dès un soupir déçu ou un ton froid en retirant aussitôt mon « non »",
    "es": "Ceder Ante la Decepción — Retirar mi \"no\" apenas escucho un suspiro o tono frío",
    "pt": "Ceder Diante da Decepção — Voltar atrás no \"não\" ao ouvir um suspiro ou tom frio"
  },
  {
    "id": "over_explaining",
    "en": "Over-Explaining Reasons — Giving 5 excuses that get picked apart one by one",
    "ko": "변명 5종 세트 — 구구절절 이유를 대다 오히려 설득·반박에 말려듦",
    "zh": "掏心掏肺列出5大长篇理由辩解——给出一长串借口结果正好被对方逐条挑刺攻破",
    "ja": "5つの言い訳を並べ立てる——長い理由を説明するほど一つずつ反論・説得の隙を与えてしまう",
    "de": "5 Ausreden auftischen, die das Gegenüber genüsslich einzeln auseinandernimmt",
    "fr": "Donner 5 justifications détaillées que l’autre démonte une par une pour négocier",
    "es": "Dar Demasiadas Excusas — Inventar 5 razones que luego discuten una por una",
    "pt": "Dar Desculpas Demais — Inventar 5 justificativas que são rebatidas uma a uma"
  },
  {
    "id": "default_fixer",
    "en": "Designated Family Fixer — Automatically stepping in to solve crises nobody else tries to fix",
    "ko": "가족 해결사 역할 — 아무도 안 나서는 문제를 늘 내가 떠안는 역할이 굳어짐",
    "zh": "早已焊死“全家族默认救火队长”角色——其他谁都不管的烂摊子最后总默认由我扛",
    "ja": "「家族の専属トラブル処理役」に固定——他の誰も動かない危機をいつも自分だけが引き受ける",
    "de": "Feste „Familien-Feuerwehr“-Rolle: automatisch einspringen, wo sonst niemand anpackt",
    "fr": "Rôle d’« éteigneur de feux familial » : intervenir par défaut dès que personne d’autre ne bouge",
    "es": "Rescatador Designado — Resolver siempre crisis familiares que nadie más intenta ordenar",
    "pt": "Socorrista Oficial — Assumir crises familiares que mais ninguém tenta resolver"
  },
  {
    "id": "quiet_resentment",
    "en": "Saying Yes With Resentment — Agreeing externally while feeling bitter and distant inside",
    "ko": "억지 승낙과 원망 — 겉으론 웃으며 수락하고 속으론 서운함과 거리가 쌓임",
    "zh": "脸上笑嘻嘻点头心里暗暗生闷怨——勉强答应后越想越憋屈，反而把感情推远",
    "ja": "笑顔のイエスと内心の恨み——無理に引き受けて心の中で不満と距離を溜め込んでしまう",
    "de": "Innerer Groll beim Ja-Sagen: außen lächeln, innen verbittert auf Distanz gehen",
    "fr": "Acquiescer avec ressentiment : dire oui par politesse tout en s’éloignant intérieurement",
    "es": "Decir Sí con Resentimiento — Aceptar por fuera mientras acumulas distancia y amargura dentro",
    "pt": "Dizer Sim com Ressentimento — Concordar por fora acumulando mágoa e distância por dentro"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Family Guilt — Use the \"Love + Clear Limit + Zero Excuses\" Formula",
      "D": "Family systems therapy notes that guilt when setting a new boundary is simply an old habit alarm—not proof of cruelty. Honest limits actually protect long-term affection by preventing quiet resentment.",
      "S": "\"I love you and want to stay close, AND I can’t take on [request] this time. What I CAN happily do is [smaller option]. Thanks for understanding.\"",
      "L": [
        "Remind yourself: someone’s brief disappointment is allowed—you do not need to rescue them from it.",
        "Keep your reason to 1 calm line (\"It doesn’t fit our capacity/budget right now\") and repeat gently if pressed.",
        "Notice how much warmer you feel toward family once you stop saying resentful yeses."
      ]
    },
    "ko": {
      "T": "가족 죄책감 높음 — \"애정 표현 + 짧은 한계 + 변명 생략\" 3박자 공식을 쓰세요",
      "D": "가족 체계 치료에 따르면 새 경계선을 세울 때 드는 죄책감은 내가 나빠서가 아니라 \"오래된 역할 습관의 경고음\"일 뿐입니다. 솔직한 한계가 오히려 속마음의 원망을 막아 관계를 오래 지킵니다.",
      "S": "\"가족을 아끼고 잘 지내고 싶지만, 이번 [부탁]은 내 여력상 어렵습니다. 대신 [작은 대안] 정도는 기쁘게 함께할게요. 이해해 주셔서 고마워요.\"",
      "L": [
        "상대가 잠시 서운해할 권리를 허용하세요. 그 서운함까지 내가 해결해 줄 의무는 없습니다.",
        "이유는 1줄(\"지금 내 체력·예산상 어렵다\")로 끝내고 재차 요청이 와도 같은 문장을 부드럽게 반복하세요.",
        "억지 수락이 줄어들수록 오히려 가족을 대하는 마음이 더 따뜻하고 편안해짐을 관찰하세요."
      ]
    },
    "zh": {
      "T": "高亲情愧疚——牢记“爱意表达 + 清楚底线 + 零借口”公式",
      "D": "家庭系统治疗指出：刚开始立边界时响起的内疚感，只是旧习惯的报警铃——绝不是你残忍自私的证据！坦诚守好底线其实比勉强顺从后心生怨怼更能护住长久亲情。",
      "S": "“我非常爱你也很看重咱们的关系，【而且】这次的[某要求]我确实担不下来。我能力范围内乐意帮忙的是[更小替代方案]。谢谢你体谅我的实际情况。”",
      "L": [
        "不断告诉自己：别人短暂的失望是可以被允许存在的——你不需要为了不让对方难过而掏空自己拯救对方",
        "理由精简到唯一1句平静陈述（“这超出了我们目前的精力/预算承载力”），若对方施压就温柔重复这同一句",
        "感受一下：当你不再勉强说带着怨气的“好”，你对家人的真心暖意反而会一点点恢复回来"
      ]
    },
    "ja": {
      "T": "家族への罪悪感が強め——「愛情＋明確な限界＋言い訳ゼロ」の公式を使う",
      "D": "家族システム療法では、新しい境界線を引いた時に鳴る罪悪感は「冷酷さの証拠」ではなくただの「古い習慣のアラーム」だと捉えます。正直な限界線こそが長期の恨みを防ぎ、家族の愛を守ります。",
      "S": "「あなたのことは大切だし近い関係でいたい。ただ今回の［依頼］は引き受けられないの。私に気持ちよくできるのは［小さな代替案］まで。理解してくれてありがとう。」",
      "L": [
        "相手が一時的に少しガッカリすることは許されると心得て、その感情まで背負って救おうとしない",
        "理由は穏やかな1文（「今の時間・予算のキャパには収まらないの」）だけにし、押されても優しく同じ一文を繰り返す",
        "恨めしい「いいよ」をやめると、逆に家族への純粋な温かさが戻ってくるのを実感する"
      ]
    },
    "de": {
      "T": "Hohe Familienschuld — „Liebe + klare Grenze + null Ausreden“-Formel nutzen",
      "D": "Die systemische Familientherapie zeigt: Schuldgefühle beim ersten Grenzsetzen sind nur ein alter Gewohnheits-Alarm — kein Beweis von Kälte. Ehrliche Grenzen verhindern stillen Groll und schützen echte Zuneigung.",
      "S": "„Ich hab dich sehr lieb und schätze unsere Nähe — UND [Bitte] schaffe ich diesmal nicht. Was ich sehr gern tun kann, ist [kleinere Alternative]. Danke für dein Verständnis.“",
      "L": [
        "Erinnere dich: Kurze Enttäuschung beim anderen darf sein — du musst niemanden davor retten",
        "Grund bei EINEM ruhigen Satz belassen („Passt aktuell nicht in unsere Kapazität/Kasse“) und freundlich wiederholen",
        "Spüre, wie viel herzlicher du dich wieder fühlst, sobald bittere Ja-Worte wegfallen"
      ]
    },
    "fr": {
      "T": "Forte culpabilité familiale — Formule « Amour + Limite nette + Zéro excuse »",
      "D": "La thérapie systémique rappelle que la culpabilité face à une nouvelle limite est une simple alarme d’ancienne habitude, pas une preuve d’égoïsme. Des limites honnêtes protègent l’affection durable en évitant le ressentiment.",
      "S": "« Je t’aime et je tiens à notre lien, ET je ne peux pas prendre en charge [demande] cette fois. Ce que je peux faire avec plaisir, c’est [option plus petite]. Merci de comprendre. »",
      "L": [
        "Se rappeler qu’une brève déception en face est permise : vous n’avez pas à l’éviter à tout prix",
        "Limiter votre raison à 1 phrase calme (« Cela dépasse nos moyens/temps actuels ») et la répéter doucement si on insiste",
        "Observer combien votre vraie tendresse revient dès que vous cessez les « oui » amers"
      ]
    },
    "es": {
      "T": "Culpa Familiar Alta — Usa la Fórmula \"Afecto + Límite Claro + Cero Excusas\"",
      "D": "La terapia familiar sistémica recuerda que la culpa al poner un límite nuevo es solo una vieja alarma de hábito, no prueba de crueldad. Los límites honestos protegen el cariño real a largo plazo.",
      "S": "\"Te quiero y valoro mucho nuestra relación, Y esta vez no puedo encargarme de [pedido]. Lo que SÍ puedo hacer con gusto es [opción menor]. Gracias por entender.\"",
      "L": [
        "Recuérdate: la breve decepción de otra persona está permitida —no necesitas rescatarla de sentirla.",
        "Resume tu motivo en 1 frase serena (\"No encaja con nuestra capacidad/presupuesto ahora\") y repite suave si insisten.",
        "Observa cuánto más afectuoso te sientes con tu familia cuando dejas de decir síes resentidos."
      ]
    },
    "pt": {
      "T": "Culpa Familiar Alta — Use a Fórmula \"Afeto + Limite Claro + Zero Desculpas\"",
      "D": "A terapia sistêmica familiar mostra que culpa ao impor um novo limite é só um velho alarme de hábito — não prova de crueldade. Limites honestos protegem o carinho verdadeiro a longo prazo.",
      "S": "\"Amo você e quero manter nossa relação próxima, E desta vez não consigo assumir [pedido]. O que POSSO fazer com prazer é [opção menor]. Obrigado por entender.\"",
      "L": [
        "Lembre-se: a frustração passageira do outro é permitida — você não precisa resgatá-lo dela.",
        "Resuma seu motivo em 1 frase calma (\"Não cabe no nosso fôlego/orçamento agora\") e repita leve se insistirem.",
        "Note como você trata a família com muito mais afeto quando para de dizer sins ressentidos."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Growing Boundary Muscle — Practice Warm Repetition Without Over-Explaining",
      "D": "You recognize your limits clearly; keeping explanations short prevents debates.",
      "S": "\"Kind tone, short sentence, steady limit.\"",
      "L": [
        "Give advance notice before busy holiday or family weeks.",
        "Offer only alternatives you genuinely want to fulfill.",
        "Decompress for 15 minutes after tough family calls."
      ]
    },
    "ko": {
      "T": "경계선 성장 중 — 변명을 줄이고 따뜻한 반복(브로큰 레코드)만 익히면 충분합니다",
      "D": "자기 한계를 잘 알고 있습니다. 설명을 짧게 줄일수록 대화가 훨씬 부드럽게 마무리됩니다.",
      "S": "\"목소리는 따뜻하게, 문장은 짧게, 한계는 흔들리지 않게.\"",
      "L": [
        "바쁜 명절·가족 행사 전에는 미리 여유 일정을 공유해 두세요.",
        "정말 기쁘게 해 줄 수 있는 대안만 제안하세요.",
        "어려운 통화 후에는 15분간 나만의 진정 시간을 챙기세요."
      ]
    },
    "zh": {
      "T": "边界肌肉正在成长——温和重复即可，切忌多余啰嗦解释",
      "D": "你心底里早已非常清楚自己的极限线；只要话不贪长多讲借口，对方就没缝隙拿你做辩论。",
      "S": "“语气温和，句子简短，底线如山稳。”",
      "L": [
        "在过节忙季或大家庭聚会来临前早早打好平静预防针",
        "只开口主动提出自己真正心甘情愿兑现的小替代项",
        "跟家人通完费心电话后刻意花15分钟安安静静散心回血"
      ]
    },
    "ja": {
      "T": "境界筋が育っている段階——言い訳を省き、温かく繰り返すだけ",
      "D": "自分の限界はすでに明確に見えています。説明を短く保つだけで議論に巻き込まれません。",
      "S": "「優しいトーン、短い一文、揺るがない境界線。」",
      "L": [
        "連休や家族行事が混む前に余裕をもって予定の上限を伝えておく",
        "本当に無理なく気持ちよくできる代替案だけを口に出す",
        "少し気を使う家族電話のあとは意識的に15分クールダウンの時間を持つ"
      ]
    },
    "de": {
      "T": "Wachsender Grenz-Muskel — Warm wiederholen ohne Über-Erklären",
      "D": "Du kennst deine Grenzen schon gut; kurze Sätze schließen Diskussionen sauber aus.",
      "S": "„Freundlicher Ton, knapper Satz, klare Grenze.“",
      "L": [
        "Vor vollen Feiertags- oder Familienwochen frühzeitig Rahmen ankündigen",
        "Nur Alternativen anbieten, die du wirklich gern erfüllst",
        "Nach anspruchsvollen Familientelefonaten 15 Min. bewusst durchatmen"
      ]
    },
    "fr": {
      "T": "Muscle des limites en progrès — Répétez chaleureusement sans sur-justifier",
      "D": "Vous voyez déjà clair sur vos seuils ; des phrases brèves coupent court aux négociations.",
      "S": "« Ton aimable, phrase courte, limite constante. »",
      "L": [
        "Prévenir en amont avant les semaines chargées ou fêtes familiales",
        "Ne proposer que des alternatives que vous avez réellement envie de tenir",
        "Prendre 15 min de calme après tout appel familial exigeant"
      ]
    },
    "es": {
      "T": "Músculo de Límite en Marcha — Repite con Calidez Sin Dar Mil Excusas",
      "D": "Reconoces bien tus límites; acortar explicaciones evita abrir debates innecesarios.",
      "S": "\"Tono amable, frase corta, límite estable.\"",
      "L": [
        "Avisa tus márgenes con tiempo antes de semanas festivas o reuniones grandes.",
        "Ofrece solo alternativas que realmente estés dispuesto a cumplir.",
        "Descomprime 15 minutos tras llamadas familiares exigentes."
      ]
    },
    "pt": {
      "T": "Músculo de Limite Crescendo — Pratique Repetição Gentil Sem Excesso de Explicação",
      "D": "Você já reconhece bem seus limites; encurtar justificativas evita debates intermináveis.",
      "S": "\"Tom gentil, frase curta, limite firme.\"",
      "L": [
        "Avise sua disponibilidade cedo antes de feriados ou datas em família.",
        "Ofereça apenas alternativas que você realmente queira cumprir.",
        "Descomprima 15 minutos após ligações familiares pesadas."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Healthy Loving Limits — Clear, Warm & Free of Resentment",
      "D": "You balance genuine family care with honest self-respect.",
      "S": "\"Honest nos make my yeses genuinely joyful.\"",
      "L": [
        "Keep communicating expectations early and kindly.",
        "Celebrate healthy mutual respect in your family.",
        "Protect your core recharge routines."
      ]
    },
    "ko": {
      "T": "건강하고 따뜻한 경계선 — 사랑과 자율의 균형을 잘 지키고 있습니다",
      "D": "가족에 대한 진심 어린 배려와 자기 존중의 균형을 아주 성숙하게 유지하고 있습니다.",
      "S": "\"솔직한 거절이 가능할 때 나의 수락도 진짜 기쁨이 된다.\"",
      "L": [
        "기대치를 미리 다정하게 나누는 습관을 유지하세요.",
        "서로의 한계를 존중하는 건강한 가족 문화를 가꾸세요.",
        "핵심 회복 루틴을 꾸준히 지켜 나가세요."
      ]
    },
    "zh": {
      "T": "健康的挚爱有界状态——温柔清晰且毫无积怨",
      "D": "你漂亮地在真心关爱家人与坦诚自尊自重之间走出了久处不厌的平衡。",
      "S": "“每当我诚实地敢说‘不’，我答应的每一个‘好’才显得真正满怀喜悦。”",
      "L": [
        "继续早早温和把期待与安排坦诚对齐",
        "珍视并赞美家人之间那份互相尊重的成熟氛围",
        "坚定守好你自己的核心身心恢复日常"
      ]
    },
    "ja": {
      "T": "健全で愛情ある境界——明晰・温厚でわだかまりゼロ",
      "D": "家族への深い思いやりと自分への誠実な敬意を美しく両立できています。",
      "S": "「正直に『ノー』と言えるからこそ、私の『イエス』には心からの喜びがこもる。」",
      "L": [
        "期待や予定を早めに優しくすり合わせる姿勢を続ける",
        "家族間の健全な相互尊重をしっかり喜ぶ",
        "自分自身の大切な回復ルーティンをこれからも守る"
      ]
    },
    "de": {
      "T": "Gesunde, liebevolle Grenzen — klar, warm & grollfrei",
      "D": "Du verbindest echte familiäre Fürsorge souverän mit ehrlicher Selbstachtung.",
      "S": "„Ehrliche Neins machen meine Jas erst richtig freudig.“",
      "L": [
        "Erwartungen weiter früh und freundlich ansprechen",
        "Gegenseitigen Respekt in der Familie bewusst schätzen",
        "Deine eigenen Erholungsroutinen verlässlich schützen"
      ]
    },
    "fr": {
      "T": "Limites affectueuses et saines — clarté sans ressentiment",
      "D": "Vous conciliez attention sincère aux proches et respect juste de vous-même.",
      "S": "« Mes non honnêtes rendent chacun de mes oui vraiment joyeux. »",
      "L": [
        "Continuer d’exprimer attentes et dispo tôt avec douceur",
        "Célébrer le respect mutuel installé dans votre famille",
        "Protéger vos routines essentielles de récupération"
      ]
    },
    "es": {
      "T": "Límites Afectuosos Sanos — Claros, Cálidos y Sin Resentimiento",
      "D": "Equilibras cuidado familiar genuino con respeto honesto hacia tus fuerzas.",
      "S": "\"Mis noes honestos hacen que mis síes sean genuinamente alegres.\"",
      "L": [
        "Sigue comunicando expectativas pronto y con amabilidad.",
        "Celebra el respeto mutuo sano en tu familia.",
        "Protege tus rutinas esenciales de descanso."
      ]
    },
    "pt": {
      "T": "Limites Afetuosos Saudáveis — Claros, Gentis e Sem Mágoa",
      "D": "Você equilibra cuidado real com a família e respeito honesto pelos seus limites.",
      "S": "\"Meus nãos honestos tornam meus sins verdadeiramente alegres.\"",
      "L": [
        "Continue alinhando expectativas cedo e com carinho.",
        "Celebre o respeito mútuo saudável na sua família.",
        "Proteja suas rotinas essenciais de recarga."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_family_no_guilt_v1";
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
      window.gtag('event', "family_no_guilt_script_complete", {
        tool_slug: "saying-no-to-family-guilt-script",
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
      var shareUrl = "https://dopabrain.com/portal/tools/saying-no-to-family-guilt-script.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "saying-no-to-family-guilt-script",
        filename: "dopabrain-saying-no-to-family-guilt-script-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#10b981",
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
