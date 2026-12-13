/* Vagal Tone & Nervous System Reset Menu (60s Physiological Sigh Pacer)
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
    en: {
      title: 'Vagal Tone & Nervous System Reset Menu (60s Sigh Pacer) | DopaBrain',
      metaDesc: 'Free 12-language Vagal Tone & Nervous System Reset Menu. Match your autonomic state to evidence-based somatic micro-resets and a guided 60-second Physiological Sigh pacer.',
      skip: 'Skip to Vagal Reset Menu', back: '← Mental Wellness Lab', langLabel: 'Language:',
      kicker: 'SOMATIC & VAGAL REGULATION LAB', heroTitle: 'Vagal Tone & Nervous System Reset Menu',
      heroLead: 'Your body cannot think its way out of an autonomic alarm. Pick your current nervous system state—Wired, Shut-Down, or Overstimulated—for a 3-step somatic reset menu and a 60-second Physiological Sigh pacer.',
      chip1: '3 Autonomic States', chip2: '60s Physiological Sigh', chip3: '100% Private (Local)',
      step1Badge: "STEP 1 • CHECK YOUR BODY'S CURRENT SIGNAL",
      step1Title: 'Which autonomic state feels closest right now?',
      step1Sub: 'Select the state your body is signaling—not what you wish you felt.',
      buildBtn: 'Generate Matched Vagal Reset Menu', resetBtn: 'Reset',
      resultBadge: 'STEP 2 • YOUR STATE-MATCHED SOMATIC MENU',
      pacerTitle: '60-Second Physiological Sigh Pacer',
      pacerStart: 'Start 60s Sigh', pacerPause: 'Pause Pacer',
      menuTitle: '3-Step Vagal Reset Menu (Under 3 Minutes)',
      cueTitle: 'Body Safety Cue',
      storyBtn: 'Save 1080×1920 Reset Card (PNG)', copyBtn: 'Copy Reset Menu', shareBtn: 'Share Tool',
      bridgeSomaticTitle: 'Somatic Body Tension Map', bridgeSomaticDesc: 'Unwind jaw, neck, chest & gut tightness with 60s Jacobson PMR.',
      bridgeWotTitle: 'Window of Tolerance Check', bridgeWotDesc: 'Map hyperarousal vs. freeze patterns across your week.',
      bridgeGroundTitle: '5-4-3-2-1 Grounding Tool', bridgeGroundDesc: 'Anchor dissociation or sudden panic back into the physical room.',
      faqTitle: 'Frequently Asked Questions', refTitle: 'Somatic & Neuroscience References',
      discTitle: 'Editorial Self-Reflection Disclaimer:',
      discText: 'This somatic regulation menu offers general breathing and orienting practices for everyday stress recovery, not medical treatment or emergency mental health care.',
      privacy: 'Privacy Policy', terms: 'Terms',
      stickyTitle: 'Still holding tension in your jaw or shoulders?',
      stickySub: 'Open the 6-Zone Somatic Body Map & 60s PMR Unwinder',
      stickyBtn: 'Body Map →',
      copied: 'Vagal reset menu copied!', shared: 'Tool link copied!', savedCard: '1080×1920 Nervous System Reset Card saved!',
      cardBadge: 'VAGAL TONE · 60S SIGH RESET', cardSub: '4s Inhale · 1s Top-Up · 6s Long Exhale', cardDurLabel: 'Duration', cardDurVal: '60 Sec', cardStateLabel: 'State'
    },
    ko: {
      title: '미주신경·자율신경계 리셋 메뉴 (60초 생리적 한숨 페이서) | DopaBrain',
      metaDesc: '과각성(초조)·저각성(무기력/동결)·감각 과부하 중 지금 몸의 자율신경 상태를 고르고 60초 생리적 한숨 페이서와 3분 신체 리셋 메뉴를 실행하세요.',
      skip: '미주신경 리셋 메뉴로 이동', back: '← 멘탈 웰니스 랩', langLabel: '언어:',
      kicker: '신체 기반 미주신경 조절 랩', heroTitle: '미주신경·신경계 리셋 메뉴',
      heroLead: '자율신경계 경보는 생각만으로 꺼지지 않습니다. 지금 몸이 보내는 신호(과각성·무기력 동결·감각 과부하)를 선택해 맞춤 3단계 미주신경 리셋과 60초 생리적 한숨 호흡을 바로 따라해 보세요.',
      chip1: '3가지 자율신경 상태', chip2: '60초 생리적 한숨', chip3: '100% 로컬 비공개',
      step1Badge: '1단계 • 지금 몸의 자율신경 신호 선택',
      step1Title: '지금 내 몸 상태와 가장 가까운 신호는 무엇인가요?',
      step1Sub: '바람이 아니라 지금 실제 몸에서 느껴지는 감각을 고르세요.',
      buildBtn: '맞춤 미주신경 리셋 메뉴 생성', resetBtn: '초기화',
      resultBadge: '2단계 • 나의 상태 맞춤 3분 신경계 리셋',
      pacerTitle: '60초 생리적 한숨(Physiological Sigh) 페이서',
      pacerStart: '60초 호흡 시작', pacerPause: '일시 정지',
      menuTitle: '3분 안에 끝내는 3단계 미주신경 리셋',
      cueTitle: '신경계 안전 신호 문장',
      storyBtn: '1080×1920 리셋 카드 저장 (PNG)', copyBtn: '메뉴 복사', shareBtn: '도구 공유',
      bridgeSomaticTitle: '신체 긴장 바디맵 & PMR', bridgeSomaticDesc: '턱·목·어깨·가슴에 뭉친 긴장을 60초 근육 이완으로 풀어냅니다.',
      bridgeWotTitle: '인내의 창 자가체크', bridgeWotDesc: '주간 과각성과 무기력 동결 패턴을 한눈에 파악합니다.',
      bridgeGroundTitle: '5-4-3-2-1 감각 그라운딩', bridgeGroundDesc: '갑작스러운 불안이나 멍함을 오감으로 지금 여기에 고정합니다.',
      faqTitle: '자주 묻는 질문', refTitle: '신체 심리 및 신경과학 참고문헌',
      discTitle: '편집 및 자기성찰 안내:',
      discText: '본 도구는 일상적 스트레스 회복을 돕는 호흡·감각 안내 메뉴이며 의학적 치료나 응급 의료 개입이 아닙니다.',
      privacy: '개인정보처리방침', terms: '이용약관',
      stickyTitle: '턱이나 어깨에 아직 긴장이 남아 있나요?',
      stickySub: '6부위 신체 긴장 바디맵 & 60초 PMR 이완을 이어가세요',
      stickyBtn: '바디맵 열기 →',
      copied: '미주신경 리셋 메뉴를 복사했습니다!', shared: '도구 링크를 복사했습니다!', savedCard: '1080×1920 신경계 리셋 카드를 저장했습니다!',
      cardBadge: '미주신경 · 60초 한숨 리셋', cardSub: '4초 들숨 · 1초 추가 들숨 · 6초 긴 날숨', cardDurLabel: '시간', cardDurVal: '60초', cardStateLabel: '상태'
    },
    zh: {
      title: '迷走神经与神经系统重置菜单（60秒生理叹息）| DopaBrain',
      metaDesc: '免费12语言迷走神经调节菜单。根据交感亢奋、冻结麻木或感官过载状态匹配3步躯体重置与60秒生理性叹息呼吸节拍器。',
      skip: '跳至迷走神经重置菜单', back: '← 心理健康实验室', langLabel: '语言：',
      kicker: '躯体调节与迷走神经实验室', heroTitle: '迷走神经与神经系统重置',
      heroLead: '自主神经警报无法单靠想通来关闭。选择你当下的身体状态——紧绷亢奋、冻结麻木或感官过载，获取3步躯体重置菜单与60秒生理叹息节拍器。',
      chip1: '3种自主神经状态', chip2: '60秒生理性叹息', chip3: '100% 本地隐私',
      step1Badge: '第 1 步 • 察觉此刻身体的自主神经信号',
      step1Title: '现在哪一种身体信号最贴近你的感受？',
      step1Sub: '选择身体此刻真实发出的信号，而非你希望自己有的状态。',
      buildBtn: '生成专属神经重置菜单', resetBtn: '重置',
      resultBadge: '第 2 步 • 匹配你当下状态的3分钟躯体菜单',
      pacerTitle: '60秒生理性叹息呼吸节拍器',
      pacerStart: '开始60秒呼吸', pacerPause: '暂停',
      menuTitle: '3分钟内完成的3步迷走神经重置',
      cueTitle: '身体安全锚定语',
      storyBtn: '保存 1080×1920 卡片 (PNG)', copyBtn: '复制菜单', shareBtn: '分享工具',
      bridgeSomaticTitle: '身体紧张部位图与渐进放松', bridgeSomaticDesc: '用60秒肌肉渐进放松释放下颌、肩颈、胸口与腹部紧绷。',
      bridgeWotTitle: '耐受窗口神经系统自检', bridgeWotDesc: '识别一周内的过度唤醒与功能性冻结波动模式。',
      bridgeGroundTitle: '5-4-3-2-1 感官着陆练习', bridgeGroundDesc: '将抽离或突如其来的恐慌重新锚定回当下的房间。',
      faqTitle: '常见问题解答', refTitle: '躯体心理学与神经科学参考',
      discTitle: '编辑与自我反思声明：',
      discText: '本躯体调节菜单仅提供日常压力恢复用的呼吸与定向练习，不构成医疗诊断、治疗或紧急心理干预。',
      privacy: '隐私政策', terms: '使用条款',
      stickyTitle: '下巴或肩膀依然紧绷吗？',
      stickySub: '打开6部位身体紧张地图与60秒渐进肌肉放松',
      stickyBtn: '身体地图 →',
      copied: '已复制迷走神经重置菜单！', shared: '已复制工具链接！', savedCard: '已保存 1080×1920 神经重置卡片！',
      cardBadge: '迷走神经 · 60秒叹息重置', cardSub: '4秒吸气 · 1秒补吸 · 6秒长呼气', cardDurLabel: '时长', cardDurVal: '60秒', cardStateLabel: '状态'
    },
    ja: {
      title: '迷走神経・自律神経リセットメニュー（60秒呼吸）| DopaBrain',
      metaDesc: '交感神経の過覚醒・フリーズ低覚醒・感覚過負荷から今の身体状態を選び、科学的根拠のある3ステップ調整と60秒生理的ため息ペーサーをローカルで実行。',
      skip: 'リセットメニューへ', back: '← ウェルネスラボ', langLabel: '言語：',
      kicker: 'ソマティック＆迷走神経調整ラボ', heroTitle: '迷走神経・自律神経リセット',
      heroLead: '自律神経のアラームは思考だけでは止まりません。今の身体状態（過覚醒・シャットダウン・感覚過負荷）を選び、3分間のソマティック調整と60秒生理的ため息を実行しましょう。',
      chip1: '3つの自律神経状態', chip2: '60秒生理的ため息', chip3: '100% ローカル非公開',
      step1Badge: 'ステップ 1 • 今の身体サインを確認',
      step1Title: '今、あなたの身体に一番近い状態はどれですか？',
      step1Sub: '理想ではなく、いま実際に身体が発しているサインを選んでください。',
      buildBtn: '状態別リセットを作成', resetBtn: 'リセット',
      resultBadge: 'ステップ 2 • 今の状態に合う3分間リセットメニュー',
      pacerTitle: '60秒 生理的ため息ペーサー',
      pacerStart: '60秒呼吸を開始', pacerPause: '一時停止',
      menuTitle: '3分以内でできる3ステップ迷走神経リセット',
      cueTitle: '身体への安心キュー',
      storyBtn: '1080×1920 カード保存 (PNG)', copyBtn: 'メニューをコピー', shareBtn: 'ツールを共有',
      bridgeSomaticTitle: '身体緊張ボディマップ＆PMR', bridgeSomaticDesc: '顎・肩・胸・お腹のこわばりを60秒の筋弛緩でゆるめます。',
      bridgeWotTitle: '耐性の窓チェックイン', bridgeWotDesc: '過覚醒とフリーズの波を週間単位で把握します。',
      bridgeGroundTitle: '5-4-3-2-1 感覚グラウンディング', bridgeGroundDesc: '急な不安や現実感の低下を五感で今この部屋へ戻します。',
      faqTitle: 'よくある質問', refTitle: 'ソマティック・神経科学リファレンス',
      discTitle: '編集および自己理解に関するご案内：',
      discText: '本メニューは日常のストレス回復を助ける呼吸・定位ワークであり、医療行為や緊急メンタルケアではありません。',
      privacy: 'プライバシーポリシー', terms: '利用規約',
      stickyTitle: 'まだ顎や肩に力が残っていますか？',
      stickySub: '6部位ボディマップと60秒PMRリラックスを開く',
      stickyBtn: 'ボディマップ →',
      copied: '迷走神経リセットメニューをコピーしました！', shared: 'ツールリンクをコピーしました！', savedCard: '1080×1920 リセットカードを保存しました！',
      cardBadge: '迷走神経 · 60秒ため息リセット', cardSub: '4秒吸う · 1秒追加吸い · 6秒長く吐く', cardDurLabel: '時間', cardDurVal: '60秒', cardStateLabel: '状態'
    },
    de: {
      title: 'Vagusnerv & Nervensystem Reset-Menü (60s) | DopaBrain',
      metaDesc: 'Kostenloses 12-Sprachen-Vagusnerv-Reset-Menü. Ordne deinen autonomen Zustand ein und starte ein passendes 3-Schritte-Somatik-Menü samt 60s Seufzer-Pacer.',
      skip: 'Zum Reset-Menü springen', back: '← Wellness-Lab', langLabel: 'Sprache:',
      kicker: 'SOMATISCHES & VAGALES REGULATIONS-LAB', heroTitle: 'Vagusnerv & Nervensystem Reset',
      heroLead: 'Dein Körper kann sich aus einem autonomen Alarm nicht einfach herausdenken. Wähle deinen jetzigen Zustand — Überdreht, Erstarrt oder Reizüberflutet — für ein 3-Schritte-Menü und den 60s Physiologischen Seufzer.',
      chip1: '3 Autonome Zustände', chip2: '60s Physiologischer Seufzer', chip3: '100% Privat (Lokal)',
      step1Badge: 'SCHRITT 1 • AKTUELLES KÖRPERSIGNAL PRÜFEN',
      step1Title: 'Welcher autonome Zustand fühlt sich gerade am nächsten an?',
      step1Sub: 'Wähle das Signal, das dein Körper jetzt sendet — nicht was du dir wünschst.',
      buildBtn: 'Reset-Menü erstellen', resetBtn: 'Zurücksetzen',
      resultBadge: 'SCHRITT 2 • DEIN PASSENDES 3-MINUTEN-MENÜ',
      pacerTitle: '60-Sekunden-Pacer: Physiologischer Seufzer',
      pacerStart: '60s starten', pacerPause: 'Pause',
      menuTitle: '3-Schritte-Vagus-Reset (unter 3 Minuten)',
      cueTitle: 'Körper-Sicherheitssatz',
      storyBtn: '1080×1920 Karte speichern (PNG)', copyBtn: 'Menü kopieren', shareBtn: 'Tool teilen',
      bridgeSomaticTitle: 'Somatische Spannungskarte', bridgeSomaticDesc: 'Löse Kiefer-, Nacken-, Brust- und Bauchspannung mit 60s PMR.',
      bridgeWotTitle: 'Toleranzfenster-Check', bridgeWotDesc: 'Erkenne Hyperarousal- und Freeze-Muster über deine Woche.',
      bridgeGroundTitle: '5-4-3-2-1 Grounding-Tool', bridgeGroundDesc: 'Ankere Dissoziation oder akute Unruhe wieder sicher im Raum.',
      faqTitle: 'Häufig gestellte Fragen', refTitle: 'Somatische & Neurowissenschaftliche Quellen',
      discTitle: 'Redaktioneller Selbstreflexions-Hinweis:',
      discText: 'Dieses somatische Menü bietet allgemeine Atem- und Orientierungsübungen für die Alltagsstress-Erholung, keine medizinische Behandlung oder Notfallhilfe.',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen',
      stickyTitle: 'Noch Spannung im Kiefer oder in den Schultern?',
      stickySub: 'Öffne die 6-Zonen-Körperkarte & 60s Muskelentspannung',
      stickyBtn: 'Körperkarte →',
      copied: 'Vagus-Reset-Menü kopiert!', shared: 'Tool-Link kopiert!', savedCard: '1080×1920 Reset-Karte gespeichert!',
      cardBadge: 'VAGUS-TONUS · 60S SEUFZER-RESET', cardSub: '4s Einatmen · 1s Nachatmen · 6s Ausatmen', cardDurLabel: 'Dauer', cardDurVal: '60 Sek', cardStateLabel: 'Zustand'
    },
    fr: {
      title: 'Menu de Réinitialisation Vagale & Système Nerveux | DopaBrain',
      metaDesc: 'Menu gratuit en 12 langues pour apaiser le nerf vague. Adaptez 3 micro-exercices somatiques à votre état autonome avec un guide de soupir physiologique de 60s.',
      skip: 'Aller au menu vagal', back: '← Laboratoire', langLabel: 'Langue :',
      kicker: 'LABO DE RÉGULATION SOMATIQUE & VAGALE', heroTitle: 'Reset Vagal & Système Nerveux',
      heroLead: 'Le corps ne peut pas désactiver une alarme autonome par la seule pensée. Choisissez votre état actuel — Suractivé, Figé ou Surstimulé — pour obtenir un menu en 3 étapes et un guide respiratoire de 60s.',
      chip1: '3 États Autonomes', chip2: 'Soupir Physiologique 60s', chip3: '100% Privé (Local)',
      step1Badge: 'ÉTAPE 1 • OBSERVER LE SIGNAL DU CORPS',
      step1Title: 'Quel état autonome vous correspond le plus maintenant ?',
      step1Sub: 'Sélectionnez ce que votre corps signale réellement en cet instant.',
      buildBtn: 'Créer mon menu vagal', resetBtn: 'Réinitialiser',
      resultBadge: 'ÉTAPE 2 • VOTRE MENU SOMATIQUE EN 3 MINUTES',
      pacerTitle: 'Guide du Soupir Physiologique (60 secondes)',
      pacerStart: 'Lancer 60s', pacerPause: 'Pause',
      menuTitle: 'Menu Vagal en 3 Étapes (Moins de 3 Minutes)',
      cueTitle: 'Phrase de Sécurité Corporelle',
      storyBtn: 'Enregistrer carte 1080×1920 (PNG)', copyBtn: 'Copier le menu', shareBtn: 'Partager',
      bridgeSomaticTitle: 'Carte des Tensions Corporelles', bridgeSomaticDesc: 'Détendez mâchoire, épaules, thorax et ventre en 60s (PMR).',
      bridgeWotTitle: 'Bilan Fenêtre de Tolérance', bridgeWotDesc: 'Repérez vos phases d’hyperactivation ou de figement.',
      bridgeGroundTitle: 'Ancrage Sensoriel 5-4-3-2-1', bridgeGroundDesc: 'Ramenez votre attention dans la pièce par les cinq sens.',
      faqTitle: 'Questions Fréquentes', refTitle: 'Références Somatiques & Neurosciences',
      discTitle: 'Avertissement d’Auto-Réflexion :',
      discText: 'Ce menu somatique propose des pratiques générales de respiration et d’orientation pour le stress quotidien, et ne remplace pas un suivi médical ou une aide d’urgence.',
      privacy: 'Confidentialité', terms: 'Conditions',
      stickyTitle: 'Encore de la tension dans la mâchoire ou les épaules ?',
      stickySub: 'Ouvrez la carte corporelle en 6 zones & relaxation 60s',
      stickyBtn: 'Carte Corporelle →',
      copied: 'Menu vagal copié !', shared: 'Lien de l’outil copié !', savedCard: 'Carte 1080×1920 enregistrée !',
      cardBadge: 'TONUS VAGAL · SOUPIR 60S', cardSub: '4s Inspirer · 1s Compléter · 6s Expirer', cardDurLabel: 'Durée', cardDurVal: '60 Sec', cardStateLabel: 'État'
    },
    es: { title: 'Menú de Reinicio Vagal y Sistema Nervioso (60s) | DopaBrain', heroTitle: 'Reinicio Vagal y Sistema Nervioso', buildBtn: 'Generar menú de reinicio', resetBtn: 'Reiniciar', pacerStart: 'Iniciar 60s', pacerPause: 'Pausar', storyBtn: 'Guardar tarjeta 1080×1920 (PNG)', copyBtn: 'Copiar', shareBtn: 'Compartir', back: '← Laboratorio', stickyBtn: 'Mapa Corporal →' },
    pt: { title: 'Menu de Reset Vagal e Sistema Nervoso (60s) | DopaBrain', heroTitle: 'Reset Vagal e Sistema Nervioso', buildBtn: 'Gerar menu de reset', resetBtn: 'Redefinir', pacerStart: 'Iniciar 60s', pacerPause: 'Pausar', storyBtn: 'Salvar cartão 1080×1920 (PNG)', copyBtn: 'Copiar', shareBtn: 'Compartilhar', back: '← Laboratório', stickyBtn: 'Mapa Corporal →' },
    ru: { title: 'Перезагрузка блуждающего нерва и нервной системы | DopaBrain', heroTitle: 'Сброс нервной системы (60с)', buildBtn: 'Создать план сброса', resetBtn: 'Сбросить', pacerStart: 'Старт 60с', pacerPause: 'Пауза', storyBtn: 'Сохранить карточку (PNG)', copyBtn: 'Копировать', shareBtn: 'Поделиться', back: '← Лаборатория', stickyBtn: 'Карта тела →' },
    hi: { title: 'वैगल टोन और नर्वस सिस्टम रीसेट मेनू (60s) | DopaBrain', heroTitle: 'नर्वस सिस्टम रीसेट मेनू', buildBtn: 'रीसेट मेनू बनाएँ', resetBtn: 'रीसेट', pacerStart: '60s साँस शुरू करें', pacerPause: 'रोकें', storyBtn: '1080×1920 कार्ड सेव करें (PNG)', copyBtn: 'कॉपी करें', shareBtn: 'शेयर करें', back: '← वेलनेस लैब', stickyBtn: 'बॉडी मैप →' },
    id: { title: 'Menu Reset Saraf Vagus & Sistem Saraf (60d) | DopaBrain', heroTitle: 'Reset Saraf Vagus & Sistem Saraf', buildBtn: 'Buat Menu Reset', resetBtn: 'Reset', pacerStart: 'Mulai 60 Detik', pacerPause: 'Jeda', storyBtn: 'Simpan Kartu 1080×1920 (PNG)', copyBtn: 'Salin', shareBtn: 'Bagikan', back: '← Lab Kesehatan', stickyBtn: 'Peta Tubuh →' },
    tr: { title: 'Vagal Tonus ve Sinir Sistemi Sıfırlama Menüsü | DopaBrain', heroTitle: 'Sinir Sistemi Sıfırlama (60sn)', buildBtn: 'Sıfırlama Menüsü Oluştur', resetBtn: 'Sıfırla', pacerStart: '60sn Başlat', pacerPause: 'Duraklat', storyBtn: '1080×1920 Kartı Kaydet (PNG)', copyBtn: 'Kopyala', shareBtn: 'Paylaş', back: '← Laboratuvar', stickyBtn: 'Beden Haritası →' }
  };

  var STATES = [
    {
      id: 'wired', emoji: '⚡',
      name: {
        en: 'Wired, Racing or On-Edge (Sympathetic)',
        ko: '과각성 · 심장 두근거림 · 초조 (교감신경 항진)',
        zh: '亢奋紧绷 · 心跳加速 · 坐立难安（交感神经激活）',
        ja: '過覚醒・ソワソワ・焦燥感（交感神経優位）',
        de: 'Überdreht, rastlos oder unter Strom (Sympathikus)',
        fr: 'Suractivé, agité ou à cran (Sympathique)',
        es: 'Acelerado, inquieto o al límite (Simpático)',
        pt: 'Acelerado, agitado ou no limite (Simpático)'
      },
      sub: {
        en: 'Tight chest, fast thoughts, irritability, or sudden dread',
        ko: '가슴 답답함, 빠른 생각, 예민함, 갑작스러운 불안',
        zh: '胸口发紧、思绪飞快、易怒烦躁或突然涌起紧张感',
        ja: '胸の締めつけ、思考の暴走、イライラ、急な不安感',
        de: 'Enge in der Brust, Gedankenrasen, Gereiztheit oder Unruhe',
        fr: 'Poitrine serrée, pensées rapides, irritabilité ou alarme soudaine',
        es: 'Pecho apretado, pensamientos rápidos, irritabilidad o alarma súbita',
        pt: 'Peito apertado, mente rápida, irritabilidade ou alarme repentino'
      },
      title: {
        en: 'Engage the Vagal Brake — Lengthen Your Exhale',
        ko: '미주신경 브레이크 가동 — 날숨을 길게 늘리세요',
        zh: '启动迷走神经刹车 — 有意识延长呼气',
        ja: '迷走神経ブレーキを作動 — 吐く息を長く伸ばす',
        de: 'Vagus-Bremse aktivieren — Ausatmung verlängern',
        fr: 'Activer le frein vagal — Allonger l’expiration',
        es: 'Activar el Freno Vagal — Alarga tu Exhalación',
        pt: 'Ativar o Freio Vagal — Alongue sua Expiração'
      },
      desc: {
        en: 'Your sympathetic accelerator is stuck down. Extended exhales and cool facial temperature signal the vagus nerve to slow heart rate within 60 seconds.',
        ko: '교감신경 가속 페달이 밟힌 상태입니다. 들숨보다 긴 날숨과 차가운 물 자극은 60초 안에 심박수를 낮추는 가장 빠른 생리적 브레이크입니다.',
        zh: '你的交感神经油门正被踩住。比吸气更长的呼气以及面颊/手腕的微凉触感，能在60秒内向迷走神经发送减速信号。',
        ja: '交感神経のアクセルが踏み込まれた状態です。吸う息より長い呼気と冷たい水刺激は、60秒以内に心拍を落ち着かせる最も速い生理的ブレーキになります。',
        de: 'Dein sympathisches Gaspedal klemmt gerade. Längeres Ausatmen und kühle Temperatur an Gesicht oder Handgelenken signalisieren dem Vagusnerv innerhalb von 60 Sekunden Entwarnung.',
        fr: 'Votre accélérateur sympathique est bloqué. Des expirations prolongées et une sensation fraîche sur le visage ou les poignets envoient un signal vagal d’apaisement en 60 secondes.',
        es: 'Tu acelerador simpático está bloqueado. Exhalaciones largas y frescor en el rostro señalan al nervio vago bajar el pulso en 60 segundos.',
        pt: 'Seu acelerador simpático está travado. Expirações longas e frescor no rosto sinalizam ao nervo vago reduzir os batimentos em 60 segundos.'
      },
      steps: {
        en: [
          'Run 4 cycles of the 60s Physiological Sigh pacer above (double inhale through nose, long slow mouth exhale).',
          'Splash cool water on your cheeks/forehead or hold a cold glass against your palms for 20 seconds (mammalian dive reflex).',
          'Drop your shoulders 2 inches away from your ears and unclench your jaw on the next exhale.'
        ],
        ko: [
          '위 60초 생리적 한숨 페이서를 따라 4회 호흡하세요 (코로 두 번 들이마시고 입으로 길게 내쉬기).',
          '찬물로 얼굴이나 손목을 20초간 식히거나 차가운 컵을 양손에 감싸세요 (포유류 잠수 반사).',
          '다음 날숨에 어금니 힘을 풀고 어깨를 귀에서 3cm 아래로 툭 떨어뜨리세요.'
        ],
        zh: [
          '跟随上方60秒生理性叹息节拍器完成4轮呼吸（用鼻连吸两次，再用嘴缓缓长呼气）。',
          '用微凉的水轻拍脸颊或手腕20秒，或双手握住冰凉水杯（激活哺乳动物潜水反射）。',
          '下一次呼气时松开紧咬的牙关，让双肩自然下沉远离耳朵。'
        ],
        ja: [
          '上の60秒生理的ため息ペーサーに沿って4サイクル呼吸します（鼻から2回吸って、口から長く吐く）。',
          '冷たい水で頬や手首を20秒冷やすか、冷たいグラスを両手で包みます（哺乳類潜水反射）。',
          '次の吐く息で奥歯の噛みしめを解き、両肩を耳からふわっと下げます。'
        ],
        de: [
          'Mache 4 Zyklen mit dem 60s-Seufzer-Pacer oben (zweimal durch die Nase einatmen, lang durch den Mund ausatmen).',
          'Kühle Wangen oder Handgelenke 20 Sekunden mit kaltem Wasser oder halte ein kühles Glas (Tauchreflex).',
          'Lass beim nächsten Ausatmen den Kiefer locker und senke die Schultern bewusst ab.'
        ],
        fr: [
          'Effectuez 4 cycles avec le guide ci-dessus (double inspiration nasale suivie d’une longue expiration buccale).',
          'Rafraîchissez vos joues ou poignets 20 secondes à l’eau fraîche ou tenez un verre froid (réflexe d’immersion).',
          'Desserrez la mâchoire et abaissez vos épaules loin des oreilles à la prochaine expiration.'
        ],
        es: ['Haz 4 ciclos del guía de Suspiro Fisiológico arriba (doble inhalación nasal y exhalación lenta por la boca).', 'Refresca mejillas o muñecas con agua fría 20 segundos (reflejo de inmersión).', 'Baja los hombros lejos de las orejas y suelta la mandíbula al exhalar.'],
        pt: ['Faça 4 ciclos do guia de Suspiro Fisiológico acima (inspiração dupla pelo nariz e expiração longa pela boca).', 'Molhe o rosto ou os pulsos com água fria por 20 segundos (reflexo de mergulho).', 'Solte os ombros longe das orelhas e relaxe o maxilar na próxima expiração.']
      },
      cue: {
        en: '"My nervous system is firing a false alarm, not a real emergency. Every long exhale tells my heart it is safe to slow down."',
        ko: '"지금 심장이 뛰는 것은 과민 경보일 뿐 실제 위기가 아니다. 길게 내쉬는 숨마다 내 몸에 안전 신호가 전달된다."',
        zh: '“我的神经系统只是误触发了警报，并非真正的危机。每一次长呼气都在告诉心跳可以安全地慢下来。”',
        ja: '「いま鳴っているのは本当の危機ではなく誤作動のアラーム。長く吐く息ごとに、心臓へ『もう安全だ』と伝わっていく。」',
        de: '„Mein Nervensystem meldet nur einen Fehlalarm, keinen echten Notfall. Jedes lange Ausatmen signalisiert meinem Herzen Sicherheit.“',
        fr: '« Mon système nerveux déclenche une fausse alarme, pas un danger réel. Chaque longue expiration indique à mon cœur qu’il peut ralentir. »',
        es: '«Mi sistema nervioso disparó una falsa alarma, no un peligro real. Cada exhalación larga le avisa a mi corazón que puede ir lento.»',
        pt: '“Meu sistema nervoso disparou um alarme falso, não um perigo real. Cada expiração longa avisa meu coração que está seguro desacelerar.”'
      }
    },
    {
      id: 'shutdown', emoji: '🧊',
      name: {
        en: 'Shut-Down, Heavy or Numb (Dorsal Freeze)',
        ko: '저각성 · 멍함 · 무기력 동결 (배측 미주신경)',
        zh: '低落沉重 · 发木卡住 · 动力冻结（背侧迷走模式）',
        ja: '低覚醒・重だるさ・無気力フリーズ（背側迷走神経）',
        de: 'Abgeschaltet, schwer oder taub (Dorsaler Freeze)',
        fr: 'Éteint, lourd ou figé (Figement dorsal)',
        es: 'Apagado, pesado o bloqueado (Inmovilidad Dorsal)',
        pt: 'Desligado, pesado ou travado (Congelamento Dorsal)'
      },
      sub: {
        en: 'Brain fog, flat mood, staring at screens, feeling disconnected',
        ko: '아무것도 하기 싫음, 멍한 느낌, 감정 마비, 현실감 저하',
        zh: '脑雾发空、情绪平淡麻木、盯着屏幕发呆、觉得与现实疏离',
        ja: 'ブレインフォグ、感情の平坦化、画面を見つめたまま動けない',
        de: 'Brain Fog, flache Stimmung, Starren auf Bildschirme, Entfremdung',
        fr: 'Brouillard mental, humeur plate, regard figé sur l’écran, déconnexion',
        es: 'Niebla mental, ánimo plano, mirada fija en pantalla, desconexión',
        pt: 'Névoa mental, humor apático, olhar fixo na tela, desconexión'
      },
      title: {
        en: 'Gentle Mobilization — Warm Up Without Pressure',
        ko: '부드러운 깨우기 — 압박 없이 감각을 되살리세요',
        zh: '温和唤醒流动 — 不施压地恢复身体感官',
        ja: 'やさしい再起動 — プレッシャーなしで感覚を温める',
        de: 'Sanfte Mobilisierung — Aufwärmen ohne Druck',
        fr: 'Mobilisation douce — Réveiller sans forcer',
        es: 'Movilización Suave — Despertar Sin Presión',
        pt: 'Mobilização Gentil — Despertar Sem Pressão'
      },
      desc: {
        en: 'When overloaded for too long, the nervous system flips into energy-saving freeze. Skip intense workouts—use gentle orienting, warmth, and vocal vibration.',
        ko: '과부하가 오래 지속되면 신경계가 에너지를 아끼려고 동결 모드로 전환합니다. 무리한 의지 대신 부드러운 시선 이동·온기·허밍으로 천천히 깨우세요.',
        zh: '长期超负荷会让神经系统切换为节能冻结模式。不要强迫自己剧烈运动——用柔和环顾、温热触感与喉咙轻哼慢慢解冻。',
        ja: '過負荷が長く続くと、神経系は省エネのためのフリーズ状態に入ります。根性論ではなく、穏やかな視線移動・温かさ・ハミングでゆっくり温めましょう。',
        de: 'Nach zu langer Überlastung schaltet das Nervensystem in den Energiespar-Freeze. Verzichte auf harten Druck — nutze sanfte Orientierung, Wärme und Summen.',
        fr: 'Après une surcharge prolongée, le système nerveux passe en mode figement économe. Évitez de vous brusquer : privilégiez l’orientation visuelle douce, la chaleur et le fredonnement.',
        es: 'Tras sobrecarga larga, el sistema nervioso ahorra energía apagándose. Evita exigirte mucho: usa orientación visual, calor y vibración vocal.',
        pt: 'Após sobrecarga longa, o sistema entra em economia de energia. Evite se forçar: use orientação visual suave, calor e vibração vocal.'
      },
      steps: {
        en: [
          'Slowly turn your head left and right, naming 3 neutral colors or textures in the room (gentle orienting).',
          'Hum a low, steady "vooo" sound for 3 exhales—throat vibration stimulates ventral vagal fibers.',
          'Stand up, shake out your wrists for 15 seconds, and drink half a glass of warm or room-temperature water.'
        ],
        ko: [
          '고개를 천천히 좌우로 돌리며 방 안의 색깔 3가지와 질감 2가지를 소리 내어 이름 붙이세요.',
          '낮고 부드러운 "음—" 허밍으로 3회 길게 내쉬어 목의 미주신경 진동을 깨우세요.',
          '자리에서 일어나 손목을 15초간 가볍게 털고 미지근한 물 반 잔을 마시세요.'
        ],
        zh: [
          '缓缓左右转动头部，说出房间里看到的3种中性颜色或材质（温和空间定向）。',
          '连续3次呼气时轻声发出低沉稳定的“嗡——”声，利用喉部振动温和唤醒腹侧迷走神经。',
          '起身轻轻甩动手腕15秒，喝半杯温水或常温水。'
        ],
        ja: [
          '首をゆっくり左右に動かし、部屋にある中立的な色を3つ声に出して確認します（やさしい定位）。',
          '低く穏やかな「うーーん」というハミングで3回長く吐き、喉の振動で迷走神経を刺激します。',
          '立ち上がって手首を15秒軽く振り、白湯または常温の水を半杯飲みます。'
        ],
        de: [
          'Drehe den Kopf langsam nach links und rechts und benenne 3 neutrale Farben oder Texturen im Raum.',
          'Summe 3 Ausatmungen lang ein tiefes, ruhiges „Vooo“ — die Vibration aktiviert den ventralen Vagus.',
          'Steh kurz auf, schüttle deine Handgelenke 15 Sekunden aus und trinke ein halbes Glas warmes Wasser.'
        ],
        fr: [
          'Tournez lentement la tête de gauche à droite en nommant 3 couleurs ou textures neutres autour de vous.',
          'Fredonnez un son grave et stable (« vooo ») sur 3 expirations pour stimuler le nerf vague ventral.',
          'Levez-vous, secouez doucement les poignets pendant 15 secondes et buvez un demi-verre d’eau tiède.'
        ],
        es: ['Gira despacio la cabeza a izquierda y derecha nombrando 3 colores o texturas neutras en la sala.', 'Tararea un sonido grave estable («vooo») en 3 exhalaciones para estimular el nervio vago ventral.', 'Ponte de pie, sacude las muñecas 15 segundos y bebe medio vaso de agua tibia.'],
        pt: ['Vire devagar a cabeça para os lados nomeando 3 cores ou texturas neutras no ambiente.', 'Emita um som grave contínuo (“vooo”) por 3 expirações para ativar o nervo vago ventral.', 'Levante-se, sacuda os pulsos por 15 segundos e beba meio copo de água morna.']
      },
      cue: {
        en: '"Freeze is my body trying to protect me from burnout. One tiny gentle movement is enough to begin thawing."',
        ko: '"무기력함은 게으름이 아니라 지친 몸의 보호 모드다. 아주 작은 움직임 하나면 다시 흐름을 열기에 충분하다."',
        zh: '“冻结不是懒惰，而是身体在保护我免于彻底耗竭。一个微小而温柔的动作就足以开启解冻。”',
        ja: '「動かなくなるのは怠けではなく、疲れ切った身体の防御モード。ほんの小さな優しい動きひとつで流れは戻り始める。」',
        de: '„Freeze ist kein Versagen, sondern der Schutzmodus meines Körpers. Eine winzige, sanfte Bewegung reicht zum Auftauen.“',
        fr: '« Le figement est une protection contre l’épuisement, pas de la paresse. Un tout petit mouvement doux suffit pour amorcer le dégel. »',
        es: '«El bloqueo es mi cuerpo protegiéndome del agotamiento. Un movimiento diminuto y suave basta para empezar a descongelarme.»',
        pt: '“O travamento é meu corpo me protegendo da exaustão. Um pequeno movimento gentil já basta para começar a destravar.”'
      }
    },
    {
      id: 'overstim', emoji: '🔊',
      name: {
        en: 'Overstimulated & Sensory-Flooded (HSP Load)',
        ko: '감각 과부하 · 소음/화면 피로 (초민감 상태)',
        zh: '感官过载 · 声音与屏幕疲劳（高敏感超负荷）',
        ja: '感覚過負荷・音や画面の疲労（HSP負荷）',
        de: 'Reizüberflutet & sensorisch überladen (HSP-Last)',
        fr: 'Surstimulé & submergé sensoriellement (Charge HSP)',
        es: 'Sobreestimulado y Saturado (Carga HSP)',
        pt: 'Hiperestimulado e Saturado (Carga HSP)'
      },
      sub: {
        en: 'Too many tabs, noise, bright screens, snapping at tiny interruptions',
        ko: '소음·빛·알림에 예민해지고 사소한 자극에도 짜증이 치밀어 오름',
        zh: '标签页太多、环境嘈杂、屏幕刺眼，连微小的打断都让人烦躁',
        ja: 'タブの開きすぎ、騒音、眩しい光、些細な割り込みに限界を感じる',
        de: 'Zu viele Tabs, Lärm, grelles Licht, Gereiztheit bei Kleinigkeiten',
        fr: 'Trop d’onglets, bruit, écrans vifs, irritabilité à la moindre interruption',
        es: 'Demasiadas pestañas, ruido, luces intensas, fastidio ante cada interrupción',
        pt: 'Abas demais, barulho, luz forte, irritação a cada pequena interrupção'
      },
      title: {
        en: 'Reduce Input First — Give Your Cortex Quiet',
        ko: '자극 차단 우선 — 감각 입력을 먼저 낮추세요',
        zh: '先做感官减法 — 给大脑皮层片刻安静',
        ja: 'まずは入力を減らす — 脳に静けさを渡す',
        de: 'Reize zuerst dimmen — Ruhe für den Kortex',
        fr: 'Réduire les stimulations — Offrir du calme au cortex',
        es: 'Reduce Estímulos Primero — Regala Calma a tu Corteza',
        pt: 'Reduza Estímulos Primeiro — Dê Silêncio ao Córtex'
      },
      desc: {
        en: 'Your sensory filter is saturated. Removing 2 minutes of visual and auditory noise restores executive calm far faster than pushing through.',
        ko: '감각 필터가 꽉 찬 상태입니다. 의지로 버티기보다 빛과 소리를 단 2분만 줄여도 전전두엽의 안정감이 빠르게 회복됩니다.',
        zh: '你的感官过滤器已经饱和。比起硬撑，把光线和声音降低短短2分钟能更快恢复前额叶的平静与清晰感。',
        ja: '感覚フィルターが満杯の状態です。気合で耐えるより、光と音をわずか2分だけ減らす方が前頭前野の落ち着きが速く戻ります。',
        de: 'Dein Reizfilter ist voll. Visuellen und akustischen Lärm für 2 Minuten zu reduzieren stellt Ruhe viel schneller wieder her als Durchbeißen.',
        fr: 'Votre filtre sensoriel est saturé. Couper 2 minutes de bruit visuel et sonore restaure le calme bien plus vite que de forcer.',
        es: 'Tu filtro sensorial está saturado. Cortar 2 minutos de ruido visual y sonoro restaura tu calma mucho antes que forzar.',
        pt: 'Seu filtro sensorial saturou. Cortar 2 minutos de ruído visual e sonoro restaura a calma muito mais rápido do que insistir na força.'
      },
      steps: {
        en: [
          'Dim your screen brightness, silence notifications for 15 minutes, and step away from overhead glare.',
          'Soften your gaze into wide panoramic vision (notice the walls on your left and right edges without moving your eyes).',
          'Complete 60 seconds of slow sighing above with your hands resting warmly over your stomach or thighs.'
        ],
        ko: [
          '화면 밝기를 낮추고 알림을 15분간 끈 뒤 강한 조명이나 소음에서 잠깐 벗어나세요.',
          '시선을 한 점에 고정하지 말고 양옆 주변 시야까지 넓게 보는 파노라마 시선으로 풀어주세요.',
          '배나 허벅지에 손을 따뜻하게 얹고 위 60초 생리적 한숨 호흡을 따라하세요.'
        ],
        zh: [
          '调低屏幕亮度，静音通知15分钟，暂时离开刺眼的头顶灯光或噪音。',
          '放松双眼聚焦，切换成宽广的周边全景视野（目光不动，同时余光感知左右墙面）。',
          '把双手温暖地放在腹部或大腿上，跟随上方60秒节拍器完成慢呼吸。'
        ],
        ja: [
          '画面の明るさを下げ、通知を15分オフにし、強い照明や騒音から少し離れます。',
          '一点凝視をやめ、目を動かさずに左右の壁もぼんやり捉えるパノラマ視覚へ広げます。',
          'お腹や太ももに手を温かく置き、上の60秒生理的ため息をゆっくり行います。'
        ],
        de: [
          'Dimme den Bildschirm, schalte Benachrichtigungen 15 Minuten stumm und tritt aus grellem Deckenlicht.',
          'Weite deinen Blick in ein weiches Panoramasehen (nimm linke und rechte Raumränder wahr, ohne die Augen zu drehen).',
          'Lege die Hände warm auf Bauch oder Oberschenkel und atme 60 Sekunden mit dem Pacer oben.'
        ],
        fr: [
          'Baissez la luminosité, coupez les notifications 15 minutes et éloignez-vous des lumières vives.',
          'Relâchez le regard vers une vision panoramique large (percevez les murs latéraux sans bouger les yeux).',
          'Posez vos mains chaudement sur votre ventre ou vos cuisses et suivez le guide de 60 secondes ci-dessus.'
        ],
        es: ['Baja el brillo de pantalla, silencia avisos 15 minutos y aléjate de luces fuertes del techo.', 'Suaviza la mirada en visión panorámica amplia (nota las paredes laterales sin mover los ojos).', 'Completa 60 segundos de suspiros lentos arriba con las manos apoyadas sobre abdomen o muslos.'],
        pt: ['Abaixe o brilho da tela, silencie notificações por 15 min e saia debaixo de luz forte.', 'Amplie o olhar para visão panorâmica lateral (perceba as paredes sem mexer os olhos).', 'Complete 60 segundos de suspiros lentos acima com as mãos apoiadas sobre barriga ou coxas.']
      },
      cue: {
        en: '"Nothing is wrong with me—my sensory bandwidth is simply full. Stepping back for 2 minutes protects the rest of my day."',
        ko: '"내가 예민해서가 아니라 오늘 감각 용량이 꽉 찼을 뿐이다. 지금 2분의 고요함이 남은 하루를 지켜준다."',
        zh: '“我并没有哪里不对——只是感官带宽已满。后退安静2分钟，就能保护好今天剩下的时间。”',
        ja: '「私に問題があるのではなく、今日は感覚の許容量がいっぱいなだけ。今の2分の静けさが残りの一日を守ってくれる。」',
        de: '„Mit mir stimmt alles — meine sensorische Bandbreite ist einfach voll. 2 Minuten Rückzug schützen den Rest meines Tages.“',
        fr: '« Je n’ai aucun défaut : ma bande passante sensorielle est simplement saturée. 2 minutes de retrait protègent le reste de ma journée. »',
        es: '«No hay nada malo en mí: mi ancho de banda sensorial está lleno. Parar 2 minutos protege el resto de mi día.»',
        pt: '“Não há nada errado comigo — minha banda sensorial apenas encheu. Recuar 2 minutos protege o resto do meu dia.”'
      }
    }
  ];

  var PHASES = {
    in1: {
      en: 'Inhale gently through nose (4s)',
      ko: '1단계: 코로 천천히 들이마시기 (4초)',
      zh: '第1段：用鼻子轻柔吸气（4秒）',
      ja: '1段階：鼻からゆっくり吸う（4秒）',
      de: 'Phase 1: Sanft durch die Nase einatmen (4s)',
      fr: 'Phase 1 : Inspirer doucement par le nez (4s)',
      es: 'Inhala suave por la nariz (4s)',
      pt: 'Inspire suave pelo nariz (4s)'
    },
    in2: {
      en: 'Quick second top-up inhale (1s)',
      ko: '2단계: 코로 짧게 한 번 더 채우기 (1초)',
      zh: '第2段：再用鼻轻短补吸一口（1秒）',
      ja: '2段階：鼻から短くもう一口吸う（1秒）',
      de: 'Phase 2: Kurzes zweites Nachatmen (1s)',
      fr: 'Phase 2 : Petite seconde inspiration (1s)',
      es: 'Segunda inhalación breve de refuerzo (1s)',
      pt: 'Segunda inspiração rápida extra (1s)'
    },
    out: {
      en: 'Long, slow exhale through mouth (6s)',
      ko: '3단계: 입으로 길고 느리게 내쉬기 (6초)',
      zh: '第3段：用嘴缓缓长呼气（6秒）',
      ja: '3段階：口から長くゆっくり吐く（6秒）',
      de: 'Phase 3: Lang und ruhig durch den Mund ausatmen (6s)',
      fr: 'Phase 3 : Longue expiration lente par la bouche (6s)',
      es: 'Exhala lento y largo por la boca (6s)',
      pt: 'Expire longo e devagar pela boca (6s)'
    }
  };

  var state = { lang: 'en', modeId: 'wired' };
  var pacerSec = 60;
  var pacerHandle = null;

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

  function getMode() {
    for (var i = 0; i < STATES.length; i++) {
      if (STATES[i].id === state.modeId) return STATES[i];
    }
    return STATES[0];
  }

  function sendSafeEvent(modeId) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'vagal_reset_complete', {
        tool_slug: 'vagal-nervous-system-reset',
        autonomic_state: modeId,
        locale: state.lang
      });
    }
  }

  function buildGrid() {
    var grid = document.getElementById('stateGrid');
    if (!grid) return;
    grid.textContent = '';
    STATES.forEach(function (st) {
      var btn = document.createElement('button');
      btn.type = 'button';
      var active = st.id === state.modeId;
      btn.className = 'toggle-card' + (active ? ' is-selected' : '');
      btn.setAttribute('data-state', st.id);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');

      var em = document.createElement('span');
      em.className = 'card-emoji';
      em.textContent = st.emoji;
      var strong = document.createElement('strong');
      strong.textContent = pickLang(st.name);
      var sub = document.createElement('span');
      sub.className = 'card-sub';
      sub.textContent = pickLang(st.sub);

      btn.appendChild(em);
      btn.appendChild(strong);
      btn.appendChild(sub);
      btn.addEventListener('click', function () {
        state.modeId = st.id;
        buildGrid();
      });
      grid.appendChild(btn);
    });
  }

  function renderResult(emit) {
    var m = getMode();
    document.getElementById('verdictTitle').textContent = pickLang(m.title);
    document.getElementById('verdictDesc').textContent = pickLang(m.desc);
    document.getElementById('safetyCue').textContent = pickLang(m.cue);

    var ul = document.getElementById('menuList');
    ul.textContent = '';
    pickLang(m.steps).forEach(function (step) {
      var li = document.createElement('li');
      li.textContent = step;
      ul.appendChild(li);
    });

    document.getElementById('resultCard').hidden = false;
    if (emit) sendSafeEvent(m.id);
  }

  function phaseLabel(elapsed) {
    var cycle = elapsed % 11;
    if (cycle < 4) return pickLang(PHASES.in1);
    if (cycle < 5) return pickLang(PHASES.in2);
    return pickLang(PHASES.out);
  }

  function togglePacer() {
    var btn = document.getElementById('sighStartBtn');
    var clock = document.getElementById('sighClock');
    var phase = document.getElementById('sighPhase');
    if (pacerHandle) {
      clearInterval(pacerHandle);
      pacerHandle = null;
      if (btn) btn.textContent = t('pacerStart');
      return;
    }
    if (pacerSec <= 0) pacerSec = 60;
    if (btn) btn.textContent = t('pacerPause');
    if (phase) phase.textContent = phaseLabel(60 - pacerSec);
    pacerHandle = setInterval(function () {
      pacerSec = Math.max(0, pacerSec - 1);
      var m = String(Math.floor(pacerSec / 60)).padStart(2, '0');
      var s = String(pacerSec % 60).padStart(2, '0');
      if (clock) clock.textContent = m + ':' + s;
      if (phase) phase.textContent = phaseLabel(60 - pacerSec);
      if (pacerSec === 0) {
        clearInterval(pacerHandle);
        pacerHandle = null;
        if (btn) btn.textContent = t('pacerStart');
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

    document.getElementById('buildBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('sighStartBtn').addEventListener('click', togglePacer);
    document.getElementById('resetBtn').addEventListener('click', function () {
      state.modeId = 'wired';
      if (pacerHandle) { clearInterval(pacerHandle); pacerHandle = null; }
      pacerSec = 60;
      document.getElementById('sighClock').textContent = '01:00';
      document.getElementById('resultCard').hidden = true;
      buildGrid();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var m = getMode();
      var txt = pickLang(m.steps).join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = 'https://dopabrain.com/portal/tools/vagal-nervous-system-reset.html' + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var m = getMode();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: 'vagal-nervous-system-reset',
        filename: 'dopabrain-vagal-reset-card.png',
        badge: t('cardBadge'),
        headline: pickLang(m.title),
        subtitle: t('cardSub'),
        metrics: [
          { label: t('cardDurLabel'), value: t('cardDurVal') },
          { label: t('cardStateLabel'), value: m.id.toUpperCase() }
        ],
        quote: pickLang(m.cue),
        accent: '#0ea5e9',
        accent2: '#14b8a6'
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
