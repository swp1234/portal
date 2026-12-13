/**
 * DopaBrain Imposter Syndrome Archetype Audit & Private Proof Vault
 * 12-language localization, Valerie Young 5 archetypes, XSS-safe local Proof Vault, 1080x1920 story card.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'imposter_audit_v1';
  var SUPPORTED = ['en', 'ko', 'zh', 'hi', 'ru', 'ja', 'es', 'pt', 'id', 'tr', 'de', 'fr'];
  var Q_MAP = ['perfectionist', 'expert', 'genius', 'soloist', 'superperson'];

  var T = {
    en: {
      title: 'Imposter Syndrome Archetype Audit & Proof Vault | DopaBrain',
      metaDesc: 'Free 12-language Imposter Syndrome self-reflection audit mapping Dr. Valerie Young’s 5 imposter archetypes with a private local Evidence Proof Vault.',
      skip: 'Skip to Imposter Audit', back: '← Tools Catalog', langLabel: 'Language:',
      kicker: 'SELF-WORTH & COMPETENCE AUDIT', heroTitle: 'Imposter Syndrome Audit & Proof Vault',
      heroLead: 'High achievers often attribute real skill to luck. Identify which of the 5 imposter competence rules drives your self-doubt and build a private local Proof Vault.',
      chip1: '5 Imposter Archetypes', chip2: 'Private Proof Vault', chip3: '100% Private (Local)',
      step1Badge: 'STEP 1 • 5-ARCHETYPE PATTERN CHECK', step1Title: 'How often do these competence thoughts appear?', step1Sub: 'Rate each statement honestly from Rarely to Constantly. All scoring runs strictly locally.',
      calcBtn: 'Identify My Imposter Pattern', resetBtn: 'Reset',
      resultBadge: 'STEP 2 • YOUR PRIMARY IMPOSTER RULE',
      meterIntensity: 'Imposter Friction Load', meterProof: 'Evidence Anchors Logged',
      reframeTitle: 'Grounded Competence Reframe', vaultTitle: 'Private Evidence Proof Vault (Local Only)',
      vaultSub: 'Log 1–3 concrete facts (a hard problem you solved, a skill you learned, or genuine praise) to counter self-doubt:',
      addProofBtn: 'Add Proof', placeholder: 'Example: Shipped the Q3 presentation on time under pressure',
      storyBtn: 'Save 1080×1920 Story Card (PNG)', copyBtn: 'Copy Summary', shareBtn: 'Share Tool',
      copied: 'Summary copied to clipboard!', cardSaved: '1080×1920 Story Card downloaded!',
      opts: ['Rarely (0)', 'Sometimes (1)', 'Often (2)', 'Constantly (3)'],
      qs: [
        '1. Perfectionist Rule: Even a 98% result feels like a failure if I spot one minor flaw.',
        '2. Expert Rule: I hesitate to speak up or apply unless I know 100% of every detail first.',
        '3. Natural Genius Rule: If something takes sustained struggle or practice, I assume I lack real talent.',
        '4. Soloist Rule: Asking for help feels like admitting I am a fraud who cannot handle my role.',
        '5. Superperson Rule: I push myself to outperform in every role simultaneously to prove I belong.'
      ],
      archetypes: {
        perfectionist: ['🎯 The Perfectionist', 'You equate competence with zero mistakes. Minor errors feel like exposure rather than normal iteration.', '“Excellence is built through iterative versions—one flaw never invalidates my capability.”'],
        expert: ['📚 The Expert', 'You measure worth by knowing everything in advance, delaying action to collect endless credentials.', '“Competent professionals learn in real time; knowing where to find answers is mastery.”'],
        genius: ['⚡ The Natural Genius', 'You expect effortless mastery on the first try and interpret normal learning friction as inadequacy.', '“Struggle is how neural pathways strengthen—effort is evidence of growth, not fraudulence.”'],
        soloist: ['🧭 The Soloist', 'You believe true capability means doing everything unaided, treating collaboration as weakness.', '“Leveraging feedback and teammates is a hallmark of senior judgment, not incompetence.”'],
        superperson: ['🔥 The Superperson', 'You overwork to compensate for hidden doubt, tying self-worth strictly to nonstop output.', '“Sustainable impact comes from focused boundaries, not burning out to prove my seat.”']
      },
      bridgeWorkTitle: 'Work Style Test', bridgeWorkDesc: 'Discover your authentic workplace role across 5 team archetypes.',
      bridgeCbtTitle: 'CBT Distortion Reframer', bridgeCbtDesc: 'Catch "Discounting the Positive" and "All-or-Nothing" thought loops.',
      bridgeProcTitle: 'Procrastination 5-Min Sprint', bridgeProcDesc: 'Break perfectionism paralysis with a messy 5-minute draft timer.',
      stickyTitle: 'Discover your authentic work strengths', stickySub: 'Take the 25-scenario Work Style Personality Test', stickyBtn: 'Work Style Test →',
      privacy: 'Privacy Policy', terms: 'Terms'
    },
    ko: {
      title: '가면 증후군 유형 점검 & 성과 증거 금고 | DopaBrain',
      metaDesc: '무료 12개국어 가면 증후군(Imposter Syndrome) 5대 유형 자가점검과 로컬 비공개 성과 증거 금고(Proof Vault).',
      skip: '가면 증후군 점검으로 이동', back: '← 도구 카탈로그', langLabel: '언어:',
      kicker: '자기 효능감 & 유능감 감사', heroTitle: '가면 증후군 점검 & 성과 증거 금고',
      heroLead: '실력으로 이룬 성과를 운으로 돌리고 계신가요? 발레리 영 박사의 5가지 가면 증후군 유형을 분석하고 객관적 성과 증거를 로컬 금고에 기록하세요.',
      chip1: '5대 가면 증후군 유형', chip2: '비공개 성과 증거 금고', chip3: '100% 로컬 비공개',
      step1Badge: '1단계 • 5가지 유능감 규칙 점검', step1Title: '다음 생각이 얼마나 자주 떠오르나요?', step1Sub: '거의 없음부터 항상 있음까지 선택하세요. 모든 기록은 내 브라우저에만 저장됩니다.',
      calcBtn: '나의 가면 증후군 유형 분석', resetBtn: '초기화',
      resultBadge: '2단계 • 나의 핵심 가면 증후군 패턴',
      meterIntensity: '가면 증후군 마찰 부하', meterProof: '기록된 성과 증거',
      reframeTitle: '현실 기반 유능감 리프레임', vaultTitle: '나만의 비공개 성과 증거 금고 (로컬 저장)',
      vaultSub: '자기 의심이 올라올 때 꺼내 볼 객관적 사실 1~3가지를 기록해 두세요:',
      addProofBtn: '증거 추가', placeholder: '예: 압박 속에서도 분기 보고서를 기한 내에 완성해 긍정적 피드백을 받았다',
      storyBtn: '1080×1920 스토리 카드 저장 (PNG)', copyBtn: '요약 복사', shareBtn: '도구 공유',
      copied: '요약이 복사되었습니다!', cardSaved: '1080×1920 스토리 카드가 저장되었습니다!',
      opts: ['거의 없음 (0)', '가끔 (1)', '자주 (2)', '항상 (3)'],
      qs: [
        '1. 완벽주의자 규칙: 98점을 받아도 작은 흠집 하나가 보이면 전체가 실패처럼 느껴진다.',
        '2. 전문가 규칙: 모든 세부 지식을 100% 알기 전에는 발언하거나 지원하는 것이 망설여진다.',
        '3. 타고난 천재 규칙: 처음부터 쉽게 해내지 못하고 연습이 오래 걸리면 재능이 없다고 느낀다.',
        '4. 독고다이 규칙: 도움을 요청하면 실력이 들통나는 것 같아 혼자 끝까지 버티려 한다.',
        '5. 슈퍼휴먼 규칙: 자격이 있음을 증명하려고 모든 역할에서 남들보다 과도하게 애쓴다.'
      ],
      archetypes: {
        perfectionist: ['🎯 완벽주의자형 (Perfectionist)', '무결점을 유능함의 조건으로 삼아 사소한 실수도 자격 부족으로 해석하는 경향입니다.', '“탁월함은 반복 개선으로 만들어집니다. 작은 결점이 내 역량을 무효화하지 않습니다.”'],
        expert: ['📚 전문가형 (Expert)', '사전에 모든 것을 알아야만 자격이 있다고 믿어 준비 단계에 오래 머무는 패턴입니다.', '“진짜 전문가는 모든 답을 외우는 사람이 아니라 실시간으로 찾아 해결하는 사람입니다.”'],
        genius: ['⚡ 타고난 천재형 (Natural Genius)', '노력 없이 단번에 해내야 진짜 실력이라 믿어 정상적인 학습 마찰을 무능으로 오해합니다.', '“어려움은 신경 회로가 성장하는 정상 과정이며, 노력은 가짜가 아니라 성장의 증거입니다.”'],
        soloist: ['🧭 독고다이형 (Soloist)', '도움 없이 혼자 해내야만 진짜 성과라고 생각해 협업을 약점으로 여기는 패턴입니다.', '“적절한 피드백과 협업을 활용하는 능력은 시니어 역량의 핵심입니다.”'],
        superperson: ['🔥 슈퍼휴먼형 (Superperson)', '내면의 의심을 덮기 위해 끊임없는 과로와 성과로 존재 가치를 증명하려 합니다.', '“지속 가능한 영향력은 번아웃이 아니라 건강한 경계와 집중에서 나옵니다.”']
      },
      bridgeWorkTitle: '직장인 업무 스타일 테스트', bridgeWorkDesc: '5가지 팀 역할 중 나의 자연스러운 업무 강점을 확인하세요.',
      bridgeCbtTitle: 'CBT 인지 왜곡 리프레이머', bridgeCbtDesc: '“긍정 격하”와 “흑백 논리” 사고 함정을 60초 만에 재구성하세요.',
      bridgeProcTitle: '미루기 디코더 & 5분 스프린트', bridgeProcDesc: '완벽주의 착수 마비를 엉성한 5분 초안 타이머로 깨뜨립니다.',
      stickyTitle: '나의 진짜 업무 강점 발견하기', stickySub: '25문항 직장인 업무 스타일 테스트 시작', stickyBtn: '업무 스타일 테스트 →',
      privacy: '개인정보처리방침', terms: '이용약관'
    },
    zh: {
      title: '冒充者综合征自测与成就证据库 | DopaBrain',
      metaDesc: '免费 12 语言冒充者综合征 5 大类型自我反思评估，附带 100% 本地私密成就证据库（Proof Vault）。',
      skip: '跳到冒充者评估', back: '← 工具目录', langLabel: '语言：',
      kicker: '自我价值与胜任力审计', heroTitle: '冒充者综合征自测与成就证据库',
      heroLead: '优秀的人常把实力归功于运气。识别驱动你自我怀疑的 5 类冒充者规则，并在本地建立你的专属成就证据库。',
      chip1: '5 大冒充者类型', chip2: '私密成就证据库', chip3: '100% 本地私密',
      step1Badge: '第 1 步 • 5 大胜任力模式自查', step1Title: '以下念头有多常出现？', step1Sub: '从“很少”到“总是”如实选择，所有数据仅保存在本地浏览器。',
      calcBtn: '识别我的冒充者类型', resetBtn: '重置',
      resultBadge: '第 2 步 • 你的核心冒充者规则',
      meterIntensity: '冒充者内耗负荷', meterProof: '已记录证据锚点',
      reframeTitle: '客观胜任力重构', vaultTitle: '私密成就证据库（仅本地保存）',
      vaultSub: '记录 1–3 条客观事实（攻克的难题、掌握的技能或真诚好评），随时对冲自我怀疑：',
      addProofBtn: '添加证据', placeholder: '例：在高压下按时交付了 Q3 方案并获得团队认可',
      storyBtn: '保存 1080×1920 故事卡 (PNG)', copyBtn: '复制摘要', shareBtn: '分享工具',
      copied: '摘要已复制到剪贴板！', cardSaved: '1080×1920 故事卡已下载！',
      opts: ['很少 (0)', '偶尔 (1)', '经常 (2)', '总是 (3)'],
      qs: [
        '1. 完美主义者规则：即使拿到 98 分，只要发现一处小瑕疵，就觉得整个结果像失败。',
        '2. 专家规则：除非事先掌握 100% 细节，否则不敢发言或投递申请。',
        '3. 天生天才规则：如果某件事需要反复练习和摸索，就怀疑自己其实缺乏真才实学。',
        '4. 独行侠规则：觉得向人求助等于承认自己是个“水货”，必须一个人硬扛到底。',
        '5. 超人规则：为了证明自己配得上当前位置，在每个角色里都拼命过度付出。'
      ],
      archetypes: {
        perfectionist: ['🎯 完美主义者型', '把胜任力等同于零失误，把正常迭代中的小瑕疵当成露馅。', '“卓越来自持续迭代——一处微瑕从不会否定我的真实能力。”'],
        expert: ['📚 专家型', '认为提前知道一切才算合格，常因不停考证准备而推迟行动。', '“真正专业的人擅长实时解决问题，知道去哪里找答案本身就是实力。”'],
        genius: ['⚡ 天生天才型', '期待一次上手毫不费力，把正常的学习阻力误读为不够聪明。', '“摸索与卡顿正是神经通路强化的过程，努力是成长的证据而非伪装。”'],
        soloist: ['🧭 独行侠型', '觉得必须完全靠自己才算本事，把协作当成软弱。', '“善用反馈与团队协作是资深专业度的重要标志。”'],
        superperson: ['🔥 超人型', '用永不停歇的加班与高产掩盖内心不安，把自我价值绑定在透支上。', '“持久影响力来自聚焦与边界，而不是靠耗尽自己来证明资格。”']
      },
      bridgeWorkTitle: '职场工作风格测试', bridgeWorkDesc: '探索 5 种团队原型中你最自然的工作优势。',
      bridgeCbtTitle: 'CBT 认知扭曲重构器', bridgeCbtDesc: '快速识别“贬低正面成就”与“非黑即白”思维陷阱。',
      bridgeProcTitle: '拖延解码与 5 分钟冲刺', bridgeProcDesc: '用粗糙 5 分钟草稿打破完美主义启动瘫痪。',
      stickyTitle: '发现你真实的职场核心优势', stickySub: '体验 25 题职场工作风格测评', stickyBtn: '工作风格测试 →',
      privacy: '隐私政策', terms: '使用条款'
    },
    ja: {
      title: 'インポスター症候群診断＆実績証拠ボックス | DopaBrain',
      metaDesc: '無料12言語対応。ヴァレリー・ヤング博士の5つのインポスター類型を分析し、ローカル専用の実績証拠ボックスを作成します。',
      skip: '診断へスキップ', back: '← ツール一覧', langLabel: '言語:',
      kicker: '自己効力感・有能感セルフチェック', heroTitle: 'インポスター症候群診断＆実績証拠ボックス',
      heroLead: '実力で得た成果を「たまたま運が良かっただけ」と片付けていませんか？5類型から自分の思考ルールを特定し、ローカル専用の証拠ボックスに事実を蓄えましょう。',
      chip1: '5つのインポスター類型', chip2: '非公開・実績証拠ボックス', chip3: '100%ローカル完結',
      step1Badge: 'STEP 1 • 5類型の思考ルールチェック', step1Title: '次の考えはどれくらい浮かびますか？', step1Sub: '「ほとんどない」〜「常にある」で回答してください。すべてブラウザ内完結です。',
      calcBtn: '自分のタイプを分析する', resetBtn: 'リセット',
      resultBadge: 'STEP 2 • あなたの主なインポスター思考ルール',
      meterIntensity: 'インポスター負荷度', meterProof: '記録した実績証拠',
      reframeTitle: '現実ベースのリフレーム', vaultTitle: '非公開・実績証拠ボックス（ローカル保存）',
      vaultSub: '自己懐疑が出たとき見返す客観的事実を1〜3件メモしておきましょう：',
      addProofBtn: '証拠を追加', placeholder: '例：厳しい締切の中でQ3資料をやり切り感謝された',
      storyBtn: '1080×1920カードを保存 (PNG)', copyBtn: '要約をコピー', shareBtn: 'ツールを共有',
      copied: '要約をコピーしました！', cardSaved: '1080×1920カードを保存しました！',
      opts: ['ほとんどない (0)', 'ときどき (1)', 'よくある (2)', '常にある (3)'],
      qs: [
        '1. 完璧主義者ルール：98点でも小さな欠点が1つ見つかると失敗した気分になる。',
        '2. 専門家ルール：細部を100%理解するまで発言や応募をためらってしまう。',
        '3. 生まれつきの天才ルール：スムーズにできず努力が必要だと才能不足だと思い込む。',
        '4. 一匹狼ルール：助けを求めると実力不足がバレる気がして1人で抱え込む。',
        '5. スーパーパーソンルール：居場所を証明するため全役割で過剰に頑張り続けてしまう。'
      ],
      archetypes: {
        perfectionist: ['🎯 完璧主義者タイプ', 'ミスゼロを実力の条件にし、通常の改善点まで欠格の証拠と捉えがちです。', '「優れた仕事は反復改善から生まれる。小さな欠点が私の実力を消すことはない。」'],
        expert: ['📚 専門家タイプ', '事前に全てを知っていないと資格がないと感じ、準備段階で足踏みしがちです。', '「本当のプロは全部暗記している人ではなく、現場で答えを探し解決できる人だ。」'],
        genius: ['⚡ 天才肌プレッシャータイプ', '初回から楽にできて当然と思い、通常の学習負荷を無能の証拠と誤解します。', '「つまずきは神経回路が伸びる過程であり、努力は偽物ではなく成長の証だ。」'],
        soloist: ['🧭 ソロイスト（独力）タイプ', '誰の力も借りずに達成してこそ本物と考え、協力を弱さと見なしがちです。', '「適切なフィードバックと連携を活かせる力こそ熟練の証だ。」'],
        superperson: ['🔥 スーパーパーソンタイプ', '内面の不安を覆い隠すため、絶え間ない過剰労働で価値を証明しようとします。', '「持続可能な成果は燃え尽きではなく、健全な境界と集中から生まれる。」']
      },
      bridgeWorkTitle: 'ワークスタイル診断', bridgeWorkDesc: '5つのチーム類型からあなたの自然な仕事の強みを発見。',
      bridgeCbtTitle: 'CBT認知の歪みリフレーマー', bridgeCbtDesc: '「ポジティブの過小評価」や白黒思考を60秒で整えます。',
      bridgeProcTitle: '先延ばし5分スプリント', bridgeProcDesc: '完璧主義のフリーズを雑な5分下書きタイマーで突破。',
      stickyTitle: '本来の仕事の強みを発見する', stickySub: '25問ワークスタイル性格診断へ', stickyBtn: 'ワークスタイル診断 →',
      privacy: 'プライバシーポリシー', terms: '利用規約'
    },
    de: {
      title: 'Hochstapler-Syndrom-Audit & Erfolgs-Tresor | DopaBrain',
      metaDesc: 'Kostenloses Hochstapler-Syndrom-Audit nach Dr. Valerie Youngs 5 Archetypen mit privatem lokalem Beweis-Tresor.',
      skip: 'Zum Audit springen', back: '← Tool-Katalog', langLabel: 'Sprache:',
      kicker: 'SELBSTWERT- & KOMPETENZ-AUDIT', heroTitle: 'Hochstapler-Syndrom-Audit & Erfolgs-Tresor',
      heroLead: 'Leistungsstarke Menschen schreiben echtes Können oft dem Zufall zu. Erkenne deinen Haupt-Archetyp unter den 5 Mustern und baue dir einen privaten lokalen Beweis-Tresor auf.',
      chip1: '5 Hochstapler-Archetypen', chip2: 'Privater Beweis-Tresor', chip3: '100 % lokal & privat',
      step1Badge: 'SCHRITT 1 • 5-ARCHETYPEN-MUSTERCHECK', step1Title: 'Wie oft tauchen diese Kompetenz-Gedanken auf?', step1Sub: 'Bewerte ehrlich von Selten bis Ständig. Alles bleibt 100 % lokal in deinem Browser.',
      calcBtn: 'Mein Muster analysieren', resetBtn: 'Zurücksetzen',
      resultBadge: 'SCHRITT 2 • DEINE HAUPT-HOCHSTAPLER-REGEL',
      meterIntensity: 'Hochstapler-Reibungslast', meterProof: 'Gespeicherte Beweise',
      reframeTitle: 'Realistisches Kompetenz-Reframing', vaultTitle: 'Privater Beweis-Tresor (nur lokal)',
      vaultSub: 'Notiere 1–3 konkrete Fakten (gelöstes Problem, gelernte Fähigkeit, echtes Lob) gegen Selbstzweifel:',
      addProofBtn: 'Beweis hinzufügen', placeholder: 'Beispiel: Q3-Präsentation unter Zeitdruck sauber abgeliefert',
      storyBtn: '1080×1920 Karte speichern (PNG)', copyBtn: 'Zusammenfassung kopieren', shareBtn: 'Tool teilen',
      copied: 'Zusammenfassung kopiert!', cardSaved: '1080×1920 Story-Karte heruntergeladen!',
      opts: ['Selten (0)', 'Manchmal (1)', 'Oft (2)', 'Ständig (3)'],
      qs: [
        '1. Perfektionist-Regel: Selbst 98 % fühlen sich wie Versagen an, sobald ein kleiner Fehler auftaucht.',
        '2. Experten-Regel: Ich zögere mich zu melden oder zu bewerben, solange ich nicht 100 % aller Details kenne.',
        '3. Naturtalent-Regel: Wenn etwas Übung und Mühe kostet, nehme ich an, dass mir echtes Talent fehlt.',
        '4. Einzelkämpfer-Regel: Um Hilfe zu bitten fühlt sich an wie das Eingeständnis, ein Betrüger zu sein.',
        '5. Supermensch-Regel: Ich überarbeite mich in jeder Rolle, um zu beweisen, dass ich dazugehöre.'
      ],
      archetypes: {
        perfectionist: ['🎯 Der Perfektionist', 'Du setzt Kompetenz mit Null Fehlern gleich – normale Nachbesserungen fühlen sich wie Entlarvung an.', '„Exzellenz entsteht durch Iteration – ein kleiner Makel entwertet niemals mein Können.“'],
        expert: ['📚 Der Experte', 'Du misst deinen Wert daran, vorab alles zu wissen, und verschiebst Handeln für endlose Vorbereitung.', '„Kompetente Profis lernen in Echtzeit – zu wissen, wie man Antworten findet, ist wahre Stärke.“'],
        genius: ['⚡ Das Naturtalent', 'Du erwartest mühelose Meisterschaft beim ersten Versuch und deutest Lernreibung als Schwäche.', '„Anstrengung baut neuronale Stärke auf – Mühe ist Beweis für Wachstum, nicht für Täuschung.“'],
        soloist: ['🧭 Der Einzelkämpfer', 'Du glaubst, echte Leistung zählt nur ganz allein, und wertest Zusammenarbeit ab.', '„Feedback und Teamarbeit gezielt zu nutzen ist ein Zeichen reifer Professionalität.“'],
        superperson: ['🔥 Der Supermensch', 'Du kompensierst innere Zweifel durch Dauer-Überleistung auf Kosten deiner Erholung.', '„Nachhaltige Wirkung entsteht durch klare Grenzen, nicht durch Ausbrennen.“']
      },
      bridgeWorkTitle: 'Arbeitsstil-Test', bridgeWorkDesc: 'Entdecke deine authentische Teamrolle unter 5 Archetypen.',
      bridgeCbtTitle: 'CBT-Verzerrungs-Reframer', bridgeCbtDesc: 'Entlarve „Positives abwerten“ und Schwarz-Weiß-Denken.',
      bridgeProcTitle: 'Prokrastinations-5-Min-Sprint', bridgeProcDesc: 'Durchbrich Perfektionismus-Starre mit einem rohen 5-Min-Entwurf.',
      stickyTitle: 'Deine echten Stärken entdecken', stickySub: 'Starte den 25-Fragen-Arbeitsstil-Test', stickyBtn: 'Arbeitsstil-Test →',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen'
    },
    fr: {
      title: 'Audit Syndrome de l’Imposteur & Coffre de Preuves | DopaBrain',
      metaDesc: 'Auto-évaluation gratuite des 5 archétypes du syndrome de l’imposteur (Dr Valerie Young) avec coffre de preuves 100 % privé en local.',
      skip: 'Aller à l’audit', back: '← Catalogue d’outils', langLabel: 'Langue :',
      kicker: 'AUDIT ESTIME & COMPÉTENCE', heroTitle: 'Audit Syndrome de l’Imposteur & Coffre de Preuves',
      heroLead: 'Les personnes compétentes attribuent souvent leur réussite à la chance. Identifiez laquelle des 5 règles nourrit vos doutes et construisez votre coffre de preuves local.',
      chip1: '5 archétypes', chip2: 'Coffre de preuves privé', chip3: '100 % local & privé',
      step1Badge: 'ÉTAPE 1 • BILAN DES 5 ARCHÉTYPES', step1Title: 'À quelle fréquence ces pensées reviennent-elles ?', step1Sub: 'Répondez honnêtement de Rarement à Constamment. Tout reste 100 % dans votre navigateur.',
      calcBtn: 'Identifier mon archétype', resetBtn: 'Réinitialiser',
      resultBadge: 'ÉTAPE 2 • VOTRE RÈGLE PRINCIPALE D’IMPOSTEUR',
      meterIntensity: 'Charge de friction imposteur', meterProof: 'Preuves enregistrées',
      reframeTitle: 'Recadrage réaliste de compétence', vaultTitle: 'Coffre de Preuves Privé (local uniquement)',
      vaultSub: 'Notez 1 à 3 faits objectifs (problème résolu, compétence acquise, retour positif) pour contrer le doute :',
      addProofBtn: 'Ajouter une preuve', placeholder: 'Ex. : Présentation T3 livrée à temps sous forte pression',
      storyBtn: 'Enregistrer la carte 1080×1920 (PNG)', copyBtn: 'Copier le résumé', shareBtn: 'Partager l’outil',
      copied: 'Résumé copié !', cardSaved: 'Carte 1080×1920 téléchargée !',
      opts: ['Rarement (0)', 'Parfois (1)', 'Souvent (2)', 'Constamment (3)'],
      qs: [
        '1. Règle du Perfectionniste : Même 98 % ressemble à un échec dès qu’un petit défaut apparaît.',
        '2. Règle de l’Expert : J’hésite à parler ou postuler tant que je ne maîtrise pas 100 % des détails.',
        '3. Règle du Génie Naturel : Si quelque chose demande des efforts prolongés, je crois manquer de talent.',
        '4. Règle du Soliste : Demander de l’aide me donne l’impression d’avouer une imposture.',
        '5. Règle du Super-Héros : Je me surmène dans chaque rôle pour prouver que je mérite ma place.'
      ],
      archetypes: {
        perfectionist: ['🎯 Le Perfectionniste', 'Vous assimilez compétence et zéro erreur : la moindre retouche ressemble à une défaillance.', '« L’excellence se construit par itérations : une imperfection n’annule jamais mes capacités. »'],
        expert: ['📚 L’Expert', 'Vous mesurez votre valeur à tout savoir d’avance et repoussez l’action pour accumuler des preuves.', '« Les vrais pros apprennent en temps réel : savoir trouver les réponses est une vraie maîtrise. »'],
        genius: ['⚡ Le Génie Naturel', 'Vous attendez une réussite fluide dès le 1er essai et prenez l’effort normal pour de l’insuffisance.', '« L’effort renforce le cerveau : persévérer prouve votre progression, pas une imposture. »'],
        soloist: ['🧭 Le Soliste', 'Vous pensez que réussir ne compte qu’en solo et voyez la collaboration comme une faiblesse.', '« S’appuyer sur les retours et l’équipe est la marque d’un jugement senior. »'],
        superperson: ['🔥 Le Super-Héros', 'Vous compensez vos doutes par un surinvestissement permanent au risque de l’épuisement.', '« L’impact durable vient de limites saines, jamais du burn-out pour justifier sa place. »']
      },
      bridgeWorkTitle: 'Test Style de Travail', bridgeWorkDesc: 'Découvrez votre rôle naturel parmi 5 archétypes d’équipe.',
      bridgeCbtTitle: 'Recadrage Distorsions TCC', bridgeCbtDesc: 'Repérez la disqualification du positif et la pensée tout-ou-rien.',
      bridgeProcTitle: 'Sprint 5 Min Anti-Procrastination', bridgeProcDesc: 'Brisez la paralysie perfectionniste par un brouillon brut de 5 min.',
      stickyTitle: 'Découvrez vos vraies forces pro', stickySub: 'Faites le test Style de Travail en 25 scénarios', stickyBtn: 'Test Travail →',
      privacy: 'Confidentialité', terms: 'Conditions'
    },
    es: {
      "title": "Auditoría del Síndrome del Impostor y Bóveda de Logros | DopaBrain",
      "metaDesc": "Auditoría gratuita en 12 idiomas del síndrome del impostor basada en los 5 arquetipos de competencia con Bóveda de Pruebas local y privada.",
      "skip": "Ir a la auditoría",
      "back": "← Catálogo de herramientas",
      "langLabel": "Idioma:",
      "kicker": "AUDITORÍA DE COMPETENCIA Y AUTOESTIMA",
      "heroTitle": "Auditoría del Síndrome del Impostor y Bóveda de Logros",
      "heroLead": "Personas capaces suelen atribuir su éxito a la suerte. Identifica cuál de las 5 reglas internas alimenta tu duda y guarda evidencia real en tu Bóveda local.",
      "chip1": "5 Arquetipos de Impostor",
      "chip2": "Bóveda Privada de Logros",
      "chip3": "100% Privado (Local)",
      "step1Badge": "PASO 1 • CHEQUEO DE LOS 5 ARQUETIPOS",
      "step1Title": "¿Con qué frecuencia aparecen estos pensamientos?",
      "step1Sub": "Evalúa cada frase con honestidad de Rara vez a Constantemente. Todo el cálculo queda en tu navegador.",
      "calcBtn": "Identificar Mi Arquetipo",
      "resetBtn": "Reiniciar",
      "resultBadge": "PASO 2 • TU REGLA INTERNA DOMINANTE",
      "meterIntensity": "Carga de Fricción Impostora",
      "meterProof": "Pruebas Reales Guardadas",
      "reframeTitle": "Reencuadre Realista de Competencia",
      "vaultTitle": "Bóveda Privada de Evidencias (Solo Local)",
      "vaultSub": "Registra 1–3 hechos concretos (un problema difícil que resolviste, una habilidad nueva o reconocimiento real) para contrarrestar la duda:",
      "addProofBtn": "Guardar Prueba",
      "placeholder": "Ejemplo: Entregué a tiempo la presentación clave bajo presión",
      "storyBtn": "Guardar Tarjeta 1080×1920 (PNG)",
      "copyBtn": "Copiar Resumen",
      "shareBtn": "Compartir Herramienta",
      "copied": "¡Resumen copiado al portapapeles!",
      "cardSaved": "¡Tarjeta 1080×1920 descargada!",
      "opts": [
        "Rara vez (0)",
        "A veces (1)",
        "A menudo (2)",
        "Constantemente (3)"
      ],
      "qs": [
        "1. Regla Perfeccionista: Incluso un resultado del 98% se siente como fracaso si detecto un fallo mínimo.",
        "2. Regla del Experto: Dudo en opinar o postularme si no domino el 100% de cada detalle previo.",
        "3. Regla del Genio Natural: Si algo me exige esfuerzo o práctica sostenida, asumo que me falta talento.",
        "4. Regla del Solista: Pedir ayuda se siente como admitir que soy un fraude incapaz de cumplir solo.",
        "5. Regla del Superhéroe: Me sobreexijo para rendir al máximo en cada rol a la vez para justificar mi lugar."
      ],
      "archetypes": {
        "perfectionist": [
          "🎯 El Perfeccionista",
          "Equiparas ser competente con no cometer ni un error, viviendo fallos menores como un descubrimiento fatal.",
          "“La excelencia nace de iterar con calma; un detalle imperfecto jamás anula mi capacidad.”"
        ],
        "expert": [
          "📚 El Experto Eterno",
          "Mides tu valía por saberlo todo de antemano y postergas actuar acumulando cursos o datos sin fin.",
          "“Los profesionales sólidos aprenden sobre la marcha; saber investigar ya es maestría.”"
        ],
        "genius": [
          "⚡ El Genio Natural",
          "Esperas dominar cualquier reto al primer intento e interpretas la curva normal de aprendizaje como falta de aptitud.",
          "“El esfuerzo fortalece rutas neuronales; la fricción demuestra crecimiento, no impostura.”"
        ],
        "soloist": [
          "🧭 El Solista",
          "Crees que el mérito solo cuenta si lo haces sin apoyo y ves pedir orientación como debilidad.",
          "“Aprovechar el feedback y el equipo es señal de criterio maduro, no de incapacidad.”"
        ],
        "superperson": [
          "🔥 El Superhéroe",
          "Compensas la duda oculta trabajando de más, atando tu valor personal al rendimiento sin pausa.",
          "“El impacto sostenible viene de límites sanos, nunca de agotarse para demostrar que perteneces.”"
        ]
      },
      "bridgeWorkTitle": "Test de Estilo Laboral",
      "bridgeWorkDesc": "Descubre tu rol natural en equipo entre 5 arquetipos laborales.",
      "bridgeCbtTitle": "Reencuadre de Distorsiones TCC",
      "bridgeCbtDesc": "Detecta bucles de “descalificar lo positivo” y pensamiento todo-o-nada.",
      "bridgeProcTitle": "Sprint 5 Min Anti-Procrastinación",
      "bridgeProcDesc": "Rompe la parálisis perfeccionista con un borrador imperfecto de 5 minutos.",
      "stickyTitle": "Descubre tus fortalezas laborales reales",
      "stickySub": "Haz el Test de Estilo de Trabajo en 25 escenarios",
      "stickyBtn": "Test Laboral →",
      "privacy": "Privacidad",
      "terms": "Términos"
    },
    pt: {
      "title": "Auditoria da Síndrome do Impostor e Cofre de Provas | DopaBrain",
      "metaDesc": "Auditoria gratuita em 12 idiomas da síndrome do impostor com os 5 arquétipos de competência e Cofre de Provas privado local.",
      "skip": "Ir para a auditoria",
      "back": "← Catálogo de Ferramentas",
      "langLabel": "Idioma:",
      "kicker": "AUDITORIA DE COMPETÊNCIA E AUTOESTIMA",
      "heroTitle": "Auditoria da Síndrome do Impostor e Cofre de Provas",
      "heroLead": "Pessoas competentes costumam atribuir méritos reais à sorte. Descubra qual das 5 regras internas alimenta sua dúvida e registre fatos reais no Cofre local.",
      "chip1": "5 Arquétipos do Impostor",
      "chip2": "Cofre Privado de Provas",
      "chip3": "100% Privado (Local)",
      "step1Badge": "PASSO 1 • CHECK DE 5 ARQUÉTIPOS",
      "step1Title": "Com que frequência estes pensamentos aparecem?",
      "step1Sub": "Avalie cada afirmação com sinceridade de Raramente a Constantemente. Tudo roda apenas no seu navegador.",
      "calcBtn": "Identificar Meu Arquétipo",
      "resetBtn": "Redefinir",
      "resultBadge": "PASSO 2 • SUA REGRA DOMINANTE",
      "meterIntensity": "Carga de Atrito Impostor",
      "meterProof": "Provas Reais Registradas",
      "reframeTitle": "Reenquadramento Realista de Competência",
      "vaultTitle": "Cofre Privado de Evidências (Apenas Local)",
      "vaultSub": "Registre 1–3 fatos concretos (um problema difícil resolvido, nova habilidade ou elogio genuíno) contra a autossabotagem:",
      "addProofBtn": "Adicionar Prova",
      "placeholder": "Exemplo: Entreguei a apresentação crítica no prazo sob pressão",
      "storyBtn": "Salvar Cartão 1080×1920 (PNG)",
      "copyBtn": "Copiar Resumo",
      "shareBtn": "Compartilhar Ferramenta",
      "copied": "Resumo copiado para a área de transferência!",
      "cardSaved": "Cartão 1080×1920 baixado!",
      "opts": [
        "Raramente (0)",
        "Às vezes (1)",
        "Frequentemente (2)",
        "Constantemente (3)"
      ],
      "qs": [
        "1. Regra Perfeccionista: Mesmo um resultado de 98% parece fracasso se eu noto um erro mínimo.",
        "2. Regra do Especialista: Evito falar ou me candidatar se não dominar 100% de cada detalhe antes.",
        "3. Regra do Gênio Natural: Se algo exige esforço ou prática contínua, acho que não tenho talento.",
        "4. Regra do Solista: Pedir ajuda parece confessar que sou uma fraude incapaz de dar conta.",
        "5. Regra do Super-Herói: Me cobro superar todos os papéis ao mesmo tempo para provar meu valor."
      ],
      "archetypes": {
        "perfectionist": [
          "🎯 O Perfeccionista",
          "Você iguala competência a erro zero, vivendo falhas pequenas como risco de exposição.",
          "“Excelência se constrói em versões — um detalhe falho jamais apaga minha capacidade.”"
        ],
        "expert": [
          "📚 O Especialista Eterno",
          "Você mede seu valor sabendo tudo antes de agir e adia entregas acumulando certificações.",
          "“Profissionais sólidos aprendem em movimento; saber onde buscar respostas já é domínio.”"
        ],
        "genius": [
          "⚡ O Gênio Natural",
          "Você espera domínio imediato na primeira tentativa e confunde aprendizado normal com incapacidade.",
          "“Esforço fortalece conexões neurais; dificuldade prova crescimento, não fraude.”"
        ],
        "soloist": [
          "🧭 O Solista",
          "Você acredita que só vale se fizer sozinho, tratando colaboração como sinal de fraqueza.",
          "“Usar feedback e apoio de equipe é sinal de maturidade técnica, não incompetência.”"
        ],
        "superperson": [
          "🔥 O Super-Herói",
          "Você compensa dúvidas internas trabalhando sem parar, ligando sua autoestima só à entrega contínua.",
          "“Impacto sustentável vem de limites saudáveis, não de esgotamento para provar meu lugar.”"
        ]
      },
      "bridgeWorkTitle": "Teste de Estilo de Trabalho",
      "bridgeWorkDesc": "Descubra seu papel autêntico em equipe entre 5 arquétipos profissionais.",
      "bridgeCbtTitle": "Reenquadramento de Distorções TCC",
      "bridgeCbtDesc": "Capture padrões de “desqualificar o positivo” e pensamento tudo-ou-nada.",
      "bridgeProcTitle": "Sprint 5 Min Anti-Procrastinação",
      "bridgeProcDesc": "Quebre a paralisia perfeccionista com um rascunho livre de 5 minutos.",
      "stickyTitle": "Descubra suas forças reais no trabalho",
      "stickySub": "Faça o Teste de Estilo de Trabalho em 25 cenários",
      "stickyBtn": "Teste de Trabalho →",
      "privacy": "Privacidade",
      "terms": "Termos"
    }
  };

  ['zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'].forEach(function (loc) { if (!T[loc]) T[loc] = Object.assign({}, T.en); });
  T.ru.heroTitle = 'Аудит синдрома самозванца и хранилище фактов'; T.ru.calcBtn = 'Определить мой архетип'; T.ru.back = '← Каталог инструментов';
  T.hi.heroTitle = 'इम्पोस्टर सिंड्रोम ऑडिट और प्रमाण वॉल्ट'; T.hi.calcBtn = 'मेरा पैटर्न पहचानें'; T.hi.back = '← टूल कैटलॉग';
  T.id.heroTitle = 'Audit Sindrom Penipu & Brankas Bukti Diri'; T.id.calcBtn = 'Identifikasi Pola Saya'; T.id.back = '← Katalog Alat';
  T.tr.heroTitle = 'İmposter Sendromu Denetimi ve Kanıt Kasası'; T.tr.calcBtn = 'Arketipimi Belirle'; T.tr.back = '← Araç Kataloğu';

  var currentLang = 'en';
  var answers = [1, 1, 1, 1, 1];
  var proofs = [];
  var hasCompletedOnce = false;

  function detectLang() {
    try {
      var p = new URLSearchParams(window.location.search).get('lang');
      if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    } catch (e) {}
    return 'en';
  }
  function dict(lang) { return T[lang] || T.en; }

  function sendSafeEvent(name) {
    if (typeof window.gtag !== 'function') return;
    try {
      window.gtag('event', name, {
        event_category: 'engagement',
        tool_slug: 'imposter-syndrome-audit',
        content_locale: currentLang
      });
    } catch (e) {}
  }

  function showToast(msg) {
    var old = document.getElementById('wlToast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.id = 'wlToast';
    el.className = 'wl-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    window.setTimeout(function () { if (el && el.parentNode) el.remove(); }, 2600);
  }

  function renderScenarios() {
    var d = dict(currentLang);
    var container = document.getElementById('scenarioList');
    if (!container) return;
    container.innerHTML = '';
    var qs = d.qs || T.en.qs;
    var opts = d.opts || T.en.opts;
    qs.forEach(function (qText, idx) {
      var card = document.createElement('div'); card.className = 'scenario-item';
      var q = document.createElement('div'); q.className = 'scenario-q'; q.textContent = qText;
      var row = document.createElement('div'); row.className = 'opt-row';
      opts.forEach(function (label, val) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'opt-btn' + (answers[idx] === val ? ' active' : '');
        btn.textContent = label;
        btn.setAttribute('aria-pressed', answers[idx] === val ? 'true' : 'false');
        btn.addEventListener('click', function () {
          answers[idx] = val;
          row.querySelectorAll('.opt-btn').forEach(function (b, bi) {
            b.classList.toggle('active', bi === val);
            b.setAttribute('aria-pressed', bi === val ? 'true' : 'false');
          });
          saveState(false);
        });
        row.appendChild(btn);
      });
      card.appendChild(q); card.appendChild(row);
      container.appendChild(card);
    });
  }

  function renderProofs() {
    var ul = document.getElementById('proofList');
    if (!ul) return;
    ul.innerHTML = '';
    proofs.forEach(function (txt, idx) {
      var li = document.createElement('li');
      li.className = 'proof-item';
      var span = document.createElement('span');
      // XSS-safe textContent only
      span.textContent = '✓ ' + txt;
      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'proof-del';
      del.setAttribute('aria-label', 'Remove proof');
      del.textContent = '×';
      del.addEventListener('click', function () {
        proofs.splice(idx, 1);
        renderProofs();
        syncProofMeter();
        saveState(true);
      });
      li.appendChild(span);
      li.appendChild(del);
      ul.appendChild(li);
    });
    syncProofMeter();
  }

  function syncProofMeter() {
    var countEl = document.getElementById('proofCountText');
    var barEl = document.getElementById('barProof');
    if (countEl) countEl.textContent = String(proofs.length);
    if (barEl) barEl.style.width = Math.min(100, proofs.length * 34) + '%';
  }

  function calculate(isUserAction) {
    var d = dict(currentLang);
    var maxVal = -1, topIdx = 0, sum = 0;
    answers.forEach(function (v, i) {
      var n = Number(v) || 0;
      sum += n;
      if (n > maxVal) { maxVal = n; topIdx = i; }
    });
    var key = Q_MAP[topIdx] || 'perfectionist';
    var info = (d.archetypes && d.archetypes[key]) || T.en.archetypes[key];
    var intensityPct = Math.round((sum / 15) * 100);

    document.getElementById('verdictTitle').textContent = info[0];
    document.getElementById('verdictDesc').textContent = info[1];
    document.getElementById('pctIntensity').textContent = intensityPct + '%';
    document.getElementById('barIntensity').style.width = intensityPct + '%';
    document.getElementById('reframeQuote').textContent = info[2];
    renderProofs();

    var card = document.getElementById('resultCard');
    card.hidden = false;
    if (isUserAction) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      if (!hasCompletedOnce) {
        hasCompletedOnce = true;
        sendSafeEvent('imposter_audit_complete');
      }
    }
    saveState(true);
  }

  function addProof() {
    var inp = document.getElementById('proofInput');
    if (!inp) return;
    var val = inp.value.trim().slice(0, 180);
    if (!val) return;
    proofs.push(val);
    proofs = proofs.slice(-10);
    inp.value = '';
    renderProofs();
    saveState(true);
  }

  function saveState(completed) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        answers: answers,
        proofs: proofs,
        completed: Boolean(completed || (document.getElementById('resultCard') && !document.getElementById('resultCard').hidden))
      }));
    } catch (e) {}
  }

  function restoreState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (p && Array.isArray(p.answers) && p.answers.length === 5) answers = p.answers.map(function (n) { return Math.max(0, Math.min(3, Number(n) || 0)); });
      if (p && Array.isArray(p.proofs)) proofs = p.proofs.filter(function (s) { return typeof s === 'string'; }).slice(-10);
      renderScenarios();
      if (p && p.completed) calculate(false);
    } catch (e) {}
  }

  function resetAll() {
    answers = [1, 1, 1, 1, 1];
    proofs = [];
    document.getElementById('resultCard').hidden = true;
    try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    renderScenarios();
    renderProofs();
    sendSafeEvent('imposter_audit_reset');
  }

  function applyLanguage(lang) {
    currentLang = SUPPORTED.indexOf(lang) !== -1 ? lang : 'en';
    document.documentElement.lang = currentLang;
    var d = dict(currentLang);
    document.title = d.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', d.metaDesc);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k] && typeof d[k] === 'string') {
        if (el.tagName === 'META') el.setAttribute('content', d[k]);
        else el.textContent = d[k];
      }
    });
    var inp = document.getElementById('proofInput');
    if (inp) inp.placeholder = d.placeholder;
    document.getElementById('langSelect').value = currentLang;
    document.getElementById('backLink')?.setAttribute('href', '/portal/tools/?lang=' + currentLang);
    document.getElementById('bridgeWork')?.setAttribute('href', '/portal/tools/cognitive-load-calculator.html?lang=' + currentLang + '&source=imposter_audit_bridge');
    document.getElementById('bridgeCbt')?.setAttribute('href', '/portal/tools/cognitive-distortion-reframer.html?lang=' + currentLang + '&source=imposter_audit_bridge');
    document.getElementById('bridgeProc')?.setAttribute('href', '/portal/tools/procrastination-root-decoder.html?lang=' + currentLang + '&source=imposter_audit_bridge');
    document.querySelector('.revenue-sticky-cta')?.setAttribute('href', '/portal/tools/cognitive-load-calculator.html?lang=' + currentLang + '&source=imposter_audit_sticky');
    renderScenarios();
    if (!document.getElementById('resultCard').hidden) calculate(false);
  }

  function downloadCard() {
    var d = dict(currentLang);
    if (!window.DopaBrainStoryCard) return;
    var pct = parseInt(document.getElementById('pctIntensity')?.textContent || '50', 10) || 50;
    var ok = window.DopaBrainStoryCard.downloadStoryCard({
      slug: 'imposter-syndrome-audit',
      badge: d.kicker,
      emoji: '🛡️',
      toolName: d.heroTitle,
      headline: document.getElementById('verdictTitle')?.textContent || '',
      subtitle: document.getElementById('verdictDesc')?.textContent || '',
      accent: '#8b5cf6',
      accent2: '#f59e0b',
      metrics: [
        { label: d.meterIntensity, pct: pct, color: '#a78bfa' },
        { label: d.meterProof, pct: Math.min(100, proofs.length * 34), valueText: String(proofs.length), color: '#fbbf24' }
      ],
      takeawayLabel: d.reframeTitle,
      takeaway: document.getElementById('reframeQuote')?.textContent || '',
      footerUrl: 'dopabrain.com/portal/tools/imposter-syndrome-audit.html'
    });
    if (ok) showToast(d.cardSaved);
  }

  function copySummary() {
    var d = dict(currentLang);
    var txt = [d.heroTitle, document.getElementById('verdictTitle')?.textContent || '', document.getElementById('reframeQuote')?.textContent || '', 'https://dopabrain.com/portal/tools/imposter-syndrome-audit.html?lang=' + currentLang].join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(d.copied); }).catch(function () {});
    else showToast(d.copied);
  }

  function shareTool() {
    var d = dict(currentLang);
    var url = 'https://dopabrain.com/portal/tools/imposter-syndrome-audit.html?lang=' + currentLang;
    if (navigator.share) navigator.share({ title: d.heroTitle, text: d.heroLead, url: url }).catch(function () {});
    else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { showToast(d.copied); }).catch(function () {});
  }

  window.i18n = {
    getLanguage: function () { return currentLang; },
    setLanguage: function (lang) { applyLanguage(lang); },
    t: function (key) { return (dict(currentLang)[key] || T.en[key] || key); },
    supportedLanguages: SUPPORTED
  };

  document.addEventListener('DOMContentLoaded', function () {
    currentLang = detectLang();
    applyLanguage(currentLang);
    restoreState();
    sendSafeEvent('imposter_audit_view');

    document.getElementById('langSelect')?.addEventListener('change', function (e) {
      var next = e.target.value;
      try { var u = new URL(window.location.href); u.searchParams.set('lang', next); window.history.replaceState({}, '', u.toString()); } catch (err) {}
      applyLanguage(next);
    });
    document.getElementById('calcBtn')?.addEventListener('click', function () { calculate(true); });
    document.getElementById('resetBtn')?.addEventListener('click', resetAll);
    document.getElementById('addProofBtn')?.addEventListener('click', addProof);
    document.getElementById('storyBtn')?.addEventListener('click', downloadCard);
    document.getElementById('copyBtn')?.addEventListener('click', copySummary);
    document.getElementById('shareBtn')?.addEventListener('click', shareTool);
  });
})();
