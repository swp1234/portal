/* Gaslighting & Manipulation Reality-Check Log
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
    en: {
      title: 'Gaslighting & Manipulation Reality-Check Log | DopaBrain',
      metaDesc: 'Free 12-language private Gaslighting & Manipulation Reality-Check Log. Spot 8 recurring reality-distortion patterns, anchor objective facts locally, and generate calm Grey-Rock boundary scripts.',
      skip: 'Skip to Reality-Check Log', back: '← Mental Wellness Lab', langLabel: 'Language:',
      kicker: 'REALITY ANCHORING & BOUNDARY CLARITY', heroTitle: 'Gaslighting & Manipulation Reality-Check Log',
      heroLead: 'Walking away from conversations feeling confused, guilty, or doubting your own memory? Check 8 recurring manipulation signals, anchor one objective fact privately in your browser, and get calm Grey-Rock boundary scripts.',
      chip1: '8 Signal Patterns', chip2: 'Grey-Rock Scripts', chip3: '100% Private (Local)',
      step1Badge: 'STEP 1 • CHECK RECURRING INTERACTION PATTERNS',
      step1Title: 'Which patterns repeatedly show up in this relationship or workplace?',
      step1Sub: 'Select every pattern you have experienced more than once (patterns matter more than one-off bad days).',
      step2Badge: 'STEP 2 • ANCHOR ONE OBJECTIVE FACT (LOCAL ONLY)',
      step2Title: 'Ground your memory in one observable fact',
      step2Sub: 'Optional: write what actually happened (dates, messages, or actions). This stays strictly on your device and never leaves your browser.',
      factLabel: 'One verifiable fact I witnessed (100% private, never transmitted):',
      analyzeBtn: 'Generate Reality-Check & Scripts', resetBtn: 'Clear Everything',
      resultBadge: 'STEP 3 • YOUR REALITY ANCHOR & GREY-ROCK PLAN',
      factAnchorTitle: 'My Grounded Objective Fact Anchor',
      meterSignal: 'Reality-Distortion Signal Density',
      scriptTitle: 'Calm Grey-Rock Boundary Response (No JADE Loop)',
      stepsTitle: '3 Practical Reality-Protection Steps',
      storyBtn: 'Save 1080×1920 Clarity Card (PNG)', copyBtn: 'Copy Boundary Script', shareBtn: 'Share Tool',
      bridgeBoundaryTitle: 'Boundary Script Builder', bridgeBoundaryDesc: 'Craft firm, broken-record limits without apologizing or over-explaining.',
      bridgeCodepTitle: 'Codependency Reset Audit', bridgeCodepDesc: 'Spot over-responsibility and guilt hooks keeping you in draining dynamics.',
      bridgeWotTitle: 'Window of Tolerance Check', bridgeWotDesc: 'Calm your nervous system after a disorienting or heated conflict.',
      faqTitle: 'Frequently Asked Questions', refTitle: 'Psychological Frameworks & References',
      discTitle: 'Safety & Editorial Disclaimer:',
      discText: 'This self-reflection checklist is an educational clarity tool, not clinical diagnosis or legal advice. If you are experiencing abuse or feel unsafe, please contact a trusted local domestic support helpline or licensed professional.',
      privacy: 'Privacy Policy', terms: 'Terms',
      stickyTitle: 'Need exact words for a firm boundary?', stickySub: 'Generate warm, firm, or broken-record scripts in 60 seconds', stickyBtn: 'Boundary Builder →',
      copied: 'Calm Grey-Rock script copied!', shared: 'Tool link copied!', savedCard: '1080×1920 Reality Clarity Card saved!',
      cardBadge: 'REALITY ANCHOR · CLARITY', cardSubSuffix: 'patterns noted · Grey-Rock Boundary Plan', cardPatLabel: 'Patterns', cardModeLabel: 'Mode'
    },
    ko: {
      title: '가스라이팅·감정 조작 현실 점검 로그 & 그레이락 스크립트 | DopaBrain',
      metaDesc: '대화 후 늘 혼란스럽고 내 기억을 의심하게 되나요? 8가지 가스라이팅·DARVO 패턴을 점검하고, 객관적 사실을 기기 안에만 기록해 차분한 그레이락 경계 문장을 생성하세요.',
      skip: '현실 점검 로그로 이동', back: '← 멘탈 웰니스 랩', langLabel: '언어:',
      kicker: '현실 앵커링 & 경계 명확화 랩', heroTitle: '가스라이팅·조작 현실 점검 로그',
      heroLead: '대화를 끝내고 나면 늘 머리가 멍하고 괜히 죄책감이 들거나 내 기억이 틀렸나 의심하게 되나요? 8가지 반복 패턴을 객관적으로 점검하고, 내 기기에만 남는 사실 앵커와 차분한 그레이락 대응 문장을 받아보세요.',
      chip1: '8가지 조작 패턴 점검', chip2: '그레이락 대응 문장', chip3: '100% 로컬 비공개',
      step1Badge: '1단계 • 반복되는 대화 패턴 점검',
      step1Title: '이 관계나 직장에서 반복적으로 나타나는 신호는 무엇인가요?',
      step1Sub: '우연한 한 번이 아니라, 두 번 이상 반복된 패턴을 모두 선택하세요.',
      step2Badge: '2단계 • 객관적 사실 1가지 고정 (로컬 전용)',
      step2Title: '실제로 관찰한 사실 1가지를 적어 현실 기준점을 세우세요',
      step2Sub: '선택 사항입니다. 날짜·메시지·구체적 행동은 오직 내 브라우저에만 저장되며 외부로 전송되지 않습니다.',
      factLabel: '내가 직접 목격한 객관적 사실 1가지 (100% 비공개, 서버 전송 없음):',
      analyzeBtn: '현실 점검 & 그레이락 스크립트 생성', resetBtn: '모두 지우기',
      resultBadge: '3단계 • 나의 현실 앵커 & 그레이락 대응 플랜',
      factAnchorTitle: '내가 고정한 객관적 사실 앵커',
      meterSignal: '현실 왜곡 신호 밀도',
      scriptTitle: '차분한 그레이락(Grey-Rock) 경계 대응 문장',
      stepsTitle: '현실 감각을 지키는 3가지 실전 보호 단계',
      storyBtn: '1080×1920 명료성 카드 저장 (PNG)', copyBtn: '대응 문장 복사', shareBtn: '도구 공유',
      bridgeBoundaryTitle: '거절·경계선 스크립트 빌더', bridgeBoundaryDesc: '변명이나 사과 없이 단호하고 일관된 경계 문장을 만듭니다.',
      bridgeCodepTitle: '공동의존·눈치보기 리셋 감사', bridgeCodepDesc: '상대의 기분까지 책임지려는 죄책감 고리를 끊어냅니다.',
      bridgeWotTitle: '인내의 창 신경계 체크', bridgeWotDesc: '혼란스러운 갈등 직후 흔들린 신경계를 60초 안에 진정시킵니다.',
      faqTitle: '자주 묻는 질문', refTitle: '심리학적 프레임워크 및 참고문헌',
      discTitle: '안전 및 편집 안내:',
      discText: '본 체크리스트는 교육용 자기성찰 도구이며 의학적 진단이나 법률 자문이 아닙니다. 안전이 위협받거나 학대가 의심될 경우 신뢰할 수 있는 전문 상담기관이나 지원 핫라인에 연락하세요.',
      privacy: '개인정보처리방침', terms: '이용약관',
      stickyTitle: '단호한 경계 문장이 더 필요하신가요?', stickySub: '60초 만에 상황별 거절·경계 스크립트를 생성해 보세요', stickyBtn: '경계 빌더 →',
      copied: '그레이락 경계 문장을 복사했습니다!', shared: '도구 링크를 복사했습니다!', savedCard: '1080×1920 현실 명료성 카드를 저장했습니다!',
      cardBadge: '현실 기준점 · 명료성 플랜', cardSubSuffix: '개 패턴 기록 · 그레이락 경계 대응', cardPatLabel: '패턴', cardModeLabel: '대응'
    },
    zh: {
      title: '煤气灯效应与情感操控现实核查日志 | DopaBrain',
      metaDesc: '免费12语言私密煤气灯现实核查日志。梳理8类反复出现的现实扭曲信号，在本地锚定客观事实，并生成冷静的灰岩法则边界回应。',
      skip: '跳至现实核查日志', back: '← 心理健康实验室', langLabel: '语言：',
      kicker: '现实锚定与边界清晰实验室', heroTitle: '煤气灯与操控现实核查日志',
      heroLead: '每次谈话结束都感到迷茫、内疚甚至怀疑自己的记忆？核查8种反复出现的情感操控信号，在本地写下一条客观事实，并获取冷静的“灰岩法则”边界回应。',
      chip1: '8类信号模式', chip2: '灰岩边界话术', chip3: '100% 本地私密',
      step1Badge: '第 1 步 • 核查反复出现的互动模式',
      step1Title: '这段关系或职场中反复出现了哪些信号？',
      step1Sub: '请勾选你经历过不止一次的模式（持续模式比偶发坏情绪更关键）。',
      step2Badge: '第 2 步 • 锚定一条客观事实（仅存本地）',
      step2Title: '用一件可观察的事实稳住你的记忆',
      step2Sub: '可选：写下日期、聊天记录或实际发生的行为。内容严格保留在当前设备中，绝不上传。',
      factLabel: '我亲眼见证的一条可核实事实（100% 私密，不上传）：',
      analyzeBtn: '生成现实核查与灰岩话术', resetBtn: '清空内容',
      resultBadge: '第 3 步 • 你的现实锚点与灰岩应对方案',
      factAnchorTitle: '我锚定的客观事实基准',
      meterSignal: '现实扭曲信号密度',
      scriptTitle: '冷静灰岩边界回应（跳出争辩自证循环）',
      stepsTitle: '保护现实感与判断力的3个实用步骤',
      storyBtn: '保存 1080×1920 卡片 (PNG)', copyBtn: '复制边界话术', shareBtn: '分享工具',
      bridgeBoundaryTitle: '健康边界话术生成器', bridgeBoundaryDesc: '无需过度解释或道歉，生成坚定一致的界限表达。',
      bridgeCodepTitle: '讨好与过度共情审计', bridgeCodepDesc: '识别让你替他人情绪负责的内疚挂钩。',
      bridgeWotTitle: '耐受窗口神经系统自检', bridgeWotDesc: '在混乱或激烈冲突后迅速安抚受惊的神经系统。',
      faqTitle: '常见问题解答', refTitle: '心理学框架与参考文献',
      discTitle: '安全与编辑声明：',
      discText: '本核查表仅为教育性自我反思工具，不构成临床诊断或法律建议。如果你正面临伤害或感到不安全，请及时联系当地支持热线或专业人士。',
      privacy: '隐私政策', terms: '使用条款',
      stickyTitle: '需要针对具体场景的坚定拒绝话术？', stickySub: '60秒生成温和、坚定或“破唱片法”边界脚本', stickyBtn: '边界话术 →',
      copied: '已复制灰岩边界话术！', shared: '已复制工具链接！', savedCard: '已保存 1080×1920 现实清晰卡片！',
      cardBadge: '现实锚点 · 清晰边界', cardSubSuffix: '项模式记录 · 灰岩边界方案', cardPatLabel: '信号数', cardModeLabel: '策略'
    },
    ja: {
      title: 'ガスライティング・心理操作リアリティチェック | DopaBrain',
      metaDesc: '会話のたびに混乱や罪悪感、記憶への不信感が残りますか？8つの操作パターンを整理し、客観的事実をローカルに固定して落ち着いたグレイロック対処文を作成します。',
      skip: '現実確認ログへ', back: '← ウェルネスラボ', langLabel: '言語：',
      kicker: '現実アンカリング＆境界線ラボ', heroTitle: 'ガスライティング現実確認ログ',
      heroLead: '話した後にいつも混乱したり、自分の記憶を疑ってしまいますか？8つの反復パターンを客観的に点検し、端末内だけの事実アンカーと穏やかなグレイロック対処文を作成します。',
      chip1: '8つの歪曲パターン', chip2: 'グレイロック対処文', chip3: '100% ローカル非公開',
      step1Badge: 'ステップ 1 • 繰り返される対話パターンを確認',
      step1Title: 'この関係や職場で何度も繰り返されているサインは？',
      step1Sub: '一時的な不機嫌ではなく、複数回経験したパターンをすべて選んでください。',
      step2Badge: 'ステップ 2 • 客観的事実を1つ固定（ローカル限定）',
      step2Title: '実際に確認できる事実を1つ書いて記憶の基準を作る',
      step2Sub: '任意入力です。日付やメッセージ、具体的な行動はブラウザ内にのみ保存され外部送信されません。',
      factLabel: '自分が直接確認した客観的事実 1つ（100%非公開）：',
      analyzeBtn: '現実チェックと対処文を作成', resetBtn: 'すべて消去',
      resultBadge: 'ステップ 3 • 現実アンカー＆グレイロック対応プラン',
      factAnchorTitle: '固定した客観的事実アンカー',
      meterSignal: '現実歪曲シグナル密度',
      scriptTitle: '落ち着いたグレイロック境界線レスポンス',
      stepsTitle: '現実感覚を守る3つの実践ステップ',
      storyBtn: '1080×1920 カード保存 (PNG)', copyBtn: '対処文をコピー', shareBtn: 'ツールを共有',
      bridgeBoundaryTitle: '境界線スクリプトビルダー', bridgeBoundaryDesc: '言い訳や過剰な説明なしで明確な境界表現を作ります。',
      bridgeCodepTitle: '共依存・顔色伺いリセット点検', bridgeCodepDesc: '相手の感情まで背負い込む罪悪感ループを見直します。',
      bridgeWotTitle: '耐性の窓チェックイン', bridgeWotDesc: '混乱したやり取りの直後に高ぶった神経系を落ち着かせます。',
      faqTitle: 'よくある質問', refTitle: '心理学的フレームワーク・参考文献',
      discTitle: '安全および編集上の案内：',
      discText: '本チェックリストは教育用の自己理解ツールであり、臨床診断や法的助言ではありません。安全が脅かされている場合は地域の相談窓口や専門家へご連絡ください。',
      privacy: 'プライバシーポリシー', terms: '利用規約',
      stickyTitle: '状況に合った毅然とした境界線フレーズが必要ですか？', stickySub: '60秒で穏やか・毅然な断り方スクリプトを作成', stickyBtn: '境界線ビルダー →',
      copied: 'グレイロック対処文をコピーしました！', shared: 'ツールリンクをコピーしました！', savedCard: '1080×1920 現実確認カードを保存しました！',
      cardBadge: '現実アンカー · 明瞭プラン', cardSubSuffix: '件のパターン記録 · グレイロック対応', cardPatLabel: '該当数', cardModeLabel: '対応'
    },
    de: {
      title: 'Gaslighting & Manipulation Realitäts-Check | DopaBrain',
      metaDesc: 'Privates 12-Sprachen-Protokoll gegen Gaslighting. Erkenne 8 wiederkehrende Verzerrungsmuster, verankere objektive Fakten lokal und erhalte ruhige Grey-Rock-Skripte.',
      skip: 'Zum Realitäts-Check springen', back: '← Wellness-Lab', langLabel: 'Sprache:',
      kicker: 'REALITÄTS-ANKER & GRENZEN-KLARHEIT', heroTitle: 'Gaslighting Realitäts-Check',
      heroLead: 'Gehst du nach Gesprächen oft verwirrt, schuldbeladen oder mit Zweifeln an deiner eigenen Erinnerung heraus? Prüfe 8 wiederkehrende Muster, sichere einen objektiven Fakt lokal und erhalte ruhige Grey-Rock-Antworten.',
      chip1: '8 Signalmuster', chip2: 'Grey-Rock-Skripte', chip3: '100% Privat (Lokal)',
      step1Badge: 'SCHRITT 1 • WIEDERKEHRENDE MUSTER PRÜFEN',
      step1Title: 'Welche Muster tauchen in dieser Beziehung oder am Arbeitsplatz wiederholt auf?',
      step1Sub: 'Wähle jedes Muster, das du mehrfach erlebt hast (Muster wiegen schwerer als einzelne schlechte Tage).',
      step2Badge: 'SCHRITT 2 • EINEN OBJEKTIVEN FAKT VERANKERN (NUR LOKAL)',
      step2Title: 'Erde deine Erinnerung an einer beobachtbaren Tatsache',
      step2Sub: 'Optional: Notiere kurz, was wirklich passiert ist (Datum, Nachricht oder Handlung). Bleibt streng auf deinem Gerät.',
      factLabel: 'Ein nachprüfbarer Fakt, den ich beobachtet habe (100% privat):',
      analyzeBtn: 'Check & Skript erstellen', resetBtn: 'Alles löschen',
      resultBadge: 'SCHRITT 3 • DEIN REALITÄTS-ANKER & GREY-ROCK-PLAN',
      factAnchorTitle: 'Mein verankerter objektiver Fakt',
      meterSignal: 'Dichte der Realitätsverzerrung',
      scriptTitle: 'Ruhige Grey-Rock-Antwort (ohne Rechtfertigungsspirale)',
      stepsTitle: '3 praktische Schritte zum Schutz deiner Klarheit',
      storyBtn: '1080×1920 Karte speichern (PNG)', copyBtn: 'Skript kopieren', shareBtn: 'Tool teilen',
      bridgeBoundaryTitle: 'Grenzen-Skript-Builder', bridgeBoundaryDesc: 'Klare Grenzen ohne Rechtfertigung oder Entschuldigung formulieren.',
      bridgeCodepTitle: 'Co-Abhängigkeits-Reset', bridgeCodepDesc: 'Überverantwortung und Schuld-Trigger im Alltag erkennen.',
      bridgeWotTitle: 'Toleranzfenster-Check', bridgeWotDesc: 'Beruhige dein Nervensystem nach einem verwirrenden Konflikt.',
      faqTitle: 'Häufig gestellte Fragen', refTitle: 'Psychologische Modelle & Quellen',
      discTitle: 'Sicherheits- und Redaktionshinweis:',
      discText: 'Diese Checkliste dient der Selbstreflexion und ist keine medizinische Diagnose oder Rechtsberatung. Wenn du dich unsicher fühlst oder Gewalt erlebst, wende dich bitte an eine lokale Hilfshotline.',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen',
      stickyTitle: 'Brauchst du klare Worte für eine feste Grenze?', stickySub: 'Erstelle in 60 Sekunden freundliche oder bestimmte Abgrenzungsskripte', stickyBtn: 'Grenzen-Skript →',
      copied: 'Grey-Rock-Skript kopiert!', shared: 'Tool-Link kopiert!', savedCard: '1080×1920 Klarheitskarte gespeichert!',
      cardBadge: 'REALITÄTS-ANKER · KLARHEIT', cardSubSuffix: 'Muster notiert · Grey-Rock-Plan', cardPatLabel: 'Muster', cardModeLabel: 'Modus'
    },
    fr: {
      title: 'Journal de Clarté face au Gaslighting | DopaBrain',
      metaDesc: 'Journal privé en 12 langues contre le gaslighting. Repérez 8 schémas récurrents, ancrez un fait objectif en local et générez des réponses calmes de type Grey-Rock.',
      skip: 'Aller au vérificateur de réalité', back: '← Laboratoire', langLabel: 'Langue :',
      kicker: 'ANCRAGE DANS LA RÉALITÉ & LIMITES CLAIRES', heroTitle: 'Vérificateur de Réalité : Gaslighting',
      heroLead: 'Vous sortez d’une discussion confus, coupable ou doutant de votre propre mémoire ? Vérifiez 8 signaux récurrents, ancrez un fait objectif en local et obtenez des réponses calmes Grey-Rock.',
      chip1: '8 Schémas de Signal', chip2: 'Scripts Grey-Rock', chip3: '100% Privé (Local)',
      step1Badge: 'ÉTAPE 1 • REPÉRER LES SCHÉMAS RÉCURRENTS',
      step1Title: 'Quels comportements reviennent de manière répétée dans cette relation ou au travail ?',
      step1Sub: 'Cochez tout schéma vécu plus d’une fois (la répétition compte plus qu’un mauvais jour isolé).',
      step2Badge: 'ÉTAPE 2 • ANCRER UN FAIT OBJECTIF (LOCAL UNIQUEMENT)',
      step2Title: 'Appuyez votre mémoire sur un fait observable',
      step2Sub: 'Facultatif : notez ce qui s’est réellement passé (date, message ou acte). Tout reste strictement sur votre appareil.',
      factLabel: 'Un fait vérifiable dont j’ai été témoin (100% privé, jamais transmis) :',
      analyzeBtn: 'Générer l’analyse et le script', resetBtn: 'Tout effacer',
      resultBadge: 'ÉTAPE 3 • VOTRE ANCRAGE RÉEL & PLAN GREY-ROCK',
      factAnchorTitle: 'Mon Fait Objectif Ancré',
      meterSignal: 'Densité des signaux de distorsion',
      scriptTitle: 'Réponse Calme Grey-Rock (Sans justification excessive)',
      stepsTitle: '3 Étapes Pratiques pour Protéger Votre Lucidité',
      storyBtn: 'Enregistrer carte 1080×1920 (PNG)', copyBtn: 'Copier le script', shareBtn: 'Partager',
      bridgeBoundaryTitle: 'Constructeur de Limites', bridgeBoundaryDesc: 'Formulez des limites fermes sans vous excuser ni sur-expliquer.',
      bridgeCodepTitle: 'Audit Dépendance Affective', bridgeCodepDesc: 'Repérez la sur-responsabilité et les pièges de culpabilité.',
      bridgeWotTitle: 'Bilan Fenêtre de Tolérance', bridgeWotDesc: 'Apaisez votre système nerveux après un échange déstabilisant.',
      faqTitle: 'Questions Fréquentes', refTitle: 'Cadres Psychologiques & Références',
      discTitle: 'Avertissement de Sécurité :',
      discText: 'Cette grille est un outil éducatif de clarification, pas un diagnostic clinique ni un avis juridique. En cas de danger ou de maltraitance, contactez un service d’écoute ou un professionnel qualifié.',
      privacy: 'Confidentialité', terms: 'Conditions',
      stickyTitle: 'Besoin de mots précis pour poser une limite ferme ?', stickySub: 'Générez des scripts clairs et posés en 60 secondes', stickyBtn: 'Limites →',
      copied: 'Script Grey-Rock copié !', shared: 'Lien copié !', savedCard: 'Carte 1080×1920 enregistrée !',
      cardBadge: 'ANCRAGE RÉEL · CLARTÉ', cardSubSuffix: 'schémas notés · Plan Grey-Rock', cardPatLabel: 'Schémas', cardModeLabel: 'Mode'
    },
    es: { title: 'Registro de Claridad ante Gaslighting y Manipulación | DopaBrain', heroTitle: 'Registro de Claridad ante Gaslighting', analyzeBtn: 'Generar revisión y guion', resetBtn: 'Borrar todo', storyBtn: 'Guardar tarjeta 1080×1920 (PNG)', copyBtn: 'Copiar guion', shareBtn: 'Compartir', back: '← Laboratorio', stickyBtn: 'Constructor →' },
    pt: { title: 'Registro de Realidade contra Gaslighting e Manipulação | DopaBrain', heroTitle: 'Registro de Realidade: Gaslighting', analyzeBtn: 'Gerar análise e roteiro', resetBtn: 'Limpar tudo', storyBtn: 'Salvar cartão 1080×1920 (PNG)', copyBtn: 'Copiar roteiro', shareBtn: 'Compartilhar', back: '← Laboratório', stickyBtn: 'Limites →' },
    ru: { title: 'Дневник реальности при газлайтинге | DopaBrain', heroTitle: 'Проверка реальности: газлайтинг', analyzeBtn: 'Создать анализ и ответ', resetBtn: 'Очистить', storyBtn: 'Сохранить карточку (PNG)', copyBtn: 'Копировать', shareBtn: 'Поделиться', back: '← Лаборатория', stickyBtn: 'Границы →' },
    hi: { title: 'गैसलाइटिंग और मैनिपुलेशन रियलिटी-चेक लॉग | DopaBrain', heroTitle: 'गैसलाइटिंग रियलिटी-चेक लॉग', analyzeBtn: 'रियलिटी-चेक और स्क्रिप्ट बनाएँ', resetBtn: 'सब साफ़ करें', storyBtn: '1080×1920 कार्ड सेव करें (PNG)', copyBtn: 'कॉपी करें', shareBtn: 'शेयर करें', back: '← वेलनेस लैब', stickyBtn: 'सीमा स्क्रिप्ट →' },
    id: { title: 'Log Cek Realitas Gaslighting & Manipulasi | DopaBrain', heroTitle: 'Log Cek Realitas Gaslighting', analyzeBtn: 'Buat Analisis & Skrip', resetBtn: 'Hapus Semua', storyBtn: 'Simpan Kartu 1080×1920 (PNG)', copyBtn: 'Salin Skrip', shareBtn: 'Bagikan', back: '← Lab Kesehatan', stickyBtn: 'Skrip Batasan →' },
    tr: { title: 'Gaslighting ve Manipülasyon Gerçeklik Kontrolü | DopaBrain', heroTitle: 'Gaslighting Gerçeklik Kontrolü', analyzeBtn: 'Analiz ve Yanıt Oluştur', resetBtn: 'Temizle', storyBtn: '1080×1920 Kartı Kaydet (PNG)', copyBtn: 'Kopyala', shareBtn: 'Paylaş', back: '← Laboratuvar', stickyBtn: 'Sınır Oluşturucu →' }
  };

  var SIGNALS = [
    {
      id: 'denial', emoji: '🚫',
      name: {
        en: 'Flat Denial of Documented Facts', ko: '명백한 사실·약속의 전면 부인',
        zh: '全盘否认有据可查的事实', ja: '記録や証拠のある事実の全面否定',
        de: 'Pauschales Leugnen belegter Fakten', fr: 'Déni catégorique de faits avérés', es: 'Negación tajante de hechos documentados', pt: 'Negação direta de fatos documentados'
      },
      sub: {
        en: '"I never said that" even when texts or witnesses confirm it',
        ko: '대화 기록이나 증인이 있는데도 "난 그런 말 한 적 없다"고 단정',
        zh: '明明有聊天记录或旁证，对方仍一口咬定“我从没说过”',
        ja: 'メッセージ履歴や目撃者がいても「そんなことは言っていない」と断言する',
        de: '„Das habe ich nie gesagt“, selbst wenn Chats oder Zeugen es belegen',
        fr: '« Je n’ai jamais dit ça », même face à des messages ou témoins',
        es: '“Nunca dije eso” aunque haya mensajes o testigos que lo prueban',
        pt: '“Eu nunca disse isso” mesmo com mensagens ou testemunhas confirmando'
      }
    },
    {
      id: 'darvo', emoji: '🔄',
      name: {
        en: 'DARVO Blame Reversal', ko: 'DARVO 책임 전가·피해자 코스프레',
        zh: 'DARVO 责任倒打一耙', ja: 'DARVO（責任転嫁と被害者ポジション取り）',
        de: 'DARVO-Täter-Opfer-Umkehr', fr: 'Inversion des rôles (DARVO)', es: 'Inversión de roles y culpa (DARVO)', pt: 'Inversão de papéis e culpa (DARVO)'
      },
      sub: {
        en: 'Raising a concern ends with you comforting or apologizing to them',
        ko: '문제를 제기했는데 결국 내가 상대를 달래고 사과하며 끝남',
        zh: '你本想沟通问题，最后却变成你在安慰对方并向对方道歉',
        ja: '懸念を伝えたはずが、最後は自分が相手を慰めたり謝ったりして終わる',
        de: 'Du sprichst ein Problem an und tröstest oder entschuldigst dich am Ende selbst',
        fr: 'Vous exprimez un malaise et finissez par les réconforter ou vous excuser',
        es: 'Planteas un malestar y acabas consolando o pidiendo perdón a esa persona',
        pt: 'Você traz um incômodo e acaba consolando ou pedindo desculpas para a pessoa'
      }
    },
    {
      id: 'sensitive', emoji: '🎭',
      name: {
        en: '"Too Sensitive / Crazy" Dismissal', ko: '"네가 너무 예민해" 감정 축소',
        zh: '贴上“太敏感/胡思乱想”标签', ja: '「気にしすぎ・大げさ」という感情の矮小化',
        de: 'Abwertung als „zu empfindlich / verrückt“', fr: 'Disqualification « trop sensible / fou »', es: 'Descalificación: “Exagerado / Loco”', pt: 'Desqualificação: “Sensível demais / Louco”'
      },
      sub: {
        en: 'Valid hurt is reframed as overreacting, drama, or a joke',
        ko: '정당한 불편함을 과민반응·농담으로 치부하며 입을 막음',
        zh: '合理的委屈被轻描淡写成小题大做、开玩笑或玻璃心',
        ja: '正当な傷つきを「冗談」「被害妄想」「大げさ」と言い換えて封じる',
        de: 'Berechtigter Schmerz wird als Überreaktion, Drama oder Scherz abgetan',
        fr: 'Une blessure légitime est réduite à de l’exagération ou à une blague',
        es: 'Un daño legítimo se tilda de exageración, drama o “solo una broma”',
        pt: 'Uma mágoa legítima é reduzida a drama, exagero ou “só brincadeira”'
      }
    },
    {
      id: 'goalposts', emoji: '🏁',
      name: {
        en: 'Constantly Shifting Goalposts', ko: '끝없이 바뀌는 기준과 요구',
        zh: '不断移动的标准与要求', ja: '際限なくすり替わる基準と要求',
        de: 'Ständig verschobene Maßstäbe', fr: 'Règles et exigences sans cesse déplacées', es: 'Cambio constante de metas y reglas', pt: 'Mudança contínua de exigências e regras'
      },
      sub: {
        en: 'Whenever you meet one expectation, a brand-new flaw replaces it',
        ko: '요구를 들어줘도 곧바로 새로운 트집을 잡아 늘 부족하게 만듦',
        zh: '每当你满足了一个期待，对方立刻换个新挑剔让你永远“不够好”',
        ja: '要求を満たした途端に別の欠点を持ち出し、常に不足感を与える',
        de: 'Kaum erfüllst du eine Erwartung, wird sofort ein neuer Makel gefunden',
        fr: 'À peine répondez-vous à une attente qu’un nouveau reproche surgit',
        es: 'Cuando cumples una expectativa, aparece un defecto nuevo al instante',
        pt: 'Quando você cumpre uma exigência, surge outra falha nova imediatamente'
      }
    },
    {
      id: 'lovebomb', emoji: '🎢',
      name: {
        en: 'Hot-Cold Idealize & Devalue Cycle', ko: '극단적 찬사와 냉담함의 반복',
        zh: '忽冷忽热的捧杀与贬低循环', ja: '極端な賞賛と冷淡な突き放しの反復',
        de: 'Wechsel zwischen Idealisierung & Entwertung', fr: 'Cycle chaud-froid idéalisation / dévalorisation', es: 'Ciclo frío-calor de idealización y devaluación', pt: 'Ciclo quente-frio de idealização e desvalorização'
      },
      sub: {
        en: 'Intense warmth alternates sharply with cold withdrawal or contempt',
        ko: '과도한 애정 공세 뒤 갑작스러운 무시와 비난이 주기적으로 반복',
        zh: '过度热情示好与突如其来的冷漠、轻蔑周期性交替出现',
        ja: '過剰な優しさの直後に突然の冷淡さや見下しが周期的に繰り返される',
        de: 'Intensive Wärme wechselt abrupt mit kaltem Rückzug oder Verachtung',
        fr: 'Une chaleur intense alterne brutalement avec un retrait froid ou du mépris',
        es: 'Calidez intensa alternada bruscamente con frialdad o desprecio',
        pt: 'Carinho intenso alterna bruscamente com frieza ou desprezo'
      }
    },
    {
      id: 'isolate', emoji: '🕸️',
      name: {
        en: 'Subtle Isolation from Support', ko: '주변 지지망과의 은근한 단절',
        zh: '隐蔽地切断你的外部支持网', ja: '周囲の相談相手からの巧妙な孤立化',
        de: 'Schleichende Isolation vom Umfeld', fr: 'Isolement subtil de vos soutiens', es: 'Aislamiento sutil de tus redes de apoyo', pt: 'Isolamento sutil de sua rede de apoio'
      },
      sub: {
        en: 'Friends or family are framed as "bad influences" or untrustworthy',
        ko: '가족·친구를 부정적으로 몰아가며 외부 조언을 듣지 못하게 유도',
        zh: '把你的亲友描绘成“不怀好意”或“不可信”，让你只听Ta的说法',
        ja: '家族や友人を「悪影響」「信用できない人」と評して相談しづらくさせる',
        de: 'Freunde oder Familie werden als schlechter Einfluss oder unehrlich dargestellt',
        fr: 'Amis ou famille sont présentés comme malveillants ou peu fiables',
        es: 'Amistades o familiares se pintan como “malas influencias” o poco fiables',
        pt: 'Amigos ou familiares são rotulados como “má influência” ou não confiáveis'
      }
    },
    {
      id: 'silent', emoji: '🧊',
      name: {
        en: 'Punitive Silent Treatment', ko: '처벌성 침묵·잠수',
        zh: '惩罚性冷暴力与拒绝沟通', ja: '罰としての無視・サイレントトリートメント',
        de: 'Strafendes Schweigen (Silent Treatment)', fr: 'Silence punitif et mur de glace', es: 'Ley del hielo punitiva', pt: 'Tratamento de silêncio punitivo'
      },
      sub: {
        en: 'Cold stonewalling used to force compliance rather than calm cooling-off',
        ko: '감정 정리가 아니라 굴복과 사과를 받아내기 위한 일방적 무시',
        zh: '不是为了冷静情绪，而是用冷漠封锁逼迫你低头顺从',
        ja: 'クールダウンではなく、相手を屈服・謝罪させるための意図的な無視',
        de: 'Eisiges Mauern als Druckmittel zur Unterwerfung statt ruhiger Pause',
        fr: 'Un blocage glacial utilisé pour obtenir la soumission plutôt que le calme',
        es: 'Muro de silencio frío para forzar obediencia en vez de pedir calma',
        pt: 'Muro de silêncio frio usado para forçar submissão em vez de pausa saudável'
      }
    },
    {
      id: 'rewrite', emoji: '📝',
      name: {
        en: 'Rewriting History / Motive Projection', ko: '과거 재해석 및 의도 왜곡',
        zh: '篡改过往事实与恶意动机投射', ja: '過去の書き換え・悪意ある動機の決めつけ',
        de: 'Umdeutung der Vergangenheit & Unterstellungen', fr: 'Réécriture du passé et projection d’intentions', es: 'Reescritura de hechos y proyección de motivos', pt: 'Reescrita dos fatos e projeção de intenções'
      },
      sub: {
        en: 'Your neutral tone or actions are repeatedly assigned malicious motives',
        ko: '평범한 말투나 행동에도 악의적 의도를 씌워 나를 방어적으로 만듦',
        zh: '反复把你中性的语气或正常举动曲解为别有用心，迫使你不停自证',
        ja: '普通の口調や行動にまで悪意を決めつけ、常に弁解させる状態を作る',
        de: 'Deinem neutralen Ton oder Handeln werden ständig böse Absichten unterstellt',
        fr: 'Votre ton neutre ou vos gestes reçoivent sans cesse des intentions malveillantes',
        es: 'A tu tono neutro o actos cotidianos se les asignan malas intenciones',
        pt: 'Seu tom neutro ou ações comuns recebem constantemente intenções maldosas'
      }
    }
  ];

  var TIERS = {
    high: {
      title: {
        en: 'High Reality-Distortion Pattern — Protect Your Grounding',
        ko: '높은 현실 왜곡 패턴 — 즉시 거리 두기와 사실 기록 필요',
        zh: '高强度现实扭曲模式 — 优先拉远距离并留存记录',
        ja: '高い現実歪曲パターン — 距離確保と事実記録を優先',
        de: 'Starkes Verzerrungsmuster — Erdung & Abstand schützen',
        fr: 'Forte distorsion du réel — Protégez votre ancrage',
        es: 'Alto Patrón de Distorsión — Protege Tu Anclaje en la Realidad',
        pt: 'Forte Padrão de Distorção — Proteja Seu Aterramento na Realidade'
      },
      desc: {
        en: 'Multiple overlapping distortion signals are present. Stop trying to win the argument (avoid JADE: Justify, Argue, Defend, Explain) and anchor yourself with brief factual limits and trusted outside perspective.',
        ko: '반복되는 부인·책임 전가·감정 축소가 중첩되어 자기 신뢰를 흔들고 있습니다. 설득이나 해명(JADE)을 멈추고 외부 지지망과 객관적 기록을 확보하세요.',
        zh: '多重现实扭曲信号叠加，正在消耗你的自我信任。请停止试图用道理说服对方（避免陷入JADE：辩解、争论、防御、过度解释），转而依靠简短边界与可靠的外部视角。',
        ja: '複数の操作シグナルが重なり、自己信頼が揺さぶられています。相手を説得・弁解するループ（JADE）を止め、短い境界線と信頼できる第三者の視点を確保してください。',
        de: 'Mehrere überlappende Muster schwächen dein Selbstvertrauen. Höre auf, das Gespräch „gewinnen“ zu wollen (kein JADE: Rechtfertigen, Streiten, Verteidigen, Erklären) und stütze dich auf klare Grenzen sowie Außenperspektive.',
        fr: 'Plusieurs signaux se superposent et fragilisent votre confiance. Cessez d’essayer de convaincre (évitez le piège JADE : Justifier, Argumenter, Défendre, Expliquer) et appuyez-vous sur des faits courts et des appuis extérieurs.',
        es: 'Coinciden varias señales superpuestas que desgastan tu criterio. Deja de intentar ganar el debate (evita JADE: Justificar, Argumentar, Defender, Explicar) y apóyate en hechos breves y red externa.',
        pt: 'Múltiplos sinais se sobrepõem enfraquecendo sua confiança. Pare de tentar vencer a discussão (evite JADE: Justificar, Argumentar, Defender, Explicar) e ancore-se em fatos curtos e apoio externo.'
      },
      script: {
        en: '"I remember what happened clearly, and I am not going to debate my reality. I am stepping away from this conversation now."',
        ko: '"내 기억과 경험은 분명합니다. 이 주제로 더 논쟁하지 않겠습니다. 서로 존중하며 대화할 수 있을 때 다시 이야기하죠."',
        zh: '“我清楚记得发生过什么，我不会就自己的现实感受再做争辩。我先退出这次对话。”',
        ja: '「私自身の記憶と経験ははっきりしています。この件でこれ以上言い争うつもりはありません。いったんこの場から離れます。」',
        de: '„Ich erinnere mich klar daran, was passiert ist, und diskutiere meine Wahrnehmung nicht weiter. Ich beende dieses Gespräch jetzt.“',
        fr: '« Je me souviens clairement de ce qui s’est passé et je ne débattrai pas de ma réalité. Je mets fin à cet échange maintenant. »',
        es: '«Recuerdo con claridad lo ocurrido y no voy a debatir mi realidad. Me retiro de esta conversación ahora.»',
        pt: '“Lembro claramente do que aconteceu e não vou debater a minha realidade. Estou encerrando esta conversa agora.”'
      },
      steps: {
        en: [
          'Keep a brief, private dated log of concrete events—never rely solely on memory after high-stress arguments.',
          'Use Grey-Rock responses: short, neutral, non-defensive sentences without taking emotional bait.',
          'Reality-check with one trusted friend, family member, or licensed counselor outside the dynamic.'
        ],
        ko: [
          '날짜·시간·핵심 사실만 짧게 비공개 메모에 기록해 기억 흔들림을 막으세요.',
          '변명·논쟁·방어·과잉설명(JADE)을 멈추고 한 문장 경계만 반복하세요.',
          '관계 밖의 신뢰하는 친구·가족 또는 전문 상담가에게 객관적 시각을 확인하세요.'
        ],
        zh: [
          '用私密备忘录按日期时间简要记录关键事实，别在高压争执后仅凭记忆复盘。',
          '采用灰岩回应：简短、中性、不防御的陈述句，不咬情感诱饵。',
          '向关系圈外一位可信赖的朋友、家人或专业咨询师核对客观视角。'
        ],
        ja: [
          '日付・時間・客観的事実だけを短い非公開メモに残し、記憶のブレを防ぎます。',
          '言い訳や過剰説明（JADE）をやめ、感情的な挑発に乗らない短いグレイロック文を使います。',
          '当事者以外の信頼できる友人・家族・専門カウンセラーに客観的視点を確かめます。'
        ],
        de: [
          'Führe ein kurzes, privates Logbuch mit Datum und Fakten — verlasse dich nach Stress nicht allein auf dein Gedächtnis.',
          'Nutze Grey-Rock-Antworten: kurz, sachlich, ohne Verteidigung und ohne auf emotionale Köder einzugehen.',
          'Prüfe die Situation mit einer vertrauten Person oder Fachkraft außerhalb dieser Dynamik.'
        ],
        fr: [
          'Tenez un journal privé bref et daté des faits concrets — ne vous fiez pas uniquement à votre mémoire après un conflit.',
          'Utilisez des réponses Grey-Rock : courtes, neutres, sans justification et sans mordre aux provocations.',
          'Validez votre perception auprès d’un proche de confiance ou d’un professionnel extérieur à la relation.'
        ],
        es: ['Lleva un registro breve, privado y fechado con hechos concretos tras discusiones tensas.', 'Usa respuestas Grey-Rock: frases cortas, neutras y sin justificarte ni morder anzuelos.', 'Contrasta hechos con una amistad de confianza o un profesional fuera de la dinámica.'],
        pt: ['Mantenha um registro breve, privado e datado de fatos concretos — não confie só na memória após brigas.', 'Use respostas Grey-Rock: curtas, neutras, sem justificativas e sem cair em provocações.', 'Confirme sua percepção com um amigo de confiança ou profissional fora da relação.']
      }
    },
    moderate: {
      title: {
        en: 'Notable Distortion Signals — Clarify & Hold Boundaries',
        ko: '주의가 필요한 왜곡·방어 패턴 감지',
        zh: '检测到明显扭曲或防御模式 — 明确记录并守住边界',
        ja: '注意すべき歪曲・防衛パターン — 書面化と境界線の維持を',
        de: 'Deutliche Verzerrungssignale — Klären & Grenzen halten',
        fr: 'Signaux notables de distorsion — Clarifiez et tenez vos limites',
        es: 'Señales Notables de Distorsión — Aclara y Sostén Límites',
        pt: 'Sinais Notáveis de Distorção — Esclareça e Sustente Limites'
      },
      desc: {
        en: 'Recurring deflection or invalidation patterns are draining clarity. Put key agreements in writing and state clear boundaries before circular arguments escalate.',
        ko: '단순한 오해를 넘어 대화의 초점이 반복적으로 흐려지거나 책임이 뒤집히는 경향이 보입니다. 중요한 약속은 글로 남기고 감정이 격해질 때 대화를 잠시 중단하세요.',
        zh: '频繁的话题转移与否定正在消耗你的清醒感。把重要约定落实成文字，并在鬼打墙争论升级前及时叫停。',
        ja: '単なる誤解を超え、論点ずらしや責任転嫁が繰り返されています。重要な約束は文字で残し、議論が堂々巡りになる前に一拍置いてください。',
        de: 'Wiederkehrendes Ablenken oder Entwerten kostet dich Klarheit. Halte wichtige Absprachen schriftlich fest und setze klare Grenzen, bevor Endlosdebatten eskalieren.',
        fr: 'Les déviations et invalidations répétées épuisent votre lucidité. Mettez les accords clés par écrit et posez des limites avant que les disputes circulaires n’escaladent.',
        es: 'Los desvíos repetidos e invalidaciones consumen tu claridad. Confirma acuerdos clave por escrito y marca límites antes de entrar en debates circulares.',
        pt: 'Desvios e invalidações repetidas consomem sua clareza. Confirme combinados por escrito e firme limites antes que discussões circulares escalem.'
      },
      script: {
        en: '"We are getting pulled away from the original issue. I am comfortable sticking to the facts we agreed on, and we can pause if things get heated."',
        ko: '"지금은 주제가 원래 문제에서 벗어나고 있어요. 원래 합의했던 내용만 차분하게 확인하고 싶습니다."',
        zh: '“话题正在偏离原本的问题。我希望只核对我们约定的事实，如果情绪太激动可以先暂停。”',
        ja: '「話が本来のテーマから逸れています。合意していた事実だけを落ち着いて確認したいです。熱くなるなら一度区切りましょう。」',
        de: '„Wir entfernen uns vom eigentlichen Thema. Ich möchte bei den vereinbarten Fakten bleiben — wenn es hitzig wird, machen wir eine Pause.“',
        fr: '« Nous nous éloignons du sujet initial. Je souhaite m’en tenir aux faits convenus, et nous pouvons faire une pause si le ton monte. »',
        es: '«Nos estamos desviando del punto inicial. Prefiero atenerme a los hechos acordados y pausar si sube el tono.»',
        pt: '“Estamos fugindo do assunto inicial. Prefiro me ater aos fatos combinados e pausar se o tom subir.”'
      },
      steps: {
        en: [
          'Confirm key plans or expectations in writing so there is less room for revisionist memory.',
          'Redirect topic-switching calmly: "Let us stay on today’s topic first."',
          'Notice whether accountability improves when you hold a calm, consistent limit.'
        ],
        ko: [
          '중요한 일정·합의는 문자나 이메일로 짧게 확인해 모호함을 줄이세요.',
          '상대가 인신공격이나 과거 이야기로 돌리면 "지금 주제만 이야기하자"고 선을 그으세요.',
          '대화 후 내 몸의 긴장감과 혼란 정도를 1분간 체크해 패턴을 관찰하세요.'
        ],
        zh: [
          '用简短文字或邮件确认重要日程与共识，压缩事后翻案的空间。',
          '当对方转移话题或旧事重提时温和拉回：“我们先谈今天这件事。”',
          '每次沟通后花1分钟觉察身体的紧绷与困惑度，观察对方在边界前是否愿意担责。'
        ],
        ja: [
          '大切な予定や合意はメッセージやメールで短く残し、記憶の曖昧さを減らします。',
          '話が逸れたり個人攻撃に向かったら「まず今日の件だけに絞ろう」と戻します。',
          '境界線を保ったときに相手の誠実さが変わるか、数週間にわたり静かに観察します。'
        ],
        de: [
          'Bestätige wichtige Zusagen kurz schriftlich, um späterem Umschreiben wenig Raum zu geben.',
          'Lenke Themenwechsel ruhig zurück: „Lass uns erst beim heutigen Punkt bleiben.“',
          'Beobachte, ob Verlässlichkeit entsteht, sobald du konsequent ruhige Grenzen hältst.'
        ],
        fr: [
          'Confirmez les accords importants brièvement par écrit pour réduire le flou ultérieur.',
          'Recadrez calmement les changements de sujet : « Restons d’abord sur le point d’aujourd’hui. »',
          'Observez si la responsabilité s’améliore lorsque vous maintenez des limites calmes et constantes.'
        ],
        es: ['Confirma planes o expectativas importantes por escrito para reducir versiones cambiantes.', 'Redirige con calma los cambios de tema: «Quedémonos primero en el tema de hoy.»', 'Observa si mejora la responsabilidad cuando sostienes un límite sereno y constante.'],
        pt: ['Confirme planos ou combinados importantes brevemente por escrito para evitar distorções.', 'Redirecione desvios com calma: “Vamos ficar primeiro no assunto de hoje.”', 'Observe se a responsabilidade melhora quando você mantém um limite firme e tranquilo.']
      }
    },
    low: {
      title: {
        en: 'Low Distortion Signal Density — Stay Grounded',
        ko: '낮은 조작 신호 밀도 — 건강한 소통 점검 유지',
        zh: '现实扭曲信号密度较低 — 保持清晰稳健的沟通',
        ja: '歪曲シグナル密度は低め — 健全な対話基準を保つ',
        de: 'Geringe Verzerrungsdichte — Geerdet bleiben',
        fr: 'Faible densité de distorsion — Restez ancré',
        es: 'Baja Densidad de Distorsión — Mantén Tu Criterio Firme',
        pt: 'Baixa Densidade de Distorção — Mantenha-se Aterrado'
      },
      desc: {
        en: 'Few classic manipulation patterns are flagged right now, though your discomfort still deserves respect. Watch how the other person responds to calm, direct requests over time.',
        ko: '현재 선택된 패턴은 적지만, 불편함이 느껴졌다면 그 감각 자체를 존중하세요. 명확한 경계 표현과 상호 책임감을 기준으로 관계를 지켜보면 됩니다.',
        zh: '当前勾选的典型操控信号较少，但你的不适感依然值得被尊重。请观察对方在长期互动中如何回应你坦诚直接的请求。',
        ja: '典型的な操作パターンは少ない段階ですが、感じた違和感自体は大切にしてください。率直で落ち着いた要望への相手の反応を見守りましょう。',
        de: 'Aktuell zeigen sich wenige klassische Manipulationsmuster — dein Unbehagen verdient dennoch Respekt. Beobachte, wie ruhige, direkte Bitten aufgenommen werden.',
        fr: 'Peu de schémas classiques apparaissent ici, mais votre malaise mérite d’être écouté. Observez comment l’autre réagit à vos demandes directes dans la durée.',
        es: 'Pocas señales clásicas se activan ahora, pero tu incomodidad igual merece respeto. Observa cómo responde la otra persona ante pedidos directos y tranquilos.',
        pt: 'Poucos sinais clássicos aparecem agora, mas seu incômodo ainda merece respeito. Observe como a outra pessoa reage a pedidos diretos e calmos.'
      },
      script: {
        en: '"Here is how I experienced that moment. Going forward, I would like us to agree clearly on how we handle this."',
        ko: '"내 입장은 이렇습니다. 서로 오해가 없도록 앞으로는 이렇게 맞춰가면 좋겠어요."',
        zh: '“这是我当时的真实感受。为了避免以后误会，我希望我们能把处理方式约定清楚。”',
        ja: '「私はその場面をこう感じました。今後すれ違いが起きないよう、扱い方をはっきり決めておきたいです。」',
        de: '„So habe ich diesen Moment erlebt. Für die Zukunft möchte ich, dass wir uns klar darauf einigen, wie wir damit umgehen.“',
        fr: '« Voici comment j’ai vécu ce moment. Pour la suite, j’aimerais que nous convenions clairement de la façon de gérer cela. »',
        es: '«Así viví yo ese momento. En adelante, me gustaría acordar con claridad cómo lo manejamos.»',
        pt: '“Foi assim que vivi aquele momento. Daqui para frente, quero combinar claramente como lidar com isso.”'
      },
      steps: {
        en: [
          'State your observation and request directly without apologizing for having a preference.',
          'Observe consistency: healthy partners respect clear boundaries without punishing you.',
          'Revisit this log if similar confusion repeats across multiple weeks.'
        ],
        ko: [
          '불편했던 지점을 추측 대신 구체적인 사실과 부탁으로 전달해 보세요.',
          '상대가 사과하고 행동을 실제로 바꾸는지(말과 행동의 일치) 관찰하세요.',
          '내 감정을 스스로 축소하지 말고 균형 잡힌 기준을 유지하세요.'
        ],
        zh: [
          '直接陈述观察与诉求，不必为自己有明确偏好而道歉。',
          '观察言行一致性：健康的关系会尊重清晰边界而不会事后惩罚你。',
          '若类似困惑连续数周反复出现，可再次回到此处做记录对比。'
        ],
        ja: [
          '推測ではなく具体的な事実と要望として、遠慮せずに率直に伝えます。',
          '言葉だけでなく実際の行動が一貫して変わるかを静かに観察します。',
          '同じ違和感が数週間にわたり繰り返される場合は、再度このログを見直しましょう。'
        ],
        de: [
          'Benenne Beobachtung und Wunsch direkt, ohne dich für ein eigenes Bedürfnis zu entschuldigen.',
          'Achte auf Stimmigkeit zwischen Worten und Taten über die Zeit.',
          'Kehre zu diesem Log zurück, falls sich ähnliche Verwirrung über Wochen wiederholt.'
        ],
        fr: [
          'Formulez votre observation et votre demande directement, sans vous excuser d’avoir des besoins.',
          'Observez la cohérence dans le temps : une relation saine respecte des limites claires sans représailles.',
          'Revenez à ce journal si une confusion similaire se répète sur plusieurs semaines.'
        ],
        es: ['Expresa lo observado y tu pedido de forma directa sin disculparte por tener necesidades.', 'Observa coherencia: los vínculos sanos respetan límites claros sin castigos.', 'Vuelve a este registro si se repite la misma confusión durante varias semanas.'],
        pt: ['Expresse o que observou e seu pedido diretamente sem pedir desculpas por ter limites.', 'Observe consistência: vínculos saudáveis respeitam limites claros sem retaliações.', 'Volte a este registro se uma confusão semelhante se repetir por várias semanas.']
      }
    }
  };

  var STORAGE_KEY = 'dopabrain_gaslighting_check_v1';
  var state = { lang: 'en', selected: ['denial', 'darvo'], fact: '' };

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

  function sendSafeEvent(name, tier, count) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, {
        tool_slug: 'gaslighting-reality-check',
        pattern_tier: tier,
        signal_bucket: count >= 5 ? 'high' : count >= 2 ? 'moderate' : 'low',
        locale: state.lang
      });
    }
  }

  function buildGrid() {
    var grid = document.getElementById('signalGrid');
    if (!grid) return;
    grid.textContent = '';
    SIGNALS.forEach(function (sig) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toggle-card' + (state.selected.indexOf(sig.id) !== -1 ? ' is-selected' : '');
      btn.setAttribute('data-signal', sig.id);
      btn.setAttribute('aria-pressed', state.selected.indexOf(sig.id) !== -1 ? 'true' : 'false');

      var em = document.createElement('span');
      em.className = 'card-emoji';
      em.textContent = sig.emoji;
      var strong = document.createElement('strong');
      strong.textContent = pickLang(sig.name);
      var sub = document.createElement('span');
      sub.className = 'card-sub';
      sub.textContent = pickLang(sig.sub);

      btn.appendChild(em);
      btn.appendChild(strong);
      btn.appendChild(sub);
      btn.addEventListener('click', function () {
        var idx = state.selected.indexOf(sig.id);
        if (idx === -1) state.selected.push(sig.id);
        else state.selected.splice(idx, 1);
        btn.classList.toggle('is-selected', idx === -1);
        btn.setAttribute('aria-pressed', idx === -1 ? 'true' : 'false');
        saveLocal();
      });
      grid.appendChild(btn);
    });
  }

  function computeResult() {
    var count = state.selected.length;
    var tier = count >= 5 ? 'high' : count >= 2 ? 'moderate' : 'low';
    var data = TIERS[tier];
    return {
      tier: tier,
      count: count,
      title: pickLang(data.title),
      desc: pickLang(data.desc),
      script: pickLang(data.script),
      steps: pickLang(data.steps)
    };
  }

  function renderResult(emitEvent) {
    var input = document.getElementById('factInput');
    state.fact = input ? input.value.trim() : '';
    var res = computeResult();

    document.getElementById('verdictTitle').textContent = res.title;
    document.getElementById('verdictDesc').textContent = res.desc;
    document.getElementById('signalCountOut').textContent = res.count + ' / 8';
    document.getElementById('signalBar').style.width = Math.round((res.count / 8) * 100) + '%';
    document.getElementById('greyRockOut').textContent = res.script;

    var factBox = document.getElementById('factAnchorBox');
    var factOut = document.getElementById('factAnchorOut');
    if (state.fact) {
      factOut.textContent = state.fact;
      factBox.hidden = false;
    } else {
      factOut.textContent = '';
      factBox.hidden = true;
    }

    var list = document.getElementById('actionList');
    list.textContent = '';
    res.steps.forEach(function (step) {
      var li = document.createElement('li');
      li.textContent = step;
      list.appendChild(li);
    });

    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emitEvent) sendSafeEvent('gaslighting_check_complete', res.tier, res.count);
  }

  function saveLocal() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ selected: state.selected, fact: state.fact }));
    } catch (_) {}
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed.selected)) state.selected = parsed.selected;
      if (typeof parsed.fact === 'string') state.fact = parsed.fact;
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
    var factInput = document.getElementById('factInput');
    if (factInput && state.fact) factInput.value = state.fact;

    document.getElementById('analyzeBtn').addEventListener('click', function () {
      renderResult(true);
    });
    document.getElementById('resetBtn').addEventListener('click', function () {
      state.selected = [];
      state.fact = '';
      if (factInput) factInput.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true;
      buildGrid();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var text = document.getElementById('greyRockOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = 'https://dopabrain.com/portal/tools/gaslighting-reality-check.html' + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = computeResult();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: 'gaslighting-reality-check',
        filename: 'dopabrain-reality-clarity-card.png',
        badge: t('cardBadge'),
        headline: res.title,
        subtitle: res.count + ' / 8 ' + t('cardSubSuffix'),
        metrics: [
          { label: t('cardPatLabel'), value: res.count + '/8' },
          { label: t('cardModeLabel'), value: 'Grey-Rock' }
        ],
        quote: res.script,
        accent: '#ec4899',
        accent2: '#8b5cf6'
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
