/* 2027 Life Balance Wheel — Visual 6-Axis Reset
 * 100% browser-local, deterministic, XSS-safe (textContent + createElementNS only), 8+ languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    { id: 'sleep', en: 'Sleep & Physical Rest', ko: '수면 · 신체 회복', ja: '睡眠・体調ケア', zh: '睡眠与身体恢复', es: 'Sueño y Descanso', pt: 'Sono e Descanso', de: 'Schlaf & Erholung', fr: 'Sommeil & Repos' },
    { id: 'focus', en: 'Deep Work & Learning', ko: '깊은 몰입 · 성장', ja: '深い集中・学び', zh: '深度专注与成长', es: 'Enfoque Profundo', pt: 'Foco Profundo', de: 'Fokus & Lernen', fr: 'Focus & Apprentissage' },
    { id: 'rel', en: 'Safe Relationships', ko: '편안한 인간관계', ja: '安心できる人間関係', zh: '安全滋养的关系', es: 'Vínculos Seguros', pt: 'Relações Seguras', de: 'Sichere Beziehungen', fr: 'Relations Sûres' },
    { id: 'money', en: 'Financial Calm', ko: '재정적 평온', ja: 'お金の安心感', zh: '财务松弛感', es: 'Calma Financiera', pt: 'Calma Financeira', de: 'Finanz-Ruhe', fr: 'Sérénité Financière' },
    { id: 'play', en: 'Play, Joy & Offline Time', ko: '순수한 즐거움 · 쉼', ja: '遊び心・余白', zh: '玩乐与离线放松', es: 'Juego y Ocio Libre', pt: 'Lazer e Alegria', de: 'Freude & Spiel', fr: 'Jeu & Plaisir' },
    { id: 'bounds', en: 'Clean Digital Boundaries', ko: '디지털 경계선', ja: 'デジタル境界線', zh: '干净的数字边界', es: 'Límites Digitales', pt: 'Limites Digitais', de: 'Digitale Grenzen', fr: 'Limites Numériques' }
  ];

  var UI = {
  "en": {
    "title": "2027 Life Balance Wheel — Visual 6-Axis Reset | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "WHOLE-LIFE GEOMETRY • 2027 BALANCE WHEEL",
    "heroTitle": "2027 Life Balance Wheel — Visual 6-Axis Reset",
    "heroLead": "Does your wheel roll smoothly or wobble on one neglected spoke? Drag 6 sliders to watch your live polygon morph and pinpoint your highest-leverage 2027 shift.",
    "chip1": "Live SVG Radar",
    "chip2": "1080×1920 Wheel Card",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SHAPE YOUR LIVE WHEEL (1 = NEGLECTED, 5 = NOURISHED)",
    "step1Title": "How balanced are your 6 core life pillars heading into 2027?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One small 2027 experiment for your lowest spoke (100% local):",
    "ctaBtn": "Analyze My 2027 Life Wheel",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR SMOOTHNESS SCORE & #1 LEVERAGE SPOKE",
    "noteTitle": "Your Chosen 2027 Experiment",
    "meterLabel": "2027 Whole-Life Balance Index",
    "scriptTitle": "Priority Anchor For Your Lowest Spoke",
    "stepsTitle": "3 High-Leverage Moves For Q1 2027",
    "storyBtn": "Save 1080×1920 Wheel Card (PNG)",
    "copyBtn": "Copy Anchor",
    "shareBtn": "Challenge a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "See how your 2027 wheel compounds over 10 years?",
    "stickySub": "Take the free Future Self Continuity Test (3 min, local)",
    "stickyBtn": "Future Self →",
    "metaDesc": "Map Sleep, Deep Focus, Relationships, Financial Calm, Play, and Boundaries onto an interactive SVG Life Balance Wheel and save your 1080×1920 Card.",
    "copied": "Priority anchor copied!",
    "shared": "Friend challenge link copied!",
    "savedCard": "2027 Wheel Card PNG saved!",
    "lowestLabel": "Lowest leverage spoke right now"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "문장 복사",
    "shareBtn": "친구에게 공유",
    "copied": "우선순위 문장을 복사했습니다!",
    "shared": "친구 챌린지 링크를 복사했습니다!",
    "savedCard": "2027 라이프 휠 카드를 저장했습니다!",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "noteTitle": "내가 고른 2027 실험",
    "storyBtn": "1080×1920 밸런스 휠 카드 (PNG)",
    "title": "2027 라이프 밸런스 휠 — 6대 삶의 균형 시각화 | DopaBrain",
    "metaDesc": "수면·몰입·관계·재정·놀이·경계 6가지 삶의 축을 실시간 SVG 다각형 휠로 확인하고 1080×1920 카드를 저장하세요.",
    "kicker": "입체 심리 설계 • 2027 라이프 밸런스 휠",
    "heroTitle": "2027 라이프 밸런스 휠 — 6대 삶의 균형 지도",
    "heroLead": "20가지 다짐보다 바퀴를 찌그러뜨리는 가장 낮은 축 1개를 먼저 메우는 것이 훨씬 빠릅니다. 슬라이더를 움직여 실시간 SVG 휠을 확인하세요.",
    "chip1": "실시간 SVG 휠",
    "chip2": "1080×1920 휠 카드",
    "step1Badge": "1단계 • 내 삶의 6각 바퀴 조율하기 (1 = 방치됨, 5 = 충분히 채워짐)",
    "step1Title": "2027년을 앞둔 지금, 내 삶의 6가지 기둥은 얼마나 고른가요?",
    "inputLabel": "선택: 가장 낮은 축을 채워줄 작은 2027 실험 1가지 (100% 로컬):",
    "ctaBtn": "내 2027 라이프 휠 분석하기",
    "resultBadge": "2단계 • 삶의 균형 지수 & 최우선 보완 축",
    "meterLabel": "2027 전방위 삶의 균형 지수",
    "scriptTitle": "가장 약한 축을 살리는 한 줄 기준",
    "stepsTitle": "2027년 1분기 가장 효율 높은 3가지 이동",
    "stickyTitle": "이 균형이 10년 뒤 내 모습과 어떻게 연결될까요?",
    "stickySub": "무료 미래의 나 연속성 테스트 (3분)",
    "stickyBtn": "미래의 나 →",
    "lowestLabel": "현재 가장 먼저 돌봐야 할 축"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ移動",
    "back": "← メンタル・ウェルネスラボ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "copyBtn": "コピー",
    "shareBtn": "友達とシェア",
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
    "title": "2027年 ライフバランス・ホイール（6軸診断）| DopaBrain",
    "heroTitle": "2027年 ライフバランス・ホイール",
    "heroLead": "睡眠・集中・人間関係・お金・遊び・デジタル境界の6軸をリアルタイムSVGホイールで可視化。",
    "step1Title": "2027年に向けた6つの柱のバランスは？",
    "ctaBtn": "ライフホイールを診断する",
    "meterLabel": "2027 総合バランス指数",
    "scriptTitle": "最も低い軸を立て直す一言アンカー",
    "stepsTitle": "Q1に効く3つのアクション",
    "storyBtn": "1080×1920 輪カード保存 (PNG)",
    "lowestLabel": "今いちばん補強したい軸",
    "metaDesc": "睡眠・深い集中・人間関係・お金の安心・遊び心・デジタル境界の6軸をSVGバランスホイールで可視化し、1080×1920カードを保存。",
    "kicker": "人生バランス可視化 • 2027 バランスホイール",
    "chip1": "リアルタイムSVG",
    "chip2": "1080×1920 カード",
    "step1Badge": "STEP 1 • 6つの軸を調整（1 = 不足・放置, 5 = 充実）",
    "inputLabel": "任意：一番低い軸を整える2027年の小さな実験（100%ローカル）：",
    "resultBadge": "STEP 2 • 総合バランス指数 & 最優先の補強ポイント",
    "stickyTitle": "この2027年のバランスが10年後にどう積み上がるか見ませんか？",
    "stickySub": "無料の「未来の自分」連続性テスト（3分・ローカル）",
    "stickyBtn": "未来の自分 →"
  },
  "zh": {
    "chip3": "100% 本地隐私安全",
    "skip": "跳至工具正文",
    "back": "← 心理健康实验室",
    "langLabel": "语言:",
    "resetBtn": "重置",
    "copyBtn": "复制短句",
    "shareBtn": "发给好友测测",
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
    "title": "2027 生命平衡轮 — 六维动态雷达自测 | DopaBrain",
    "heroTitle": "2027 生命平衡轮 — 六维生活可视化",
    "heroLead": "拖动滑块实时生成你的六维雷达多边形，精准定位2027年最值得先修补的那一根短板。",
    "step1Title": "迈向 2027，你的 6 根生活支柱有多均衡？",
    "ctaBtn": "生成我的 2027 平衡轮分析",
    "meterLabel": "2027 生活均衡指数",
    "scriptTitle": "优先修补最低维度的微承诺",
    "stepsTitle": "2027 第一季度高杠杆 3 步调整",
    "storyBtn": "保存 1080×1920 平衡轮卡 (PNG)",
    "lowestLabel": "当前优先补强的维度",
    "metaDesc": "将睡眠、深度专注、安全关系、财务松弛、玩乐余白与数字边界绘制成交互SVG雷达轮，保存 1080×1920 平衡卡。",
    "kicker": "全景生活几何 • 2027 生命平衡轮",
    "chip1": "实时 SVG 雷达",
    "chip2": "1080×1920 轮图卡",
    "step1Badge": "STEP 1 • 调节你的六维生活轮（1 = 长期忽略，5 = 充分滋养）",
    "inputLabel": "选填：针对最低维度的 1 个 2027 小实验（仅本地）：",
    "resultBadge": "STEP 2 • 平滑度评分 & 最高杠杆补强轴",
    "stickyTitle": "想知道2027年的平衡轮会在10年后如何滚雪球吗？",
    "stickySub": "体验免费「未来的自己」连续性自测（3分钟）",
    "stickyBtn": "未来的自己 →"
  },
  "es": {
    "chip3": "100% Privado (Local)",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "copyBtn": "Copiar ancla",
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
    "title": "Rueda del Equilibrio Vital 2027 — Mapa SVG | DopaBrain",
    "heroTitle": "Rueda del Equilibrio 2027 — 6 Pilares en Vivo",
    "heroLead": "Mueve 6 controles y observa en tu gráfico SVG qué pilar necesita un ajuste suave para rodar mejor en 2027.",
    "step1Title": "¿Cómo están equilibrados tus 6 pilares para 2027?",
    "ctaBtn": "Analizar mi Rueda 2027",
    "meterLabel": "Índice Global de Equilibrio 2027",
    "scriptTitle": "Ancla prioritaria para tu pilar más bajo",
    "stepsTitle": "3 movimientos de alto impacto para Q1 2027",
    "storyBtn": "Guardar Rueda 1080×1920 (PNG)",
    "lowestLabel": "Pilar con mayor oportunidad",
    "metaDesc": "Mapea Sueño, Enfoque, Relaciones, Calma Financiera, Ocio y Límites en una Rueda SVG interactiva y guarda tu tarjeta 1080×1920.",
    "kicker": "GEOMETRÍA VITAL • RUEDA DE EQUILIBRIO 2027",
    "chip1": "Radar SVG en Vivo",
    "chip2": "Tarjeta 1080×1920",
    "step1Badge": "PASO 1 • AJUSTA TU RUEDA EN VIVO (1 = DESCUIDADO, 5 = NUTRIDO)",
    "inputLabel": "Opcional: Un pequeño experimento 2027 para tu pilar más bajo:",
    "resultBadge": "PASO 2 • ÍNDICE DE EQUILIBRIO Y TU PILAR PALANCA #1",
    "stickyTitle": "¿Cómo se multiplica tu rueda 2027 en los próximos 10 años?",
    "stickySub": "Haz el Test gratuito de Continuidad del Yo Futuro (3 min)",
    "stickyBtn": "Yo Futuro →"
  },
  "pt": {
    "chip3": "100% Privado (Local)",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "copyBtn": "Copiar",
    "shareBtn": "Compartilhar",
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
    "title": "Roda da Vida 2027 — Equilíbrio Visual 6 Eixos | DopaBrain",
    "heroTitle": "Roda do Equilíbrio 2027 — 6 Pilares ao Vivo",
    "heroLead": "Ajuste os 6 eixos e veja em tempo real no SVG onde focar primeiro para destravar seu 2027.",
    "step1Title": "Como estão equilibrados os seus 6 pilares rumo a 2027?",
    "ctaBtn": "Analisar Minha Roda 2027",
    "meterLabel": "Índice de Equilíbrio 2027",
    "scriptTitle": "Âncora para o pilar que mais precisa de cuidado",
    "stepsTitle": "3 passos práticos para o 1º trimestre",
    "storyBtn": "Salvar Card 1080×1920 (PNG)",
    "lowestLabel": "Pilar prioritário",
    "metaDesc": "Mapeie Sono, Foco, Relações, Calma Financeira, Lazer e Limites em uma Roda SVG ao vivo e salve seu card 1080×1920.",
    "kicker": "GEOMETRIA DA VIDA • RODA DO EQUILÍBRIO 2027",
    "chip1": "Radar SVG ao Vivo",
    "chip2": "Card 1080×1920",
    "step1Badge": "PASSO 1 • MOLDE SUA RODA AO VIVO (1 = NEGLIGENCIADO, 5 = NUTRIDO)",
    "inputLabel": "Opcional: Um pequeno experimento 2027 para o pilar mais baixo:",
    "resultBadge": "PASSO 2 • SEU ÍNDICE DE SUAVIDADE & PILAR #1",
    "stickyTitle": "Veja como sua Roda 2027 evolui ao longo de 10 anos",
    "stickySub": "Faça o Teste gratuito de Continuidade do Eu Futuro (3 min)",
    "stickyBtn": "Eu Futuro →"
  },
  "de": {
    "chip3": "100% Lokal & Privat",
    "skip": "Direkt zum Tool",
    "back": "← Mental-Wellness-Labor",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "copyBtn": "Kopieren",
    "shareBtn": "Teilen",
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
    "title": "2027 Lebensrad-Check — Visuelle 6-Achsen-Balance | DopaBrain",
    "heroTitle": "2027 Lebensrad — Deine 6 Achsen im Blick",
    "heroLead": "Sieh live im SVG-Netz, welche eine Achse dein Rad bremst—und gewinne ruhige Hebelwirkung für 2027.",
    "step1Title": "Wie ausgewogen sind deine 6 Lebensbereiche für 2027?",
    "ctaBtn": "Mein 2027-Lebensrad auswerten",
    "meterLabel": "2027 Balance-Index",
    "scriptTitle": "Prioritäts-Anker für deine schwächste Achse",
    "stepsTitle": "3 ruhige Schritte für Q1 2027",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "lowestLabel": "Größter Hebel aktuell",
    "metaDesc": "Visualisiere Schlaf, Fokus, Beziehungen, Finanz-Ruhe, Freude & Grenzen im interaktiven SVG-Lebensrad samt 1080×1920 Karte.",
    "kicker": "LEBENSGEOMETRIE • 2027 BALANCE-RAD",
    "chip1": "Live SVG-Radar",
    "chip2": "1080×1920 Karte",
    "step1Badge": "SCHRITT 1 • LEBENSRAD EINSTELLEN (1 = VERNACHLÄSSIGT, 5 = GENÄHRT)",
    "inputLabel": "Optional: Ein kleines 2027-Experiment für deine schwächste Achse:",
    "resultBadge": "SCHRITT 2 • RUNDLAUF-SCORE & GRÖSSTER HEBEL",
    "stickyTitle": "Wie wirkt sich deine 2027-Balance in 10 Jahren aus?",
    "stickySub": "Kostenloser Zukunfts-Ich-Test (3 Min., lokal)",
    "stickyBtn": "Zukunfts-Ich →"
  },
  "fr": {
    "chip3": "100% Privé (Local)",
    "skip": "Aller à l’outil",
    "back": "← Labo Bien-Être Mental",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "copyBtn": "Copier",
    "shareBtn": "Défier un ami",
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
    "title": "Roue d’Équilibre de Vie 2027 — Graphe SVG | DopaBrain",
    "heroTitle": "Roue de Vie 2027 — 6 Piliers en Direct",
    "heroLead": "Ajustez 6 curseurs pour voir sur le graphe SVG quel pilier déséquilibre le reste et agir avec douceur.",
    "step1Title": "Quel est l’équilibre de vos 6 piliers pour 2027 ?",
    "ctaBtn": "Analyser ma Roue 2027",
    "meterLabel": "Indice d’Équilibre 2027",
    "scriptTitle": "Ancre prioritaire pour votre pilier le plus bas",
    "stepsTitle": "3 leviers doux pour le T1 2027",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "lowestLabel": "Priorité actuelle",
    "metaDesc": "Cartographiez Sommeil, Focus, Relations, Sérénité Financière, Plaisir et Limites sur une Roue SVG interactive + carte 1080×1920.",
    "kicker": "GÉOMÉTRIE DE VIE • ROUE D’ÉQUILIBRE 2027",
    "chip1": "Radar SVG en Direct",
    "chip2": "Carte Roue 1080×1920",
    "step1Badge": "ÉTAPE 1 • AJUSTEZ VOTRE ROUE (1 = DÉLAISSÉ, 5 = NOURRI)",
    "inputLabel": "Optionnel : 1 petite expérience 2027 pour votre pilier le plus bas :",
    "resultBadge": "ÉTAPE 2 • SCORE D’ÉQUILIBRE & LEVIER PRIORITAIRE",
    "stickyTitle": "Voir comment cet équilibre 2027 évolue d’ici 10 ans ?",
    "stickySub": "Test gratuit de continuité avec votre Futur Soi (3 min)",
    "stickyBtn": "Futur Soi →"
  }
};
  var STORAGE_KEY = 'dopabrain_2027_life_wheel_v1';
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function locKey() {
    return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en';
  }

  function t(key) {
    var lk = locKey();
    return (UI[lk] && UI[lk][key]) || UI.en[key] || '';
  }

  function elSvg(tag, attrs) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, String(attrs[k])); });
    return n;
  }

  function renderWheelSvg() {
    var svg = document.getElementById('wheelSvg');
    if (!svg) return;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var lk = locKey();
    var R = 112;
    for (var ring = 1; ring <= 5; ring++) {
      var pts = [];
      var rr = (R * ring) / 5;
      for (var i = 0; i < 6; i++) {
        var ang = (-Math.PI / 2) + (i * 2 * Math.PI) / 6;
        pts.push((Math.cos(ang) * rr).toFixed(1) + ',' + (Math.sin(ang) * rr).toFixed(1));
      }
      svg.appendChild(elSvg('polygon', {
        points: pts.join(' '),
        fill: ring === 5 ? 'rgba(56,189,248,0.04)' : 'none',
        stroke: 'rgba(148,163,184,0.22)',
        'stroke-width': ring === 5 ? '1.4' : '1'
      }));
    }

    var polyPts = [];
    for (var k = 0; k < AXES.length; k++) {
      var a = (-Math.PI / 2) + (k * 2 * Math.PI) / 6;
      var ux = Math.cos(a), uy = Math.sin(a);
      svg.appendChild(elSvg('line', { x1: 0, y1: 0, x2: (ux * R).toFixed(1), y2: (uy * R).toFixed(1), stroke: 'rgba(148,163,184,0.24)', 'stroke-width': 1 }));

      var val = Number(state.vals[AXES[k].id]) || 3;
      var vr = (R * val) / 5;
      polyPts.push((ux * vr).toFixed(1) + ',' + (uy * vr).toFixed(1));

      var tx = ux * (R + 24);
      var ty = uy * (R + 20) + 4;
      var lbl = elSvg('text', {
        x: tx.toFixed(1),
        y: ty.toFixed(1),
        fill: '#e2e8f0',
        'font-size': '10.5',
        'font-weight': '700',
        'text-anchor': Math.abs(ux) < 0.2 ? 'middle' : (ux > 0 ? 'start' : 'end')
      });
      var rawLbl = AXES[k][lk] || AXES[k].en;
      lbl.textContent = rawLbl.length > 14 ? rawLbl.slice(0, 13) + '…' : rawLbl;
      svg.appendChild(lbl);
    }

    svg.appendChild(elSvg('polygon', {
      points: polyPts.join(' '),
      fill: 'rgba(56,189,248,0.28)',
      stroke: '#38bdf8',
      'stroke-width': '2.5',
      'stroke-linejoin': 'round'
    }));

    for (var d = 0; d < AXES.length; d++) {
      var da = (-Math.PI / 2) + (d * 2 * Math.PI) / 6;
      var dval = Number(state.vals[AXES[d].id]) || 3;
      var dr = (R * dval) / 5;
      svg.appendChild(elSvg('circle', {
        cx: (Math.cos(da) * dr).toFixed(1),
        cy: (Math.sin(da) * dr).toFixed(1),
        r: '4.5',
        fill: '#a855f7',
        stroke: '#f8fafc',
        'stroke-width': '1.5'
      }));
    }
  }

  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    var lk = locKey();
    AXES.forEach(function (ax) {
      var row = document.createElement('div');
      row.className = 'axis-row';
      var head = document.createElement('div');
      head.className = 'axis-head';
      var lbl = document.createElement('label');
      lbl.setAttribute('for', 'ax-' + ax.id);
      lbl.textContent = ax[lk] || ax.en;
      var val = document.createElement('span');
      val.className = 'axis-val';
      val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl);
      head.appendChild(val);

      var inp = document.createElement('input');
      inp.type = 'range'; inp.min = '1'; inp.max = '5';
      inp.value = String(state.vals[ax.id]);
      inp.id = 'ax-' + ax.id;
      inp.className = 'axis-range';
      inp.addEventListener('input', function () {
        state.vals[ax.id] = Number(inp.value);
        val.textContent = inp.value + ' / 5';
        renderWheelSvg();
        saveLocal();
      });
      row.appendChild(head);
      row.appendChild(inp);
      wrap.appendChild(row);
    });
    renderWheelSvg();
  }

  function compute() {
    var sum = 0;
    var lowest = AXES[0];
    var lowScore = 6;
    AXES.forEach(function (a) {
      var v = Number(state.vals[a.id]) || 3;
      sum += v;
      if (v < lowScore) { lowScore = v; lowest = a; }
    });
    var pct = Math.round((sum / 30) * 100);
    var band = pct < 45 ? 'low' : pct < 74 ? 'mid' : 'high';
    var lk = locKey();
    var lowName = lowest[lk] || lowest.en;
    return { pct: pct, band: band, lowestName: lowName, lowScore: lowScore };
  }

  function buildVerdict(res) {
    var lk = locKey();
    if (lk === 'ko') {
      return {
        title: (res.band === 'high' ? '고르게 굴러가는 2027 바퀴' : res.band === 'mid' ? '한쪽이 살짝 눌린 2027 바퀴' : '재충전이 시급한 2027 바퀴') + ' (' + res.pct + '%)',
        desc: t('lowestLabel') + ': [' + res.lowestName + ' ' + res.lowScore + '/5]. 이 축 1점만 올려도 나머지 5개 삶의 기둥이 함께 가벼워집니다.',
        script: '“2027년 1분기는 다른 5가지를 밀어붙이지 않고, [' + res.lowestName + ']을(를) 하루 10분 더 지키는 데 우선순위를 둔다.”',
        steps: [
          '이번 주 [' + res.lowestName + '] 점수를 1점만 올릴 2분 최소 행동을 정하세요.',
          '가장 높은 축의 여유 에너지를 가장 낮은 축 보호에 조금 나눠주세요.',
          'PNG 카드를 저장하고 #friend 링크로 친구와 6각 휠을 비교해 보세요.'
        ]
      };
    }
    return {
      title: (res.band === 'high' ? 'Smooth-Rolling 2027 Wheel' : res.band === 'mid' ? 'Slightly Wobbly 2027 Wheel' : 'Recharge-First 2027 Wheel') + ' (' + res.pct + '%)',
      desc: t('lowestLabel') + ': [' + res.lowestName + ' ' + res.lowScore + '/5]. Lifting this single bottleneck by +1 point creates effortless ripple calm across the other five spokes.',
      script: '"In Q1 2027 I won’t force all six spokes at once—I will invest 10 protected minutes daily into [' + res.lowestName + ']."',
      steps: [
        'Pick one tiny 2-minute Minimum Viable Habit solely for [' + res.lowestName + '].',
        'Borrow margin from your highest spoke instead of adding new obligations.',
        'Save your PNG Wheel Card and compare polygons with a friend via #friend.'
      ]
    };
  }

  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute();
    var v = buildVerdict(res);

    document.getElementById('verdictTitle').textContent = v.title;
    document.getElementById('verdictDesc').textContent = v.desc;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = v.script;

    var nb = document.getElementById('noteBox');
    var no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; }
    else { no.textContent = ''; nb.hidden = true; }

    var ul = document.getElementById('actionList');
    ul.textContent = '';
    v.steps.forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });

    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit && typeof window.gtag === 'function') {
      window.gtag('event', 'life_wheel_2027_complete', {
        tool_slug: '2027-life-balance-wheel',
        result_band: res.band,
        locale: state.lang
      });
    }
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
      var val = t(el.getAttribute('data-i18n'));
      if (!val) return;
      if (el.tagName === 'META') el.setAttribute('content', val);
      else el.textContent = val;
    });
    var back = document.getElementById('backLink');
    document.querySelectorAll('.bridge-card[href], .revenue-sticky-cta[href]').forEach(function (a) { try { var u = new URL(a.getAttribute('href'), window.location.origin); if (state.lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', state.lang); a.setAttribute('href', u.pathname + u.search + u.hash); } catch (_) {} });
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
      var shareUrl = 'https://dopabrain.com/portal/tools/2027-life-balance-wheel.html' + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute();
        var v = buildVerdict(res);
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: '2027-life-balance-wheel',
          filename: 'dopabrain-2027-life-balance-wheel-card.png',
          footerUrl: 'dopabrain.com/portal/tools/2027-life-balance-wheel.html',
          emoji: '🎡',
          badge: t('kicker'),
          headline: v.title,
          subtitle: t('lowestLabel') + ': ' + res.lowestName,
          metrics: [
            { label: 'Balance', pct: res.pct, valueText: res.pct + '%', color: '#38bdf8' },
            { label: 'Priority', pct: res.lowScore * 20, valueText: res.lowScore + '/5', color: '#a855f7' }
          ],
          takeawayLabel: t('scriptTitle'),
          takeaway: v.script,
          accent: '#38bdf8',
          accent2: '#a855f7'
        });
        showToast(t('savedCard'));
      });
    }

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
