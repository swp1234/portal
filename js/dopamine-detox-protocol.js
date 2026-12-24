// DopaBrain Dopamine Detox & Reset Protocol Planner
(function () {
  'use strict';

  var I18N = {
    en: {
      kicker: "NEURAL REWARD RESET PROTOCOL",
      heroTitle: "Dopamine Detox & Reset Protocol Planner",
      heroLead: "Measure your digital stimulation ratio (cheap dopamine vs. compound dopamine), identify hidden overstimulation triggers, and generate a customized 24-hour neural reset schedule.",
      chip1: "8 Scientific Habit Metrics",
      chip2: "Cheap vs. Compound Ratio",
      chip3: "100% Client-Side & Private",
      skip: "Skip to Protocol Planner",
      back: "← Tools Catalog",
      langLabel: "Language:",
      screenTitle: "Daily Stimulation Self-Assessment",
      screenSub: "Rate how frequently each stimulus pattern applies to your routine over the past 2 weeks.",
      bannerCheapTitle: "1. Hyper-Stimulating Cheap Dopamine Drivers",
      bannerCheapDesc: "Activities with high algorithmic novelty, instant gratification, and low physical effort.",
      bannerCompTitle: "2. Grounded Compound Dopamine Baseline",
      bannerCompDesc: "Activities requiring patience, physical embodiment, and high long-term intrinsic reward.",
      q1: "1. Infinite Scroll & Short-Form Video: Bingeing Reels, TikTok, or Shorts without an intentional stop cue.",
      q2: "2. Second-Screen Multitasking: Keeping YouTube/podcasts playing while eating, gaming, or working.",
      q3: "3. Compulsive Notification Reflex: Unlocking phone within 5 min of waking, or checking reflexively without reason.",
      q4: "4. Late-Night Digital Dopamine: Using screens in bed, delaying sleep for 'one more video or game'.",
      q5: "5. Sustained Deep Work or Reading: Engaging in uninterrupted focus (>30 minutes) on a challenging craft or book.",
      q6: "6. Headphone-Free Movement: Walking outdoors, running, or exercising without podcasts or music stimulation.",
      q7: "7. Screen-Free Mindful Nutrition: Preparing and eating meals without watching a screen or scrolling.",
      q8: "8. Unstructured Stillness / Reflection: Spending 10+ minutes alone with thoughts or journaling without digital devices.",
      badgeCheap: "Cheap Dopamine",
      badgeComp: "Compound Dopamine",
      opt0: "Rarely (0)",
      opt1: "Sometimes (1)",
      opt2: "Often (2)",
      opt3: "Daily (3)",
      calcBtn: "Calculate Reset Protocol",
      resetBtn: "Reset",
      verdictBadge: "NEURAL RECEPTOR VERDICT",
      titleSevere: "Severe Hyper-Stimulation (Desensitized Baseline)",
      descSevere: "Your reward system is heavily habituated to instant algorithmic stimulation. Baseline everyday tasks feel painfully dull or unmotivating.",
      titleModerate: "Moderate Digital Fatigue (Attention Fragmentation)",
      descModerate: "Noticeable friction starting deep tasks due to digital multitasking, though your recovery capacity remains responsive.",
      titleBalanced: "Balanced Dopamine Homeostasis",
      descBalanced: "Healthy regulation between instant digital stimulus and compound deep focus. Your baseline attention control is resilient.",
      specRatio: "Dopamine Friction Ratio",
      specCheapLabel: "Cheap Stimulus Load",
      specCompLabel: "Compound Focus Baseline",
      protocolHead: "Customized 24-Hour Reset Schedule",
      t1Time: "08:00 - 10:00",
      t1Title: "Morning Cortisol & Dopamine Fast",
      t1Desc: "Zero screens for the first 60 minutes after waking. Get 10-15 minutes of natural sunlight and drink 500ml water before any notification check.",
      t2Time: "13:00 - 14:00",
      t2Title: "Sensory-Silent Lunch",
      t2Desc: "Consume lunch without phone, podcasts, or video. Re-anchor your nervous system by focusing purely on food texture, taste, and breath.",
      t3Time: "17:30 - 18:30",
      t3Title: "Headphone-Free Somatic Discharge",
      t3Desc: "Take a 30-minute walk or exercise outdoors with zero headphones. Allow your brain to enter open-monitoring daydream mode.",
      t4Time: "21:00 - Bedtime",
      t4Title: "Digital Sunset Shutdown",
      t4Desc: "Dock devices in another room. Switch to soft analog light, gentle journaling, or fiction reading to let dopamine baseline restore overnight.",
      menuHead: "ADHD-Friendly 'Dopamine Menu' Substitutes",
      menuAppTitle: "🥗 Appetizers (5-10 min)",
      menuAppList: "• Cold water splash on face\n• 5 physiological deep sighs\n• Stretching shoulders & neck\n• Step outside for direct sunlight",
      menuEntreeTitle: "🍲 Entrees (30-60 min)",
      menuEntreeList: "• Outdoor walking with zero audio\n• Preparing a cooked meal from scratch\n• Reading physical paperback book\n• Tidying one physical space / desk",
      menuDessertTitle: "🍰 Mindful Treats (15 min)",
      menuDessertList: "• Herbal tea brewed slowly\n• Aromatherapy or scented candle\n• Listening to ambient music eyes closed\n• Calling a close friend for a chat",
      copyBtn: "Copy Protocol Summary",
      shareBtn: "Share Protocol Card",
      copiedToast: "Protocol summary copied to clipboard!",
      bridgeStressTitle: "Autonomic Stress Check",
      bridgeStressDesc: "Measure how sympathetic nervous tension is driving your urge to seek instant digital comfort.",
      bridgeFutureTitle: "Future Self Continuity",
      bridgeFutureDesc: "Bridge temporal discounting and align immediate choices with long-term compound life vision.",
      bridgeBurnoutTitle: "Burnout vs Stress Matrix",
      bridgeBurnoutDesc: "Determine whether your exhaustion is situational acute stress or chronic systemic burnout.",
      discTitle: "Scientific Boundary & Disclaimer:",
      discText: "This planner is an educational behavioral tool modeled on neurobiological principles of receptor down-regulation, digital habituation, and cognitive behavioral stimulus control. It does not provide medical or psychiatric diagnoses.",
      privacy: "Privacy Policy",
      terms: "Terms"
    },
    ko: {
      kicker: "신경 보상 회로 리셋 프로토콜",
      heroTitle: "도파민 디톡스 & 리셋 프로토콜 플래너",
      heroLead: "나의 디지털 자극 비율(인스턴트 저가 도파민 vs 지속성 복리 도파민)을 측정하고, 무의식적 과자극 트리거를 감별하여 나만의 24시간 신경계 리셋 일정을 설계하세요.",
      chip1: "8가지 핵심 자극 지표",
      chip2: "저가 vs 복리 도파민 비율",
      chip3: "100% 브라우저 로컬 비공개",
      skip: "플래너로 바로 이동",
      back: "← 도구 목록으로",
      langLabel: "언어 설정:",
      screenTitle: "일상 자극 자가진단",
      screenSub: "지난 2주간 본인의 일상 습관에 해당하는 빈도를 선택해 주세요.",
      bannerCheapTitle: "1. 과자극 유발 인스턴트 도파민 (Cheap Dopamine)",
      bannerCheapDesc: "알고리즘 기반 빠른 도파민 분비, 즉각적 쾌락, 신체적 노력 없는 수동적 자극.",
      bannerCompTitle: "2. 내적 회복을 돕는 복리 도파민 (Compound Dopamine)",
      bannerCompDesc: "인내심과 몰입, 신체적 참여가 필요하며 장기적으로 뇌 건강을 회복시키는 자극.",
      q1: "1. 숏폼 및 무한 스크롤: 릴스, 틱톡, 쇼츠를 의도한 시간보다 길게 무의식적으로 시청한다.",
      q2: "2. 세컨드 스크린 멀티태스킹: 식사, 게임, 작업 중에도 유튜브/팟캐스트를 배경음으로 켜둔다.",
      q3: "3. 기상 직후 알림 강박: 아침에 눈뜨자마자 5분 이내에 스마트폰을 확인하거나 습관적으로 잠금을 해제한다.",
      q4: "4. 심야 디지털 자극: 잠자리에 누워서도 스마트폰을 보며 수면을 미룬다 (취침 지연).",
      q5: "5. 지속적인 딥워크/독서: 30분 이상 방해받지 않고 책이나 고난도 업무에 온전히 몰입한다.",
      q6: "6. 이어폰 없는 야외 걷기: 팟캐스트나 음악 없이 자연의 소리를 들으며 산책하거나 운동한다.",
      q7: "7. 화면 없는 식사: 스마트폰이나 영상 시청 없이 음식의 맛과 식감에만 집중해 식사한다.",
      q8: "8. 디지털 없는 멍때리기/성찰: 전자기기 없이 10분 이상 조용히 생각을 정리하거나 일기를 쓴다.",
      badgeCheap: "인스턴트 도파민",
      badgeComp: "복리 도파민",
      opt0: "거의 없음 (0)",
      opt1: "가끔 (1)",
      opt2: "자주 (2)",
      opt3: "매일 (3)",
      calcBtn: "도파민 리셋 프로토콜 생성",
      resetBtn: "다시 측정하기",
      verdictBadge: "신경 수용체 판정 결과",
      titleSevere: "심각한 과자극 상태 (도파민 수용체 둔감화)",
      descSevere: "인스턴트 디지털 자극에 뇌가 강하게 적응되어 일상적인 과업이나 독서, 휴식이 지나치게 지루하고 무기력하게 느껴질 수 있습니다.",
      titleModerate: "중등도 디지털 피로 (주의력 분절 상태)",
      descModerate: "멀티태스킹으로 인해 깊은 몰입을 시작할 때 저항감이 크지만, 의도적인 스크린 차단으로 빠르게 회복 가능한 수준입니다.",
      titleBalanced: "균형 잡힌 도파민 항상성",
      descBalanced: "디지털 자극과 복리 몰입 사이의 조절 능력이 건강하게 유지되고 있습니다. 현재의 일상 리듬을 지켜나가세요.",
      specRatio: "도파민 자극 마찰 비율",
      specCheapLabel: "인스턴트 자극 부하",
      specCompLabel: "복리 몰입 기초 체력",
      protocolHead: "맞춤형 24시간 도파민 리셋 일정표",
      t1Time: "08:00 - 10:00",
      t1Title: "아침 코르티솔 & 도파민 단식",
      t1Desc: "기상 후 첫 60분간 스마트폰 보지 않기. 창문을 열고 10분간 자연광 쬐기 및 미온수 500ml 섭취로 자연스러운 각성 유도.",
      t2Time: "13:00 - 14:00",
      t2Title: "감각 고요 점심 식사",
      t2Desc: "영상 시청 없이 식사하기. 음식의 온도, 질감, 씹는 행위에 감각을 온전히 집중하여 부교감 신경 활성화.",
      t3Time: "17:30 - 18:30",
      t3Title: "이어폰 없는 야외 환기 산책",
      t3Desc: "30분간 이어폰 없이 걷기. 뇌의 디폴트 모드 네트워크(DMN)를 가동하여 얽힌 생각과 피로를 자연 방전.",
      t4Time: "21:00 - 취침",
      t4Title: "디지털 일몰 (Digital Sunset)",
      t4Desc: "잠자리에서 전자기기 치우기. 주황색 간접 조명 아래에서 손글씨 일기나 종이책을 읽으며 도파민 수용체 밤샘 재감작.",
      menuHead: "ADHD/집중력 저하 완화를 위한 '도파민 메뉴'",
      menuAppTitle: "🥗 에피타이저 (5-10분)",
      menuAppList: "• 찬물로 세수하기\n• 5번의 깊은 생리학적 한숨 호흡\n• 목과 어깨 가벼운 스트레칭\n• 베란다나 창가에서 바깥 풍경 보기",
      menuEntreeTitle: "🍲 메인 코스 (30-60분)",
      menuEntreeList: "• 이어폰 없이 동네 한 바퀴 산책\n• 재료를 직접 손질하여 요리하기\n• 종이책 한 챕터 끝까지 읽기\n• 책상이나 서랍 한 칸 깔끔하게 정리",
      menuDessertTitle: "🍰 감각 디저트 (15분)",
      menuDessertList: "• 따뜻한 무카페인 허브차 천천히 음미\n• 은은한 캔들이나 아로마 향 맡기\n• 눈 감고 잔잔한 앰비언트 음악 감상\n• 소중한 친구에게 짧은 안부 전화",
      copyBtn: "프로토콜 결과 복사",
      shareBtn: "결과 카드 공유하기",
      copiedToast: "도파민 리셋 프로토콜이 클립보드에 복사되었습니다!",
      bridgeStressTitle: "자율신경 스트레스 측정",
      bridgeStressDesc: "자율신경계 긴장도가 스마트폰 즉각 도피 충동을 얼마나 유발하는지 확인해보세요.",
      bridgeFutureTitle: "미래의 나 연속성 테스트",
      bridgeFutureDesc: "지금의 충동적 선택을 10년 후 장기적인 복리 성장과 정렬시키는 심리 시뮬레이션.",
      bridgeBurnoutTitle: "번아웃 vs 스트레스 감별 매트릭스",
      bridgeBurnoutDesc: "단순한 일시적 과부하인지, 회복이 필요한 만성 번아웃인지 2D 좌표로 감별하세요.",
      discTitle: "학술적 경계 및 안내 사항:",
      discText: "본 도구는 신경생물학의 수용체 하향조절(down-regulation) 원리와 인지행동 자극 통제 이론을 기반으로 한 교육용 행동 설계 도구이며, 의학적/정신과적 진단을 대체하지 않습니다.",
      privacy: "개인정보처리방침",
      terms: "이용약관"
    },
    ja: {
      kicker: "神経報酬系リセットプロトコル",
      heroTitle: "ドーパミンデトックス＆リセット計画ツール",
      heroLead: "デジタル刺激比率（即時ドーパミン vs 持続的ドーパミン）を測定し、無意識の過剰刺激を特定して24時間リセット計画を作成します。",
      chip1: "8つの生活習慣指標",
      chip2: "即時 vs 持続比率",
      chip3: "完全端末内プライベート処理",
      skip: "プランナーへスキップ",
      back: "← ツール一覧",
      langLabel: "言語:",
      screenTitle: "日常刺激のセルフチェック",
      screenSub: "過去2週間の習慣に該当する頻度を選択してください。",
      bannerCheapTitle: "1. 過剰刺激を引き起こす即時ドーパミン",
      bannerCheapDesc: "アルゴリズムによる速い刺激、即時報酬、努力不要の受動的エンタメ。",
      bannerCompTitle: "2. 内面的回復を支える持続的ドーパミン",
      bannerCompDesc: "忍耐や集中を要し、長期的な脳の健康と自己効力感を高める行動。",
      q1: "1. ショート動画・無限スクロール: ReelsやTikTok、Shortsを目的なくスクロールし続ける。",
      q2: "2. ながら視聴（セカンドスクリーン）: 食事や作業中もYouTubeや動画を常に流している。",
      q3: "3. 起床直後の通知確認: 朝起きて5分以内にスマホを開く、理由なくロック解除を繰り返す。",
      q4: "4. 深夜の画面刺激: ベッドに入ってからもスマホを見続け、就寝を先延ばしにする。",
      q5: "5. 持続的な読書や深層集中: 30分以上中断されずに読書や高度な作業に没頭できる。",
      q6: "6. イヤホンなしでの運動・散歩: 音声刺激なしで外を歩いたり運動したりする。",
      q7: "7. 画面を見ない食事: スマホやテレビなしで、食事の味や食感だけに集中して食べる。",
      q8: "8. 電子機器なしの静寂・内省: スマホなしで10分以上静かに思考を整理したり日記を書く。",
      badgeCheap: "即時ドーパミン",
      badgeComp: "持続ドーパミン",
      opt0: "ほとんどない (0)",
      opt1: "時々 (1)",
      opt2: "よくある (2)",
      opt3: "毎日 (3)",
      calcBtn: "リセット計画を計算する",
      resetBtn: "リセット",
      verdictBadge: "受容体診断結果",
      titleSevere: "重度の過剰刺激（受容体の感受性低下）",
      descSevere: "即時刺激に慣れすぎており、日常の課題や読書、静かな休息がひどく退屈に感じられます。",
      titleModerate: "中等度のデジタル疲労（集中力分散）",
      descModerate: "マルチタスクにより深い集中への抵抗感がありますが、計画的な画面遮断で迅速に回復可能です。",
      titleBalanced: "健康的なドーパミン恒常性",
      descBalanced: "刺激と集中のバランスが保たれており、自己制御能力が良好です。",
      specRatio: "刺激摩擦比率",
      specCheapLabel: "即時刺激負荷",
      specCompLabel: "持続集中力ベースライン",
      protocolHead: "個別化された24時間リセットスケジュール",
      t1Time: "08:00 - 10:00",
      t1Title: "朝のドーパミン断食",
      t1Desc: "起床後60分間は画面を見ない。自然光を浴びて水を飲み、生体リズムを整える。",
      t2Time: "13:00 - 14:00",
      t2Title: "静寂ランチ",
      t2Desc: "動画なしで食事。味や食感、呼吸に意識を向け、副交感神経を活性化。",
      t3Time: "17:30 - 18:30",
      t3Title: "イヤホンなしの散歩",
      t3Desc: "30分間イヤホンを外して歩く。脳のデフォルトモードネットワークを活性化し脳疲労を解消。",
      t4Time: "21:00 - 就寝",
      t4Title: "デジタル日没",
      t4Desc: "寝室からスマホを離し、間接照明で紙の本を読んだり日記を書いて受容体を回復させる。",
      menuHead: "ADHD・集中力回復用ドーパミンメニュー",
      menuAppTitle: "🥗 前菜 (5-10分)",
      menuAppList: "• 冷水で顔を洗う\n• 5回の深呼吸\n• 首と肩のストレッチ\n• 窓から外の景色を眺める",
      menuEntreeTitle: "🍲 メイン (30-60分)",
      menuEntreeList: "• 音声なしで近所を散歩\n• 手作りで料理を作る\n• 紙の本を1章読む\n• 机の引き出しを整理する",
      menuDessertTitle: "🍰 デザート (15分)",
      menuDessertList: "• カフェインレスハーブティー\n• アロマやお香を焚く\n• 目を閉じて環境音を聞く\n• 親しい友人に電話する",
      copyBtn: "結果をコピー",
      shareBtn: "カードを共有",
      copiedToast: "結果がクリップボードにコピーされました！",
      bridgeStressTitle: "自律神経ストレス測定",
      bridgeStressDesc: "自律神経の緊張がデジタル逃避を促していないか測定します。",
      bridgeFutureTitle: "未来の自分テスト",
      bridgeFutureDesc: "目先の衝動を長期的な目標と結びつける心理シミュレーション。",
      bridgeBurnoutTitle: "バーンアウト感別マトリクス",
      bridgeBurnoutDesc: "一時的なストレスか慢性的燃え尽き症候群かを2D座標で判定します。",
      discTitle: "免責事項:",
      discText: "本ツールは神経生物学的受容体調節と行動変容理論に基づく自己管理ツールであり、医療的診断を行うものではありません。",
      privacy: "プライバシーポリシー",
      terms: "利用規約"
    },
    zh: {
      kicker: "神经奖赏回路重置方案",
      heroTitle: "多巴胺排毒与神经重置规划器",
      heroLead: "测算您的数字刺激比率（即时廉价多巴胺 vs 复利深度多巴胺），识别隐性过度刺激源，定制您的24小时神经重置日程。",
      chip1: "8项核心习惯评估",
      chip2: "廉价 vs 复利多巴胺比例",
      chip3: "100% 浏览器本地隐私保护",
      skip: "跳转至规划器",
      back: "← 返回工具库",
      langLabel: "语言设置:",
      screenTitle: "日常刺激自我评估",
      screenSub: "请根据过去两周内的真实生活习惯选择发生频率。",
      bannerCheapTitle: "1. 导致过度刺激的廉价多巴胺 (Cheap Dopamine)",
      bannerCheapDesc: "算法喂养、即时满足、无需付出身体努力的被动刺激。",
      bannerCompTitle: "2. 构筑长效专注的复利多巴胺 (Compound Dopamine)",
      bannerCompDesc: "需要耐心与专注，能带来长期心流与神经修复的内在充实活动。",
      q1: "1. 短视频与无休止滑动：无意识长时间刷短视频（Reels/TikTok/Shorts）。",
      q2: "2. 双屏多任务处理：吃饭、打游戏或工作时，背景必须挂着播客或视频。",
      q3: "3. 醒后强迫看手机：早晨睁眼5分钟内必看手机，或频繁无理由解锁。",
      q4: "4. 深夜数字依赖：躺在床上继续看屏幕，不断推迟入睡时间。",
      q5: "5. 持续深度工作/阅读：不受打扰地连续30分钟以上专注于书籍或高难度工作。",
      q6: "6. 无耳机户外运动：不戴耳机听播客或音乐，单纯感受自然声音散步或锻炼。",
      q7: "7. 无屏幕正念进食：不看手机或电视，全神贯注于食物的味道与口感。",
      q8: "8. 远离电子设备的独处反思：完全不用手机，安静放空或写日记10分钟以上。",
      badgeCheap: "廉价多巴胺",
      badgeComp: "复利多巴胺",
      opt0: "极少 (0)",
      opt1: "偶尔 (1)",
      opt2: "经常 (2)",
      opt3: "每天 (3)",
      calcBtn: "生成多巴胺重置方案",
      resetBtn: "重置",
      verdictBadge: "受体状态评估",
      titleSevere: "严重过度刺激（受体脱敏）",
      descSevere: "您的大脑高度适应了即时强刺激，导致日常任务、深度阅读或安静休息显得枯燥乏味。",
      titleModerate: "中度数字疲劳（注意力碎片化）",
      descModerate: "多任务习惯导致进入深度专注时阻力明显，但通过有规律的屏幕切断可快速恢复。",
      titleBalanced: "健康多巴胺动态平衡",
      descBalanced: "即时刺激与深度专注平衡良好，保持着健康的自我调节与执行控制能力。",
      specRatio: "多巴胺摩擦比率",
      specCheapLabel: "廉价刺激负荷",
      specCompLabel: "复利专注基线",
      protocolHead: "定制24小时多巴胺重置时间表",
      t1Time: "08:00 - 10:00",
      t1Title: "晨间多巴胺断食",
      t1Desc: "醒后首个60分钟不碰屏幕。接触自然阳光10分钟并饮水500ml，唤醒天然清醒节律。",
      t2Time: "13:00 - 14:00",
      t2Title: "静音正念午餐",
      t2Desc: "关掉视频与播客用餐。全神贯注于咀嚼与食物香气，激活副交感神经系统。",
      t3Time: "17:30 - 18:30",
      t3Title: "脱下耳机的释放漫步",
      t3Desc: "不带耳机散步30分钟，启动大脑默认模式网络(DMN)，释放淤积的注意力疲劳。",
      t4Time: "21:00 - 睡前",
      t4Title: "数字日落 (Digital Sunset)",
      t4Desc: "电子设备放回书房。在柔和暖光下翻阅纸质书或纸笔反思，让受体通宵重新敏化。",
      menuHead: "注意力恢复'多巴胺功能菜单'",
      menuAppTitle: "🥗 开胃轻食 (5-10分钟)",
      menuAppList: "• 冷水洗脸物理提神\n• 5次深长生理叹气呼吸\n• 肩颈舒展拉伸\n• 站在阳台或窗前远眺",
      menuEntreeTitle: "🍲 营养正餐 (30-60分钟)",
      menuEntreeList: "• 不带耳机漫步街区\n• 亲手准备一顿饭菜\n• 读完纸质书一个章节\n• 整理一个桌面或抽屉",
      menuDessertTitle: "🍰 精神甜点 (15分钟)",
      menuDessertList: "• 慢慢品尝一杯无咖啡因花草茶\n• 点燃香薰或精油\n• 闭目聆听白噪音\n• 给好友打个简短问候电话",
      copyBtn: "复制重置方案",
      shareBtn: "分享结果卡片",
      copiedToast: "多巴胺重置方案已复制到剪贴板！",
      bridgeStressTitle: "自主神经压力测试",
      bridgeStressDesc: "测算交感神经紧张度是否正在驱使您向即时数字刺激逃避。",
      bridgeFutureTitle: "未来自我连续性测试",
      bridgeFutureDesc: "连接长远人生目标，破除当下短视冲动的心理模拟工具。",
      bridgeBurnoutTitle: "职业倦怠 vs 压力鉴别矩阵",
      bridgeBurnoutDesc: "通过2D象限坐标分辨急性压力与慢性身心耗竭。",
      discTitle: "科学声明与免责提示：",
      discText: "本工具基于神经生物学受体下调原理与刺激控制理论设计，用于教育与个人习惯反思，不构成任何医疗或临床诊断。",
      privacy: "隐私政策",
      terms: "用户协议"
    },
    es: {
      kicker: "PROTOCOLO DE REINICIO NEURONAL",
      heroTitle: "Planificador de Ayuno y Detox de Dopamina",
      heroLead: "Mide tu ratio de estimulación digital (dopamina barata vs. dopamina compuesta) y genera un horario personalizado de reinicio en 24 horas.",
      chip1: "8 Métricas de Hábitos",
      chip2: "Ratio Barata vs Compuesta",
      chip3: "100% Local y Privado",
      skip: "Saltar al planificador",
      back: "← Catálogo de Herramientas",
      langLabel: "Idioma:",
      screenTitle: "Autoevaluación de Estimulación Diaria",
      screenSub: "Califica la frecuencia de estos patrones en tus últimas 2 semanas.",
      bannerCheapTitle: "1. Disparadores de Dopamina Barata e Instantánea",
      bannerCheapDesc: "Alta novedad algorítmica, gratificación inmediata y nulo esfuerzo físico.",
      bannerCompTitle: "2. Base de Dopamina Compuesta y Saludable",
      bannerCompDesc: "Actividades que requieren presencia, paciencia y generan recompensa intrínseca duradera.",
      q1: "1. Scroll infinito y videos cortos: Ver Reels/TikTok sin límite de tiempo consciente.",
      q2: "2. Multitarea con pantalla secundaria: Vídeos o podcasts mientras comes o trabajas.",
      q3: "3. Reflejo compulsivo de notificaciones: Mirar el móvil a los 5 min de despertar o sin motivo.",
      q4: "4. Dopamina nocturna en cama: Usar pantallas antes de dormir, retrasando el descanso.",
      q5: "5. Trabajo o lectura profunda: Estar más de 30 minutos concentrado en una tarea sin distracciones.",
      q6: "6. Movimiento sin auriculares: Caminar al aire libre o hacer ejercicio sin música ni podcasts.",
      q7: "7. Alimentación consciente sin pantallas: Comer saboreando los alimentos sin mirar el teléfono.",
      q8: "8. Quietud y reflexión sin pantallas: Pasar 10+ minutos a solas con tus pensamientos o escribiendo.",
      badgeCheap: "Dopamina Barata",
      badgeComp: "Dopamina Compuesta",
      opt0: "Raras veces (0)",
      opt1: "A veces (1)",
      opt2: "A menudo (2)",
      opt3: "Diario (3)",
      calcBtn: "Calcular Protocolo de Reinicio",
      resetBtn: "Reiniciar",
      verdictBadge: "DICTAMEN DEL RECEPTOR",
      titleSevere: "Sobrestimulación Severa (Desensibilización)",
      descSevere: "Tu sistema de recompensa está habituado a la estimulación instantánea. Las tareas cotidianas se sienten aburridas.",
      titleModerate: "Fatiga Digital Moderada (Atención Fragmentada)",
      descModerate: "Hay resistencia al iniciar el trabajo profundo, pero con desconexión programada te recuperarás rápido.",
      titleBalanced: "Homeostasis de Dopamina Saludable",
      descBalanced: "Buen equilibrio entre estímulo digital y enfoque compuesto. Tu control ejecutivo es resiliente.",
      specRatio: "Ratio de Fricción de Dopamina",
      specCheapLabel: "Carga de Estímulo Barato",
      specCompLabel: "Base de Enfoque Compuesto",
      protocolHead: "Horario Personalizado de 24 Horas",
      t1Time: "08:00 - 10:00",
      t1Title: "Ayuno Matutino de Pantallas",
      t1Desc: "Cero pantallas los primeros 60 minutos. Sal al sol 10 minutos y bebe 500ml de agua.",
      t2Time: "13:00 - 14:00",
      t2Title: "Almuerzo en Silencio Sensorial",
      t2Desc: "Come sin podcast ni móvil, prestando atención a textura y sabor de la comida.",
      t3Time: "17:30 - 18:30",
      t3Title: "Paseo Somático Sin Auriculares",
      t3Desc: "Camina 30 minutos sin auriculares para activar la red neuronal por defecto y despejar la mente.",
      t4Time: "21:00 - Dormir",
      t4Title: "Puesta de Sol Digital",
      t4Desc: "Deja el teléfono fuera del dormitorio y lee en papel bajo luz tenue para resensibilizar receptores.",
      menuHead: "Menú de Dopamina Sustitutivo (Amigable con TDAH)",
      menuAppTitle: "🥗 Entrantes (5-10 min)",
      menuAppList: "• Agua fría en la cara\n• 5 suspiros fisiológicos profundos\n• Estiramientos de hombros y cuello\n• Mirar por la ventana a lo lejos",
      menuEntreeTitle: "🍲 Platos Principales (30-60 min)",
      menuEntreeList: "• Paseo por el barrio sin audio\n• Cocinar una comida desde cero\n• Leer un capítulo en papel\n• Ordenar un cajón o escritorio",
      menuDessertTitle: "🍰 Postres Conscientes (15 min)",
      menuDessertList: "• Infusión caliente sin cafeína\n• Vela o aroma relajante\n• Cerrar los ojos con sonido ambiente\n• Llamar a un buen amigo",
      copyBtn: "Copiar Resumen",
      shareBtn: "Compartir Tarjeta",
      copiedToast: "¡Resumen copiado al portapapeles!",
      bridgeStressTitle: "Test de Estrés Autónomo",
      bridgeStressDesc: "Comprueba cómo la tensión de tu sistema nervioso influye en la adicción digital.",
      bridgeFutureTitle: "Continuidad del Yo Futuro",
      bridgeFutureDesc: "Alinea las decisiones impulsivas de hoy con tus metas vitales a largo plazo.",
      bridgeBurnoutTitle: "Matriz Burnout vs Estrés",
      bridgeBurnoutDesc: "Distingue entre sobrecarga aguda momentánea y agotamiento crónico.",
      discTitle: "Límites Científicos y Aviso:",
      discText: "Herramienta de autoreflexión basada en control de estímulos y neurobiología de receptores. No sustituye la atención médica.",
      privacy: "Política de Privacidad",
      terms: "Términos"
    },
    de: {
      kicker: "NEURONALES BELOHNUNGS-RESET-PROTOKOLL",
      heroTitle: "Dopamin-Detox & Reset-Protokoll-Planer",
      heroLead: "Messe dein Verhältnis von billigem Sofort-Dopamin zu tiefem Fokus-Dopamin, entlarve versteckte Überreizungs-Auslöser und erstelle deinen 24-Stunden-Reset-Plan lokal.",
      chip1: "8 wissenschaftliche Kennzahlen",
      chip2: "Sofort- vs. Fokus-Dopamin",
      chip3: "100 % lokal & privat",
      skip: "Zum Protokoll-Planer springen",
      back: "← Tool-Katalog",
      langLabel: "Sprache:",
      screenTitle: "Tägliche Stimulations-Selbsteinschätzung",
      screenSub: "Bewerte, wie oft jedes Muster in den letzten 2 Wochen auf deinen Alltag zutraf.",
      bannerCheapTitle: "1. Überreizende Sofort-Dopamin-Treiber (Cheap Dopamine)",
      bannerCheapDesc: "Aktivitäten mit hoher algorithmischer Neuheit, sofortiger Belohnung und kaum eigener Anstrengung.",
      bannerCompTitle: "2. Geerdete Fokus-Dopamin-Basis (Compound Dopamine)",
      bannerCompDesc: "Aktivitäten mit Geduld, körperlicher Präsenz und nachhaltiger innerer Zufriedenheit.",
      q1: "1. Endlos-Scroll & Kurzvideos: Reels, TikTok oder Shorts ohne klaren Stopp konsumieren.",
      q2: "2. Zweitbildschirm-Multitasking: YouTube/Podcasts dauerhaft beim Essen oder Arbeiten laufen lassen.",
      q3: "3. Reflexartiger Handy-Check: Binnen 5 Min. nach dem Aufwachen entsperren oder grundlos prüfen.",
      q4: "4. Spätabend-Dopamin im Bett: Schlaf verzögern für „noch ein Video oder eine Runde“.",
      q5: "5. Ungestörte Tiefenarbeit oder Lesen: >30 Min. konzentriert an einem Buch oder Projekt bleiben.",
      q6: "6. Bewegung ohne Kopfhörer: Draußen spazieren oder trainieren ganz ohne Audio-Beschallung.",
      q7: "7. Bildschirmfreies Essen: Mahlzeiten zubereiten und essen ohne Bildschirm oder Scrollen.",
      q8: "8. Stille & Reflexion: 10+ Minuten allein ohne digitale Geräte nachdenken oder notieren.",
      badgeCheap: "Sofort-Dopamin",
      badgeComp: "Fokus-Dopamin",
      opt0: "Selten (0)",
      opt1: "Manchmal (1)",
      opt2: "Oft (2)",
      opt3: "Täglich (3)",
      calcBtn: "Reset-Protokoll berechnen",
      resetBtn: "Zurücksetzen",
      verdictBadge: "NEURONALE REZEPTOR-AUSWERTUNG",
      titleSevere: "Starke Überstimulation (Abgestumpfte Basis)",
      descSevere: "Dein Belohnungssystem ist stark an schnelle Algorithmen gewöhnt – normale Alltagsaufgaben wirken dadurch zäh und reizlos.",
      titleModerate: "Mittlere digitale Ermüdung (Aufmerksamkeits-Fragmentierung)",
      descModerate: "Spürbare Anlaufreibung bei tiefer Arbeit durch Multitasking, aber deine Erholungsfähigkeit reagiert noch sehr gut.",
      titleBalanced: "Ausgeglichene Dopamin-Homöostase",
      descBalanced: "Gesunde Balance zwischen digitaler Stimulation und ruhigem Tiefenfokus. Deine Konzentrationsbasis ist stabil.",
      specRatio: "Dopamin-Reibungsquote",
      specCheapLabel: "Sofort-Reiz-Last",
      specCompLabel: "Fokus-Dopamin-Basis",
      protocolHead: "Dein persönlicher 24-Stunden-Reset-Plan",
      t1Time: "08:00 – 10:00",
      t1Title: "Morgendliches Cortisol- & Dopamin-Fasten",
      t1Desc: "60 Minuten nach dem Aufwachen komplett bildschirmfrei. Erst 10–15 Min. Tageslicht und 500 ml Wasser vor jeder Nachricht.",
      t2Time: "13:00 – 14:00",
      t2Title: "Reizstilles Mittagessen",
      t2Desc: "Iss ohne Handy, Podcasts oder Videos. Verankere dein Nervensystem bei Geschmack, Textur und ruhigem Atem.",
      t3Time: "17:30 – 18:30",
      t3Title: "Kopfhörerfreier Bewegungs-Reset",
      t3Desc: "30 Minuten Spaziergang oder Sport im Freien ohne Audio, damit dein Gehirn frei verarbeiten kann.",
      t4Time: "21:00 – Schlafenszeit",
      t4Title: "Digitaler Sonnenuntergang",
      t4Desc: "Geräte im Nebenraum laden. Warmes Licht, kurzes Notieren oder gedrucktes Buch regenerieren deine Basis über Nacht.",
      menuHead: "ADHS-freundliche „Dopamin-Menü“-Alternativen",
      menuAppTitle: "🥗 Vorspeisen (5–10 Min.)",
      menuAppList: "• Kaltes Wasser ins Gesicht\n• 5 tiefe physiologische Seufzer\n• Schultern & Nacken dehnen\n• Kurz ins echte Tageslicht treten",
      menuEntreeTitle: "🍲 Hauptgänge (30–60 Min.)",
      menuEntreeList: "• Spaziergang draußen ohne Audio\n• Eine frische Mahlzeit kochen\n• Gedrucktes Buch lesen\n• Einen Schreibtisch oder Raum ordnen",
      menuDessertTitle: "🍰 Achtsame Extras (15 Min.)",
      menuDessertList: "• Langsam Kräutertee aufbrühen\n• Duftkerze oder Aromatherapie\n• Ruhige Musik mit geschlossenen Augen\n• Eine vertraute Person anrufen",
      copyBtn: "Protokoll kopieren",
      shareBtn: "Protokoll teilen",
      copiedToast: "Protokoll in die Zwischenablage kopiert!",
      bridgeStressTitle: "Autonomer Stress-Check",
      bridgeStressDesc: "Prüfe, wie sehr Grundanspannung deinen Griff zu schnellem Scroll-Komfort antreibt.",
      bridgeFutureTitle: "Future-Self-Kompass",
      bridgeFutureDesc: "Verbinde heutige Entscheidungen mit deinem langfristigen Zukunfts-Ich.",
      bridgeBurnoutTitle: "Burnout vs. Stress Matrix",
      bridgeBurnoutDesc: "Unterscheide akuten Stress von chronischer Erschöpfung.",
      discTitle: "Wissenschaftlicher Hinweis:",
      discText: "Dieser Planer ist ein bildungsorientiertes Selbstreflexions-Tool auf Basis von Reizkontrolle und Verhaltenspsychologie – keine medizinische Diagnose.",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen"
    },
    fr: {
      kicker: "PROTOCOLE DE RÉINITIALISATION DOPAMINERGIQUE",
      heroTitle: "Planificateur Détox & Reset Dopamine",
      heroLead: "Mesurez votre ratio de stimulation numérique (dopamine rapide vs dopamine durable), identifiez vos surstimulations cachées et générez un plan de reset 24h en local.",
      chip1: "8 indicateurs scientifiques",
      chip2: "Ratio Rapide vs Durable",
      chip3: "100 % local & privé",
      skip: "Aller au planificateur",
      back: "← Catalogue d’outils",
      langLabel: "Langue :",
      screenTitle: "Auto-évaluation de votre stimulation quotidienne",
      screenSub: "Indiquez à quelle fréquence chaque schéma s’est appliqué à votre routine ces 2 dernières semaines.",
      bannerCheapTitle: "1. Déclencheurs de Dopamine Rapide (Cheap Dopamine)",
      bannerCheapDesc: "Activités à forte nouveauté algorithmique, gratification immédiate et faible effort physique.",
      bannerCompTitle: "2. Socle de Dopamine Durable (Compound Dopamine)",
      bannerCompDesc: "Activités demandant patience, présence physique et satisfaction intrinsèque durable.",
      q1: "1. Scroll infini & vidéos courtes : Enchaîner Reels, TikTok ou Shorts sans point d’arrêt prévu.",
      q2: "2. Multitâche second écran : Garder YouTube ou un podcast en fond pendant repas ou travail.",
      q3: "3. Réflexe de notifications : Déverrouiller son téléphone dans les 5 min du réveil sans raison.",
      q4: "4. Dopamine nocturne au lit : Retarder son sommeil pour « une dernière vidéo ou partie ».",
      q5: "5. Travail profond ou lecture soutenue : Rester concentré >30 min sans interruption sur un livre ou projet.",
      q6: "6. Mouvement sans écouteurs : Marcher ou faire du sport dehors sans podcast ni musique.",
      q7: "7. Repas sans écran : Préparer et manger sans regarder d’écran ni scroller.",
      q8: "8. Calme non structuré : Passer 10+ minutes seul avec ses pensées ou un carnet sans écran.",
      badgeCheap: "Dopamine Rapide",
      badgeComp: "Dopamine Durable",
      opt0: "Rarement (0)",
      opt1: "Parfois (1)",
      opt2: "Souvent (2)",
      opt3: "Tous les jours (3)",
      calcBtn: "Calculer mon protocole reset",
      resetBtn: "Réinitialiser",
      verdictBadge: "BILAN DE SENSIBILITÉ DOPAMINERGIQUE",
      titleSevere: "Hyper-stimulation forte (Base désensibilisée)",
      descSevere: "Votre circuit de récompense est fortement habitué aux stimulations algorithmiques instantanées, rendant les tâches calmes anormalement pénibles.",
      titleModerate: "Fatigue numérique modérée (Attention fragmentée)",
      descModerate: "Friction notable au démarrage du travail profond, mais votre capacité de récupération reste très réactive.",
      titleBalanced: "Homéostasie dopaminergique équilibrée",
      descBalanced: "Bonne régulation entre stimulation numérique et concentration durable. Votre contrôle attentionnel est solide.",
      specRatio: "Ratio de friction dopamine",
      specCheapLabel: "Charge de dopamine rapide",
      specCompLabel: "Socle de dopamine durable",
      protocolHead: "Programme personnalisé de reset sur 24 heures",
      t1Time: "08:00 – 10:00",
      t1Title: "Jeûne matinal de cortisol et dopamine",
      t1Desc: "Zéro écran pendant les 60 premières minutes. Prenez 10–15 min de lumière naturelle et 500 ml d’eau avant toute notification.",
      t2Time: "13:00 – 14:00",
      t2Title: "Déjeuner silencieux sensoriel",
      t2Desc: "Déjeunez sans téléphone, podcast ni vidéo. Reconnectez votre système nerveux aux saveurs et à votre respiration.",
      t3Time: "17:30 – 18:30",
      t3Title: "Décharge somatique sans écouteurs",
      t3Desc: "Marchez ou bougez 30 minutes dehors sans audio pour laisser votre cerveau digérer la journée.",
      t4Time: "21:00 – Coucher",
      t4Title: "Coucher de soleil numérique",
      t4Desc: "Posez les écrans dans une autre pièce. Lumière douce, écriture ou lecture papier restaurent votre base pendant la nuit.",
      menuHead: "Substituts « Menu Dopamine » adaptés au focus",
      menuAppTitle: "🥗 Entrées (5–10 min)",
      menuAppList: "• Eau fraîche sur le visage\n• 5 soupirs physiologiques profonds\n• Étirement épaules et nuque\n• Sortir 5 min à la lumière du jour",
      menuEntreeTitle: "🍲 Plats principaux (30–60 min)",
      menuEntreeList: "• Marche en extérieur sans audio\n• Cuisiner un vrai plat maison\n• Lire un livre papier\n• Ranger un bureau ou un coin de pièce",
      menuDessertTitle: "🍰 Plaisirs apaisants (15 min)",
      menuDessertList: "• Infuser une tisane lentement\n• Bougie ou aromathérapie douce\n• Musique ambiante les yeux fermés\n• Appeler un proche pour discuter",
      copyBtn: "Copier le protocole",
      shareBtn: "Partager la carte",
      copiedToast: "Résumé du protocole copié dans le presse-papiers !",
      bridgeStressTitle: "Bilan Stress Autonome",
      bridgeStressDesc: "Mesurez comment la tension nerveuse nourrit votre envie de confort numérique immédiat.",
      bridgeFutureTitle: "Continuité du Futur Soi",
      bridgeFutureDesc: "Alignez vos choix immédiats avec votre vision durable à long terme.",
      bridgeBurnoutTitle: "Matrice Burn-out vs Stress",
      bridgeBurnoutDesc: "Distinguez surcharge aiguë passagère et épuisement chronique.",
      discTitle: "Cadre scientifique et avertissement :",
      discText: "Ce planificateur est un outil éducatif de psychologie comportementale basé sur le contrôle des stimuli. Il ne constitue pas un diagnostic médical.",
      privacy: "Confidentialité",
      terms: "Conditions"
    },
    pt: {
      "kicker": "PROTOCOLO DE RESET DA RECOMPENSA NEURAL",
      "heroTitle": "Planejador de Detox de Dopamina e Reset 24h",
      "heroLead": "Meça sua proporção de estímulo digital (dopamina barata vs. dopamina composta), identifique gatilhos de hiperestímulo e gere um plano local de reset neural de 24 horas.",
      "chip1": "8 Métricas Científicas",
      "chip2": "Proporção Barata vs. Composta",
      "chip3": "100% Privado no Navegador",
      "skip": "Ir para o Planejador",
      "back": "← Catálogo de Ferramentas",
      "langLabel": "Idioma:",
      "screenTitle": "Autoavaliação Diária de Estímulo",
      "screenSub": "Avalie com que frequência cada padrão apareceu na sua rotina nas últimas 2 semanas.",
      "bannerCheapTitle": "1. Impulsionadores de Dopamina Barata",
      "bannerCheapDesc": "Atividades com alta novidade algorítmica, gratificação imediata e baixo esforço físico.",
      "bannerCompTitle": "2. Base Sustentável de Dopamina Composta",
      "bannerCompDesc": "Atividades que exigem paciência, presença corporal e geram recompensa intrínseca duradoura.",
      "q1": "1. Rolagem Infinita e Vídeos Curtos: Assistir Reels, TikTok ou Shorts em sequência sem ponto de parada definido.",
      "q2": "2. Multitarefa com Segunda Tela: Deixar YouTube ou podcasts tocando enquanto come, joga ou trabalha.",
      "q3": "3. Reflexo Compulsivo de Notificações: Desbloquear o celular nos primeiros 5 min ao acordar ou checar sem motivo.",
      "q4": "4. Dopamina Digital Noturna: Usar telas na cama, adiando o sono por \"só mais um vídeo ou partida\".",
      "q5": "5. Foco Profundo ou Leitura Contínua: Concentração sem interrupções (>30 min) em livro ou trabalho exigente.",
      "q6": "6. Movimento Sem Fones de Ouvido: Caminhar ao ar livre, correr ou treinar sem áudio, música ou podcasts.",
      "q7": "7. Alimentação Consciente Sem Telas: Preparar e fazer refeições sem assistir a vídeos ou rolar feeds.",
      "q8": "8. Pausa Silenciosa Sem Estímulos: Passar 10+ minutos a sós com seus pensamentos ou escrevendo no papel.",
      "badgeCheap": "Dopamina Barata",
      "badgeComp": "Dopamina Composta",
      "opt0": "Raramente (0)",
      "opt1": "Às vezes (1)",
      "opt2": "Frequentemente (2)",
      "opt3": "Diariamente (3)",
      "calcBtn": "Calcular Protocolo de Reset",
      "resetBtn": "Redefinir",
      "verdictBadge": "VEREDITO DE RECEPTORES NEURAIS",
      "titleSevere": "Hiperestímulo Severo (Linha de Base Dessensibilizada)",
      "descSevere": "Seu sistema de recompensa está muito condicionado a estímulos algorítmicos instantâneos, deixando tarefas comuns sem energia.",
      "titleModerate": "Fadiga Digital Moderada (Atenção Fragmentada)",
      "descModerate": "Há atrito claro ao iniciar tarefas profundas pela troca constante de estímulos, mas sua recuperação responde bem.",
      "titleBalanced": "Homeostase Saudável de Dopamina",
      "descBalanced": "Bom equilíbrio entre estímulos rápidos e foco profundo composto. Seu controle atencional basal está preservado.",
      "specRatio": "Índice de Atrito Dopaminérgico",
      "specCheapLabel": "Carga de Estímulo Rápido",
      "specCompLabel": "Base de Foco Composto",
      "protocolHead": "Agenda Personalizada de Reset 24 Horas",
      "t1Time": "08:00 - 10:00",
      "t1Title": "Jejum Matinal de Telas e Cortisol",
      "t1Desc": "Zero telas nos primeiros 60 minutos após acordar. Tome 10-15 min de luz solar natural e beba 500 ml de água antes de checar notificações.",
      "t2Time": "13:00 - 14:00",
      "t2Title": "Almoço com Silêncio Sensorial",
      "t2Desc": "Almoce sem celular, vídeos ou podcasts. Reestabilize o sistema nervoso focando apenas em sabor, textura e respiração.",
      "t3Time": "17:30 - 18:30",
      "t3Title": "Descarga Somática Sem Fones",
      "t3Desc": "Caminhe ou exercite-se por 30 minutos ao ar livre sem fones de ouvido para permitir que a mente descanse.",
      "t4Time": "21:00 - Dormir",
      "t4Title": "Pôr do Sol Digital Noturno",
      "t4Desc": "Deixe o celular carregando fora do quarto. Use luz quente baixa, leitura física ou diário em papel para restaurar a base neural.",
      "menuHead": "Substitutos de \"Cardápio de Dopamina\"",
      "menuAppTitle": "🥗 Entradas Rápidas (5-10 min)",
      "menuAppList": "• Lavar o rosto com água fria\n• 5 suspiros fisiológicos profundos\n• Alongar ombros e pescoço\n• Sair ao ar livre sob luz natural",
      "menuEntreeTitle": "🍲 Pratos Principais (30-60 min)",
      "menuEntreeList": "• Caminhada ao ar livre sem áudio\n• Cozinhar uma refeição do zero\n• Ler um livro físico impresso\n• Organizar uma mesa ou ambiente",
      "menuDessertTitle": "🍰 Recompensas Calmas (15 min)",
      "menuDessertList": "• Preparar um chá sem pressa\n• Aromaterapia ou vela suave\n• Ouvir música ambiente de olhos fechados\n• Ligar para um amigo próximo",
      "copyBtn": "Copiar Resumo do Protocolo",
      "shareBtn": "Compartilhar Cartão",
      "copiedToast": "Resumo do protocolo copiado!",
      "bridgeStressTitle": "Teste de Estresse Autonômico",
      "bridgeStressDesc": "Veja quanto a tensão simpática impulsiona a busca por alívio digital imediato.",
      "bridgeFutureTitle": "Continuidade do Eu Futuro",
      "bridgeFutureDesc": "Alinhe suas escolhas de hoje com seus objetivos de longo prazo.",
      "bridgeBurnoutTitle": "Matriz Burnout vs. Estresse",
      "bridgeBurnoutDesc": "Diferencie sobrecarga aguda pontual de esgotamento crônico sustentado.",
      "discTitle": "Limite Científico e Aviso:",
      "discText": "Este planejador é uma ferramenta educativa comportamental baseada no controle de estímulos e hábitos digitais. Não substitui diagnóstico médico ou psicológico.",
      "privacy": "Privacidade",
      "terms": "Termos"
    }
  };

  var TEXT = {
    ru: {"kicker":"ПЛАН ДЛЯ ЭКРАННЫХ ПРИВЫЧЕК","heroTitle":"Дофаминовый детокс: план на день","heroLead":"Сравните быстрые цифровые удовольствия и более спокойные занятия, а затем получите план на 24 часа, где меньше отвлечений.","chip1":"8 вопросов о привычках","chip2":"Быстрое и спокойное","chip3":"Ответы остаются в браузере","skip":"Перейти к плану","back":"← Инструменты","langLabel":"Язык:","screenTitle":"Привычки за день","screenSub":"Как часто это бывало у вас за последние 2 недели?","bannerCheapTitle":"1. Быстрые удовольствия","bannerCheapDesc":"Почти не требуют усилий и радуют сразу.","bannerCompTitle":"2. Занятия, которые требуют усилий","bannerCompDesc":"Требуют усилий, но потом кажутся стоящими.","q1":"1. Бесконечная лента: смотрю короткие видео дольше, чем собирался(-ась).","q2":"2. Второй экран: видео или подкаст идут фоном за едой, игрой или работой.","q3":"3. Уведомления: беру телефон в первые 5 минут после пробуждения или без причины.","q4":"4. Экран ночью: лежу с телефоном и откладываю сон.","q5":"5. Сосредоточенная работа или чтение больше 30 минут без перерыва.","q6":"6. Прогулка или спорт без наушников.","q7":"7. Готовлю и ем без экрана.","q8":"8. Провожу 10 минут и больше в тишине или пишу дневник без устройств.","badgeCheap":"Быстрое","badgeComp":"Спокойное","opt0":"Редко (0)","opt1":"Иногда (1)","opt2":"Часто (2)","opt3":"Каждый день (3)","calcBtn":"Составить план","resetBtn":"Сбросить","verdictBadge":"ВАШ РЕЗУЛЬТАТ","titleSevere":"Быстрые удовольствия занимают почти весь день","descSevere":"Ваши ответы сильно смещены к ленте, уведомлениям и фоновым видео. На их фоне спокойные дела могут казаться скучными. Начните с одного изменения из плана.","titleModerate":"Быстрого и спокойного примерно поровну","descModerate":"Быстрые удовольствия и спокойные занятия перемешаны. Когда постоянно приходят уведомления, трудно начать долгое дело, поэтому сначала выделите время без помех.","titleBalanced":"Ваши привычки выглядят сбалансированными","descBalanced":"У вас есть и время с экраном, и спокойные занятия. Сохраните то, что вам подходит.","specRatio":"Быстрое и спокойное","specCheapLabel":"Быстрое","specCompLabel":"Спокойное","protocolHead":"План на 24 часа","t1Time":"08:00 - 10:00","t1Title":"Утро без телефона","t1Desc":"Первые 60 минут держите телефон подальше. Откройте шторы, выпейте воды и позавтракайте, а потом смотрите уведомления.","t2Time":"13:00 - 14:00","t2Title":"Обед в тишине","t2Desc":"Пообедайте без телефона, подкастов и видео. Обратите внимание на вкус и текстуру еды.","t3Time":"17:30 - 18:30","t3Title":"Прогулка без наушников","t3Desc":"Погуляйте или позанимайтесь на улице 30 минут без наушников и не направляйте мысли.","t4Time":"21:00 - сон","t4Title":"Вечер без экранов","t4Desc":"Заряжайте устройства в другой комнате. Приглушите свет, напишите пару строк или почитайте бумажную книгу.","menuHead":"Чем заменить: «дофаминовое меню»","menuAppTitle":"🥗 Закуски (5–10 мин)","menuAppList":"• Умыться прохладной водой\n• 5 медленных вдохов и выдохов\n• Размять плечи и шею\n• Выйти на улицу","menuEntreeTitle":"🍲 Основное (30–60 мин)","menuEntreeList":"• Прогулка без наушников\n• Приготовить еду самому\n• Почитать бумажную книгу\n• Убрать стол или один ящик","menuDessertTitle":"🍰 Десерт (15 мин)","menuDessertList":"• Не спеша выпить травяной чай\n• Зажечь ароматную свечу\n• Послушать спокойную музыку с закрытыми глазами\n• Позвонить другу","copyBtn":"Скопировать план","shareBtn":"Поделиться","copiedToast":"План скопирован!","bridgeStressTitle":"Тест на стресс","bridgeStressDesc":"Проверьте, не из-за стресса ли вы тянетесь к телефону.","bridgeFutureTitle":"Я в будущем","bridgeFutureDesc":"Посмотрите, куда ведут сегодняшние решения.","bridgeBurnoutTitle":"Стресс или выгорание","bridgeBurnoutDesc":"Помогает понять, что ближе: временное напряжение или долгая усталость от работы.","discTitle":"Обратите внимание:","discText":"Инструмент помогает посмотреть на свои привычки. Вопросы составили мы сами, в исследованиях они не проверялись, не измеряют дофамин и не ставят диагноз. Не меняйте и не прекращайте приём лекарств из-за этого результата. Если привычка вредит сну, работе или отношениям, а остановиться не получается, поговорите со специалистом.","privacy":"Политика конфиденциальности","terms":"Условия","faqTitle":"Частые вопросы","faq1Q":"Убирает ли дофаминовое голодание дофамин из мозга?","faq1A":"Нет. Дофамин нужен для движения, мышления и мотивации, и отключить его нельзя. «Дофаминовый детокс» — это образное название перерыва от привычек, которые трудно остановить, например от бесконечной ленты.","faq2Q":"Чем отличаются быстрый и спокойный дофамин?","faq2A":"Это бытовые слова, а не медицинские термины. «Быстрый» — удовольствие без усилий, например короткие видео. «Спокойный» — то, что требует усилий, но потом кажется стоящим: спорт, чтение, творчество.","faq3Q":"Сколько это должно длиться?","faq3A":"Доказанного числа дней нет. Попробуйте один день, заметьте, когда тянетесь к телефону, и оставьте то изменение, которое помогло. Если привычка вредит работе, сну или отношениям, а остановиться не получается, поговорите со специалистом.","faq4Q":"Что делать, если очень тянет вернуться?","faq4A":"Выберите замену заранее: что-то на 5–10 минут, например умыться или медленно подышать, и что-то на 30 минут, например прогулка без телефона или уборка одного ящика.","refTitle":"Источники","storyBtn":"Сохранить картинку"},
    hi: {"kicker":"स्क्रीन की आदतों का प्लान","heroTitle":"डोपामिन डिटॉक्स: एक दिन का प्लान","heroLead":"दिन में जल्दी मिलने वाले डिजिटल मज़े और धीमे कामों की तुलना करें, फिर कम भटकाव वाला 24 घंटे का प्लान पाएँ।","chip1":"आदतों पर 8 सवाल","chip2":"जल्दी वाला और धीमा","chip3":"जवाब ब्राउज़र में ही रहते हैं","skip":"प्लान पर जाएँ","back":"← टूल","langLabel":"भाषा:","screenTitle":"रोज़ की आदतें","screenSub":"पिछले 2 हफ़्तों में ऐसा कितनी बार हुआ?","bannerCheapTitle":"1. जल्दी मिलने वाला मज़ा","bannerCheapDesc":"तुरंत अच्छा लगता है और मेहनत लगभग नहीं लगती।","bannerCompTitle":"2. मेहनत वाले काम","bannerCompDesc":"मेहनत लगती है, पर बाद में अच्छा लगता है।","q1":"1. लगातार स्क्रोल: रील या शॉर्ट्स सोचे हुए समय से ज़्यादा देखना।","q2":"2. दूसरी स्क्रीन: खाने, खेलने या काम के समय वीडियो या पॉडकास्ट चलते रहना।","q3":"3. नोटिफ़िकेशन: उठने के 5 मिनट के अंदर या बिना वजह फ़ोन देखना।","q4":"4. रात में स्क्रीन: बिस्तर में फ़ोन देखते हुए नींद टालना।","q5":"5. 30 मिनट से ज़्यादा बिना रुके ध्यान से काम करना या पढ़ना।","q6":"6. बिना ईयरफ़ोन के टहलना या कसरत करना।","q7":"7. बिना स्क्रीन के खाना बनाना और खाना।","q8":"8. बिना किसी डिवाइस के 10 मिनट या ज़्यादा शांत बैठना या डायरी लिखना।","badgeCheap":"जल्दी वाला","badgeComp":"धीमा","opt0":"कम ही (0)","opt1":"कभी-कभी (1)","opt2":"अक्सर (2)","opt3":"रोज़ (3)","calcBtn":"प्लान बनाएँ","resetBtn":"रीसेट करें","verdictBadge":"आपका नतीजा","titleSevere":"दिन का ज़्यादातर हिस्सा जल्दी वाले मज़े में जाता है","descSevere":"आपके जवाब स्क्रोल, नोटिफ़िकेशन और पीछे चलते वीडियो की ओर काफ़ी झुके हैं। इनके सामने शांत काम उबाऊ लग सकते हैं। नीचे के प्लान से एक बदलाव शुरू करें।","titleModerate":"जल्दी वाला और धीमा, दोनों बराबर के आसपास हैं","descModerate":"दोनों तरह की आदतें मिली-जुली हैं। नोटिफ़िकेशन आते रहें तो लंबा काम शुरू करना मुश्किल हो सकता है, इसलिए पहले बिना रुकावट का एक समय तय करें।","titleBalanced":"आपकी आदतें संतुलित लगती हैं","descBalanced":"आप स्क्रीन भी देखते हैं और धीमे कामों के लिए भी समय निकालते हैं। जो ठीक चल रहा है उसे जारी रखें।","specRatio":"जल्दी वाला और धीमा","specCheapLabel":"जल्दी वाला","specCompLabel":"धीमा","protocolHead":"24 घंटे का प्लान","t1Time":"08:00 - 10:00","t1Title":"बिना फ़ोन की सुबह","t1Desc":"उठने के बाद पहले 60 मिनट फ़ोन दूर रखें। पर्दे खोलें, पानी पिएँ और नाश्ता करें, फिर नोटिफ़िकेशन देखें।","t2Time":"13:00 - 14:00","t2Title":"शांत दोपहर का खाना","t2Desc":"फ़ोन, पॉडकास्ट या वीडियो के बिना खाएँ। खाने के स्वाद पर ध्यान दें।","t3Time":"17:30 - 18:30","t3Title":"बिना ईयरफ़ोन की सैर","t3Desc":"30 मिनट बिना ईयरफ़ोन के बाहर टहलें या कसरत करें और मन को घूमने दें।","t4Time":"21:00 - सोने तक","t4Title":"रात में स्क्रीन बंद","t4Desc":"डिवाइस दूसरे कमरे में चार्ज करें। रोशनी कम करें, फिर कुछ लिखें या काग़ज़ की किताब पढ़ें।","menuHead":"इसकी जगह क्या करें: “डोपामिन मेन्यू”","menuAppTitle":"🥗 छोटा (5–10 मिनट)","menuAppList":"• ठंडे पानी से मुँह धोना\n• 5 धीमी साँसें\n• कंधे और गर्दन खींचना\n• बाहर निकलना","menuEntreeTitle":"🍲 बड़ा (30–60 मिनट)","menuEntreeList":"• बिना ईयरफ़ोन के टहलना\n• खुद खाना बनाना\n• काग़ज़ की किताब पढ़ना\n• मेज़ या एक दराज़ साफ़ करना","menuDessertTitle":"🍰 मीठा (15 मिनट)","menuDessertList":"• आराम से हर्बल चाय पीना\n• खुशबूदार मोमबत्ती जलाना\n• आँखें बंद करके हल्का संगीत सुनना\n• दोस्त को फ़ोन करना","copyBtn":"प्लान कॉपी करें","shareBtn":"शेयर करें","copiedToast":"प्लान कॉपी हो गया!","bridgeStressTitle":"तनाव जाँच","bridgeStressDesc":"देखें कि कहीं तनाव की वजह से तो आप फ़ोन नहीं उठाते।","bridgeFutureTitle":"भविष्य का मैं","bridgeFutureDesc":"देखें कि आज के फ़ैसले कहाँ ले जाते हैं।","bridgeBurnoutTitle":"तनाव या बर्नआउट","bridgeBurnoutDesc":"देखें कि यह थोड़े समय का तनाव है या काम की लंबी थकान।","discTitle":"ध्यान दें:","discText":"यह टूल अपनी आदतें देखने के लिए है। सवाल हमने खुद बनाए हैं, इन्हें किसी अध्ययन में परखा नहीं गया है, और ये डोपामिन नहीं माप सकते या बीमारी नहीं बता सकते। इस नतीजे की वजह से कोई दवा न बदलें और न बंद करें। अगर कोई आदत नींद, काम या रिश्तों को नुकसान पहुँचा रही है और आप रुक नहीं पा रहे, तो विशेषज्ञ से बात करें।","privacy":"गोपनीयता नीति","terms":"शर्तें","faqTitle":"अक्सर पूछे जाने वाले सवाल","faq1Q":"क्या डोपामिन फ़ास्टिंग से दिमाग़ का डोपामिन खत्म हो जाता है?","faq1A":"नहीं। चलने, सोचने और प्रेरणा के लिए डोपामिन ज़रूरी है और इसे बंद नहीं किया जा सकता। “डोपामिन डिटॉक्स” बस एक कहने का तरीका है: ऐसी आदतों से थोड़ा विराम जिन्हें रोकना मुश्किल है, जैसे लगातार स्क्रोल करना।","faq2Q":"जल्दी वाले और धीमे डोपामिन में क्या फ़र्क है?","faq2A":"ये रोज़मर्रा के शब्द हैं, मेडिकल शब्द नहीं। “जल्दी वाला” यानी बिना मेहनत का तुरंत मज़ा, जैसे छोटे वीडियो। “धीमा” यानी जिसमें मेहनत लगे पर बाद में अच्छा लगे, जैसे कसरत, पढ़ना या कुछ बनाना।","faq3Q":"इसे कितने दिन करना चाहिए?","faq3A":"दिनों की कोई साबित संख्या नहीं है। एक दिन आज़माएँ, देखें कि आप फ़ोन कब उठाते हैं, और जो बदलाव काम आया उसे रखें। अगर कोई आदत काम, नींद या रिश्तों को नुकसान पहुँचा रही है और आप रुक नहीं पा रहे, तो विशेषज्ञ से बात करें।","faq4Q":"बहुत मन करे तो क्या करें?","faq4A":"पहले से तय करें कि उसकी जगह क्या करेंगे: 5–10 मिनट के लिए मुँह धोना या धीमी साँस लेना, और 30 मिनट के लिए बिना फ़ोन के टहलना या एक दराज़ साफ़ करना।","refTitle":"संदर्भ","storyBtn":"तस्वीर सेव करें"},
    id: {"kicker":"RENCANA KEBIASAAN LAYAR","heroTitle":"Detoks Dopamin: Rencana Satu Hari","heroLead":"Bandingkan kesenangan digital yang cepat dengan kegiatan yang lebih pelan, lalu dapatkan rencana 24 jam dengan lebih sedikit gangguan.","chip1":"8 pertanyaan tentang kebiasaan","chip2":"Cepat dan pelan","chip3":"Jawaban tetap di peramban","skip":"Langsung ke rencana","back":"← Daftar alat","langLabel":"Bahasa:","screenTitle":"Kebiasaan sehari-hari","screenSub":"Seberapa sering ini terjadi dalam 2 minggu terakhir?","bannerCheapTitle":"1. Kesenangan cepat","bannerCheapDesc":"Langsung terasa enak dan hampir tanpa usaha.","bannerCompTitle":"2. Kegiatan yang butuh usaha","bannerCompDesc":"Butuh usaha, tetapi terasa berharga sesudahnya.","q1":"1. Scroll tanpa henti: menonton video pendek lebih lama dari rencana.","q2":"2. Layar kedua: video atau podcast terus menyala saat makan, bermain, atau bekerja.","q3":"3. Notifikasi: membuka ponsel dalam 5 menit setelah bangun atau tanpa alasan.","q4":"4. Layar malam hari: bermain ponsel di tempat tidur dan menunda tidur.","q5":"5. Bekerja atau membaca dengan fokus lebih dari 30 menit tanpa terputus.","q6":"6. Berjalan atau berolahraga tanpa earphone.","q7":"7. Memasak dan makan tanpa layar.","q8":"8. Duduk tenang 10 menit atau lebih, atau menulis jurnal, tanpa perangkat.","badgeCheap":"Cepat","badgeComp":"Pelan","opt0":"Jarang (0)","opt1":"Kadang (1)","opt2":"Sering (2)","opt3":"Setiap hari (3)","calcBtn":"Buat rencana","resetBtn":"Ulang","verdictBadge":"HASIL ANDA","titleSevere":"Kesenangan cepat mengisi sebagian besar hari Anda","descSevere":"Jawaban Anda condong ke scroll, notifikasi, dan video latar. Di sampingnya, kegiatan tenang bisa terasa membosankan. Mulailah dengan satu perubahan dari rencana ini.","titleModerate":"Cepat dan pelan hampir seimbang","descModerate":"Kesenangan cepat dan kegiatan pelan bercampur. Jika notifikasi terus datang, tugas panjang bisa sulit dimulai, jadi sisihkan dulu satu waktu tanpa gangguan.","titleBalanced":"Kebiasaan Anda tampak seimbang","descBalanced":"Anda punya waktu layar dan juga kegiatan yang lebih pelan. Pertahankan yang cocok untuk Anda.","specRatio":"Cepat dan pelan","specCheapLabel":"Cepat","specCompLabel":"Pelan","protocolHead":"Rencana 24 jam","t1Time":"08:00 - 10:00","t1Title":"Pagi tanpa ponsel","t1Desc":"Jauhkan ponsel selama 60 menit pertama. Buka tirai, minum air, dan sarapan sebelum melihat notifikasi.","t2Time":"13:00 - 14:00","t2Title":"Makan siang yang tenang","t2Desc":"Makan tanpa ponsel, podcast, atau video. Perhatikan rasa dan tekstur makanan.","t3Time":"17:30 - 18:30","t3Title":"Jalan tanpa earphone","t3Desc":"Berjalan atau berolahraga di luar selama 30 menit tanpa earphone dan biarkan pikiran mengalir.","t4Time":"21:00 - tidur","t4Title":"Malam tanpa layar","t4Desc":"Isi daya perangkat di ruangan lain. Redupkan lampu, lalu tulis beberapa baris atau baca buku cetak.","menuHead":"Pengganti yang bisa dilakukan: “menu dopamin”","menuAppTitle":"🥗 Pembuka (5–10 menit)","menuAppList":"• Membasuh muka dengan air dingin\n• 5 napas pelan\n• Meregangkan bahu dan leher\n• Keluar rumah sebentar","menuEntreeTitle":"🍲 Utama (30–60 menit)","menuEntreeList":"• Jalan tanpa earphone\n• Memasak sendiri\n• Membaca buku cetak\n• Merapikan meja atau satu laci","menuDessertTitle":"🍰 Penutup (15 menit)","menuDessertList":"• Minum teh herbal pelan-pelan\n• Menyalakan lilin wangi\n• Mendengar musik lembut sambil memejamkan mata\n• Menelepon teman","copyBtn":"Salin rencana","shareBtn":"Bagikan","copiedToast":"Rencana disalin!","bridgeStressTitle":"Cek stres","bridgeStressDesc":"Lihat apakah stres menjadi salah satu alasan Anda mengambil ponsel.","bridgeFutureTitle":"Diri di masa depan","bridgeFutureDesc":"Lihat ke mana keputusan hari ini membawa Anda.","bridgeBurnoutTitle":"Stres atau burnout","bridgeBurnoutDesc":"Lihat mana yang lebih dekat: tegang sementara atau lelah kerja yang lama.","discTitle":"Harap diperhatikan:","discText":"Alat ini untuk melihat kebiasaan Anda sendiri. Pertanyaannya buatan kami, belum diuji dalam penelitian, dan tidak bisa mengukur dopamin atau mendiagnosis apa pun. Jangan mengubah atau menghentikan obat karena hasil ini. Jika suatu kebiasaan merusak tidur, pekerjaan, atau hubungan dan Anda tidak bisa berhenti, bicaralah dengan tenaga profesional.","privacy":"Kebijakan Privasi","terms":"Ketentuan","faqTitle":"Pertanyaan umum","faq1Q":"Apakah puasa dopamin menghilangkan dopamin dari otak?","faq1A":"Tidak. Dopamin dibutuhkan untuk bergerak, berpikir, dan punya motivasi, dan tidak bisa dimatikan. “Detoks dopamin” hanyalah kiasan untuk beristirahat dari kebiasaan yang sulit dihentikan, seperti scroll tanpa henti.","faq2Q":"Apa beda dopamin murah dan dopamin majemuk?","faq2A":"Itu istilah sehari-hari, bukan istilah medis. “Murah” berarti kesenangan cepat tanpa usaha, seperti video pendek. “Majemuk” berarti hal yang butuh usaha tetapi terasa berharga sesudahnya, seperti olahraga, membaca, atau membuat sesuatu.","faq3Q":"Berapa lama sebaiknya dilakukan?","faq3A":"Tidak ada jumlah hari yang terbukti. Coba satu hari, perhatikan kapan Anda mengambil ponsel, dan pertahankan perubahan yang membantu. Jika suatu kebiasaan merusak pekerjaan, tidur, atau hubungan dan Anda tidak bisa berhenti, bicaralah dengan tenaga profesional.","faq4Q":"Bagaimana jika keinginannya kuat?","faq4A":"Tentukan pengganti lebih dulu: sesuatu untuk 5–10 menit, seperti membasuh muka atau bernapas pelan, dan sesuatu untuk 30 menit, seperti berjalan tanpa ponsel atau merapikan satu laci.","refTitle":"Referensi","storyBtn":"Simpan gambar"},
    tr: {"kicker":"EKRAN ALIŞKANLIĞI PLANI","heroTitle":"Dopamin Detoksu: Bir Günlük Plan","heroLead":"Gününüzdeki hızlı dijital keyiflerle daha yavaş uğraşları karşılaştırın, sonra dikkatinizi daha az dağıtan 24 saatlik bir plan alın.","chip1":"Alışkanlıklar hakkında 8 soru","chip2":"Hızlı ve yavaş","chip3":"Yanıtlar tarayıcıda kalır","skip":"Plana geç","back":"← Araçlar","langLabel":"Dil:","screenTitle":"Günlük alışkanlıklar","screenSub":"Son 2 haftada bunlar ne sıklıkta oldu?","bannerCheapTitle":"1. Hızlı keyifler","bannerCheapDesc":"Hemen iyi hissettirir, neredeyse hiç çaba istemez.","bannerCompTitle":"2. Çaba isteyen uğraşlar","bannerCompDesc":"Çaba ister ama sonrasında değdiğini hissettirir.","q1":"1. Sonsuz kaydırma: kısa videoları planladığımdan uzun izlemek.","q2":"2. İkinci ekran: yemekte, oyunda ya da işte arka planda video veya podcast açık tutmak.","q3":"3. Bildirimler: uyandıktan sonraki 5 dakika içinde ya da nedensiz telefona bakmak.","q4":"4. Gece ekranı: yatakta telefona bakıp uykuyu ertelemek.","q5":"5. 30 dakikadan uzun süre bölünmeden çalışmak ya da okumak.","q6":"6. Kulaklıksız yürümek ya da spor yapmak.","q7":"7. Ekransız yemek hazırlamak ve yemek.","q8":"8. Cihaz olmadan 10 dakika ya da daha uzun sessizce oturmak veya günlük yazmak.","badgeCheap":"Hızlı","badgeComp":"Yavaş","opt0":"Nadiren (0)","opt1":"Bazen (1)","opt2":"Sık (2)","opt3":"Her gün (3)","calcBtn":"Planı hazırla","resetBtn":"Sıfırla","verdictBadge":"SONUCUNUZ","titleSevere":"Hızlı keyifler gününüzün çoğunu kaplıyor","descSevere":"Yanıtlarınız kaydırma, bildirim ve arka plan videolarına belirgin biçimde kayıyor. Bunların yanında sakin işler sıkıcı gelebilir. Aşağıdaki plandan tek bir değişiklikle başlayın.","titleModerate":"Hızlı ve yavaş birbirine yakın","descModerate":"Hızlı keyiflerle yavaş uğraşlar karışık. Bildirimler sürerken uzun bir işe başlamak zor olabilir, önce bölünmeyeceğiniz bir zaman ayırın.","titleBalanced":"Alışkanlıklarınız dengeli görünüyor","descBalanced":"Hem ekran zamanınız hem de yavaş uğraşlarınız var. Size iyi gelenleri sürdürün.","specRatio":"Hızlı ve yavaş","specCheapLabel":"Hızlı","specCompLabel":"Yavaş","protocolHead":"24 saatlik plan","t1Time":"08:00 - 10:00","t1Title":"Telefonsuz sabah","t1Desc":"İlk 60 dakika telefonu uzakta tutun. Perdeleri açın, su için ve kahvaltı edin, bildirimlere sonra bakın.","t2Time":"13:00 - 14:00","t2Title":"Sakin öğle yemeği","t2Desc":"Telefon, podcast ya da video olmadan yiyin. Yemeğin tadına ve dokusuna dikkat edin.","t3Time":"17:30 - 18:30","t3Title":"Kulaklıksız yürüyüş","t3Desc":"Kulaklık takmadan 30 dakika dışarıda yürüyün ya da spor yapın, düşüncelerinizi serbest bırakın.","t4Time":"21:00 - uyku","t4Title":"Ekransız akşam","t4Desc":"Cihazları başka odada şarj edin. Işığı kısın, birkaç satır yazın ya da basılı bir kitap okuyun.","menuHead":"Yerine ne yapılabilir: “dopamin menüsü”","menuAppTitle":"🥗 Başlangıç (5–10 dk)","menuAppList":"• Yüzü soğuk suyla yıkamak\n• 5 yavaş nefes\n• Omuz ve boynu esnetmek\n• Dışarı çıkmak","menuEntreeTitle":"🍲 Ana yemek (30–60 dk)","menuEntreeList":"• Kulaklıksız yürümek\n• Kendi yemeğini pişirmek\n• Basılı kitap okumak\n• Masayı ya da bir çekmeceyi toplamak","menuDessertTitle":"🍰 Tatlı (15 dk)","menuDessertList":"• Yavaşça bitki çayı içmek\n• Kokulu mum yakmak\n• Gözler kapalı sakin müzik dinlemek\n• Bir arkadaşı aramak","copyBtn":"Planı kopyala","shareBtn":"Paylaş","copiedToast":"Plan kopyalandı!","bridgeStressTitle":"Stres testi","bridgeStressDesc":"Telefona uzanmanızda stresin payı var mı bakın.","bridgeFutureTitle":"Gelecekteki ben","bridgeFutureDesc":"Bugünkü kararların sizi nereye götürdüğüne bakın.","bridgeBurnoutTitle":"Stres mi tükenmişlik mi","bridgeBurnoutDesc":"Hangisine yakın olduğuna bakın: geçici gerginlik mi, uzun süren iş yorgunluğu mu?","discTitle":"Lütfen dikkat:","discText":"Bu araç kendi alışkanlıklarınıza bakmanız içindir. Soruları biz hazırladık, bir araştırmada denenmedi, dopamini ölçemez ve tanı koyamaz. Bu sonuç yüzünden ilacınızı değiştirmeyin ya da bırakmayın. Bir alışkanlık uykunuza, işinize ya da ilişkilerinize zarar veriyor ve duramıyorsanız bir uzmanla görüşün.","privacy":"Gizlilik Politikası","terms":"Şartlar","faqTitle":"Sık sorulan sorular","faq1Q":"Dopamin orucu beyindeki dopamini yok eder mi?","faq1A":"Hayır. Dopamin hareket, düşünme ve motivasyon için gereklidir ve kapatılamaz. “Dopamin detoksu”, sonsuz kaydırma gibi bırakması zor alışkanlıklara ara vermek için kullanılan bir benzetmedir.","faq2Q":"Hızlı ve yavaş dopamin arasındaki fark nedir?","faq2A":"Bunlar günlük sözlerdir, tıbbi terim değildir. “Hızlı”, kısa videolar gibi çabasız ve anlık keyiftir. “Yavaş”, spor, okuma ya da bir şey üretmek gibi çaba isteyen ama sonrasında değdiğini hissettiren şeylerdir.","faq3Q":"Ne kadar sürmeli?","faq3A":"Kanıtlanmış bir gün sayısı yok. Bir gün deneyin, telefona ne zaman uzandığınızı fark edin ve işe yarayan değişikliği koruyun. Bir alışkanlık işinize, uykunuza ya da ilişkilerinize zarar veriyor ve duramıyorsanız bir uzmanla görüşün.","faq4Q":"Canım çok çekerse ne yapayım?","faq4A":"Yerine koyacaklarınızı önceden seçin: 5–10 dakika için yüz yıkamak ya da yavaş nefes almak, 30 dakika için telefonsuz yürüyüş ya da bir çekmeceyi toplamak.","refTitle":"Kaynaklar","storyBtn":"Görseli kaydet"},
    en: {"kicker":"SCREEN HABIT PLANNER","chip1":"8 questions about habits","heroLead":"Compare quick digital rewards with slower activities in your day, then get a 24-hour plan with fewer distractions.","bannerCheapDesc":"Quick rewards that take almost no effort.","bannerCompDesc":"Things that take effort and feel worthwhile afterwards.","verdictBadge":"YOUR RESULT","titleSevere":"Quick rewards take up most of your day","descSevere":"Your answers lean strongly toward scrolling, alerts and background video. Quieter tasks may feel dull next to them. Start with one change from the plan below.","descModerate":"Quick rewards and slower activities are mixed. Starting a longer task may feel hard when alerts keep coming, so protect one block of time first.","titleBalanced":"Your habits look balanced","descBalanced":"You make room for slower activities as well as screens. Keep the parts that work for you.","t1Title":"Phone-free morning","t1Desc":"Keep the phone away for the first 60 minutes after waking. Open the curtains, drink some water and have breakfast before you check alerts.","t2Desc":"Eat lunch without your phone, podcasts or video. Notice the taste and texture of the food.","t3Desc":"Walk or exercise outdoors for 30 minutes without headphones and let your thoughts wander.","t4Desc":"Charge your devices in another room. Dim the lights, then write a few lines or read a paper book.","menuHead":"Things to do instead: a \"dopamine menu\"","bridgeStressDesc":"See whether stress is part of why you reach for your phone.","discTitle":"Please note:","discText":"This planner is for looking at your own habits. The questions are our own, have not been tested in a study and cannot measure dopamine or diagnose anything. Do not change or stop medicine because of this result. If a habit harms your sleep, work or relationships and you cannot stop, talk to a professional.","storyBtn":"Save image"},
    ko: {"kicker":"화면 습관 플래너","chip1":"습관에 대한 질문 8개","heroLead":"하루 중 빠른 디지털 재미와 천천히 즐기는 활동의 비율을 비교하고, 방해가 적은 24시간 계획을 만들어 보세요.","bannerCheapDesc":"거의 힘들이지 않고 바로 얻는 재미입니다.","bannerCompDesc":"힘이 들지만 하고 나면 보람 있는 활동입니다.","verdictBadge":"나의 결과","titleSevere":"빠른 재미가 하루의 대부분을 차지해요","descSevere":"스크롤, 알림, 틀어 둔 영상 쪽으로 답이 많이 기울었습니다. 그에 비해 조용한 일이 지루하게 느껴질 수 있어요. 아래 계획에서 한 가지만 먼저 바꿔 보세요.","descModerate":"빠른 재미와 천천히 즐기는 활동이 섞여 있습니다. 알림이 계속 오면 긴 일을 시작하기 어려울 수 있으니, 방해받지 않는 시간부터 하나 정해 보세요.","titleBalanced":"습관이 균형 있어 보여요","descBalanced":"화면을 보는 시간과 천천히 즐기는 활동이 모두 있습니다. 지금 잘 맞는 부분을 이어 가세요.","t1Title":"휴대폰 없는 아침","t1Desc":"일어난 뒤 60분은 휴대폰을 멀리 두세요. 커튼을 열고 물을 마시고 아침을 먹은 다음 알림을 확인하세요.","t2Desc":"휴대폰, 팟캐스트, 영상 없이 점심을 드세요. 음식의 맛과 식감을 느껴 보세요.","t3Desc":"이어폰 없이 30분 동안 밖에서 걷거나 운동하며 생각이 흘러가게 두세요.","t4Desc":"기기는 다른 방에서 충전하세요. 조명을 낮추고 몇 줄 적거나 종이책을 읽어 보세요.","menuHead":"대신 할 수 있는 일, '도파민 메뉴'","bridgeStressDesc":"스트레스 때문에 휴대폰을 찾는 것은 아닌지 확인해 보세요.","discTitle":"알아 두세요:","discText":"내 습관을 돌아보는 도구입니다. 질문은 직접 만든 것으로 연구에서 검증되지 않았고, 도파민을 측정하거나 무엇을 진단하지 못합니다. 이 결과 때문에 먹던 약을 바꾸거나 끊지 마세요. 습관이 잠, 일, 관계를 해치는데 멈추기 어렵다면 전문가와 상담하세요.","storyBtn":"이미지 저장"},
    ja: {"kicker":"スクリーン習慣プランナー","chip1":"習慣についての8つの質問","heroLead":"すぐ手に入るデジタルの楽しみと、時間をかける活動の割合を比べ、気が散りにくい24時間の計画を作ります。","bannerCheapDesc":"ほとんど手間をかけずに、すぐ得られる楽しみです。","bannerCompDesc":"手間はかかるけれど、あとで満足できる活動です。","verdictBadge":"あなたの結果","titleSevere":"すぐ手に入る楽しみが1日の多くを占めています","descSevere":"スクロール、通知、流し見の動画に答えが大きく寄っています。そのぶん静かな作業が退屈に感じられるかもしれません。下の計画から1つだけ変えてみましょう。","descModerate":"すぐ手に入る楽しみと時間をかける活動が混ざっています。通知が続くと長い作業を始めにくいので、まず邪魔の入らない時間を1つ決めましょう。","titleBalanced":"習慣のバランスがとれています","descBalanced":"画面を見る時間も、時間をかける活動もあります。今うまくいっていることを続けましょう。","t1Title":"スマホなしの朝","t1Desc":"起きてから60分はスマホを離しておきます。カーテンを開け、水を飲み、朝食をとってから通知を見ましょう。","t2Desc":"スマホ、ポッドキャスト、動画なしで昼食をとり、味や食感に注意を向けます。","t3Desc":"イヤホンなしで30分、外を歩くか運動し、考えが浮かぶままにします。","t4Desc":"端末は別の部屋で充電します。照明を落とし、数行書くか紙の本を読みましょう。","menuHead":"代わりにできること「ドーパミンメニュー」","bridgeStressDesc":"ストレスがスマホに手が伸びる理由になっていないか確認しましょう。","discTitle":"ご注意:","discText":"自分の習慣を振り返るためのツールです。質問は独自に作ったもので、研究で検証されておらず、ドーパミンの測定や診断はできません。この結果を理由に薬を変えたりやめたりしないでください。習慣が睡眠、仕事、人間関係を損ない、やめられないときは専門家に相談してください。","faqTitle":"よくある質問","faq1Q":"ドーパミン断ちで脳のドーパミンはなくなりますか？","faq1A":"いいえ。ドーパミンは動くこと、考えること、やる気に必要で、止めることはできません。「ドーパミンデトックス」は、終わりのないスクロールなど、やめにくい習慣から少し離れることのたとえです。","faq2Q":"「安いドーパミン」と「複利のドーパミン」の違いは？","faq2A":"医学用語ではなく、日常的な呼び方です。「安い」は短い動画のように手間なくすぐ楽しめるもの、「複利」は運動や読書、ものづくりのように、手間はかかるがあとで満足できるものを指します。","faq3Q":"どのくらい続ければよいですか？","faq3A":"効果が証明された日数はありません。まず1日試し、いつスマホに手が伸びるかを見て、役に立った変化を1つ残しましょう。習慣が仕事、睡眠、人間関係を損ない、やめられないときは専門家に相談してください。","faq4Q":"我慢できなくなったらどうしますか？","faq4A":"代わりにすることを先に決めておきます。5〜10分なら顔を洗う、ゆっくり呼吸する。30分ならスマホを持たずに散歩する、引き出しを1つ片づける、などです。","refTitle":"参考文献","storyBtn":"画像を保存"},
    zh: {"kicker":"屏幕习惯计划","chip1":"8个关于习惯的问题","heroLead":"比较一天里快速的数字娱乐和需要慢慢来的活动，然后得到一份干扰更少的24小时计划。","bannerCheapDesc":"几乎不费力、马上就能得到的乐趣。","bannerCompDesc":"需要花力气、做完会觉得值得的事。","verdictBadge":"你的结果","titleSevere":"快速娱乐占了一天的大部分","descSevere":"你的回答明显偏向刷视频、看通知和播放背景视频。相比之下，安静的事可能显得无聊。先从下面的计划里改一件事。","descModerate":"快速娱乐和慢活动混在一起。通知不断时，可能很难开始较长的任务，先留出一段不被打扰的时间。","titleBalanced":"你的习惯比较平衡","descBalanced":"你既有看屏幕的时间，也有慢下来的活动。保持适合你的部分就好。","t1Title":"不看手机的早晨","t1Desc":"起床后60分钟把手机放远一点。拉开窗帘，喝点水，吃完早餐再看通知。","t2Desc":"吃午饭时不看手机、不听播客、不看视频，留意食物的味道和口感。","t3Desc":"不戴耳机，在户外走路或运动30分钟，让思绪自由来去。","t4Desc":"把设备放到别的房间充电。调暗灯光，写几行字或读一本纸质书。","menuHead":"可以替代的事：“多巴胺菜单”","bridgeStressDesc":"看看压力是不是你想拿起手机的原因之一。","discTitle":"请注意：","discText":"这个工具用来回顾自己的习惯。问题是我们自己写的，没有经过研究验证，不能测量多巴胺，也不能作出诊断。不要因为这个结果更改或停用药物。如果某个习惯影响睡眠、工作或关系，而你又停不下来，请咨询专业人士。","storyBtn":"保存图片"},
    es: {"kicker":"PLAN PARA TUS HÁBITOS DE PANTALLA","chip1":"8 preguntas sobre hábitos","heroLead":"Compara las recompensas digitales rápidas con las actividades más lentas de tu día y obtén un plan de 24 horas con menos distracciones.","bannerCheapDesc":"Recompensas rápidas que casi no cuestan esfuerzo.","bannerCompDesc":"Cosas que cuestan esfuerzo y después valen la pena.","verdictBadge":"TU RESULTADO","titleSevere":"Las recompensas rápidas ocupan casi todo tu día","descSevere":"Tus respuestas se inclinan mucho hacia el scroll, los avisos y los vídeos de fondo. A su lado, lo tranquilo puede parecer aburrido. Empieza por un solo cambio del plan.","descModerate":"Mezclas recompensas rápidas y actividades lentas. Con avisos constantes puede costar empezar algo largo, así que reserva primero un rato sin interrupciones.","titleBalanced":"Tus hábitos parecen equilibrados","descBalanced":"Tienes tiempo de pantalla y también actividades lentas. Mantén lo que te funciona.","t1Title":"Mañana sin móvil","t1Desc":"Deja el móvil lejos los primeros 60 minutos. Abre las cortinas, bebe agua y desayuna antes de mirar los avisos.","t2Desc":"Come sin móvil, pódcast ni vídeos. Fíjate en el sabor y la textura.","t3Desc":"Camina o haz ejercicio al aire libre 30 minutos sin auriculares y deja vagar la mente.","t4Desc":"Carga los aparatos en otra habitación. Baja la luz y escribe unas líneas o lee un libro en papel.","menuHead":"Qué hacer en su lugar: un «menú de dopamina»","bridgeStressDesc":"Mira si el estrés es parte de por qué buscas el móvil.","discTitle":"Ten en cuenta:","discText":"Sirve para observar tus propios hábitos. Las preguntas son nuestras, no se han probado en un estudio y no miden la dopamina ni diagnostican nada. No cambies ni dejes ningún medicamento por este resultado. Si un hábito daña tu sueño, trabajo o relaciones y no puedes parar, habla con un profesional.","faqTitle":"Preguntas frecuentes","faq1Q":"¿El ayuno de dopamina elimina la dopamina del cerebro?","faq1A":"No. La dopamina hace falta para moverse, pensar y tener motivación, y no se puede apagar. «Detox de dopamina» es una forma de hablar de tomarse un descanso de hábitos difíciles de parar, como el scroll sin fin.","faq2Q":"¿Qué diferencia hay entre dopamina barata y compuesta?","faq2A":"Son nombres cotidianos, no términos médicos. «Barata» son recompensas rápidas sin esfuerzo, como los vídeos cortos. «Compuesta» son cosas que cuestan pero luego valen la pena, como el ejercicio, la lectura o crear algo.","faq3Q":"¿Cuánto debe durar?","faq3A":"No hay un número de días demostrado. Prueba un día, fíjate en cuándo buscas el móvil y conserva el cambio que te ayudó. Si un hábito daña tu trabajo, sueño o relaciones y no puedes parar, habla con un profesional.","faq4Q":"¿Qué hago con las ganas fuertes de volver?","faq4A":"Decide antes los sustitutos: algo de 5 a 10 minutos, como lavarte la cara o respirar despacio, y algo de 30 minutos, como pasear sin móvil u ordenar un cajón.","refTitle":"Referencias","storyBtn":"Guardar imagen"},
    pt: {"kicker":"PLANO PARA HÁBITOS DE TELA","chip1":"8 perguntas sobre hábitos","heroLead":"Compare as recompensas digitais rápidas com as atividades mais lentas do seu dia e receba um plano de 24 horas com menos distrações.","bannerCheapDesc":"Recompensas rápidas que quase não exigem esforço.","bannerCompDesc":"Coisas que exigem esforço e depois valem a pena.","verdictBadge":"SEU RESULTADO","titleSevere":"As recompensas rápidas ocupam quase todo o seu dia","descSevere":"Suas respostas pendem muito para rolagem, alertas e vídeos de fundo. Perto disso, tarefas calmas podem parecer sem graça. Comece com uma só mudança do plano.","descModerate":"Há uma mistura de recompensas rápidas e atividades lentas. Com alertas o tempo todo, pode ser difícil começar algo longo, então reserve primeiro um período sem interrupções.","titleBalanced":"Seus hábitos parecem equilibrados","descBalanced":"Você tem tempo de tela e também atividades lentas. Mantenha o que funciona para você.","t1Title":"Manhã sem celular","t1Desc":"Deixe o celular longe nos primeiros 60 minutos. Abra as cortinas, beba água e tome café antes de ver os alertas.","t2Desc":"Almoce sem celular, podcast ou vídeo. Perceba o sabor e a textura da comida.","t3Desc":"Caminhe ou se exercite ao ar livre por 30 minutos sem fones e deixe a mente vagar.","t4Desc":"Carregue os aparelhos em outro cômodo. Diminua a luz e escreva algumas linhas ou leia um livro em papel.","menuHead":"O que fazer no lugar: um “menu de dopamina”","bridgeStressDesc":"Veja se o estresse é parte do motivo de você pegar o celular.","discTitle":"Atenção:","discText":"Serve para observar seus próprios hábitos. As perguntas são nossas, não foram testadas em estudos e não medem dopamina nem fazem diagnóstico. Não mude nem pare nenhum remédio por causa deste resultado. Se um hábito prejudica seu sono, trabalho ou relações e você não consegue parar, fale com um profissional.","faqTitle":"Perguntas frequentes","faq1Q":"O jejum de dopamina elimina a dopamina do cérebro?","faq1A":"Não. A dopamina é necessária para se mover, pensar e ter motivação, e não dá para desligá-la. “Detox de dopamina” é um jeito de falar em dar um tempo de hábitos difíceis de parar, como a rolagem sem fim.","faq2Q":"Qual a diferença entre dopamina barata e composta?","faq2A":"São nomes do dia a dia, não termos médicos. “Barata” são recompensas rápidas sem esforço, como vídeos curtos. “Composta” são coisas que exigem esforço, mas valem a pena depois, como exercício, leitura ou criar algo.","faq3Q":"Quanto tempo deve durar?","faq3A":"Não há um número de dias comprovado. Tente um dia, note quando você pega o celular e mantenha a mudança que ajudou. Se um hábito prejudica seu trabalho, sono ou relações e você não consegue parar, fale com um profissional.","faq4Q":"E quando a vontade fica forte?","faq4A":"Escolha os substitutos antes: algo de 5 a 10 minutos, como lavar o rosto ou respirar devagar, e algo de 30 minutos, como caminhar sem celular ou arrumar uma gaveta.","refTitle":"Referências","storyBtn":"Salvar imagem"},
    de: {"kicker":"PLANER FÜR BILDSCHIRMGEWOHNHEITEN","chip1":"8 Fragen zu Gewohnheiten","heroLead":"Vergleiche schnelle digitale Belohnungen mit langsameren Tätigkeiten und erhalte einen 24-Stunden-Plan mit weniger Ablenkung.","bannerCheapDesc":"Schnelle Belohnungen, die fast keine Mühe kosten.","bannerCompDesc":"Dinge, die Mühe kosten und sich danach lohnend anfühlen.","verdictBadge":"DEIN ERGEBNIS","titleSevere":"Schnelle Belohnungen füllen den größten Teil deines Tages","descSevere":"Deine Antworten gehen stark in Richtung Scrollen, Benachrichtigungen und Videos nebenbei. Ruhige Aufgaben können dagegen langweilig wirken. Beginne mit einer Änderung aus dem Plan.","descModerate":"Schnelle Belohnungen und langsamere Tätigkeiten mischen sich. Bei ständigen Benachrichtigungen fällt der Start in lange Aufgaben oft schwer. Schütze zuerst einen Zeitblock.","titleBalanced":"Deine Gewohnheiten wirken ausgeglichen","descBalanced":"Du hast Bildschirmzeit und auch langsamere Tätigkeiten. Behalte bei, was dir guttut.","t1Title":"Morgen ohne Handy","t1Desc":"Lass das Handy in den ersten 60 Minuten weg. Öffne die Vorhänge, trink etwas Wasser und frühstücke, bevor du Nachrichten ansiehst.","t2Desc":"Iss ohne Handy, Podcast oder Video zu Mittag. Achte auf Geschmack und Konsistenz.","t3Desc":"Geh 30 Minuten ohne Kopfhörer nach draußen und lass die Gedanken schweifen.","t4Desc":"Lade deine Geräte in einem anderen Zimmer. Dimme das Licht und schreib ein paar Zeilen oder lies ein gedrucktes Buch.","menuHead":"Was du stattdessen tun kannst: ein „Dopamin-Menü“","bridgeStressDesc":"Prüfe, ob Stress ein Grund ist, warum du zum Handy greifst.","discTitle":"Bitte beachten:","discText":"Der Planer hilft dir, deine Gewohnheiten anzusehen. Die Fragen stammen von uns, wurden nicht in einer Studie geprüft und können weder Dopamin messen noch etwas diagnostizieren. Ändere oder beende wegen dieses Ergebnisses keine Medikamente. Wenn eine Gewohnheit Schlaf, Arbeit oder Beziehungen schadet und du nicht aufhören kannst, sprich mit einer Fachperson.","faqTitle":"Häufige Fragen","faq1Q":"Entfernt Dopaminfasten das Dopamin aus dem Gehirn?","faq1A":"Nein. Dopamin wird für Bewegung, Denken und Motivation gebraucht und lässt sich nicht abschalten. „Dopamin-Detox“ ist ein Bild für eine Pause von Gewohnheiten, die schwer zu stoppen sind, etwa endloses Scrollen.","faq2Q":"Was ist der Unterschied zwischen billigem und nachhaltigem Dopamin?","faq2A":"Das sind Alltagsbegriffe, keine medizinischen. „Billig“ meint schnelle Belohnungen ohne Mühe, etwa kurze Videos. „Nachhaltig“ meint Dinge, die Mühe kosten und sich danach lohnen, etwa Sport, Lesen oder etwas selbst machen.","faq3Q":"Wie lange sollte es dauern?","faq3A":"Es gibt keine belegte Zahl von Tagen. Versuch einen Tag, achte darauf, wann du zum Handy greifst, und behalte die Änderung, die geholfen hat. Wenn eine Gewohnheit Arbeit, Schlaf oder Beziehungen schadet und du nicht aufhören kannst, sprich mit einer Fachperson.","faq4Q":"Was tun, wenn der Drang stark wird?","faq4A":"Leg Ersatz vorher fest: etwas für 5 bis 10 Minuten, etwa Gesicht waschen oder langsam atmen, und etwas für 30 Minuten, etwa ein Spaziergang ohne Handy oder eine Schublade aufräumen.","refTitle":"Quellen","storyBtn":"Bild speichern"},
    fr: {"kicker":"PLAN POUR VOS HABITUDES D’ÉCRAN","chip1":"8 questions sur vos habitudes","heroLead":"Comparez les récompenses numériques rapides et les activités plus lentes de votre journée, puis obtenez un plan de 24 heures avec moins de distractions.","bannerCheapDesc":"Des récompenses rapides qui demandent très peu d’effort.","bannerCompDesc":"Des choses qui demandent un effort et dont on est content ensuite.","verdictBadge":"VOTRE RÉSULTAT","titleSevere":"Les récompenses rapides occupent presque toute votre journée","descSevere":"Vos réponses penchent nettement vers le défilement, les alertes et les vidéos en fond. À côté, les tâches calmes peuvent sembler ennuyeuses. Commencez par un seul changement du plan.","descModerate":"Récompenses rapides et activités lentes se mélangent. Avec des alertes en continu, il peut être difficile de commencer une longue tâche : protégez d’abord un créneau.","titleBalanced":"Vos habitudes semblent équilibrées","descBalanced":"Vous avez du temps d’écran et aussi des activités plus lentes. Gardez ce qui vous convient.","t1Title":"Matin sans téléphone","t1Desc":"Laissez le téléphone loin de vous les 60 premières minutes. Ouvrez les rideaux, buvez de l’eau et déjeunez avant de regarder vos alertes.","t2Desc":"Mangez sans téléphone, podcast ni vidéo. Faites attention au goût et à la texture.","t3Desc":"Marchez ou bougez dehors 30 minutes sans écouteurs et laissez vos pensées aller.","t4Desc":"Chargez vos appareils dans une autre pièce. Baissez la lumière, puis écrivez quelques lignes ou lisez un livre papier.","menuHead":"Que faire à la place : un « menu dopamine »","bridgeStressDesc":"Voyez si le stress explique en partie l’envie de prendre votre téléphone.","discTitle":"À savoir :","discText":"Cet outil sert à observer vos propres habitudes. Les questions sont les nôtres, n’ont pas été testées dans une étude et ne mesurent pas la dopamine ni ne posent de diagnostic. Ne changez et n’arrêtez aucun médicament à cause de ce résultat. Si une habitude nuit à votre sommeil, à votre travail ou à vos relations et que vous n’arrivez pas à arrêter, parlez-en à un professionnel.","faqTitle":"Questions fréquentes","faq1Q":"Le jeûne de dopamine supprime-t-il la dopamine du cerveau ?","faq1A":"Non. La dopamine est nécessaire pour bouger, penser et être motivé, et on ne peut pas l’éteindre. « Détox de dopamine » est une image : faire une pause dans des habitudes difficiles à arrêter, comme le défilement sans fin.","faq2Q":"Quelle différence entre dopamine facile et dopamine durable ?","faq2A":"Ce sont des mots courants, pas des termes médicaux. « Facile » désigne des récompenses rapides sans effort, comme les vidéos courtes. « Durable » désigne ce qui demande un effort mais dont on est content ensuite, comme le sport, la lecture ou la création.","faq3Q":"Combien de temps faut-il le faire ?","faq3A":"Aucun nombre de jours n’est prouvé. Essayez une journée, notez quand vous prenez votre téléphone et gardez le changement qui vous a aidé. Si une habitude nuit à votre travail, à votre sommeil ou à vos relations et que vous n’arrivez pas à arrêter, parlez-en à un professionnel.","faq4Q":"Que faire quand l’envie est forte ?","faq4A":"Choisissez des remplacements à l’avance : quelque chose de 5 à 10 minutes, comme se laver le visage ou respirer lentement, et quelque chose de 30 minutes, comme marcher sans téléphone ou ranger un tiroir.","refTitle":"Références","storyBtn":"Enregistrer l’image"}
  };
  Object.keys(TEXT).forEach(function (code) {
    I18N[code] = Object.assign({}, I18N.en, I18N[code], TEXT[code]);
  });
  // The result only sums up the answers. It must not read like a diagnosis.
  var RESULT = {
    en: {"titleSevere": "Most of your answers point to quick rewards", "titleModerate": "Quick and slow rewards came out about even", "titleBalanced": "Most of your answers point to slower activities", "descBalanced": "Your answers lean toward slower activities rather than screens. Keep the parts that work for you.", "badgeCheap": "Quick", "badgeComp": "Slow", "specRatio": "Quick and slow", "protocolHead": "A 24-hour plan", "t2Title": "Lunch without a screen", "t3Title": "Walk without headphones", "t4Title": "Screen-free evening", "copyBtn": "Copy result", "shareBtn": "Share result", "copiedToast": "Result copied", "specCheapLabel": "Quick", "specCompLabel": "Slow"},
    ko: {"titleSevere": "빠른 재미 쪽 답이 훨씬 많아요", "titleModerate": "빠른 재미와 느린 재미가 비슷해요", "titleBalanced": "느린 재미 쪽 답이 더 많아요", "descBalanced": "화면보다 천천히 즐기는 활동 쪽으로 답이 기울었습니다. 지금 잘 맞는 부분을 이어 가세요.", "badgeCheap": "빠른 재미", "badgeComp": "느린 재미", "specRatio": "빠른 재미와 느린 재미", "protocolHead": "24시간 계획", "t2Title": "화면 없는 점심", "t3Title": "이어폰 없는 산책", "t4Title": "화면 없는 저녁", "copyBtn": "결과 복사", "shareBtn": "결과 공유", "copiedToast": "결과를 복사했어요", "specCheapLabel": "빠른 재미", "specCompLabel": "느린 재미"},
    ja: {"titleSevere": "すぐ手に入る楽しみのほうがずっと多めです", "titleModerate": "すぐの楽しみと、ゆっくりの楽しみが同じくらいです", "titleBalanced": "ゆっくりの楽しみのほうが多めです", "descBalanced": "画面よりも、時間をかける活動のほうに答えが寄っています。今うまくいっていることを続けましょう。", "badgeCheap": "すぐの楽しみ", "badgeComp": "ゆっくりの楽しみ", "specRatio": "すぐとゆっくりの割合", "protocolHead": "24時間のプラン", "t2Title": "画面なしの昼食", "t3Title": "イヤホンなしの散歩", "t4Title": "画面なしの夜", "copyBtn": "結果をコピー", "shareBtn": "結果を共有", "copiedToast": "結果をコピーしました", "specCheapLabel": "すぐの楽しみ", "specCompLabel": "ゆっくりの楽しみ"},
    zh: {"titleSevere": "你的回答大多偏向快速娱乐", "titleModerate": "快速娱乐和慢活动差不多", "titleBalanced": "你的回答更偏向慢活动", "descBalanced": "比起看屏幕，你的回答更偏向慢下来的活动。保持适合你的部分就好。", "badgeCheap": "快速娱乐", "badgeComp": "慢活动", "specRatio": "快与慢的比例", "protocolHead": "24小时计划", "t2Title": "不看屏幕的午餐", "t3Title": "不戴耳机的散步", "t4Title": "不看屏幕的晚上", "copyBtn": "复制结果", "shareBtn": "分享结果", "copiedToast": "已复制结果", "specCheapLabel": "快速娱乐", "specCompLabel": "慢活动"},
    es: {"titleSevere": "Casi todas tus respuestas van hacia lo rápido", "titleModerate": "Lo rápido y lo tranquilo salen parecidos", "titleBalanced": "Tus respuestas van más hacia lo tranquilo", "descBalanced": "Tus respuestas se inclinan más hacia actividades tranquilas que hacia las pantallas. Mantén lo que te funciona.", "badgeCheap": "Rápido", "badgeComp": "Tranquilo", "specRatio": "Rápido y tranquilo", "protocolHead": "Plan de 24 horas", "t2Title": "Almuerzo sin pantallas", "t3Title": "Paseo sin auriculares", "t4Title": "Noche sin pantallas", "copyBtn": "Copiar resultado", "shareBtn": "Compartir resultado", "copiedToast": "Resultado copiado", "specCheapLabel": "Rápido", "specCompLabel": "Tranquilo"},
    pt: {"titleSevere": "A maioria das suas respostas vai para o rápido", "titleModerate": "O rápido e o calmo ficaram parecidos", "titleBalanced": "Suas respostas vão mais para o calmo", "descBalanced": "Suas respostas pendem mais para atividades calmas do que para telas. Mantenha o que funciona para você.", "badgeCheap": "Rápido", "badgeComp": "Calmo", "specRatio": "Rápido e calmo", "protocolHead": "Plano de 24 horas", "t2Title": "Almoço sem telas", "t3Title": "Caminhada sem fones", "t4Title": "Noite sem telas", "copyBtn": "Copiar resultado", "shareBtn": "Compartilhar resultado", "copiedToast": "Resultado copiado", "specCheapLabel": "Rápido", "specCompLabel": "Calmo"},
    de: {"titleSevere": "Die meisten Antworten gehen zu schnellen Belohnungen", "titleModerate": "Schnelles und Ruhiges halten sich etwa die Waage", "titleBalanced": "Deine Antworten gehen eher zu ruhigen Tätigkeiten", "descBalanced": "Deine Antworten gehen eher zu ruhigen Tätigkeiten als zum Bildschirm. Behalte bei, was dir guttut.", "badgeCheap": "Schnell", "badgeComp": "Ruhig", "specRatio": "Schnell und ruhig", "protocolHead": "24-Stunden-Plan", "t2Title": "Mittagessen ohne Bildschirm", "t3Title": "Spaziergang ohne Kopfhörer", "t4Title": "Abend ohne Bildschirm", "copyBtn": "Ergebnis kopieren", "shareBtn": "Ergebnis teilen", "copiedToast": "Ergebnis kopiert", "specCheapLabel": "Schnell", "specCompLabel": "Ruhig"},
    fr: {"titleSevere": "Vos réponses vont surtout vers les plaisirs rapides", "titleModerate": "Le rapide et le calme sont à peu près à égalité", "titleBalanced": "Vos réponses vont plutôt vers les activités calmes", "descBalanced": "Vos réponses penchent vers les activités calmes plus que vers les écrans. Gardez ce qui vous convient.", "badgeCheap": "Rapide", "badgeComp": "Calme", "specRatio": "Rapide et calme", "protocolHead": "Plan sur 24 heures", "t2Title": "Déjeuner sans écran", "t3Title": "Marche sans écouteurs", "t4Title": "Soirée sans écran", "copyBtn": "Copier le résultat", "shareBtn": "Partager le résultat", "copiedToast": "Résultat copié", "specCheapLabel": "Rapide", "specCompLabel": "Calme"},
    ru: {"titleSevere": "Большинство ответов — о быстрых удовольствиях", "titleModerate": "Быстрого и спокойного примерно поровну", "titleBalanced": "Больше ответов о спокойных занятиях", "descBalanced": "Ваши ответы больше склоняются к спокойным занятиям, чем к экрану. Сохраните то, что вам подходит."},
    hi: {"titleSevere": "आपके ज़्यादातर जवाब जल्दी वाले मज़े की ओर हैं", "titleModerate": "जल्दी वाला और धीमा, दोनों बराबर के आसपास हैं", "titleBalanced": "आपके जवाब धीमे कामों की ओर ज़्यादा हैं", "descBalanced": "आपके जवाब स्क्रीन से ज़्यादा धीमे कामों की ओर झुके हैं। जो ठीक चल रहा है उसे जारी रखें।"},
    id: {"titleSevere": "Sebagian besar jawaban Anda ke kesenangan cepat", "titleModerate": "Cepat dan pelan hampir seimbang", "titleBalanced": "Jawaban Anda lebih ke kegiatan pelan", "descBalanced": "Jawaban Anda lebih condong ke kegiatan pelan daripada layar. Pertahankan yang cocok untuk Anda."},
    tr: {"titleSevere": "Yanıtlarınızın çoğu hızlı keyiflerden yana", "titleModerate": "Hızlı ve yavaş birbirine yakın", "titleBalanced": "Yanıtlarınız daha çok yavaş uğraşlardan yana", "descBalanced": "Yanıtlarınız ekrandan çok yavaş uğraşlara kayıyor. Size iyi gelenleri sürdürün."},
  };
  Object.keys(RESULT).forEach(function (code) { Object.assign(I18N[code], RESULT[code]); });
  // The 12 ideas in the menu, in page order
  var MENU = {
    en: ["Splash cold water on your face", "Take 5 slow breaths", "Stretch your shoulders and neck", "Step outside into daylight", "Walk outside without audio", "Cook a meal from scratch", "Read a paper book", "Tidy one corner or your desk", "Brew a cup of herbal tea slowly", "Enjoy a scent you like", "Listen to calm music with your eyes closed", "Call a close friend"],
    ko: ["찬물로 세수하기", "천천히 숨 쉬기 5번", "어깨와 목 스트레칭", "밖에 나가 햇빛 쬐기", "아무것도 듣지 않고 산책하기", "재료부터 직접 요리하기", "종이책 읽기", "책상이나 한 곳 정리하기", "허브차 천천히 우려 마시기", "좋아하는 향 맡기", "눈 감고 잔잔한 음악 듣기", "친한 친구에게 전화하기"],
    ja: ["冷たい水で顔を洗う", "ゆっくり5回呼吸する", "肩と首を伸ばす", "外に出て日の光を浴びる", "何も聞かずに散歩する", "材料から料理する", "紙の本を読む", "机か一か所を片づける", "ハーブティーをゆっくりいれる", "好きな香りを楽しむ", "目を閉じて静かな音楽を聴く", "親しい友だちに電話する"],
    zh: ["用冷水洗把脸", "慢慢呼吸5次", "拉伸肩膀和脖子", "到外面晒晒太阳", "不听任何声音，出门散步", "从食材开始做一顿饭", "读一本纸质书", "整理书桌或一个角落", "慢慢泡一杯花草茶", "闻闻喜欢的香味", "闭上眼睛听安静的音乐", "给好朋友打个电话"],
    es: ["Mojarte la cara con agua fría", "5 respiraciones lentas", "Estirar hombros y cuello", "Salir a que te dé la luz", "Caminar sin escuchar nada", "Cocinar algo desde cero", "Leer un libro en papel", "Ordenar el escritorio o un rincón", "Preparar una infusión con calma", "Disfrutar un aroma que te guste", "Escuchar música tranquila con los ojos cerrados", "Llamar a una buena amistad"],
    pt: ["Lavar o rosto com água fria", "5 respirações lentas", "Alongar ombros e pescoço", "Sair para pegar luz do dia", "Caminhar sem ouvir nada", "Cozinhar algo do zero", "Ler um livro de papel", "Arrumar a mesa ou um cantinho", "Preparar um chá com calma", "Sentir um aroma de que você gosta", "Ouvir música calma de olhos fechados", "Ligar para alguém próximo"],
    de: ["Kaltes Wasser ins Gesicht", "5 langsame Atemzüge", "Schultern und Nacken dehnen", "Raus ans Tageslicht gehen", "Spazieren ohne etwas zu hören", "Etwas frisch kochen", "Ein Buch aus Papier lesen", "Schreibtisch oder eine Ecke aufräumen", "In Ruhe einen Kräutertee aufgießen", "Einen Duft genießen, den du magst", "Mit geschlossenen Augen ruhige Musik hören", "Eine gute Freundin oder einen guten Freund anrufen"],
    fr: ["Se passer de l’eau froide sur le visage", "5 respirations lentes", "Étirer les épaules et la nuque", "Sortir à la lumière du jour", "Marcher sans rien écouter", "Cuisiner un plat maison", "Lire un livre papier", "Ranger son bureau ou un coin", "Préparer une tisane tranquillement", "Profiter d’une odeur que vous aimez", "Écouter une musique calme, les yeux fermés", "Appeler un proche"],
    ru: ["Умыться холодной водой", "5 медленных вдохов и выдохов", "Размять плечи и шею", "Выйти на дневной свет", "Погулять без наушников", "Приготовить еду с нуля", "Почитать бумажную книгу", "Прибрать стол или один уголок", "Не спеша заварить травяной чай", "Вдохнуть любимый аромат", "Послушать спокойную музыку с закрытыми глазами", "Позвонить близкому другу"],
    hi: ["ठंडे पानी से चेहरा धोएँ", "5 बार धीरे-धीरे साँस लें", "कंधे और गर्दन स्ट्रेच करें", "बाहर निकलकर धूप लें", "बिना कुछ सुने टहलें", "शुरू से कुछ पकाएँ", "काग़ज़ की किताब पढ़ें", "मेज़ या कोई एक कोना साफ़ करें", "आराम से हर्बल चाय बनाएँ", "अपनी पसंद की ख़ुशबू लें", "आँखें बंद कर शांत संगीत सुनें", "किसी करीबी दोस्त को फ़ोन करें"],
    id: ["Basuh muka dengan air dingin", "Tarik napas pelan 5 kali", "Regangkan bahu dan leher", "Keluar mencari cahaya matahari", "Jalan kaki tanpa mendengarkan apa pun", "Masak sendiri dari bahan mentah", "Baca buku cetak", "Rapikan meja atau satu sudut", "Seduh teh herbal pelan-pelan", "Nikmati aroma yang Anda suka", "Dengarkan musik tenang sambil memejamkan mata", "Telepon teman dekat"],
    tr: ["Yüzünüze soğuk su çarpın", "5 kez yavaşça nefes alın", "Omuz ve boynunuzu esnetin", "Dışarı çıkıp gün ışığı alın", "Hiçbir şey dinlemeden yürüyün", "Baştan sona bir yemek pişirin", "Basılı bir kitap okuyun", "Masanızı veya bir köşeyi toplayın", "Yavaşça bir bitki çayı demleyin", "Sevdiğiniz bir kokunun tadını çıkarın", "Gözleriniz kapalı sakin bir müzik dinleyin", "Yakın bir arkadaşınızı arayın"],
  };
  Object.keys(MENU).forEach(function (code) { MENU[code].forEach(function (text, i) { I18N[code]['menu' + (i + 1)] = text; }); });

  var currentLang = 'en';
  var answers = {
    1: null, 2: null, 3: null, 4: null,
    5: null, 6: null, 7: null, 8: null
  };

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get('lang');
    if (urlLang && I18N[urlLang]) return urlLang;
    var stored = localStorage.getItem('dopabrain_lang');
    if (stored && I18N[stored]) return stored;
    var navLang = (navigator.language || 'en').slice(0, 2).toLowerCase();
    if (I18N[navLang]) return navLang;
    return 'en';
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('dopabrain_lang', lang);
    document.documentElement.lang = lang;
    var dict = I18N[lang] || I18N.en;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    var select = document.getElementById('langSelect');
    if (select) select.value = lang;

    // Update cross-funnel links
    var bridgeStress = document.getElementById('bridgeStress');
    if (bridgeStress) bridgeStress.href = '/stress-check/?lang=' + encodeURIComponent(lang) + '&source=dopamine_detox';
    var bridgeFuture = document.getElementById('bridgeFuture');
    if (bridgeFuture) bridgeFuture.href = '/future-self/?lang=' + encodeURIComponent(lang) + '&start=1&source=dopamine_detox';
    var bridgeBurnout = document.getElementById('bridgeBurnout');
    if (bridgeBurnout) bridgeBurnout.href = '/portal/tools/burnout-stress-differential.html?lang=' + encodeURIComponent(lang) + '&source=dopamine_detox';

    if (!document.getElementById('resultCard').hidden) {
      calculateProtocol();
    }
  }

  function handleOptionClick(e) {
    var btn = e.target.closest('.opt-btn');
    if (!btn) return;
    var container = btn.closest('.q-options');
    var qid = parseInt(container.getAttribute('data-qid'), 10);
    var val = parseInt(btn.getAttribute('data-val'), 10);

    container.querySelectorAll('.opt-btn').forEach(function (b) {
      b.classList.remove('active');
    });
    btn.classList.add('active');
    answers[qid] = val;
  }

  function calculateProtocol() {
    var dict = I18N[currentLang] || I18N.en;

    // Default unanswered questions to 1
    for (var i = 1; i <= 8; i++) {
      if (answers[i] === null) {
        answers[i] = 1;
        var opt = document.querySelector('.q-options[data-qid="' + i + '"] .opt-btn[data-val="1"]');
        if (opt) opt.classList.add('active');
      }
    }

    var cheapSum = (answers[1] + answers[2] + answers[3] + answers[4]); // max 12
    var compSum = (answers[5] + answers[6] + answers[7] + answers[8]);   // max 12

    var cheapPct = Math.round((cheapSum / 12) * 100);
    var compPct = Math.round((compSum / 12) * 100);

    var total = cheapSum + compSum;
    var ratio = total > 0 ? Math.round((cheapSum / total) * 100) : 50;

    var titleEl = document.getElementById('verdictTitle');
    var descEl = document.getElementById('verdictDesc');
    var barCheap = document.getElementById('barCheap');
    var barComp = document.getElementById('barComp');
    var cheapValText = document.getElementById('cheapValText');
    var compValText = document.getElementById('compValText');
    var resultCard = document.getElementById('resultCard');

    var verdictKey = 'balanced';
    if (ratio >= 65) {
      titleEl.textContent = dict.titleSevere;
      descEl.textContent = dict.descSevere;
      verdictKey = 'severe';
    } else if (ratio >= 42) {
      titleEl.textContent = dict.titleModerate;
      descEl.textContent = dict.descModerate;
      verdictKey = 'moderate';
    } else {
      titleEl.textContent = dict.titleBalanced;
      descEl.textContent = dict.descBalanced;
    }

    barCheap.style.width = ratio + '%';
    barComp.style.width = (100 - ratio) + '%';
    cheapValText.textContent = ratio + '% (' + dict.specCheapLabel + ')';
    compValText.textContent = (100 - ratio) + '% (' + dict.specCompLabel + ')';

    resultCard.hidden = false;
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (typeof gtag === 'function') {
      gtag('event', 'tool_calculate', {
        tool_name: 'dopamine_detox_protocol',
        cheap_ratio: ratio,
        verdict: verdictKey
      });
    }
  }

  function resetAssessment() {
    for (var i = 1; i <= 8; i++) {
      answers[i] = null;
    }
    document.querySelectorAll('.opt-btn').forEach(function (btn) {
      btn.classList.remove('active');
    });
    document.getElementById('resultCard').hidden = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getShareText() {
    var dict = I18N[currentLang] || I18N.en;
    var title = document.getElementById('verdictTitle').textContent;
    var cheapSum = (answers[1] || 1) + (answers[2] || 1) + (answers[3] || 1) + (answers[4] || 1);
    var compSum = (answers[5] || 1) + (answers[6] || 1) + (answers[7] || 1) + (answers[8] || 1);
    var total = cheapSum + compSum;
    var ratio = total > 0 ? Math.round((cheapSum / total) * 100) : 50;

    return "🧠 " + dict.heroTitle + "\n" + title + "\n" + dict.specCheapLabel + ": " + ratio + "%\n" + dict.specCompLabel + ": " + (100 - ratio) + "%\n" + window.location.origin + "/portal/tools/dopamine-detox-protocol.html?lang=" + currentLang;
  }

  function copySummary() {
    var text = getShareText();
    var dict = I18N[currentLang] || I18N.en;
    SaveShare.copy(text).then(function (ok) {
      if (!ok) return;
      var copyBtn = document.getElementById('copyBtn');
      var orig = copyBtn.textContent;
      copyBtn.textContent = "✓ " + dict.copiedToast;
      setTimeout(function () {
        copyBtn.textContent = orig;
      }, 2500);
    });
  }

  function shareResult() {
    var text = getShareText();
    if (navigator.share) {
      navigator.share({
        title: (I18N[currentLang] || I18N.en).heroTitle,
        text: text,
        url: window.location.origin + "/portal/tools/dopamine-detox-protocol.html?lang=" + currentLang
      }).catch(function (e) { if (!e || e.name !== 'AbortError') copySummary(); });
    } else {
      copySummary();
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    try {
      var initial = detectInitialLang();
      applyLanguage(initial);

      document.getElementById('langSelect').addEventListener('change', function (e) {
        applyLanguage(e.target.value);
      });

      document.getElementById('diffMain').addEventListener('click', handleOptionClick);
      document.getElementById('calcBtn').addEventListener('click', calculateProtocol);
      document.getElementById('resetBtn').addEventListener('click', resetAssessment);
      document.getElementById('copyBtn').addEventListener('click', copySummary);
      document.getElementById('shareBtn').addEventListener('click', shareResult);
      document.querySelectorAll('.bridge-card').forEach(function (card) {
        card.addEventListener('click', function () {
          if (typeof gtag === 'function') {
            gtag('event', 'content_cta_click', {
              event_category: 'engagement',
              page_path: location.pathname,
              target_url: card.href,
              link_id: card.id || 'dopamine_detox_bridge'
            });
          }
        });
      });
    } catch (err) {
      console.error('Dopamine detox tool init error:', err);
    }
  });
})();
