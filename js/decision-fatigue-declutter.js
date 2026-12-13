/* Decision Fatigue & Mental Declutter Filter
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
    en: {
      title: 'Decision Fatigue & Mental Declutter Filter | DopaBrain',
      metaDesc: 'Free 12-language Decision Fatigue & Mental Declutter Filter. Audit 6 daily micro-decision drains and lock in 3 Default Automation Rules locally.',
      skip: 'Skip to Decision Fatigue Filter', back: '← Mental Wellness Lab', langLabel: 'Language:',
      kicker: 'ESSENTIALISM & EXECUTIVE RELIEF', heroTitle: 'Decision Fatigue & Mental Declutter Filter',
      heroLead: 'Too tired by 4 PM to choose dinner or answer one email? Check the 6 daily micro-decision drains burning your executive fuel and generate a personalized 3-rule Default Automation Rulebook locally.',
      chip1: '6 Choice Drains', chip2: '3 Default Rules', chip3: '100% Private (Local)',
      step1Badge: 'STEP 1 • CHECK DAILY MICRO-DECISION DRAINS',
      step1Title: 'Which repetitive daily choices drain your brain most?',
      step1Sub: 'Tap every decision category that repeatedly stalls you or steals mental RAM.',
      ruleLabel: 'Optional: 1 daily choice I will turn into a fixed Default Rule tomorrow (100% local):',
      buildBtn: 'Calculate Fatigue & Build Default Rules', resetBtn: 'Reset',
      resultBadge: 'STEP 2 • YOUR DEFAULT AUTOMATION RULEBOOK',
      ruleBoxTitle: 'My #1 Automated Default Rule Starting Tomorrow',
      meterLoad: 'Daily Micro-Decision Load',
      stepsTitle: '3 High-Leverage Default Rules to Protect Prefrontal Fuel',
      storyBtn: 'Save 1080×1920 Rulebook Card (PNG)', copyBtn: 'Copy Default Rules', shareBtn: 'Share Tool',
      bridgeMatTitle: 'Weighted Decision Matrix', bridgeMatDesc: 'Resolve one big high-stakes dilemma objectively in 2 minutes.',
      bridgeCogTitle: 'Cognitive Load Calculator', bridgeCogDesc: 'Measure working-memory saturation and trim open tabs.',
      bridgeEngTitle: 'Emotional Energy Audit', bridgeEngDesc: 'Cut low-value obligations with an 80/20 Stop-Doing boundary.',
      faqTitle: 'Frequently Asked Questions', refTitle: 'Behavioral Science & Productivity References',
      discTitle: 'Editorial Self-Reflection Disclaimer:',
      discText: 'This mental declutter filter is an educational productivity and cognitive-load planning aid, not medical or clinical assessment.',
      privacy: 'Privacy Policy', terms: 'Terms',
      stickyTitle: 'Stuck on one big choice right now?',
      stickySub: 'Score your options objectively in our Weighted Decision Matrix',
      stickyBtn: 'Decision Matrix →',
      copied: 'Default automation rules copied!', shared: 'Tool link copied!', savedCard: '1080×1920 Default Rulebook Card saved!',
      cardBadge: 'MENTAL DECLUTTER · DEFAULT RULES', cardSub: 'Protect Prefrontal Fuel for What Matters', cardDrainsLabel: 'Drains', cardRulesLabel: 'Rules', cardRulesVal: '3 Active',
      cardQuoteFallback: 'Decide once upstream so trivial choices stop stealing your afternoon.'
    },
    ko: {
      title: '결정 피로·정신 정리 필터 & 기본값(Default) 자동화 규칙 | DopaBrain',
      metaDesc: '오후 4시만 되면 저녁 메뉴 고르기도 힘든가요? 6가지 일상 미세 결정 피로 원인을 점검하고 전전두엽 에너지를 지키는 3가지 기본값 자동화 규칙을 만드세요.',
      skip: '결정 피로 필터로 이동', back: '← 멘탈 웰니스 랩', langLabel: '언어:',
      kicker: '본질주의 & 전전두엽 에너지 보호 랩', heroTitle: '결정 피로·정신 정리 필터',
      heroLead: '오후만 되면 사소한 답장이나 식사 선택조차 버거우신가요? 하루 에너지를 갉아먹는 6가지 반복 미세 결정을 점검하고, 고민 없이 굴러가는 3가지 "기본값 자동화 규칙"을 설계하세요.',
      chip1: '6가지 결정 누수 점검', chip2: '3가지 기본값 자동화', chip3: '100% 로컬 비공개',
      step1Badge: '1단계 • 매일 반복되는 미세 결정 누수 선택',
      step1Title: '어떤 반복 선택이 내 뇌 에너지를 가장 많이 깎아먹나요?',
      step1Sub: '자주 멈칫하게 만들거나 머릿속 RAM을 점유하는 항목을 모두 선택하세요.',
      ruleLabel: '선택: 내일부터 고민 없이 고정할 나만의 기본값(Default) 1가지 (100% 로컬):',
      buildBtn: '결정 피로 계산 & 기본값 규칙 생성', resetBtn: '초기화',
      resultBadge: '2단계 • 나의 기본값 자동화 룰북',
      ruleBoxTitle: '내일부터 고정하는 나의 #1 기본값 규칙',
      meterLoad: '일일 미세 결정 부하',
      stepsTitle: '전전두엽 연료를 아끼는 3가지 기본값 규칙',
      storyBtn: '1080×1920 룰북 카드 저장 (PNG)', copyBtn: '규칙 복사', shareBtn: '도구 공유',
      bridgeMatTitle: '가중치 의사결정 매트릭스', bridgeMatDesc: '중요한 큰 고민 1가지를 2분 만에 객관적으로 점수화합니다.',
      bridgeCogTitle: '인지 부하 계산기', bridgeCogDesc: '머릿속 열린 탭과 작업 기억 과부하를 수치로 확인합니다.',
      bridgeEngTitle: '감정 에너지 누수 감사', bridgeEngDesc: '80/20 중단 목록으로 저효율 약속을 정리합니다.',
      faqTitle: '자주 묻는 질문', refTitle: '행동과학 및 생산성 참고문헌',
      discTitle: '편집 및 자기성찰 안내:',
      discText: '본 도구는 교육용 생산성·인지 부하 정리 가이드이며 의학적 진단이 아닙니다.',
      privacy: '개인정보처리방침', terms: '이용약관',
      stickyTitle: '지금 당장 결정해야 할 큰 선택이 있나요?',
      stickySub: '가중치 의사결정 매트릭스로 2분 만에 객관적 비교표를 만들어 보세요',
      stickyBtn: '결정 매트릭스 →',
      copied: '기본값 자동화 규칙을 복사했습니다!', shared: '도구 링크를 복사했습니다!', savedCard: '1080×1920 기본값 룰북 카드를 저장했습니다!',
      cardBadge: '정신 정리 · 기본값 룰북', cardSub: '중요한 일에 전전두엽 에너지 보존', cardDrainsLabel: '누수', cardRulesLabel: '규칙', cardRulesVal: '3개 활성',
      cardQuoteFallback: '사소한 선택을 미리 고정하면 오후의 집중력이 살아납니다.'
    },
    zh: {
      title: '决策疲劳与大脑减负过滤器 | DopaBrain',
      metaDesc: '免费12语言决策疲劳与大脑减负过滤器。在本地排查6类日常微决策消耗，锁定3条节省前额叶能量的默认自动化规则。',
      skip: '跳至决策疲劳过滤器', back: '← 心理健康实验室', langLabel: '语言：',
      kicker: '精要主义与执行功能减负', heroTitle: '决策疲劳与大脑减负过滤器',
      heroLead: '一到下午四点连晚饭吃什么或回一封邮件都觉得累？在本地排查每天白白燃烧前额叶精力的6类微决策消耗，生成专属3条“默认自动化规则”。',
      chip1: '6类决策消耗', chip2: '3条默认规则', chip3: '100% 本地私密',
      step1Badge: '第 1 步 • 勾选每天重复消耗注意力的微决策',
      step1Title: '哪些日复一日的琐碎选择最耗费你的脑力？',
      step1Sub: '勾选每一个经常让你卡顿或占用脑内存的决策类别。',
      ruleLabel: '可选：明天起我将固化为默认规则的1个日常选择（100% 本地）：',
      buildBtn: '测算疲劳度并生成默认规则', resetBtn: '重置',
      resultBadge: '第 2 步 • 你的默认自动化规则手册',
      ruleBoxTitle: '明天起生效的我的 #1 默认规则',
      meterLoad: '每日微决策负荷',
      stepsTitle: '保护前额叶精力的3条高杠杆默认规则',
      storyBtn: '保存 1080×1920 卡片 (PNG)', copyBtn: '复制默认规则', shareBtn: '分享工具',
      bridgeMatTitle: '加权决策矩阵', bridgeMatDesc: '2分钟客观评分解决一个高权重重大难题。',
      bridgeCogTitle: '认知负荷计算器', bridgeCogDesc: '量化工作记忆饱和度并清理大脑待办标签页。',
      bridgeEngTitle: '情绪能量泄漏审计', bridgeEngDesc: '用 80/20 停止清单削减低价值义务。',
      faqTitle: '常见问题解答', refTitle: '行为科学与效率参考',
      discTitle: '编辑与自我反思声明：',
      discText: '本减负过滤器为教育性认知负荷规划工具，不构成医疗或临床评估。',
      privacy: '隐私政策', terms: '使用条款',
      stickyTitle: '现在正卡在一个重大抉择上吗？',
      stickySub: '用加权决策矩阵在2分钟内客观比较各个选项',
      stickyBtn: '决策矩阵 →',
      copied: '已复制默认自动化规则！', shared: '已复制工具链接！', savedCard: '已保存 1080×1920 默认规则卡片！',
      cardBadge: '大脑减负 · 默认规则', cardSub: '把前额叶能量留给真正重要的事', cardDrainsLabel: '消耗点', cardRulesLabel: '规则', cardRulesVal: '3条生效',
      cardQuoteFallback: '在上游一次性做好默认决定，别让琐事偷走你的整个下午。'
    },
    ja: {
      title: '決断疲れ・脳の断捨離フィルター | DopaBrain',
      metaDesc: '夕方になると晩ご飯すら決められないほど疲れていませんか？毎日の小さな決断漏れ6つを点検し、前頭葉のエネルギーを守る3つのデフォルト自動化ルールを作成。',
      skip: '決断疲れフィルターへ', back: '← ウェルネスラボ', langLabel: '言語：',
      kicker: 'エッセンシャル思考＆実行機能ケア', heroTitle: '決断疲れ・デフォルト自動化',
      heroLead: '16時頃には夕飯やメール1通の返信すら億劫になっていませんか？脳のRAMを削る6つの小さな反復決断をローカルで点検し、迷わず回る3つの「デフォルトルール」を作ります。',
      chip1: '6つの決断漏れ', chip2: '3つのデフォルトルール', chip3: '100% ローカル非公開',
      step1Badge: 'ステップ 1 • 毎日繰り返す小さな決断漏れをチェック',
      step1Title: 'どの反復的な選択が脳のエネルギーを最も奪っていますか？',
      step1Sub: '迷って手が止まりやすい項目をすべてタップしてください。',
      ruleLabel: '任意：明日から迷わず固定するデフォルトルール 1つ（100%ローカル）：',
      buildBtn: '負荷を計算してルールを作成', resetBtn: 'リセット',
      resultBadge: 'ステップ 2 • デフォルト自動化ルールブック',
      ruleBoxTitle: '明日から固定する私の #1 デフォルトルール',
      meterLoad: '1日の微細決断負荷',
      stepsTitle: '前頭葉の燃料を守る3つの高効果ルール',
      storyBtn: '1080×1920 カード保存 (PNG)', copyBtn: 'ルールをコピー', shareBtn: 'ツールを共有',
      bridgeMatTitle: '加重意思決定マトリクス', bridgeMatDesc: '重要な大きな選択1つを2分で客観スコア化します。',
      bridgeCogTitle: '認知負荷計算機', bridgeCogDesc: 'ワーキングメモリの飽和度と開きすぎた思考タブを整理。',
      bridgeEngTitle: '感情エネルギー漏れ点検', bridgeEngDesc: '80/20の「やらないことリスト」で低価値な義務を削減。',
      faqTitle: 'よくある質問', refTitle: '行動科学・生産性リファレンス',
      discTitle: '編集および自己理解に関するご案内：',
      discText: '本ツールは認知負荷を整理するための教育用プランナーであり、医療・臨床的評価ではありません。',
      privacy: 'プライバシーポリシー', terms: '利用規約',
      stickyTitle: '今まさに大きな決断で立ち止まっていますか？',
      stickySub: '加重意思決定マトリクスで2分で客観的に比較しましょう',
      stickyBtn: '決定マトリクス →',
      copied: 'デフォルトルールをコピーしました！', shared: 'ツールリンクをコピーしました！', savedCard: '1080×1920 ルールブックを保存しました！',
      cardBadge: '思考の断捨離 · デフォルト化', cardSub: '大切なことのために前頭葉の余力を守る', cardDrainsLabel: '消耗源', cardRulesLabel: 'ルール', cardRulesVal: '3つ稼働',
      cardQuoteFallback: '上流で一度デフォルトを決めてしまえば、午後の集中力が奪われない。'
    },
    de: {
      title: 'Entscheidungsmüdigkeit & Mental-Declutter-Filter | DopaBrain',
      metaDesc: 'Kostenloser 12-Sprachen-Filter gegen Entscheidungsmüdigkeit. Prüfe 6 alltägliche Energiefresser und sichere dir lokal 3 automatische Standardregeln.',
      skip: 'Zum Filter springen', back: '← Wellness-Lab', langLabel: 'Sprache:',
      kicker: 'ESSENTIALISMUS & KOGNITIVE ENTLASTUNG', heroTitle: 'Entscheidungsmüdigkeit-Filter',
      heroLead: 'Um 16 Uhr zu erschöpft, um ein Abendessen zu wählen oder eine E-Mail zu beantworten? Prüfe 6 alltägliche Mikro-Entscheidungen lokal und erstelle ein Regelbuch mit 3 Standardregeln.',
      chip1: '6 Entscheidungs-Lecks', chip2: '3 Standardregeln', chip3: '100% Privat (Lokal)',
      step1Badge: 'SCHRITT 1 • TÄGLICHE MIKRO-ENTSCHEIDUNGEN PRÜFEN',
      step1Title: 'Welche wiederkehrenden Alltagswahlen kosten dein Gehirn am meisten Kraft?',
      step1Sub: 'Tippe alle Kategorien an, die dich wiederholt aufhalten oder mentale Energie fressen.',
      ruleLabel: 'Optional: 1 tägliche Wahl, die ab morgen eine feste Standardregel wird (100% lokal):',
      buildBtn: 'Standardregeln erstellen', resetBtn: 'Zurücksetzen',
      resultBadge: 'SCHRITT 2 • DEIN AUTOMATIK-REGELBUCH',
      ruleBoxTitle: 'Meine #1 Standardregel ab morgen',
      meterLoad: 'Tägliche Entscheidungs-Last',
      stepsTitle: '3 wirksame Standardregeln zum Schutz deines Fokus',
      storyBtn: '1080×1920 Karte speichern (PNG)', copyBtn: 'Regeln kopieren', shareBtn: 'Tool teilen',
      bridgeMatTitle: 'Gewichtete Entscheidungsmatrix', bridgeMatDesc: 'Löse ein großes Dilemma objektiv in 2 Minuten.',
      bridgeCogTitle: 'Kognitive-Last-Rechner', bridgeCogDesc: 'Miss die Auslastung deines Arbeitsgedächtnisses.',
      bridgeEngTitle: 'Emotionale Energie-Bilanz', bridgeEngDesc: 'Streiche überflüssige Pflichten per 80/20-Stopp-Liste.',
      faqTitle: 'Häufig gestellte Fragen', refTitle: 'Verhaltenswissenschaft & Quellen',
      discTitle: 'Redaktioneller Selbstreflexions-Hinweis:',
      discText: 'Dieser Filter ist eine pädagogische Planungshilfe für Produktivität und kognitive Entlastung, keine medizinische Beurteilung.',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen',
      stickyTitle: 'Hängst du gerade an einer großen Entscheidung?',
      stickySub: 'Bewerte deine Optionen objektiv in der Entscheidungsmatrix',
      stickyBtn: 'Matrix →',
      copied: 'Standardregeln kopiert!', shared: 'Tool-Link kopiert!', savedCard: '1080×1920 Regel-Karte gespeichert!',
      cardBadge: 'MENTAL DECLUTTER · STANDARDREGELN', cardSub: 'Schütze exekutive Energie für Wesentliches', cardDrainsLabel: 'Lecks', cardRulesLabel: 'Regeln', cardRulesVal: '3 Aktiv',
      cardQuoteFallback: 'Einmal vorab als Standard entscheiden — so rauben Kleinigkeiten nicht den Nachmittag.'
    },
    fr: {
      title: 'Filtre Fatigue Décisionnelle & Règles par Défaut | DopaBrain',
      metaDesc: 'Filtre gratuit en 12 langues contre la fatigue décisionnelle. Identifiez 6 micro-décisions qui épuisent votre mental et fixez 3 règles par défaut en local.',
      skip: 'Aller au filtre décisionnel', back: '← Laboratoire', langLabel: 'Langue :',
      kicker: 'ESSENTIALISME & ALLÈGEMENT COGNITIF', heroTitle: 'Filtre Fatigue Décisionnelle',
      heroLead: 'Trop épuisé à 16 h pour choisir le dîner ou répondre à un e-mail ? Repérez les 6 micro-décisions qui brûlent votre énergie exécutive et créez en local 3 règles automatiques par défaut.',
      chip1: '6 Fuites Décisionnelles', chip2: '3 Règles par Défaut', chip3: '100% Privé (Local)',
      step1Badge: 'ÉTAPE 1 • REPÉRER LES MICRO-DÉCISIONS RÉPÉTITIVES',
      step1Title: 'Quels choix quotidiens répétitifs épuisent le plus votre cerveau ?',
      step1Sub: 'Touchez chaque catégorie qui vous ralentit souvent ou sature votre mémoire vive.',
      ruleLabel: 'Facultatif : 1 choix quotidien que je transforme en règle fixe demain (100% local) :',
      buildBtn: 'Calculer et créer mes règles', resetBtn: 'Réinitialiser',
      resultBadge: 'ÉTAPE 2 • VOTRE LIVRET DE RÈGLES PAR DÉFAUT',
      ruleBoxTitle: 'Ma règle par défaut n°1 dès demain',
      meterLoad: 'Charge quotidienne de micro-décisions',
      stepsTitle: '3 Règles Fortes pour Préserver Votre Énergie Préfrontale',
      storyBtn: 'Enregistrer carte 1080×1920 (PNG)', copyBtn: 'Copier les règles', shareBtn: 'Partager',
      bridgeMatTitle: 'Matrice de Décision Pondérée', bridgeMatDesc: 'Tranchez un grand dilemme objectivement en 2 minutes.',
      bridgeCogTitle: 'Calculateur de Charge Cognitive', bridgeCogDesc: 'Mesurez la saturation mentale et fermez les onglets ouverts.',
      bridgeEngTitle: 'Audit d’Énergie Émotionnelle', bridgeEngDesc: 'Coupez les obligations secondaires grâce au filtre 80/20.',
      faqTitle: 'Questions Fréquentes', refTitle: 'Sciences Comportementales & Références',
      discTitle: 'Avertissement d’Auto-Réflexion :',
      discText: 'Ce filtre est un outil éducatif de gestion de la charge mentale, et non une évaluation médicale ou clinique.',
      privacy: 'Confidentialité', terms: 'Conditions',
      stickyTitle: 'Bloqué sur une grande décision en ce moment ?',
      stickySub: 'Notez vos options objectivement dans notre matrice de décision',
      stickyBtn: 'Matrice →',
      copied: 'Règles par défaut copiées !', shared: 'Lien copié !', savedCard: 'Carte règles 1080×1920 enregistrée !',
      cardBadge: 'CLARTÉ MENTALE · RÈGLES PAR DÉFAUT', cardSub: 'Préserver l’énergie préfrontale pour l’essentiel', cardDrainsLabel: 'Fuites', cardRulesLabel: 'Règles', cardRulesVal: '3 Actives',
      cardQuoteFallback: 'Décidez une bonne fois en amont pour que l’accessoire cesse de voler vos après-midis.'
    },
    es: { title: 'Filtro de Fatiga de Decisión y Despeje Mental | DopaBrain', heroTitle: 'Filtro de Fatiga de Decisión', buildBtn: 'Calcular y crear reglas', resetBtn: 'Reiniciar', storyBtn: 'Guardar tarjeta 1080×1920 (PNG)', copyBtn: 'Copiar', shareBtn: 'Compartir', back: '← Laboratorio', stickyBtn: 'Matriz →' },
    pt: { title: 'Filtro de Fadiga de Decisão e Clareza Mental | DopaBrain', heroTitle: 'Filtro de Fadiga de Decisão', buildBtn: 'Calcular e criar regras', resetBtn: 'Redefinir', storyBtn: 'Salvar cartão 1080×1920 (PNG)', copyBtn: 'Copiar', shareBtn: 'Compartilhar', back: '← Laboratório', stickyBtn: 'Matriz →' },
    ru: { title: 'Фильтр усталости от решений и правила по умолчанию | DopaBrain', heroTitle: 'Фильтр усталости от решений', buildBtn: 'Рассчитать и создать правила', resetBtn: 'Сбросить', storyBtn: 'Сохранить карточку (PNG)', copyBtn: 'Копировать', shareBtn: 'Поделиться', back: '← Лаборатория', stickyBtn: 'Матрица →' },
    hi: { title: 'डिसीज़न फ़टीग और मेंटल डीक्लटर फ़िल्टर | DopaBrain', heroTitle: 'डिसीज़न फ़टीग फ़िल्टर', buildBtn: 'डिफ़ॉल्ट नियम बनाएँ', resetBtn: 'रीसेट', storyBtn: '1080×1920 कार्ड सेव करें (PNG)', copyBtn: 'कॉपी करें', shareBtn: 'शेयर करें', back: '← वेलनेस लैब', stickyBtn: 'मैट्रिक्स →' },
    id: { title: 'Filter Kelelahan Keputusan & Aturan Otomatis | DopaBrain', heroTitle: 'Filter Kelelahan Keputusan', buildBtn: 'Hitung & Buat Aturan Default', resetBtn: 'Reset', storyBtn: 'Simpan Kartu 1080×1920 (PNG)', copyBtn: 'Salin', shareBtn: 'Bagikan', back: '← Lab Kesehatan', stickyBtn: 'Matriks →' },
    tr: { title: 'Karar Yorgunluğu ve Zihinsel Sadeleştirme Filtresi | DopaBrain', heroTitle: 'Karar Yorgunluğu Filtresi', buildBtn: 'Varsayılan Kuralları Oluştur', resetBtn: 'Sıfırla', storyBtn: '1080×1920 Kartı Kaydet (PNG)', copyBtn: 'Kopyala', shareBtn: 'Paylaş', back: '← Laboratuvar', stickyBtn: 'Karar Matrisi →' }
  };

  var DRAINS = [
    {
      id: 'meals', emoji: '🥗',
      name: { en: 'Daily Meals & Grocery Loops', ko: '매일 반복되는 식사·메뉴 고민', zh: '每天吃饭与买菜的纠结循环', ja: '毎日の食事・メニュー決めの迷い', de: 'Tägliche Mahlzeiten & Einkaufs-Loops', fr: 'Choix quotidiens des repas et courses', es: 'Comidas diarias y compras recurrentes', pt: 'Refeições diárias e compras recorrentes' },
      sub: { en: '"What should I eat?" draining willpower 3 times a day', ko: '하루 세 번 "오늘 뭐 먹지?"로 의지력 소모', zh: '一天三次靠“今天吃啥”消耗意志力', ja: '1日3回「何を食べよう？」で意志力を消費', de: '„Was soll ich essen?“ raubt dreimal täglich Willenskraft', fr: '« Qu’est-ce que je mange ? » puise dans la volonté 3 fois par jour', es: 'Preguntarte “¿qué como hoy?” agota fuerza de voluntad 3 veces al día', pt: 'Perguntar “o que vou comer?” drena sua força de vontade 3 vezes por dia' },
      rule: { en: 'Rotate 3 fixed weekday breakfasts/lunches so weekday food needs zero debate.', ko: '평일 아침·점심 기본 메뉴 3가지를 고정 로테이션해 메뉴 고민을 없애세요.', zh: '固定轮换3套工作日早午餐方案，让工作日吃饭零纠结。', ja: '平日の朝・昼は定番メニュー3つをローテーションして迷いをゼロにします。', de: 'Rotiere 3 feste Werktags-Mahlzeiten, damit Essen unter der Woche keine Debatte braucht.', fr: 'Faites tourner 3 petits-déjeuners et déjeuners fixes en semaine pour supprimer tout débat.', es: 'Rota 3 desayunos y almuerzos fijos entre semana para evitar debate diario.', pt: 'Alterne 3 cafés da manhã e almoços fixos nos dias úteis para zerar o debate diário.' }
    },
    {
      id: 'inbox', emoji: '📩',
      name: { en: 'Constant Message & Email Triage', ko: '수시 메신저·이메일 답장 판단', zh: '随时查收消息与邮件的回复判断', ja: 'ひっきりなしのメッセージ・メール対応判断', de: 'Ständige Nachrichten- & E-Mail-Triage', fr: 'Tri constant des messages et e-mails', es: 'Triaje constante de mensajes y correos', pt: 'Triagem constante de mensagens e e-mails' },
      sub: { en: 'Deciding "reply now or later?" 40+ times daily', ko: '"지금 답할까 나중에 답할까?" 하루 수십 번 판단', zh: '每天40多次反复决定“现在回还是等会儿回”', ja: '「今返すか後で返すか」を毎日40回以上判断', de: '40× täglich entscheiden: „Jetzt antworten oder später?“', fr: 'Décider « répondre maintenant ou plus tard ? » plus de 40 fois par jour', es: 'Decidir “¿respondo ya o luego?” más de 40 veces al día', pt: 'Decidir “respondo agora ou depois?” mais de 40 vezes por dia' },
      rule: { en: 'Batch non-urgent replies into 2 fixed windows (11:30 AM & 4:30 PM).', ko: '긴급하지 않은 답장은 오전 11:30·오후 4:30 두 타임으로 묶어 처리하세요.', zh: '把非紧急回复集中到两个固定时段（11:30 与 16:30）统一处理。', ja: '急ぎでない返信は11:30と16:30の2回にまとめて処理します。', de: 'Bündle nicht dringende Antworten auf zwei feste Zeitfenster (11:30 & 16:30 Uhr).', fr: 'Regroupez les réponses non urgentes sur 2 créneaux fixes (11h30 et 16h30).', es: 'Agrupa respuestas no urgentes en 2 ventanas fijas (11:30 y 16:30).', pt: 'Agrupe respostas não urgentes em 2 janelas fixas (11h30 e 16h30).' }
    },
    {
      id: 'morning', emoji: '☀️',
      name: { en: 'Unstructured Morning Start', ko: '아침 첫 업무 우선순위 방황', zh: '早晨开工缺乏明确第一件事', ja: '朝の最初のタスク迷子', de: 'Unstrukturierter Morgenstart', fr: 'Début de journée sans priorité définie', es: 'Mañanas sin prioridad definida', pt: 'Manhãs sem prioridade definida' },
      sub: { en: 'Opening laptop and wondering which of 12 tasks comes first', ko: '책상에 앉아 10가지 일 중 무엇부터 할지 매번 고민', zh: '打开电脑对着12件待办发呆不知道先做哪一件', ja: 'PCを開いて12個のタスクのどれから始めるか毎回迷う', de: 'Laptop aufklappen und grübeln, welche der 12 Aufgaben zuerst dran ist', fr: 'Ouvrir l’ordinateur et hésiter entre 12 tâches possibles', es: 'Abrir el portátil dudando cuál de 12 tareas va primero', pt: 'Abrir o notebook e hesitar entre 12 tarefas possíveis' },
      rule: { en: 'Write tomorrow’s #1 30-minute starter task on a sticky note before closing work.', ko: '전날 저녁, 내일 아침 가장 먼저 끝낼 30분 핵심 1가지를 미리 고정해 두세요.', zh: '前一天下班前就在便签上写好明天开局的头号30分钟任务。', ja: '前日の終業前に、翌朝最初に取り組む30分タスク1つを付箋に固定します。', de: 'Schreibe vor Feierabend die eine 30-Minuten-Startaufgabe für morgen auf einen Zettel.', fr: 'Notez avant de quitter votre bureau la tâche n°1 de 30 minutes pour démarrer demain.', es: 'Anota en un post-it la tarea n.º 1 de 30 min para mañana antes de cerrar.', pt: 'Anote em um lembrete a tarefa n.º 1 de 30 min de amanhã antes de encerrar hoje.' }
    },
    {
      id: 'shopping', emoji: '🛒',
      name: { en: 'Micro-Shopping & Comparison Tabs', ko: '사소한 쇼핑·리뷰 비교 탭 과다', zh: '小额购物与开一堆比价标签页', ja: '細かい買い物・レビュー比較タブ過多', de: 'Mikro-Shopping & Vergleichs-Tabs', fr: 'Achats mineurs et dizaines d’onglets comparatifs', es: 'Micro-compras y pestañas comparativas', pt: 'Micro-compras e abas comparativas' },
      sub: { en: 'Spending 40 minutes researching a $15 item across 9 tabs', ko: '만원짜리 물건 하나에 리뷰 20분씩 비교하는 에너지 누수', zh: '为了百元小物件开9个标签页对比研究40分钟', ja: '数千円の日用品1つに9タブ開いて40分比較してしまう', de: '40 Minuten Recherche über 9 Tabs für einen 15-Euro-Artikel', fr: 'Passer 40 minutes sur 9 onglets pour un article à 15 €', es: 'Pasar 40 minutos comparando un artículo de $15 en 9 pestañas', pt: 'Gastar 40 minutos em 9 abas pesquisando um item de R$75 / $15' },
      rule: { en: 'Apply the 2-Minute Reversible Rule: under $25 and reversible? Pick the first 4.5+ option.', ko: '3만원 이하·수정 가능한 소비는 2분 안에 첫 번째 무난한 옵션으로 즉시 결정하세요.', zh: '采用“2分钟可逆法则”：小额且可退换的商品，2分钟内直接选第一个高分项。', ja: '「2分・可逆ルール」：少額でやり直しが効く買い物は2分以内に最初の高評価で即決します。', de: 'Nutze die 2-Minuten-Regel: unter 25 € und umkehrbar? Erste 4,5+-Option wählen.', fr: 'Appliquez la règle des 2 minutes : sous 25 € et réversible, prenez la première option bien notée.', es: 'Regla reversible de 2 min: menos de $25 y reversible -> elige la primera opción 4.5+.', pt: 'Regra reversível de 2 min: abaixo de $25 e reversível -> pegue a primeira opção 4.5+.' }
    },
    {
      id: 'schedule', emoji: '📅',
      name: { en: 'Ad-Hoc Meeting & Favor Requests', ko: '수시 일정·부탁 수락 여부 고민', zh: '临时会议与琐碎请求要不要接', ja: '突発の会議・お願いを受けるかの迷い', de: 'Spontane Meeting- & Gefallens-Anfragen', fr: 'Réunions imprévues et demandes ponctuelles', es: 'Reuniones imprevistas y favores sueltos', pt: 'Reuniões de última hora e favores pontuais' },
      sub: { en: 'Negotiating every invite and calendar slot from scratch', ko: '들어오는 약속과 회의마다 매번 거절할지 수락할지 고민', zh: '每次收到邀请都要从头纠结和协调日程', ja: '予定や依頼が入るたびに受けるべきか毎回ゼロから悩む', de: 'Jede Einladung und jeden Terminslot neu verhandeln', fr: 'Renégocier chaque invitation et créneau depuis zéro', es: 'Renegociar cada invitación y horario desde cero', pt: 'Renegociar cada convite e horário de agenda do zero' },
      rule: { en: 'Use one calendar policy: "No meetings before 11 AM" + default 25-minute slots.', ko: '"오전 11시 전 회의 금지" 등 고정 캘린더 원칙 1개로 매번의 고민을 대체하세요.', zh: '用一条统一日程原则替代临时纠结，例如“上午11点前不排会”+ 默认25分钟。', ja: '「午前11時前は会議なし・基本25分枠」など固定ルール1つで毎回悩むのを防ぎます。', de: 'Nutze eine feste Kalenderregel: „Keine Meetings vor 11 Uhr“ + Standard-Slots von 25 Min.', fr: 'Fixez une règle d’agenda unique : « Pas de réunion avant 11 h » + créneaux de 25 min par défaut.', es: 'Fija una política de calendario: “Sin reuniones antes de las 11:00” + bloques de 25 min.', pt: 'Defina uma política de agenda: “Sem reuniões antes das 11h” + blocos padrão de 25 min.' }
    },
    {
      id: 'evening', emoji: '🌙',
      name: { en: 'Evening Entertainment & Wind-Down', ko: '퇴근 후 뭘 볼지·언제 잘지 고민', zh: '晚上看什么、几点睡的选择内耗', ja: '夜の動画選び・寝る時間の先延ばし迷い', de: 'Abendprogramm & Einschlaf-Entscheidung', fr: 'Divertissement du soir et heure du coucher', es: 'Ocio nocturno y hora de apagar pantallas', pt: 'Lazer noturno e ritual de desligar' },
      sub: { en: 'Scrolling menus for 25 minutes instead of actually resting', ko: '넷플릭스·유튜브 고르느라 정작 쉬지 못하고 취침 지연', zh: '在首页刷25分钟挑片，结果根本没休息到还熬了夜', ja: '観るものを25分探し続けて結局休めず就寝が遅れる', de: '25 Minuten Menüs durchscrollen statt wirklich auszuruhen', fr: 'Parcourir les menus pendant 25 minutes au lieu de vraiment se reposer', es: 'Navegar catálogos 25 minutos en vez de descansar de verdad', pt: 'Ficar 25 minutos rolando menus em vez de realmente descansar' },
      rule: { en: 'Set a 10 PM Auto-Wind-Down default: same lamp, same book/audio, zero browsing.', ko: '밤 10시 이후엔 새 콘텐츠 탐색 금지, 정해진 책·오디오 1가지로 바로 전환하세요.', zh: '设定晚上10点自动收尾默认：同样的小灯、固定的书或音频，不再新搜内容。', ja: '22時以降は新規コンテンツ探しを禁止し、決まった本か音声1つに即切り替えます。', de: 'Setze einen 22-Uhr-Standard: gleiches Licht, gleiches Buch/Audio, null Stöbern.', fr: 'Fixez un rituel automatique à 22 h : même lampe, même livre ou audio, zéro recherche.', es: 'Activa ritual automático a las 22:00: misma lámpara, mismo libro/audio, cero búsqueda.', pt: 'Fixe um ritual automático às 22h: mesma luz baixa, mesmo livro/áudio, zero buscas.' }
    }
  ];

  var VERDICTS = {
    highTitle: {
      en: 'High Choice-Overload Drain — Automate 3 Defaults First', ko: '높은 미세 결정 과부하 — 당장 3가지 기본값 고정이 필요합니다',
      zh: '高强度微决策过载 — 优先固化3条默认规则', ja: '高い微細決断オーバーロード — まず3つをデフォルト化',
      de: 'Hohe Entscheidungsüberlastung — Zuerst 3 Standards setzen', fr: 'Surcharge de micro-décisions — Automatisez 3 défauts d’abord', es: 'Sobrecarga Alta de Decisiones — Automatiza 3 Reglas Primero', pt: 'Sobrecarga Alta de Decisões — Automatize 3 Padrões Primeiro'
    },
    midTitle: {
      en: 'Moderate Decision Load — Protect Your Afternoon Fuel', ko: '중간 수준의 결정 피로 — 핵심 루틴 자동화로 오후 집중력 회복',
      zh: '中等决策负荷 — 自动保护你下午的专注燃料', ja: '中程度の決断疲れ — 午後の集中燃料を守る',
      de: 'Mittlere Entscheidungslast — Nachmittags-Energie schützen', fr: 'Charge décisionnelle modérée — Préservez l’énergie de l’après-midi', es: 'Carga Moderada — Protege Tu Energía de la Tarde', pt: 'Carga Moderada — Proteja Sua Energia da Tarde'
    },
    lowTitle: {
      en: 'Lean Decision Load — Lock In 1 Preventive Default', ko: '깔끔한 선택 구조 — 1가지 예방 규칙으로 여유 유지',
      zh: '轻盈决策负荷 — 锁定1条预防性默认规则', ja: 'すっきりした選択構造 — 予防ルール1つで余裕をキープ',
      de: 'Schlanke Entscheidungslast — 1 Vorbeuge-Regel sichern', fr: 'Charge décisionnelle légère — Verrouillez 1 règle préventive', es: 'Carga Ligera — Asegura 1 Regla Preventiva', pt: 'Carga Enxuta — Trave 1 Regra Preventiva'
    },
    descPre: { en: 'Replacing ', ko: '선택한 ', zh: '只要将所选的 ', ja: '選んだ ', de: 'Wenn du ', fr: 'Remplacer ', es: 'Reemplazar ', pt: 'Substituir ' },
    descPost: {
      en: ' repetitive daily decision loops with upstream Default Rules protects hours of executive clarity every week.',
      ko: '가지 영역의 반복 판단만 기본값으로 고정해도 매주 수십 번의 전전두엽 에너지 소모를 즉시 절약할 수 있습니다.',
      zh: ' 类日常重复决策替换为上游默认规则，每周都能省下大量宝贵的前额叶清醒精力。',
      ja: ' 個の反復判断をデフォルトルールに置き換えるだけで、毎週多くの前頭葉エネルギーと集中時間を守れます。',
      de: ' wiederkehrende Alltagswahlen durch Standardregeln ersetzt, schützt du jede Woche Stunden an geistiger Klarheit.',
      fr: ' boucles de décisions répétitives par des règles en amont protège chaque semaine des heures de clarté mentale.',
      es: ' bucles diarios repetitivos por Reglas por Defecto protege horas de claridad mental cada semana.',
      pt: ' ciclos diários repetitivos por Regras Padrão protege horas de clareza mental toda semana.'
    },
    cardHeadPre: { en: 'Automating ', ko: '자동화 중인 일상 선택 ', zh: '正在自动化的日常消耗：', ja: '自動化する毎日の選択：', de: 'Automatisiere ', fr: 'Automatiser ', es: 'Automatizar ', pt: 'Automatizar ' },
    cardHeadPost: { en: ' Daily Choice Drains', ko: '가지 결정 누수', zh: ' 项', ja: ' 個', de: ' Entscheidungs-Lecks', fr: ' fuites décisionnelles', es: ' fugas diarias', pt: ' escolhas diárias' }
  };

  var STORAGE_KEY = 'dopabrain_decision_fatigue_v1';
  var state = { lang: 'en', selected: ['meals', 'inbox', 'morning'], customRule: '' };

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

  function sendSafeEvent(count) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'decision_fatigue_complete', {
        tool_slug: 'decision-fatigue-declutter',
        load_band: count >= 4 ? 'high' : count >= 2 ? 'moderate' : 'low',
        locale: state.lang
      });
    }
  }

  function buildGrid() {
    var grid = document.getElementById('drainGrid');
    if (!grid) return;
    grid.textContent = '';
    DRAINS.forEach(function (dr) {
      var btn = document.createElement('button');
      btn.type = 'button';
      var active = state.selected.indexOf(dr.id) !== -1;
      btn.className = 'toggle-card' + (active ? ' is-selected' : '');
      btn.setAttribute('data-drain', dr.id);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');

      var em = document.createElement('span');
      em.className = 'card-emoji';
      em.textContent = dr.emoji;
      var st = document.createElement('strong');
      st.textContent = pickLang(dr.name);
      var sub = document.createElement('span');
      sub.className = 'card-sub';
      sub.textContent = pickLang(dr.sub);

      btn.appendChild(em);
      btn.appendChild(st);
      btn.appendChild(sub);
      btn.addEventListener('click', function () {
        var idx = state.selected.indexOf(dr.id);
        if (idx === -1) state.selected.push(dr.id);
        else state.selected.splice(idx, 1);
        btn.classList.toggle('is-selected', idx === -1);
        btn.setAttribute('aria-pressed', idx === -1 ? 'true' : 'false');
        saveLocal();
      });
      grid.appendChild(btn);
    });
  }

  function renderResult(emit) {
    var inp = document.getElementById('ruleInput');
    state.customRule = inp ? inp.value.trim() : '';
    var count = state.selected.length;

    document.getElementById('verdictTitle').textContent = count >= 4
      ? pickLang(VERDICTS.highTitle)
      : count >= 2
        ? pickLang(VERDICTS.midTitle)
        : pickLang(VERDICTS.lowTitle);
    document.getElementById('verdictDesc').textContent = pickLang(VERDICTS.descPre) + count + pickLang(VERDICTS.descPost);

    document.getElementById('loadOut').textContent = count + ' / 6';
    document.getElementById('loadBar').style.width = Math.round((count / 6) * 100) + '%';

    var ruleBox = document.getElementById('ruleBox');
    var ruleOut = document.getElementById('ruleOut');
    if (state.customRule) {
      ruleOut.textContent = state.customRule;
      ruleBox.hidden = false;
    } else {
      ruleOut.textContent = '';
      ruleBox.hidden = true;
    }

    var chosen = DRAINS.filter(function (d) { return state.selected.indexOf(d.id) !== -1; }).slice(0, 3);
    if (chosen.length === 0) chosen = DRAINS.slice(0, 3);
    var ul = document.getElementById('ruleList');
    ul.textContent = '';
    chosen.forEach(function (dr) {
      var li = document.createElement('li');
      li.textContent = pickLang(dr.rule);
      ul.appendChild(li);
    });

    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(count);
  }

  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ selected: state.selected, customRule: state.customRule })); } catch (_) {}
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (Array.isArray(p.selected)) state.selected = p.selected;
      if (typeof p.customRule === 'string') state.customRule = p.customRule;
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
    var ruleInput = document.getElementById('ruleInput');
    if (ruleInput && state.customRule) ruleInput.value = state.customRule;

    document.getElementById('buildBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      state.selected = [];
      state.customRule = '';
      if (ruleInput) ruleInput.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true;
      buildGrid();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = Array.from(document.querySelectorAll('#ruleList li')).map(function (li) { return '- ' + li.textContent; }).join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = 'https://dopabrain.com/portal/tools/decision-fatigue-declutter.html' + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: 'decision-fatigue-declutter',
        filename: 'dopabrain-default-rulebook-card.png',
        badge: t('cardBadge'),
        headline: pickLang(VERDICTS.cardHeadPre) + state.selected.length + pickLang(VERDICTS.cardHeadPost),
        subtitle: t('cardSub'),
        metrics: [
          { label: t('cardDrainsLabel'), value: state.selected.length + '/6' },
          { label: t('cardRulesLabel'), value: t('cardRulesVal') }
        ],
        quote: state.customRule || t('cardQuoteFallback'),
        accent: '#10b981',
        accent2: '#0ea5e9'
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
