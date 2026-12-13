/* Retirement & Major Life-Transition Purpose Rhythm Map
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Retirement & Major Life-Transition Purpose Rhythm Map | DopaBrain",
    "metaDesc": "Stepping out of a long career, finishing school, or entering an empty-nest chapter and feeling unexpectedly unmoored? Audit 5 structure & identity pillars locally and design a vibrant weekly rhythm.",
    "kicker": "MAJOR LIFE TRANSITION • PURPOSE & RHYTHM MAP",
    "heroTitle": "Retirement & Major Life-Transition Purpose Rhythm Map",
    "heroLead": "Stepping out of a long career, finishing school, or entering an empty-nest chapter and feeling unexpectedly unmoored? Audit 5 structure & identity pillars locally and design a vibrant weekly rhythm.",
    "chip1": "5 Purpose Pillars",
    "chip2": "Weekly Rhythm Map",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR TRANSITION PILLARS (1 = STRONG, 5 = MISSING RIGHT NOW)",
    "step1Title": "Which life-structure anchors feel most open or undefined right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: 1 weekly curiosity, craft, or community rhythm I want to try this month (100% local):",
    "ctaBtn": "Build My Next-Chapter Rhythm Map",
    "resultBadge": "STEP 2 • YOUR NEXT-CHAPTER PURPOSE & WEEKLY RHYTHM PLAN",
    "noteTitle": "My First Monthly Curiosity Experiment",
    "meterLabel": "Transition Structure & Vitality",
    "scriptTitle": "Identity-Expansion Affirmation",
    "stepsTitle": "3 Proven Moves for a Fulfilling Life Transition",
    "stickyTitle": "Want to map your 10-year values and future-self archetype?",
    "stickySub": "Take the free Future Self Test next",
    "stickyBtn": "Future Self →",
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
    "title": "은퇴·경력 전환·인생 2막 일상 리듬 & 의미 설계 맵 | DopaBrain",
    "metaDesc": "오랜 직장·학업·양육의 한 챕터를 마친 뒤 갑작스러운 공허함과 막막함이 찾아왔나요? 5가지 일상 구조·정체성 기둥을 점검하고 설레는 주간 리듬을 설계하세요.",
    "kicker": "은퇴·인생 2막 전환 · 일상 리듬 & 의미 설계 맵",
    "heroTitle": "은퇴·경력 전환·인생 2막 일상 리듬 & 의미 설계 맵",
    "heroLead": "오랜 직장·학업·양육의 한 챕터를 마친 뒤 갑작스러운 공허함과 막막함이 찾아왔나요? 5가지 일상 구조·정체성 기둥을 점검하고 설레는 주간 리듬을 설계하세요.",
    "chip1": "5가지 의미 기둥",
    "chip2": "주간 리듬 설계",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 현재 전환기 삶의 기둥 점검 (1 = 탄탄함, 5 = 비어 있음)",
    "step1Title": "새 챕터에서 가장 비어 있거나 새로 채우고 싶은 삶의 기둥은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 달 가볍게 시도해 보고 싶은 주간 호기심·취미·커뮤니티 활동 1가지 (100% 로컬):",
    "ctaBtn": "내 인생 2막 리듬·의미 설계 보기",
    "resultBadge": "2단계 • 인생 전환기 의미 및 주간 리듬 플랜",
    "noteTitle": "이번 달 시작할 첫 호기심 실험",
    "meterLabel": "전환기 일상 구조·활력 지수",
    "scriptTitle": "역할을 넘어 나를 확장하는 문장",
    "stepsTitle": "건강하고 활기찬 인생 전환을 여는 3단계",
    "stickyTitle": "10년 뒤 내가 그리는 가치관과 미래의 나 아키타입을 탐색해 볼까요?",
    "stickySub": "무료 미래의 나 테스트로 다음 챕터 방향성 확인하기",
    "stickyBtn": "미래의 나 →",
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
    "title": "退休与人生重大转折期目标及每周节律规划图 | DopaBrain",
    "heroTitle": "退休与人生重大转折期目标与节律地图",
    "heroLead": "结束多年工作、送走孩子独立或迎来空档转折期，突然觉得每天日子糊成一片缺少锚点？在本地审计5大结构与身份支柱，开启3个轻盈好玩的每周实验。",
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
    "metaDesc": "刚离开长年职业轨道、毕业、或步入空巢新阶段，突然觉得时间整块空出来却有些无所适从？在本地梳理5大人生结构支柱，搭建生动丰富的每周轻节律。",
    "kicker": "人生转折期 • 目标感与每周节律地图",
    "chip1": "5大意义支柱",
    "chip2": "每周生活节律",
    "step1Badge": "第 1 步 • 检视转折期当下的生活结构支柱（1 = 稳固，5 = 目前空缺）",
    "step1Title": "现在生活结构与身份感的哪一块显得最空旷或还没立住？",
    "step1Sub": "全部评估与下个月想试的小好奇计划仅保存在本地浏览器，绝无泄露。",
    "inputLabel": "选填：我这个月想试着固定每周做一次的1项小好奇、手作或社群活动（100%本地）：",
    "ctaBtn": "搭出我的下一篇章每周节律图",
    "resultBadge": "第 2 步 • 你的下一篇章意义感与每周节奏方案",
    "noteTitle": "我这个月的首个好奇心小实验",
    "meterLabel": "转折期结构与活力度",
    "scriptTitle": "拓展身份维度的肯定宣言",
    "stepsTitle": "让重大人生转折过得充实鲜活的3个稳健做法",
    "stickyTitle": "想顺便画一张未来十年的价值观与“未来自己”原型图吗？",
    "stickySub": "接下来体验免费的「未来自我」测试",
    "stickyBtn": "未来自我 →"
  },
  "ja": {
    "title": "定年・キャリア卒業・人生転機の「生きがい＆週間リズム」設計 | DopaBrain",
    "heroTitle": "定年・人生の大きな転機 目的＆週間リズム設計",
    "heroLead": "肩書きや役割を離れた直後、毎日がぼんやり繋がってしまう「空白期」に戸惑っていませんか？5つの柱をローカル整理し、体・人・好奇心の3つの週間アンカーを描きます。",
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
    "metaDesc": "長年の仕事・子育て・学校生活を一区切りし、急に手にした自由時間の中で少し心もとない気分になっていませんか？5つの生活構造の柱をローカル点検し生き生きした週間リズムを作成。",
    "kicker": "人生の節目 • 目的感＆週間リズムマップ",
    "chip1": "5つの生きがい柱",
    "chip2": "週間リズム設計",
    "step1Badge": "STEP 1 • 人生転機における生活構造の充実度を確認（1 = 充実、5 = 今空いている）",
    "step1Title": "今、生活のリズムやアイデンティティで一番手薄に感じる部分はどこですか？",
    "step1Sub": "回答や計画メモはお使いのブラウザ内のみで処理されます。",
    "inputLabel": "任意：今月試してみたい週1の好奇心・創作・コミュニティ活動1つ（100%ローカル）：",
    "ctaBtn": "次のステージの週間リズムを作る",
    "resultBadge": "STEP 2 • 新しい章の生きがい＆週間リズム計画",
    "noteTitle": "今月の小さな好奇心プロトタイプ",
    "meterLabel": "転機の生活構造＆活力スコア",
    "scriptTitle": "役割を超えた自分のための肯定フレーズ",
    "stepsTitle": "充実したライフ・トランジションを築く3つの動き",
    "stickyTitle": "10年後の価値観や「未来の自分」タイプも一緒に描いてみませんか？",
    "stickySub": "無料の未来の自分診断へ",
    "stickyBtn": "未来の自分 →"
  },
  "es": {
    "title": "Mapa de Propósito y Ritmo en Jubilación y Grandes Cambios | DopaBrain",
    "metaDesc": "¿Saliendo de una carrera larga o entrando en una etapa nueva y te sientes sin ancla? Audita 5 pilares de identidad en local y diseña un ritmo semanal vivo.",
    "kicker": "GRAN TRANSICIÓN VITAL • MAPA DE PROPÓSITO Y RITMO",
    "heroTitle": "Mapa de Propósito en Jubilación y Cambios Vitales",
    "heroLead": "¿Cambiando de etapa tras años de rutina fija y sintiendo un vacío inesperado? Evalúa 5 pilares de estructura e identidad en tu navegador y diseña una semana con sentido.",
    "chip1": "5 Pilares de Sentido",
    "chip2": "Mapa Semanal",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TUS PILARES DE TRANSICIÓN (1 = FIRME, 5 = FALTA AHORA)",
    "step1Title": "¿Qué anclas de tu estructura semanal se sienten más difusas hoy?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: 1 curiosidad, oficio o grupo semanal que quiero probar este mes (100% local):",
    "ctaBtn": "Crear Mi Mapa de Ritmo y Propósito",
    "resultBadge": "PASO 2 • TU PLAN SEMANAL DE PROPÓSITO PARA LA NUEVA ETAPA",
    "noteTitle": "Mi Primer Experimento Mensual de Curiosidad",
    "meterLabel": "Estructura y Vitalidad en la Transición",
    "scriptTitle": "Afirmación de Identidad en Expansión",
    "stepsTitle": "3 Pasos Comprobados para una Transición Vital Plena",
    "stickyTitle": "¿Quieres mapear tus valores a 10 años y tu arquetipo futuro?",
    "stickySub": "Haz gratis el Test de tu Yo Futuro",
    "stickyBtn": "Yo Futuro →",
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
    "title": "Mapa de Propósito e Ritmo na Aposentadoria e Mudanças | DopaBrain",
    "metaDesc": "Saindo de uma carreira longa ou entrando em uma nova fase sem chão? Audite 5 pilares de estrutura e identidade no navegador e desenhe um ritmo semanal vivo.",
    "kicker": "GRANDE TRANSIÇÃO DE VIDA • MAPA DE PROPÓSITO E RITMO",
    "heroTitle": "Mapa de Propósito na Aposentadoria e Mudanças de Vida",
    "heroLead": "Encerrando um ciclo longo e sentindo os dias sem âncora inesperadamente? Avalie 5 pilares de estrutura e identidade localmente e crie um ritmo semanal vibrante.",
    "chip1": "5 Pilares de Sentido",
    "chip2": "Mapa Semanal",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • REVISE SEUS PILARES DE TRANSIÇÃO (1 = FIRME, 5 = EM FALTA)",
    "step1Title": "Quais âncoras da sua rotina semanal parecem mais soltas agora?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: 1 curiosidade, ofício ou grupo semanal que quero testar este mês (100% local):",
    "ctaBtn": "Montar Meu Mapa de Ritmo e Propósito",
    "resultBadge": "PASSO 2 • SEU PLANO SEMANAL PARA O PRÓXIMO CAPÍTULO",
    "noteTitle": "Meu Primeiro Experimento Mensal de Curiosidade",
    "meterLabel": "Estrutura e Vitalidade na Transição",
    "scriptTitle": "Afirmação de Identidade em Expansão",
    "stepsTitle": "3 Passos Comprovados para uma Transição de Vida Plena",
    "stickyTitle": "Quer mapear valores de 10 anos e seu arquétipo do futuro?",
    "stickySub": "Faça grátis o Teste do Eu do Futuro",
    "stickyBtn": "Eu do Futuro →",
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
    "title": "Ruhestand & Lebensübergang: Sinn- & Wochenrhythmus | DopaBrain",
    "heroTitle": "Sinn- & Wochenrhythmus nach Beruf, Schule oder Umbruch",
    "heroLead": "Die alte Rolle fällt weg und jeder Tag verschwimmt ohne festen Takt? Analysiere 5 Lebenssäulen lokal und setze 3 leichte Wochen-Anker.",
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
    "metaDesc": "Nach langer Berufslaufbahn, Studium oder Empty-Nest plötzlich orientierungslos? Prüfe 5 Lebensstruktur-Säulen lokal und gestalte einen lebendigen Wochenrhythmus.",
    "kicker": "GROSSER LEBENSWANDEL • SINN- & WOCHENRHYTHMUS",
    "chip1": "5 Sinn-Säulen",
    "chip2": "Wochen-Rhythmus",
    "step1Badge": "SCHRITT 1 • LEBENS-SÄULEN IM ÜBERGANG PRÜFEN (1 = STARK, 5 = FEHLEND)",
    "step1Title": "Welche Alltags-Anker fühlen sich im neuen Kapitel noch am offensten an?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: 1 wöchentliche Neugier, Handarbeit oder Runde diesen Monat (100 % lokal):",
    "ctaBtn": "Meinen nächsten Kapitel-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN SINN- & WOCHENRHYTHMUS-PLAN",
    "noteTitle": "Mein erstes Monats-Neugier-Experiment",
    "meterLabel": "Übergangs-Struktur & Vitalität",
    "scriptTitle": "Satz zur Erweiterung deiner Identität",
    "stepsTitle": "3 bewährte Schritte für einen erfüllenden Lebensübergang",
    "stickyTitle": "Willst du dein 10-Jahres-Werteprofil & Zukunfts-Ich entdecken?",
    "stickySub": "Starte den kostenlosen Zukunfts-Ich-Test",
    "stickyBtn": "Zukunfts-Ich →"
  },
  "fr": {
    "title": "Retraite & Grande Transition : Carte de Sens et Rythme | DopaBrain",
    "heroTitle": "Carte de Sens & Rythme pour Retraite et Nouveau Chapitre",
    "heroLead": "Les journées se ressemblent sans l’ancienne structure ? Auditez 5 piliers en local et posez 3 repères légers (corps, lien, curiosité) dès ce mois-ci.",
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
    "metaDesc": "Fin d’une longue carrière, diplôme ou nid vide avec une sensation de flottement inattendue ? Auditez 5 piliers en local et bâtissez un rythme hebdomadaire vivant.",
    "kicker": "GRANDE TRANSITION DE VIE • CARTE DE SENS & RYTHME",
    "chip1": "5 piliers de sens",
    "chip2": "Rythme hebdo",
    "step1Badge": "ÉTAPE 1 • ÉVALUER VOS PILIERS ACTUELS (1 = SOLIDE, 5 = VACANT)",
    "step1Title": "Quels repères de structure ou d’identité semblent encore flous aujourd’hui ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : 1 curiosité, pratique ou groupe hebdomadaire à tester ce mois-ci (100 % local) :",
    "ctaBtn": "Construire le rythme de mon nouveau chapitre",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE SENS & RYTHME HEBDOMADAIRE",
    "noteTitle": "Ma première expérience curiosité du mois",
    "meterLabel": "Vitalité & structure de transition",
    "scriptTitle": "Affirmation d’ouverture d’identité",
    "stepsTitle": "3 repères éprouvés pour réussir une grande transition de vie",
    "stickyTitle": "Envie d’explorer vos valeurs à 10 ans et votre Moi Futur ?",
    "stickySub": "Faites le test Moi Futur gratuit ensuite",
    "stickyBtn": "Moi Futur →"
  },
  "ru": {
    "title": "Карта смысла и ритма при смене этапа жизни | DopaBrain",
    "heroTitle": "Карта смысла и ритма при смене этапа жизни",
    "heroLead": "Соберите новые опоры — движение, общение и любопытство — для следующей главы.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "रिटायरमेंट व लाइफ-ट्रांज़िशन पर्पज़ मैप | DopaBrain",
    "heroTitle": "रिटायरमेंट व लाइफ-ट्रांज़िशन पर्पज़ मैप",
    "heroLead": "जीवन के नए अध्याय में दिनचर्या, समुदाय और जिज्ञासा के 3 स्तंभ तैयार करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Peta Ritme & Makna Masa Pensiun & Transisi | DopaBrain",
    "heroTitle": "Peta Ritme & Makna Masa Pensiun & Transisi",
    "heroLead": "Bangun kembali rutinitas, komunitas, dan rasa ingin tahu di babak baru hidup Anda.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Emeklilik ve Yaşam Geçişi Amaç Haritası | DopaBrain",
    "heroTitle": "Emeklilik ve Yaşam Geçişi Amaç Haritası",
    "heroLead": "Yeni yaşam dönemlerinde rutin, topluluk ve merak sütunlarını güvenle kurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "unstructured_week",
    "en": "Unstructured Days — Every day blending together with zero anchor times or weekly rhythm",
    "ko": "구조 없는 하루 — 요일 구분 없이 매일 비슷한 흐름으로 흘러가 활력이 떨어짐",
    "zh": "日子糊成一团没锚点——周一到周日全都长得一样，缺少固定起床与出门节奏",
    "ja": "曜日感のない日々 — 月曜から日曜まで全部同じに見え、決まったリズムがない",
    "de": "Unstrukturierte Tage — Alle Wochentage verschwimmen ohne fixe Ankerzeiten",
    "fr": "Semaines sans structure — Tous les jours se confondent sans repères horaires",
    "es": "Días Sin Estructura — Jornadas que se mezclan entre sí sin horarios ancla ni ritmo semanal",
    "pt": "Dias Sem Estrutura — Semanas se misturando sem horários âncora nem cadência fixa"
  },
  {
    "id": "role_identity_gap",
    "en": "Title/Role Identity Gap — Feeling unsure how to introduce yourself without your former job or role",
    "ko": "역할·직함 공백 — 예전 직함이나 역할 없이 나를 어떻게 정의할지 낯섦",
    "zh": "头衔角色脱掉后的空落——离开原来岗位或身份后，一时不知怎么介绍自己",
    "ja": "肩書き喪失の戸惑い — 元の仕事や役割抜きで自分をどう紹介すればいいか迷う",
    "de": "Rollen-Lücke — Unsicher sein, wie man sich ohne alten Berufstitel vorstellt",
    "fr": "Vide de statut — Ne plus trop savoir comment se présenter sans l’ancien rôle",
    "es": "Vacío de Título o Rol — Dudar cómo presentarte sin tu antiguo cargo o papel principal",
    "pt": "Vazio de Título ou Papel — Dúvida sobre como se apresentar sem o antigo cargo"
  },
  {
    "id": "built_in_community",
    "en": "Lost Built-In Community — Missing casual everyday chats with colleagues, classmates, or parents",
    "ko": "자동 커뮤니티 상실 — 매일 마주치던 동료·이웃과의 소소한 대화가 사라짐",
    "zh": "自带社交圈突然散场——想念以前每天顺便和同事、同学或熟人的自然闲聊",
    "ja": "自然な居場所の消失 — 同僚や仲間と毎日何気なく交わしていた雑談が恋しい",
    "de": "Verlorene Alltags-Runde — Das beiläufige Plaudern mit Kollegen oder Mitschülern fehlt",
    "fr": "Communauté intégrée perdue — Manquer des échanges simples du quotidien au travail",
    "es": "Pérdida de Comunidad Cotidiana — Echar de menos charlas espontáneas con colegas o entorno",
    "pt": "Perda de Comunidade Diária — Falta das conversas casuais com colegas e equipe"
  },
  {
    "id": "curiosity_rust",
    "en": "Paused Curiosity — Years of busy duty left little practice exploring hobbies just for joy",
    "ko": "호기심 휴면 — 바쁜 의무에 치여 순수한 즐거움으로 배우는 감각이 무뎌짐",
    "zh": "好奇心生锈多年——忙于责任太久，早就生疏了纯粹出于喜欢去探索新爱好的习惯",
    "ja": "好奇心のサビつき — 義務に追われすぎて「ただ楽しむための趣味」を忘れている",
    "de": "Eingerostete Neugier — Zu lange nur Pflichten erfüllt statt zweckfreie Freude zu üben",
    "fr": "Curiosité rouillée — Trop d’années de devoir ont fait oublier le plaisir gratuit d’explorer",
    "es": "Curiosidad en Pausa — Años de deber dejando poca práctica en hobbies solo por placer",
    "pt": "Curiosidade em Pausa — Anos de obrigações deixando pouca prática em hobbies só por prazer"
  },
  {
    "id": "contribution_spark",
    "en": "Contribution Hunger — Wanting a light, meaningful way to share experience or help others",
    "ko": "기여 감각 갈증 — 내 경험이나 손길이 누군가에게 도움이 되는 작은 통로가 필요함",
    "zh": "渴望轻盈的贡献感——想找个不累却有意义的方式分享经验或帮助别人",
    "ja": "貢献したい渇望 — 負担にならず意味を感じられる形で経験や知恵を誰かに役立てたい",
    "de": "Wunsch beizutragen — Auf leichte, sinnvolle Art Erfahrung teilen oder helfen wollen",
    "fr": "Envie d’être utile — Chercher une façon légère et sensée de partager ou aider",
    "es": "Hambre de Contribución — Desear una forma ligera de compartir experiencia o ayudar a otros",
    "pt": "Vontade de Contribuir — Desejo de um jeito leve de compartilhar vivência ou ajudar outros"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Wide-Open Blank Canvas — Install 3 Light Weekly Anchors (Body, People, Curiosity)",
      "D": "Transition research (Bridges, 2004; Harvard Study of Adult Development) shows the \"neutral zone\" between old and new chapters feels awkward for almost everyone. Installing just 3 gentle recurring weekly anchors—movement, one community touchpoint, and one playful curiosity—brings vitality back quickly.",
      "S": "\"I don’t need a grand 10-year master plan today—I’m running small, curious 30-day experiments to see what lights me up.\"",
      "L": [
        "Anchor 3 recurring weekly touchpoints on your calendar: 1 movement ritual, 1 social group/coffee, 1 curiosity/learning hour.",
        "Treat the next 90 days as low-pressure \"prototyping\"—keep what energizes you, drop what doesn’t.",
        "Reach out to 1 local club, volunteer circle, or peer class where faces become familiar weekly."
      ]
    },
    "ko": {
      "T": "넓은 전환기 백지 — \"신체·사람·호기심\" 3가지 가벼운 주간 앵커부터 심어 보세요",
      "D": "하버드 성인발달 연구와 전환기 심리학(Bridges)에 따르면 큰 역할이 끝난 직후의 \"중립 지대\"는 누구나 어색하고 공허합니다. 완벽한 사명을 찾기보다 \"움직임·사람·호기심\" 3가지 가벼운 주간 앵커만 심으면 활력이 빠르게 돌아옵니다.",
      "S": "\"오늘 거창한 10년 계획이 다 필요하지 않아. 앞으로 30일간 나를 미소 짓게 만드는 작은 호기심 실험부터 가볍게 해볼게.\"",
      "L": [
        "주간 달력에 딱 3개 앵커를 심으세요: 규칙적 움직임 1개, 주 1회 대면 모임/커피, 순수 호기심 배움 1시간.",
        "앞으로 90일은 정답 찾기가 아닌 \"가벼운 실험 기간\"으로 두고 재밌는 것만 남기세요.",
        "매주 같은 얼굴을 자연스레 마주치는 동네 걷기·동호회·봉사·강좌 중 1곳을 탐색해 보세요."
      ]
    },
    "zh": {
      "T": "全新开阔空白画布 — 先立下3个轻松每周锚点（身体、人群、小好奇）",
      "D": "人生过渡期研究（Bridges 2004; 哈佛成人发展研究）证实：旧章节结束与新章节定型之间的「中性过渡区」几乎人人都会觉得无所适从。只要先设3个温柔的每周循环锚点——身体运动、1个社群见面、1小时好奇学习——活力很快就会回到生活里。",
      "S": "“今天根本不需要急着写出宏伟的十年总规划——接下来30天我只做几个轻松好玩的小实验，看看什么事最让我眼睛发光。”",
      "L": [
        "在日历上先固定好3个每周循环锚点：1次身体活动、1次线下兴趣/咖啡碰面、1小时好奇新尝试。",
        "把未来90天当成零压力「生活原型测试期」——做完觉得精神饱满的留下，觉得消耗的果断换掉。",
        "挑1个能每周固定看见同一批熟面孔的地方社区兴趣班、志愿团队或同好小组迈出第一步。"
      ]
    },
    "ja": {
      "T": "真っ白なキャンバス期 — 「体・人・好奇心」3つのゆるい週間アンカーを置く",
      "D": "トランジション研究（ブリッジズ）やハーバード成人発達研究が示す通り、古い章と新しい章の間の「ニュートラル・ゾーン」は誰もが宙ぶらりんに感じます。毎週決まった3つの小さな予定（運動・人の集まり・学び）を置くだけで活力は急速に戻ります。",
      "S": "「今すぐ立派な10年計画なんて要らない。まずは心が少しワクワクするものを見つける30日間の気楽な実験期間にしよう。」",
      "L": [
        "カレンダーに毎週3つの定期予定を置く：①運動習慣 ②リアルな集まり・お茶 ③好奇心の1時間。",
        "これからの90日間をノープレッシャーな「試作期間」とし、元気が湧くものを残し合わないものは手放す。",
        "毎週同じ顔ぶれと挨拶できる地域のサークル・ボランティア・趣味講座を1つだけ試してみる。"
      ]
    },
    "de": {
      "T": "Offene Leinwand — 3 leichte Wochen-Anker setzen (Bewegung, Menschen, Neugier)",
      "D": "Übergangsforschung (Bridges; Harvard Study) zeigt: Die „neutrale Zone“ zwischen zwei Kapiteln fühlt sich für fast alle erst seltsam leer an. Schon 3 kleine Wochen-Fixpunkte bringen Vitalität zurück.",
      "S": "„Ich brauche heute keinen riesigen 10-Jahres-Plan – ich starte 30-Tage-Miniversuche und schaue, was mir Freude macht.“",
      "L": [
        "3 wiederkehrende Termine im Kalender setzen: 1× Bewegung, 1× gesellige Runde/Kaffee, 1× Neugier-Stunde.",
        "Die nächsten 90 Tage als lockeres „Prototyping“ sehen – behalten, was Energie schenkt.",
        "Einen lokalen Kurs, Verein oder Ehrenamtskreis testen, wo man wöchentlich vertraute Gesichter sieht."
      ]
    },
    "fr": {
      "T": "Grande toile blanche — Posez 3 repères hebdomadaires doux (Corps, Lien, Curiosité)",
      "D": "Bridges (2004) et l’étude de Harvard montrent que la « zone neutre » entre deux chapitres déstabilise presque tout le monde. Installer 3 petits rendez-vous réguliers suffit à relancer l’élan.",
      "S": "« Pas besoin d’un grand plan à 10 ans aujourd’hui — je lance de petits essais curieux sur 30 jours pour voir ce qui m’anime. »",
      "L": [
        "Fixez 3 rendez-vous chaque semaine : 1 rituel de mouvement, 1 rencontre/café régulier, 1 heure de découverte.",
        "Voyez les 90 prochains jours comme des essais sans enjeu : gardez ce qui nourrit, laissez le reste.",
        "Rejoignez un atelier, club ou groupe bénévole où retrouver les mêmes visages chaque semaine."
      ]
    },
    "es": {
      "T": "Lienzo en Blanco — Instala 3 Anclas Semanales Ligeras (Cuerpo, Gente, Curiosidad)",
      "D": "Estudios de transición (Bridges, 2004; Harvard Study of Adult Development) muestran que la \"zona neutral\" entre etapas se siente extraña para casi todos. Fijar 3 citas semanales suaves —movimiento, un grupo y una curiosidad— devuelve vitalidad rápido.",
      "S": "\"No necesito un gran plan maestro de 10 años hoy: estoy haciendo pequeños experimentos curiosos de 30 días.\"",
      "L": [
        "Fija 3 citas semanales recurrentes: 1 ritual físico, 1 grupo social o café, 1 hora de aprendizaje lúdico.",
        "Trata los próximos 90 días como \"prototipos\" sin presión: quédate con lo que te da energía y suelta lo que no.",
        "Acércate a 1 club local, voluntariado o taller donde las caras se vuelvan conocidas semana a semana."
      ]
    },
    "pt": {
      "T": "Tela em Branco — Instale 3 Âncoras Semanais Leves (Corpo, Pessoas, Curiosidade)",
      "D": "Estudos de transição (Bridges, 2004; Harvard Study of Adult Development) mostram que a \"zona neutra\" entre capítulos parece estranha para quase todos. Fixar 3 compromissos leves semanais devolve vitalidade rápido.",
      "S": "\"Não preciso de um plano grandioso de 10 anos hoje — estou rodando pequenos experimentos curiosos de 30 dias.\"",
      "L": [
        "Fixe 3 pontos semanais no calendário: 1 ritual físico, 1 café ou grupo social, 1 hora de curiosidade/ofício.",
        "Encare os próximos 90 dias como \"prototipagem\" sem pressão: fique com o que dá energia e solte o resto.",
        "Procure 1 clube local, voluntariado ou turma onde os rostos fiquem familiares toda semana."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Emerging Rhythm — Add One Generous Contribution or Creative Project",
      "D": "Your weekly cadence is taking shape nicely. Adding one small outlet where your curiosity or hard-won experience helps someone else turns comfort into deep fulfillment.",
      "S": "\"My curiosity and lived wisdom have plenty of fresh ways to matter.\"",
      "L": [
        "Pick one 4-week mini-project (garden, memoir notes, craft, mentoring, or local walk map).",
        "Protect slow mornings alongside your structured social days.",
        "Notice which weekly activities leave you genuinely energized afterward."
      ]
    },
    "ko": {
      "T": "리듬 형성 중 — 작은 기여 또는 창작 프로젝트 1개로 깊이를 더해 보세요",
      "D": "일상 리듬이 보기 좋게 잡혀가고 있습니다. 내 경험이나 손길이 작게라도 세상에 닿는 창구 1개를 더하면 편안함이 깊은 보람으로 확장됩니다.",
      "S": "\"내가 쌓아온 경험과 호기심이 빛날 새로운 무대는 여전히 많다.\"",
      "L": [
        "4주짜리 작은 미니 프로젝트 1개(글쓰기·식물·공예·멘토링·동네 탐방)를 정해 보세요.",
        "약속이 있는 날과 여유로운 느린 아침의 균형을 지켜 나가세요.",
        "활동을 마친 뒤 진짜 에너지가 채워지는 항목을 가볍게 기록해 두세요."
      ]
    },
    "zh": {
      "T": "节奏正在成形 — 加上1件利他分享或个人创作小项目",
      "D": "每周作息已颇具雏形，再挑一件能把你的好奇心或人生经验拿出来点亮别人的小项目，舒心立刻升华为深层满足感。",
      "S": "“我的好奇心与多年积累的阅历，还有无数崭新的方式能发挥光热。”",
      "L": [
        "挑1个为期4周的迷你小项目（阳台园艺、回忆散文笔记、手工艺、带新人或城市漫步地图）。",
        "在有社交安排的日子之外继续保护好悠闲缓慢的清晨时光。",
        "留意每周哪几项活动做完让你浑身发热有神，而不是更累。"
      ]
    },
    "ja": {
      "T": "リズムが芽生えた時期 — 誰かの役に立つ小さな創作や貢献を1つ足す",
      "D": "週のペースが整い始めています。自分の興味や経験が誰かの笑顔に繋がる小さな活動を足すと充実感が一気に深まります。",
      "S": "「私の好奇心とこれまでの知恵には、新しく輝く場がまだまだある。」",
      "L": [
        "4週間だけのミニプロジェクトを選ぶ（園芸・エッセイ・手芸・経験シェア・街歩きマップ作り）。",
        "人との予定を入れないゆったりした朝の時間もバランスよく守る。",
        "終えた後に本当に元気が湧いている活動がどれか記録してみる。"
      ]
    },
    "de": {
      "T": "Wachsender Rhythmus — Ein kleines Kreativ- oder Beitragsprojekt ergänzen",
      "D": "Dein Takt formt sich schön. Ein kleines Projekt, bei dem Erfahrung anderen nützt, vertieft die Zufriedenheit.",
      "S": "„Meine Neugier und Lebenserfahrung haben noch viele schöne Wege zu wirken.“",
      "L": [
        "Ein 4-Wochen-Miniprojekt wählen (Garten, Erinnerungen aufschreiben, Handwerk, Mentoring).",
        "Neben sozialen Terminen ruhige Vormittage schützen.",
        "Beobachten, welche Aktivitäten dich nachhaltig beleben."
      ]
    },
    "fr": {
      "T": "Rythme en émergence — Ajoutez un petit projet créatif ou utile",
      "D": "Votre cadence prend forme ; ajouter une petite piste où votre expérience aide quelqu’un apporte un sens profond.",
      "S": "« Ma curiosité et mon vécu ont encore mille façons d’être utiles et vivants. »",
      "L": [
        "Choisissez un mini-projet de 4 semaines (jardin, carnet de récits, artisanat, mentorat).",
        "Protégez des matins tranquilles à côté de vos rendez-vous sociaux.",
        "Observez quelles activités vous laissent vraiment rechargé(e)."
      ]
    },
    "es": {
      "T": "Ritmo Emergente — Suma una Contribución Generosa o Proyecto Creativo",
      "D": "Tu cadencia semanal toma buena forma. Agregar un espacio donde tu curiosidad o experiencia ayuden a alguien convierte la comodidad en plenitud.",
      "S": "\"Mi curiosidad y sabiduría vivida tienen muchas formas nuevas de importar.\"",
      "L": [
        "Elige un mini-proyecto de 4 semanas (huerto, notas de memoria, oficio, mentoría o rutas a pie).",
        "Protege mañanas tranquilas junto a tus días sociales estructurados.",
        "Observa qué actividades semanales te dejan genuinamente energizado."
      ]
    },
    "pt": {
      "T": "Ritmo Surgindo — Adicione uma Contribuição Generosa ou Projeto Criativo",
      "D": "Sua cadência semanal está tomando forma. Somar um canal em que sua vivência ajuda alguém transforma conforto em realização.",
      "S": "\"Minha curiosidade e experiência vivida têm muitos jeitos novos de importar.\"",
      "L": [
        "Escolha um miniprojeto de 4 semanas (horta, memórias, artesanato, mentoria ou caminhadas).",
        "Proteja manhãs tranquilas ao lado dos seus dias sociais.",
        "Repare quais atividades deixam você genuinamente energizado."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Vibrant Next Chapter — Rich Autonomy, Connection & Meaning",
      "D": "You have turned transition into genuine renewal. Keep staying curious and nurturing the friendships that bring warmth to each season.",
      "S": "\"Every new chapter is an invitation to stay curious, connected, and alive.\"",
      "L": [
        "Keep refreshing one seasonal curiosity every few months.",
        "Share your rhythm and encouragement with friends entering their own transitions.",
        "Savor the freedom to spend time on what genuinely matters most."
      ]
    },
    "ko": {
      "T": "활기찬 인생 2막 — 자율성·연결·의미가 풍성하게 어우러져 있습니다",
      "D": "삶의 전환기를 진정한 새로움으로 멋지게 꽃피우고 계십니다. 지금의 호기심과 따뜻한 사람 관계를 계속 가꾸어 나가세요.",
      "S": "\"인생의 매 새로운 챕터는 여전히 호기심 있고 따뜻하게 살아갈 수 있는 초대장이다.\"",
      "L": [
        "계절마다 작은 새로운 호기심 하나씩을 계속 초대해 보세요.",
        "비슷한 전환기를 앞둔 지인들에게 당신의 여유와 지혜를 나누어 주세요.",
        "진짜 소중한 것들에 시간을 쓸 수 있는 지금의 자유를 마음껏 누리세요."
      ]
    },
    "zh": {
      "T": "生机勃勃的新篇章 — 自由、连接与意义兼得",
      "D": "你把人生转折过成了真正焕新的季节，继续保持这份好奇与温暖长存的友谊。",
      "S": "“每一个新篇章，都是继续保持好奇、保持连接与热爱的请柬。”",
      "L": [
        "每过几个月给自己刷新1个随季节变化的小好奇。",
        "把你找到好节奏的经验与鼓励分享给刚进入转折期的老友。",
        "好好品味能亲手决定把时间花在真正大事上的自由。"
      ]
    },
    "ja": {
      "T": "実り豊かな新章 — 自律・繋がり・生きがいが充実",
      "D": "人生の転機を見事な再生の季節に変えられています。これからも好奇心と温かいご縁を大切に。",
      "S": "「新しい章はどれも、好奇心と繋がりを持って生き続けるための招待状。」",
      "L": [
        "季節ごとに1つだけ新しい小さな好奇心を更新し続ける。",
        "これから節目を迎える友人にあなたの心地よいリズムと励ましを分かち合う。",
        "本当に大切なものに時間を使える自由を存分に味わう。"
      ]
    },
    "de": {
      "T": "Lebendiges neues Kapitel — Autonomie, Nähe & Sinn",
      "D": "Du hast den Übergang in echte Erneuerung verwandelt.",
      "S": "„Jedes neue Kapitel ist eine Einladung, neugierig und verbunden zu bleiben.“",
      "L": [
        "Alle paar Monate eine neue saisonale Neugier auffrischen.",
        "Freunden in eigenen Umbrüchen Mut mit deinem Beispiel machen.",
        "Die Freiheit genießen, Zeit in wirklich Wesentliches zu investieren."
      ]
    },
    "fr": {
      "T": "Nouveau chapitre vibrant — Liberté, liens et sens",
      "D": "Vous avez transformé cette transition en vrai renouveau.",
      "S": "« Chaque chapitre est une invitation à rester curieux, relié et vivant. »",
      "L": [
        "Renouvelez une petite curiosité de saison tous les quelques mois.",
        "Partagez votre élan aux amis qui abordent leur propre transition.",
        "Savourez la liberté de consacrer votre temps à l’essentiel."
      ]
    },
    "es": {
      "T": "Nueva Etapa Vibrante — Autonomía, Conexión y Sentido",
      "D": "Has convertido el cambio en renovación auténtica. Sigue cultivando curiosidad y amistades que dan calidez a cada temporada.",
      "S": "\"Cada etapa nueva es una invitación a seguir curioso, conectado y vivo.\"",
      "L": [
        "Renueva una curiosidad estacional cada pocos meses.",
        "Comparte tu ritmo y ánimo con amigos que empiezan sus propias transiciones.",
        "Disfruta la libertad de dedicar tiempo a lo que realmente importa."
      ]
    },
    "pt": {
      "T": "Próximo Capítulo Vibrante — Autonomia, Conexão e Sentido",
      "D": "Você transformou mudança em renovação real. Continue nutrindo curiosidade e amizades em cada fase.",
      "S": "\"Cada novo capítulo é um convite para seguir curioso, conectado e vivo.\"",
      "L": [
        "Renove uma curiosidade sazonal a cada poucos meses.",
        "Compartilhe seu ritmo com amigos que também mudam de fase.",
        "Aproveite a liberdade de investir tempo no que mais importa."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_next_chapter_map_v1";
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
      window.gtag('event', "next_chapter_map_complete", {
        tool_slug: "retirement-transition-purpose-map",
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
      var shareUrl = "https://dopabrain.com/portal/tools/retirement-transition-purpose-map.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "retirement-transition-purpose-map",
        filename: "dopabrain-retirement-transition-purpose-map-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#f59e0b",
        accent2: "#14b8a6"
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
