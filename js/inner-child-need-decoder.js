/* Inner Child & Core Emotional Need Decoder
 * 100% browser-local, schema-inspired reflection, XSS-safe (textContent only), 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
    en: {
      title: 'Inner Child & Core Emotional Need Decoder | DopaBrain',
      metaDesc: 'Free 12-language Inner Child & Core Emotional Need Decoder. Identify which unmet emotional need drives present triggers and craft a calm reparenting micro-ritual locally.',
      skip: 'Skip to Inner Child Decoder', back: '← Mental Wellness Lab', langLabel: 'Language:',
      kicker: 'SCHEMA & SELF-REPARENTING LAB', heroTitle: 'Inner Child & Core Emotional Need Decoder',
      heroLead: 'Big adult reactions often protect an old unmet childhood need. Pick the emotional ache showing up today to uncover the core need underneath and build a calm, grounded reparenting micro-ritual locally.',
      chip1: '5 Core Needs', chip2: 'Reparenting Script', chip3: '100% Private (Local)',
      step1Badge: 'STEP 1 • IDENTIFY THE EMOTIONAL ACHE UNDER THE SURFACE',
      step1Title: 'Which familiar trigger or longing feels loudest today?',
      step1Sub: 'Choose the emotional pattern that resonates most right now.',
      letterLabel: 'Optional: 1 reassuring line to your younger self (stays 100% private in browser):',
      decodeBtn: 'Decode Core Need & Reparenting Plan', resetBtn: 'Reset',
      resultBadge: 'STEP 2 • YOUR SELF-REPARENTING ANCHOR',
      letterBoxTitle: 'My One-Line Promise to Younger Me',
      scriptTitle: 'Healthy Adult Reparenting Statement',
      stepsTitle: '3 Gentle Reparenting Micro-Actions Today',
      storyBtn: 'Save 1080×1920 Reparenting Card (PNG)', copyBtn: 'Copy Reassurance', shareBtn: 'Share Tool',
      bridgeCriticTitle: 'Inner Critic Compassion Lab', bridgeCriticDesc: 'Soften the harsh internalized voice into a steady ally.',
      bridgeFlashTitle: 'Emotional Flashback Grounding', bridgeFlashDesc: 'Walk through 6 present-time grounding steps when old overwhelm hits.',
      bridgeAttTitle: 'Attachment Trigger Decoder', bridgeAttDesc: 'Translate fear of abandonment into clear, secure communication.',
      faqTitle: 'Frequently Asked Questions', refTitle: 'Psychological Frameworks & References',
      discTitle: 'Editorial Self-Reflection Disclaimer:',
      discText: 'This reflection guide is an educational self-compassion aid inspired by schema therapy concepts, not clinical trauma psychotherapy.',
      privacy: 'Privacy Policy', terms: 'Terms',
      stickyTitle: 'Feeling suddenly overwhelmed by an old emotion?',
      stickySub: 'Open our 6-Step Emotional Flashback Grounding Companion',
      stickyBtn: 'Ground Now →',
      copied: 'Reparenting statement copied!', shared: 'Tool link copied!', savedCard: '1080×1920 Reparenting Card saved!',
      cardBadge: 'SELF-REPARENTING ANCHOR', cardSub: 'Healthy Adult Care Reminder', cardNeedLabel: 'Core Need', cardModeLabel: 'Mode', cardModeVal: 'Warmth'
    },
    ko: {
      title: '내면아이 핵심 감정 욕구 디코더 & 셀프 리페어런팅 랩 | DopaBrain',
      metaDesc: '지금 나를 크게 흔드는 감정의 뿌리에 어떤 미충족 핵심 욕구가 숨어 있는지 5가지 스키마 욕구로 해독하고, 따뜻한 셀프 리페어런팅 실천 문장을 만드세요.',
      skip: '내면아이 디코더로 이동', back: '← 멘탈 웰니스 랩', langLabel: '언어:',
      kicker: '스키마 심리 & 셀프 리페어런팅 랩', heroTitle: '내면아이 핵심 욕구 디코더',
      heroLead: '현재의 과도한 감정 반응 뒤에는 오래전 채워지지 못한 핵심 욕구가 숨어 있는 경우가 많습니다. 오늘 유독 크게 올라오는 감정을 골라 따뜻한 어른 자아의 돌봄 문장을 만들어 보세요.',
      chip1: '5가지 핵심 감정 욕구', chip2: '리페어런팅 돌봄 문장', chip3: '100% 로컬 비공개',
      step1Badge: '1단계 • 오늘 유독 올라오는 감정 신호 선택',
      step1Title: '지금 마음 깊은 곳에서 가장 크게 울리는 감정은 무엇인가요?',
      step1Sub: '오늘 가장 공감되는 감정 패턴 1가지를 선택하세요.',
      letterLabel: '선택: 어린 시절의 나에게 건네는 한 줄 약속 (100% 브라우저 비공개):',
      decodeBtn: '핵심 욕구 해독 & 리페어런팅 플랜 보기', resetBtn: '초기화',
      resultBadge: '2단계 • 나의 건강한 어른 자아 돌봄 앵커',
      letterBoxTitle: '어린 나에게 건네는 오늘의 한 줄 약속',
      scriptTitle: '건강한 어른 자아의 리페어런팅 문장',
      stepsTitle: '오늘 바로 나를 돌보는 3가지 부드러운 행동',
      storyBtn: '1080×1920 돌봄 카드 저장 (PNG)', copyBtn: '돌봄 문장 복사', shareBtn: '도구 공유',
      bridgeCriticTitle: '내면 비판가 → 자기연민 랩', bridgeCriticDesc: '가혹한 내면의 비난을 따뜻한 지지 목소리로 전환합니다.',
      bridgeFlashTitle: '감정 플래시백 6단계 그라운딩', bridgeFlashDesc: '오래된 압도감이 밀려올 때 현재 시점으로 닻을 내립니다.',
      bridgeAttTitle: '애착 불안 트리거 디코더', bridgeAttDesc: '버림받을 두려움을 차분하고 명확한 소통 문장으로 바꿉니다.',
      faqTitle: '자주 묻는 질문', refTitle: '심리학적 프레임워크 및 참고문헌',
      discTitle: '편집 및 자기성찰 안내:',
      discText: '본 가이드는 스키마 치료 개념을 참고한 자기연민 교육용 도구이며 전문 트라우마 심리치료를 대체하지 않습니다.',
      privacy: '개인정보처리방침', terms: '이용약관',
      stickyTitle: '오래된 감정 파도에 갑자기 휩쓸렸나요?',
      stickySub: '6단계 감정 플래시백 그라운딩 도구로 지금 여기로 돌아오세요',
      stickyBtn: '지금 진정하기 →',
      copied: '리페어런팅 문장을 복사했습니다!', shared: '도구 링크를 복사했습니다!', savedCard: '1080×1920 돌봄 카드를 저장했습니다!',
      cardBadge: '셀프 리페어런팅 앵커', cardSub: '건강한 어른 자아 돌봄 리마인더', cardNeedLabel: '핵심 욕구', cardModeLabel: '태도', cardModeVal: '온기'
    },
    zh: {
      title: '内在小孩与核心情感需求解码器 | DopaBrain',
      metaDesc: '免费12语言内在小孩与核心情感需求解码器。识别当下强烈情绪背后未被满足的童年需要，并在本地生成温和的自我再养育安抚脚本与微行动。',
      skip: '跳至内在小孩解码器', back: '← 心理健康实验室', langLabel: '语言：',
      kicker: '图式心理与自我再养育实验室', heroTitle: '内在小孩核心需求解码器',
      heroLead: '成年后突然放大的情绪反应，往往在保护一个早年未被满足的核心需要。选择今天最强烈的情感痛点，解码潜藏的需求，并在本地写下温和的自我再养育安抚方案。',
      chip1: '5大核心情感需求', chip2: '自我再养育脚本', chip3: '100% 本地隐私',
      step1Badge: '第 1 步 • 辨识表面情绪之下的核心痛点',
      step1Title: '今天哪一种熟悉的情绪触发或渴望最强烈？',
      step1Sub: '选择此刻最能引起你共鸣的一种情绪模式。',
      letterLabel: '选填：写给年幼自己的一句安抚承诺（100% 仅保存在本地浏览器）：',
      decodeBtn: '解码核心需求并生成自我再养育计划', resetBtn: '重置',
      resultBadge: '第 2 步 • 你的自我再养育稳态锚点',
      letterBoxTitle: '我写给年幼自己的一句话承诺',
      scriptTitle: '健康成年人视角的自我再养育宣言',
      stepsTitle: '今天温和照顾自己的 3 个微行动',
      storyBtn: '保存 1080×1920 再养育卡片 (PNG)', copyBtn: '复制安抚宣言', shareBtn: '分享工具',
      bridgeCriticTitle: '内在批判转化实验室', bridgeCriticDesc: '将严厉的内在自我指责软化为稳定支持的声音。',
      bridgeFlashTitle: '情绪闪回 6 步着陆指南', bridgeFlashDesc: '当陈旧的淹没感袭来时，用 6 步锚定回当下此刻。',
      bridgeAttTitle: '依恋触发器解码器', bridgeAttDesc: '将对被抛弃的恐惧转化为清晰、有安全感的沟通表达。',
      faqTitle: '常见问题解答', refTitle: '心理学框架与参考文献',
      discTitle: '编辑与自我反思声明：',
      discText: '本反思指南灵感来自图式疗法理念，仅供教育性自我关怀使用，不能替代专业创伤心理治疗。',
      privacy: '隐私政策', terms: '使用条款',
      stickyTitle: '是否突然被陈旧的情绪浪潮淹没？',
      stickySub: '打开 6 步情绪闪回着陆伴侣，先让身体回到当下',
      stickyBtn: '立即着陆 →',
      copied: '已复制自我再养育宣言！', shared: '已复制工具链接！', savedCard: '已保存 1080×1920 再养育卡片！',
      cardBadge: '自我再养育锚点', cardSub: '健康成年人关怀提醒', cardNeedLabel: '核心需求', cardModeLabel: '模式', cardModeVal: '温暖接纳'
    },
    ja: {
      title: 'インナーチャイルド＆核となる感情ニーズ解読 | DopaBrain',
      metaDesc: '無料12言語インナーチャイルド＆感情ニーズ解読ツール。今の強い反応の裏にある満たされなかった核のニーズを特定し、穏やかなセルフ・リペアレンティング（再養育）実践文を作成します。',
      skip: 'インナーチャイルド解読へ移動', back: '← メンタルウェルネスラボ', langLabel: '言語:',
      kicker: 'スキーマ心理＆セルフ再養育ラボ', heroTitle: 'インナーチャイルド感情ニーズ解読',
      heroLead: '大人になってからの大きな感情の揺れは、幼少期に満たされなかったニーズを守っていることがあります。今日もっとも強く感じる心の痛みを選び、健やかな大人の自分からのケア計画を作りましょう。',
      chip1: '5つの感情ニーズ', chip2: '再養育スクリプト', chip3: '100% ローカル非公開',
      step1Badge: 'ステップ 1 • 表面の下にある感情の痛みを特定',
      step1Title: '今日、心の中で一番大きく響いている反応や渇望はどれですか？',
      step1Sub: '今の感覚にもっとも近いパターンを 1 つ選んでください。',
      letterLabel: '任意：幼い頃の自分への一言の約束（ブラウザ内のみに保存・外部送信なし）：',
      decodeBtn: '核のニーズと再養育プランを解読', resetBtn: 'リセット',
      resultBadge: 'ステップ 2 • あなたのセルフ再養育アンカー',
      letterBoxTitle: '幼い私への今日のひとこと約束',
      scriptTitle: '健やかな大人の自分による再養育メッセージ',
      stepsTitle: '今日すぐ自分を労わる 3 つのやさしい行動',
      storyBtn: '1080×1920 ケアカードを保存 (PNG)', copyBtn: '安心メッセージをコピー', shareBtn: 'ツールを共有',
      bridgeCriticTitle: 'インナー・クリティック慈悲ラボ', bridgeCriticDesc: '厳しい内なる批判の声を、穏やかな味方の声へと和らげます。',
      bridgeFlashTitle: '感情フラッシュバック・グラウンディング', bridgeFlashDesc: '古い圧倒感が押し寄せたとき、6ステップで今ここへ戻ります。',
      bridgeAttTitle: '愛着トリガー解読', bridgeAttDesc: '見捨てられ不安を、落ち着いた率直な言葉へと翻訳します。',
      faqTitle: 'よくある質問', refTitle: '心理学フレームワーク＆参考文献',
      discTitle: '編集・自己省察に関する免責事項：',
      discText: '本ガイドはスキーマ療法の知見を参考にしたセルフコンパッション教育ツールであり、医療上のトラウマ治療を代替するものではありません。',
      privacy: 'プライバシーポリシー', terms: '利用規約',
      stickyTitle: '過去の感情の波に急に飲み込まれそうですか？',
      stickySub: '6ステップ感情フラッシュバック・グラウンディングで今に戻りましょう',
      stickyBtn: '今すぐ落ち着く →',
      copied: '再養育メッセージをコピーしました！', shared: 'ツールリンクをコピーしました！', savedCard: '1080×1920 ケアカードを保存しました！',
      cardBadge: 'セルフ再養育アンカー', cardSub: '健やかな大人のケアリマインダー', cardNeedLabel: '核のニーズ', cardModeLabel: '姿勢', cardModeVal: '温かさ'
    },
    de: {
      title: 'Inneres Kind & emotionale Grundbedürfnisse | DopaBrain',
      metaDesc: 'Kostenloser 12-sprachiger Decoder für das innere Kind & emotionale Grundbedürfnisse. Erkenne das ungestillte Bedürfnis hinter heutigen Triggern und erstelle ein ruhiges Reparenting-Mikroritual lokal.',
      skip: 'Zum Innere-Kind-Decoder', back: '← Mental-Wellness-Labor', langLabel: 'Sprache:',
      kicker: 'SCHEMA- & SELBST-REPARENTING-LABOR', heroTitle: 'Inneres Kind & Grundbedürfnis-Decoder',
      heroLead: 'Starke Reaktionen im Erwachsenenalter schützen oft ein altes, ungestilltes Kindheitsbedürfnis. Wähle das emotionale Ziehen von heute, um das Grundbedürfnis darunter zu erkennen und ein ruhiges Reparenting-Ritual lokal aufzubauen.',
      chip1: '5 Grundbedürfnisse', chip2: 'Reparenting-Satz', chip3: '100 % lokal & privat',
      step1Badge: 'SCHRITT 1 • DEN EMOTIONALEN SCHMERZ UNTER DER OBERFLÄCHE BENENNEN',
      step1Title: 'Welcher vertraute Trigger oder welche Sehnsucht ist heute am lautesten?',
      step1Sub: 'Wähle das emotionale Muster, das sich im Moment am stimmigsten anfühlt.',
      letterLabel: 'Optional: 1 beruhigender Satz an dein jüngeres Ich (bleibt 100 % privat im Browser):',
      decodeBtn: 'Grundbedürfnis & Reparenting-Plan entschlüsseln', resetBtn: 'Zurücksetzen',
      resultBadge: 'SCHRITT 2 • DEIN SELBST-REPARENTING-ANKER',
      letterBoxTitle: 'Mein Ein-Satz-Versprechen an mein jüngeres Ich',
      scriptTitle: 'Fürsorgliche Aussage des gesunden Erwachsenen',
      stepsTitle: '3 sanfte Reparenting-Mikroaktionen für heute',
      storyBtn: '1080×1920 Reparenting-Karte speichern (PNG)', copyBtn: 'Zuspruch kopieren', shareBtn: 'Tool teilen',
      bridgeCriticTitle: 'Innerer-Kritiker-Mitgefühl-Labor', bridgeCriticDesc: 'Verwandle die strenge innere Stimme in einen ruhigen Verbündeten.',
      bridgeFlashTitle: 'Emotionale-Flashback-Erdung', bridgeFlashDesc: 'Geh durch 6 Gegenwarts-Schritte, wenn alte Überwältigung hochkommt.',
      bridgeAttTitle: 'Bindungs-Trigger-Decoder', bridgeAttDesc: 'Übersetze Verlustangst in klare, sichere Kommunikation.',
      faqTitle: 'Häufig gestellte Fragen', refTitle: 'Psychologische Modelle & Referenzen',
      discTitle: 'Hinweis zur Selbstreflexion:',
      discText: 'Dieser Reflexionsleitfaden ist eine pädagogische Selbstmitgefühls-Hilfe auf Basis von Schematherapie-Konzepten und ersetzt keine klinische Traumatherapie.',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen',
      stickyTitle: 'Plötzlich von einer alten Emotion überwältigt?',
      stickySub: 'Öffne unseren 6-Schritte-Begleiter zur Flashback-Erdung',
      stickyBtn: 'Jetzt erden →',
      copied: 'Reparenting-Satz kopiert!', shared: 'Tool-Link kopiert!', savedCard: '1080×1920 Reparenting-Karte gespeichert!',
      cardBadge: 'SELBST-REPARENTING-ANKER', cardSub: 'Erinnerung an gesunde Selbstfürsorge', cardNeedLabel: 'Grundbedürfnis', cardModeLabel: 'Haltung', cardModeVal: 'Wärme'
    },
    fr: {
      title: 'Décodeur Enfant Intérieur & Besoins Affectifs | DopaBrain',
      metaDesc: 'Décodeur gratuit en 12 langues de l’enfant intérieur et des besoins émotionnels fondamentaux. Identifiez le besoin sous-jacent à vos déclencheurs et créez un rituel de reparentage apaisant en local.',
      skip: 'Aller au décodeur enfant intérieur', back: '← Labo Bien-Être Mental', langLabel: 'Langue :',
      kicker: 'LABO SCHÉMAS & AUTO-REPARENTAGE', heroTitle: 'Décodeur Besoins de l’Enfant Intérieur',
      heroLead: 'Les réactions adultes intenses protègent souvent un ancien besoin d’enfance resté sans réponse. Choisissez l’élan ou la douleur présente aujourd’hui pour révéler le besoin clé et bâtir un rituel de reparentage apaisant en local.',
      chip1: '5 besoins fondamentaux', chip2: 'Phrase de reparentage', chip3: '100 % privé (local)',
      step1Badge: 'ÉTAPE 1 • IDENTIFIER LA DOULEUR ÉMOTIONNELLE SOUS LA SURFACE',
      step1Title: 'Quel déclencheur familier ou manque résonne le plus fort aujourd’hui ?',
      step1Sub: 'Sélectionnez le schéma émotionnel qui vous parle le plus en ce moment.',
      letterLabel: 'Optionnel : 1 phrase rassurante à votre jeune moi (100 % privée dans votre navigateur) :',
      decodeBtn: 'Décoder le besoin & créer mon plan de reparentage', resetBtn: 'Réinitialiser',
      resultBadge: 'ÉTAPE 2 • VOTRE ANCRE D’AUTO-REPARENTAGE',
      letterBoxTitle: 'Ma promesse en une ligne à mon jeune moi',
      scriptTitle: 'Déclaration de reparentage de l’adulte sain',
      stepsTitle: '3 micro-actions douces de reparentage aujourd’hui',
      storyBtn: 'Enregistrer la carte 1080×1920 (PNG)', copyBtn: 'Copier le message', shareBtn: 'Partager l’outil',
      bridgeCriticTitle: 'Labo Compassion & Critique Intérieur', bridgeCriticDesc: 'Adoucissez la voix intérieure sévère pour en faire une alliée stable.',
      bridgeFlashTitle: 'Ancrage Flashback Émotionnel', bridgeFlashDesc: 'Suivez 6 étapes d’ancrage dans le présent lorsqu’une vague ancienne surgit.',
      bridgeAttTitle: 'Décodeur Déclencheurs d’Attachement', bridgeAttDesc: 'Traduisez la peur de l’abandon en communication claire et apaisée.',
      faqTitle: 'Questions fréquentes', refTitle: 'Cadres psychologiques & références',
      discTitle: 'Avertissement éditorial d’autoréflexion :',
      discText: 'Ce guide est un outil éducatif d’autocompassion inspiré de la thérapie des schémas, et ne remplace pas une psychothérapie clinique du trauma.',
      privacy: 'Confidentialité', terms: 'Conditions',
      stickyTitle: 'Submergé(e) soudainement par une émotion ancienne ?',
      stickySub: 'Ouvrez notre compagnon d’ancrage en 6 étapes pour revenir au présent',
      stickyBtn: 'S’ancrer maintenant →',
      copied: 'Phrase de reparentage copiée !', shared: 'Lien de l’outil copié !', savedCard: 'Carte de reparentage 1080×1920 enregistrée !',
      cardBadge: 'ANCRE D’AUTO-REPARENTAGE', cardSub: 'Rappel de soin de l’adulte sain', cardNeedLabel: 'Besoin clé', cardModeLabel: 'Posture', cardModeVal: 'Chaleur'
    },
    es: { title: 'Decodificador de Niño Interior y Necesidades Emocionales | DopaBrain', heroTitle: 'Decodificador de Niño Interior', decodeBtn: 'Decodificar Necesidad y Plan', back: '← Laboratorio Mental' },
    pt: { title: 'Decodificador da Criança Interior e Necessidades | DopaBrain', heroTitle: 'Decodificador da Criança Interior', decodeBtn: 'Decodificar Necessidade', back: '← Laboratório Mental' },
    ru: { title: 'Декодер Внутреннего Ребёнка и Базовых Потребностей | DopaBrain', heroTitle: 'Потребности Внутреннего Ребёнка', decodeBtn: 'Расшифровать потребность', back: '← Лаборатория баланса' },
    hi: { title: 'इनर चाइल्ड और मूल भावनात्मक आवश्यकता डिकोडर | DopaBrain', heroTitle: 'इनर चाइल्ड डिकोडर', decodeBtn: 'मूल आवश्यकता और प्लान देखें', back: '← मानसिक स्वास्थ्य लैब' },
    id: { title: 'Dekoder Inner Child & Kebutuhan Emosional Inti | DopaBrain', heroTitle: 'Dekoder Kebutuhan Inner Child', decodeBtn: 'Buka Rencana Reparenting', back: '← Lab Kesehatan Mental' },
    tr: { title: 'İçsel Çocuk ve Temel Duygusal İhtiyaç Çözücü | DopaBrain', heroTitle: 'İçsel Çocuk İhtiyaç Çözücü', decodeBtn: 'Temel İhtiyacı ve Planı Gör', back: '← Zihin Sağlığı Laboratuvarı' }
  };

  var NEEDS = [
    {
      id: 'safety', emoji: '🏠',
      en: {
        name: 'Walking on Eggshells / Hypervigilance',
        sub: 'Bracing for sudden anger, change, or something going wrong',
        title: 'Core Need: Predictable Safety & Steadiness',
        desc: 'When early environments felt unpredictable, your nervous system learned to stay on guard 24/7. Today, adult you can offer structure and steady safety.',
        script: '"We are safe in this room right now. I am an adult with choices, and I do not have to scan everyone’s mood to survive."',
        steps: ['Create one tiny predictable anchor today (warm tea, tidy corner, calm playlist).', 'Remind yourself of 2 adult freedoms you have now that younger you did not.', 'Step away politely from chaotic conversations instead of freezing in place.']
      },
      ko: {
        name: '늘 눈치 보고 긴장하는 불안 (예측 가능성 부족)',
        sub: '갑작스러운 화·변화·비난이 올까 봐 늘 경계 태세 유지',
        title: '핵심 욕구: 예측 가능한 안전감과 평온',
        desc: '어린 시절 환경이 불안정했을수록 신경계는 24시간 경계하는 습관을 들입니다. 지금의 어른 자아는 스스로에게 예측 가능한 안전과 일상을 줄 수 있습니다.',
        script: '"지금 이 공간은 안전해. 나는 선택권이 있는 어른이고, 더 이상 주변 눈치를 보며 버틸 필요가 없어."',
        steps: ['오늘 예측 가능한 작은 안정 루틴 1가지(따뜻한 차, 정돈된 책상)를 챙기세요.', '어린 시절엔 없었지만 지금 어른인 나에게 있는 선택권 2가지를 떠올리세요.', '불안정한 분위기가 감지되면 얼어붙지 말고 잠시 자리를 피하는 권한을 쓰세요.']
      },
      zh: {
        name: '如履薄冰 / 过度警觉',
        sub: '总是防备他人突然发火、变故或哪件事出错',
        title: '核心需求：可预测的安全感与安稳',
        desc: '当早期成长环境充满不确定时，神经系统便学会了全天保持警戒。如今成年后的你，可以主动为自己建立可预期的规律与安全。',
        script: '“我们现在在这个房间里是安全的。我是拥有选择权的成年人，不需要再靠揣摩每个人的脸色来生存。”',
        steps: ['今天为自己创造一个可预测的小安定锚点（一杯热茶、整洁角落或舒缓音乐）。', '提醒自己年少时没有、而如今作为成年人已拥有的 2 项自由。', '察觉混乱氛围时，礼貌转身离开，不再僵在原地硬撑。']
      },
      ja: {
        name: '顔色をうかがう過覚醒・緊張',
        sub: '突然の怒りや変化、トラブルに常に身構えてしまう',
        title: '核となるニーズ：予測できる安心感と安定',
        desc: '幼い頃の環境が予測不能だったほど、神経系は24時間見張り番を続けます。今の大人であるあなたが、自分自身に安定した日常と安全を与えられます。',
        script: '「今いるこの部屋は安全だよ。私は選択肢を持つ大人で、生き延びるために周囲の機嫌を見張り続けなくていい。」',
        steps: ['今日、予測できる小さな安心アンカーを1つ作る（温かいお茶、整った机、落ち着いた音楽）。', '幼い頃にはなかった、今の大人としての自由を2つ思い出す。', '不穏な空気を感じたら、凍りつかずに丁寧にその場から距離を取る。']
      },
      de: {
        name: 'Auf rohen Eiern gehen / Hypervigilanz',
        sub: 'Ständiges Wappnen gegen plötzliche Wut, Wechsel oder Fehler',
        title: 'Grundbedürfnis: Verlässliche Sicherheit & Ruhe',
        desc: 'War das frühe Umfeld unberechenbar, lernte dein Nervensystem rund um die Uhr auf der Hut zu sein. Heute kannst du als Erwachsener selbst Struktur und Sicherheit geben.',
        script: '„Wir sind jetzt in diesem Raum sicher. Ich bin erwachsen, habe Wahlmöglichkeiten und muss nicht mehr jedermanns Stimmung scannen, um zu überleben.“',
        steps: ['Schaffe heute einen kleinen verlässlichen Anker (warmer Tee, ruhige Ecke, sanfte Playlist).', 'Erinnere dich an 2 Freiheiten, die du heute als Erwachsener hast.', 'Zieh dich freundlich aus chaotischen Gesprächen zurück, statt zu erstarren.']
      },
      fr: {
        name: 'Marcher sur des œufs / Hypervigilance',
        sub: 'Guetter une colère soudaine, un imprévu ou une erreur',
        title: 'Besoin clé : Sécurité prévisible & stabilité',
        desc: 'Quand l’environnement précoce semblait imprévisible, le système nerveux restait en alerte 24h/24. Aujourd’hui, votre adulte sain peut offrir cadre et sécurité fiable.',
        script: '« Nous sommes en sécurité dans cette pièce maintenant. Je suis adulte avec des choix, et je n’ai plus à scruter l’humeur des autres pour survivre. »',
        steps: ['Créez aujourd’hui un petit repère prévisible (tisane chaude, coin rangé, musique douce).', 'Rappelez-vous 2 libertés d’adulte dont votre jeune moi ne disposait pas.', 'Éloignez-vous poliment des échanges chaotiques au lieu de figer sur place.']
      },
      es: {
        name: 'Caminar sobre cáscaras / Hipervigilancia',
        sub: 'Estar en guardia ante un enfado repentino, cambios o errores',
        title: 'Necesidad clave: Seguridad predecible y estabilidad',
        desc: 'Cuando tu entorno temprano fue impredecible, tu sistema nervioso aprendió a vigilar las 24 horas. Hoy, tu yo adulto puede darte estructura y calma.',
        script: '«Ahora mismo estamos seguros en este lugar. Soy un adulto con opciones y no necesito vigilar el humor de todos para sobrevivir.»',
        steps: ['Crea hoy un pequeño ancla predecible (té caliente, rincón ordenado, música suave).', 'Recuérdate 2 libertades reales que hoy tienes como adulto.', 'Aléjate con calma de conversaciones caóticas en vez de quedarte congelado.']
      },
      pt: {
        name: 'Pisar em ovos / Hipervigilância',
        sub: 'Ficar em alerta constante para raiva repentina, mudanças ou erros',
        title: 'Necessidade central: Segurança previsível e constância',
        desc: 'Quando o ambiente inicial era imprevisível, seu sistema nervoso aprendeu a ficar em guarda 24h. Hoje seu eu adulto pode oferecer estrutura e calma.',
        script: '“Estamos seguros neste ambiente agora. Sou um adulto com escolhas e não preciso monitorar o humor de todos para sobreviver.”',
        steps: ['Crie hoje uma pequena âncora previsível (chá quente, canto tranquilo, playlist calma).', 'Lembre-se de 2 liberdades adultas que você tem hoje.', 'Afaste-se com educação de conversas caóticas em vez de congelar.']
      },
      es: {
        name: 'Caminar sobre cáscaras / Hipervigilancia',
        sub: 'Estar en guardia ante un enfado repentino, cambios o errores',
        title: 'Necesidad clave: Seguridad predecible y estabilidad',
        desc: 'Cuando tu entorno temprano fue impredecible, tu sistema nervioso aprendió a vigilar las 24 horas. Hoy, tu yo adulto puede darte estructura y calma.',
        script: '«Ahora mismo estamos seguros en este lugar. Soy un adulto con opciones y no necesito vigilar el humor de todos para sobrevivir.»',
        steps: ['Crea hoy un pequeño ancla predecible (té caliente, rincón ordenado, música suave).', 'Recuérdate 2 libertades reales que hoy tienes como adulto.', 'Aléjate con calma de conversaciones caóticas en vez de quedarte congelado.']
      },
      pt: {
        name: 'Pisar em ovos / Hipervigilância',
        sub: 'Ficar em alerta constante para raiva repentina, mudanças ou erros',
        title: 'Necessidade central: Segurança previsível e constância',
        desc: 'Quando o ambiente inicial era imprevisível, seu sistema nervoso aprendeu a ficar em guarda 24h. Hoje seu eu adulto pode oferecer estrutura e calma.',
        script: '“Estamos seguros neste ambiente agora. Sou um adulto com escolhas e não preciso monitorar o humor de todos para sobreviver.”',
        steps: ['Crie hoje uma pequena âncora previsível (chá quente, canto tranquilo, playlist calma).', 'Lembre-se de 2 liberdades adultas que você tem hoje.', 'Afaste-se com educação de conversas caóticas em vez de congelar.']
      }
    },
    {
      id: 'seen', emoji: '👂',
      en: {
        name: 'Feeling Invisible or Unheard',
        sub: 'Swallowing feelings because "nobody really cares anyway"',
        title: 'Core Need: Being Seen, Heard & Validated',
        desc: 'Growing up around distracted or dismissive caregivers teaches you to hide your voice. Healing starts when you stop dismissing your own feelings first.',
        script: '"My feelings make sense, even if someone else is too busy to notice. I am listening to myself today."',
        steps: ['Name your exact emotion aloud without adding "but I shouldn’t feel this way."', 'Share one honest preference today—even small (food, pace, schedule).', 'Invest energy in people who ask follow-up questions and listen back.']
      },
      ko: {
        name: '내 마음을 아무도 몰라주는 외로움 (경청·공감 부족)',
        sub: '"말해봤자 소용없어"라며 속으로 감정을 삼켜버림',
        title: '핵심 욕구: 진심으로 보이고 이해받고 싶음',
        desc: '내 감정이 자주 무시당했던 기억은 스스로도 내 마음을 축소하게 만듭니다. 치유는 내가 먼저 내 감정에 고개를 끄덕여 주는 순간 시작됩니다.',
        script: '"다른 사람이 몰라줘도 내 감정은 충분히 그럴 만한 이유가 있어. 오늘 내가 먼저 내 이야기를 끝까지 들어줄게."',
        steps: ['"이러면 안 되는데"를 붙이지 말고 지금 감정을 그대로 이름 불러 주세요.', '오늘 아주 작은 선호 1가지(메뉴·시간·속도)를 솔직히 말해 보세요.', '내 이야기를 진심으로 되묻고 들어주는 사람과 시간을 보내세요.']
      },
      zh: {
        name: '觉得自己隐形或不被听见',
        sub: '习惯吞下感受，觉得“反正也没人在乎”',
        title: '核心需求：被真正看见、倾听与认可',
        desc: '在分心或轻视感受的照料环境中长大，会让人习惯藏起自己的声音。疗愈始于你自己不再先否定自己的感受。',
        script: '“就算别人太忙没留意，我的感受依然合情合理。今天我会先认真倾听我自己。”',
        steps: ['大声叫出你此刻真实的情绪名称，不要加上“我不该这样想”。', '今天表达一个真实的微小偏好（饮食、节奏或安排）。', '把精力留给愿意追问、也会认真回听你说话的人。']
      },
      ja: {
        name: '透明人間のように感じる・聴いてもらえない',
        sub: '「どうせ誰も気にしていない」と本音を飲み込んでしまう',
        title: '核となるニーズ：見てもらい、聴いてもらい、肯定されること',
        desc: '余裕のない環境で育つと、自分の声を引っ込める癖がつきます。回復は、まず自分自身が自分の感情を切り捨てないことから始まります。',
        script: '「誰かが忙しくて気づけなくても、私の感情にはちゃんと意味がある。今日は私自身が私の話を聴くよ。」',
        steps: ['「こんな風に思うべきじゃない」を付けず、今の感情にそのまま名前をつけて声に出す。', '小さな好み（食事・ペース・予定）を今日ひとつだけ正直に伝えてみる。', '話を遮らず問い返して耳を傾けてくれる人との時間を大切にする。']
      },
      de: {
        name: 'Sich unsichtbar oder ungehört fühlen',
        sub: 'Gefühle herunterschlucken, weil es „eh niemanden interessiert“',
        title: 'Grundbedürfnis: Gesehen, gehört & bestätigt werden',
        desc: 'Wer neben abgelenkten Bezugspersonen aufwächst, lernt, die eigene Stimme zu verstecken. Heilung beginnt dort, wo du deine Gefühle selbst nicht mehr abwertest.',
        script: '„Meine Gefühle ergeben Sinn, auch wenn andere gerade zu beschäftigt sind. Heute höre ich mir selbst aufmerksam zu.“',
        steps: ['Benenne dein genaues Gefühl laut, ohne „aber ich dürfte das nicht fühlen“ anzuhängen.', 'Äußere heute eine kleine ehrliche Vorliebe (Essen, Tempo, Zeitplan).', 'Investiere Energie in Menschen, die nachfragen und wirklich zuhören.']
      },
      fr: {
        name: 'Se sentir invisible ou inécouté(e)',
        sub: 'Ravaler ses émotions en pensant « de toute façon personne n’écoute »',
        title: 'Besoin clé : Être vu(e), entendu(e) & validé(e)',
        desc: 'Grandir près de figures distraites ou fermées apprend à taire sa voix. La réparation commence quand vous cessez de minimiser vos propres émotions.',
        script: '« Mes émotions ont du sens, même si quelqu’un d’autre est trop occupé pour les voir. Aujourd’hui, je m’écoute vraiment. »',
        steps: ['Nommez votre émotion à voix haute sans ajouter « je ne devrais pas ressentir ça ».', 'Exprimez aujourd’hui une petite préférence sincère (repas, rythme, horaire).', 'Accordez votre énergie aux personnes qui posent des questions et écoutent en retour.']
      },
      es: {
        name: 'Sentirse invisible o no escuchado',
        sub: 'Tragarse lo que sientes pensando “total, a nadie le importa”',
        title: 'Necesidad clave: Ser visto, escuchado y validado',
        desc: 'Crecer junto a cuidadores distraídos o invalidantes enseña a esconder tu voz. La sanación empieza cuando dejas de invalidar tus propios sentimientos.',
        script: '«Mis emociones tienen sentido, incluso si otros están demasiado ocupados para notarlas. Hoy me escucho a mí mismo con atención.»',
        steps: ['Nombra en voz alta tu emoción exacta sin añadir “pero no debería sentirme así”.', 'Expresa hoy una preferencia honesta pequeña (comida, ritmo u horario).', 'Invierte energía en personas que preguntan y te escuchan de verdad.']
      },
      pt: {
        name: 'Sentir-se invisível ou não ouvido',
        sub: 'Engolir emoções pensando “ninguém se importa mesmo”',
        title: 'Necessidade central: Ser visto, ouvido e validado',
        desc: 'Crescer perto de cuidadores distraídos ensina a esconder sua voz. A cura começa quando você para de invalidar seus próprios sentimentos primeiro.',
        script: '“Minhas emoções fazem sentido, mesmo quando outros estão ocupados demais para notar. Hoje eu me escuto com atenção.”',
        steps: ['Nomeie em voz alta sua emoção exata sem acrescentar “mas eu não deveria sentir isso”.', 'Compartilhe hoje uma preferência sincera pequena (comida, ritmo ou horário).', 'Invista energia em pessoas que fazem perguntas e escutam de volta.']
      },
      es: {
        name: 'Sentirse invisible o no escuchado',
        sub: 'Tragarse lo que sientes pensando “total, a nadie le importa”',
        title: 'Necesidad clave: Ser visto, escuchado y validado',
        desc: 'Crecer junto a cuidadores distraídos o invalidantes enseña a esconder tu voz. La sanación empieza cuando dejas de invalidar tus propios sentimientos.',
        script: '«Mis emociones tienen sentido, incluso si otros están demasiado ocupados para notarlas. Hoy me escucho a mí mismo con atención.»',
        steps: ['Nombra en voz alta tu emoción exacta sin añadir “pero no debería sentirme así”.', 'Expresa hoy una preferencia honesta pequeña (comida, ritmo u horario).', 'Invierte energía en personas que preguntan y te escuchan de verdad.']
      },
      pt: {
        name: 'Sentir-se invisível ou não ouvido',
        sub: 'Engolir emoções pensando “ninguém se importa mesmo”',
        title: 'Necessidade central: Ser visto, ouvido e validado',
        desc: 'Crescer perto de cuidadores distraídos ensina a esconder sua voz. A cura começa quando você para de invalidar seus próprios sentimentos primeiro.',
        script: '“Minhas emoções fazem sentido, mesmo quando outros estão ocupados demais para notar. Hoje eu me escuto com atenção.”',
        steps: ['Nomeie em voz alta sua emoção exata sem acrescentar “mas eu não deveria sentir isso”.', 'Compartilhe hoje uma preferência sincera pequena (comida, ritmo ou horário).', 'Invista energia em pessoas que fazem perguntas e escutam de volta.']
      }
    },
    {
      id: 'rest', emoji: '🛋️',
      en: {
        name: 'Guilt Whenever You Rest or Play',
        sub: 'Feeling worthy only when productive, helpful, or achieving',
        title: 'Core Need: Unconditional Worth & Playfulness',
        desc: 'When praise only arrived after high performance, rest starts feeling dangerous. You are a human being, not a productivity machine.',
        script: '"I do not have to earn my right to breathe, rest, or enjoy 20 minutes of pointless joy today."',
        steps: ['Schedule 15 guilt-free minutes doing something purely fun with zero metrics.', 'Notice the urge to "make it productive" and smile at it gently without obeying.', 'Treat sleep and meals as baseline care, never rewards to earn.']
      },
      ko: {
        name: '쉬거나 놀 때 밀려오는 죄책감 (조건부 사랑)',
        sub: '성과를 내거나 남을 도울 때만 존재 가치가 있다고 느껴짐',
        title: '핵심 욕구: 조건 없는 가치와 쉴 권리',
        desc: '칭찬이 늘 성적이나 성과 뒤에만 따라왔다면, 쉬는 순간조차 불안해집니다. 휴식은 게으름이 아니라 존재의 기본 권리입니다.',
        script: '"나는 완전히 지칠 때까지 증명해야만 쉴 수 있는 사람이 아니야. 오늘 아무 쓸모없어도 즐거운 20분을 허락해."',
        steps: ['성과·기록·효율과 완전히 무관한 즐거운 15분을 오늘 일정에 넣으세요.', '"이 시간에 생산적인 걸 해야지"라는 목소리가 올라오면 부드럽게 넘기세요.', '휴식과 식사를 보상이 아니라 기본 돌봄으로 대하세요.']
      },
      zh: {
        name: '一休息或玩乐就感到内疚',
        sub: '觉得只有高效工作、帮人或取得成就时才配被爱',
        title: '核心需求：无条件价值感与轻松玩耍的权利',
        desc: '如果赞美只发生在表现优异之后，休息就会像危险一样让人不安。你是活生生的人，不是产出机器。',
        script: '“我不需要靠拼命表现来换取呼吸、休息或享受20分钟纯粹快乐的权利。”',
        steps: ['安排 15 分钟毫不内疚、完全没有指标的纯享乐趣时间。', '察觉“干脆顺便提升效率”的念头时，微笑看一眼即可，不必照做。', '把睡眠和吃饭当作基本照顾，而不是必须赢得的奖励。']
      },
      ja: {
        name: '休んだり遊んだりすると罪悪感が湧く',
        sub: '成果を出したり誰かの役に立っている時しか価値を感じられない',
        title: '核となるニーズ：無条件の自己価値と遊び心',
        desc: '高い成果の後にしか褒められなかった経験があると、休むこと自体が危険に感じられます。あなたは人間であって生産機械ではありません。',
        script: '「私は呼吸したり休んだり、今日20分ただ楽しく過ごしたりする権利を、努力で稼ぐ必要はない。」',
        steps: ['評価も数値も一切ない、純粋に楽しいだけの15分を罪悪感なしで予定に入れる。', '「生産的にしなきゃ」という焦りが出ても、優しく微笑んでやり過ごす。', '睡眠や食事を「ご褒美」ではなく基本的なケアとして扱う。']
      },
      de: {
        name: 'Schuldgefühle beim Ausruhen oder Spielen',
        sub: 'Sich nur wertvoll fühlen, wenn man produktiv oder nützlich ist',
        title: 'Grundbedürfnis: Bedingungsloser Wert & Leichtigkeit',
        desc: 'Gab es Lob nur nach Leistung, fühlt sich Pause schnell bedrohlich an. Du bist ein Mensch, keine Produktivitätsmaschine.',
        script: '„Ich muss mir das Recht zu atmen, zu ruhen oder heute 20 Minuten zweckfreie Freude zu genießen nicht verdienen.“',
        steps: ['Plane 15 schuldfreie Minuten für etwas rein Schönes ohne jedes Messziel ein.', 'Bemerke den Drang, es „produktiv zu machen“, und lächle ihn sanft weg.', 'Behandle Schlaf und Essen als Grundpflege, niemals als zu verdienende Belohnung.']
      },
      fr: {
        name: 'Culpabilité dès qu’on se repose ou s’amuse',
        sub: 'Ne se sentir digne que lorsqu’on est utile ou performant(e)',
        title: 'Besoin clé : Valeur inconditionnelle & jeu libre',
        desc: 'Lorsque les éloges ne venaient qu’après la performance, le repos semble suspect. Vous êtes un être humain, pas une machine à produire.',
        script: '« Je n’ai pas à mériter mon droit de respirer, de me reposer ou de savourer 20 minutes de joie gratuite aujourd’hui. »',
        steps: ['Bloquez 15 minutes sans culpabilité dédiées au pur plaisir, sans aucun objectif.', 'Repérez l’envie de « rentabiliser » ce moment et laissez-la passer doucement.', 'Traitez sommeil et repas comme des soins de base, jamais comme des récompenses.']
      },
      es: {
        name: 'Culpa cada vez que descansas o disfrutas',
        sub: 'Sentirte valioso solo cuando eres productivo o útil',
        title: 'Necesidad clave: Valor incondicional y juego libre',
        desc: 'Si el elogio solo llegaba tras rendir al máximo, descansar se siente peligroso. Eres un ser humano, no una máquina de productividad.',
        script: '«No tengo que ganarme el derecho a respirar, descansar ni disfrutar hoy 20 minutos de alegría sin motivo.»',
        steps: ['Reserva 15 minutos sin culpa para algo puramente divertido y sin métricas.', 'Nota el impulso de “volverlo productivo” y déjalo pasar sin obedecerlo.', 'Trata dormir y comer como cuidado básico, jamás como premios por merecer.']
      },
      pt: {
        name: 'Culpa sempre que descansa ou se diverte',
        sub: 'Sentir valor apenas quando é produtivo, útil ou eficiente',
        title: 'Necessidade central: Valor incondicional e leveza',
        desc: 'Quando elogios só vinham após alto desempenho, descansar parece arriscado. Você é um ser humano, não uma máquina de produtividade.',
        script: '“Não preciso merecer o direito de respirar, descansar ou aproveitar hoje 20 minutos de alegria sem objetivo.”',
        steps: ['Separe 15 minutos sem culpa para algo puramente agradável e sem métricas.', 'Perceba o impulso de “tornar útil” e deixe-o passar sem obedecer.', 'Trate sono e refeições como cuidado básico, nunca como recompensa.']
      },
      es: {
        name: 'Culpa cada vez que descansas o disfrutas',
        sub: 'Sentirte valioso solo cuando eres productivo o útil',
        title: 'Necesidad clave: Valor incondicional y juego libre',
        desc: 'Si el elogio solo llegaba tras rendir al máximo, descansar se siente peligroso. Eres un ser humano, no una máquina de productividad.',
        script: '«No tengo que ganarme el derecho a respirar, descansar ni disfrutar hoy 20 minutos de alegría sin motivo.»',
        steps: ['Reserva 15 minutos sin culpa para algo puramente divertido y sin métricas.', 'Nota el impulso de “volverlo productivo” y déjalo pasar sin obedecerlo.', 'Trata dormir y comer como cuidado básico, jamás como premios por merecer.']
      },
      pt: {
        name: 'Culpa sempre que descansa ou se diverte',
        sub: 'Sentir valor apenas quando é produtivo, útil ou eficiente',
        title: 'Necessidade central: Valor incondicional e leveza',
        desc: 'Quando elogios só vinham após alto desempenho, descansar parece arriscado. Você é um ser humano, não uma máquina de produtividade.',
        script: '“Não preciso merecer o direito de respirar, descansar ou aproveitar hoje 20 minutos de alegria sem objetivo.”',
        steps: ['Separe 15 minutos sem culpa para algo puramente agradável e sem métricas.', 'Perceba o impulso de “tornar útil” e deixe-o passar sem obedecer.', 'Trate sono e refeições como cuidado básico, nunca como recompensa.']
      }
    },
    {
      id: 'belonging', emoji: '🤝',
      en: {
        name: 'Fear of Being "Too Much" or Left Behind',
        sub: 'Shrinking yourself or over-giving to keep people close',
        title: 'Core Need: Unconditional Belonging',
        desc: 'Authentic connection cannot grow where you have to wear a mask. Shrinking yourself only leaves you lonely inside crowded rooms.',
        script: '"The right people will not leave when I am honest. I do not have to shrink myself to keep love."',
        steps: ['Stop over-apologizing once today when you did nothing wrong.', 'Recall 1 person or community where you felt relaxed being yourself.', 'Remember: healthy disagreement does not equal abandonment.']
      },
      ko: {
        name: '"내가 부담스러울까 봐" 버려질 두려움 (소속감)',
        sub: '관계가 끊어질까 봐 나를 숨기고 과도하게 맞춰줌',
        title: '핵심 욕구: 있는 그대로 받아들여지는 소속감',
        desc: '가면을 써야만 유지되는 관계는 곁에 사람이 있어도 마음을 외롭게 만듭니다. 진짜 소속감은 나를 숨기지 않을 때 시작됩니다.',
        script: '"내가 솔직해졌다고 떠날 관계라면 억지로 붙잡을 필요가 없어. 사랑받기 위해 나를 작게 줄이지 않아도 돼."',
        steps: ['잘못한 일이 없는데 습관적으로 "미안해"라고 말하는 횟수를 오늘 1번 줄이세요.', '가장 편안하게 나다웠던 사람이나 공간을 떠올리며 감각을 기억하세요.', '건강한 의견 차이는 곧바로 버림받음을 뜻하지 않는다는 걸 되뇌세요.']
      },
      zh: {
        name: '害怕自己“太麻烦”或被抛下',
        sub: '通过委屈自己或过度付出来留住他人',
        title: '核心需求：无条件的归属与接纳',
        desc: '必须戴上面具才能维系的关系，只会让你在人群中更孤单。真正的归属感来自你不再刻意缩小自己。',
        script: '“真正对的人不会因为我坦诚就离开。我不需要委屈缩小自己来换取爱。”',
        steps: ['今天在没有做错事的情况下，主动少说一次习惯性的“抱歉”。', '回想 1 位曾让你感到做自己很放松的人或社群。', '记住：健康的分歧不等于被抛弃。']
      },
      ja: {
        name: '「重荷かも」と見捨てられる不安',
        sub: '人に嫌われないよう自分を小さく見せ、尽くしすぎてしまう',
        title: '核となるニーズ：ありのまま受け入れられる所属感',
        desc: '仮面をかぶり続けないと保てない関係では、人の輪の中にいても孤独が残ります。本当の安心感は、自分を小さくしなくていい場所から育ちます。',
        script: '「正直な自分を出しただけで去っていく人を無理につなぎ止めなくていい。愛されるために自分を縮めなくていいんだよ。」',
        steps: ['悪いことをしていないのに癖で謝ってしまう回数を今日 1 回だけ減らす。', '自然体でいられた相手や場所を 1 つ思い出し、その感覚を確かめる。', '健やかな意見の違いは「見捨てられること」と同じではないと思い出す。']
      },
      de: {
        name: 'Angst, „zu viel“ zu sein oder verlassen zu werden',
        sub: 'Sich klein machen oder übergeben, um Nähe zu sichern',
        title: 'Grundbedürfnis: Bedingungslose Zugehörigkeit',
        desc: 'Echte Verbundenheit wächst nicht hinter einer Maske. Wer sich ständig klein macht, bleibt selbst in vollen Räumen einsam.',
        script: '„Die richtigen Menschen bleiben, wenn ich ehrlich bin. Ich muss mich nicht klein machen, um geliebt zu werden.“',
        steps: ['Verzichte heute einmal auf eine automatische Entschuldigung, wenn du nichts falsch gemacht hast.', 'Erinnere dich an 1 Person oder Gruppe, bei der du entspannt du selbst sein konntest.', 'Merke dir: Ein gesundes Nein oder ein Widerspruch bedeutet kein Verlassenwerden.']
      },
      fr: {
        name: 'Peur d’être « trop » ou d’être abandonné(e)',
        sub: 'Se rapetisser ou trop donner pour garder les proches près de soi',
        title: 'Besoin clé : Appartenance inconditionnelle',
        desc: 'Le lien authentique ne peut pas grandir derrière un masque. Se diminuer laisse souvent seul(e) même dans une pièce remplie.',
        script: '« Les bonnes personnes ne partiront pas si je suis sincère. Je n’ai pas à me rétrécir pour garder l’affection. »',
        steps: ['Évitez aujourd’hui une excuse réflexe alors que vous n’avez rien fait de mal.', 'Rappelez-vous 1 personne ou communauté avec qui vous vous sentiez libre d’être vous-même.', 'Rappelez-vous : un désaccord sain n’équivaut pas à un abandon.']
      },
      es: {
        name: 'Miedo a ser “demasiado” o quedar atrás',
        sub: 'Achicarte o dar de más para mantener cerca a la gente',
        title: 'Necesidad clave: Pertenencia incondicional',
        desc: 'La conexión auténtica no crece bajo una máscara. Hacerte pequeño solo te deja sintiéndote solo incluso en habitaciones llenas.',
        script: '«Las personas correctas no se irán cuando sea honesto. No tengo que encogerme para conservar el cariño.»',
        steps: ['Evita hoy una disculpa automática cuando no hiciste nada malo.', 'Recuerda 1 persona o comunidad donde te sentiste relajado siendo tú.', 'Recuerda: un desacuerdo sano no significa abandono.']
      },
      pt: {
        name: 'Medo de ser “demais” ou ser deixado para trás',
        sub: 'Se diminuir ou se doar em excesso para manter pessoas por perto',
        title: 'Necessidade central: Pertencimento incondicional',
        desc: 'Conexão autêntica não cresce atrás de máscaras. Encolher-se apenas deixa você solitário mesmo em salas cheias.',
        script: '“As pessoas certas não vão embora quando eu for sincero. Não preciso me diminuir para manter afeto.”',
        steps: ['Evite hoje um pedido de desculpas automático quando não errou em nada.', 'Lembre-se de 1 pessoa ou grupo onde pôde ser você mesmo com leveza.', 'Lembre-se: discordância saudável não significa abandono.']
      },
      es: {
        name: 'Miedo a ser “demasiado” o quedar atrás',
        sub: 'Achicarte o dar de más para mantener cerca a la gente',
        title: 'Necesidad clave: Pertenencia incondicional',
        desc: 'La conexión auténtica no crece bajo una máscara. Hacerte pequeño solo te deja sintiéndote solo incluso en habitaciones llenas.',
        script: '«Las personas correctas no se irán cuando sea honesto. No tengo que encogerme para conservar el cariño.»',
        steps: ['Evita hoy una disculpa automática cuando no hiciste nada malo.', 'Recuerda 1 persona o comunidad donde te sentiste relajado siendo tú.', 'Recuerda: un desacuerdo sano no significa abandono.']
      },
      pt: {
        name: 'Medo de ser “demais” ou ser deixado para trás',
        sub: 'Se diminuir ou se doar em excesso para manter pessoas por perto',
        title: 'Necessidade central: Pertencimento incondicional',
        desc: 'Conexão autêntica não cresce atrás de máscaras. Encolher-se apenas deixa você solitário mesmo em salas cheias.',
        script: '“As pessoas certas não vão embora quando eu for sincero. Não preciso me diminuir para manter afeto.”',
        steps: ['Evite hoje um pedido de desculpas automático quando não errou em nada.', 'Lembre-se de 1 pessoa ou grupo onde pôde ser você mesmo com leveza.', 'Lembre-se: discordância saudável não significa abandono.']
      }
    },
    {
      id: 'autonomy', emoji: '🧭',
      en: {
        name: 'Second-Guessing Every Choice',
        sub: 'Seeking constant permission or fearing disappointing authority',
        title: 'Core Need: Trusting Your Own Autonomy',
        desc: 'Over-controlling environments make self-trust feel risky. Building autonomy starts with making small choices and honoring them without polling five people.',
        script: '"I am allowed to choose what fits my life—even if someone else would choose differently."',
        steps: ['Make 1 small decision today without asking anyone else for validation.', 'Remind yourself: a small mistake is reversible feedback, not catastrophe.', 'Notice what YOU actually want before checking what others expect.']
      },
      ko: {
        name: '내 선택을 믿지 못하고 자꾸 흔들림 (자율성)',
        sub: '스스로 결정하고도 남의 허락이나 확신이 없으면 불안함',
        title: '핵심 욕구: 나만의 판단과 자율성 신뢰',
        desc: '지나친 간섭이나 통제 속에서 자랐다면 스스로 결정하는 일 자체가 낯설고 두렵습니다. 작은 결정 하나를 내 감각대로 지키며 자기 신뢰를 쌓아보세요.',
        script: '"다른 사람 기준과 달라도 내 삶에 맞는 선택을 내릴 권리가 내게 있어. 내 판단을 믿어볼게."',
        steps: ['오늘 작은 결정 1가지는 누구에게도 묻지 않고 내 감각만으로 선택해 보세요.', '작은 시행착오는 치명적 실패가 아니라 수정 가능한 경험임을 기억하세요.', '남의 기대를 확인하기 전에 "나는 뭘 원하지?"를 먼저 10초 물어보세요.']
      },
      zh: {
        name: '反复怀疑自己的每一个决定',
        sub: '总需要他人许可，或害怕让权威人物失望',
        title: '核心需求：信任自己的自主判断力',
        desc: '在过度控制的环境中成长，会让人觉得相信自己很危险。建立自主感可以从不问别人、自己做一次小决定开始。',
        script: '“即使别人会做出不同选择，我也有权选择真正适合我生活的那一条路。”',
        steps: ['今天独立做出 1 个小决定，不去向任何人寻求确认。', '提醒自己：小失误只是可调整的反馈，不是灾难。', '在关心别人的期待前，先用 10 秒问问自己：“我真正想要什么？”']
      },
      ja: {
        name: '自分の選択を信じられず何度も迷う',
        sub: '誰かの許可を求め続けたり、権威を失望させるのを恐れる',
        title: '核となるニーズ：自分自身の自律性と判断への信頼',
        desc: '過干渉な環境では、自分の判断を信じることが危険に感じられがちです。誰にも相談せず小さな選択を守ることから自律心は育ちます。',
        script: '「誰かが別の選択をするとしても、私には自分の人生に合う道を選ぶ権利がある。」',
        steps: ['今日、誰にも確認せず自分の感覚だけで小さな決断を 1 つ下す。', '小さな失敗は大惨事ではなく、修正できるフィードバックだと確認する。', '周囲の期待を確認する前に「私はどうしたい？」と 10 秒自分に尋ねる。']
      },
      de: {
        name: 'Jede eigene Entscheidung anzweifeln',
        sub: 'Ständig Erlaubnis einholen oder Autoritäten enttäuschen fürchten',
        title: 'Grundbedürfnis: Vertrauen in deine eigene Autonomie',
        desc: 'Überkontrollierende Umfelder lassen Selbstvertrauen riskant wirken. Autonomie wächst durch kleine eigene Entscheidungen ohne fünf Fremdmeinungen.',
        script: '„Ich darf wählen, was zu meinem Leben passt – selbst wenn jemand anderes anders wählen würde.“',
        steps: ['Triff heute 1 kleine Entscheidung, ohne jemanden um Bestätigung zu bitten.', 'Erinnere dich: Ein kleiner Irrtum ist korrigierbares Feedback, keine Katastrophe.', 'Spüre zuerst, was DU möchtest, bevor du Erwartungen anderer prüfst.']
      },
      fr: {
        name: 'Douter sans cesse de ses propres choix',
        sub: 'Chercher une permission constante ou craindre de décevoir',
        title: 'Besoin clé : Faire confiance à son autonomie',
        desc: 'Des cadres très contrôlants rendent la confiance en soi risquée. L’autonomie renaît avec de petits choix personnels honorés sans demander cinq avis.',
        script: '« J’ai le droit de choisir ce qui convient à ma vie — même si quelqu’un d’autre choisirait différemment. »',
        steps: ['Prenez aujourd’hui 1 petite décision sans demander l’approbation de personne.', 'Rappelez-vous qu’une petite erreur est un ajustement réversible, pas une catastrophe.', 'Observez ce que VOUS voulez vraiment avant de vérifier les attentes d’autrui.']
      },
      es: {
        name: 'Dudar de cada decisión propia',
        sub: 'Buscar permiso constante o temer decepcionar a una autoridad',
        title: 'Necesidad clave: Confiar en tu propia autonomía',
        desc: 'Entornos muy controladores hacen que confiar en tu criterio parezca arriesgado. La autonomía crece al tomar decisiones pequeñas sin consultar a cinco personas.',
        script: '«Tengo derecho a elegir lo que encaja con mi vida, aunque otra persona elegiría distinto.»',
        steps: ['Toma 1 pequeña decisión hoy sin pedir validación a nadie.', 'Recuerda: un pequeño error es información reversible, no una catástrofe.', 'Observa primero qué quieres TÚ antes de revisar lo que esperan los demás.']
      },
      pt: {
        name: 'Duvidar de cada escolha própria',
        sub: 'Buscar permissão constante ou temer decepcionar autoridades',
        title: 'Necessidade central: Confiar na própria autonomia',
        desc: 'Ambientes muito controladores fazem confiar em si parecer arriscado. A autonomia nasce de pequenas escolhas honradas sem consultar cinco opiniões.',
        script: '“Posso escolher o que combina com a minha vida, mesmo que outra pessoa escolhesse diferente.”',
        steps: ['Tome 1 pequena decisão hoje sem pedir validação a ninguém.', 'Lembre-se: um erro pequeno é retorno reversível, não catástrofe.', 'Perceba primeiro o que VOCÊ quer antes de medir expectativas alheias.']
      },
      es: {
        name: 'Dudar de cada decisión propia',
        sub: 'Buscar permiso constante o temer decepcionar a una autoridad',
        title: 'Necesidad clave: Confiar en tu propia autonomía',
        desc: 'Entornos muy controladores hacen que confiar en tu criterio parezca arriesgado. La autonomía crece al tomar decisiones pequeñas sin consultar a cinco personas.',
        script: '«Tengo derecho a elegir lo que encaja con mi vida, aunque otra persona elegiría distinto.»',
        steps: ['Toma 1 pequeña decisión hoy sin pedir validación a nadie.', 'Recuerda: un pequeño error es información reversible, no una catástrofe.', 'Observa primero qué quieres TÚ antes de revisar lo que esperan los demás.']
      },
      pt: {
        name: 'Duvidar de cada escolha própria',
        sub: 'Buscar permissão constante ou temer decepcionar autoridades',
        title: 'Necessidade central: Confiar na própria autonomia',
        desc: 'Ambientes muito controladores fazem confiar em si parecer arriscado. A autonomia nasce de pequenas escolhas honradas sem consultar cinco opiniões.',
        script: '“Posso escolher o que combina com a minha vida, mesmo que outra pessoa escolhesse diferente.”',
        steps: ['Tome 1 pequena decisão hoje sem pedir validação a ninguém.', 'Lembre-se: um erro pequeno é retorno reversível, não catástrofe.', 'Perceba primeiro o que VOCÊ quer antes de medir expectativas alheias.']
      }
    }
  ];

  var STORAGE_KEY = 'dopabrain_inner_child_decoder_v1';
  var state = { lang: 'en', needId: 'rest', letter: '' };

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function loc(nd) {
    return nd[state.lang] || nd.en;
  }

  function sendSafeEvent(needId) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'inner_child_decoder_complete', {
        tool_slug: 'inner-child-need-decoder',
        need_id: needId,
        locale: state.lang
      });
    }
  }

  function buildGrid() {
    var grid = document.getElementById('needGrid');
    if (!grid) return;
    grid.textContent = '';
    NEEDS.forEach(function (nd) {
      var d = loc(nd);
      var btn = document.createElement('button');
      btn.type = 'button';
      var active = state.needId === nd.id;
      btn.className = 'need-card' + (active ? ' active' : '');
      btn.setAttribute('data-need', nd.id);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');

      var em = document.createElement('span');
      em.className = 'need-emoji';
      em.textContent = nd.emoji;
      var st = document.createElement('strong');
      st.textContent = d.name;
      var sub = document.createElement('span');
      sub.className = 'need-sub';
      sub.textContent = d.sub;

      btn.appendChild(em);
      btn.appendChild(st);
      btn.appendChild(sub);
      btn.addEventListener('click', function () {
        state.needId = nd.id;
        buildGrid();
        saveLocal();
      });
      grid.appendChild(btn);
    });
  }

  function getNeed() {
    return NEEDS.find(function (n) { return n.id === state.needId; }) || NEEDS[0];
  }

  function renderResult(emit) {
    var inp = document.getElementById('letterInput');
    state.letter = inp ? inp.value.trim() : '';
    var nd = getNeed();
    var d = loc(nd);

    document.getElementById('verdictTitle').textContent = d.title;
    document.getElementById('verdictDesc').textContent = d.desc;
    document.getElementById('reparentOut').textContent = d.script;

    var letterBox = document.getElementById('letterBox');
    var letterOut = document.getElementById('letterOut');
    if (state.letter) {
      letterOut.textContent = state.letter;
      letterBox.hidden = false;
    } else {
      letterOut.textContent = '';
      letterBox.hidden = true;
    }

    var ul = document.getElementById('actionList');
    ul.textContent = '';
    d.steps.forEach(function (step) {
      var li = document.createElement('li');
      li.textContent = step;
      ul.appendChild(li);
    });

    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(nd.id);
  }

  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ needId: state.needId, letter: state.letter })); } catch (_) {}
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (typeof p.needId === 'string') state.needId = p.needId;
      if (typeof p.letter === 'string') state.letter = p.letter;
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
    var letterInput = document.getElementById('letterInput');
    if (letterInput && state.letter) letterInput.value = state.letter;

    document.getElementById('decodeBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      state.needId = 'rest';
      state.letter = '';
      if (letterInput) letterInput.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true;
      buildGrid();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('reparentOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = 'https://dopabrain.com/portal/tools/inner-child-need-decoder.html' + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var nd = getNeed();
      var d = loc(nd);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: 'inner-child-need-decoder',
        filename: 'dopabrain-reparenting-card.png',
        badge: t('cardBadge'),
        headline: d.title,
        subtitle: t('cardSub'),
        metrics: [
          { label: t('cardNeedLabel'), value: nd.id.toUpperCase() },
          { label: t('cardModeLabel'), value: t('cardModeVal') }
        ],
        quote: d.script,
        accent: '#f472b6',
        accent2: '#fb923c'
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
