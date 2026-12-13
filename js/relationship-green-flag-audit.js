/* Relationship Green-Flag & Emotional Maturity Audit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
    en: {
      title: 'Relationship Green-Flag & Emotional Maturity Audit | DopaBrain',
      metaDesc: 'Free 12-language Relationship Green-Flag & Emotional Maturity Audit. Evaluate 5 evidence-based relational safety pillars locally—repair, boundary respect, consistency, and accountability.',
      kicker: 'RELATIONAL SAFETY & MATURITY AUDIT',
      heroTitle: 'Relationship Green-Flag & Emotional Maturity Audit',
      heroLead: 'When chemistry feels loud, it is easy to overlook whether a relationship actually feels emotionally safe. Rate 5 observable maturity behaviors privately to clarify what is working and what needs a firm boundary.',
      chip1: '5 Safety Pillars', chip2: 'Clarity Score', chip3: '100% Private (Local)',
      step1Badge: 'STEP 1 • CHECK OBSERVABLE SAFETY FRICTION (1 = STRONG GREEN FLAG, 5 = MISSING / STRAINED)',
      step1Title: 'How often do these relational safety gaps show up right now?',
      step1Sub: 'Rate observable actions—not promises. Everything stays strictly local on your device.',
      inputLabel: 'Optional: 1 non-negotiable relational standard I want to honor (100% local):',
      ctaBtn: 'Calculate Safety Index & Next Step',
      resultBadge: 'STEP 2 • YOUR RELATIONAL SAFETY AUDIT',
      noteTitle: 'My Non-Negotiable Relational Standard',
      meterLabel: 'Relational Green-Flag Index',
      scriptTitle: 'Direct Standard-Setting Conversation Script',
      stepsTitle: '3 Grounded Moves Based on This Audit',
      stickyTitle: 'Need words to test whether someone respects a clear "no"?',
      stickySub: 'Generate calm, guilt-free boundary scripts in 12 languages',
      stickyBtn: 'Boundary Scripts →',
      skip: 'Skip to Tool', back: '← Mental Wellness Lab', langLabel: 'Language:', resetBtn: 'Reset',
      storyBtn: 'Save 1080×1920 Summary Card (PNG)', copyBtn: 'Copy Script', shareBtn: 'Share Tool',
      faqTitle: 'Frequently Asked Questions', refTitle: 'Psychological Frameworks & References',
      discTitle: 'Editorial Self-Reflection Disclaimer:',
      discText: 'This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.',
      privacy: 'Privacy Policy', terms: 'Terms',
      copied: 'Plan script copied!', shared: 'Tool link copied!', savedCard: '1080×1920 PNG Summary Card saved!',
      cardIdxLabel: 'Index', cardModeLabel: 'Mode'
    },
    ko: {
      title: '관계 그린플래그 & 정서적 성숙도 감사 | DopaBrain',
      metaDesc: '설렘이나 말뿐인 약속 말고 실제로 정서적으로 안전한 관계인가요? 거절 존중·갈등 회복·언행 일치 등 5가지 성숙도 지표를 비공개로 점검하고 기준 문장을 받으세요.',
      kicker: '관계 안전성 & 정서적 성숙도 점검',
      heroTitle: '관계 그린플래그 & 정서적 성숙도 감사',
      heroLead: '감정적 끌림이 클수록 정작 안전한 관계인지 놓치기 쉽습니다. 약속이 아닌 실제 행동 5가지를 로컬에서 점검해 건강한 관계인지, 분명한 경계가 필요한지 명확히 확인하세요.',
      chip1: '5가지 안전 지표', chip2: '그린플래그 지수', chip3: '100% 로컬 비공개',
      step1Badge: '1단계 • 관계 안전성 마찰 점검 (1 = 매우 건강함, 5 = 반복 부족)',
      step1Title: '현재 관계에서 아래 안전 지표의 빈틈이 얼마나 자주 보이나요?',
      step1Sub: '말이 아니라 실제 행동 패턴으로 평가하세요. 모든 기록은 내 기기에만 남습니다.',
      inputLabel: '선택: 내가 절대 타협하지 않을 건강한 관계 기준 1가지 (100% 로컬):',
      ctaBtn: '그린플래그 지수 계산 & 다음 행동 보기',
      resultBadge: '2단계 • 나의 관계 그린플래그 감사 결과',
      noteTitle: '내가 지키기로 정한 관계 기준',
      meterLabel: '관계 그린플래그 안전 지수',
      scriptTitle: '건강한 관계 기준을 담백하게 전달하는 문장',
      stepsTitle: '이 결과에 맞춘 3가지 현실 행동',
      stickyTitle: '상대가 나의 정중한 "아니오"를 존중하는지 확인하고 싶나요?',
      stickySub: '죄책감 없는 경계선 스크립트 빌더로 대화문을 준비하세요',
      stickyBtn: '경계선 빌더 →',
      skip: '도구 본문으로 이동', back: '← 멘탈 웰니스 랩', langLabel: '언어:', resetBtn: '초기화',
      storyBtn: '1080×1920 요약 카드 저장 (PNG)', copyBtn: '문장 복사', shareBtn: '도구 공유',
      faqTitle: '자주 묻는 질문', refTitle: '심리학적 프레임워크 및 참고문헌',
      discTitle: '편집 및 자기성찰 안내:',
      discText: '본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.',
      privacy: '개인정보처리방침', terms: '이용약관',
      copied: '맞춤 문장을 복사했습니다!', shared: '도구 링크를 복사했습니다!', savedCard: '1080×1920 요약 카드를 저장했습니다!',
      cardIdxLabel: '안전 지수', cardModeLabel: '구간'
    },
    zh: {
      title: '关系绿旗与情绪成熟度审计 | DopaBrain',
      metaDesc: '免费12语言关系绿旗与情绪成熟度审计。在本地从冲突修复、边界尊重、言行一致性与担当等 5 个维度评估这段关系是否真正安全可靠。',
      kicker: '关系安全感与情绪成熟度审计',
      heroTitle: '关系绿旗与情绪成熟度审计',
      heroLead: '当化学反应很强烈时，人很容易忽略一段关系是否真的让人情绪安心。在本地评估 5 项可观察的成熟行为，看清什么在良性运转、哪里需要明确边界。',
      chip1: '5大安全支柱', chip2: '清晰度指数', chip3: '100% 本地隐私',
      step1Badge: '第 1 步 • 核对可观察的安全摩擦（1 = 明显绿旗，5 = 频繁缺失/紧绷）',
      step1Title: '眼下这段关系中，以下安全感缺口多久出现一次？',
      step1Sub: '只评估实际做出来的行为，不看口头承诺。所有数据仅保存在本机。',
      inputLabel: '选填：一条我愿意坚守的不可妥协关系底线（100% 本地）：',
      ctaBtn: '计算关系安全指数并查看下一步',
      resultBadge: '第 2 步 • 你的关系安全度审计报告',
      noteTitle: '我的不可妥协关系底线',
      meterLabel: '关系绿旗指数',
      scriptTitle: '直接坦诚立标准的话术参考',
      stepsTitle: '基于本次审计的 3 条落地行动',
      stickyTitle: '想测试对方是否尊重清晰温和的“不”？',
      stickySub: '一键生成 12 语言冷静无内疚感的边界表达话术',
      stickyBtn: '边界话术 →',
      skip: '跳至工具正文', back: '← 心理健康实验室', langLabel: '语言：', resetBtn: '重置',
      storyBtn: '保存 1080×1920 总结卡片 (PNG)', copyBtn: '复制对话脚本', shareBtn: '分享工具',
      faqTitle: '常见问题解答', refTitle: '心理学框架与参考文献',
      discTitle: '编辑与自我反思声明：',
      discText: '本交互工作区为教育性自我反思工具，不构成临床诊断或医疗治疗。',
      privacy: '隐私政策', terms: '使用条款',
      copied: '已复制对话脚本！', shared: '已复制工具链接！', savedCard: '已保存 1080×1920 PNG 卡片！',
      cardIdxLabel: '安全指数', cardModeLabel: '区间'
    },
    ja: {
      title: '恋愛・対人グリーンフラッグ＆感情的成熟度診断 | DopaBrain',
      metaDesc: '無料12言語の関係性グリーンフラッグ＆成熟度診断。境界線の尊重・衝突後の修復・言行一致・責任感の5項目をローカルで点検し、率直な会話フレーズを取得。',
      kicker: '関係の安全性＆成熟度チェック',
      heroTitle: '関係グリーンフラッグ＆成熟度診断',
      heroLead: 'ドキドキや相性が強いほど、その関係が本当に「心の安全」をもたらしているか見落としがちです。約束ではなく実際の行動5つを非公開で採点し、現状と境界線を明確にしましょう。',
      chip1: '5つの安全の柱', chip2: '明瞭度スコア', chip3: '100% ローカル保護',
      step1Badge: 'ステップ 1 • 観察できる安全性の摩擦（1 = 強いグリーンフラッグ、5 = 不足・緊張）',
      step1Title: '現在、以下の安心感のギャップはどのくらいの頻度で起きますか？',
      step1Sub: '甘い言葉ではなく「実際の行動」だけで評価してください。データは端末外へ出ません。',
      inputLabel: '任意：自分が大切にしたい譲れない関係基準を 1 つ（100% ローカル）：',
      ctaBtn: '安全指数を計算＆次の一歩を見る',
      resultBadge: 'ステップ 2 • あなたの関係性グリーンフラッグ診断',
      noteTitle: '私が大切にすると決めた関係基準',
      meterLabel: '関係グリーンフラッグ指数',
      scriptTitle: '落ち着いた基準共有スクリプト',
      stepsTitle: '診断にもとづく 3 つの現実的アクション',
      stickyTitle: 'はっきりした「ノー」を相手が尊重できるか確かめたいですか？',
      stickySub: '罪悪感なく伝える12言語バウンダリースクリプトを作成できます',
      stickyBtn: '境界線スクリプト →',
      skip: 'ツール本文へ', back: '← メンタルウェルネスラボ', langLabel: '言語:', resetBtn: 'リセット',
      storyBtn: '1080×1920 まとめカード保存 (PNG)', copyBtn: 'フレーズをコピー', shareBtn: 'ツールを共有',
      faqTitle: 'よくある質問', refTitle: '心理学フレームワーク＆参考文献',
      discTitle: '編集・自己省察に関する免責事項：',
      discText: '本ワークスペースは教育的な自己省察ツールであり、臨床診断や医療行為ではありません。',
      privacy: 'プライバシーポリシー', terms: '利用規約',
      copied: 'フレーズをコピーしました！', shared: 'ツールリンクをコピーしました！', savedCard: '1080×1920 まとめカードを保存しました！',
      cardIdxLabel: '指数', cardModeLabel: '区分'
    },
    de: {
      title: 'Beziehungs-Green-Flags & Emotionale Reife Check | DopaBrain',
      metaDesc: 'Kostenloser 12-sprachiger Green-Flag- & Reife-Audit für Beziehungen. Bewerte lokal 5 Säulen emotionaler Sicherheit: Konfliktreparatur, Grenzen, Verlässlichkeit & Verantwortung.',
      kicker: 'BEZIEHUNGSSICHERHEIT & REIFE-AUDIT',
      heroTitle: 'Beziehungs-Green-Flags & Reife-Audit',
      heroLead: 'Wenn die Chemie laut ist, übersieht man leicht, ob eine Verbindung emotional wirklich sicher ist. Bewerte 5 beobachtbare Reife-Verhaltensweisen privat und kläre deinen nächsten Schritt.',
      chip1: '5 Sicherheits-Säulen', chip2: 'Klarheits-Score', chip3: '100 % lokal & privat',
      step1Badge: 'SCHRITT 1 • BEOBACHTBARE REIBUNG PRÜFEN (1 = KLARES GREEN FLAG, 5 = FEHLT / ANGESPANNT)',
      step1Title: 'Wie oft zeigen sich diese Lücken in eurer Beziehungssicherheit aktuell?',
      step1Sub: 'Bewerte beobachtbare Taten — nicht Versprechen. Alles bleibt lokal auf deinem Gerät.',
      inputLabel: 'Optional: 1 nicht verhandelbarer Beziehungsstandard (100 % lokal):',
      ctaBtn: 'Sicherheitsindex & nächsten Schritt berechnen',
      resultBadge: 'SCHRITT 2 • DEIN BEZIEHUNGSSICHERHEITS-AUDIT',
      noteTitle: 'Mein nicht verhandelbarer Standard',
      meterLabel: 'Beziehungs-Green-Flag-Index',
      scriptTitle: 'Direktes Gesprächsskript für klare Standards',
      stepsTitle: '3 geerdete Schritte auf Basis dieses Checks',
      stickyTitle: 'Worte gesucht, ob jemand ein klares „Nein“ respektiert?',
      stickySub: 'Erstelle ruhige, schuldfreie Grenz-Skripte in 12 Sprachen',
      stickyBtn: 'Grenzen-Skripte →',
      skip: 'Zum Tool', back: '← Mental-Wellness-Labor', langLabel: 'Sprache:', resetBtn: 'Zurücksetzen',
      storyBtn: '1080×1920 Zusammenfassung speichern (PNG)', copyBtn: 'Skript kopieren', shareBtn: 'Tool teilen',
      faqTitle: 'Häufig gestellte Fragen', refTitle: 'Psychologische Modelle & Referenzen',
      discTitle: 'Hinweis zur Selbstreflexion:',
      discText: 'Dieser interaktive Arbeitsbereich dient der Selbstreflexion und ersetzt keine klinische Diagnose oder Behandlung.',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen',
      copied: 'Gesprächsskript kopiert!', shared: 'Tool-Link kopiert!', savedCard: '1080×1920 PNG-Karte gespeichert!',
      cardIdxLabel: 'Index', cardModeLabel: 'Modus'
    },
    fr: {
      title: 'Audit Green Flags & Maturité Émotionnelle en Relation | DopaBrain',
      metaDesc: 'Audit gratuit en 12 langues des signaux verts (Green Flags) et de la maturité émotionnelle. Évaluez en local 5 piliers : réparation, respect des limites, constance et responsabilité.',
      kicker: 'AUDIT SÉCURITÉ & MATURITÉ RELATIONNELLE',
      heroTitle: 'Audit Green Flags & Maturité Relationnelle',
      heroLead: 'Quand l’alchimie est forte, on oublie parfois de vérifier si le lien est émotionnellement sûr. Évaluez 5 comportements concrets en privé pour savoir ce qui fonctionne ou demande une limite.',
      chip1: '5 piliers de sécurité', chip2: 'Score de clarté', chip3: '100 % privé (local)',
      step1Badge: 'ÉTAPE 1 • FRICTION OBSERVABLE (1 = FORT GREEN FLAG, 5 = ABSENT / TENDU)',
      step1Title: 'À quelle fréquence ces manques de sécurité relationnelle apparaissent-ils ?',
      step1Sub: 'Notez les actes observables — pas les promesses. Tout reste local sur votre appareil.',
      inputLabel: 'Optionnel : 1 standard non négociable que je veux honorer (100 % local) :',
      ctaBtn: 'Calculer l’indice de sécurité & l’étape suivante',
      resultBadge: 'ÉTAPE 2 • VOTRE AUDIT DE SÉCURITÉ RELATIONNELLE',
      noteTitle: 'Mon standard relationnel non négociable',
      meterLabel: 'Indice Green Flags Relationnels',
      scriptTitle: 'Script direct pour poser vos standards avec calme',
      stepsTitle: '3 actions concrètes issues de cet audit',
      stickyTitle: 'Besoin de tester si un « non » clair est respecté ?',
      stickySub: 'Générez des phrases de limites calmes et sans culpabilité en 12 langues',
      stickyBtn: 'Scripts de limites →',
      skip: 'Aller à l’outil', back: '← Labo Bien-Être Mental', langLabel: 'Langue :', resetBtn: 'Réinitialiser',
      storyBtn: 'Enregistrer carte Résumé 1080×1920 (PNG)', copyBtn: 'Copier le script', shareBtn: 'Partager l’outil',
      faqTitle: 'Questions fréquentes', refTitle: 'Cadres psychologiques & références',
      discTitle: 'Avertissement éditorial d’autoréflexion :',
      discText: 'Cet espace interactif est un outil pédagogique d’autoréflexion, non un diagnostic clinique ni un traitement médical.',
      privacy: 'Confidentialité', terms: 'Conditions',
      copied: 'Script copié !', shared: 'Lien de l’outil copié !', savedCard: 'Carte PNG 1080×1920 enregistrée !',
      cardIdxLabel: 'Indice', cardModeLabel: 'Mode'
    },
    es: { title: 'Auditoría de Green Flags y Madurez Emocional | DopaBrain', heroTitle: 'Auditoría de Green Flags Relacionales', ctaBtn: 'Calcular Índice de Seguridad', back: '← Laboratorio Mental' },
    pt: { title: 'Auditoria de Green Flags e Maturidade Emocional | DopaBrain', heroTitle: 'Auditoria de Green Flags Relacionais', ctaBtn: 'Calcular Índice de Segurança', back: '← Laboratório Mental' },
    ru: { title: 'Аудит «зелёных флагов» и эмоциональной зрелости | DopaBrain', heroTitle: 'Аудит зрелости в отношениях', ctaBtn: 'Рассчитать индекс безопасности', back: '← Лаборатория баланса' },
    hi: { title: 'रिलेशनशिप ग्रीन-फ्लैग व भावनात्मक परिपक्वता ऑडिट | DopaBrain', heroTitle: 'रिलेशनशिप ग्रीन-फ्लैग ऑडिट', ctaBtn: 'सुरक्षा सूचकांक निकालें', back: '← मानसिक स्वास्थ्य लैब' },
    id: { title: 'Audit Green-Flag & Kematangan Emosional Hubungan | DopaBrain', heroTitle: 'Audit Green-Flag Hubungan', ctaBtn: 'Hitung Indeks Keamanan', back: '← Lab Kesehatan Mental' },
    tr: { title: 'İlişki Yeşil Bayrak ve Duygusal Olgunluk Denetimi | DopaBrain', heroTitle: 'İlişki Yeşil Bayrak Denetimi', ctaBtn: 'Güvenlik Endeksini Hesapla', back: '← Zihin Sağlığı Laboratuvarı' }
  };

  var AXES = [
    {
      id: 'respect_no',
      en: 'Friction Around "No" — Pushing back, sulking, or guilting when you set a small limit',
      ko: '거절 수용 부족 — 작은 경계나 거절을 말하면 삐지거나 죄책감을 유발함',
      zh: '对“拒绝”产生摩擦 — 当你设下小边界时，对方反驳、闹情绪或让你内疚',
      ja: '「ノー」への抵抗 — 小さな境界線を引くと拗ねたり罪悪感を抱かせようとする',
      de: 'Reibung beim „Nein“ — Gegendruck, Schmollen oder Schuldgefühle bei kleinen Grenzen',
      fr: 'Friction autour du « non » — Bouderie, insistance ou culpabilisation face à une petite limite',
      es: 'Fricción ante el “no” — Insistencia, enfado o culpa cuando pones un límite pequeño',
      pt: 'Atrito com o “não” — Amuo, insistência ou culpa quando você impõe um pequeno limite'
    },
    {
      id: 'repair_gap',
      en: 'Unrepaired Conflicts — Arguments end in stonewalling, blame-shifting, or sweeping under the rug',
      ko: '갈등 회복 부재 — 다툼 후 회피·책임 전가·잠수로 넘어가고 진정한 사과가 없음',
      zh: '冲突缺少修复 — 争执常以冷暴力、推卸责任或强行翻篇收场，缺乏真诚修补',
      ja: '衝突の未修復 — 言い合いのあと黙り込み・責任転嫁・うやむやで終わり歩み寄りがない',
      de: 'Ungelöste Konflikte — Streit endet mit Mauern, Schuldumkehr oder unter den Teppich kehren',
      fr: 'Conflits non réparés — Mur de silence, renvoi de faute ou tabou au lieu d’une vraie réparation',
      es: 'Conflictos sin reparar — Ley de hielo, culparte o barrer bajo la alfombra sin disculpa real',
      pt: 'Conflitos sem reparo — Silêncio punitivo, transferência de culpa ou fingir que nada ocorreu'
    },
    {
      id: 'consistency',
      en: 'Hot-and-Cold Inconsistency — Warm promises followed by unpredictable withdrawal or mixed signals',
      ko: '일관성 결여 — 따뜻함과 냉담함이 오가고 말과 행동이 자주 어긋남',
      zh: '忽冷忽热不一致 — 温暖承诺之后接连出现难以预测的退缩或矛盾信号',
      ja: '言動の不安定さ — 優しい言葉のあとに予測不能な引きこもりや矛盾した態度が続く',
      de: 'Heiß-Kalt-Widersprüchlichkeit — Warme Versprechen gefolgt von plötzlichem Rückzug',
      fr: 'Inconstance chaud-froid — Promesses chaleureuses suivies de retraits imprévisibles',
      es: 'Inconstancia frío-calor — Promesas cálidas seguidas de retirada impredecible o señales mixtas',
      pt: 'Inconstância quente-e-frio — Promessas calorosas seguidas de afastamento imprevisível'
    },
    {
      id: 'accountability',
      en: 'Defensiveness Over Curiosity — Any gentle feedback turns into an attack or victim-reversal',
      ko: '방어적 태도 — 부드러운 피드백도 공격으로 받아들이거나 오히려 피해자 역할을 취함',
      zh: '防御替代好奇 — 温和反馈也很快被当成指责，或反客为主扮演受害者',
      ja: '好奇心より防衛反応 — 穏やかな相談でも攻撃と受け取り、逆に被害者立場へすり替える',
      de: 'Abwehr statt Neugier — Sanftes Feedback wird als Angriff oder Opferumkehr gedreht',
      fr: 'Défensive plutôt que curiosité — Tout retour doux vire à l’attaque ou au renversement en victime',
      es: 'Actitud defensiva — Cualquier sugerencia amable se vuelve ataque o papel de víctima',
      pt: 'Defensividade em vez de escuta — Qualquer feedback gentil vira ataque ou inversão de vítima'
    },
    {
      id: 'mutual_space',
      en: 'Loss of Individuality — Feeling uneasy seeing friends, resting alone, or having separate opinions',
      ko: '개별 공간 침해 — 혼자 쉬거나 친구를 만나고 다른 의견을 내는 게 눈치 보임',
      zh: '丧失个人空间 — 独处休息、见朋友或拥有不同意见时总会感到隐约不安',
      ja: '個の空間の喪失 — ひとりで休むこと、友人と会うこと、異なる意見を持つことに気を遣う',
      de: 'Verlust von Eigenständigkeit — Unruhe beim Alleinsein, Treffen mit Freunden oder eigener Meinung',
      fr: 'Perte d’espace personnel — Malaise à voir ses amis, se reposer seul(e) ou penser différemment',
      es: 'Pérdida de espacio propio — Incomodidad al ver amistades, descansar a solas u opinar distinto',
      pt: 'Perda de espaço pessoal — Desconforto ao ver amigos, descansar só ou ter opinião própria'
    }
  ];

  var TIERS = {
    low: {
      en: {
        T: 'Low Relational Safety — Trust Observable Patterns Over Potential',
        D: 'Multiple core pillars of emotional maturity are missing right now. Loving someone’s potential cannot compensate for chronic defensiveness, mixed signals, or boundary violations.',
        S: '"I care about being honest with you: consistent follow-through and respectful repair after disagreements are non-negotiable for me to continue investing here."',
        L: [
          'Test ONE clear, calm boundary this week and observe the reaction without softening it.',
          'Journal facts (what was said vs. done) so intermittent warmth does not blur reality.',
          'Lean back into trusted friends or outside support rather than isolating.'
        ]
      },
      ko: {
        T: '낮은 관계 안전 지수 — 가능성이 아닌 반복되는 실제 행동을 믿으세요',
        D: '정서적 성숙도의 핵심 기둥 여러 개가 비어 있습니다. "언젠가 바뀔 거야"라는 기대보다 지금 반복되는 행동 패턴을 직시하고 내 안전을 먼저 지켜야 할 시점입니다.',
        S: '"솔직하게 말할게요. 언행의 일관성과 갈등 후 서로 존중하며 회복하는 과정은 제가 관계를 이어가기 위해 반드시 필요한 기준입니다."',
        L: [
          '이번 주 작고 분명한 경계선 1가지를 말해보고 상대가 어떻게 반응하는지 있는 그대로 관찰하세요.',
          '가끔 보여주는 다정함에 흔들리지 않도록 말과 실제 행동의 차이를 객관적으로 기록하세요.',
          '혼자 고민하지 말고 믿을 수 있는 친구·가족과의 연결을 넓혀 시야를 지키세요.'
        ]
      },
      zh: {
        T: '关系安全度偏低 — 信任持续可见的行为，而非“未来潜力”',
        D: '情绪成熟的多项核心支柱当前明显缺席。爱上一个人的“潜力”，无法弥补长期的防御反击、矛盾信号或边界越位。',
        S: '“我想对你坦诚表达：言行一致的兑现，以及分歧后相互尊重的修复过程，是我继续投入这段关系不可缺少的底线。”',
        L: [
          '本周测试 1 条清晰冷静的边界，不要刻意软化表达，安静观察对方如何反应。',
          '记录客观事实（说了什么 vs 做了什么），避免被偶发的温柔模糊对现实的判断。',
          '主动向信赖的朋友或外部支持系统靠拢，避免在困惑中自我孤立。'
        ]
      },
      ja: {
        T: '関係安全度が低め — 「変わる可能性」より繰り返される行動を信じよう',
        D: '感情的成熟の核となる柱が複数欠けています。「いつか分かってくれるはず」という期待だけでは、慢性的な防衛や曖昧な態度・境界侵害を補えません。',
        S: '「正直に伝えます。言動の一貫性と、意見がぶつかったあとに敬意をもって修復できることは、私がこの関係を続けていく上で譲れない基準です。」',
        L: [
          '今週、曖昧に濁さず落ち着いた明確な境界線を 1 つだけ伝え、相手の実際の反応を観察する。',
          'たまに見せる優しさで現実がぼやけないよう、「言ったこと」と「行動」を事実ベースで書き留める。',
          '一人で抱え込まず、信頼できる友人や外部の支えとのつながりを意図的に保つ。'
        ]
      },
      de: {
        T: 'Geringe Beziehungssicherheit — Beobachte echte Muster statt Potenzial',
        D: 'Mehrere Grundpfeiler emotionaler Reife fehlen aktuell. Hoffnung auf zukünftige Besserung gleicht chronische Abwehr, gemischte Signale oder Grenzverletzungen nicht aus.',
        S: '„Ich möchte ehrlich mit dir sein: Verlässliches Einhalten von Absprachen und respektvolle Reparatur nach Konflikten sind für mich nicht verhandelbar, wenn ich hier weiter investiere.“',
        L: [
          'Setze diese Woche EINE klare, ruhige Grenze, ohne sie abzuschwächen, und beobachte die Reaktion.',
          'Notiere Fakten (gesagt vs. getan), damit gelegentliche Wärme nicht die Realität verschleiert.',
          'Stärke den Kontakt zu vertrauten Freunden oder Unterstützung außerhalb, statt dich zu isolieren.'
        ]
      },
      fr: {
        T: 'Sécurité relationnelle faible — Fiez-vous aux faits répétés, pas au potentiel',
        D: 'Plusieurs piliers clés de maturité émotionnelle manquent actuellement. Espérer qu’une personne change ne compense ni la défensive chronique ni le non-respect des limites.',
        S: '« Je préfère être honnête avec toi : la cohérence entre paroles et actes ainsi qu’une vraie réparation après un désaccord sont non négociables pour que je continue à m’investir ici. »',
        L: [
          'Posez UNE limite claire et calme cette semaine sans l’édulcorer, puis observez la réaction.',
          'Notez les faits objectifs (dit vs fait) pour ne pas laisser des élans ponctuels brouiller votre lucidité.',
          'Appuyez-vous sur des amis de confiance ou un soutien extérieur plutôt que de rester isolé(e).'
        ]
      },
      es: {
        T: 'Seguridad relacional baja — Confía en patrones observables, no en promesas',
        D: 'Faltan varios pilares clave de madurez emocional ahora mismo. Amar el potencial de alguien no compensa actitudes defensivas crónicas ni límites vulnerados.',
        S: '«Prefiero ser honesto contigo: la coherencia entre palabras y hechos y la reparación respetuosa tras un desacuerdo son innegociables para mí.»',
        L: [
          'Prueba UNA vez esta semana un límite claro y tranquilo sin suavizarlo y observa la reacción.',
          'Anota hechos concretos (qué se dijo vs. qué se hizo) para que el afecto intermitente no nuble la realidad.',
          'Apóyate en amistades de confianza o ayuda externa en lugar de aislarte.'
        ]
      },
      pt: {
        T: 'Segurança relacional baixa — Confie nos fatos repetidos, não no potencial',
        D: 'Vários pilares centrais de maturidade emocional faltam agora. Esperar que alguém mude não compensa defensividade crônica nem limites desrespeitados.',
        S: '“Prefiro ser sincero com você: coerência entre fala e prática e reparo respeitoso após desacordos são inegociáveis para eu continuar investindo aqui.”',
        L: [
          'Teste UMA fronteira clara e calma esta semana sem suavizar e observe a reação.',
          'Anote fatos reais (o que foi dito vs. feito) para que calor pontual não mascare a realidade.',
          'Fortaleça laços com amigos de confiança ou apoio externo em vez de se isolar.'
        ]
      }
    },
    mid: {
      en: {
        T: 'Mixed Signals — Clarify Expectations & Watch Follow-Through',
        D: 'There are real strengths here alongside a few recurring friction points. Emotional maturity shows up in whether both people can discuss a gap calmly and adjust behaviors consistently.',
        S: '"I really value what we share, and I noticed we keep getting stuck around [topic]. Can we agree on one clearer habit for handling that next time?"',
        L: [
          'Pick the single highest-scoring friction axis and bring it up during a calm moment, not mid-fight.',
          'Watch actions over the next 30 days—sustained effort beats dramatic apologies.',
          'Keep nurturing your own hobbies, friendships, and nervous system stability.'
        ]
      },
      ko: {
        T: '혼합 신호 구간 — 기대치를 명확히 말하고 일관된 변화를 지켜보세요',
        D: '좋은 점과 반복되는 마찰 지점이 함께 공존합니다. 성숙한 관계인지는 불편한 주제를 꺼냈을 때 방어하지 않고 실제로 행동을 조율하는지로 판가름 납니다.',
        S: '"함께하는 시간을 소중히 여기지만 [특정 주제]에서 계속 엇갈리는 느낌이에요. 다음번에는 서로 더 편하도록 구체적인 약속을 하나 정해볼 수 있을까요?"',
        L: [
          '가장 점수가 높았던 마찰 항목 1가지만 골라 싸울 때가 아닌 평온한 시간에 대화해 보세요.',
          '화려한 사과보다 앞으로 30일간 작은 행동이 꾸준히 바뀌는지 지켜보세요.',
          '관계에 과몰입하지 않도록 나만의 취미·인간관계·휴식 리듬을 계속 유지하세요.'
        ]
      },
      zh: {
        T: '混合信号区间 — 明确表达期待并观察后续落实',
        D: '这段关系既有真实优点，也伴随着几处反复摩擦。成熟度体现在双方能否平静探讨这些落差，并在行动上做出持续调整。',
        S: '“我很珍惜我们之间的连接，也注意到我们在【这个话题】上总容易卡住。下次遇到类似情况时，我们可以先约定好一个更清晰的应对习惯吗？”',
        L: [
          '只挑摩擦分数最高的那 1 个议题，选在双方心态平和时开启对话，而非争吵当下。',
          '接下来 30 天重点观察实际行动——持续的微调远比情绪化道歉更有分量。',
          '继续经营自己的兴趣爱好、友情与神经系统稳定节奏，避免关系过度捆绑。'
        ]
      },
      ja: {
        T: '混合シグナル帯 — 期待値を言葉にし、行動の変化を見極めよう',
        D: '確かな良さがある一方で、繰り返す摩擦ポイントも同居しています。成熟した関係かは、ズレを穏やかに話し合い、実際に行動を継続調整できるかで測れます。',
        S: '「二人の関係は大切だからこそ、【この話題】で何度もすれ違っている気がしています。次からはお互い楽になる具体的なルールを1つ決めてみませんか？」',
        L: [
          'いちばんスコアが高かった摩擦項目 1 つだけを選び、喧嘩中ではなく落ち着いた時間に話し合う。',
          'これからの30日間の行動を見る——派手な謝罪よりも、小さな継続的変化が答えになります。',
          '自分の趣味・交友関係・生活の安定リズムを手放さず大切に保ち続ける。'
        ]
      },
      de: {
        T: 'Gemischte Signale — Erwartungen klären & Umsetzung beobachten',
        D: 'Neben echten Stärken gibt es wiederkehrende Reibungspunkte. Emotionale Reife zeigt sich darin, ob ihr ruhig darüber sprechen und Verhalten dauerhaft anpassen könnt.',
        S: '„Ich schätze sehr, was wir teilen, und merke zugleich, dass wir bei [Thema] immer wieder festhängen. Können wir dafür beim nächsten Mal eine klarere Gewohnheit vereinbaren?“',
        L: [
          'Greife die eine Reibungsachse mit dem höchsten Wert in einem ruhigen Moment auf — nicht mitten im Streit.',
          'Beobachte die nächsten 30 Tage konkrete Taten — konstante Änderung zählt mehr als große Entschuldigungen.',
          'Pflege weiter deine eigenen Hobbys, Freundschaften und innere Ruhe.'
        ]
      },
      fr: {
        T: 'Signaux mitigés — Clarifiez vos attentes et observez les actes',
        D: 'De vraies qualités coexistent avec quelques frictions récurrentes. La maturité se voit dans la capacité à aborder un écart au calme et à ajuster durablement les gestes.',
        S: '« J’apprécie vraiment ce que nous partageons, et je remarque que nous coinçons souvent sur [sujet]. Peut-on se mettre d’accord sur une habitude plus claire la prochaine fois ? »',
        L: [
          'Choisissez le seul axe de friction le plus élevé et abordez-le à tête reposée, jamais à chaud.',
          'Observez les actes sur les 30 prochains jours : la constance vaut bien plus que de grands discours.',
          'Continuez de nourrir vos propres loisirs, amitiés et votre équilibre nerveux.'
        ]
      },
      es: {
        T: 'Señales mixtas — Aclara expectativas y observa la constancia real',
        D: 'Hay fortalezas reales junto con varios puntos de fricción repetidos. La madurez emocional se nota en si ambos pueden hablar con calma y ajustar hábitos de forma estable.',
        S: '«Valoro mucho lo que compartimos y noto que solemos atascarnos en [tema]. ¿Podemos acordar un hábito más claro para la próxima vez?»',
        L: [
          'Elige el eje con mayor puntuación de fricción y háblalo en un momento tranquilo, no en medio de una discusión.',
          'Observa acciones concretas durante 30 días: el cambio constante vale más que disculpas dramáticas.',
          'Sigue cuidando tus propios pasatiempos, amistades y calma nerviosa.'
        ]
      },
      pt: {
        T: 'Sinais mistos — Esclareça expectativas e observe a consistência',
        D: 'Existem pontos fortes reais junto a atritos recorrentes. A maturidade aparece na capacidade de conversar com calma e ajustar comportamentos com constância.',
        S: '“Valorizo muito o que temos e notei que sempre travamos em [tema]. Podemos combinar um hábito mais claro para lidar com isso da próxima vez?”',
        L: [
          'Escolha o eixo com maior atrito e aborde em um momento calmo, nunca no meio de uma briga.',
          'Observe atitudes concretas nos próximos 30 dias — constância vale mais que grandes desculpas.',
          'Continue cultivando seus hobbies, amizades e estabilidade emocional.'
        ]
      }
    },
    high: {
      en: {
        T: 'Strong Green-Flag Foundation — Deepen Mutual Trust & Appreciation',
        D: 'This dynamic shows genuine emotional maturity: room for honest "no"s, consistent follow-through, and repair after bumps. Healthy love often feels calm and steady rather than chaotic.',
        S: '"I really appreciate how calmly we can talk things through and respect each other’s space—it makes me feel genuinely safe with you."',
        L: [
          'Name and appreciate specific green-flag behaviors out loud so they stay strong.',
          'Keep practicing proactive check-ins before small misunderstandings grow.',
          'Remember that calm steadiness is a sign of safety, not boredom.'
        ]
      },
      ko: {
        T: '탄탄한 그린플래그 기반 — 상호 신뢰와 감사를 계속 키워가세요',
        D: '정중한 거절이 통하고, 언행이 일관되며, 갈등 후에도 회복이 가능한 성숙한 관계 기반입니다. 건강한 관계는 롤러코스터가 아니라 편안하고 예측 가능한 안정감으로 다가옵니다.',
        S: '"서로의 공간을 존중하고 불편한 이야기도 차분하게 풀어갈 수 있어서 정말 고맙고 안전하게 느껴져요."',
        L: [
          '상대의 성숙한 배려와 일관된 행동을 구체적으로 표현하며 긍정적 순환을 강화하세요.',
          '작은 오해가 커지기 전에 가볍게 마음을 나누는 소통 습관을 이어가세요.',
          '자극 없는 편안함이 지루함이 아니라 진짜 정서적 안전의 신호임을 기억하세요.'
        ]
      },
      zh: {
        T: '稳固的绿旗关系基础 — 深化互信与正向表达',
        D: '这段关系展现出真正的情绪成熟度：允许坦诚说“不”、言行一致，且冲突后能有效修复。健康的爱往往平和稳定，而非戏剧化起伏。',
        S: '“我很欣赏我们能心平气和地沟通分歧，也尊重彼此的独立空间——这让我和你相处时感到很安心。”',
        L: [
          '把观察到的具体“绿旗”举动说出来肯定对方，让良性互动不断巩固。',
          '在小误会扩大之前保持温和的日常对齐与情绪交流。',
          '提醒自己：平静安稳是安全感的标志，而不是乏味无趣。'
        ]
      },
      ja: {
        T: '強固なグリーンフラッグ基盤 — 相互信頼と感謝を深めよう',
        D: '穏やかに「ノー」が言えて、言動が一致し、すれ違いのあとも修復できる成熟した関係性です。健やかな愛情は激しいジェットコースターではなく、静かな安心感として感じられます。',
        S: '「お互いの時間を尊重しながら、難しい話も落ち着いて話し合えるのが本当にありがたくて、安心して一緒にいられます。」',
        L: [
          '相手の思いやりや一貫したグリーンフラッグ行動を具体的に言葉にして感謝を伝える。',
          '小さな誤解が大きくなる前に、気軽なチェックイン会話を続ける。',
          '波風の少ない穏やかさは「退屈」ではなく「本当の心理的安全」のサインだと覚えておく。'
        ]
      },
      de: {
        T: 'Starkes Green-Flag-Fundament — Vertrauen & Wertschätzung vertiefen',
        D: 'Diese Dynamik zeigt echte emotionale Reife: Raum für ehrliche „Neins“, Verlässlichkeit und Reparatur nach Konflikten. Gesunde Liebe fühlt sich oft ruhig und tragfähig an statt chaotisch.',
        S: '„Ich schätze total, wie ruhig wir Dinge besprechen und gegenseitig unseren Freiraum achten können — bei dir fühle ich mich wirklich sicher.“',
        L: [
          'Benenne konkrete Green-Flag-Verhaltensweisen offen mit Wertschätzung, damit sie stark bleiben.',
          'Pflege regelmäßige kleine Check-ins, bevor Missverständnisse anwachsen.',
          'Erinnere dich: Ruhige Beständigkeit ist ein Zeichen von Sicherheit, nicht von Langeweile.'
        ]
      },
      fr: {
        T: 'Solide socle de Green Flags — Cultivez confiance et gratitude mutuelle',
        D: 'Cette dynamique révèle une vraie maturité émotionnelle : droit à un « non » sincère, fiabilité et réparation après les accrocs. Un lien sain paraît souvent calme et stable plutôt que chaotique.',
        S: '« J’apprécie vraiment la façon apaisée dont nous pouvons tout aborder tout en respectant l’espace de chacun — je me sens en vraie sécurité avec toi. »',
        L: [
          'Nommez et remerciez à voix haute les comportements précis de respect et de fiabilité.',
          'Poursuivez des points réguliers tout simples avant que de petits malentendus ne s’installent.',
          'Rappelez-vous que la stabilité sereine est le signe d’une vraie sécurité affective, pas d’un ennui.'
        ]
      },
      es: {
        T: 'Base sólida de Green Flags — Cultiva confianza y gratitud mutua',
        D: 'Esta dinámica muestra madurez emocional genuina: espacio para decir «no» con honestidad, constancia y reparación tras los roces. Un vínculo sano suele sentirse estable y sereno.',
        S: '«Valoro muchísimo lo tranquilos que podemos conversar todo respetando el espacio de ambos; contigo me siento realmente en paz y a salvo.»',
        L: [
          'Nombra y agradece en voz alta conductas concretas positivas para reforzarlas.',
          'Mantén pequeños chequeos preventivos antes de que crezcan malentendidos.',
          'Recuerda que la calma predecible es señal de seguridad, no de aburrimiento.'
        ]
      },
      pt: {
        T: 'Base forte de Green Flags — Aprofunde confiança e gratidão mútua',
        D: 'Essa dinâmica mostra maturidade emocional real: liberdade para dizer “não” com sinceridade, constância e reparo após atritos. Amor saudável costuma ser estável e sereno.',
        S: '“Admiro muito a calma com que conseguimos conversar sobre tudo respeitando o espaço de cada um — sinto segurança verdadeira com você.”',
        L: [
          'Reconheça e elogie comportamentos positivos específicos para que continuem fortes.',
          'Mantenha conversas curtas preventivas antes que ruídos pequenos cresçam.',
          'Lembre-se de que constância tranquila é sinal de segurança, não de tédio.'
        ]
      }
    }
  };

  var STORAGE_KEY = 'dopabrain_green_flag_v1';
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

  function loc(obj) {
    return obj[state.lang] || obj.en;
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'green_flag_audit_complete', {
        tool_slug: 'relationship-green-flag-audit',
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
    return { pct: pct, band: band, tier: loc(TIERS[band]) };
  }

  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute();

    document.getElementById('verdictTitle').textContent = res.tier.T;
    document.getElementById('verdictDesc').textContent = res.tier.D;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier.S;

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
    res.tier.L.forEach(function (item) {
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
      var shareUrl = 'https://dopabrain.com/portal/tools/relationship-green-flag-audit.html' + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: 'relationship-green-flag-audit',
        filename: 'dopabrain-relationship-green-flag-audit-card.png',
        badge: t('kicker'),
        headline: res.tier.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel'), value: res.pct + '%' },
          { label: t('cardModeLabel'), value: res.band.toUpperCase() }
        ],
        quote: res.tier.S,
        accent: '#10b981',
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
