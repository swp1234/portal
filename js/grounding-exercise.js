// DopaBrain 5-4-3-2-1 Sensory Grounding & Panic Reset Engine
(function () {
  'use strict';

  var I18N = {
    en: {
      kicker: "ACUTE SOMATIC REGULATION PROTOCOL",
      heroTitle: "5-4-3-2-1 Sensory Grounding Tool",
      heroLead: "Anchor your nervous system during acute anxiety, panic spikes, or sensory overstimulation. Walk through 5 sensory checkpoints to bring your brain back to the present moment.",
      chip1: "5 Sensory Checkpoints",
      chip2: "Guided Physiological Sigh",
      chip3: "100% Client-Side & Private",
      skip: "Skip to Grounding Exercise",
      back: "← Tools Catalog",
      langLabel: "Language:",
      pulseLabel: "Breathe gently with the pulse • Inhale and Exhale",
      step5: "5 • See",
      step4: "4 • Touch",
      step3: "3 • Hear",
      step2: "2 • Smell",
      step1: "1 • Taste & Sigh",
      stage5Title: "5 Things You Can See Around You",
      stage5Desc: "Look around your space right now. Notice small details your brain usually ignores (shadows, reflections, colors). Tap each item as you locate it:",
      s5Item1: "1. A distinct color accent in the room",
      s5Item2: "2. The way light or shadow hits a surface",
      s5Item3: "3. A texture on an object nearby",
      s5Item4: "4. A small item you haven't looked at in a while",
      s5Item5: "5. A shape in the distance (window, corner, wall)",
      stage4Title: "4 Things You Can Physically Touch",
      stage4Desc: "Shift attention from racing thoughts to physical contact points with the earth. Tap each item as you consciously feel it:",
      s4Item1: "1. The firm pressure of your feet anchored to the floor",
      s4Item2: "2. The sensation of your clothing resting on your skin",
      s4Item3: "3. The temperature of your hands or desktop surface",
      s4Item4: "4. The back of your chair supporting your posture",
      stage3Title: "3 Things You Can Hear Right Now",
      stage3Desc: "Listen closely beyond immediate thoughts. Pay attention to subtle ambient layers. Tap each sound as you register it:",
      s3Item1: "1. A faint ambient sound (fan, AC, distant traffic)",
      s3Item2: "2. The sound of your own quiet breathing",
      s3Item3: "3. The silence or subtle room acoustic behind noises",
      stage2Title: "2 Things You Can Smell",
      stage2Desc: "Take two gentle inhales through your nose. Pay attention to the air around you. Tap as you notice:",
      s2Item1: "1. The subtle scent of the air, clothing, or surroundings",
      s2Item2: "2. The neutral sensation of cool air entering your nostrils",
      stage1Title: "1 Thing You Can Taste & 1 Physiological Cyclic Sigh",
      stage1Desc: "Notice any lingering taste in your mouth, or swallow once mindfully. Then perform one physiological sigh to signal safety to your brainstem.",
      s1Item1: "1. Notice the current neutral taste in your mouth and relax your jaw",
      sighTitle: "Guided Physiological Cyclic Sigh",
      sighInstr1: "Double Inhale: Inhale deeply through nose (4s) + top-up inhale (1s)...",
      sighInstr2: "Long Exhale: Release slowly through mouth (6s)...",
      sighInstrReady: "Tap Start Sigh to trigger calming vagal tone",
      startSighBtn: "Start Guided Cyclic Sigh",
      nextBtn: "Next Sensory Step →",
      prevBtn: "← Previous Step",
      finishBtn: "Complete Grounding Session",
      resetBtn: "Start New Session",
      compBadge: "SOMATIC GROUNDING COMPLETE",
      compTitle: "Your Nervous System Is Re-Anchored",
      compDesc: "You have engaged all 5 sensory pathways and signaled physiological safety to your amygdala. Blood pressure and heart rate variability are returning to baseline.",
      copyBtn: "Copy Grounding Log",
      shareBtn: "Share Calming Log",
      copiedToast: "Grounding log copied to clipboard!",
      bridgeStressTitle: "Full Stress Check",
      bridgeStressDesc: "Measure chronic autonomic strain and view personalized multi-day recovery plans.",
      bridgeResetTitle: "HSP Sensory Reset",
      bridgeResetDesc: "Low-stimulation auditory neural reset card for deep sensory recovery.",
      bridgeDiffTitle: "Burnout vs Stress Matrix",
      bridgeDiffDesc: "Distinguish between acute tension spikes and chronic systemic burnout.",
      discTitle: "Scientific Boundary & Disclaimer:",
      discText: "The 5-4-3-2-1 technique is an evidence-based cognitive behavioral grounding intervention used in trauma recovery and panic management. It is not a substitute for clinical psychiatric intervention.",
      privacy: "Privacy Policy",
      terms: "Terms"
    },
    ko: {
      kicker: "급성 자율신경 조절 프로토콜",
      heroTitle: "5-4-3-2-1 오감 그라운딩 & 진정 도구",
      heroLead: "급작스러운 불안, 공황 발작, 과도한 생각의 소용돌이에서 신경계를 즉각 현실로 되돌립니다. 5가지 감각 관문을 순차적으로 통과하며 뇌에 안전 신호를 전달하세요.",
      chip1: "5단계 오감 체크포인트",
      chip2: "생리학적 한숨(Cyclic Sigh) 유도",
      chip3: "100% 브라우저 로컬 비공개",
      skip: "그라운딩 도구로 바로 이동",
      back: "← 도구 목록으로",
      langLabel: "언어 설정:",
      pulseLabel: "원형 펄스에 맞춰 편안하게 호흡하세요 • 들이쉬고 내쉬기",
      step5: "5 • 시각",
      step4: "4 • 촉각",
      step3: "3 • 청각",
      step2: "2 • 후각",
      step1: "1 • 미각 & 한숨",
      stage5Title: "주변에서 눈에 보이는 5가지 찾기 (시각)",
      stage5Desc: "주변을 천천히 둘러보세요. 뇌가 평소 무심코 지나치던 사물의 그림자, 색상, 형태에 시선을 두고 하나씩 탭하세요:",
      s5Item1: "1. 방 안에서 눈에 띄는 고유한 색상 하나",
      s5Item2: "2. 빛이나 그림자가 바닥/벽에 닿는 모양",
      s5Item3: "3. 손 닿는 거리 사물의 독특한 질감이나 무늬",
      s5Item4: "4. 평소 의식하지 않았던 작은 물건",
      s5Item5: "5. 창문이나 방 모서리의 뚜렷한 경계선",
      stage4Title: "몸으로 느껴지는 4가지 감각 (촉각)",
      stage4Desc: "머릿속 생각에서 빠져나와 몸이 닿아 있는 물리적 접촉점에 의식을 집중하세요. 감각을 느끼며 탭하세요:",
      s4Item1: "1. 발바닥이 바닥을 단단히 디디고 있는 무게감",
      s4Item2: "2. 옷감이 살갗에 닿아 있는 촉감과 온도",
      s4Item3: "3. 책상이나 의자 표면의 매끄러움 또는 차가움",
      s4Item4: "4. 등받이가 허리와 등을 지탱해 주는 안정감",
      stage3Title: "지금 귀에 들리는 3가지 소리 (청각)",
      stage3Desc: "머릿속 목소리를 끄고 주변 공간의 미세한 소리에 귀를 기울여 보세요. 소리를 인지하며 탭하세요:",
      s3Item1: "1. 아주 미세한 배경 소음 (환풍기, 바람, 원거리 소음)",
      s3Item2: "2. 조용히 오르내리는 나의 숨소리",
      s3Item3: "3. 소리와 소리 사이의 잔잔한 고요함",
      stage2Title: "코로 맡을 수 있는 2가지 냄새 (후각)",
      stage2Desc: "코로 천천히 공기를 들이마셔 보세요. 주변 공기의 냄새를 의식하며 탭하세요:",
      s2Item1: "1. 옷, 방, 종이 등에서 나는 은은한 냄새",
      s2Item2: "2. 콧속으로 들어오는 시원하고 상쾌한 공기의 감각",
      stage1Title: "입안의 1가지 감각 & 생리학적 한숨 (미각/호흡)",
      stage1Desc: "입안에 남아 있는 맛을 느끼거나 침을 한 번 삼킨 뒤, 뇌간에 즉각 안전 신호를 전달하는 생리학적 한숨을 1회 진행합니다.",
      s1Item1: "1. 입안의 편안한 상태를 느끼고 턱과 어깨의 힘을 툭 빼기",
      sighTitle: "가이드 생리학적 한숨 (Physiological Sigh)",
      sighInstr1: "코로 깊게 들이쉬고(4초) + 한 번 더 쪼개 들이쉬기(1초)...",
      sighInstr2: "입으로 가늘고 길게 끝까지 내쉬기(6초)...",
      sighInstrReady: "한숨 가이드 시작 버튼을 누르면 카운트가 시작됩니다",
      startSighBtn: "가이드 한숨 호흡 시작하기",
      nextBtn: "다음 감각 단계로 →",
      prevBtn: "← 이전 단계",
      finishBtn: "그라운딩 완료하기",
      resetBtn: "처음부터 다시 하기",
      compBadge: "신체 그라운딩 완료",
      compTitle: "당신의 신경계가 현실로 돌아왔습니다",
      compDesc: "5가지 감각 경로를 모두 활성화하여 편도체(불안 중추)에 안전 신호를 전달했습니다. 심박수와 호흡이 안정되고 차분한 집중력이 회복됩니다.",
      copyBtn: "진정 기록 복사하기",
      shareBtn: "진정 결과 카드 공유하기",
      copiedToast: "그라운딩 기록이 클립보드에 복사되었습니다!",
      bridgeStressTitle: "자율신경 스트레스 측정",
      bridgeStressDesc: "만성적인 신경계 긴장도를 확인하고 7일 회복 플랜을 확인하세요.",
      bridgeResetTitle: "HSP 감각 리셋 카드",
      bridgeResetDesc: "감각 과부하를 위한 저자극 청각 신경 리셋 세션.",
      bridgeDiffTitle: "번아웃 vs 스트레스 감별 매트릭스",
      bridgeDiffDesc: "일시적인 급성 긴장인지, 회복이 필요한 만성 소진인지 좌표로 판별하세요.",
      discTitle: "학술적 경계 및 안내 사항:",
      discText: "5-4-3-2-1 그라운딩 기법은 인지행동치료(CBT) 및 트라우마 회복에서 널리 활용되는 과학적 신체 감각 주의전환 기법이며, 전문적인 의학적 치료를 대체하지 않습니다.",
      privacy: "개인정보처리방침",
      terms: "이용약관"
    },
    ja: {
      kicker: "自律神経リセットプロトコル",
      heroTitle: "5-4-3-2-1 五感グラウンディングツール",
      heroLead: "急な不安、パニック、思考の渦から神経系を今この瞬間に引き戻します。5つの感覚チェックポイントを順に辿り、脳に安全信号を伝達します。",
      chip1: "5段階の五感ステップ",
      chip2: "生理的ため息（Cyclic Sigh）誘導",
      chip3: "完全端末内プライベート処理",
      skip: "ツールへスキップ",
      back: "← ツール一覧",
      langLabel: "言語:",
      pulseLabel: "円形パルスに合わせて呼吸してください • 吸って・吐いて",
      step5: "5 • 視覚",
      step4: "4 • 触覚",
      step3: "3 • 聴覚",
      step2: "2 • 嗅覚",
      step1: "1 • 味覚＆呼吸",
      stage5Title: "目に見える5つのものを探す（視覚）",
      stage5Desc: "周りをゆっくり見渡してください。普段見過ごしている小さな詳細をタップします：",
      s5Item1: "1. 部屋の中で目立つ色",
      s5Item2: "2. 光や影が落ちている形",
      s5Item3: "3. 手の届く物体の質感や模様",
      s5Item4: "4. 普段意識していない小さな物",
      s5Item5: "5. 窓や部屋の角の明確な境界線",
      stage4Title: "触れている4つの感覚（触覚）",
      stage4Desc: "思考から離れ、身体が触れている物理的な接触点に意識を向けます：",
      s4Item1: "1. 足の裏が床をしっかり踏みしめている感覚",
      s4Item2: "2. 衣服が肌に触れている感触と温度",
      s4Item3: "3. 机や椅子の表面の滑らかさや冷たさ",
      s4Item4: "4. 背もたれが体を支えている安定感",
      stage3Title: "耳に聞こえる3つの音（聴覚）",
      stage3Desc: "頭の中の声を止め、周囲の空間にあるかすかな音に耳を澄ませます：",
      s3Item1: "1. かすかな環境音（空調、風、遠くの音）",
      s3Item2: "2. 静かに繰り返される自分の呼吸音",
      s3Item3: "3. 音と音の間の静寂",
      stage2Title: "鼻で感じる2つの匂い（嗅覚）",
      stage2Desc: "鼻からゆっくり空気を吸い込み、周囲の香りを意識します：",
      s2Item1: "1. 衣服や部屋のほのかな香り",
      s2Item2: "2. 鼻を通る冷たく新鮮な空気の感覚",
      stage1Title: "1つの味覚 ＆ 生理的ため息（呼吸）",
      stage1Desc: "口の中の感覚に意識を向け、脳に安全信号を送る生理的ため息を1回行います。",
      s1Item1: "1. 口の中の力を抜き、顎と肩の緊張を緩める",
      sighTitle: "生理的ため息ガイド",
      sighInstr1: "鼻から深く吸い(4秒) ＋ さらに少し吸い足す(1秒)...",
      sighInstr2: "口から細く長く最後まで吐き出す(6秒)...",
      sighInstrReady: "開始ボタンを押すとガイドが始まります",
      startSighBtn: "ため息呼吸ガイドを開始",
      nextBtn: "次の感覚ステップへ →",
      prevBtn: "← 前のステップ",
      finishBtn: "グラウンディングを完了",
      resetBtn: "最初からやり直す",
      compBadge: "グラウンディング完了",
      compTitle: "神経系が今この瞬間に戻りました",
      compDesc: "5つの感覚経路を活性化し、扁桃体に安全信号を伝えました。心拍数が安定し、穏やかな集中力が回復します。",
      copyBtn: "記録をコピー",
      shareBtn: "カードを共有",
      copiedToast: "記録がクリップボードにコピーされました！",
      bridgeStressTitle: "ストレスチェック",
      bridgeStressDesc: "自律神経の緊張度を測り、回復プランを確認します。",
      bridgeResetTitle: "感覚リセットカード",
      bridgeResetDesc: "感覚過負荷のための低刺激神経リセットセッション。",
      bridgeDiffTitle: "バーンアウト感別マトリクス",
      bridgeDiffDesc: "一時的なストレスか慢性的燃え尽きかを判定します。",
      discTitle: "免責事項:",
      discText: "本ツールは認知行動療法に基づくリラクゼーション手法であり、医療診断を代替するものではありません。",
      privacy: "プライバシーポリシー",
      terms: "利用規約"
    },
    zh: {
      kicker: "急性自主神经调节工具",
      heroTitle: "5-4-3-2-1 五感着陆法与焦虑平复工具",
      heroLead: "在急性焦虑、惊恐或思绪过载时，立即将神经系统拉回当下。按顺序走通5个感官关口，向大脑传递平静安全的神经信号。",
      chip1: "5个五感检查点",
      chip2: "生理性叹息呼吸引导",
      chip3: "100% 浏览器本地隐私保护",
      skip: "跳转至着陆工具",
      back: "← 返回工具库",
      langLabel: "语言设置:",
      pulseLabel: "配合圆形呼吸节奏 • 缓缓吸气与呼气",
      step5: "5 • 视觉",
      step4: "4 • 触觉",
      step3: "3 • 听觉",
      step2: "2 • 嗅觉",
      step1: "1 • 味觉与呼吸",
      stage5Title: "寻找身边能看到的5样事物 (视觉)",
      stage5Desc: "缓慢环顾四周，留意大脑平时忽略的细微之处（光影、颜色、形状），找到后依次点击：",
      s5Item1: "1. 房间里一种醒目的独特颜色",
      s5Item2: "2. 光线或阴影落在物体上的形状",
      s5Item3: "3. 身旁某样物品独特的材质或纹理",
      s5Item4: "4. 平时未曾仔细注意过的小物件",
      s5Item5: "5. 窗户或墙角分明的轮廓线",
      stage4Title: "感受身体接触的4种触感 (触觉)",
      stage4Desc: "将注意力从奔涌的思绪转移到身体与地面的真实接触点上：",
      s4Item1: "1. 双脚平踩地面传来的扎实支撑感",
      s4Item2: "2. 衣物轻贴皮肤的触感与温度",
      s4Item3: "3. 桌面或椅子表面的平滑与微凉",
      s4Item4: "4. 椅背托住后背的承重与稳定感",
      stage3Title: "细听耳边传来的3种声音 (听觉)",
      stage3Desc: "关闭脑海里的自我批判，倾听环境中原本存在的声音层次：",
      s3Item1: "1. 极其微弱的环境白噪音（风声、电器微鸣）",
      s3Item2: "2. 自己平缓进出的呼吸声音",
      s3Item3: "3. 声音退去后的静谧感",
      stage2Title: "用鼻子感受的2种气味 (嗅觉)",
      stage2Desc: "用鼻子缓缓吸气，感受空气中的微弱气息：",
      s2Item1: "1. 衣物、空间或纸张淡淡的气息",
      s2Item2: "2. 清凉空气涌入鼻腔的清新体感",
      stage1Title: "1种味觉与1次生理性叹息呼吸",
      stage1Desc: "感受口腔里的味道并吞咽一次，随后进行一次生理性叹息呼吸，直接向脑干注入平静信号。",
      s1Item1: "1. 放松舌头与下颌，舒展肩颈肌肉",
      sighTitle: "生理性叹息呼吸引导 (Physiological Sigh)",
      sighInstr1: "鼻吸两下：深吸气4秒 ＋ 补吸一口1秒...",
      sighInstr2: "嘴巴长呼：用嘴极慢、彻底地吐出空气6秒...",
      sighInstrReady: "点击下方按钮开始呼吸倒计时",
      startSighBtn: "开始引导叹息呼吸",
      nextBtn: "前往下一个感官 →",
      prevBtn: "← 上一个感官",
      finishBtn: "完成着陆练习",
      resetBtn: "重新开始",
      compBadge: "神经系统着陆完成",
      compTitle: "您已重新扎根于当下",
      compDesc: "通过调动全部5个感觉通道，您已成功向杏仁核（恐惧中枢）传递了安全信号。心率与呼吸正逐渐回归健康平稳基线。",
      copyBtn: "复制平复日志",
      shareBtn: "分享结果卡片",
      copiedToast: "平复日志已复制到剪贴板！",
      bridgeStressTitle: "自主神经压力测试",
      bridgeStressDesc: "测算慢性交感神经过载程度并获取应对指南。",
      bridgeResetTitle: "HSP 感官重置卡片",
      bridgeResetDesc: "针对过度刺激的低负荷听觉神经重置练习。",
      bridgeDiffTitle: "职业倦怠 vs 压力鉴别矩阵",
      bridgeDiffDesc: "通过2D坐标辨别当下是急性负荷还是深度耗竭。",
      discTitle: "科学声明与免责提示：",
      discText: "5-4-3-2-1 着陆法是认知行为治疗（CBT）中广泛运用的体感锚定工具，用于自我安抚，不构成医疗处方。",
      privacy: "隐私政策",
      terms: "用户协议"
    },
    es: {
      kicker: "PROTOCOLO DE REGULACIÓN SOMÁTICA",
      heroTitle: "Herramienta de Grounding 5-4-3-2-1",
      heroLead: "Ancla tu sistema nervioso durante picos de ansiedad, pánico o sobreestimulación sensorial. Conecta con el momento presente a través de 5 puntos sensoriales.",
      chip1: "5 Puntos Sensoriales",
      chip2: "Suspiro Fisiológico Guiado",
      chip3: "100% Local y Privado",
      skip: "Saltar a la herramienta",
      back: "← Catálogo de Herramientas",
      langLabel: "Idioma:",
      pulseLabel: "Respira suavemente con el pulso • Inhala y exhala",
      step5: "5 • Ver",
      step4: "4 • Tocar",
      step3: "3 • Oír",
      step2: "2 • Oler",
      step1: "1 • Saborear y Suspirar",
      stage5Title: "5 Cosas que Puedes Ver a Tu Alrededor",
      stage5Desc: "Mira a tu alrededor. Nota pequeños detalles que tu mente suele ignorar (sombras, reflejos, colores). Pulsa cada elemento:",
      s5Item1: "1. Un color distintivo en la habitación",
      s5Item2: "2. La forma en que la luz o sombra incide en una superficie",
      s5Item3: "3. La textura de un objeto cercano",
      s5Item4: "4. Un objeto pequeño que hace tiempo no mirabas",
      s5Item5: "5. Una línea o borde en la distancia",
      stage4Title: "4 Cosas que Puedes Tocar Físicamente",
      stage4Desc: "Lleva la atención a los puntos de contacto de tu cuerpo con la tierra:",
      s4Item1: "1. La presión firme de tus pies apoyados en el suelo",
      s4Item2: "2. La sensación de tu ropa rozando tu piel",
      s4Item3: "3. La temperatura de tus manos o de la mesa",
      s4Item4: "4. El respaldo de la silla sosteniendo tu espalda",
      stage3Title: "3 Cosas que Puedes Oír Ahora Mismo",
      stage3Desc: "Escucha más allá de tus pensamientos inmediatos:",
      s3Item1: "1. Un sonido ambiental tenue (ventilador, aire, tráfico lejano)",
      s3Item2: "2. El sonido suave de tu propia respiración",
      s3Item3: "3. La quietud entre cada sonido",
      stage2Title: "2 Cosas que Puedes Oler",
      stage2Desc: "Inhala suavemente por la nariz y nota el aire:",
      s2Item1: "1. El aroma sutil de tu ropa o del entorno",
      s2Item2: "2. La sensación de aire fresco entrando por la nariz",
      stage1Title: "1 Sabor y 1 Suspiro Fisiológico Guiado",
      stage1Desc: "Siente el sabor neutro en tu boca y relaja la mandíbula. Realiza un suspiro fisiológico para indicar seguridad a tu cerebro.",
      s1Item1: "1. Relajar lengua y mandíbula, soltar los hombros",
      sighTitle: "Suspiro Fisiológico Guiado",
      sighInstr1: "Doble Inhalación: Inhala profundo por la nariz (4s) + inhala un extra (1s)...",
      sighInstr2: "Exhalación Lenta: Suelta el aire despacio por la boca (6s)...",
      sighInstrReady: "Pulsa el botón para iniciar la respiración guiada",
      startSighBtn: "Iniciar Suspiro Guiado",
      nextBtn: "Siguiente Sentido →",
      prevBtn: "← Sentido Anterior",
      finishBtn: "Completar Ejercicio",
      resetBtn: "Reiniciar Sesión",
      compBadge: "GROUNDING COMPLETADO",
      compTitle: "Tu Sistema Nervioso Está Reanclado",
      compDesc: "Has activado tus 5 vías sensoriales y comunicado calma a la amígdala. El ritmo cardíaco y la respiración vuelven a su línea base.",
      copyBtn: "Copiar Registro",
      shareBtn: "Compartir Tarjeta",
      copiedToast: "¡Registro copiado al portapapeles!",
      bridgeStressTitle: "Test de Estrés Autónomo",
      bridgeStressDesc: "Mide tu tensión nerviosa y visualiza planes de recuperación.",
      bridgeResetTitle: "Reinicio Sensorial PAS",
      bridgeResetDesc: "Sesión auditiva de baja estimulación para calmar la sobrecarga.",
      bridgeDiffTitle: "Matriz Burnout vs Estrés",
      bridgeDiffDesc: "Distingue entre pico de estrés agudo y agotamiento crónico.",
      discTitle: "Aviso Científico:",
      discText: "Técnica de enraizamiento basada en terapia cognitivo-conductual. No sustituye la intervención médica.",
      privacy: "Política de Privacidad",
      terms: "Términos"
    },
    de: {
      kicker: "AKUTES SOMATISCHES REGULATIONSPROTOKOLL",
      heroTitle: "5-4-3-2-1 Sensorisches Grounding-Tool",
      heroLead: "Verankere dein Nervensystem bei akuter Angst, Panikspitzen oder Reizüberflutung. Gehe 5 Sinnes-Stationen durch, um deinen Kopf sofort ins Hier und Jetzt zurückzuholen.",
      chip1: "5 Sinnes-Checkpoints",
      chip2: "Geführtes physiologisches Seufzen",
      chip3: "100 % lokal & privat",
      skip: "Zur Grounding-Übung springen",
      back: "← Tool-Katalog",
      langLabel: "Sprache:",
      pulseLabel: "Atme sanft mit dem Puls • Einatmen und Ausatmen",
      step5: "5 • Sehen",
      step4: "4 • Fühlen",
      step3: "3 • Hören",
      step2: "2 • Riechen",
      step1: "1 • Schmecken & Seufzen",
      stage5Title: "5 Dinge, die du um dich herum sehen kannst",
      stage5Desc: "Schau dich jetzt ruhig im Raum um. Achte auf kleine Details, die dein Gehirn sonst übersieht (Schatten, Licht, Farben). Tippe jeden Punkt an:",
      s5Item1: "1. Ein deutlicher Farbakzent im Raum",
      s5Item2: "2. Wie Licht oder Schatten auf eine Fläche fällt",
      s5Item3: "3. Eine spürbare Struktur auf einem Gegenstand in der Nähe",
      s5Item4: "4. Ein kleines Objekt, das du lange nicht bewusst angesehen hast",
      s5Item5: "5. Eine klare Form in der Ferne (Fenster, Ecke, Wand)",
      stage4Title: "4 Dinge, die du körperlich spüren kannst",
      stage4Desc: "Lenke deine Aufmerksamkeit von kreisenden Gedanken auf physischen Kontakt mit dem Boden. Tippe jeden Punkt an:",
      s4Item1: "1. Der feste Druck deiner Füße auf dem Boden",
      s4Item2: "2. Das Gefühl deiner Kleidung auf der Haut",
      s4Item3: "3. Die Temperatur deiner Hände oder der Tischoberfläche",
      s4Item4: "4. Die Rückenlehne, die deine Haltung stabil stützt",
      stage3Title: "3 Geräusche, die du gerade hören kannst",
      stage3Desc: "Lausche über deine Gedanken hinaus auf feine Hintergrundgeräusche. Tippe jedes Geräusch an:",
      s3Item1: "1. Ein leises Umgebungsgeräusch (Lüfter, Wind, ferner Verkehr)",
      s3Item2: "2. Das ruhige Geräusch deines eigenen Atems",
      s3Item3: "3. Die Stille oder Raumakustik zwischen den Geräuschen",
      stage2Title: "2 Dinge, die du riechen kannst",
      stage2Desc: "Atme zweimal sanft durch die Nase ein und achte auf die Luft um dich herum:",
      s2Item1: "1. Der feine Duft von Raumluft, Kleidung oder Umgebung",
      s2Item2: "2. Das kühle Gefühl der Luft beim Einatmen durch die Nase",
      stage1Title: "1 Geschmack & 1 physiologischer Seufzer",
      stage1Desc: "Nimm den neutralen Geschmack im Mund wahr oder schlucke bewusst einmal. Führe dann einen physiologischen Seufzer aus, um dem Hirnstamm Sicherheit zu melden.",
      s1Item1: "1. Neutralen Geschmack im Mund wahrnehmen und den Kiefer locker lassen",
      sighTitle: "Geführtes physiologisches Seufzen (Cyclic Sigh)",
      sighInstr1: "Doppel-Einatmen: Tief durch die Nase einatmen (4s) + kurzer Nachzug (1s)...",
      sighInstr2: "Langes Ausatmen: Langsam und fein durch den Mund ausatmen (6s)...",
      sighInstrReady: "Tippe auf Start, um den beruhigenden Vagus-Tonus auszulösen",
      startSighBtn: "Geführten Seufzer starten",
      nextBtn: "Nächster Sinnes-Schritt →",
      prevBtn: "← Vorheriger Schritt",
      finishBtn: "Grounding-Sitzung abschließen",
      resetBtn: "Neue Sitzung starten",
      compBadge: "SOMATISCHES GROUNDING ABGESCHLOSSEN",
      compTitle: "Dein Nervensystem ist wieder verankert",
      compDesc: "Du hast alle 5 Sinneskanäle aktiviert und deiner Amygdala körperliche Sicherheit signalisiert. Herzfrequenz und Anspannung kehren ins Gleichgewicht zurück.",
      copyBtn: "Grounding-Log kopieren",
      shareBtn: "Beruhigungs-Log teilen",
      copiedToast: "Grounding-Log in die Zwischenablage kopiert!",
      bridgeStressTitle: "Vollständiger Stress-Check",
      bridgeStressDesc: "Messe chronische Stressbelastung und erhalte deinen mehrtägigen Erholungsplan.",
      bridgeResetTitle: "HSP-Sinnes-Reset",
      bridgeResetDesc: "Reizarme akustische Entlastungskarte für tiefe sensorische Erholung.",
      bridgeDiffTitle: "Burnout vs. Stress Matrix",
      bridgeDiffDesc: "Unterscheide akute Stressspitzen von chronischem Burnout.",
      discTitle: "Wissenschaftlicher Hinweis:",
      discText: "Die 5-4-3-2-1-Methode ist eine bewährte verhaltenstherapeutische Grounding-Übung zur Selbstberuhigung. Sie ersetzt keine ärztliche oder psychotherapeutische Behandlung.",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen"
    },
    fr: {
      kicker: "PROTOCOLE DE RÉGULATION SOMATIQUE AIGUË",
      heroTitle: "Outil d’Ancrage Sensoriel 5-4-3-2-1",
      heroLead: "Ancrez votre système nerveux lors d’un pic d’anxiété, de panique ou de surcharge sensorielle. Parcourez 5 étapes sensorielles pour ramener votre esprit dans l’instant présent.",
      chip1: "5 étapes sensorielles",
      chip2: "Soupir physiologique guidé",
      chip3: "100 % local & privé",
      skip: "Aller à l’exercice d’ancrage",
      back: "← Catalogue d’outils",
      langLabel: "Langue :",
      pulseLabel: "Respirez doucement avec le cercle • Inspirez et expirez",
      step5: "5 • Voir",
      step4: "4 • Toucher",
      step3: "3 • Entendre",
      step2: "2 • Sentir",
      step1: "1 • Goûter & Soupir",
      stage5Title: "5 choses que vous pouvez voir autour de vous",
      stage5Desc: "Regardez calmement autour de vous. Repérez de petits détails que votre cerveau ignore d’habitude (ombres, reflets, couleurs). Touchez chaque élément :",
      s5Item1: "1. Une touche de couleur nette dans la pièce",
      s5Item2: "2. La façon dont la lumière ou l’ombre touche une surface",
      s5Item3: "3. Une texture sur un objet proche",
      s5Item4: "4. Un petit objet que vous n’avez pas remarqué depuis longtemps",
      s5Item5: "5. Une forme au loin (fenêtre, angle, mur)",
      stage4Title: "4 choses que vous pouvez toucher physiquement",
      stage4Desc: "Déplacez votre attention des pensées rapides vers vos points de contact physiques. Touchez chaque sensation :",
      s4Item1: "1. L’appui ferme de vos pieds sur le sol",
      s4Item2: "2. Le contact de vos vêtements sur votre peau",
      s4Item3: "3. La température de vos mains ou de la table",
      s4Item4: "4. Le dossier de votre chaise qui soutient votre dos",
      stage3Title: "3 sons que vous pouvez entendre maintenant",
      stage3Desc: "Écoutez au-delà de vos pensées les couches sonores subtiles autour de vous :",
      s3Item1: "1. Un bruit ambiant léger (ventilateur, vent, circulation lointaine)",
      s3Item2: "2. Le son calme de votre propre respiration",
      s3Item3: "3. Le silence ou l’acoustique douce entre les bruits",
      stage2Title: "2 odeurs que vous pouvez percevoir",
      stage2Desc: "Prenez deux inspirations douces par le nez et remarquez l’air autour de vous :",
      s2Item1: "1. Le parfum subtil de l’air, des vêtements ou de la pièce",
      s2Item2: "2. La fraîcheur neutre de l’air qui entre dans vos narines",
      stage1Title: "1 goût & 1 soupir physiologique cyclique",
      stage1Desc: "Remarquez le goût neutre dans votre bouche ou avalez calmement, puis faites un soupir physiologique pour envoyer un signal de sécurité à votre tronc cérébral.",
      s1Item1: "1. Observer le goût neutre en bouche et relâcher la mâchoire",
      sighTitle: "Soupir physiologique guidé (Cyclic Sigh)",
      sighInstr1: "Double inspiration : Inspirez profondément par le nez (4s) + petit complément d’air (1s)...",
      sighInstr2: "Longue expiration : Relâchez lentement par la bouche (6s)...",
      sighInstrReady: "Appuyez sur Démarrer pour activer le calme vagal",
      startSighBtn: "Lancer le soupir guidé",
      nextBtn: "Étape sensorielle suivante →",
      prevBtn: "← Étape précédente",
      finishBtn: "Terminer la séance d’ancrage",
      resetBtn: "Nouvelle séance",
      compBadge: "ANCRAGE SOMATIQUE TERMINÉ",
      compTitle: "Votre système nerveux est ré-ancré",
      compDesc: "Vous avez mobilisé vos 5 sens et envoyé un signal physiologique de sécurité à votre amygdale. Votre rythme cardiaque revient vers son niveau de base.",
      copyBtn: "Copier le résumé",
      shareBtn: "Partager le résumé",
      copiedToast: "Résumé d’ancrage copié dans le presse-papiers !",
      bridgeStressTitle: "Bilan Stress Complet",
      bridgeStressDesc: "Mesurez votre charge autonome chronique et obtenez un plan de récupération.",
      bridgeResetTitle: "Reset Sensoriel HSP",
      bridgeResetDesc: "Carte de pause sonore à faible stimulation pour apaiser l’hypersensibilité.",
      bridgeDiffTitle: "Matrice Burn-out vs Stress",
      bridgeDiffDesc: "Distinguez tension passagère et épuisement professionnel chronique.",
      discTitle: "Cadre scientifique et avertissement :",
      discText: "La technique 5-4-3-2-1 est un exercice cognitivo-comportemental d’ancrage fondé sur les preuves. Elle ne remplace pas un suivi médical ou psychiatrique.",
      privacy: "Confidentialité",
      terms: "Conditions"
    },
    pt: {
      kicker: "PROTOCOLO DE REGULAÇÃO SOMÁTICA AGUDA",
      heroTitle: "Ferramenta de Grounding Sensorial 5-4-3-2-1",
      heroLead: "Ancore seu sistema nervoso durante picos de ansiedade, pânico ou sobrecarga sensorial. Percorra 5 pontos sensoriais para trazer sua mente de volta ao presente.",
      chip1: "5 Checkpoints Sensoriais",
      chip2: "Suspiro Fisiológico Guiado",
      chip3: "100% Local e Privado",
      skip: "Ir para o exercício",
      back: "← Catálogo de Ferramentas",
      langLabel: "Idioma:",
      pulseLabel: "Respire suavemente com o pulso • Inspire e expire",
      step5: "5 • Ver",
      step4: "4 • Tocar",
      step3: "3 • Ouvir",
      step2: "2 • Cheirar",
      step1: "1 • Saborear e Suspirar",
      stage5Title: "5 Coisas que Você Pode Ver ao Redor",
      stage5Desc: "Olhe ao redor com calma. Repare em pequenos detalhes que o cérebro costuma ignorar (sombras, luzes, cores). Toque em cada item:",
      s5Item1: "1. Uma cor nítida no ambiente",
      s5Item2: "2. Como a luz ou sombra toca uma superfície",
      s5Item3: "3. A textura de um objeto próximo",
      s5Item4: "4. Um objeto pequeno que você não notava há tempo",
      s5Item5: "5. Um contorno ao longe (janela, canto, parede)",
      stage4Title: "4 Coisas que Você Pode Sentir Fisicamente",
      stage4Desc: "Traga sua atenção dos pensamentos acelerados para os pontos de apoio físico:",
      s4Item1: "1. A pressão firme dos seus pés no chão",
      s4Item2: "2. O toque da roupa sobre a sua pele",
      s4Item3: "3. A temperatura das mãos ou da superfície da mesa",
      s4Item4: "4. O encosto da cadeira sustentando sua coluna",
      stage3Title: "3 Sons que Você Pode Ouvir Agora",
      stage3Desc: "Ouça além dos pensamentos as camadas sonoras sutis ao redor:",
      s3Item1: "1. Um som ambiente leve (ventilador, vento, trânsito distante)",
      s3Item2: "2. O som calmo da sua própria respiração",
      s3Item3: "3. A quietude entre um som e outro",
      stage2Title: "2 Cheiros que Você Pode Perceber",
      stage2Desc: "Inspire devagar pelo nariz duas vezes e sinta o ar:",
      s2Item1: "1. O aroma sutil da roupa, do quarto ou do ambiente",
      s2Item2: "2. O frescor neutro do ar entrando pelas narinas",
      stage1Title: "1 Sabor e 1 Suspiro Fisiológico Guiado",
      stage1Desc: "Note o sabor neutro na boca ou engula com calma. Faça um suspiro fisiológico para sinalizar segurança ao tronco encefálico.",
      s1Item1: "1. Relaxar língua e mandíbula, soltar os ombros",
      sighTitle: "Suspiro Fisiológico Guiado (Cyclic Sigh)",
      sighInstr1: "Inspiração Dupla: Inspire fundo pelo nariz (4s) + puxada curta extra (1s)...",
      sighInstr2: "Exalação Longa: Solte o ar bem devagar pela boca (6s)...",
      sighInstrReady: "Toque em iniciar para ativar o tônus vagal de calma",
      startSighBtn: "Iniciar Suspiro Guiado",
      nextBtn: "Próximo Sentido →",
      prevBtn: "← Sentido Anterior",
      finishBtn: "Concluir Sessão de Grounding",
      resetBtn: "Iniciar Nova Sessão",
      compBadge: "GROUNDING SOMÁTICO CONCLUÍDO",
      compTitle: "Seu Sistema Nervoso Está Reancorado",
      compDesc: "Você ativou seus 5 canais sensoriais e enviou um sinal fisiológico de segurança à amígdala. A frequência cardíaca e a respiração voltam à linha de base.",
      copyBtn: "Copiar Registro",
      shareBtn: "Compartilhar Card",
      copiedToast: "Registro de grounding copiado!",
      bridgeStressTitle: "Check Completo de Estresse",
      bridgeStressDesc: "Avalie sua tensão autonômica crônica e gere um plano de recuperação.",
      bridgeResetTitle: "Reset Sensorial PAS",
      bridgeResetDesc: "Cartão sonoro de baixa estimulação para aliviar sobrecarga.",
      bridgeDiffTitle: "Matriz Burnout vs Estresse",
      bridgeDiffDesc: "Diferencie pico de estresse agudo de esgotamento crônico.",
      discTitle: "Nota Científica:",
      discText: "A técnica 5-4-3-2-1 é um exercício de grounding baseado em terapia cognitivo-comportamental. Não substitui acompanhamento médico ou psicológico.",
      privacy: "Política de Privacidade",
      terms: "Termos"
    }
  };

  var TEXT = {
    ru: {"kicker":"УПРАЖНЕНИЕ НА ЧУВСТВА 5-4-3-2-1","heroTitle":"Техника 5-4-3-2-1: вернуться в настоящее","heroLead":"По шагам найдите то, что видите, трогаете, слышите, чем пахнет и какой вкус во рту. Это может помочь перевести внимание с тревожных мыслей на то, что вокруг.","chip1":"5 шагов","chip2":"Дыхание с подсказкой","chip3":"Ответы остаются в браузере","skip":"Перейти к упражнению","back":"← Инструменты","langLabel":"Язык:","pulseLabel":"Дышите в такт кругу • вдох и выдох","step5":"5 • Вижу","step4":"4 • Трогаю","step3":"3 • Слышу","step2":"2 • Запах","step1":"1 • Вкус и выдох","stage5Title":"5 вещей, которые вы видите","stage5Desc":"Осмотритесь. Обратите внимание на мелочи: тени, отражения, цвета. Нажимайте на пункт, когда нашли:","s5Item1":"1. Яркий цвет в комнате","s5Item2":"2. Как свет или тень ложится на поверхность","s5Item3":"3. Фактура предмета рядом","s5Item4":"4. Мелочь, на которую давно не смотрели","s5Item5":"5. Форма вдалеке (окно, угол, стена)","stage4Title":"4 вещи, которые можно потрогать","stage4Desc":"Обратите внимание на места, где тело чего-то касается. Нажимайте на пункт, когда почувствовали:","s4Item1":"1. Стопы прижаты к полу","s4Item2":"2. Одежда касается кожи","s4Item3":"3. Температура рук или стола","s4Item4":"4. Спинка стула поддерживает спину","stage3Title":"3 звука, которые слышны сейчас","stage3Desc":"Прислушайтесь. Обратите внимание на тихие звуки вокруг. Нажимайте на пункт, когда услышали:","s3Item1":"1. Тихий фон (вентилятор, кондиционер, машины вдалеке)","s3Item2":"2. Ваше собственное дыхание","s3Item3":"3. Тишина или эхо комнаты за другими звуками","stage2Title":"2 запаха","stage2Desc":"Два раза спокойно вдохните носом. Нажимайте на пункт, когда заметили:","s2Item1":"1. Запах воздуха, одежды или комнаты","s2Item2":"2. Прохладный воздух в носу","stage1Title":"1 вкус и один долгий выдох","stage1Desc":"Обратите внимание на вкус во рту или один раз медленно сглотните. Затем дважды вдохните носом и один раз долго выдохните.","s1Item1":"1. Заметьте вкус во рту и расслабьте челюсть","sighTitle":"Дыхание с долгим выдохом","sighInstr1":"Двойной вдох: глубоко носом (4 с) и ещё немного (1 с)...","sighInstr2":"Долгий выдох: медленно ртом (6 с)...","sighInstrReady":"Нажмите «Начать» и дышите по подсказке. Остановитесь, если кружится голова.","startSighBtn":"Начать дыхание","nextBtn":"Дальше →","prevBtn":"← Назад","finishBtn":"Завершить","resetBtn":"Начать заново","compBadge":"УПРАЖНЕНИЕ ЗАВЕРШЕНО","compTitle":"Вы прошли все пять шагов","compDesc":"Обратите внимание, как вы себя чувствуете. Стало немного спокойнее — этого достаточно. Если ничего не изменилось, это тоже нормально: отдохните, повторите или поговорите с тем, кому доверяете.","copyBtn":"Скопировать запись","shareBtn":"Поделиться","copiedToast":"Запись скопирована!","bridgeStressTitle":"Тест на стресс","bridgeStressDesc":"Узнайте свой уровень стресса и посмотрите идеи на ближайшие дни.","bridgeResetTitle":"Сенсорная пауза","bridgeResetDesc":"Спокойная страница, когда слишком много шума, света или людей.","bridgeDiffTitle":"Стресс или выгорание","bridgeDiffDesc":"Помогает понять, что ближе: временное напряжение или долгая усталость от работы.","discTitle":"Обратите внимание:","discText":"Это упражнение для самопомощи, а не лечение, и подходит оно не всем. При новой или сильной боли в груди или нехватке воздуха сразу обратитесь за медицинской помощью (в России 112). Если паника или тревога возвращается, поговорите со специалистом.","privacy":"Политика конфиденциальности","terms":"Условия","faqTitle":"Частые вопросы","faq1Q":"Как техника 5-4-3-2-1 помогает при тревоге?","faq1A":"Когда вы называете то, что видите, трогаете, слышите, чувствуете по запаху и вкусу, внимание уходит от тревожных мыслей к тому, что вокруг. Многих это успокаивает, но помогает не всем и не лечит паническое расстройство.","faq2Q":"Что такое дыхание «два вдоха и долгий выдох»?","faq2A":"Это два вдоха носом и один долгий выдох. В исследовании 2023 года люди, которые делали так по пять минут в день в течение месяца, сообщали о лучшем настроении, чем те, кто занимался медитацией осознанности. Остановитесь, если кружится голова.","faq3Q":"Подходит ли она при диссоциации или воспоминаниях о травме?","faq3A":"Ей часто учат на терапии именно для таких моментов, и она может помочь заметить, где вы сейчас. Если это бывает часто или пугает, обратитесь к специалисту по травме.","faq4Q":"Записываются ли звук или мои действия?","faq4A":"Микрофон и камера не используются, а отметки остаются в этом браузере. Сайт считает посещения и нажатия через Google Analytics.","refTitle":"Источники","storyBtn":"Сохранить картинку"},
    hi: {"kicker":"5-4-3-2-1 इंद्रियों का अभ्यास","heroTitle":"5-4-3-2-1 तकनीक: ध्यान वर्तमान में लाएँ","heroLead":"एक-एक करके वे चीज़ें खोजें जिन्हें आप देख, छू, सुन, सूँघ और चख सकते हैं। इससे ध्यान चिंता वाले विचारों से हटाकर आसपास लाने में मदद मिल सकती है।","chip1":"5 चरण","chip2":"साँस के लिए निर्देश","chip3":"जवाब ब्राउज़र में ही रहते हैं","skip":"अभ्यास पर जाएँ","back":"← टूल","langLabel":"भाषा:","pulseLabel":"घेरे के साथ धीरे साँस लें • अंदर और बाहर","step5":"5 • देखें","step4":"4 • छुएँ","step3":"3 • सुनें","step2":"2 • सूँघें","step1":"1 • स्वाद और साँस","stage5Title":"5 चीज़ें जो आप देख सकते हैं","stage5Desc":"आसपास देखें। छोटी चीज़ों पर ध्यान दें, जैसे छाया, चमक और रंग। मिलने पर उसे टैप करें:","s5Item1":"1. कमरे में कोई अलग रंग","s5Item2":"2. किसी सतह पर पड़ती रोशनी या छाया","s5Item3":"3. पास की किसी चीज़ की बनावट","s5Item4":"4. कोई छोटी चीज़ जिसे काफ़ी समय से नहीं देखा","s5Item5":"5. दूर का कोई आकार (खिड़की, कोना, दीवार)","stage4Title":"4 चीज़ें जिन्हें आप छू सकते हैं","stage4Desc":"ध्यान दें कि आपका शरीर कहाँ-कहाँ छू रहा है। महसूस होने पर टैप करें:","s4Item1":"1. ज़मीन पर टिके पैर","s4Item2":"2. त्वचा को छूते कपड़े","s4Item3":"3. हाथों या मेज़ का तापमान","s4Item4":"4. पीठ को सहारा देती कुर्सी","stage3Title":"3 आवाज़ें जो अभी सुनाई दे रही हैं","stage3Desc":"ध्यान से सुनें। हल्की आवाज़ों पर भी ध्यान दें। सुनाई देने पर टैप करें:","s3Item1":"1. कोई हल्की आवाज़ (पंखा, एसी, दूर का ट्रैफ़िक)","s3Item2":"2. आपकी अपनी साँस","s3Item3":"3. बाकी आवाज़ों के पीछे की शांति या गूँज","stage2Title":"2 गंध","stage2Desc":"नाक से दो बार धीरे साँस लें। महसूस होने पर टैप करें:","s2Item1":"1. हवा, कपड़ों या कमरे की हल्की गंध","s2Item2":"2. नाक में जाती ठंडी हवा","stage1Title":"1 स्वाद और एक लंबी साँस","stage1Desc":"मुँह के स्वाद पर ध्यान दें या एक बार धीरे से निगलें। फिर नाक से दो बार साँस लें और एक बार लंबी साँस छोड़ें।","s1Item1":"1. मुँह का स्वाद महसूस करें और जबड़ा ढीला छोड़ें","sighTitle":"लंबी साँस छोड़ने का अभ्यास","sighInstr1":"दो बार साँस लें: नाक से गहरी (4 सेकंड), फिर थोड़ी और (1 सेकंड)...","sighInstr2":"लंबी साँस छोड़ें: मुँह से धीरे-धीरे (6 सेकंड)...","sighInstrReady":"शुरू करें दबाएँ और साँस मिलाएँ। चक्कर आए तो रुक जाएँ।","startSighBtn":"साँस का अभ्यास शुरू करें","nextBtn":"अगला →","prevBtn":"← पिछला","finishBtn":"पूरा करें","resetBtn":"फिर से शुरू करें","compBadge":"अभ्यास पूरा","compTitle":"आपने पाँचों चरण पूरे कर लिए","compDesc":"देखें कि अब कैसा लग रहा है। थोड़ी शांति मिली हो तो काफ़ी है। कुछ न बदला हो तो भी ठीक है: आराम करें, दोबारा करें या किसी भरोसेमंद व्यक्ति से बात करें।","copyBtn":"रिकॉर्ड कॉपी करें","shareBtn":"शेयर करें","copiedToast":"रिकॉर्ड कॉपी हो गया!","bridgeStressTitle":"तनाव जाँच","bridgeStressDesc":"अपना तनाव स्तर देखें और अगले कुछ दिनों के लिए सुझाव पाएँ।","bridgeResetTitle":"सेंसरी ब्रेक","bridgeResetDesc":"जब शोर, रोशनी या लोग बहुत ज़्यादा लगें, तब के लिए एक शांत पेज।","bridgeDiffTitle":"तनाव या बर्नआउट","bridgeDiffDesc":"देखें कि यह थोड़े समय का तनाव है या काम की लंबी थकान।","discTitle":"ध्यान दें:","discText":"यह खुद करने का अभ्यास है, इलाज नहीं, और हर किसी पर काम नहीं करता। सीने में दर्द या साँस की तकलीफ़ पहली बार हो या तेज़ हो, तो तुरंत डॉक्टरी मदद लें (भारत में 112)। घबराहट या चिंता बार-बार हो तो विशेषज्ञ से बात करें।","privacy":"गोपनीयता नीति","terms":"शर्तें","faqTitle":"अक्सर पूछे जाने वाले सवाल","faq1Q":"5-4-3-2-1 तकनीक चिंता में कैसे मदद करती है?","faq1A":"जो दिखता, छूता, सुनाई देता, महकता और स्वाद देता है, उसका नाम लेने से ध्यान चिंता से हटकर आसपास आता है। कई लोगों को इससे शांति मिलती है, पर यह सब पर काम नहीं करती और पैनिक डिसऑर्डर का इलाज नहीं है।","faq2Q":"दो बार साँस लेकर लंबी साँस छोड़ना क्या है?","faq2A":"नाक से दो बार साँस लें और एक बार लंबी साँस छोड़ें। 2023 के एक अध्ययन में, एक महीने तक रोज़ पाँच मिनट ऐसा करने वालों ने माइंडफुलनेस ध्यान करने वालों से बेहतर मूड बताया। चक्कर आए तो रुक जाएँ।","faq3Q":"क्या यह डिसोसिएशन या पुराने सदमे की याद आने पर काम आती है?","faq3A":"ऐसे समय के लिए इसे थेरेपी में अक्सर सिखाया जाता है और इससे यह पहचानने में मदद मिल सकती है कि आप अभी कहाँ हैं। अगर ऐसा बार-बार हो या डर लगे, तो ट्रॉमा के विशेषज्ञ से मिलें।","faq4Q":"क्या मेरी आवाज़ या जानकारी रिकॉर्ड होती है?","faq4A":"माइक्रोफ़ोन या कैमरा इस्तेमाल नहीं होता और आपके निशान इसी ब्राउज़र में रहते हैं। साइट Google Analytics से विज़िट और क्लिक गिनती है।","refTitle":"संदर्भ","storyBtn":"तस्वीर सेव करें"},
    id: {"kicker":"LATIHAN INDRA 5-4-3-2-1","heroTitle":"Teknik 5-4-3-2-1: Kembali ke Saat Ini","heroLead":"Cari satu per satu hal yang bisa Anda lihat, sentuh, dengar, cium, dan rasakan. Ini bisa membantu memindahkan perhatian dari pikiran cemas ke sekitar Anda.","chip1":"5 langkah","chip2":"Panduan napas","chip3":"Jawaban tetap di peramban","skip":"Langsung ke latihan","back":"← Daftar alat","langLabel":"Bahasa:","pulseLabel":"Bernapaslah pelan mengikuti lingkaran • tarik dan hembuskan","step5":"5 • Lihat","step4":"4 • Sentuh","step3":"3 • Dengar","step2":"2 • Cium","step1":"1 • Rasa & napas","stage5Title":"5 hal yang bisa Anda lihat","stage5Desc":"Lihat sekeliling. Perhatikan hal kecil seperti bayangan, pantulan, dan warna. Ketuk setiap kali menemukannya:","s5Item1":"1. Warna yang menonjol di ruangan","s5Item2":"2. Cahaya atau bayangan pada suatu permukaan","s5Item3":"3. Tekstur benda di dekat Anda","s5Item4":"4. Benda kecil yang sudah lama tidak Anda perhatikan","s5Item5":"5. Bentuk di kejauhan (jendela, sudut, dinding)","stage4Title":"4 hal yang bisa Anda sentuh","stage4Desc":"Perhatikan bagian tubuh yang bersentuhan dengan sesuatu. Ketuk saat Anda merasakannya:","s4Item1":"1. Telapak kaki menekan lantai","s4Item2":"2. Pakaian menyentuh kulit","s4Item3":"3. Suhu tangan atau permukaan meja","s4Item4":"4. Sandaran kursi menopang punggung","stage3Title":"3 suara yang terdengar sekarang","stage3Desc":"Dengarkan baik-baik, termasuk suara yang pelan. Ketuk saat Anda mendengarnya:","s3Item1":"1. Suara latar yang pelan (kipas, AC, kendaraan di kejauhan)","s3Item2":"2. Napas Anda sendiri","s3Item3":"3. Hening atau gema ruangan di balik suara lain","stage2Title":"2 bau yang bisa Anda cium","stage2Desc":"Tarik napas pelan lewat hidung dua kali. Ketuk saat Anda menyadarinya:","s2Item1":"1. Bau udara, pakaian, atau ruangan","s2Item2":"2. Udara sejuk yang masuk ke hidung","stage1Title":"1 rasa dan satu hembusan panjang","stage1Desc":"Perhatikan rasa di mulut atau telan sekali dengan pelan. Lalu tarik napas dua kali lewat hidung dan hembuskan sekali dengan panjang.","s1Item1":"1. Perhatikan rasa di mulut dan lemaskan rahang","sighTitle":"Latihan hembusan panjang","sighInstr1":"Tarik dua kali: dalam lewat hidung (4 dtk), lalu sedikit lagi (1 dtk)...","sighInstr2":"Hembuskan panjang: pelan lewat mulut (6 dtk)...","sighInstrReady":"Ketuk mulai dan ikuti napasnya. Berhenti jika pusing.","startSighBtn":"Mulai latihan napas","nextBtn":"Lanjut →","prevBtn":"← Kembali","finishBtn":"Selesaikan","resetBtn":"Mulai lagi","compBadge":"LATIHAN SELESAI","compTitle":"Kelima langkah sudah selesai","compDesc":"Perhatikan perasaan Anda sekarang. Sedikit lebih tenang sudah cukup. Jika tidak ada yang berubah, tidak apa-apa: istirahat, ulangi, atau bicara dengan orang yang Anda percaya.","copyBtn":"Salin catatan","shareBtn":"Bagikan","copiedToast":"Catatan disalin!","bridgeStressTitle":"Cek stres","bridgeStressDesc":"Lihat tingkat stres Anda dan ide untuk beberapa hari ke depan.","bridgeResetTitle":"Jeda indra","bridgeResetDesc":"Halaman tenang saat suara, cahaya, atau orang terasa terlalu banyak.","bridgeDiffTitle":"Stres atau burnout","bridgeDiffDesc":"Lihat mana yang lebih dekat: tegang sementara atau lelah kerja yang lama.","discTitle":"Harap diperhatikan:","discText":"Ini latihan mandiri, bukan pengobatan, dan tidak cocok untuk semua orang. Segera cari bantuan medis jika nyeri dada atau sesak napas baru pertama kali terjadi atau terasa berat (di Indonesia hubungi 119). Jika panik atau cemas terus berulang, bicaralah dengan tenaga profesional.","privacy":"Kebijakan Privasi","terms":"Ketentuan","faqTitle":"Pertanyaan umum","faq1Q":"Bagaimana teknik 5-4-3-2-1 membantu saat cemas?","faq1A":"Menyebut hal yang Anda lihat, sentuh, dengar, cium, dan rasakan memindahkan perhatian dari kekhawatiran ke sekitar Anda. Banyak orang merasa lebih tenang, tetapi tidak selalu berhasil dan bukan pengobatan gangguan panik.","faq2Q":"Apa itu napas dua kali tarik dan satu hembusan panjang?","faq2A":"Tarik napas dua kali lewat hidung, lalu hembuskan sekali dengan panjang. Dalam penelitian tahun 2023, orang yang melakukannya lima menit sehari selama sebulan melaporkan suasana hati yang lebih baik daripada yang bermeditasi mindfulness. Berhenti jika pusing.","faq3Q":"Apakah bisa dipakai saat disosiasi atau teringat trauma?","faq3A":"Teknik ini sering diajarkan dalam terapi untuk saat seperti itu dan bisa membantu Anda menyadari tempat Anda sekarang. Jika sering terjadi atau membuat takut, temui tenaga profesional yang memahami trauma.","faq4Q":"Apakah suara atau data saya direkam?","faq4A":"Mikrofon dan kamera tidak dipakai, dan yang Anda centang tetap di peramban ini. Situs menghitung kunjungan dan klik dengan Google Analytics.","refTitle":"Referensi","storyBtn":"Simpan gambar"},
    tr: {"kicker":"5-4-3-2-1 DUYU EGZERSİZİ","heroTitle":"5-4-3-2-1 Tekniği: Şu Ana Dönün","heroLead":"Görebildiğiniz, dokunabildiğiniz, duyabildiğiniz, koklayabildiğiniz ve tadabildiğiniz şeyleri sırayla bulun. Bu, dikkatinizi kaygılı düşüncelerden çevrenize çevirmenize yardımcı olabilir.","chip1":"5 adım","chip2":"Nefes rehberi","chip3":"Yanıtlar tarayıcıda kalır","skip":"Egzersize geç","back":"← Araçlar","langLabel":"Dil:","pulseLabel":"Daireyle birlikte yavaşça nefes alın • alın ve verin","step5":"5 • Gör","step4":"4 • Dokun","step3":"3 • Duy","step2":"2 • Kokla","step1":"1 • Tat ve nefes","stage5Title":"Görebildiğiniz 5 şey","stage5Desc":"Çevrenize bakın. Gölge, yansıma, renk gibi küçük ayrıntılara dikkat edin. Buldukça dokunun:","s5Item1":"1. Odada göze çarpan bir renk","s5Item2":"2. Bir yüzeye düşen ışık ya da gölge","s5Item3":"3. Yakındaki bir nesnenin dokusu","s5Item4":"4. Uzun süredir bakmadığınız küçük bir eşya","s5Item5":"5. Uzaktaki bir şekil (pencere, köşe, duvar)","stage4Title":"Dokunabildiğiniz 4 şey","stage4Desc":"Bedeninizin nerelere değdiğine dikkat edin. Hissettikçe dokunun:","s4Item1":"1. Yere basan ayaklarınız","s4Item2":"2. Cildinize değen giysiler","s4Item3":"3. Ellerinizin ya da masanın sıcaklığı","s4Item4":"4. Sırtınızı destekleyen sandalye","stage3Title":"Şu an duyduğunuz 3 ses","stage3Desc":"Dikkatle dinleyin. Hafif seslere de kulak verin. Duydukça dokunun:","s3Item1":"1. Hafif bir arka plan sesi (vantilatör, klima, uzaktaki trafik)","s3Item2":"2. Kendi nefesiniz","s3Item3":"3. Diğer seslerin ardındaki sessizlik ya da yankı","stage2Title":"Alabildiğiniz 2 koku","stage2Desc":"Burnunuzdan iki kez yavaşça nefes alın. Fark ettikçe dokunun:","s2Item1":"1. Havanın, giysinin ya da odanın kokusu","s2Item2":"2. Burnunuza giren serin hava","stage1Title":"1 tat ve uzun bir nefes","stage1Desc":"Ağzınızdaki tada dikkat edin ya da bir kez yavaşça yutkunun. Sonra burnunuzdan iki kez nefes alıp bir kez uzunca verin.","s1Item1":"1. Ağzınızdaki tadı fark edin ve çenenizi gevşetin","sighTitle":"Uzun nefes verme egzersizi","sighInstr1":"İki kez alın: burundan derin (4 sn), sonra biraz daha (1 sn)...","sighInstr2":"Uzun verin: ağızdan yavaşça (6 sn)...","sighInstrReady":"Başlat'a dokunun ve nefesi izleyin. Başınız dönerse durun.","startSighBtn":"Nefes egzersizini başlat","nextBtn":"İleri →","prevBtn":"← Geri","finishBtn":"Bitir","resetBtn":"Yeniden başla","compBadge":"EGZERSİZ BİTTİ","compTitle":"Beş adımı da tamamladınız","compDesc":"Şimdi nasıl hissettiğinize bakın. Biraz sakinleştiyseniz bu yeterli. Bir şey değişmediyse de sorun değil: dinlenin, tekrarlayın ya da güvendiğiniz biriyle konuşun.","copyBtn":"Kaydı kopyala","shareBtn":"Paylaş","copiedToast":"Kayıt kopyalandı!","bridgeStressTitle":"Stres testi","bridgeStressDesc":"Stres düzeyinize ve önümüzdeki günler için önerilere bakın.","bridgeResetTitle":"Duyu molası","bridgeResetDesc":"Gürültü, ışık ya da insanlar fazla geldiğinde açabileceğiniz sakin bir sayfa.","bridgeDiffTitle":"Stres mi tükenmişlik mi","bridgeDiffDesc":"Hangisine yakın olduğuna bakın: geçici gerginlik mi, uzun süren iş yorgunluğu mu?","discTitle":"Lütfen dikkat:","discText":"Bu kendi kendinize yapacağınız bir egzersizdir, tedavi değildir ve herkese iyi gelmez. Yeni başlayan ya da şiddetli göğüs ağrısı veya nefes darlığında hemen tıbbi yardım alın (Türkiye'de 112). Panik ya da kaygı tekrarlıyorsa bir uzmanla görüşün.","privacy":"Gizlilik Politikası","terms":"Şartlar","faqTitle":"Sık sorulan sorular","faq1Q":"5-4-3-2-1 tekniği kaygıda nasıl yardımcı olur?","faq1A":"Gördüğünüz, dokunduğunuz, duyduğunuz, kokladığınız ve tattığınız şeyleri saymak dikkati endişelerden çevrenize taşır. Birçok kişiyi sakinleştirir ama herkeste işe yaramaz ve panik bozukluğu tedavi etmez.","faq2Q":"İki kez alıp uzun verilen nefes nedir?","faq2A":"Burundan iki kez nefes alıp bir kez uzunca verirsiniz. 2023 tarihli bir araştırmada bunu bir ay boyunca günde beş dakika yapanlar, farkındalık meditasyonu yapanlardan daha iyi bir ruh hâli bildirdi. Başınız dönerse durun.","faq3Q":"Disosiyasyon ya da travma tetiklenmesinde kullanılabilir mi?","faq3A":"Terapide böyle anlar için sık öğretilir ve şu an nerede olduğunuzu fark etmenize yardımcı olabilir. Sık oluyorsa ya da sizi korkutuyorsa travma konusunda eğitimli bir uzmanla çalışın.","faq4Q":"Sesim ya da kullanımım kaydediliyor mu?","faq4A":"Mikrofon ve kamera kullanılmaz, işaretledikleriniz bu tarayıcıda kalır. Site ziyaretleri ve tıklamaları Google Analytics ile sayar.","refTitle":"Kaynaklar","storyBtn":"Görseli kaydet"},
    en: {"kicker":"5-4-3-2-1 SENSES EXERCISE","heroLead":"Notice things you can see, touch, hear, smell and taste, one step at a time. It can help you turn your attention from anxious thoughts to what is around you.","stage1Desc":"Notice any taste in your mouth, or swallow once slowly. Then try one slow breath: two breaths in through the nose and one long breath out.","sighInstrReady":"Tap Start to follow the breath. Stop if you feel dizzy.","compBadge":"EXERCISE FINISHED","compTitle":"You finished all five steps","compDesc":"Notice how you feel now. If you feel a little calmer, that is enough. If nothing changed, that is fine too: rest, repeat it, or talk to someone you trust.","bridgeStressDesc":"Check your stress level and see ideas for the next few days.","bridgeResetDesc":"A quiet page for when noise, light or people feel like too much.","discTitle":"Please note:","discText":"This is a self-help exercise, not treatment, and it does not work for everyone. Get medical help right away for chest pain or trouble breathing that is new or severe. If panic or anxiety keeps coming back, talk to a professional.","storyBtn":"Save image"},
    ko: {"kicker":"5-4-3-2-1 감각 연습","heroLead":"보이는 것, 만져지는 것, 들리는 것, 냄새, 맛을 하나씩 찾아보세요. 불안한 생각에서 지금 주변으로 주의를 옮기는 데 도움이 될 수 있습니다.","stage1Desc":"입안에 남은 맛을 느끼거나 침을 천천히 한 번 삼키세요. 그다음 코로 두 번 들이마시고 길게 한 번 내쉬어 보세요.","sighInstrReady":"시작 버튼을 누르고 호흡을 따라 하세요. 어지러우면 멈추세요.","compBadge":"연습 완료","compTitle":"다섯 단계를 모두 마쳤어요","compDesc":"지금 기분이 어떤지 살펴보세요. 조금 차분해졌다면 충분합니다. 달라진 게 없어도 괜찮아요. 쉬거나, 한 번 더 하거나, 믿을 만한 사람에게 이야기해 보세요.","bridgeStressDesc":"스트레스 정도를 확인하고 며칠 동안 해 볼 일을 살펴보세요.","bridgeResetDesc":"소리, 빛, 사람이 버겁게 느껴질 때 보는 조용한 페이지입니다.","discTitle":"알아 두세요:","discText":"혼자 해 보는 연습이며 치료가 아닙니다. 모든 사람에게 효과가 있는 것도 아닙니다. 처음 겪거나 심한 가슴 통증, 호흡 곤란이 있으면 바로 119에 연락하세요. 공황이나 불안이 반복되면 전문가와 상담하세요.","storyBtn":"이미지 저장"},
    ja: {"kicker":"5-4-3-2-1 感覚エクササイズ","heroLead":"見えるもの、触れるもの、聞こえるもの、におい、味を順番に探します。不安な考えから今いる場所へ注意を移す助けになることがあります。","stage1Desc":"口の中に残る味を感じるか、つばをゆっくり1回飲み込みます。次に、鼻から2回吸って、長く1回吐いてみましょう。","sighInstrReady":"開始ボタンを押して呼吸を合わせます。めまいがしたらやめてください。","compBadge":"エクササイズ終了","compTitle":"5つのステップが終わりました","compDesc":"今の気分を確かめてみましょう。少し落ち着いたなら十分です。変わらなくても大丈夫です。休む、もう一度行う、信頼できる人に話すなど、できることを選んでください。","bridgeStressDesc":"ストレスの程度を確認し、数日間でできることを見てみましょう。","bridgeResetDesc":"音や光、人が負担に感じるときの静かなページです。","discTitle":"ご注意:","discText":"自分で行う練習で、治療ではありません。すべての人に合うわけでもありません。初めての、または強い胸の痛みや息苦しさがあるときは、すぐに119番へ連絡してください。パニックや不安が続くときは専門家に相談してください。","faqTitle":"よくある質問","faq1Q":"5-4-3-2-1は不安にどう役立ちますか？","faq1A":"見えるもの、触れるもの、聞こえるもの、におい、味に名前をつけると、心配ごとから周りへ注意が移ります。落ち着くと感じる人は多いですが、全員に合うわけではなく、パニック症の治療にもなりません。","faq2Q":"「2回吸って長く吐く」呼吸とは何ですか？","faq2A":"鼻から2回吸い、1回長く吐く呼吸です。2023年の研究では、1日5分を1か月続けた人は、マインドフルネス瞑想をした人より気分の改善が大きいと報告しました。めまいがしたらやめてください。","faq3Q":"解離やトラウマの反応が出たときにも使えますか？","faq3A":"こうした場面のために治療の中でよく教えられる方法で、今いる場所に気づく助けになることがあります。何度も起こる、または怖いと感じるときは、トラウマに詳しい専門家に相談してください。","faq4Q":"音声や記録は保存されますか？","faq4A":"マイクもカメラも使いません。チェックした内容はこのブラウザだけに残ります。訪問数とボタンのクリックはGoogleアナリティクスで数えます。","refTitle":"参考文献","storyBtn":"画像を保存"},
    zh: {"kicker":"5-4-3-2-1 感官练习","heroLead":"依次找出你能看到、摸到、听到、闻到和尝到的东西。这可能帮助你把注意力从焦虑的想法移到身边的事物上。","stage1Desc":"感受嘴里的味道，或慢慢咽一次口水。然后用鼻子吸两次气，再长长地呼一次。","sighInstrReady":"点击开始，跟着呼吸。如果头晕，请停下。","compBadge":"练习完成","compTitle":"五个步骤都完成了","compDesc":"留意一下现在的感受。平静了一点就够了。没有变化也没关系，可以休息、再做一次，或找信任的人聊聊。","bridgeStressDesc":"看看你的压力程度，以及接下来几天可以做的事。","bridgeResetDesc":"当声音、光线或人让你觉得太多时，可以看这个安静的页面。","discTitle":"请注意：","discText":"这是自助练习，不是治疗，也不是对每个人都有用。如果第一次出现或出现严重的胸痛、呼吸困难，请立即拨打当地急救电话（中国大陆120，香港999，台湾119）。如果惊恐或焦虑反复出现，请咨询专业人士。","storyBtn":"保存图片"},
    es: {"kicker":"EJERCICIO DE LOS SENTIDOS 5-4-3-2-1","heroLead":"Busca, paso a paso, cosas que puedas ver, tocar, oír, oler y saborear. Puede ayudarte a llevar la atención de los pensamientos ansiosos a lo que te rodea.","stage1Desc":"Nota el sabor que tienes en la boca o traga una vez despacio. Después toma aire dos veces por la nariz y suéltalo en una exhalación larga.","sighInstrReady":"Pulsa el botón y sigue la respiración. Para si te mareas.","compBadge":"EJERCICIO TERMINADO","compTitle":"Has completado los cinco pasos","compDesc":"Fíjate en cómo te sientes ahora. Si estás un poco más tranquilo, es suficiente. Si nada cambió, no pasa nada: descansa, repítelo o habla con alguien de confianza.","bridgeStressDesc":"Mira tu nivel de estrés y algunas ideas para los próximos días.","bridgeResetDesc":"Una página tranquila para cuando el ruido, la luz o la gente son demasiado.","discTitle":"Ten en cuenta:","discText":"Es un ejercicio de autoayuda, no un tratamiento, y no funciona para todo el mundo. Busca atención médica de inmediato si tienes dolor en el pecho o dificultad para respirar que sea nueva o intensa. Si el pánico o la ansiedad se repiten, habla con un profesional.","faqTitle":"Preguntas frecuentes","faq1Q":"¿Cómo ayuda la técnica 5-4-3-2-1 con la ansiedad?","faq1A":"Nombrar lo que ves, tocas, oyes, hueles y saboreas lleva la atención de las preocupaciones a lo que te rodea. A mucha gente la calma, pero no funciona para todos y no trata el trastorno de pánico.","faq2Q":"¿Qué es la respiración de dos inhalaciones y una exhalación larga?","faq2A":"Son dos inhalaciones por la nariz y una exhalación larga. En un estudio de 2023, quienes la hicieron cinco minutos al día durante un mes notaron mejor ánimo que quienes practicaron meditación mindfulness. Para si te mareas.","faq3Q":"¿Sirve durante una disociación o un recuerdo traumático?","faq3A":"Se enseña a menudo en terapia para esos momentos y puede ayudarte a notar dónde estás ahora. Si pasa a menudo o te asusta, trabaja con un profesional formado en trauma.","faq4Q":"¿Se graba mi voz o lo que hago?","faq4A":"No se usa micrófono ni cámara, y lo que marcas se queda en este navegador. El sitio cuenta visitas y clics con Google Analytics.","refTitle":"Referencias","storyBtn":"Guardar imagen"},
    de: {"kicker":"5-4-3-2-1-SINNESÜBUNG","heroLead":"Finde Schritt für Schritt Dinge, die du sehen, berühren, hören, riechen und schmecken kannst. Das kann helfen, die Aufmerksamkeit von ängstlichen Gedanken auf deine Umgebung zu lenken.","stage1Desc":"Achte auf den Geschmack im Mund oder schlucke einmal langsam. Atme dann zweimal durch die Nase ein und einmal lang aus.","sighInstrReady":"Tippe auf Start und folge dem Atem. Hör auf, wenn dir schwindlig wird.","compBadge":"ÜBUNG BEENDET","compTitle":"Du hast alle fünf Schritte geschafft","compDesc":"Achte darauf, wie es dir jetzt geht. Wenn du etwas ruhiger bist, reicht das. Wenn sich nichts verändert hat, ist das auch in Ordnung: Ruh dich aus, wiederhole die Übung oder sprich mit jemandem, dem du vertraust.","bridgeStressDesc":"Prüfe deinen Stress und sieh dir Ideen für die nächsten Tage an.","bridgeResetDesc":"Eine ruhige Seite, wenn Lärm, Licht oder Menschen zu viel werden.","discTitle":"Bitte beachten:","discText":"Das ist eine Selbsthilfeübung, keine Behandlung, und sie hilft nicht allen. Hol bei neuen oder starken Brustschmerzen oder Atemnot sofort ärztliche Hilfe. Wenn Panik oder Angst immer wiederkommt, sprich mit einer Fachperson.","faqTitle":"Häufige Fragen","faq1Q":"Wie hilft die 5-4-3-2-1-Methode bei Angst?","faq1A":"Wenn du benennst, was du siehst, berührst, hörst, riechst und schmeckst, geht die Aufmerksamkeit von den Sorgen zu deiner Umgebung. Viele finden das beruhigend. Es hilft aber nicht allen und behandelt keine Panikstörung.","faq2Q":"Was ist die Atmung mit zwei Einatmungen und langem Ausatmen?","faq2A":"Du atmest zweimal durch die Nase ein und einmal lang aus. In einer Studie von 2023 berichteten Menschen, die das einen Monat lang fünf Minuten täglich machten, von besserer Stimmung als Menschen mit Achtsamkeitsmeditation. Hör auf, wenn dir schwindlig wird.","faq3Q":"Hilft die Übung bei Dissoziation oder Trauma-Auslösern?","faq3A":"Sie wird für solche Momente oft in Therapien gezeigt und kann dir helfen zu merken, wo du gerade bist. Wenn das oft passiert oder dir Angst macht, arbeite mit einer Fachperson für Trauma.","faq4Q":"Werden Ton oder Nutzung aufgezeichnet?","faq4A":"Mikrofon und Kamera werden nicht benutzt, und deine Häkchen bleiben in diesem Browser. Die Seite zählt Besuche und Klicks mit Google Analytics.","refTitle":"Quellen","storyBtn":"Bild speichern"},
    fr: {"kicker":"EXERCICE DES SENS 5-4-3-2-1","heroLead":"Cherchez, étape par étape, ce que vous pouvez voir, toucher, entendre, sentir et goûter. Cela peut aider à ramener votre attention des pensées anxieuses vers ce qui vous entoure.","stage1Desc":"Remarquez le goût dans votre bouche ou avalez une fois lentement. Puis inspirez deux fois par le nez et expirez longuement une fois.","sighInstrReady":"Appuyez sur Démarrer et suivez la respiration. Arrêtez si vous avez la tête qui tourne.","compBadge":"EXERCICE TERMINÉ","compTitle":"Vous avez fait les cinq étapes","compDesc":"Observez comment vous vous sentez. Un peu plus de calme, c’est déjà bien. Si rien n’a changé, ce n’est pas grave : reposez-vous, recommencez ou parlez à une personne de confiance.","bridgeStressDesc":"Regardez votre niveau de stress et des idées pour les prochains jours.","bridgeResetDesc":"Une page calme quand le bruit, la lumière ou les gens deviennent trop pesants.","discTitle":"À savoir :","discText":"C’est un exercice à faire soi-même, pas un traitement, et il ne convient pas à tout le monde. En cas de douleur à la poitrine ou de gêne respiratoire nouvelle ou forte, demandez tout de suite une aide médicale. Si la panique ou l’anxiété revient souvent, parlez-en à un professionnel.","faqTitle":"Questions fréquentes","faq1Q":"Comment la technique 5-4-3-2-1 aide-t-elle en cas d’anxiété ?","faq1A":"Nommer ce que l’on voit, touche, entend, sent et goûte déplace l’attention des inquiétudes vers ce qui nous entoure. Beaucoup trouvent cela apaisant, mais cela ne marche pas pour tout le monde et ne soigne pas le trouble panique.","faq2Q":"Qu’est-ce que la respiration à deux inspirations et une longue expiration ?","faq2A":"On inspire deux fois par le nez, puis on expire longuement une fois. Dans une étude de 2023, les personnes qui l’ont faite cinq minutes par jour pendant un mois ont signalé une meilleure humeur que celles qui pratiquaient la méditation de pleine conscience. Arrêtez si la tête vous tourne.","faq3Q":"Peut-on l’utiliser en cas de dissociation ou de souvenir traumatique ?","faq3A":"Elle est souvent enseignée en thérapie pour ces moments et peut aider à remarquer où l’on est. Si cela arrive souvent ou vous fait peur, consultez un professionnel formé au trauma.","faq4Q":"Ma voix ou mes données sont-elles enregistrées ?","faq4A":"Ni micro ni caméra ne sont utilisés, et ce que vous cochez reste dans ce navigateur. Le site compte les visites et les clics avec Google Analytics.","refTitle":"Références","storyBtn":"Enregistrer l’image"},
    pt: {"kicker":"EXERCÍCIO DOS SENTIDOS 5-4-3-2-1","heroLead":"Procure, passo a passo, coisas que você consegue ver, tocar, ouvir, cheirar e provar. Isso pode ajudar a levar a atenção dos pensamentos ansiosos para o que está ao seu redor.","stage1Desc":"Perceba o gosto na boca ou engula uma vez devagar. Depois puxe o ar duas vezes pelo nariz e solte em uma expiração longa.","sighInstrReady":"Toque em iniciar e acompanhe a respiração. Pare se sentir tontura.","compBadge":"EXERCÍCIO CONCLUÍDO","compTitle":"Você terminou os cinco passos","compDesc":"Perceba como está se sentindo agora. Se ficou um pouco mais calmo, já basta. Se nada mudou, tudo bem: descanse, repita ou converse com alguém de confiança.","bridgeStressDesc":"Veja seu nível de estresse e ideias para os próximos dias.","bridgeResetDesc":"Uma página tranquila para quando barulho, luz ou pessoas são demais.","discTitle":"Atenção:","discText":"Este é um exercício de autoajuda, não um tratamento, e não funciona para todos. Procure ajuda médica imediatamente se tiver dor no peito ou falta de ar nova ou forte. Se o pânico ou a ansiedade voltarem com frequência, fale com um profissional.","faqTitle":"Perguntas frequentes","faq1Q":"Como a técnica 5-4-3-2-1 ajuda na ansiedade?","faq1A":"Dizer o que você vê, toca, ouve, cheira e prova leva a atenção das preocupações para o que está ao redor. Muita gente se acalma, mas não funciona para todos e não trata o transtorno de pânico.","faq2Q":"O que é a respiração com duas inspirações e uma expiração longa?","faq2A":"São duas inspirações pelo nariz e uma expiração longa. Em um estudo de 2023, quem fez isso cinco minutos por dia durante um mês relatou humor melhor do que quem praticou meditação mindfulness. Pare se sentir tontura.","faq3Q":"Serve durante uma dissociação ou gatilho de trauma?","faq3A":"É ensinada com frequência na terapia para esses momentos e pode ajudar você a perceber onde está agora. Se acontece muito ou assusta, procure um profissional com formação em trauma.","faq4Q":"Meu áudio ou meus dados são gravados?","faq4A":"Não usamos microfone nem câmera, e o que você marca fica neste navegador. O site conta visitas e cliques com o Google Analytics.","refTitle":"Referências","storyBtn":"Salvar imagem"}
  };
  Object.keys(TEXT).forEach(function (code) {
    I18N[code] = Object.assign({}, I18N.en, I18N[code], TEXT[code]);
  });

  var currentLang = 'en';
  var currentStage = 5; // 5 -> 4 -> 3 -> 2 -> 1 -> complete (0)
  var startTime = Date.now();
  var checkedState = {
    5: [false, false, false, false, false],
    4: [false, false, false, false],
    3: [false, false, false],
    2: [false, false],
    1: [false]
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

    // Cross-funnel links
    var bridgeStress = document.getElementById('bridgeStress');
    if (bridgeStress) bridgeStress.href = '/stress-check/?lang=' + encodeURIComponent(lang) + '&source=grounding_tool';
    var bridgeReset = document.getElementById('bridgeReset');
    if (bridgeReset) bridgeReset.href = '/hsp-test/reset.html?lang=' + encodeURIComponent(lang) + '&source=grounding_tool';
    var bridgeDiff = document.getElementById('bridgeDiff');
    if (bridgeDiff) bridgeDiff.href = '/portal/tools/burnout-stress-differential.html?lang=' + encodeURIComponent(lang) + '&source=grounding_tool';

    renderStage();
  }

  function renderStage() {
    var dict = I18N[currentLang] || I18N.en;
    var stageCard = document.getElementById('stageCard');
    var completeCard = document.getElementById('completeCard');
    var prevBtn = document.getElementById('prevBtn');
    var nextBtn = document.getElementById('nextBtn');

    if (currentStage === 0) {
      // Completed state
      stageCard.hidden = true;
      completeCard.hidden = false;
      document.querySelectorAll('.step-indicator').forEach(function (el) {
        el.classList.remove('active');
        el.classList.add('completed');
      });
      if (typeof gtag === 'function') {
        gtag('event', 'grounding_session_complete', {
          tool_name: '54321_grounding',
          duration_seconds: Math.round((Date.now() - startTime) / 1000)
        });
      }
      return;
    }

    stageCard.hidden = false;
    completeCard.hidden = true;

    // Update progress steps
    for (var s = 5; s >= 1; s--) {
      var ind = document.getElementById('stepInd' + s);
      if (!ind) continue;
      ind.classList.remove('active', 'completed');
      if (s > currentStage) {
        ind.classList.add('completed');
      } else if (s === currentStage) {
        ind.classList.add('active');
      }
    }

    // Set stage texts
    var iconMap = { 5: '👁️', 4: '✋', 3: '👂', 2: '👃', 1: '👅' };
    document.getElementById('stageIcon').textContent = iconMap[currentStage];
    document.getElementById('stageTitle').textContent = dict['stage' + currentStage + 'Title'];
    document.getElementById('stageDesc').textContent = dict['stage' + currentStage + 'Desc'];

    // Render items list
    var list = document.getElementById('itemsList');
    list.innerHTML = '';
    var itemCount = currentStage;
    var allChecked = true;

    for (var i = 0; i < itemCount; i++) {
      var isChecked = checkedState[currentStage][i];
      if (!isChecked) allChecked = false;

      var item = document.createElement('div');
      item.className = 'check-item' + (isChecked ? ' checked' : '');
      item.setAttribute('data-idx', i);

      var box = document.createElement('div');
      box.className = 'check-box';
      box.textContent = isChecked ? '✓' : '';

      var text = document.createElement('div');
      text.className = 'check-text';
      text.textContent = dict['s' + currentStage + 'Item' + (i + 1)];

      item.appendChild(box);
      item.appendChild(text);
      list.appendChild(item);
    }

    // Sigh guide visibility for Stage 1
    var sighBox = document.getElementById('sighBox');
    if (sighBox) {
      sighBox.hidden = (currentStage !== 1);
    }

    // Buttons
    prevBtn.disabled = (currentStage === 5);
    if (currentStage === 1) {
      nextBtn.textContent = dict.finishBtn;
    } else {
      nextBtn.textContent = dict.nextBtn;
    }
  }

  function handleItemClick(e) {
    var item = e.target.closest('.check-item');
    if (!item) return;
    var idx = parseInt(item.getAttribute('data-idx'), 10);
    checkedState[currentStage][idx] = !checkedState[currentStage][idx];

    // Gentle tactile vibration on supported mobile devices
    if (navigator.vibrate) {
      navigator.vibrate(20);
    }

    if (typeof gtag === 'function' && checkedState[currentStage][idx]) {
      gtag('event', 'grounding_item_checked', {
        event_category: 'grounding_exercise',
        stage: currentStage,
        item_index: idx
      });
    }

    renderStage();
  }

  function goNext() {
    // If not all items checked, auto-check them to keep friction low
    for (var i = 0; i < currentStage; i++) {
      checkedState[currentStage][i] = true;
    }

    var fromStage = currentStage;
    if (currentStage > 1) {
      currentStage--;
    } else {
      currentStage = 0; // complete
    }
    renderStage();

    if (typeof gtag === 'function') {
      if (currentStage === 0) {
        var durationSec = Math.round((Date.now() - startTime) / 1000);
        gtag('event', 'grounding_complete', {
          event_category: 'grounding_exercise',
          duration_seconds: durationSec,
          language: currentLang
        });
      } else {
        gtag('event', 'grounding_step_next', {
          event_category: 'grounding_exercise',
          from_step: fromStage,
          to_step: currentStage,
          language: currentLang
        });
      }
    }
  }

  function goPrev() {
    if (currentStage < 5 && currentStage > 0) {
      currentStage++;
      renderStage();
    }
  }

  function runCyclicSigh() {
    if (typeof gtag === 'function') {
      gtag('event', 'grounding_sigh_start', {
        event_category: 'grounding_exercise',
        language: currentLang
      });
    }
    var dict = I18N[currentLang] || I18N.en;
    var instr = document.getElementById('sighInstruction');
    var fill = document.getElementById('sighTimerFill');
    var btn = document.getElementById('startSighBtn');
    btn.disabled = true;

    // Phase 1: Inhale 4s + 1s top-up = 5s
    instr.textContent = dict.sighInstr1;
    fill.style.transition = 'width 5s ease-in-out';
    fill.style.width = '100%';

    setTimeout(function () {
      // Phase 2: Long Exhale 6s
      instr.textContent = dict.sighInstr2;
      fill.style.transition = 'width 6s linear';
      fill.style.width = '0%';

      setTimeout(function () {
        instr.textContent = "✓ " + dict.compBadge;
        btn.disabled = false;
        checkedState[1][0] = true;
        renderStage();
      }, 6100);
    }, 5100);
  }

  function resetSession() {
    currentStage = 5;
    startTime = Date.now();
    for (var s = 5; s >= 1; s--) {
      for (var i = 0; i < s; i++) {
        checkedState[s][i] = false;
      }
    }
    renderStage();
  }

  function getShareText() {
    var dict = I18N[currentLang] || I18N.en;
    var duration = Math.round((Date.now() - startTime) / 1000);
    var mins = Math.floor(duration / 60);
    var secs = duration % 60;
    var timeStr = mins + ":" + (secs < 10 ? "0" : "") + secs;

    return "🌿 " + dict.heroTitle + "\n" + "5-4-3-2-1 ✓ " + timeStr + "\n" + window.location.origin + "/portal/tools/grounding-exercise.html?lang=" + currentLang;
  }

  function copyLog() {
    var text = getShareText();
    var dict = I18N[currentLang] || I18N.en;
    if (typeof gtag === 'function') {
      gtag('event', 'grounding_share', {
        event_category: 'grounding_exercise',
        method: 'copy'
      });
    }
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

  function shareLog() {
    var text = getShareText();
    if (typeof gtag === 'function') {
      gtag('event', 'grounding_share', {
        event_category: 'grounding_exercise',
        method: 'native_share'
      });
    }
    if (navigator.share) {
      navigator.share({
        title: "DopaBrain 5-4-3-2-1 Grounding Session",
        text: text,
        url: window.location.origin + "/portal/tools/grounding-exercise.html?lang=" + currentLang
      }).catch(function (e) { if (!e || e.name !== 'AbortError') copyLog(); });
    } else {
      copyLog();
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    try {
      var initial = detectInitialLang();
      applyLanguage(initial);

      document.getElementById('langSelect').addEventListener('change', function (e) {
        applyLanguage(e.target.value);
      });

      document.getElementById('itemsList').addEventListener('click', handleItemClick);
      document.getElementById('nextBtn').addEventListener('click', goNext);
      document.getElementById('prevBtn').addEventListener('click', goPrev);
      document.getElementById('startSighBtn').addEventListener('click', runCyclicSigh);
      document.getElementById('resetBtn').addEventListener('click', resetSession);
      document.getElementById('copyBtn').addEventListener('click', copyLog);
      document.getElementById('shareBtn').addEventListener('click', shareLog);
      document.querySelectorAll('.bridge-card').forEach(function (card) {
        card.addEventListener('click', function () {
          if (typeof gtag === 'function') {
            gtag('event', 'content_cta_click', {
              event_category: 'engagement',
              page_path: location.pathname,
              target_url: card.href,
              link_id: card.id || 'bridge_card'
            });
          }
        });
      });
    } catch (err) {
      console.error('Grounding tool init error:', err);
    }
  });
})();
