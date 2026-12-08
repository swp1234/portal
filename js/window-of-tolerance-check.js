/* Window of Tolerance & Nervous System Check-In (12-Language Client-Side Engine)
 * Privacy-safe: somatic selections and results stay 100% local in browser.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
  "en": {
    "title": "Window of Tolerance & Nervous System Check-In | DopaBrain",
    "metaDesc": "Free 12-language Window of Tolerance self-check. Identify Hyperarousal, Optimal Window, or Hypoarousal and launch a state-matched somatic reset.",
    "skip": "Skip to Window of Tolerance Check-In",
    "back": "← Tools Catalog",
    "langLabel": "Language:",
    "kicker": "SOMATIC NERVOUS SYSTEM MAP",
    "heroTitle": "Window of Tolerance & Nervous System Check-In",
    "heroLead": "Check whether your nervous system is currently in Hyperarousal (Fight/Flight), your Optimal Ventral Window, or Hypoarousal (Functional Freeze/Numbness) — and launch a matched 60-second somatic reset.",
    "chip1": "6 Somatic Markers",
    "chip2": "60s Vagal Re-Entry Pacer",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SCAN 6 SOMATIC SIGNALS",
    "step1Title": "How does your body feel right now?",
    "step1Sub": "Select the option that best matches your current physical and cognitive state across all 6 markers.",
    "analyzeBtn": "Map My Nervous System Zone",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR CURRENT AROUSAL ZONE",
    "zoneHyperTitle": "Hyperarousal",
    "zoneHyperSub": "Fight / Flight • Over-activated",
    "zoneOptTitle": "Optimal Window",
    "zoneOptSub": "Grounded • Present • Flexible",
    "zoneHypoTitle": "Hypoarousal",
    "zoneHypoSub": "Freeze / Numb • Under-activated",
    "meterHyper": "Sympathetic Surge (Hyper)",
    "meterHypo": "Dorsal Shutdown (Hypo)",
    "protocolTitle": "State-Matched Vagal Re-Entry Protocol",
    "startTimer": "Start 60s Somatic Reset",
    "stopTimer": "Stop",
    "storyBtn": "Save 1080×1920 Story Card (PNG)",
    "copyBtn": "Copy Protocol",
    "shareBtn": "Share Tool",
    "bridgeGroundingTitle": "5-4-3-2-1 Grounding Exercise",
    "bridgeGroundingDesc": "Fast sensory orienting to pull out of acute panic or racing thoughts.",
    "bridgeBurnoutTitle": "Burnout vs. Stress Check",
    "bridgeBurnoutDesc": "Separate temporary sympathetic overload from deep depletion.",
    "bridgeDailyTitle": "Daily Mind Check-In",
    "bridgeDailyDesc": "Track your 7-day baseline energy, calm, and focus locally.",
    "refTitle": "Scientific Frameworks & References",
    "discTitle": "Editorial & Somatic Self-Reflection Disclaimer",
    "discText": "This nervous system check-in is an educational self-regulation workspace and is not a medical or psychiatric diagnosis.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Need an immediate sensory anchor?",
    "stickySub": "Try the interactive 5-4-3-2-1 Grounding Exercise",
    "stickyBtn": "Start Grounding →",
    "copied": "Somatic protocol copied locally!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 Story Card saved!",
    "needAll": "Please select an option for all 6 somatic markers first.",
    "timerReady": "Ready for your 60-second state-matched somatic reset.",
    "timerDone": "60-second somatic reset complete. Notice any subtle shift in your jaw, shoulders, or breath.",
    "zoneBadgeHyper": "HYPERAROUSAL • SYMPATHETIC SURGE",
    "zoneBadgeOptimal": "OPTIMAL VENTRAL WINDOW",
    "zoneBadgeHypo": "HYPOAROUSAL • FUNCTIONAL FREEZE",
    "zoneBadgeMixed": "MIXED AUTONOMIC STATE • WIRED & TIRED"
  },
  "ko": {
    "title": "인내의 창(Window of Tolerance) 신경계 자가체크 | DopaBrain",
    "metaDesc": "과각성(투쟁/도피), 최적의 창, 저각성(기능적 동결/감정 무감각) 상태를 6가지 신체 신호로 진단하고 맞춤형 60초 미주신경 리셋을 시작하세요.",
    "skip": "신경계 자가체크 본문으로 이동",
    "back": "← 도구 목록",
    "langLabel": "언어:",
    "kicker": "자율신경계 체성 매핑",
    "heroTitle": "인내의 창 & 신경계 자가체크",
    "heroLead": "현재 내 자율신경계가 과각성(긴장/불안), 최적의 창(안정), 저각성(기능적 동결/무기력) 중 어디에 있는지 확인하고 상태별 60초 신체 리셋을 실행하세요.",
    "chip1": "6가지 신체 신호",
    "chip2": "60초 미주신경 페이서",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 6가지 신체 신호 스캔",
    "step1Title": "지금 내 몸과 머리의 감각은 어떤가요?",
    "step1Sub": "6가지 항목마다 지금 상태에 가장 가까운 선택지를 고르세요.",
    "analyzeBtn": "내 신경계 구간 확인하기",
    "resetBtn": "초기화",
    "resultBadge": "2단계 • 현재 자율신경계 구간",
    "zoneHyperTitle": "과각성 (Hyperarousal)",
    "zoneHyperSub": "투쟁/도피 • 교감신경 과활성",
    "zoneOptTitle": "최적의 창 (Optimal)",
    "zoneOptSub": "안정 • 현재 집중 • 유연함",
    "zoneHypoTitle": "저각성 (Hypoarousal)",
    "zoneHypoSub": "동결/무감각 • 에너지 셧다운",
    "meterHyper": "교감신경 과각성 지수",
    "meterHypo": "배측 미주신경 저각성 지수",
    "protocolTitle": "상태 맞춤형 신경계 재진입 프로토콜",
    "startTimer": "60초 신체 리셋 시작",
    "stopTimer": "중지",
    "storyBtn": "1080×1920 스토리 카드 저장 (PNG)",
    "copyBtn": "프로토콜 복사",
    "shareBtn": "도구 공유",
    "bridgeGroundingTitle": "5-4-3-2-1 그라운딩 연습",
    "bridgeGroundingDesc": "급격한 불안과 과각성을 즉각 낮추는 오감 안정화 도구.",
    "bridgeBurnoutTitle": "번아웃 vs 스트레스 감별",
    "bridgeBurnoutDesc": "일시적 과부하와 만성 에너지 고갈을 명확히 구분합니다.",
    "bridgeDailyTitle": "데일리 마인드 체크인",
    "bridgeDailyDesc": "7일간 나의 에너지·안정감·집중력 흐름을 로컬에 기록합니다.",
    "refTitle": "과학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내",
    "discText": "본 신경계 체크인은 교육용 자기조절 도구이며 의학적 또는 정신건강의학적 진단이 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "stickyTitle": "지금 바로 오감 안정화가 필요하신가요?",
    "stickySub": "대화형 5-4-3-2-1 그라운딩 연습으로 신경계를 진정시키세요",
    "stickyBtn": "그라운딩 시작 →",
    "copied": "신체 리셋 프로토콜을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 스토리 카드를 저장했습니다!",
    "needAll": "6가지 신체 신호 항목을 모두 선택해 주세요.",
    "timerReady": "상태에 맞춘 60초 신경계 리셋 준비가 완료되었습니다.",
    "timerDone": "60초 리셋 완료! 턱, 어깨, 호흡의 미세한 변화를 느껴보세요.",
    "zoneBadgeHyper": "과각성 • 교감신경 급상승",
    "zoneBadgeOptimal": "최적의 인내의 창",
    "zoneBadgeHypo": "저각성 • 기능적 동결 상태",
    "zoneBadgeMixed": "혼합 상태 • 긴장과 탈진 공존"
  },
  "zh": {
    "title": "耐受窗口与神经系统自检 | DopaBrain",
    "metaDesc": "免费12语言耐受窗口神经系统自检。识别高唤醒（战/逃）、最佳稳定窗口或低唤醒（冻结麻木），并启动匹配的60秒躯体复位。",
    "skip": "跳至耐受窗口自检",
    "back": "← 工具目录",
    "langLabel": "语言：",
    "kicker": "躯体自主神经系统图谱",
    "heroTitle": "耐受窗口与神经系统自检",
    "heroLead": "识别你当前处于高唤醒（战/逃）、最佳稳定窗口还是低唤醒（功能性冻结/麻木），并启动匹配的 60 秒躯体复位。",
    "chip1": "6项躯体信号",
    "chip2": "60秒迷走神经复位",
    "chip3": "100% 本地私密",
    "step1Badge": "第 1 步 • 扫描6项躯体信号",
    "step1Title": "你此刻的身体和大脑感觉如何？",
    "step1Sub": "请为全部6项指标选择最符合你当前状态的选项。",
    "analyzeBtn": "定位我的神经系统区域",
    "resetBtn": "重置",
    "resultBadge": "第 2 步 • 你当前的唤醒区间",
    "zoneHyperTitle": "高唤醒 (Hyper)",
    "zoneHyperSub": "战或逃 • 交感神经亢奋",
    "zoneOptTitle": "最佳耐受窗口",
    "zoneOptSub": "稳固 • 在场 • 有弹性",
    "zoneHypoTitle": "低唤醒 (Hypo)",
    "zoneHypoSub": "冻结/麻木 • 能量关闭",
    "meterHyper": "交感亢奋指数 (Hyper)",
    "meterHypo": "背侧冻结指数 (Hypo)",
    "protocolTitle": "状态匹配的迷走神经回归方案",
    "startTimer": "开始 60 秒躯体复位",
    "stopTimer": "停止",
    "storyBtn": "保存 1080×1920 分享卡片 (PNG)",
    "copyBtn": "复制方案",
    "shareBtn": "分享工具",
    "bridgeGroundingTitle": "5-4-3-2-1 感官着陆练习",
    "bridgeGroundingDesc": "用五感快速定向，走出急性恐慌与思绪狂飙。",
    "bridgeBurnoutTitle": "倦怠 vs 压力鉴别自测",
    "bridgeBurnoutDesc": "区分暂时的交感超负荷与深层耗竭。",
    "bridgeDailyTitle": "每日身心状态打卡",
    "bridgeDailyDesc": "在本地记录7天精力、平静度与专注度基准。",
    "refTitle": "科学理论框架与参考文献",
    "discTitle": "编辑与躯体自我反思声明",
    "discText": "本神经系统自检为教育性自我调节练习空间，不构成医疗或精神科诊断。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "stickyTitle": "需要即刻可见的感官锚点？",
    "stickySub": "试试交互式 5-4-3-2-1 感官着陆练习",
    "stickyBtn": "开始着陆练习 →",
    "copied": "已在本地复制躯体复位方案！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 分享卡片！",
    "needAll": "请先为全部6项躯体信号各选一个选项。",
    "timerReady": "已就绪：可开始适合你当前状态的60秒躯体复位。",
    "timerDone": "60秒躯体复位完成。留意下颌、肩膀或呼吸出现的细微松动。",
    "zoneBadgeHyper": "高唤醒 · 交感神经激增",
    "zoneBadgeOptimal": "最佳腹侧迷走窗口",
    "zoneBadgeHypo": "低唤醒 · 功能性冻结",
    "zoneBadgeMixed": "混合状态 · 紧绷又疲惫"
  },
  "ja": {
    "title": "耐性の窓（Window of Tolerance）神経系チェック | DopaBrain",
    "metaDesc": "過覚醒（闘争・逃走）、最適ウィンドウ、低覚醒（フリーズ・麻痺）を6つの身体サインから確認し、状態に合った60秒ソマティック・リセットを実行。",
    "skip": "チェックイン本文へ",
    "back": "← ツール一覧",
    "langLabel": "言語：",
    "kicker": "自律神経ソマティックマップ",
    "heroTitle": "耐性の窓＆自律神経チェックイン",
    "heroLead": "現在の神経系が過覚醒（闘争・逃走）、最適ウィンドウ、低覚醒（フリーズ・感情の麻痺）のどこにあるかを確認し、60秒の体感覚リセットを行います。",
    "chip1": "6つの身体サイン",
    "chip2": "60秒迷走神経ペーサー",
    "chip3": "100% ローカル非公開",
    "step1Badge": "ステップ 1 • 6つの身体サインをスキャン",
    "step1Title": "今、あなたの身体と思考はどんな状態ですか？",
    "step1Sub": "6つの項目それぞれで、今の状態に一番近いものを選んでください。",
    "analyzeBtn": "神経系ゾーンを診断",
    "resetBtn": "リセット",
    "resultBadge": "ステップ 2 • 現在の覚醒ゾーン",
    "zoneHyperTitle": "過覚醒 (Hyper)",
    "zoneHyperSub": "闘争・逃走 • 交感神経過剰",
    "zoneOptTitle": "最適ウィンドウ",
    "zoneOptSub": "安定 • 今ここ • 柔軟",
    "zoneHypoTitle": "低覚醒 (Hypo)",
    "zoneHypoSub": "フリーズ・麻痺 • 低活性",
    "meterHyper": "交感神経サージ (Hyper)",
    "meterHypo": "背側シャットダウン (Hypo)",
    "protocolTitle": "状態に合わせた迷走神経リエントリー手順",
    "startTimer": "60秒ソマティック・リセット開始",
    "stopTimer": "停止",
    "storyBtn": "1080×1920 ストーリーカード保存 (PNG)",
    "copyBtn": "プロトコルをコピー",
    "shareBtn": "ツールを共有",
    "bridgeGroundingTitle": "5-4-3-2-1 グラウンディング",
    "bridgeGroundingDesc": "急な不安や思考の暴走を五感で素早く落ち着かせます。",
    "bridgeBurnoutTitle": "燃え尽き vs ストレス鑑別",
    "bridgeBurnoutDesc": "一時的な過負荷と慢性的なエネルギー枯渇を見分けます。",
    "bridgeDailyTitle": "毎日のマインドチェック",
    "bridgeDailyDesc": "7日間のエネルギー・落ち着き・集中力をローカル記録。",
    "refTitle": "科学的フレームワーク・参考文献",
    "discTitle": "編集および自己理解に関するご案内",
    "discText": "本チェックインは自己調整の教育用ワークスペースであり、医学的または精神科的診断ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "stickyTitle": "今すぐ使える五感アンカーが必要ですか？",
    "stickySub": "対話型 5-4-3-2-1 グラウンディングを試してみましょう",
    "stickyBtn": "グラウンディング開始 →",
    "copied": "ソマティック手順をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 カードを保存しました！",
    "needAll": "先に6つの身体サインすべてを選択してください。",
    "timerReady": "今の状態に合う60秒ソマティック・リセットの準備ができました。",
    "timerDone": "60秒リセット完了！顎・肩・呼吸のわずかな変化を感じてみてください。",
    "zoneBadgeHyper": "過覚醒 · 交感神経サージ",
    "zoneBadgeOptimal": "最適な腹側ウィンドウ",
    "zoneBadgeHypo": "低覚醒 · 機能的フリーズ",
    "zoneBadgeMixed": "混合状態 · 緊張と消耗"
  },
  "de": {
    "title": "Toleranzfenster & Nervensystem-Check-In | DopaBrain",
    "metaDesc": "Kostenloser 12-Sprachen-Check für dein Toleranzfenster. Erkenne Hyperarousal, optimales Fenster oder Hypoarousal und starte einen passenden 60s-Reset.",
    "skip": "Zum Check-In springen",
    "back": "← Tool-Katalog",
    "langLabel": "Sprache:",
    "kicker": "SOMATISCHE NERVENSYSTEM-KARTE",
    "heroTitle": "Toleranzfenster & Nervensystem-Check",
    "heroLead": "Erkenne, ob du in Hyperarousal, im optimalen Fenster oder in Hypoarousal (Freeze) bist, und starte einen passenden 60-Sekunden-Reset.",
    "chip1": "6 Somatische Marker",
    "chip2": "60s Vagus-Pacer",
    "chip3": "100% Privat (Lokal)",
    "step1Badge": "SCHRITT 1 • 6 KÖRPERSIGNALE SCANNEN",
    "step1Title": "Wie fühlt sich dein Körper genau jetzt an?",
    "step1Sub": "Wähle bei allen 6 Markern die Option, die am besten zu deinem jetzigen Zustand passt.",
    "analyzeBtn": "Nervensystem-Zone bestimmen",
    "resetBtn": "Zurücksetzen",
    "resultBadge": "SCHRITT 2 • DEINE AKTUELLE ERREGUNGSZONE",
    "zoneHyperTitle": "Hyperarousal",
    "zoneHyperSub": "Kampf / Flucht • Überaktiviert",
    "zoneOptTitle": "Optimales Fenster",
    "zoneOptSub": "Geerdet • Präsent • Flexibel",
    "zoneHypoTitle": "Hypoarousal",
    "zoneHypoSub": "Freeze / Taub • Heruntergefahren",
    "meterHyper": "Sympathikus-Schub (Hyper)",
    "meterHypo": "Dorsaler Shutdown (Hypo)",
    "protocolTitle": "Zustandspassendes Vagus-Reset-Protokoll",
    "startTimer": "60s-Reset starten",
    "stopTimer": "Stopp",
    "storyBtn": "1080×1920 Story-Karte speichern (PNG)",
    "copyBtn": "Protokoll kopieren",
    "shareBtn": "Tool teilen",
    "bridgeGroundingTitle": "5-4-3-2-1 Grounding-Übung",
    "bridgeGroundingDesc": "Schnelle Sinnesorientierung gegen akute Unruhe oder Gedankenrasen.",
    "bridgeBurnoutTitle": "Burnout vs. Stress Check",
    "bridgeBurnoutDesc": "Trenne akute Überlastung von tiefer Erschöpfung.",
    "bridgeDailyTitle": "Täglicher Mind-Check-In",
    "bridgeDailyDesc": "Verfolge 7 Tage lang lokal Energie, Ruhe und Fokus.",
    "refTitle": "Wissenschaftliche Modelle & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion",
    "discText": "Dieser Nervensystem-Check ist ein pädagogisches Selbstregulations-Tool und stellt keine medizinische oder psychiatrische Diagnose dar.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "stickyTitle": "Brauchst du sofort einen Sinnesanker?",
    "stickySub": "Probiere die interaktive 5-4-3-2-1 Grounding-Übung",
    "stickyBtn": "Grounding starten →",
    "copied": "Somatisches Protokoll lokal kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 Story-Karte gespeichert!",
    "needAll": "Bitte wähle zuerst für alle 6 Körpersignale eine Option.",
    "timerReady": "Bereit für deinen passenden 60-Sekunden-Reset.",
    "timerDone": "60-Sekunden-Reset abgeschlossen. Spüre nach, ob Kiefer, Schultern oder Atem weicher wurden.",
    "zoneBadgeHyper": "HYPERAROUSAL · SYMPATHIKUS-SCHUB",
    "zoneBadgeOptimal": "OPTIMALES VENTRALES FENSTER",
    "zoneBadgeHypo": "HYPOAROUSAL · FUNKTIONELLER FREEZE",
    "zoneBadgeMixed": "MISCHZUSTAND · ÜBERDREHT & ERSCHÖPFT"
  },
  "fr": {
    "title": "Fenêtre de Tolérance & Bilan du Système Nerveux | DopaBrain",
    "metaDesc": "Auto-bilan gratuit en 12 langues de la fenêtre de tolérance. Repérez hyperactivation, fenêtre optimale ou figement et lancez un reset somatique de 60s.",
    "skip": "Aller au bilan",
    "back": "← Catalogue des outils",
    "langLabel": "Langue :",
    "kicker": "CARTE SOMATIQUE DU SYSTÈME NERVEUX",
    "heroTitle": "Fenêtre de Tolérance & Système Nerveux",
    "heroLead": "Identifiez si vous êtes en hyperactivation, fenêtre optimale ou hypoactivation (figement) et lancez une régulation somatique de 60s.",
    "chip1": "6 Marqueurs Somatiques",
    "chip2": "Guide Vagal 60s",
    "chip3": "100% Privé (Local)",
    "step1Badge": "ÉTAPE 1 • OBSERVER 6 SIGNAUX CORPORELS",
    "step1Title": "Comment se sent votre corps en cet instant ?",
    "step1Sub": "Sélectionnez l’option la plus proche de votre état physique et mental sur les 6 marqueurs.",
    "analyzeBtn": "Cartographier ma zone",
    "resetBtn": "Réinitialiser",
    "resultBadge": "ÉTAPE 2 • VOTRE ZONE D’ACTIVATION ACTUELLE",
    "zoneHyperTitle": "Hyperactivation",
    "zoneHyperSub": "Lutte / Fuite • Suractivé",
    "zoneOptTitle": "Fenêtre Optimale",
    "zoneOptSub": "Ancré • Présent • Souple",
    "zoneHypoTitle": "Hypoactivation",
    "zoneHypoSub": "Figement / Engourdi • En retrait",
    "meterHyper": "Poussée Sympathique (Hyper)",
    "meterHypo": "Mise en Veille Dorsale (Hypo)",
    "protocolTitle": "Protocole Vagal Adapté à Votre État",
    "startTimer": "Lancer le reset de 60s",
    "stopTimer": "Arrêter",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier le protocole",
    "shareBtn": "Partager l’outil",
    "bridgeGroundingTitle": "Ancrage 5-4-3-2-1",
    "bridgeGroundingDesc": "Orientation sensorielle rapide pour sortir des pensées qui s’emballent.",
    "bridgeBurnoutTitle": "Bilan Burnout vs Stress",
    "bridgeBurnoutDesc": "Distinguer surcharge passagère et épuisement profond.",
    "bridgeDailyTitle": "Check-In Mental Quotidien",
    "bridgeDailyDesc": "Suivez localement sur 7 jours énergie, calme et focus.",
    "refTitle": "Cadres Scientifiques & Références",
    "discTitle": "Avertissement d’Auto-Régulation",
    "discText": "Ce bilan est un outil éducatif d’autorégulation et ne constitue pas un diagnostic médical ou psychiatrique.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "stickyTitle": "Besoin d’un ancrage sensoriel immédiat ?",
    "stickySub": "Essayez l’exercice interactif 5-4-3-2-1",
    "stickyBtn": "Commencer l’ancrage →",
    "copied": "Protocole somatique copié !",
    "shared": "Lien copié !",
    "savedCard": "Carte 1080×1920 enregistrée !",
    "needAll": "Veuillez d’abord sélectionner une réponse pour les 6 marqueurs.",
    "timerReady": "Prêt pour votre reset somatique de 60 secondes.",
    "timerDone": "Reset de 60 secondes terminé. Observez tout léger relâchement dans la mâchoire, les épaules ou le souffle.",
    "zoneBadgeHyper": "HYPERACTIVATION · POUSSÉE SYMPATHIQUE",
    "zoneBadgeOptimal": "FENÊTRE VENTRALE OPTIMALE",
    "zoneBadgeHypo": "HYPOACTIVATION · FIGEMENT FONCTIONNEL",
    "zoneBadgeMixed": "ÉTAT MIXTE · TENDU ET ÉPUISÉ"
  },
  "es": {
    "title": "Test Ventana de Tolerancia y Reset Vagal 60s | DopaBrain",
    "metaDesc": "Verifica en 12 idiomas si estás en hiperactivación, hipoactivación o zona óptima y realiza un protocolo vagal guiado de 60 segundos.",
    "skip": "Ir al chequeo de ventana de tolerancia",
    "back": "← Catálogo de herramientas",
    "langLabel": "Idioma:",
    "kicker": "CHEQUEO DEL SISTEMA NERVIOSO AUTÓNOMO",
    "heroTitle": "Chequeo de Ventana de Tolerancia",
    "heroLead": "Comprueba al instante si tu sistema nervioso está en Hiperactivación (lucha/huida), Hipoactivación (bloqueo) o Zona Óptima — y ejecuta el protocolo vagal guiado de 60 segundos.",
    "chip1": "6 marcadores corporales",
    "chip2": "Reset vagal de 60s",
    "chip3": "100% privado (local)",
    "step1Badge": "PASO 1 • OBSERVA TU ESTADO ACTUAL SIN JUZGARTE",
    "step1Title": "¿Qué está ocurriendo ahora mismo en estas 6 señales?",
    "step1Sub": "Para cada marcador elige lo más cercano: Hiper (acelerado), Óptimo (regulado) o Hipo (apagado).",
    "analyzeBtn": "Mapear Mi Ventana de Tolerancia",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASO 2 • TU MAPA AUTONÓMICO ACTUAL",
    "zoneHyperTitle": "Hiperactivación",
    "zoneHyperSub": "Tenso · acelerado",
    "zoneOptTitle": "Ventana Óptima",
    "zoneOptSub": "Presente · equilibrado",
    "zoneHypoTitle": "Hipoactivación",
    "zoneHypoSub": "Plano · bloqueado",
    "meterHyper": "Carga Simpática (Hiper)",
    "meterHypo": "Bloqueo Dorsal (Hipo)",
    "protocolTitle": "Protocolo de Regulación de 3 Pasos",
    "startTimer": "Iniciar Reset Guiado 60s",
    "stopTimer": "Detener Reset",
    "storyBtn": "Guardar Tarjeta de Estado 1080×1920 (PNG)",
    "copyBtn": "Copiar Protocolo",
    "shareBtn": "Compartir",
    "bridgeGroundingTitle": "Grounding Sensorial 5-4-3-2-1",
    "bridgeGroundingDesc": "Vuelve al presente durante picos agudos de ansiedad o bloqueo.",
    "bridgeBurnoutTitle": "Matriz Burnout vs Estrés",
    "bridgeBurnoutDesc": "Evalúa carga crónica frente a tensión pasajera.",
    "bridgeDailyTitle": "Chequeo Mental Diario",
    "bridgeDailyDesc": "Combina este mapa con seguimiento rápido de energía y estrés.",
    "refTitle": "Referencias en Neurociencia Polivagal",
    "discTitle": "Aviso de autorreflexión editorial",
    "discText": "Esta herramienta apoya la conciencia corporal cotidiana basada en psicología autonómica. No diagnostica ni trata trastornos clínicos.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "stickyTitle": "¿Sientes la saturación demasiado fuerte ahora?",
    "stickySub": "Combínalo con nuestro Grounding Sensorial 5-4-3-2-1",
    "stickyBtn": "Ir a Grounding →",
    "copied": "¡Protocolo de regulación copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta 1080×1920 guardada!",
    "needAll": "Por favor selecciona un estado en los 6 marcadores.",
    "timerReady": "Pulsa Iniciar para 60 segundos de pistas somáticas adaptadas a tu zona.",
    "timerDone": "¡Reset guiado de 60s completado! Nota un pequeño cambio en tus hombros o respiración.",
    "zoneBadgeHyper": "HIPERACTIVACIÓN",
    "zoneBadgeOptimal": "VENTANA ÓPTIMA",
    "zoneBadgeHypo": "HIPOACTIVACIÓN",
    "zoneBadgeMixed": "ACTIVACIÓN MIXTA"
  },
  "pt": {
    "title": "Check Janela de Tolerância e Reset Vagal 60s | DopaBrain",
    "metaDesc": "Cheque em 12 idiomas se seu sistema nervoso está em hiperativação, hipoativação ou janela ideal, e faça um protocolo vagal guiado de 60 segundos.",
    "skip": "Ir para a janela de tolerância",
    "back": "← Catálogo de Ferramentas",
    "langLabel": "Idioma:",
    "kicker": "CHECK DO SISTEMA NERVOSO AUTÔNOMO",
    "heroTitle": "Check da Janela de Tolerância",
    "heroLead": "Veja na hora se seu sistema nervoso está em Hiperativação (luta/fuga), Hipoativação (travamento) ou Zona Ideal — e rode o protocolo vagal guiado de 60 segundos.",
    "chip1": "6 marcadores corporais",
    "chip2": "Reset vagal de 60s",
    "chip3": "100% privado (local)",
    "step1Badge": "PASSO 1 • NOTE SEU ESTADO ATUAL SEM JULGAMENTO",
    "step1Title": "O que está acontecendo agora nestes 6 sinais?",
    "step1Sub": "Em cada marcador, toque no que mais combina: Hiper (acelerado), Ideal (equilibrado) ou Hipo (desligado).",
    "analyzeBtn": "Mapear Minha Janela",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASSO 2 • SEU MAPA AUTONÔMICO ATUAL",
    "zoneHyperTitle": "Hiperativação",
    "zoneHyperSub": "Acelerado · tenso",
    "zoneOptTitle": "Janela Ideal",
    "zoneOptSub": "Presente · estável",
    "zoneHypoTitle": "Hipoativação",
    "zoneHypoSub": "Travado · desligado",
    "meterHyper": "Impulso Simpático (Hiper)",
    "meterHypo": "Freio Dorsal (Hipo)",
    "protocolTitle": "Protocolo de Regulação em 3 Passos",
    "startTimer": "Iniciar Reset Guiado 60s",
    "stopTimer": "Parar Reset",
    "storyBtn": "Salvar Card de Estado 1080×1920 (PNG)",
    "copyBtn": "Copiar Protocolo",
    "shareBtn": "Compartilhar",
    "bridgeGroundingTitle": "Grounding Sensorial 5-4-3-2-1",
    "bridgeGroundingDesc": "Volte ao presente durante picos de ansiedade ou desconexão.",
    "bridgeBurnoutTitle": "Matriz Burnout vs Estresse",
    "bridgeBurnoutDesc": "Avalie exaustão crônica versus estresse agudo.",
    "bridgeDailyTitle": "Check-in Mental Diário",
    "bridgeDailyDesc": "Combine este mapeamento com o registro rápido de humor e energia.",
    "refTitle": "Referências Polivagais e Clínicas",
    "discTitle": "Aviso de autorreflexão editorial",
    "discText": "Esta ferramenta apoia a percepção corporal cotidiana com base na psicologia autonômica. Não constitui diagnóstico clínico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "stickyTitle": "Sensação de sobrecarga muito alta agora?",
    "stickySub": "Combine com nosso Grounding Sensorial 5-4-3-2-1 guiado",
    "stickyBtn": "Ir para Grounding →",
    "copied": "Protocolo de regulação copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card 1080×1920 salvo!",
    "needAll": "Selecione um estado para todos os 6 marcadores.",
    "timerReady": "Toque em Iniciar para 60s de estímulos somáticos sob medida.",
    "timerDone": "Reset guiado de 60s concluído! Note qualquer leve alívio na respiração ou ombros.",
    "zoneBadgeHyper": "HIPERATIVAÇÃO",
    "zoneBadgeOptimal": "JANELA IDEAL",
    "zoneBadgeHypo": "HIPOATIVAÇÃO",
    "zoneBadgeMixed": "ATIVAÇÃO MISTA"
  },
  "ru": {
    "title": "Окно толерантности и проверка нервной системы | DopaBrain",
    "heroTitle": "Окно толерантности и нервная система",
    "heroLead": "Определите текущую зону (гипервозбуждение, оптимум или оцепенение) и запустите подходящую 60-секундную соматическую настройку.",
    "analyzeBtn": "Определить зону",
    "resetBtn": "Сбросить",
    "startTimer": "Старт 60с сброса",
    "stopTimer": "Стоп",
    "storyBtn": "Сохранить карточку 1080×1920 (PNG)",
    "copyBtn": "Копировать протокол",
    "shareBtn": "Поделиться",
    "back": "← Каталог инструментов",
    "stickyBtn": "К заземлению →"
  },
  "hi": {
    "title": "विंडो ऑफ टॉलरेंस और नर्वस सिस्टम चेक-इन | DopaBrain",
    "heroTitle": "विंडो ऑफ टॉलरेंस चेक-इन",
    "heroLead": "जांचें कि आपका नर्वस सिस्टम हाइपरअराउज़ल, ऑप्टिमल विंडो या फ्रीज़ ज़ोन में है और 60 सेकंड का सोमैटिक रीसेट शुरू करें।",
    "analyzeBtn": "मेरा नर्वस ज़ोन देखें",
    "resetBtn": "रीसेट",
    "startTimer": "60s रीसेट शुरू करें",
    "stopTimer": "रोकें",
    "storyBtn": "1080×1920 स्टोरी कार्ड सेव करें (PNG)",
    "copyBtn": "प्रोटोकॉल कॉपी करें",
    "shareBtn": "टूल शेयर करें",
    "back": "← टूल्स कैटलॉग",
    "stickyBtn": "ग्राउंडिंग शुरू करें →"
  },
  "id": {
    "title": "Cek Window of Tolerance & Sistem Saraf | DopaBrain",
    "heroTitle": "Cek Window of Tolerance & Sistem Saraf",
    "heroLead": "Kenali apakah sistem sarafmu berada di Hyperarousal, Zona Optimal, atau Hypoarousal (Freeze) dan mulai reset somatik 60 detik.",
    "analyzeBtn": "Petakan Zona Sarafku",
    "resetBtn": "Reset",
    "startTimer": "Mulai Reset 60 Detik",
    "stopTimer": "Berhenti",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin Protokol",
    "shareBtn": "Bagikan Alat",
    "back": "← Katalog Alat",
    "stickyBtn": "Mulai Grounding →"
  },
  "tr": {
    "title": "Tolerans Penceresi ve Sinir Sistemi Kontrolü | DopaBrain",
    "heroTitle": "Tolerans Penceresi Kontrolü",
    "heroLead": "Sinir sisteminizin aşırı uyarılma, optimal pencere veya donma (hipo-uyarılma) bölgesinde olup olmadığını belirleyin ve 60 sn somatik sıfırlamayı başlatın.",
    "analyzeBtn": "Sinir Bölgemi Belirle",
    "resetBtn": "Sıfırla",
    "startTimer": "60 sn Sıfırlamayı Başlat",
    "stopTimer": "Durdur",
    "storyBtn": "1080×1920 Hikaye Kartını Kaydet (PNG)",
    "copyBtn": "Protokolü Kopyala",
    "shareBtn": "Aracı Paylaş",
    "back": "← Araç Kataloğu",
    "stickyBtn": "Topraklamaya Başla →"
  }
};

  var MARKERS = [
  {
    "id": "breath",
    "en": "1. Breathing & Heart Tempo",
    "ko": "1. 호흡과 심박 속도",
    "zh": "1. 呼吸与心率节奏",
    "ja": "1. 呼吸と心拍のリズム",
    "de": "1. Atmung & Herztempo",
    "fr": "1. Respiration et rythme cardiaque",
    "opts": [
      {
        "val": "hyper",
        "en": "Fast, shallow, tight chest",
        "ko": "빠르고 얕은 호흡, 가슴 답답함",
        "zh": "急促浅呼吸，胸口发紧",
        "ja": "速く浅い呼吸、胸の締めつけ",
        "de": "Schnell, flach, enge Brust",
        "fr": "Rapide, superficielle, thorax serré"
      },
      {
        "val": "optimal",
        "en": "Steady, rhythmic, easy exhale",
        "ko": "안정적이고 부드러운 호흡",
        "zh": "平稳有节律，呼气舒畅",
        "ja": "落ち着いて一定、楽な呼気",
        "de": "Ruhig, rhythmisch, leichtes Ausatmen",
        "fr": "Régulière, calme, expiration fluide"
      },
      {
        "val": "hypo",
        "en": "Very slow, heavy sighing, low air",
        "ko": "느리고 무거운 한숨, 기운 없음",
        "zh": "很慢、沉重叹气、气短乏力",
        "ja": "非常に遅く重い溜め息、息が浅い",
        "de": "Sehr langsam, schweres Seufzen, wenig Luft",
        "fr": "Très lente, soupirs lourds, manque d’air"
      }
    ],
    "es": "1. Ritmo de respiración y pulso",
    "pt": "1. Ritmo da respiração e pulso"
  },
  {
    "id": "muscles",
    "en": "2. Muscle Tone & Posture",
    "ko": "2. 근육 긴장도와 자세",
    "zh": "2. 肌肉张力与体态",
    "ja": "2. 筋肉の緊張と姿勢",
    "de": "2. Muskeltonus & Haltung",
    "fr": "2. Tonus musculaire et posture",
    "opts": [
      {
        "val": "hyper",
        "en": "Clenched jaw, raised shoulders, restless",
        "ko": "악문 턱, 올라간 어깨, 안절부절",
        "zh": "咬紧牙关、耸肩、坐立不安",
        "ja": "噛みしめた顎、上がった肩、落ち着かない",
        "de": "Zähne zusammengebissen, Schultern hoch, unruhig",
        "fr": "Mâchoire serrée, épaules hautes, agité"
      },
      {
        "val": "optimal",
        "en": "Relaxed yet upright and mobile",
        "ko": "이완되어 있으면서도 안정된 자세",
        "zh": "放松而挺拔，可灵活活动",
        "ja": "力が抜けつつ背筋が伸びて動ける",
        "de": "Entspannt, aber aufrecht und beweglich",
        "fr": "Détendu tout en restant stable et mobile"
      },
      {
        "val": "hypo",
        "en": "Heavy limbs, slumped, hard to move",
        "ko": "팔다리가 무겁고 움직이기 힘듦",
        "zh": "四肢沉重、瘫软、难以起身",
        "ja": "手足が重だるく、姿勢が崩れて動きにくい",
        "de": "Schwere Glieder, eingesunken, träge",
        "fr": "Membres lourds, affaissé, difficile de bouger"
      }
    ],
    "es": "2. Tono muscular y postura",
    "pt": "2. Tônus muscular e postura"
  },
  {
    "id": "thoughts",
    "en": "3. Thought Speed & Clarity",
    "ko": "3. 생각의 속도와 명료함",
    "zh": "3. 思维速度与清晰度",
    "ja": "3. 思考の速さと明瞭さ",
    "de": "3. Gedankentempo & Klarheit",
    "fr": "3. Vitesse et clarté des pensées",
    "opts": [
      {
        "val": "hyper",
        "en": "Racing loops, urgent worst-case thoughts",
        "ko": "꼬리를 무는 걱정, 급박한 최악 시나리오",
        "zh": "思绪狂飙打转，总往最坏处急迫联想",
        "ja": "思考がぐるぐる高速回転、最悪の想定ばかり浮かぶ",
        "de": "Gedankenrasen, dringende Katastrophen-Loops",
        "fr": "Pensées en boucle, scénarios catastrophes urgents"
      },
      {
        "val": "optimal",
        "en": "Clear, flexible, able to prioritize",
        "ko": "명료하고 유연하게 우선순위 판단 가능",
        "zh": "清晰灵活，能分清轻重缓急",
        "ja": "明瞭で柔軟、優先順位をつけられる",
        "de": "Klar, flexibel, kann Prioritäten setzen",
        "fr": "Clair, souple, capable de prioriser"
      },
      {
        "val": "hypo",
        "en": "Brain fog, blank mind, zoned out",
        "ko": "브레인 포그, 멍함, 생각이 멈춘 느낌",
        "zh": "脑雾、脑袋一片空白、神游发呆",
        "ja": "ブレインフォグ、頭が真っ白、ぼーっとしている",
        "de": "Brain Fog, leerer Kopf, weggetreten",
        "fr": "Brouillard mental, esprit vide, déconnecté"
      }
    ],
    "es": "3. Velocidad y claridad mental",
    "pt": "3. Velocidade e clareza mental"
  },
  {
    "id": "emotion",
    "en": "4. Emotional Signal",
    "ko": "4. 현재 감정 신호",
    "zh": "4. 情绪信号",
    "ja": "4. 今の感情サイン",
    "de": "4. Emotionales Signal",
    "fr": "4. Signal émotionnel",
    "opts": [
      {
        "val": "hyper",
        "en": "Anxious, irritable, on edge, overwhelmed",
        "ko": "불안, 예민, 초조, 압도되는 느낌",
        "zh": "焦虑、易怒、如临大敌、不堪重负",
        "ja": "不安、イライラ、ピリピリ、圧倒される感じ",
        "de": "Ängstlich, gereizt, angespannt, überfordert",
        "fr": "Anxieux, irritable, à cran, débordé"
      },
      {
        "val": "optimal",
        "en": "Grounded, curious, able to feel without flooding",
        "ko": "차분함, 호기심, 감정을 감당 가능함",
        "zh": "踏实、保有好奇、能感受情绪而不被淹没",
        "ja": "地に足がつき好奇心がある、感情に飲み込まれない",
        "de": "Geerdet, neugierig, Gefühle sind tragbar",
        "fr": "Ancré, curieux, capable de ressentir sans être submergé"
      },
      {
        "val": "hypo",
        "en": "Numb, detached, flat, hopeless",
        "ko": "무감각, 붕 뜬 느낌, 공허함·무기력",
        "zh": "麻木、抽离、情绪扁平、无望感",
        "ja": "無感覚、現実感の薄さ、平坦、無気力",
        "de": "Taub, distanziert, flach, hoffnungslos",
        "fr": "Engourdi, détaché, plat, sans élan"
      }
    ],
    "es": "4. Señal emocional",
    "pt": "4. Sinal emocional"
  },
  {
    "id": "social",
    "en": "5. Social & Communication Impulse",
    "ko": "5. 대인관계 및 소통 충동",
    "zh": "5. 社交与沟通冲动",
    "ja": "5. 対人関係とコミュニケーション衝動",
    "de": "5. Sozialer & Kommunikations-Impuls",
    "fr": "5. Impulsion sociale et relationnelle",
    "opts": [
      {
        "val": "hyper",
        "en": "Defensive, hyper-vigilant, urge to fix fast",
        "ko": "방어적, 눈치 살핌, 당장 해결해야 할 것 같음",
        "zh": "高度防御、时刻察言观色、急着立刻修补",
        "ja": "防衛的、過敏に顔色を窺う、すぐ解決しないと焦る",
        "de": "Defensiv, wachsam, Drang sofort zu lösen",
        "fr": "Défensif, hypervigilant, besoin de tout réparer vite"
      },
      {
        "val": "optimal",
        "en": "Open to safe connection or calm solo time",
        "ko": "편안한 대화나 건강한 혼자만의 시간 가능",
        "zh": "愿意接纳安全连接，也能安心独处",
        "ja": "安全なつながりも落ち着いた一人の時間も心地よい",
        "de": "Offen für sicheren Kontakt oder ruhige Alleinzeit",
        "fr": "Ouvert au lien sûr ou à une solitude sereine"
      },
      {
        "val": "hypo",
        "en": "Shut down, avoiding messages, wanting to vanish",
        "ko": "연락 회피, 모든 것을 끊고 숨고 싶음",
        "zh": "关闭社交、躲避回复信息、想彻底隐身",
        "ja": "シャットダウン、返信を避け、姿を消したい感覚",
        "de": "Abgeschaltet, meidet Nachrichten, will abtauchen",
        "fr": "Coupé, évite les messages, envie de disparaître"
      }
    ],
    "es": "5. Impulso social y comunicativo",
    "pt": "5. Impulso social e de fala"
  },
  {
    "id": "energy",
    "en": "6. Action Readiness",
    "ko": "6. 행동 에너지 수준",
    "zh": "6. 行动准备度",
    "ja": "6. 行動エネルギー水準",
    "de": "6. Handlungsbereitschaft",
    "fr": "6. Disponibilité pour agir",
    "opts": [
      {
        "val": "hyper",
        "en": "Wired, multitasking frantically, cannot stop",
        "ko": "과열 상태, 멈추지 못하고 계속 무언가 함",
        "zh": "亢奋过载、疯狂多任务处理、停不下来",
        "ja": "過熱状態、焦ってマルチタスクを続け止まれない",
        "de": "Überdreht, hektisches Multitasking, kann nicht stoppen",
        "fr": "Survolté, multitâche frénétique, incapable de s’arrêter"
      },
      {
        "val": "optimal",
        "en": "Balanced energy for one focused step",
        "ko": "한 가지 일에 차분히 집중할 에너지 있음",
        "zh": "精力平稳，足以专注迈出下一步",
        "ja": "一つのことに落ち着いて集中できる余力がある",
        "de": "Ausgeglichene Energie für einen klaren Schritt",
        "fr": "Énergie équilibrée pour avancer sur une étape claire"
      },
      {
        "val": "hypo",
        "en": "Stuck in functional freeze / scrolling paralysis",
        "ko": "기능적 동결, 멍하니 스크롤하며 멈춰 있음",
        "zh": "卡在功能性冻结中，麻木刷屏动弹不得",
        "ja": "機能的フリーズ、ぼんやり画面をスクロールして固まる",
        "de": "Im funktionalen Freeze / Scroll-Lähmung gefangen",
        "fr": "Bloqué en figement fonctionnel ou défilement passif"
      }
    ],
    "es": "6. Disposición para actuar",
    "pt": "6. Disposição para agir"
  }
];

  var PROFILES = {
  "hyper": {
    "title": {
      "en": "Hyperarousal Zone (Fight / Flight Surge)",
      "ko": "과각성 구간 (투쟁 / 도피 교감신경 급상승)",
      "zh": "高唤醒区间（战/逃交感神经激增）",
      "ja": "過覚醒ゾーン（闘争・逃走の交感神経サージ）",
      "de": "Hyperarousal-Zone (Kampf-/Flucht-Schub)",
      "fr": "Zone d’Hyperactivation (Poussée Lutte / Fuite)",
      "es": "Zona de Hiperactivación (lucha / huida)",
      "pt": "Zona de Hiperativação (luta / fuga)"
    },
    "desc": {
      "en": "Your nervous system is signaling threat or overload with high sympathetic energy. Avoid forcing big decisions right now—first lengthen your exhale to activate the parasympathetic brake.",
      "ko": "교감신경이 위협이나 과부하 신호를 강하게 보내고 있습니다. 지금 큰 결정을 내리기보다, 날숨을 길게 내쉬어 부교감신경 브레이크를 먼저 작동시키세요.",
      "zh": "你的交感神经正以高能量发送威胁或过载信号。现在先别硬做重大决定——先延长呼气启动副交感神经刹车。",
      "ja": "交感神経が強い脅威や過負荷のサインを出しています。今は大きな決断を迫らず、まず吐く息を長くして副交感神経のブレーキをかけましょう。",
      "de": "Dein Nervensystem meldet mit hoher sympathischer Energie Gefahr oder Überlastung. Erzwinge jetzt keine großen Entscheidungen — verlängere zuerst deine Ausatmung.",
      "fr": "Votre système nerveux signale menace ou surcharge avec une forte énergie sympathique. Évitez les grandes décisions immédiates : allongez d’abord l’expiration pour activer le frein parasympathique.",
      "es": "Tu sistema nervioso señala amenaza o sobrecarga con alta energía simpática. Evita decisiones grandes ahora; alarga primero la exhalación para activar el freno parasimpático.",
      "pt": "Seu sistema nervoso sinaliza ameaça ou sobrecarga com alta energia simpática. Evite decisões grandes agora — alongue a expiração primeiro para acionar o freio parassimpático."
    },
    "steps": {
      "en": [
        "Physiological Sigh (×3): Take two short inhales through your nose, then one long slow exhale through your mouth.",
        "Temperature Shift: Place cool water or a cold glass against your wrists or cheekbones for 15 seconds.",
        "Peripheral Gaze: Soften your eyes and notice the far left and right edges of the room without turning your head."
      ],
      "ko": [
        "생리적 한숨 3회: 코로 짧게 두 번 들이마시고(들숨+추가 들숨), 입으로 길고 천천히 내쉬세요.",
        "온도 전환: 찬물이나 차가운 컵을 손목이나 광대뼈에 15초간 대어 미주신경을 진정시키세요.",
        "주변 시야 확장: 고개를 고정한 채 눈의 힘을 풀고 방의 양쪽 끝 시야를 넓게 바라보세요."
      ],
      "zh": [
        "生理性叹息（3次）：用鼻连续轻吸两口，再用嘴缓缓长呼气。",
        "温度切换：用冷水或冰凉水杯轻敷手腕或颧骨15秒，温和降速心率。",
        "全景周边视野：头部不动放松双目，用余光同时感知房间最左和最右的边缘。"
      ],
      "ja": [
        "生理的ため息（3回）：鼻から短く2回吸って、口から長くゆっくり吐き出します。",
        "温度シフト：冷水や冷たいグラスを手首または頬に15秒当てて迷走神経を鎮めます。",
        "パノラマ視覚：頭を動かさず目の力を抜き、部屋の左右の端まで視野を広げます。"
      ],
      "de": [
        "Physiologischer Seufzer (3×): Zweimal kurz durch die Nase einatmen, einmal lang durch den Mund ausatmen.",
        "Temperaturwechsel: Halte kaltes Wasser oder ein kühles Glas 15 Sekunden an Handgelenke oder Wangen.",
        "Panoramablick: Weite den Blick sanft auf die linken und rechten Raumkanten, ohne den Kopf zu drehen."
      ],
      "fr": [
        "Soupir physiologique (×3) : deux courtes inspirations nasales, puis une longue expiration lente par la bouche.",
        "Changement thermique : appliquez de l’eau fraîche ou un verre froid sur vos poignets ou pommettes pendant 15s.",
        "Regard panoramique : détendez les yeux et percevez les bords gauche et droit de la pièce sans tourner la tête."
      ],
      "es": [
        "Suspiro fisiológico (×3): dos inhalaciones cortas por la nariz y una exhalación larga por la boca.",
        "Cambio de temperatura: apoya agua fría en muñecas o pómulos durante 15 segundos.",
        "Mirada periférica: suaviza la vista y observa ambos bordes de la habitación sin girar la cabeza."
      ],
      "pt": [
        "Suspiro fisiológico (×3): duas inspirações curtas pelo nariz seguidas de uma expiração bem longa pela boca.",
        "Troca térmica: encoste água fria nos pulsos ou maçãs do rosto por 15 segundos.",
        "Visão periférica: suavize o olhar e perceba as laterais do ambiente sem virar a cabeça."
      ]
    },
    "cues": {
      "en": [
        "Inhale slowly for 4 seconds…",
        "Top-up micro-inhale, then exhale gently for 8 seconds…",
        "Unclench your jaw and drop both shoulders 2 centimeters…",
        "Widen your gaze to the edges of the room…"
      ],
      "ko": [
        "4초간 코로 천천히 들이마세요…",
        "입으로 8초간 길고 부드럽게 내쉬며 긴장을 내려놓으세요…",
        "어금니 힘을 풀고 양쪽 어깨를 아래로 툭 떨어뜨리세요…",
        "시야를 넓혀 방의 양쪽 끝을 부드럽게 인식해 보세요…"
      ],
      "zh": [
        "缓慢吸气4秒…",
        "轻短补吸一口，再缓缓呼气8秒…",
        "松开咬紧的牙关，双肩下沉2厘米…",
        "把视野放宽到房间两侧边缘…"
      ],
      "ja": [
        "4秒かけてゆっくり吸いましょう…",
        "軽くもう一口吸って、8秒かけてやさしく吐きます…",
        "顎の力を抜き、両肩を2センチ下ろします…",
        "部屋の左右の端まで視野を広げましょう…"
      ],
      "de": [
        "Atme 4 Sekunden ruhig ein…",
        "Kurzes Nachatmen, dann 8 Sekunden sanft ausatmen…",
        "Kiefer lockern und beide Schultern 2 cm sinken lassen…",
        "Blick weich zu den Raumrändern öffnen…"
      ],
      "fr": [
        "Inspirez doucement sur 4 secondes…",
        "Petite seconde inspiration, puis expirez doucement 8 secondes…",
        "Desserrez la mâchoire et baissez les deux épaules de 2 cm…",
        "Élargissez votre regard jusqu’aux bords de la pièce…"
      ],
      "es": [
        "Inhala despacio durante 4 segundos…",
        "Mini-inhalación extra y exhala suave durante 8 segundos…",
        "Suelta la mandíbula y baja ambos hombros 2 centímetros…",
        "Amplía la vista hacia las esquinas del cuarto…"
      ],
      "pt": [
        "Inspire devagar por 4 segundos…",
        "Puxe um micro-ar extra e solte suavemente por 8 segundos…",
        "Destrave o maxilar e baixe os ombros 2 centímetros…",
        "Abra o foco visual para as bordas da sala…"
      ]
    }
  },
  "optimal": {
    "title": {
      "en": "Optimal Window of Tolerance (Ventral Safety)",
      "ko": "최적의 인내의 창 (안정 및 유연 구간)",
      "zh": "最佳耐受窗口（腹侧迷走安全区间）",
      "ja": "最適な耐性の窓（腹側迷走神経の安定ゾーン）",
      "de": "Optimales Toleranzfenster (Ventrale Sicherheit)",
      "fr": "Fenêtre de Tolérance Optimale (Sécurité Ventrale)",
      "es": "Ventana de Tolerancia Óptima (seguridad ventral)",
      "pt": "Janela de Tolerância Ideal (segurança ventral)"
    },
    "desc": {
      "en": "Your autonomic system is currently balanced and regulated. This is the ideal zone for creative work, honest boundary conversations, and building resilience reserves.",
      "ko": "현재 자율신경계가 균형 잡힌 최적 구간에 있습니다. 중요한 결정, 솔직한 경계 대화, 회복 탄력성을 쌓기에 가장 좋은 상태입니다.",
      "zh": "你当前的自主神经系统处于平衡调节状态。这是进行创造性工作、坦诚沟通边界以及储备心理韧性的理想区间。",
      "ja": "現在の自律神経はバランスよく整っています。創造的な仕事、率直な境界線の対話、レジリエンスを蓄えるのに最適なゾーンです。",
      "de": "Dein autonomes System ist ausgeglichen reguliert. Das ist die ideale Zone für konzentrierte Arbeit, ehrliche Gespräche und Resilienzaufbau.",
      "fr": "Votre système autonome est actuellement équilibré et régulé. C’est la zone idéale pour créer, poser des limites sincères et renforcer vos réserves.",
      "es": "Tu sistema autonómico está equilibrado y regulado. Es la zona ideal para crear, conversar con honestidad o avanzar en una prioridad.",
      "pt": "Seu sistema autonômico está equilibrado e regulado. É a zona ideal para trabalho criativo, conversas honestas e foco."
    },
    "steps": {
      "en": [
        "Coherent Breathing (5s in / 5s out): Lock in calm vagal tone for 60 seconds.",
        "Savor 1 Anchor: Name one thing in your environment right now that feels steady or supportive.",
        "Single Priority Pick: Choose one meaningful 20-minute task while your cognitive clarity is high."
      ],
      "ko": [
        "5-5 공명 호흡: 5초 들숨, 5초 날숨으로 60초간 안정적인 미주신경 톤을 고정하세요.",
        "안전 앵커 인식: 지금 주변에서 편안하거나 든든하게 느껴지는 감각 하나를 10초간 음미하세요.",
        "핵심 과제 선택: 사고력이 명료한 지금, 가장 중요한 20분 과제 하나를 시작하세요."
      ],
      "zh": [
        "5-5 共振呼吸（5秒吸/5秒呼）：用60秒巩固平稳的迷走神经张力。",
        "品味1个安全锚点：留意当下环境中让你感到踏实或安心的一样事物10秒。",
        "选定单一优先任务：趁着思路清晰，开启一项有意义的20分钟专注任务。"
      ],
      "ja": [
        "5-5 共鳴呼吸（5秒吸って5秒吐く）：60秒間で穏やかな迷走神経トーンを定着させます。",
        "安心アンカーを味わう：周囲で落ち着く・支えになると感じるものを1つ10秒間味わいます。",
        "最優先タスク1つを選ぶ：思考が明晰な今、意味のある20分タスクを一つ始めましょう。"
      ],
      "de": [
        "Kohärente Atmung (5s ein / 5s aus): Verankere 60 Sekunden lang einen ruhigen Vagustonus.",
        "1 Anker auskosten: Benenne eine Sache in deinem Umfeld, die sich gerade stabil oder unterstützend anfühlt.",
        "1 Priorität wählen: Nutze die hohe Klarheit für eine sinnvolle 20-Minuten-Aufgabe."
      ],
      "fr": [
        "Cohérence cardiaque (5s insp. / 5s exp.) : stabilisez ce tonus vagal calme pendant 60 secondes.",
        "Savourer 1 ancrage : nommez un élément autour de vous qui vous semble stable ou soutenant.",
        "Choisir 1 priorité : profitez de cette clarté pour avancer 20 minutes sur une tâche essentielle."
      ],
      "es": [
        "Respiración coherente (5s in / 5s out): fija el tono vagal calmado durante 60 segundos.",
        "Saborea 1 ancla: nombra algo en el espacio que se sienta estable ahora.",
        "Elige 1 prioridad: toma una tarea valiosa de 20 minutos aprovechando la claridad."
      ],
      "pt": [
        "Respiração coerente (5s in / 5s out): consolide o tônus vagal calmo por 60 segundos.",
        "Saboreie 1 âncora: nomeie algo no ambiente que transmita firmeza agora.",
        "Escolha 1 prioridade: foque em uma tarefa significativa de 20 minutos agora."
      ]
    },
    "cues": {
      "en": [
        "Inhale smoothly for 5 seconds…",
        "Exhale smoothly for 5 seconds…",
        "Notice the steady support of the chair or floor beneath you…",
        "Carry this calm clarity into one intentional next step…"
      ],
      "ko": [
        "5초간 부드럽게 들이마세요…",
        "5초간 일정한 속도로 내쉬세요…",
        "몸을 받쳐주는 의자나 바닥의 단단한 지지감을 느껴보세요…",
        "이 고요한 명료함을 다음 한 걸음으로 이어가세요…"
      ],
      "zh": [
        "平顺吸气5秒…",
        "平顺呼气5秒…",
        "感受身下座椅或地面稳稳的承托感…",
        "带着这份平稳清晰迈出下一个有意识的小步…"
      ],
      "ja": [
        "5秒かけて滑らかに吸いましょう…",
        "5秒かけて一定のペースで吐きます…",
        "身体を支える椅子や床の確かな支えを感じてください…",
        "この静かな明晰さを次の一歩へつなげましょう…"
      ],
      "de": [
        "5 Sekunden gleichmäßig einatmen…",
        "5 Sekunden gleichmäßig ausatmen…",
        "Spüre den sicheren Halt von Stuhl oder Boden unter dir…",
        "Nimm diese ruhige Klarheit mit in deinen nächsten Schritt…"
      ],
      "fr": [
        "Inspirez régulièrement sur 5 secondes…",
        "Expirez régulièrement sur 5 secondes…",
        "Sentez le soutien stable de la chaise ou du sol sous vous…",
        "Emportez cette clarté sereine vers votre prochaine action…"
      ],
      "es": [
        "Inhala fluido durante 5 segundos…",
        "Exhala fluido durante 5 segundos…",
        "Siente el apoyo estable de la silla o del suelo…",
        "Lleva esta calma clara a un solo paso intencional…"
      ],
      "pt": [
        "Inspire fluido por 5 segundos…",
        "Expire fluido por 5 segundos…",
        "Sinta o apoio firme da cadeira ou do chão sob você…",
        "Leve essa clareza calma para um único passo intencional…"
      ]
    }
  },
  "hypo": {
    "title": {
      "en": "Hypoarousal Zone (Functional Freeze / Shutdown)",
      "ko": "저각성 구간 (기능적 동결 / 에너지 셧다운)",
      "zh": "低唤醒区间（功能性冻结 / 节能关闭）",
      "ja": "低覚醒ゾーン（機能的フリーズ / シャットダウン）",
      "de": "Hypoarousal-Zone (Funktioneller Freeze / Shutdown)",
      "fr": "Zone d’Hypoactivation (Figement Fonctionnel)",
      "es": "Zona de Hipoactivación (bloqueo / apagado)",
      "pt": "Zona de Hipoativação (congelamento / desligamento)"
    },
    "desc": {
      "en": "Your nervous system has hit the dorsal brake to conserve energy after prolonged overwhelm. Skip harsh self-criticism or passive stillness—use tiny, warm sensory mobilization to thaw gently.",
      "ko": "누적된 과부하로부터 자신을 보호하기 위해 배측 미주신경 브레이크가 켜진 상태입니다. 자책하거나 가만히 누워있기보다, 따뜻하고 작은 감각 움직임으로 서서히 시동을 거세요.",
      "zh": "长期超负荷后，神经系统拉下了背侧刹车来节能。请跳过苛刻自责或彻底不动——用微小温暖的感官活动轻柔解冻。",
      "ja": "長期的な過負荷の後、エネルギー温存のため背側迷走神経のブレーキが作動しています。自己批判や完全な停止ではなく、温かく小さな感覚の動きでやさしく解凍しましょう。",
      "de": "Dein Nervensystem hat nach langer Überforderung die dorsale Energiespar-Bremse gezogen. Verzichte auf Selbstkritik und nutze winzige, warme Bewegungsimpulse zum Auftauen.",
      "fr": "Après une surcharge prolongée, votre système nerveux a tiré le frein dorsal pour économiser l’énergie. Évitez l’autocritique et utilisez de minuscules mouvements doux pour défiger.",
      "es": "Tu sistema nervoso activó el freno dorsal para ahorrar energía tras demasiada carga. Nada de autoexigencia dura: usa micro-movimientos cálidos para reactivarte.",
      "pt": "Seu sistema acionou o freio dorsal para poupar energia após sobrecarga prolongada. Sem autocrítica dura: use micromovimentos sensoriais leves para descongelar."
    },
    "steps": {
      "en": [
        "Orient to 3 Colors: Slowly turn your head left and right, naming 3 bright objects out loud to wake visual cortex.",
        "Micro-Mobilization: Rub your palms together until warm, wiggle your toes, and stand up for 20 seconds.",
        "Low-Friction Activation: Sip warm water or step near sunlight before attempting any cognitive work."
      ],
      "ko": [
        "3가지 색깔 찾기: 고개를 천천히 좌우로 돌리며 눈에 띄는 밝은 색 사물 3개를 소리 내어 말하세요.",
        "미세 움직임 깨우기: 두 손바닥을 따뜻해질 때까지 비비고 발가락을 꼼지락거린 뒤 20초간 일어서세요.",
        "저마찰 시동: 무거운 일 대신 따뜻한 물 한 모금 마시기나 햇빛 보기로 에너지를 올리세요."
      ],
      "zh": [
        "寻找3种颜色：缓慢左右转头，出声说出3件明亮物体的颜色唤醒视觉皮层。",
        "微幅唤醒活动：双手搓热，活动脚趾，起身站立20秒。",
        "低阻力启动：在投入任何脑力工作前，先喝一口温水或走到自然光旁。"
      ],
      "ja": [
        "3つの色を探す：頭をゆっくり左右に動かし、明るい色の物を3つ声に出して視覚野を起こします。",
        "マイクロ動作：両手を温かくなるまで擦り合わせ、足の指を動かして20秒だけ立ちます。",
        "低摩擦スタート：重い作業の前に温かい白湯を飲むか、窓際で日差しを浴びます。"
      ],
      "de": [
        "3 Farben orientieren: Drehe den Kopf langsam nach links/rechts und benenne 3 helle Gegenstände laut.",
        "Mikro-Mobilisierung: Reibe die Handflächen warm, bewege die Zehen und steh für 20 Sekunden auf.",
        "Leichter Start: Trinke warmes Wasser oder tritt ans Tageslicht, bevor du geistig arbeitest."
      ],
      "fr": [
        "Repérer 3 couleurs : tournez doucement la tête à gauche et à droite en nommant 3 objets lumineux à voix haute.",
        "Micro-mobilisation : frottez vos paumes pour les réchauffer, bougez vos orteils et levez-vous 20 secondes.",
        "Activation douce : buvez de l’eau tiède ou approchez-vous de la lumière naturelle avant toute tâche cognitive."
      ],
      "es": [
        "Orienta hacia 3 colores: gira lento la cabeza nombrando 3 objetos brillantes en voz alta.",
        "Micro-movilización: frota las palmas hasta calentarlas, mueve los dedos de los pies y ponte de pie 20s.",
        "Activación suave: bebe agua tibia o acércate a luz natural antes de tareas mentales."
      ],
      "pt": [
        "Oriente-se por 3 cores: gire a cabeça devagar e diga em voz alta 3 objetos claros.",
        "Micromobilização: esfregue as palmas até aquecer, mexa os dedos dos pés e fique de pé por 20s.",
        "Ativação leve: beba água morna ou busque luz natural antes de pensar em trabalho pesado."
      ]
    },
    "cues": {
      "en": [
        "Rub both palms briskly together to generate gentle warmth…",
        "Slowly look left, then right, naming 3 objects you see…",
        "Press both feet firmly into the floor and lift your spine tall…",
        "Take an energizing inhale through your nose and roll your shoulders back…"
      ],
      "ko": [
        "양손바닥을 따뜻해질 때까지 가볍게 비벼 감각을 깨우세요…",
        "고개를 천천히 좌우로 돌려 눈에 보이는 사물 3가지를 확인하세요…",
        "양발 바닥을 땅에 단단히 누르며 척추를 가볍게 세워보세요…",
        "코로 상쾌하게 숨을 들이마시며 어깨를 뒤로 크게 돌려주세요…"
      ],
      "zh": [
        "轻快搓热双手掌心感受温热…",
        "缓缓向左再向右看，说出看到的3件物品…",
        "双脚稳踩地面，轻轻立直脊柱…",
        "用鼻深吸一口清新的空气，双肩向后舒展…"
      ],
      "ja": [
        "両手のひらを軽く擦り合わせて温かさを感じましょう…",
        "ゆっくり左右を見て、目に入る物を3つ数えます…",
        "両足を床にしっかり踏みしめ、背筋を軽く伸ばします…",
        "鼻から心地よく息を吸い、肩を後ろへ大きく回しましょう…"
      ],
      "de": [
        "Reibe beide Handflächen zügig aneinander, bis sanfte Wärme entsteht…",
        "Schau langsam nach links, dann rechts und benenne 3 Dinge…",
        "Drücke beide Füße fest auf den Boden und richte die Wirbelsäule auf…",
        "Atme belebend durch die Nase ein und rolle die Schultern zurück…"
      ],
      "fr": [
        "Frottez vivement vos paumes ensemble pour créer une douce chaleur…",
        "Regardez lentement à gauche puis à droite en nommant 3 objets…",
        "Pressez fermement vos deux pieds au sol et redressez la colonne…",
        "Prenez une inspiration vivifiante par le nez et roulez les épaules en arrière…"
      ],
      "es": [
        "Frota ambas palmas con energía para generar calor suave…",
        "Mira lento a izquierda y derecha nombrando 3 objetos…",
        "Presiona ambos pies en el suelo y alarga tu columna…",
        "Toma una inhalación vital por la nariz y rueda hombros atrás…"
      ],
      "pt": [
        "Esfregue as duas mãos para gerar calor suave…",
        "Olhe devagar para a esquerda e direita citando 3 objetos…",
        "Firme os dois pés no chão e alongue a coluna…",
        "Faça uma inspiração energizante pelo nariz e gire os ombros para trás…"
      ]
    }
  },
  "mixed": {
    "title": {
      "en": "Mixed State (Wired & Tired / Freeze-Fight Oscillation)",
      "ko": "혼합 구간 (긴장과 탈진의 동시 공존)",
      "zh": "混合状态（既紧绷又疲惫 / 冻结与战逃交替）",
      "ja": "混合状態（過緊張と消耗・フリーズと闘争の揺れ）",
      "de": "Mischzustand (Überdreht & Erschöpft)",
      "fr": "État Mixte (Tendu & Épuisé)",
      "es": "Estado Mixto (agotado/a pero acelerado/a)",
      "pt": "Estado Misto (exausto/a e ligado/a no 220v)"
    },
    "desc": {
      "en": "You are carrying both high mental urgency (sympathetic) and physical exhaustion (dorsal brake). First discharge excess tension with a gentle shake, then orient calmly to safety.",
      "ko": "머리는 초조하게 돌아가지만 몸은 방전된 복합 상태입니다. 먼저 가벼운 털어내기로 과긴장을 배출한 뒤, 부드러운 호흡으로 몸에 안전 신호를 보내세요.",
      "zh": "你同时带着精神上的高度紧迫（交感）与身体上的深层疲惫（背侧刹车）。先通过轻柔抖动释放多余肾上腺素，再平稳锚定安全感。",
      "ja": "頭は焦って回り続けているのに身体は電池切れという複合状態です。まず軽い揺らしで過剰な緊張を逃がしてから、穏やかな呼吸で安全サインを届けましょう。",
      "de": "Du trägst gleichzeitig mentale Dringlichkeit (Sympathikus) und körperliche Erschöpfung (dorsale Bremse). Schüttle zuerst überschüssige Spannung ab und orientiere dich dann ruhig.",
      "fr": "Vous portez à la fois une urgence mentale élevée et un épuisement physique. Évacuez d’abord l’excès de tension en secouant doucement les mains, puis ancrez le calme.",
      "es": "Llevas a la vez prisa mental (simpático) y agotamiento físico (dorsal). Descarga primero el exceso con una sacudida suave y luego orienta hacia la calma.",
      "pt": "Você carrega urgência mental (simpático) junto com exaustão física (dorsal). Descarregue primeiro o excesso com movimento leve e depois estabilize."
    },
    "steps": {
      "en": [
        "15-Second Hand Shake: Gently shake out your hands and wrists to discharge trapped sympathetic adrenaline.",
        "Supported Exhale: Sit back against a chair and extend your exhale 2 seconds longer than your inhale.",
        "Drop One Expectation: Pick one non-urgent demand today and consciously defer it to tomorrow."
      ],
      "ko": [
        "15초 손목 털기: 양손과 손목을 가볍게 털어내며 갇혀 있는 아드레날린 긴장을 배출하세요.",
        "등 기대어 내쉬기: 등받이에 편안히 기댄 채 들숨보다 날숨을 2초 길게 내쉬세요.",
        "기대치 하나 내려놓기: 오늘 당장 급하지 않은 일 하나를 의식적으로 내일로 미루세요."
      ],
      "zh": [
        "15秒轻甩双手：轻柔抖动手掌和手腕，释放滞留的交感肾上腺素。",
        "有支撑的长呼气：舒舒服服靠在椅背上，让呼气比吸气多2秒。",
        "放下一项期待：今天选一件不紧急的事，有意识地推迟到明天。"
      ],
      "ja": [
        "15秒ハンドシェイク：両手と手首を軽く振って、溜まった交感神経のアドレナリンを逃がします。",
        "背もたれ呼吸：椅子の背もたれに体重を預け、吸う息より2秒長く吐きます。",
        "期待を1つ手放す：今日急ぎでない用事を1つ選び、意識的に明日へ回します。"
      ],
      "de": [
        "15-Sekunden-Händeschütteln: Schüttle Hände und Handgelenke locker aus, um gestautes Adrenalin abzubauen.",
        "Gestütztes Ausatmen: Lehne dich an die Stuhllehne an und atme 2 Sekunden länger aus als ein.",
        "Eine Erwartung loslassen: Verschiebe eine nicht dringende Pflicht heute bewusst auf morgen."
      ],
      "fr": [
        "Secouer les mains 15s : secouez doucement mains et poignets pour évacuer l’adrénaline bloquée.",
        "Expiration soutenue : adossez-vous confortablement et prolongez l’expiration de 2 secondes.",
        "Alléger une attente : choisissez une exigence non urgente et reportez-la volontairement à demain."
      ],
      "es": [
        "Sacudida de manos 15s: sacude manos y muñecas suavemente para soltar adrenalina atrapada.",
        "Exhalación apoyada: recuéstate en el respaldo y alarga la exhalación 2s más que la inhalación.",
        "Suelta una exigencia: elige hoy una demanda no urgente y pásala conscientemente a mañana."
      ],
      "pt": [
        "Soltura de mãos 15s: sacuda mãos e punhos suavemente para liberar adrenalina retida.",
        "Expiração apoiada: encoste na cadeira e solte o ar 2s mais devagar do que puxou.",
        "Corte 1 cobrança: adie conscientemente uma demanda não urgente de hoje para amanhã."
      ]
    },
    "cues": {
      "en": [
        "Shake out your hands gently for 10 seconds to release built-up tension…",
        "Lean back, feel the backrest, and exhale slowly…",
        "Inhale 4 seconds, exhale 6 seconds—no force needed…",
        "Remind yourself: I do not need to solve everything in this minute…"
      ],
      "ko": [
        "10초간 양손을 가볍게 털어내며 쌓인 긴장을 밖으로 흘려보내세요…",
        "등받이에 편안히 기대어 천천히 숨을 내쉬세요…",
        "4초 들이마시고 6초 내쉬며 무리 없이 리듬을 맞추세요…",
        "스스로에게 말하세요: 지금 이 순간에 모든 것을 해결하지 않아도 괜찮다…"
      ],
      "zh": [
        "轻抖双手10秒释放积压的紧绷…",
        "向后靠感受椅背的支撑，缓缓呼气…",
        "吸气4秒、呼气6秒——无需用力…",
        "提醒自己：我不必在这一分钟解决所有事情…"
      ],
      "ja": [
        "10秒間、両手をやさしく振って溜まった緊張を逃がします…",
        "背もたれに預けて、ゆっくり息を吐き出しましょう…",
        "4秒吸って6秒吐く—力を入れなくて大丈夫です…",
        "自分に伝えましょう：今この1分で全部を解決しなくていい…"
      ],
      "de": [
        "Schüttle 10 Sekunden sanft die Hände aus, um Spannung zu lösen…",
        "Lehne dich an, spüre die Rückenlehne und atme ruhig aus…",
        "4 Sekunden einatmen, 6 Sekunden ausatmen — ganz ohne Zwang…",
        "Erinnere dich: Ich muss nicht alles in dieser Minute lösen…"
      ],
      "fr": [
        "Secouez doucement les mains 10 secondes pour relâcher la tension…",
        "Appuyez-vous sur le dossier et expirez lentement…",
        "Inspirez 4 secondes, expirez 6 secondes — sans forcer…",
        "Rappelez-vous : je n’ai pas à tout résoudre dans cette minute…"
      ],
      "es": [
        "Sacude tus manos suave 10 segundos para soltar tensión acumulada…",
        "Apoya la espalda, siente el respaldo y exhala lento…",
        "Inhala 4 segundos, exhala 6 segundos sin forzar…",
        "Recuérdate: no necesito resolverlo todo en este minuto…"
      ],
      "pt": [
        "Sacuda as mãos suavemente por 10 segundos para soltar tensão acumulada…",
        "Encoste bem as costas e expire devagar…",
        "Inspire 4 segundos, expire 6 segundos sem esforço…",
        "Lembre-se: não preciso resolver tudo neste minuto…"
      ]
    }
  }
};

  var currentLang = 'en';
  var answers = {};
  var currentResult = null;
  var timerId = null;
  var timerLeft = 60;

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

  function t(key) {
    return (UI[currentLang] && UI[currentLang][key]) || UI.en[key] || key;
  }

  function pickLang(obj) {
    if (!obj) return '';
    return obj[currentLang] || obj.en || '';
  }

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

  function renderQuestions() {
    var stack = document.getElementById('questionStack');
    if (!stack) return;
    stack.textContent = '';

    for (var i = 0; i < MARKERS.length; i++) {
      var m = MARKERS[i];
      var box = document.createElement('div');
      box.className = 'callout-box';
      box.style.marginBottom = '12px';

      var h3 = document.createElement('h3');
      h3.textContent = pickLang(m);
      box.appendChild(h3);

      var row = document.createElement('div');
      row.className = 'preset-grid';
      row.style.marginBottom = '0';

      for (var j = 0; j < m.opts.length; j++) {
        (function (markerId, opt) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'preset-btn' + (answers[markerId] === opt.val ? ' active' : '');
          btn.setAttribute('data-marker', markerId);
          btn.setAttribute('data-val', opt.val);
          btn.setAttribute('aria-pressed', answers[markerId] === opt.val ? 'true' : 'false');
          btn.textContent = pickLang(opt);
          btn.addEventListener('click', function () {
            answers[markerId] = opt.val;
            renderQuestions();
          });
          row.appendChild(btn);
        })(m.id, m.opts[j]);
      }

      box.appendChild(row);
      stack.appendChild(box);
    }
  }

  function toast(msg) {
    var el = document.createElement('div');
    el.className = 'wl-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2600);
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function formatSec(s) {
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function startTimer() {
    if (!currentResult) return;
    stopTimer();
    timerLeft = 60;
    var disp = document.getElementById('timerDisplay');
    var cueEl = document.getElementById('timerCue');
    var prof = PROFILES[currentResult.zone];
    var cues = pickLang(prof.cues);

    if (disp) disp.textContent = formatSec(timerLeft);
    if (cueEl) cueEl.textContent = cues[0];

    if (typeof window.gtag === 'function') {
      try { window.gtag('event', 'wot_timer_start', { event_category: 'wellness_tool', tool_slug: 'window-of-tolerance-check', language: currentLang }); } catch (e) {}
    }

    timerId = setInterval(function () {
      timerLeft -= 1;
      if (disp) disp.textContent = formatSec(Math.max(0, timerLeft));
      if (timerLeft <= 0) {
        stopTimer();
        if (cueEl) cueEl.textContent = t('timerDone');
        return;
      }
      var idx = Math.min(cues.length - 1, Math.floor((60 - timerLeft) / 15));
      if (cueEl) cueEl.textContent = cues[idx];
    }, 1000);
  }

  function analyze() {
    var hyperCount = 0;
    var optCount = 0;
    var hypoCount = 0;
    var answered = 0;

    for (var i = 0; i < MARKERS.length; i++) {
      var v = answers[MARKERS[i].id];
      if (!v) continue;
      answered += 1;
      if (v === 'hyper') hyperCount += 1;
      else if (v === 'optimal') optCount += 1;
      else if (v === 'hypo') hypoCount += 1;
    }

    if (answered < MARKERS.length) {
      toast(t('needAll'));
      return;
    }

    var zone = 'optimal';
    if (hyperCount >= 2 && hypoCount >= 2 && Math.abs(hyperCount - hypoCount) <= 1) {
      zone = 'mixed';
    } else if (hyperCount > optCount && hyperCount >= hypoCount) {
      zone = 'hyper';
    } else if (hypoCount > optCount && hypoCount > hyperCount) {
      zone = 'hypo';
    } else if (optCount >= hyperCount && optCount >= hypoCount) {
      zone = 'optimal';
    }

    var hyperPct = Math.round((hyperCount / MARKERS.length) * 100);
    var hypoPct = Math.round((hypoCount / MARKERS.length) * 100);
    currentResult = { zone: zone, hyperPct: hyperPct, hypoPct: hypoPct };
    renderResult();

    var card = document.getElementById('resultCard');
    if (card) {
      card.hidden = false;
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (typeof window.gtag === 'function') {
      try {
        window.gtag('event', 'wot_check_complete', {
          event_category: 'wellness_tool',
          tool_slug: 'window-of-tolerance-check',
          language: currentLang
        });
      } catch (e) {}
    }
  }

  function renderResult() {
    if (!currentResult) return;
    stopTimer();
    timerLeft = 60;
    var disp = document.getElementById('timerDisplay');
    var cueEl = document.getElementById('timerCue');
    if (disp) disp.textContent = '01:00';
    if (cueEl) cueEl.textContent = t('timerReady');

    var prof = PROFILES[currentResult.zone];
    var titleEl = document.getElementById('verdictTitle');
    var descEl = document.getElementById('verdictDesc');
    if (titleEl) titleEl.textContent = pickLang(prof.title);
    if (descEl) descEl.textContent = pickLang(prof.desc);

    var zHyper = document.getElementById('zoneHyper');
    var zOpt = document.getElementById('zoneOptimal');
    var zHypo = document.getElementById('zoneHypo');
    if (zHyper) zHyper.className = 'wot-zone' + (currentResult.zone === 'hyper' || currentResult.zone === 'mixed' ? ' active-hyper' : '');
    if (zOpt) zOpt.className = 'wot-zone' + (currentResult.zone === 'optimal' ? ' active-optimal' : '');
    if (zHypo) zHypo.className = 'wot-zone' + (currentResult.zone === 'hypo' || currentResult.zone === 'mixed' ? ' active-hypo' : '');

    var hScore = document.getElementById('hyperScore');
    var hFill = document.getElementById('hyperFill');
    var lScore = document.getElementById('hypoScore');
    var lFill = document.getElementById('hypoFill');
    if (hScore) hScore.textContent = currentResult.hyperPct + '%';
    if (hFill) hFill.style.width = currentResult.hyperPct + '%';
    if (lScore) lScore.textContent = currentResult.hypoPct + '%';
    if (lFill) lFill.style.width = currentResult.hypoPct + '%';

    var list = document.getElementById('protocolList');
    if (list) {
      list.textContent = '';
      var steps = pickLang(prof.steps);
      for (var i = 0; i < steps.length; i++) {
        var li = document.createElement('li');
        li.textContent = steps[i];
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
    renderQuestions();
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

    var analyzeBtn = document.getElementById('analyzeBtn');
    if (analyzeBtn) analyzeBtn.addEventListener('click', analyze);

    var resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        stopTimer();
        answers = {};
        currentResult = null;
        renderQuestions();
        var card = document.getElementById('resultCard');
        if (card) card.hidden = true;
      });
    }

    var startBtn = document.getElementById('startTimerBtn');
    if (startBtn) startBtn.addEventListener('click', startTimer);

    var stopBtn = document.getElementById('stopTimerBtn');
    if (stopBtn) stopBtn.addEventListener('click', stopTimer);

    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!currentResult) return;
        var prof = PROFILES[currentResult.zone];
        var steps = pickLang(prof.steps);
        var txt = pickLang(prof.title) + '\n\n' + steps.map(function (s, idx) { return (idx + 1) + '. ' + s; }).join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () { toast(t('copied')); }).catch(function () { toast(t('copied')); });
        } else {
          toast(t('copied'));
        }
        if (typeof window.gtag === 'function') {
          try { window.gtag('event', 'wot_copy', { event_category: 'wellness_tool' }); } catch (e) {}
        }
      });
    }

    var shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var shareUrl = 'https://dopabrain.com/portal/tools/window-of-tolerance-check.html?lang=' + currentLang;
        if (navigator.share) {
          navigator.share({ title: document.title, url: shareUrl }).catch(function () {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(function () { toast(t('shared')); }).catch(function () { toast(t('shared')); });
        } else {
          toast(t('shared'));
        }
        if (typeof window.gtag === 'function') {
          try { window.gtag('event', 'wot_share', { event_category: 'wellness_tool' }); } catch (e) {}
        }
      });
    }

    var storyBtn = document.getElementById('storyBtn');
    if (storyBtn) {
      storyBtn.addEventListener('click', function () {
        if (!currentResult || !window.DopaBrainStoryCard) return;
        var prof = PROFILES[currentResult.zone];
        var badgeMap = {
          hyper: t('zoneBadgeHyper'),
          optimal: t('zoneBadgeOptimal'),
          hypo: t('zoneBadgeHypo'),
          mixed: t('zoneBadgeMixed')
        };
        var accentMap = {
          hyper: '#f97316',
          optimal: '#10b981',
          hypo: '#6366f1',
          mixed: '#ec4899'
        };
        var steps = pickLang(prof.steps);
        var ok = window.DopaBrainStoryCard.downloadStoryCard({
          slug: 'window-of-tolerance-check',
          badge: badgeMap[currentResult.zone] || 'WINDOW OF TOLERANCE',
          emoji: '🌊',
          toolName: t('heroTitle'),
          headline: pickLang(prof.title),
          subtitle: pickLang(prof.desc),
          accent: accentMap[currentResult.zone] || '#14b8a6',
          accent2: '#38bdf8',
          metrics: [
            { label: t('meterHyper'), pct: currentResult.hyperPct, color: '#f97316' },
            { label: t('meterHypo'), pct: currentResult.hypoPct, color: '#818cf8' }
          ],
          takeawayLabel: t('protocolTitle'),
          takeaway: steps[0] || '',
          footerUrl: 'dopabrain.com/portal/tools/window-of-tolerance-check.html'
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
