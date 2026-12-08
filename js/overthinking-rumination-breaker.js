/* Overthinking & Rumination Loop Breaker (90s Cognitive Shuffle)
 * 100% browser-local, XSS-safe (textContent only), zero external logging, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
  "en": {
    "title": "Overthinking & Rumination Loop Breaker (90s Cognitive Shuffle) | DopaBrain",
    "metaDesc": "Free 12-language Overthinking & Rumination Loop Breaker. Sort your worry, park intrusive thoughts privately, and interrupt late-night spirals with a 90s Cognitive Shuffle timer.",
    "skip": "Skip to Overthinking Breaker",
    "back": "← Tools Catalog",
    "langLabel": "Language:",
    "kicker": "CBT COGNITIVE RESET LAB",
    "heroTitle": "Overthinking & Rumination Loop Breaker",
    "heroLead": "Your brain replays loops when it mistakes rumination for safety. Classify what kind of loop you are stuck in, sort what is in your control, and interrupt the mental noise with a 90-second Cognitive Shuffle timer.",
    "chip1": "Action vs. Park Filter",
    "chip2": "90s Cognitive Shuffle",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SORT YOUR MENTAL LOOP",
    "step1Title": "Which thought spiral has your attention right now?",
    "step1Sub": "Pick the closest loop and whether you can change anything about it in the next 24 hours.",
    "controlLabel": "Can you take one concrete action on this within the next 24 hours?",
    "inputLabel": "Optional: Type 1 sentence to park it outside your head (never leaves your browser):",
    "breakBtn": "Break the Loop & Get Next Step",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR COGNITIVE DEFUSION PLAN",
    "parkedTitle": "Parked Thought (Safe Outside Working Memory)",
    "stepsTitle": "3 Evidence-Based Loop-Breaking Moves",
    "startShuffle": "Start 90s Shuffle",
    "stopShuffle": "Pause Shuffle",
    "storyBtn": "Save 1080×1920 Reset Card (PNG)",
    "copyBtn": "Copy Plan",
    "shareBtn": "Share Tool",
    "bridgeSleepTitle": "Sleep Chronotype Calculator",
    "bridgeSleepDesc": "Align your natural melatonin window to stop 3 AM overthinking.",
    "bridgeCbtTitle": "CBT Worry Sorter Test",
    "bridgeCbtDesc": "Discover your cognitive distortion habits in 2 minutes.",
    "bridgeGroundingTitle": "5-4-3-2-1 Grounding Tool",
    "bridgeGroundingDesc": "Anchor out of spiralling thoughts back into immediate senses.",
    "refTitle": "Psychology Research References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive tool supports everyday cognitive rest using CBT and Cognitive Shuffle concepts. It is not medical or psychiatric treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Still awake replaying tomorrow or yesterday?",
    "stickySub": "Pair the 90s Cognitive Shuffle with our Sleep Chronotype Calculator",
    "stickyBtn": "Sleep Timing →",
    "copied": "Loop-breaking plan copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 Reset Card saved!",
    "ctrlYes": "Yes — 1 tiny step exists in 24h",
    "ctrlNo": "No — cannot change / past event / bedtime",
    "shuffleCue": "Picture each simple neutral object vividly for 10 seconds without analyzing it.",
    "shuffleDone": "90-second Cognitive Shuffle complete! Notice how quieter the loop feels right now.",
    "vizPrefix": "Visualize: "
  },
  "ko": {
    "title": "과잉사고·반추 루프 차단기 & 90초 인지 셔플 타이머 | DopaBrain",
    "metaDesc": "지금 머릿속을 맴도는 후회·걱정·새벽 불면 사고를 통제 가능성으로 분류하고 90초 인지 셔플(Cognitive Shuffle)로 뇌의 과열 루프를 즉시 끊어보세요.",
    "skip": "과잉사고 차단기로 이동",
    "back": "← 도구 목록",
    "langLabel": "언어:",
    "kicker": "CBT 인지 전환 및 반추 차단",
    "heroTitle": "과잉사고·반추 루프 차단기",
    "heroLead": "뇌는 끝없는 생각 재생을 안전 대비로 착각합니다. 지금 빠진 생각 루프의 종류와 24시간 내 통제 여부를 분류하고, 90초 인지 셔플 타이머로 머릿속 소음을 부드럽게 꺼보세요.",
    "chip1": "통제 가능/불가능 분류",
    "chip2": "90초 인지 셔플",
    "chip3": "100% 브라우저 로컬",
    "step1Badge": "1단계 • 현재 맴도는 생각 루프 분류",
    "step1Title": "지금 머릿속을 가장 많이 차지한 생각 소용돌이는 무엇인가요?",
    "step1Sub": "가장 가까운 루프를 고르고 향후 24시간 내 행동 가능 여부를 선택하세요.",
    "controlLabel": "앞으로 24시간 안에 내가 직접 바꿀 수 있는 작은 행동이 있나요?",
    "inputLabel": "선택: 머릿속 생각을 바깥에 잠깐 내려놓기 (기기 외부 전송 없음):",
    "breakBtn": "반추 루프 끊기 & 전환 플랜 생성",
    "resetBtn": "초기화",
    "resultBadge": "2단계 • 나의 인지 탈융합 & 루프 차단 플랜",
    "parkedTitle": "잠시 내려놓은 생각 (작업기억에서 분리됨)",
    "stepsTitle": "뇌의 반추 회로를 끄는 3단계 전환 행동",
    "startShuffle": "90초 인지 셔플 시작",
    "stopShuffle": "일시 정지",
    "storyBtn": "1080×1920 리셋 카드 저장 (PNG)",
    "copyBtn": "플랜 복사",
    "shareBtn": "도구 공유",
    "bridgeSleepTitle": "수면 크로노타입 계산기",
    "bridgeSleepDesc": "새벽 3시 불면과 각성을 줄이는 나만의 멜라토닌 시간대를 찾으세요.",
    "bridgeCbtTitle": "CBT 걱정 유형·인지왜곡 테스트",
    "bridgeCbtDesc": "내가 자주 빠지는 생각 함정 패턴을 2분 안에 진단합니다.",
    "bridgeGroundingTitle": "5-4-3-2-1 감각 그라운딩",
    "bridgeGroundingDesc": "소용돌이치는 생각에서 벗어나 오감으로 지금 여기로 돌아옵니다.",
    "refTitle": "심리학 연구 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 도구는 인지행동치료(CBT)와 인지 셔플 기법을 바탕으로 일상의 과잉사고 휴식을 돕는 교육용 툴이며 의학적 치료를 대체하지 않습니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "stickyTitle": "어제의 후회나 내일 걱정에 잠이 안 오시나요?",
    "stickySub": "90초 인지 셔플 후 나의 자연 수면 리듬도 확인해 보세요",
    "stickyBtn": "수면 리듬 →",
    "copied": "루프 차단 플랜이 복사되었습니다!",
    "shared": "도구 링크가 복사되었습니다!",
    "savedCard": "1080×1920 리셋 카드를 저장했습니다!",
    "ctrlYes": "예 — 24시간 내 해볼 작은 행동이 있음",
    "ctrlNo": "아니오 — 바꿀 수 없음 / 과거 일 / 취침 시간",
    "shuffleCue": "분석하지 말고 아래 중립 단어를 10초마다 머릿속으로 생생하게 그림처럼 떠올려 보세요.",
    "shuffleDone": "90초 인지 셔플 완료! 방금 전보다 머릿속 잡음이 한결 잔잔해진 것을 느껴보세요.",
    "vizPrefix": "상상하기: "
  },
  "zh": {
    "title": "过度思考与反刍循环中断器（90秒认知洗牌）| DopaBrain",
    "metaDesc": "免费12语言过度思考与反刍中断器。按可控性梳理焦虑念头，在本地安全暂存杂念，并用90秒认知洗牌计时器打断深夜脑内循环。",
    "skip": "跳至过度思考中断器",
    "back": "← 工具目录",
    "langLabel": "语言：",
    "kicker": "CBT 认知重启实验室",
    "heroTitle": "过度思考与反刍中断器",
    "heroLead": "大脑常把反复咀嚼当成寻找安全感。识别你此刻陷入的反刍类型、区分24小时内是否可控，并用90秒认知洗牌计时器温柔关掉脑内噪音。",
    "chip1": "行动与暂存分流",
    "chip2": "90秒认知洗牌",
    "chip3": "100% 本地隐私",
    "step1Badge": "第 1 步 • 梳理脑中的思绪循环",
    "step1Title": "现在哪一种思维漩涡占据了你的注意力？",
    "step1Sub": "选择最贴近当下的一种循环，并判断未来24小时内是否可采取实际行动。",
    "controlLabel": "未来 24 小时内，你能否对此采取一个具体的小行动？",
    "inputLabel": "选填：写下一句话把念头“停放”在脑外（绝不离开本地浏览器）：",
    "breakBtn": "打断循环并获取下一步",
    "resetBtn": "重置",
    "resultBadge": "第 2 步 • 你的认知解离与重启方案",
    "parkedTitle": "已停放的念头（已移出工作记忆）",
    "stepsTitle": "3 个循证止思微步骤",
    "startShuffle": "开始 90 秒认知洗牌",
    "stopShuffle": "暂停洗牌",
    "storyBtn": "保存 1080×1920 重启卡片 (PNG)",
    "copyBtn": "复制方案",
    "shareBtn": "分享工具",
    "bridgeSleepTitle": "睡眠时型计算器",
    "bridgeSleepDesc": "对齐自然褪黑素节律，减少凌晨三点脑内清醒反刍。",
    "bridgeCbtTitle": "CBT 担忧分类测试",
    "bridgeCbtDesc": "2分钟看清你最常掉入的认知扭曲习惯。",
    "bridgeGroundingTitle": "5-4-3-2-1 感官着陆",
    "bridgeGroundingDesc": "从思绪漩涡中抽身，用五感回到此时此地。",
    "refTitle": "心理学研究参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本交互工具结合 CBT 与认知洗牌原理提供日常认知减压练习，不能替代医学或精神科诊疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "stickyTitle": "还在深夜回放昨天或预演明天吗？",
    "stickySub": "完成90秒认知洗牌后，顺便校准你的自然睡眠时型",
    "stickyBtn": "睡眠节律 →",
    "copied": "已复制反刍中断方案！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 重启卡片！",
    "ctrlYes": "可以 — 24小时内有1个微小可行步骤",
    "ctrlNo": "不行 — 眼下无法改变 / 过去的事 / 该睡觉了",
    "shuffleCue": "不要分析思考，只需每隔10秒在脑海里生动想象下方一个中性小画面。",
    "shuffleDone": "90秒认知洗牌完成！留意此刻脑内循环是否明显安静下来。",
    "vizPrefix": "想象画面："
  },
  "ja": {
    "title": "考えすぎ・反芻ループ遮断＆90秒認知シャッフル | DopaBrain",
    "metaDesc": "無料12言語の考えすぎ・反芻思考ループ遮断ツール。心配事をコントロール可能性で仕分けし、90秒の認知シャッフルタイマーで夜の思考ループを穏やかに止めます。",
    "skip": "反芻ループ遮断ツールへ",
    "back": "← ツール一覧",
    "langLabel": "言語:",
    "kicker": "CBT 認知リセットラボ",
    "heroTitle": "考えすぎ・反芻ループ遮断器",
    "heroLead": "脳は「繰り返し考えること」を安全対策と錯覚します。今の思考ループと24時間以内に変えられるかどうかを整理し、90秒の認知シャッフルで頭のノイズを静めましょう。",
    "chip1": "行動と保留の仕分け",
    "chip2": "90秒認知シャッフル",
    "chip3": "100% ローカル保護",
    "step1Badge": "ステップ 1 • 頭のループを整理する",
    "step1Title": "今、あなたの注意をいちばん奪っている思考ループはどれですか？",
    "step1Sub": "近いループと、これから24時間以内に具体的な一歩を踏み出せるかを選んでください。",
    "controlLabel": "これから24時間以内に、この件で小さな具体的行動をとれますか？",
    "inputLabel": "任意：頭の外に仮置きする1文メモ（ブラウザ外へ送信されません）：",
    "breakBtn": "ループを断ち次の一歩を表示",
    "resetBtn": "リセット",
    "resultBadge": "ステップ 2 • あなたの認知的ディフュージョン計画",
    "parkedTitle": "仮置きした思考（ワーキングメモリから分離済み）",
    "stepsTitle": "エビデンスに基づく 3 つのループ遮断アクション",
    "startShuffle": "90秒シャッフル開始",
    "stopShuffle": "一時停止",
    "storyBtn": "1080×1920 リセットカード保存 (PNG)",
    "copyBtn": "プランをコピー",
    "shareBtn": "ツールを共有",
    "bridgeSleepTitle": "睡眠クロノタイプ計算機",
    "bridgeSleepDesc": "深夜3時の覚醒ループを減らす自然なメラトニン帯を見つけます。",
    "bridgeCbtTitle": "CBT 心配・認知の癖テスト",
    "bridgeCbtDesc": "2分で陥りやすい思考の歪みパターンを確認できます。",
    "bridgeGroundingTitle": "5-4-3-2-1 グラウンディング",
    "bridgeGroundingDesc": "渦巻く思考から五感を使って「今ここ」へ戻ります。",
    "refTitle": "心理学研究リファレンス",
    "discTitle": "編集・自己省察に関する免責事項：",
    "discText": "本ツールはCBTおよび認知シャッフル法を参考にした日常のセルフケア支援であり、医療・精神科治療に代わるものではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "stickyTitle": "昨日や明日のことで目が冴えていませんか？",
    "stickySub": "90秒認知シャッフルとあわせて睡眠リズムも確認できます",
    "stickyBtn": "睡眠タイミング →",
    "copied": "ループ遮断プランをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 リセットカードを保存しました！",
    "ctrlYes": "はい — 24時間以内に小さな行動が1つある",
    "ctrlNo": "いいえ — 今変えられない / 過去の出来事 / 就寝中",
    "shuffleCue": "理屈で考えず、10秒ごとに表示される無害なイメージを頭の中で鮮やかに思い描いてください。",
    "shuffleDone": "90秒の認知シャッフル完了！先ほどより思考のノイズが静まっている感覚を確かめましょう。",
    "vizPrefix": "思い描く："
  },
  "de": {
    "title": "Grübel- & Overthinking-Stopper (90s Cognitive Shuffle) | DopaBrain",
    "metaDesc": "Kostenloser 12-sprachiger Grübel- & Overthinking-Stopper. Sortiere Sorgen nach Kontrollierbarkeit, parke Gedanken privat und unterbrich Endlosschleifen mit dem 90s Cognitive Shuffle Timer.",
    "skip": "Zum Overthinking-Stopper",
    "back": "← Tool-Katalog",
    "langLabel": "Sprache:",
    "kicker": "CBT-KOGNITIONS-RESET-LABOR",
    "heroTitle": "Overthinking- & Grübelschleifen-Stopper",
    "heroLead": "Dein Gehirn verwechselt Endlosschleifen oft mit Sicherheit. Ordne ein, welche Schleife läuft, prüfe was in 24 Stunden beeinflussbar ist, und beruhige den Geist mit dem 90-Sekunden-Cognitive-Shuffle.",
    "chip1": "Handeln vs. Parken",
    "chip2": "90s Cognitive Shuffle",
    "chip3": "100 % lokal & privat",
    "step1Badge": "SCHRITT 1 • GEDANKENSCHLEIFE SORTIEREN",
    "step1Title": "Welche Gedankenspirale bindet gerade deine Aufmerksamkeit?",
    "step1Sub": "Wähle die passende Schleife und ob du in den nächsten 24 Stunden konkret etwas ändern kannst.",
    "controlLabel": "Kannst du dazu in den nächsten 24 Stunden einen konkreten kleinen Schritt tun?",
    "inputLabel": "Optional: 1 Satz notieren, um ihn außerhalb des Kopfes zu parken (bleibt lokal):",
    "breakBtn": "Schleife stoppen & nächsten Schritt sehen",
    "resetBtn": "Zurücksetzen",
    "resultBadge": "SCHRITT 2 • DEIN KOGNITIVER DEFUSIONS-PLAN",
    "parkedTitle": "Geparkter Gedanke (außerhalb des Arbeitsgedächtnisses)",
    "stepsTitle": "3 evidenzbasierte Schritte aus der Grübelschleife",
    "startShuffle": "90s Shuffle starten",
    "stopShuffle": "Shuffle pausieren",
    "storyBtn": "1080×1920 Reset-Karte speichern (PNG)",
    "copyBtn": "Plan kopieren",
    "shareBtn": "Tool teilen",
    "bridgeSleepTitle": "Schlaf-Chronotyp-Rechner",
    "bridgeSleepDesc": "Richte dein Melatonin-Fenster neu aus und reduziere 3-Uhr-Grübeln.",
    "bridgeCbtTitle": "CBT-Sorgen-Sorter-Test",
    "bridgeCbtDesc": "Erkenne deine typischen kognitiven Verzerrungen in 2 Minuten.",
    "bridgeGroundingTitle": "5-4-3-2-1 Grounding-Tool",
    "bridgeGroundingDesc": "Ankere dich aus Gedankenkreisen zurück in unmittelbare Sinneseindrücke.",
    "refTitle": "Psychologische Forschungsreferenzen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool unterstützt gedankliche Erholung mit CBT- und Cognitive-Shuffle-Prinzipien und ersetzt keine medizinische Behandlung.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "stickyTitle": "Noch wach wegen gestern oder morgen?",
    "stickySub": "Kombiniere den 90s Shuffle mit dem Schlaf-Chronotyp-Rechner",
    "stickyBtn": "Schlaf-Timing →",
    "copied": "Grübel-Stopp-Plan kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 Reset-Karte gespeichert!",
    "ctrlYes": "Ja — in 24h gibt es 1 kleinen Schritt",
    "ctrlNo": "Nein — nicht änderbar / Vergangenheit / Schlafenszeit",
    "shuffleCue": "Stell dir jedes neutrale Wort 10 Sekunden lang bildhaft vor, ohne es zu analysieren.",
    "shuffleDone": "90-Sekunden Cognitive Shuffle geschafft! Spüre, wie viel ruhiger der Gedankenstrom jetzt wirkt.",
    "vizPrefix": "Vorstellen: "
  },
  "fr": {
    "title": "Stoppeur de Rumination & Boucles Mentales (Shuffle 90s) | DopaBrain",
    "metaDesc": "Outil gratuit en 12 langues pour couper les ruminations. Triez vos soucis par niveau de contrôle et apaisez l’emballement nocturne avec un minuteur Cognitive Shuffle de 90 secondes.",
    "skip": "Aller au stoppeur de rumination",
    "back": "← Catalogue des outils",
    "langLabel": "Langue :",
    "kicker": "LABO RESET COGNITIF TCC",
    "heroTitle": "Stoppeur de Rumination & Surcharge Mentale",
    "heroLead": "Le cerveau confond souvent la rumination avec une protection. Classez la boucle active, vérifiez si une action existe sous 24 heures, et coupez le bruit mental avec un Cognitive Shuffle de 90 secondes.",
    "chip1": "Action vs mise en pause",
    "chip2": "Cognitive Shuffle 90s",
    "chip3": "100 % privé (local)",
    "step1Badge": "ÉTAPE 1 • TRIER VOTRE BOUCLE MENTALE",
    "step1Title": "Quelle spirale de pensées capte votre attention en ce moment ?",
    "step1Sub": "Choisissez la boucle la plus proche et si vous pouvez agir concrètement dans les prochaines 24 heures.",
    "controlLabel": "Pouvez-vous poser une action concrète minuscule dans les 24 prochaines heures ?",
    "inputLabel": "Optionnel : notez 1 phrase pour la déposer hors de votre tête (reste locale) :",
    "breakBtn": "Couper la boucle & voir le plan",
    "resetBtn": "Réinitialiser",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE DÉFUSION COGNITIVE",
    "parkedTitle": "Pensée garée (hors de la mémoire de travail)",
    "stepsTitle": "3 gestes validés pour sortir de la boucle",
    "startShuffle": "Lancer Shuffle 90s",
    "stopShuffle": "Mettre en pause",
    "storyBtn": "Enregistrer carte 1080×1920 (PNG)",
    "copyBtn": "Copier le plan",
    "shareBtn": "Partager l’outil",
    "bridgeSleepTitle": "Calculateur Chronotype Sommeil",
    "bridgeSleepDesc": "Alignez votre fenêtre naturelle de mélatonine contre les réveils à 3h.",
    "bridgeCbtTitle": "Test Trieur de Soucis TCC",
    "bridgeCbtDesc": "Repérez vos biais cognitifs automatiques en 2 minutes.",
    "bridgeGroundingTitle": "Ancrage 5-4-3-2-1",
    "bridgeGroundingDesc": "Revenez des pensées en boucle vers vos sensations immédiates.",
    "refTitle": "Références de recherche psychologique",
    "discTitle": "Avertissement éditorial d’autoréflexion :",
    "discText": "Cet outil interactif soutient le repos mental via la TCC et le Cognitive Shuffle ; il ne remplace pas un suivi médical ou psychiatrique.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "stickyTitle": "Encore éveillé(e) à rejouer hier ou demain ?",
    "stickySub": "Associez le Shuffle 90s à votre Calculateur de Chronotype",
    "stickyBtn": "Rythme veille-sommeil →",
    "copied": "Plan anti-rumination copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte Reset 1080×1920 enregistrée !",
    "ctrlYes": "Oui — 1 micro-action possible sous 24h",
    "ctrlNo": "Non — hors contrôle / passé / heure du coucher",
    "shuffleCue": "Visualisez chaque objet neutre pendant 10 secondes sans l’analyser.",
    "shuffleDone": "Cognitive Shuffle de 90 secondes terminé ! Sentez à quel point la boucle s’est apaisée.",
    "vizPrefix": "Visualisez : "
  },
  "es": {
    "title": "Rompedor de Rumiación y Pensamiento Excesivo (90s) | DopaBrain",
    "metaDesc": "Herramienta gratuita en 12 idiomas para frenar la rumiación y el pensamiento excesivo. Ordena tus preocupaciones en privado y corta el bucle nocturno con 90s de Cognitive Shuffle.",
    "skip": "Ir al rompedor de rumiación",
    "back": "← Catálogo de herramientas",
    "langLabel": "Idioma:",
    "kicker": "LABORATORIO DE RESET COGNITIVO TCC",
    "heroTitle": "Rompedor de Bucle de Rumiación",
    "heroLead": "Tu cerebro repite bucles cuando confunde rumiar con estar a salvo. Clasifica tu espiral, distingue lo controlable y corta el ruido mental con 90 segundos de Cognitive Shuffle.",
    "chip1": "Filtro Acción vs. Estacionar",
    "chip2": "Cognitive Shuffle 90s",
    "chip3": "100% privado (local)",
    "step1Badge": "PASO 1 • ORDENA TU BUCLE MENTAL",
    "step1Title": "¿Qué espiral de pensamientos acapara tu mente ahora?",
    "step1Sub": "Elige el bucle más cercano y si puedes cambiar algo en las próximas 24 horas.",
    "controlLabel": "¿Puedes dar un paso concreto sobre esto en las próximas 24 horas?",
    "inputLabel": "Opcional: escribe 1 frase para aparcarla fuera de tu cabeza (nunca sale del navegador):",
    "breakBtn": "Romper el bucle y ver pasos",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASO 2 • TU PLAN DE DEFUSIÓN COGNITIVA",
    "parkedTitle": "Pensamiento aparcado (fuera de la memoria activa)",
    "stepsTitle": "3 pasos basados en evidencia para cortar el bucle",
    "startShuffle": "Iniciar Shuffle 90s",
    "stopShuffle": "Pausar Shuffle",
    "storyBtn": "Guardar Tarjeta 1080×1920 (PNG)",
    "copyBtn": "Copiar Plan",
    "shareBtn": "Compartir",
    "bridgeSleepTitle": "Calculadora de Cronotipo",
    "bridgeSleepDesc": "Alinea tu ventana de melatonina para frenar la rumiación de madrugada.",
    "bridgeCbtTitle": "Test de Distorsiones TCC",
    "bridgeCbtDesc": "Descubre tus hábitos cognitivos de preocupación en 2 minutos.",
    "bridgeGroundingTitle": "Grounding 5-4-3-2-1",
    "bridgeGroundingDesc": "Sal de la espiral mental volviendo a tus sentidos inmediatos.",
    "refTitle": "Referencias científicas de psicología",
    "discTitle": "Aviso de autorreflexión editorial:",
    "discText": "Esta herramienta fomenta el descanso cognitivo diario mediante TCC y Cognitive Shuffle. No sustituye atención médica ni psicológica.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "stickyTitle": "¿Sigues despierto/a repasando el ayer o el mañana?",
    "stickySub": "Combina el Shuffle de 90s con la Calculadora de Cronotipo del Sueño",
    "stickyBtn": "Horario de sueño →",
    "copied": "¡Plan anti-rumiación copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta 1080×1920 guardada!",
    "ctrlYes": "Sí — hay 1 micro-paso posible en 24h",
    "ctrlNo": "No — no se puede cambiar / evento pasado / hora de dormir",
    "shuffleCue": "Imagina cada objeto neutro con nitidez durante 10 segundos sin analizarlo.",
    "shuffleDone": "¡Cognitive Shuffle de 90 segundos completado! Nota cuánto más silencioso se siente el bucle.",
    "vizPrefix": "Visualiza: "
  },
  "pt": {
    "title": "Quebrador de Ruminação e Pensamento Excessivo (90s) | DopaBrain",
    "metaDesc": "Ferramenta gratuita em 12 idiomas para quebrar loops de ruminação e preocupação noturna no navegador com filtro de controle e Cognitive Shuffle de 90s.",
    "skip": "Ir para o quebrador de ruminação",
    "back": "← Catálogo de Ferramentas",
    "langLabel": "Idioma:",
    "kicker": "LABORATÓRIO DE RESET COGNITIVO TCC",
    "heroTitle": "Quebrador de Loop Mental",
    "heroLead": "Seu cérebro repete loops quando confunde ruminação com segurança. Classifique sua espiral, separe o que está sob seu controle e corte o ruído mental com 90s de Cognitive Shuffle.",
    "chip1": "Filtro Ação vs. Estacionar",
    "chip2": "Cognitive Shuffle 90s",
    "chip3": "100% privado (local)",
    "step1Badge": "PASSO 1 • ORGANIZE SEU LOOP MENTAL",
    "step1Title": "Qual espiral de pensamentos está prendendo sua atenção agora?",
    "step1Sub": "Escolha o loop mais próximo e se há algo mudável nas próximas 24 horas.",
    "controlLabel": "Você consegue dar 1 passo concreto sobre isso nas próximas 24 horas?",
    "inputLabel": "Opcional: escreva 1 frase para estacionar fora da mente (nunca sai do navegador):",
    "breakBtn": "Quebrar loop e ver passos",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASSO 2 • SEU PLANO DE DEFUSÃO COGNITIVA",
    "parkedTitle": "Pensamento estacionado (fora da memória de trabalho)",
    "stepsTitle": "3 movimentos baseados em evidência para quebrar o loop",
    "startShuffle": "Iniciar Shuffle 90s",
    "stopShuffle": "Pausar Shuffle",
    "storyBtn": "Salvar Card 1080×1920 (PNG)",
    "copyBtn": "Copiar Plano",
    "shareBtn": "Compartilhar",
    "bridgeSleepTitle": "Calculadora de Cronotipo",
    "bridgeSleepDesc": "Alinhe sua janela natural de melatonina e pare a ruminação da madrugada.",
    "bridgeCbtTitle": "Teste de Distorções TCC",
    "bridgeCbtDesc": "Descubra seus hábitos de preocupação cognitiva em 2 minutos.",
    "bridgeGroundingTitle": "Grounding 5-4-3-2-1",
    "bridgeGroundingDesc": "Saia dos pensamentos acelerados voltando aos sentidos imediatos.",
    "refTitle": "Referências em Psicologia",
    "discTitle": "Aviso de autorreflexão editorial:",
    "discText": "Esta ferramenta apoia o descanso cognitivo cotidiano com princípios de TCC e Cognitive Shuffle. Não substitui cuidado médico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "stickyTitle": "Ainda acordado/a repassando ontem ou amanhã?",
    "stickySub": "Combine o Shuffle de 90s com a Calculadora de Cronotipo do Sono",
    "stickyBtn": "Ciclo do sono →",
    "copied": "Plano anti-ruminação copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card 1080×1920 salvo!",
    "ctrlYes": "Sim — existe 1 micro-passo em 24h",
    "ctrlNo": "Não — não dá para mudar / evento passado / hora de dormir",
    "shuffleCue": "Imagine cada objeto neutro com nitidez por 10 segundos, sem analisá-lo.",
    "shuffleDone": "Cognitive Shuffle de 90 segundos concluído! Note como a mente está mais silenciosa.",
    "vizPrefix": "Visualize: "
  },
  "ru": {
    "title": "Стоппер руминации и когнитивный шаффл 90с | DopaBrain",
    "heroTitle": "Стоппер навязчивых мыслей",
    "breakBtn": "Прервать цикл и получить план",
    "back": "← Каталог",
    "stickyBtn": "Ритм сна →"
  },
  "hi": {
    "title": "ओवरथिंकिंग और रुमिनेशन ब्रेकर (90s शफल) | DopaBrain",
    "heroTitle": "ओवरथिंकिंग लूप ब्रेकर",
    "breakBtn": "लूप तोड़ें और अगला कदम देखें",
    "back": "← कैटलॉग",
    "stickyBtn": "नींद का समय →"
  },
  "id": {
    "title": "Pemutus Overthinking & Cognitive Shuffle 90 Detik | DopaBrain",
    "heroTitle": "Pemutus Loop Overthinking",
    "breakBtn": "Hentikan Loop & Lihat Langkah",
    "back": "← Katalog Alat",
    "stickyBtn": "Jadwal Tidur →"
  },
  "tr": {
    "title": "Aşırı Düşünme Kırıcı ve 90sn Bilişsel Karıştırma | DopaBrain",
    "heroTitle": "Aşırı Düşünme Döngüsü Kırıcı",
    "breakBtn": "Döngüyü Kır ve Adımı Gör",
    "back": "← Katalog",
    "stickyBtn": "Uyku Ritmi →"
  }
};

  var LOOPS = [
  {
    "id": "past_replay",
    "emoji": "⏪",
    "en": {
      "name": "Past Regret Replay",
      "sub": "\"Why did I say that? I should have done it differently.\""
    },
    "ko": {
      "name": "과거 실수 무한 재생",
      "sub": "\"그때 왜 그렇게 말했을까? 다르게 했어야 했는데.\""
    },
    "zh": {
      "name": "过去懊悔反复回放",
      "sub": "“当时我怎么会这么说？要是我换种做法就好了。”"
    },
    "ja": {
      "name": "過去の後悔リプレイ",
      "sub": "「なんであんな言い方をしたんだろう。違うやり方があったのに。」"
    },
    "de": {
      "name": "Reue-Endlosschleife",
      "sub": "„Warum habe ich das gesagt? Ich hätte es anders machen sollen.“"
    },
    "fr": {
      "name": "Rediffusion de regrets passés",
      "sub": "« Pourquoi ai-je dit ça ? J’aurais dû agir autrement. »"
    },
    "es": {
      "name": "Repetición de arrepentimiento pasado",
      "sub": "«¿Por qué dije eso? Debí hacerlo de otra manera.»"
    },
    "pt": {
      "name": "Replay de arrependimento passado",
      "sub": "“Por que eu disse aquilo? Devia ter agido diferente.”"
    }
  },
  {
    "id": "future_whatif",
    "emoji": "🌀",
    "en": {
      "name": "Future What-If Spiral",
      "sub": "\"What if everything goes wrong next week?\""
    },
    "ko": {
      "name": "미래 최악 시나리오",
      "sub": "\"다음 주에 일이 다 틀어지면 어떡하지?\""
    },
    "zh": {
      "name": "未来“万一”灾难螺旋",
      "sub": "“万一下周所有事情都搞砸了怎么办？”"
    },
    "ja": {
      "name": "未来の最悪シナリオ思考",
      "sub": "「来週すべてがうまくいかなくなったらどうしよう？」"
    },
    "de": {
      "name": "Was-wäre-wenn-Zukunftsspirale",
      "sub": "„Was ist, wenn nächste Woche alles schiefgeht?“"
    },
    "fr": {
      "name": "Spirale du « Et si » futur",
      "sub": "« Et si tout tournait mal la semaine prochaine ? »"
    },
    "es": {
      "name": "Espiral de «¿Y si...?» futuro",
      "sub": "«¿Y si la semana que viene todo sale mal?»"
    },
    "pt": {
      "name": "Espiral de “E se...” futuro",
      "sub": "“E se der tudo errado na próxima semana?”"
    }
  },
  {
    "id": "social_postmortem",
    "emoji": "💬",
    "en": {
      "name": "Social Post-Mortem",
      "sub": "\"Did they sound annoyed? Are they mad at me?\""
    },
    "ko": {
      "name": "대화·눈치 복기 루프",
      "sub": "\"방금 표정이 안 좋았던 것 같은데 나한테 화났나?\""
    },
    "zh": {
      "name": "社交对话事后复盘",
      "sub": "“他们刚才听起来是不是很不耐烦？是不是在生我的气？”"
    },
    "ja": {
      "name": "会話のひとり反省会ループ",
      "sub": "「今の反応そっけなかったかも…私に怒ってるのかな？」"
    },
    "de": {
      "name": "Soziale Nachanalyse",
      "sub": "„Klang das genervt? Ist die Person sauer auf mich?“"
    },
    "fr": {
      "name": "Autopsie sociale après échange",
      "sub": "« Avait-il l’air agacé ? Est-ce qu’il m’en veut ? »"
    },
    "es": {
      "name": "Autopsia social tras hablar",
      "sub": "«¿Sonó molesto/a? ¿Estará enfadado/a conmigo?»"
    },
    "pt": {
      "name": "Autópsia social pós-conversa",
      "sub": "“Será que soou irritado(a)? Ficou com raiva de mim?”"
    }
  },
  {
    "id": "decision_loop",
    "emoji": "⚖️",
    "en": {
      "name": "Decision Paralysis",
      "sub": "\"Option A vs B — what if I regret choosing wrong?\""
    },
    "ko": {
      "name": "선택 장애·비교 과부하",
      "sub": "\"A와 B 중 잘못 고르면 어쩌지? 계속 비교만 됨.\""
    },
    "zh": {
      "name": "决策瘫痪与过度比较",
      "sub": "“选 A 还是选 B——万一选错了后悔怎么办？”"
    },
    "ja": {
      "name": "決断麻痺・比較ループ",
      "sub": "「AとBどっちにしよう…間違えたら後悔しそうで動けない。」"
    },
    "de": {
      "name": "Entscheidungsparalyse",
      "sub": "„Option A oder B — was, wenn ich die falsche Wahl bereue?“"
    },
    "fr": {
      "name": "Paralysie décisionnelle",
      "sub": "« Option A ou B — et si je regrettais le mauvais choix ? »"
    },
    "es": {
      "name": "Parálisis por decisión",
      "sub": "«Opción A o B: ¿y si elijo mal y me arrepiento?»"
    },
    "pt": {
      "name": "Paralisia de decisão",
      "sub": "“Opção A ou B — e se eu escolher errado e me arrepender?”"
    }
  },
  {
    "id": "night_3am",
    "emoji": "🌙",
    "en": {
      "name": "3 AM Bedtime Racing Mind",
      "sub": "\"I need to sleep, so my brain won't stop talking.\""
    },
    "ko": {
      "name": "새벽 3시 불면 사고 과열",
      "sub": "\"빨리 자야 하는데 누우니까 생각이 더 또렷해짐.\""
    },
    "zh": {
      "name": "凌晨3点睡前脑内狂飙",
      "sub": "“越想快点睡着，大脑反而越停不下来。”"
    },
    "ja": {
      "name": "深夜3時の思考暴走・不眠",
      "sub": "「早く寝ないといけないのに、横になるほど頭が冴える。」"
    },
    "de": {
      "name": "3-Uhr-Nachts-Gedankenrasen",
      "sub": "„Ich muss schlafen, genau deshalb hört mein Kopf nicht auf zu reden.“"
    },
    "fr": {
      "name": "Esprit qui s’emballe à 3h du matin",
      "sub": "« Je dois dormir, et pourtant mon cerveau refuse de s’arrêter. »"
    },
    "es": {
      "name": "Mente acelerada a las 3 AM",
      "sub": "«Necesito dormir y por eso mi cerebro no calla.»"
    },
    "pt": {
      "name": "Mente acelerada às 3h da manhã",
      "sub": "“Preciso dormir, então meu cérebro não para de falar.”"
    }
  }
];

  var SHUFFLE_WORDS = {
  "en": [
    "Warm Wooden Sailboat",
    "Crisp Green Apple",
    "Quiet Pine Forest Trail",
    "Ceramic Blue Teacup",
    "Soft Cotton Pillow",
    "Red Bicycle by a Bakery",
    "Smooth River Pebble",
    "Golden Autumn Leaf",
    "Lighthouse on Calm Water"
  ],
  "ko": [
    "잔잔한 호수 위의 나무 돛단배",
    "아삭하고 신선한 초록 사과",
    "안개 낀 고요한 소나무 숲길",
    "따뜻한 푸른색 도자기 찻잔",
    "포근하고 부드러운 면 베개",
    "빵집 앞에 세워둔 빨간 자전거",
    "물결에 둥글게 깎인 강가 조약돌",
    "천천히 떨어지는 노란 가을 낙엽",
    "고요한 밤바다 끝의 작은 등대"
  ],
  "zh": [
    "平静湖面的木质帆船",
    "清脆新鲜的青苹果",
    "薄雾缭绕的松林小径",
    "温热的蓝色陶瓷茶杯",
    "松软蓬松的纯棉枕头",
    "面包店门口的红色单车",
    "溪水打磨圆润的鹅卵石",
    "缓缓落下的金色秋叶",
    "静谧夜海尽头的小灯塔"
  ],
  "ja": [
    "穏やかな湖に浮かぶ木製ヨット",
    "シャキッと新鮮な青りんご",
    "霧のかかった静かな松林の小道",
    "温かい青い陶器のティーカップ",
    "ふわふわの綿のまくら",
    "パン屋の前に止めた赤い自転車",
    "川辺の丸くて滑らかな小石",
    "ゆっくり落ちる金色の秋の葉",
    "静かな夜の海辺の小さな灯台"
  ],
  "de": [
    "Warmes Holz-Segelboot",
    "Knackiger grüner Apfel",
    "Stiller Kiefernwald-Pfad",
    "Blaue Keramik-Teetasse",
    "Weiches Baumwollkissen",
    "Rotes Fahrrad vor der Bäckerei",
    "Glatter Flusskiesel",
    "Goldenes Herbstblatt",
    "Leuchtturm am ruhigen Wasser"
  ],
  "fr": [
    "Voilier en bois sur lac calme",
    "Pomme verte croquante",
    "Sentier paisible sous les pins",
    "Tasse en céramique bleue",
    "Oreiller doux en coton",
    "Vélo rouge devant une boulangerie",
    "Galet lisse de rivière",
    "Feuille d’automne dorée",
    "Phare au bord d’une eau calme"
  ],
  "es": [
    "Velero de madera cálida",
    "Manzana verde crujiente",
    "Sendero tranquilo de pinos",
    "Taza de cerámica azul",
    "Almohada suave de algodón",
    "Bicicleta roja junto a una panadería",
    "Guijarro liso de río",
    "Hoja dorada de otoño",
    "Faro sobre agua en calma"
  ],
  "pt": [
    "Veleiro de madeira em lago calmo",
    "Maçã verde crocante",
    "Trilha tranquila de pinheiros",
    "Xícara azul de cerâmica",
    "Travesseiro macio de algodão",
    "Bicicleta vermelha na padaria",
    "Pedrinha lisa de rio",
    "Folha dourada de outono",
    "Farol sobre água tranquila"
  ]
};

  var PROTOCOL_COPY = {
  "yes": {
    "en": {
      "title": "Actionable Worry — Convert Into 1 Bounded Next Step",
      "desc": "Mental rehearsal has reached diminishing returns. Lock in one tiny 5-minute action for the next 24 hours and close the loop.",
      "steps": [
        "Step 1 (Time-Box Action): Schedule exactly ONE 5-minute action tomorrow morning so your brain stops re-pinging you tonight.",
        "Step 2 (Distanced Self-Talk): Refer to yourself in the third person (\"You can handle step one tomorrow\") to lower amygdala arousal.",
        "Step 3 (Shift Gears): Run the 90-second Cognitive Shuffle below to clear working memory."
      ]
    },
    "ko": {
      "title": "통제 가능한 걱정 — 1가지 최소 행동으로 종결",
      "desc": "머릿속 시뮬레이션은 여기까지면 충분합니다. 24시간 안에 할 수 있는 가장 작은 5분 행동 하나를 정하고 나머지는 놓아주세요.",
      "steps": [
        "1단계 (시점 고정): \"내일 오전 10시에 5분만 확인한다\"처럼 실행 시간을 딱 정해 뇌의 반복 경보를 끕니다.",
        "2단계 (제3자 거리두기): 나 자신을 이름으로 부르며(\"지금 [이름]은 충분히 준비했어\") 심리적 거리를 둡니다.",
        "3단계 (인지 셔플 전환): 아래 90초 인지 셔플을 실행해 분석 모드를 부드럽게 종료합니다."
      ]
    },
    "zh": {
      "title": "可控忧虑 — 转化为 1 个有限的微行动",
      "desc": "脑内预演的边际收益已经到头。锁定明天 24 小时内的 1 个 5 分钟小动作，今晚就可以合上这段循环。",
      "steps": [
        "第 1 步（限定时间盒）：为明早安排正好 5 分钟的一个具体动作，让大脑停止今晚反复提醒你。",
        "第 2 步（第三人称抽离）：用名字或“你”跟自己对话（“你明天能先处理第一步”），降低杏仁核警觉。",
        "第 3 步（切换频道）：运行下方的 90 秒认知洗牌，清空工作记忆残留。"
      ]
    },
    "ja": {
      "title": "対処可能な心配 — 1つの小さな次ステップへ変換",
      "desc": "頭の中のシミュレーションはもう十分です。24時間以内にできる5分だけの最小行動を1つ決めてループを閉じましょう。",
      "steps": [
        "ステップ1（時間枠を固定）：「明朝10時に5分だけ確認する」と決め、今夜の脳のアラートを止めます。",
        "ステップ2（三人称の自己対話）：「明日のあなたなら最初の一歩をこなせる」と客観視点で扁桃体を落ち着かせます。",
        "ステップ3（ギア切替）：下の90秒認知シャッフルを回し、ワーキングメモリを空けます。"
      ]
    },
    "de": {
      "title": "Beeinflussbare Sorge — In 1 begrenzten Schritt verwandeln",
      "desc": "Kopf-Simulationen bringen jetzt keinen Zusatznutzen mehr. Lege eine kleine 5-Minuten-Aktion für die nächsten 24 Stunden fest und schließe die Schleife.",
      "steps": [
        "Schritt 1 (Zeitfenster setzen): Plane genau EINE 5-Minuten-Aktion für morgen früh ein, damit dein Gehirn heute Abend aufhört zu pingen.",
        "Schritt 2 (Distanzierte Selbstansprache): Sprich in der zweiten oder dritten Person mit dir („Schritt eins schaffst du morgen“), um die Amygdala zu beruhigen.",
        "Schritt 3 (Gang wechseln): Starte unten den 90s Cognitive Shuffle, um das Arbeitsgedächtnis zu leeren."
      ]
    },
    "fr": {
      "title": "Souci actionnable — Convertir en 1 micro-étape bornée",
      "desc": "La répétition mentale n’apporte plus rien. Verrouillez une seule action de 5 minutes pour les prochaines 24h et refermez la boucle.",
      "steps": [
        "Étape 1 (Cadrer le créneau) : Planifiez exactement UNE action de 5 minutes demain matin pour couper les alertes du cerveau ce soir.",
        "Étape 2 (Autodiscours distancié) : Parlez-vous à la 2e personne (« Tu pourras gérer l’étape 1 demain ») pour calmer l’amygdale.",
        "Étape 3 (Changer de registre) : Lancez le Cognitive Shuffle 90s ci-dessous pour libérer la mémoire de travail."
      ]
    },
    "es": {
      "title": "Preocupación accionable — Convertir en 1 micro-paso",
      "desc": "Ensayar mentalmente ya no aporta nada nuevo. Fija una micro-acción de 5 minutos para las próximas 24 horas y cierra el bucle.",
      "steps": [
        "Paso 1 (Acota el tiempo): Programa exactamente UNA acción de 5 minutos mañana por la mañana para que tu cerebro deje de alertarte esta noche.",
        "Paso 2 (Autodiálogo distanciado): Háblate en segunda o tercera persona («Mañana puedes dar el paso uno») para calmar la amígdala.",
        "Paso 3 (Cambia de canal): Ejecuta el Cognitive Shuffle de 90s abajo para vaciar la memoria de trabajo."
      ]
    },
    "pt": {
      "title": "Preocupação acionável — Converter em 1 micro-passo",
      "desc": "Ensaiar na cabeça já atingiu retorno decrescente. Trave uma ação de 5 minutos nas próximas 24h e feche o ciclo.",
      "steps": [
        "Passo 1 (Limite o tempo): Agende exatamente UMA ação de 5 minutos para amanhã de manhã para o cérebro parar de apitar hoje.",
        "Passo 2 (Autodiálogo distanciado): Fale consigo na 2ª ou 3ª pessoa (“Você resolve o passo um amanhã”) para reduzir o alerta da amígdala.",
        "Passo 3 (Mude a marcha): Execute o Cognitive Shuffle de 90s abaixo para limpar a memória de trabalho."
      ]
    }
  },
  "no": {
    "en": {
      "title": "Uncontrollable Rumination — Park, Defuse & Shuffle",
      "desc": "Replaying something you cannot change right now burns nervous-system fuel without creating safety. Park it for tomorrow's 15-minute Worry Window and step off the loop.",
      "steps": [
        "Step 1 (Cognitive Defusion): Label it explicitly — \"I am having the thought that…\" rather than treating the replay as an emergency.",
        "Step 2 (Scheduled Worry Window): Postpone analysis to a bounded 15-minute slot tomorrow at 5:00 PM so tonight stays protected.",
        "Step 3 (90s Cognitive Shuffle): Run the neutral visual shuffle below to signal safety and interrupt analytical overdrive."
      ]
    },
    "ko": {
      "title": "비통제 반추 루프 — 주차 후 감각 전환",
      "desc": "지금 당장 바꿀 수 없거나 밤늦은 시간의 고민은 해결책이 아니라 에너지 소모입니다. 내일 낮 \"15분 걱정 시간\"으로 미루고 지금 이 순간을 되찾으세요.",
      "steps": [
        "1단계 (이름 붙이기): \"이건 해결이 아니라 반추 루프다\"라고 소리 내어 명명해 생각과 나를 분리합니다.",
        "2단계 (걱정 시간 예약): \"내일 오후 5시 15분 동안만 고민한다\"고 선언하고 지금은 분석을 중단합니다.",
        "3단계 (90초 인지 셔플): 아래 90초 중립 이미지 셔플로 전전두엽의 과열된 언어 회로를 꺼주세요."
      ]
    },
    "zh": {
      "title": "不可控反刍循环 — 暂存、解离并洗牌切换",
      "desc": "反复琢磨眼下无法改变或深夜无解的问题，只会消耗神经能量。把它放进明天的“15分钟担忧窗口”，先走下循环。",
      "steps": [
        "第 1 步（认知解离）：明确命名它——“我正在冒出一个念头……”，而不是把回放当成紧急警报。",
        "第 2 步（预约担忧时段）：把分析推迟到明天下午5点的15分钟窗口，保护今晚休息时间。",
        "第 3 步（90秒认知洗牌）：启动下方中性画面洗牌，向大脑传递安全信号、中断过度分析。"
      ]
    },
    "ja": {
      "title": "コントロール外の反芻 — 仮置き・ディフュージョン・シャッフル",
      "desc": "今すぐ変えられないことや深夜の悩みは、解決ではなく神経エネルギーの消耗です。明日の「15分心配タイム」へ先送りし、今夜の休息を守りましょう。",
      "steps": [
        "ステップ1（認知的ディフュージョン）：「私は今〜という思考を持っている」と言語化し、事実と緊急警報を切り離します。",
        "ステップ2（心配タイムの予約）：「明日夕方5時に15分だけ考える」と決めて、今夜の分析を終了します。",
        "ステップ3（90秒認知シャッフル）：下のニュートラルな映像シャッフルで言語回路の過熱を鎮めます。"
      ]
    },
    "de": {
      "title": "Unkontrollierbares Grübeln — Parken, Defusion & Shuffle",
      "desc": "Dinge durchzukauen, die du jetzt nicht ändern kannst, verbrennt Nervenkraft ohne echte Sicherheit. Parke sie für morgen im 15-Minuten-Sorgenfenster.",
      "steps": [
        "Schritt 1 (Kognitive Defusion): Benenne es ausdrücklich — „Ich habe gerade den Gedanken, dass …“, statt den Replay als Notfall zu behandeln.",
        "Schritt 2 (Geplantes Sorgenfenster): Verschiebe die Analyse auf morgen 17:00 Uhr für 15 Minuten, damit heute Abend geschützt bleibt.",
        "Schritt 3 (90s Cognitive Shuffle): Starte den neutralen Bild-Shuffle unten, um den analytischen Overdrive zu unterbrechen."
      ]
    },
    "fr": {
      "title": "Rumination hors contrôle — Garer, défusionner & mélanger",
      "desc": "Rejouer ce que vous ne pouvez pas changer ce soir consomme de l’énergie nerveuse sans vous protéger. Remettez-le au créneau souci de 15 minutes demain.",
      "steps": [
        "Étape 1 (Défusion cognitive) : Nommez-le clairement — « J’ai la pensée que… » plutôt que de traiter le replay comme une urgence.",
        "Étape 2 (Fenêtre à soucis) : Reportez l’analyse à demain 17h00 pendant 15 minutes pour préserver votre soirée.",
        "Étape 3 (Cognitive Shuffle 90s) : Lancez le défilement d’images neutres ci-dessous pour couper la surchauffe analytique."
      ]
    },
    "es": {
      "title": "Rumiación fuera de control — Aparcar, defusionar y mezclar",
      "desc": "Dar vueltas a algo que no puedes cambiar ahora quema energía nerviosa sin darte seguridad. Apárcalo para la Ventana de Preocupación de 15 min de mañana.",
      "steps": [
        "Paso 1 (Defusión cognitiva): Etiquétalo — «Estoy teniendo el pensamiento de que…» en vez de tratar la repetición como emergencia.",
        "Paso 2 (Ventana programada): Pospón el análisis a un bloque de 15 minutos mañana a las 17:00 para proteger esta noche.",
        "Paso 3 (Cognitive Shuffle 90s): Usa las imágenes neutras de abajo para señalar seguridad y cortar el exceso analítico."
      ]
    },
    "pt": {
      "title": "Ruminação fora de controle — Estacionar, desfusionar e embaralhar",
      "desc": "Rever algo que você não pode mudar agora consome energia sem gerar segurança. Estacione para a Janela de Preocupação de 15 min amanhã.",
      "steps": [
        "Passo 1 (Desfusão cognitiva): Nomeie — “Estou tendo o pensamento de que…” em vez de tratar a repetição como urgência real.",
        "Passo 2 (Janela agendada): Adie a análise para um bloco de 15 minutos amanhã às 17h00, protegendo sua noite hoje.",
        "Passo 3 (Cognitive Shuffle 90s): Rode as imagens neutras abaixo para sinalizar segurança e interromper o excesso analítico."
      ]
    }
  }
};

  var currentLang = 'en';
  var selectedLoop = 'night_3am';
  var controllable = 'no';
  var currentResult = null;
  var shuffleId = null;
  var shuffleLeft = 90;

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

  function loc(obj) {
    return obj[currentLang] || obj.en;
  }

  function getShuffleWords() {
    return SHUFFLE_WORDS[currentLang] || SHUFFLE_WORDS.en;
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

  function renderSelectors() {
    var grid = document.getElementById('loopGrid');
    if (grid) {
      grid.textContent = '';
      for (var i = 0; i < LOOPS.length; i++) {
        (function (lp) {
          var d = loc(lp);
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'toggle-card' + (selectedLoop === lp.id ? ' active' : '');
          btn.setAttribute('data-loop', lp.id);
          btn.setAttribute('aria-pressed', selectedLoop === lp.id ? 'true' : 'false');
          var s = document.createElement('strong');
          s.textContent = lp.emoji + ' ' + d.name;
          var sp = document.createElement('span');
          sp.textContent = d.sub;
          btn.appendChild(s);
          btn.appendChild(sp);
          btn.addEventListener('click', function () { selectedLoop = lp.id; renderSelectors(); });
          grid.appendChild(btn);
        })(LOOPS[i]);
      }
    }

    var row = document.getElementById('controlRow');
    if (row) {
      row.textContent = '';
      var opts = [
        { val: 'yes', label: t('ctrlYes') },
        { val: 'no', label: t('ctrlNo') }
      ];
      for (var j = 0; j < opts.length; j++) {
        (function (opt) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'preset-btn' + (controllable === opt.val ? ' active' : '');
          b.setAttribute('data-control', opt.val);
          b.setAttribute('aria-pressed', controllable === opt.val ? 'true' : 'false');
          b.textContent = opt.label;
          b.addEventListener('click', function () { controllable = opt.val; renderSelectors(); });
          row.appendChild(b);
        })(opts[j]);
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

  function stopShuffle() {
    if (shuffleId) {
      clearInterval(shuffleId);
      shuffleId = null;
    }
  }

  function fmt(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function startShuffle() {
    stopShuffle();
    if (shuffleLeft <= 0) shuffleLeft = 90;
    var clockEl = document.getElementById('shuffleClock');
    var wordEl = document.getElementById('shuffleWord');
    var cueEl = document.getElementById('shuffleCue');
    var words = getShuffleWords();

    if (clockEl) clockEl.textContent = fmt(shuffleLeft);
    if (wordEl) wordEl.textContent = t('vizPrefix') + words[0];
    if (cueEl) cueEl.textContent = t('shuffleCue');

    if (typeof window.gtag === 'function') {
      try {
        window.gtag('event', 'overthinking_shuffle_start', {
          event_category: 'wellness_tool',
          tool_slug: 'overthinking-rumination-breaker',
          language: currentLang
        });
      } catch (e) {}
    }

    shuffleId = setInterval(function () {
      shuffleLeft -= 1;
      if (clockEl) clockEl.textContent = fmt(Math.max(0, shuffleLeft));
      if (shuffleLeft <= 0) {
        stopShuffle();
        if (cueEl) cueEl.textContent = t('shuffleDone');
        return;
      }
      var idx = Math.floor((90 - shuffleLeft) / 10) % words.length;
      if (wordEl) wordEl.textContent = t('vizPrefix') + words[idx];
    }, 1000);
  }

  function buildProtocol() {
    var rawThought = (document.getElementById('loopInput')?.value || '').trim();
    currentResult = { loopId: selectedLoop, controllable: controllable, thought: rawThought };
    renderResult();

    var card = document.getElementById('resultCard');
    if (card) {
      card.hidden = false;
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (typeof window.gtag === 'function') {
      try {
        window.gtag('event', 'overthinking_breaker_complete', {
          event_category: 'wellness_tool',
          tool_slug: 'overthinking-rumination-breaker',
          language: currentLang
        });
      } catch (e) {}
    }
  }

  function getProtocolCopy(res) {
    var bucket = res.controllable === 'yes' ? PROTOCOL_COPY.yes : PROTOCOL_COPY.no;
    return bucket[currentLang] || bucket.en;
  }

  function renderResult() {
    if (!currentResult) return;
    stopShuffle();
    shuffleLeft = 90;
    var clockEl = document.getElementById('shuffleClock');
    var wordEl = document.getElementById('shuffleWord');
    var cueEl = document.getElementById('shuffleCue');
    var words = getShuffleWords();
    if (clockEl) clockEl.textContent = '01:30';
    if (wordEl) wordEl.textContent = t('vizPrefix') + words[0];
    if (cueEl) cueEl.textContent = t('shuffleCue');

    var copy = getProtocolCopy(currentResult);
    var titleEl = document.getElementById('verdictTitle');
    var descEl = document.getElementById('verdictDesc');
    if (titleEl) titleEl.textContent = copy.title;
    if (descEl) descEl.textContent = copy.desc;

    var pBox = document.getElementById('parkedBox');
    var pOut = document.getElementById('parkedThoughtOut');
    if (pBox && pOut) {
      if (currentResult.thought) {
        pBox.hidden = false;
        pOut.textContent = currentResult.thought;
      } else {
        pBox.hidden = true;
        pOut.textContent = '';
      }
    }

    var list = document.getElementById('breakerSteps');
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
    renderSelectors();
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

    var breakBtn = document.getElementById('breakBtn');
    if (breakBtn) breakBtn.addEventListener('click', buildProtocol);

    var resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        stopShuffle();
        selectedLoop = 'night_3am';
        controllable = 'no';
        currentResult = null;
        var inp = document.getElementById('loopInput');
        if (inp) inp.value = '';
        renderSelectors();
        var card = document.getElementById('resultCard');
        if (card) card.hidden = true;
      });
    }

    var startBtn = document.getElementById('startShuffleBtn');
    if (startBtn) startBtn.addEventListener('click', startShuffle);

    var stopBtn = document.getElementById('stopShuffleBtn');
    if (stopBtn) stopBtn.addEventListener('click', stopShuffle);

    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!currentResult) return;
        var copy = getProtocolCopy(currentResult);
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
        var shareUrl = 'https://dopabrain.com/portal/tools/overthinking-rumination-breaker.html?lang=' + currentLang;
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
        var copy = getProtocolCopy(currentResult);
        var ok = window.DopaBrainStoryCard.downloadStoryCard({
          slug: 'overthinking-rumination-breaker',
          badge: t('kicker'),
          emoji: '🌀',
          toolName: t('heroTitle'),
          headline: copy.title,
          subtitle: copy.desc,
          accent: '#6366f1',
          accent2: '#38bdf8',
          takeawayLabel: t('stepsTitle'),
          takeaway: copy.steps[0] || '',
          footerUrl: 'dopabrain.com/portal/tools/overthinking-rumination-breaker.html'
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
