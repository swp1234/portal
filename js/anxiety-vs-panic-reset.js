/* Anxiety vs. Panic Attack Somatic Differential & 90s Wave Calm Card
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
    en: {
      title: 'Anxiety vs. Panic Attack Somatic Differential & Calm Card | DopaBrain',
      metaDesc: 'Free 12-language Anxiety vs. Panic Attack Differential & 90-Second Calm Card. Distinguish gradual anticipatory anxiety from acute panic spikes.',
      skip: 'Skip to Anxiety vs. Panic Check', back: '← Mental Wellness Lab', langLabel: 'Language:',
      kicker: 'SOMATIC DIFFERENTIAL & WAVE RESET', heroTitle: 'Anxiety vs. Panic Attack Somatic Differential',
      heroLead: 'Not sure whether you are riding slow-build anticipatory anxiety or a sudden adrenaline panic surge? Check 6 physical & timing markers locally to match the right calming response + 90-second wave timer.',
      chip1: '6 Somatic Markers', chip2: '90s Adrenaline Timer', chip3: '100% Private (Local)',
      step1Badge: 'STEP 1 • CHECK WHAT YOUR BODY IS DOING RIGHT NOW',
      step1Title: 'Which onset and body signals match this moment?',
      step1Sub: 'Tap every marker that fits—educational self-orientation only.',
      checkBtn: 'Match State & Open Calm Protocol', resetBtn: 'Reset',
      resultBadge: 'STEP 2 • YOUR MATCHED SOMATIC CALM CARD',
      waveTitle: '90-Second Adrenaline Wave Timer',
      waveSub: 'Drop your shoulders, lengthen each exhale, and let the chemical wave crest and recede.',
      waveStart: 'Ride 90s Wave', wavePause: 'Pause Wave',
      stepsTitle: '3 Immediate State-Matched Steps', cueTitle: 'Calm Reality Reminder',
      storyBtn: 'Save 1080×1920 Calm Card (PNG)', copyBtn: 'Copy Calm Steps', shareBtn: 'Share Tool',
      bridge543Title: '5-4-3-2-1 Sensory Grounding', bridge543Desc: 'Anchor acute physical panic into the physical room right now.',
      bridgeVagalTitle: 'Vagal 60s Sigh Reset', bridgeVagalDesc: 'Follow a guided double-inhale physiological sigh pacer.',
      bridgeOverTitle: 'Overthinking Loop Breaker', bridgeOverDesc: 'Break slow-burn anticipatory worry with the CBT Worry Tree.',
      faqTitle: 'Frequently Asked Questions', refTitle: 'Clinical & CBT References',
      discTitle: 'Medical Safety Disclaimer:',
      discText: 'This tool is an educational self-calming reference, not medical diagnosis. If you experience new, severe chest pain, fainting, or difficulty breathing, seek immediate medical evaluation.',
      privacy: 'Privacy Policy', terms: 'Terms',
      stickyTitle: 'Need immediate 5-4-3-2-1 sensory anchoring?',
      stickySub: 'Open our interactive panic grounding & breathwork coach',
      stickyBtn: 'Ground Now →',
      copied: 'Calm protocol steps copied!', shared: 'Tool link copied!', savedCard: '1080×1920 Calm Card saved!',
      cardBadge: 'SOMATIC CALM · 90S WAVE', cardSub: 'Ride the Wave · Lengthen Your Exhale', cardResetLabel: 'Reset', cardResetVal: '90 Sec', cardFocusLabel: 'Focus', cardFocusVal: 'Exhale'
    },
    ko: {
      title: '불안 발작 vs 공황 발작 신체 감별 & 90초 진정 카드 | DopaBrain',
      metaDesc: '서서히 쌓이는 예기 불안인지, 갑작스러운 아드레날린 공황 파도인지 6가지 신체·시간 신호로 구분하고 90초 진정 타이머와 맞춤 대처법을 따라해 보세요.',
      skip: '불안·공황 감별로 이동', back: '← 멘탈 웰니스 랩', langLabel: '언어:',
      kicker: '신체 감별 & 90초 파도 진정 랩', heroTitle: '불안 vs 공황 발작 신체 감별',
      heroLead: '지금 올라오는 감각이 서서히 쌓인 걱정·불안인지, 갑작스러운 아드레날린 공황 파도인지 헷갈리나요? 6가지 신호를 로컬에서 체크하고 지금 상태에 맞는 90초 진정 가이드를 바로 확인하세요.',
      chip1: '6가지 신체·발현 신호', chip2: '90초 파도 타이머', chip3: '100% 로컬 비공개',
      step1Badge: '1단계 • 지금 몸의 발현 방식과 감각 선택',
      step1Title: '지금 순간과 가장 비슷한 신호를 모두 선택하세요',
      step1Sub: '교육용 자기 이해 도구이며 의학적 진단이 아닙니다.',
      checkBtn: '상태 구분 & 맞춤 진정 카드 열기', resetBtn: '초기화',
      resultBadge: '2단계 • 나의 상태 맞춤 진정 프로토콜',
      waveTitle: '90초 아드레날린 파도 넘기기 타이머',
      waveSub: '억지로 싸우지 말고 어깨 힘을 뺀 채 날숨을 길게 내쉬며 파도가 정점을 지나가게 두세요.',
      waveStart: '90초 파도 시작', wavePause: '일시 정지',
      stepsTitle: '지금 바로 실행하는 3단계 진정 행동', cueTitle: '차분한 현실 안심 문장',
      storyBtn: '1080×1920 진정 카드 저장 (PNG)', copyBtn: '대처법 복사', shareBtn: '도구 공유',
      bridge543Title: '5-4-3-2-1 감각 그라운딩', bridge543Desc: '급성 신체 공황 감각을 지금 이 방의 오감으로 단단히 고정합니다.',
      bridgeVagalTitle: '미주신경 60초 한숨 리셋', bridgeVagalDesc: '두 번 들이마시고 길게 내쉬는 생리적 한숨 페이서를 따라하세요.',
      bridgeOverTitle: '과잉사고·반추 차단기', bridgeOverDesc: '꼬리에 꼬리를 무는 예기 불안을 CBT 걱정 트리로 정리합니다.',
      faqTitle: '자주 묻는 질문', refTitle: '임상 및 CBT 참고문헌',
      discTitle: '의료 안전 안내:',
      discText: '본 도구는 교육용 자기진정 참고 도구이며 의학적 진단이 아닙니다. 처음 겪는 심한 흉통·실신·호흡곤란 시 즉시 전문 의료 진료를 받으세요.',
      privacy: '개인정보처리방침', terms: '이용약관',
      stickyTitle: '지금 당장 5-4-3-2-1 감각 고정이 필요하신가요?',
      stickySub: '인터랙티브 감각 그라운딩과 호흡 코치를 바로 열어보세요',
      stickyBtn: '그라운딩 열기 →',
      copied: '진정 프로토콜을 복사했습니다!', shared: '도구 링크를 복사했습니다!', savedCard: '1080×1920 진정 카드를 저장했습니다!',
      cardBadge: '신체 진정 · 90초 파도', cardSub: '파도를 넘기며 날숨을 길게', cardResetLabel: '시간', cardResetVal: '90초', cardFocusLabel: '초점', cardFocusVal: '긴 날숨'
    },
    zh: {
      title: '焦虑发作与惊恐发作躯体鉴别与90秒平复卡 | DopaBrain',
      metaDesc: '免费12语言焦虑vs惊恐发作躯体鉴别与90秒平复卡。区分缓慢积聚的预期性焦虑与急性惊恐肾上腺素波峰，立即匹配平复步骤。',
      skip: '跳至焦虑与惊恐鉴别', back: '← 心理健康实验室', langLabel: '语言：',
      kicker: '躯体鉴别与90秒浪潮平复', heroTitle: '焦虑 vs 惊恐发作鉴别',
      heroLead: '不确定此刻是缓慢积聚的预期性焦虑，还是突发肾上腺素惊恐波峰？在本地勾选6项身体与发作节奏特征，匹配专属平复步骤与90秒计时器。',
      chip1: '6项躯体特征', chip2: '90秒肾上腺素计时', chip3: '100% 本地私密',
      step1Badge: '第 1 步 • 核对身体此刻正在发生什么',
      step1Title: '哪些起病节奏和身体信号符合这一刻？',
      step1Sub: '点选所有符合的信号——仅供教育性自我定向，不作医疗诊断。',
      checkBtn: '匹配状态并开启平复方案', resetBtn: '重置',
      resultBadge: '第 2 步 • 你的匹配躯体平复卡',
      waveTitle: '90秒肾上腺素浪潮计时器',
      waveSub: '放松双肩、拉长每次呼气，让化学浪潮自然到达顶点并回落。',
      waveStart: '开启90秒平复', wavePause: '暂停计时',
      stepsTitle: '立即见效的3个状态匹配步骤', cueTitle: '冷静现实锚定语',
      storyBtn: '保存 1080×1920 卡片 (PNG)', copyBtn: '复制平复步骤', shareBtn: '分享工具',
      bridge543Title: '5-4-3-2-1 感官着陆练习', bridge543Desc: '立即把急性惊恐感锚定回眼前的房间。',
      bridgeVagalTitle: '迷走神经60秒叹息重置', bridgeVagalDesc: '跟随双吸气生理叹息节拍器平复心率。',
      bridgeOverTitle: '过度思考反刍中断器', bridgeOverDesc: '用 CBT 担忧树拆解缓慢积聚的预期担忧。',
      faqTitle: '常见问题解答', refTitle: '临床与 CBT 参考文献',
      discTitle: '医疗安全提示：',
      discText: '本工具为教育性自我安抚参考，不构成医疗诊断。若出现新发的剧烈胸痛、晕厥或呼吸困难，请立即就医评估。',
      privacy: '隐私政策', terms: '使用条款',
      stickyTitle: '需要立刻进行 5-4-3-2-1 感官着陆吗？',
      stickySub: '打开我们的交互式惊恐着陆与呼吸引导工具',
      stickyBtn: '感官着陆 →',
      copied: '已复制平复步骤！', shared: '已复制工具链接！', savedCard: '已保存 1080×1920 平复卡片！',
      cardBadge: '躯体平复 · 90秒浪潮', cardSub: '顺应浪潮 · 拉长呼气', cardResetLabel: '计时', cardResetVal: '90秒', cardFocusLabel: '重点', cardFocusVal: '长呼气'
    },
    ja: {
      title: '不安発作 vs パニック発作 鑑別＆90秒鎮静カード | DopaBrain',
      metaDesc: '徐々に高まる予期不安か、急激なアドレナリンのパニックの波かを6つの身体サインから見分け、90秒タイマーと対処法へつなぐ12言語ツール。',
      skip: '不安・パニック鑑別へ', back: '← ウェルネスラボ', langLabel: '言語：',
      kicker: '身体鑑別＆90秒ウェーブ鎮静', heroTitle: '不安 vs パニック発作 鑑別',
      heroLead: '今の感覚がじわじわ積もった予期不安か、急激なアドレナリンの波か迷っていますか？6つの身体と発症サインをローカルで確認し、90秒タイマーで波をやり過ごしましょう。',
      chip1: '6つの身体サイン', chip2: '90秒ウェーブタイマー', chip3: '100% ローカル非公開',
      step1Badge: 'ステップ 1 • いま身体に起きているサインを確認',
      step1Title: '今の瞬間と一致するタイミングや身体サインは？',
      step1Sub: '当てはまるものをすべてタップしてください（教育用セルフケアツールです）。',
      checkBtn: '状態を確認して鎮静ガイドを開く', resetBtn: 'リセット',
      resultBadge: 'ステップ 2 • 状態に合うソマティック鎮静カード',
      waveTitle: '90秒アドレナリンの波タイマー',
      waveSub: '肩を落とし、吐く息を長く伸ばして、体内の波が頂点を越えて引いていくのを待ちます。',
      waveStart: '90秒ウェーブ開始', wavePause: '一時停止',
      stepsTitle: '今すぐできる状態別3ステップ', cueTitle: '落ち着きを取り戻す一言',
      storyBtn: '1080×1920 カード保存 (PNG)', copyBtn: '対処法をコピー', shareBtn: 'ツールを共有',
      bridge543Title: '5-4-3-2-1 感覚グラウンディング', bridge543Desc: '急性のパニック感覚を今いる部屋の五感につなぎ止めます。',
      bridgeVagalTitle: '迷走神経60秒ため息リセット', bridgeVagalDesc: '2回吸って長く吐く生理的ため息ガイドを行います。',
      bridgeOverTitle: '考えすぎループ・ブレーカー', bridgeOverDesc: '予期不安の思考ループをCBTの心配ツリーで整理します。',
      faqTitle: 'よくある質問', refTitle: '臨床・CBT参考文献',
      discTitle: '医療安全に関する注意：',
      discText: '本ツールは自己鎮静のための教育ガイドであり、医療診断ではありません。初めての激しい胸痛・失神・呼吸困難がある場合は速やかに医療機関を受診してください。',
      privacy: 'プライバシーポリシー', terms: '利用規約',
      stickyTitle: '今すぐ5-4-3-2-1感覚アンカーが必要ですか？',
      stickySub: 'パニック用グラウンディング＆呼吸ガイドを開く',
      stickyBtn: 'グラウンディング →',
      copied: '鎮静ステップをコピーしました！', shared: 'ツールリンクをコピーしました！', savedCard: '1080×1920 鎮静カードを保存しました！',
      cardBadge: 'ソマティック鎮静 · 90秒の波', cardSub: '波をやり過ごし、呼気を伸ばす', cardResetLabel: '時間', cardResetVal: '90秒', cardFocusLabel: '焦点', cardFocusVal: '長い呼気'
    },
    de: {
      title: 'Angst vs. Panikattacke Differential & 90s-Ruhekarte | DopaBrain',
      metaDesc: 'Kostenloser 12-Sprachen-Check: Unterscheide langsame Erwartungsangst von akuten Panikwellen anhand von 6 Körpersignalen und nutze den 90s-Adrenalin-Timer.',
      skip: 'Zum Angst-vs-Panik-Check', back: '← Wellness-Lab', langLabel: 'Sprache:',
      kicker: 'SOMATISCHES DIFFERENTIAL & WELLEN-RESET', heroTitle: 'Angst vs. Panikattacke Check',
      heroLead: 'Unsicher, ob du eine langsam aufgebaute Angstspannung oder eine plötzliche Adrenalin-Panikwelle erlebst? Prüfe 6 Körper- und Verlaufsmarker lokal und starte den 90s-Wellen-Timer.',
      chip1: '6 Körpermarker', chip2: '90s Adrenalin-Timer', chip3: '100% Privat (Lokal)',
      step1Badge: 'SCHRITT 1 • PRÜFE, WAS DEIN KÖRPER GERADE TUT',
      step1Title: 'Welche Beginn- und Körpersignale passen zu diesem Moment?',
      step1Sub: 'Tippe alle passenden Marker an — reine Selbstorientierung, keine Diagnose.',
      checkBtn: 'Zustand prüfen & Ruheplan öffnen', resetBtn: 'Zurücksetzen',
      resultBadge: 'SCHRITT 2 • DEINE PASSENDE SOMATISCHE RUHEKARTE',
      waveTitle: '90-Sekunden-Adrenalinwellen-Timer',
      waveSub: 'Senke die Schultern, verlängere jede Ausatmung und lass die Welle abebben.',
      waveStart: '90s Welle starten', wavePause: 'Pause',
      stepsTitle: '3 sofortige zustandspassende Schritte', cueTitle: 'Ruhige Realitätserinnerung',
      storyBtn: '1080×1920 Karte speichern (PNG)', copyBtn: 'Schritte kopieren', shareBtn: 'Tool teilen',
      bridge543Title: '5-4-3-2-1 Sinnes-Grounding', bridge543Desc: 'Ankere akute körperliche Panik sofort im realen Raum.',
      bridgeVagalTitle: 'Vagus 60s Seufzer-Reset', bridgeVagalDesc: 'Folge dem geführten doppelten Einatmen und langen Ausatmen.',
      bridgeOverTitle: 'Grübel-Stopp-Brecher', bridgeOverDesc: 'Unterbrich langsame Erwartungssorgen mit dem KVT-Sorgenbaum.',
      faqTitle: 'Häufig gestellte Fragen', refTitle: 'Klinische & KVT-Quellen',
      discTitle: 'Medizinischer Sicherheitshinweis:',
      discText: 'Dieses Werkzeug dient der pädagogischen Selbstberuhigung und ist keine medizinische Diagnose. Bei neuen starken Brustschmerzen, Ohnmacht oder Atemnot suche bitte sofort ärztliche Hilfe.',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen',
      stickyTitle: 'Sofortigen 5-4-3-2-1 Sinnesanker nötig?',
      stickySub: 'Öffne unseren interaktiven Panik-Grounding- & Atemcoach',
      stickyBtn: 'Grounding →',
      copied: 'Ruheschritte kopiert!', shared: 'Tool-Link kopiert!', savedCard: '1080×1920 Ruhekarte gespeichert!',
      cardBadge: 'SOMATISCHE RUHE · 90S WELLE', cardSub: 'Welle reiten · Ausatmung dehnen', cardResetLabel: 'Reset', cardResetVal: '90 Sek', cardFocusLabel: 'Fokus', cardFocusVal: 'Ausatmen'
    },
    fr: {
      title: 'Anxiété vs. Crise de Panique : Différentiel 90s | DopaBrain',
      metaDesc: 'Différentiel somatique gratuit en 12 langues. Distinguez l’anxiété anticipatoire progressive d’un pic de panique aigu et traversez la vague avec le minuteur 90s.',
      skip: 'Aller au bilan anxiété vs panique', back: '← Laboratoire', langLabel: 'Langue :',
      kicker: 'DIFFÉRENTIEL SOMATIQUE & VAGUE 90S', heroTitle: 'Anxiété vs. Crise de Panique',
      heroLead: 'Vous ne savez pas s’il s’agit d’une anxiété qui monte lentement ou d’un pic soudain d’adrénaline ? Vérifiez 6 marqueurs corporels en local et lancez le protocole de calme de 90 secondes.',
      chip1: '6 Marqueurs Somatiques', chip2: 'Minuteur Adrénaline 90s', chip3: '100% Privé (Local)',
      step1Badge: 'ÉTAPE 1 • OBSERVER CE QUE FAIT VOTRE CORPS',
      step1Title: 'Quels signaux de déclenchement et corporels correspondent ?',
      step1Sub: 'Sélectionnez tout marqueur pertinent — repère éducatif uniquement.',
      checkBtn: 'Ouvrir mon protocole calme', resetBtn: 'Réinitialiser',
      resultBadge: 'ÉTAPE 2 • VOTRE CARTE DE CALME SOMATIQUE',
      waveTitle: 'Minuteur Vague d’Adrénaline (90 Secondes)',
      waveSub: 'Relâchez les épaules, allongez chaque expiration et laissez le pic redescendre naturellement.',
      waveStart: 'Lancer 90s', wavePause: 'Pause',
      stepsTitle: '3 Gestes Immédiats Adaptés à Votre État', cueTitle: 'Rappel de Réalité Apaisant',
      storyBtn: 'Enregistrer carte 1080×1920 (PNG)', copyBtn: 'Copier les étapes', shareBtn: 'Partager',
      bridge543Title: 'Ancrage Sensoriel 5-4-3-2-1', bridge543Desc: 'Ancrez immédiatement la panique physique dans la pièce présente.',
      bridgeVagalTitle: 'Reset Soupir Vagal 60s', bridgeVagalDesc: 'Suivez le guide respiratoire à double inspiration et longue expiration.',
      bridgeOverTitle: 'Coupe-Circuit Ruminations', bridgeOverDesc: 'Démêlez l’anxiété anticipatoire grâce à l’arbre des inquiétudes TCC.',
      faqTitle: 'Questions Fréquentes', refTitle: 'Références Cliniques & TCC',
      discTitle: 'Avertissement Médical :',
      discText: 'Cet outil est un repère éducatif d’auto-apaisement et ne constitue pas un diagnostic médical. En cas de douleur thoracique intense nouvelle, malaise ou gêne respiratoire, consultez un médecin en urgence.',
      privacy: 'Confidentialité', terms: 'Conditions',
      stickyTitle: 'Besoin d’un ancrage sensoriel 5-4-3-2-1 immédiat ?',
      stickySub: 'Ouvrez notre coach interactif d’ancrage et de respiration',
      stickyBtn: 'Ancrage →',
      copied: 'Étapes d’apaisement copiées !', shared: 'Lien copié !', savedCard: 'Carte calme 1080×1920 enregistrée !',
      cardBadge: 'CALME SOMATIQUE · VAGUE 90S', cardSub: 'Traverser la vague · Allonger l’expiration', cardResetLabel: 'Reset', cardResetVal: '90 Sec', cardFocusLabel: 'Focus', cardFocusVal: 'Expiration'
    },
    es: { title: 'Diferencial Ansiedad vs. Ataque de Pánico (90s) | DopaBrain', heroTitle: 'Ansiedad vs. Ataque de Pánico', checkBtn: 'Ver protocolo de calma', resetBtn: 'Reiniciar', waveStart: 'Iniciar ola 90s', wavePause: 'Pausar', storyBtn: 'Guardar tarjeta 1080×1920 (PNG)', copyBtn: 'Copiar', shareBtn: 'Compartir', back: '← Laboratorio', stickyBtn: 'Anclaje →' },
    pt: { title: 'Diferencial Ansiedade vs. Crise de Pânico (90s) | DopaBrain', heroTitle: 'Ansiedade vs. Crise de Pânico', checkBtn: 'Abrir protocolo de calma', resetBtn: 'Redefinir', waveStart: 'Iniciar onda 90s', wavePause: 'Pausar', storyBtn: 'Salvar cartão 1080×1920 (PNG)', copyBtn: 'Copiar', shareBtn: 'Compartilhar', back: '← Laboratório', stickyBtn: 'Aterramento →' },
    ru: { title: 'Тревога или паническая атака: дифференциал 90с | DopaBrain', heroTitle: 'Тревога vs. Паническая атака', checkBtn: 'Открыть план успокоения', resetBtn: 'Сбросить', waveStart: 'Старт 90с', wavePause: 'Пауза', storyBtn: 'Сохранить карточку (PNG)', copyBtn: 'Копировать', shareBtn: 'Поделиться', back: '← Лаборатория', stickyBtn: 'Заземление →' },
    hi: { title: 'एंग्ज़ायटी बनाम पैनिक अटैक 90s शांत कार्ड | DopaBrain', heroTitle: 'एंग्ज़ायटी vs पैनिक अटैक जाँच', checkBtn: 'शांत प्रोटोकॉल खोलें', resetBtn: 'रीसेट', waveStart: '90s वेव शुरू करें', wavePause: 'रोकें', storyBtn: '1080×1920 कार्ड सेव करें (PNG)', copyBtn: 'कॉपी करें', shareBtn: 'शेयर करें', back: '← वेलनेस लैब', stickyBtn: 'ग्राउंडिंग →' },
    id: { title: 'Beda Cemas vs. Serangan Panik & Kartu Tenang 90d | DopaBrain', heroTitle: 'Cemas vs. Serangan Panik', checkBtn: 'Buka Protokol Tenang', resetBtn: 'Reset', waveStart: 'Mulai 90 Detik', wavePause: 'Jeda', storyBtn: 'Simpan Kartu 1080×1920 (PNG)', copyBtn: 'Salin', shareBtn: 'Bagikan', back: '← Lab Kesehatan', stickyBtn: 'Grounding →' },
    tr: { title: 'Kaygı ve Panik Atak Ayrımı & 90sn Sakinlik Kartı | DopaBrain', heroTitle: 'Kaygı vs. Panik Atak Ayrımı', checkBtn: 'Sakinleşme Planını Aç', resetBtn: 'Sıfırla', waveStart: '90sn Dalgayı Başlat', wavePause: 'Duraklat', storyBtn: '1080×1920 Kartı Kaydet (PNG)', copyBtn: 'Kopyala', shareBtn: 'Paylaş', back: '← Laboratuvar', stickyBtn: 'Topraklama →' }
  };

  var MARKERS = [
    {
      id: 'sudden', type: 'panic', emoji: '⚡',
      name: { en: 'Sudden 0-to-100 Spike in Minutes', ko: '몇 분 만에 0→100으로 급격히 치솟음', zh: '几分钟内从0骤然飙升到100', ja: '数分で0→100へ急激に跳ね上がる', de: 'Plötzlicher 0-auf-100-Anstieg in Minuten', fr: 'Montée soudaine de 0 à 100 en quelques minutes', es: 'Subida súbita de 0 a 100 en minutos', pt: 'Disparo súbito de 0 a 100 em minutos' },
      sub: { en: 'Hit abruptly, even without an obvious immediate trigger', ko: '뚜렷한 계기 없이도 갑자기 강한 파도가 덮침', zh: '即使没有明显诱因也突然袭来', ja: '明確なきっかけがなくても急に強い波が来る', de: 'Tritt abrupt auf, auch ohne klaren direkten Auslöser', fr: 'Survient brutalement, même sans déclencheur évident', es: 'Aparece de golpe, incluso sin detonante obvio', pt: 'Acontece de repente, mesmo sem gatilho imediato claro' }
    },
    {
      id: 'somatic_peak', type: 'panic', emoji: '💓',
      name: { en: 'Intense Physical Rush (Pulse / Dizzy / Tingling)', ko: '강렬한 신체 증상 (심박 급증·어지럼·손발 저림)', zh: '强烈躯体冲击（心跳狂飙/头晕/手脚发麻）', ja: '強烈な身体反応（動悸・めまい・しびれ）', de: 'Heftige Körperwelle (Puls / Schwindel / Kribbeln)', fr: 'Vague physique intense (pouls / vertige / fourmillements)', es: 'Oleada física intensa (pulso / mareo / hormigueo)', pt: 'Onda física intensa (pulso / tontura / formigamento)' },
      sub: { en: 'Body feels flooded with adrenaline or unreal/detached', ko: '몸에 아드레날린이 쏟아지거나 붕 뜬 비현실감', zh: '身体像被肾上腺素淹没，或有漂浮抽离感', ja: 'アドレナリンが溢れる感覚や現実感の薄さ', de: 'Körper wirkt adrenalingeflutet oder unwirklich', fr: 'Corps submergé d’adrénaline ou impression d’irréalité', es: 'Sensación de descarga súbita de adrenalina o irrealidad', pt: 'Corpo inundado de adrenalina ou sensação de irrealidade' }
    },
    {
      id: 'dread_now', type: 'panic', emoji: '🚨',
      name: { en: 'Urgent Fear of Losing Control Right Now', ko: '지금 당장 통제를 잃을 것 같은 급박한 공포', zh: '此刻害怕立刻失控或必须逃离', ja: '今すぐ制御を失いそうな切迫した恐怖', de: 'Akute Angst, jetzt die Kontrolle zu verlieren', fr: 'Peur urgente de perdre le contrôle maintenant', es: 'Miedo urgente a perder el control ahora', pt: 'Medo urgente de perder o controle agora' },
      sub: { en: 'Feeling like you must escape the room immediately', ko: '당장 이 자리를 벗어나야 할 것 같은 강렬한 압박감', zh: '迫切觉得必须立刻离开这个房间', ja: '今すぐこの場から逃げ出さなければならない圧迫感', de: 'Gefühl, den Raum sofort verlassen zu müssen', fr: 'Besoin urgent de quitter la pièce sur-le-champ', es: 'Sensación de tener que salir de la habitación ya', pt: 'Vontade urgente de sair do lugar imediatamente' }
    },
    {
      id: 'gradual', type: 'anxiety', emoji: '📈',
      name: { en: 'Gradual Build-Up Over Hours or Days', ko: '몇 시간·며칠에 걸쳐 서서히 쌓인 긴장', zh: '数小时或几天内慢慢积聚的紧绷', ja: '数時間〜数日にわたり徐々に積もった緊張', de: 'Schleichender Aufbau über Stunden oder Tage', fr: 'Montée progressive sur plusieurs heures ou jours', es: 'Aumento gradual durante horas o días', pt: 'Escalada gradual ao longo de horas ou dias' },
      sub: { en: 'Linked to a looming deadline, conflict, or "what-if" loop', ko: '마감·갈등·미래 걱정과 맞물려 천천히 고조됨', zh: '与临近截止期、冲突或“万一”联想有关', ja: '締切・対立・先の不安と連動してゆっくり高まる', de: 'Verknüpft mit Deadline, Konflikt oder Was-wäre-wenn-Grübeln', fr: 'Liée à une échéance, un conflit ou une boucle de « et si »', es: 'Ligado a un plazo próximo, conflicto o bucle de “¿y si…?”', pt: 'Ligado a um prazo próximo, conflito ou loop de “e se…?”' }
    },
    {
      id: 'worry_loop', type: 'anxiety', emoji: '💭',
      name: { en: 'Repetitive Mental Rehearsal & Restlessness', ko: '끝없는 최악의 시나리오 머릿속 반복', zh: '反复脑内预演最坏情况与坐立不安', ja: '最悪のシナリオの反復と落ち着かなさ', de: 'Wiederholtes Gedankenkreisen & innere Unruhe', fr: 'Ruminations mentales répétitives et agitation', es: 'Ensayo mental repetitivo e inquietud', pt: 'Ruminação mental repetitiva e inquietação' },
      sub: { en: 'Mind keeps scanning problems, hard to concentrate or relax', ko: '해결되지 않는 "만약에" 생각이 계속 맴돔', zh: '大脑不停扫描问题，难以专注或放松', ja: '解決しない「もしも」思考が巡り続けて集中できない', de: 'Kopf scannt ständig Probleme, Entspannung fällt schwer', fr: 'L’esprit scanne sans cesse des problèmes, difficile de relâcher', es: 'La mente revisa problemas sin parar; cuesta relajarse', pt: 'A mente repassa problemas sem pausa; difícil relaxar' }
    },
    {
      id: 'muscle_knot', type: 'anxiety', emoji: '🪢',
      name: { en: 'Sustained Neck/Stomach Knot & Fatigue', ko: '지속적인 어깨·위장 뭉침과 피로감', zh: '持续肩颈胃部发紧与疲惫感', ja: '続く首肩・胃のこわばりと疲労感', de: 'Anhaltende Nacken-/Magen-Anspannung & Müdigkeit', fr: 'Nœud persistant nuque/estomac et fatigue', es: 'Nudo sostenido en cuello/estómago y fatiga', pt: 'Nó persistente na nuca/estômago e fadiga' },
      sub: { en: 'Ongoing physical tension rather than an abrupt 10-min peak', ko: '급성 정점보다 오래 지속되는 근육 긴장과 소진', zh: '更像持续的肌肉紧绷与耗竭，而非10分钟骤峰', ja: '急激な10分ピークより長く続く筋緊張と消耗', de: 'Dauerhafte Muskelspannung statt plötzlichem 10-Min-Gipfel', fr: 'Tension physique continue plutôt qu’un pic soudain de 10 min', es: 'Tensión física continua más que un pico brusco de 10 min', pt: 'Tensão física contínua em vez de pico abrupto de 10 min' }
    }
  ];

  var PROFILES = {
    panic_surge: {
      title: {
        en: 'Acute Panic Adrenaline Surge — Ride, Do Not Fight',
        ko: '급성 공황 아드레날린 파도 패턴 — 저항을 내려놓으세요',
        zh: '急性惊恐肾上腺素波峰 — 顺应波浪而非硬抗',
        ja: '急性パニック・アドレナリンの波 — 戦わずに乗り切る',
        de: 'Akute Panik-Adrenalinwelle — Mitreiten statt ankämpfen',
        fr: 'Pic d’Adrénaline de Panique — Traverser sans lutter',
        es: 'Pico Agudo de Pánico y Adrenalina — Acompáñalo, No Luches',
        pt: 'Pico Agudo de Adrenalina do Pânico — Atravesse, Não Lute'
      },
      desc: {
        en: 'Your body fired a false-alarm adrenaline rush. It feels terrifying, yet panic peaks quickly and cannot stay at maximum intensity.',
        ko: '갑작스러운 교감신경 과잉 경보입니다. 무섭게 느껴지지만 아드레날린 파도는 정점을 찍으면 생리적으로 반드시 가라앉습니다.',
        zh: '身体误拉响了肾上腺素警报。体感虽吓人，但惊恐会在短时间内达峰并按生理规律自然回落。',
        ja: '身体が誤作動のアドレナリン警報を出した状態です。怖く感じますが、パニックの波は頂点を越えれば生理的に必ず引いていきます。',
        de: 'Dein Körper hat einen Fehlalarm mit Adrenalin ausgelöst. Das wirkt beängstigend, doch die Welle erreicht schnell ihren Scheitelpunkt und sinkt danach ab.',
        fr: 'Votre corps a déclenché une fausse alarme d’adrénaline. C’est impressionnant, mais un pic de panique plafonne vite et redescend physiologiquement.',
        es: 'Tu cuerpo disparó una falsa alarma de adrenalina. Se siente aterrador, pero el pico alcanza su tope rápido y fisiológicamente baja solo.',
        pt: 'Seu corpo disparou um alarme falso de adrenalina. Assusta muito, mas o pico sobe rápido e fisiologicamente não se sustenta no máximo.'
      },
      steps: {
        en: [
          'Stop fighting the sensations—say "This is a temporary adrenaline surge, uncomfortable but not dangerous."',
          'Press both feet flat on the floor, drop your shoulders, and exhale longer than you inhale with the 90s timer.',
          'Anchor visually on 3 solid objects in the room until your pulse begins easing down.'
        ],
        ko: [
          '"지금 당장 없애야 해" 대신 "불편하지만 안전한 아드레날린 파도가 지나가는 중"이라 이름 붙이세요.',
          '양발을 바닥에 단단히 붙이고 4초 들이마시고 7초 길게 내쉬며 위 90초 타이머를 함께 지켜보세요.',
          '눈앞의 사물 3가지 색깔과 손에 닿는 차가운 표면에 감각을 고정하세요.'
        ],
        zh: [
          '停止对抗躯体感觉——对自己说：“这只是暂时的肾上腺素波动，难受但并不危险。”',
          '双脚踩平地面、放下双肩，配合90秒计时器让呼气比吸气更长。',
          '视觉锚定房间里3件实在物品的颜色或轮廓，直到心跳逐渐放缓。'
        ],
        ja: [
          '感覚と戦うのをやめ、「一時的なアドレナリンの波で、つらいが危険ではない」と名づけます。',
          '両足を床に平らに着け、肩を落として、上の90秒タイマーを見ながら吸う息より長く吐きます。',
          '脈が落ち着き始めるまで、部屋にある確かな物3つに視覚を固定します。'
        ],
        de: [
          'Höre auf anzukämpfen — sage dir: „Das ist eine vorübergehende Adrenalinwelle, unangenehm aber ungefährlich.“',
          'Stelle beide Füße flach auf den Boden, senke die Schultern und atme mit dem 90s-Timer länger aus als ein.',
          'Fixiere 3 feste Gegenstände im Raum, bis sich dein Puls spürbar beruhigt.'
        ],
        fr: [
          'Cessez de lutter — dites-vous : « C’est une vague temporaire d’adrénaline, inconfortable mais sans danger. »',
          'Posez les deux pieds à plat au sol, baissez les épaules et expirez plus longtemps que vous n’inspirez avec le chrono 90s.',
          'Ancrez votre regard sur 3 objets solides de la pièce jusqu’à ce que le pouls redescende.'
        ],
        es: ['Deja de pelear con los síntomas: «Es una descarga temporal de adrenalina, incómoda pero no peligrosa.»', 'Apoya ambos pies planos en el suelo, suelta hombros y exhala más largo de lo que inhalas con el reloj 90s.', 'Fija la mirada en 3 objetos firmes de la habitación hasta que el pulso comience a ceder.'],
        pt: ['Pare de lutar contra as sensações: “É uma onda passageira de adrenalina, desconfortável mas inofensiva.”', 'Apoie os dois pés firmes no chão, solte os ombros e expire mais longo do que inspira no timer 90s.', 'Ancore o olhar em 3 objetos sólidos na sala até perceber a pulsação diminuir.']
      },
      cue: {
        en: '"Panic sensations feel intense, not lethal. I do not need to escape—I just need to let this 90-second wave pass through."',
        ko: '"공황 감각은 100% 무섭지만 0% 위험하다. 파도와 싸우지 않고 90초만 흘려보내면 몸이 알아서 내려온다."',
        zh: '“惊恐的体感很强烈，但不致命。我不需要逃跑——只需让这90秒的浪潮穿身而过。”',
        ja: '「パニックの感覚は強くても危険ではない。逃げ出さなくていい—この90秒の波が通り過ぎるのを待つだけでいい。」',
        de: '„Panik fühlt sich heftig an, ist aber nicht gefährlich. Ich muss nicht fliehen — ich lasse diese 90-Sekunden-Welle einfach vorbeiziehen.“',
        fr: '« Les sensations de panique sont intenses, pas dangereuses. Je n’ai pas à fuir : je laisse juste passer cette vague de 90 secondes. »',
        es: '«El pánico se siente intenso, pero no es letal. No necesito huir: solo dejo pasar esta ola de 90 segundos.»',
        pt: '“Sensações de pânico são fortes, não letais. Não preciso fugir — só deixar esta onda de 90 segundos passar.”'
      }
    },
    anticipatory_anxiety: {
      title: {
        en: 'Gradual Anticipatory Anxiety — Externalize & Unwind',
        ko: '서서히 쌓인 예기 불안·긴장 패턴 — 생각을 외부화하세요',
        zh: '渐进累积的预期性焦虑 — 外部化思绪并松绑身体',
        ja: '徐々に積もった予期不安 — 思考を外に出して緩める',
        de: 'Schleichende Erwartungsangst — Gedanken auslagern & lösen',
        fr: 'Anxiété Anticipatoire Progressive — Extérioriser et relâcher',
        es: 'Ansiedad Anticipatoria Gradual — Externaliza y Suelta',
        pt: 'Ansiedade Antecipatória Gradual — Tire da Mente e Solte'
      },
      desc: {
        en: 'Sustained worry loops are keeping your nervous system simmering. Offloading mental loops onto paper and releasing physical bracing works best.',
        ko: '구체적 걱정이나 누적 스트레스가 교감신경을 계속 살짝 밟고 있는 상태입니다. 몸의 긴장을 풀고 머릿속 걱정을 종이로 꺼내는 것이 가장 효과적입니다.',
        zh: '持续的担忧循环让你的神经系统一直低火微沸。把脑内循环倒在纸上并松开肌肉紧绷最有效。',
        ja: '続く心配ループが交感神経をじわじわ刺激し続けています。頭の中の思考を外に出し、身体のこわばりをほどくのが最も効果的です。',
        de: 'Dauernde Sorgenschleifen halten dein Nervensystem auf kleiner Flamme unter Strom. Gedanken aufs Papier bringen und Körperspannung lösen hilft am besten.',
        fr: 'Des boucles d’inquiétude maintiennent votre système nerveux sous tension continue. Déposer vos pensées par écrit et relâcher la crispation physique aide le mieux.',
        es: 'Bucles continuos de preocupación mantienen tu sistema alerta. Sacar las ideas al papel y soltar tensión muscular funciona mejor aquí.',
        pt: 'Loops contínuos de preocupação mantêm seu sistema em alerta baixo constante. Tirar da cabeça no papel e soltar músculos funciona melhor aqui.'
      },
      steps: {
        en: [
          'Write down the single loudest worry and label whether any 5-minute action is possible today.',
          'Release physical bracing: unclench your jaw, drop your shoulders, and take 4 slow cyclic sighs.',
          'Shift from endless mental rehearsing into one tiny grounded action or rest break.'
        ],
        ko: [
          '머릿속 걱정 1가지를 "오늘 통제 가능 vs 불가능"으로 단 1줄로 분류해 보세요.',
          '턱·목·어깨의 힘을 5초간 주었다가 10초간 툭 풀며 누적된 신체 긴장을 비우세요.',
          '오늘 할 수 있는 가장 작은 5분 행동 1가지만 정하고 나머지는 내일로 미루세요.'
        ],
        zh: [
          '写下最吵的那1个担忧，标出今天是否有可行的5分钟微小行动。',
          '释放身体防备姿态：松开下颌、放下肩膀，做4次缓慢叹息呼吸。',
          '从无休止的脑内预演切换到1个具体的小动作或真正休息。'
        ],
        ja: [
          '一番大きな心配事1つを書き出し、今日できる5分アクションがあるか仕分けます。',
          '身体のこわばりを抜く：奥歯を緩め、肩を落として、ゆっくりため息を4回吐きます。',
          '終わらない脳内シミュレーションを止め、小さな現実的行動1つか休憩に切り替えます。'
        ],
        de: [
          'Schreibe die lauteste Sorge auf und prüfe, ob heute ein 5-Minuten-Schritt möglich ist.',
          'Löse Körperspannung: Kiefer lockern, Schultern senken und 4 tiefe Seufzer ausatmen.',
          'Wechsle vom endlosen Kopf-Kino in einen winzigen konkreten Schritt oder echte Pause.'
        ],
        fr: [
          'Notez l’inquiétude la plus forte et vérifiez si une petite action de 5 minutes est possible aujourd’hui.',
          'Relâchez la posture : desserrez la mâchoire, baissez les épaules et faites 4 soupirs lents.',
          'Quittez les répétitions mentales pour un tout petit pas concret ou une vraie pause.'
        ],
        es: ['Escribe la preocupación más ruidosa y evalúa si existe una micro-acción de 5 min hoy.', 'Suelta tensión física: abre la mandíbula, baja hombros y haz 4 suspiros lentos.', 'Cambia el ensayo mental infinito por un paso práctico mínimo o una pausa real.'],
        pt: ['Anote a preocupação mais barulhenta e veja se cabe alguma ação de 5 min hoje.', 'Solte o corpo: destrave o maxilar, baixe os ombros e faça 4 suspiros cíclicos lentos.', 'Troque ensaios mentais sem fim por um pequeno passo prático ou pausa real.']
      },
      cue: {
        en: '"I do not have to solve next week’s uncertainty tonight. One calm breath and one small step are enough right now."',
        ko: '"미래의 모든 변수를 오늘 다 해결할 필요는 없다. 지금 호흡을 고르고 작은 한 걸음만 내디디면 충분하다."',
        zh: '“我不必在今晚解决下周所有的不确定。一次平稳呼吸加一小步就已经够了。”',
        ja: '「来週の不確実性まで今夜すべて解決しなくていい。今は深呼吸1回と小さな一歩だけで十分だ。」',
        de: '„Ich muss die Unsicherheit der nächsten Woche nicht heute Nacht lösen. Ein ruhiger Atemzug und ein kleiner Schritt genügen jetzt.“',
        fr: '« Je n’ai pas à résoudre l’incertitude de la semaine prochaine ce soir. Une respiration calme et un petit pas suffisent maintenant. »',
        es: '«No tengo que resolver la incertidumbre de toda la semana esta noche. Una respiración tranquila y un paso pequeño bastan.»',
        pt: '“Não preciso resolver toda a incerteza da semana hoje à noite. Uma respiração calma e um passo pequeno bastam agora.”'
      }
    },
    mixed_overload: {
      title: {
        en: 'Mixed Anxiety & Somatic Overload — Body First, Thoughts Second',
        ko: '혼합형 과부하 상태 — 먼저 몸부터 90초 식히세요',
        zh: '混合焦虑与躯体过载 — 先安抚身体，再理顺思绪',
        ja: '混合型オーバーロード — まず身体を90秒落ち着かせる',
        de: 'Gemischte Angst & Überlastung — Erst Körper, dann Gedanken',
        fr: 'Surcharge Mixte Anxiété & Corps — Le corps d’abord, les pensées ensuite',
        es: 'Sobrecarga Mixta Ansiedad y Cuerpo — Primero el Cuerpo',
        pt: 'Sobrecarga Mista Ansiedade e Corpo — Corpo Primeiro'
      },
      desc: {
        en: 'Ongoing worry has tipped into physical hyperarousal. Calm your body first for 90 seconds before trying to reason with any worries.',
        ko: '누적된 걱정 위에 신체적 급성 긴장이 겹친 상태입니다. 생각을 분석하기 전에 먼저 90초 동안 몸의 각성도를 낮추세요.',
        zh: '持续担忧已经把身体推向过载亢奋。先用90秒让身体退烧，再去处理念头。',
        ja: '積み重なった心配が身体的な過覚醒へ溢れた状態です。思考を整理する前に、まず90秒かけて身体の緊張を下げましょう。',
        de: 'Anhaltende Sorgen sind in körperliche Übererregung gekippt. Beruhige zuerst 90 Sekunden deinen Körper, bevor du über Probleme nachdenkst.',
        fr: 'L’inquiétude continue a basculé en hyperactivation physique. Apaisez d’abord votre corps 90 secondes avant d’essayer de raisonner vos pensées.',
        es: 'La preocupación sostenida derivó en hiperactivación física. Calma primero el cuerpo 90 segundos antes de analizar pensamientos.',
        pt: 'Preocupação contínua virou hiperativação física. Acalme o corpo primeiro por 90 segundos antes de tentar argumentar com pensamentos.'
      },
      steps: {
        en: [
          'Run the 90-second wave timer above with slow mouth exhales before analyzing any thoughts.',
          'Sip cool water slowly and press your palms firmly together for 10 seconds to ground your body.',
          'Once physical intensity drops by 30%, use the Overthinking Breaker to clear the remaining worry loop.'
        ],
        ko: [
          '위 90초 파도 타이머를 켜고 날숨을 길게 늘리며 심박수를 먼저 안정시키세요.',
          '찬물 한 모금을 천천히 마시며 방 안의 소리와 빛을 3가지만 확인하세요.',
          '몸이 30% 가라앉은 뒤에 과잉사고 차단기나 5-4-3-2-1 그라운딩으로 넘어가세요.'
        ],
        zh: [
          '先用上方90秒计时器配合长呼气稳住身体，暂不分析任何念头。',
          '慢慢喝一口凉水，用力合掌互按10秒让身体找回边界感。',
          '等躯体紧绷下降约30%后，再用过度思考中断器整理剩余担忧。'
        ],
        ja: [
          '思考を分析する前に、上の90秒タイマーと長い呼気で心拍を先に落ち着かせます。',
          '冷たい水を一口ゆっくり飲み、両手のひらを10秒押し合わせて身体を地に足つけます。',
          '身体の強張りが3割ほど引いたら、考えすぎブレーカーで残った心配を整理します。'
        ],
        de: [
          'Lass erst den 90s-Timer mit langem Ausatmen laufen, bevor du Gedanken analysierst.',
          'Trinke langsam einen Schluck kühles Wasser und drücke die Handflächen 10 Sekunden fest aneinander.',
          'Sobald die Körperintensität um 30 % sinkt, kläre verbliebene Sorgen mit dem Grübel-Brecher.'
        ],
        fr: [
          'Lancez le chrono de 90s ci-dessus avec de longues expirations avant d’analyser toute pensée.',
          'Buvez lentement une gorgée d’eau fraîche et pressez fermement vos paumes l’une contre l’autre pendant 10 secondes.',
          'Une fois l’intensité physique réduite d’un tiers, triez les inquiétudes avec le coupe-circuit mental.'
        ],
        es: ['Usa el reloj de ola de 90s arriba con exhalaciones largas por la boca antes de razonar nada.', 'Bebe agua fresca despacio y presiona ambas palmas entre sí 10 segundos para anclarte.', 'Al bajar un 30% la tensión física, usa el Cortacircuitos Mental para ordenar preocupaciones.'],
        pt: ['Rode o timer de onda de 90s acima com expirações lentas pela boca antes de analisar pensamentos.', 'Beba água fresca devagar e pressione as palmas das mãos uma contra a outra por 10 segundos.', 'Quando o corpo aliviar em 30%, use o Cortador Mental para organizar preocupações restantes.']
      },
      cue: {
        en: '"Body first, thoughts second. Once my nervous system softens over the next 90 seconds, clarity returns naturally."',
        ko: '"생각을 정리하기 전에 먼저 몸의 경보부터 끄자. 90초 뒤의 나는 지금보다 훨씬 차분할 것이다."',
        zh: '“先安身体，后理思绪。接下来90秒当神经系统缓和下来，清晰感会自然回来。”',
        ja: '「思考より先にまず身体から。これから90秒で神経が緩めば、頭のスッキリ感は自然に戻ってくる。」',
        de: '„Erst der Körper, dann die Gedanken. Wenn sich mein Nervensystem in den nächsten 90 Sekunden beruhigt, kehrt Klarheit von selbst zurück.“',
        fr: '« Le corps d’abord, les pensées ensuite. Dès que mon système nerveux s’apaise dans les 90 prochaines secondes, la clarté revient naturellement. »',
        es: '«Primero el cuerpo, después las ideas. Cuando mi sistema nervioso baja en 90 segundos, vuelve la claridad mental.»',
        pt: '“Corpo primeiro, pensamentos depois. Quando meu sistema nervoso suaviza nos próximos 90s, a clareza volta naturalmente.”'
      }
    }
  };

  var state = { lang: 'en', selected: ['sudden', 'somatic_peak'] };
  var waveSec = 90;
  var waveHandle = null;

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

  function sendSafeEvent(profile) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'anxiety_panic_check_complete', {
        tool_slug: 'anxiety-vs-panic-reset',
        somatic_profile: profile,
        locale: state.lang
      });
    }
  }

  function buildGrid() {
    var grid = document.getElementById('markerGrid');
    if (!grid) return;
    grid.textContent = '';
    MARKERS.forEach(function (mk) {
      var btn = document.createElement('button');
      btn.type = 'button';
      var active = state.selected.indexOf(mk.id) !== -1;
      btn.className = 'toggle-card' + (active ? ' is-selected' : '');
      btn.setAttribute('data-marker', mk.id);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');

      var em = document.createElement('span');
      em.className = 'card-emoji';
      em.textContent = mk.emoji;
      var st = document.createElement('strong');
      st.textContent = pickLang(mk.name);
      var sub = document.createElement('span');
      sub.className = 'card-sub';
      sub.textContent = pickLang(mk.sub);

      btn.appendChild(em);
      btn.appendChild(st);
      btn.appendChild(sub);
      btn.addEventListener('click', function () {
        var idx = state.selected.indexOf(mk.id);
        if (idx === -1) state.selected.push(mk.id);
        else state.selected.splice(idx, 1);
        btn.classList.toggle('is-selected', idx === -1);
        btn.setAttribute('aria-pressed', idx === -1 ? 'true' : 'false');
      });
      grid.appendChild(btn);
    });
  }

  function compute() {
    var pCount = 0;
    var aCount = 0;
    MARKERS.forEach(function (mk) {
      if (state.selected.indexOf(mk.id) !== -1) {
        if (mk.type === 'panic') pCount++;
        else aCount++;
      }
    });
    var profile = pCount > aCount ? 'panic_surge' : aCount > pCount ? 'anticipatory_anxiety' : 'mixed_overload';
    var p = PROFILES[profile];
    return {
      profile: profile,
      title: pickLang(p.title),
      desc: pickLang(p.desc),
      steps: pickLang(p.steps),
      cue: pickLang(p.cue)
    };
  }

  function renderResult(emit) {
    var res = compute();
    document.getElementById('verdictTitle').textContent = res.title;
    document.getElementById('verdictDesc').textContent = res.desc;
    document.getElementById('calmCue').textContent = res.cue;

    var ul = document.getElementById('stepList');
    ul.textContent = '';
    res.steps.forEach(function (s) {
      var li = document.createElement('li');
      li.textContent = s;
      ul.appendChild(li);
    });

    document.getElementById('resultCard').hidden = false;
    if (emit) sendSafeEvent(res.profile);
  }

  function toggleWave() {
    var btn = document.getElementById('waveBtn');
    var clock = document.getElementById('waveClock');
    if (waveHandle) {
      clearInterval(waveHandle);
      waveHandle = null;
      if (btn) btn.textContent = t('waveStart');
      return;
    }
    if (waveSec <= 0) waveSec = 90;
    if (btn) btn.textContent = t('wavePause');
    waveHandle = setInterval(function () {
      waveSec = Math.max(0, waveSec - 1);
      var m = String(Math.floor(waveSec / 60)).padStart(2, '0');
      var s = String(waveSec % 60).padStart(2, '0');
      if (clock) clock.textContent = m + ':' + s;
      if (waveSec === 0) {
        clearInterval(waveHandle);
        waveHandle = null;
        if (btn) btn.textContent = t('waveStart');
      }
    }, 1000);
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

    document.getElementById('checkBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('waveBtn').addEventListener('click', toggleWave);
    document.getElementById('resetBtn').addEventListener('click', function () {
      state.selected = [];
      if (waveHandle) { clearInterval(waveHandle); waveHandle = null; }
      waveSec = 90;
      document.getElementById('waveClock').textContent = '01:30';
      document.getElementById('resultCard').hidden = true;
      buildGrid();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = Array.from(document.querySelectorAll('#stepList li')).map(function (li) { return '- ' + li.textContent; }).join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = 'https://dopabrain.com/portal/tools/anxiety-vs-panic-reset.html' + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: 'anxiety-vs-panic-reset',
        filename: 'dopabrain-calm-wave-card.png',
        badge: t('cardBadge'),
        headline: res.title,
        subtitle: t('cardSub'),
        metrics: [
          { label: t('cardResetLabel'), value: t('cardResetVal') },
          { label: t('cardFocusLabel'), value: t('cardFocusVal') }
        ],
        quote: res.cue,
        accent: '#3b82f6',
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
