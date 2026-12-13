/* Emotional Energy Leak Audit & 80/20 Priority Protector
 * 100% client-side, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
    en: {
      title: 'Emotional Energy Leak Audit & 80/20 Priority Protector | DopaBrain',
      metaDesc: 'Free 12-language Emotional Energy Audit. Compare 6 invisible energy leaks against 4 daily restorers and lock in one high-leverage Stop-Doing boundary.',
      skip: 'Skip to Energy Leak Audit', back: '← Tools Catalog', langLabel: 'Language:',
      kicker: '80/20 ENERGY & BURNOUT PROTECTION', heroTitle: 'Emotional Energy Leak Audit',
      heroLead: 'Exhausted despite working hard? Audit 6 invisible emotional leaks against 4 daily restorers to measure your net energy ratio and lock in one liberating Stop-Doing commitment locally.',
      chip1: '6 Invisible Leaks', chip2: '4 Daily Restorers', chip3: '100% Private (Local)',
      step1Badge: "STEP 1 • AUDIT THIS WEEK'S ENERGY LEAKS",
      step1Title: 'Which invisible leaks drained your week?',
      step1Sub: 'Tap every recurring drain you noticed over the past 7 days.',
      step2Badge: 'STEP 2 • CHECK YOUR ACTIVE RESTORERS',
      step2Title: 'Which genuine energy restorers happened this week?',
      step2Sub: 'Select the recharging anchors you actually protected recently.',
      stopLabel: 'Optional: 1 low-value drain I will STOP doing this week (stays 100% local):',
      auditBtn: 'Calculate Net Energy Balance', resetBtn: 'Reset',
      resultBadge: 'STEP 3 • YOUR 80/20 ENERGY PROTECTION PLAN',
      stopCardTitle: 'My 1 Stop-Doing Boundary This Week',
      meterLeak: 'Energy Leak Pressure', meterRestore: 'Restoration Reserve',
      planTitle: '3 High-Leverage Energy Protections',
      storyBtn: 'Save 1080×1920 Story Card (PNG)', copyBtn: 'Copy Energy Plan', shareBtn: 'Share Tool',
      bridgeBurnoutTitle: 'Burnout vs. Stress Check', bridgeBurnoutDesc: 'Check whether exhaustion is temporary overload or deep burnout.',
      bridgeBoundaryTitle: 'Boundary Script Generator', bridgeBoundaryDesc: 'Say no cleanly to energy-draining requests without guilt.',
      bridgeDecisionTitle: 'Weighted Decision Matrix', bridgeDecisionDesc: 'Cut low-ROI commitments objectively in 2 minutes.',
      refTitle: 'Scientific Frameworks & References',
      discTitle: 'Editorial Self-Reflection Disclaimer',
      discText: 'This personal energy audit is an educational productivity and burnout-prevention reflection aid, not medical or psychological diagnosis.',
      privacy: 'Privacy Policy', terms: 'Terms',
      stickyTitle: 'Check for hidden burnout depletion', stickySub: 'Run our 2-minute Burnout vs. Stress Differential Matrix', stickyBtn: 'Burnout Matrix →',
      copied: '80/20 energy protection plan copied!', shared: 'Tool link copied!', savedCard: '1080×1920 Energy Audit Card saved!'
    },
    ko: {
      title: '감정 에너지 누수 감사 & 80/20 중단 목록 빌더 | DopaBrain',
      metaDesc: '6가지 보이지 않는 감정 에너지 누수와 4가지 회복 앵커를 비교해 순에너지 균형을 계산하고, 이번 주 당장 멈출 1가지 중단 경계를 설계하세요.',
      skip: '감정 에너지 누수 감사로 이동', back: '← 도구 목록', langLabel: '언어:',
      kicker: '80/20 에너지 보호 및 번아웃 예방', heroTitle: '감정 에너지 누수 감사',
      heroLead: '열심히 살았는데 이유 없이 탈진 상태인가요? 6가지 보이지 않는 감정 누수와 4가지 일일 회복 습관을 대조해 순에너지 균형을 측정하고 이번 주 중단할 1가지를 정해보세요.',
      chip1: '6대 에너지 누수', chip2: '4대 일일 회복 앵커', chip3: '100% 브라우저 로컬',
      step1Badge: '1단계 • 이번 주 에너지 누수 점검',
      step1Title: '지난 7일간 내 에너지를 조용히 갉아먹은 누수는 무엇인가요?',
      step1Sub: '반복적으로 겪은 소모 요인을 모두 선택하세요.',
      step2Badge: '2단계 • 실제로 지킨 회복 루틴 체크',
      step2Title: '이번 주에 나를 실제로 충전해 준 활동은 무엇인가요?',
      step2Sub: '최근 실제로 실천한 회복 앵커를 선택하세요.',
      stopLabel: '선택: 이번 주부터 당장 멈출 저가치 행동 1가지 (기기 외부 전송 없음):',
      auditBtn: '순에너지 균형 계산하기', resetBtn: '초기화',
      resultBadge: '3단계 • 나의 80/20 에너지 보호 플랜',
      stopCardTitle: '이번 주 내가 멈추기로 한 1가지 중단 목록',
      meterLeak: '에너지 누수 압력', meterRestore: '회복 예비력',
      planTitle: '고효율 에너지 보호 3단계 전략',
      storyBtn: '1080×1920 에너지 카드 저장 (PNG)', copyBtn: '플랜 복사', shareBtn: '도구 공유',
      bridgeBurnoutTitle: '번아웃 vs 스트레스 감별 체크', bridgeBurnoutDesc: '지금의 피로가 일시적 과부하인지 깊은 번아웃인지 구분합니다.',
      bridgeBoundaryTitle: '거절·경계선 멘트 생성기', bridgeBoundaryDesc: '죄책감 없이 에너지를 뺏는 부탁을 깔끔하게 거절하세요.',
      bridgeDecisionTitle: '가중치 의사결정 매트릭스', bridgeDecisionDesc: '효율이 낮은 일과 약속을 2분 안에 객관적으로 정리합니다.',
      refTitle: '심리학 및 번아웃 연구 참고문헌',
      discTitle: '편집 및 자기성찰 안내:',
      discText: '본 개인 에너지 감사 도구는 자기관리와 번아웃 예방을 돕는 교육용 도구이며 의학적·심리학적 진단이 아닙니다.',
      privacy: '개인정보처리방침', terms: '이용약관',
      stickyTitle: '숨은 번아웃 신호가 있는지 함께 점검해 보세요', stickySub: '2분 만에 번아웃 vs 스트레스 감별 진단 실행', stickyBtn: '번아웃 체크 →',
      copied: '80/20 에너지 보호 플랜이 복사되었습니다!', shared: '도구 링크가 복사되었습니다!', savedCard: '1080×1920 에너지 카드를 저장했습니다!'
    },
    zh: {
      title: '情绪能量泄漏审计与 80/20 止损清单 | DopaBrain',
      metaDesc: '免费12语言情绪能量审计。将 6 大隐形能量损耗与 4 项日常恢复锚点对比，计算净能量比例并锁定本周一条释放压力的停做边界。',
      skip: '跳至能量泄漏审计', back: '← 工具目录', langLabel: '语言：',
      kicker: '80/20 能量与倦怠防护', heroTitle: '情绪能量泄漏审计',
      heroLead: '明明很努力却总是身心俱疲？对照 6 种隐形情绪耗损与 4 项日常充电锚点，测出你的净能量比，并在本地锁定本周 1 项解脱性的“停止清单”。',
      chip1: '6项隐形耗损', chip2: '4项日常恢复源', chip3: '100% 本地隐私',
      step1Badge: '第 1 步 • 盘点本周的能量漏水点',
      step1Title: '过去 7 天里，哪些看不见的损耗掏空了你的精力？',
      step1Sub: '点选你本周反复遇到的每一项消耗来源。',
      step2Badge: '第 2 步 • 核对真正生效的恢复习惯',
      step2Title: '这周你实际保护并执行了哪些真正的恢复锚点？',
      step2Sub: '选择你近期真正做到并带来喘息的充电行动。',
      stopLabel: '选填：本周我将停止做的一件低价值耗能之事（100% 本地私密）：',
      auditBtn: '计算净能量平衡', resetBtn: '重置',
      resultBadge: '第 3 步 • 你的 80/20 能量保护方案',
      stopCardTitle: '我本周的 1 条“停止清单”边界',
      meterLeak: '能量泄漏压力', meterRestore: '恢复储备值',
      planTitle: '3 条高杠杆能量保护策略',
      storyBtn: '保存 1080×1920 能量卡片 (PNG)', copyBtn: '复制方案', shareBtn: '分享工具',
      bridgeBurnoutTitle: '倦怠 vs 压力鉴别检查', bridgeBurnoutDesc: '看清眼前的疲惫是短期过载还是深层耗竭。',
      bridgeBoundaryTitle: '边界话术生成器', bridgeBoundaryDesc: '体面而清晰地拒绝耗费心力的额外请求。',
      bridgeDecisionTitle: '加权决策矩阵', bridgeDecisionDesc: '2分钟内客观砍掉低投入产出比的承诺。',
      refTitle: '科学框架与参考文献',
      discTitle: '编辑与自我反思声明',
      discText: '本个人能量审计为教育性效率与防倦怠反思工具，不构成医疗或心理学诊断。',
      privacy: '隐私政策', terms: '使用条款',
      stickyTitle: '排查隐藏的倦怠枯竭信号', stickySub: '运行 2 分钟倦怠与压力鉴别矩阵', stickyBtn: '倦怠矩阵 →',
      copied: '已复制 80/20 能量保护方案！', shared: '已复制工具链接！', savedCard: '已保存 1080×1920 能量审计卡片！'
    },
    ja: {
      title: '感情エネルギー漏れ監査＆80/20やめることリスト | DopaBrain',
      metaDesc: '無料12言語の感情エネルギー監査。6つの見えないエネルギー漏れと4つの回復アンカーを比較し、今週やめる1つの境界線を決めます。',
      skip: 'エネルギー監査へ移動', back: '← ツール一覧', langLabel: '言語:',
      kicker: '80/20 エネルギー＆燃え尽き防止', heroTitle: '感情エネルギー漏れ監査',
      heroLead: '頑張っているのに理由もなくぐったりしていませんか？6つの見えない感情の漏れと4つの回復習慣を比べ、純エネルギー収支と今週「やめる1つ」を決めましょう。',
      chip1: '6つの隠れた漏れ', chip2: '4つの回復習慣', chip3: '100% ローカル保護',
      step1Badge: 'ステップ 1 • 今週のエネルギー漏れを監査',
      step1Title: 'この7日間で、あなたのエネルギーを静かに奪ったものはどれですか？',
      step1Sub: '繰り返し起きていた消耗要因をすべてタップしてください。',
      step2Badge: 'ステップ 2 • 実際に守れた回復習慣をチェック',
      step2Title: '今週、本当にあなたを充電してくれた回復アンカーは？',
      step2Sub: '最近実際に実践できた回復アクションを選んでください。',
      stopLabel: '任意：今週から「やめる」と決める低価値な消耗 1 つ（100% ローカル）：',
      auditBtn: '純エネルギーバランスを計算', resetBtn: 'リセット',
      resultBadge: 'ステップ 3 • あなたの 80/20 エネルギー防衛プラン',
      stopCardTitle: '今週私がやめる 1 つの境界線',
      meterLeak: 'エネルギー漏れ圧力', meterRestore: '回復リザーブ',
      planTitle: 'レバレッジの高い 3 つの防衛アクション',
      storyBtn: '1080×1920 エネルギーカード保存 (PNG)', copyBtn: 'プランをコピー', shareBtn: 'ツールを共有',
      bridgeBurnoutTitle: 'バーンアウト vs ストレス判定', bridgeBurnoutDesc: '一時的な過負荷か深い燃え尽きかを切り分けます。',
      bridgeBoundaryTitle: '境界線スクリプト作成', bridgeBoundaryDesc: '罪悪感なくエネルギーを奪う依頼を断る表現を作成します。',
      bridgeDecisionTitle: '加重意思決定マトリクス', bridgeDecisionDesc: '2分で費用対効果の低い予定を客観的に整理できます。',
      refTitle: '科学的フレームワーク＆参考文献',
      discTitle: '編集・自己省察に関する免責事項',
      discText: '本ツールはバーンアウト予防のための教育・セルフケア支援であり、医学的・心理的診断ではありません。',
      privacy: 'プライバシーポリシー', terms: '利用規約',
      stickyTitle: '隠れた燃え尽きサインをチェックしますか？', stickySub: '2分でバーンアウト vs ストレス鑑別マトリクスを試す', stickyBtn: '燃え尽き診断 →',
      copied: '80/20 エネルギー防衛プランをコピーしました！', shared: 'ツールリンクをコピーしました！', savedCard: '1080×1920 エネルギーカードを保存しました！'
    },
    de: {
      title: 'Emotionales Energie-Leck-Audit & 80/20 Stop-Doing-Plan | DopaBrain',
      metaDesc: 'Kostenloses 12-sprachiges Energie-Audit. Vergleiche 6 unsichtbare Energielecks mit 4 täglichen Kraftquellen und lege eine Stop-Doing-Grenze fest.',
      skip: 'Zum Energie-Audit springen', back: '← Tool-Katalog', langLabel: 'Sprache:',
      kicker: '80/20 ENERGIE- & BURNOUT-SCHUTZ', heroTitle: 'Emotionales Energie-Leck-Audit',
      heroLead: 'Erschöpft trotz harter Arbeit? Prüfe 6 unsichtbare emotionale Lecks gegen 4 tägliche Kraftquellen, miss deine Netto-Energiebilanz und wähle eine befreiende Stop-Doing-Grenze.',
      chip1: '6 unsichtbare Lecks', chip2: '4 Kraftquellen', chip3: '100 % lokal & privat',
      step1Badge: 'SCHRITT 1 • ENERGIELECKS DIESER WOCHE PRÜFEN',
      step1Title: 'Welche stillen Lecks haben deine Woche ausgelaugt?',
      step1Sub: 'Tippe jeden wiederkehrenden Energiefresser der letzten 7 Tage an.',
      step2Badge: 'SCHRITT 2 • AKTIVE KRAFTQUELLEN PRÜFEN',
      step2Title: 'Welche echten Erholungsanker gab es diese Woche?',
      step2Sub: 'Wähle die Kraftquellen aus, die du zuletzt tatsächlich geschützt hast.',
      stopLabel: 'Optional: 1 wenig hilfreicher Energiefresser, den ich diese Woche STOPPE (lokal):',
      auditBtn: 'Netto-Energiebilanz berechnen', resetBtn: 'Zurücksetzen',
      resultBadge: 'SCHRITT 3 • DEIN 80/20 ENERGIE-SCHUTZPLAN',
      stopCardTitle: 'Meine 1 Stop-Doing-Grenze für diese Woche',
      meterLeak: 'Energieleck-Druck', meterRestore: 'Erholungsreserve',
      planTitle: '3 wirkungsvolle Energie-Schutzschritte',
      storyBtn: '1080×1920 Story-Karte speichern (PNG)', copyBtn: 'Energie-Plan kopieren', shareBtn: 'Tool teilen',
      bridgeBurnoutTitle: 'Burnout- vs. Stress-Check', bridgeBurnoutDesc: 'Prüfe, ob kurzfristige Überlastung oder tiefer Burnout vorliegt.',
      bridgeBoundaryTitle: 'Grenzen-Skript-Generator', bridgeBoundaryDesc: 'Sag zu kräftezehrenden Bitten klar und schuldfrei Nein.',
      bridgeDecisionTitle: 'Gewichtete Entscheidungsmatrix', bridgeDecisionDesc: 'Streiche Aufgaben mit geringem Ertrag objektiv in 2 Minuten.',
      refTitle: 'Wissenschaftliche Modelle & Referenzen',
      discTitle: 'Hinweis zur Selbstreflexion',
      discText: 'Dieses Energie-Audit dient der Selbstreflexion und Burnout-Prävention und ersetzt keine medizinische oder psychologische Diagnose.',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen',
      stickyTitle: 'Versteckte Burnout-Erschöpfung prüfen', stickySub: 'Starte die 2-Minuten-Burnout-vs.-Stress-Matrix', stickyBtn: 'Burnout-Matrix →',
      copied: '80/20 Energie-Schutzplan kopiert!', shared: 'Tool-Link kopiert!', savedCard: '1080×1920 Energie-Audit-Karte gespeichert!'
    },
    fr: {
      title: 'Audit Fuites d’Énergie Émotionnelle & Règle 80/20 | DopaBrain',
      metaDesc: 'Audit gratuit en 12 langues. Comparez 6 fuites invisibles d’énergie à 4 sources de récupération et fixez 1 limite libératrice « Stop-Doing » en local.',
      skip: 'Aller à l’audit d’énergie', back: '← Catalogue d’outils', langLabel: 'Langue :',
      kicker: 'PROTECTION ÉNERGIE 80/20 & BURNOUT', heroTitle: 'Audit Fuites d’Énergie Émotionnelle',
      heroLead: 'Épuisé(e) malgré vos efforts ? Évaluez 6 fuites émotionnelles invisibles face à 4 sources de récupération, mesurez votre bilan net et décidez 1 engagement à arrêter.',
      chip1: '6 fuites invisibles', chip2: '4 sources de repos', chip3: '100 % privé (local)',
      step1Badge: 'ÉTAPE 1 • AUDITER LES FUITES DE LA SEMAINE',
      step1Title: 'Quelles fuites invisibles ont vidé votre semaine ?',
      step1Sub: 'Touchez chaque perte d’énergie récurrente observée ces 7 derniers jours.',
      step2Badge: 'ÉTAPE 2 • VÉRIFIER VOS SOURCES DE RÉCUPÉRATION',
      step2Title: 'Quelles vraies recharges avez-vous préservées cette semaine ?',
      step2Sub: 'Sélectionnez les ancres de récupération réellement appliquées récemment.',
      stopLabel: 'Optionnel : 1 drain à faible valeur que j’ARRÊTE cette semaine (100 % local) :',
      auditBtn: 'Calculer l’équilibre net d’énergie', resetBtn: 'Réinitialiser',
      resultBadge: 'ÉTAPE 3 • VOTRE PLAN DE PROTECTION 80/20',
      stopCardTitle: 'Ma limite « à arrêter » cette semaine',
      meterLeak: 'Pression des fuites d’énergie', meterRestore: 'Réserve de récupération',
      planTitle: '3 protections d’énergie à fort levier',
      storyBtn: 'Enregistrer carte Story 1080×1920 (PNG)', copyBtn: 'Copier le plan', shareBtn: 'Partager l’outil',
      bridgeBurnoutTitle: 'Bilan Burnout vs Stress', bridgeBurnoutDesc: 'Distinguez surcharge passagère et épuisement profond.',
      bridgeBoundaryTitle: 'Générateur de Limites', bridgeBoundaryDesc: 'Dites non proprement aux demandes énergivores sans culpabilité.',
      bridgeDecisionTitle: 'Matrice de Décision Pondérée', bridgeDecisionDesc: 'Coupez objectivement les engagements à faible impact en 2 minutes.',
      refTitle: 'Cadres scientifiques & références',
      discTitle: 'Avertissement éditorial d’autoréflexion',
      discText: 'Cet audit personnel est un outil pédagogique de prévention du burnout, et ne remplace pas un diagnostic médical ou psychologique.',
      privacy: 'Confidentialité', terms: 'Conditions',
      stickyTitle: 'Vérifiez un éventuel épuisement caché', stickySub: 'Lancez notre matrice Burnout vs Stress en 2 minutes', stickyBtn: 'Matrice Burnout →',
      copied: 'Plan de protection 80/20 copié !', shared: 'Lien de l’outil copié !', savedCard: 'Carte Audit d’Énergie 1080×1920 enregistrée !'
    },
    es: { title: 'Auditoría de Fugas de Energía Emocional 80/20 | DopaBrain', heroTitle: 'Auditoría de Energía Emocional', auditBtn: 'Calcular Balance de Energía', back: '← Catálogo' },
    pt: { title: 'Auditoria de Vazamentos de Energia Emocional 80/20 | DopaBrain', heroTitle: 'Auditoria de Energia Emocional', auditBtn: 'Calcular Saldo de Energia', back: '← Catálogo' },
    ru: { title: 'Аудит утечек эмоциональной энергии 80/20 | DopaBrain', heroTitle: 'Аудит утечек энергии', auditBtn: 'Рассчитать баланс энергии', back: '← Каталог' },
    hi: { title: 'भावनात्मक ऊर्जा रिसाव ऑडिट व 80/20 सुरक्षा | DopaBrain', heroTitle: 'इमोशनल एनर्जी लीक ऑडिट', auditBtn: 'नेट एनर्जी बैलेंस निकालें', back: '← कैटलॉग' },
    id: { title: 'Audit Kebocoran Energi Emosional 80/20 | DopaBrain', heroTitle: 'Audit Kebocoran Energi Emosional', auditBtn: 'Hitung Keseimbangan Energi', back: '← Katalog Alat' },
    tr: { title: 'Duygusal Enerji Sızıntısı Denetimi 80/20 | DopaBrain', heroTitle: 'Duygusal Enerji Sızıntısı Denetimi', auditBtn: 'Net Enerji Dengesini Hesapla', back: '← Katalog' }
  };

  var LEAKS = [
    {
      id: 'open_loops', emoji: '📂',
      en: { name: 'Unfinished Open Loops', sub: 'Half-done tasks silently draining background RAM' },
      ko: { name: '미결 업무·열린 탭 누적', sub: '끝내지 못한 자잘한 일들이 계속 머릿속 RAM 점유' },
      zh: { name: '未收尾的半成品任务', sub: '做一半的事在后台静默占用大脑工作内存' },
      ja: { name: '未完了のやりかけタスク', sub: '終わっていない細かな案件が頭のメモリを占有し続ける' },
      de: { name: 'Offene Aufgabenschleifen', sub: 'Halbfertige Dinge belasten still den mentalen Arbeitsspeicher' },
      fr: { name: 'Boucles ouvertes inachevées', sub: 'Tâches à moitié finies consommant la mémoire mentale en fond' },
      es: { name: 'Frentes abiertos sin cerrar', sub: 'Tareas a medias consumiendo memoria mental en segundo plano' },
      pt: { name: 'Pendências abertas inacabadas', sub: 'Tarefas pela metade consumindo memória mental em segundo plano' }
    },
    {
      id: 'obligations', emoji: '🤝',
      en: { name: 'Guilt-Driven "Yes" Commitments', sub: 'Low-value favors or meetings accepted to avoid friction' },
      ko: { name: '죄책감 때문에 수락한 일정', sub: '거절하기 미안해서 떠안은 저효율 부탁·회의' },
      zh: { name: '出于内疚答应的承诺', sub: '为了避免尴尬或冲突而接下的低价值人情或会议' },
      ja: { name: '罪悪感で引き受けた予定', sub: '断りづらくて抱え込んだ低優先度の頼まれ事・会議' },
      de: { name: 'Aus Schuldgefühl angenommene Pflichten', sub: 'Wenig hilfreiche Gefallen oder Meetings zur Konfliktvermeidung' },
      fr: { name: '« Oui » acceptés par culpabilité', sub: 'Faveurs ou réunions subies pour éviter la friction' },
      es: { name: 'Compromisos aceptados por culpa', sub: 'Favores o reuniones aceptados solo para evitar incomodidad' },
      pt: { name: 'Compromissos aceitos por culpa', sub: 'Favores ou reuniões aceitos apenas para evitar atrito' }
    },
    {
      id: 'notifications', emoji: '📱',
      en: { name: 'Always-On Notifications & Feeds', sub: 'Fragmented attention across chat, email, and short-form feeds' },
      ko: { name: '상시 알림·피드 확인 습관', sub: '메신저·이메일·숏폼에 잘게 쪼개진 주의력' },
      zh: { name: '全天候通知与信息流刷新', sub: '被聊天消息、邮件和短视频切碎的注意力' },
      ja: { name: '常時オンの通知・タイムライン巡回', sub: 'チャット・メール・ショート動画で細かく分断される集中力' },
      de: { name: 'Dauer-Benachrichtigungen & Feeds', sub: 'Zerstückelte Aufmerksamkeit durch Chat, Mail & Kurzvideos' },
      fr: { name: 'Notifications & fils en continu', sub: 'Attention fragmentée entre messageries, mails et vidéos courtes' },
      es: { name: 'Notificaciones y feeds constantes', sub: 'Atención fragmentada entre chats, correos y videos cortos' },
      pt: { name: 'Notificações e feeds sem pausa', sub: 'Atenção fragmentada entre mensagens, e-mails e vídeos curtos' }
    },
    {
      id: 'conflict', emoji: '⚡',
      en: { name: 'Unspoken Resentment / Friction', sub: 'Rehearsing conversations without setting a clean limit' },
      ko: { name: '말하지 못한 서운함·관계 마찰', sub: '경계를 세우지 못한 채 속으로만 곱씹는 갈등' },
      zh: { name: '未说出口的委屈与内耗', sub: '不设立清晰边界，却在脑内反复彩排对话' },
      ja: { name: '言えずに溜め込むモヤモヤ・対人摩擦', sub: '線を引けないまま頭の中で何度も会話を反芻' },
      de: { name: 'Unausgesprochener Groll / Reibung', sub: 'Gespräche im Kopf durchspielen, statt eine klare Grenze zu ziehen' },
      fr: { name: 'Rancœur tue / friction relationnelle', sub: 'Rejouer des dialogues en tête sans poser de limite nette' },
      es: { name: 'Resentimiento no expresado', sub: 'Ensayar discusiones mentalmente sin marcar un límite claro' },
      pt: { name: 'Ressentimento não falado', sub: 'Ficar ensaiando conversas na mente sem impor um limite claro' }
    },
    {
      id: 'perfection', emoji: '🔍',
      en: { name: 'Over-Polishing Low-Impact Work', sub: 'Spending 80% effort on 20%-value tweaks' },
      ko: { name: '중요도 낮은 일에 완벽주의 과투자', sub: '핵심이 아닌 디테일에 에너지를 80% 소진함' },
      zh: { name: '对低回报事务过度打磨', sub: '把 80% 精力耗费在只值 20% 价值的细节上' },
      ja: { name: '重要度の低い作業への完璧主義', sub: '本質ではない細部の調整に80%のエネルギーを消費' },
      de: { name: 'Überperfektion bei Nebensachen', sub: '80 % Kraft in 20-%-Wirkung-Feinschliff stecken' },
      fr: { name: 'Sur-peaufinage de tâches mineures', sub: 'Dépenser 80 % d’énergie pour 20 % d’impact réel' },
      es: { name: 'Sobre-pulir tareas de bajo impacto', sub: 'Gastar 80% de energía en retoques de 20% de valor' },
      pt: { name: 'Polir demais tarefas de baixo impacto', sub: 'Gastar 80% da energia em ajustes de apenas 20% de retorno' }
    },
    {
      id: 'sleep_debt', emoji: '🌙',
      en: { name: 'Late-Night Revenge Scrolling', sub: 'Trading tomorrow\'s baseline energy for late screen time' },
      ko: { name: '야간 보복성 취침 미루기', sub: '내일 에너지를 당겨 써서 밤늦게 화면 보는 습관' },
      zh: { name: '熬夜报复性刷手机', sub: '预支明天的精力基准线换取深夜屏幕放空时间' },
      ja: { name: '深夜のリベンジ夜更かしスクロール', sub: '明日の体力と引き換えに夜のスマホ時間を延ばしてしまう' },
      de: { name: 'Spätes Rache-Prokrastinations-Scrollen', sub: 'Die Energie von morgen für späte Bildschirmzeit eintauschen' },
      fr: { name: 'Défilement nocturne compensatoire', sub: 'Troquer l’énergie de demain contre du temps d’écran tardif' },
      es: { name: 'Scroll nocturno por venganza', sub: 'Canjear la energía de mañana por pantallas de madrugada' },
      pt: { name: 'Rolagem noturna compensatória', sub: 'Trocar a energia de amanhã por tempo de tela tarde da noite' }
    }
  ];

  var RESTORERS = [
    {
      id: 'deep_sleep', emoji: '😴',
      en: { name: 'Consistent 7–8h Sleep Window', sub: 'Protected bedtime without phone-in-bed doomscrolling' },
      ko: { name: '규칙적인 7~8시간 숙면', sub: '침대 위 스마트폰 없이 지킨 안정적 수면 리듬' },
      zh: { name: '规律的 7–8 小时睡眠窗口', sub: '床头远离手机、守住稳定入睡作息' },
      ja: { name: '安定した 7〜8時間の睡眠習慣', sub: 'ベッドにスマホを持ち込まず守れた眠りのリズム' },
      de: { name: 'Konstantes 7–8h Schlaffenster', sub: 'Geschützte Schlafenszeit ohne Handy im Bett' },
      fr: { name: 'Fenêtre régulière de 7–8h de sommeil', sub: 'Coucher protégé sans défilement sur téléphone au lit' },
      es: { name: 'Ventana constante de 7–8h de sueño', sub: 'Descanso protegido sin revisar el teléfono en la cama' },
      pt: { name: 'Janela regular de 7–8h de sono', sub: 'Horário de dormir protegido sem celular na cama' }
    },
    {
      id: 'movement', emoji: '🚶',
      en: { name: 'Daily Sunlight Walk / Movement', sub: '20+ minutes outdoors resetting stress hormones' },
      ko: { name: '햇빛 산책 또는 가벼운 신체 활동', sub: '코르티솔을 낮추는 20분 이상 야외 걷기·운동' },
      zh: { name: '每日阳光步行 / 轻运动', sub: '户外活动 20 分钟以上以重置皮质醇与压力激素' },
      ja: { name: '日光浴ウォーキング・軽い運動', sub: 'ストレスホルモンを整える20分以上の屋外活動' },
      de: { name: 'Täglicher Sonnenlicht-Spaziergang', sub: '20+ Minuten draußen zum Abbau von Stresshormonen' },
      fr: { name: 'Marche au soleil / mouvement quotidien', sub: '20+ minutes dehors pour réguler les hormones du stress' },
      es: { name: 'Caminata al sol / movimiento diario', sub: '20+ minutos al aire libre regulando hormonas del estrés' },
      pt: { name: 'Caminhada ao sol / movimento diário', sub: '20+ minutos ao ar livre regulando hormônios do estresse' }
    },
    {
      id: 'solitude', emoji: '🧘',
      en: { name: 'Unplugged Quiet / Deep Focus', sub: 'Zero-notification block for rest or meaningful craft' },
      ko: { name: '방해 없는 고요한 몰입·휴식 시간', sub: '알림을 끄고 온전히 쉬거나 핵심 과제에 몰입한 시간' },
      zh: { name: '断网静养 / 无打扰深度专注', sub: '零通知的整块时间用于休息或专注重要创作' },
      ja: { name: '通知オフの静養・深い集中時間', sub: '通知を切ってしっかり休むか大事な作業に没頭した時間' },
      de: { name: 'Offline-Stille / Tiefenfokus', sub: 'Benachrichtigungsfreier Block für echte Erholung oder Fokusarbeit' },
      fr: { name: 'Calme déconnecté / focus profond', sub: 'Bloc sans notification pour vrai repos ou travail choisi' },
      es: { name: 'Calma desconectada / enfoque profundo', sub: 'Bloque sin notificaciones para descanso o tarea clave' },
      pt: { name: 'Silêncio offline / foco profundo', sub: 'Bloco sem notificações para descanso real ou trabalho essencial' }
    },
    {
      id: 'connection', emoji: '💛',
      en: { name: 'Low-Masking Safe Connection', sub: 'Time with people who refill rather than drain energy' },
      ko: { name: '눈치 보지 않는 편안한 대화·교류', sub: '에너지를 뺏지 않고 채워주는 사람과의 따뜻한 시간' },
      zh: { name: '不必伪装的安全社交连接', sub: '和能让你回血而非掏空你的人待在一起' },
      ja: { name: '気を使わずにいられる安全なつながり', sub: '消耗させるのではなく心を満たしてくれる人との時間' },
      de: { name: 'Sichere Verbindung ohne Masking', sub: 'Zeit mit Menschen, die Energie zurückgeben statt rauben' },
      fr: { name: 'Lien sûr sans masque social', sub: 'Temps passé avec des personnes qui rechargent plutôt qu’elles ne vident' },
      es: { name: 'Conexión segura sin máscara social', sub: 'Tiempo con personas que recargan en lugar de agotar' },
      pt: { name: 'Conexão segura sem máscara social', sub: 'Tempo com pessoas que recarregam em vez de drenar' }
    }
  ];

  var PLAN_COPY = {
    deficit: {
      en: {
        title: 'Energy Deficit — Plug Top Leaks Before Adding Goals',
        desc: 'Energy is draining faster than it refills. Do not add another productivity system this week — subtract 1–2 high-drain leaks first.',
        steps: [
          '15-Minute Open-Loop Sweep: Pick 3 nagging unfinished items and either finish in 2 minutes, schedule a date, or delete them.',
          '48-Hour Notification Freeze: Mute all non-urgent app pings to cut silent context-switching fatigue immediately.',
          'Cancel 1 Non-Essential Commitment: Reclaim one draining hour this week using a brief, guilt-free boundary.'
        ]
      },
      ko: {
        title: '에너지 적자 구간 — 새 습관보다 누수 차단 최우선',
        desc: '충전 속도보다 누수 속도가 훨씬 빠릅니다. 이번 주에는 새로운 생산성 목표를 추가하지 말고 가장 큰 에너지 구멍 1~2개를 막는 데 집중하세요.',
        steps: [
          '15분 열린 루프 청산: 미결 업무 3개를 고른 뒤 "지금 2분 완료 / 내일 일정 고정 / 아예 삭제" 중 하나로 강제 정리하세요.',
          '알림 일괄 끄기: 긴급 연락처 외 모든 앱 푸시 알림을 48시간 동안 꺼서 배경 피로를 즉시 30% 낮추세요.',
          '저가치 약속 1개 취소: 이번 주 가장 부담되는 비필수 일정 1개를 경계선 스크립트로 정중히 미루세요.'
        ]
      },
      zh: {
        title: '能量赤字区 — 先堵漏再谈新增目标',
        desc: '消耗速度远高于补充速度。本周千万别再叠新的效率习惯，先拔掉 1–2 个最大能量黑洞。',
        steps: [
          '15 分钟未结事项清零：挑 3 件拖着的心事，要么 2 分钟做完、要么定好日期、要么直接删除。',
          '48 小时通知静音：关闭除紧急联系外的所有应用推送，立刻砍掉隐形切换疲劳。',
          '取消 1 个非必要承诺：用简短温和的边界拒绝本周最消耗你的一小时安排。'
        ]
      },
      ja: {
        title: 'エネルギー赤字 — 新目標を足す前に漏れを塞ぐ',
        desc: '補充よりも流出が上回っています。今週は新しい習慣や目標を増やさず、まず大きな消耗源を1〜2個減らしましょう。',
        steps: [
          '15分やりかけ掃除：気になる未完了3件を選び、「2分で終える・日程固定・手放す」のどれかに確定させます。',
          '48時間通知ミュート：緊急連絡以外のプッシュ通知を切り、バックグラウンド疲労を一気に下げます。',
          '不要な予定を1つ辞退：今週いちばん重い非必須の予定を、丁寧なひと言で手放しましょう。'
        ]
      },
      de: {
        title: 'Energie-Defizit — Zuerst die größten Lecks schließen',
        desc: 'Energie fließt schneller ab als sie nachkommt. Führe diese Woche kein neues Produktivitätssystem ein — streiche erst 1–2 Energiefresser.',
        steps: [
          '15-Minuten-Aufräumaktion: Wähle 3 offene Punkte und erledige sie in 2 Min, terminiere sie oder streiche sie.',
          '48-Stunden-Benachrichtigungspause: Schalte alle unwichtigen App-Pings stumm, um stille Wechselmüdigkeit sofort zu senken.',
          '1 unwichtige Verpflichtung absagen: Gewinne eine belastende Stunde per kurzer, freundlicher Grenze zurück.'
        ]
      },
      fr: {
        title: 'Déficit d’énergie — Colmatez les fuites avant d’ajouter',
        desc: 'L’énergie part plus vite qu’elle ne revient. N’ajoutez aucun nouveau système cette semaine : supprimez d’abord 1 à 2 grosses fuites.',
        steps: [
          'Balayage 15 minutes : Prenez 3 dossiers ouverts et finissez-les en 2 min, datez-les ou supprimez-les.',
          'Gel des notifications 48h : Coupez toutes les alertes non urgentes pour stopper l’usure invisible.',
          'Annulez 1 engagement accessoire : Récupérez une heure lourde cette semaine grâce à une limite claire et polie.'
        ]
      },
      es: {
        title: 'Déficit de energía — Cierra fugas antes de sumar metas',
        desc: 'Tu energía se escapa más rápido de lo que se repone. No agregues otro sistema de productividad esta semana: recorta primero 1 o 2 fugas grandes.',
        steps: [
          'Barrido de frentes abiertos (15 min): Elige 3 pendientes molestos y hazlos en 2 minutos, agenda fecha o elimínalos.',
          'Pausa de notificaciones de 48h: Silencia avisos no urgentes para cortar el desgaste por cambio constante de contexto.',
          'Cancela 1 compromiso no esencial: Recupera una hora agotadora esta semana con un límite breve y amable.'
        ]
      },
      pt: {
        title: 'Déficit de energia — Feche vazamentos antes de criar metas',
        desc: 'Sua energia vaza mais rápido do que recarrega. Não adicione nenhum método novo esta semana — corte 1 ou 2 vazamentos pesados primeiro.',
        steps: [
          'Varredura de pendências (15 min): Pegue 3 itens travados e finalize em 2 minutos, agende uma data ou descarte.',
          'Pausa de notificações por 48h: Silencie alertas não urgentes para reduzir na hora o cansaço de troca de contexto.',
          'Cancele 1 compromisso não essencial: Recupere uma hora desgastante esta semana com um limite curto e tranquilo.'
        ]
      }
    },
    strained: {
      en: {
        title: 'Strained Balance — Protect Your Core 20% Priorities',
        desc: 'Your restorers are buffering stress, but recurring leaks are capping your peak clarity. Tighten boundaries around your top 20% priorities.',
        steps: [
          'Protect the First 90 Minutes: Guard your clearest morning block for your single highest-leverage work before opening chat.',
          'Apply the 80% Good-Enough Rule: Stop over-polishing low-impact tasks so energy stays reserved for what truly matters.',
          'Lock One Restorer on Calendar: Treat your walk, quiet hour, or bedtime like an unmovable appointment.'
        ]
      },
      ko: {
        title: '균형 흔들림 — 80/20 에너지 보호 장치 필요',
        desc: '회복 습관이 버텨주고 있지만 누수 압력도 만만치 않습니다. 중요한 20%에 에너지를 몰아주고 나머지 잡음을 줄일 시점입니다.',
        steps: [
          '오전 90분 방어선: 하루 중 가장 맑은 첫 90분은 메신저와 회의를 닫고 핵심 과제 1개에만 투자하세요.',
          '80점 완료 규칙: 중요도가 낮은 반복 업무에는 완벽주의 대신 "80점이면 즉시 완료" 기준을 적용하세요.',
          '저녁 디지털 선셋: 취침 60분 전 화면을 내려놓아 내일의 회복 예비력을 지키세요.'
        ]
      },
      zh: {
        title: '平衡承压 — 守住最核心的 20% 高价值事项',
        desc: '你的恢复习惯在为你托底，但反复出现的漏耗限制了专注清晰度。是时候收紧前 20% 核心优先级的边界了。',
        steps: [
          '保护清晨前 90 分钟：打开聊天与会议前，把头脑最清明的 90 分钟留给最重要的一件事。',
          '套用 80% 够好规则：在低影响力事务上停止过度打磨，把好钢留在刀刃上。',
          '日历锁定 1 项恢复锚点：像对待重要约会一样锁死散步、独处或入睡时间。'
        ]
      },
      ja: {
        title: 'バランス綱渡り — 核となる 20% の優先事項を守る',
        desc: '回復習慣が支えてはいるものの、繰り返す漏れが集中力の天井を作っています。重要な20%を守る境界線を少し強める段階です。',
        steps: [
          '朝いち90分を防衛：チャットやメールを開く前に、最も冴えた90分を最重要タスク1つだけに使います。',
          '80点合格ルール：影響の小さい業務には「80点で完了」を徹底し、力を温存します。',
          '回復アンカーを予約：散歩・静かな1時間・就寝時刻を動かせない予定として確保します。'
        ]
      },
      de: {
        title: 'Angespannte Balance — Deine wichtigsten 20 % schützen',
        desc: 'Deine Kraftquellen puffern Stress ab, doch wiederkehrende Lecks begrenzen deine Klarheit. Ziehe klare Grenzen rund um deine wichtigsten 20 %.',
        steps: [
          'Erste 90 Minuten schützen: Reserviere deinen klarsten Morgenblock für die eine wichtigste Aufgabe vor dem Chat-Check.',
          '80%-Gut-genug-Regel nutzen: Höre bei unwichtigen Aufgaben auf zu feilen, damit Kraft fürs Wesentliche bleibt.',
          '1 Kraftquelle fest terminieren: Behandle Spaziergang, Ruhezeit oder Schlafenszeit wie einen unverschiebbaren Termin.'
        ]
      },
      fr: {
        title: 'Équilibre tendu — Protégez vos 20 % essentiels',
        desc: 'Vos sources de repos amortissent le stress, mais les fuites répétées plafonnent votre clarté. Resserrez vos limites autour des 20 % vitaux.',
        steps: [
          'Protégez les 90 premières minutes : Réservez votre créneau matinal le plus net à une seule tâche clé avant d’ouvrir la messagerie.',
          'Règle des 80 % suffisants : Cessez de peaufiner les tâches mineures pour garder votre énergie intacte.',
          'Verrouillez 1 recharge à l’agenda : Traitez marche, calme ou coucher comme un rendez-vous non négociable.'
        ]
      },
      es: {
        title: 'Balance tensionado — Protege tu 20% más valioso',
        desc: 'Tus fuentes de descanso amortiguan el estrés, pero las fugas repetidas limitan tu claridad. Ajusta tus límites alrededor del 20% prioritario.',
        steps: [
          'Blinda los primeros 90 minutos: Protege tu mejor bloque de la mañana para la tarea de mayor impacto antes de abrir chats.',
          'Regla del 80% suficientemente bueno: Deja de pulir en exceso tareas secundarias para guardar energía.',
          'Agenda una fuente de recarga fija: Trata tu caminata, pausa tranquila o dormir como una cita inamovible.'
        ]
      },
      pt: {
        title: 'Equilíbrio no limite — Proteja seus 20% essenciais',
        desc: 'Suas fontes de recarga amortecem o estresse, mas vazamentos repetidos limitam sua clareza. Feche limites ao redor do 20% mais importante.',
        steps: [
          'Proteja os primeiros 90 minutos: Reserve seu bloco mais nítido da manhã para o trabalho principal antes de abrir mensagens.',
          'Aplique a regra dos 80% bom o bastante: Pare de polir tarefas secundárias para poupar energia.',
          'Trave uma recarga no calendário: Trate sua caminhada, pausa silenciosa ou horário de dormir como compromisso fixo.'
        ]
      }
    },
    balanced: {
      en: {
        title: 'Sustainable Energy Surplus — Keep Your Rhythm Protected',
        desc: 'Your restorers outpace your drains — a rare, sustainable foundation for creative depth and calm leadership.',
        steps: [
          'Keep a 5-Minute Sunday Audit: Catch stealth obligations early before they compound into burnout.',
          'Guard Your Anchor Restorers: Never trade away your sleep or quiet walks when a busy sprint arrives.',
          'Invest Surplus Intentionally: Channel spare bandwidth into high-joy craft or relationships rather than filler tasks.'
        ]
      },
      ko: {
        title: '건전한 순에너지 흑자 — 지속 가능한 페이싱 유지',
        desc: '누수 관리와 회복 앵커가 조화롭게 작동 중입니다. 지금의 경계선과 회복 루틴을 유지하며 높은 임팩트의 일에 여유 있게 집중하세요.',
        steps: [
          '주간 5분 점검 유지: 매주 일요일 저녁 5분만 투자해 새로운 에너지 누수가 슬그머니 들어오지 않았는지 확인하세요.',
          '핵심 회복 앵커 사수: 바빠질수록 가장 먼저 포기하기 쉬운 수면·산책·혼자만의 시간을 끝까지 지켜내세요.',
          '여유 에너지의 의도적 투자: 남은 에너지를 무의식적 소비 대신 정말 즐겁고 의미 있는 프로젝트에 배치하세요.'
        ]
      },
      zh: {
        title: '健康净能量盈余 — 守护你的可持续节奏',
        desc: '你的恢复力跑赢了消耗——这是保持深度创造力与从容状态的宝贵可持续基础。',
        steps: [
          '保持每周日 5 分钟轻审计：在琐碎义务滚雪球前及早察觉。',
          '守住核心恢复锚点：越是忙碌冲刺，越不拿睡眠与户外散步去做交易。',
          '有意识配置盈余精力：把多出的精力投入真正带来喜悦的项目或关系，而非填满杂事。'
        ]
      },
      ja: {
        title: '健全なエネルギー黒字 — 持続可能なペースを維持',
        desc: '回復力が消耗を上回っています。創造性と落ち着いた判断力を長く保てる理想的な土台です。',
        steps: [
          '日曜5分の見直しを続ける：隠れた義務がいつの間にか増える前に小さく気づけます。',
          '核の回復アンカーを手放さない：忙しい週ほど睡眠や散歩を削らないルールを守ります。',
          '余剰エネルギーを意識的に使う：余った余力を惰性の作業ではなく喜びのある創造や人間関係に注ぎます。'
        ]
      },
      de: {
        title: 'Nachhaltiger Energie-Überschuss — Rhythmus bewahren',
        desc: 'Deine Erholung übertrifft deinen Verbrauch — ein seltenes, tragfähiges Fundament für kreative Tiefe und ruhige Führung.',
        steps: [
          '5-Minuten-Sonntags-Audit behalten: Erkenne schleichende Pflichten früh, bevor sie sich aufstauen.',
          'Anker-Kraftquellen schützen: Opfere in vollen Wochen niemals Schlaf oder ruhige Spaziergänge.',
          'Überschuss bewusst lenken: Investiere freie Kapazität in freudvolle Projekte statt in Lückenfüller.'
        ]
      },
      fr: {
        title: 'Excédent énergétique durable — Protégez votre rythme',
        desc: 'Vos récupérations dépassent vos pertes — un socle précieux pour la profondeur créative et le calme durable.',
        steps: [
          'Gardez un mini-audit de 5 min le dimanche : Repérez tôt les obligations discrètes avant qu’elles s’accumulent.',
          'Protégez vos ancres de repos : Ne sacrifiez jamais sommeil ni marches calmes lors des semaines chargées.',
          'Investissez le surplus avec choix : Orientez la marge libre vers des projets joyeux plutôt que du remplissage.'
        ]
      },
      es: {
        title: 'Excedente de energía sostenible — Protege tu ritmo',
        desc: 'Tu recuperación supera tus fugas: una base poco común y sostenible para creatividad profunda y serenidad.',
        steps: [
          'Mantén un chequeo dominical de 5 min: Detecta compromisos ocultos antes de que se acumulen.',
          'Cuida tus pilares de recarga: Nunca sacrifiques sueño ni caminatas tranquilas en semanas intensas.',
          'Invierte tu margen con intención: Destina energía libre a proyectos creativos o vínculos valiosos.'
        ]
      },
      pt: {
        title: 'Excedente sustentável de energia — Proteja seu ritmo',
        desc: 'Sua recarga supera seus vazamentos — uma base rara e sustentável para profundidade criativa e liderança calma.',
        steps: [
          'Mantenha uma auditoria de 5 min no domingo: Pegue obrigações disfarçadas antes que virem exaustão.',
          'Guarde suas âncoras de recarga: Nunca troque sono ou caminhadas calmas durante semanas intensas.',
          'Direcione a sobra com intenção: Invista capacidade extra em projetos de alegria ou vínculos reais.'
        ]
      }
    }
  };

  var currentLang = 'en';
  var leaks = { open_loops: true, notifications: true, obligations: true };
  var restorers = { movement: true };
  var currentResult = null;

  function detectLang() {
    try {
      var sp = new URLSearchParams(window.location.search);
      var q = (sp.get('lang') || '').toLowerCase().slice(0, 2);
      if (SUPPORTED.indexOf(q) !== -1) return q;
      var saved = (localStorage.getItem('dopabrain_lang') || '').toLowerCase().slice(0, 2);
      if (SUPPORTED.indexOf(saved) !== -1) return saved;
      var nav = (navigator.language || 'en').toLowerCase().slice(0, 2);
      if (SUPPORTED.indexOf(nav) !== -1) return nav;
    } catch (e) {}
    return 'en';
  }

  function t(key) { return (UI[currentLang] && UI[currentLang][key]) || UI.en[key] || key; }
  function loc(obj) { return obj[currentLang] || obj.en; }

  function updateLinks() {
    var anchors = document.querySelectorAll('a[href^="/"]');
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      var raw = a.getAttribute('href');
      if (!raw || raw.indexOf('#') === 0) continue;
      try {
        var u = new URL(raw, window.location.origin);
        u.searchParams.set('lang', currentLang);
        a.setAttribute('href', u.pathname + u.search + u.hash);
      } catch (e) {}
    }
  }

  function renderGrids() {
    var lGrid = document.getElementById('leakGrid');
    if (lGrid) {
      lGrid.textContent = '';
      for (var i = 0; i < LEAKS.length; i++) {
        (function (lk) {
          var d = loc(lk);
          var on = Boolean(leaks[lk.id]);
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'toggle-card' + (on ? ' active' : '');
          btn.setAttribute('data-leak', lk.id);
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
          var s = document.createElement('strong');
          s.textContent = lk.emoji + ' ' + d.name;
          var sp = document.createElement('span');
          sp.textContent = d.sub;
          btn.appendChild(s);
          btn.appendChild(sp);
          btn.addEventListener('click', function () { leaks[lk.id] = !leaks[lk.id]; renderGrids(); });
          lGrid.appendChild(btn);
        })(LEAKS[i]);
      }
    }

    var rGrid = document.getElementById('restoreGrid');
    if (rGrid) {
      rGrid.textContent = '';
      for (var j = 0; j < RESTORERS.length; j++) {
        (function (rs) {
          var d = loc(rs);
          var on = Boolean(restorers[rs.id]);
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'toggle-card' + (on ? ' active' : '');
          btn.setAttribute('data-restore', rs.id);
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
          var s = document.createElement('strong');
          s.textContent = rs.emoji + ' ' + d.name;
          var sp = document.createElement('span');
          sp.textContent = d.sub;
          btn.appendChild(s);
          btn.appendChild(sp);
          btn.addEventListener('click', function () { restorers[rs.id] = !restorers[rs.id]; renderGrids(); });
          rGrid.appendChild(btn);
        })(RESTORERS[j]);
      }
    }
  }

  function toast(msg) {
    var el = document.createElement('div');
    el.className = 'wl-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2600);
  }

  function runAudit() {
    var leakCount = LEAKS.filter(function (x) { return Boolean(leaks[x.id]); }).length;
    var restCount = RESTORERS.filter(function (x) { return Boolean(restorers[x.id]); }).length;
    var leakPct = Math.round((leakCount / LEAKS.length) * 100);
    var restorePct = Math.round((restCount / RESTORERS.length) * 100);
    var rawStop = (document.getElementById('stopDoingInput')?.value || '').trim();

    var tier = (leakPct - restorePct >= 25) ? 'deficit' : ((leakPct > 40) ? 'strained' : 'balanced');
    currentResult = { leakPct: leakPct, restorePct: restorePct, tier: tier, stopText: rawStop };
    renderResult();

    var card = document.getElementById('resultCard');
    if (card) {
      card.hidden = false;
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (typeof window.gtag === 'function') {
      try {
        window.gtag('event', 'energy_audit_complete', {
          event_category: 'wellness_tool',
          tool_slug: 'emotional-energy-audit',
          language: currentLang
        });
      } catch (e) {}
    }
  }

  function getPlanCopy(res) {
    return loc(PLAN_COPY[res.tier]);
  }

  function renderResult() {
    if (!currentResult) return;
    var copy = getPlanCopy(currentResult);

    var titleEl = document.getElementById('verdictTitle');
    var descEl = document.getElementById('verdictDesc');
    if (titleEl) titleEl.textContent = copy.title;
    if (descEl) descEl.textContent = copy.desc;

    var sBox = document.getElementById('stopBox');
    var sOut = document.getElementById('stopDoingOut');
    if (sBox && sOut) {
      if (currentResult.stopText) {
        sBox.hidden = false;
        sOut.textContent = currentResult.stopText;
      } else {
        sBox.hidden = true;
        sOut.textContent = '';
      }
    }

    var lPct = document.getElementById('leakPct');
    var lFill = document.getElementById('leakFill');
    var rPct = document.getElementById('restorePct');
    var rFill = document.getElementById('restoreFill');
    if (lPct) lPct.textContent = currentResult.leakPct + '%';
    if (lFill) lFill.style.width = currentResult.leakPct + '%';
    if (rPct) rPct.textContent = currentResult.restorePct + '%';
    if (rFill) rFill.style.width = currentResult.restorePct + '%';

    var list = document.getElementById('planList');
    if (list) {
      list.textContent = '';
      for (var i = 0; i < copy.steps.length; i++) {
        var li = document.createElement('li');
        li.textContent = copy.steps[i];
        list.appendChild(li);
      }
    }
  }

  function applyLang(lang) {
    currentLang = SUPPORTED.indexOf(lang) !== -1 ? lang : 'en';
    document.documentElement.lang = currentLang;
    try { localStorage.setItem('dopabrain_lang', currentLang); } catch (e) {}

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (el.tagName === 'META') el.setAttribute('content', val);
      else if (el.tagName === 'TITLE') document.title = val;
      else el.textContent = val;
    }
    var sel = document.getElementById('langSelect');
    if (sel) sel.value = currentLang;
    updateLinks();
    renderGrids();
    if (currentResult) renderResult();
  }

  window.i18n = {
    getLanguage: function () { return currentLang; },
    setLanguage: function (l) { applyLang(l); },
    t: t
  };

  function bindEvents() {
    var sel = document.getElementById('langSelect');
    if (sel) {
      sel.addEventListener('change', function () {
        applyLang(sel.value);
        try {
          var u = new URL(window.location.href);
          u.searchParams.set('lang', currentLang);
          window.history.replaceState({}, '', u.toString());
        } catch (e) {}
      });
    }

    var auditBtn = document.getElementById('auditBtn');
    if (auditBtn) auditBtn.addEventListener('click', runAudit);

    var resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        leaks = { open_loops: true, notifications: true, obligations: true };
        restorers = { movement: true };
        currentResult = null;
        var inp = document.getElementById('stopDoingInput');
        if (inp) inp.value = '';
        renderGrids();
        var card = document.getElementById('resultCard');
        if (card) card.hidden = true;
      });
    }

    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!currentResult) return;
        var copy = getPlanCopy(currentResult);
        var txt = copy.title + '\n\n' + copy.steps.join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () { toast(t('copied')); }).catch(function () { toast(t('copied')); });
        } else {
          toast(t('copied'));
        }
      });
    }

    var shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var shareUrl = 'https://dopabrain.com/portal/tools/emotional-energy-audit.html?lang=' + currentLang;
        if (navigator.share) {
          navigator.share({ title: document.title, url: shareUrl }).catch(function () {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(function () { toast(t('shared')); }).catch(function () { toast(t('shared')); });
        } else {
          toast(t('shared'));
        }
      });
    }

    var storyBtn = document.getElementById('storyBtn');
    if (storyBtn) {
      storyBtn.addEventListener('click', function () {
        if (!currentResult || !window.DopaBrainStoryCard) return;
        var copy = getPlanCopy(currentResult);
        var ok = window.DopaBrainStoryCard.downloadStoryCard({
          slug: 'emotional-energy-audit',
          badge: t('kicker'),
          emoji: '⚖️',
          toolName: t('heroTitle'),
          headline: copy.title,
          subtitle: copy.desc,
          accent: '#f97316',
          accent2: '#eab308',
          metrics: [
            { label: t('meterLeak'), pct: currentResult.leakPct, color: '#f97316' },
            { label: t('meterRestore'), pct: currentResult.restorePct, color: '#10b981' }
          ],
          takeawayLabel: t('planTitle'),
          takeaway: copy.steps[0] || '',
          footerUrl: 'dopabrain.com/portal/tools/emotional-energy-audit.html'
        });
        if (ok) toast(t('savedCard'));
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(detectLang());
    bindEvents();
  });
})();
