/* Freelance Client Scope-Creep Boundary Guard
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Freelance Client Scope-Creep Boundary Guard | DopaBrain",
    "metaDesc": "Did a \"quick tiny tweak\" quietly add 8 unpaid hours to your fixed-fee project? Audit 5 scope-leak triggers and copy warm, firm Change-Order scripts locally.",
    "kicker": "INDEPENDENT WORK • FREELANCE CLIENT SCOPE-CREEP BOUNDARY GUARD",
    "heroTitle": "Freelance Client Scope-Creep Boundary Guard",
    "heroLead": "Did a \"quick tiny tweak\" quietly add 8 unpaid hours to your fixed-fee project? Audit 5 scope-leak triggers and copy warm, firm Change-Order scripts locally.",
    "chip1": "5 Scope Leaks",
    "chip2": "Warm Change-Order Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR CLIENT SCOPE-CREEP TRIGGERS (1 = CLEAR, 5 = LEAKING)",
    "step1Title": "How are unpaid extras sneaking into your current client project?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The exact \"small extra\" requested right now (100% local):",
    "ctaBtn": "Generate My Polite Scope Script",
    "resultBadge": "STEP 2 • YOUR WARM CHANGE-ORDER PROTOCOL",
    "noteTitle": "Out-of-Scope Request",
    "meterLabel": "Scope & Margin Protection",
    "scriptTitle": "Warm, Professional \"Yes, And Here Is the Add-On\" Reply",
    "stepsTitle": "3 Habits That Stop Scope Creep Without Awkwardness",
    "stickyTitle": "Is underpaid over-delivery pushing you toward freelance burnout?",
    "stickySub": "Take the free 2-Min Burnout Check",
    "stickyBtn": "Burnout Test →",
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
    "title": "프리랜서 클라이언트 추가 요청(스코프 크립) 정중한 견적·일정 방어 키트 | DopaBrain",
    "metaDesc": "\"간단한 수정 하나만 더요\"가 무료 야근 8시간으로 불어나고 있나요? 5가지 스코프 누수 패턴을 점검하고 관계를 해치지 않는 추가 견적·일정 조율 문장을 만드세요.",
    "kicker": "프리랜서·외주 · 클라이언트 \"딱 하나만 추가\" 스코프 크립 방어 & 견적 안내 키트",
    "heroTitle": "프리랜서 클라이언트 추가 요청(스코프 크립) 정중한 견적·일정 방어 키트",
    "heroLead": "\"간단한 수정 하나만 더요\"가 무료 야근 8시간으로 불어나고 있나요? 5가지 스코프 누수 패턴을 점검하고 관계를 해치지 않는 추가 견적·일정 조율 문장을 만드세요.",
    "chip1": "5가지 범위 누수",
    "chip2": "추가 견적 스크립트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 외주·클라이언트 범위 누수 점검 (1 = 명확, 5 = 무료 추가 과다)",
    "step1Title": "현재 프로젝트에 계약 외 무료 작업이 스며드는 가장 큰 경로는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 지금 들어온 계약 외 추가 요청 1가지 (100% 로컬):",
    "ctaBtn": "정중한 범위·견적 안내문 보기",
    "resultBadge": "2단계 • 관계를 지키는 스코프·추가 견적 프로토콜",
    "noteTitle": "범위 외 요청 항목",
    "meterLabel": "범위·수익성 보호 지수",
    "scriptTitle": "거절하지 않고 추가 비용·일정을 안내하는 2문장",
    "stepsTitle": "어색함 없이 무료 추가 작업을 막는 3가지 습관",
    "stickyTitle": "반복되는 무료 추가 작업이 번아웃을 키우고 있는지 확인해 볼까요?",
    "stickySub": "무료 2분 번아웃 테스트 바로가기",
    "stickyBtn": "번아웃 테스트 →",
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
    "title": "自由职业甲方“顺便改一下”需求蔓延边界防护器 | DopaBrain",
    "heroTitle": "自由职业甲方需求蔓延(Scope Creep)边界防护器",
    "heroLead": "“顺便再微调一个小地方”把固定包价利润啃得所剩无几？本地识别5大无偿加活漏洞，一键生成不伤和气的“可以，方案A收费/方案B延后”回复脚本。",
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
    "metaDesc": "甲方一句“小改动很快吧”让你一口包价多干了8小时白工？本地排查5大需求蔓延漏斗，复制温和又坚定的增补报价模板。",
    "kicker": "独立工作 • 自由职业范围蔓延边界与报价保护",
    "chip1": "5大漏单风险",
    "chip2": "温和增补话术",
    "step1Badge": "第 1 步 • 评估接单范围失守程度（1 = 边界清楚，5 = 白干严重）",
    "step1Title": "无偿额外工作是怎样一步步溜进你当前项目的？",
    "step1Sub": "全部评估与甲方需求草稿仅存浏览器本地，商业隐私零上传。",
    "inputLabel": "选填：甲方刚丢来的那个“小附加要求”具体是什么（100%本地）：",
    "ctaBtn": "生成礼貌不失原则的报价/排期话术",
    "resultBadge": "第 2 步 • 你的“有温度也有边界”增补变更方案",
    "noteTitle": "本次超出原约定范围的需求",
    "meterLabel": "报价范围与利润防护度",
    "scriptTitle": "不直接说“不”的高情商 A/B 报价选择回复",
    "stepsTitle": "从此礼貌挡住免费加活还不丢老客户的3个习惯",
    "stickyTitle": "长期低价超额交付是否正把你推向自由职业倦怠？",
    "stickySub": "体验免费2分钟职业倦怠速测",
    "stickyBtn": "倦怠检查 →"
  },
  "ja": {
    "title": "フリーランス「ちょっとだけ追加」スコープ・クリープ防衛キット | DopaBrain",
    "heroTitle": "フリーランス追加要望・境界防衛＆見積ガイド",
    "heroLead": "定額案件にいつの間にか無償作業が紛れ込んでいませんか？5つの範囲漏れ要因をローカルで診断し、「はい、A（追加費用）かB（次フェーズ）で承れます」と角を立てずに返す文面を用意。",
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
    "metaDesc": "「すぐ終わる修正」の一言で無償の8時間残業が増えていませんか？5つの要件膨張パターンを点検し、関係を壊さない追加見積・納期調整文面をローカルで作成します。",
    "kicker": "フリーランス防衛 • 要件膨張（スコープ・クリープ）対策",
    "chip1": "5つの範囲漏れ",
    "chip2": "角が立たない見積文",
    "step1Badge": "STEP 1 • 要件漏れ・無償対応の度合いを評価（1 = 明確、5 = 過多）",
    "step1Title": "契約外の無償作業が現在の案件に入り込む主な経路は何ですか？",
    "step1Sub": "回答やクライアント案件メモはブラウザ内にのみ保存され、外部には送信されません。",
    "inputLabel": "任意：今まさに届いている「契約外の一言追加」内容（100% ローカル）：",
    "ctaBtn": "角を立てない追加見積スクリプトを作る",
    "resultBadge": "STEP 2 • 信頼と利益を同時に守る変更合意プロトコル",
    "noteTitle": "今回届いた範囲外の追加要望",
    "meterLabel": "業務範囲・利益防衛スコア",
    "scriptTitle": "断らずにA/B選択肢を提示するプロフェッショナル返信文",
    "stepsTitle": "気まずさなしで無償追加を防ぐ3つの実務習慣",
    "stickyTitle": "報われない過剰サービスがフリーランス燃え尽きに繋がっていませんか？",
    "stickySub": "無料の2分バーンアウトテストで確認する",
    "stickyBtn": "燃え尽き診断 →"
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
    "title": "Escudo Contra Cambios de Alcance Freelance (Scope Creep) | DopaBrain",
    "heroTitle": "Escudo de Límites Contra Cambios de Alcance con Clientes",
    "heroLead": "¿Ese «favor chiquito» terminó añadiendo horas sin cobrar a tu proyecto? Evalúa 5 fugas de alcance en local y copia respuestas amables con Opción A / Opción B.",
    "metaDesc": "¿Un «pequeño retoque rápido» sumó 8 horas gratis a tu proyecto cerrado? Audita 5 fugas de alcance y copia respuestas cálidas con presupuesto extra en local.",
    "kicker": "TRABAJO INDEPENDIENTE • LÍMITES CONTRA SCOPE CREEP",
    "chip1": "5 Fugas de Alcance",
    "chip2": "Guion Amable Extra",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • AUDITA TUS FUGAS DE ALCANCE ACTUALES (1 = CLARO, 5 = FILTRÁNDOSE)",
    "step1Title": "¿Cómo se están colando extras sin cobrar en tu proyecto actual?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: El «pequeño extra» exacto que te acaban de pedir (100 % local):",
    "ctaBtn": "Generar mi Respuesta Amable de Alcance",
    "resultBadge": "PASO 2 • TU PROTOCOLO AMABLE DE ORDEN DE CAMBIO",
    "noteTitle": "Pedido Fuera de Alcance",
    "meterLabel": "Protección de Alcance y Margen",
    "scriptTitle": "Respuesta Cálida y Profesional «Sí, Y Aquí Tienes Las Opciones»",
    "stepsTitle": "3 Hábitos Que Frenan el Scope Creep Sin Incomodidad",
    "stickyTitle": "¿Dar extras mal pagados te está llevando al agotamiento freelance?",
    "stickySub": "Haz gratis el Test de Burnout en 2 Minutos",
    "stickyBtn": "Test Burnout →"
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
    "title": "Escudo Contra Aumento de Escopo Freelance (Scope Creep) | DopaBrain",
    "heroTitle": "Escudo de Limites Contra Mudança de Escopo com Clientes",
    "heroLead": "Aquele «favorzinho rápido» já virou horas grátis num projeto de valor fechado? Audite 5 vazamentos localmente e copie respostas elegantes para precificar adicionais.",
    "metaDesc": "Um «ajustezinho rápido» adicionou 8 horas sem pagamento ao projeto fechado? Audite 5 vazamentos de escopo e copie respostas gentis com Opção A / B localmente.",
    "kicker": "TRABALHO INDEPENDENTE • ESCUDO DE ESCOPO",
    "chip1": "5 Vazamentos de Escopo",
    "chip2": "Script Adicional Gentil",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SEUS VAZAMENTOS DE ESCOPO (1 = CLARO, 5 = VAZANDO)",
    "step1Title": "Como pedidos extras não pagos estão entrando no seu projeto atual?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: O «pequeno extra» exato que o cliente acabou de pedir (100 % local):",
    "ctaBtn": "Gerar Minha Resposta Elegante de Escopo",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO GENTIL DE ADITIVO DE ESCOPO",
    "noteTitle": "Pedido Fora do Escopo Combinado",
    "meterLabel": "Proteção de Escopo e Margem",
    "scriptTitle": "Resposta Gentil e Profissional «Sim, E Temos Duas Opções»",
    "stepsTitle": "3 Hábitos Que Barraram Scope Creep Sem Constrangimento",
    "stickyTitle": "Entregar extras sem receber está empurrando você para o burnout?",
    "stickySub": "Faça grátis o Teste de Burnout em 2 Minutos",
    "stickyBtn": "Teste Burnout →"
  },
  "de": {
    "title": "Freelancer Scope-Creep-Schutz & höfliche Nachberechnung | DopaBrain",
    "heroTitle": "Freelancer Scope-Creep-Grenze & Änderungs-Skript",
    "heroLead": "Unbezahlte Zusatzwünsche fressen deine Festpreis-Marge auf? Analysiere 5 typische Umfang-Lecks lokal und antworte wertschätzend mit klarer Option A / Option B.",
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
    "metaDesc": "Hat ein „ganz kleiner Wunsch noch“ still 8 unbezahlte Stunden ans Festpreis-Projekt gehängt? Prüfe 5 Scope-Lecks lokal & kopiere Change-Order-Texte.",
    "kicker": "FREELANCE-SCHUTZ • SCOPE-CREEP-ABWEHR",
    "chip1": "5 Umfang-Lecks",
    "chip2": "Change-Order-Text",
    "step1Badge": "SCHRITT 1 • SCOPE-VERWÄSSERUNG PRÜFEN (1 = KLAR, 5 = AUSGELAUFEN)",
    "step1Title": "Wie schleichen sich unbezahlte Extras gerade in dein Projekt?",
    "step1Sub": "Alle Projektnotizen bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Der konkrete „kleine Zusatzwunsch“, der gerade kam (100 % lokal):",
    "ctaBtn": "Mein höfliches Scope-Skript bauen",
    "resultBadge": "SCHRITT 2 • DEIN WERTSCHÄTZENDES CHANGE-ORDER-PROTOKOLL",
    "noteTitle": "Angefragte Leistung außerhalb des Scopes",
    "meterLabel": "Umfang- & Margenschutz",
    "scriptTitle": "Professionelle „Ja, gerne — Option A oder B“-Antwort",
    "stepsTitle": "3 Gewohnheiten gegen Scope Creep ohne unangenehme Reibung",
    "stickyTitle": "Treibt unbezahlte Mehrarbeit dich in den Freelancer-Burnout?",
    "stickySub": "Kostenlosen 2-Min-Burnout-Check machen",
    "stickyBtn": "Burnout-Test →"
  },
  "fr": {
    "title": "Freelance : Garder ses Limites face au Scope Creep | DopaBrain",
    "heroTitle": "Bouclier Scope Creep & Devis Complémentaire Freelance",
    "heroLead": "Les « juste un petit truc en plus » rongent votre marge forfaitaire ? Repérez 5 failles de cadrage en local et répondez avec élégance sans travailler gratuitement.",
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
    "metaDesc": "Une « petite retouche rapide » vous a coûté 8h gratuites sur un forfait ? Auditez 5 fuites de périmètre en local et copiez des réponses A/B professionnelles.",
    "kicker": "INDÉPENDANTS • PROTECTION PÉRIMÈTRE CLIENT",
    "chip1": "5 fuites de périmètre",
    "chip2": "Script Avenant doux",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES DÉBORDEMENTS (1 = CADRÉ, 5 = DÉBORDÉ)",
    "step1Title": "Comment les extras non facturés s’infiltrent-ils dans votre mission ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Le « petit ajout » hors forfait demandé en ce moment (100 % local) :",
    "ctaBtn": "Générer ma réponse cadrée",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE D’AVENANT CONSTRUCTIF",
    "noteTitle": "Demande hors périmètre repérée",
    "meterLabel": "Protection marge & périmètre",
    "scriptTitle": "Réponse chaleureuse « Oui, avec Option A / Option B »",
    "stepsTitle": "3 réflexes pro pour stopper la dérive sans gêne relationnelle",
    "stickyTitle": "La sur-livraison non payée vous rapproche-t-elle du burn-out ?",
    "stickySub": "Faire le test gratuit Burn-out en 2 min",
    "stickyBtn": "Test Burn-out →"
  },
  "ru": {
    "title": "Защита фрилансера от бесплатных доработок | DopaBrain",
    "heroTitle": "Защита фрилансера от бесплатных доработок",
    "heroLead": "Переведите «маленькие правки» в вежливое допсоглашение с вариантами А/Б локально.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "फ्रीलांस क्लाइंट स्कोप-क्रीप बाउंड्री गार्ड | DopaBrain",
    "heroTitle": "फ्रीलांस क्लाइंट स्कोप-क्रीप बाउंड्री गार्ड",
    "heroLead": "बिना भुगतान के \"छोटे बदलाव\" को विनम्र A/B ऐड-ऑन कोट स्क्रिप्ट में बदलें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pelindung Scope Creep Klien Freelance | DopaBrain",
    "heroTitle": "Pelindung Scope Creep Klien Freelance",
    "heroLead": "Ubah revisi gratis diam-diam menjadi opsi tambahan biaya A/B yang sopan dan jelas.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Freelance Kapsam Kayması (Scope Creep) Kalkanı | DopaBrain",
    "heroTitle": "Freelance Kapsam Kayması (Scope Creep) Kalkanı",
    "heroLead": "Ücretsiz “ufak dokunuş” isteklerini kibar A/B ek teklif seçeneğine dönüştürün.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "unpriced_quick_favor",
    "en": "\"Quick Favor\" Reflex — Absorbing 2-hour tweaks for free because quoting feels awkward",
    "ko": "\"잠깐이면 되니까\" 반사 — 견적 말하기 어색해서 2시간짜리 수정을 그냥 해 줌",
    "zh": "“顺手之劳”心软反射——嫌谈钱尴尬，顺手替客户免费多干两小时活",
    "ja": "「ちょっとの手間だし」反射——見積もりを出すのが気まずく2時間作業を無償で呑む",
    "de": "„Kleiner Gefallen“-Reflex: 2-Std.-Änderungen gratis machen, weil Nachfordern unangenehm wirkt",
    "fr": "Réflexe « petit service » : absorber 2h gratuites par gêne de chiffrer",
    "es": "Reflejo de «favor rápido» — Regalar cambios de 2 horas por vergüenza a cotizarlos",
    "pt": "Reflexo do «favor rápido» — Absorver ajustes de 2 horas de graça por vergonha de cobrar"
  },
  {
    "id": "unlimited_revision_fog",
    "en": "Vague Revision Cap — No written line separating Round 2 polish from brand-new direction",
    "ko": "수정 횟수 모호 — 단순 보완과 전면 방향 변경의 경계가 문서에 없음",
    "zh": "改稿次数边界模糊——合同里没写清“微调润色”和“全盘推翻重做”的界线",
    "ja": "修正範囲の曖昧さ——軽微な調整と方向性変更の線引きが書面にない",
    "de": "Unklares Korrekturlimit: keine Grenze zwischen Feinschliff und Komplett-Neustart",
    "fr": "Flou sur les retouches : aucune ligne écrite entre finition et refonte totale",
    "es": "Límite difuso de revisiones — Sin línea escrita entre pulir Ronda 2 y cambiar todo el rumbo",
    "pt": "Revisões mal definidas — Sem regra clara diferenciando polimento de uma direção totalmente nova"
  },
  {
    "id": "verbal_call_additions",
    "en": "Unlogged Call Requests — Agreeing verbally on Zoom without recapping scope impact in email",
    "ko": "통화 중 구두 수락 — 미팅에서 즉석 요청을 받고 메일로 범위 변경을 기록하지 않음",
    "zh": "口头会议满口答应——视频会里顺口答应新需求，事后没发书面变更确认邮件",
    "ja": "通話中の口頭承諾——MTGで即座に引き受けた追加分をメールで合意記録していない",
    "de": "Mündliche Call-Zusagen ohne kurze schriftliche Scope-Bestätigung per Mail",
    "fr": "Accords oraux en visio sans récapitulatif écrit d’impact sur le périmètre",
    "es": "Pedidos verbales en llamada — Aceptar en videollamada sin resumir impacto en correo",
    "pt": "Pedidos soltos em call — Concordar na reunião sem mandar resumo por e-mail depois"
  },
  {
    "id": "fear_of_losing_client",
    "en": "Client-Loss Anxiety — Over-giving out of fear they will not rehire you if you price add-ons",
    "ko": "재계약 불안 — 추가 비용을 말하면 다음 프로젝트가 끊길까 봐 과잉 헌신함",
    "zh": "丢单恐惧——怕提加钱就会得罪甲方、以后不再找自己续单而一味让步",
    "ja": "失注への恐れ——追加費用を伝えると次回の発注が途切れると思い過剰奉仕する",
    "de": "Verlustangst: Zusatzkosten nicht nennen aus Sorge vor ausbleibenden Folgeaufträgen",
    "fr": "Peur de perdre le client : sur-donner de crainte de ne pas être réembauché",
    "es": "Miedo a perder al cliente — Regalar de más pensando que no volverá si cobras extras",
    "pt": "Medo de perder o cliente — Entregar além do combinado achando que cobrar extra afasta recontratação"
  },
  {
    "id": "deadline_compression",
    "en": "Unchanged Deadline — Accepting extra deliverables without pushing the delivery date",
    "ko": "마감일 고정 — 분량은 늘었는데 납기일을 그대로 두어 야근으로 메움",
    "zh": "总量增加却没延后交期——活变多了死扛原定周五交货，只能熬夜填坑",
    "ja": "納期据え置き——作業量は増えたのに納品日を延ばさず夜作業で穴埋めしている",
    "de": "Starre Deadline: mehr Lieferumfang akzeptieren, ohne das Enddatum mitzuschieben",
    "fr": "Délai figé : accepter plus de livrables sans repousser la date de rendu",
    "es": "Fecha intacta pese a más trabajo — Sumar entregables sin mover el plazo de entrega",
    "pt": "Prazo congelado com mais entrega — Aceitar demanda nova sem estender a data final"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Active Scope Creep — Switch to \"Happy to Add That + Option A / Option B\"",
      "D": "Good clients respect clear business boundaries; framing extras as an enthusiastic paid add-on (\"Yes, and...\") protects both trust and your hourly margin.",
      "S": "\"Love this idea! Since these extra sections sit outside our Phase 1 agreement, we can either (A) add them as a quick Phase 1B add-on (+$X / +2 days) or (B) ship Phase 1 on schedule Friday and queue these for Phase 2—which do you prefer?\"",
      "L": [
        "Always answer scope additions with warmth first (\"Great idea!\"), then offer Option A (paid add-on) vs Option B (Phase 2).",
        "Send a 3-bullet email recap after every call listing agreed deliverables and revision rounds.",
        "Include an explicit \"Additional revisions/features billed at $X/hr\" line in every future proposal."
      ]
    },
    "ko": {
      "T": "스코프 누수 진행 중 — \"기꺼이 가능합니다 + A안/B안 선택\" 화법으로 전환하세요",
      "D": "좋은 클라이언트는 명확한 범위 안내를 신뢰합니다. 거절 대신 \"기꺼이 추가 가능합니다 + 일정/비용 옵션\"으로 안내하면 관계와 수익성을 모두 지킵니다.",
      "S": "\"좋은 아이디어입니다! 요청 주신 항목은 1차 계약 범위 외 신규 분량이라, (A) 추가 옵션(+X원 / +2일)으로 바로 포함하거나 (B) 기존 일정대로 1차 납품 후 2차로 진행하는 방법 중 편하신 쪽을 선택해 주시겠어요?\"",
      "L": [
        "추가 요청에는 먼저 긍정(\"좋은 방향입니다!\") 후 A안(추가 견적+일정)과 B안(2차 이월) 중 선택권을 드리세요.",
        "모든 미팅 직후 합의된 납품 항목과 수정 횟수를 3줄 메일로 기록하세요.",
        "다음 견적서부터 \"범위 외 추가 항목은 시간/건당 별도 협의\" 문구를 기본 삽입하세요."
      ]
    },
    "zh": {
      "T": "需求蔓延警报——立刻切换“非常乐意加 + 方案A / 方案B”",
      "D": "真正的好甲方其实尊重清楚的商业规则；用“太棒的主意，我们可以…”的协作口吻列出增补报价，既护住信任又保住时薪利润。",
      "S": "“很赞的想法！由于新增模块不在我们一期约定范围里，我们可以：(A) 作为一期增补包同步加上（+¥X / 顺延2天），或者 (B) 周五按期交付一期，把这块排入二期清单——您看哪种更方便？”",
      "L": [
        "每次遇到超范围需求先真诚肯定点子好，再抛出“方案A立刻付费加 / 方案B排下期”选择题",
        "每次电话或视频会结束发3行纪要邮件，写明确认交付物与剩余修改轮次",
        "在今后每一份报价单写明“超出轮次的额外修改/新增功能按 ¥X/小时或单独报价”"
      ]
    },
    "ja": {
      "T": "範囲膨張が進行中——「喜んで対応します＋A案/B案」へ即切替",
      "D": "優良なクライアントほど明確なビジネス線引きを信頼します。「良いですね！ただ第1期契約外なのでA案（追加）かB案（次回）か選べます」と返すことで信頼と単価を両立できます。",
      "S": "「素晴らしいアイデアですね！ただこちらは第1期のお見積範囲外となるため、(A) 第1期の追加オプション（+○円 / +2日）として組み込むか、(B) 金曜日に現行範囲を納品後、第2期として進めるか、どちらがよろしいでしょうか？」",
      "L": [
        "追加依頼はまず「良い案ですね」と肯定してから、A案（有償追加）とB案（次回送り）の2択を返す",
        "通話・MTG後は必ず3行メールで合意範囲と残りの修正回数を記録して送る",
        "今後の見積書すべてに「想定外の追加修正・機能追加の単価」を1行明記する"
      ]
    },
    "de": {
      "T": "Akuter Scope Creep — Sofort auf „Sehr gern + Option A / Option B“ wechseln",
      "D": "Gute Kunden respektieren klare Spielregeln. Zusatzwünsche warm als bezahltes Add-on („Ja, und…“) anzubieten schützt Vertrauen und Stundensatz.",
      "S": "„Super Idee! Da dies über unseren Phase-1-Vertrag hinausgeht, können wir entweder (A) es als Phase-1B-Add-on (+X € / +2 Tage) direkt ergänzen oder (B) Phase 1 wie geplant Freitag liefern und dies in Phase 2 packen — was passt dir besser?“",
      "L": [
        "Zusatzwünsche zuerst freundlich begrüßen, dann Option A (Add-on) vs. Option B (Phase 2) anbieten",
        "Nach jedem Call 3-Bullet-Recap per Mail zu Lieferumfang und Korrekturrunden senden",
        "In jedes künftige Angebot explizite Stundensätze für Zusatzrunden aufnehmen"
      ]
    },
    "fr": {
      "T": "Dérive active du périmètre — Passez au « Avec plaisir + Option A / B »",
      "D": "Les bons clients respectent des règles commerciales nettes. Proposer les extras en option payante (« Oui, et… ») protège autant la relation que votre taux horaire.",
      "S": "« Excellente idée ! Comme ces éléments dépassent notre cadre Phase 1, nous pouvons soit (A) les ajouter en option Phase 1B (+X € / +2 j), soit (B) livrer la Phase 1 vendredi comme prévu et planifier cela en Phase 2 — que préférez-vous ? »",
      "L": [
        "Accueillir chaque extra avec bienveillance puis offrir le choix Option A (avenant) ou B (Phase 2)",
        "Envoyer un récapitulatif mail en 3 points après chaque appel (livrables et tours de retouches)",
        "Inclure une ligne tarifaire claire pour tout ajout ou tour supplémentaire dans chaque futur devis"
      ]
    },
    "es": {
      "T": "Scope creep activo — Cambia a «¡Encantado de sumarlo! + Opción A / Opción B»",
      "D": "Los buenos clientes respetan límites comerciales claros; presentar extras como mejora opcional («Sí, y…») protege la relación y tu tarifa por hora.",
      "S": "«¡Qué buena idea! Como estos puntos quedan fuera del acuerdo Fase 1, podemos (A) sumarlos como complemento rápido (+$X / +2 días) o (B) entregar Fase 1 el viernes y pasarlos a Fase 2 — ¿cuál prefieres?»",
      "L": [
        "Responde siempre primero con calidez («¡Buena idea!»), y ofrece Opción A (extra de pago) vs. Opción B (Fase 2).",
        "Manda resumen en 3 puntos por correo tras cada llamada listando entregables y rondas.",
        "Incluye siempre la línea «Cambios o módulos adicionales se cotizan a $X/h» en futuras propuestas."
      ]
    },
    "pt": {
      "T": "Vazamento ativo — Adote «Adoraria incluir + Opção A / Opção B»",
      "D": "Bons clientes respeitam limites comerciais claros; enquadrar pedidos extras como adicional positivo («Sim, e…») protege tanto a confiança quanto seu valor por hora.",
      "S": "«Adorei a ideia! Como esses itens ficam fora do combinado da Fase 1, podemos (A) adicionar agora como complemento (+R$ X / +2 dias) ou (B) entregar a Fase 1 sexta-feira e abrir a Fase 2 com isso — qual prefere?»",
      "L": [
        "Responda sempre primeiro com simpatia («Ótima ideia!»), depois apresente Opção A (aditivo pago) vs Opção B (Fase 2).",
        "Envie um resumo de 3 tópicos por e-mail após toda call confirmando escopo e rodadas.",
        "Coloque linha clara de «Revisões/itens adicionais cobrados à parte a R$ X/h» em toda proposta."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Occasional Drift — Add a 2-Option Add-On Template to Your Replies",
      "D": "A brief Phase 1 vs Phase 2 recap catches 80% of accidental client requests kindly.",
      "S": "\"Happy to include this as a small Phase 2 add-on once we wrap Friday’s milestone!\"",
      "L": [
        "Log every out-of-scope ask in a visible \"Phase 2 Parking Lot\" list.",
        "Tie any extra deliverable to a proportional timeline shift.",
        "Review revision count before starting Round 3."
      ]
    },
    "ko": {
      "T": "간헐적 범위 확대 — A안/B안 선택 템플릿만 답장에 기본 장착하세요",
      "D": "1차 완료 후 2차 추가 안내 한 줄만으로도 의도치 않은 추가 요청의 80%가 깔끔히 정리됩니다.",
      "S": "\"금요일 1차 마감 완료 후 2차 추가 옵션으로 깔끔하게 진행해 드리겠습니다!\"",
      "L": [
        "범위 외 아이디어는 \"2차 후보 목록\"에 모아 시각화하세요.",
        "작업량이 늘면 마감일도 반드시 비례 조정하세요.",
        "2차 수정 완료 시점에 잔여 수정 횟수를 부드럽게 공유하세요."
      ]
    },
    "zh": {
      "T": "偶有偏离——回复里常备一个“二期愿望池”模板就能挡住八成白工",
      "D": "用好“一期按原约交付、二期单独排期报价”话术，温和又体面地化解大部分顺便请求。",
      "S": "“很乐意周五大节点交付后，把这项放进二期增补清单里推进！”",
      "L": [
        "建立一张共享或私留的“二期优化停靠清单”记录所有超范围好主意",
        "只要增加新交付物，同步对应顺延交付工作日",
        "进入第3轮修改前主动和甲方对齐一次剩余额度"
      ]
    },
    "ja": {
      "T": "軽度のズレ——「第2期リスト」返信テンプレで8割を優しく防げる",
      "D": "第1期と第2期を分けて提案する一言を用意するだけで、悪気のない追加依頼の大部分を心地よく整理できます。",
      "S": "「金曜日のマイルストーン完了後、第2期の追加オプションとしてぜひ進めましょう！」",
      "L": [
        "範囲外の要望を可視化する「第2期パーキングリスト」へ都度メモする",
        "成果物が増えるときは必ず比例した納期スライドとセットで案内する",
        "3回目以降の修正に入る前に見積範囲を再確認する習慣をつける"
      ]
    },
    "de": {
      "T": "Gelegentliche Abweichung — Eine 2-Optionen-Vorlage fängt 80 % freundlich ab",
      "D": "Eine kurze Unterscheidung zwischen Phase 1 und Phase 2 klärt die meisten gut gemeinten Kundenideen mühelos.",
      "S": "„Sehr gern nehmen wir das als kleines Phase-2-Paket gleich nach dem Meilenstein am Freitag auf!“",
      "L": [
        "Alle Extra-Ideen sichtbar in einem „Phase-2-Parkplatz“ sammeln",
        "Jedes zusätzliche Ergebnis konsequent an eine passende Terminverlängerung knüpfen",
        "Vor Runde 3 kurz den vereinbarten Korrekturrahmen bestätigen"
      ]
    },
    "fr": {
      "T": "Légère dérive — Un modèle en 2 options filtre aimablement 80 % des extras",
      "D": "Distinguer simplement Phase 1 et Phase 2 règle avec tact la plupart des demandes spontanées.",
      "S": "« Avec plaisir pour l’intégrer en petit lot Phase 2 juste après la livraison de vendredi ! »",
      "L": [
        "Noter chaque demande hors devis dans une liste visible « Parking Phase 2 »",
        "Lier tout livrable supplémentaire à un décalage calendaire proportionnel",
        "Rappeler le cadre avant d’entamer un 3e tour de retouches"
      ]
    },
    "es": {
      "T": "Deriva ocasional — Usa plantilla de 2 opciones en tus respuestas",
      "D": "Un breve resumen Fase 1 vs. Fase 2 frena el 80 % de los extras accidentales con amabilidad.",
      "S": "«¡Con gusto lo incluimos como pequeño extra de Fase 2 apenas cerremos el hito del viernes!»",
      "L": [
        "Anota todo pedido fuera de alcance en una lista visible de «Fase 2».",
        "Vincula siempre cada entregable extra a un ajuste proporcional de fecha.",
        "Revisa el número de ronda antes de abrir una tercera revisión."
      ]
    },
    "pt": {
      "T": "Desvio pontual — Use um modelo pronto de 2 opções nas respostas",
      "D": "Um resumo curto de Fase 1 vs. Fase 2 resolve 80 % dos pedidos acidentais com cordialidade.",
      "S": "«Com prazer incluímos isso como aditivo da Fase 2 assim que fecharmos a entrega de sexta!»",
      "L": [
        "Registre qualquer pedido fora do combinado numa lista visível de «Fase 2».",
        "Amarre sempre cada entrega nova a um ajuste proporcional de prazo.",
        "Confira quantas rodadas já foram antes de abrir a 3ª revisão."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Clean Scope Governance — Sustainable Independent Margin",
      "D": "Clear proposals and calm change-order options keep clients happy and evenings free.",
      "S": "\"Clear scope makes great client partnerships last.\"",
      "L": [
        "Reuse your winning scope-summary header on every quote.",
        "Keep a standing Phase 2 upsell menu.",
        "Protect buffer days between client sprints."
      ]
    },
    "ko": {
      "T": "명확한 범위 관리 — 지속 가능한 프리랜서 수익 구조",
      "D": "명확한 견적 기준과 차분한 옵션 제시로 신뢰와 저녁 시간을 모두 지키고 있습니다.",
      "S": "\"명확한 범위 합의가 오래가는 파트너십을 만든다.\"",
      "L": [
        "검증된 범위 요약 헤더를 모든 견적서에 재사용하세요.",
        "2차 고도화 업셀 메뉴를 상시 준비해 두세요.",
        "프로젝트 사이에 최소 1~2일 버퍼를 확보하세요."
      ]
    },
    "zh": {
      "T": "成熟清晰的商业边界——可持续、高利润的独立工作状态",
      "D": "清楚的初期报价与坦然的变更选项让合作方更信任你的专业度，也保住了你的夜晚自由。",
      "S": "“清楚的范围约定，才是最长久客户关系的基石。”",
      "L": [
        "继续把你行之有效的“交付范围边界栏”放进每份新提案",
        "常备一张“二期增值服务菜单”变被动加活为主动创收",
        "在客户冲刺项目之间留出保护性的缓冲间隙日"
      ]
    },
    "ja": {
      "T": "健全なビジネス境界——持続可能な独立ワーク体制",
      "D": "明確な提案と落ち着いた変更交渉により、クライアントからの信頼と自分のプライベートの両方をしっかり守れています。",
      "S": "「明確なスコープ管理こそが、長く続く良いパートナーシップを生む。」",
      "L": [
        "成果を出している見積書のスコープ明記フォーマットを使い続ける",
        "第2期向けアップセルメニューを常に用意しておく",
        "案件と案件の間に余裕のバッファ日を必ず確保する"
      ]
    },
    "de": {
      "T": "Saubere Scope-Governance — nachhaltige Solo-Marge gesichert",
      "D": "Klare Angebote und ruhige Änderungsoptionen halten Kunden zufrieden und deine Feierabende frei.",
      "S": "„Klare Grenzen machen langfristige Kundenbeziehungen erst richtig stark.“",
      "L": [
        "Deinen bewährten Scope-Header weiter in jedem Angebot einsetzen",
        "Eine kleine Phase-2-Erweiterungsliste griffbereit halten",
        "Zwischen Kundensprints bewusste Puffertage blocken"
      ]
    },
    "fr": {
      "T": "Gouvernance saine du périmètre — marge indépendante protégée",
      "D": "Des devis limpides et des options d’avenant posées assurent la satisfaction client tout en préservant vos soirées.",
      "S": "« Un périmètre clair rend les partenariats clients durables et sereins. »",
      "L": [
        "Réutiliser votre en-tête de périmètre clair sur chaque devis",
        "Conserver un mini-menu d’options Phase 2 prêt à proposer",
        "Préserver des jours tampons entre deux sprints clients"
      ]
    },
    "es": {
      "T": "Gestión limpia de alcance — Margen independiente sostenible",
      "D": "Propuestas claras y opciones serenas mantienen contentos a clientes y tus tardes libres.",
      "S": "«El alcance claro hace durar las buenas relaciones con clientes.»",
      "L": [
        "Reutiliza tu encabezado claro de alcance en cada presupuesto.",
        "Ten un menú listo de extras para Fase 2.",
        "Protege días colchón entre proyectos."
      ]
    },
    "pt": {
      "T": "Gestão limpa de escopo — Margem autônoma sustentável",
      "D": "Propostas claras e opções serenas mantêm clientes satisfeitos e suas noites livres.",
      "S": "«Escopo claro faz boas parcerias com clientes durarem muito mais.»",
      "L": [
        "Reaproveite seu cabeçalho claro de escopo em todo orçamento.",
        "Mantenha um menu pronto de melhorias para Fase 2.",
        "Proteja dias de respiro entre projetos."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_scope_creep_v1";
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
      window.gtag('event', "scope_creep_guard_complete", {
        tool_slug: "freelance-client-scope-creep-guard",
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
      var shareUrl = "https://dopabrain.com/portal/tools/freelance-client-scope-creep-guard.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "freelance-client-scope-creep-guard",
        filename: "dopabrain-freelance-client-scope-creep-guard-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#10b981",
        accent2: "#06b6d4"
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
