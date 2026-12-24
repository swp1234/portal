// Korean and Chinese for tool page text that is written only in English in the HTML (questions, cards, tables, notes).
// Each row is [English exactly as in the page, Korean, Chinese]. Other languages keep the English text, except the rows in NOTICES and MORE_ROWS.
(function () {
  'use strict';
  var ROWS = [
    ['Skip to main content', '본문으로 바로가기', '跳到正文'],
    ['Skip to planner', '플래너로 바로가기', '跳到计划工具'],
    ['Skip to Decision Matrix', '의사결정표로 바로가기', '跳到决策矩阵'],
    ['← Tools Catalog', '← 도구 목록', '← 工具目录'],
    ['← Back to Tools Catalog', '← 도구 목록으로', '← 返回工具目录'],
    ['All tools', '전체 도구', '全部工具'],
    ['FREQUENTLY ASKED QUESTIONS', '자주 묻는 질문', '常见问题'],
    ['Private choices stay in this browser.', '선택한 내용은 이 브라우저에만 남습니다.', '你的选择只保存在这个浏览器里。'],
    ['WHO: Doing What Matters in Times of Stress', 'WHO: 스트레스 상황에서 중요한 일 하기 (영어)', 'WHO：压力之下，择要事为之（英文）'],
    ['NHS Every Mind Matters', 'NHS: 마음 건강 안내 (영어)', 'NHS：心理健康指南（英文）'],

    // Palworld
    ['Base Workforce Planner', '거점 인력 배치 플래너', '据点人力规划'],
    ['🏗️ Base Workforce Planner', '🏗️ 거점 인력 배치 플래너', '🏗️ 据点人力规划'],
    ['Allocate worker roles and production zones', '작업 팰 역할과 생산 구역 나누기', '分配工作帕鲁的职责和生产区域'],
    ['🧭 Palworld Field Guide', '🧭 팰월드 필드 가이드', '🧭 幻兽帕鲁实战指南'],
    ['Progression, capture, base, breeding, exploration and combat', '진행, 포획, 거점, 교배, 탐험, 전투', '进度、捕捉、据点、配种、探索与战斗'],
    ['Progression, capture, base automation, breeding, exploration and combat', '진행, 포획, 거점 자동화, 교배, 탐험, 전투', '进度、捕捉、据点自动化、配种、探索与战斗'],
    ['🛠️ Server Troubleshooter', '🛠️ 서버 문제 해결', '🛠️ 服务器故障排除'],
    ['Connection, save, mod, settings and lag recovery', '접속, 세이브, 모드, 설정, 렉 해결 순서', '连接、存档、模组、设置和卡顿的排查步骤'],
    ['Breeding Notebook', '교배 실험 노트', '配种笔记'],
    ['🥚 Breeding Notebook', '🥚 교배 실험 노트', '🥚 配种笔记'],
    ['Track parent pairs, traits and egg progress', '부모 조합, 특성, 알 진행 상황 기록', '记录亲代组合、词条和孵蛋进度'],
    ['CAPACITY GUIDE', '서버 사양 참고', '服务器配置参考'],
    ['Server RAM and base worker limits by group size', '인원별 서버 메모리와 거점 작업 팰 수', '按人数选择内存和据点工作帕鲁数量'],
    ['The official guide asks for 16 GB and recommends more than 32 GB. The rows below are our own starting points, not official figures. Watch your own server and lower the worker limit first if it lags.', '공식 안내는 16GB를 요구하고 32GB보다 큰 용량을 권장합니다. 아래 표는 공식 수치가 아니라 처음 정할 때 쓰는 자체 참고값입니다. 실제 서버를 지켜보다가 렉이 생기면 작업 팰 수부터 줄이세요.', '官方说明要求16GB，建议大于32GB。下表不是官方数值，只是我们给出的起点。请观察自己的服务器，卡顿时先减少工作帕鲁数量。'],
    ['Group Size', '인원', '人数'],
    ['Suggested RAM', '메모리', '内存'],
    ['Pals per base (BaseCampWorkerMaxNum)', '거점당 작업 팰 (BaseCampWorkerMaxNum)', '每个据点的工作帕鲁（BaseCampWorkerMaxNum）'],
    ['Also check', '함께 볼 것', '还要检查'],
    ['2–4 Co-op Friends', '친구 2~4명', '2–4 位好友'],
    ['5–12 Squad Server', '5~12명', '5–12 人'],
    ['13–32 Public / PvP', '13~32명 (공개·PvP)', '13–32 人（公开 / PvP）'],
    ['15–20 workers', '15~20마리', '15–20 只'],
    ['15 workers', '15마리', '15 只'],
    ['12–15 workers', '12~15마리', '12–15 只'],
    ['Restart once a day', '하루 한 번 재시작', '每天重启一次'],
    ['Rotating backups; limit', '순환 백업 켜기, 제한할 값:', '开启循环备份，限制'],
    ['Use the', '함께 쓰기:', '配合使用'],
    ['Lag & Save Troubleshooter', '렉·세이브 문제 해결 도구', '卡顿与存档排查工具'],
    ['Palworld is a trademark of its respective owner.', 'Palworld는 해당 권리자의 상표입니다.', 'Palworld 是其权利人的商标。'],
    ['Independent planner. Palworld is a trademark of its respective owner.', '비공식 플래너입니다. Palworld는 해당 권리자의 상표입니다.', '非官方规划工具。Palworld 是其权利人的商标。'],
    ['Independent notebook. Palworld is a trademark of its respective owner.', '비공식 노트입니다. Palworld는 해당 권리자의 상표입니다.', '非官方笔记工具。Palworld 是其权利人的商标。'],
    ['Independent guide. Palworld is a trademark of its respective owner.', '비공식 가이드입니다. Palworld는 해당 권리자의 상표입니다.', '非官方指南。Palworld 是其权利人的商标。'],

    // Dopamine reset
    ['Frequently asked questions', '자주 묻는 질문', '常见问题'],
    ['Does dopamine fasting literally eliminate dopamine from the brain?', '도파민 단식을 하면 뇌에서 도파민이 정말 없어지나요?', '“多巴胺戒断”真的会让大脑里的多巴胺消失吗？'],
    ['No. Dopamine is needed for movement, thinking and motivation, and you cannot switch it off. "Dopamine detox" is a figure of speech for taking a break from habits that are hard to stop, such as endless scrolling.', '아니요. 도파민은 움직이고 생각하고 의욕을 내는 데 필요하며, 끌 수 있는 것도 아닙니다. ‘도파민 디톡스’는 끝없는 스크롤처럼 멈추기 어려운 습관을 잠시 쉰다는 뜻의 비유입니다.', '不会。多巴胺是运动、思考和产生动力所必需的，也无法关掉。“多巴胺戒断”只是一种说法，指暂时放下无限刷屏这类难以停下的习惯。'],
    ['What is the difference between cheap dopamine and compound dopamine?', '인스턴트 도파민과 복리 도파민은 무엇이 다른가요?', '“廉价多巴胺”和“复利多巴胺”有什么区别？'],
    ['These are everyday labels, not medical terms. "Cheap" means quick rewards that take no effort, such as short videos. "Compound" means things that take effort but feel worthwhile afterwards, such as exercise, reading or making something.', '의학 용어가 아니라 이해를 돕는 이름입니다. ‘인스턴트’는 짧은 영상처럼 노력 없이 바로 얻는 재미이고, ‘복리’는 운동, 독서, 만들기처럼 힘이 들지만 하고 나면 보람이 남는 활동입니다.', '它们是通俗说法，不是医学术语。“廉价”指短视频这类不费力的即时快乐；“复利”指运动、阅读、动手制作这类需要付出、但做完觉得值得的事。'],
    ['How long should a reset last?', '얼마나 오래 하면 되나요?', '需要坚持多久？'],
    ['There is no proven number of days. Try one day, notice when you reach for your phone, and keep the one change that helped. If a habit is harming your work, sleep or relationships and you cannot stop, talk to a professional.', '며칠이면 된다고 증명된 기간은 없습니다. 하루만 해 보면서 언제 휴대폰을 찾는지 살피고, 도움이 된 것 하나를 이어 가세요. 습관 때문에 일, 잠, 관계에 문제가 생기는데도 멈출 수 없다면 전문가와 이야기해 보세요.', '没有被证实的固定天数。先试一天，留意自己什么时候会去拿手机，再把有用的一个改变保留下来。如果某个习惯已经影响工作、睡眠或人际关系却停不下来，请咨询专业人士。'],
    ['How do I manage acute cravings during the dopamine reset?', '중간에 휴대폰이 너무 보고 싶으면 어떻게 하나요?', '中途特别想刷手机怎么办？'],
    ['Decide on replacements beforehand: something for 5–10 minutes, such as washing your face or slow breathing, and something for 30 minutes, such as a walk without your phone or tidying one drawer.', '대신할 일을 미리 정해 두세요. 5~10분짜리는 세수나 느린 호흡, 30분짜리는 휴대폰 없이 걷기나 서랍 한 칸 정리가 좋습니다.', '提前想好替代的事：5–10分钟的，比如洗把脸、慢慢呼吸；30分钟的，比如不带手机散步，或整理一个抽屉。'],
    ['Neurobiological Frameworks & References', '참고 문헌', '参考文献'],

    // Emotion planner
    ['What is the Now-Next-Later emotion regulation framework?', '‘지금–다음–나중’은 어떤 방법인가요?', '“现在—接下来—以后”是什么方法？'],
    ['It splits a hard moment into three small steps. Now: look around and slow down. Next: do one thing that fits the time you have. Later: come back to the situation once you feel calmer.', '힘든 순간을 작은 세 단계로 나누는 방법입니다. 지금은 주변을 둘러보며 속도를 늦추고, 다음에는 가능한 시간에 맞는 일 하나를 하고, 나중에는 조금 가라앉은 뒤에 상황을 다시 봅니다.', '它把难受的时刻分成三小步。现在：看看四周，慢下来；接下来：做一件时间允许的事；以后：平静一些再回头看这件事。'],
    ['How does choosing a bounded action prevent emotional dysregulation?', '왜 작은 행동 하나만 고르나요?', '为什么只选一个小行动？'],
    ['When feelings are strong, big decisions are harder. A step that takes 1 to 15 minutes is easier to start and finish, and finishing it can give back some sense of control.', '감정이 강할 때는 큰 결정을 내리기가 더 어렵습니다. 1~15분이면 끝나는 일은 시작하고 마치기가 쉽고, 하나를 마치면 상황을 다룰 수 있다는 느낌이 조금 돌아옵니다.', '情绪强烈时，更难做重大决定。1到15分钟就能完成的一步更容易开始和做完，做完之后也会找回一点掌控感。'],
    ['What scientific theories support this planner?', '어떤 이론을 참고했나요?', '参考了哪些理论？'],
    ["It borrows ideas from James Gross's process model of emotion regulation, distress tolerance skills in dialectical behavior therapy (DBT) and reframing in cognitive behavioral therapy (CBT). The planner itself has not been tested in a study and is not treatment.", '제임스 그로스의 감정 조절 과정 모델, 변증법적 행동치료(DBT)의 고통 감내 기술, 인지행동치료(CBT)의 생각 바꾸기를 참고했습니다. 이 플래너 자체가 연구로 검증된 것은 아니며 치료를 대신하지 않습니다.', '参考了詹姆斯·格罗斯的情绪调节过程模型、辩证行为疗法（DBT）的痛苦耐受技巧，以及认知行为疗法（CBT）的认知重构。这个工具本身没有经过研究验证，也不能代替治疗。'],
    ['Are my private selections or situation details sent to any server?', '선택한 내용이 서버로 전송되나요?', '我选择的内容会发送到服务器吗？'],
    ['No. Your choices and cards stay in this browser. The site counts visits and button clicks with Google Analytics, but not what you chose or wrote.', '아니요. 선택과 카드는 이 브라우저에만 남습니다. 방문과 버튼 클릭은 Google Analytics로 집계하지만, 무엇을 고르고 적었는지는 보내지 않습니다.', '不会。你的选择和卡片只留在这个浏览器里。网站用 Google Analytics 统计访问和按钮点击，但不会发送你选了什么、写了什么。'],
    ['Emotion Regulation Frameworks & References', '참고 문헌', '参考文献'],

    // Grounding
    ['How does the 5-4-3-2-1 technique help with anxiety?', '5-4-3-2-1 방법은 불안할 때 어떻게 도움이 되나요?', '5-4-3-2-1练习对焦虑有什么帮助？'],
    ['Naming things you can see, touch, hear, smell and taste moves your attention from worrying thoughts to what is around you. Many people find it calming, but it does not work for everyone and does not treat panic disorder.', '보이고, 만져지고, 들리고, 냄새나고, 맛이 나는 것을 하나씩 찾으면 걱정에서 눈앞의 것으로 주의가 옮겨집니다. 많은 사람이 진정된다고 느끼지만 누구에게나 맞는 것은 아니며, 공황장애를 치료하는 방법도 아닙니다.', '依次找出看到、摸到、听到、闻到、尝到的东西，注意力就会从担忧转到眼前。很多人觉得这样能平静一些，但并非对每个人都有效，也不能治疗惊恐障碍。'],
    ['What is the physiological cyclic sigh and why is it included?', '생리적 한숨은 무엇이고 왜 들어 있나요?', '什么是“生理性叹息”？为什么加入它？'],
    ['It is two breaths in through the nose followed by one long breath out. In a 2023 study, people who did it for five minutes a day for a month reported better mood than people who practised mindfulness meditation. Stop if you feel dizzy.', '코로 두 번 들이쉬고 한 번 길게 내쉬는 호흡입니다. 2023년 연구에서 한 달 동안 매일 5분씩 한 사람들은 마음챙김 명상을 한 사람들보다 기분이 더 나아졌다고 답했습니다. 어지러우면 멈추세요.', '就是用鼻子吸两次气，再长长地呼一次气。2023年的一项研究中，每天做5分钟、坚持一个月的人，心情改善比做正念冥想的人更多。如果头晕，请停下来。'],
    ['Can this grounding technique assist during dissociation or trauma triggers?', '해리나 트라우마가 떠오를 때도 도움이 되나요?', '出现解离或创伤被触发时也能用吗？'],
    ['Grounding is commonly taught in therapy for these moments, so it may help you notice where you are now. If they happen often or frighten you, please work with a trauma-trained professional.', '이런 순간에 쓰도록 상담에서 자주 가르치는 방법이라, 지금 있는 곳을 알아차리는 데 도움이 될 수 있습니다. 자주 일어나거나 무섭게 느껴진다면 트라우마를 다루는 전문가와 함께하세요.', '心理治疗中常会教人在这种时候使用着陆练习，它可能帮助你意识到自己此刻在哪里。如果经常发生或让你害怕，请寻求擅长创伤治疗的专业人士。'],
    ['Is my audio or usage data recorded during the exercise?', '소리나 입력한 내용이 녹음·저장되나요?', '练习时会录音或记录我的内容吗？'],
    ['No microphone or camera is used, and what you tick stays in this browser. The site counts visits and button clicks with Google Analytics.', '마이크와 카메라를 쓰지 않고, 체크한 내용은 이 브라우저에만 남습니다. 방문과 버튼 클릭은 Google Analytics로 집계합니다.', '不会使用麦克风或摄像头，你勾选的内容只留在这个浏览器里。网站用 Google Analytics 统计访问和按钮点击。'],
    ['Somatic & Neurobiological Frameworks', '참고 문헌', '参考文献'],

    // Cognitive load
    ['What is cognitive load and mental RAM saturation?', '인지 부하와 ‘정신적 RAM’은 무슨 뜻인가요?', '什么是认知负荷和“大脑内存”？'],
    ['Cognitive load is how much you are holding in mind at once. Working memory can keep only a few items, so open tasks, alerts and switching can make thinking feel slow. "Mental RAM" is a comparison to a computer, not a measurement.', '인지 부하는 한꺼번에 머릿속에 담고 있는 양입니다. 작업 기억은 몇 가지밖에 담지 못해서, 못 끝낸 일과 알림이 많고 일을 자주 바꾸면 생각이 느려진 것처럼 느껴집니다. ‘정신적 RAM’은 컴퓨터에 빗댄 말이며 실제로 측정한 값이 아닙니다.', '认知负荷指同时放在脑子里的东西有多少。工作记忆只能容纳几项内容，所以未完成的事、通知和频繁切换会让人觉得思考变慢。“大脑内存”只是用电脑打比方，不是测量值。'],
    ['Why does switching between tasks feel tiring?', '일을 자주 바꾸면 왜 피곤한가요?', '为什么频繁切换任务会累？'],
    ['Part of your attention stays on the last task for a while, so each switch means getting back into the next one. Doing similar tasks together and turning off alerts for a set time reduces the number of switches.', '주의의 일부가 앞서 하던 일에 한동안 남아 있어서, 바꿀 때마다 다시 몰입해야 합니다. 비슷한 일을 묶어서 하고 정해진 시간에는 알림을 끄면 바꾸는 횟수가 줄어듭니다.', '注意力会有一部分暂时停留在上一件事上，所以每次切换都要重新进入状态。把相似的事放在一起做，并在固定时段关掉通知，可以减少切换次数。'],
    ['What is the difference between working memory overload and clinical brain fog?', '일시적인 과부하와 진료가 필요한 브레인포그는 어떻게 다른가요?', '一时的过载和需要就医的“脑雾”有什么区别？'],
    ['Overload usually eases after rest or when there is less to handle. If you still feel foggy after resting, or it came on suddenly or after an illness, see a doctor: poor sleep, infections and other conditions can cause it.', '과부하는 보통 쉬거나 할 일이 줄면 나아집니다. 쉬어도 계속 멍하거나, 갑자기 시작됐거나, 아프고 난 뒤 생겼다면 진료를 받으세요. 수면 문제, 감염 등 다른 원인이 있을 수 있습니다.', '过载通常在休息或事情变少后会缓解。如果休息后仍然昏沉，或是突然出现、生病之后出现，请就医：睡眠不好、感染和其他疾病都可能是原因。'],
    ['How can I quickly decompress cognitive overload?', '지금 머리가 꽉 찼을 때는 어떻게 하나요?', '现在脑子很满，该怎么办？'],
    ['Write everything in your head on paper, close the tabs you do not need, take a 10-minute walk without audio, then work on one thing for 25 minutes.', '머릿속에 있는 것을 종이에 모두 적고, 필요 없는 탭을 닫고, 아무것도 듣지 않고 10분 걸은 뒤, 한 가지 일만 25분 해 보세요.', '把脑子里的事全部写到纸上，关掉不需要的标签页，不听任何东西散步10分钟，然后只做一件事25分钟。'],
    ['Cognitive Psychology Frameworks & References', '참고 문헌', '参考文献'],

    // Decision matrix
    ['Decision matrix: questions and answers', '의사결정표 질문과 답', '决策矩阵问答'],
    ['What is a weighted decision matrix?', '가중치 의사결정표는 무엇인가요?', '什么是加权决策矩阵？'],
    ['You list what matters, give each item a weight from 1 to 5, and score every option from 1 to 10. Multiplying and adding shows which option fits your own priorities. The numbers are still your judgement, so the result is a way to think, not a correct answer.', '중요한 기준을 적고, 기준마다 1~5의 중요도를 정한 뒤, 선택지마다 1~10점을 줍니다. 곱해서 더하면 어느 쪽이 내 우선순위에 더 맞는지 보입니다. 점수도 결국 내 판단이므로, 결과는 정답이 아니라 생각을 정리하는 방법입니다.', '先列出看重的标准，给每项1到5的权重，再给每个选项打1到10分。相乘再相加，就能看出哪个更符合你的优先顺序。分数仍然是你自己的判断，所以结果是整理思路的方法，不是标准答案。'],
    ['How should I assign weights to criteria?', '중요도는 어떻게 정하나요?', '权重怎么定？'],
    ['Use 5 for things you will not give up, such as health or financial stability, 3 for things that matter normally, and 1 for small preferences.', '건강이나 생활비처럼 양보할 수 없는 것은 5, 보통 중요한 것은 3, 작은 취향은 1로 정하세요.', '不能让步的，比如健康或经济稳定，给5；一般重要的给3；小偏好给1。'],
    ['What should I do if the final scores are very close?', '점수가 거의 같으면 어떻게 하나요?', '两个选项分数很接近怎么办？'],
    ['Treat it as a tie. Compare only the items with weight 5, or notice which result you were hoping for.', '비긴 것으로 보세요. 중요도 5인 기준만 다시 비교하거나, 어느 쪽이 이기기를 바랐는지 떠올려 보세요.', '当作平局。只比较权重为5的标准，或者想一想你心里希望哪个赢。'],
    ['Is my decision data stored on any server?', '적은 내용이 서버에 저장되나요?', '我填写的内容会存到服务器吗？'],
    ['No. Option names, weights and scores are calculated in this browser and not sent to us. The site counts visits and button clicks with Google Analytics.', '아니요. 선택지 이름, 중요도, 점수는 이 브라우저에서 계산하며 저희에게 보내지 않습니다. 방문과 버튼 클릭은 Google Analytics로 집계합니다.', '不会。选项名称、权重和分数都在这个浏览器里计算，不会发送给我们。网站用 Google Analytics 统计访问和按钮点击。'],
    ['Scientific Frameworks & References', '참고 문헌', '参考文献'],
    ['Try another tool', '다른 도구도 써 보기', '试试其他工具'],
    ['🛡️ Boundary Script Builder', '🛡️ 거절 문장 만들기', '🛡️ 边界话术生成器'],
    ['Communicate your final decision calmly without guilt', '정한 것을 죄책감 없이 차분하게 말하기', '平静地说出你的决定，不必内疚'],

    // Burnout or stress
    ['What is the difference between stress and burnout?', '스트레스와 번아웃은 무엇이 다른가요?', '压力和职业倦怠有什么区别？'],
    ['Stress usually feels like too much: pressure, urgency, tension. Burnout feels like nothing left: exhaustion, distance from your work and a sense of getting little done. The WHO describes burnout as something that happens at work, not as a medical condition.', '스트레스는 보통 ‘너무 많다’는 느낌으로 압박, 조급함, 긴장이 따라옵니다. 번아웃은 ‘남은 게 없다’는 느낌으로 탈진, 일과의 거리감, 해낸 게 없다는 생각이 따라옵니다. WHO는 번아웃을 질병이 아니라 직장에서 생기는 현상으로 설명합니다.', '压力通常是“太多了”：紧迫、着急、紧绷。倦怠则是“什么都不剩了”：精疲力竭、对工作疏离、觉得没做成什么。世界卫生组织把倦怠描述为与工作有关的现象，而不是疾病。'],
    ['Can I have both at the same time?', '두 가지가 함께 올 수도 있나요?', '两者会同时出现吗？'],
    ['Yes. In this tool it is the "crisis overload" area: you are already worn out and something urgent arrives. Reduce what you have to handle first, and ask someone for help.', '네. 이 도구에서는 ‘복합 위기 과부하’ 영역입니다. 이미 지쳐 있는데 급한 일까지 겹친 상태이니, 맡은 일부터 줄이고 주변에 도움을 청하세요.', '会。在这个工具里就是“复合危机过载”区域：本来已经耗尽，又遇到紧急的事。先减少手上的事，并向身边的人求助。'],
    ['Why does a weekend not fix burnout?', '왜 주말에 쉬어도 번아웃이 낫지 않나요?', '为什么休息一个周末治不好倦怠？'],
    ['Rest helps, but the workload, the lack of control or the conflict is still there on Monday. Recovery usually needs a change in the work itself, and how long it takes differs from person to person.', '쉬면 도움이 되지만, 월요일이면 일의 양이나 내 마음대로 할 수 없는 상황, 갈등은 그대로입니다. 나아지려면 보통 일 자체가 달라져야 하고, 걸리는 시간은 사람마다 다릅니다.', '休息有帮助，但到了周一，工作量、无法掌控的局面或矛盾依然存在。恢复通常需要工作本身有所改变，所需时间因人而异。'],
    ['How is the score calculated, and can it replace a professional?', '점수는 어떻게 계산하나요? 상담을 대신할 수 있나요?', '分数怎么计算？能代替专业评估吗？'],
    ['Three questions about tension and three about exhaustion are added up separately. The questions are our own and have not been clinically validated, so this is for self-reflection, not diagnosis. If tiredness affects your daily life, talk to a professional.', '긴장에 관한 질문 3개와 탈진에 관한 질문 3개를 따로 더합니다. 직접 만든 질문이고 임상 검증을 거치지 않았으므로 진단이 아니라 돌아보기용입니다. 피로가 일상에 영향을 준다면 전문가와 이야기해 보세요.', '3道关于紧张的题和3道关于耗竭的题分别相加。题目由我们自己编写，没有经过临床验证，只供自我了解，不能用于诊断。如果疲惫已经影响日常生活，请咨询专业人士。'],
    ['Psychological Frameworks & References', '참고 문헌', '参考文献'],
    ['🧭 60-Second Mind Check-In', '🧭 60초 마음 체크인', '🧭 60秒心情记录'],
    ['Track energy & get a personalized daily tool', '오늘 상태를 적고 맞는 도구 찾기', '记录今天的状态，找到合适的工具'],

    // Daily check-in, bedtime, workout, boundaries
    ['Why does a 60-second daily emotional check-in work?', '하루 60초 체크인이 왜 도움이 되나요?', '每天60秒的情绪记录有什么用？'],
    ['Putting a feeling into words can make it easier to handle, and a few days of notes show when you tend to feel worse. It is a habit for noticing, not a treatment.', '기분을 말로 옮기면 다루기가 조금 쉬워지고, 며칠 치 기록이 쌓이면 언제 더 힘든지 보입니다. 알아차리기 위한 습관이며 치료는 아닙니다.', '把感受说出来会更容易应对，积累几天的记录还能看出自己什么时候更难受。这是帮助觉察的习惯，不是治疗。'],
    ['Where is my 7-day check-in streak stored?', '7일 기록은 어디에 저장되나요?', '7天的记录保存在哪里？'],
    ['Your check-in history is stored only in this browser. Ratings, dates and notes are not sent to us.', '체크인 기록은 이 브라우저에만 저장됩니다. 점수, 날짜, 메모는 저희에게 보내지 않습니다.', '记录只保存在这个浏览器里，评分、日期和备注都不会发送给我们。'],
    ['What is the Cognitive Shuffle technique for falling asleep faster?', '인지 셔플은 어떤 방법인가요?', '“认知洗牌”入睡法是什么？'],
    ['You pick a neutral word and picture unrelated, harmless things that start with each letter. It was developed by cognitive scientist Luc Beaudoin to take the place of worrying. Research on it is still limited, so treat it as something to try.', '평범한 단어를 하나 고르고, 각 글자로 시작하는 서로 관계없는 물건을 떠올리는 방법입니다. 인지과학자 뤼크 보두앵이 걱정이 들어설 자리를 줄이려고 만들었습니다. 아직 연구가 많지 않으니 가볍게 시도해 보세요.', '选一个普通的词，依次想象与每个字或字母有关、彼此无关的平常事物。它由认知科学家吕克·博杜安提出，用来占住担忧的位置。相关研究还不多，可以当作一种尝试。'],
    ['Why do cringe memories and worries feel 10x louder at midnight?', '왜 밤이 되면 민망한 기억과 걱정이 더 커지나요?', '为什么一到深夜，尴尬的回忆和担忧就更强烈？'],
    ['At night there is little else to pay attention to, and tiredness makes thoughts harder to set aside. Writing the thought down for tomorrow is often easier than arguing with it.', '밤에는 주의를 돌릴 것이 적고, 피곤하면 생각을 내려놓기가 더 어렵습니다. 그 생각과 다투기보다 내일 볼 수 있게 적어 두는 편이 쉬울 때가 많습니다.', '夜里没有别的事分散注意力，疲倦又让人更难放下念头。与其和它争辩，不如写下来留到明天。'],
    ['Daily Brain Game Circuit FAQ', '두뇌 게임 서킷 질문과 답', '每日益智游戏组合问答'],
    ['Is the daily brain game circuit a medical cognitive-training program?', '의료용 인지 훈련 프로그램인가요?', '这是医疗用的认知训练吗？'],
    ['No. It is an entertainment playlist that organizes short browser games. It does not diagnose, treat or promise improvement in memory, attention or intelligence.', '아니요. 짧은 브라우저 게임을 묶은 오락용 목록입니다. 진단이나 치료를 하지 않으며 기억력, 주의력, 지능이 좋아진다고 약속하지 않습니다.', '不是。它只是把几个短小的网页游戏组合在一起，用于娱乐。不做诊断或治疗，也不承诺提高记忆力、注意力或智力。'],
    ['How is the daily playlist selected?', '오늘의 목록은 어떻게 정해지나요?', '每天的组合是怎么选的？'],
    ['Your chosen focus, available time and energy select a balanced warm-up, focus block and finish. The date rotates games while keeping the same settings stable for that day.', '고른 집중 영역, 시간, 에너지에 맞춰 준비, 집중, 마무리 게임이 정해집니다. 날짜가 바뀌면 게임도 바뀌고, 같은 날 같은 설정이면 목록이 같습니다.', '根据你选的重点、时间和精力，安排热身、专注和收尾的游戏。游戏每天轮换，同一天同样的设置结果不变。'],
    ['Where is my streak stored?', '연속 기록은 어디에 저장되나요?', '连续记录保存在哪里？'],
    ['Workout settings, completed stages and completion dates stay in local browser storage on the current device. They are not attached to an account.', '설정, 마친 단계, 완료 날짜는 지금 쓰는 기기의 브라우저에만 저장됩니다. 계정과 연결되지 않습니다.', '设置、完成的阶段和日期只保存在当前设备的浏览器里，不与任何账号关联。'],
    ['Why is JADE (Justify, Argue, Defend, Explain) counterproductive when setting boundaries?', '거절할 때 길게 설명하면 왜 오히려 어려워지나요?', '设立边界时，为什么解释太多反而不利？'],
    ['Over-explaining invites negotiation. A short, clear and respectful sentence leaves less to argue about.', '이유를 길게 말할수록 협상할 여지가 생깁니다. 짧고 분명하고 예의 있는 한 문장이 다툴 거리를 줄여 줍니다.', '解释得越多，越容易变成讨价还价。一句简短、清楚、有礼貌的话，争论的余地更小。'],
    ['What is the broken-record boundary technique?', '‘같은 말 반복하기’는 어떤 방법인가요?', '“重复同一句话”是什么方法？'],
    ['When someone pushes back repeatedly, the broken-record technique calmly repeats your core boundary using nearly identical wording without escalating emotion.', '상대가 계속 밀어붙일 때, 감정을 높이지 않고 거의 같은 말로 내 기준을 차분히 되풀이하는 방법입니다.', '当对方一再坚持时，不提高情绪，用几乎相同的话平静地重复自己的底线。'],
    ['Editorial Boundary & Self-Reflection Disclaimer', '안내', '说明'],
    ['These communication templates are educational assertiveness aids inspired by DBT and interpersonal therapy principles, not personal legal or clinical advice.', '이 문장들은 DBT와 대인관계 치료의 원칙을 참고해 만든 말하기 연습용 예시이며, 법률 조언이나 상담을 대신하지 않습니다.', '这些话术参考了DBT和人际关系治疗的原则，用于练习表达，不能代替法律或临床建议。'],

    // Book notes
    ['Curated Evidence-Based Books & Tools', '함께 읽을 책 (영문)', '延伸阅读书籍（英文）'],
    ['Curated Daily Clarity & Habit Books', '함께 읽을 책 (영문)', '延伸阅读书籍（英文）'],
    ['Curated Focus & Deliberate Practice Books', '함께 읽을 책 (영문)', '延伸阅读书籍（英文）'],
    ['Curated Healthy Boundaries Books', '함께 읽을 책 (영문)', '延伸阅读书籍（英文）'],
    ['Euny Hong • How Korean pop culture and idol production reshaped global entertainment.', 'Euny Hong • 한국 대중문화와 아이돌 산업이 세계로 퍼진 과정', 'Euny Hong • 韩国流行文化和偶像产业如何走向世界'],
    ['Susan Cain • Understanding stage energy, teamwork, and creative temperaments.', 'Susan Cain • 조용한 사람의 강점과 함께 일하는 법', 'Susan Cain • 内向者的优势与合作方式'],
    ['Daniel J. Barrett • Essential CLI reference for dedicated game server hosting & tuning.', 'Daniel J. Barrett • 전용 서버를 다룰 때 찾아보는 리눅스 명령어', 'Daniel J. Barrett • 管理服务器时可查的 Linux 命令'],
    ['Daniel J. Barrett • Fast troubleshooting commands for dedicated servers & networking.', 'Daniel J. Barrett • 서버와 네트워크를 점검할 때 쓰는 리눅스 명령어', 'Daniel J. Barrett • 排查服务器和网络时用的 Linux 命令'],
    ['Jason Schreier • Behind-the-scenes stories of how modern hit games are built.', 'Jason Schreier • 인기 게임이 만들어지는 뒷이야기', 'Jason Schreier • 热门游戏的幕后开发故事'],
    ['Jason Schreier • Real-world engineering challenges behind multiplayer launches.', 'Jason Schreier • 게임 출시 뒤에 숨은 개발 이야기', 'Jason Schreier • 游戏发售背后的开发故事'],
    ['Jason Schreier • How complex survival & base-building worlds come together.', 'Jason Schreier • 복잡한 게임 세계가 만들어지는 과정', 'Jason Schreier • 复杂的游戏世界如何做出来'],
    ['Jason Schreier • Deep dive into modern RPG and creature-collection design.', 'Jason Schreier • 요즘 게임이 만들어지는 과정', 'Jason Schreier • 现代游戏的制作过程'],
    ['Jason Schreier • Inside the craft of open-world survival and action games.', 'Jason Schreier • 오픈월드 게임 제작 뒷이야기', 'Jason Schreier • 开放世界游戏的制作故事'],
    ['James Clear • Systems thinking for optimizing workflows in games and life.', 'James Clear • 작은 습관을 쌓는 방법', 'James Clear • 一点点积累习惯的方法'],
    ['James Clear • Tiny systems to rebuild focus and lasting routines.', 'James Clear • 작은 습관으로 집중과 일과 되찾기', 'James Clear • 用小习惯重建专注和规律'],
    ['James Clear • Building effortless 60-second daily reflection rituals that compound.', 'James Clear • 매일 짧게 하는 습관 만들기', 'James Clear • 养成每天一小会儿的习惯'],
    ['Daniel Kahneman • Decision-making and probability patterns for strategists.', 'Daniel Kahneman • 판단과 확률을 다루는 두 가지 생각', 'Daniel Kahneman • 判断与概率背后的两种思维'],
    ['Daniel Kahneman • Nobel-winning insights on logic, intuition, and cognitive bias.', 'Daniel Kahneman • 직관과 논리, 생각의 함정', 'Daniel Kahneman • 直觉、逻辑与思维偏差'],
    ['Daniel Kahneman • Nobel-winning exploration of fast intuition versus deliberate logic.', 'Daniel Kahneman • 빠른 직관과 느린 생각의 차이', 'Daniel Kahneman • 快速直觉与慢思考的区别'],
    ['Cal Newport • Balance high-focus sessions with guilt-free gaming breaks.', 'Cal Newport • 깊이 집중하는 시간을 만드는 법', 'Cal Newport • 如何留出深度专注的时间'],
    ['Anna Lembke, M.D. • Finding balance in an age of digital overstimulation.', 'Anna Lembke • 자극이 넘치는 시대에 균형 찾기', 'Anna Lembke • 在过度刺激的时代找回平衡'],
    ['Matthew McKay, Ph.D. • Practical distress tolerance & emotion regulation exercises.', 'Matthew McKay • 힘든 감정을 다루는 연습 문제', 'Matthew McKay • 应对强烈情绪的练习'],
    ['Bessel van der Kolk, M.D. • Somatic grounding and nervous system recovery.', 'Bessel van der Kolk • 트라우마가 몸에 남기는 영향', 'Bessel van der Kolk • 创伤对身体的影响'],
    ['Bessel van der Kolk, M.D. • Brain, mind, and somatic healing from overwhelm.', 'Bessel van der Kolk • 트라우마와 몸, 마음의 회복', 'Bessel van der Kolk • 创伤与身心恢复'],
    ['David D. Burns, M.D. • Evidence-based CBT methods for reframing anxious thoughts.', 'David D. Burns • 불안한 생각을 바꾸는 인지행동치료 방법', 'David D. Burns • 用认知行为疗法调整焦虑想法'],
    ['Peter C. Brown • Cognitive science strategies for sharper memory and learning.', 'Peter C. Brown • 오래 기억하는 공부 방법', 'Peter C. Brown • 记得更牢的学习方法'],
    ['Emily & Amelia Nagoski • Completing the biological stress response loop.', 'Emily & Amelia Nagoski • 쌓인 스트레스를 풀어 내는 방법', 'Emily & Amelia Nagoski • 如何释放累积的压力'],
    ['Robert M. Sapolsky • Classic neuroscience guide to stress and cortisol.', 'Robert M. Sapolsky • 스트레스가 몸에 미치는 영향', 'Robert M. Sapolsky • 压力如何影响身体'],
    ['Russ Harris • Practical Acceptance & Commitment Therapy (ACT) daily check-in skills.', 'Russ Harris • 수용전념치료(ACT)를 일상에 쓰는 방법', 'Russ Harris • 把接纳承诺疗法（ACT）用到日常'],
    ['Matthew Walker • Understanding nighttime cognitive arousal and restorative sleep.', 'Matthew Walker • 잠이 필요한 이유', 'Matthew Walker • 我们为什么需要睡眠'],
    ['Gregg D. Jacobs • Evidence-based tools to calm a busy bedtime brain.', 'Gregg D. Jacobs • 약 없이 불면을 다루는 방법', 'Gregg D. Jacobs • 不靠药物应对失眠的方法'],
    ['Anders Ericsson & Robert Pool • How deliberate, structured practice builds lasting skill.', 'Anders Ericsson & Robert Pool • 의식적인 연습이 실력을 만드는 과정', 'Anders Ericsson & Robert Pool • 刻意练习如何培养能力'],
    ['Robert McKee • Classic craft guide for building compelling fictional arcs and eras.', 'Robert McKee • 이야기를 짜는 기본 원리', 'Robert McKee • 构建故事的基本原理'],
    ['Joseph Campbell • Archetypal storytelling motifs across world history.', 'Joseph Campbell • 세계 신화에 되풀이되는 영웅 이야기', 'Joseph Campbell • 世界神话中反复出现的英雄故事'],
    ['Nedra Glover Tawwab • Practical scripts for work, family, and ending people-pleasing.', 'Nedra Glover Tawwab • 일과 가족 사이에서 선을 긋는 말', 'Nedra Glover Tawwab • 在工作和家庭中设立边界的说法'],
    ['Dr. Henry Cloud & Dr. John Townsend • Classic framework for healthy personal limits.', 'Henry Cloud & John Townsend • 건강한 거리를 두는 기본 원칙', 'Henry Cloud & John Townsend • 健康界限的基本原则']
  ];
  var MAP = {};
  ROWS.forEach(function (r) { MAP[r[0]] = { ko: r[1], zh: r[2] }; });
  // Notices that must be readable in every language.
  var NOTICES = {
    "Skip to main content": {"ja": "本文へ移動", "es": "Ir al contenido principal", "pt": "Ir para o conteúdo principal", "de": "Zum Inhalt springen", "fr": "Aller au contenu principal", "ru": "Перейти к содержанию", "hi": "मुख्य सामग्री पर जाएँ", "id": "Langsung ke isi", "tr": "Ana içeriğe geç"},
    "Editorial Self-Reflection Disclaimer:": {"ru": "Обратите внимание:", "hi": "ध्यान दें:", "id": "Harap diperhatikan:", "tr": "Lütfen dikkat:"},
    "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.": {"ru": "Это инструмент для размышления, а не диагноз и не лечение. Если вы плохо спите несколько недель и это мешает днём, поговорите с врачом.", "hi": "यह सोचने-समझने का टूल है, निदान या इलाज नहीं। अगर कई हफ़्तों से नींद खराब है और दिन पर असर पड़ रहा है, तो डॉक्टर से बात करें।", "id": "Ini alat untuk refleksi diri, bukan diagnosis atau pengobatan. Jika Anda sulit tidur selama beberapa minggu dan hari Anda terganggu, bicaralah dengan dokter.", "tr": "Bu, kendinizi gözden geçirmeniz için bir araçtır; tanı ya da tedavi değildir. Birkaç haftadır kötü uyuyorsanız ve gününüz etkileniyorsa doktora danışın."},
    "Editorial Boundary & Self-Reflection Disclaimer": {"ja": "ご注意", "es": "Ten en cuenta", "pt": "Atenção", "de": "Bitte beachten", "fr": "À savoir", "ru": "Обратите внимание", "hi": "ध्यान दें", "id": "Harap diperhatikan", "tr": "Lütfen dikkat"},
    "These communication templates are educational assertiveness aids inspired by DBT and interpersonal therapy principles, not personal legal or clinical advice.": {"ja": "DBTと対人関係療法の考え方を参考にした、伝え方の練習用の例文です。法律や治療の助言ではありません。相手の反応が怖いときは、伝える前に安全を優先し、信頼できる人や相談窓口に話してください。", "es": "Son frases de ejemplo para practicar cómo decirlo, inspiradas en la terapia dialéctica conductual y la interpersonal. No son consejo legal ni clínico. Si te da miedo la reacción de la otra persona, pon primero tu seguridad y habla antes con alguien de confianza o un servicio de ayuda.", "pt": "São frases de exemplo para praticar como dizer, inspiradas na terapia comportamental dialética e na interpessoal. Não são conselho jurídico nem clínico. Se você tem medo da reação da outra pessoa, coloque sua segurança em primeiro lugar e fale antes com alguém de confiança ou um serviço de apoio.", "de": "Das sind Beispielsätze zum Üben, angelehnt an die dialektisch-behaviorale und die interpersonelle Therapie. Sie sind keine Rechts- oder Therapieberatung. Wenn du Angst vor der Reaktion der anderen Person hast, geht deine Sicherheit vor: Sprich zuerst mit einer Vertrauensperson oder einer Beratungsstelle.", "fr": "Ce sont des phrases d’exemple pour s’exercer, inspirées de la thérapie comportementale dialectique et de la thérapie interpersonnelle. Elles ne remplacent pas un avis juridique ou clinique. Si vous avez peur de la réaction de l’autre, votre sécurité passe d’abord : parlez-en avant à une personne de confiance ou à un service d’aide.", "ru": "Это примеры фраз для тренировки, основанные на идеях ДБТ и межличностной терапии. Это не юридический и не медицинский совет. Если вы боитесь реакции другого человека, сначала подумайте о безопасности и поговорите с тем, кому доверяете, или со службой помощи.", "hi": "ये अभ्यास के लिए उदाहरण वाक्य हैं, जो DBT और इंटरपर्सनल थेरेपी के विचारों पर आधारित हैं। यह कानूनी या इलाज की सलाह नहीं है। अगर सामने वाले की प्रतिक्रिया से डर लगता है, तो पहले अपनी सुरक्षा देखें और किसी भरोसेमंद व्यक्ति या सहायता सेवा से बात करें।", "id": "Ini contoh kalimat untuk latihan, terinspirasi dari DBT dan terapi interpersonal. Ini bukan nasihat hukum atau klinis. Jika Anda takut pada reaksi orang itu, utamakan keselamatan dan bicaralah dulu dengan orang yang Anda percaya atau layanan bantuan.", "tr": "Bunlar DBT ve kişilerarası terapi ilkelerinden esinlenen, alıştırma için örnek cümlelerdir. Hukuki ya da klinik tavsiye değildir. Karşınızdakinin tepkisinden korkuyorsanız önce güvenliğinizi düşünün ve güvendiğiniz biriyle ya da bir destek hattıyla konuşun."},
    "Play practice, not a health claim": {"ja": "ゲームで遊ぶための道具です", "es": "Para jugar, no para la salud", "pt": "Para jogar, não para a saúde", "de": "Zum Spielen, kein Gesundheitsversprechen", "fr": "Pour jouer, pas une promesse de santé", "ru": "Это игра, а не лечение", "hi": "खेलने के लिए, सेहत का दावा नहीं", "id": "Untuk bermain, bukan klaim kesehatan", "tr": "Oyun için, sağlık vaadi değil"},
    "This circuit organizes recreational games. It is not a validated cognitive intervention and does not measure or promise changes in memory, attention or intelligence.": {"ja": "楽しむためのゲームを並べたものです。検証された認知トレーニングではなく、記憶力、注意力、知能を測ったり、向上を約束したりしません。", "es": "Ordena juegos para pasar el rato. No es un entrenamiento cognitivo probado, ni mide o promete cambios en la memoria, la atención o la inteligencia.", "pt": "Organiza jogos para se divertir. Não é um treino cognitivo comprovado, nem mede ou promete mudanças na memória, atenção ou inteligência.", "de": "Hier werden Spiele zum Spaß zusammengestellt. Das ist kein geprüftes kognitives Training und misst oder verspricht keine Veränderung bei Gedächtnis, Aufmerksamkeit oder Intelligenz.", "fr": "Ce circuit réunit des jeux de loisir. Ce n’est pas un entraînement cognitif validé ; il ne mesure ni ne promet aucun changement de mémoire, d’attention ou d’intelligence.", "ru": "Здесь собраны игры для отдыха. Это не проверенная тренировка мозга: она не измеряет память, внимание и интеллект и не обещает их улучшить.", "hi": "यहाँ मनोरंजन के खेल एक क्रम में रखे गए हैं। यह जाँचा-परखा दिमाग़ी प्रशिक्षण नहीं है और याददाश्त, ध्यान या बुद्धि को न मापता है, न बढ़ाने का वादा करता है।", "id": "Rangkaian ini menyusun permainan untuk hiburan. Ini bukan latihan kognitif yang teruji dan tidak mengukur atau menjanjikan perubahan daya ingat, perhatian, atau kecerdasan.", "tr": "Bu sıra eğlence oyunlarından oluşur. Kanıtlanmış bir bilişsel eğitim değildir; bellek, dikkat ya da zekâyı ölçmez ve değişiklik vaat etmez."},
    "Creative fiction, clearly labeled": {"ja": "創作の物語です", "es": "Es ficción", "pt": "É ficção", "de": "Das ist Fiktion", "fr": "C’est de la fiction", "ru": "Это вымысел", "hi": "यह कल्पना है", "id": "Ini fiksi", "tr": "Bu bir kurgudur"},
    "These prompts borrow the atmosphere of broad eras. They do not reveal a real identity, prove reincarnation or claim historical accuracy.": {"ja": "時代の雰囲気を借りて物語を作ります。本当の前世を明かしたり、生まれ変わりを証明したりするものではなく、史実どおりでもありません。", "es": "Las ideas toman el ambiente de épocas pasadas. No revelan una identidad real, no prueban la reencarnación ni son historia exacta.", "pt": "As ideias usam o clima de épocas passadas. Não revelam uma identidade real, não provam reencarnação nem são história exata.", "de": "Die Ideen nutzen die Stimmung vergangener Zeiten. Sie zeigen keine echte Identität, beweisen keine Wiedergeburt und sind nicht historisch genau.", "fr": "Ces idées empruntent l’ambiance d’époques passées. Elles ne révèlent pas une identité réelle, ne prouvent pas la réincarnation et ne sont pas historiquement exactes.", "ru": "Идеи передают атмосферу разных эпох. Они не раскрывают настоящую личность, не доказывают реинкарнацию и не претендуют на историческую точность.", "hi": "ये विचार पुराने दौर का माहौल लेते हैं। ये कोई असली पहचान नहीं बताते, पुनर्जन्म साबित नहीं करते और इतिहास की सटीक जानकारी नहीं हैं।", "id": "Ide ini meminjam suasana zaman dahulu. Ini tidak mengungkap jati diri nyata, tidak membuktikan reinkarnasi, dan bukan sejarah yang akurat.", "tr": "Bu fikirler eski dönemlerin havasını kullanır. Gerçek bir kimliği ortaya çıkarmaz, reenkarnasyonu kanıtlamaz ve tarihsel doğruluk iddia etmez."}
  };
  Object.keys(NOTICES).forEach(function (k) { MAP[k] = Object.assign(MAP[k] || {}, NOTICES[k]); });
  // The same rows for the other nine languages: [English, ja, es, pt, de, fr, ru, hi, id, tr].
  var OTHERS = ['ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var MORE_ROWS = [
    ["Curated Evidence-Based Books & Tools", "参考になる本（英語）", "Libros para seguir leyendo (en inglés)", "Livros para continuar lendo (em inglês)", "Bücher zum Weiterlesen (auf Englisch)", "Livres pour aller plus loin (en anglais)", "Книги по теме (на английском)", "आगे पढ़ने के लिए किताबें (अंग्रेज़ी में)", "Buku untuk dibaca lebih lanjut (bahasa Inggris)", "Okunabilecek kitaplar (İngilizce)"],
    ["Curated Daily Clarity & Habit Books", "参考になる本（英語）", "Libros para seguir leyendo (en inglés)", "Livros para continuar lendo (em inglês)", "Bücher zum Weiterlesen (auf Englisch)", "Livres pour aller plus loin (en anglais)", "Книги по теме (на английском)", "आगे पढ़ने के लिए किताबें (अंग्रेज़ी में)", "Buku untuk dibaca lebih lanjut (bahasa Inggris)", "Okunabilecek kitaplar (İngilizce)"],
    ["Try another tool", "ほかのツールも試す", "Prueba otra herramienta", "Experimente outra ferramenta", "Weiteres Tool ausprobieren", "Essayer un autre outil", "Попробуйте другой инструмент", "दूसरा टूल आज़माएँ", "Coba alat lain", "Başka bir araç deneyin"],
    ["🛡️ Boundary Script Builder", "🛡️ 断り方の文章を作る", "🛡️ Frases para poner límites", "🛡️ Frases para impor limites", "🛡️ Sätze zum Grenzensetzen", "🛡️ Phrases pour poser ses limites", "🛡️ Фразы для вежливого отказа", "🛡️ मना करने के वाक्य बनाएँ", "🛡️ Pembuat kalimat batasan", "🛡️ Sınır koyma cümleleri"],
    ["Communicate your final decision calmly without guilt", "決めたことを、落ち着いて伝えるために", "Comunica tu decisión con calma y sin culpa", "Comunique sua decisão com calma e sem culpa", "Teile deine Entscheidung ruhig und ohne Schuldgefühle mit", "Annoncez votre décision calmement, sans culpabiliser", "Спокойно скажите о своём решении, без чувства вины", "अपना फ़ैसला शांति से और बिना अपराधबोध के बताएँ", "Sampaikan keputusan Anda dengan tenang tanpa rasa bersalah", "Kararınızı suçluluk duymadan, sakince anlatın"],
    ["🧭 60-Second Mind Check-In", "🧭 60秒の気分チェック", "🧭 Cómo estoy en 60 segundos", "🧭 Como estou em 60 segundos", "🧭 Stimmungscheck in 60 Sekunden", "🧭 Faire le point en 60 secondes", "🧭 Проверка самочувствия за 60 секунд", "🧭 60 सेकंड में मन का हाल", "🧭 Cek Perasaan 60 Detik", "🧭 60 Saniyede Kendinizi Yoklayın"],
    ["Track energy & get a personalized daily tool", "今日の調子を記録して、合うツールを見つける", "Anota cómo estás hoy y encuentra una herramienta que te sirva", "Anote como você está hoje e encontre uma ferramenta que ajude", "Halte fest, wie es dir heute geht, und finde ein passendes Tool", "Notez comment vous allez aujourd’hui et trouvez un outil adapté", "Отметьте, как вы сегодня, и найдите подходящий инструмент", "आज का हाल दर्ज करें और सही टूल पाएँ", "Catat keadaan Anda hari ini dan temukan alat yang cocok", "Bugün nasıl olduğunuzu işaretleyin, size uyan aracı bulun"],
    ["All tools", "すべてのツール", "Todas las herramientas", "Todas as ferramentas", "Alle Tools", "Tous les outils", "Все инструменты", "सभी टूल", "Semua alat", "Tüm araçlar"],
    ["← Back to Tools Catalog", "← ツール一覧へ戻る", "← Volver a las herramientas", "← Voltar às ferramentas", "← Zurück zu allen Tools", "← Retour aux outils", "← Ко всем инструментам", "← सभी टूल पर वापस", "← Kembali ke daftar alat", "← Araçlara dön"],
    ["Private choices stay in this browser.", "選んだ内容はこのブラウザだけに残ります。", "Lo que eliges se queda en este navegador.", "O que você escolhe fica neste navegador.", "Deine Eingaben bleiben in diesem Browser.", "Vos choix restent dans ce navigateur.", "Ваш выбор остаётся в этом браузере.", "आपके चुने हुए विकल्प इसी ब्राउज़र में रहते हैं।", "Pilihan Anda tetap di peramban ini.", "Seçimleriniz bu tarayıcıda kalır."],
    ["WHO: Doing What Matters in Times of Stress", "WHO：ストレスのときに大切なことをする（英語）", "OMS: hacer lo que importa en momentos de estrés (en inglés)", "OMS: fazer o que importa em tempos de estresse (em inglês)", "WHO: Tun, was in Stresszeiten zählt (auf Englisch)", "OMS : faire ce qui compte en période de stress (en anglais)", "ВОЗ: важное в период стресса (на английском)", "WHO: तनाव के समय ज़रूरी काम करना (अंग्रेज़ी में)", "WHO: Melakukan yang penting saat stres (bahasa Inggris)", "WHO: Stresli zamanlarda önemli olanı yapmak (İngilizce)"],
    ["NHS Every Mind Matters", "NHS：心の健康ガイド（英語）", "NHS: guía de salud mental (en inglés)", "NHS: guia de saúde mental (em inglês)", "NHS: Ratgeber zur seelischen Gesundheit (auf Englisch)", "NHS : guide de santé mentale (en anglais)", "NHS: советы о душевном здоровье (на английском)", "NHS: मानसिक स्वास्थ्य गाइड (अंग्रेज़ी में)", "NHS: Panduan kesehatan mental (bahasa Inggris)", "NHS: Ruh sağlığı rehberi (İngilizce)"],
    ["Anna Lembke, M.D. • Finding balance in an age of digital overstimulation.", "Anna Lembke • 刺激の多い時代にバランスを取り戻す", "Anna Lembke • Recuperar el equilibrio en una época de demasiados estímulos", "Anna Lembke • Recuperar o equilíbrio em uma época de estímulos demais", "Anna Lembke • Balance finden in einer Zeit voller Reize", "Anna Lembke • Retrouver l’équilibre à une époque de trop-plein", "Anna Lembke • Как найти равновесие в мире сплошных стимулов", "Anna Lembke • हर तरफ़ उत्तेजना के दौर में संतुलन पाना", "Anna Lembke • Menemukan keseimbangan di zaman yang penuh rangsangan", "Anna Lembke • Uyaranlarla dolu bir çağda denge bulmak"],
    ["James Clear • Tiny systems to rebuild focus and lasting routines.", "James Clear • 小さな習慣で集中と生活リズムを取り戻す", "James Clear • Pequeños hábitos para recuperar la concentración y la rutina", "James Clear • Pequenos hábitos para recuperar o foco e a rotina", "James Clear • Mit kleinen Gewohnheiten zu Konzentration und Routine", "James Clear • De petites habitudes pour retrouver concentration et routine", "James Clear • Маленькие привычки, которые возвращают внимание и режим", "James Clear • छोटी आदतों से ध्यान और दिनचर्या वापस लाना", "James Clear • Kebiasaan kecil untuk mengembalikan fokus dan rutinitas", "James Clear • Küçük alışkanlıklarla odağı ve düzeni geri kazanmak"],
    ["Emily & Amelia Nagoski • Completing the biological stress response loop.", "Emily & Amelia Nagoski • たまったストレスを解放する方法", "Emily & Amelia Nagoski • Cómo soltar el estrés acumulado", "Emily & Amelia Nagoski • Como liberar o estresse acumulado", "Emily & Amelia Nagoski • Wie man angestauten Stress loswird", "Emily & Amelia Nagoski • Comment relâcher le stress accumulé", "Emily & Amelia Nagoski • Как отпустить накопившийся стресс", "Emily & Amelia Nagoski • जमा हुए तनाव को कैसे निकालें", "Emily & Amelia Nagoski • Cara melepaskan stres yang menumpuk", "Emily & Amelia Nagoski • Biriken stresi nasıl atarsınız"],
    ["Robert M. Sapolsky • Classic neuroscience guide to stress and cortisol.", "Robert M. Sapolsky • ストレスが体に与える影響", "Robert M. Sapolsky • Cómo afecta el estrés al cuerpo", "Robert M. Sapolsky • Como o estresse afeta o corpo", "Robert M. Sapolsky • Was Stress mit dem Körper macht", "Robert M. Sapolsky • Les effets du stress sur le corps", "Robert M. Sapolsky • Как стресс влияет на тело", "Robert M. Sapolsky • तनाव का शरीर पर असर", "Robert M. Sapolsky • Pengaruh stres pada tubuh", "Robert M. Sapolsky • Stresin bedene etkisi"],
    ["Daniel Kahneman • Nobel-winning insights on logic, intuition, and cognitive bias.", "Daniel Kahneman • 直感と論理、考え方の落とし穴", "Daniel Kahneman • Intuición, lógica y trampas del pensamiento", "Daniel Kahneman • Intuição, lógica e armadilhas do pensamento", "Daniel Kahneman • Intuition, Logik und Denkfallen", "Daniel Kahneman • Intuition, logique et pièges de la pensée", "Daniel Kahneman • Интуиция, логика и ловушки мышления", "Daniel Kahneman • अंतर्ज्ञान, तर्क और सोच के जाल", "Daniel Kahneman • Intuisi, logika, dan jebakan berpikir", "Daniel Kahneman • Sezgi, mantık ve düşünme tuzakları"],
    ["Peter C. Brown • Cognitive science strategies for sharper memory and learning.", "Peter C. Brown • 長く覚えていられる学び方", "Peter C. Brown • Formas de estudiar para recordar por más tiempo", "Peter C. Brown • Formas de estudar para lembrar por mais tempo", "Peter C. Brown • Lernen, das lange im Gedächtnis bleibt", "Peter C. Brown • Apprendre pour mieux retenir", "Peter C. Brown • Как учиться, чтобы помнить долго", "Peter C. Brown • ऐसे पढ़ना कि देर तक याद रहे", "Peter C. Brown • Cara belajar agar lebih lama diingat", "Peter C. Brown • Uzun süre akılda kalan öğrenme yolları"],
    ["Russ Harris • Practical Acceptance & Commitment Therapy (ACT) daily check-in skills.", "Russ Harris • アクセプタンス＆コミットメント・セラピー（ACT）を日常で使う方法", "Russ Harris • Cómo usar la terapia de aceptación y compromiso (ACT) en el día a día", "Russ Harris • Como usar a terapia de aceitação e compromisso (ACT) no dia a dia", "Russ Harris • Akzeptanz- und Commitmenttherapie (ACT) im Alltag", "Russ Harris • La thérapie d’acceptation et d’engagement (ACT) au quotidien", "Russ Harris • Терапия принятия и ответственности (ACT) в повседневной жизни", "Russ Harris • स्वीकृति और प्रतिबद्धता थेरेपी (ACT) को रोज़मर्रा में अपनाना", "Russ Harris • Terapi penerimaan dan komitmen (ACT) dalam keseharian", "Russ Harris • Kabul ve kararlılık terapisini (ACT) günlük hayatta kullanmak"],
    ["James Clear • Building effortless 60-second daily reflection rituals that compound.", "James Clear • 毎日少しずつ続ける習慣の作り方", "James Clear • Cómo crear hábitos breves de cada día", "James Clear • Como criar hábitos curtos de todo dia", "James Clear • Kurze tägliche Gewohnheiten aufbauen", "James Clear • Créer de petites habitudes quotidiennes", "James Clear • Как завести короткие ежедневные привычки", "James Clear • रोज़ की छोटी आदतें कैसे बनाएँ", "James Clear • Membangun kebiasaan singkat setiap hari", "James Clear • Her gün süren kısa alışkanlıklar edinmek"],
    ["Bessel van der Kolk, M.D. • Brain, mind, and somatic healing from overwhelm.", "Bessel van der Kolk • トラウマと、体と心の回復", "Bessel van der Kolk • El trauma y la recuperación del cuerpo y la mente", "Bessel van der Kolk • O trauma e a recuperação do corpo e da mente", "Bessel van der Kolk • Trauma und die Erholung von Körper und Seele", "Bessel van der Kolk • Le traumatisme et la guérison du corps et de l’esprit", "Bessel van der Kolk • Травма и восстановление тела и психики", "Bessel van der Kolk • सदमा और शरीर व मन का उबरना", "Bessel van der Kolk • Trauma serta pemulihan tubuh dan pikiran", "Bessel van der Kolk • Travma, beden ve zihnin iyileşmesi"],
    ["David D. Burns, M.D. • Evidence-based CBT methods for reframing anxious thoughts.", "David D. Burns • 不安な考えを見直す認知行動療法の方法", "David D. Burns • Técnicas cognitivo-conductuales para cambiar pensamientos ansiosos", "David D. Burns • Técnicas cognitivo-comportamentais para mudar pensamentos ansiosos", "David D. Burns • Methoden der Verhaltenstherapie bei ängstlichen Gedanken", "David D. Burns • Méthodes cognitivo-comportementales face aux pensées anxieuses", "David D. Burns • Приёмы когнитивно-поведенческой терапии для тревожных мыслей", "David D. Burns • चिंता भरे विचार बदलने के लिए CBT के तरीक़े", "David D. Burns • Cara terapi perilaku kognitif untuk mengubah pikiran cemas", "David D. Burns • Kaygılı düşünceleri değiştirmek için bilişsel davranışçı yöntemler"],
    ["Matthew McKay, Ph.D. • Practical distress tolerance & emotion regulation exercises.", "Matthew McKay • つらい感情と付き合うための練習", "Matthew McKay • Ejercicios para manejar emociones difíciles", "Matthew McKay • Exercícios para lidar com emoções difíceis", "Matthew McKay • Übungen für den Umgang mit starken Gefühlen", "Matthew McKay • Exercices pour gérer les émotions difficiles", "Matthew McKay • Упражнения для трудных эмоций", "Matthew McKay • मुश्किल भावनाओं को संभालने के अभ्यास", "Matthew McKay • Latihan mengelola emosi yang berat", "Matthew McKay • Zor duygularla baş etme alıştırmaları"],
    ["Bessel van der Kolk, M.D. • Somatic grounding and nervous system recovery.", "Bessel van der Kolk • トラウマが体に残すもの", "Bessel van der Kolk • Lo que el trauma deja en el cuerpo", "Bessel van der Kolk • O que o trauma deixa no corpo", "Bessel van der Kolk • Was Trauma im Körper hinterlässt", "Bessel van der Kolk • Ce que le traumatisme laisse dans le corps", "Bessel van der Kolk • Что травма оставляет в теле", "Bessel van der Kolk • सदमे का शरीर पर असर", "Bessel van der Kolk • Jejak trauma di dalam tubuh", "Bessel van der Kolk • Travmanın bedende bıraktığı izler"]
  ];
  MORE_ROWS.forEach(function (r) { MAP[r[0]] = MAP[r[0]] || {}; OTHERS.forEach(function (code, i) { MAP[r[0]][code] = r[i + 1]; }); });
  // Names that are only read out (aria-label): [English, ko, zh, then the nine above].
  var NAME_ROWS = [
    ["Tool navigation", "도구 메뉴", "工具导航", "ツールのメニュー", "Menú de herramientas", "Menu de ferramentas", "Tool-Menü", "Menu des outils", "Меню инструментов", "टूल मेनू", "Menu alat", "Araç menüsü"],
    ["Dismiss banner", "배너 닫기", "关闭横幅", "バナーを閉じる", "Cerrar aviso", "Fechar aviso", "Banner schließen", "Fermer la bannière", "Закрыть баннер", "बैनर बंद करें", "Tutup spanduk", "Bandı kapat"],
    ["Local check-in streak", "최근 기록", "最近的记录", "最近の記録", "Registros recientes", "Registros recentes", "Letzte Einträge", "Derniers enregistrements", "Последние записи", "हाल के रिकॉर्ड", "Catatan terakhir", "Son kayıtlar"],
    ["Check-In Science References", "참고 문헌", "参考文献", "参考文献", "Referencias", "Referências", "Quellen", "Références", "Источники", "संदर्भ", "Referensi", "Kaynaklar"],
    ["Language selector", "언어", "语言", "言語", "Idioma", "Idioma", "Sprache", "Langue", "Язык", "भाषा", "Bahasa", "Dil"],
    ["Language selection", "언어", "语言", "言語", "Idioma", "Idioma", "Sprache", "Langue", "Язык", "भाषा", "Bahasa", "Dil"],
    ["Select Language", "언어", "语言", "言語", "Idioma", "Idioma", "Sprache", "Langue", "Язык", "भाषा", "Bahasa", "Dil"],
    ["Language", "언어", "语言", "言語", "Idioma", "Idioma", "Sprache", "Langue", "Язык", "भाषा", "Bahasa", "Dil"],
    ["Curated Evidence-Based Books", "함께 읽을 책 (영문)", "延伸阅读书籍（英文）", "参考になる本（英語）", "Libros para seguir leyendo (en inglés)", "Livros para continuar lendo (em inglês)", "Bücher zum Weiterlesen (auf Englisch)", "Livres pour aller plus loin (en anglais)", "Книги по теме (на английском)", "आगे पढ़ने के लिए किताबें (अंग्रेज़ी में)", "Buku untuk dibaca lebih lanjut (bahasa Inggris)", "Okunabilecek kitaplar (İngilizce)"],
    ["Curated Daily Clarity Books", "함께 읽을 책 (영문)", "延伸阅读书籍（英文）", "参考になる本（英語）", "Libros para seguir leyendo (en inglés)", "Livros para continuar lendo (em inglês)", "Bücher zum Weiterlesen (auf Englisch)", "Livres pour aller plus loin (en anglais)", "Книги по теме (на английском)", "आगे पढ़ने के लिए किताबें (अंग्रेज़ी में)", "Buku untuk dibaca lebih lanjut (bahasa Inggris)", "Okunabilecek kitaplar (İngilizce)"],
    ["Next Interactive Wellness Labs", "다른 도구도 써 보기", "试试其他工具", "ほかのツールも試す", "Prueba otra herramienta", "Experimente outra ferramenta", "Weiteres Tool ausprobieren", "Essayer un autre outil", "Попробуйте другой инструмент", "दूसरा टूल आज़माएँ", "Coba alat lain", "Başka bir araç deneyin"]
  ];
  var NAMES = {};
  NAME_ROWS.forEach(function (r) { NAMES[r[0]] = { ko: r[1], zh: r[2] }; OTHERS.forEach(function (code, i) { NAMES[r[0]][code] = r[i + 3]; }); });
  var named = [];
  document.querySelectorAll('[aria-label]').forEach(function (el) {
    var en = el.getAttribute('aria-label');
    var row = NAMES[en] || MAP[en];
    if (row) named.push({ el: el, en: en, row: row });
  });
  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  var nodes = [];
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    var n = walker.currentNode;
    var row = MAP[norm(n.nodeValue)];
    if (row && !/^(SCRIPT|STYLE|OPTION)$/.test(n.parentElement.tagName)) nodes.push({ el: n.parentElement, node: n, en: n.nodeValue, row: row });
  }
  function apply() {
    var lang = (document.documentElement.lang || 'en').slice(0, 2);
    nodes.forEach(function (x) {
      // A page script that rewrites the element replaces its text node; follow it only while it still shows the English text.
      if (!x.node.isConnected) {
        if (x.el.childNodes.length !== 1 || !x.el.firstChild || norm(x.el.textContent) !== norm(x.en)) return;
        x.node = x.el.firstChild;
      }
      var to = x.row[lang];
      var next = to ? x.en.replace(x.en.trim(), function () { return to; }) : x.en;
      if (x.node.nodeValue !== next) x.node.nodeValue = next;
    });
    named.forEach(function (x) { x.el.setAttribute('aria-label', x.row[lang] || x.en); });
  }
  apply();
  new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
