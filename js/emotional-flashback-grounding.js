/* Emotional Flashback & Present-Time Grounding Companion
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
    en: {
      title: 'Emotional Flashback & Present-Time Grounding Companion | DopaBrain',
      metaDesc: 'Free 12-language 6-Step Emotional Flashback Grounding Companion. Anchor back to the present year, calm somatic alarm with a 60s timer, and save a private comfort card.',
      skip: 'Skip to Flashback Grounding', back: '← Mental Wellness Lab', langLabel: 'Language:',
      kicker: 'PRESENT-TIME SAFETY & GROUNDING', heroTitle: 'Emotional Flashback & Present-Time Grounding',
      heroLead: 'Hit by a sudden wave of dread, shame, or feeling small out of proportion to today? Tap through 6 calm, trauma-informed present-time grounding steps at your own pace—100% private in your browser.',
      chip1: '6 Calm Steps', chip2: '60s Safety Timer', chip3: '100% Private (Local)',
      step1Badge: 'STEP 1 • WALK THROUGH 6 PRESENT-TIME ANCHORS',
      step1Title: 'Tap each step gently as you read and breathe through it',
      step1Sub: 'Take your time—even completing 2 steps helps calm the nervous system.',
      anchorLabel: 'Optional: 1 safe detail I can see or touch in this room right now (100% local):',
      completeBtn: 'Lock In Present-Time Safety Card', resetBtn: 'Reset Steps',
      resultBadge: 'STEP 2 • YOU ARE IN THE PRESENT',
      anchorBoxTitle: 'My Present-Room Sensory Proof',
      timerTitle: '60-Second Gentle Breathing Space',
      timerSub: 'No decisions required for the next 60 seconds—just let your shoulders soften.',
      timerStart: 'Start 60s Calm', timerPause: 'Pause Timer',
      gentleTitle: 'Your Gentle Next-Hour Reminder',
      storyBtn: 'Save 1080×1920 Safety Card (PNG)', copyBtn: 'Copy Grounding Steps', shareBtn: 'Share Tool',
      bridgeVagalTitle: 'Vagal Nervous System Reset', bridgeVagalDesc: 'Slow heart rate gently with our 60-second Physiological Sigh pacer.',
      bridgeInnerTitle: 'Inner Child Need Decoder', bridgeInnerDesc: 'Identify the unmet emotional need asking for warmth today.',
      bridge543Title: '5-4-3-2-1 Sensory Grounding', bridge543Desc: 'Step through all five senses to anchor completely in your surroundings.',
      faqTitle: 'Frequently Asked Questions', refTitle: 'Trauma-Informed Frameworks & References',
      discTitle: 'Safety & Clinical Disclaimer:',
      discText: 'This grounding companion provides gentle self-guided mindfulness reminders and is not clinical trauma therapy or crisis intervention. If you are in acute crisis, please reach out to local emergency or crisis support services.',
      privacy: 'Privacy Policy', terms: 'Terms',
      stickyTitle: 'Want a guided 60-second somatic exhale?', stickySub: 'Open our Vagal Tone & Physiological Sigh Reset Menu', stickyBtn: 'Vagal Reset →',
      copied: '6 present-time grounding steps copied!', shared: 'Tool link copied!', savedCard: '1080×1920 Present-Time Safety Card saved!',
      cardBadge: 'PRESENT-TIME SAFETY ANCHOR', cardHeadline: 'You Are Safe in the Present', cardSubSuffix: '/ 6 Grounding Steps Completed', cardStepsLabel: 'Steps', cardPaceLabel: 'Pace', cardPaceVal: 'Gentle'
    },
    ko: {
      title: '감정 플래시백 6단계 현재 시점 그라운딩 컴패니언 | DopaBrain',
      metaDesc: '갑작스러운 두려움·수치심·작아지는 기분이 밀려올 때, 6단계 현재 시점 앵커 체크리스트와 60초 안전 타이머로 지금 여기의 안전함으로 돌아오세요.',
      skip: '감정 플래시백 그라운딩으로 이동', back: '← 멘탈 웰니스 랩', langLabel: '언어:',
      kicker: '현재 시점 안전 & 트라우마-인폼드 그라운딩', heroTitle: '감정 플래시백 6단계 그라운딩',
      heroLead: '오늘 일어난 일보다 훨씬 큰 두려움·수치심·무력감의 파도가 갑자기 덮쳤나요? 서두르지 말고 6가지 현재 시점 안전 단계를 하나씩 누르며 호흡해 보세요. 모든 내용은 100% 로컬 비공개입니다.',
      chip1: '6단계 안전 체크', chip2: '60초 호흡 타이머', chip3: '100% 로컬 비공개',
      step1Badge: '1단계 • 6가지 현재 시점 안전 앵커 천천히 밟아가기',
      step1Title: '각 문장을 읽고 천천히 숨 쉬며 하나씩 체크해 보세요',
      step1Sub: '다 하지 못해도 괜찮습니다—단 2단계만 밟아도 신경계 경보가 한결 가라앉습니다.',
      anchorLabel: '선택: 지금 이 방에서 눈에 보이거나 손에 닿는 안전한 감각 1가지 (100% 로컬):',
      completeBtn: '현재 시점 안전 카드 고정하기', resetBtn: '단계 초기화',
      resultBadge: '2단계 • 나는 지금 안전하게 현재에 있습니다',
      anchorBoxTitle: '지금 이 공간의 감각적 증거',
      timerTitle: '60초 판단 중지 · 부드러운 호흡 공간',
      timerSub: '앞으로 60초 동안은 아무 결정도 내리지 않아도 됩니다—어깨 힘만 살짝 빼세요.',
      timerStart: '60초 안정 시작', timerPause: '일시 정지',
      gentleTitle: '앞으로 1시간을 위한 부드러운 약속',
      storyBtn: '1080×1920 안전 카드 저장 (PNG)', copyBtn: '6단계 복사', shareBtn: '도구 공유',
      bridgeVagalTitle: '미주신경·신경계 리셋', bridgeVagalDesc: '60초 생리적 한숨 페이서로 심박수를 부드럽게 낮춥니다.',
      bridgeInnerTitle: '내면아이 핵심 욕구 디코더', bridgeInnerDesc: '지금 따뜻함을 원하고 있는 오래된 감정 욕구를 살핍니다.',
      bridge543Title: '5-4-3-2-1 감각 그라운딩', bridge543Desc: '오감을 차례로 확인하며 지금 이 방으로 완전히 돌아옵니다.',
      faqTitle: '자주 묻는 질문', refTitle: '트라우마-인폼드 이론 및 참고문헌',
      discTitle: '안전 및 임상 안내:',
      discText: '본 도구는 일상 속 부드러운 마음챙김·그라운딩을 돕기 위한 안내 도구이며 임상 트라우마 치료나 위기 개입이 아닙니다. 급성 위기 시 지역 전문 상담 핫라인이나 의료기관에 연락하세요.',
      privacy: '개인정보처리방침', terms: '이용약관',
      stickyTitle: '60초 호흡 페이서로 몸의 긴장을 더 풀고 싶나요?', stickySub: '미주신경 리셋과 생리적 한숨 안내 메뉴를 열어보세요', stickyBtn: '신경계 리셋 →',
      copied: '6단계 그라운딩 문장을 복사했습니다!', shared: '도구 링크를 복사했습니다!', savedCard: '1080×1920 현재 시점 안전 카드를 저장했습니다!',
      cardBadge: '현재 시점 안전 앵커', cardHeadline: '지금 이 현재는 안전합니다', cardSubSuffix: '/ 6 그라운딩 단계 완료', cardStepsLabel: '단계', cardPaceLabel: '속도', cardPaceVal: '부드럽게'
    },
    zh: {
      title: '情绪闪回 6 步当下着陆陪伴工具 | DopaBrain',
      metaDesc: '免费12语言情绪闪回6步当下着陆陪伴工具。锚定回到当下年份，使用60秒温和呼吸计时器平复躯体警报，并保存本地安全卡。',
      skip: '跳至情绪闪回着陆练习', back: '← 心理健康实验室', langLabel: '语言：',
      kicker: '当下安全感与创伤知情着陆', heroTitle: '情绪闪回 6 步当下着陆',
      heroLead: '突然被远超当下处境的恐惧、羞愧或无助浪潮击中？按自己的节奏轻点这6个创伤知情的当下着陆步骤——全程100%本地私密。',
      chip1: '6步安全锚点', chip2: '60秒温和计时器', chip3: '100% 本地私密',
      step1Badge: '第 1 步 • 依次走过6个当下安全锚点',
      step1Title: '边读边轻轻呼吸，逐一轻点确认',
      step1Sub: '不用着急——哪怕只完成2步，也能帮助神经系统逐渐安静下来。',
      anchorLabel: '可选：此刻房间里我看得见或摸得到的1个安全细节（100% 本地）：',
      completeBtn: '生成当下安全锚定卡', resetBtn: '重置步骤',
      resultBadge: '第 2 步 • 你正安全地身处当下',
      anchorBoxTitle: '此刻房间的感官现实证明',
      timerTitle: '60秒暂停评判 · 温和呼吸空间',
      timerSub: '接下来的60秒里你不需要做任何决定——只需让双肩微微放松。',
      timerStart: '开始60秒平复', timerPause: '暂停计时',
      gentleTitle: '接下来一小时的温柔提醒',
      storyBtn: '保存 1080×1920 卡片 (PNG)', copyBtn: '复制6个步骤', shareBtn: '分享工具',
      bridgeVagalTitle: '迷走神经系统重置', bridgeVagalDesc: '用60秒生理性叹息节拍器轻柔放慢心率。',
      bridgeInnerTitle: '内在小孩需要解码器', bridgeInnerDesc: '辨认今天正在呼唤温暖与安抚的未满足情绪需求。',
      bridge543Title: '5-4-3-2-1 感官着陆', bridge543Desc: '调动五感彻底锚定回你周围的真实环境。',
      faqTitle: '常见问题解答', refTitle: '创伤知情框架与参考文献',
      discTitle: '安全与临床声明：',
      discText: '本工具仅提供温和的自我正念着陆提示，不替代临床创伤心理治疗或危机干预。如遇紧急危机，请联系当地急救或危机支持热线。',
      privacy: '隐私政策', terms: '使用条款',
      stickyTitle: '需要60秒有引导的躯体长呼气吗？', stickySub: '打开迷走神经与生理叹息重置菜单', stickyBtn: '迷走神经重置 →',
      copied: '已复制6步当下着陆清单！', shared: '已复制工具链接！', savedCard: '已保存 1080×1920 当下安全卡片！',
      cardBadge: '当下安全锚点', cardHeadline: '此刻的你身处安全的当下', cardSubSuffix: '/ 6 步着陆练习完成', cardStepsLabel: '完成', cardPaceLabel: '节奏', cardPaceVal: '温和'
    },
    ja: {
      title: '感情フラッシュバック 6ステップ現在地グラウンディング | DopaBrain',
      metaDesc: '急な恐怖や羞恥心、小さくなる感覚に襲われたとき、6ステップの現在地アンカーと60秒タイマーで「今ここ」の安全へ戻る12言語ツール。',
      skip: 'グラウンディングへ', back: '← ウェルネスラボ', langLabel: '言語：',
      kicker: '現在地の安全＆トラウマインフォームド・ケア', heroTitle: '感情フラッシュバック・グラウンディング',
      heroLead: '今日の出来事以上に大きな恐怖・恥・無力感の波に飲まれそうになったら、自分のペースで6つの現在地アンカーを一つずつ確認して呼吸しましょう。すべてローカル完結です。',
      chip1: '6つの安心ステップ', chip2: '60秒安心タイマー', chip3: '100% ローカル非公開',
      step1Badge: 'ステップ 1 • 6つの現在地アンカーをゆっくり確認',
      step1Title: '一文ずつ読み、ゆっくり息を吐きながらタップしましょう',
      step1Sub: '全部できなくても大丈夫です—2ステップ終えるだけでも神経のアラームは和らぎます。',
      anchorLabel: '任意：今この部屋で見える・触れられる安心な感覚 1つ（100%ローカル）：',
      completeBtn: '現在地の安心カードを作成', resetBtn: 'リセット',
      resultBadge: 'ステップ 2 • あなたは今ここにいます',
      anchorBoxTitle: '今この部屋の感覚的な証拠',
      timerTitle: '60秒 やさしい呼吸のスペース',
      timerSub: 'これからの60秒は何も決めなくて大丈夫です—肩の力だけ少し抜きましょう。',
      timerStart: '60秒リラックス開始', timerPause: '一時停止',
      gentleTitle: 'これから1時間のための優しい約束',
      storyBtn: '1080×1920 カード保存 (PNG)', copyBtn: '6ステップをコピー', shareBtn: 'ツールを共有',
      bridgeVagalTitle: '迷走神経リセットメニュー', bridgeVagalDesc: '60秒の生理的ため息で心拍を穏やかに整えます。',
      bridgeInnerTitle: 'インナーチャイルド欲求デコーダー', bridgeInnerDesc: '今日温もりを求めている未充足の感情ニーズを見つめます。',
      bridge543Title: '5-4-3-2-1 感覚グラウンディング', bridge543Desc: '五感を順番に確かめ、周囲の空間へしっかり戻ります。',
      faqTitle: 'よくある質問', refTitle: 'トラウマインフォームド理論・参考文献',
      discTitle: '安全および臨床上の注意：',
      discText: '本ツールは日常の穏やかなマインドフルネスを助けるセルフケア支援であり、臨床的トラウマ治療や危機介入ではありません。急性危機の際は地域の相談窓口へご連絡ください。',
      privacy: 'プライバシーポリシー', terms: '利用規約',
      stickyTitle: '60秒のガイド付き呼気でさらに落ち着きたいですか？', stickySub: '迷走神経リセット＆生理的ため息メニューを開く', stickyBtn: '神経リセット →',
      copied: '6ステップをコピーしました！', shared: 'ツールリンクをコピーしました！', savedCard: '1080×1920 安全カードを保存しました！',
      cardBadge: '現在地の安全アンカー', cardHeadline: '今のあなたは安全な現在にいます', cardSubSuffix: '/ 6 ステップ完了', cardStepsLabel: 'ステップ', cardPaceLabel: 'ペース', cardPaceVal: '穏やか'
    },
    de: {
      title: 'Emotionaler Flashback 6-Schritte-Grounding Begleiter | DopaBrain',
      metaDesc: 'Kostenloser 12-Sprachen-Begleiter für emotionale Flashbacks. Finde zurück ins heutige Jahr, beruhige den Körperalarm mit dem 60s-Timer und sichere dir eine lokale Sicherheitskarte.',
      skip: 'Zum Flashback-Grounding springen', back: '← Wellness-Lab', langLabel: 'Sprache:',
      kicker: 'GEGENWARTS-SICHERHEIT & GROUNDING', heroTitle: 'Emotionaler-Flashback Grounding',
      heroLead: 'Plötzlich von Angst, Scham oder dem Gefühl, ganz klein zu sein, überrollt? Tippe dich in deinem eigenen Tempo durch 6 ruhige, traumasensible Gegenwarts-Schritte — 100% privat im Browser.',
      chip1: '6 ruhige Schritte', chip2: '60s Sicherheits-Timer', chip3: '100% Privat (Lokal)',
      step1Badge: 'SCHRITT 1 • 6 GEGENWARTS-ANKER DURCHGEHEN',
      step1Title: 'Tippe jeden Schritt sanft an, während du ihn liest und atmest',
      step1Sub: 'Lass dir Zeit — schon 2 erledigte Schritte helfen, das Nervensystem zu beruhigen.',
      anchorLabel: 'Optional: 1 sicheres Detail, das ich jetzt hier sehe oder spüre (100% lokal):',
      completeBtn: 'Sicherheitskarte sichern', resetBtn: 'Zurücksetzen',
      resultBadge: 'SCHRITT 2 • DU BIST IN DER GEGENWART',
      anchorBoxTitle: 'Mein Sinnesbeweis aus diesem Raum',
      timerTitle: '60 Sekunden sanfter Atemraum',
      timerSub: 'In den nächsten 60 Sekunden sind keine Entscheidungen nötig — lass nur die Schultern weich werden.',
      timerStart: '60s Ruhe starten', timerPause: 'Pause',
      gentleTitle: 'Deine sanfte Erinnerung für die nächste Stunde',
      storyBtn: '1080×1920 Karte speichern (PNG)', copyBtn: 'Schritte kopieren', shareBtn: 'Tool teilen',
      bridgeVagalTitle: 'Vagusnerv-Reset', bridgeVagalDesc: 'Senke den Puls sanft mit unserem 60s Physiologischen Seufzer.',
      bridgeInnerTitle: 'Inneres-Kind-Bedürfnis-Check', bridgeInnerDesc: 'Erkenne das unerfüllte emotionale Bedürfnis, das heute Wärme braucht.',
      bridge543Title: '5-4-3-2-1 Sinnes-Grounding', bridge543Desc: 'Nutze alle fünf Sinne, um ganz im Raum anzukommen.',
      faqTitle: 'Häufig gestellte Fragen', refTitle: 'Traumasensible Modelle & Quellen',
      discTitle: 'Sicherheits- und Klinikhinweis:',
      discText: 'Dieser Begleiter bietet sanfte Achtsamkeitserinnerungen und ersetzt keine klinische Traumatherapie oder Krisenintervention. In akuten Krisen wende dich bitte an lokale Notruf- oder Krisendienste.',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen',
      stickyTitle: 'Möchtest du ein geführtes 60-Sekunden-Ausatmen?', stickySub: 'Öffne das Vagusnerv- & Seufzer-Reset-Menü', stickyBtn: 'Vagus-Reset →',
      copied: '6 Gegenwarts-Schritte kopiert!', shared: 'Tool-Link kopiert!', savedCard: '1080×1920 Sicherheitskarte gespeichert!',
      cardBadge: 'GEGENWARTS-ANKER', cardHeadline: 'Du bist in der Gegenwart sicher', cardSubSuffix: '/ 6 Schritte abgeschlossen', cardStepsLabel: 'Schritte', cardPaceLabel: 'Tempo', cardPaceVal: 'Sanft'
    },
    fr: {
      title: 'Compagnon d’Ancrage Flashback Émotionnel (6 Étapes) | DopaBrain',
      metaDesc: 'Compagnon gratuit en 12 langues en 6 étapes face aux flashbacks émotionnels. Revenez au présent avec un minuteur doux de 60s et gardez votre carte locale.',
      skip: 'Aller à l’ancrage', back: '← Laboratoire', langLabel: 'Langue :',
      kicker: 'SÉCURITÉ AU PRÉSENT & ANCRAGE', heroTitle: 'Ancrage Flashback Émotionnel',
      heroLead: 'Submergé par une vague soudaine de peur, de honte ou de petitesse sans lien avec aujourd’hui ? Parcourez à votre rythme ces 6 étapes d’ancrage au présent — 100% privé dans votre navigateur.',
      chip1: '6 Étapes Calmes', chip2: 'Minuteur Doux 60s', chip3: '100% Privé (Local)',
      step1Badge: 'ÉTAPE 1 • PARCOURIR LES 6 ANCRAGES AU PRÉSENT',
      step1Title: 'Touchez doucement chaque étape en la lisant et en respirant',
      step1Sub: 'Prenez votre temps — même 2 étapes suffisent déjà à calmer l’alarme nerveuse.',
      anchorLabel: 'Facultatif : 1 détail rassurant que je vois ou touche ici maintenant (100% local) :',
      completeBtn: 'Créer ma carte de sécurité', resetBtn: 'Réinitialiser',
      resultBadge: 'ÉTAPE 2 • VOUS ÊTES DANS LE PRÉSENT',
      anchorBoxTitle: 'Preuve sensorielle de ma pièce actuelle',
      timerTitle: 'Espace de Respiration Douce (60 Secondes)',
      timerSub: 'Aucune décision à prendre pendant 60 secondes — relâchez simplement les épaules.',
      timerStart: 'Lancer 60s', timerPause: 'Pause',
      gentleTitle: 'Votre Rappel Doux pour l’Heure qui Suit',
      storyBtn: 'Enregistrer carte 1080×1920 (PNG)', copyBtn: 'Copier les 6 étapes', shareBtn: 'Partager',
      bridgeVagalTitle: 'Reset du Nerf Vague', bridgeVagalDesc: 'Ralentissez doucement le rythme cardiaque avec le soupir physiologique de 60s.',
      bridgeInnerTitle: 'Besoins de l’Enfant Intérieur', bridgeInnerDesc: 'Identifiez le besoin émotionnel qui demande de la chaleur aujourd’hui.',
      bridge543Title: 'Ancrage Sensoriel 5-4-3-2-1', bridge543Desc: 'Passez par vos cinq sens pour vous ancrer pleinement dans la pièce.',
      faqTitle: 'Questions Fréquentes', refTitle: 'Approches & Références',
      discTitle: 'Avertissement Clinique & Sécurité :',
      discText: 'Ce compagnon offre de doux rappels de pleine conscience et ne remplace ni une thérapie du trauma ni une aide d’urgence. En cas de détresse aiguë, contactez un service d’écoute ou d’urgence local.',
      privacy: 'Confidentialité', terms: 'Conditions',
      stickyTitle: 'Besoin d’une expiration somatique guidée de 60 secondes ?', stickySub: 'Ouvrez notre menu de régulation vagale', stickyBtn: 'Reset Vagal →',
      copied: 'Les 6 étapes d’ancrage ont été copiées !', shared: 'Lien copié !', savedCard: 'Carte de sécurité 1080×1920 enregistrée !',
      cardBadge: 'ANCRAGE AU PRÉSENT', cardHeadline: 'Vous êtes en sécurité dans le présent', cardSubSuffix: '/ 6 étapes d’ancrage validées', cardStepsLabel: 'Étapes', cardPaceLabel: 'Rythme', cardPaceVal: 'Doux'
    },
    es: { title: 'Compañero de Anclaje ante Flashbacks Emocionales (6 Pasos) | DopaBrain', heroTitle: 'Anclaje ante Flashbacks Emocionales', completeBtn: 'Guardar tarjeta de seguridad', resetBtn: 'Reiniciar', timerStart: 'Iniciar 60s', timerPause: 'Pausar', storyBtn: 'Guardar tarjeta 1080×1920 (PNG)', copyBtn: 'Copiar', shareBtn: 'Compartir', back: '← Laboratorio', stickyBtn: 'Reset Vagal →' },
    pt: { title: 'Guia de Aterramento para Flashbacks Emocionais (6 Passos) | DopaBrain', heroTitle: 'Aterramento para Flashback Emocional', completeBtn: 'Fixar cartão de segurança', resetBtn: 'Redefinir', timerStart: 'Iniciar 60s', timerPause: 'Pausar', storyBtn: 'Salvar cartão 1080×1920 (PNG)', copyBtn: 'Copiar', shareBtn: 'Compartilhar', back: '← Laboratório', stickyBtn: 'Reset Vagal →' },
    ru: { title: 'Заземление при эмоциональном флешбэке (6 шагов) | DopaBrain', heroTitle: 'Заземление: эмоциональный флешбэк', completeBtn: 'Закрепить карту безопасности', resetBtn: 'Сбросить', timerStart: 'Старт 60с', timerPause: 'Пауза', storyBtn: 'Сохранить карточку (PNG)', copyBtn: 'Копировать', shareBtn: 'Поделиться', back: '← Лаборатория', stickyBtn: 'Сброс нервов →' },
    hi: { title: 'इमोशनल फ़्लैशबैक 6-स्टेप ग्राउंडिंग साथी | DopaBrain', heroTitle: 'इमोशनल फ़्लैशबैक ग्राउंडिंग', completeBtn: 'सुरक्षा कार्ड बनाएँ', resetBtn: 'रीसेट', timerStart: '60s शांति शुरू करें', timerPause: 'रोकें', storyBtn: '1080×1920 कार्ड सेव करें (PNG)', copyBtn: 'कॉपी करें', shareBtn: 'शेयर करें', back: '← वेलनेस लैब', stickyBtn: 'वैगल रीसेट →' },
    id: { title: 'Pendamping Grounding Flashback Emosional (6 Langkah) | DopaBrain', heroTitle: 'Grounding Flashback Emosional', completeBtn: 'Kunci Kartu Keamanan', resetBtn: 'Reset', timerStart: 'Mulai 60 Detik', timerPause: 'Jeda', storyBtn: 'Simpan Kartu 1080×1920 (PNG)', copyBtn: 'Salin', shareBtn: 'Bagikan', back: '← Lab Kesehatan', stickyBtn: 'Reset Vagal →' },
    tr: { title: 'Duygusal Flashback 6 Adımlı Topraklama Rehberi | DopaBrain', heroTitle: 'Duygusal Flashback Topraklama', completeBtn: 'Güvenlik Kartını Kilitle', resetBtn: 'Sıfırla', timerStart: '60sn Başlat', timerPause: 'Duraklat', storyBtn: '1080×1920 Kartı Kaydet (PNG)', copyBtn: 'Kopyala', shareBtn: 'Paylaş', back: '← Laboratuvar', stickyBtn: 'Vagal Sıfırlama →' }
  };

  var STEPS = [
    {
      id: 'name',
      en: 'Name it softly: "I am having an emotional flashback—this intensity is an old memory echo, not a present emergency."',
      ko: '부드럽게 이름 붙이기: "지금 감정 플래시백을 겪고 있어. 이 강렬한 감정은 과거 기억의 메아리일 뿐 현재의 위기가 아니야."',
      zh: '温柔命名：“我正在经历情绪闪回——这份强烈的冲击只是过去记忆的回声，不是当下的紧急危机。”',
      ja: 'そっと名づける：「今は感情のフラッシュバックが起きているだけ。この強い感覚は過去の記憶の残響であって、今の危機ではない。」',
      de: 'Sanft benennen: „Ich habe gerade einen emotionalen Flashback — diese Wucht ist ein Echo alter Erinnerungen, kein heutiger Notfall.“',
      fr: 'Nommer doucement : « Je traverse un flashback émotionnel — cette intensité est l’écho d’un vieux souvenir, pas une urgence actuelle. »',
      es: 'Nombrarlo con suavidad: “Estoy teniendo un flashback emocional: esta intensidad es el eco de un viejo recuerdo, no una emergencia actual.”',
      pt: 'Nomear com suavidade: “Estou tendo um flashback emocional — esta intensidade é eco de uma memória antiga, não uma emergência atual.”'
    },
    {
      id: 'year',
      en: 'Orient to present time: Say today’s year, your adult age, and 2 objects you can physically see in this room.',
      ko: '현재 시점 확인: 지금의 연도와 어른이 된 내 나이, 그리고 눈앞에 실제로 보이는 물건 2가지를 확인하세요.',
      zh: '定位当下时间：轻声说出今天的年份、你成年后的年龄，以及房间里看得见的2件物品。',
      ja: '現在時刻へ戻る：今年の西暦、大人になった自分の年齢、そして今この部屋に見える物2つを心の中で確認する。',
      de: 'In der Gegenwart orientieren: Nenne das heutige Jahr, dein Erwachsenenalter und 2 reale Gegenstände im Raum.',
      fr: 'S’orienter au présent : dites l’année actuelle, votre âge d’adulte et nommez 2 objets visibles dans la pièce.',
      es: 'Orientarte al presente: di el año actual, tu edad adulta y 2 objetos físicos que ves en esta habitación.',
      pt: 'Orientar-se ao presente: diga o ano atual, sua idade adulta e 2 objetos reais que você vê neste cômodo.'
    },
    {
      id: 'body',
      en: 'Re-inhabit your body: Unclench your jaw, press both feet firmly into the floor, and exhale slowly for 6 seconds.',
      ko: '몸으로 돌아오기: 어금니 힘을 풀고 양발을 바닥에 단단히 디딘 채 6초간 천천히 숨을 내쉬세요.',
      zh: '回到身体里：松开紧咬的下颌，双脚稳稳踩实地面，缓缓呼气6秒。',
      ja: '身体に戻る：奥歯の力を抜き、両足を床にしっかりつけて6秒間ゆっくり息を吐く。',
      de: 'Den Körper wieder spüren: Kiefer lockern, beide Füße fest auf den Boden stellen und 6 Sekunden ruhig ausatmen.',
      fr: 'Réhabiter votre corps : desserrez la mâchoire, ancrez vos deux pieds au sol et expirez lentement pendant 6 secondes.',
      es: 'Volver a tu cuerpo: suelta la mandíbula, apoya ambos pies firmes en el suelo y exhala lento durante 6 segundos.',
      pt: 'Voltar ao corpo: solte o maxilar, firme os dois pés no chão e expire devagar por 6 segundos.'
    },
    {
      id: 'critic',
      en: 'Pause the Inner Critic: Refuse harsh self-blame right now—you do not have to solve your entire life in this moment.',
      ko: '내면 비판 잠시 멈춤: 지금 당장 나를 탓하거나 인생의 모든 문제를 해결하려 하지 마세요.',
      zh: '暂停内在批评：此刻拒绝严厉自责——你不必在这一刻解决整个人生的问题。',
      ja: '内なる批判を一時停止：今すぐ自分を責めたり、人生のすべてを一気に解決しようとしない。',
      de: 'Inneren Kritiker pausieren: Verweigere harte Selbstvorwürfe — du musst jetzt nicht dein ganzes Leben lösen.',
      fr: 'Mettre le Critique en pause : refusez l’auto-accusation maintenant — vous n’avez pas à régler toute votre vie à cet instant.',
      es: 'Pausar al crítico interno: rechaza culparte ahora; no tienes que resolver toda tu vida en este preciso instante.',
      pt: 'Pausar o crítico interno: recuse a autoculpa agora — você não precisa resolver sua vida inteira neste instante.'
    },
    {
      id: 'choices',
      en: 'Remember adult choices: Today you have options, boundaries, and allies that your younger self did not have.',
      ko: '어른의 선택권 기억하기: 오늘의 나에게는 어린 시절엔 없었던 경계선, 이동할 자유, 도움을 요청할 힘이 있습니다.',
      zh: '想起成年的选择权：今天的你拥有选择、边界和同盟，这是年少的你当时所没有的资源。',
      ja: '大人の選択肢を思い出す：今の私には、子どもの頃にはなかった境界線や移動の自由、助けを求める力がある。',
      de: 'Erwachsene Optionen erinnern: Heute hast du Möglichkeiten, Grenzen und Verbündete, die dir früher fehlten.',
      fr: 'Rappeler vos choix d’adulte : aujourd’hui vous avez des options, des limites et des alliés que votre jeune moi n’avait pas.',
      es: 'Recordar opciones de adulto: hoy tienes alternativas, límites y aliados que tu yo más joven no tenía.',
      pt: 'Lembrar escolhas adultas: hoje você tem opções, limites e aliados que seu eu mais jovem não tinha.'
    },
    {
      id: 'gentle',
      en: 'Shrink the next hour: Choose one tiny comfort—warm water, dim light, a blanket, or stepping away from screens.',
      ko: '다음 1시간만 부드럽게: 따뜻한 물, 은은한 조명, 담요, 화면 끄기 중 아주 작은 위로 1가지만 선택하세요.',
      zh: '缩小照顾范围：只选一个微小安抚——温水、柔和灯光、毛毯或暂时远离屏幕。',
      ja: '次の1時間だけ小さく保つ：温かい飲み物、控えめな照明、毛布、画面を閉じる中から小さな安心を1つ選ぶ。',
      de: 'Die nächste Stunde verkleinern: Wähle einen kleinen Trost — warmes Wasser, gedimmtes Licht, eine Decke oder Bildschirmpause.',
      fr: 'Réduire la prochaine heure : choisissez un petit réconfort — eau tiède, lumière douce, couverture ou pause d’écran.',
      es: 'Cuidar solo la próxima hora: elige un alivio pequeño — agua tibia, luz suave, una manta o alejarte de pantallas.',
      pt: 'Reduzir a próxima hora: escolha um pequeno conforto — água morna, luz baixa, um cobertor ou pausa de telas.'
    }
  ];

  var VERDICT = {
    titlePre: {
      en: 'Present-Time Anchor Active (', ko: '현재 시점 앵커 완료 (',
      zh: '当下安全锚点已激活（', ja: '現在地アンカー完了（',
      de: 'Gegenwarts-Anker aktiv (', fr: 'Ancrage au présent actif (',
      es: 'Anclaje al presente activo (',
      pt: 'Âncora no presente ativa ('
    },
    titlePost: {
      en: ' / 6 Steps) — You Are Safe Here', ko: ' / 6단계) — 지금 여기는 안전합니다',
      zh: ' / 6步）— 此刻这里是安全的', ja: ' / 6ステップ）— 今ここは安全です',
      de: ' / 6 Schritte) — Du bist hier sicher', fr: ' / 6 étapes) — Vous êtes en sécurité ici',
      es: ' / 6 pasos) — Estás a salvo aquí',
      pt: ' / 6 passos) — Você está seguro aqui'
    },
    desc: {
      en: 'This wave will pass—flashbacks are temporary autonomic echoes. Hold off on major texts or big decisions for the next hour and let your body settle.',
      ko: '감정의 파도는 반드시 지나갑니다. 지금 당장 어려운 대화를 하거나 큰 결정을 내리지 말고, 앞으로 1시간은 몸을 부드럽게 돌보는 데만 집중하세요.',
      zh: '情绪浪潮总会退去——闪回只是暂时的自主神经回声。接下来一小时暂缓回复重要消息或做重大决定，让身体慢慢平复。',
      ja: '感情の波は必ず過ぎていきます。今すぐ重い連絡や大きな決断を下さず、これから1時間は身体を穏やかに落ち着かせることだけに集中しましょう。',
      de: 'Diese Welle zieht vorbei — Flashbacks sind vorübergehende autonome Echos. Verschiebe wichtige Nachrichten oder große Entscheidungen um eine Stunde.',
      fr: 'Cette vague va passer — les flashbacks sont des échos autonomes temporaires. Reportez les messages sensibles ou grandes décisions d’une heure et laissez votre corps se poser.',
      es: 'Esta ola pasará: los flashbacks son ecos autonómicos temporales. Pospón mensajes sensibles o grandes decisiones una hora y deja que tu cuerpo se calme.',
      pt: 'Esta onda vai passar — flashbacks são ecos autonômicos temporários. Adie mensagens sensíveis ou decisões grandes por uma hora e deixe seu corpo se acalmar.'
    },
    quote: {
      en: '"I am in my adult body in the present day. This feeling is passing through, and I am allowed to move gently for the next hour."',
      ko: '"나는 과거의 무력한 아이가 아니라, 지금 여기 안전하게 숨 쉬고 있는 어른이다. 천천히 지나가도록 두면 된다."',
      zh: '“我身处当下的成年身体之中。这份感受正在缓缓经过，接下来一小时我允许自己温柔慢行。”',
      ja: '「私は過去の無力な子どもではなく、今ここで安全に呼吸している大人だ。この波が通り過ぎるのを待っていい。」',
      de: '„Ich bin heute in meinem erwachsenen Körper. Dieses Gefühl zieht vorüber, und ich darf die nächste Stunde sanft angehen.“',
      fr: '« Je suis dans mon corps d’adulte aujourd’hui. Cette sensation ne fait que passer, et j’ai le droit d’avancer tout doucement pendant l’heure qui vient. »',
      es: '«Estoy en mi cuerpo adulto en el presente. Esta sensación solo está pasando y tengo derecho a ir con calma esta próxima hora.»',
      pt: '“Estou no meu corpo adulto no dia de hoje. Esta sensação está passando e tenho permissão para seguir com calma na próxima hora.”'
    }
  };

  var STORAGE_KEY = 'dopabrain_flashback_grounding_v1';
  var state = { lang: 'en', done: ['name', 'year'], anchor: '' };
  var timerSec = 60;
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

  function sendSafeEvent(doneCount) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'flashback_grounding_complete', {
        tool_slug: 'emotional-flashback-grounding',
        steps_completed: doneCount,
        locale: state.lang
      });
    }
  }

  function buildSteps() {
    var wrap = document.getElementById('stepList');
    if (!wrap) return;
    wrap.textContent = '';
    STEPS.forEach(function (st, idx) {
      var active = state.done.indexOf(st.id) !== -1;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'step-check-btn' + (active ? ' is-done' : '');
      btn.setAttribute('data-step', st.id);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');

      var num = document.createElement('span');
      num.className = 'step-num';
      num.textContent = active ? '✓' : String(idx + 1);
      var txt = document.createElement('span');
      txt.textContent = pickLang(st);

      btn.appendChild(num);
      btn.appendChild(txt);
      btn.addEventListener('click', function () {
        var pos = state.done.indexOf(st.id);
        if (pos === -1) state.done.push(st.id);
        else state.done.splice(pos, 1);
        saveLocal();
        buildSteps();
      });
      wrap.appendChild(btn);
    });
  }

  function renderResult(emit) {
    var inp = document.getElementById('anchorInput');
    state.anchor = inp ? inp.value.trim() : '';
    var doneCount = state.done.length;

    document.getElementById('verdictTitle').textContent = pickLang(VERDICT.titlePre) + doneCount + pickLang(VERDICT.titlePost);
    document.getElementById('verdictDesc').textContent = pickLang(VERDICT.desc);
    document.getElementById('gentleQuote').textContent = pickLang(VERDICT.quote);

    var box = document.getElementById('anchorBox');
    var out = document.getElementById('anchorOut');
    if (state.anchor) {
      out.textContent = state.anchor;
      box.hidden = false;
    } else {
      out.textContent = '';
      box.hidden = true;
    }

    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(doneCount);
  }

  function toggleTimer() {
    var btn = document.getElementById('timerBtn');
    var clock = document.getElementById('groundClock');
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
      if (btn) btn.textContent = t('timerStart');
      return;
    }
    if (timerSec <= 0) timerSec = 60;
    if (btn) btn.textContent = t('timerPause');
    timerHandle = setInterval(function () {
      timerSec = Math.max(0, timerSec - 1);
      var m = String(Math.floor(timerSec / 60)).padStart(2, '0');
      var s = String(timerSec % 60).padStart(2, '0');
      if (clock) clock.textContent = m + ':' + s;
      if (timerSec === 0) {
        clearInterval(timerHandle);
        timerHandle = null;
        if (btn) btn.textContent = t('timerStart');
      }
    }, 1000);
  }

  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ done: state.done, anchor: state.anchor })); } catch (_) {}
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (Array.isArray(p.done)) state.done = p.done;
      if (typeof p.anchor === 'string') state.anchor = p.anchor;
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
    buildSteps();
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
    var anchorInput = document.getElementById('anchorInput');
    if (anchorInput && state.anchor) anchorInput.value = state.anchor;

    document.getElementById('completeBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('timerBtn').addEventListener('click', toggleTimer);
    document.getElementById('resetBtn').addEventListener('click', function () {
      state.done = [];
      state.anchor = '';
      if (anchorInput) anchorInput.value = '';
      if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
      timerSec = 60;
      document.getElementById('groundClock').textContent = '01:00';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true;
      buildSteps();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = STEPS.map(function (st, i) { return (i + 1) + '. ' + pickLang(st); }).join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = 'https://dopabrain.com/portal/tools/emotional-flashback-grounding.html' + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: 'emotional-flashback-grounding',
        filename: 'dopabrain-present-safety-card.png',
        badge: t('cardBadge'),
        headline: t('cardHeadline'),
        subtitle: state.done.length + ' ' + t('cardSubSuffix'),
        metrics: [
          { label: t('cardStepsLabel'), value: state.done.length + '/6' },
          { label: t('cardPaceLabel'), value: t('cardPaceVal') }
        ],
        quote: document.getElementById('gentleQuote').textContent,
        accent: '#2dd4bf',
        accent2: '#818cf8'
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
