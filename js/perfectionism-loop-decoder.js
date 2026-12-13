/* Perfectionism & Self-Sabotage Loop Decoder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
    en: {
      title: 'Perfectionism & Self-Sabotage Loop Decoder | DopaBrain',
      metaDesc: 'Free 12-language Perfectionism & Self-Sabotage Loop Decoder. Identify which perfectionist trap stalls your momentum, sign a private 80% Good-Enough Ship Contract, and launch a 5-minute ugly-first-draft sprint.',
      skip: 'Skip to Perfectionism Decoder', back: '← Mental Wellness Lab', langLabel: 'Language:',
      kicker: 'CBT PERFECTIONISM & SELF-SABOTAGE RESET', heroTitle: 'Perfectionism & Self-Sabotage Loop Decoder',
      heroLead: 'Stuck endlessly polishing, restarting from scratch, or quitting right before the finish line? Decode your primary perfectionist loop, define an 80% Good-Enough Ship standard locally, and launch a 5-minute ugly-first-draft sprint.',
      chip1: '5 Sabotage Loops', chip2: '5-Min Ugly Draft Timer', chip3: '100% Private (Local)',
      step1Badge: 'STEP 1 • PICK YOUR ACTIVE PERFECTIONISM LOOP',
      step1Title: 'Which perfectionist trap is slowing you down right now?',
      step1Sub: 'Select the loop that feels most familiar today.',
      shipLabel: 'Optional: 1 task I will ship at "80% Good Enough" today (stays 100% local):',
      decodeBtn: 'Decode Loop & Unlock 80% Plan', resetBtn: 'Reset',
      resultBadge: 'STEP 2 • YOUR 80% GOOD-ENOUGH ANTI-SABOTAGE PLAN',
      shipBoxTitle: 'My 80% Good-Enough Ship Contract Today',
      reframeTitle: 'CBT Perfectionism Reframe',
      sprintTitle: '5-Minute Ugly-First-Draft Sprint',
      sprintSub: 'Permission to write/build terribly for 5 minutes—zero editing allowed until the clock hits zero.',
      sprintStart: 'Start 5m Draft', sprintPause: 'Pause Sprint',
      stepsTitle: '3 Anti-Perfectionism Moves',
      storyBtn: 'Save 1080×1920 Ship Card (PNG)', copyBtn: 'Copy 80% Reframe', shareBtn: 'Share Tool',
      bridgeProcTitle: 'Procrastination Root Decoder', bridgeProcDesc: 'Break emotional task-initiation delay with a 2-minute micro-step.',
      bridgeCriticTitle: 'Inner Critic Compassion Lab', bridgeCriticDesc: 'Quiet the harsh perfectionist voice holding you to impossible standards.',
      bridgeImpTitle: 'Imposter Syndrome Audit', bridgeImpDesc: 'Anchor your competence in an objective local proof vault.',
      faqTitle: 'Frequently Asked Questions', refTitle: 'Psychological Frameworks & References',
      discTitle: 'Editorial Self-Reflection Disclaimer:',
      discText: 'This tool is an educational cognitive-behavioral productivity aid for overcoming perfectionism and self-sabotage, not clinical therapy or medical diagnosis.',
      privacy: 'Privacy Policy', terms: 'Terms',
      stickyTitle: 'Harsh inner voice driving perfectionism?',
      stickySub: 'Transform self-criticism into supportive coaching in 2 minutes',
      stickyBtn: 'Compassion Lab →',
      copied: '80% Good-Enough reframe copied!', shared: 'Tool link copied!', savedCard: '1080×1920 Ship Contract Card saved!',
      cardBadge: '80% GOOD-ENOUGH SHIP CONTRACT', cardSub: '5-Minute Ugly First Draft Protocol', cardTargetLabel: 'Target', cardTargetVal: '80% Ship', cardSprintLabel: 'Sprint', cardSprintVal: '5 Min'
    },
    ko: {
      title: '완벽주의·자기방해 루프 디코더 & 80% 완료 계약 | DopaBrain',
      metaDesc: '끝없는 다듬기, 백지 재시작, 마감 직전 포기 등 5가지 완벽주의 자기방해 패턴을 해독하고, 80% 완료 기준과 5분 "못생긴 초안" 타이머로 실행력을 되찾으세요.',
      skip: '완벽주의 디코더로 이동', back: '← 멘탈 웰니스 랩', langLabel: '언어:',
      kicker: 'CBT 완벽주의 & 자기방해 차단 랩', heroTitle: '완벽주의·자기방해 루프 디코더',
      heroLead: '끝없이 고치기만 하다 제출을 미루거나, 완벽하지 않으면 처음부터 다시 시작하느라 지쳐 있나요? 지금 작동 중인 완벽주의 함정을 해독하고 80% 완료 계약과 5분 못생긴 초안 타이머로 시동을 거세요.',
      chip1: '5가지 자기방해 루프', chip2: '5분 못생긴 초안 타이머', chip3: '100% 로컬 비공개',
      step1Badge: '1단계 • 지금 작동 중인 완벽주의 루프 선택',
      step1Title: '지금 내 발목을 가장 세게 붙잡는 완벽주의 함정은 무엇인가요?',
      step1Sub: '오늘 가장 공감되는 패턴 1가지를 선택하세요.',
      shipLabel: '선택: 오늘 "80%면 충분하다" 기준으로 완료할 과제 1가지 (100% 로컬):',
      decodeBtn: '루프 해독 & 80% 완료 플랜 열기', resetBtn: '초기화',
      resultBadge: '2단계 • 나의 80% 완료 반-완벽주의 플랜',
      shipBoxTitle: '오늘 나의 80% 완료(Good-Enough) 약속',
      reframeTitle: 'CBT 완벽주의 인지 전환 문장',
      sprintTitle: '5분 "못생긴 초안" 스프린트 타이머',
      sprintSub: '5분 동안은 일부러 서툴게 써도 됩니다—타이머가 끝날 때까지 수정 버튼 금지!',
      sprintStart: '5분 초안 시작', sprintPause: '일시 정지',
      stepsTitle: '완벽주의 마비를 깨는 3가지 즉각 행동',
      storyBtn: '1080×1920 완료 계약 카드 저장 (PNG)', copyBtn: '전환 문장 복사', shareBtn: '도구 공유',
      bridgeProcTitle: '미루기 근본 원인 디코더', bridgeProcDesc: '시작을 막는 감정적 저항을 2분 초소형 행동으로 쪼갭니다.',
      bridgeCriticTitle: '내면 비판가 → 자기연민 랩', bridgeCriticDesc: '가혹한 완벽주의 내면 목소리를 현실적인 코칭 언어로 전환합니다.',
      bridgeImpTitle: '가면 증후군 & 증거 금고', bridgeImpDesc: '불안한 자기 의심을 객관적 성취 증거 목록으로 잠재웁니다.',
      faqTitle: '자주 묻는 질문', refTitle: '심리학적 프레임워크 및 참고문헌',
      discTitle: '편집 및 자기성찰 안내:',
      discText: '본 도구는 완벽주의와 자기방해 습관을 다루기 위한 교육용 CBT 실행 도구이며 임상 치료나 의학적 진단이 아닙니다.',
      privacy: '개인정보처리방침', terms: '이용약관',
      stickyTitle: '가혹한 내면 비판가가 완벽주의를 부추기나요?',
      stickySub: '2분 자기연민 랩으로 내면의 기준을 부드럽게 재조정하세요',
      stickyBtn: '자기연민 랩 →',
      copied: '80% 완료 전환 문장을 복사했습니다!', shared: '도구 링크를 복사했습니다!', savedCard: '1080×1920 완료 계약 카드를 저장했습니다!',
      cardBadge: '80% 완료(GOOD-ENOUGH) 약속', cardSub: '5분 못생긴 초안 프로토콜', cardTargetLabel: '목표', cardTargetVal: '80% 완료', cardSprintLabel: '집중', cardSprintVal: '5분'
    },
    zh: {
      title: '完美主义与自我破坏循环解码器 | DopaBrain',
      metaDesc: '免费12语言完美主义与自我破坏解码器。识别拖住行动的完美主义陷阱，在本地签下“80分即交付”契约，并启动5分钟粗糙初稿冲刺。',
      skip: '跳至完美主义解码器', back: '← 心理健康实验室', langLabel: '语言：',
      kicker: 'CBT 完美主义与自我破坏重置', heroTitle: '完美主义与自我破坏解码器',
      heroLead: '卡在无限打磨、动不动推翻重来或临门一脚弃权？解码你最常踩的完美主义循环，在本地定下“80%足够好即可交付”标准，开启5分钟粗糙初稿冲刺。',
      chip1: '5种自我破坏循环', chip2: '5分钟粗糙初稿计时', chip3: '100% 本地私密',
      step1Badge: '第 1 步 • 选择此刻困住你的完美主义循环',
      step1Title: '现在哪一种完美主义陷阱最拖慢你的脚步？',
      step1Sub: '选择今天让你最有共鸣的1种模式。',
      shipLabel: '可选：今天我愿意按“80分够用”标准交付的1件事（100% 本地）：',
      decodeBtn: '解码循环并解锁80%完成计划', resetBtn: '重置',
      resultBadge: '第 2 步 • 你的80%够用反自我破坏方案',
      shipBoxTitle: '我今天的“80分即可交付”契约',
      reframeTitle: 'CBT 完美主义认知重构句',
      sprintTitle: '5分钟“允许写得很烂”初稿冲刺',
      sprintSub: '允许自己在接下来的5分钟里写得粗糙不堪——计时归零前严禁按修改键。',
      sprintStart: '开始5分钟丑陋初稿', sprintPause: '暂停冲刺',
      stepsTitle: '打破完美主义瘫痪的3个即时行动',
      storyBtn: '保存 1080×1920 交付卡片 (PNG)', copyBtn: '复制80%重构句', shareBtn: '分享工具',
      bridgeProcTitle: '拖延根源解码器', bridgeProcDesc: '用2分钟微起步打破启动阻力与情绪拖延。',
      bridgeCriticTitle: '内在批评者自我关怀实验室', bridgeCriticDesc: '安抚对你苛求不可能标准的严厉声音。',
      bridgeImpTitle: '冒充者综合征审计', bridgeImpDesc: '用客观的本地成就证据库稳住胜任感。',
      faqTitle: '常见问题解答', refTitle: '心理学框架与参考文献',
      discTitle: '编辑与自我反思声明：',
      discText: '本工具是用于克服完美主义与自我破坏的CBT教育性效率辅助工具，不替代临床治疗或医疗诊断。',
      privacy: '隐私政策', terms: '使用条款',
      stickyTitle: '严厉的内在批评声正在放大完美主义吗？',
      stickySub: '2分钟把自我苛责转化为支持性的教练对话',
      stickyBtn: '自我关怀 →',
      copied: '已复制80%够用认知重构句！', shared: '已复制工具链接！', savedCard: '已保存 1080×1920 交付契约卡片！',
      cardBadge: '80% 够用交付契约', cardSub: '5分钟粗糙初稿冲刺方案', cardTargetLabel: '目标', cardTargetVal: '80%交付', cardSprintLabel: '冲刺', cardSprintVal: '5分钟'
    },
    ja: {
      title: '完璧主義・自己妨害ループデコーダー | DopaBrain',
      metaDesc: '終わらない手直し・白紙リセット・ゴール直前の離脱など5つの完璧主義ループを解読し、「80%で出す契約」と5分ラフ下書きタイマーで動き出す12言語ツール。',
      skip: '完璧主義デコーダーへ', back: '← ウェルネスラボ', langLabel: '言語：',
      kicker: 'CBT 完璧主義＆自己妨害リセット', heroTitle: '完璧主義・自己妨害デコーダー',
      heroLead: '細部の修正ばかりで公開できない、一からやり直しがち、ゴール直前で手が止まる……そんな完璧主義ループを解読し、「80%合格ライン」と5分間の荒削り下書きタイマーで突破します。',
      chip1: '5つの自己妨害ループ', chip2: '5分荒削り下書きタイマー', chip3: '100% ローカル非公開',
      step1Badge: 'ステップ 1 • いま作動している完璧主義ループを選択',
      step1Title: '今あなたの前進を最も止めている完璧主義の罠はどれですか？',
      step1Sub: '今日いちばん当てはまるループを1つ選んでください。',
      shipLabel: '任意：今日「80%できれば公開/完了」にするタスク1つ（100%ローカル）：',
      decodeBtn: 'ループを解読して80%計画を作成', resetBtn: 'リセット',
      resultBadge: 'ステップ 2 • あなたの80%完了アンチ完璧主義プラン',
      shipBoxTitle: '今日の「80%で完了にする」自分との契約',
      reframeTitle: 'CBT 完璧主義リフレーム文',
      sprintTitle: '5分間「下手な下書き」スプリント',
      sprintSub: '5分間はわざと雑に書いてOK—タイマーがゼロになるまで修正・推敲は禁止です。',
      sprintStart: '5分ドラフト開始', sprintPause: '一時停止',
      stepsTitle: '完璧主義の麻痺を壊す3つのアクション',
      storyBtn: '1080×1920 完了契約カード保存 (PNG)', copyBtn: 'リフレーム文をコピー', shareBtn: 'ツールを共有',
      bridgeProcTitle: '先延ばし原因デコーダー', bridgeProcDesc: '感情的な着手の重さを2分マイクロステップに分解します。',
      bridgeCriticTitle: '内なる批判者コンパッションラボ', bridgeCriticDesc: '不可能な基準を迫る厳しい声を受容的な言葉に書き換えます。',
      bridgeImpTitle: 'インポスター症候群チェック', bridgeImpDesc: '客観的な実績ログで根拠のない自己否定を静めます。',
      faqTitle: 'よくある質問', refTitle: '心理学的フレームワーク・参考文献',
      discTitle: '編集および自己理解に関するご案内：',
      discText: '本ツールは完璧主義や自己妨害への対処を助ける教育用CBT行動支援であり、臨床治療や医療診断ではありません。',
      privacy: 'プライバシーポリシー', terms: '利用規約',
      stickyTitle: '厳しい内なる批判者が完璧主義を強めていますか？',
      stickySub: '2分で自己批判を支えになるコーチングへ変換しましょう',
      stickyBtn: 'コンパッション →',
      copied: '80%完了リフレーム文をコピーしました！', shared: 'ツールリンクをコピーしました！', savedCard: '1080×1920 完了契約カードを保存しました！',
      cardBadge: '80%完了コントラクト', cardSub: '5分間・荒削り初稿プロトコル', cardTargetLabel: '目標', cardTargetVal: '80%完了', cardSprintLabel: '集中', cardSprintVal: '5分'
    },
    de: {
      title: 'Perfektionismus- & Selbstsabotage-Decoder | DopaBrain',
      metaDesc: 'Kostenloser 12-Sprachen-Perfektionismus-Decoder. Entlarve 5 Selbstsabotage-Schleifen, setze lokal einen 80%-Gut-Genug-Standard und starte einen 5-Minuten-Rohentwurf.',
      skip: 'Zum Perfektionismus-Decoder', back: '← Wellness-Lab', langLabel: 'Sprache:',
      kicker: 'KVT PERFEKTIONISMUS- & SELBSTSABOTAGE-RESET', heroTitle: 'Perfektionismus-Loop-Decoder',
      heroLead: 'Endloses Feilen, ständiges Neustarten bei Null oder Aufgeben kurz vor dem Ziel? Entschlüssle deine Perfektionismus-Schleife, lege lokal einen 80%-Standard fest und starte einen 5-Minuten-Rohentwurf.',
      chip1: '5 Sabotage-Loops', chip2: '5-Min-Rohentwurf-Timer', chip3: '100% Privat (Lokal)',
      step1Badge: 'SCHRITT 1 • AKTIVEN PERFEKTIONISMUS-LOOP WÄHLEN',
      step1Title: 'Welche Perfektionismus-Falle bremst dich gerade aus?',
      step1Sub: 'Wähle die Schleife, die sich heute am vertrautesten anfühlt.',
      shipLabel: 'Optional: 1 Aufgabe, die ich heute bei „80 % gut genug“ abschließe (100% lokal):',
      decodeBtn: 'Loop entschlüsseln (80%-Plan)', resetBtn: 'Zurücksetzen',
      resultBadge: 'SCHRITT 2 • DEIN 80%-ANTI-SABOTAGE-PLAN',
      shipBoxTitle: 'Mein heutiger 80%-Gut-Genug-Vertrag',
      reframeTitle: 'KVT-Perfektionismus-Reframe',
      sprintTitle: '5-Minuten-Sprint: Mut zum unperfekten Rohentwurf',
      sprintSub: 'Erlaubnis, 5 Minuten lang unordentlich zu arbeiten — kein Korrigieren vor Ablauf der Uhr.',
      sprintStart: '5-Min-Entwurf starten', sprintPause: 'Pause',
      stepsTitle: '3 Anti-Perfektionismus-Schritte',
      storyBtn: '1080×1920 Karte speichern (PNG)', copyBtn: '80%-Reframe kopieren', shareBtn: 'Tool teilen',
      bridgeProcTitle: 'Prokrastinations-Ursachen-Decoder', bridgeProcDesc: 'Löse emotionale Startblockaden mit einem 2-Minuten-Mikroschritt.',
      bridgeCriticTitle: 'Innerer Kritiker Selbstmitgefühl', bridgeCriticDesc: 'Beruhige die strenge Stimme mit unmöglichen Ansprüchen.',
      bridgeImpTitle: 'Imposter-Syndrom-Audit', bridgeImpDesc: 'Verankere deine Kompetenz in einem lokalen Beweis-Tresor.',
      faqTitle: 'Häufig gestellte Fragen', refTitle: 'Psychologische Modelle & Quellen',
      discTitle: 'Redaktioneller Selbstreflexions-Hinweis:',
      discText: 'Dieses Tool ist eine kognitive Produktivitätshilfe gegen Perfektionismus und Selbstsabotage, keine klinische Therapie oder medizinische Diagnose.',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen',
      stickyTitle: 'Treibt dich ein harter innerer Kritiker zum Perfektionismus?',
      stickySub: 'Verwandle Selbstkritik in 2 Minuten in hilfreiches Coaching',
      stickyBtn: 'Selbstmitgefühl →',
      copied: '80%-Reframe kopiert!', shared: 'Tool-Link kopiert!', savedCard: '1080×1920 Abschlusskarte gespeichert!',
      cardBadge: '80%-GUT-GENUG-VERTRAG', cardSub: '5-Minuten-Rohentwurf-Protokoll', cardTargetLabel: 'Ziel', cardTargetVal: '80% Fertig', cardSprintLabel: 'Sprint', cardSprintVal: '5 Min'
    },
    fr: {
      title: 'Décodeur de Perfectionnisme & Auto-Sabotage | DopaBrain',
      metaDesc: 'Décodeur gratuit en 12 langues. Repérez la boucle perfectionniste qui bloque votre élan, fixez un contrat local « 80% suffisant » et lancez un brouillon imparfait de 5 minutes.',
      skip: 'Aller au décodeur de perfectionnisme', back: '← Laboratoire', langLabel: 'Langue :',
      kicker: 'RESET TCC PERFECTIONNISME & AUTO-SABOTAGE', heroTitle: 'Décodeur de Perfectionnisme',
      heroLead: 'Bloqué à peaufiner sans fin, à tout recommencer ou à abandonner juste avant la ligne d’arrivée ? Décodez votre boucle dominante, fixez un seuil « 80% suffisant » en local et lancez 5 minutes de brouillon imparfait.',
      chip1: '5 Boucles de Sabotage', chip2: 'Minuteur Brouillon 5m', chip3: '100% Privé (Local)',
      step1Badge: 'ÉTAPE 1 • CHOISIR VOTRE BOUCLE ACTIVE',
      step1Title: 'Quel piège perfectionniste ralentit votre élan en ce moment ?',
      step1Sub: 'Sélectionnez la boucle qui vous semble la plus familière aujourd’hui.',
      shipLabel: 'Facultatif : 1 tâche que je livrerai à « 80 % suffisant » aujourd’hui (100% local) :',
      decodeBtn: 'Décoder & plan 80% suffisant', resetBtn: 'Réinitialiser',
      resultBadge: 'ÉTAPE 2 • VOTRE PLAN ANTI-SABOTAGE À 80 %',
      shipBoxTitle: 'Mon contrat du jour : « 80 % est suffisant »',
      reframeTitle: 'Recadrage Cognitif TCC',
      sprintTitle: 'Sprint de 5 Minutes : Brouillon Volontairement Imparfait',
      sprintSub: 'Permission d’écrire ou de construire de façon imparfaite pendant 5 minutes — zéro retouche avant la fin du chrono.',
      sprintStart: 'Lancer brouillon 5 min', sprintPause: 'Pause',
      stepsTitle: '3 Gestes Anti-Perfectionnisme Immédiats',
      storyBtn: 'Enregistrer carte 1080×1920 (PNG)', copyBtn: 'Copier le recadrage 80%', shareBtn: 'Partager',
      bridgeProcTitle: 'Décodeur de Procrastination', bridgeProcDesc: 'Débloquez l’inertie émotionnelle grâce à un micro-pas de 2 minutes.',
      bridgeCriticTitle: 'Labo Autocompassion Critique Intérieur', bridgeCriticDesc: 'Apaisez la voix intérieure dure aux exigences impossibles.',
      bridgeImpTitle: 'Audit Syndrome de l’Imposteur', bridgeImpDesc: 'Ancrez vos compétences dans un coffre local de preuves réelles.',
      faqTitle: 'Questions Fréquentes', refTitle: 'Cadres Psychologiques & Références',
      discTitle: 'Avertissement d’Auto-Réflexion :',
      discText: 'Cet outil est une aide éducative d’inspiration TCC contre le perfectionnisme et l’auto-sabotage, et non une thérapie clinique ou un diagnostic médical.',
      privacy: 'Confidentialité', terms: 'Conditions',
      stickyTitle: 'Une voix critique sévère alimente-t-elle votre perfectionnisme ?',
      stickySub: 'Transformez l’autocritique en soutien intérieur en 2 minutes',
      stickyBtn: 'Auto-compassion →',
      copied: 'Recadrage 80% copié !', shared: 'Lien copié !', savedCard: 'Carte contrat 1080×1920 enregistrée !',
      cardBadge: 'CONTRAT « 80% SUFFISANT »', cardSub: 'Protocole Brouillon Imparfait 5 Min', cardTargetLabel: 'Objectif', cardTargetVal: '80% Livré', cardSprintLabel: 'Sprint', cardSprintVal: '5 Min'
    },
    es: { title: 'Decodificador de Perfeccionismo y Autosabotaje | DopaBrain', heroTitle: 'Decodificador de Perfeccionismo', decodeBtn: 'Decodificar y crear plan 80%', resetBtn: 'Reiniciar', sprintStart: 'Iniciar borrador 5m', sprintPause: 'Pausar', storyBtn: 'Guardar tarjeta 1080×1920 (PNG)', copyBtn: 'Copiar', shareBtn: 'Compartir', back: '← Laboratorio', stickyBtn: 'Autocompasión →' },
    pt: { title: 'Decodificador de Perfeccionismo e Autossabotagem | DopaBrain', heroTitle: 'Decodificador de Perfeccionismo', decodeBtn: 'Decodificar e criar plano 80%', resetBtn: 'Redefinir', sprintStart: 'Iniciar rascunho 5m', sprintPause: 'Pausar', storyBtn: 'Salvar cartão 1080×1920 (PNG)', copyBtn: 'Copiar', shareBtn: 'Compartilhar', back: '← Laboratório', stickyBtn: 'Autocompaixão →' },
    ru: { title: 'Декодер перфекционизма и самосаботажа | DopaBrain', heroTitle: 'Декодер перфекционизма', decodeBtn: 'Разобрать цикл и план 80%', resetBtn: 'Сбросить', sprintStart: 'Старт черновика 5м', sprintPause: 'Пауза', storyBtn: 'Сохранить карточку (PNG)', copyBtn: 'Копировать', shareBtn: 'Поделиться', back: '← Лаборатория', stickyBtn: 'Самосострадание →' },
    hi: { title: 'परफेक्शनिज़्म और सेल्फ-सैबोटाज लूप डिकोडर | DopaBrain', heroTitle: 'परफेक्शनिज़्म लूप डिकोडर', decodeBtn: '80% प्लान अनलॉक करें', resetBtn: 'रीसेट', sprintStart: '5-मिनट ड्राफ्ट शुरू करें', sprintPause: 'रोकें', storyBtn: '1080×1920 कार्ड सेव करें (PNG)', copyBtn: 'कॉपी करें', shareBtn: 'शेयर करें', back: '← वेलनेस लैब', stickyBtn: 'करुणा लैब →' },
    id: { title: 'Dekoder Siklus Perfeksionisme & Sabotase Diri | DopaBrain', heroTitle: 'Dekoder Perfeksionisme', decodeBtn: 'Buka Rencana 80% Cukup', resetBtn: 'Reset', sprintStart: 'Mulai Draf 5 Menit', sprintPause: 'Jeda', storyBtn: 'Simpan Kartu 1080×1920 (PNG)', copyBtn: 'Salin', shareBtn: 'Bagikan', back: '← Lab Kesehatan', stickyBtn: 'Lab Kasih Diri →' },
    tr: { title: 'Mükemmeliyetçilik ve Öz-Sabotaj Döngüsü Çözücü | DopaBrain', heroTitle: 'Mükemmeliyetçilik Çözücü', decodeBtn: 'Döngüyü Çöz ve %80 Planı Aç', resetBtn: 'Sıfırla', sprintStart: '5dk Taslak Başlat', sprintPause: 'Duraklat', storyBtn: '1080×1920 Kartı Kaydet (PNG)', copyBtn: 'Kopyala', shareBtn: 'Paylaş', back: '← Laboratuvar', stickyBtn: 'Öz-Şefkat →' }
  };

  var LOOPS = [
    {
      id: 'all_or_nothing', emoji: '⚡',
      name: { en: 'All-or-Nothing Restart Trap', ko: '전부 아니면 전무(백지 재시작) 함정', zh: '全有或全无重来陷阱', ja: '0か100かの白紙リセット罠', de: 'Alles-oder-Nichts-Neustartfalle', fr: 'Piège du tout-ou-rien (tout recommencer)', es: 'Trampa del Todo o Nada (Reiniciar desde Cero)', pt: 'Armadilha do Tudo ou Nada (Recomeçar do Zero)' },
      sub: { en: 'One tiny slip makes you scrap the whole routine until Monday', ko: '작은 실수 하나에 전체 계획이 망했다며 월요일로 미룸', zh: '一次小失误就觉得全盘毁了，干脆拖到下周一重来', ja: '少し崩れただけで「全部台無し」と月曜まで先送り', de: 'Ein kleiner Ausrutscher lässt dich alles bis Montag verwerfen', fr: 'Un petit écart vous pousse à tout jeter jusqu’à lundi', es: 'Un pequeño desliz te hace tirar toda la rutina hasta el lunes', pt: 'Um pequeno deslize faz você abandonar tudo até segunda-feira' },
      verdict: { en: 'All-or-Nothing Restart Loop', ko: '전부 아니면 전무 — 백지 재시작 루프', zh: '全有或全无推倒重来循环', ja: '0か100かの白紙リセット・ループ', de: 'Alles-oder-Nichts-Neustart-Schleife', fr: 'Boucle du Tout-ou-Rien', es: 'Bucle de Reinicio Todo-o-Nada', pt: 'Loop de Recomeço Tudo-ou-Nada' },
      desc: { en: 'Treating 70% consistency as 0% destroys compounding momentum. Resilience comes from resuming after a 1-day miss, not an unbroken streak.', ko: '70%의 꾸준함을 0% 실패로 취급하면 복리 효과가 끊어집니다. 진짜 성장은 완벽한 연속 기록이 아니라 흔들린 다음 날 바로 재개하는 힘에서 나옵니다.', zh: '把70%的坚持视为0%会彻底打断复利惯性。真正的韧性来自中断一天后立刻续上，而非完美不断档。', ja: '70%の継続を0%の失敗とみなすと積み上げが途切れます。本当の強さは無傷の連続記録ではなく、崩れた翌日にすぐ再開する力にあります。', de: '70 % Konstanz als 0 % zu werten zerstört jeden Schwung. Resilienz entsteht durch das Weitermachen nach einer Lücke, nicht durch makellose Serien.', fr: 'Traiter 70 % de régularité comme 0 % détruit votre élan. La résilience vient de la reprise dès le lendemain d’un écart, pas d’une série parfaite.', es: 'Tratar un 70% de constancia como un 0% destruye tu impulso. La resiliencia nace de retomar al día siguiente, no de rachas perfectas.', pt: 'Tratar 70% de consistência como 0% destrói seu ritmo. Resiliência vem de retomar após 1 falha, não de sequências perfeitas.' },
      reframe: { en: '"A messy 15-minute version beats a mythical 100% plan I never start. Never miss twice—just resume at 20% today."', ko: '"시작조차 못 하는 완벽한 100% 계획보다, 지금 당장 해낸 어설픈 20%가 훨씬 강하다. 오늘 아주 작게 다시 잇는다."', zh: '“做出来的粗糙15分钟版本，胜过永远停在空想里的100%完美计划。绝不连续缺席两天，今天先做20%。”', ja: '「始まらない完璧な100%計画より、今すぐやる雑な20%のほうがずっと強い。2日連続で空けず、今日また小さくつなぐ。」', de: '„Eine unordentliche 15-Minuten-Version schlägt jeden perfekten 100%-Plan, den ich nie starte. Nie zweimal aussetzen — heute mit 20 % weitermachen.“', fr: '« Une version brouillonne de 15 minutes bat un plan mythique à 100 % jamais commencé. Je reprends aujourd’hui même à 20 %. »', es: '«Una versión torpe de 15 min vence a un plan perfecto del 100% que jamás empiezo. Hoy retomo al 20%.»', pt: '“Uma versão imperfeita de 15 min vence um plano mítico de 100% que eu nunca começo. Retomo hoje mesmo a 20%.”' },
      steps: {
        en: ['Define a "Minimum Floor" version of the habit (5 minutes counts as a full win).', 'Ban full restarts—edit or resume right where you paused.', 'Celebrate recovery days louder than flawless days.'],
        ko: ['5분만 해도 성공으로 인정하는 "최소 하한선" 기준을 정하세요.', '처음부터 다시 갈아엎기를 금지하고 멈춘 자리에서 그대로 이어가세요.', '완벽한 날보다 무너진 뒤 다시 일어난 날을 더 크게 칭찬하세요.'],
        zh: ['为习惯设定“最低底线”版本（哪怕只做5分钟也算完整打卡）。', '禁止全部推倒重来——直接从上次停下的地方接着修或接着做。', '把“中断后重启的那天”当成比完美打卡更值得庆祝的日子。'],
        ja: ['習慣の「最低ライン（5分できたら満点）」を決めます。', 'ゼロからのやり直しを禁止し、止まった場所からそのまま続けます。', '完璧な日よりも「崩れた後に再開できた日」を大きく称えます。'],
        de: ['Lege ein „Minimum-Floor“-Level fest (5 Minuten zählen als voller Erfolg).', 'Verbiete Komplett-Neustarts — mach exakt dort weiter, wo du pausiert hast.', 'Feiere Wiedereinstiegs-Tage lauter als perfekte Tage.'],
        fr: ['Définissez un seuil plancher minimal (5 minutes comptent comme une vraie réussite).', 'Interdisez le redémarrage à zéro : reprenez exactement là où vous vous êtes arrêté.', 'Célébrez vos jours de reprise encore plus fort que vos jours parfaits.'],
        es: ['Define un “Suelo Mínimo” del hábito (5 minutos ya cuentan como victoria real).', 'Prohíbete reiniciar de cero: retoma exactamente donde pausaste.', 'Celebra los días de recuperación más fuerte que los días impecables.'],
        pt: ['Defina um “Piso Mínimo” para o hábito (5 minutos já contam como vitória real).', 'Proíba recomeços do zero: retome exatamente de onde parou.', 'Comemore dias de retomada com mais força do que dias impecáveis.']
      }
    },
    {
      id: 'endless_polish', emoji: '🔍',
      name: { en: 'Endless Polish & Over-Researching', ko: '끝없는 다듬기 · 과잉 준비', zh: '无限打磨与过度调研', ja: '終わらない手直し＆過剰リサーチ', de: 'Endlos-Feinschliff & Über-Recherche', fr: 'Peaufinage infini & sur-préparation', es: 'Pulido Infinito y Sobre-Investigación', pt: 'Polimento Infinito e Excesso de Pesquisa' },
      sub: { en: 'Tweaking details or reading one more guide to delay publishing', ko: '세부 수정과 자료 조사만 반복하며 제출·공개를 계속 미룸', zh: '反复微调细节或再看一篇攻略，实则推迟发布交付', ja: '細部をいじったり資料を追加で読んだりして公開を先延ばし', de: 'Details polieren oder noch einen Artikel lesen, um Abgabe zu vertagen', fr: 'Retoucher sans cesse ou lire un guide de plus pour retarder la sortie', es: 'Retocar detalles o leer otra guía para postergar publicar', pt: 'Ficar retocando detalhes ou lendo mais um guia para adiar a entrega' },
      verdict: { en: 'Endless Polish Avoidance Loop', ko: '끝없는 다듬기 — 공개 회피 루프', zh: '无限打磨 — 延迟发布回避循环', ja: '終わらない推敲 — 公開回避ループ', de: 'Endlos-Feinschliff-Vermeidungsschleife', fr: 'Boucle d’Évitement par Peaufinage', es: 'Bucle de Evitación por Pulido', pt: 'Loop de Evitação por Polimento Infinito' },
      desc: { en: 'Past 80% quality, extra tweaking rarely improves real-world impact—it is usually nervous-system avoidance disguised as high standards.', ko: '80% 완성도 이후의 과도한 수정은 실제 가치 향상보다 평가를 미루려는 회피 반응인 경우가 많습니다.', zh: '超过80%质量之后，继续反复打磨几乎不再增加实际价值——往往只是披着“高标准”外衣的神经系统回避。', ja: '80%を超えた後の過剰な手直しは、実際の価値向上よりも評価を先延ばしにしたい回避反応であることがほとんどです。', de: 'Jenseits von 80 % Qualität bringt weiteres Feilen selten echten Mehrwert — meist tarnt sich so nur die Angst vor Bewertung.', fr: 'Au-delà de 80 % de qualité, retoucher encore améliore rarement l’impact réel — c’est souvent de l’évitement déguisé en exigence.', es: 'Pasado el 80% de calidad, seguir retocando rara vez suma impacto real: suele ser evitación nerviosa disfrazada de exigencia.', pt: 'Além de 80% de qualidade, ajustar detalhes raramente aumenta impacto real — quase sempre é evitação disfarçada de alto padrão.' },
      reframe: { en: '"Done and iterated in reality beats flawless and trapped in my drafts folder. Version 1 only needs to exist."', ko: '"내 폴더 속에 갇힌 완벽한 초안보다 세상에 나가 피드백을 받는 1차 버전이 백 배 낫다."', zh: '“上线并在现实中迭代的版本，胜过永远锁在草稿箱里的完美作品。v1 只需要先存在。”', ja: '「下書きフォルダに眠る完璧な案より、世に出てフィードバックを受けるVer.1のほうが百倍価値がある。」', de: '„Veröffentlicht und in der Praxis verbessert schlägt makellos im Entwurfsordner. Version 1 muss nur existieren.“', fr: '« Publié et amélioré dans le réel vaut mille fois mieux que parfait et bloqué dans mes brouillons. La v1 doit juste exister. »', es: '«Hecho y mejorado en el mundo real supera a lo perfecto atrapado en borradores. La v1 solo necesita existir.»', pt: '“Feito e ajustado no mundo real vence o perfeito preso em rascunhos. A v1 só precisa existir.”' },
      steps: {
        en: ['Set a hard 15-minute final-pass clock; ship the moment it chimes.', 'Ask: "Will anyone notice this tweak a week from now?" If not, skip it.', 'Start the 5-minute ugly draft timer below before doing any more research.'],
        ko: ['최종 점검 제한 시간을 15분으로 걸고 종이 울리면 바로 전송·제출하세요.', '"일주일 뒤에 이 디테일을 기억할 사람이 있을까?" 묻고 아니면 넘어가세요.', '자료를 더 찾기 전에 아래 5분 못생긴 초안 타이머부터 누르세요.'],
        zh: ['设一个15分钟硬性终审倒计时，响铃就立刻发出或提交。', '问自己：“一周后还有人会在意这个微小改动吗？”没有就直接跳过。', '再去查资料之前，先按下下方5分钟丑陋初稿计时器。'],
        ja: ['最終チェックに15分の制限時間を設け、鳴ったら即送信・公開します。', '「1週間後にこの細部を覚えている人がいるか？」と問い、いなければ飛ばします。', 'さらに調べる前に、下の5分ラフ下書きタイマーをまず押しましょう。'],
        de: ['Setze einen harten 15-Minuten-Endcheck-Timer — wenn er klingelt, wird ausgeliefert.', 'Frage dich: „Merkt das in einer Woche noch irgendjemand?“ Wenn nein, weitergehen.', 'Starte vor jeder weiteren Recherche zuerst den 5-Minuten-Rohentwurf-Timer unten.'],
        fr: ['Fixez un chrono strict de 15 minutes pour la relecture finale ; publiez dès qu’il sonne.', 'Demandez-vous : « Qui remarquera ce détail dans une semaine ? » Si personne, passez.', 'Lancez le minuteur brouillon de 5 minutes ci-dessous avant toute recherche supplémentaire.'],
        es: ['Pon un límite estricto de 15 min de repaso final y entrega al sonar la alarma.', 'Pregúntate: «¿Alguien notará este ajuste dentro de una semana?» Si no, suéltalo.', 'Inicia abajo el reloj de borrador de 5 min antes de buscar más información.'],
        pt: ['Defina um teto rígido de 15 min para revisão final e entregue quando tocar o alarme.', 'Pergunte-se: “Alguém notará este detalhe daqui a uma semana?” Se não, deixe passar.', 'Inicie abaixo o timer de rascunho de 5 min antes de pesquisar mais.']
      }
    },
    {
      id: 'self_handicap', emoji: '🎭',
      name: { en: 'Ego-Shield Self-Handicapping', ko: '자존심 방어용 자기방해', zh: '护自尊式自我设限', ja: 'プライド防衛のセルフ・ハンディキャッピング', de: 'Ego-Schutz-Selbstbehinderung', fr: 'Auto-handicap protecteur d’ego', es: 'Autosabotaje Protector del Ego', pt: 'Autossabotagem Protetora do Ego' },
      sub: { en: 'Waiting until the last minute so failure can be blamed on low time', ko: '전력을 다했다가 실패할까 봐 일부러 막판까지 미루며 핑계 확보', zh: '故意拖到最后一刻，好把万一失手归咎于“没时间”', ja: '全力を出して失敗するのを恐れ、時間不足の言い訳を残すためギリギリまで待つ', de: 'Bis zur letzten Minute warten, damit man Scheitern auf Zeitmangel schieben kann', fr: 'Attendre la dernière minute pour pouvoir blâmer le manque de temps en cas d’échec', es: 'Dejarlo para último momento para culpar a la falta de tiempo si sale mal', pt: 'Deixar para a última hora para poder culpar a falta de tempo se algo falhar' },
      verdict: { en: 'Ego-Shield Self-Handicapping Loop', ko: '자존심 방어 — 자기방해 루프', zh: '护自尊式 — 自我设限循环', ja: 'プライド防衛 — 自己妨害ループ', de: 'Ego-Schutz-Selbstsabotage-Schleife', fr: 'Boucle d’Auto-Handicap Protecteur', es: 'Bucle de Autolimitación Protectora', pt: 'Loop de Autolimitação Protetora' },
      desc: { en: 'When your identity feels glued to outcomes, sabotaging your prep protects you from finding out your best was "not enough."', ko: '결과와 나의 존재 가치가 하나로 붙어 있으면, 최선을 다했다가 실망하는 고통을 피하려 무의식중에 준비를 방해하게 됩니다.', zh: '当你的自我价值感与结果紧紧绑在一起时，破坏准备过程反而能保护你不去面对“全力以赴却还不够好”。', ja: '結果と自分の価値が直結していると、全力を出して傷つく痛みを避けるため無意識に準備を邪魔してしまいます。', de: 'Wenn dein Selbstwert am Ergebnis klebt, schützt dich schlechte Vorbereitung vor der Angst, dass dein Bestes nicht reicht.', fr: 'Quand votre valeur personnelle semble collée au résultat, saboter la préparation vous protège de la peur que votre meilleur ne suffise pas.', es: 'Cuando tu identidad se ata al resultado, sabotear tu preparación te protege de descubrir si tu mejor esfuerzo «no bastaba».', pt: 'Quando sua identidade fica colada ao resultado, sabotar o preparo tenta proteger você de descobrir se o seu melhor “não bastaria”.' },
      reframe: { en: '"My effort is data, not a verdict on my worth. Giving an honest 80% builds real skill even if the result is imperfect."', ko: '"결과는 내 가치에 대한 판결이 아니라 다음 시도를 위한 데이터일 뿐이다. 솔직하게 시도하는 것 자체가 실력이다."', zh: '“努力的结果只是反馈数据，不是对我个人价值的审判。坦诚拿出80%努力本身就在积累真本事。”', ja: '「結果への挑戦は私の価値への判決ではなく、次のためのデータにすぎない。誠実に80%出すこと自体が実力になる。」', de: '„Mein Einsatz liefert Daten, kein Urteil über meinen Wert. Ehrliche 80 % bauen echte Kompetenz auf — auch ohne Perfektion.“', fr: '« Mon effort produit des données, pas un verdict sur ma valeur. Donner 80 % honnêtement bâtit de vraies compétences même si c’est imparfait. »', es: '«Mi esfuerzo genera aprendizaje, no un veredicto sobre mi valía. Dar un 80% honesto construye habilidad real.»', pt: '“Meu esforço gera dados, não um veredito sobre meu valor. Entregar 80% com honestidade cria competência real.”' },
      steps: {
        en: ['Separate identity ("I am learning") from artifact ("this draft has flaws").', 'Work in a low-stakes 5-minute block before urgency forces panic.', 'Share work-in-progress early with one supportive peer to desensitize perfection pressure.'],
        ko: ['"내가 부족하다" 대신 "이 초안의 2단계가 보완이 필요하다"로 나와 결과물을 분리하세요.', '마감 공포가 오기 전에 부담 없는 5분 초안 블록을 먼저 끝내세요.', '미완성 상태에서 신뢰하는 동료 1명에게 가볍게 공유해 평가 불안을 낮추세요.'],
        zh: ['把人和作品分开：“我正在学习”而非“我不够格”，“这份初稿第二部分还能优化”。', '在截止恐慌逼近前，先毫无压力地完成一个5分钟小块。', '趁还在半成品阶段先给一位信任的伙伴看一眼，脱敏被评判的恐惧。'],
        ja: ['「私がダメだ」ではなく「この下書きの2段落目を直そう」と自分と成果物を切り離します。', '締切のパニックが来る前に、気軽な5分ブロックを先に1つ終わらせます。', '未完成の段階で信頼できる仲間に軽く共有し、評価への恐怖を和らげます。'],
        de: ['Trenne Identität („Ich lerne“) vom Werkstück („Dieser Entwurf hat noch Lücken“).', 'Arbeite vor dem Zeitdruck-Panikmodus in einem kleinen 5-Minuten-Block.', 'Zeige frühe Entwürfe einer wohlwollenden Person, um den Bewertungsdruck zu senken.'],
        fr: ['Séparez votre identité (« j’apprends ») de l’objet (« ce brouillon a des défauts »).', 'Travaillez par blocs de 5 minutes sans enjeu avant que l’urgence ne déclenche la panique.', 'Partagez tôt un travail en cours avec un pair bienveillant pour désensibiliser la peur du jugement.'],
        es: ['Separa identidad («estoy aprendiendo») del producto («este borrador aún tiene fallos»).', 'Trabaja en un bloque ligero de 5 min antes de que la urgencia dispare el pánico.', 'Comparte avances tempranos con un par de confianza para perder miedo al juicio.'],
        pt: ['Separe sua identidade (“estou aprendendo”) do produto (“este rascunho ainda tem falhas”).', 'Trabalhe em um bloco leve de 5 min antes que a urgência gere pânico.', 'Compartilhe avanços iniciais com alguém apoiador para reduzir o medo de julgamento.']
      }
    },
    {
      id: 'moving_bar', emoji: '📈',
      name: { en: 'Moving Goalpost Dissatisfaction', ko: '성취 즉시 기준 상향(만족 불가)', zh: '达成即抬高标准（无法满足）', ja: '達成直後のハードル引き上げ（慢性不満）', de: 'Wandernde Zielpfosten & Dauerunzufriedenheit', fr: 'Exigence mouvante & insatisfaction chronique', es: 'Insatisfacción y Vara Siempre Más Alta', pt: 'Insatisfação e Régua Sempre Subindo' },
      sub: { en: 'Minimizing wins within minutes and immediately raising the bar', ko: '목표를 이뤄도 곧바로 "이 정도는 당연해"라며 기준을 올려버림', zh: '刚完成目标几分钟就觉得“这没什么”，立刻把标准再拔高', ja: '目標を達成しても数分で「この程度当然」と次の高い基準に移ってしまう', de: 'Erfolge sofort kleinreden und die Latte direkt höher legen', fr: 'Minimiser vos réussites en quelques minutes et relever aussitôt la barre', es: 'Minimizar logros en minutos y subir enseguida el listón', pt: 'Minimizar conquistas em minutos e subir imediatamente a régua' },
      verdict: { en: 'Moving-Bar Achievement Loop', ko: '끝없이 올라가는 기준 — 만성 불만족 루프', zh: '不断上移标准 — 慢性耗竭循环', ja: '上がり続ける基準 — 慢性不満ループ', de: 'Wandernde-Messlatte-Schleife', fr: 'Boucle de la Barre Toujours Plus Haute', es: 'Bucle de Meta Móvil Crónica', pt: 'Loop da Barra Sempre Mais Alta' },
      desc: { en: 'Instantly erasing wins starves your brain of dopamine reward, turning ambition into chronic burnout and imposter anxiety.', ko: '성취를 인정하지 않고 바로 다음 목표로 넘어가면 뇌가 보상 신호를 받지 못해 결국 만성 탈진과 가면 증후군으로 이어집니다.', zh: '刚取得进展就抹掉功劳，会让大脑长期得不到正向多巴胺回馈，把上进心磨成慢性倦怠与冒充者焦虑。', ja: '達成感をすぐ打ち消すと脳に報酬が届かず、向上心が慢性的な燃え尽きやインポスター不安へと変わってしまいます。', de: 'Wer Erfolge sofort entwertet, entzieht dem Gehirn die Belohnung und verwandelt Ehrgeiz in chronischen Burnout.', fr: 'Effacer vos victoires prive votre cerveau de récompense et transforme l’ambition en épuisement chronique et doute de soi.', es: 'Borrar tus avances apenas terminar priva al cerebro de recompensa dopaminérgica y convierte la ambición en desgaste crónico.', pt: 'Apagar vitórias logo após concluir priva o cérebro de recompensa e transforma ambição saudável em esgotamento crônico.' },
      reframe: { en: '"I am allowed to feel proud of today’s progress while still growing tomorrow. Appreciation fuels endurance."', ko: '"내일 더 성장할 수 있다는 사실이 오늘 해낸 성과를 축하하지 못할 이유는 되지 않는다."', zh: '“明天还可以继续进步，并不妨碍我为今天的推进感到欣慰。懂得肯定自己才走得更远。”', ja: '「明日さらに伸びられるからといって、今日やり遂げたことを喜んではいけない理由にはならない。」', de: '„Ich darf stolz auf den heutigen Fortschritt sein und morgen trotzdem weiterwachsen. Anerkennung schenkt Ausdauer.“', fr: '« J’ai le droit d’être fier des progrès d’aujourd’hui tout en continuant de grandir demain. La gratitude nourrit l’endurance. »', es: '«Puedo celebrar el avance de hoy y seguir creciendo mañana. Reconocer logros sostiene la resistencia.»', pt: '“Posso sentir orgulho do avanço de hoje e continuar evoluindo amanhã. Reconhecer ganhos sustenta a jornada.”' },
      steps: {
        en: ['Write down 3 concrete wins from this week before setting the next goal.', 'Hold a 24-hour moratorium on raising standards after finishing a milestone.', 'Measure from where you started (the gain), not only against an infinite ideal (the gap).'],
        ko: ['다음 목표를 세우기 전, 이번 주 이미 끝낸 3가지 성과를 먼저 적어 인정하세요.', '큰 일을 마친 뒤 24시간 동안은 "더 잘할 수 있었는데" 금지 규칙을 적용하세요.', '이상적 완벽(Gap)이 아니라 출발점 대비 얼마나 왔는지(Gain)로 자신을 평가하세요.'],
        zh: ['立下一个目标前，先写下本周已经完成的3件具体进展。', '完成重要里程碑后，给自己定下24小时“禁止挑刺”休战期。', '拿起点到现在走了多远（Gain）来衡量自己，别只盯着无限远处的理想差距（Gap）。'],
        ja: ['次の目標を立てる前に、今週すでに終えた3つの成果を書き出して認めます。', '節目を超えた後24時間は「もっとできたはず」禁止ルールを敷きます。', '無限の理想との差（Gap）ではなく、スタート地点からどれだけ進んだか（Gain）で測ります。'],
        de: ['Notiere 3 konkrete Erfolge dieser Woche, bevor du das nächste Ziel setzt.', 'Verhänge nach jedem Meilenstein ein 24-Stunden-Verbot für höhere Ansprüche.', 'Miss dich an deinem Startpunkt (dem Gewinn), nicht nur an einem endlosen Ideal.'],
        fr: ['Notez 3 réussites concrètes de la semaine avant de fixer l’objectif suivant.', 'Observez un moratoire de 24 heures sans relever vos exigences après chaque étape franchie.', 'Mesurez le chemin parcouru depuis le départ (le gain) plutôt que l’écart avec un idéal infini.'],
        es: ['Anota 3 logros concretos de esta semana antes de fijar el próximo reto.', 'Aplica una tregua de 24h sin subir exigencias tras cerrar un hito.', 'Mídete desde donde empezaste (la ganancia) y no solo frente a un ideal infinito.'],
        pt: ['Escreva 3 ganhos concretos desta semana antes de definir a próxima meta.', 'Faça uma pausa de 24h sem aumentar padrões após concluir um marco.', 'Meça a partir de onde você começou (o ganho), não apenas contra um ideal infinito.']
      }
    },
    {
      id: 'preemptive_quit', emoji: '🚪',
      name: { en: 'Preemptive Quitting Near Finish', ko: '결승선 직전 선제적 포기', zh: '临近终点先发放弃', ja: 'ゴール直前の先制リタイア', de: 'Vorzeitiges Aufgeben kurz vor dem Ziel', fr: 'Abandon préventif juste avant la fin', es: 'Abandono Preventivo Cerca de la Meta', pt: 'Desistência Antecipada Perto do Fim' },
      sub: { en: 'Losing steam or abandoning goals at 85% to dodge final judgment', ko: '85%까지 해놓고 최종 평가나 거절이 두려워 막판에 손을 놓음', zh: '做到85%却因为害怕最终评价或拒绝而突然撤退', ja: '85%まで進めておきながら最終評価や拒絶が怖くなり直前で手を引く', de: 'Bei 85 % abbrechen, um dem finalen Urteil auszuweichen', fr: 'Lâcher prise à 85 % pour éviter le jugement final', es: 'Frenar al 85% y abandonar justo antes para esquivar la evaluación final', pt: 'Desanimar aos 85% e parar quase na linha de chegada para evitar julgamento final' },
      verdict: { en: 'Finish-Line Preemptive Quit Loop', ko: '결승선 직전 선제적 포기 루프', zh: '终点线前先发撤退循环', ja: 'ゴール直前の先制撤退ループ', de: 'Ziellinien-Abbruch-Schleife', fr: 'Boucle d’Abandon sur la Ligne d’Arrivée', es: 'Bucle de Retirada en la Línea Final', pt: 'Loop de Retirada na Linha de Chegada' },
      desc: { en: 'The last 15% triggers the highest visibility anxiety. Quitting early feels like relief for an hour, then deepens regret for months.', ko: '마지막 15% 구간은 타인의 시선이 가장 가까워지는 순간입니다. 여기서 멈추면 잠깐 안도하지만 장기적인 후회가 커집니다.', zh: '最后15%最容易触发“即将被看见和评判”的焦虑。提前放弃能换来一小时轻松，却会留下几个月的遗憾。', ja: '最後の15%は人目に触れる不安が最も高まる区間です。ここでやめると1時間は楽になりますが、その後何ヶ月も後悔が残ります。', de: 'Die letzten 15 % lösen die größte Sichtbarkeitsangst aus. Frühes Aufgeben erleichtert eine Stunde, erzeugt aber monatelanges Bedauern.', fr: 'Les derniers 15 % déclenchent la plus forte anxiété d’exposition. Abandonner soulage une heure, puis laisse des mois de regrets.', es: 'El último 15% activa el pico más alto de ansiedad por exposición. Abandonar antes alivia una hora pero deja meses de arrepentimiento.', pt: 'Os últimos 15% disparam o maior pico de ansiedade de exposição. Parar antes alivia por uma hora e cobra meses de arrependimento.' },
      reframe: { en: '"Discomfort at the finish line means I am close to shipping, not that I am failing. Push the last 10% imperfectly."', ko: '"막판에 올라오는 불편함은 실패 신호가 아니라 완료 직전이라는 증거다. 불완전해도 마지막 10%를 밀고 나간다."', zh: '“终点线前的不适感说明我快要完成了，而不是我在失败。带着一点不完美推完最后10%。”', ja: '「ゴール直前の居心地の悪さは失敗のサインではなく、完成間近の証拠。不完全なまま最後の10%を押し切る。」', de: '„Unbehagen kurz vor dem Ziel zeigt, dass ich fast fertig bin — nicht, dass ich scheitere. Die letzten 10 % unperfekt durchziehen.“', fr: '« L’inconfort sur la ligne d’arrivée prouve que je suis proche du but, pas que j’échoue. Poussons les derniers 10 % imparfaitement. »', es: '«La incomodidad al final señala que estoy por publicar, no que fracaso. Empujaré el último 10% imperfectamente.»', pt: '“Desconforto perto do fim significa que estou quase entregando, não falhando. Vou empurrar os últimos 10% sem perfeição.”' },
      steps: {
        en: ['List the single smallest action that marks the task "closed" (send email, click publish).', 'Expect a spike of dread right before hitting send—treat it as normal launch adrenaline.', 'Pair finishing with an immediate pleasant reward so your nervous system links completion to safety.'],
        ko: ['이 일을 "종료" 상태로 만드는 단 하나의 마지막 버튼(전송·제출·업로드)만 적으세요.', '제출 직전 올라오는 찝찝함을 위험 신호가 아니라 정상적인 출발 긴장감으로 받아들이세요.', '완료 직후 작은 보상을 연결해 뇌가 "끝맺음 = 안전"으로 학습하게 만드세요.'],
        zh: ['只写下让这件事算“结束”的最小动作（点发送、点发布或提交表单）。', '预料到按下发送前会有一阵忐忑——把它当成正常的发射肾上腺素。', '完成后立刻给自己一个小奖励，让神经系统把“收尾完成”和“安全感”绑定在一起。'],
        ja: ['この作業を「完了」にする最小の最後の1アクション（送信・公開ボタンなど）だけ書きます。', '送信直前のザワザワを危険信号ではなく通常のローンチ前の緊張として受け止めます。', '完了直後に小さなご褒美を結びつけ、神経系に「やり切る＝安全」と学習させます。'],
        de: ['Notiere genau die eine kleinste Abschluss-Handlung (E-Mail senden, Veröffentlichen klicken).', 'Rechne mit einem kurzen Unruhe-Peak vor dem Absenden — das ist normales Start-Adrenalin.', 'Belohne dich direkt nach dem Abschluss, damit dein Nervensystem Fertigstellen mit Sicherheit verknüpft.'],
        fr: ['Notez la plus petite action finale qui clôt la tâche (envoyer l’e-mail, cliquer sur publier).', 'Attendez-vous à un pic d’appréhension avant d’envoyer : c’est une adrénaline de lancement normale.', 'Associez la fin à une petite récompense immédiate pour que le système nerveux relie achèvement et sécurité.'],
        es: ['Anota la acción más pequeña que cierra el ciclo (enviar correo, pulsar publicar).', 'Espera un pico breve de nervios justo antes de enviar: es adrenalina normal de entrega.', 'Asocia terminar con una recompensa inmediata para entrenar seguridad al cerrar tareas.'],
        pt: ['Liste a menor ação final que marca a tarefa como fechada (enviar e-mail, clicar publicar).', 'Espere um frio na barriga antes de enviar — é adrenalina normal de lançamento.', 'Combine a entrega com uma recompensa agradável imediata para ensinar segurança ao concluir.']
      }
    }
  ];

  var STORAGE_KEY = 'dopabrain_perfectionism_decoder_v1';
  var state = { lang: 'en', loopId: 'endless_polish', shipTask: '' };
  var timerSec = 300;
  var timerHandle = null;

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function pickLang(obj) {
    if (!obj) return '';
    return obj[state.lang] || obj.en || '';
  }

  function getLoop() {
    for (var i = 0; i < LOOPS.length; i++) {
      if (LOOPS[i].id === state.loopId) return LOOPS[i];
    }
    return LOOPS[0];
  }

  function sendSafeEvent(loopId) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'perfectionism_decoder_complete', {
        tool_slug: 'perfectionism-loop-decoder',
        loop_type: loopId,
        locale: state.lang
      });
    }
  }

  function formatClock(sec) {
    var m = String(Math.floor(sec / 60)).padStart(2, '0');
    var s = String(sec % 60).padStart(2, '0');
    return m + ':' + s;
  }

  function buildGrid() {
    var grid = document.getElementById('loopGrid');
    if (!grid) return;
    grid.textContent = '';
    LOOPS.forEach(function (lp) {
      var btn = document.createElement('button');
      btn.type = 'button';
      var active = lp.id === state.loopId;
      btn.className = 'toggle-card' + (active ? ' is-selected' : '');
      btn.setAttribute('data-loop', lp.id);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');

      var em = document.createElement('span');
      em.className = 'card-emoji';
      em.textContent = lp.emoji;
      var st = document.createElement('strong');
      st.textContent = pickLang(lp.name);
      var sub = document.createElement('span');
      sub.className = 'card-sub';
      sub.textContent = pickLang(lp.sub);

      btn.appendChild(em);
      btn.appendChild(st);
      btn.appendChild(sub);
      btn.addEventListener('click', function () {
        state.loopId = lp.id;
        saveLocal();
        buildGrid();
      });
      grid.appendChild(btn);
    });
  }

  function renderResult(emit) {
    var inp = document.getElementById('shipInput');
    state.shipTask = inp ? inp.value.trim() : '';
    var lp = getLoop();

    document.getElementById('verdictTitle').textContent = pickLang(lp.verdict);
    document.getElementById('verdictDesc').textContent = pickLang(lp.desc);
    document.getElementById('reframeOut').textContent = pickLang(lp.reframe);

    var shipBox = document.getElementById('shipBox');
    var shipOut = document.getElementById('shipOut');
    if (state.shipTask) {
      shipOut.textContent = state.shipTask;
      shipBox.hidden = false;
    } else {
      shipOut.textContent = '';
      shipBox.hidden = true;
    }

    var list = document.getElementById('actionList');
    list.textContent = '';
    pickLang(lp.steps).forEach(function (s) {
      var li = document.createElement('li');
      li.textContent = s;
      list.appendChild(li);
    });

    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(lp.id);
  }

  function toggleSprint() {
    var btn = document.getElementById('sprintStartBtn');
    var clock = document.getElementById('sprintClock');
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
      if (btn) btn.textContent = t('sprintStart');
      return;
    }
    if (timerSec <= 0) timerSec = 300;
    if (btn) btn.textContent = t('sprintPause');
    timerHandle = setInterval(function () {
      timerSec = Math.max(0, timerSec - 1);
      if (clock) clock.textContent = formatClock(timerSec);
      if (timerSec === 0) {
        clearInterval(timerHandle);
        timerHandle = null;
        if (btn) btn.textContent = t('sprintStart');
      }
    }, 1000);
  }

  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ loopId: state.loopId, shipTask: state.shipTask })); } catch (_) {}
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (typeof p.loopId === 'string') state.loopId = p.loopId;
      if (typeof p.shipTask === 'string') state.shipTask = p.shipTask;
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
    buildGrid();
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
    var shipInput = document.getElementById('shipInput');
    if (shipInput && state.shipTask) shipInput.value = state.shipTask;

    document.getElementById('decodeBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('sprintStartBtn').addEventListener('click', toggleSprint);
    document.getElementById('resetBtn').addEventListener('click', function () {
      state.loopId = 'endless_polish';
      state.shipTask = '';
      if (shipInput) shipInput.value = '';
      if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
      timerSec = 300;
      document.getElementById('sprintClock').textContent = '05:00';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true;
      buildGrid();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('reframeOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = 'https://dopabrain.com/portal/tools/perfectionism-loop-decoder.html' + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var lp = getLoop();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: 'perfectionism-loop-decoder',
        filename: 'dopabrain-80-percent-ship-card.png',
        badge: t('cardBadge'),
        headline: pickLang(lp.verdict),
        subtitle: t('cardSub'),
        metrics: [
          { label: t('cardTargetLabel'), value: t('cardTargetVal') },
          { label: t('cardSprintLabel'), value: t('cardSprintVal') }
        ],
        quote: pickLang(lp.reframe),
        accent: '#f59e0b',
        accent2: '#10b981'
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
