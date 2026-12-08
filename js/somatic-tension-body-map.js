/* Somatic Tension Body Map & 60s Jacobson PMR Unwinder
 * 100% browser-local, XSS-safe (textContent only), zero external logging, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
  "en": {
    "title": "Somatic Tension Body Map & 60s Unwind Pacer | DopaBrain",
    "metaDesc": "Free 12-language Somatic Tension Body Map & 60-Second Jacobson PMR Pacer. Tap tense areas, decode stress bracing patterns, and melt tension fast locally.",
    "skip": "Skip to Somatic Body Map",
    "back": "← Tools Catalog",
    "langLabel": "Language:",
    "kicker": "SOMATIC & VAGAL RELEASE LAB",
    "heroTitle": "Somatic Tension Body Map & 60s PMR",
    "heroLead": "Your body often sounds the stress alarm hours before your thoughts catch up. Tap every area holding tightness right now to generate a targeted somatic unwind sequence and run a 60-second tension-release pacer.",
    "chip1": "6 Body Tension Zones",
    "chip2": "60s PMR Release Pacer",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • TAP EVERY TIGHT OR HEAVY AREA",
    "step1Title": "Where is your body holding bracing tension right now?",
    "step1Sub": "Check all areas that apply (1 or more) to customize your release menu.",
    "decodeBtn": "Generate My Somatic Unwind Menu",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR SOMATIC RELEASE PLAN",
    "meterLoad": "Somatic Tension Load",
    "meterZones": "Selected Bracing Zones",
    "stepsTitle": "Targeted Zone-by-Zone Release Ritual",
    "startPmr": "Start 60s PMR Unwind",
    "stopPmr": "Pause Pacer",
    "storyBtn": "Save 1080×1920 Somatic Card (PNG)",
    "copyBtn": "Copy Ritual",
    "shareBtn": "Share Tool",
    "bridgeWotTitle": "Window of Tolerance Check",
    "bridgeWotDesc": "See whether hyperarousal or freeze dominates today.",
    "bridgeGroundingTitle": "5-4-3-2-1 Sensory Grounding",
    "bridgeGroundingDesc": "Anchor out of overwhelm into physical sensory cues.",
    "bridgeSleepTitle": "Sleep Chronotype Calculator",
    "bridgeSleepDesc": "Lower evening cortisol and unlock deeper REM recovery.",
    "refTitle": "Somatic Psychology References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This somatic tension map offers gentle everyday stress-release exercises (Jacobson PMR & breathing). It is not physiotherapy or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Still wired after letting your shoulders drop?",
    "stickySub": "Check your Window of Tolerance & autonomic arousal pattern next",
    "stickyBtn": "Tolerance Check →",
    "copied": "Somatic unwind ritual copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 Somatic Card saved!",
    "needOne": "Please tap at least 1 tense body zone first.",
    "pmrReady": "4 cycles × (5s gentle tense + 10s heavy melt-release). Keep tension at comfortable 30%.",
    "pmrDone": "60-second PMR complete! Notice the warm heaviness spreading across your shoulders and jaw.",
    "pmrTenseTpl": "Cycle {cycle}/4: Gently tense (30% effort) for 5 seconds…",
    "pmrReleaseTpl": "Cycle {cycle}/4: Exhale slowly and let every fiber drop heavy for 10 seconds…"
  },
  "ko": {
    "title": "신체 긴장 바디맵 & 60초 PMR 근육 이완 페이서 | DopaBrain",
    "metaDesc": "턱·어깨·가슴·복부·골반·손 중 지금 긴장이 뭉친 부위를 선택하고 부위별 맞춤 이완법과 60초 야콥슨 점진적 근육 이완(PMR) 페이서를 바로 실행해 보세요.",
    "skip": "바디맵으로 이동",
    "back": "← 도구 목록",
    "langLabel": "언어:",
    "kicker": "신체 기반 자율신경 이완 랩",
    "heroTitle": "신체 긴장 바디맵 & 60초 이완기",
    "heroLead": "생각이 알아차리기 전에 몸이 먼저 긴장 경보를 울립니다. 지금 뻣뻣하거나 답답한 부위를 모두 탭해 나만의 부위별 이완 루틴과 60초 점진적 근육 이완(PMR)을 실행해 보세요.",
    "chip1": "6개 신체 긴장 존",
    "chip2": "60초 PMR 이완기",
    "chip3": "100% 브라우저 로컬",
    "step1Badge": "1단계 • 현재 긴장이 느껴지는 부위 선택",
    "step1Title": "지금 내 몸 어디에 불필요한 힘이 들어가 있나요?",
    "step1Sub": "해당하는 부위를 모두 선택(1개 이상)하면 부위별 맞춤 이완법을 생성합니다.",
    "decodeBtn": "맞춤 신체 이완 메뉴 생성하기",
    "resetBtn": "초기화",
    "resultBadge": "2단계 • 나의 부위별 신체 이완 프로토콜",
    "meterLoad": "신체 방어 긴장도",
    "meterZones": "선택된 긴장 부위 수",
    "stepsTitle": "선택한 부위별 맞춤 이완 동작",
    "startPmr": "60초 PMR 이완 시작",
    "stopPmr": "일시 정지",
    "storyBtn": "1080×1920 바디 리셋 카드 저장 (PNG)",
    "copyBtn": "루틴 복사",
    "shareBtn": "도구 공유",
    "bridgeWotTitle": "내성 창(Window of Tolerance) 체크",
    "bridgeWotDesc": "지금 신경계가 과각성인지 무기력 동결인지 확인합니다.",
    "bridgeGroundingTitle": "5-4-3-2-1 감각 그라운딩",
    "bridgeGroundingDesc": "생각 과열에서 벗어나 지금 눈앞의 감각에 안전하게 착지합니다.",
    "bridgeSleepTitle": "수면 크로노타입 계산기",
    "bridgeSleepDesc": "저녁 코르티솔을 낮추고 깊은 수면 회복 리듬을 맞춥니다.",
    "refTitle": "신체 심리 및 이완요법 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 도구는 야콥슨 PMR과 호흡 원리를 활용한 일상 스트레스 완화 가이드이며 물리치료나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "stickyTitle": "어깨 힘을 뺐는데도 신경이 계속 곤두서 있나요?",
    "stickySub": "지금 나의 자율신경 각성 상태(인내의 창)를 함께 확인해 보세요",
    "stickyBtn": "인내의 창 →",
    "copied": "신체 이완 루틴이 복사되었습니다!",
    "shared": "도구 링크가 복사되었습니다!",
    "savedCard": "1080×1920 바디 리셋 카드를 저장했습니다!",
    "needOne": "최소 1개 이상의 신체 부위를 선택해 주세요.",
    "pmrReady": "총 4사이클 (5초 가볍게 힘주기 + 10초 툭 내려놓기). 통증 없이 편안한 30% 힘만 쓰세요.",
    "pmrDone": "60초 PMR 이완 완료! 턱과 어깨에 따뜻하고 노곤한 무게감이 퍼지는 것을 느껴보세요.",
    "pmrTenseTpl": "사이클 {cycle}/4: 5초간 부드럽게 긴장 인식하기…",
    "pmrReleaseTpl": "사이클 {cycle}/4: 입으로 길게 내쉬며 10초간 모든 힘 툭 내려놓기…"
  },
  "zh": {
    "title": "身体紧张部位图与 60 秒 PMR 渐进放松节拍器 | DopaBrain",
    "metaDesc": "免费12语言身体紧张部位图与60秒雅各布森渐进式肌肉放松（PMR）节拍器。点选紧绷部位，在本地生成分部位躯体释放方案。",
    "skip": "跳至身体紧张部位图",
    "back": "← 工具目录",
    "langLabel": "语言：",
    "kicker": "躯体与迷走神经释放实验室",
    "heroTitle": "身体紧张部位图与60秒PMR",
    "heroLead": "在念头反应过来之前，身体往往早几小时拉响了压力警报。点选此刻发紧的所有部位，立即生成分部位释放序列，并配合60秒肌肉渐进放松节拍器。",
    "chip1": "6大身体紧张区",
    "chip2": "60秒 PMR 放松",
    "chip3": "100% 本地隐私",
    "step1Badge": "第 1 步 • 点选每一个紧绷或沉重部位",
    "step1Title": "现在你身体的哪些部位正紧绷着防御性肌肉？",
    "step1Sub": "勾选所有符合的部位（1项或多项）以定制你的躯体释放菜单。",
    "decodeBtn": "生成专属身体释放菜单",
    "resetBtn": "重置",
    "resultBadge": "第 2 步 • 你的躯体逐区放松方案",
    "meterLoad": "躯体紧张负荷",
    "meterZones": "已选紧绷部位",
    "stepsTitle": "分部位定向肌肉释放练习",
    "startPmr": "开始 60 秒 PMR 放松",
    "stopPmr": "暂停节拍器",
    "storyBtn": "保存 1080×1920 躯体卡片 (PNG)",
    "copyBtn": "复制练习方案",
    "shareBtn": "分享工具",
    "bridgeWotTitle": "耐受窗口状态自检",
    "bridgeWotDesc": "查看今天占主导的是过度唤醒还是冻结模式。",
    "bridgeGroundingTitle": "5-4-3-2-1 感官着陆",
    "bridgeGroundingDesc": "把注意力从淹没感锚定回眼前的物理感官线索。",
    "bridgeSleepTitle": "睡眠时型计算器",
    "bridgeSleepDesc": "降低夜间皮质醇，开启更深的睡眠恢复节律。",
    "refTitle": "躯体心理学参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本身体紧张地图提供雅各布森 PMR 与呼吸等日常减压练习，不能替代物理治疗或医学诊疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "stickyTitle": "松开双肩后依然觉得神经紧绷？",
    "stickySub": "接着检查你的情绪耐受窗口与自主神经唤醒状态",
    "stickyBtn": "耐受窗口 →",
    "copied": "已复制躯体释放方案！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 躯体卡片！",
    "needOne": "请先至少点选 1 个紧绷的身体部位。",
    "pmrReady": "4 轮循环 ×（5秒轻度收紧 + 10秒沉重融化放松）。收紧力度保持舒适的 30% 即可。",
    "pmrDone": "60秒 PMR 完成！留意温暖与沉重松弛感正缓缓扩散到肩膀和下颌。",
    "pmrTenseTpl": "第 {cycle}/4 轮：轻柔收紧（约30%力道）保持 5 秒…",
    "pmrReleaseTpl": "第 {cycle}/4 轮：缓缓长吐气，让每条肌纤维沉沉放下 10 秒…"
  },
  "ja": {
    "title": "身体緊張ボディマップ＆60秒PMRリラックス | DopaBrain",
    "metaDesc": "無料12言語の身体緊張ボディマップ＆60秒ヤコブソン漸進的筋弛緩（PMR）ペーサー。こわばる部位をタップして部位別の解放メニューと60秒リラックスを実行。",
    "skip": "ボディマップへ移動",
    "back": "← ツール一覧",
    "langLabel": "言語:",
    "kicker": "ソマティック＆迷走神経リリースラボ",
    "heroTitle": "身体緊張ボディマップ＆60秒PMR",
    "heroLead": "思考が気づく何時間も前に、体はストレス警報を鳴らしています。今こわばりを感じる部位をタップして、部位別のソマティック解放と60秒筋弛緩ペーサーを試しましょう。",
    "chip1": "6つの身体緊張ゾーン",
    "chip2": "60秒PMRペーサー",
    "chip3": "100% ローカル保護",
    "step1Badge": "ステップ 1 • 硬さや重さを感じる部位を選択",
    "step1Title": "今、体のどこに無意識の力み（防御緊張）が入っていますか？",
    "step1Sub": "当てはまる部位をすべて（1つ以上）選んで専用リラックスメニューを作成します。",
    "decodeBtn": "ソマティック解放メニューを作成",
    "resetBtn": "リセット",
    "resultBadge": "ステップ 2 • あなたの部位別リリースプラン",
    "meterLoad": "身体緊張負荷",
    "meterZones": "選択した力みゾーン",
    "stepsTitle": "部位別ターゲット・リリース手順",
    "startPmr": "60秒PMR解放を開始",
    "stopPmr": "一時停止",
    "storyBtn": "1080×1920 ソマティックカード保存 (PNG)",
    "copyBtn": "手順をコピー",
    "shareBtn": "ツールを共有",
    "bridgeWotTitle": "耐性の窓（Window of Tolerance）",
    "bridgeWotDesc": "今日は過覚醒と凍結反応のどちらが優位か確認します。",
    "bridgeGroundingTitle": "5-4-3-2-1 感覚グラウンディング",
    "bridgeGroundingDesc": "圧倒感から物理的な五感の手がかりへ戻ります。",
    "bridgeSleepTitle": "睡眠クロノタイプ計算機",
    "bridgeSleepDesc": "夜のコルチゾールを下げ、深い睡眠リカバリーへ導きます。",
    "refTitle": "身体心理学リファレンス",
    "discTitle": "編集・自己省察に関する免責事項：",
    "discText": "本ボディマップはヤコブソンPMRと呼吸法を用いた日常セルフケア案内であり、理学療法や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "stickyTitle": "肩の力を抜いても神経がまだ張っていますか？",
    "stickySub": "続けて耐性の窓と自律神経の覚醒パターンを確認しましょう",
    "stickyBtn": "耐性の窓 →",
    "copied": "ソマティック解放手順をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 ソマティックカードを保存しました！",
    "needOne": "先に少なくとも 1 つの身体ゾーンをタップしてください。",
    "pmrReady": "4サイクル ×（5秒軽く緊張＋10秒重く脱力）。力みは心地よい30%程度に保ちましょう。",
    "pmrDone": "60秒PMR完了！顎や肩に広がる温かな重みとゆるみを味わってみてください。",
    "pmrTenseTpl": "サイクル {cycle}/4：5秒間だけ軽く（30%の力で）意識的に力みます…",
    "pmrReleaseTpl": "サイクル {cycle}/4：ゆっくり息を吐きながら10秒間すべての力をストンと抜きます…"
  },
  "de": {
    "title": "Somatische Körperkarte & 60s PMR-Entspanner | DopaBrain",
    "metaDesc": "Kostenlose 12-sprachige Körperkarte & 60-Sekunden-PMR-Pacer nach Jacobson. Tippe verspannte Bereiche an, entschlüssle Schutzspannung und löse Anspannung lokal.",
    "skip": "Zur somatischen Körperkarte",
    "back": "← Tool-Katalog",
    "langLabel": "Sprache:",
    "kicker": "SOMATIK- & VAGUS-RELEASE-LABOR",
    "heroTitle": "Somatische Körperkarte & 60s PMR",
    "heroLead": "Dein Körper schlägt oft Stunden vor deinen Gedanken Alarm. Tippe alle gerade verspannten Bereiche an, um eine gezielte Lockerungssequenz und den 60-Sekunden-PMR-Pacer zu starten.",
    "chip1": "6 Körper-Spannungszonen",
    "chip2": "60s PMR-Release-Pacer",
    "chip3": "100 % lokal & privat",
    "step1Badge": "SCHRITT 1 • JEDEN VERSPANNTEN BEREICH ANTIPPEN",
    "step1Title": "Wo hält dein Körper gerade Schutzspannung fest?",
    "step1Sub": "Wähle alle zutreffenden Zonen (mindestens 1), um dein persönliches Release-Menü zu erstellen.",
    "decodeBtn": "Mein somatisches Entspannungsmenü erstellen",
    "resetBtn": "Zurücksetzen",
    "resultBadge": "SCHRITT 2 • DEIN SOMATISCHER RELEASE-PLAN",
    "meterLoad": "Somatische Spannungslast",
    "meterZones": "Gewählte Spannungszonen",
    "stepsTitle": "Gezieltes Zone-für-Zone-Entlastungsritual",
    "startPmr": "60s PMR starten",
    "stopPmr": "Pacer pausieren",
    "storyBtn": "1080×1920 Somatik-Karte speichern (PNG)",
    "copyBtn": "Ritual kopieren",
    "shareBtn": "Tool teilen",
    "bridgeWotTitle": "Window-of-Tolerance-Check",
    "bridgeWotDesc": "Erkenne, ob heute Übererregung oder Erstarrung dominiert.",
    "bridgeGroundingTitle": "5-4-3-2-1 Sinnes-Grounding",
    "bridgeGroundingDesc": "Ankere dich aus Überforderung zurück in greifbare Sinneseindrücke.",
    "bridgeSleepTitle": "Schlaf-Chronotyp-Rechner",
    "bridgeSleepDesc": "Senke abendliches Cortisol und stärke tiefere REM-Erholung.",
    "refTitle": "Somatische Psychologie-Referenzen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Diese Körperkarte bietet sanfte Alltagsübungen (Jacobson-PMR & Atmung) zur Stresslinderung und ersetzt keine Physiotherapie oder medizinische Behandlung.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "stickyTitle": "Trotz lockerer Schultern innerlich noch unter Strom?",
    "stickySub": "Prüfe als Nächstes dein Window of Tolerance & Erregungsmuster",
    "stickyBtn": "Toleranz-Check →",
    "copied": "Somatisches Entspannungsritual kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 Somatik-Karte gespeichert!",
    "needOne": "Bitte tippe zuerst mindestens 1 verspannte Körperzone an.",
    "pmrReady": "4 Zyklen × (5s sanft anspannen + 10s schwer schmelzen lassen). Nur komfortable 30 % Kraft nutzen.",
    "pmrDone": "60-Sekunden PMR abgeschlossen! Spüre die warme Schwere über Schultern und Kiefer.",
    "pmrTenseTpl": "Zyklus {cycle}/4: 5 Sekunden sanft anspannen (30 % Kraft)…",
    "pmrReleaseTpl": "Zyklus {cycle}/4: Langsam ausatmen und 10 Sekunden lang jede Faser schwer fallen lassen…"
  },
  "fr": {
    "title": "Carte Corporelle des Tensions & PMR 60s | DopaBrain",
    "metaDesc": "Carte somatique gratuite en 12 langues avec guide PMR de Jacobson 60s. Touchez les zones tendues, décryptez les réflexes de défense et relâchez la tension en local.",
    "skip": "Aller à la carte corporelle",
    "back": "← Catalogue des outils",
    "langLabel": "Langue :",
    "kicker": "LABO RELÂCHEMENT SOMATIQUE",
    "heroTitle": "Carte Corporelle & PMR 60 secondes",
    "heroLead": "Le corps déclenche souvent l’alarme bien avant vos pensées. Touchez chaque zone qui retient de la tension pour générer votre séquence ciblée et lancer le guide PMR de 60 secondes.",
    "chip1": "6 zones corporelles",
    "chip2": "Guide PMR 60s",
    "chip3": "100 % privé (local)",
    "step1Badge": "ÉTAPE 1 • TOUCHEZ CHAQUE ZONE TENDUE OU LOURDE",
    "step1Title": "Où votre corps retient-il une tension défensive en ce moment ?",
    "step1Sub": "Cochez toutes les zones concernées (au moins 1) pour personnaliser votre menu.",
    "decodeBtn": "Générer mon menu de relâchement somatique",
    "resetBtn": "Réinitialiser",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE RELÂCHEMENT SOMATIQUE",
    "meterLoad": "Charge de tension somatique",
    "meterZones": "Zones tendues sélectionnées",
    "stepsTitle": "Rituel ciblé zone par zone",
    "startPmr": "Lancer PMR 60s",
    "stopPmr": "Mettre en pause",
    "storyBtn": "Enregistrer carte 1080×1920 (PNG)",
    "copyBtn": "Copier le rituel",
    "shareBtn": "Partager l’outil",
    "bridgeWotTitle": "Bilan Fenêtre de Tolérance",
    "bridgeWotDesc": "Voyez si l’hyperactivation ou le figement domine aujourd’hui.",
    "bridgeGroundingTitle": "Ancrage Sensoriel 5-4-3-2-1",
    "bridgeGroundingDesc": "Revenez de la surcharge vers vos repères sensoriels concrets.",
    "bridgeSleepTitle": "Calculateur Chronotype Sommeil",
    "bridgeSleepDesc": "Abaissez le cortisol du soir pour une récupération plus profonde.",
    "refTitle": "Références en psychologie somatique",
    "discTitle": "Avertissement éditorial d’autoréflexion :",
    "discText": "Cette carte propose des exercices doux d’apaisement quotidien (PMR & respiration). Elle ne remplace pas la kinésithérapie ni un soin médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "stickyTitle": "Encore tendu(e) après avoir relâché les épaules ?",
    "stickySub": "Vérifiez ensuite votre Fenêtre de Tolérance et état nerveux",
    "stickyBtn": "Fenêtre de Tolérance →",
    "copied": "Rituel de relâchement copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte somatique 1080×1920 enregistrée !",
    "needOne": "Veuillez sélectionner au moins 1 zone tendue.",
    "pmrReady": "4 cycles × (5s tension douce à 30 % + 10s relâchement lourd). Aucun effort douloureux.",
    "pmrDone": "PMR 60s terminé ! Ressentez la lourdeur tiède qui s’installe dans la mâchoire et les épaules.",
    "pmrTenseTpl": "Cycle {cycle}/4 : Contractez doucement (30 % d’effort) pendant 5 secondes…",
    "pmrReleaseTpl": "Cycle {cycle}/4 : Expirez lentement et laissez chaque fibre fondre 10 secondes…"
  },
  "es": {
    "title": "Mapa Corporal de Tensión Somática y PMR 60s | DopaBrain",
    "metaDesc": "Mapa corporal somático gratuito en 12 idiomas y guía de relajación progresiva Jacobson de 60s. Marca zonas tensas y libera el estrés acumulado.",
    "skip": "Ir al mapa corporal somático",
    "back": "← Catálogo de herramientas",
    "langLabel": "Idioma:",
    "kicker": "LABORATORIO DE LIBERACIÓN SOMÁTICA Y VAGAL",
    "heroTitle": "Mapa Corporal Somático y PMR 60s",
    "heroLead": "Tu cuerpo suele sonar la alarma de estrés horas antes de que tu mente lo note. Toca cada zona con rigidez para generar una secuencia somática a medida y seguir la guía PMR de 60s.",
    "chip1": "6 zonas corporales",
    "chip2": "Guía PMR de 60s",
    "chip3": "100% privado (local)",
    "step1Badge": "PASO 1 • TOCA CADA ZONA TENSA O PESADA",
    "step1Title": "¿Dónde está reteniendo tensión protectora tu cuerpo ahora?",
    "step1Sub": "Marca todas las zonas que apliquen (1 o más) para personalizar tu menú de descarga.",
    "decodeBtn": "Generar Mi Menú Somático",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASO 2 • TU PLAN DE LIBERACIÓN SOMÁTICA",
    "meterLoad": "Carga de Tensión Somática",
    "meterZones": "Zonas de Tensión Seleccionadas",
    "stepsTitle": "Ritual de Liberación Zona por Zona",
    "startPmr": "Iniciar PMR de 60s",
    "stopPmr": "Pausar Guía",
    "storyBtn": "Guardar Tarjeta Somática 1080×1920 (PNG)",
    "copyBtn": "Copiar Ritual",
    "shareBtn": "Compartir",
    "bridgeWotTitle": "Chequeo Ventana de Tolerancia",
    "bridgeWotDesc": "Mira si hoy predomina la hiperactivación o el bloqueo.",
    "bridgeGroundingTitle": "Grounding Sensorial 5-4-3-2-1",
    "bridgeGroundingDesc": "Sal de la saturación anclándote en sensaciones físicas.",
    "bridgeSleepTitle": "Calculadora de Cronotipo",
    "bridgeSleepDesc": "Baja el cortisol nocturno y mejora tu recuperación REM.",
    "refTitle": "Referencias en Psicología Somática",
    "discTitle": "Aviso de autorreflexión editorial:",
    "discText": "Este mapa ofrece ejercicios suaves diarios de relajación muscular progresiva (PMR) y respiración. No sustituye fisioterapia ni atención médica.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "stickyTitle": "¿Sigues tenso/a incluso tras bajar los hombros?",
    "stickySub": "Revisa tu Ventana de Tolerancia y patrón autonómico ahora",
    "stickyBtn": "Ventana de tolerancia →",
    "copied": "¡Ritual somático copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta somática 1080×1920 guardada!",
    "needOne": "Por favor marca al menos 1 zona corporal tensa primero.",
    "pmrReady": "4 ciclos × (5s de tensión suave + 10s de suelta pesada). Mantén la tensión al 30%.",
    "pmrDone": "¡PMR de 60s completada! Nota la pesadez cálida en hombros y mandíbula.",
    "pmrTenseTpl": "Ciclo {cycle}/4: Tensa suavemente (30% de fuerza) durante 5 segundos…",
    "pmrReleaseTpl": "Ciclo {cycle}/4: Exhala lento y suelta cada fibra pesada por 10 segundos…"
  },
  "pt": {
    "title": "Mapa Corporal de Tensão Somática e PMR 60s | DopaBrain",
    "metaDesc": "Mapa corporal somático gratuito em 12 idiomas e guia de relaxamento muscular progressivo Jacobson de 60s para soltar tensão física rápido.",
    "skip": "Ir para o mapa corporal somático",
    "back": "← Catálogo de Ferramentas",
    "langLabel": "Idioma:",
    "kicker": "LABORATÓRIO DE LIBERAÇÃO SOMÁTICA E VAGAL",
    "heroTitle": "Mapa Corporal Somático e PMR 60s",
    "heroLead": "Seu corpo costuma disparar o alarme de estresse horas antes dos pensamentos. Toque nas áreas tensas para gerar uma sequência somática sob medida e rodar o guia PMR de 60s.",
    "chip1": "6 zonas corporais",
    "chip2": "Guia PMR de 60s",
    "chip3": "100% privado (local)",
    "step1Badge": "PASSO 1 • TOQUE EM CADA ÁREA TENSA OU PESADA",
    "step1Title": "Onde seu corpo está segurando tensão protetora agora?",
    "step1Sub": "Marque todas as áreas que se aplicam (1 ou mais) para montar seu menu de alívio.",
    "decodeBtn": "Gerar Menu Somático",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASSO 2 • SEU PLANO DE LIBERAÇÃO SOMÁTICA",
    "meterLoad": "Carga de Tensão Somática",
    "meterZones": "Zonas Travadas Selecionadas",
    "stepsTitle": "Ritual de Alívio Zona por Zona",
    "startPmr": "Iniciar PMR de 60s",
    "stopPmr": "Pausar Guia",
    "storyBtn": "Salvar Card Somático 1080×1920 (PNG)",
    "copyBtn": "Copiar Ritual",
    "shareBtn": "Compartilhar",
    "bridgeWotTitle": "Check Janela de Tolerância",
    "bridgeWotDesc": "Veja se hiperativação ou congelamento predomina hoje.",
    "bridgeGroundingTitle": "Grounding Sensorial 5-4-3-2-1",
    "bridgeGroundingDesc": "Saia da sobrecarga ancorando nos sinais físicos presentes.",
    "bridgeSleepTitle": "Calculadora de Cronotipo",
    "bridgeSleepDesc": "Reduza o cortisol noturno e aprofunde o sono REM.",
    "refTitle": "Referências em Psicologia Somática",
    "discTitle": "Aviso de autorreflexão editorial:",
    "discText": "Este mapa oferece exercícios leves cotidianos de relaxamento muscular (PMR) e respiração. Não substitui fisioterapia ou cuidado médico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "stickyTitle": "Ainda agitado/a mesmo depois de soltar os ombros?",
    "stickySub": "Cheque sua Janela de Tolerância e padrão autonômico em seguida",
    "stickyBtn": "Janela de tolerância →",
    "copied": "Ritual somático copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card somático 1080×1920 salvo!",
    "needOne": "Toque em pelo menos 1 zona corporal tensa primeiro.",
    "pmrReady": "4 ciclos × (5s contração leve + 10s soltura pesada). Mantenha tensão confortável em 30%.",
    "pmrDone": "PMR de 60s concluído! Perceba o calor e o peso confortável nos ombros e mandíbula.",
    "pmrTenseTpl": "Ciclo {cycle}/4: Contraia suavemente (30% de força) por 5 segundos…",
    "pmrReleaseTpl": "Ciclo {cycle}/4: Expire devagar e solte todo o peso muscular por 10 segundos…"
  },
  "ru": {
    "title": "Соматическая карта тела и ПМР 60с | DopaBrain",
    "heroTitle": "Карта телесного напряжения",
    "decodeBtn": "Создать план расслабления",
    "back": "← Каталог",
    "stickyBtn": "Окно толерантности →"
  },
  "hi": {
    "title": "सोमैटिक बॉडी टेंशन मैप और 60s PMR पेसर | DopaBrain",
    "heroTitle": "शारीरिक तनाव बॉडी मैप",
    "decodeBtn": "रिलीज़ मेनू बनाएं",
    "back": "← कैटलॉग",
    "stickyBtn": "सहनशीलता सीमा →"
  },
  "id": {
    "title": "Peta Ketegangan Tubuh Somatik & PMR 60 Detik | DopaBrain",
    "heroTitle": "Peta Ketegangan Tubuh Somatik",
    "decodeBtn": "Buat Menu Relaksasi Tubuh",
    "back": "← Katalog Alat",
    "stickyBtn": "Jendela Toleransi →"
  },
  "tr": {
    "title": "Somatik Gerginlik Vücut Haritası ve 60sn PMR | DopaBrain",
    "heroTitle": "Somatik Vücut Haritası",
    "decodeBtn": "Gevşeme Menümü Oluştur",
    "back": "← Katalog",
    "stickyBtn": "Tolerans Penceresi →"
  }
};

  var VERDICT_BUCKETS = {
  "high": {
    "en": {
      "title": "Widespread Sympathetic Bracing (4+ Zones Locked)",
      "desc": "Your body is running a full-body protective guard. Pair the zone exercises below with the 60-second Jacobson tension-and-melt pacer so your vagus nerve registers real physical safety."
    },
    "ko": {
      "title": "전신 교감신경 방어 경직 패턴 (4부위 이상)",
      "desc": "몸 전체가 방어 모드로 굳어 있습니다. 아래 부위별 동작과 60초 야콥슨 긴장-이완 페이서를 함께 진행해 미주신경에 직접적인 안전 신호를 보내세요."
    },
    "zh": {
      "title": "全身交感神经防御性紧绷（4个以上区域）",
      "desc": "你的身体正开启全身戒备。建议将下方分部位放松与 60 秒雅各布森“收紧—融化”节拍器结合，向迷走神经传递真切的身体安全感。"
    },
    "ja": {
      "title": "全身の交感神経・防御こわばりパターン（4か所以上）",
      "desc": "体全体が防衛モードで固まっています。下の部位別エクササイズと60秒ヤコブソン筋弛緩ペーサーを組み合わせ、迷走神経へ直接「安全」の合図を送りましょう。"
    },
    "de": {
      "title": "Ausgedehnte sympathische Schutzspannung (4+ Zonen)",
      "desc": "Dein Körper hält eine Ganzkörper-Schutzspannung aufrecht. Verbinde die Übungen unten mit dem 60s-PMR-Pacer, damit dein Vagusnerv echte Entwarnung registriert."
    },
    "fr": {
      "title": "Tension sympathique généralisée (4+ zones)",
      "desc": "Votre corps maintient une garde globale. Associez les exercices ciblés ci-dessous au guide PMR 60s afin que votre nerf vague enregistre un réel retour au calme."
    },
    "es": {
      "title": "Tensión simpática generalizada (4+ zonas activas)",
      "desc": "Tu cuerpo mantiene una guardia protectora completa. Combina los ejercicios por zona con la guía PMR de 60s para que tu nervio vago registre seguridad física real."
    },
    "pt": {
      "title": "Tensão simpática generalizada (4+ zonas ativas)",
      "desc": "Seu corpo está em modo de defesa global. Combine os movimentos por zona com o guia PMR de 60s para o nervo vago registrar segurança física real."
    }
  },
  "mid": {
    "en": {
      "title": "Focused Somatic Tension Pattern",
      "desc": "Stress is concentrating in a few predictable bracing zones. Spending 60 seconds melting those pockets now prevents neck pain and fatigue buildup later."
    },
    "ko": {
      "title": "국소 누적 긴장 패턴 (중간 부하)",
      "desc": "특정 부위에 스트레스 신호가 집중되고 있습니다. 지금 60초만 투자해 만성 통증과 피로로 굳어지기 전에 풀어주세요."
    },
    "zh": {
      "title": "局部集中型躯体紧张模式（中等负荷）",
      "desc": "压力信号正集中在几个常见紧绷部位。现在花 60 秒先融化这些局部紧张，可避免后续累积成肩颈酸痛与疲惫。"
    },
    "ja": {
      "title": "局所集中型の身体緊張パターン（中程度）",
      "desc": "ストレス反応が特定の力みゾーンに集中しています。今のうちに60秒だけほぐしておくことで、慢性的なこりや疲労の蓄積を防げます。"
    },
    "de": {
      "title": "Fokussiertes somatisches Spannungsmuster",
      "desc": "Stress bündelt sich in einigen typischen Zonen. 60 Sekunden gezielte Lösung verhindern jetzt spätere Nackenschmerzen und Erschöpfung."
    },
    "fr": {
      "title": "Schéma de tension somatique localisée",
      "desc": "Le stress se concentre sur quelques zones prévisibles. Consacrer 60 secondes à les dénouer évite l’installation de douleurs et de fatigue."
    },
    "es": {
      "title": "Patrón de tensión somática localizada",
      "desc": "El estrés se concentra en algunas zonas previsibles. Dedicar 60 segundos a disolver estos nudos evita dolor cervical y fatiga más tarde."
    },
    "pt": {
      "title": "Padrão de tensão somática localizada",
      "desc": "O estresse se concentra em algumas áreas previsíveis. Dedicar 60 segundos agora previne dor no pescoço e cansaço acumulado."
    }
  },
  "low": {
    "en": {
      "title": "Early Micro-Tension Signal (Ideal Reset Window)",
      "desc": "Great body awareness — catching tension when only 1 zone whispers is the easiest moment to reset gently before stress escalates."
    },
    "ko": {
      "title": "초기 미세 긴장 감지 (조기 리셋 적기)",
      "desc": "몸이 보내는 초기 신호를 아주 잘 포착했습니다. 짧은 호흡과 이완으로 부드러운 컨디션을 유지하세요."
    },
    "zh": {
      "title": "早期微紧张信号（理想重置窗口）",
      "desc": "非常好的身体觉察力——当仅有1个部位轻声提醒时就介入，是压力升级前最省力、最柔和的重置时机。"
    },
    "ja": {
      "title": "初期の微細な緊張サイン（早めリセットの好機）",
      "desc": "素晴らしい身体感覚のキャッチです。1か所だけが小さくサインを出している今のうちに短く緩めると、ストレス拡大を軽やかに防げます。"
    },
    "de": {
      "title": "Frühes Mikro-Spannungssignal (Ideales Reset-Fenster)",
      "desc": "Starke Körperwahrnehmung — Spannung schon bei nur einer flüsternden Zone abzufangen ist der leichteste Moment für einen sanften Reset."
    },
    "fr": {
      "title": "Signal précoce de micro-tension (fenêtre idéale)",
      "desc": "Belle écoute corporelle : repérer la tension dès qu’une seule zone chuchote permet de rééquilibrer en douceur avant l’escalade."
    },
    "es": {
      "title": "Señal temprana de micro-tensión (ventana ideal)",
      "desc": "Excelente conciencia corporal: detectar tensión cuando solo 1 zona susurra es el momento más fácil de reequilibrar antes de que escale."
    },
    "pt": {
      "title": "Sinal precoce de micro-tensão (janela ideal)",
      "desc": "Ótima percepção corporal: notar a tensão quando apenas 1 região avisa é o momento mais leve para reequilibrar antes que piore."
    }
  }
};

  var ZONES = [
  {
    "id": "jaw",
    "emoji": "😬",
    "en": {
      "name": "Jaw, Temples & Forehead",
      "sub": "Clenched teeth, brow furrow, held-back words",
      "step": "Jaw Unclench: Drop your tongue from the roof of your mouth, part your back teeth slightly, and massage your jawline for 15 seconds."
    },
    "ko": {
      "name": "턱·관자놀이·미간",
      "sub": "어금니 악물기, 찌푸린 미간, 참아온 말",
      "step": "턱 이완: 입천장에 붙은 혀를 아래로 툭 떨어뜨리고 어금니 사이를 살짝 벌린 채 턱선을 15초간 부드럽게 마사지하세요."
    },
    "zh": {
      "name": "下颌、太阳穴与眉心",
      "sub": "咬紧后槽牙、皱眉、忍住未说出口的话",
      "step": "下颌松解：把抵在上腭的舌尖轻轻放下，让上下后牙微留空隙，轻揉下颌线 15 秒。"
    },
    "ja": {
      "name": "顎・こめかみ・眉間",
      "sub": "歯の食いしばり、眉間のしわ、飲み込んだ言葉",
      "step": "顎のリセット：上顎から舌をストンと下ろし、奥歯の隙間を少し空けてフェイスラインを15秒優しくほぐします。"
    },
    "de": {
      "name": "Kiefer, Schläfen & Stirn",
      "sub": "Zusammengebissene Zähne, Stirnrunzeln, zurückgehaltene Worte",
      "step": "Kiefer lösen: Zunge vom Gaumen lösen, Backenzähne leicht trennen und Kieferlinie 15 Sekunden sanft massieren."
    },
    "fr": {
      "name": "Mâchoire, tempes & front",
      "sub": "Dents serrées, front plissé, mots retenus",
      "step": "Détente mâchoire : Décollez la langue du palais, desserrez légèrement les molaires et massez la mâchoire 15 secondes."
    },
    "es": {
      "name": "Mandíbula, sienes y frente",
      "sub": "Dientes apretados, ceño fruncido, palabras contenidas",
      "step": "Soltar mandíbula: despega la lengua del paladar, separa suavemente las muelas y masajea la línea mandibular 15 segundos."
    },
    "pt": {
      "name": "Mandíbula, têmporas e testa",
      "sub": "Dentes cerrados, testa franzida, palavras engolidas",
      "step": "Destravar mandíbula: desça a língua do céu da boca, afaste levemente os dentes de trás e massageie o maxilar por 15 segundos."
    }
  },
  {
    "id": "shoulders",
    "emoji": "🏋️",
    "en": {
      "name": "Neck & Upper Shoulders",
      "sub": "Shoulders crept up toward ears, carrying heavy load",
      "step": "Shoulder Contrast Drop: Gently lift both shoulders up toward your ears for 5 seconds, then let them fall completely on a slow audible sigh."
    },
    "ko": {
      "name": "목·승모근·어깨",
      "sub": "귀 쪽으로 올라간 어깨, 과도한 책임감 긴장",
      "step": "어깨 대비 이완: 양쪽 어깨를 귀 쪽으로 5초간 부드럽게 끌어올렸다가, 입으로 길게 한숨 내쉬며 아래로 툭 떨어뜨리세요."
    },
    "zh": {
      "name": "颈部与上肩斜方肌",
      "sub": "双肩悄悄耸向耳朵，肩负沉重压力",
      "step": "双肩对比卸力：把双肩轻轻向耳朵方向抬起保持 5 秒，随后伴随一声出声长叹彻底沉落。"
    },
    "ja": {
      "name": "首・僧帽筋・肩まわり",
      "sub": "耳へ近づいた肩、背負い込みすぎた重荷",
      "step": "肩のコントラスト脱力：両肩を耳に近づけるよう5秒だけ軽く持ち上げ、音を出して長いため息とともにストンと落とします。"
    },
    "de": {
      "name": "Nacken & obere Schultern",
      "sub": "Hochgezogene Schultern Richtung Ohren, schwere Last tragen",
      "step": "Schulter-Kontrastfall: Beide Schultern 5 Sekunden sanft hochziehen, dann mit einem hörbaren langen Seufzer ganz fallen lassen."
    },
    "fr": {
      "name": "Nuque & haut des épaules",
      "sub": "Épaules remontées vers les oreilles, poids porté seul(e)",
      "step": "Chute des épaules : Montez doucement les épaules 5 secondes vers les oreilles, puis laissez-les tomber sur un long soupir audible."
    },
    "es": {
      "name": "Cuello y parte alta de hombros",
      "sub": "Hombros subidos hacia las orejas, exceso de carga",
      "step": "Caída por contraste: sube suavemente ambos hombros hacia las orejas 5 segundos y déjalos caer con un suspiro largo y audible."
    },
    "pt": {
      "name": "Pescoço e topo dos ombros",
      "sub": "Ombros erguidos perto das orelhas, sobrecarga física",
      "step": "Queda por contraste: eleve os dois ombros suavemente por 5 segundos e solte tudo de uma vez com um suspiro audível."
    }
  },
  {
    "id": "chest",
    "emoji": "🫁",
    "en": {
      "name": "Chest & Upper Breath",
      "sub": "Shallow chest breathing, urgency, tight ribcage",
      "step": "Extended Exhale Rib Softening: Place one warm palm on your sternum and exhale 2 seconds longer than your inhale (4s in / 6s out)."
    },
    "ko": {
      "name": "가슴·얕은 호흡",
      "sub": "가슴 답답함, 얕고 빠른 숨, 조급함",
      "step": "흉곽 날숨 이완: 따뜻한 손바닥을 가슴 중앙에 얹고 4초 들숨, 6초 길게 내쉬며 갈비뼈 긴장을 풀어주세요."
    },
    "zh": {
      "name": "胸口与浅快呼吸",
      "sub": "胸闷憋气、呼吸短浅、紧迫催促感",
      "step": "延长呼气松胸廓：将一只温热手掌轻贴胸骨中央，吸气 4 秒、呼气拉长到 6 秒，让肋骨向内轻柔降落。"
    },
    "ja": {
      "name": "胸・浅い呼吸",
      "sub": "胸の圧迫感、浅く速い呼吸、焦り感",
      "step": "長め吐息で胸郭を緩める：温かい手のひらを胸の中央に当て、4秒吸って6秒長く吐き、肋骨のこわばりをほどきます。"
    },
    "de": {
      "name": "Brustkorb & flacher Atem",
      "sub": "Kurzer Brustatem, Zeitdruck, enger Brustkorb",
      "step": "Verlängertes Ausatmen: Eine warme Hand aufs Brustbein legen, 4s einatmen und 6s ruhig ausatmen, damit sich die Rippen weich senken."
    },
    "fr": {
      "name": "Poitrine & souffle court",
      "sub": "Respiration haute saccadée, urgence, cage thoracique serrée",
      "step": "Expiration longue : Posez une main chaude sur le sternum, inspirez 4s et expirez 6s pour assouplir la cage thoracique."
    },
    "es": {
      "name": "Pecho y respiración alta",
      "sub": "Respiración corta, prisa, caja torácica rígida",
      "step": "Exhalación larga en esternón: apoya una palma tibia en el centro del pecho e inhala 4s / exhala 6s ablandando las costillas."
    },
    "pt": {
      "name": "Peito e respiração curta",
      "sub": "Respiração superficial, urgência, tórax apertado",
      "step": "Exalação longa no esterno: apoie uma mão morna no centro do peito e faça 4s de inspiração para 6s de expiração."
    }
  },
  {
    "id": "gut",
    "emoji": "🌀",
    "en": {
      "name": "Stomach & Diaphragm",
      "sub": "Butterflies, tight belly, anticipatory worry",
      "step": "Belly Unbracing: Unclench your abdominal wall consciously on each exhale — imagine your lower ribs expanding sideways like an umbrella."
    },
    "ko": {
      "name": "명치·복부 뭉침",
      "sub": "명치 답답함, 배에 들어간 힘, 예기 불안",
      "step": "복부 힘 빼기: 숨을 내쉴 때마다 배에 들어간 힘을 의식적으로 풀고, 아랫배가 부드럽게 부풀도록 허용하세요."
    },
    "zh": {
      "name": "胃部、横膈膜与腹部",
      "sub": "心口发紧、腹部憋着劲、预期性担忧",
      "step": "腹部解紧呼吸：每次呼气时有意识放松小腹肌肉——想象下肋骨像小伞一样向两侧柔和舒展。"
    },
    "ja": {
      "name": "みぞおち・横隔膜・お腹",
      "sub": "胃のソワソワ、腹部の力み、予期不安",
      "step": "お腹の力みをほどく：息を吐くたびにお腹の緊張を意識的にゆるめ、下の肋骨が傘のように横に広がるイメージを持ちます。"
    },
    "de": {
      "name": "Bauch & Zwerchfell",
      "sub": "Kribbeln im Magen, harter Bauch, Erwartungssorgen",
      "step": "Bauchdecke lösen: Bei jedem Ausatmen bewusst die Bauchmuskeln weich lassen — stell dir vor, die unteren Rippen öffnen sich weich seitlich."
    },
    "fr": {
      "name": "Ventre & diaphragme",
      "sub": "Nœud à l’estomac, ventre contracté, inquiétude anticipatoire",
      "step": "Relâcher le ventre : Détendez la sangle abdominale à chaque expiration en imaginant les côtes basses s’élargir comme un parapluie."
    },
    "es": {
      "name": "Estómago y diafragma",
      "sub": "Nudo en la boca del estómago, abdomen tenso, preocupación",
      "step": "Soltar abdomen: relaja conscientemente la pared abdominal en cada exhalación imaginando las costillas bajas abrirse a los lados."
    },
    "pt": {
      "name": "Estômago e diafragma",
      "sub": "Frio na barriga, abdômen contraído, apreensão",
      "step": "Soltar o abdômen: relaxe a musculatura da barriga a cada expiração, imaginando as costelas inferiores se abrindo para os lados."
    }
  },
  {
    "id": "hips",
    "emoji": "🪑",
    "en": {
      "name": "Lower Back & Hips (Psoas)",
      "sub": "Seated stiffness, fight-or-flight hip bracing",
      "step": "Psoas Release Shift: Stand up or uncross your legs, press both feet evenly into the floor, and gently sway your weight left and right."
    },
    "ko": {
      "name": "허리·고관절·골반",
      "sub": "오래 앉은 뻣뻣함, 도피 근육(장요근) 경직",
      "step": "골반·발바닥 착지: 꼬았던 다리를 풀고 양발 바닥 전체로 지면을 지그시 누르며 체중을 좌우로 부드럽게 흔들어 주세요."
    },
    "zh": {
      "name": "腰背与髋部（髂腰肌）",
      "sub": "久坐僵硬，战逃反应导致的骨盆紧绷",
      "step": "髂腰肌释放微摆：站起身或解开翘起的双腿，双脚均匀踩实地面，轻柔地左右晃动重心。"
    },
    "ja": {
      "name": "腰・股関節・骨盤（腸腰筋）",
      "sub": "座りっぱなしの固さ、闘争・逃走反応による骨盤のこわばり",
      "step": "腸腰筋リセット：組んでいた足をほどいて立ち上がるか足裏全体を床につけ、左右へゆっくり体重を揺らします。"
    },
    "de": {
      "name": "Unterer Rücken & Hüften (Psoas)",
      "sub": "Sitzsteifheit, Kampf-oder-Flucht-Beckenanspannung",
      "step": "Psoas-Entlastung: Aufstehen oder Beine entkreuzen, beide Füße gleichmäßig auf den Boden drücken und Gewicht sanft links-rechts wiegen."
    },
    "fr": {
      "name": "Bas du dos & hanches (psoas)",
      "sub": "Raideur assise, garde lutte-ou-fuite du bassin",
      "step": "Relâchement psoas : Levez-vous ou décroisez les jambes, ancrez les deux pieds au sol et balancez doucement le poids à gauche puis à droite."
    },
    "es": {
      "name": "Zona lumbar y caderas (psoas)",
      "sub": "Rigidez al estar sentado, tensión de lucha o huida",
      "step": "Descarga de psoas: ponte de pie o descruza las piernas, apoya ambas plantas por igual en el suelo y balancea el peso lado a lado."
    },
    "pt": {
      "name": "Lombar e quadris (psoas)",
      "sub": "Rigidez de ficar sentado, alerta de luta ou fuga",
      "step": "Alívio do psoas: levante-se ou descruze as pernas, firme os dois pés no chão e balance o peso suavemente de um lado ao outro."
    }
  },
  {
    "id": "hands",
    "emoji": "✊",
    "en": {
      "name": "Hands, Forearms & Eyes",
      "sub": "Screen glare fatigue, gripping mouse/phone tightly",
      "step": "20-20-20 & Hand Shake: Look 20 feet away for 20 seconds while gently shaking both hands loose at the wrists."
    },
    "ko": {
      "name": "손·팔뚝·눈 피로",
      "sub": "화면 눈 피로, 스마트폰·마우스를 꽉 쥔 긴장",
      "step": "시야 원거리 전환 & 손목 털기: 20초간 먼 곳을 바라보며 양손과 손목을 가볍게 털어 긴장을 배출하세요."
    },
    "zh": {
      "name": "双手、前臂与眼部疲劳",
      "sub": "屏幕炫光疲惫，死死握着鼠标或手机",
      "step": "20-20-20 远眺与抖手腕：把视线移向远处 20 秒，同时以手腕为轴轻柔甩松双手。"
    },
    "ja": {
      "name": "手・前腕・目の疲れ",
      "sub": "画面疲労、マウスやスマホを強く握りしめる緊張",
      "step": "20-20-20 遠方視＆手首シェイク：20秒ほど遠くをぼんやり眺めながら、手首から先をぶらぶら軽く振って力を抜きます。"
    },
    "de": {
      "name": "Hände, Unterarme & Augen",
      "sub": "Bildschirmmüdigkeit, Maus oder Handy fest umklammern",
      "step": "20-20-20 & Hände ausschütteln: 20 Sekunden in die Ferne blicken und dabei beide Hände locker aus den Handgelenken schütteln."
    },
    "fr": {
      "name": "Mains, avant-bras & yeux",
      "sub": "Fatigue d’écran, crispation sur la souris ou le téléphone",
      "step": "Règle 20-20-20 & mains : Regardez au loin 20 secondes tout en secouant doucement les poignets pour relâcher les doigts."
    },
    "es": {
      "name": "Manos, antebrazos y vista",
      "sub": "Fatiga de pantalla, agarrar fuerte el ratón o móvil",
      "step": "Regla 20-20-20 y sacudida: mira a 6 metros durante 20 segundos mientras sacudes suavemente ambas manos desde las muñecas."
    },
    "pt": {
      "name": "Mãos, antebraços e olhos",
      "sub": "Cansaço de tela, segurar mouse ou celular com força",
      "step": "Regra 20-20-20 e soltura: olhe para longe por 20 segundos enquanto balança suavemente as duas mãos pelos punhos."
    }
  }
];

  var currentLang = 'en';
  var selected = { jaw: true, shoulders: true };
  var currentResult = null;
  var pmrId = null;
  var pmrLeft = 60;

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

  function renderZones() {
    var grid = document.getElementById('zoneGrid');
    if (!grid) return;
    grid.textContent = '';

    for (var i = 0; i < ZONES.length; i++) {
      (function (z) {
        var d = loc(z);
        var isOn = Boolean(selected[z.id]);
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'toggle-card' + (isOn ? ' active' : '');
        btn.setAttribute('data-zone', z.id);
        btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');

        var st = document.createElement('strong');
        st.textContent = z.emoji + ' ' + d.name;
        var sp = document.createElement('span');
        sp.textContent = d.sub;
        btn.appendChild(st);
        btn.appendChild(sp);

        btn.addEventListener('click', function () {
          selected[z.id] = !selected[z.id];
          renderZones();
        });
        grid.appendChild(btn);
      })(ZONES[i]);
    }
  }

  function toast(msg) {
    var el = document.createElement('div');
    el.className = 'wl-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2600);
  }

  function stopPmr() {
    if (pmrId) {
      clearInterval(pmrId);
      pmrId = null;
    }
  }

  function fmt(sec) {
    var s = Math.max(0, sec);
    return '00:' + (s < 10 ? '0' : '') + s;
  }

  function startPmr() {
    stopPmr();
    if (pmrLeft <= 0) pmrLeft = 60;
    var clockEl = document.getElementById('pmrClock');
    var cueEl = document.getElementById('pmrCue');

    if (clockEl) clockEl.textContent = fmt(pmrLeft);
    if (cueEl) cueEl.textContent = t('pmrTenseTpl').replace('{cycle}', '1');

    if (typeof window.gtag === 'function') {
      try {
        window.gtag('event', 'somatic_pmr_start', {
          event_category: 'wellness_tool',
          tool_slug: 'somatic-tension-body-map',
          language: currentLang
        });
      } catch (e) {}
    }

    pmrId = setInterval(function () {
      pmrLeft -= 1;
      if (clockEl) clockEl.textContent = fmt(Math.max(0, pmrLeft));
      if (pmrLeft <= 0) {
        stopPmr();
        if (cueEl) cueEl.textContent = t('pmrDone');
        return;
      }
      var elapsed = 60 - pmrLeft;
      var cycle = Math.floor(elapsed / 15) + 1;
      var inCycle = elapsed % 15;
      if (cueEl) {
        cueEl.textContent = (inCycle < 5 ? t('pmrTenseTpl') : t('pmrReleaseTpl')).replace('{cycle}', String(cycle));
      }
    }, 1000);
  }

  function decodeMap() {
    var active = ZONES.filter(function (z) { return Boolean(selected[z.id]); });
    if (active.length === 0) {
      toast(t('needOne'));
      return;
    }

    var loadPct = Math.min(100, Math.round((active.length / ZONES.length) * 100));
    currentResult = {
      activeIds: active.map(function (z) { return z.id; }),
      loadPct: loadPct,
      count: active.length
    };

    renderResult();
    var card = document.getElementById('resultCard');
    if (card) {
      card.hidden = false;
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (typeof window.gtag === 'function') {
      try {
        window.gtag('event', 'somatic_map_complete', {
          event_category: 'wellness_tool',
          tool_slug: 'somatic-tension-body-map',
          zone_count: active.length,
          language: currentLang
        });
      } catch (e) {}
    }
  }

  function renderResult() {
    if (!currentResult) return;
    stopPmr();
    pmrLeft = 60;
    var clockEl = document.getElementById('pmrClock');
    var cueEl = document.getElementById('pmrCue');
    if (clockEl) clockEl.textContent = '01:00';
    if (cueEl) cueEl.textContent = t('pmrReady');

    var active = ZONES.filter(function (z) { return currentResult.activeIds.indexOf(z.id) !== -1; });
    var titleEl = document.getElementById('verdictTitle');
    var descEl = document.getElementById('verdictDesc');

    var bucket = active.length >= 4 ? VERDICT_BUCKETS.high : active.length >= 2 ? VERDICT_BUCKETS.mid : VERDICT_BUCKETS.low;
    var v = loc(bucket);
    if (titleEl) titleEl.textContent = v.title;
    if (descEl) descEl.textContent = v.desc;

    var lPct = document.getElementById('loadPct');
    var lFill = document.getElementById('loadFill');
    var zCnt = document.getElementById('zoneCountOut');
    var zFill = document.getElementById('zoneFill');
    if (lPct) lPct.textContent = currentResult.loadPct + '%';
    if (lFill) lFill.style.width = currentResult.loadPct + '%';
    if (zCnt) zCnt.textContent = currentResult.count + ' / ' + ZONES.length;
    if (zFill) zFill.style.width = currentResult.loadPct + '%';

    var list = document.getElementById('releaseList');
    if (list) {
      list.textContent = '';
      for (var i = 0; i < active.length; i++) {
        var li = document.createElement('li');
        li.textContent = loc(active[i]).step;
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
    renderZones();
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

    var decodeBtn = document.getElementById('decodeBtn');
    if (decodeBtn) decodeBtn.addEventListener('click', decodeMap);

    var resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        stopPmr();
        selected = { jaw: true, shoulders: true };
        currentResult = null;
        renderZones();
        var card = document.getElementById('resultCard');
        if (card) card.hidden = true;
      });
    }

    var startBtn = document.getElementById('startPmrBtn');
    if (startBtn) startBtn.addEventListener('click', startPmr);

    var stopBtn = document.getElementById('stopPmrBtn');
    if (stopBtn) stopBtn.addEventListener('click', stopPmr);

    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!currentResult) return;
        var active = ZONES.filter(function (z) { return currentResult.activeIds.indexOf(z.id) !== -1; });
        var txt = (document.getElementById('verdictTitle')?.textContent || '') + '\n\n' + active.map(function (z, idx) { return (idx + 1) + '. ' + loc(z).step; }).join('\n');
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
        var shareUrl = 'https://dopabrain.com/portal/tools/somatic-tension-body-map.html?lang=' + currentLang;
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
        var active = ZONES.filter(function (z) { return currentResult.activeIds.indexOf(z.id) !== -1; });
        var ok = window.DopaBrainStoryCard.downloadStoryCard({
          slug: 'somatic-tension-body-map',
          badge: t('kicker'),
          emoji: '🧘',
          toolName: t('heroTitle'),
          headline: document.getElementById('verdictTitle')?.textContent || '',
          subtitle: document.getElementById('verdictDesc')?.textContent || '',
          accent: '#0ea5e9',
          accent2: '#10b981',
          metrics: [
            { label: t('meterLoad'), pct: currentResult.loadPct, color: '#0ea5e9' },
            { label: t('meterZones'), pct: currentResult.loadPct, valueText: currentResult.count + '/6', color: '#10b981' }
          ],
          takeawayLabel: t('stepsTitle'),
          takeaway: active[0] ? loc(active[0]).step : '',
          footerUrl: 'dopabrain.com/portal/tools/somatic-tension-body-map.html'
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
