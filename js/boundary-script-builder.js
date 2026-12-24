/**
 * DopaBrain People-Pleasing & Boundary Script Generator
 * 12-language localization, 6 pressure scenarios x 3 assertive tones, XSS-safe context, 1080x1920 story card.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'boundary_script_builder_v1';
  var SUPPORTED = ['en', 'ko', 'zh', 'hi', 'ru', 'ja', 'es', 'pt', 'id', 'tr', 'de', 'fr'];
  var SCENARIO_IDS = ['overtime', 'family', 'friend_favor', 'last_minute', 'advice', 'venting'];
  var TONE_IDS = ['warm', 'firm', 'broken_record'];

  var T = {
    en: {
      title: 'People-Pleasing & Boundary Script Generator | DopaBrain',
      metaDesc: 'Free 12-language healthy boundary script builder for work, family, and friends. Generate warm, firm, or broken-record scripts to say no without guilt privately.',
      skip: 'Skip to Boundary Builder', back: '← Tools Catalog', langLabel: 'Language:',
      kicker: 'ASSERTIVE BOUNDARY WORKSPACE', heroTitle: 'People-Pleasing & Boundary Script Generator',
      heroLead: 'Say no clearly without guilt, long excuses, or burning bridges. Pick your pressure scenario and tone to build a calm, ready-to-send boundary script locally.',
      chip1: '6 Pressure Scenarios', chip2: '3 Assertive Tones', chip3: '100% Private (Local)',
      step1Badge: 'STEP 1 • PICK THE PRESSURE SCENARIO', step1Title: 'Where is your energy being overstretched?', step1Sub: 'Select the situation where people-pleasing usually makes you say yes.',
      step2Badge: 'STEP 2 • CHOOSE YOUR ASSERTIVE TONE', step2Title: 'How firm does this boundary need to be?', step2Sub: 'Start warm for first requests, firm for repeat drains, or broken-record for persistent pushback.',
      detailLabel: 'Optional private context (stays strictly in this browser):', placeholder: 'Example: Saturday overtime / weekend favor',
      buildBtn: 'Generate Guilt-Free Script', resetBtn: 'Reset',
      resultBadge: 'STEP 3 • YOUR READY-TO-SEND BOUNDARY', scriptTitle: 'Ready-to-Send Boundary Script', reframeTitle: 'Anti-Guilt Mindset Anchor',
      storyBtn: 'Save 1080×1920 Story Card (PNG)', copyBtn: 'Copy Script', shareBtn: 'Share Tool',
      copied: 'Boundary script copied!', cardSaved: '1080×1920 Story Card downloaded!',
      prefix: 'Re: ',
      scenarios: {
        overtime: ['💼 Extra Work / After-Hours Request', 'Unplanned tasks landing outside your capacity or work hours.'],
        family: ['🏠 Family Guilt or Obligation', 'Pressure to attend events or fulfill expectations that drain you.'],
        friend_favor: ['🤝 One-Sided Favor Request', 'Being asked again to rescue or cover someone else’s planning gap.'],
        last_minute: ['⏱️ Last-Minute Plans', 'Sudden invitations when you already protected rest time.'],
        advice: ['🗣️ Unsolicited Advice / Criticism', 'Others telling you how to run your life, career, or body.'],
        venting: ['🌧️ Unfiltered Emotional Dumping', 'Someone venting heavily without checking your bandwidth first.']
      },
      tones: {
        warm: ['🌿 Warm & Collaborative', 'Polite, appreciative, clear limit without over-explaining.'],
        firm: ['🛡️ Firm & Direct', 'Crisp, respectful no with zero room for guilt-tripping.'],
        broken_record: ['🔁 Broken-Record Calm', 'Short repeatable phrase for someone who pushes past your first no.']
      },
      anchors: {
        warm: 'Saying no to an overstretched request is how you protect the quality of your yes.',
        firm: 'Disappointing someone momentarily is healthier than resenting them for weeks.',
        broken_record: 'You do not need someone’s approval for your boundary to be valid—stay calm and repeat once.'
      },
      scripts: {
        overtime: {
          warm: '“Thanks for trusting me with this. My plate is full today, so I can’t take this on after hours—I can look at it on [day] or help reprioritize what moves.”',
          firm: '“I’m offline after work hours and won’t be able to take this on tonight. Let’s review priorities during normal hours tomorrow.”',
          broken_record: '“I understand it feels urgent, and my answer is still that I cannot take this on tonight. I’ll be available at [time].”'
        },
        family: {
          warm: '“I love you and appreciate the invite. I need a quiet recharge weekend, so I’m sitting this one out—let’s catch up next week.”',
          firm: '“That doesn’t work for me this time, so I won’t be attending. Thanks for understanding.”',
          broken_record: '“I hear that you’re disappointed, and I still won’t be able to make it this time.”'
        },
        friend_favor: {
          warm: '“I wish I could help, but I don’t have the bandwidth right now. Hope it comes together smoothly for you!”',
          firm: '“I’m not able to take that on right now, so you’ll need to make another plan.”',
          broken_record: '“I care about you, and I’m still not available to cover this one.”'
        },
        last_minute: {
          warm: '“Sounds fun! I already promised myself rest tonight, so I’m going to pass—let’s plan ahead for next week.”',
          firm: '“I can’t do last-minute plans today. Catch you next time with a bit more notice.”',
          broken_record: '“Thanks for asking again, and I’m still staying in tonight.”'
        },
        advice: {
          warm: '“I appreciate that you care—I’m actually just looking to vent right now rather than troubleshoot.”',
          firm: '“I’ve got a handle on how I’m approaching this, so I’m not looking for advice on it right now.”',
          broken_record: '“Thanks for sharing your view, and I’m still going to handle this my own way.”'
        },
        venting: {
          warm: '“I really care about what you’re going through. I only have 10 minutes of headspace right now—want to share the headline, or talk tomorrow when I can listen fully?”',
          firm: '“I don’t have the emotional bandwidth to hold heavy venting right now. Let’s pause and check in another day.”',
          broken_record: '“I hear how stressful this is, and I still need to pause this conversation for today.”'
        }
      },
      bridgeStressTitle: 'Stress Request Builder', bridgeStressDesc: 'Draft structured workload & schedule negotiation scripts.',
      bridgeRsdTitle: 'RSD Sensitivity Audit', bridgeRsdDesc: 'Calm fear of disappointing others with a 90s somatic cool-down.',
      bridgeAttachTitle: 'Attachment Script Builder', bridgeAttachDesc: 'Balance closeness and autonomy in intimate relationships.',
      stickyTitle: 'Protect your time & lower stress', stickySub: 'Pair boundaries with our 7-Day Stress Reset Plan', stickyBtn: 'Stress Scripts →',
      privacy: 'Privacy Policy', terms: 'Terms'
    },
    ko: {
      title: '눈치·거절 못함 극복 & 건강한 경계선 스크립트 | DopaBrain',
      metaDesc: '무료 12개국어 죄책감 없이 거절하는 경계선 대화 스크립트 생성기. 직장·가족·친구 6가지 압박 상황 × 3가지 톤으로 바로 복사하세요.',
      skip: '경계선 빌더로 이동', back: '← 도구 카탈로그', langLabel: '언어:',
      kicker: '단호하고 건강한 경계선 워크스페이스', heroTitle: '건강한 거절 & 경계선 스크립트 생성기',
      heroLead: '긴 변명이나 죄책감 없이 관계를 지키며 거절하세요. 압박 상황과 단호함 단계를 고르면 바로 보낼 수 있는 경계선 문장을 만들어 드립니다.',
      chip1: '6가지 압박 상황', chip2: '3단계 단호함 톤', chip3: '100% 로컬 비공개',
      step1Badge: '1단계 • 에너지가 소진되는 상황 선택', step1Title: '지금 어떤 요청이 부담스럽게 다가오나요?', step1Sub: '늘 눈치 보며 수락하게 되는 상황을 선택하세요.',
      step2Badge: '2단계 • 경계선 톤 선택', step2Title: '얼마나 단호하게 전달할까요?', step2Sub: '첫 요청엔 따뜻하게, 반복 부담엔 단호하게, 계속 밀어붙일 땐 레코드 반복법을 쓰세요.',
      detailLabel: '선택 메모 (예: 주말 약속 / 야근 요청 — 로컬 전용):', placeholder: '예: 토요일 추가 업무 / 급한 부탁',
      buildBtn: '죄책감 없는 거절 스크립트 생성', resetBtn: '초기화',
      resultBadge: '3단계 • 바로 보낼 수 있는 경계선 문장', scriptTitle: '복사해서 바로 쓰는 경계선 스크립트', reframeTitle: '죄책감 해제 마인드 앵커',
      storyBtn: '1080×1920 스토리 카드 저장 (PNG)', copyBtn: '스크립트 복사', shareBtn: '도구 공유',
      copied: '경계선 스크립트가 복사되었습니다!', cardSaved: '1080×1920 스토리 카드가 저장되었습니다!',
      prefix: '관련: ',
      scenarios: {
        overtime: ['💼 퇴근 후·무리한 추가 업무', '업무 시간 밖이거나 이미 감당 한도를 넘긴 요청.'],
        family: ['🏠 가족의 죄책감·기대 압박', '소진되는 모임 참석이나 일방적 기대에 대한 부담.'],
        friend_favor: ['🤝 반복되는 일방적 부탁', '매번 내 시간과 에너지를 당연시하는 부탁.'],
        last_minute: ['⏱️ 갑작스러운 당일 약속', '휴식을 계획해 둔 날 갑자기 잡힌 모임 제안.'],
        advice: ['🗣️ 원치 않는 조언·참견', '묻지 않았는데 내 삶·일·선택에 훈수 두는 상황.'],
        venting: ['🌧️ 일방적 감정 쓰레기통', '내 컨디션 확인 없이 끝없이 하소연을 쏟아내는 상황.']
      },
      tones: {
        warm: ['🌿 따뜻하고 협력적인 톤', '감사 표현을 곁들이되 변명 없이 분명하게 거절.'],
        firm: ['🛡️ 단호하고 명확한 톤', '여지를 남기지 않고 간결하고 정중하게 선 긋기.'],
        broken_record: ['🔁 차분한 레코드 반복법', '거절 후에도 계속 설득할 때 감정 없이 핵심만 반복.']
      },
      anchors: {
        warm: '무리한 요청에 거절하는 것이야말로, 내가 수락한 약속의 품질을 지키는 방법입니다.',
        firm: '상대를 잠깐 실망시키는 것이 몇 주간 속으로 원망을 쌓는 것보다 훨씬 건강합니다.',
        broken_record: '내 경계선이 정당하기 위해 상대의 허락은 필요하지 않습니다. 차분히 한 번만 반복하세요.'
      },
      scripts: {
        overtime: {
          warm: '“믿고 맡겨주셔서 감사합니다. 다만 오늘 일정이 이미 가득 차서 퇴근 후 진행은 어렵습니다. 내일 업무 시간에 우선순위를 함께 조정해 볼까요?”',
          firm: '“업무 외 시간에는 추가 진행이 어렵습니다. 내일 정규 업무 시간에 다시 확인하겠습니다.”',
          broken_record: '“급하신 상황은 이해하지만 오늘 저녁 작업은 어렵습니다. 내일 [시간]에 진행 가능합니다.”'
        },
        family: {
          warm: '“불러줘서 고마워요. 이번 주는 푹 쉬면서 체력을 회복해야 해서 이번 모임은 참석이 어렵네요. 다음 주에 편하게 안부 나눠요.”',
          firm: '“이번 일정은 제 사정상 참석이 어렵습니다. 이해해 주셔서 감사합니다.”',
          broken_record: '“아쉬워하시는 마음은 알지만 이번에는 참석하기 어렵습니다.”'
        },
        friend_favor: {
          warm: '“도와주고 싶은 마음은 크지만 지금 내 여유가 부족해서 어렵겠어. 잘 해결되길 바랄게!”',
          firm: '“이번 부탁은 내가 맡기 어려워서 다른 방법을 찾아봐야 할 것 같아.”',
          broken_record: '“네 상황은 알겠지만 이번 건은 내가 대신하기 어려워.”'
        },
        last_minute: {
          warm: '“재밌겠다! 근데 오늘은 쉬기로 정해둔 날이라 아쉽지만 패스할게. 다음 주에 미리 날짜 잡자.”',
          firm: '“갑작스러운 일정은 오늘 참여하기 어렵네. 다음에 미리 연락 주면 맞춰볼게.”',
          broken_record: '“다시 물어봐 줘서 고마운데 오늘은 집에서 쉴게.”'
        },
        advice: {
          warm: '“신경 써줘서 고마워. 지금은 해결책보다 그냥 내 마음을 들어주는 것만으로 충분해.”',
          firm: '“이 부분은 내가 정한 방식대로 진행하고 있어서 별도 조언은 괜찮습니다.”',
          broken_record: '“의견은 잘 들었고, 이 결정은 내 방식대로 진행할게.”'
        },
        venting: {
          warm: '“힘든 상황인 거 알아서 신경 쓰이네. 다만 지금 내 집중 여유가 10분 정도뿐이라 핵심만 듣거나, 내일 더 잘 들을 수 있을 때 얘기해도 될까?”',
          firm: '“지금은 무거운 이야기를 길게 들을 정서적 여유가 부족해. 오늘은 여기서 멈추고 다음에 이야기하자.”',
          broken_record: '“얼마나 답답할지 이해하지만 오늘은 이 대화를 여기서 마무리할게.”'
        }
      },
      bridgeStressTitle: '스트레스 요청 스크립트', bridgeStressDesc: '업무량과 일정을 구조화해 협상하는 전문 스크립트 빌더.',
      bridgeRsdTitle: '거절 민감성(RSD) 점검', bridgeRsdDesc: '상대를 실망시킬 두려움을 90초 쿨다운으로 가라앉히세요.',
      bridgeAttachTitle: '애착 안전 스크립트', bridgeAttachDesc: '친밀감과 자율성의 균형을 지키는 관계 대화 문장.',
      stickyTitle: '시간을 지키고 스트레스 낮추기', stickySub: '경계선 설정과 7일 스트레스 리셋 플랜 함께 쓰기', stickyBtn: '스트레스 스크립트 →',
      privacy: '개인정보처리방침', terms: '이용약관'
    },
    zh: {
      title: '拒绝讨好与健康边界话术生成器 | DopaBrain',
      metaDesc: '免费 12 语言健康边界话术生成器：覆盖职场、家庭、朋友 6 大压力场景 × 3 种温和坚定语气，本地一键复制。',
      skip: '跳到边界生成器', back: '← 工具目录', langLabel: '语言：',
      kicker: '清晰温和的边界工作台', heroTitle: '拒绝讨好与健康边界话术生成器',
      heroLead: '无需长篇借口与内疚，体面说“不”并守住关系。选择压力场景和坚定程度，本地生成即用边界话术。',
      chip1: '6 大压力场景', chip2: '3 种坚定语气', chip3: '100% 本地私密',
      step1Badge: '第 1 步 • 选择让你透支的压力场景', step1Title: '哪类请求正在消耗你的精力？', step1Sub: '选出你平时最容易因讨好而勉强答应的情境。',
      step2Badge: '第 2 步 • 选择边界语气', step2Title: '这次拒绝需要多坚定？', step2Sub: '初次请求选温和型，反复消耗选坚定型，遇到死缠烂打选平静复读型。',
      detailLabel: '选填私密备注（仅保留在本浏览器）：', placeholder: '例：周六临时加班 / 周末顺手帮忙',
      buildBtn: '生成无内疚拒绝话术', resetBtn: '重置',
      resultBadge: '第 3 步 • 你的即用型边界话术', scriptTitle: '可直接发送的边界话术', reframeTitle: '反内疚心态锚点',
      storyBtn: '保存 1080×1920 故事卡 (PNG)', copyBtn: '复制话术', shareBtn: '分享工具',
      copied: '边界话术已复制！', cardSaved: '1080×1920 故事卡已下载！',
      prefix: '关于：',
      scenarios: {
        overtime: ['💼 临时加班 / 下班后工作消息', '超出工作时间或现有负荷的临时安排。'],
        family: ['🏠 家庭内疚感与人情绑架', '让你精疲力竭却不好推辞的聚会或期待。'],
        friend_favor: ['🤝 单方面反复求助', '再次被要求替别人临时救场或兜底。'],
        last_minute: ['⏱️ 临时突袭邀约', '好不容易留出休息时间却突然被约出门。'],
        advice: ['🗣️ 未经请求的说教与指点', '别人对你的生活、职业或身材指手画脚。'],
        venting: ['🌧️ 无预告的情绪垃圾倾倒', '对方未确认你的精力状态便持续高强度倒苦水。']
      },
      tones: {
        warm: ['🌿 温和协作型', '礼貌体贴、边界清晰，不过度辩解。'],
        firm: ['🛡️ 坚定直接型', '干脆尊重，不留被道德绑架的缝隙。'],
        broken_record: ['🔁 平静复读型', '面对越界追问时的简短稳定重复句式。']
      },
      anchors: {
        warm: '对超出负荷的请求说“不”，才能守住每一次“好”的质量。',
        firm: '让对方短暂失望，远比自己憋出数周怨恨更健康。',
        broken_record: '你的边界不需要别人批准才生效——保持平静重复一次即可。'
      },
      scripts: {
        overtime: {
          warm: '“谢谢你的信任。我今天排期已满，下班后无法承接这项任务——我可以在[某天]处理，或帮你重新排序优先级。”',
          firm: '“我下班后不处理工作，今晚无法接手。明天工作时间我们再一起看优先级。”',
          broken_record: '“我理解这件事挺紧急，但我的答复不变，今晚确实无法承接。我会在[时间]上线处理。”'
        },
        family: {
          warm: '“很感谢邀请也很惦记大家。我这个周末需要安静充电，这次就先不参加了，下周我们再聚。”',
          firm: '“这次安排对我来说不合适，我就不出席了，谢谢理解。”',
          broken_record: '“我知道你会有点失望，但我这次确实无法参加。”'
        },
        friend_favor: {
          warm: '“真希望能帮上忙，但我最近精力实在见底了，祝你顺利搞定！”',
          firm: '“这件事我现在接不了，你可能得另做安排了。”',
          broken_record: '“我很在意你，但这次我确实腾不出空来兜底。”'
        },
        last_minute: {
          warm: '“听起来很不错！不过今晚我早就答应自己好好休息了，这次先跳过，下周提前约吧。”',
          firm: '“今天临时约不了，下次提前说一声我们再约。”',
          broken_record: '“谢谢再次邀请，不过我今晚还是决定在家休息。”'
        },
        advice: {
          warm: '“谢谢你的关心——我现在只是想倾诉一下，暂时还不需要解决方案。”',
          firm: '“这件事我心里已经有打算了，暂时不需要建议。”',
          broken_record: '“谢谢分享你的看法，不过我还是会按自己的方式处理。”'
        },
        venting: {
          warm: '“我很关心你现在的处境，但我现在只有 10 分钟精力——要不先说重点，或者明天我状态更好时认真听你说？”',
          firm: '“我现在没有足够的情绪余量承接这么重的倾诉，我们先暂停，改天再聊。”',
          broken_record: '“我能听出你压力很大，但我今天确实需要先暂停这个话题。”'
        }
      },
      bridgeStressTitle: '压力沟通话术生成器', bridgeStressDesc: '起草清晰的工作量与排期协商表达。',
      bridgeRsdTitle: '拒绝敏感度 (RSD) 自查', bridgeRsdDesc: '用 90 秒舒缓害怕让别人失望的紧绷感。',
      bridgeAttachTitle: '亲密关系安全话术', bridgeAttachDesc: '在亲密与自主之间找到从容平衡。',
      stickyTitle: '守住时间并降低日常压力', stickySub: '结合 7 天压力重置计划一起使用', stickyBtn: '压力话术 →',
      privacy: '隐私政策', terms: '使用条款'
    },
    ja: {
      title: '罪悪感なく断る境界線スクリプト作成 | DopaBrain',
      metaDesc: '無料12言語対応。職場・家族・友人の6つの圧力シーン×3つのトーンで、関係を壊さず穏やかに断るフレーズを作成します。',
      skip: '境界線ビルダーへ', back: '← ツール一覧', langLabel: '言語:',
      kicker: 'アサーティブ境界線ワークスペース', heroTitle: '罪悪感なく断る境界線スクリプト作成',
      heroLead: '長い言い訳や罪悪感なしで穏やかに「ノー」を伝えましょう。場面とトーンを選ぶだけでそのまま送れる文章を生成します。',
      chip1: '6つの圧力シーン', chip2: '3段階のトーン', chip3: '100%ローカル完結',
      step1Badge: 'STEP 1 • 消耗している場面を選ぶ', step1Title: 'どんな頼みごとが負担になっていますか？', step1Sub: 'つい空気を読んで引き受けてしまう状況を選んでください。',
      step2Badge: 'STEP 2 • 伝え方のトーンを選ぶ', step2Title: 'どれくらいはっきり伝えますか？', step2Sub: '初回は温かく、繰り返しなら毅然と、押しが強い相手には静かな反復法を使います。',
      detailLabel: '任意のローカルメモ（ブラウザ内のみ）：', placeholder: '例：土曜日の急な残業 / 週末の頼みごと',
      buildBtn: '境界線スクリプトを作成', resetBtn: 'リセット',
      resultBadge: 'STEP 3 • そのまま送れる境界線フレーズ', scriptTitle: 'そのまま使える境界線スクリプト', reframeTitle: '罪悪感を手放す視点アンカー',
      storyBtn: '1080×1920カードを保存 (PNG)', copyBtn: 'フレーズをコピー', shareBtn: 'ツールを共有',
      copied: 'スクリプトをコピーしました！', cardSaved: '1080×1920カードを保存しました！',
      prefix: '件名：',
      scenarios: {
        overtime: ['💼 残業・時間外の急な依頼', '業務時間外やキャパ超過の追加タスク。'],
        family: ['🏠 家族の期待や義理のプレッシャー', '気が進まず疲弊する集まりや要求。'],
        friend_favor: ['🤝 一方的な頼みごと', '相手の段取り不足を何度も尻拭いする状況。'],
        last_minute: ['⏱️ 直前の急な誘い', '休養を確保していた日に届く突然の誘い。'],
        advice: ['🗣️ 頼んでいない助言・批評', '生き方や仕事に口を出される場面。'],
        venting: ['🌧️ 予告なしの重い愚痴', 'こちらの余裕を確認せず延々とぶつけられる愚痴。']
      },
      tones: {
        warm: ['🌿 温かく協力的', '感謝を添えつつ言い訳せず線引き。'],
        firm: ['🛡️ 毅然とストレート', '丁寧かつ簡潔に、付け入る隙を作らない。'],
        broken_record: ['🔁 静かな反復（ブロークンレコード）', '押し切ろうとする相手に同じ結論を穏やかに繰り返す。']
      },
      anchors: {
        warm: '無理な依頼にノーと言うことが、あなたのイエスの誠実さを守ります。',
        firm: '相手を一瞬がっかりさせる方が、何週間も恨みを溜めるよりずっと健全です。',
        broken_record: '境界線に相手の許可は不要です。落ち着いて一度だけ同じ答えを繰り返しましょう。'
      },
      scripts: {
        overtime: {
          warm: '「頼っていただきありがとうございます。今日は手一杯で時間外対応が難しいため、[曜日]に確認するか優先順位を調整しましょう。」',
          firm: '「業務時間外はオフラインのため今夜は対応できません。明日、就業時間内に優先順位を確認しましょう。」',
          broken_record: '「お急ぎなのは理解していますが、今夜は対応できません。[時刻]から対応可能です。」'
        },
        family: {
          warm: '「誘ってくれてありがとう。今週末はゆっくり充電が必要なので今回は見送るね。また来週ゆっくり話そう。」',
          firm: '「今回は都合が合わないため参加できません。理解してもらえると助かります。」',
          broken_record: '「残念に思う気持ちはわかるけれど、今回はやはり参加できません。」'
        },
        friend_favor: {
          warm: '「力になりたい気持ちはあるけれど今は余裕がなくてごめんね。うまくいくよう応援してるよ！」',
          firm: '「今の状況では引き受けられないので、別の方法を検討してもらえますか。」',
          broken_record: '「大切な友人だからこそ正直に伝えるね。今回は対応できないんだ。」'
        },
        last_minute: {
          warm: '「楽しそう！ただ今夜は休むと決めていたので今回はパスするね。来週事前に予定を合わせよう。」',
          firm: '「当日の急な予定は難しいです。また事前に声をかけてもらえると嬉しいです。」',
          broken_record: '「もう一度誘ってくれてありがとう。でも今夜は家でゆっくりします。」'
        },
        advice: {
          warm: '「気にかけてくれてありがとう。今は解決策より、ただ話を聞いてもらえると嬉しいな。」',
          firm: '「自分なりに方針を決めているので、今はアドバイスは大丈夫です。」',
          broken_record: '「意見ありがとう。ただ今回は自分のやり方で進めるね。」'
        },
        venting: {
          warm: '「大変だったね。ただ今ちょうど10分しか余裕がなくて、要点だけ聞くか明日ゆっくり聞くかどっちがいい？」',
          firm: '「今は重い相談を受け止める心の余裕がありません。また別の日に話しましょう。」',
          broken_record: '「とてもつらいのは伝わってくるよ。でも今日はここで一度区切らせてね。」'
        }
      },
      bridgeStressTitle: 'ストレス交渉スクリプト', bridgeStressDesc: '業務量や締切を冷静に相談する文面を作成。',
      bridgeRsdTitle: '拒絶過敏性（RSD）チェック', bridgeRsdDesc: '期待を裏切る不安を90秒で和らげます。',
      bridgeAttachTitle: '愛着セーフスクリプト', bridgeAttachDesc: '親密さと自律のバランスを守る伝え方。',
      stickyTitle: '時間と心の余白を守る', stickySub: '7日間ストレスリセット計画と併用', stickyBtn: 'ストレス診断 →',
      privacy: 'プライバシーポリシー', terms: '利用規約'
    },
    de: {
      title: 'Grenzen-setzen-Skript-Generator | DopaBrain',
      metaDesc: 'Kostenloser Generator für gesunde Abgrenzungs-Skripte bei Job, Familie und Freunden – 6 Drucksituationen × 3 ruhige Töne lokal im Browser.',
      skip: 'Zum Skript-Generator', back: '← Tool-Katalog', langLabel: 'Sprache:',
      kicker: 'KLARE ABGRENZUNGS-WERKSTATT', heroTitle: 'Grenzen-setzen-Skript-Generator',
      heroLead: 'Sage klar Nein – ohne Schuldgefühle, lange Ausreden oder verbrannte Brücken. Wähle Drucksituation und Tonfall für ein sofort versandfertiges Skript lokal.',
      chip1: '6 Drucksituationen', chip2: '3 klare Töne', chip3: '100 % lokal & privat',
      step1Badge: 'SCHRITT 1 • DRUCKSITUATION WÄHLEN', step1Title: 'Wo wird deine Energie gerade überdehnt?', step1Sub: 'Wähle die Situation, in der People-Pleasing dich meist Ja sagen lässt.',
      step2Badge: 'SCHRITT 2 • DEINEN TONFALL WÄHLEN', step2Title: 'Wie klar muss diese Grenze sein?', step2Sub: 'Warm bei ersten Bitten, bestimmt bei Wiederholung, Schallplatte bei beharrlichem Drängen.',
      detailLabel: 'Optionaler privater Kontext (bleibt streng lokal):', placeholder: 'Beispiel: Samstags-Überstunden / Wochenend-Gefallen',
      buildBtn: 'Skript ohne Schuldgefühle erstellen', resetBtn: 'Zurücksetzen',
      resultBadge: 'SCHRITT 3 • DEINE VERSANDFERTIGE GRENZE', scriptTitle: 'Sofort nutzbares Abgrenzungs-Skript', reframeTitle: 'Anti-Schuld-Anker',
      storyBtn: '1080×1920 Karte speichern (PNG)', copyBtn: 'Skript kopieren', shareBtn: 'Tool teilen',
      copied: 'Skript kopiert!', cardSaved: '1080×1920 Story-Karte heruntergeladen!',
      prefix: 'Betr.: ',
      scenarios: {
        overtime: ['💼 Überstunden / Feierabend-Anfrage', 'Ungeplante Aufgaben außerhalb deiner Kapazität oder Arbeitszeit.'],
        family: ['🏠 Familiäre Pflicht oder Schuldgefühle', 'Druck, Treffen oder Erwartungen zu erfüllen, die dich auslaugen.'],
        friend_favor: ['🤝 Einseitiger Gefallen', 'Wieder einmal die Planungs-Lücke einer anderen Person ausbügeln.'],
        last_minute: ['⏱️ Spontane Last-Minute-Pläne', 'Plötzliche Einladungen in deiner geschützten Erholungszeit.'],
        advice: ['🗣️ Ungebetene Ratschläge / Kritik', 'Andere erklären dir ungefragt, wie du dein Leben führen sollst.'],
        venting: ['🌧️ Ungefiltertes Abladen', 'Jemand lädt massiven Frust ab, ohne deine Kapazität zu prüfen.']
      },
      tones: {
        warm: ['🌿 Warm & kooperativ', 'Höflich, wertschätzend, klares Limit ohne Über-Erklären.'],
        firm: ['🛡️ Bestimmt & direkt', 'Knappes, respektvolles Nein ohne Spielraum für Druck.'],
        broken_record: ['🔁 Ruhige Schallplatte', 'Kurzer wiederholbarer Satz bei hartnäckigem Nachbohren.']
      },
      anchors: {
        warm: 'Ein Nein zu Überlastung schützt die Qualität deiner echten Jas.',
        firm: 'Jemanden kurz zu enttäuschen ist gesünder, als wochenlang Groll zu tragen.',
        broken_record: 'Deine Grenze braucht keine Erlaubnis – bleib ruhig und wiederhole sie einmal.'
      },
      scripts: {
        overtime: {
          warm: '„Danke für dein Vertrauen. Mein Tag ist voll, daher schaffe ich das nach Feierabend nicht – ich kann es mir am [Tag] ansehen oder wir priorisieren neu.“',
          firm: '„Nach Feierabend bin ich offline und kann das heute nicht übernehmen. Lass uns morgen in der Arbeitszeit priorisieren.“',
          broken_record: '„Ich verstehe, dass es dringend wirkt, und es bleibt dabei, dass ich es heute Abend nicht übernehme. Ab [Uhrzeit] bin ich wieder da.“'
        },
        family: {
          warm: '„Danke für die Einladung! Ich brauche dieses Wochenende dringend ruhige Erholung und setze diesmal aus – lass uns nächste Woche in Ruhe sprechen.“',
          firm: '„Das passt für mich diesmal nicht, daher bin ich nicht dabei. Danke für euer Verständnis.“',
          broken_record: '„Ich höre, dass du enttäuscht bist, und ich kann diesmal trotzdem nicht kommen.“'
        },
        friend_favor: {
          warm: '„Ich würde gern helfen, habe aber gerade keine Kapazität frei. Ich drücke die Daumen, dass es gut klappt!“',
          firm: '„Das kann ich gerade nicht übernehmen, du müsstest bitte eine andere Lösung organisieren.“',
          broken_record: '„Du bist mir wichtig, und ich bin trotzdem diesmal nicht verfügbar.“'
        },
        last_minute: {
          warm: '„Klingt toll! Heute Abend habe ich mir fest Ruhe versprochen, daher passe ich – lass uns nächste Woche vorab planen.“',
          firm: '„Spontane Pläne klappen bei mir heute nicht. Gern ein anderes Mal mit etwas Vorlauf.“',
          broken_record: '„Danke fürs Nachfragen, ich bleibe heute Abend trotzdem zu Hause.“'
        },
        advice: {
          warm: '„Danke, dass du dir Gedanken machst – gerade brauche ich eher ein offenes Ohr als Lösungsvorschläge.“',
          firm: '„Ich habe meinen Ansatz klar im Griff und suche dazu gerade keinen Rat.“',
          broken_record: '„Danke für deine Sicht, ich löse das trotzdem auf meine eigene Weise.“'
        },
        venting: {
          warm: '„Mir ist wichtig, was dich belastet. Ich habe gerade nur 10 Minuten Kopf frei – Kurzfassung jetzt oder morgen in Ruhe?“',
          firm: '„Ich habe gerade nicht die emotionale Bandbreite für intensives Dampfablassen. Lass uns das auf einen anderen Tag legen.“',
          broken_record: '„Ich höre, wie stressig das ist, und ich muss das Gespräch für heute trotzdem pausieren.“'
        }
      },
      bridgeStressTitle: 'Stress-Anfrage-Skripte', bridgeStressDesc: 'Strukturierte Skripte für Workload- und Termin-Gespräche.',
      bridgeRsdTitle: 'RSD-Sensibilitäts-Audit', bridgeRsdDesc: 'Beruhige Angst vor Enttäuschung mit 90s-Cooldown.',
      bridgeAttachTitle: 'Bindungs-Skripte', bridgeAttachDesc: 'Nähe und Autonomie in Beziehungen balancieren.',
      stickyTitle: 'Zeit schützen & Stress senken', stickySub: 'Kombiniere Grenzen mit dem 7-Tage-Stress-Reset', stickyBtn: 'Stress-Skripte →',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen'
    },
    fr: {
      title: 'Générateur de Scripts de Limites Saines | DopaBrain',
      metaDesc: 'Générateur gratuit de scripts pour dire non sans culpabilité (travail, famille, amis) — 6 scénarios × 3 tons calmes en local.',
      skip: 'Aller au générateur', back: '← Catalogue d’outils', langLabel: 'Langue :',
      kicker: 'ATELIER DE LIMITES ASSERTIVES', heroTitle: 'Générateur de Scripts de Limites Saines',
      heroLead: 'Dites non clairement sans culpabilité, longues excuses ni conflit inutile. Choisissez votre scénario et votre ton pour créer un message prêt à envoyer en local.',
      chip1: '6 scénarios de pression', chip2: '3 tons assertifs', chip3: '100 % local & privé',
      step1Badge: 'ÉTAPE 1 • CHOISIR LE SCÉNARIO DE PRESSION', step1Title: 'Où votre énergie est-elle trop sollicitée ?', step1Sub: 'Sélectionnez la situation où la peur de déplaire vous fait dire oui.',
      step2Badge: 'ÉTAPE 2 • CHOISIR VOTRE TON ASSERTIF', step2Title: 'Quel niveau de fermeté faut-il ?', step2Sub: 'Chaleureux au début, ferme en cas de répétition, disque rayé face à l’insistance.',
      detailLabel: 'Contexte privé facultatif (reste 100 % local) :', placeholder: 'Ex. : Heures sup samedi / service de dernière minute',
      buildBtn: 'Créer un script sans culpabilité', resetBtn: 'Réinitialiser',
      resultBadge: 'ÉTAPE 3 • VOTRE LIMITE PRÊTE À ENVOYER', scriptTitle: 'Script de limite prêt à copier', reframeTitle: 'Ancrage anti-culpabilité',
      storyBtn: 'Enregistrer la carte 1080×1920 (PNG)', copyBtn: 'Copier le script', shareBtn: 'Partager l’outil',
      copied: 'Script copié !', cardSaved: 'Carte 1080×1920 téléchargée !',
      prefix: 'Objet : ',
      scenarios: {
        overtime: ['💼 Travail en plus / hors horaires', 'Tâches imprévues hors de votre capacité ou de vos horaires.'],
        family: ['🏠 Obligation ou culpabilité familiale', 'Pression d’assister à des événements ou attentes épuisantes.'],
        friend_favor: ['🤝 Service à sens unique', 'Être encore sollicité pour rattraper le manque d’organisation d’autrui.'],
        last_minute: ['⏱️ Plans de dernière minute', 'Invitations soudaines alors que vous aviez protégé votre repos.'],
        advice: ['🗣️ Conseils non sollicités / critiques', 'Autres personnes dictant comment gérer votre vie ou carrière.'],
        venting: ['🌧️ Déversement émotionnel sans filtre', 'Quelqu’un qui vide son sac sans vérifier votre disponibilité mentale.']
      },
      tones: {
        warm: ['🌿 Chaleureux & collaboratif', 'Poli, bienveillant, limite claire sans sur-justifier.'],
        firm: ['🛡️ Ferme & direct', 'Non net et respectueux sans prise pour la culpabilisation.'],
        broken_record: ['🔁 Disque rayé calme', 'Phrase courte à répéter calmement si l’autre insiste.']
      },
      anchors: {
        warm: 'Dire non à une demande de trop protège la qualité de vos vrais oui.',
        firm: 'Décevoir un instant vaut mieux que nourrir du ressentiment pendant des semaines.',
        broken_record: 'Votre limite n’a pas besoin de validation : restez calme et répétez une fois.'
      },
      scripts: {
        overtime: {
          warm: '« Merci pour ta confiance. Ma journée est complète, je ne peux pas prendre cela après les horaires : je peux regarder [jour] ou reprioriser ensemble. »',
          firm: '« Je suis hors ligne après le travail et je ne pourrai pas traiter cela ce soir. Revoyons les priorités demain aux heures ouvrées. »',
          broken_record: '« Je comprends que cela semble urgent, et ma réponse reste non pour ce soir. Je serai disponible à [heure]. »'
        },
        family: {
          warm: '« Merci pour l’invitation ! J’ai vraiment besoin d’un week-end calme pour recharger, je passe mon tour cette fois — on se voit la semaine prochaine. »',
          firm: '« Cela ne me convient pas cette fois, je ne serai donc pas présent(e). Merci de votre compréhension. »',
          broken_record: '« J’entends ta déception, et je ne pourrai quand même pas venir cette fois. »'
        },
        friend_favor: {
          warm: '« J’aimerais pouvoir aider, mais je n’ai pas la bande passante en ce moment. Bon courage pour organiser ça ! »',
          firm: '« Je ne peux pas prendre cela en charge maintenant, il faudra prévoir une autre solution. »',
          broken_record: '« Tu comptes pour moi, et je ne suis malgré tout pas disponible pour couvrir ça. »'
        },
        last_minute: {
          warm: '« Chouette idée ! Je me suis promis une soirée repos aujourd’hui donc je décline, planifions la semaine prochaine. »',
          firm: '« Je ne peux pas faire de dernière minute aujourd’hui. Volontiers une prochaine fois avec un peu d’avance. »',
          broken_record: '« Merci de redemander, je reste tout de même tranquille chez moi ce soir. »'
        },
        advice: {
          warm: '« Merci de ton attention — là j’ai surtout besoin d’être écouté(e) plutôt que de chercher des solutions. »',
          firm: '« J’ai déjà ma façon de gérer ce sujet, je ne cherche pas de conseils pour le moment. »',
          broken_record: '« Merci pour ton avis, je vais malgré tout gérer cela à ma manière. »'
        },
        venting: {
          warm: '« Ce que tu vis compte pour moi. J’ai seulement 10 minutes disponibles là : résumé rapide maintenant ou vrai échange demain ? »',
          firm: '« Je n’ai pas l’énergie émotionnelle pour absorber une grosse décharge ce soir. Faisons une pause et reparlons-en un autre jour. »',
          broken_record: '« J’entends à quel point c’est lourd, et j’ai quand même besoin de mettre cette discussion en pause aujourd’hui. »'
        }
      },
      bridgeStressTitle: 'Scripts Charge & Stress', bridgeStressDesc: 'Structurez vos demandes de délai et de charge au travail.',
      bridgeRsdTitle: 'Audit Sensibilité au Rejet', bridgeRsdDesc: 'Calmez la peur de décevoir en 90 secondes.',
      bridgeAttachTitle: 'Scripts d’Attachement', bridgeAttachDesc: 'Équilibrez proximité et autonomie dans vos relations.',
      stickyTitle: 'Protégez votre temps & calme', stickySub: 'Associez vos limites au plan Reset Stress 7 jours', stickyBtn: 'Scripts Stress →',
      privacy: 'Confidentialité', terms: 'Conditions'
    },
    es: {
      title: 'Generador de Guiones de Límites Sanos | DopaBrain',
      metaDesc: 'Generador gratuito en 12 idiomas para poner límites en trabajo, familia y amigos sin culpa ni excusas largas.',
      skip: 'Ir al generador de guiones', back: '← Catálogo de herramientas', langLabel: 'Idioma:',
      kicker: 'TALLER DE LÍMITES ASERTIVOS', heroTitle: 'Generador de Guiones de Límites Sanos',
      heroLead: 'Di no con claridad, sin culpa ni excusas interminables. Elige la situación de presión y tu tono para obtener un mensaje listo para enviar en tu navegador.',
      chip1: '6 situaciones de presión', chip2: '3 tonos asertivos', chip3: '100% privado (local)',
      step1Badge: 'PASO 1 • ELIGE LA SITUACIÓN DE PRESIÓN', step1Title: '¿Dónde se está agotando tu energía?', step1Sub: 'Elige la situación donde complacer te suele llevar a decir que sí.',
      step2Badge: 'PASO 2 • ELIGE TU TONO ASERTIVO', step2Title: '¿Qué tan firme debe ser este límite?', step2Sub: 'Cálido para primeras peticiones, firme si se repite o disco rayado si insisten.',
      detailLabel: 'Contexto privado opcional (se queda en este navegador):', placeholder: 'Ejemplo: horas extra el sábado / favor de fin de semana',
      buildBtn: 'Generar Guion Sin Culpa', resetBtn: 'Reiniciar',
      resultBadge: 'PASO 3 • TU LÍMITE LISTO PARA ENVIAR', scriptTitle: 'Guion de Límite Listo para Enviar', reframeTitle: 'Ancla Mental Anti-Culpa',
      storyBtn: 'Guardar Tarjeta 1080×1920 (PNG)', copyBtn: 'Copiar Guion', shareBtn: 'Compartir Herramienta',
      copied: '¡Guion de límite copiado!', cardSaved: '¡Tarjeta 1080×1920 descargada!',
      prefix: 'Asunto: ',
      scenarios: {
        overtime: ['💼 Trabajo extra / fuera de horario', 'Tareas imprevistas fuera de tu capacidad o jornada.'],
        family: ['🏠 Obligación o culpa familiar', 'Presión para asistir a planes o cumplir expectativas que te agotan.'],
        friend_favor: ['🤝 Favor unilateral', 'Te piden rescatar o cubrir de nuevo la falta de previsión de otro.'],
        last_minute: ['⏱️ Planes de último minuto', 'Invitaciones repentinas cuando ya habías protegido tu descanso.'],
        advice: ['🗣️ Consejos o críticas no pedidas', 'Personas diciéndote cómo llevar tu vida, trabajo o cuerpo.'],
        venting: ['🌧️ Descarga emocional sin filtro', 'Alguien se desahoga sin parar sin comprobar si tienes energía.']
      },
      tones: {
        warm: ['🌿 Cálido y colaborativo', 'Límite amable y claro sin dar explicaciones de más.'],
        firm: ['🛡️ Firme y directo', 'Un no breve y respetuoso sin espacio para chantajes.'],
        broken_record: ['🔁 Disco rayado en calma', 'Frase corta y repetible cuando insisten tras tu primer no.']
      },
      anchors: {
        warm: 'Decir no a una petición excesiva es lo que protege el valor de tu sí.',
        firm: 'Decepcionar un instante es más sano que acumular resentimiento semanas.',
        broken_record: 'Tu límite no necesita permiso ajeno para ser válido: respira y repite con calma.'
      },
      scripts: {
        overtime: {
          warm: '“Gracias por contar conmigo. Hoy voy al límite y no puedo asumirlo fuera de horario; lo vemos el [día] o ajustamos prioridades.”',
          firm: '“Estoy desconectado fuera de horario y no puedo tomar esto esta noche. Mañana revisamos prioridades en jornada laboral.”',
          broken_record: '“Entiendo que parezca urgente, pero sigo sin poder asumirlo esta noche. Estaré disponible a las [hora].”'
        },
        family: {
          warm: '“Os quiero y agradezco la invitación. Necesito un fin de semana tranquilo para recargar, así que esta vez me quedo en casa y nos vemos la próxima.”',
          firm: '“Esta vez no me viene bien, así que no podré asistir. Gracias por entenderlo.”',
          broken_record: '“Entiendo que te dé pena, y aun así no podré ir en esta ocasión.”'
        },
        friend_favor: {
          warm: '“Ojalá pudiera ayudar, pero ahora mismo no tengo energía disponible. ¡Espero que salga todo bien!”',
          firm: '“No puedo encargarme de eso ahora, así que tendrás que buscar otra alternativa.”',
          broken_record: '“Te aprecio mucho, pero sigo sin disponibilidad para cubrir esto.”'
        },
        last_minute: {
          warm: '“¡Suena genial! Hoy ya me prometí descansar, así que paso; organicemos algo con tiempo la próxima semana.”',
          firm: '“Hoy no puedo sumarme a planes improvisados. Avísame con algo más de margen la próxima.”',
          broken_record: '“Gracias por insistir, pero esta noche sigo quedándome en casa.”'
        },
        advice: {
          warm: '“Agradezco que te preocupes; ahora solo necesito desahogarme, no buscar soluciones.”',
          firm: '“Ya tengo claro cómo voy a manejar este tema, así que no busco consejos ahora mismo.”',
          broken_record: '“Gracias por tu punto de vista, pero voy a gestionarlo a mi manera.”'
        },
        venting: {
          warm: '“Me importa lo que estás pasando. Ahora solo tengo 10 minutos de espacio mental: ¿vamos al titular o hablamos mañana con calma?”',
          firm: '“Ahora no tengo capacidad emocional para sostener una descarga tan pesada. Hagamos pausa y retomamos otro día.”',
          broken_record: '“Escucho lo duro que es, y aun así necesito pausar esta conversación hoy.”'
        }
      },
      bridgeStressTitle: 'Guiones de Estrés y Carga', bridgeStressDesc: 'Negocia plazos y carga laboral con calma.',
      bridgeRsdTitle: 'Auditoría de Sensibilidad al Rechazo', bridgeRsdDesc: 'Calma en 90 s el miedo a defraudar.',
      bridgeAttachTitle: 'Guiones de Apego Seguro', bridgeAttachDesc: 'Equilibra cercanía y autonomía en pareja.',
      stickyTitle: 'Protege tu tiempo y calma', stickySub: 'Combínalo con el Plan Reset Estrés 7 días', stickyBtn: 'Test de Estrés →',
      privacy: 'Política de Privacidad', terms: 'Términos'
    },
    pt: {
      title: 'Gerador de Scripts de Limites Saudáveis | DopaBrain',
      metaDesc: 'Gerador gratuito em 12 idiomas para dizer não sem culpa no trabalho, família e amizades com scripts locais no navegador.',
      skip: 'Ir para o gerador de scripts', back: '← Catálogo de Ferramentas', langLabel: 'Idioma:',
      kicker: 'OFICINA DE LIMITES ASSERTIVOS', heroTitle: 'Gerador de Scripts de Limites Saudáveis',
      heroLead: 'Diga não com clareza, sem culpa, desculpas longas ou conflitos desnecessários. Escolha o cenário de pressão e o tom para gerar seu script localmente.',
      chip1: '6 cenários de pressão', chip2: '3 tons assertivos', chip3: '100% privado (local)',
      step1Badge: 'PASSO 1 • ESCOLHA O CENÁRIO DE PRESSÃO', step1Title: 'Onde sua energia está sendo drenada?', step1Sub: 'Selecione a situação em que agradar os outros costuma fazer você dizer sim.',
      step2Badge: 'PASSO 2 • ESCOLHA SEU TOM ASSERTIVO', step2Title: 'Qual o nível de firmeza necessário?', step2Sub: 'Acolhedor para primeiros pedidos, firme para reincidências ou disco riscado para insistência.',
      detailLabel: 'Contexto privado opcional (fica apenas neste navegador):', placeholder: 'Exemplo: hora extra no sábado / favor no fim de semana',
      buildBtn: 'Gerar Script Sem Culpa', resetBtn: 'Reiniciar',
      resultBadge: 'PASSO 3 • SEU LIMITE PRONTO PARA ENVIAR', scriptTitle: 'Script de Limite Pronto para Enviar', reframeTitle: 'Âncora Mental Anti-Culpa',
      storyBtn: 'Salvar Card 1080×1920 (PNG)', copyBtn: 'Copiar Script', shareBtn: 'Compartilhar',
      copied: 'Script de limite copiado!', cardSaved: 'Card 1080×1920 baixado!',
      prefix: 'Assunto: ',
      scenarios: {
        overtime: ['💼 Hora extra / pedido fora do expediente', 'Demandas fora do horário ou além da sua capacidade.'],
        family: ['🏠 Culpa ou obrigação familiar', 'Pressão para ir a eventos ou cumprir expectativas exaustivas.'],
        friend_favor: ['🤝 Favor unilateral', 'Pedido repetido para cobrir a falta de planejamento de alguém.'],
        last_minute: ['⏱️ Convites de última hora', 'Planos repentinos quando você já protegeu seu descanso.'],
        advice: ['🗣️ Conselhos ou críticas não solicitadas', 'Pessoas dizendo como conduzir sua vida, carreira ou corpo.'],
        venting: ['🌧️ Desabafo sem filtro', 'Alguém despejando tensão sem checar se você tem espaço emocional.']
      },
      tones: {
        warm: ['🌿 Acolhedor e colaborativo', 'Limite educado e claro sem se justificar demais.'],
        firm: ['🛡️ Firme e direto', 'Não respeitoso e objetivo, sem brecha para culpa.'],
        broken_record: ['🔁 Disco riscado calmo', 'Frase curta e repetível para quem insiste após o primeiro não.']
      },
      anchors: {
        warm: 'Dizer não a um excesso é o que preserva a sinceridade do seu sim.',
        firm: 'Frustrar alguém por um minuto é mais saudável do que guardar ressentimento por semanas.',
        broken_record: 'Seu limite não precisa da aprovação do outro para valer: mantenha a calma e repita uma vez.'
      },
      scripts: {
        overtime: {
          warm: '“Obrigado por confiar em mim. Hoje estou no limite e não consigo assumir fora do horário; podemos olhar na [dia] ou repriorizar.”',
          firm: '“Estou offline após o expediente e não consigo pegar isso hoje à noite. Amanhã revisamos as prioridades em horário comercial.”',
          broken_record: '“Entendo a urgência, mas minha resposta segue sendo que não consigo assumir hoje à noite. Fico disponível às [horário].”'
        },
        family: {
          warm: '“Amo vocês e agradeço o convite. Preciso de um fim de semana calmo para recarregar, então desta vez fico de fora e conversamos na próxima semana.”',
          firm: '“Desta vez não funciona para mim, então não vou conseguir comparecer. Obrigado por entender.”',
          broken_record: '“Entendo a chateação, e mesmo assim não poderei ir desta vez.”'
        },
        friend_favor: {
          warm: '“Queria muito ajudar, mas agora estou sem margem de energia. Torço para dar tudo certo!”',
          firm: '“Não consigo assumir isso agora, então você vai precisar de outro plano.”',
          broken_record: '“Me importo com você, mas continuo indisponível para cobrir esse favor.”'
        },
        last_minute: {
          warm: '“Parece ótimo! Já me comprometi a descansar hoje à noite, então vou passar desta vez — combinamos com calma semana que vem.”',
          firm: '“Hoje não consigo planos de última hora. Na próxima, me avise com mais antecedência.”',
          broken_record: '“Valeu por insistir, mas continuo em casa hoje à noite.”'
        },
        advice: {
          warm: '“Agradeço sua preocupação — neste momento eu só queria desabafar, sem buscar soluções.”',
          firm: '“Já defini como vou lidar com isso, então não estou buscando conselhos agora.”',
          broken_record: '“Obrigado pela opinião, mas ainda vou conduzir isso do meu jeito.”'
        },
        venting: {
          warm: '“Me importo com o que você está passando. Agora só tenho 10 minutos de fôlego mental: quer resumir ou conversar amanhã com calma?”',
          firm: '“Não tenho espaço emocional para acolher um desabafo pesado agora. Vamos pausar e falar outro dia.”',
          broken_record: '“Percebo o quanto está difícil, e mesmo assim preciso pausar essa conversa hoje.”'
        }
      },
      bridgeStressTitle: 'Scripts de Estresse e Carga', bridgeStressDesc: 'Negocie prazos e carga no trabalho com clareza.',
      bridgeRsdTitle: 'Auditoria de Sensibilidade à Rejeição', bridgeRsdDesc: 'Acalme em 90 s o medo de decepcionar.',
      bridgeAttachTitle: 'Scripts de Apego Seguro', bridgeAttachDesc: 'Equilibre conexão e autonomia nos vínculos.',
      stickyTitle: 'Proteja seu tempo e calma', stickySub: 'Combine com o Plano Reset Estresse 7 dias', stickyBtn: 'Check de Estresse →',
      privacy: 'Política de Privacidade', terms: 'Termos'
    }
  };

  ['zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'].forEach(function (loc) { if (!T[loc]) T[loc] = Object.assign({}, T.en); });
  T.ru.heroTitle = 'Генератор скриптов здоровых границ'; T.ru.buildBtn = 'Создать скрипт отказа'; T.ru.back = '← Каталог инструментов';
  T.hi.heroTitle = 'स्वस्थ सीमा और बिना अपराधबोध ‘न’ कहने की स्क्रिप्ट'; T.hi.buildBtn = 'स्क्रिप्ट बनाएं'; T.hi.back = '← टूल कैटलॉग';
  T.id.heroTitle = 'Pembuat Skrip Batasan Sehat Tanpa Rasa Bersalah'; T.id.buildBtn = 'Buat Skrip Batasan'; T.id.back = '← Katalog Alat';
  T.tr.heroTitle = 'Suçluluk Duymadan Hayır Deme & Sınır Metni'; T.tr.buildBtn = 'Sınır Metni Oluştur'; T.tr.back = '← Araç Kataloğu';

  var currentLang = 'en';
  var selectedScenario = 'overtime';
  var selectedTone = 'warm';
  var hasCompletedOnce = false;

  function detectLang() {
    try {
      var p = new URLSearchParams(window.location.search).get('lang');
      if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    } catch (e) {}
    // Russian, Hindi, Indonesian and Turkish are still mostly English here, so they open only when asked for.
    var ready = ['ko', 'en', 'zh', 'ja', 'es', 'pt', 'de', 'fr'];
    try {
      var saved = localStorage.getItem('app_language');
      if (ready.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return ready.indexOf(nav) !== -1 ? nav : 'en';
  }
  function dict(lang) { return T[lang] || T.en; }

  function sendSafeEvent(name) {
    if (typeof window.gtag !== 'function') return;
    try {
      window.gtag('event', name, {
        event_category: 'engagement',
        tool_slug: 'boundary-script-builder',
        content_locale: currentLang
      });
    } catch (e) {}
  }

  function showToast(msg) {
    var old = document.getElementById('wlToast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.id = 'wlToast'; el.className = 'wl-toast'; el.textContent = msg;
    document.body.appendChild(el);
    window.setTimeout(function () { if (el && el.parentNode) el.remove(); }, 2600);
  }

  function renderGrids() {
    var d = dict(currentLang);
    var sg = document.getElementById('scenarioGrid');
    var tg = document.getElementById('toneGrid');
    if (sg) {
      sg.innerHTML = '';
      SCENARIO_IDS.forEach(function (id) {
        var info = (d.scenarios && d.scenarios[id]) || T.en.scenarios[id];
        var isOn = selectedScenario === id;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'toggle-card' + (isOn ? ' is-selected' : '');
        btn.setAttribute('data-scenario', id);
        btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
        var t1 = document.createElement('span'); t1.className = 'toggle-card-title'; t1.textContent = info[0];
        var t2 = document.createElement('span'); t2.className = 'toggle-card-desc'; t2.textContent = info[1];
        btn.appendChild(t1); btn.appendChild(t2);
        btn.addEventListener('click', function () { selectedScenario = id; renderGrids(); saveState(false); });
        sg.appendChild(btn);
      });
    }
    if (tg) {
      tg.innerHTML = '';
      TONE_IDS.forEach(function (id) {
        var info = (d.tones && d.tones[id]) || T.en.tones[id];
        var isOn = selectedTone === id;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'toggle-card' + (isOn ? ' is-selected' : '');
        btn.setAttribute('data-tone', id);
        btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
        var t1 = document.createElement('span'); t1.className = 'toggle-card-title'; t1.textContent = info[0];
        var t2 = document.createElement('span'); t2.className = 'toggle-card-desc'; t2.textContent = info[1];
        btn.appendChild(t1); btn.appendChild(t2);
        btn.addEventListener('click', function () { selectedTone = id; renderGrids(); saveState(false); });
        tg.appendChild(btn);
      });
    }
  }

  function buildScript(isUserAction) {
    var d = dict(currentLang);
    var sInfo = (d.scenarios && d.scenarios[selectedScenario]) || T.en.scenarios[selectedScenario];
    var tInfo = (d.tones && d.tones[selectedTone]) || T.en.tones[selectedTone];
    var rawScript = ((d.scripts && d.scripts[selectedScenario] && d.scripts[selectedScenario][selectedTone]) || T.en.scripts[selectedScenario][selectedTone]);
    var anchor = (d.anchors && d.anchors[selectedTone]) || T.en.anchors[selectedTone];
    var ctx = (document.getElementById('detailInput')?.value || '').trim();

    document.getElementById('verdictTitle').textContent = tInfo[0];
    document.getElementById('verdictDesc').textContent = sInfo[0];
    // XSS-safe textContent only
    document.getElementById('scriptOutput').textContent = ctx ? ('[' + (d.prefix || 'Re: ') + ctx + '] ' + rawScript) : rawScript;
    document.getElementById('guiltAnchor').textContent = anchor;

    var card = document.getElementById('resultCard');
    card.hidden = false;
    if (isUserAction) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      if (!hasCompletedOnce) { hasCompletedOnce = true; sendSafeEvent('boundary_script_complete'); }
    }
    saveState(true);
  }

  function saveState(completed) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        scenario: selectedScenario,
        tone: selectedTone,
        detail: (document.getElementById('detailInput')?.value || '').slice(0, 120),
        completed: Boolean(completed || (document.getElementById('resultCard') && !document.getElementById('resultCard').hidden))
      }));
    } catch (e) {}
  }

  function restoreState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (p && SCENARIO_IDS.indexOf(p.scenario) !== -1) selectedScenario = p.scenario;
      if (p && TONE_IDS.indexOf(p.tone) !== -1) selectedTone = p.tone;
      if (p && typeof p.detail === 'string') document.getElementById('detailInput').value = p.detail;
      renderGrids();
      if (p && p.completed) buildScript(false);
    } catch (e) {}
  }

  function resetAll() {
    selectedScenario = 'overtime'; selectedTone = 'warm';
    document.getElementById('detailInput').value = '';
    document.getElementById('resultCard').hidden = true;
    try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    renderGrids();
    sendSafeEvent('boundary_script_reset');
  }

  function applyLanguage(lang) {
    currentLang = SUPPORTED.indexOf(lang) !== -1 ? lang : 'en';
    document.documentElement.lang = currentLang;
    var d = dict(currentLang);
    document.title = d.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', d.metaDesc);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k] && typeof d[k] === 'string') {
        if (el.tagName === 'META') el.setAttribute('content', d[k]);
        else el.textContent = d[k];
      }
    });
    var inp = document.getElementById('detailInput');
    if (inp) inp.placeholder = d.placeholder;
    document.getElementById('langSelect').value = currentLang;
    document.querySelector('[data-all-tools]')?.setAttribute('href', currentLang === 'ko' ? '/portal/' : '/portal/' + currentLang + '/');
    document.querySelector('.wl-brand-link')?.setAttribute('href', '/?lang=' + currentLang);
    document.getElementById('backLink')?.setAttribute('href', '/portal/tools/?lang=' + currentLang);
    document.getElementById('bridgeStressScript')?.setAttribute('href', '/stress-check/script.html?lang=' + currentLang + '&source=boundary_builder_bridge');
    document.querySelector('.revenue-sticky-cta')?.setAttribute('href', '/stress-check/script.html?lang=' + currentLang + '&source=boundary_builder_sticky');
    renderGrids();
    if (!document.getElementById('resultCard').hidden) buildScript(false);
  }

  function downloadCard() {
    var d = dict(currentLang);
    if (!window.DopaBrainStoryCard) return;
    var ok = window.DopaBrainStoryCard.downloadStoryCard({
      slug: 'boundary-script-builder',
      badge: d.kicker,
      emoji: '🛡️',
      toolName: d.heroTitle,
      headline: document.getElementById('verdictTitle')?.textContent || '',
      subtitle: document.getElementById('guiltAnchor')?.textContent || '',
      accent: '#f43f5e',
      accent2: '#a855f7',
      metrics: [
        { label: 'Clarity Level', pct: 96, valueText: 'Zero JADE', color: '#fb7185' },
        { label: 'Energy Protected', pct: 92, valueText: 'Healthy Limit', color: '#c084fc' }
      ],
      takeawayLabel: d.scriptTitle,
      takeaway: document.getElementById('scriptOutput')?.textContent || '',
      footerUrl: 'dopabrain.com/portal/tools/boundary-script-builder.html'
    });
    if (ok) showToast(d.cardSaved);
  }

  function copyScript() {
    var d = dict(currentLang);
    var txt = document.getElementById('scriptOutput')?.textContent || '';
    SaveShare.copy(txt).then(function (ok) { if (ok) showToast(d.copied); });
  }

  function shareTool() {
    var d = dict(currentLang);
    var url = 'https://dopabrain.com/portal/tools/boundary-script-builder.html?lang=' + currentLang;
    SaveShare.share(d.heroLead, url, function () { showToast(d.copied); }, d.heroTitle, url);
  }

  window.i18n = {
    getLanguage: function () { return currentLang; },
    setLanguage: function (lang) { applyLanguage(lang); },
    t: function (key) { return (dict(currentLang)[key] || T.en[key] || key); },
    supportedLanguages: SUPPORTED
  };

  document.addEventListener('DOMContentLoaded', function () {
    currentLang = detectLang();
    applyLanguage(currentLang);
    restoreState();
    sendSafeEvent('boundary_script_view');
    document.getElementById('langSelect')?.addEventListener('change', function (e) {
      var next = e.target.value;
      try { var u = new URL(window.location.href); u.searchParams.set('lang', next); window.history.replaceState({}, '', u.toString()); } catch (err) {}
      try { localStorage.setItem('app_language', next); } catch (err) {}
      applyLanguage(next);
    });
    document.getElementById('buildBtn')?.addEventListener('click', function () { buildScript(true); });
    document.getElementById('resetBtn')?.addEventListener('click', resetAll);
    document.getElementById('storyBtn')?.addEventListener('click', downloadCard);
    document.getElementById('copyBtn')?.addEventListener('click', copyScript);
    document.getElementById('shareBtn')?.addEventListener('click', shareTool);
  });
})();
