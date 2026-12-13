/* Social Anxiety & CBT Exposure Ladder Builder
 * 100% browser-local, SUDS 0-100 sorting, XSS-safe (textContent only), 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
    en: {
      title: 'Social Anxiety & CBT Exposure Ladder Builder | DopaBrain',
      metaDesc: 'Free 12-language CBT Social Anxiety Exposure Ladder Builder. Rate 6 social situations (0-100 SUDS) locally and get your gentle, step-by-step confidence ladder.',
      skip: 'Skip to Exposure Ladder Builder', back: '← Mental Wellness Lab', langLabel: 'Language:',
      kicker: 'CBT GRADED CONFIDENCE LAB', heroTitle: 'Social Anxiety Exposure Ladder Builder',
      heroLead: 'Stop throwing yourself into the deep end. Rate 6 everyday social situations from 0 to 100 (SUDS) and get your personal graded CBT exposure hierarchy sorted from easiest win to stretch goal.',
      chip1: '0–100 SUDS Scale', chip2: 'Sorted Step-by-Step', chip3: '100% Private (Local)',
      step1Badge: 'STEP 1 • RATE EACH SITUATION (SUDS 0–100)',
      step1Title: 'How intense does each social situation feel today?',
      step1Sub: '0 = totally calm, 100 = peak overwhelm. Your numbers stay strictly on this device.',
      repLabel: 'Optional: Name 1 gentle social rep you are willing to try this week (100% local):',
      buildBtn: 'Sort My Graded Confidence Ladder', resetBtn: 'Reset',
      resultBadge: 'STEP 2 • YOUR CBT CONFIDENCE HIERARCHY',
      repBoxTitle: 'My Chosen Gentle Practice Rep',
      ladderTitle: 'Your Sorted Exposure Ladder (Easiest First → Stretch Goal)',
      anchorTitle: '30-Second Pre-Entry Spotlight Shift',
      storyBtn: 'Save 1080×1920 Ladder Card (PNG)', copyBtn: 'Copy Ladder Summary', shareBtn: 'Share Tool',
      bridgeRsdTitle: 'RSD Coping Audit', bridgeRsdDesc: 'Cool down sharp fear of awkwardness or rejection in 90 seconds.',
      bridgeBatTitle: 'Social Battery Calculator', bridgeBatDesc: 'Plan quiet decompression time and a polite early-exit line.',
      bridgeVagalTitle: 'Vagal Nervous System Reset', bridgeVagalDesc: 'Lower heart rate before walking into a room with 60s cyclic sighing.',
      faqTitle: 'Frequently Asked Questions', refTitle: 'Psychological Frameworks & References',
      discTitle: 'Editorial Self-Reflection Disclaimer:',
      discText: 'This CBT exposure ladder builder is an educational confidence-planning aid, not clinical therapy or medical diagnosis.',
      privacy: 'Privacy Policy', terms: 'Terms',
      stickyTitle: 'Heart racing before a social event?',
      stickySub: 'Use our 60-second Vagal Reset & Physiological Sigh pacer',
      stickyBtn: 'Vagal Reset →',
      copied: 'Exposure ladder summary copied!', shared: 'Tool link copied!', savedCard: '1080×1920 Confidence Ladder Card saved!',
      verdictTitle: 'Start on Rung #1 — Train Safety Through Small Reps',
      verdictDescTemplate: 'Your average SUDS rating is {avg}/100. Repeat your easiest 1–2 rungs twice this week until distress drops by half before climbing to the next rung.',
      anchorQuote: '"Other people are mostly thinking about themselves, not grading me. My only goal is curiosity—not a flawless performance."',
      cardBadge: 'CBT CONFIDENCE LADDER', cardHeadlinePrefix: 'Rung #1: ', cardSub: 'Gentle Step-by-Step SUDS Hierarchy', cardStartLabel: 'Start SUDS', cardStretchLabel: 'Stretch'
    },
    ko: {
      title: '사회불안 CBT 점진적 노출 사다리 빌더 (SUDS 0–100) | DopaBrain',
      metaDesc: '6가지 대인 상황의 긴장도(SUDS 0–100)를 로컬에서 평가하면 가장 부담 적은 1단계부터 도전 목표까지 나만의 CBT 자신감 사다리를 자동 정렬해 드립니다.',
      skip: '노출 사다리로 이동', back: '← 멘탈 웰니스 랩', langLabel: '언어:',
      kicker: 'CBT 점진적 자신감 사다리', heroTitle: '사회불안 노출 사다리 빌더',
      heroLead: '무작정 큰 자리에 뛰어들지 마세요. 일상적인 대인 상황 6가지를 0~100점(SUDS)으로 평가하면 가장 편안한 첫 계단부터 단계별 CBT 자신감 사다리를 자동으로 정렬해 드립니다.',
      chip1: '0–100 SUDS 척도', chip2: '자동 단계 정렬', chip3: '100% 로컬 비공개',
      step1Badge: '1단계 • 상황별 긴장도 평가 (SUDS 0–100)',
      step1Title: '각 대인 상황이 지금 얼마나 긴장되나요?',
      step1Sub: '0 = 완전히 편안함, 100 = 극도의 긴장. 모든 점수는 내 기기 안에서만 처리됩니다.',
      repLabel: '선택: 이번 주 가볍게 시도할 초소형 대인 연습 1가지 (100% 로컬):',
      buildBtn: '나만의 자신감 사다리 자동 정렬하기', resetBtn: '초기화',
      resultBadge: '2단계 • 나의 맞춤형 CBT 점진적 노출 사다리',
      repBoxTitle: '이번 주 나의 가벼운 대인 연습 1가지',
      ladderTitle: '자동 정렬된 자신감 사다리 (가장 쉬움 → 도전 목표)',
      anchorTitle: '입장 전 30초 "조명 효과" 시선 전환 문장',
      storyBtn: '1080×1920 사다리 카드 저장 (PNG)', copyBtn: '사다리 요약 복사', shareBtn: '도구 공유',
      bridgeRsdTitle: '거절 민감성(RSD) 감사', bridgeRsdDesc: '어색함이나 평가에 대한 따가운 불안을 90초 안에 진정시킵니다.',
      bridgeBatTitle: '소셜 배터리 계산기', bridgeBatDesc: '모임 후 필요한 혼자만의 회복 시간과 정중한 귀가 멘트를 준비합니다.',
      bridgeVagalTitle: '미주신경·신경계 리셋', bridgeVagalDesc: '입장 전 60초 생리적 한숨 호흡으로 심박수를 빠르게 낮춥니다.',
      faqTitle: '자주 묻는 질문', refTitle: '심리학적 프레임워크 및 참고문헌',
      discTitle: '편집 및 자기성찰 안내:',
      discText: '본 CBT 노출 사다리 도구는 교육용 자기성찰 계획 도구이며 임상 치료나 의학적 진단이 아닙니다.',
      privacy: '개인정보처리방침', terms: '이용약관',
      stickyTitle: '모임 직전 심장이 빠르게 뛰나요?',
      stickySub: '60초 미주신경 리셋과 생리적 한숨 페이서로 먼저 진정하세요',
      stickyBtn: '신경계 리셋 →',
      copied: '노출 사다리 요약을 복사했습니다!', shared: '도구 링크를 복사했습니다!', savedCard: '1080×1920 자신감 사다리 카드를 저장했습니다!',
      verdictTitle: '1단계("가장 낮은 계단")부터 가볍게 성공 경험을 쌓으세요',
      verdictDescTemplate: '평균 긴장도는 {avg}/100입니다. 25~45점 구간의 계단을 주 2~3회 반복해 뇌가 "어색해도 안전하다"는 데이터를 쌓으면 다음 계단이 훨씬 쉬워집니다.',
      anchorQuote: '"사람들은 내가 생각하는 것보다 자기 자신에게 훨씬 더 집중해 있다. 완벽하게 말할 필요 없고, 호기심으로 질문 1개만 던지면 충분하다."',
      cardBadge: 'CBT 자신감 사다리', cardHeadlinePrefix: '1단계: ', cardSub: '부드러운 단계별 SUDS 계단', cardStartLabel: '시작 SUDS', cardStretchLabel: '도전 단계'
    },
    zh: {
      title: '社交焦虑 CBT 渐进暴露阶梯生成器 | DopaBrain',
      metaDesc: '免费12语言 CBT 社交焦虑渐进暴露阶梯工具。在本地对6种社交场景评分（SUDS 0-100），自动生成由浅入深的渐进式自信练习阶梯。',
      skip: '跳至暴露阶梯生成器', back: '← 心理健康实验室', langLabel: '语言：',
      kicker: 'CBT 渐进式自信实验室', heroTitle: '社交焦虑暴露阶梯生成器',
      heroLead: '别一开始就把自己推进深水区。在本地为 6 种日常社交场景评分（0–100 SUDS），立即得到按从易到难排序的个人 CBT 自信进阶阶梯。',
      chip1: '0–100 SUDS 量表', chip2: '智能按步排序', chip3: '100% 本地隐私',
      step1Badge: '第 1 步 • 评估每个场景的紧张度 (SUDS 0–100)',
      step1Title: '下面每种社交情境今天让你有多紧张？',
      step1Sub: '0 = 完全平静，100 = 极度紧张。所有数值仅保存在你当前设备中。',
      repLabel: '选填：写下本周愿意轻松尝试的 1 个超小社交练习（100% 本地）：',
      buildBtn: '生成我的渐进自信阶梯', resetBtn: '重置',
      resultBadge: '第 2 步 • 你的 CBT 渐进自信阶梯',
      repBoxTitle: '本周我选定的轻量练习',
      ladderTitle: '按难度排序的暴露阶梯（最轻松起步 → 进阶目标）',
      anchorTitle: '进门前 30 秒“聚光灯效应”视角转换',
      storyBtn: '保存 1080×1920 阶梯卡片 (PNG)', copyBtn: '复制阶梯摘要', shareBtn: '分享工具',
      bridgeRsdTitle: 'RSD 拒绝敏感 coping 审核', bridgeRsdDesc: '在90秒内平复对尴尬或被评判的刺痛担忧。',
      bridgeBatTitle: '社交电量计算器', bridgeBatDesc: '规划聚会后的安静回血时间与礼貌提前退场话术。',
      bridgeVagalTitle: '迷走神经系统重置', bridgeVagalDesc: '进场前用60秒生理性叹息呼吸快速稳定心率。',
      faqTitle: '常见问题解答', refTitle: '心理学框架与参考文献',
      discTitle: '编辑与自我反思声明：',
      discText: '本 CBT 暴露阶梯工具为教育性自信规划助手，不构成临床心理治疗或医疗诊断。',
      privacy: '隐私政策', terms: '使用条款',
      stickyTitle: '社交活动前心跳突然加快？',
      stickySub: '先用 60 秒迷走神经重置与生理叹息呼吸稳定神经系统',
      stickyBtn: '迷走神经重置 →',
      copied: '已复制暴露阶梯摘要！', shared: '已复制工具链接！', savedCard: '已保存 1080×1920 自信阶梯卡片！',
      verdictTitle: '从第 1 阶开始 — 用小步重复训练安全感',
      verdictDescTemplate: '你的平均 SUDS 紧张度为 {avg}/100。本周把最轻松的 1–2 个阶梯重复两次，等不适感减半后再顺势迈向下一阶。',
      anchorQuote: '“别人大多只在意自己，并没有在给我打分。我唯一的目标只是保持一点好奇心，而不是完美表演。”',
      cardBadge: 'CBT 自信阶梯', cardHeadlinePrefix: '第 1 阶：', cardSub: '温和渐进式 SUDS 暴露阶梯', cardStartLabel: '起步 SUDS', cardStretchLabel: '挑战阶梯'
    },
    ja: {
      title: '社交不安 CBT エクスポージャー階段ビルダー | DopaBrain',
      metaDesc: '無料12言語 CBT 社交不安エクスポージャー階段ビルダー。6つの対人場面をローカルで0–100（SUDS）評価し、無理のない順に並んだ自信ステップを作成します。',
      skip: 'エクスポージャー階段へ', back: '← メンタルウェルネスラボ', langLabel: '言語:',
      kicker: 'CBT 段階的自信ラボ', heroTitle: '社交不安・自信ステップ階段',
      heroLead: 'いきなり高いハードルに飛び込む必要はありません。日常の対人場面6つを0〜100（SUDS）で評価すると、一番気軽な一歩から挑戦目標まで段階順に並べ替えます。',
      chip1: '0–100 SUDS尺度', chip2: 'やさしい順に自動整列', chip3: '100% ローカル非公開',
      step1Badge: 'ステップ 1 • 各場面の緊張度を評価 (SUDS 0–100)',
      step1Title: 'それぞれの対人場面は、今どのくらい緊張しますか？',
      step1Sub: '0 = 完全にリラックス、100 = 最大の緊張。数値はすべて端末内のみで処理されます。',
      repLabel: '任意：今週気軽に試せそうな極小の対人練習を 1 つ書く（100% ローカル）：',
      buildBtn: '段階的エクスポージャー階段を作成', resetBtn: 'リセット',
      resultBadge: 'ステップ 2 • あなた専用の CBT 自信ステップ階段',
      repBoxTitle: '今週選んだ軽い練習ステップ',
      ladderTitle: '整列済みステップ階段（いちばん低い段 → 挑戦目標）',
      anchorTitle: '入室前30秒「スポットライト効果」切り替えフレーズ',
      storyBtn: '1080×1920 階段カードを保存 (PNG)', copyBtn: '階段リストをコピー', shareBtn: 'ツールを共有',
      bridgeRsdTitle: 'RSD 拒絶過敏チェック', bridgeRsdDesc: '気まずさや評価への鋭い不安を90秒で落ち着かせます。',
      bridgeBatTitle: 'ソーシャルバッテリー計算機', bridgeBatDesc: '集まりの後の回復時間と丁寧な早退フレーズを準備します。',
      bridgeVagalTitle: '迷走神経リセットメニュー', bridgeVagalDesc: '場に入る前に60秒の生理的ため息で心拍数を穏やかに下げます。',
      faqTitle: 'よくある質問', refTitle: '心理学フレームワーク＆参考文献',
      discTitle: '編集・自己省察に関する免責事項：',
      discText: '本 CBT エクスポージャー階段ツールは教育的な自信プラン支援であり、医療診断や臨床療法ではありません。',
      privacy: 'プライバシーポリシー', terms: '利用規約',
      stickyTitle: '予定の前に鼓動が速くなっていますか？',
      stickySub: '60秒迷走神経リセット＆生理的ため息ペーサーでまず整えましょう',
      stickyBtn: '神経リセット →',
      copied: 'エクスポージャー階段リストをコピーしました！', shared: 'ツールリンクをコピーしました！', savedCard: '1080×1920 自信階段カードを保存しました！',
      verdictTitle: '第 1 段から始めよう — 小さな反復で安心感を育てる',
      verdictDescTemplate: '平均 SUDS 緊張度は {avg}/100 です。今週はいちばん簡単な 1〜2 段を 2 回ほど試し、緊張が半分に下がってから次の段へ進みましょう。',
      anchorQuote: '「周りの人は私が思うほど私を採点しておらず、ほとんど自分のことに夢中。今日の目的は完璧な演技ではなく、ちょっとした好奇心だけ。」',
      cardBadge: 'CBT 自信ステップ階段', cardHeadlinePrefix: '第 1 段: ', cardSub: '無理のない段階別 SUDS 階層', cardStartLabel: '開始 SUDS', cardStretchLabel: '挑戦段'
    },
    de: {
      title: 'Soziale Angst & KVT-Expositionsleiter-Builder | DopaBrain',
      metaDesc: 'Kostenloser 12-sprachiger KVT-Expositionsleiter-Builder bei sozialer Angst. Bewerte 6 Situationen lokal (0–100 SUDS) und erhalte deine sanfte Schritt-für-Schritt-Leiter.',
      skip: 'Zum Expositionsleiter-Builder', back: '← Mental-Wellness-Labor', langLabel: 'Sprache:',
      kicker: 'KVT-VERTRAUENS-STUFENLABOR', heroTitle: 'Soziale Angst Expositionsleiter-Builder',
      heroLead: 'Wirf dich nicht ins kalte Wasser. Bewerte 6 alltägliche soziale Situationen von 0 bis 100 (SUDS) und erhalte deine abgestufte KVT-Leiter vom leichtesten Erfolg bis zum Stretch-Ziel.',
      chip1: '0–100 SUDS-Skala', chip2: 'Stufenweise sortiert', chip3: '100 % lokal & privat',
      step1Badge: 'SCHRITT 1 • JEDE SITUATION BEWERTEN (SUDS 0–100)',
      step1Title: 'Wie intensiv fühlt sich jede Situation heute an?',
      step1Sub: '0 = völlig ruhig, 100 = maximale Überforderung. Deine Werte bleiben lokal auf diesem Gerät.',
      repLabel: 'Optional: Nenne 1 sanfte Mini-Übung für diese Woche (100 % lokal):',
      buildBtn: 'Meine KVT-Vertrauensleiter sortieren', resetBtn: 'Zurücksetzen',
      resultBadge: 'SCHRITT 2 • DEINE KVT-EXPOSITIONSLEITER',
      repBoxTitle: 'Meine gewählte sanfte Übungseinheit',
      ladderTitle: 'Deine sortierte Expositionsleiter (Leichteste zuerst → Stretch-Ziel)',
      anchorTitle: '30-Sekunden-Spotlight-Shift vor dem Eintreten',
      storyBtn: '1080×1920 Leiter-Karte speichern (PNG)', copyBtn: 'Leiter-Übersicht kopieren', shareBtn: 'Tool teilen',
      bridgeRsdTitle: 'RSD-Bewältigungs-Check', bridgeRsdDesc: 'Kühle Angst vor Peinlichkeit oder Zurückweisung in 90 Sekunden ab.',
      bridgeBatTitle: 'Social-Battery-Rechner', bridgeBatDesc: 'Plane ruhige Erholungszeit und einen höflichen frühen Ausstiegssatz.',
      bridgeVagalTitle: 'Vagusnerv-Reset', bridgeVagalDesc: 'Senke den Puls vor dem Betreten eines Raums mit 60s Seufzer-Atmung.',
      faqTitle: 'Häufig gestellte Fragen', refTitle: 'Psychologische Modelle & Referenzen',
      discTitle: 'Hinweis zur Selbstreflexion:',
      discText: 'Dieser KVT-Expositionsleiter-Builder ist eine pädagogische Planungshilfe und ersetzt keine klinische Psychotherapie oder Diagnose.',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen',
      stickyTitle: 'Herzrasen vor einem sozialen Termin?',
      stickySub: 'Nutze unseren 60-Sekunden-Vagusnerv-Reset mit Seufzer-Pacer',
      stickyBtn: 'Vagus-Reset →',
      copied: 'Expositionsleiter-Übersicht kopiert!', shared: 'Tool-Link kopiert!', savedCard: '1080×1920 Vertrauensleiter-Karte gespeichert!',
      verdictTitle: 'Starte auf Sprosse #1 — Sicherheit durch kleine Wiederholungen trainieren',
      verdictDescTemplate: 'Dein durchschnittlicher SUDS-Wert liegt bei {avg}/100. Wiederhole diese Woche deine 1–2 leichtesten Sprossen zweimal, bis die Anspannung etwa um die Hälfte sinkt.',
      anchorQuote: '„Andere Menschen sind meistens mit sich selbst beschäftigt, statt mich zu benoten. Mein einziges Ziel ist Neugier — kein fehlerfreier Auftritt.“',
      cardBadge: 'KVT-VERTRAUENSLEITER', cardHeadlinePrefix: 'Sprosse #1: ', cardSub: 'Sanfte schrittweise SUDS-Hierarchie', cardStartLabel: 'Start-SUDS', cardStretchLabel: 'Stretch'
    },
    fr: {
      title: 'Échelle d’Exposition TCC & Anxiété Sociale | DopaBrain',
      metaDesc: 'Constructeur gratuit en 12 langues d’échelle d’exposition TCC (SUDS 0–100). Évaluez 6 situations sociales en local et obtenez votre progression douce étape par étape.',
      skip: 'Aller au constructeur d’échelle', back: '← Labo Bien-Être Mental', langLabel: 'Langue :',
      kicker: 'LABO CONFIANCE GRADUÉE TCC', heroTitle: 'Constructeur d’Échelle d’Exposition Sociale',
      heroLead: 'Cessez de vous jeter dans le grand bain. Évaluez 6 situations sociales courantes de 0 à 100 (SUDS) et obtenez votre hiérarchie TCC classée du premier pas facile jusqu’au défi.',
      chip1: 'Échelle SUDS 0–100', chip2: 'Tri gradué automatique', chip3: '100 % privé (local)',
      step1Badge: 'ÉTAPE 1 • ÉVALUER CHAQUE SITUATION (SUDS 0–100)',
      step1Title: 'Quelle intensité d’inconfort ressentez-vous aujourd’hui dans chaque cas ?',
      step1Sub: '0 = calme total, 100 = malaise maximal. Vos scores restent strictement sur cet appareil.',
      repLabel: 'Optionnel : notez 1 petite pratique sociale douce pour cette semaine (100 % locale) :',
      buildBtn: 'Trier mon échelle de confiance graduée', resetBtn: 'Réinitialiser',
      resultBadge: 'ÉTAPE 2 • VOTRE HIÉRARCHIE DE CONFIANCE TCC',
      repBoxTitle: 'Mon petit défi doux choisi',
      ladderTitle: 'Votre échelle d’exposition triée (plus simple d’abord → objectif défi)',
      anchorTitle: 'Recentrage « effet projecteur » de 30 secondes',
      storyBtn: 'Enregistrer carte 1080×1920 (PNG)', copyBtn: 'Copier le résumé', shareBtn: 'Partager l’outil',
      bridgeRsdTitle: 'Audit Sensibilité au Rejet (RSD)', bridgeRsdDesc: 'Apaisez en 90s la peur vive du malaise ou du jugement.',
      bridgeBatTitle: 'Calculateur Batterie Sociale', bridgeBatDesc: 'Prévoyez votre temps de récupération calme et une phrase de sortie polie.',
      bridgeVagalTitle: 'Reset Nerf Vague', bridgeVagalDesc: 'Faites baisser le rythme cardiaque avant d’entrer grâce au soupir cyclique 60s.',
      faqTitle: 'Questions fréquentes', refTitle: 'Cadres psychologiques & références',
      discTitle: 'Avertissement éditorial d’autoréflexion :',
      discText: 'Ce constructeur d’échelle TCC est un outil pédagogique de planification, non une thérapie clinique ni un diagnostic médical.',
      privacy: 'Confidentialité', terms: 'Conditions',
      stickyTitle: 'Le cœur s’emballe avant une rencontre ?',
      stickySub: 'Utilisez notre Reset Vagal de 60s avec soupir physiologique guidé',
      stickyBtn: 'Reset Vagal →',
      copied: 'Résumé de l’échelle copié !', shared: 'Lien de l’outil copié !', savedCard: 'Carte d’échelle 1080×1920 enregistrée !',
      verdictTitle: 'Commencez au barreau #1 — Apprivoisez la sécurité par petits pas',
      verdictDescTemplate: 'Votre score SUDS moyen est de {avg}/100. Répétez vos 1–2 barreaux les plus simples deux fois cette semaine jusqu’à ce que la gêne diminue de moitié avant de monter.',
      anchorQuote: '« Les autres pensent surtout à eux-mêmes, ils ne me notent pas. Mon seul objectif est la curiosité — pas une performance parfaite. »',
      cardBadge: 'ÉCHELLE DE CONFIANCE TCC', cardHeadlinePrefix: 'Barreau #1 : ', cardSub: 'Hiérarchie SUDS douce étape par étape', cardStartLabel: 'SUDS départ', cardStretchLabel: 'Défi'
    },
    es: { title: 'Constructor de Escalera de Exposición TCC (SUDS) | DopaBrain', heroTitle: 'Escalera de Exposición Social', buildBtn: 'Ordenar mi Escalera TCC', back: '← Laboratorio Mental' },
    pt: { title: 'Construtor de Escada de Exposição TCC (SUDS) | DopaBrain', heroTitle: 'Escada de Exposição Social', buildBtn: 'Ordenar minha Escada TCC', back: '← Laboratório Mental' },
    ru: { title: 'Лестница экспозиции КПТ при социофобии | DopaBrain', heroTitle: 'Лестница социальной уверенности', buildBtn: 'Построить лестницу уверенности', back: '← Лаборатория баланса' },
    hi: { title: 'सोशल एंग्जायटी CBT एक्सपोज़र लैडर बिल्डर | DopaBrain', heroTitle: 'सोशल कॉन्फिडेंस एक्सपोज़र लैडर', buildBtn: 'मेरा आत्मविश्वास क्रम बनाएं', back: '← मानसिक स्वास्थ्य लैब' },
    id: { title: 'Pembuat Tangga Eksposur Kecemasan Sosial CBT | DopaBrain', heroTitle: 'Tangga Kepercayaan Diri CBT', buildBtn: 'Susun Tangga Eksposur Saya', back: '← Lab Kesehatan Mental' },
    tr: { title: 'Sosyal Kaygı BDT Maruz Kalma Merdiveni | DopaBrain', heroTitle: 'BDT Sosyal Güven Merdiveni', buildBtn: 'Kademeli Merdivenimi Sırala', back: '← Zihin Sağlığı Laboratuvarı' }
  };

  var SCENARIOS = [
    {
      id: 'cashier',
      en: 'Brief eye contact & "thank you" with a barista or cashier',
      ko: '카페·계산대에서 눈 맞추고 짧게 인사하기',
      zh: '与咖啡师或收银员简短眼神交流并说声“谢谢”',
      ja: 'カフェやレジで軽く目を合わせて「ありがとう」と伝える',
      de: 'Kurzer Blickkontakt & „Danke“ an der Kasse oder beim Barista',
      fr: 'Bref contact visuel & « merci » avec un barista ou caissier',
      es: 'Breve contacto visual y “gracias” con un barista o cajero',
      pt: 'Breve contato visual e “obrigado” com um barista ou caixa'
    },
    {
      id: 'message',
      en: 'Sending a casual check-in text to a friend first',
      ko: '지인이나 친구에게 먼저 가벼운 안부 메시지 보내기',
      zh: '主动先给朋友发一条轻松问候的小消息',
      ja: '友人や知人に自分から軽い近況メッセージを1通送る',
      de: 'Einer Freundin oder einem Freund zuerst eine lockere Nachricht schicken',
      fr: 'Envoyer un petit message léger en premier à un(e) ami(e)',
      es: 'Enviar primero un mensaje breve de saludo a una amistad',
      pt: 'Enviar primeiro uma mensagem leve de oi para um amigo'
    },
    {
      id: 'smalltalk',
      en: '2-minute small talk with a coworker or neighbor',
      ko: '동료·이웃과 2분 정도 가벼운 일상 대화 나누기',
      zh: '与同事或邻居进行 2 分钟轻松日常寒暄',
      ja: '同僚や近所の人と 2 分ほど気楽な雑談をする',
      de: '2 Minuten lockerer Smalltalk mit Kollegin oder Nachbar',
      fr: '2 minutes de discussion légère avec un collègue ou voisin',
      es: 'Charla breve de 2 minutos con un compañero o vecino',
      pt: '2 minutos de conversa leve com um colega ou vizinho'
    },
    {
      id: 'meeting',
      en: 'Asking one brief question in a group meeting or class',
      ko: '회의나 모임에서 짧은 질문 1가지 하기',
      zh: '在小组会议或课堂上提一个简短的问题',
      ja: '会議や授業の場で短い質問を 1 つだけしてみる',
      de: 'In einer Runde oder Besprechung eine kurze Frage stellen',
      fr: 'Poser une brève question en réunion de groupe ou en cours',
      es: 'Hacer una pregunta breve en una reunión o clase',
      pt: 'Fazer uma pergunta rápida em uma reunião ou aula'
    },
    {
      id: 'phone',
      en: 'Making an unplanned phone call (appointment or inquiry)',
      ko: '예약·문의 등 직접 전화 걸어 용건 말하기',
      zh: '直接拨打一通非事先彩排的电话（预约或咨询）',
      ja: '予約や問い合わせのために直接 1 本電話をかける',
      de: 'Einen ungeplanten Anruf tätigen (Termin oder kurze Rückfrage)',
      fr: 'Passer un appel téléphonique imprévu (rendez-vous ou question)',
      es: 'Hacer una llamada telefónica imprevista (cita o consulta)',
      pt: 'Fazer uma ligação telefônica não ensaiada (agendamento ou dúvida)'
    },
    {
      id: 'event',
      en: 'Attending a social gathering for 45 minutes & chatting with 1 new person',
      ko: '모임에 45분 참석해 새로운 사람 1명과 대화하기',
      zh: '参加社交聚会 45 分钟，并与 1 位新朋友聊一聊',
      ja: '集まりに 45 分だけ参加し、初対面の人 1 人と話してみる',
      de: '45 Minuten zu einer Veranstaltung gehen & mit 1 neuen Person sprechen',
      fr: 'Rester 45 min à un événement social & parler à 1 nouvelle personne',
      es: 'Asistir 45 min a una reunión social y hablar con 1 persona nueva',
      pt: 'Ficar 45 min em um encontro social e conversar com 1 pessoa nova'
    }
  ];

  var STORAGE_KEY = 'dopabrain_social_ladder_v1';
  var state = {
    lang: 'en',
    suds: { cashier: 20, message: 30, smalltalk: 45, meeting: 60, phone: 55, event: 75 },
    rep: ''
  };

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function scLabel(sc) {
    return sc[state.lang] || sc.en;
  }

  function sendSafeEvent(avgBand) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'social_ladder_complete', {
        tool_slug: 'social-anxiety-exposure-ladder',
        suds_band: avgBand,
        locale: state.lang
      });
    }
  }

  function buildSliders() {
    var list = document.getElementById('sudsList');
    if (!list) return;
    list.textContent = '';
    SCENARIOS.forEach(function (sc) {
      var row = document.createElement('div');
      row.className = 'suds-row';
      var head = document.createElement('div');
      head.className = 'suds-head';
      var lbl = document.createElement('label');
      lbl.setAttribute('for', 'suds-' + sc.id);
      lbl.textContent = scLabel(sc);
      var val = document.createElement('span');
      val.className = 'suds-val';
      val.textContent = state.suds[sc.id] + ' / 100';
      head.appendChild(lbl);
      head.appendChild(val);

      var inp = document.createElement('input');
      inp.type = 'range';
      inp.min = '0';
      inp.max = '100';
      inp.step = '5';
      inp.value = String(state.suds[sc.id]);
      inp.id = 'suds-' + sc.id;
      inp.className = 'suds-range';
      inp.addEventListener('input', function () {
        state.suds[sc.id] = Number(inp.value);
        val.textContent = inp.value + ' / 100';
        saveLocal();
      });

      row.appendChild(head);
      row.appendChild(inp);
      list.appendChild(row);
    });
  }

  function getSortedLadder() {
    return SCENARIOS.map(function (sc) {
      return {
        id: sc.id,
        label: scLabel(sc),
        suds: Number(state.suds[sc.id]) || 0
      };
    }).sort(function (a, b) { return a.suds - b.suds; });
  }

  function renderResult(emit) {
    var inp = document.getElementById('repInput');
    state.rep = inp ? inp.value.trim() : '';
    var sorted = getSortedLadder();
    var avg = Math.round(sorted.reduce(function (a, b) { return a + b.suds; }, 0) / sorted.length);
    var band = avg >= 65 ? 'high' : avg >= 35 ? 'moderate' : 'mild';

    document.getElementById('verdictTitle').textContent = t('verdictTitle');
    document.getElementById('verdictDesc').textContent = t('verdictDescTemplate').replace('{avg}', String(avg));

    var repBox = document.getElementById('repBox');
    var repOut = document.getElementById('repOut');
    if (state.rep) {
      repOut.textContent = state.rep;
      repBox.hidden = false;
    } else {
      repOut.textContent = '';
      repBox.hidden = true;
    }

    var ol = document.getElementById('ladderList');
    ol.textContent = '';
    sorted.forEach(function (item, idx) {
      var li = document.createElement('li');
      li.className = 'ladder-rung';
      var txt = document.createElement('span');
      txt.textContent = (idx + 1) + '. ' + item.label;
      var pill = document.createElement('span');
      pill.className = 'rung-pill';
      pill.textContent = 'SUDS ' + item.suds;
      li.appendChild(txt);
      li.appendChild(pill);
      ol.appendChild(li);
    });

    document.getElementById('anchorScript').textContent = t('anchorQuote');

    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(band);
  }

  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ suds: state.suds, rep: state.rep })); } catch (_) {}
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (p.suds && typeof p.suds === 'object') state.suds = Object.assign(state.suds, p.suds);
      if (typeof p.rep === 'string') state.rep = p.rep;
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
    buildSliders();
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
    var repInput = document.getElementById('repInput');
    if (repInput && state.rep) repInput.value = state.rep;

    document.getElementById('buildBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      state.suds = { cashier: 20, message: 30, smalltalk: 45, meeting: 60, phone: 55, event: 75 };
      state.rep = '';
      if (repInput) repInput.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true;
      buildSliders();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var lines = getSortedLadder().map(function (it, i) { return (i + 1) + '. [' + it.suds + '] ' + it.label; }).join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lines).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = 'https://dopabrain.com/portal/tools/social-anxiety-exposure-ladder.html' + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var sorted = getSortedLadder();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: 'social-anxiety-exposure-ladder',
        filename: 'dopabrain-confidence-ladder-card.png',
        badge: t('cardBadge'),
        headline: t('cardHeadlinePrefix') + sorted[0].label.slice(0, 44),
        subtitle: t('cardSub'),
        metrics: [
          { label: t('cardStartLabel'), value: String(sorted[0].suds) },
          { label: t('cardStretchLabel'), value: String(sorted[sorted.length - 1].suds) }
        ],
        quote: document.getElementById('anchorScript').textContent,
        accent: '#6366f1',
        accent2: '#06b6d4'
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
