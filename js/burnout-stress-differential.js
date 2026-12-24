/**
 * DopaBrain Burnout vs Stress Differential Matrix
 * 12-Language Support & 2D Quadrant Engine
 */
(function () {
  'use strict';

  const translations = {
    en: {
      title: "Burnout vs Stress Differential Matrix | DopaBrain",
      metaDesc: "Free Burnout vs Stress Differential Assessment. Map your fatigue on a 2D tension vs exhaustion matrix to discover tailored recovery protocols.",
      kicker: "FATIGUE DIFFERENTIAL ASSESSMENT",
      heroTitle: "Burnout vs Stress Differential Matrix",
      heroLead: "Is it acute situational stress, or chronic systemic burnout? Map your emotional and physiological friction across a 2D tension vs. exhaustion coordinate.",
      chip1: "6 Target Scenarios",
      chip2: "2D Coordinate Quadrant",
      chip3: "100% Private (Local)",
      screenTitle: "Symptom Self-Assessment",
      screenSub: "Select how frequently you experience each response pattern over the past 2 weeks.",
      badgeStress: "Stress (Tension)",
      badgeBurnout: "Burnout (Exhaustion)",
      opt0: "Rarely (0)",
      opt1: "Sometimes (1)",
      opt2: "Often (2)",
      opt3: "Constantly (3)",
      q1: "1. Urgency & Racing Thoughts: I feel frantic pressure to fix everything immediately.",
      q2: "2. Emotional Depletion: Rest and weekends no longer recharge my energy.",
      q3: "3. Physical Hyper-Arousal: Muscle clenching, shallow breathing, or jittery impatience.",
      q4: "4. Cynicism & Detachment: I feel emotionally numb, disconnected, or irritable toward work.",
      q5: "5. Emotional Reactivity: I care excessively about outcomes, leading to anxiety and agitation.",
      q6: "6. Helplessness & Inefficacy: \"Nothing I do matters anymore\" or feeling completely drained.",
      calcBtn: "Calculate Fatigue Coordinate",
      resetBtn: "Reset",
      verdictBadge: "DIFFERENTIAL VERDICT",
      quadCrisis: "🔥 Crisis Overload",
      quadCrisisSub: "High Stress + High Burnout",
      quadStress: "⚡ Acute Stress Zone",
      quadStressSub: "High Tension, Low Burnout",
      quadBurnout: "🧊 Chronic Burnout Zone",
      quadBurnoutSub: "High Exhaustion, Low Tension",
      quadHealthy: "🌱 Balanced Adaptation",
      quadHealthySub: "Manageable Strain, Good Recovery",
      stressMeterLabel: "Situational Tension (Stress)",
      burnoutMeterLabel: "Systemic Depletion (Burnout)",
      protocolTitle: "Recommended Recovery Protocols:",
      copyBtn: "Copy Assessment Summary",
      copied: "Assessment summary copied to clipboard!",
      shareBtn: "Share Verdict",
      bridgeStressTitle: "Full Stress Check",
      bridgeStressDesc: "Explore 5 stress categories with private 7-day recovery decompression plan.",
      bridgeGroundingTitle: "5-4-3-2-1 Grounding Tool",
      bridgeGroundingDesc: "Somatic anxiety and panic de-escalation with guided physiological sigh.",
      bridgeMatrixTitle: "Future Self Trajectory",
      bridgeMatrixDesc: "Discover recovery archetypes and protect future energy from chronic burnout.",
      discTitle: "Editorial Boundary & Scientific Disclaimer:",
      discText: "This assessment is an educational self-reflection matrix comparing acute sympathetic nervous system tension (PSS-10 framework) with chronic occupational exhaustion (MBI framework). It does not provide medical diagnosis, treatment, or clinical assessment. If distress interferes with daily life, consult a healthcare provider.",
      vCrisisTitle: "Crisis Overload (Double Burden)",
      vCrisisDesc: "Your answers show both strong tension and deep exhaustion. Put down what you can today, and talk to a doctor or counselor if this has lasted weeks or daily life is hard.",
      vCrisisProtocols: [
        "Enforce strict non-negotiable downtime; immediately halt non-essential commitments.",
        "Breathe in through the nose and out slowly for 5 minutes. Stop if you feel dizzy.",
        "Consider discussing workload restructuring with trusted mentors or licensed healthcare professionals."
      ],
      vStressTitle: "Acute Stress Dominant",
      vStressDesc: "Tension and urgency are high, but you still care about what you do and have some energy left.",
      vStressProtocols: [
        "Your fatigue is situational: implement structured task triage using the Eisenhower matrix.",
        "Incorporate 10-minute somatic decompression breaks between high-intensity cognitive blocks.",
        "Check your baseline tension categories in our private Stress Check."
      ],
      vBurnoutTitle: "Chronic Burnout Dominant",
      vBurnoutDesc: "Low acute anxiety, but profound emotional depletion, detachment, and cynicism. Rest alone is insufficient without systemic boundary shifts.",
      vBurnoutProtocols: [
        "Address root cynicism by identifying energy-draining interactions and establishing firm psychological boundaries.",
        "Re-anchor personal efficacy with micro-wins rather than major overhauls.",
        "Take the 6-type Burnout assessment to pinpoint the specific friction domain."
      ],
      vHealthyTitle: "Balanced Cognitive Adaptation",
      vHealthyDesc: "Both acute tension and chronic exhaustion are within healthy, sustainable parameters. Recovery mechanisms are functioning effectively.",
      vHealthyProtocols: [
        "Maintain existing rest, exercise, and sleep hygiene practices.",
        "Protect restorative buffer zones to prevent gradual creep into acute stress.",
        "Use cognitive decision tools proactively before complex life transitions."
      ],
      back: "← Tools Catalog",
      skip: "Skip to Assessment",
      langLabel: "Language:",
      privacy: "Privacy Policy",
      terms: "Terms"
    },
    ko: {
      title: "번아웃 vs 스트레스 구분 매트릭스 | DopaBrain",
      metaDesc: "무료 번아웃 vs 스트레스 차이 정밀 자가진단. 2D 긴장도 vs 탈진도 매트릭스로 현재 피로 유형을 판정하고 맞춤 해소법을 확인하세요.",
      kicker: "피로 유형 정밀 감별 진단",
      heroTitle: "번아웃 vs 스트레스 구분 매트릭스",
      heroLead: "지금 겪는 피로가 일시적 상황 스트레스일까요, 아니면 만성적 시스템 번아웃일까요? 2차원 긴장도(Stress)와 탈진도(Burnout) 축으로 나의 상태를 정확히 매핑해보세요.",
      chip1: "6개 핵심 감별 문항",
      chip2: "2D 좌표계 매트릭스",
      chip3: "100% 로컬 연산 (비공개)",
      screenTitle: "증상 자가진단",
      screenSub: "지난 2주간 각 반응을 얼마나 자주 경험했는지 선택하세요.",
      badgeStress: "스트레스 (긴장)",
      badgeBurnout: "번아웃 (탈진)",
      opt0: "거의 없음 (0)",
      opt1: "가끔 있음 (1)",
      opt2: "자주 있음 (2)",
      opt3: "항상 있음 (3)",
      q1: "1. 조급함과 생각의 폭주: 모든 문제를 즉시 해결해야 한다는 강한 압박감을 느낍니다.",
      q2: "2. 감정적 바닥남: 주말에 쉬어도 피로와 무기력감이 전혀 회복되지 않습니다.",
      q3: "3. 신체적 과각성: 어깨 근육 경직, 얕은 호흡, 초조한 안절부절못함이 있습니다.",
      q4: "4. 냉소와 거리두기: 일이나 사람에 대해 감정적으로 무감각해지거나 짜증이 납니다.",
      q5: "5. 과도한 감정 몰입: 결과에 너무 예민하게 집착하여 불안과 초조가 심합니다.",
      q6: "6. 무력감과 효능감 저하: '내가 뭘 해도 달라질 게 없다'는 체념이 듭니다.",
      calcBtn: "피로 좌표 계산하기",
      resetBtn: "초기화",
      verdictBadge: "정밀 감별 결과",
      quadCrisis: "🔥 복합 위기 과부하",
      quadCrisisSub: "고긴장 + 고탈진 (즉각 개입 필요)",
      quadStress: "⚡ 급성 스트레스 영역",
      quadStressSub: "긴장도는 높으나 에너지 회복력 유지",
      quadBurnout: "🧊 만성 번아웃 영역",
      quadBurnoutSub: "정서적 고갈 및 냉소주의 우세",
      quadHealthy: "🌱 균형 잡힌 적응",
      quadHealthySub: "관리 가능한 긴장 및 양호한 회복",
      stressMeterLabel: "상황적 긴장도 (Stress)",
      burnoutMeterLabel: "시스템적 탈진도 (Burnout)",
      protocolTitle: "권장 맞춤 회복 프로토콜:",
      copyBtn: "진단 결과 요약 복사",
      copied: "진단 결과가 클립보드에 복사되었습니다!",
      shareBtn: "결과 공유하기",
      bridgeStressTitle: "스트레스 자가진단",
      bridgeStressDesc: "5개 영역별 스트레스 지수를 측정하고 7일 리셋 계획을 세우세요.",
      bridgeGroundingTitle: "5-4-3-2-1 신체 그라운딩",
      bridgeGroundingDesc: "생리적 한숨(Cyclic Sigh) 호흡과 5감각 인지로 급성 불안과 과각성을 가라앉히세요.",
      bridgeMatrixTitle: "미래의 나 궤적 테스트",
      bridgeMatrixDesc: "번아웃에서 벗어나는 회복 원형을 발견하고 미래 에너지를 설계하세요.",
      discTitle: "편집 기준 및 과학적 고지:",
      discText: "본 도구는 교감신경계 급성 긴장(PSS-10 프레임워크)과 만성 직무 탈진(MBI 프레임워크)을 비교하는 교육용 자기성찰 매트릭스입니다. 의학적 진단이나 치료를 대신하지 않으며, 일상에 심각한 지장이 있다면 전문 의료진과 상담하세요.",
      vCrisisTitle: "복합 위기 과부하 (이중 부담)",
      vCrisisDesc: "긴장과 탈진이 모두 높다는 답입니다. 오늘 덜어낼 수 있는 일부터 내려놓고, 몇 주째 이어지거나 일상이 힘들면 의사나 상담사와 이야기하세요.",
      vCrisisProtocols: [
        "비필수적인 약속과 업무를 즉시 보류하고 절대적인 휴식 시간을 확보하세요.",
        "5분 동안 코로 들이쉬고 천천히 내쉬세요. 어지러우면 멈추세요.",
        "신뢰할 수 있는 멘토나 정신건강 전문의와의 상담을 적극 권장합니다."
      ],
      vStressTitle: "급성 스트레스 우세",
      vStressDesc: "긴장은 높지만 일에 대한 의욕은 아직 남아 있습니다. 지금 부담을 주는 일부터 정리해 보세요.",
      vStressProtocols: [
        "아이젠하워 매트릭스로 업무의 우선순위를 재정비하고 불필요한 과몰입을 차단하세요.",
        "집중 근무 사이에 10분간의 신체 이완 스트레칭을 의무화하세요.",
        "스트레스 체크 도구로 나의 가장 취약한 스트레스 영역을 파악해보세요."
      ],
      vBurnoutTitle: "만성 번아웃 우세",
      vBurnoutDesc: "급성 불안은 덜하지만 정서적 바닥남, 일에 대한 냉소, 무기력감이 지배적입니다. 단순 휴식 이상의 심리적 경계 재설정이 필요합니다.",
      vBurnoutProtocols: [
        "내 에너지를 고갈시키는 대인관계 및 업무 요구에 '건강한 거절' 경계를 세우세요.",
        "거창한 성취 대신 아주 작은 일상의 마이크로 성공 경험으로 효능감을 되살리세요.",
        "번아웃 유형 테스트로 6가지 원인 중 어떤 패턴인지 정밀 점검해보세요."
      ],
      vHealthyTitle: "균형 잡힌 적응 상태",
      vHealthyDesc: "스트레스 긴장도와 탈진도 모두 건강하고 관리 가능한 범위 내에 있습니다. 회복 시스템이 안정적입니다.",
      vHealthyProtocols: [
        "현재의 규칙적인 수면, 운동, 휴식 루틴을 변함없이 유지하세요.",
        "무리한 일정 확장을 피하여 스트레스가 누적되지 않도록 예방 버퍼를 두세요.",
        "중요한 결정을 앞두고 있을 때는 딜레마 결정 매트릭스를 미리 활용해보세요."
      ],
      back: "← 도구 카탈로그",
      skip: "진단으로 바로가기",
      langLabel: "언어 선택:",
      privacy: "개인정보처리방침",
      terms: "이용약관"
    },
    ja: {
      title: "バーンアウト vs ストレス識別マトリクス | DopaBrain",
      metaDesc: "バーンアウトとストレスの違いを判定する2D疲労診断ツール。緊張度と消耗度の座標から最適な回復法を導き出します。",
      kicker: "疲労タイプ判別アセスメント",
      heroTitle: "バーンアウト vs ストレス識別マトリクス",
      heroLead: "その疲労は一時的なストレスですか？それとも慢性的バーンアウトですか？2次元の緊張と消耗座標で現状を客観的に可視化します。",
      chip1: "6つの判別質問",
      chip2: "2D座標マトリクス",
      chip3: "完全無料・端末内完結",
      screenTitle: "症状セルフチェック",
      screenSub: "過去2週間の状態に最も当てはまる頻度を選択してください。",
      badgeStress: "ストレス (緊張)",
      badgeBurnout: "バーンアウト (消耗)",
      opt0: "滅多にない (0)",
      opt1: "たまにある (1)",
      opt2: "よくある (2)",
      opt3: "常にある (3)",
      q1: "1. 焦燥感と思考の暴走: すべてを直ちに解決しなければという強い切迫感がある。",
      q2: "2. 感情の枯渇: 週末や休暇をとっても、気力や活力がまったく回復しない。",
      q3: "3. 身体の過覚醒: 筋肉のこわばり、浅い呼吸、落ち着かないそわそわ感がある。",
      q4: "4. 冷淡とシニシズム: 仕事や周囲に対して感情が麻痺し、無関心や苛立ちを感じる。",
      q5: "5. 過剰な感情の入れ込み: 結果に執着しすぎて、強い不安や焦りを抱く。",
      q6: "6. 無力感と自己効力感の低下: 「何をしても無駄だ」という諦めの気持ちがある。",
      calcBtn: "疲労座標を計算する",
      resetBtn: "リセット",
      verdictBadge: "識別判定結果",
      quadCrisis: "🔥 複合危機オーバーロード",
      quadCrisisSub: "高ストレス ＋ 高バーンアウト",
      quadStress: "⚡ 急性ストレス領域",
      quadStressSub: "緊張度は高いがエネルギー基盤は維持",
      quadBurnout: "🧊 慢性バーンアウト領域",
      quadBurnoutSub: "情緒的枯渇と脱人格化が優勢",
      quadHealthy: "🌱 健全な適応状態",
      quadHealthySub: "管理可能な負荷、良好な回復サイクル",
      stressMeterLabel: "状況的緊張度 (Stress)",
      burnoutMeterLabel: "系統的消耗度 (Burnout)",
      protocolTitle: "推奨される回復アクション:",
      copyBtn: "診断結果レポートをコピー",
      copied: "レポートをクリップボードにコピーしました！",
      shareBtn: "結果を共有",
      bridgeStressTitle: "ストレス測定テスト",
      bridgeStressDesc: "5領域のストレスをチェックし、7日間のリセット計画を作成。",
      bridgeGroundingTitle: "5-4-3-2-1 グラウンディング",
      bridgeGroundingDesc: "五感の認知と生理的ため息呼吸法で、急性の不安や過覚醒を落ち着かせます。",
      bridgeMatrixTitle: "未来の自分・回復軌跡",
      bridgeMatrixDesc: "燃え尽き症候群から脱出する回復アーキタイプを発見し、未来のエネルギーを守ります。",
      discTitle: "科学的根拠と注意事項:",
      discText: "本ツールは急性の交感神経緊張と慢性的消耗を比較するセルフリフレクションツールです。医療診断を代替するものではありません。",
      vCrisisTitle: "複合危機オーバーロード",
      vCrisisDesc: "緊張も消耗も強いという答えです。今日下ろせるものから下ろし、何週間も続くときや日常生活がつらいときは、医師やカウンセラーに相談してください。",
      vCrisisProtocols: ["不要不急のタスクを直ちに停止し、休息時間を確保してください。", "生理的ため息を1日5分間実践し、過覚醒を落ち着かせましょう。", "医療専門家や信頼できる相談相手への相談をおすすめします。"],
      vStressTitle: "急性ストレス優勢",
      vStressDesc: "緊張は高いものの、活力は残っています。優先順位の整理と身体的リラクゼーションが有効です。",
      vStressProtocols: ["アイゼンハワーマトリクスで優先順位を整理し、過剰な介入を減らしましょう。", "作業合間に10分のストレッチや散歩を取り入れてください。", "ストレスチェックで一番負荷の高い領域を特定しましょう。"],
      vBurnoutTitle: "慢性バーンアウト優勢",
      vBurnoutDesc: "焦燥感よりも情緒的枯渇や無力感が前面に出ています。境界線の再設定が必要です。",
      vBurnoutProtocols: ["気力を奪う関係やタスクに対して適切な「断る境界線」を引きましょう。", "小さな日常の達成感を積み重ね、効力感を回復させましょう。", "バーンアウトテストで具体的な要因を深掘りしてください。"],
      vHealthyTitle: "健全な適応状態",
      vHealthyDesc: "緊張度・消耗度ともに健康な範囲内にあります。回復サイクルがうまく機能しています。",
      vHealthyProtocols: ["現在の規則正しい生活リズムと休息習慣を継続してください。", "負荷の増大に備え、適度な余白をスケジュールに残しましょう。", "大きな決断がある際は意思決定マトリクスをご活用ください。"],
      back: "← ツール一覧",
      skip: "診断へスキップ",
      langLabel: "言語選択:",
      privacy: "プライバシーポリシー",
      terms: "利用規約"
    },
    zh: {
      title: "职业倦怠与压力鉴别矩阵 | DopaBrain",
      metaDesc: "免费职业倦怠(Burnout)与急性压力(Stress)鉴别工具。在2D紧张度与精疲力竭度坐标系中精准定位疲劳类型，获取专属恢复方案。",
      kicker: "疲劳状态深度鉴别",
      heroTitle: "职业倦怠与压力鉴别矩阵",
      heroLead: "当前的疲劳是暂时的急性情境压力，还是慢性的系统性职业倦怠？通过2D紧张度与枯竭度坐标系，看清身心真实的消耗状态。",
      chip1: "6大核心鉴别题",
      chip2: "2D象限坐标系",
      chip3: "100% 本地运算 (隐私保护)",
      screenTitle: "症状自评测试",
      screenSub: "请根据过去两周内的实际感受选择符合的频率。",
      badgeStress: "压力 (紧张)",
      badgeBurnout: "倦怠 (枯竭)",
      opt0: "极少 (0)",
      opt1: "有时 (1)",
      opt2: "经常 (2)",
      opt3: "总是 (3)",
      q1: "1. 紧迫感与思绪飞转：总感到必须立刻解决所有事情的巨大压力。",
      q2: "2. 情感枯竭：周末和休息已经无法恢复身心能量。",
      q3: "3. 躯体过度唤醒：肌肉紧绷、呼吸急促或焦虑坐立不安。",
      q4: "4. 冷漠与疏离：对工作和人际感到情感麻木、厌倦或易怒。",
      q5: "5. 过度情感投入：对结果过度纠结，产生强烈的焦虑。",
      q6: "6. 无助感与无力感：觉得“做什么都无济于事”，完全丧失动力。",
      calcBtn: "计算身心坐标",
      resetBtn: "重置",
      verdictBadge: "鉴别诊断结果",
      quadCrisis: "🔥 复合危机超载",
      quadCrisisSub: "高压力 + 高倦怠 (需即刻干预)",
      quadStress: "⚡ 急性压力区域",
      quadStressSub: "高紧张度，但能量基底尚存",
      quadBurnout: "🧊 慢性倦怠区域",
      quadBurnoutSub: "情感耗竭与冷漠疏离占主导",
      quadHealthy: "🌱 健康平衡适应",
      quadHealthySub: "负荷在可控范围，恢复机制良好",
      stressMeterLabel: "情境紧张度 (Stress)",
      burnoutMeterLabel: "系统耗竭度 (Burnout)",
      protocolTitle: "推荐的科学恢复方案:",
      copyBtn: "复制诊断报告",
      copied: "报告已成功复制到剪贴板！",
      shareBtn: "分享结论",
      bridgeStressTitle: "压力深度测试",
      bridgeStressDesc: "全面测算5大生活维度的压力负荷与7天重置计划。",
      bridgeGroundingTitle: "5-4-3-2-1 身心着陆工具",
      bridgeGroundingDesc: "运用五感认知和生理性叹息呼吸，迅速平息急性焦虑与神经超载。",
      bridgeMatrixTitle: "未来自我轨迹测算",
      bridgeMatrixDesc: "探索摆脱职业倦怠的恢复原型，为未来的精力与生活重新定向。",
      discTitle: "专业声明与边界说明:",
      discText: "本工具仅用于对比交感神经急性紧张与慢性职业耗竭的科普自我探索，不构成任何临床医学诊断。",
      vCrisisTitle: "复合危机超载 (双重重负)",
      vCrisisDesc: "你的回答显示紧张和疲惫都很高。今天先放下能放下的事；如果已经持续几周，或日常生活很吃力，请找医生或心理咨询师谈谈。",
      vCrisisProtocols: ["立即暂停非核心事务，坚决确保充分休息。", "练习双吸长呼法（生理性叹息）5分钟，平复应激反应。", "积极考虑向心理健康专业人士或值得信赖的导师倾诉。"],
      vStressTitle: "急性压力主导",
      vStressDesc: "虽然处于高度紧张状态，但内在活力与意愿依然存在。核心在于优先级管理与躯体放松。",
      vStressProtocols: ["运用艾森豪威尔矩阵对事项断舍离，减少过度参与。", "在高强度工作间隙强制执行10分钟拉伸与散步。", "利用压力测评工具找出发动应激的核心源头。"],
      vBurnoutTitle: "慢性倦怠主导",
      vBurnoutDesc: "急性焦虑相对较轻，但情感耗竭、冷漠和习得性无助显著。单靠睡眠无法根本恢复，需重设心理边界。",
      vBurnoutProtocols: ["对无节制消耗能量的人与事建立清晰拒绝边界。", "用微小的每日成就感重建自我效能感。", "完成倦怠类型测试，精准剖析背后的深层动力。"],
      vHealthyTitle: "健康平衡适应",
      vHealthyDesc: "压力与倦怠均在良好可控区间内，身心自我调节系统运转平稳。",
      vHealthyProtocols: ["继续维持当前良好的作息与运动习惯。", "在日程中预留缓冲弹性，防止隐性压力累积。", "面对重要权衡时，可提前使用决策矩阵理清思路。"],
      back: "← 工具目录",
      skip: "跳转至测试",
      langLabel: "选择语言:",
      privacy: "隐私政策",
      terms: "服务条款"
    },
    es: {
      title: "Matriz Diferencial: Burnout vs Estrés | DopaBrain",
      metaDesc: "Evaluación gratuita para diferenciar entre estrés situacional y agotamiento crónico (burnout). Mapea tu fatiga en un cuadrante 2D.",
      kicker: "EVALUACIÓN DIFERENCIAL DE FATIGA",
      heroTitle: "Matriz Diferencial: Burnout vs Estrés",
      heroLead: "¿Tu cansancio es estrés agudo o agotamiento crónico sistémico? Descúbrelo ubicando tu tensión y agotamiento en un cuadrante 2D interactivo.",
      chip1: "6 Preguntas Clave",
      chip2: "Cuadrante 2D",
      chip3: "100% Privado y Local",
      screenTitle: "Autoevaluación de Síntomas",
      screenSub: "Selecciona la frecuencia con la que experimentaste cada patrón en las últimas 2 semanas.",
      badgeStress: "Estrés (Tensión)",
      badgeBurnout: "Burnout (Agotamiento)",
      opt0: "Rara vez (0)",
      opt1: "A veces (1)",
      opt2: "A menudo (2)",
      opt3: "Siempre (3)",
      q1: "1. Urgencia y pensamientos acelerados: Siento una presión urgente por resolverlo todo de inmediato.",
      q2: "2. Agotamiento emocional: Los fines de semana y el descanso ya no me devuelven la energía.",
      q3: "3. Hiperactivación física: Tensión muscular, respiración corta o impaciencia constante.",
      q4: "4. Cinismo y desapego: Siento desconexión emocional, apatía o irritabilidad hacia el trabajo.",
      q5: "5. Sobreinvolucramiento: Me preocupo excesivamente por los resultados, causándome ansiedad.",
      q6: "6. Desesperanza e ineficacia: Siento que \"nada de lo que haga importa ya\".",
      calcBtn: "Calcular Coordenada",
      resetBtn: "Restablecer",
      verdictBadge: "VEREDICTO DIFERENCIAL",
      quadCrisis: "🔥 Sobrecarga de Crisis",
      quadCrisisSub: "Alto Estrés + Alto Burnout",
      quadStress: "⚡ Zona de Estrés Agudo",
      quadStressSub: "Alta Tensión, Energía Preservada",
      quadBurnout: "🧊 Zona de Burnout Crónico",
      quadBurnoutSub: "Agotamiento Alto, Cinismo Dominante",
      quadHealthy: "🌱 Adaptación Saludable",
      quadHealthySub: "Carga Manejable, Buena Recuperación",
      stressMeterLabel: "Tensión Situacional (Estrés)",
      burnoutMeterLabel: "Agotamiento Sistémico (Burnout)",
      protocolTitle: "Protocolos de Recuperación Recomendados:",
      copyBtn: "Copiar Informe",
      copied: "¡Informe copiado al portapapeles!",
      shareBtn: "Compartir Veredicto",
      bridgeStressTitle: "Test de Estrés Completo",
      bridgeStressDesc: "Analiza 5 dimensiones de estrés con plan de descompresión de 7 días.",
      bridgeGroundingTitle: "Herramienta de Anclaje 5-4-3-2-1",
      bridgeGroundingDesc: "Desescalada somática de ansiedad y pánico con suspiro fisiológico guiado.",
      bridgeMatrixTitle: "Trayectoria de Mi Yo Futuro",
      bridgeMatrixDesc: "Descubre arquetipos de recuperación para proteger tu energía contra el agotamiento crónico.",
      discTitle: "Aviso Científico y Editorial:",
      discText: "Esta herramienta educativa compara tensión nerviosa aguda con agotamiento crónico ocupacional. No constituye un diagnóstico médico.",
      vCrisisTitle: "Sobrecarga de Crisis (Doble Carga)",
      vCrisisDesc: "Tus respuestas muestran mucha tensión y mucho agotamiento. Suelta hoy lo que puedas y habla con un médico o psicólogo si dura semanas o te cuesta el día a día.",
      vCrisisProtocols: ["Pausa tareas secundarias y asegura descanso absoluto.", "Practica suspiro fisiológico durante 5 minutos para calmar el sistema.", "Consulta con un profesional de la salud o terapeuta de confianza."],
      vStressTitle: "Estrés Agudo Dominante",
      vStressDesc: "Tensión física y urgencia altas, pero tu motivación y capacidad base siguen intactas.",
      vStressProtocols: ["Aplica la matriz Eisenhower para priorizar y delegar.", "Haz pausas somáticas de 10 minutos entre bloques de trabajo.", "Explora tus fuentes de estrés con nuestro Test de Estrés."],
      vBurnoutTitle: "Burnout Crónico Dominante",
      vBurnoutDesc: "Poca ansiedad aguda, pero agotamiento emocional y desconexión severos. Necesitas límites firmes.",
      vBurnoutProtocols: ["Establece límites claros ante demandas que drenan tu energía.", "Reconstruye tu eficacia con micro-éxitos cotidianos.", "Haz el Test de Burnout para identificar el patrón exacto."],
      vHealthyTitle: "Adaptación Saludable",
      vHealthyDesc: "Tu tensión y agotamiento se encuentran en niveles seguros y sostenibles.",
      vHealthyProtocols: ["Mantén tus hábitos de descanso, ejercicio y límites.", "Conserva tiempo de margen en tu agenda.", "Usa nuestra Matriz de Decisiones para transiciones importantes."],
      back: "← Catálogo de Herramientas",
      skip: "Saltar al Test",
      langLabel: "Idioma:",
      privacy: "Privacidad",
      terms: "Términos"
    },
    de: {
      title: "Burnout vs. Stress Differenzial-Matrix | DopaBrain",
      metaDesc: "Kostenlose Differenzial-Analyse: Akuter Stress oder chronisches Burnout? Bestimmen Sie Ihre 2D-Koordinaten aus Anspannung und Erschöpfung.",
      kicker: "DIFFERENZIAL-DIAGNOSTIK FÜR ERSCHÖPFUNG",
      heroTitle: "Burnout vs. Stress Differenzial-Matrix",
      heroLead: "Handelt es sich um situativen Stress oder chronisches Burnout? Verorten Sie Ihre emotionale Belastung im interaktiven 2D-Quadranten.",
      chip1: "6 Schlüsselfragen",
      chip2: "2D-Koordinatensystem",
      chip3: "100% Lokal & Privat",
      screenTitle: "Symptom-Selbsteinschätzung",
      screenSub: "Wie oft traten diese Muster in den letzten 2 Wochen bei Ihnen auf?",
      badgeStress: "Stress (Anspannung)",
      badgeBurnout: "Burnout (Erschöpfung)",
      opt0: "Selten (0)",
      opt1: "Manchmal (1)",
      opt2: "Oft (2)",
      opt3: "Ständig (3)",
      q1: "1. Dringlichkeit & Gedankenrasen: Ich verspüre massiven Druck, alles sofort zu lösen.",
      q2: "2. Emotionale Leere: Wochenenden und Schlaf reichen nicht mehr aus, um Energie aufzubauen.",
      q3: "3. Körperliche Übererregung: Muskelverspannungen, flacher Atem oder innere Unruhe.",
      q4: "4. Zynismus & Distanzierung: Ich fühle mich emotional abgestumpft und reizbar gegenüber der Arbeit.",
      q5: "5. Übermäßige Involviertheit: Ich sorge mich extrem um Ergebnisse, was zu Unruhe führt.",
      q6: "6. Hilflosigkeit: Das Gefühl, dass meine Bemühungen ohnehin nichts mehr bewirken.",
      calcBtn: "Erschöpfungskoordinate berechnen",
      resetBtn: "Zurücksetzen",
      verdictBadge: "DIFFERENZIAL-VERDIKT",
      quadCrisis: "🔥 Krisen-Überlastung",
      quadCrisisSub: "Hoher Stress + Hohes Burnout",
      quadStress: "⚡ Akute Stresszone",
      quadStressSub: "Hohe Anspannung, Grundenergie intakt",
      quadBurnout: "🧊 Chronische Burnoutzone",
      quadBurnoutSub: "Tiefe Erschöpfung, Zynismus dominiert",
      quadHealthy: "🌱 Ausgeglichene Anpassung",
      quadHealthySub: "Beherrschbare Belastung, gute Erholung",
      stressMeterLabel: "Situative Anspannung (Stress)",
      burnoutMeterLabel: "Systemische Erschöpfung (Burnout)",
      protocolTitle: "Empfohlene Erholungs-Maßnahmen:",
      copyBtn: "Bericht kopieren",
      copied: "Bericht in die Zwischenablage kopiert!",
      shareBtn: "Ergebnis teilen",
      bridgeStressTitle: "Ausführlicher Stresstest",
      bridgeStressDesc: "Analysieren Sie 5 Stresskategorien mit 7-Tage-Entlastungsplan.",
      bridgeGroundingTitle: "5-4-3-2-1 Grounding-Übung",
      bridgeGroundingDesc: "Somatische Deeskalation von akuter Angst und Panik mit physiologischem Seufzen.",
      bridgeMatrixTitle: "Zukunfts-Ich Erholungspfad",
      bridgeMatrixDesc: "Entdecken Sie Archetypen zur Erholung und schützen Sie Ihre Energie vor chronischem Burnout.",
      discTitle: "Wissenschaftlicher Hinweis:",
      discText: "Dieses Tool dient der pädagogischen Selbstreflexion und ersetzt keine ärztliche Diagnose.",
      vCrisisTitle: "Krisen-Überlastung (Doppelbelastung)",
      vCrisisDesc: "Deine Antworten zeigen starke Anspannung und tiefe Erschöpfung. Leg heute ab, was geht, und sprich mit einer Ärztin, einem Arzt oder einer Beratung, wenn es seit Wochen so ist oder der Alltag schwerfällt.",
      vCrisisProtocols: ["Nicht-essenzielle Aufgaben sofort stoppen.", "Täglich 5 Minuten physiologisches Seufzen anwenden.", "Professionelle therapeutische Unterstützung in Betracht ziehen."],
      vStressTitle: "Akuter Stress dominant",
      vStressDesc: "Hohe Anspannung, aber Motivation und Ressourcen sind erhalten.",
      vStressProtocols: ["Eisenhower-Prinzip zur Aufgabenreduktion anwenden.", "10-minütige Bewegungspausen fest einplanen.", "Belastungsfaktoren im Stresstest prüfen."],
      vBurnoutTitle: "Chronisches Burnout dominant",
      vBurnoutDesc: "Wenig akute Unruhe, aber tiefe Erschöpfung und Distanzierung. Klare Grenzen nötig.",
      vBurnoutProtocols: ["Gesunde 'Nein'-Grenzen gegenüber Energieräubern setzen.", "Selbstwirksamkeit durch Mikrosiege schrittweise stärken.", "Ursachen im Burnout-Test vertiefen."],
      vHealthyTitle: "Ausgeglichene Anpassung",
      vHealthyDesc: "Anspannung und Erschöpfung befinden sich in einem stabilen Bereich.",
      vHealthyProtocols: ["Bestehende Schlafgewohnheiten und Hobbys beibehalten.", "Pufferzeiten im Kalender reservieren.", "Entscheidungsmatrix bei größeren Weichenstellungen nutzen."],
      back: "← Tool-Katalog",
      skip: "Direkt zum Test",
      langLabel: "Sprache:",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen"
    },
    fr: {
      title: "Matrice Différentielle : Burnout vs Stress | DopaBrain",
      metaDesc: "Évaluez si votre fatigue relève du stress aigu ou de l'épuisement professionnel (burnout) grâce à notre matrice 2D tension vs épuisement.",
      kicker: "ÉVALUATION DIFFÉRENTIELLE DE LA FATIGUE",
      heroTitle: "Matrice Différentielle : Burnout vs Stress",
      heroLead: "Simple coup de stress ou véritable épuisement professionnel ? Identifiez vos coordonnées émotionnelles sur un cadran 2D interactif.",
      chip1: "6 Questions Ciblées",
      chip2: "Quadrant 2D",
      chip3: "100% Local & Confidentiel",
      screenTitle: "Auto-évaluation des Symptômes",
      screenSub: "Indiquez la fréquence ressentie au cours des 2 dernières semaines.",
      badgeStress: "Stress (Tension)",
      badgeBurnout: "Burnout (Épuisement)",
      opt0: "Rarement (0)",
      opt1: "Parfois (1)",
      opt2: "Souvent (2)",
      opt3: "Constamment (3)",
      q1: "1. Sentiment d'urgence : J'ai l'impression de devoir tout régler sur-le-champ.",
      q2: "2. Épuisement émotionnel : Les week-ends et le repos ne suffisent plus à me recharger.",
      q3: "3. Hyperactivation physique : Tensions musculaires, souffle court, fébrilité constante.",
      q4: "4. Cynisme et détachement : Je ressens un engourdissement ou de l'irritabilité face au travail.",
      q5: "5. Surinvestissement anxieux : Je m'inquiète excessivement des résultats et des jugements.",
      q6: "6. Impuissance et perte de sens : L'impression que mes efforts ne servent plus à rien.",
      calcBtn: "Calculer les coordonnées",
      resetBtn: "Réinitialiser",
      verdictBadge: "VERDICT DIFFÉRENTIEL",
      quadCrisis: "🔥 Surcharge de Crise",
      quadCrisisSub: "Stress Élevé + Burnout Élevé",
      quadStress: "⚡ Zone de Stress Aigu",
      quadStressSub: "Forte Tension, Énergie Préservée",
      quadBurnout: "🧊 Zone de Burnout Chronique",
      quadBurnoutSub: "Épuisement Sévère, Cynisme",
      quadHealthy: "🌱 Adaptation Équilibrée",
      quadHealthySub: "Charge Maîtrisée, Bonne Récupération",
      stressMeterLabel: "Tension Situationnelle (Stress)",
      burnoutMeterLabel: "Épuisement Systémique (Burnout)",
      protocolTitle: "Protocoles de Récupération Recommandés :",
      copyBtn: "Copier le bilan",
      copied: "Bilan copié dans le presse-papiers !",
      shareBtn: "Partager le verdict",
      bridgeStressTitle: "Bilan Complet du Stress",
      bridgeStressDesc: "Évaluez vos 5 sources de stress et planifiez 7 jours de décompression.",
      bridgeGroundingTitle: "Outil d'Ancrage 5-4-3-2-1",
      bridgeGroundingDesc: "Désescalade somatique de l'anxiété avec soupir physiologique guidé.",
      bridgeMatrixTitle: "Trajectoire du Moi Futur",
      bridgeMatrixDesc: "Découvrez des archétypes de récupération pour préserver votre énergie du surmenage.",
      discTitle: "Avertissement Scientifique :",
      discText: "Cet outil éducatif ne remplace aucun avis médical ou diagnostic clinique.",
      vCrisisTitle: "Surcharge de Crise (Double Poids)",
      vCrisisDesc: "Vos réponses montrent une forte tension et un grand épuisement. Posez aujourd’hui ce que vous pouvez et parlez à un médecin ou à un psychologue si cela dure depuis des semaines ou si le quotidien devient difficile.",
      vCrisisProtocols: ["Stoppez immédiatement les obligations secondaires.", "Pratiquez le soupir physiologique 5 min par jour pour apaiser l'organisme.", "Consultez un professionnel de santé qualifié."],
      vStressTitle: "Stress Aigu Dominant",
      vStressDesc: "Tension élevée mais motivation intacte. Priorisez l'organisation et la relaxation corporelle.",
      vStressProtocols: ["Triez vos priorités via la matrice d'Eisenhower.", "Planifiez des pauses corporelles de 10 minutes.", "Identifiez vos déclencheurs avec notre test de stress."],
      vBurnoutTitle: "Burnout Chronique Dominant",
      vBurnoutDesc: "Moins d'agitation, mais une fatigue émotionnelle et un détachement profonds. Posez des limites.",
      vBurnoutProtocols: ["Posez des limites claires et refusez les sollicitations excessives.", "Retrouvez confiance par de petites micro-victoires concrètes.", "Approfondissez votre analyse avec le test de burnout."],
      vHealthyTitle: "Adaptation Équilibrée",
      vHealthyDesc: "Vos niveaux de tension et de fatigue sont dans des seuils sains et durables.",
      vHealthyProtocols: ["Préservez vos rythmes de sommeil et de déconnexion.", "Gardez des marges de sécurité dans votre emploi du temps.", "Utilisez notre matrice décisionnelle lors des choix majeurs."],
      back: "← Catalogue d'outils",
      skip: "Passer au test",
      langLabel: "Langue :",
      privacy: "Confidentialité",
      terms: "Conditions"
    },
    pt: {
      title: "Matriz Diferencial: Burnout vs Estresse | DopaBrain",
      metaDesc: "Avaliação gratuita: estresse situacional ou esgotamento crônico (burnout)? Mapeie sua fadiga em um quadrante 2D interativo.",
      kicker: "AVALIAÇÃO DIFERENCIAL DE FADIGA",
      heroTitle: "Matriz Diferencial: Burnout vs Estresse",
      heroLead: "Seu cansaço é estresse agudo ou esgotamento crônico? Descubra mapeando sua tensão e exaustão em um quadrante 2D.",
      chip1: "6 Questões Essenciais",
      chip2: "Quadrante 2D",
      chip3: "100% Local e Privado",
      screenTitle: "Autoavaliação de Sintomas",
      screenSub: "Indique a frequência com que vivenciou cada reação nas últimas 2 semanas.",
      badgeStress: "Estresse (Tensão)",
      badgeBurnout: "Burnout (Exaustão)",
      opt0: "Raramente (0)",
      opt1: "Às vezes (1)",
      opt2: "Frequentemente (2)",
      opt3: "Constantemente (3)",
      q1: "1. Urgência e pensamentos acelerados: Sinto pressão para resolver tudo imediatamente.",
      q2: "2. Exaustão emocional: Fins de semana e sono não recarregam mais minha energia.",
      q3: "3. Hiperativação física: Tensão muscular, respiração curta ou agitação constante.",
      q4: "4. Cinismo e distanciamento: Sinto frieza, desconexão ou irritabilidade com o trabalho.",
      q5: "5. Sobreinvestimento ansioso: Preocupo-me excessivamente com resultados e cobranças.",
      q6: "6. Sensação de ineficácia: Sinto que \"nada do que faço tem valor ou efeito\".",
      calcBtn: "Calcular Coordenada",
      resetBtn: "Redefinir",
      verdictBadge: "VEREDITO DIFERENCIAL",
      quadCrisis: "🔥 Sobrecarga de Crise",
      quadCrisisSub: "Alto Estresse + Alto Burnout",
      quadStress: "⚡ Zona de Estresse Agudo",
      quadStressSub: "Alta Tensão, Energia Mantida",
      quadBurnout: "🧊 Zona de Burnout Crônico",
      quadBurnoutSub: "Exaustão Severa, Cinismo",
      quadHealthy: "🌱 Adaptação Saudável",
      quadHealthySub: "Carga Manejável, Boa Recuperação",
      stressMeterLabel: "Tensão Situacional (Estresse)",
      burnoutMeterLabel: "Esgotamento Sistêmico (Burnout)",
      protocolTitle: "Protocolos de Recuperação Recomendados:",
      copyBtn: "Copiar Relatório",
      copied: "Relatório copiado para a área de transferência!",
      shareBtn: "Compartilhar Veredito",
      bridgeStressTitle: "Check-up de Estresse",
      bridgeStressDesc: "Analise 5 áreas de estresse com plano prático de descompressão.",
      bridgeGroundingTitle: "Ferramenta de Aterramento 5-4-3-2-1",
      bridgeGroundingDesc: "Desescalada somática de ansiedade e pânico com suspiro fisiológico guiado.",
      bridgeMatrixTitle: "Trajetória do Meu Eu Futuro",
      bridgeMatrixDesc: "Descubra arquétipos de recuperação e proteja sua energia futura contra o esgotamento.",
      discTitle: "Aviso Legal & Científico:",
      discText: "Ferramenta reflexiva educacional. Não substitui consulta médica ou diagnóstico formal.",
      vCrisisTitle: "Sobrecarga de Crise",
      vCrisisDesc: "Suas respostas mostram muita tensão e muito esgotamento. Largue hoje o que puder e fale com um médico ou psicólogo se isso já dura semanas ou se o dia a dia está difícil.",
      vCrisisProtocols: ["Pause tarefas secundárias imediatamente.", "Faça o suspiro fisiológico por 5 min ao dia.", "Busque acompanhamento com um profissional de saúde mental."],
      vStressTitle: "Estresse Agudo Predominante",
      vStressDesc: "Tensão alta, mas motivação preservada. Foque em organização e relaxamento corporal.",
      vStressProtocols: ["Organize prioridades na matriz de Eisenhower.", "Faça pausas corporais de 10 minutos.", "Mapeie os gatilhos no teste de estresse."],
      vBurnoutTitle: "Burnout Crônico Predominante",
      vBurnoutDesc: "Pouca ansiedade aguda, mas exaustão e cinismo profundos. Defina limites claros.",
      vBurnoutProtocols: ["Estabeleça limites firmes contra demandas que drenam energia.", "Restabeleça a autoconfiança com microvitórias.", "Aprofunde no teste de perfil de burnout."],
      vHealthyTitle: "Adaptação Saudável",
      vHealthyDesc: "Níveis equilibrados e sustentáveis de estresse e energia.",
      vHealthyProtocols: ["Mantenha sua rotina regular de sono e lazer.", "Mantenha margens livres na agenda.", "Utilize a matriz decisória ao planejar novos passos."],
      back: "← Catálogo de Ferramentas",
      skip: "Pular para o teste",
      langLabel: "Idioma:",
      privacy: "Privacidade",
      terms: "Termos"
    },
    ru: {
      title: "Выгорание или стресс: дифференциальная матрица | DopaBrain",
      metaDesc: "Бесплатный тест различия выгорания и стресса. Определите свой уровень истощения и напряжения в 2D-системе координат.",
      kicker: "ДИФФЕРЕНЦИАЛЬНЫЙ ТЕСТ УСТАЛОСТИ",
      heroTitle: "Выгорание или стресс: матрица различий",
      heroLead: "Это ситуативный стресс или системное эмоциональное выгорание? Узнайте точное положение на 2D-матрице напряжения и истощения.",
      chip1: "6 Ключевых Вопросов",
      chip2: "2D-Координаты",
      chip3: "100% Локально и Анонимно",
      screenTitle: "Самооценка Симптомов",
      screenSub: "Как часто за последние 2 недели вы ощущали следующие проявления?",
      badgeStress: "Стресс (Напряжение)",
      badgeBurnout: "Выгорание (Истощение)",
      opt0: "Редко (0)",
      opt1: "Иногда (1)",
      opt2: "Часто (2)",
      opt3: "Постоянно (3)",
      q1: "1. Спешка и навязчивые мысли: Чувствую давление решить всё немедленно.",
      q2: "2. Эмоциональное истощение: Выходные и сон больше не восстанавливают силы.",
      q3: "3. Физическое перевозбуждение: Мышечные спазмы, поверхностное дыхание, тревога.",
      q4: "4. Цинизм и отстраненность: Чувствую онемение, раздражение или равнодушие к работе.",
      q5: "5. Чрезмерная включенность: Слишком переживаю за результат, испытывая сильный стресс.",
      q6: "6. Бессилие: Кажется, будто любые усилия бессмысленны.",
      calcBtn: "Рассчитать координаты",
      resetBtn: "Сброс",
      verdictBadge: "ДИФФЕРЕНЦИАЛЬНЫЙ ВЕРДИКТ",
      quadCrisis: "🔥 Кризисная Перегрузка",
      quadCrisisSub: "Высокий Стресс + Сильное Выгорание",
      quadStress: "⚡ Зона Острого Стресса",
      quadStressSub: "Высокое Напряжение, Энергия Сохранена",
      quadBurnout: "🧊 Зона Хронического Выгорания",
      quadBurnoutSub: "Глубокое Истощение, Цинизм",
      quadHealthy: "🌱 Сбалансированная Адаптация",
      quadHealthySub: "Контролируемая Нагрузка, Хороший Отдых",
      stressMeterLabel: "Ситуативное Напряжение (Стресс)",
      burnoutMeterLabel: "Системное Истощение (Выгорание)",
      protocolTitle: "Рекомендуемые Шаги Восстановления:",
      copyBtn: "Копировать отчет",
      copied: "Отчет скопирован в буфер обмена!",
      shareBtn: "Поделиться вердиктом",
      bridgeStressTitle: "Тест на Стресс",
      bridgeStressDesc: "Оцените 5 сфер напряжения и составьте план декомпрессии на 7 дней.",
      bridgeGroundingTitle: "Техника Заземления 5-4-3-2-1",
      bridgeGroundingDesc: "Соматическое снятие тревоги и паники с помощью физиологического вздоха.",
      bridgeMatrixTitle: "Траектория Будущего Я",
      bridgeMatrixDesc: "Откройте архетипы восстановления и защитите свою энергию от хронического выгорания.",
      discTitle: "Научное Предупреждение:",
      discText: "Инструмент предназначен для самопознания и не заменяет медицинскую консультацию.",
      vCrisisTitle: "Кризисная Перегрузка",
      vCrisisDesc: "По ответам у вас и сильное напряжение, и глубокая усталость. Отложите сегодня всё, что можно, и поговорите с врачом или психологом, если это длится неделями или мешает жить.",
      vCrisisProtocols: ["Немедленно отложите некритичные дела.", "Выполняйте технику физиологического вздоха 5 минут в день.", "Обратитесь за поддержкой к специалисту."],
      vStressTitle: "Доминирует Острый Стресс",
      vStressDesc: "Высокая тревожность, но жизненные ресурсы и мотивация в порядке.",
      vStressProtocols: ["Используйте матрицу Эйзенхауэра для расстановки приоритетов.", "Внедрите 10-минутные физические перерывы.", "Пройдите тест на стресс для точечной работы."],
      vBurnoutTitle: "Доминирует Хроническое Выгорание",
      vBurnoutDesc: "Меньше паники, но преобладает опустошение и цинизм. Нужны жесткие границы.",
      vBurnoutProtocols: ["Установите границы в общении и научитесь говорить 'нет'.", "Возвращайте веру в себя через микроуспехи.", "Определите первопричину в тесте выгорания."],
      vHealthyTitle: "Сбалансированная Адаптация",
      vHealthyDesc: "Показатели в норме, защитные механизмы психики справляются отлично.",
      vHealthyProtocols: ["Поддерживайте текущий режим сна и отдыха.", "Оставляйте свободные окна в расписании.", "Используйте матрицу решений при планировании шагов."],
      back: "← Каталог инструментов",
      skip: "Перейти к тесту",
      langLabel: "Язык:",
      privacy: "Конфиденциальность",
      terms: "Условия"
    },
    hi: {
      title: "बर्नआउट बनाम तनाव अंतर मैट्रिक्स | DopaBrain",
      metaDesc: "निःशुल्क बर्नआउट बनाम तनाव अंतर मूल्यांकन। 2D मैट्रिक्स पर अपनी थकान को मापें और सही समाधान पाएं।",
      kicker: "थकान अंतर मूल्यांकन",
      heroTitle: "बर्नआउट बनाम तनाव अंतर मैट्रिक्स",
      heroLead: "क्या यह सामान्य तनाव है या गहरा बर्नआउट? 2D तनाव और थकान निर्देशांक पर अपनी वास्तविक स्थिति जानें।",
      chip1: "6 प्रमुख प्रश्न",
      chip2: "2D निर्देशांक ग्रिड",
      chip3: "100% निजी व सुरक्षित",
      screenTitle: "लक्षण स्व-मूल्यांकन",
      screenSub: "पिछले 2 हफ्तों में अपने अनुभवों के आधार पर चुनें।",
      badgeStress: "तनाव (दबाव)",
      badgeBurnout: "बर्नआउट (थकान)",
      opt0: "शायद ही कभी (0)",
      opt1: "कभी-कभी (1)",
      opt2: "अक्सर (2)",
      opt3: "हमेशा (3)",
      q1: "1. जल्दबाजी और बेचैनी: सब कुछ तुरंत ठीक करने का तीव्र दबाव महसूस होना।",
      q2: "2. भावनात्मक खालीपन: सप्ताहांत और नींद के बाद भी ऊर्जा न लौटना।",
      q3: "3. शारीरिक खिंचाव: मांसपेशियों में तनाव, उथली सांसें या अधीरता।",
      q4: "4. अलगाव और उदासीनता: काम या लोगों के प्रति सुन्नता या चिड़चिड़ापन महसूस होना।",
      q5: "5. अत्यधिक चिंता: परिणामों को लेकर अत्यधिक परेशान रहना।",
      q6: "6. लाचारी: ऐसा लगना कि मेरे किसी प्रयास का कोई असर नहीं हो रहा।",
      calcBtn: "निर्देशांक की गणना करें",
      resetBtn: "रीसेट",
      verdictBadge: "अंतर परिणाम",
      quadCrisis: "🔥 संकट अधिभार",
      quadCrisisSub: "उच्च तनाव + गहरा बर्नआउट",
      quadStress: "⚡ तीव्र तनाव क्षेत्र",
      quadStressSub: "उच्च खिंचाव, ऊर्जा बरकरार",
      quadBurnout: "🧊 क्रोनिक बर्नआउट क्षेत्र",
      quadBurnoutSub: "गहरी थकान, उदासीनता हावी",
      quadHealthy: "🌱 संतुलित अनुकूलन",
      quadHealthySub: "नियंत्रणीय तनाव, अच्छा सुधार",
      stressMeterLabel: "परिस्थितिजन्य तनाव (Stress)",
      burnoutMeterLabel: "प्रणालीगत थकान (Burnout)",
      protocolTitle: "सुझाए गए सुधार कदम:",
      copyBtn: "रिपोर्ट कॉपी करें",
      copied: "रिपोर्ट क्लिपबोर्ड पर कॉपी हो गई!",
      shareBtn: "निर्णय साझा करें",
      bridgeStressTitle: "पूर्ण तनाव जांच",
      bridgeStressDesc: "5 तनाव क्षेत्रों का विश्लेषण करें और 7-दिवसीय रीसेट योजना बनाएं।",
      bridgeGroundingTitle: "5-4-3-2-1 ग्राउंडिंग टूल",
      bridgeGroundingDesc: "निर्देशित शारीरिक श्वास तकनीक से तीव्र चिंता और घबराहट को शांत करें।",
      bridgeMatrixTitle: "भविष्य का आत्म पुनर्प्राप्ति",
      bridgeMatrixDesc: "क्रोनिक बर्नआउट से उबरने के लिए पुनर्प्राप्ति आर्कटाइप खोजें और अपनी ऊर्जा सुरक्षित करें।",
      discTitle: "वैज्ञानिक सूचना:",
      discText: "यह एक शैक्षणिक उपकरण है और किसी चिकित्सकीय निदान का विकल्प नहीं है।",
      vCrisisTitle: "संकट अधिभार (दोहरा बोझ)",
      vCrisisDesc: "आपके जवाबों में तनाव और थकान दोनों ज़्यादा दिखते हैं। आज जो छोड़ सकें, छोड़ दें। अगर यह हफ़्तों से है या रोज़ के काम मुश्किल हैं, तो डॉक्टर या काउंसलर से बात करें।",
      vCrisisProtocols: ["गैर-जरूरी कामों को तुरंत रोकें।", "दिन में 5 मिनट फिजियोलॉजिकल सांस लेने का अभ्यास करें।", "किसी विशेषज्ञ से परामर्श लेने पर विचार करें।"],
      vStressTitle: "तीव्र तनाव प्रमुख",
      vStressDesc: "तनाव अधिक है, लेकिन आपकी मूल ऊर्जा और काम करने की इच्छा अभी भी मौजूद है।",
      vStressProtocols: ["आइजनहावर मैट्रिक्स के साथ प्राथमिकताओं को व्यवस्थित करें।", "काम के बीच 10 मिनट का शारीरिक ब्रेक लें।", "तनाव परीक्षण से मुख्य कारणों को पहचानें।"],
      vBurnoutTitle: "क्रोनिक बर्नआउट प्रमुख",
      vBurnoutDesc: "चिंता कम है, लेकिन भावनात्मक खालीपन और उदासीनता अधिक है। सीमाएं तय करना आवश्यक है।",
      vBurnoutProtocols: ["ऊर्जा सोखने वाले कार्यों और लोगों से स्पष्ट सीमाएं बनाएं।", "छोटी-छोटी जीतों के साथ अपना आत्मविश्वास वापस पाएं।", "बर्नआउट टेस्ट से मूल कारण की जांच करें।"],
      vHealthyTitle: "संतुलित अनुकूलन",
      vHealthyDesc: "तनाव और थकान दोनों सामान्य और स्वस्थ सीमा के भीतर हैं।",
      vHealthyProtocols: ["अपनी नींद और आराम की दिनचर्या बनाए रखें।", "शेड्यूल में खाली समय अवश्य रखें।", "बड़े निर्णयों के लिए निर्णय मैट्रिक्स का उपयोग करें।"],
      back: "← उपकरण सूची",
      skip: "परीक्षण पर जाएं",
      langLabel: "भाषा:",
      privacy: "गोपनीयता",
      terms: "नियम"
    },
    id: {
      title: "Matriks Perbedaan Burnout vs Stres | DopaBrain",
      metaDesc: "Kuis interaktif gratis: Stres situasional atau burnout kronis? Petakan kelelahan Anda pada kuadran 2D ketegangan vs keletihan.",
      kicker: "ASESMEN DIFERENSIAL KELELAHAN",
      heroTitle: "Matriks Perbedaan Burnout vs Stres",
      heroLead: "Apakah kelelahan Anda merupakan stres situasional akut atau burnout sistemik kronis? Petakan ketegangan dan keletihan Anda pada kuadran 2D.",
      chip1: "6 Pertanyaan Kunci",
      chip2: "Kuadran 2D",
      chip3: "100% Lokal & Privat",
      screenTitle: "Penilaian Mandiri Gejala",
      screenSub: "Pilih seberapa sering Anda mengalami pola ini dalam 2 minggu terakhir.",
      badgeStress: "Stres (Ketegangan)",
      badgeBurnout: "Burnout (Keletihan)",
      opt0: "Jarang (0)",
      opt1: "Kadang (1)",
      opt2: "Sering (2)",
      opt3: "Selalu (3)",
      q1: "1. Ketergesaan & Pikiran Berpacu: Merasa tekanan mendesak untuk menyelesaikan semuanya segera.",
      q2: "2. Kehabisan Emosional: Akhir pekan dan tidur tidak lagi memulihkan energi saya.",
      q3: "3. Ketegangan Fisik: Otot tegang, napas pendek, atau gelisah tak menentu.",
      q4: "4. Sinisme & Menjauh: Merasa mati rasa secara emosional atau mudah kesal pada pekerjaan.",
      q5: "5. Terlalu Emosional: Sangat cemas memikirkan hasil hingga gelisah.",
      q6: "6. Ketidakberdayaan: Merasa bahwa \"apapun yang saya lakukan tidak lagi berguna\".",
      calcBtn: "Hitung Titik Koordinat",
      resetBtn: "Reset",
      verdictBadge: "HASIL DIFERENSIAL",
      quadCrisis: "🔥 Beban Krisis Berlebih",
      quadCrisisSub: "Stres Tinggi + Burnout Tinggi",
      quadStress: "⚡ Zona Stres Akut",
      quadStressSub: "Ketegangan Tinggi, Energi Terjaga",
      quadBurnout: "🧊 Zona Burnout Kronis",
      quadBurnoutSub: "Keletihan Parah, Sinisme Mendominasi",
      quadHealthy: "🌱 Adaptasi Seimbang",
      quadHealthySub: "Beban Terkendali, Pemulihan Baik",
      stressMeterLabel: "Ketegangan Situasional (Stres)",
      burnoutMeterLabel: "Keletihan Sistemik (Burnout)",
      protocolTitle: "Protokol Pemulihan yang Disarankan:",
      copyBtn: "Salin Laporan",
      copied: "Laporan berhasil disalin ke papan klip!",
      shareBtn: "Bagikan Hasil",
      bridgeStressTitle: "Tes Stres Lengkap",
      bridgeStressDesc: "Analisis 5 kategori stres dengan rencana dekompresi 7 hari.",
      bridgeGroundingTitle: "Alat Grounding 5-4-3-2-1",
      bridgeGroundingDesc: "Meredakan kecemasan dan panik somatik dengan teknik pernapasan terpandu.",
      bridgeMatrixTitle: "Jalur Diri Masa Depan",
      bridgeMatrixDesc: "Temukan arketipe pemulihan dan lindungi energi masa depan Anda dari kelelahan kronis.",
      discTitle: "Batasan Ilmiah:",
      discText: "Alat ini ditujukan untuk refleksi diri edukatif dan bukan pengganti diagnosis medis.",
      vCrisisTitle: "Beban Krisis Berlebih",
      vCrisisDesc: "Jawaban Anda menunjukkan ketegangan dan kelelahan yang sama-sama tinggi. Lepaskan yang bisa dilepas hari ini, dan bicaralah dengan dokter atau konselor jika sudah berminggu-minggu atau keseharian terasa berat.",
      vCrisisProtocols: ["Hentikan segera tugas-tugas non-esensial.", "Lakukan desahan fisiologis 5 menit sehari.", "Pertimbangkan berkonsultasi dengan profesional kesehatan mental."],
      vStressTitle: "Stres Akut Mendominasi",
      vStressDesc: "Ketegangan tinggi tetapi motivasi dan cadangan energi masih bertahan.",
      vStressProtocols: ["Gunakan matriks Eisenhower untuk menyaring prioritas.", "Selipkan jeda fisik 10 menit di sela kerja.", "Periksa pemicu spesifik di tes stres."],
      vBurnoutTitle: "Burnout Kronis Mendominasi",
      vBurnoutDesc: "Kecemasan tidak terlalu kentara, tetapi kehabisan emosi dan keputusasaan sangat kuat.",
      vBurnoutProtocols: ["Terapkan batasan tegas terhadap tuntutan yang menguras energi.", "Bangun kembali rasa percaya diri melalui kemenangan-kemenangan kecil.", "Periksa faktor penyebabnya di tes burnout."],
      vHealthyTitle: "Adaptasi Seimbang",
      vHealthyDesc: "Ketegangan dan keletihan berada dalam ambang batas normal dan sehat.",
      vHealthyProtocols: ["Pertahankan pola tidur dan istirahat Anda saat ini.", "Sediakan waktu luang di jadwal harian.", "Gunakan matriks keputusan saat menghadapi pilihan besar."],
      back: "← Katalog Alat",
      skip: "Langsung ke Tes",
      langLabel: "Pilih Bahasa:",
      privacy: "Privasi",
      terms: "Syarat Ketentuan"
    },
    tr: {
      title: "Tükenmişlik vs Stres Ayırıcı Matris | DopaBrain",
      metaDesc: "Ücretsiz tükenmişlik (burnout) ve stres ayrım testi. Yorgunluğunuzu 2D gerilim ve tükenme matrisinde konumlandırın.",
      kicker: "YORGUNLUK AYIRICI DEĞERLENDİRME",
      heroTitle: "Tükenmişlik vs Stres Ayırıcı Matris",
      heroLead: "Yaşadığınız şey geçici akut stres mi yoksa kronik tükenmişlik mi? 2D koordinat sisteminde gerilim ve tükenmişlik düzeyinizi keşfedin.",
      chip1: "6 Temel Soru",
      chip2: "2D Koordinat Sistemi",
      chip3: "%100 Yerel ve Gizli",
      screenTitle: "Belirti Öz Değerlendirmesi",
      screenSub: "Son 2 haftadaki deneyimlerinize göre uygun sıklığı seçin.",
      badgeStress: "Stres (Gerilim)",
      badgeBurnout: "Tükenmişlik (Tükenme)",
      opt0: "Nadiren (0)",
      opt1: "Bazen (1)",
      opt2: "Sık sık (2)",
      opt3: "Sürekli (3)",
      q1: "1. Acele ve Düşünce Fırtınası: Her şeyi anında çözmem gerektiğine dair yoğun bir baskı hissediyorum.",
      q2: "2. Duygusal Boşalma: Hafta sonları ve uyku artık enerjimi geri kazandırmıyor.",
      q3: "3. Fiziksel Aşırı Uyarılma: Kas gerginliği, sığ nefes alma veya huzursuzluk.",
      q4: "4. Duyarsızlaşma & Alaycılık: İşe karşı duygusal olarak uyuşmuş veya tahammülsüz hissediyorum.",
      q5: "5. Aşırı Kaygı: Sonuçlar hakkında aşırı derecede endişelenmek.",
      q6: "6. Çaresizlik: \"Ne yaparsam yapayım hiçbir şey değişmeyecek\" hissi.",
      calcBtn: "Koordinatları Hesapla",
      resetBtn: "Sıfırla",
      verdictBadge: "AYIRICI SONUÇ",
      quadCrisis: "🔥 Kriz Aşırı Yüklenmesi",
      quadCrisisSub: "Yüksek Stres + Yüksek Tükenmişlik",
      quadStress: "⚡ Akut Stres Bölgesi",
      quadStressSub: "Yüksek Gerilim, Enerji Korunuyor",
      quadBurnout: "🧊 Kronik Tükenmişlik Bölgesi",
      quadBurnoutSub: "Derin Tükenme, Duyarsızlaşma Hakim",
      quadHealthy: "🌱 Dengeli Uyum",
      quadHealthySub: "Yönetilebilir Yük, İyi Toparlanma",
      stressMeterLabel: "Durumsal Gerilim (Stres)",
      burnoutMeterLabel: "Sistemik Tükenme (Tükenmişlik)",
      protocolTitle: "Önerilen İyileşme Adımları:",
      copyBtn: "Raporu Kopyala",
      copied: "Rapor panoya kopyalandı!",
      shareBtn: "Kararı Paylaş",
      bridgeStressTitle: "Kapsamlı Stres Testi",
      bridgeStressDesc: "5 stres kategorisini inceleyin ve 7 günlük rahatlama planı oluşturun.",
      bridgeGroundingTitle: "5-4-3-2-1 Topraklama Aracı",
      bridgeGroundingDesc: "Rehberli fizyolojik iç çekme ile panik ve somatik kaygıyı yatıştırın.",
      bridgeMatrixTitle: "Gelecekteki Ben İyileşme Yolu",
      bridgeMatrixDesc: "Tükenmişlikten kurtulmak için toparlanma arketiplerini keşfedin ve enerjinizi koruyun.",
      discTitle: "Bilimsel Bilgilendirme:",
      discText: "Bu araç eğitsel amaçlı bir öz değerlendirmedir; tıbbi tanı veya tedavi yerine geçmez.",
      vCrisisTitle: "Kriz Aşırı Yüklenmesi",
      vCrisisDesc: "Yanıtlarınız hem yüksek gerginlik hem de derin yorgunluk gösteriyor. Bugün bırakabildiğinizi bırakın; haftalardır sürüyorsa ya da günlük yaşam zorlaşıyorsa bir doktor veya danışmanla konuşun.",
      vCrisisProtocols: ["Zorunlu olmayan tüm görevleri hemen durdurun.", "Günde 5 dakika fizyolojik iç çekme nefes egzersizi yapın.", "Bir sağlık uzmanından destek almayı değerlendirin."],
      vStressTitle: "Akut Stres Hakim",
      vStressDesc: "Gerilim yüksek ancak motivasyon ve temel enerji rezervleriniz hala sağlam.",
      vStressProtocols: ["Eisenhower matrisiyle öncelikleri netleştirin.", "İş aralarında 10 dakikalık fiziksel esneme molaları verin.", "Stres testi ile tetikleyici alanları tespit edin."],
      vBurnoutTitle: "Kronik Tükenmişlik Hakim",
      vBurnoutDesc: "Kaygı daha az ama derin bir tükenme ve kopukluk var. Sınırlar koymak elzemdir.",
      vBurnoutProtocols: ["Enerjinizi tüketen taleplere karşı net 'hayır' sınırları çizin.", "Küçük başarılarla özgüveninizi yeniden inşa edin.", "Tükenmişlik testiyle kök nedeni inceleyin."],
      vHealthyTitle: "Dengeli Uyum",
      vHealthyDesc: "Gerilim ve tükenmişlik sağlıklı ve dengeli sınırlar içinde.",
      vHealthyProtocols: ["Mevcut uyku ve dinlenme alışkanlıklarınızı sürdürün.", "Takviminizde esneklik payı bırakın.", "Büyük kararlarda karar matrisimizi kullanın."],
      back: "← Araç Kataloğu",
      skip: "Teste Git",
      langLabel: "Dil Seçimi:",
      privacy: "Gizlilik",
      terms: "Şartlar"
    }
  };
  var MORE = {
    ja: {"faq1Q":"ストレスと燃え尽きはどう違いますか？","faq1A":"ストレスは「多すぎる」感覚です。追われる感じ、焦り、緊張があります。燃え尽きは「何も残っていない」感覚です。疲れきり、仕事から気持ちが離れ、成果が出ていないと感じます。WHOは燃え尽きを仕事に関わる現象とし、病気とは分類していません。","faq2Q":"両方が同時に起こることはありますか？","faq2A":"あります。このツールでは「危機的な過負荷」の領域です。すでに疲れきっているところに急ぎの用事が重なった状態です。まず抱えるものを減らし、誰かに助けを求めましょう。","faq3Q":"週末に休んでも回復しないのはなぜですか？","faq3A":"休むことは役立ちますが、仕事量、自分で決められないこと、対立は月曜にも残っています。回復には仕事そのものを変える必要があることが多く、かかる時間は人によって違います。","faq4Q":"点数はどう計算しますか？専門家の代わりになりますか？","faq4A":"緊張についての3問と、疲れについての3問を別々に足します。質問は独自に作ったもので、臨床的に検証されていません。診断ではなく振り返り用です。疲れが日常生活に影響しているときは専門家に相談してください。","faqTitle":"よくある質問","refTitle":"参考文献","discText":"自分の状態を振り返るためのもので、診断ではありません。質問は独自に作ったもので、臨床的に検証されていません。疲れや気分の落ち込みが日常生活に影響しているときは専門家に相談してください。"},
    es: {"faq1Q":"¿Qué diferencia hay entre estrés y burnout?","faq1A":"El estrés se siente como demasiado: presión, prisa, tensión. El burnout se siente como no tener nada: agotamiento, distancia del trabajo y la sensación de lograr poco. La OMS lo describe como algo que ocurre en el trabajo, no como una enfermedad.","faq2Q":"¿Puedo tener los dos a la vez?","faq2A":"Sí. Aquí es la zona de sobrecarga de crisis: ya estás agotado y llega algo urgente. Reduce primero lo que tienes encima y pide ayuda a alguien.","faq3Q":"¿Por qué un fin de semana no arregla el burnout?","faq3A":"Descansar ayuda, pero la carga, la falta de control o el conflicto siguen ahí el lunes. Suele hacer falta cambiar algo del propio trabajo, y el tiempo necesario varía según la persona.","faq4Q":"¿Cómo se calcula y puede sustituir a un profesional?","faq4A":"Se suman por separado tres preguntas sobre tensión y tres sobre agotamiento. Las preguntas son nuestras y no están validadas clínicamente: sirven para reflexionar, no para diagnosticar. Si el cansancio afecta tu vida diaria, habla con un profesional.","faqTitle":"Preguntas frecuentes","refTitle":"Referencias","discText":"Sirve para observar cómo estás, no es un diagnóstico. Las preguntas son nuestras y no están validadas clínicamente. Si el cansancio o el ánimo bajo afecta tu vida diaria, habla con un profesional."},
    pt: {"faq1Q":"Qual a diferença entre estresse e burnout?","faq1A":"O estresse parece “demais”: pressão, pressa, tensão. O burnout parece “nada sobrou”: exaustão, distância do trabalho e a sensação de render pouco. A OMS o descreve como algo ligado ao trabalho, não como uma doença.","faq2Q":"Posso ter os dois ao mesmo tempo?","faq2A":"Sim. Nesta ferramenta é a área de sobrecarga de crise: você já está esgotado e chega algo urgente. Primeiro reduza o que precisa resolver e peça ajuda a alguém.","faq3Q":"Por que um fim de semana não resolve o burnout?","faq3A":"Descansar ajuda, mas a carga, a falta de controle ou o conflito continuam na segunda. Em geral é preciso mudar algo no próprio trabalho, e o tempo varia de pessoa para pessoa.","faq4Q":"Como a pontuação é calculada? Ela substitui um profissional?","faq4A":"Três perguntas sobre tensão e três sobre exaustão são somadas separadamente. As perguntas são nossas e não têm validação clínica: servem para reflexão, não para diagnóstico. Se o cansaço afeta seu dia a dia, fale com um profissional.","faqTitle":"Perguntas frequentes","refTitle":"Referências","discText":"Serve para observar como você está, não é um diagnóstico. As perguntas são nossas e não têm validação clínica. Se o cansaço ou o desânimo afeta seu dia a dia, fale com um profissional."},
    de: {"faq1Q":"Was ist der Unterschied zwischen Stress und Burnout?","faq1A":"Stress fühlt sich nach zu viel an: Druck, Eile, Anspannung. Burnout fühlt sich nach nichts mehr an: Erschöpfung, Abstand zur Arbeit und das Gefühl, wenig zu schaffen. Die WHO beschreibt Burnout als etwas, das bei der Arbeit entsteht, nicht als Krankheit.","faq2Q":"Kann ich beides gleichzeitig haben?","faq2A":"Ja. Hier ist das der Bereich der Krisenüberlastung: Du bist schon erschöpft, und etwas Dringendes kommt dazu. Verringere zuerst, was du tragen musst, und bitte jemanden um Hilfe.","faq3Q":"Warum hilft ein Wochenende nicht gegen Burnout?","faq3A":"Erholung hilft, aber Arbeitsmenge, fehlende Kontrolle oder Konflikte sind am Montag noch da. Meist muss sich an der Arbeit selbst etwas ändern. Wie lange das dauert, ist unterschiedlich.","faq4Q":"Wie wird gerechnet, und ersetzt das eine Fachperson?","faq4A":"Drei Fragen zur Anspannung und drei zur Erschöpfung werden getrennt addiert. Die Fragen stammen von uns und sind nicht klinisch geprüft. Sie dienen der Selbstreflexion, nicht der Diagnose. Wenn die Müdigkeit deinen Alltag beeinträchtigt, sprich mit einer Fachperson.","faqTitle":"Häufige Fragen","refTitle":"Quellen","discText":"Das hilft dir, auf dich zu schauen, und ist keine Diagnose. Die Fragen stammen von uns und sind nicht klinisch geprüft. Wenn Müdigkeit oder gedrückte Stimmung deinen Alltag beeinträchtigt, sprich mit einer Fachperson."},
    fr: {"faq1Q":"Quelle différence entre stress et burn-out ?","faq1A":"Le stress donne l’impression d’un trop-plein : pression, urgence, tension. Le burn-out donne l’impression qu’il ne reste rien : épuisement, distance avec le travail, sentiment de ne pas avancer. L’OMS le décrit comme un phénomène lié au travail, pas comme une maladie.","faq2Q":"Peut-on avoir les deux en même temps ?","faq2A":"Oui. Ici, c’est la zone de surcharge critique : vous êtes déjà épuisé et une urgence arrive. Réduisez d’abord ce que vous avez à gérer et demandez de l’aide à quelqu’un.","faq3Q":"Pourquoi un week-end ne suffit-il pas ?","faq3A":"Le repos aide, mais la charge, le manque de contrôle ou le conflit sont toujours là le lundi. Il faut souvent changer quelque chose dans le travail lui-même, et la durée varie selon les personnes.","faq4Q":"Comment le score est-il calculé ? Remplace-t-il un professionnel ?","faq4A":"Trois questions sur la tension et trois sur l’épuisement sont additionnées séparément. Ces questions sont les nôtres et n’ont pas été validées cliniquement : elles servent à réfléchir, pas à diagnostiquer. Si la fatigue touche votre quotidien, parlez-en à un professionnel.","faqTitle":"Questions fréquentes","refTitle":"Références","discText":"Cet outil aide à faire le point, ce n’est pas un diagnostic. Les questions sont les nôtres et n’ont pas été validées cliniquement. Si la fatigue ou le moral bas touche votre quotidien, parlez-en à un professionnel."},
    id: {"faq1Q":"Apa beda stres dan burnout?","faq1A":"Stres terasa seperti terlalu banyak: tekanan, terburu-buru, tegang. Burnout terasa seperti tidak ada yang tersisa: lelah habis-habisan, menjauh dari pekerjaan, dan merasa tidak menghasilkan apa-apa. WHO menyebutnya sesuatu yang terjadi dalam pekerjaan, bukan penyakit.","faq2Q":"Bisakah keduanya terjadi bersamaan?","faq2A":"Bisa. Di alat ini, itu area beban krisis: Anda sudah kelelahan lalu datang hal mendesak. Kurangi dulu yang harus Anda tangani dan minta bantuan seseorang.","faq3Q":"Mengapa akhir pekan tidak memulihkan burnout?","faq3A":"Istirahat membantu, tetapi beban kerja, kurangnya kendali, atau konflik masih ada pada hari Senin. Biasanya pekerjaannya sendiri perlu diubah, dan lamanya berbeda bagi setiap orang.","faq4Q":"Bagaimana skor dihitung, dan bisakah menggantikan profesional?","faq4A":"Tiga pertanyaan tentang ketegangan dan tiga tentang kelelahan dijumlahkan terpisah. Pertanyaannya buatan kami dan belum divalidasi secara klinis, jadi untuk refleksi diri, bukan diagnosis. Jika kelelahan mengganggu keseharian, bicaralah dengan tenaga profesional.","faqTitle":"Pertanyaan umum","refTitle":"Referensi","discText":"Ini untuk melihat keadaan diri sendiri, bukan diagnosis. Pertanyaannya buatan kami dan belum divalidasi secara klinis. Jika lelah atau murung mengganggu keseharian, bicaralah dengan tenaga profesional."},
    ru: {"faq1Q":"Чем стресс отличается от выгорания?","faq1A":"Стресс ощущается как «слишком много»: давление, спешка, напряжение. Выгорание — как «ничего не осталось»: истощение, отстранённость от работы и чувство, что мало получается. ВОЗ описывает выгорание как явление, связанное с работой, а не как болезнь.","faq2Q":"Может ли быть и то и другое?","faq2A":"Да. Здесь это зона кризисной перегрузки: вы уже истощены, и приходит что-то срочное. Сначала сократите то, что на вас лежит, и попросите кого-нибудь о помощи.","faq3Q":"Почему выходные не лечат выгорание?","faq3A":"Отдых помогает, но нагрузка, отсутствие контроля или конфликт в понедельник остаются. Обычно нужно менять что-то в самой работе, а сколько времени это займёт, зависит от человека.","faq4Q":"Как считается результат и заменяет ли он специалиста?","faq4A":"Три вопроса о напряжении и три об истощении складываются отдельно. Вопросы составили мы, клинически они не проверялись. Это для размышления, а не для диагноза. Если усталость мешает жить, поговорите со специалистом.","faqTitle":"Частые вопросы","refTitle":"Источники","discText":"Это помогает посмотреть на своё состояние и не является диагнозом. Вопросы составили мы, клинически они не проверялись. Если усталость или подавленность мешает жить, поговорите со специалистом."},
    hi: {"faq1Q":"तनाव और बर्नआउट में क्या फ़र्क है?","faq1A":"तनाव में सब कुछ ज़्यादा लगता है: दबाव, जल्दी, खिंचाव। बर्नआउट में लगता है कि कुछ बचा ही नहीं: गहरी थकान, काम से दूरी और कुछ हासिल न होने का एहसास। WHO इसे काम से जुड़ी स्थिति बताता है, बीमारी नहीं।","faq2Q":"क्या दोनों एक साथ हो सकते हैं?","faq2A":"हाँ। इस टूल में यह संकट वाला हिस्सा है: आप पहले से थके हैं और कोई ज़रूरी काम आ जाता है। पहले अपना बोझ कम करें और किसी से मदद माँगें।","faq3Q":"सप्ताहांत से बर्नआउट ठीक क्यों नहीं होता?","faq3A":"आराम मदद करता है, पर काम का बोझ, नियंत्रण की कमी या झगड़ा सोमवार को भी वहीं होता है। आम तौर पर काम में ही कुछ बदलना पड़ता है, और इसमें लगने वाला समय हर व्यक्ति में अलग होता है।","faq4Q":"अंक कैसे बनते हैं, और क्या यह विशेषज्ञ की जगह ले सकता है?","faq4A":"खिंचाव के तीन और थकान के तीन सवाल अलग-अलग जोड़े जाते हैं। सवाल हमने बनाए हैं और इनकी क्लिनिकल जाँच नहीं हुई है, इसलिए यह खुद को समझने के लिए है, निदान के लिए नहीं। थकान रोज़ की ज़िंदगी पर असर डाले तो विशेषज्ञ से बात करें।","faqTitle":"अक्सर पूछे जाने वाले सवाल","refTitle":"संदर्भ","discText":"यह अपनी हालत देखने के लिए है, निदान नहीं। सवाल हमने बनाए हैं और इनकी क्लिनिकल जाँच नहीं हुई है। थकान या उदासी रोज़ की ज़िंदगी पर असर डाले तो विशेषज्ञ से बात करें।"},
    tr: {"faq1Q":"Stres ile tükenmişlik arasındaki fark nedir?","faq1A":"Stres “çok fazla” gibi hissettirir: baskı, acele, gerginlik. Tükenmişlik ise “hiçbir şey kalmadı” gibidir: bitkinlik, işten uzaklaşma ve az şey başardığını hissetme. DSÖ tükenmişliği hastalık değil, işle ilgili bir durum olarak tanımlar.","faq2Q":"İkisi aynı anda olabilir mi?","faq2A":"Evet. Bu araçta kriz yükü alanıdır: zaten bitkinsiniz ve acil bir şey geliyor. Önce üzerinizdekileri azaltın ve birinden yardım isteyin.","faq3Q":"Hafta sonu neden tükenmişliği geçirmiyor?","faq3A":"Dinlenmek yardımcı olur ama iş yükü, kontrol eksikliği ya da çatışma pazartesi yine oradadır. Genellikle işin kendisinde bir değişiklik gerekir ve süre kişiden kişiye değişir.","faq4Q":"Puan nasıl hesaplanıyor, bir uzmanın yerini tutar mı?","faq4A":"Gerginlikle ilgili üç, bitkinlikle ilgili üç soru ayrı ayrı toplanır. Soruları biz hazırladık ve klinik olarak doğrulanmadı; tanı için değil, kendinizi gözden geçirmek içindir. Yorgunluk günlük yaşamınızı etkiliyorsa bir uzmanla görüşün.","faqTitle":"Sık sorulan sorular","refTitle":"Kaynaklar","discText":"Bu, durumunuza bakmanız içindir; tanı değildir. Soruları biz hazırladık ve klinik olarak doğrulanmadı. Yorgunluk ya da çökkünlük günlük yaşamınızı etkiliyorsa bir uzmanla görüşün."},
    en: {"discText":"This is for looking at your own state, not a diagnosis. The questions are our own and have not been clinically validated. If tiredness or low mood affects your daily life, talk to a professional."},
    ko: {"discText":"내 상태를 돌아보는 도구이며 진단이 아닙니다. 질문은 직접 만든 것으로 임상 검증을 거치지 않았습니다. 피로나 우울한 기분이 일상에 영향을 주면 전문가와 상담하세요."},
    zh: {"discText":"这是用来回顾自己状态的工具，不是诊断。问题是我们自己写的，没有经过临床验证。如果疲惫或情绪低落影响日常生活，请咨询专业人士。"}
  };
  Object.keys(MORE).forEach(function (code) { Object.assign(translations[code], MORE[code]); });

  // The result only sums up the answers, so it must not read like a diagnosis.
  var RESULT = {
    en: {"verdictBadge": "YOUR RESULT", "copyBtn": "Copy result", "copied": "Result copied", "shareBtn": "Share result", "quadHealthy": "🌱 Both on the low side", "quadHealthySub": "Tension low, exhaustion low", "vHealthyTitle": "Tension and exhaustion both came out low", "vHealthyDesc": "Your answers put both tension and exhaustion on the low side for the past two weeks. This only adds up your answers. If you feel worse than it says, go by how you feel."},
    ko: {"verdictBadge": "내 결과", "copyBtn": "결과 복사", "copied": "결과를 복사했어요", "shareBtn": "결과 공유", "quadHealthy": "🌱 둘 다 낮은 편", "quadHealthySub": "긴장도 낮은 편, 지침도 낮은 편", "vHealthyTitle": "긴장과 지침이 모두 낮은 편이에요", "vHealthyDesc": "지난 2주 동안 긴장도 지침도 낮은 편이라고 답하셨어요. 고른 답을 더한 결과일 뿐이니, 실제로 더 힘들게 느껴진다면 그 느낌을 먼저 믿으세요."},
    ja: {"verdictBadge": "あなたの結果", "copyBtn": "結果をコピー", "copied": "結果をコピーしました", "shareBtn": "結果を共有", "quadHealthy": "🌱 どちらも低め", "quadHealthySub": "緊張も疲れも低め", "vHealthyTitle": "緊張も疲れも低めという答えです", "vHealthyDesc": "この2週間、緊張も疲れも低めだったという答えです。選んだ答えを足しただけなので、実際にはもっとつらいと感じるなら、その感じ方を優先してください。"},
    zh: {"verdictBadge": "你的结果", "copyBtn": "复制结果", "copied": "已复制结果", "shareBtn": "分享结果", "quadHealthy": "🌱 两项都偏低", "quadHealthySub": "紧张偏低，疲惫也偏低", "vHealthyTitle": "紧张和疲惫都偏低", "vHealthyDesc": "你的回答显示，过去两周紧张和疲惫都偏低。这只是把你的选择加在一起。如果你实际感觉更难受，请以自己的感受为准。"},
    es: {"verdictBadge": "TU RESULTADO", "copyBtn": "Copiar resultado", "copied": "Resultado copiado", "shareBtn": "Compartir resultado", "quadHealthy": "🌱 Ambos más bien bajos", "quadHealthySub": "Poca tensión, poco agotamiento", "vHealthyTitle": "Tensión y agotamiento, ambos más bien bajos", "vHealthyDesc": "Según tus respuestas, en las últimas dos semanas la tensión y el agotamiento fueron más bien bajos. Es solo la suma de lo que marcaste. Si te sientes peor de lo que dice, hazle caso a lo que sientes."},
    pt: {"verdictBadge": "SEU RESULTADO", "copyBtn": "Copiar resultado", "copied": "Resultado copiado", "shareBtn": "Compartilhar resultado", "quadHealthy": "🌱 Os dois mais baixos", "quadHealthySub": "Pouca tensão, pouco esgotamento", "vHealthyTitle": "Tensão e esgotamento, os dois mais baixos", "vHealthyDesc": "Pelas suas respostas, a tensão e o esgotamento ficaram mais baixos nas últimas duas semanas. É só a soma do que você marcou. Se você se sente pior do que isso, confie no que sente."},
    de: {"verdictBadge": "DEIN ERGEBNIS", "copyBtn": "Ergebnis kopieren", "copied": "Ergebnis kopiert", "shareBtn": "Ergebnis teilen", "quadHealthy": "🌱 Beides eher niedrig", "quadHealthySub": "Wenig Anspannung, wenig Erschöpfung", "vHealthyTitle": "Anspannung und Erschöpfung sind beide eher niedrig", "vHealthyDesc": "Nach deinen Antworten waren Anspannung und Erschöpfung in den letzten zwei Wochen eher niedrig. Das ist nur die Summe deiner Antworten. Wenn es dir schlechter geht, als hier steht, zählt dein Gefühl."},
    fr: {"verdictBadge": "VOTRE RÉSULTAT", "copyBtn": "Copier le résultat", "copied": "Résultat copié", "shareBtn": "Partager le résultat", "quadHealthy": "🌱 Les deux plutôt bas", "quadHealthySub": "Peu de tension, peu d’épuisement", "vHealthyTitle": "Tension et épuisement, tous deux plutôt bas", "vHealthyDesc": "D’après vos réponses, la tension et l’épuisement ont été plutôt bas ces deux dernières semaines. C’est seulement la somme de vos réponses. Si vous vous sentez moins bien que cela, fiez-vous à ce que vous ressentez."},
    ru: {"verdictBadge": "ВАШ РЕЗУЛЬТАТ", "copyBtn": "Скопировать результат", "copied": "Результат скопирован", "shareBtn": "Поделиться результатом", "quadHealthy": "🌱 Оба показателя невысокие", "quadHealthySub": "Мало напряжения, мало усталости", "vHealthyTitle": "И напряжение, и истощение невысокие", "vHealthyDesc": "Судя по ответам, за последние две недели и напряжение, и истощение были невысокими. Это просто сумма ваших ответов. Если вам тяжелее, чем здесь написано, верьте своим ощущениям."},
    hi: {"verdictBadge": "आपका परिणाम", "copyBtn": "परिणाम कॉपी करें", "copied": "परिणाम कॉपी हो गया", "shareBtn": "परिणाम साझा करें", "quadHealthy": "🌱 दोनों कम", "quadHealthySub": "तनाव कम, थकान भी कम", "vHealthyTitle": "तनाव और थकान, दोनों कम निकले", "vHealthyDesc": "आपके जवाबों के हिसाब से पिछले दो हफ़्तों में तनाव और थकान दोनों कम रहे। यह सिर्फ़ आपके जवाबों का जोड़ है। अगर आपको इससे ज़्यादा बुरा लग रहा है, तो अपने एहसास पर भरोसा करें।"},
    id: {"verdictBadge": "HASIL ANDA", "copyBtn": "Salin hasil", "copied": "Hasil disalin", "shareBtn": "Bagikan hasil", "quadHealthy": "🌱 Keduanya cenderung rendah", "quadHealthySub": "Tegang rendah, lelah rendah", "vHealthyTitle": "Tegang dan lelah sama-sama cenderung rendah", "vHealthyDesc": "Menurut jawaban Anda, rasa tegang dan lelah cenderung rendah dalam dua minggu terakhir. Ini hanya penjumlahan jawaban Anda. Jika Anda merasa lebih berat daripada ini, percayai perasaan Anda."},
    tr: {"verdictBadge": "SONUCUNUZ", "copyBtn": "Sonucu kopyala", "copied": "Sonuç kopyalandı", "shareBtn": "Sonucu paylaş", "quadHealthy": "🌱 İkisi de düşük", "quadHealthySub": "Gerginlik düşük, tükenmişlik düşük", "vHealthyTitle": "Gerginlik de tükenmişlik de düşük çıktı", "vHealthyDesc": "Yanıtlarınıza göre son iki haftada gerginlik de tükenmişlik de düşüktü. Bu yalnızca yanıtlarınızın toplamıdır. Kendinizi burada yazandan daha kötü hissediyorsanız hissettiğinize güvenin."},
  };
  Object.keys(RESULT).forEach(function (code) { Object.assign(translations[code], RESULT[code]); });
  translations.ko.quadCrisisSub = '긴장도 높은 편, 지침도 높은 편';
  translations.zh.quadCrisisSub = '紧张偏高，疲惫也偏高';

  const userAnswers = { 1: null, 2: null, 3: null, 4: null, 5: null, 6: null };
  let currentLang = 'en';

  function detectLanguage() {
    const params = new URLSearchParams(window.location.search);
    const langParam = params.get('lang');
    if (langParam && translations[langParam]) return langParam;
    const userLang = (navigator.language || '').slice(0, 2).toLowerCase();
    if (translations[userLang]) return userLang;
    return 'en';
  }

  function t(key) {
    const dict = translations[currentLang] || translations.en;
    return dict[key] !== undefined ? dict[key] : translations.en[key];
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    // Translate all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val === undefined || Array.isArray(val)) return;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = val;
      } else {
        el.textContent = val;
      }
    });

    // Update document title & meta tags
    document.title = t('title');
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', t('metaDesc'));

    // Update Language Select
    const select = document.getElementById('langSelect');
    if (select) select.value = lang;

    // Decorate bridge links with current language
    const bridgeStress = document.getElementById('bridgeStress');
    const bridgeGrounding = document.getElementById('bridgeGrounding');
    const bridgeMatrix = document.getElementById('bridgeMatrix');

    if (bridgeStress) bridgeStress.href = `/stress-check/?lang=${encodeURIComponent(lang)}&source=burnout_differential`;
    if (bridgeGrounding) bridgeGrounding.href = `/portal/tools/grounding-exercise.html?lang=${encodeURIComponent(lang)}&source=burnout_differential`;
    if (bridgeMatrix) bridgeMatrix.href = `/future-self/?lang=${encodeURIComponent(lang)}&source=burnout_differential`;

    // If result is already showing, re-render verdict copy
    const resCard = document.getElementById('resultCard');
    if (resCard && !resCard.hidden) {
      calculateResult(false);
    }
  }

  function initOptions() {
    document.querySelectorAll('.q-options').forEach(group => {
      const qid = group.getAttribute('data-qid');
      const isStress = qid === '1' || qid === '3' || qid === '5';

      group.querySelectorAll('.opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          group.querySelectorAll('.opt-btn').forEach(b => {
            b.classList.remove('active', 'stress-opt');
          });
          btn.classList.add('active');
          if (isStress) btn.classList.add('stress-opt');
          userAnswers[qid] = parseInt(btn.getAttribute('data-val'), 10);
        });
      });
    });
  }

  function calculateResult(isUserAction = true) {
    // Fill unselected answers with 0
    for (let i = 1; i <= 6; i++) {
      if (userAnswers[i] === null) userAnswers[i] = 1; // Default to mild if not clicked
    }

    const stressScore = (userAnswers[1] || 0) + (userAnswers[3] || 0) + (userAnswers[5] || 0); // max 9
    const burnoutScore = (userAnswers[2] || 0) + (userAnswers[4] || 0) + (userAnswers[6] || 0); // max 9

    const stressPct = Math.round((stressScore / 9) * 100);
    const burnoutPct = Math.round((burnoutScore / 9) * 100);

    const stressFill = document.getElementById('stressFill');
    const burnoutFill = document.getElementById('burnoutFill');
    const stressPctText = document.getElementById('stressPctText');
    const burnoutPctText = document.getElementById('burnoutPctText');

    if (stressFill) stressFill.style.width = stressPct + '%';
    if (burnoutFill) burnoutFill.style.width = burnoutPct + '%';
    if (stressPctText) stressPctText.textContent = `${stressPct}% (${stressScore}/9)`;
    if (burnoutPctText) burnoutPctText.textContent = `${burnoutPct}% (${burnoutScore}/9)`;

    // Clear quadrant highlights
    const qCells = ['qCrisis', 'qStress', 'qBurnout', 'qHealthy'];
    qCells.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.className = 'q-cell';
    });

    let verdictKey = 'Healthy';
    const isHighStress = stressScore >= 5;
    const isHighBurnout = burnoutScore >= 5;

    let activeCellId = 'qHealthy';
    let extraClass = 'healthy-active';

    if (isHighStress && isHighBurnout) {
      verdictKey = 'Crisis';
      activeCellId = 'qCrisis';
      extraClass = '';
    } else if (isHighStress && !isHighBurnout) {
      verdictKey = 'Stress';
      activeCellId = 'qStress';
      extraClass = 'stress-active';
    } else if (!isHighStress && isHighBurnout) {
      verdictKey = 'Burnout';
      activeCellId = 'qBurnout';
      extraClass = '';
    }

    const activeCell = document.getElementById(activeCellId);
    if (activeCell) {
      activeCell.classList.add('active-quadrant');
      if (extraClass) activeCell.classList.add(extraClass);
    }

    const verdictTitle = document.getElementById('verdictTitle');
    const verdictDesc = document.getElementById('verdictDesc');
    const protocolList = document.getElementById('protocolList');

    if (verdictTitle) verdictTitle.textContent = t(`v${verdictKey}Title`);
    if (verdictDesc) verdictDesc.textContent = t(`v${verdictKey}Desc`);

    const protocols = t(`v${verdictKey}Protocols`);
    if (protocolList && Array.isArray(protocols)) {
      protocolList.innerHTML = protocols.map(p => `<li>${p}</li>`).join('');
    }

    const resCard = document.getElementById('resultCard');
    if (resCard) {
      resCard.hidden = false;
      if (isUserAction) {
        resCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    if (isUserAction && typeof window.gtag === 'function') {
      window.gtag('event', 'burnout_stress_calculate', {
        app_name: 'burnout-stress-differential',
        lang: currentLang,
        verdict: verdictKey
      });
    }
  }

  function resetForm() {
    for (let i = 1; i <= 6; i++) userAnswers[i] = null;
    document.querySelectorAll('.opt-btn').forEach(btn => {
      btn.classList.remove('active', 'stress-opt');
    });
    const resCard = document.getElementById('resultCard');
    if (resCard) resCard.hidden = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function copyReport() {
    const verdictTitle = document.getElementById('verdictTitle')?.textContent || '';
    const stressPct = document.getElementById('stressPctText')?.textContent || '0%';
    const burnoutPct = document.getElementById('burnoutPctText')?.textContent || '0%';

    const text = [
      `📊 [${t('heroTitle')}]`,
      `• ${verdictTitle}`,
      `• ${t('stressMeterLabel')}: ${stressPct}`,
      `• ${t('burnoutMeterLabel')}: ${burnoutPct}`,
      `🔗 https://dopabrain.com/portal/tools/burnout-stress-differential.html?lang=${currentLang}`
    ].join('\n');

    SaveShare.copy(text).then((ok) => { if (ok) showToast(t('copied')); });
  }

  function shareVerdict() {
    const verdictTitle = document.getElementById('verdictTitle')?.textContent || '';
    const stressPct = document.getElementById('stressPctText')?.textContent || '0%';
    const burnoutPct = document.getElementById('burnoutPctText')?.textContent || '0%';

    const text = [
      `📊 [${t('heroTitle')}]`,
      `• ${verdictTitle}`,
      `• ${t('stressMeterLabel')}: ${stressPct}`,
      `• ${t('burnoutMeterLabel')}: ${burnoutPct}`,
      `🔗 https://dopabrain.com/portal/tools/burnout-stress-differential.html?lang=${currentLang}`
    ].join('\n');

    if (navigator.share) {
      navigator.share({
        title: t('heroTitle'),
        text: text,
        url: `https://dopabrain.com/portal/tools/burnout-stress-differential.html?lang=${currentLang}`
      }).catch((e) => { if (!e || e.name !== 'AbortError') copyReport(); });
    } else {
      copyReport();
    }
  }

  function showToast(msg) {
    const existing = document.getElementById('diffToast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'diffToast';
    toast.textContent = msg;
    toast.style.position = 'fixed';
    toast.style.bottom = '24px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.background = '#047857';
    toast.style.color = '#fff';
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = '999px';
    toast.style.fontWeight = '700';
    toast.style.fontSize = '0.95rem';
    toast.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
    toast.style.zIndex = '9999';
    toast.style.animation = 'fadeIn 0.2s ease-out';
    document.body.appendChild(toast);

    setTimeout(() => {
      if (toast && toast.parentNode) toast.remove();
    }, 2800);
  }

  document.addEventListener('DOMContentLoaded', () => {
    currentLang = detectLanguage();
    applyLanguage(currentLang);
    initOptions();

    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
      langSelect.addEventListener('change', (e) => {
        const next = e.target.value;
        const url = new URL(window.location.href);
        url.searchParams.set('lang', next);
        history.replaceState({}, '', url.toString());
        applyLanguage(next);
      });
    }

    document.getElementById('calcBtn')?.addEventListener('click', () => calculateResult(true));
    document.getElementById('resetBtn')?.addEventListener('click', resetForm);
    document.getElementById('copyBtn')?.addEventListener('click', copyReport);
    document.getElementById('shareBtn')?.addEventListener('click', shareVerdict);
    document.querySelectorAll('.bridge-card').forEach(card => {
      card.addEventListener('click', () => {
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'content_cta_click', {
            event_category: 'engagement',
            page_path: location.pathname,
            target_url: card.href,
            link_id: card.id || 'bridge_card'
          });
        }
      });
    });
  });
})();
