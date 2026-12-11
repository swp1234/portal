/* Crowded Grocery Store & Mall Sensory Calm Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Crowded Grocery Store & Mall Sensory Calm Kit | DopaBrain",
    "metaDesc": "Fluorescent aisle glare, loud store radio, 40 cereal choices, and narrow checkout lines making you feel dizzy or irritable in minutes? Pack a low-friction sensory shopping plan locally.",
    "kicker": "HSP & SENSORY CALM • CROWDED SUPERMARKET & MALL SENSORY OVERLOAD KIT",
    "heroTitle": "Crowded Grocery Store & Mall Sensory Calm Kit",
    "heroLead": "Fluorescent aisle glare, loud store radio, 40 cereal choices, and narrow checkout lines making you feel dizzy or irritable in minutes? Pack a low-friction sensory shopping plan locally.",
    "chip1": "5 Aisle Triggers",
    "chip2": "15-Min Loop Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • MAP YOUR STORE SENSORY TRIGGERS (1 = FINE, 5 = OVERWHELMING)",
    "step1Title": "What drains your nervous system fastest inside supermarkets or malls?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 3 must-buy essentials for this trip so I can exit fast (100% local):",
    "ctaBtn": "Build My Sensory-Safe Shopping Plan",
    "resultBadge": "STEP 2 • YOUR LOW-SENSORY STORE PROTOCOL",
    "noteTitle": "My Fast-Exit Essentials",
    "meterLabel": "Sensory Shopping Buffer",
    "scriptTitle": "Permission Statement Inside Busy Aisles",
    "stepsTitle": "3 Simple Buffers That Cut Store Exhaustion by 70%",
    "stickyTitle": "Curious how strongly bright lights, noise, and crowds affect your baseline?",
    "stickySub": "Take the free 2-Min HSP Sensitivity Check",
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
    "title": "붐비는 대형마트·쇼핑몰 감각 과부하 진정 & 15분 빠른 장보기 키트 | DopaBrain",
    "metaDesc": "눈부신 형광등·시끄러운 매장 방송·수십 가지 선택지·좁은 계산대 줄 때문에 마트만 가면 금세 어지럽고 지치시나요? 15분 만에 편안하게 마치는 감각 보호 장보기 키트를 세팅하세요.",
    "kicker": "HSP 감각 보호 · 붐비는 마트·쇼핑몰 감각 과부하 진정 & 15분 장보기 키트",
    "heroTitle": "붐비는 대형마트·쇼핑몰 감각 과부하 진정 & 15분 빠른 장보기 키트",
    "heroLead": "눈부신 형광등·시끄러운 매장 방송·수십 가지 선택지·좁은 계산대 줄 때문에 마트만 가면 금세 어지럽고 지치시나요? 15분 만에 편안하게 마치는 감각 보호 장보기 키트를 세팅하세요.",
    "chip1": "5가지 매장 자극",
    "chip2": "15분 동선 플랜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 마트·쇼핑몰 감각 자극 점검 (1 = 무난, 5 = 매우 버거움)",
    "step1Title": "대형마트나 쇼핑몰에서 신경계를 가장 빠르게 지치게 만드는 요소는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 장보기에서 꼭 사야 할 핵심 3가지 (빠른 퇴장용, 100% 로컬):",
    "ctaBtn": "내 감각 보호 장보기 플랜 보기",
    "resultBadge": "2단계 • 과자극 없는 편안한 장보기 프로토콜",
    "noteTitle": "빠른 퇴장 핵심 품목",
    "meterLabel": "감각 보호 여유 지수",
    "scriptTitle": "복잡한 매장에서 스스로에게 주는 허락 문장",
    "stepsTitle": "장보기 피로를 70% 줄여 주는 3가지 감각 버퍼",
    "stickyTitle": "빛·소음·인파에 대한 나의 감각 민감도(HSP)를 확인해 볼까요?",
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
    "title": "大型超市与商场嘈杂灯光感官过载稳心包 | DopaBrain",
    "heroTitle": "拥挤超市与商场感官过载稳心包",
    "heroLead": "进超市没五分钟就被冷白吊灯、杂音和满墙货架压得头晕烦躁？在本地排查5大卖场过载源，搭起「降噪耳机 + 3区快买清单 + 免浏览退场」省心计划。",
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
    "metaDesc": "刺眼冷白荧光灯、商场大喇叭广播、40种麦片挑花眼和逼仄结账队让你几分钟就头昏烦躁？在本地制订一份低刺激15分钟快进快出采购方案。",
    "kicker": "高敏感与感官保护 • 超市与商场过载缓释包",
    "chip1": "5大卖场刺点",
    "chip2": "15分钟极简动线",
    "step1Badge": "第 1 步 • 定位超市或商场里最消耗你的感官来源（1 = 还好，5 = 瞬间压垮）",
    "step1Title": "在超市或商场里，什么最快把你的神经精力抽干？",
    "step1Sub": "所有选项和快买清单只存当前浏览器本地，绝无泄露。",
    "inputLabel": "选填：这次必须买完就撤的3样刚需品清单（100%本地）：",
    "ctaBtn": "生成我的低感官安全购物方案",
    "resultBadge": "第 2 步 • 你的低刺激卖场极速采购协议",
    "noteTitle": "我的极速撤退刚需清单",
    "meterLabel": "卖场感官缓冲盾",
    "scriptTitle": "在喧闹货架间送给自己的准许心声",
    "stepsTitle": "把逛超市疲惫感直接砍掉70%的3个简单防护",
    "stickyTitle": "想知道强光、噪杂声音与人潮对你日常耗能有多深吗？",
    "stickySub": "体验免费的2分钟高敏感（HSP）自测",
    "stickyBtn": "HSP测评 →"
  },
  "ja": {
    "title": "スーパー・ショッピングモールの感覚過負荷リセットキット | DopaBrain",
    "heroTitle": "混雑スーパー・モールの感覚過負荷対策キット",
    "heroLead": "店舗に入った数分後から強い照明やBGM・選ぶ疲れでクラッとしませんか？5つの店内刺激をローカル点検し、イヤホン＋ゾーン順リストの15分サッと買いプランを用意。",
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
    "metaDesc": "ギラギラの蛍光灯・館内放送・40種類の商品棚・狭いレジ待ちですぐクラクラやイライラが来ませんか？15分でサッと抜ける低刺激ショッピング計画をローカル作成。",
    "kicker": "HSP・感覚ケア • 混雑スーパー＆モール過負荷対策",
    "chip1": "5つの店内刺激",
    "chip2": "15分ルート計画",
    "step1Badge": "STEP 1 • 店内で神経を削る感覚トリガーを確認（1 = 平気、5 = 圧倒される）",
    "step1Title": "スーパーや商業施設の中で、何が一番早くエネルギーを奪いますか？",
    "step1Sub": "回答や買い物メモはお使いのブラウザ内のみで処理されます。",
    "inputLabel": "任意：これだけ買って即退店する今日の必須品3つ（100%ローカル）：",
    "ctaBtn": "感覚に優しい時短買い物プランを作る",
    "resultBadge": "STEP 2 • 低刺激ショッピング・プロトコル",
    "noteTitle": "即退店のための必須アイテム",
    "meterLabel": "感覚保護バッファ",
    "scriptTitle": "混雑した売り場の中で自分にかける許可フレーズ",
    "stepsTitle": "買い物の疲労感を7割減らす3つのシンプル工夫",
    "stickyTitle": "強い光・音・人混みが日頃どれくらい体力に影響しているか測ってみませんか？",
    "stickySub": "無料の2分HSP繊細さ診断を受ける",
    "stickyBtn": "HSP診断 →"
  },
  "es": {
    "title": "Kit Sensorial para Supermercados y Centros Comerciales Llenos | DopaBrain",
    "metaDesc": "¿Luces fluorescentes, radio alta, 40 opciones por pasillo y colas estrechas te marean en minutos? Prepara un recorrido sensorial corto y sereno en tu navegador.",
    "kicker": "CALMA HSP Y SENSORIAL • SUPERMERCADO Y CENTRO COMERCIAL",
    "heroTitle": "Kit Sensorial para Supermercados y Tiendas Concurridas",
    "heroLead": "¿Fluorescentes intensos, música alta, 40 marcas por estante y filas apretadas te agotan en minutos? Diseña un circuito rápido por zonas con protección sensorial.",
    "chip1": "5 Detonantes de pasillo",
    "chip2": "Circuito de 15 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MAPEA TUS DETONANTES EN TIENDAS (1 = BIEN, 5 = ABRUMADOR)",
    "step1Title": "¿Qué agota más rápido tus sentidos dentro del súper o centro comercial?",
    "step1Sub": "Tus respuestas son 100% locales en tu navegador.",
    "inputLabel": "Opcional: Mis 3 básicos imprescindibles hoy para entrar y salir rápido (100% local):",
    "ctaBtn": "Generar mi plan de compra baja en estímulos",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE COMPRA SENSORIALMENTE SEGURA",
    "noteTitle": "Mis básicos para salida rápida",
    "meterLabel": "Protección sensorial de compra",
    "scriptTitle": "Frase de permiso en pasillos concurridos",
    "stepsTitle": "3 apoyos simples que reducen el agotamiento al comprar un 70%",
    "stickyTitle": "¿Te interesa ver cuánto influyen luces fuertes, ruido y multitudes en tu base?",
    "stickySub": "Haz el Test gratuito de Alta Sensibilidad HSP (2 min)",
    "stickyBtn": "Test HSP →",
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
    "title": "Kit Sensorial para Supermercado e Shopping Lotados | DopaBrain",
    "metaDesc": "Luz fluorescente, som alto da loja, 40 opções na prateleira e fila apertada dando tontura em minutos? Monte um roteiro sensorial rápido de 15 minutos.",
    "kicker": "CALMA HSP & SENSORIAL • SUPERMERCADO E SHOPPING",
    "heroTitle": "Kit Sensorial para Supermercados e Lojas Lotadas",
    "heroLead": "Luz fria forte, som alto e corredores cheios esgotam sua energia em poucos minutos? Monte localmente uma rota rápida de 15 minutos com proteção sensorial.",
    "chip1": "5 Gatilhos de corredor",
    "chip2": "Rota de 15 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MAPEIE SEUS GATILHOS EM LOJAS (1 = TRANQUILO, 5 = EXAUSTIVO)",
    "step1Title": "O que drena mais rápido seu sistema nervoso em mercados e shoppings?",
    "step1Sub": "Tudo permanece 100% privado no navegador local.",
    "inputLabel": "Opcional: Meus 3 itens essenciais desta compra para sair logo (100% local):",
    "ctaBtn": "Criar meu plano de compra de baixo estímulo",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO SENSORIAL DE COMPRAS",
    "noteTitle": "Meus essenciais para saída rápida",
    "meterLabel": "Margem sensorial de compra",
    "scriptTitle": "Frase de permissão em corredores cheios",
    "stepsTitle": "3 medidas simples que reduzem o cansaço nas compras em 70%",
    "stickyTitle": "Quer medir o quanto luz forte, barulho e multidões afetam sua base?",
    "stickySub": "Faça o Teste gratuito de Sensibilidade HSP (2 min)",
    "stickyBtn": "Teste HSP →",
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
    "title": "Voller Supermarkt & Shoppingcenter: Reiz-Schutzkit | DopaBrain",
    "heroTitle": "Reiz-Schutzkit für volle Supermärkte & Malls",
    "heroLead": "Neonlicht, Musik-Wirrwarr und Regalwände überfordern in Minuten? Prüfe 5 Laden-Trigger lokal für einen schnellen, kopfschmerzfreien 15-Min-Rundgang.",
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
    "metaDesc": "Grelles Neonlicht, lautes Ladenradio, 40 Müslisorten und enge Kassen machen dich in Minuten schwindelig? Erstelle lokal einen reizarmen 15-Min-Einkaufsplan.",
    "kicker": "HSP & SENSORIK • SUPERMARKT- & MALL-RUHEKIT",
    "chip1": "5 Laden-Trigger",
    "chip2": "15-Min-Laufplan",
    "step1Badge": "SCHRITT 1 • LADEN-REIZE PRÜFEN (1 = OKAY, 5 = ZU VIEL)",
    "step1Title": "Was saugt deinen Akku in Supermärkten am schnellsten leer?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Meine 3 Pflicht-Teile, um sofort wieder rauszukommen (100 % lokal):",
    "ctaBtn": "Meinen reizarmen Einkaufsplan bauen",
    "resultBadge": "SCHRITT 2 • DEIN REIZARMES EINKAUFS-PROTOKOLL",
    "noteTitle": "Meine Schnell-Raus-Liste",
    "meterLabel": "Sensorischer Einkaufsschutz",
    "scriptTitle": "Erlaubnis-Satz für volle Gänge",
    "stepsTitle": "3 einfache Schutz-Tricks für 70 % weniger Laden-Stress",
    "stickyTitle": "Wie stark beeinflussen grelles Licht, Lärm und Gedränge deinen Alltag?",
    "stickySub": "Starte den kostenlosen 2-Min-HSP-Test",
    "stickyBtn": "HSP-Test →"
  },
  "fr": {
    "title": "Supermarché Bondé & Galerie : Kit Sensoriel Apaisé | DopaBrain",
    "heroTitle": "Kit Sensoriel Anti-Surcharge en Supermarché",
    "heroLead": "Néon vif, musique forte et mur de choix vous épuisent en 10 minutes ? Auditez 5 déclencheurs en local et sortez vite avec une liste par zones.",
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
    "metaDesc": "Néons crus, radio du magasin, 40 paquets au choix et files serrées vous donnent le tournis ? Préparez en local un circuit express de 15 min peu stimulant.",
    "kicker": "HSP & CALME SENSORIEL • KIT HYPERMARCHÉ & GALERIE",
    "chip1": "5 pics en rayon",
    "chip2": "Boucle 15 min",
    "step1Badge": "ÉTAPE 1 • CARTOGRAPHIER VOS DÉCLENCHEURS (1 = OK, 5 = SATURÉ)",
    "step1Title": "Qu’est-ce qui vide le plus vite votre système nerveux en magasin ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Mes 3 essentiels absolus pour ressortir vite (100 % local) :",
    "ctaBtn": "Créer mon plan courses sans surcharge",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE MAGASIN BASSE STIMULATION",
    "noteTitle": "Mes essentiels sortie rapide",
    "meterLabel": "Bouclier sensoriel en course",
    "scriptTitle": "Phrase de permission au cœur des rayons bondés",
    "stepsTitle": "3 réglages simples qui réduisent de 70 % la fatigue des courses",
    "stickyTitle": "Mesurez à quel point lumières vives, bruits et foule vous fatiguent.",
    "stickySub": "Faites le test HSP gratuit en 2 minutes",
    "stickyBtn": "Test HSP →"
  },
  "ru": {
    "title": "Антистресс-кит для шумных супермаркетов | DopaBrain",
    "heroTitle": "Антистресс-кит для шумных супермаркетов",
    "heroLead": "Снизьте сенсорную перегрузку от света, шума и очередей планом покупок за 15 минут.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "भीड़भाड़ सुपरमार्केट सेंसरी काम किट | DopaBrain",
    "heroTitle": "भीड़भाड़ सुपरमार्केट सेंसरी काम किट",
    "heroLead": "तेज़ रोशनी, शोर और लाइन के तनाव को 15-मिनट के शांत शॉपिंग प्लान से कम करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Tenang Sensorik Supermarket Ramai | DopaBrain",
    "heroTitle": "Kit Tenang Sensorik Supermarket Ramai",
    "heroLead": "Redakan pusing lampu terang, bising, dan antrean kasir dengan rencana belanja 15 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Kalabalık Market Duyusal Aşırı Yük Kiti | DopaBrain",
    "heroTitle": "Kalabalık Market Duyusal Aşırı Yük Kiti",
    "heroLead": "Parlak ışık, gürültü ve kasa gerginliğini 15 dakikalık sakin alışveriş planıyla azaltın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "fluorescent_glare",
    "en": "Overhead Fluorescent Glare — Bright harsh ceiling lights causing eye strain or mild dizziness",
    "ko": "천장 형광등 눈부심 — 강한 매장 조명 아래 있으면 금세 눈이 시리고 멍해짐",
    "zh": "头顶冷白强光刺眼——刺眼的吊灯照得眼睛酸胀、头重脚轻",
    "ja": "天井蛍光灯の眩しさ — 強い白色照明で目が疲れ少しクラクラする",
    "de": "Grelles Deckenlicht — Harte Neonröhren sorgen für Augenstress & Schwindel",
    "fr": "Éblouissement des néons — Lumières vives au plafond donnant mal aux yeux ou vertige",
    "es": "Deslumbramiento fluorescente — Luces blancas intensas que causan fatiga ocular o mareo leve",
    "pt": "Clarão de luz fluorescente — Iluminação forte no teto causando peso visual ou tontura"
  },
  {
    "id": "audio_clutter",
    "en": "Store Radio & Cart Clatter — Overlapping music, PA announcements, beeping scanners, and chatter",
    "ko": "매장 소음 중첩 — 배경음악·안내 방송·바코드 소리·말소리가 한꺼번에 쏟아짐",
    "zh": "多声道杂音轰炸——广播促销、背景音乐、推车碰撞和扫码“嘀嘀”声混成一团",
    "ja": "音の渋滞 — 店内BGM・呼び込みアナウンス・カート音・レジ音が重なり続ける",
    "de": "Akustik-Chaos — Kaufhaus-Musik, Durchsagen, Wagenklappern & Kassenpiepen",
    "fr": "Brouhaha sonore — Radio, annonces micro, chariots et bips de caisse superposés",
    "es": "Saturación acústica — Música de tienda, megafonía, pitidos de caja y carritos chocando",
    "pt": "Poluição sonora — Rádio da loja, anúncios, bipes do caixa e carrinhos batendo"
  },
  {
    "id": "aisle_choice_fatigue",
    "en": "Wall-of-Options Paralysis — Freezing in front of 35 brands trying to pick the \"optimal\" one",
    "ko": "선택지 과부하 — 비슷한 제품 30개 앞에서 비교하다가 에너지가 방전됨",
    "zh": "货架选择瘫痪——站在35个同类品牌前面想挑个性价比最优的，脑子直接卡死",
    "ja": "選択肢の壁フリーズ — 35種類の棚の前で「一番良いの」を選ぼうと固まる",
    "de": "Regal-Auswahl-Lähmung — Vor 35 Marken beim Vergleichen einfrieren",
    "fr": "Paralysie devant le rayon — Geler face à 35 marques pour choisir la « meilleure »",
    "es": "Parálisis ante 35 marcas — Quedarte bloqueado tratando de comparar la opción \"óptima\"",
    "pt": "Paralisia de escolhas — Travar diante de 35 marcas tentando escolher a melhor"
  },
  {
    "id": "checkout_trapped_line",
    "en": "Checkout Line Pressure — Feeling rushed or boxed in while bagging groceries with people behind",
    "ko": "계산대 줄 압박 — 뒷사람 시선 속에서 급하게 물건을 담을 때 심장이 빨라짐",
    "zh": "结账排队压迫——身后站满催促目光，边紧张装袋边觉得被堵死在通道",
    "ja": "レジ列の閉塞感 — 後ろの列を気にしながら急いで袋詰めするプレッシャー",
    "de": "Kassen-Schlangen-Druck — Gehetzt einpacken mit Leuten direkt im Rücken",
    "fr": "Pression en caisse — Se sentir coincé(e) à devoir tout ranger vite sous le regard des autres",
    "es": "Presión en la cola de caja — Sentir apuro o encierro al embolsar con gente detrás",
    "pt": "Pressão na fila do caixa — Sentir pressa ou aperto ao embalar compras com gente atrás"
  },
  {
    "id": "peak_weekend_crowds",
    "en": "Weekend Rush Crowds — Navigating tight cart traffic jams on Saturday afternoon",
    "ko": "주말 피크 인파 — 토요일 오후 카트 정체와 좁은 통로에서 금세 예민해짐",
    "zh": "周末高峰人潮——周六下午推着车在窄通道里频繁急刹避让",
    "ja": "週末の混雑ラッシュ — 土曜午後の狭い通路でカート渋滞をすり抜ける疲れ",
    "de": "Wochenend-Gedränge — Samstag Nachmittag im Einkaufswagen-Stau stecken",
    "fr": "Foule du week-end — Slalomer entre les caddies dans les allées le samedi après-midi",
    "es": "Multitudes pico del fin de semana — Atasco de carritos el sábado por la tarde",
    "pt": "Multidão no pico de fim de semana — Engarrafamento de carrinhos no sábado à tarde"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Store Sensory Load — Use Earbuds + Ordered List + Off-Peak 15-Min Perimeter Loop",
      "D": "Supermarkets are literally engineered for sensory bombardment. Wearing noise-dampening earbuds, grouping your list by store zone, and shopping off-peak (or using curbside pickup) turns an exhausting ordeal into a calm 15-minute errand.",
      "S": "\"I am allowed to wear headphones, skip browsing extra aisles, buy my familiar defaults, or use delivery/pickup on low-energy weeks—that is smart energy care, not laziness.\"",
      "L": [
        "Pop in noise-canceling earbuds (playing gentle rain or silence) + tinted glasses or a brimmed cap to soften fluorescent glare.",
        "Group your short list into 3 zones (Produce -> Protein/Dairy -> Checkout) and stick to familiar brand defaults.",
        "If checkout tension spikes, exhale slowly for 6 counts, grip the cart handle for grounding, and take your time bagging."
      ]
    },
    "ko": {
      "T": "매장 과자극 높음 — 이어폰·동선순 메모·비혼잡 시간대 15분 루프를 활용하세요",
      "D": "대형마트는 감각 자극이 극대화된 공간입니다. 노이즈캔슬링 이어폰, 코너별 메모, 비혼잡 시간대(또는 픽업/배송)만 써도 지치는 장보기가 15분 만에 편하게 끝납니다.",
      "S": "\"이어폰을 끼고, 익숙한 기본 제품만 고르고, 컨디션이 낮은 주에는 배송·픽업을 써도 된다. 게으름이 아니라 현명한 에너지 관리다.\"",
      "L": [
        "노이즈캔슬링 이어폰(잔잔한 빗소리/무음)과 챙 모자·안경으로 소음과 천장 빛을 부드럽게 줄이세요.",
        "장보기 메모를 3구역(채소→단백질/유제품→계산대)으로 묶고 평소 쓰던 익숙한 브랜드를 바로 집으세요.",
        "계산대 줄에서 긴장되면 카트 손잡이를 느끼며 6초 길게 내쉬고 내 속도로 천천히 담으세요."
      ]
    },
    "zh": {
      "T": "高卖场感官负载 — 戴降噪耳机 + 按区排列清单 + 避峰15分钟走外圈快买",
      "D": "现代商超本就是按强感官轰炸设计的。主动戴上降噪耳机、按货架动线写好清单，并选非高峰时段（或干脆线上下单/门口自提），能把一场虚脱变成轻松15分钟搞定。",
      "S": "“我完全可以戴着耳机买菜、跳过多余货架只拿习惯品牌，在疲惫周直接下单外送或自提——这是聪明照顾精力，才不是偷懒。”",
      "L": [
        "进门前戴好降噪耳机（开着纯降噪或放轻雨声），搭配滤光浅墨镜或鸭舌帽挡住头顶强灯。",
        "极简清单按3大区排顺序（果蔬 -> 蛋白奶蛋 -> 结账区），默认闭眼拿平时熟悉的牌子。",
        "结账若有点急躁，手稳稳握住推车扶手借力，慢慢呼气6秒，按自己节奏装袋。"
      ]
    },
    "ja": {
      "T": "店内感覚負荷高 — ノイキャンイヤホン＋エリア順リスト＋オフピーク15分外周買いへ",
      "D": "スーパーは感覚を強く刺激して滞在時間を延ばすよう設計されています。イヤホンで音を減らし、売り場順にメモを並べ、空いた時間帯（またはネットスーパー）を使えば15分の気楽な用事に変わります。",
      "S": "「イヤホンをして、不要な通路を飛ばし、いつもの定番商品だけ買ってもいい。疲れた週は宅配に頼っていい——それは怠けではなく賢い自己管理。」",
      "L": [
        "入店前にノイズキャンセリングイヤホン（雨音や無音モード）＋つば付き帽子や薄い色眼鏡で光音を遮断。",
        "メモを3エリア順（青果→精肉乳製品→レジ）に並べ、比較せずいつもの定番ブランドを取る。",
        "レジで焦りそうになったらカートハンドルを両手で握り、6秒かけてゆっくり吐きながら落ち着いて袋詰め。"
      ]
    },
    "de": {
      "T": "Hohe Laden-Reizlast — Kopfhörer + Zonen-Liste + 15-Min-Randrunde außerhalb der Stoßzeit",
      "D": "Supermärkte sind auf Reizüberflutung gebaut. Geräuschunterdrückung, eine nach Gängen sortierte Liste und ruhigere Randzeiten (oder Abholservice) machen daraus eine leichte 15-Min-Runde.",
      "S": "„Ich darf Kopfhörer tragen, Gänge auslassen, Gewohntes greifen oder liefern lassen – das ist kluges Energiemanagement, keine Faulheit.“",
      "L": [
        "Noise-Canceling-Ohrhörer (Regen oder Stille) + Schirmkappe/leicht getönte Brille gegen Neonlicht nutzen.",
        "Kurze Liste nach 3 Zonen ordnen (Obst -> Frische -> Kasse) und bei bekannten Marken bleiben.",
        "An der Kasse 6 Sek. langsam ausatmen, den Wagengriff fest spüren und in Ruhe einpacken."
      ]
    },
    "fr": {
      "T": "Forte charge en magasin — Écouteurs + liste par zone + boucle de 15 min hors pointe",
      "D": "Les supermarchés sont conçus pour stimuler tous les sens. Casque antibruit, liste triée par rayons et horaires creux (ou drive) transforment la corvée en course calme de 15 min.",
      "S": "« J’ai le droit de porter des écouteurs, sauter des rayons, prendre mes marques habituelles ou me faire livrer les semaines chargées — c’est prendre soin de mon énergie. »",
      "L": [
        "Mettez vos écouteurs antibruit (pluie douce ou silence) + casquette ou verres teintés contre les néons.",
        "Classez votre petite liste en 3 zones (Frais -> Protéines/Lait -> Caisse) avec vos valeurs sûres.",
        "Si la tension monte en caisse, expirez 6 sec, tenez bien la poignée du caddie et rangez à votre rythme."
      ]
    },
    "es": {
      "T": "Carga sensorial alta — Usa auriculares + lista por zonas + circuito en horario valle",
      "D": "Los supermercados se diseñan para estimular al máximo. Llevar auriculares suaves, ordenar la lista por zonas y comprar fuera de hora pico (o recoger en puerta) vuelve el recado ágil y calmado.",
      "S": "\"Tengo permiso para usar auriculares, saltar pasillos extra, elegir mis marcas habituales o pedir entrega en semanas bajas de energía — es autocuidado práctico, no pereza.\"",
      "L": [
        "Lleva auriculares con cancelación o sonido suave de lluvia + gafas con tinte suave o gorra contra el brillo.",
        "Agrupa la lista corta en 3 zonas (Fruta/Verdura -> Proteína/Lácteos -> Caja) comprando tus opciones ya conocidas.",
        "Si sube la tensión en la cola, exhala lento en 6 tiempos, apoya las manos en el carrito y tómate tu ritmo al guardar."
      ]
    },
    "pt": {
      "T": "Sobrecarga sensorial alta — Use fones + lista por setor + horário vazio de 15 min",
      "D": "Supermercados são desenhados para bombardeio de estímulos. Usar fones com áudio calmo, agrupar a lista por setor e ir fora do pico (ou usar retirada/delivery) transforma desgaste em tarefa de 15 minutos.",
      "S": "\"Tenho direito de usar fones, pular corredores extras, repetir minhas marcas padrão ou pedir entrega em semanas cansativas — isso é cuidado inteligente.\"",
      "L": [
        "Use fones antirruído (com chuva ou silêncio) + óculos levemente escuros ou boné contra o reflexo de cima.",
        "Agrupe a lista curta em 3 setores (Hortifrúti -> Proteína/Laticínios -> Caixa) mantendo escolhas já conhecidas.",
        "Se apertar na fila do caixa, expire em 6 tempos, apoie firme na alça do carrinho e embale no seu ritmo."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Sensory Drain — Group Your List by Zone & Wear Light Earbuds",
      "D": "Off-peak mornings and a 5-item default list remove almost all in-store decision fatigue.",
      "S": "\"Short list, calm ears, fast exit.\"",
      "L": [
        "Shop weekday mornings or late evenings when aisles are open.",
        "Eat a small snack beforehand so low blood sugar does not amplify sensory stress.",
        "Pause 2 minutes in your car/outside to decompress afterward."
      ]
    },
    "ko": {
      "T": "중간 감각 피로 — 코너별 메모와 가벼운 이어폰만 챙겨도 훨씬 편해집니다",
      "D": "한산한 오전 시간대와 기본 장보기 목록 5개만 있어도 피로가 절반 이하로 줄어듭니다.",
      "S": "\"짧은 메모, 편안한 귀, 빠른 퇴장.\"",
      "L": [
        "평일 오전이나 늦은 저녁 등 한산한 시간대를 이용하세요.",
        "공복 저혈당이 예민함을 키우므로 가볍게 먹고 출발하세요.",
        "장보기 직후 2분만 조용히 숨을 고른 뒤 이동하세요."
      ]
    },
    "zh": {
      "T": "中度感官耗能 — 分区写清清单 + 轻便耳机护耳",
      "D": "避开高峰的清晨加5件日常必买清单，几乎能顺带消除所有店里选择疲劳。",
      "S": "“短清单、护双耳、快结账。”",
      "L": [
        "优先选周中清晨或晚间人少时段采购。",
        "出门前垫口小点心，别让低血糖放大光噪刺痛感。",
        "采买完上车或到店外静待2分钟喘口气再赶路。"
      ]
    },
    "ja": {
      "T": "中程度の消耗 — ゾーン別メモ＆軽いイヤホン保護",
      "D": "平日朝の空いた時間と定番5品リストがあれば、選択疲れはほぼ消えます。",
      "S": "「短いリスト、静かな耳、素早い退店。」",
      "L": [
        "平日朝か夜遅めなど通路が空いている時間帯を狙う。",
        "空腹で感覚ストレスが倍増しないよう事前に一口食べてから行く。",
        "退店後、車内や外で2分深呼吸してから次の移動に移る。"
      ]
    },
    "de": {
      "T": "Mäßige Reiz-Erschöpfung — Liste nach Zonen & leichte Ohrhörer",
      "D": "Ruhige Morgenstunden und eine 5-Teile-Standardliste nehmen fast jede Entscheidungs-Müdigkeit.",
      "S": "„Kurze Liste, ruhige Ohren, zügig raus.“",
      "L": [
        "Wochentags früh oder spätabends einkaufen.",
        "Vorab einen kleinen Snack essen, damit Unterzucker Reize nicht verstärkt.",
        "Nach dem Einkauf 2 Minuten draußen/im Auto durchatmen."
      ]
    },
    "fr": {
      "T": "Fatigue modérée — Triez votre liste par rayon et protégez vos oreilles",
      "D": "Heures creuses du matin et liste de 5 essentiels suppriment presque toute fatigue décisionnelle.",
      "S": "« Liste courte, oreilles calmes, sortie rapide. »",
      "L": [
        "Faites les courses en matinée de semaine ou tard le soir.",
        "Prenez un petit encas avant pour éviter que la faim n’amplifie la surcharge.",
        "Soufflez 2 minutes dehors ou dans la voiture après la sortie."
      ]
    },
    "es": {
      "T": "Desgaste moderado — Ordena tu lista por zonas y usa protección auditiva ligera",
      "D": "Ir temprano entre semana con una lista fija de 5 básicos elimina casi toda la fatiga de decisión.",
      "S": "\"Lista corta, oídos cuidados y salida rápida.\"",
      "L": [
        "Compra mañanas laborables o última hora cuando los pasillos están despejados.",
        "Come algo ligero antes para que la baja glucosa no amplifique la saturación.",
        "Descansa 2 minutos fuera al salir antes de conducir o seguir el día."
      ]
    },
    "pt": {
      "T": "Dreno moderado — Ordene a lista por zona e use fones leves",
      "D": "Ir pela manhã em dias úteis com lista curta zera quase toda a fadiga de decisão.",
      "S": "\"Lista objetiva, ouvidos protegidos, saída rápida.\"",
      "L": [
        "Compre em manhãs de semana ou fim de noite mais vazios.",
        "Faça um lanche leve antes para evitar que queda de glicemia piore o estresse sensorial.",
        "Respire 2 minutos ao ar livre ao sair antes de engatar outra tarefa."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Comfortable Store Resilience — Calm Errand Flow",
      "D": "You navigate busy retail spaces smoothly while keeping sensory energy intact.",
      "S": "\"Simple lists keep errands light.\"",
      "L": [
        "Keep a reusable 10-staples checklist.",
        "Enjoy calm music on your commute home.",
        "Pair errands with a pleasant treat."
      ]
    },
    "ko": {
      "T": "안정적인 매장 적응력 — 편안한 장보기 흐름",
      "D": "복잡한 매장 환경에서도 감각 에너지를 안정적으로 유지하고 있습니다.",
      "S": "\"간단한 목록이 일상을 가볍게 만든다.\"",
      "L": [
        "자주 사는 필수 10품목 체크리스트를 재사용하세요.",
        "귀갓길엔 편안한 음악으로 여유를 즐기세요.",
        "장보기 후 작은 보상을 곁들여 보세요."
      ]
    },
    "zh": {
      "T": "耐受度舒展 — 从容轻巧的采购节奏",
      "D": "你在繁忙零售空间里也能游刃有余地保住自己的感官能量。",
      "S": "“清单简单，跑腿就轻省。”",
      "L": [
        "手机里固定存一份可重复使用的10件常备品清单。",
        "回程路上放首舒心好歌陪自己回家。",
        "采购顺便给自己带点喜欢的小点心奖赏一下。"
      ]
    },
    "ja": {
      "T": "快適な耐性 — スムーズな買い物リズム",
      "D": "賑やかな店舗内でも感覚エネルギーを消耗しすぎず上手にこなせています。",
      "S": "「シンプルなリストが用事を軽くする。」",
      "L": [
        "使い回せる定番10品のチェックリストを持っておく。",
        "帰り道はお気に入りの音楽でリラックスして帰宅する。",
        "買い物のついでに自分の小さなご褒美も1つ添える。"
      ]
    },
    "de": {
      "T": "Starke Reiz-Resilienz — Ruhiger Besorgungs-Flow",
      "D": "Du erledigst Einkäufe gelassen und mit stabilen Nerven.",
      "S": "„Klare Listen halten Besorgungen leicht.“",
      "L": [
        "Eine wiederverwendbare 10-Basics-Liste nutzen.",
        "Ruhige Musik für den Heimweg einplanen.",
        "Besorgungen mit einer kleinen Freude verbinden."
      ]
    },
    "fr": {
      "T": "Bonne résilience sensorielle — Rythme fluide",
      "D": "Vous traversez les magasins avec aisance en gardant votre énergie intacte.",
      "S": "« Une liste simple rend les courses légères. »",
      "L": [
        "Gardez une check-list réutilisable de 10 basiques.",
        "Profitez d’une musique calme sur le trajet retour.",
        "Associez la sortie à un petit plaisir agréable."
      ]
    },
    "es": {
      "T": "Buena tolerancia en tiendas — Compras fluidas y ligeras",
      "D": "Recorres espacios comerciales ocupados manteniendo intacta tu energía.",
      "S": "\"Las listas simples vuelven ligeros los recados.\"",
      "L": [
        "Usa una plantilla fija de 10 básicos reutilizable.",
        "Pon música amable en el camino de vuelta.",
        "Combina los recados con un pequeño detalle agradable."
      ]
    },
    "pt": {
      "T": "Boa resistência sensorial — Compras leves e rápidas",
      "D": "Você circula por lojas movimentadas preservando bem sua energia.",
      "S": "\"Listas simples mantêm as compras leves.\"",
      "L": [
        "Mantenha uma lista reutilizável de 10 itens fixos.",
        "Curta música calma na volta para casa.",
        "Combine idas ao mercado com algo prazeroso depois."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_grocery_sensory_v1";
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
      window.gtag('event', "grocery_sensory_kit_complete", {
        tool_slug: "crowded-grocery-store-sensory-kit",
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
      var shareUrl = "https://dopabrain.com/portal/tools/crowded-grocery-store-sensory-kit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "crowded-grocery-store-sensory-kit",
        filename: "dopabrain-crowded-grocery-store-sensory-kit-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#14b8a6",
        accent2: "#0ea5e9"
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
