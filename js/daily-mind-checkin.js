/**
 * DopaBrain Daily 60-Second Mind Check-In & Personalized Wellness Router
 * 12-language localization, private local 7-day streak sparkline, dynamic 3-tool routing, 1080x1920 story card.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'daily_mind_checkin_v1';
  var SUPPORTED = ['en', 'ko', 'zh', 'hi', 'ru', 'ja', 'es', 'pt', 'id', 'tr', 'de', 'fr'];
  var FRICTION_IDS = ['overthinking', 'burnout', 'social_hurt', 'task_freeze', 'sleepless', 'relationship'];

  var ROUTES = {
    overthinking: [
      { url: '/portal/tools/racing-mind-bedtime-worry-shelf.html', icon: '🌙', en: ["Bedtime Racing-Mind Worry Shelf & Sleep Shuffle","Write bedtime worries down for 10 AM tomorrow, then picture unrelated things for 90 seconds"], ko: ["취침 잡생각 선반 & 90초 인지 셔플","떠오르는 걱정을 내일 10시 칸에 적어 두고, 서로 상관없는 장면을 90초 동안 떠올려 보세요"], zh: ["睡前思绪寄存架与90秒认知洗牌助眠器","把睡前的担心写下来，留到明天上午10点，再用90秒想象互不相关的画面"], hi: ["सोने से पहले चिंता शेल्फ़ और 90-सेकंड कॉग्निटिव शफ़ल","सोने से पहले की चिंताएँ कल सुबह 10 बजे के लिए लिख दें, फिर 90 सेकंड तक अलग-अलग चीज़ों की कल्पना करें"], ru: ["Полка тревог перед сном и 90-секундный когнитивный шаффл","Запишите тревожные мысли на завтра, на 10 утра, и 90 секунд представляйте не связанные между собой вещи"], ja: ["就寝前の思考棚＆90秒認知シャッフル安眠ツール","寝る前の心配を明日10時の棚に書いておき、90秒間、関係のないものを思い浮かべます"], es: ["Estante de Preocupaciones Nocturnas y Cognitive Shuffle","Anota las preocupaciones para mañana a las 10 e imagina cosas sin relación durante 90 segundos"], pt: ["Prateleira de Preocupações Noturnas e Embaralhamento Cognitivo","Anote as preocupações para amanhã às 10h e imagine coisas sem relação por 90 segundos"], id: ["Rak Pikiran Sebelum Tidur & Cognitive Shuffle 90 Detik","Catat kekhawatiran untuk besok jam 10 pagi, lalu bayangkan hal-hal yang tidak berhubungan selama 90 detik"], tr: ["Uyku Öncesi Düşünce Rafı ve 90 Saniye Bilişsel Karıştırma","Endişelerinizi yarın saat 10 için yazın, sonra 90 saniye boyunca birbiriyle ilgisiz şeyler hayal edin"], de: ["Gedanken-Ablage vorm Schlafen & Cognitive Shuffle","Schreibe Sorgen für morgen 10 Uhr auf und stelle dir 90 Sekunden lang Dinge vor, die nichts miteinander zu tun haben"], fr: ["Étagère à Soucis du Soir & Cognitive Shuffle Sommeil","Notez vos soucis pour demain 10 h, puis imaginez pendant 90 secondes des choses sans lien entre elles"] },
      { url: '/portal/tools/grounding-exercise.html', icon: '🌿', en: ["5-4-3-2-1 Sensory Grounding Pacer","Name what you see, touch, hear, smell and taste, one step at a time"], ko: ["5-4-3-2-1 감각 그라운딩 페이서","보고 만지고 듣는 것을 하나씩 짚으며 지금으로 돌아오기"], zh: ["5-4-3-2-1 感官着陆呼吸引导","一步一步提示你看、摸、听、闻、尝"], hi: ["5-4-3-2-1 सेंसरी ग्राउंडिंग व ब्रीदिंग","जो दिखे, छुए, सुनाई दे, सूँघें और चखें, एक-एक करके बताएँ"], ru: ["Сенсорное заземление 5-4-3-2-1","Назовите по шагам, что видите, трогаете, слышите, чувствуете на запах и вкус"], ja: ["5-4-3-2-1 感覚グラウンディング","見る・触る・聞く・嗅ぐ・味わうを1つずつ確かめる"], es: ["Anclaje Sensorial 5-4-3-2-1 y Respiración","Nombra paso a paso lo que ves, tocas, oyes, hueles y saboreas"], pt: ["Aterramento Sensorial 5-4-3-2-1","Diga passo a passo o que vê, toca, ouve, cheira e saboreia"], id: ["Grounding Sensorik 5-4-3-2-1","Sebutkan satu per satu yang kamu lihat, sentuh, dengar, cium, dan rasakan"], tr: ["5-4-3-2-1 Duyusal Topraklama ve Nefes","Gördüğünüzü, dokunduğunuzu, duyduğunuzu, kokladığınızı ve tattığınızı adım adım söyleyin"], de: ["5-4-3-2-1 Sensorisches Grounding","Nenne Schritt für Schritt, was du siehst, fühlst, hörst, riechst und schmeckst"], fr: ["Ancrage Sensoriel 5-4-3-2-1 & Respiration","Nommez pas à pas ce que vous voyez, touchez, entendez, sentez et goûtez"] },
      { url: '/portal/tools/emotion-regulation-planner.html', icon: '🧭', en: ["Emotion Regulation Action Planner","Build a private now–next–later action card"], ko: ["감정 조절 행동 플래너","감정과 상황을 지금·다음·나중 행동 카드로 정리"], zh: ["情绪调节行动规划器","创建私密的现在–下一步–稍后行动卡"], hi: ["भावना नियंत्रण कार्य योजनाकार","निजी अभी–अगला–बाद में कार्य कार्ड"], ru: ["Планировщик регуляции эмоций","Личная карточка «сейчас–затем–позже»"], ja: ["感情調整アクションプランナー","非公開の「今・次・後で」行動カード"], es: ["Planificador de regulación emocional","Tarjeta privada ahora–después–más tarde"], pt: ["Planejador de regulação emocional","Cartão privado agora–depois–mais tarde"], id: ["Perencana Regulasi Emosi","Kartu pribadi sekarang–berikutnya–nanti"], tr: ["Duygu Düzenleme Planlayıcısı","Özel şimdi–sonra–daha sonra kartı"], de: ["Planer zur Emotionsregulation","Private Jetzt–Danach–Später-Karte"], fr: ["Planificateur de régulation émotionnelle","Carte privée maintenant–ensuite–plus tard"] }
    ],
    burnout: [
      { url: '/portal/tools/burnout-stress-differential.html', icon: '🔥', en: ["Burnout vs. Stress Differential Audit","Distinguish acute overload from chronic burnout exhaustion and unlock a recovery roadmap"], ko: ["번아웃 vs 스트레스 감별 진단","일시적 스트레스와 만성 번아웃을 정밀 구분하고 맞춤 회복 로드맵을 받으세요"], zh: ["职业倦怠与压力鉴别自查","区分短期高压与慢性倦怠枯竭，获取分阶段恢复指南"], hi: ["बर्नआउट बनाम स्ट्रेस अंतर ऑडिट","अल्पकालिक तनाव और दीर्घकालिक बर्नआउट में अंतर जानें व रिकवरी रोडमैप पाएं।"], ru: ["Дифференциальный аудит: выгорание vs стресс","Отделите острый стресс от хронического выгорания и получите пошаговый план восстановления"], ja: ["バーンアウト vs ストレス鑑別","一時的ストレスと慢性的な燃え尽きを見極め、回復ロードマップを作成します"], es: ["Diagnóstico Diferencial: Burnout vs. Estrés","Distingue sobrecarga aguda de agotamiento crónico por burnout y desbloquea tu ruta de recuperación"], pt: ["Burnout vs. Estresse: Matriz Diferencial","Diferencie sobrecarga temporária de burnout crônico e receba um roteiro claro de recuperação"], id: ["Audit Diferensial Burnout vs. Stres","Bedakan beban kerja akut dari kelelahan burnout kronis beserta peta jalan pemulihan"], tr: ["Tükenmişlik ve Stres Ayrım Denetimi","Geçici stres ile kronik tükenmişliği ayırt edin ve aşamalı toparlanma haritası alın"], de: ["Burnout vs. Stress Differenzial-Audit","Unterscheide akute Überlastung von chronischer Burnout-Erschöpfung mit Erholungs-Fahrplan"], fr: ["Différentiel Burn-out vs Stress","Distinguez surcharge passagère et épuisement chronique pour débloquer votre feuille de route"] },
      { url: '/portal/tools/cognitive-load-calculator.html', icon: '🧠', en: ["Cognitive Load & Bandwidth Calculator","Quantify open mental loops, context switches & decision fatigue to trim overload today"], ko: ["인지 부하·정신 대역폭 계산기","열려 있는 일·문맥 전환·결정 피로를 수치화해 오늘 당장 덜어낼 항목을 고릅니다"], zh: ["认知负荷与脑力带宽计算器","量化未闭环事项与决策疲劳，立刻给超载的大脑减负"], hi: ["कॉग्निटिव लोड व मेंटल बैंडविड्थ कैलकुलेटर","अधूरे कामों और मानसिक बोझ को मापें व आज ही दिमाग हल्का करें।"], ru: ["Калькулятор когнитивной нагрузки","Оцените количество открытых задач и переключений, чтобы разгрузить голову уже сегодня"], ja: ["認知負荷・脳メモリ計算機","未処理タスクや判断疲れを可視化し、今日手放すべき負荷を特定します"], es: ["Calculadora de Carga Cognitiva","Cuantifica pendientes abiertos, cambios de contexto y fatiga mental para descargar tu mente hoy"], pt: ["Calculadora de Carga Cognitiva","Quantifique pendências abertas e trocas de contexto para aliviar a sobrecarga mental hoje"], id: ["Kalkulator Beban Kognitif & Fokus","Ukur tanggungan terbuka dan kelelahan keputusan agar pikiran langsung terasa lebih ringan"], tr: ["Bilişsel Yük ve Zihin Bant Genişliği Ölçer","Açık zihinsel döngüleri ve karar yorgunluğunu ölçerek bugün yükünüzü hemen hafifletin"], de: ["Cognitive-Load- & Bandbreiten-Rechner","Messe offene mentale Schleifen und Kontextwechsel, um deinen Kopf heute sofort zu entlasten"], fr: ["Calculateur de Charge Cognitive","Quantifiez vos boucles ouvertes et changements de contexte pour alléger votre charge mentale"] },
      { url: '/stress-check/', icon: '🌿', en: ["Stress Level Check","Measure your stress level"], ko: ["스트레스 레벨 체크","당신의 스트레스 측정하기"], zh: ["压力水平检查","测量您的压力水平"], hi: ["स्ट्रेस स्तर जांच","अपने तनाव को मापें"], ru: ["Проверка уровня стресса","Измерьте уровень стресса"], ja: ["ストレスレベルチェック","あなたの ストレスレベルを測定"], es: ["Comprobador de Nivel de Estrés","Mide tu nivel de estrés"], pt: ["Verificador de Nível de Estresse","Meça seu nível de estresse"], id: ["Pemeriksa Tingkat Stres","Ukur tingkat stres Anda"], tr: ["Stres Seviyesi Kontrolü","Stres seviyenizi ölçün"], de: ["Stressabbau-Check","Messen Sie Ihren Stresslevel"], fr: ["Vérificateur de Niveau de Stress","Mesurez votre niveau de stress"] }
    ],
    social_hurt: [
      { url: '/hsp-test/', icon: '🪶', en: ["HSP Sensitivity Test","Are you highly sensitive?"], ko: ["HSP 민감성 테스트","나는 고감수성자일까?"], zh: ["HSP 敏感度测试","你是高敏感人群吗？"], hi: ["HSP संवेदनशीलता परीक्षण","क्या आप अति संवेदनशील हैं?"], ru: ["Тест HSP","Вы высокочувствительный человек?"], ja: ["HSP 感受性テスト","あなたは繊細さん？"], es: ["Test de Sensibilidad HSP","¿Eres altamente sensible?"], pt: ["Teste de Sensibilidade HSP","Você é altamente sensível?"], id: ["Tes Sensitivitas HSP","Apakah kamu sangat sensitif?"], tr: ["HSP Hassasiyet Testi","Yüksek hassasiyetli misin?"], de: ["HSP-Sensibilitätstest","Bist du hochsensibel?"], fr: ["Test de Sensibilité HSP","Êtes-vous hypersensible ?"] },
      { url: '/portal/tools/boundary-script-builder.html', icon: '💬', en: ["Healthy Boundary Script Builder","Generate calm, guilt-free boundary scripts across work, family, friends & dating scenarios"], ko: ["건강한 경계선 스크립트 빌더","직장·가족·친구·연인 상황에서 죄책감 없이 정중하게 거절하는 대화문을 생성합니다"], zh: ["健康边界话术生成器","针对职场、家庭、亲密关系生成温和坚定的无愧疚拒绝模板"], hi: ["हेल्दी बाउंड्री स्क्रिप्ट बिल्डर","काम, परिवार, दोस्तों और रिश्तों के लिए शांत व अपराधबोध-मुक्त सीमा वाक्य बनाएं।"], ru: ["Конструктор фраз личных границ","Создавайте спокойные и вежливые отказы без чувства вины для работы, семьи и отношений"], ja: ["バウンダリー会話スクリプト","職場・家族・友人に罪悪感なく穏やかに線を引くフレーズを作成します"], es: ["Constructor de Guiones de Límites Sanos","Genera frases claras y sin culpa para poner límites en trabajo, familia, amistades y pareja"], pt: ["Construtor de Roteiros de Limites","Gere falas calmas e sem culpa para definir limites no trabalho, família, amigos e namoro"], id: ["Pembuat Skrip Batasan Sehat","Buat kalimat penolakan tenang tanpa rasa bersalah untuk kantor, keluarga, teman & pasangan"], tr: ["Sağlıklı Sınır Cümlesi Oluşturucu","İş, aile, arkadaş ve ilişkiler için suçluluk duymadan nazik sınır cümleleri üretin"], de: ["Gesunde-Grenzen-Skript-Builder","Erstelle ruhige, schuldfreie Abgrenzungs-Sätze für Job, Familie, Freunde und Partnerschaft"], fr: ["Générateur de Scripts de Limites Saines","Créez des phrases calmes et sans culpabilité pour poser vos limites au travail ou en famille"] },
      { url: '/portal/tools/emotion-regulation-planner.html', icon: '🧭', en: ["Emotion Regulation Action Planner","Build a private now–next–later action card"], ko: ["감정 조절 행동 플래너","감정과 상황을 지금·다음·나중 행동 카드로 정리"], zh: ["情绪调节行动规划器","创建私密的现在–下一步–稍后行动卡"], hi: ["भावना नियंत्रण कार्य योजनाकार","निजी अभी–अगला–बाद में कार्य कार्ड"], ru: ["Планировщик регуляции эмоций","Личная карточка «сейчас–затем–позже»"], ja: ["感情調整アクションプランナー","非公開の「今・次・後で」行動カード"], es: ["Planificador de regulación emocional","Tarjeta privada ahora–después–más tarde"], pt: ["Planejador de regulação emocional","Cartão privado agora–depois–mais tarde"], id: ["Perencana Regulasi Emosi","Kartu pribadi sekarang–berikutnya–nanti"], tr: ["Duygu Düzenleme Planlayıcısı","Özel şimdi–sonra–daha sonra kartı"], de: ["Planer zur Emotionsregulation","Private Jetzt–Danach–Später-Karte"], fr: ["Planificateur de régulation émotionnelle","Carte privée maintenant–ensuite–plus tard"] }
    ],
    task_freeze: [
      { url: '/pomodoro-timer/', icon: '🍅', en: ["Pomodoro Timer","Productivity boost timer"], ko: ["포모도로 타이머","생산성 향상 타이머"], zh: ["番茄工作法计时器","提高生产力的计时器"], hi: ["पोमोडोरो टाइमर","उत्पादकता बढ़ाने वाला टाइमर"], ru: ["Помидорный Таймер","Таймер повышения производительности"], ja: ["ポモドーロタイマー","生産性向上タイマー"], es: ["Temporizador Pomodoro","Temporizador de productividad"], pt: ["Cronômetro Pomodoro","Cronômetro de produtividade"], id: ["Timer Pomodoro","Timer peningkat produktivitas"], tr: ["Pomodoro Zamanlayıcı","Üretkenlik artırıcı zamanlayıcı"], de: ["Pomodoro-Timer","Produktivitäts-Boost-Timer"], fr: ["Minuteur Pomodoro","Minuteur de productivité"] },
      { url: '/portal/tools/dopamine-detox-protocol.html', icon: '📵', en: ["Dopamine Detox Protocol Planner","Design a realistic low-stimulation reset window to recover focus from endless scrolling"], ko: ["도파민 디톡스 프로토콜 플래너","쇼츠·무한 스크롤 피로에서 벗어나 집중력을 되찾는 현실적인 저자극 리셋 계획표"], zh: ["多巴胺戒断与专注重置计划","定制温和可执行的高刺激减量方案，摆脱刷屏疲劳恢复专注力"], hi: ["डोपामाइन डिटॉक्स प्रोटोकॉल प्लानर","लगातार स्क्रॉलिंग से फोकस वापस पाने के लिए व्यावहारिक लो-स्टिमुलेशन रीसेट प्लान बनाएं।"], ru: ["Планировщик дофаминового детокса","Составьте реалистичное окно снижения стимуляции, чтобы вернуть фокус после лент"], ja: ["ドーパミンデトックス設計","スマホ過刺激から集中力を取り戻す現実的なリセット計画を作ります"], es: ["Protocolo de Reset de Dopamina","Diseña una ventana realista de baja estimulación para recuperar foco tras el scroll sin fin"], pt: ["Protocolo de Detox de Dopamina","Monte uma janela realista de baixa estimulação para recuperar foco após excesso de telas"], id: ["Perencana Protokol Detoks Dopamin","Rancang jeda stimulasi rendah yang realistis untuk memulihkan fokus dari scroll tanpa henti"], tr: ["Dopamin Detoksu Protokol Planlayıcı","Sonsuz kaydırmadan sonra odağı geri kazanmak için gerçekçi bir düşük uyaran sıfırlaması kurun"], de: ["Dopamin-Detox-Protokoll-Planer","Plane ein realistisches Reiz-Fasten-Fenster, um Fokus nach Dauer-Scrollen zurückzugewinnen"], fr: ["Planificateur Détox Dopamine","Créez une fenêtre réaliste à faible stimulation pour retrouver votre focus loin des écrans"] },
      { url: '/portal/tools/decision-matrix.html', icon: '⚖️', en: ["Weighted Decision Matrix Builder","Compare complex choices by weighted priorities to end analysis paralysis cleanly"], ko: ["가중치 의사결정 매트릭스","복잡한 선택지를 핵심 기준별 가중치로 비교해 결정 마비를 깔끔하게 끝냅니다"], zh: ["加权决策矩阵生成器","按核心权重对比备选项，快速走出反复纠结与选择困难"], hi: ["वेटेड डिसीज़न मैट्रिक्स बिल्डर","अपनी प्राथमिकताओं के अनुसार विकल्पों की तुलना करें और उलझन खत्म करें।"], ru: ["Взвешенная матрица решений","Сравните сложные варианты по весу приоритетов, чтобы выйти из паралича выбора"], ja: ["重み付け意思決定マトリクス","複数の選択肢を優先度スコアで比較し、迷いをスッキリ整理します"], es: ["Matriz de Decisión Ponderada","Compara opciones complejas por prioridades ponderadas y termina con la parálisis de análisis"], pt: ["Matriz de Decisão Ponderada","Compare escolhas complexas por critérios ponderados para sair da paralisia de análise"], id: ["Matriks Keputusan Berbobot","Bandingkan pilihan rumit berdasarkan bobot prioritas untuk mengakhiri kebingungan secara tegas"], tr: ["Ağırlıklı Karar Matrisi Oluşturucu","Karmaşık seçenekleri öncelik ağırlıklarına göre kıyaslayıp analiz felcini net biçimde bitirin"], de: ["Gewichtete Entscheidungsmatrix","Vergleiche komplexe Optionen nach Prioritäten und beende endloses Grübeln klar"], fr: ["Matrice de Décision Pondérée","Comparez des choix complexes selon vos priorités pondérées pour sortir de l’indécision"] }
    ],
    sleepless: [
      { url: '/portal/tools/racing-mind-bedtime-worry-shelf.html', icon: '🌙', en: ["Bedtime Racing-Mind Worry Shelf & Sleep Shuffle","Write bedtime worries down for 10 AM tomorrow, then picture unrelated things for 90 seconds"], ko: ["취침 잡생각 선반 & 90초 인지 셔플","떠오르는 걱정을 내일 10시 칸에 적어 두고, 서로 상관없는 장면을 90초 동안 떠올려 보세요"], zh: ["睡前思绪寄存架与90秒认知洗牌助眠器","把睡前的担心写下来，留到明天上午10点，再用90秒想象互不相关的画面"], hi: ["सोने से पहले चिंता शेल्फ़ और 90-सेकंड कॉग्निटिव शफ़ल","सोने से पहले की चिंताएँ कल सुबह 10 बजे के लिए लिख दें, फिर 90 सेकंड तक अलग-अलग चीज़ों की कल्पना करें"], ru: ["Полка тревог перед сном и 90-секундный когнитивный шаффл","Запишите тревожные мысли на завтра, на 10 утра, и 90 секунд представляйте не связанные между собой вещи"], ja: ["就寝前の思考棚＆90秒認知シャッフル安眠ツール","寝る前の心配を明日10時の棚に書いておき、90秒間、関係のないものを思い浮かべます"], es: ["Estante de Preocupaciones Nocturnas y Cognitive Shuffle","Anota las preocupaciones para mañana a las 10 e imagina cosas sin relación durante 90 segundos"], pt: ["Prateleira de Preocupações Noturnas e Embaralhamento Cognitivo","Anote as preocupações para amanhã às 10h e imagine coisas sem relação por 90 segundos"], id: ["Rak Pikiran Sebelum Tidur & Cognitive Shuffle 90 Detik","Catat kekhawatiran untuk besok jam 10 pagi, lalu bayangkan hal-hal yang tidak berhubungan selama 90 detik"], tr: ["Uyku Öncesi Düşünce Rafı ve 90 Saniye Bilişsel Karıştırma","Endişelerinizi yarın saat 10 için yazın, sonra 90 saniye boyunca birbiriyle ilgisiz şeyler hayal edin"], de: ["Gedanken-Ablage vorm Schlafen & Cognitive Shuffle","Schreibe Sorgen für morgen 10 Uhr auf und stelle dir 90 Sekunden lang Dinge vor, die nichts miteinander zu tun haben"], fr: ["Étagère à Soucis du Soir & Cognitive Shuffle Sommeil","Notez vos soucis pour demain 10 h, puis imaginez pendant 90 secondes des choses sans lien entre elles"] },
      { url: '/white-noise/', icon: '🎧', en: ["White Noise Player","Focus & sleep sounds"], ko: ["백색소음 플레이어","집중/수면용 배경음"], zh: ["白噪音播放器","专注/睡眠背景音"], hi: ["व्हाइट नॉइज़ प्लेयर","फोकस और नींद की आवाज़ें"], ru: ["Белый шум","Звуки для сна и фокуса"], ja: ["ホワイトノイズプレーヤー","集中 & 睡眠用サウンド"], es: ["Reproductor Ruido Blanco","Sonidos para concentración y sueño"], pt: ["Player de Ruído Branco","Sons para foco e sono"], id: ["Pemutar White Noise","Suara fokus & tidur"], tr: ["Beyaz Gürültü Oynatıcı","Odaklanma ve uyku sesleri"], de: ["Weißes-Rauschen-Player","Fokus- & Schlafgeräusche"], fr: ["Lecteur Bruit Blanc","Sons pour la concentration et le sommeil"] },
      { url: '/portal/tools/grounding-exercise.html', icon: '🌿', en: ["5-4-3-2-1 Sensory Grounding Pacer","Name what you see, touch, hear, smell and taste, one step at a time"], ko: ["5-4-3-2-1 감각 그라운딩 페이서","보고 만지고 듣는 것을 하나씩 짚으며 지금으로 돌아오기"], zh: ["5-4-3-2-1 感官着陆呼吸引导","一步一步提示你看、摸、听、闻、尝"], hi: ["5-4-3-2-1 सेंसरी ग्राउंडिंग व ब्रीदिंग","जो दिखे, छुए, सुनाई दे, सूँघें और चखें, एक-एक करके बताएँ"], ru: ["Сенсорное заземление 5-4-3-2-1","Назовите по шагам, что видите, трогаете, слышите, чувствуете на запах и вкус"], ja: ["5-4-3-2-1 感覚グラウンディング","見る・触る・聞く・嗅ぐ・味わうを1つずつ確かめる"], es: ["Anclaje Sensorial 5-4-3-2-1 y Respiración","Nombra paso a paso lo que ves, tocas, oyes, hueles y saboreas"], pt: ["Aterramento Sensorial 5-4-3-2-1","Diga passo a passo o que vê, toca, ouve, cheira e saboreia"], id: ["Grounding Sensorik 5-4-3-2-1","Sebutkan satu per satu yang kamu lihat, sentuh, dengar, cium, dan rasakan"], tr: ["5-4-3-2-1 Duyusal Topraklama ve Nefes","Gördüğünüzü, dokunduğunuzu, duyduğunuzu, kokladığınızı ve tattığınızı adım adım söyleyin"], de: ["5-4-3-2-1 Sensorisches Grounding","Nenne Schritt für Schritt, was du siehst, fühlst, hörst, riechst und schmeckst"], fr: ["Ancrage Sensoriel 5-4-3-2-1 & Respiration","Nommez pas à pas ce que vous voyez, touchez, entendez, sentez et goûtez"] }
    ],
    relationship: [
      { url: '/attachment-style/', icon: '💞', en: ["Attachment Style","Attachment style test"], ko: ["애착 유형","애착 유형 테스트"], zh: ["依恋类型","依恋类型测试"], hi: ["अटैचमेंट स्टाइल","अटैचमेंट स्टाइल टेस्ट"], ru: ["Стиль Привязанности","Тест стиля привязанности"], ja: ["愛着スタイル","愛着スタイル診断"], es: ["Estilo de Apego","Test de estilo de apego"], pt: ["Estilo de Apego","Teste de estilo de apego"], id: ["Gaya Kelekatan","Tes gaya kelekatan"], tr: ["Bağlanma Stili","Bağlanma stili testi"], de: ["Bindungsstil","Bindungsstil-Test"], fr: ["Style d'Attachement","Test de style d'attachement"] },
      { url: '/love-language/', icon: '💌', en: ["Love Language Test","What's your love style?"], ko: ["사랑의 언어 테스트","나의 사랑 스타일은?"], zh: ["爱情语言测试","你的爱情风格是什么？"], hi: ["लव लैंग्वेज टेस्ट","आपकी प्रेम शैली क्या है?"], ru: ["Тест Языка Любви","Какой у вас стиль любви?"], ja: ["愛の言語診断","あなたの愛のスタイルは？"], es: ["Test de Lenguaje del Amor","¿Cuál es tu estilo de amor?"], pt: ["Teste de Linguagem do Amor","Qual é seu estilo de amor?"], id: ["Tes Bahasa Cinta","Apa gaya cintamu?"], tr: ["Aşk Dili Testi","Aşk stilin ne?"], de: ["Liebessprache-Test","Was ist dein Liebesstil?"], fr: ["Test de Langage Amoureux","Quel est votre style d'amour?"] },
      { url: '/portal/tools/boundary-script-builder.html', icon: '💬', en: ["Healthy Boundary Script Builder","Generate calm, guilt-free boundary scripts across work, family, friends & dating scenarios"], ko: ["건강한 경계선 스크립트 빌더","직장·가족·친구·연인 상황에서 죄책감 없이 정중하게 거절하는 대화문을 생성합니다"], zh: ["健康边界话术生成器","针对职场、家庭、亲密关系生成温和坚定的无愧疚拒绝模板"], hi: ["हेल्दी बाउंड्री स्क्रिप्ट बिल्डर","काम, परिवार, दोस्तों और रिश्तों के लिए शांत व अपराधबोध-मुक्त सीमा वाक्य बनाएं।"], ru: ["Конструктор фраз личных границ","Создавайте спокойные и вежливые отказы без чувства вины для работы, семьи и отношений"], ja: ["バウンダリー会話スクリプト","職場・家族・友人に罪悪感なく穏やかに線を引くフレーズを作成します"], es: ["Constructor de Guiones de Límites Sanos","Genera frases claras y sin culpa para poner límites en trabajo, familia, amistades y pareja"], pt: ["Construtor de Roteiros de Limites","Gere falas calmas e sem culpa para definir limites no trabalho, família, amigos e namoro"], id: ["Pembuat Skrip Batasan Sehat","Buat kalimat penolakan tenang tanpa rasa bersalah untuk kantor, keluarga, teman & pasangan"], tr: ["Sağlıklı Sınır Cümlesi Oluşturucu","İş, aile, arkadaş ve ilişkiler için suçluluk duymadan nazik sınır cümleleri üretin"], de: ["Gesunde-Grenzen-Skript-Builder","Erstelle ruhige, schuldfreie Abgrenzungs-Sätze für Job, Familie, Freunde und Partnerschaft"], fr: ["Générateur de Scripts de Limites Saines","Créez des phrases calmes et sans culpabilité pour poser vos limites au travail ou en famille"] }
    ]
  };

  var T = {
    en: {
      title: 'Daily 60-Second Mind Check-In & Wellness Router | DopaBrain',
      metaDesc: 'Free 12-language 60-second daily mental check-in with local 7-day streak tracking and personalized interactive wellness tool prescriptions.',
      skip: 'Skip to Daily Check-In', back: '← Tools Catalog', langLabel: 'Language:',
      kicker: 'DAILY 60-SECOND MIND PULSE', heroTitle: 'Daily Mind Check-In & Tool Router',
      heroLead: 'Check your energy, somatic tension, and mental clarity in 60 seconds. Track your private local streak and get matched to the exact 3 DopaBrain tools you need right now.',
      chip1: '3-Axis Daily Pulse', chip2: 'Local 7-Day Streak', chip3: '100% Private (Local)',
      step1Badge: 'STEP 1 • 3-AXIS PULSE CHECK', step1Title: 'How does your nervous system feel right now?', step1Sub: 'Slide each bar honestly from 1 (low) to 10 (high). Everything stays strictly on your device.',
      energyLabel: '⚡ Mental & Physical Energy', tensionLabel: '🔥 Somatic Stress & Tension', fogLabel: '🌫️ Brain Fog & Open Loops',
      step2Badge: 'STEP 2 • PRIMARY FRICTION TODAY', logBtn: 'Save Today’s Check-In & Route Tools', resetBtn: 'Reset',
      resultBadge: 'TODAY’S PERSONALIZED TOOLKIT', meterReadiness: 'Readiness Index', meterRecovery: 'Recovery Priority',
      rxTitle: 'Your 3-Step Matched DopaBrain Prescription',
      storyBtn: 'Save 1080×1920 Story Card (PNG)', copyBtn: 'Copy Check-In', shareBtn: 'Share Tool',
      copied: 'Daily check-in copied!', cardSaved: '1080×1920 Story Card downloaded!',
      streakSuffix: '-Day Local Check-In Streak', streakSub: 'Saved privately in this browser (last 7 check-ins shown)',
      vHigh: 'High Readiness & Clear Bandwidth', vMid: 'Moderate Load — Targeted Reset Recommended', vLow: 'Recovery-First Mode — Lighten Load Today',
      metricsTpl: 'Energy {e}/10 • Tension {t}/10 • Mental Fog {f}/10',
      frictions: {
        overthinking: ['💭 Racing Thoughts / Rumination', 'Looping worries or mental replays.'],
        burnout: ['🔥 Exhaustion / Sensory Drain', 'Feeling depleted or overstimulated.'],
        social_hurt: ['🫧 Criticism / Self-Doubt', 'Stung by feedback or feeling like a fraud.'],
        task_freeze: ['🚀 Procrastination / Task Freeze', 'Stuck starting an important task.'],
        sleepless: ['🌙 Sleep Debt / Late Scrolling', 'Tired body, wired mind at night.'],
        relationship: ['🤝 Relationship Tension', 'Triggered by silence, conflict, or boundaries.']
      },
      stickyTitle: 'Need a deeper stress breakdown?', stickySub: 'Run our full 5-category PSS-10 Stress Check in 2 minutes', stickyBtn: 'Stress Check →',
      refTitle: 'Scientific & Clinical References',
      discTitle: 'Editorial Self-Reflection Disclaimer:',
      discText: 'This daily check-in is an educational self-regulation and routing guide, not medical or psychiatric care.',
      privacy: 'Privacy Policy', terms: 'Terms'
    },
    ko: {
      title: '하루 60초 마음 체크인 & 맞춤 웰니스 라우터 | DopaBrain',
      metaDesc: '무료 12개국어 60초 일일 마음 체크인, 로컬 7일 연속 스트릭, 현재 상태에 딱 맞는 3가지 웰니스 도구 추천.',
      skip: '일일 체크인으로 이동', back: '← 도구 카탈로그', langLabel: '언어:',
      kicker: '하루 60초 마음 상태 펄스', heroTitle: '데일리 마인드 체크인 & 도구 라우터',
      heroLead: '에너지·긴장도·브레인포그 3가지 지표로 60초 만에 오늘의 컨디션을 기록하고, 지금 당장 필요한 DopaBrain 인터랙티브 도구 3가지를 찾아보세요.',
      chip1: '3축 컨디션 펄스', chip2: '로컬 7일 연속 기록', chip3: '100% 로컬 비공개',
      step1Badge: '1단계 • 3축 신경계 펄스 점검', step1Title: '지금 내 몸과 마음의 상태는 어떤가요?', step1Sub: '1(낮음)부터 10(높음)까지 솔직하게 맞춰보세요. 기록은 오직 내 기기에만 저장됩니다.',
      energyLabel: '⚡ 신체·정신 에너지', tensionLabel: '🔥 스트레스·신체 긴장', fogLabel: '🌫️ 브레인포그·열린 할 일',
      step2Badge: '2단계 • 오늘 가장 큰 마찰 선택', logBtn: '오늘 체크인 저장 & 맞춤 도구 찾기', resetBtn: '초기화',
      resultBadge: '오늘의 맞춤 웰니스 툴킷', meterReadiness: '컨디션 준비도', meterRecovery: '회복 우선순위',
      rxTitle: '지금 상태에 맞춘 3단계 추천 도구',
      storyBtn: '1080×1920 스토리 카드 저장 (PNG)', copyBtn: '체크인 요약 복사', shareBtn: '도구 공유',
      copied: '일일 체크인 요약이 복사되었습니다!', cardSaved: '1080×1920 스토리 카드가 저장되었습니다!',
      streakSuffix: '일 연속 로컬 체크인', streakSub: '브라우저 로컬에 비공개 저장됨 (최근 7회 표시)',
      vHigh: '높은 준비도 & 맑은 집중 상태', vMid: '보통 부하 — 맞춤형 짧은 리셋 권장', vLow: '회복 우선 모드 — 오늘은 부하를 줄이세요',
      metricsTpl: '에너지 {e}/10 • 신체 긴장 {t}/10 • 브레인포그 {f}/10',
      frictions: {
        overthinking: ['💭 생각 폭주 / 반추', '걱정이나 대화가 머릿속에서 반복됨.'],
        burnout: ['🔥 탈진 / 감각 소진', '에너지가 바닥나거나 자극에 지침.'],
        social_hurt: ['🫧 비판 민감 / 자기 의심', '피드백에 위축되거나 자신감이 흔들림.'],
        task_freeze: ['🚀 미루기 / 착수 마비', '중요한 일 앞에서 손이 안 떨어짐.'],
        sleepless: ['🌙 수면 부족 / 야간 스크롤', '몸은 피곤한데 밤에 잠이 안 옴.'],
        relationship: ['🤝 관계 긴장 / 경계 고민', '연락 지연·갈등·거절로 마음이 흔들림.']
      },
      stickyTitle: '더 깊은 스트레스 정밀 분석이 필요하신가요?', stickySub: '2분 만에 5개 영역 PSS-10 스트레스 체크 완료', stickyBtn: '스트레스 체크 →',
      refTitle: '과학적·임상 참고문헌',
      discTitle: '편집 및 자기성찰 안내:',
      discText: '본 일일 체크인은 교육용 자기조절 및 도구 안내 가이드이며 전문 의료·정신과 진료가 아닙니다.',
      privacy: '개인정보처리방침', terms: '이용약관'
    },
    zh: {
      title: '每日 60 秒心理打卡与个性化工具匹配 | DopaBrain',
      metaDesc: '免费12语言每日 60 秒心理状态打卡，在本地追踪 7 天连续记录，并为你匹配此刻最需要的 3 款交互式心理与减压工具。',
      skip: '跳至每日打卡', back: '← 工具目录', langLabel: '语言：',
      kicker: '每日 60 秒心理状态脉搏', heroTitle: '每日 60 秒心理打卡与工具匹配',
      heroLead: '60 秒评估精力、躯体紧绷与脑雾程度。在本地私密记录连续打卡天数，并精准匹配当下最适合你的 3 款 DopaBrain 工具。',
      chip1: '3维状态脉搏', chip2: '本地 7 天打卡记录', chip3: '100% 本地隐私',
      step1Badge: '第 1 步 • 3维神经系统状态检查', step1Title: '此刻你的身心神经系统感觉如何？', step1Sub: '在 1（低）到 10（高）之间坦诚滑动，所有数据仅留在你本机浏览器中。',
      energyLabel: '⚡ 身心精力电量', tensionLabel: '🔥 压力与躯体紧绷', fogLabel: '🌫️ 脑雾与未完成杂念',
      step2Badge: '第 2 步 • 选择今日最大卡点', logBtn: '保存今日打卡并匹配工具', resetBtn: '重置',
      resultBadge: '今日专属心理调节工具包', meterReadiness: '状态就绪度', meterRecovery: '优先恢复度',
      rxTitle: '为你匹配的 3 步 DopaBrain 调节处方',
      storyBtn: '保存 1080×1920 状态卡片 (PNG)', copyBtn: '复制打卡摘要', shareBtn: '分享工具',
      copied: '已复制每日状态打卡！', cardSaved: '已下载 1080×1920 状态卡片！',
      streakSuffix: '天本地连续打卡', streakSub: '仅私密保存在当前浏览器（显示最近 7 次记录）',
      vHigh: '高准备度与清晰精力带宽', vMid: '中等负荷 — 建议做一次定向短重置', vLow: '优先恢复模式 — 今天请主动减负',
      metricsTpl: '精力 {e}/10 • 紧绷 {t}/10 • 脑雾 {f}/10',
      frictions: {
        overthinking: ['💭 念头狂飙 / 反复反刍', '担忧或旧对话在脑中停不下来。'],
        burnout: ['🔥 耗竭 / 感官过载', '感到被掏空或被信息过度刺激。'],
        social_hurt: ['🫧 批评刺痛 / 自我怀疑', '被反馈刺伤或怀疑自己不够好。'],
        task_freeze: ['🚀 拖延 / 启动冻结', '面对重要事情迟迟无法迈出第一步。'],
        sleepless: ['🌙 睡眠负债 / 深夜刷屏', '身体疲惫但夜里大脑却异常清醒。'],
        relationship: ['🤝 关系紧张 / 边界拉扯', '因冷处理、冲突或边界模糊而触发不安。']
      },
      stickyTitle: '需要更深入的压力维度拆解？', stickySub: '2分钟完成 5 大类 PSS-10 综合压力评估', stickyBtn: '压力评估 →',
      refTitle: '科学与临床参考资料',
      discTitle: '编辑与自我反思声明：',
      discText: '本每日打卡为教育性自我调节与工具匹配助手，不提供医学或精神科诊疗服务。',
      privacy: '隐私政策', terms: '使用条款'
    },
    ja: {
      title: '毎日60秒マインドチェックイン＆ツール処方 | DopaBrain',
      metaDesc: '無料12言語の毎日60秒マインドチェックイン。ローカル7日間の連続記録と、今の状態にぴったり合う3つのセルフケアツールを提案します。',
      skip: 'チェックインへ移動', back: '← ツール一覧', langLabel: '言語:',
      kicker: '毎日60秒マインドパルス', heroTitle: '毎日60秒マインドチェックイン＆処方',
      heroLead: 'エネルギー・体の緊張・頭のもやの3軸を60秒でチェック。端末内だけの7日連続記録と、今すぐ必要なDopaBrainツール3選を受け取れます。',
      chip1: '3軸デイリーパルス', chip2: 'ローカル7日連続記録', chip3: '100% ローカル保護',
      step1Badge: 'ステップ 1 • 3軸神経系パルスチェック', step1Title: '今の心と体の神経系はどんな状態ですか？', step1Sub: '1（低い）〜10（高い）で素直に調整してください。記録は端末外へ出ません。',
      energyLabel: '⚡ 心と体のエネルギー', tensionLabel: '🔥 ストレス・身体的緊張', fogLabel: '🌫️ ブレインフォグ・頭の中の雑念',
      step2Badge: 'ステップ 2 • 今日いちばん大きい引っかかり', logBtn: '今日のチェックインを保存＆ツール処方', resetBtn: 'リセット',
      resultBadge: '今日のパーソナライズ・ツールキット', meterReadiness: 'コンディション準備度', meterRecovery: '回復優先度',
      rxTitle: 'あなたに合わせた3ステップ処方ツール',
      storyBtn: '1080×1920 ストーリーカード保存 (PNG)', copyBtn: 'チェックインをコピー', shareBtn: 'ツールを共有',
      copied: 'チェックイン要約をコピーしました！', cardSaved: '1080×1920 カードを保存しました！',
      streakSuffix: '日間のローカル連続記録', streakSub: 'ブラウザ内のみに非公開保存（直近7回を表示）',
      vHigh: '高い準備度＆クリアな集中余力', vMid: '中程度の負荷 — 短時間のリセット推奨', vLow: '回復優先モード — 今日は負荷を軽くしましょう',
      metricsTpl: 'エネルギー {e}/10 • 緊張 {t}/10 • ブレインフォグ {f}/10',
      frictions: {
        overthinking: ['💭 思考暴走 / 反芻ループ', '心配事や会話が頭の中で何度も再生される。'],
        burnout: ['🔥 消耗 / 感覚オーバーロード', '電池切れや刺激過多でぐったりしている。'],
        social_hurt: ['🫧 批判への過敏さ / 自己疑念', '指摘に傷ついたり自信が揺らいだりする。'],
        task_freeze: ['🚀 先延ばし / 着手フリーズ', '大事な用事の前で手が止まってしまう。'],
        sleepless: ['🌙 睡眠負債 / 深夜スマホ', '体は疲れているのに夜になると頭が冴える。'],
        relationship: ['🤝 対人緊張 / 境界線の迷い', '沈黙や衝突、境界線の揺れに反応している。']
      },
      stickyTitle: 'さらに詳しいストレス分析が必要ですか？', stickySub: '2分で終わる5領域PSS-10ストレスチェックへ', stickyBtn: 'ストレス診断 →',
      refTitle: '科学的・臨床リファレンス',
      discTitle: '編集・自己省察に関する免責事項：',
      discText: '本チェックインは自己調整のための教育サポートであり、医療・精神科治療に代わるものではありません。',
      privacy: 'プライバシーポリシー', terms: '利用規約'
    },
    de: {
      title: 'Täglicher 60-Sekunden-Mind-Check-In & Tool-Router | DopaBrain',
      metaDesc: 'Kostenloser 12-sprachiger 60-Sekunden-Check-In mit lokalem 7-Tage-Verlauf und passenden Wellness-Tools für deinen aktuellen Zustand.',
      skip: 'Zum Check-In springen', back: '← Tool-Katalog', langLabel: 'Sprache:',
      kicker: 'TÄGLICHER 60-SEKUNDEN-PULS', heroTitle: 'Täglicher 60-Sekunden-Mind-Check-In',
      heroLead: 'Prüfe Energie, körperliche Anspannung und mentale Klarheit in 60 Sekunden. Verfolge deinen privaten Streak lokal und erhalte genau die 3 DopaBrain-Tools, die jetzt helfen.',
      chip1: '3-Achsen-Tagespuls', chip2: 'Lokaler 7-Tage-Streak', chip3: '100 % lokal & privat',
      step1Badge: 'SCHRITT 1 • 3-ACHSEN-PULSCHECK', step1Title: 'Wie fühlt sich dein Nervensystem gerade an?', step1Sub: 'Schiebe jeden Regler ehrlich von 1 (niedrig) bis 10 (hoch). Alles bleibt streng auf deinem Gerät.',
      energyLabel: '⚡ Mentale & körperliche Energie', tensionLabel: '🔥 Somatischer Stress & Anspannung', fogLabel: '🌫️ Brain Fog & offene Schleifen',
      step2Badge: 'SCHRITT 2 • HAUPTREIBUNG HEUTE', logBtn: 'Check-In speichern & Tools anzeigen', resetBtn: 'Zurücksetzen',
      resultBadge: 'DEIN HEUTIGES TOOLKIT', meterReadiness: 'Bereitschafts-Index', meterRecovery: 'Erholungs-Priorität',
      rxTitle: 'Deine 3 passenden DopaBrain-Tools',
      storyBtn: '1080×1920 Story-Karte speichern (PNG)', copyBtn: 'Check-In kopieren', shareBtn: 'Tool teilen',
      copied: 'Check-In kopiert!', cardSaved: '1080×1920 Story-Karte heruntergeladen!',
      streakSuffix: '-Tage lokaler Check-In-Streak', streakSub: 'Privat in diesem Browser gespeichert (letzte 7 Einträge)',
      vHigh: 'Hohe Bereitschaft & klare Kapazität', vMid: 'Mittlere Last — gezielter Mini-Reset empfohlen', vLow: 'Erholungs-Modus zuerst — Last heute senken',
      metricsTpl: 'Energie {e}/10 • Anspannung {t}/10 • Brain Fog {f}/10',
      frictions: {
        overthinking: ['💭 Gedankenrasen / Grübeln', 'Endlose Sorgen- oder Gesprächswiederholungen.'],
        burnout: ['🔥 Erschöpfung / Reizüberflutung', 'Ausgelaugt oder sensorisch überladen.'],
        social_hurt: ['🫧 Kritik-Sensibilität / Selbstzweifel', 'Getroffen von Feedback oder Impostor-Gefühl.'],
        task_freeze: ['🚀 Prokrastination / Startblockade', 'Blockiert beim Anfangen einer wichtigen Aufgabe.'],
        sleepless: ['🌙 Schlafschuld / Spätes Scrollen', 'Müder Körper, überdrehter Kopf in der Nacht.'],
        relationship: ['🤝 Beziehungsspannung / Grenzen', 'Getriggert durch Funkstille, Konflikt oder Grenzen.']
      },
      stickyTitle: 'Tiefere Stress-Aufschlüsselung gewünscht?', stickySub: 'Starte den vollständigen PSS-10 Stress-Check in 2 Minuten', stickyBtn: 'Stress-Check →',
      refTitle: 'Wissenschaftliche & klinische Referenzen',
      discTitle: 'Hinweis zur Selbstreflexion:',
      discText: 'Dieser tägliche Check-In ist eine pädagogische Selbsthilfe-Orientierung und ersetzt keine medizinische oder psychiatrische Versorgung.',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen'
    },
    fr: {
      title: 'Bilan Mental Quotidien en 60s & Routeur d’Outils | DopaBrain',
      metaDesc: 'Check-in mental gratuit en 12 langues (60s) avec suivi local sur 7 jours et sélection personnalisée des 3 outils adaptés à votre état actuel.',
      skip: 'Aller au bilan quotidien', back: '← Catalogue d’outils', langLabel: 'Langue :',
      kicker: 'POULS MENTAL QUOTIDIEN 60S', heroTitle: 'Bilan Mental Quotidien en 60 Secondes',
      heroLead: 'Évaluez votre énergie, votre tension corporelle et votre clarté mentale en 60 secondes. Suivez votre série locale privée et recevez exactement les 3 outils adaptés à cet instant.',
      chip1: 'Pouls sur 3 axes', chip2: 'Série locale 7 jours', chip3: '100 % privé (local)',
      step1Badge: 'ÉTAPE 1 • BILAN RAPIDE SUR 3 AXES', step1Title: 'Comment se sent votre système nerveux en ce moment ?', step1Sub: 'Réglez chaque barre honnêtement de 1 (faible) à 10 (élevé). Tout reste strictement sur cet appareil.',
      energyLabel: '⚡ Énergie mentale & physique', tensionLabel: '🔥 Stress & tension somatique', fogLabel: '🌫️ Brouillard mental & boucles ouvertes',
      step2Badge: 'ÉTAPE 2 • FRICTION PRINCIPALE DU JOUR', logBtn: 'Enregistrer le Bilan & Outils', resetBtn: 'Réinitialiser',
      resultBadge: 'VOTRE BOÎTE À OUTILS DU JOUR', meterReadiness: 'Indice de disponibilité', meterRecovery: 'Priorité récupération',
      rxTitle: 'Votre prescription ciblée en 3 étapes',
      storyBtn: 'Enregistrer carte Story 1080×1920 (PNG)', copyBtn: 'Copier le bilan', shareBtn: 'Partager l’outil',
      copied: 'Bilan quotidien copié !', cardSaved: 'Carte Story 1080×1920 téléchargée !',
      streakSuffix: ' jours de suivi local d’affilée', streakSub: 'Enregistré en privé dans ce navigateur (7 derniers bilans)',
      vHigh: 'Haute disponibilité & esprit clair', vMid: 'Charge modérée — mini-reset ciblé conseillé', vLow: 'Priorité récupération — allégez la charge aujourd’hui',
      metricsTpl: 'Énergie {e}/10 • Tension {t}/10 • Brouillard {f}/10',
      frictions: {
        overthinking: ['💭 Pensées qui s’emballent / Rumination', 'Soucis ou dialogues en boucle dans la tête.'],
        burnout: ['🔥 Épuisement / Surcharge sensorielle', 'Sensation de vide ou de trop-plein de stimuli.'],
        social_hurt: ['🫧 Sensibilité aux critiques / Doute', 'Touché(e) par un retour ou sentiment d’illégitimité.'],
        task_freeze: ['🚀 Procrastination / Gel d’action', 'Bloqué(e) au moment de démarrer une tâche clé.'],
        sleepless: ['🌙 Dette de sommeil / Écran tardif', 'Corps fatigué mais cerveau survolté le soir.'],
        relationship: ['🤝 Tension relationnelle / Limites', 'Réactivé(e) par un silence, un conflit ou une limite.']
      },
      stickyTitle: 'Besoin d’analyser votre stress plus en détail ?', stickySub: 'Faites notre bilan complet PSS-10 en 5 catégories (2 min)', stickyBtn: 'Bilan Stress →',
      refTitle: 'Références scientifiques & cliniques',
      discTitle: 'Avertissement éditorial d’autoréflexion :',
      discText: 'Ce bilan quotidien est un outil pédagogique d’autorégulation et d’orientation, non un soin médical ou psychiatrique.',
      privacy: 'Confidentialité', terms: 'Conditions'
    },
    es: {
      title: 'Check-In Mental Diario de 60 Segundos y Rutas | DopaBrain',
      metaDesc: 'Check-in mental diario gratuito en 12 idiomas en 60 segundos con racha local de 7 días y 3 herramientas personalizadas de bienestar.',
      skip: 'Ir al check-in diario',
      back: '← Catálogo de herramientas',
      langLabel: 'Idioma:',
      kicker: 'PULSO MENTAL DIARIO DE 60 SEGUNDOS',
      heroTitle: 'Check-In Mental Diario de 60 Segundos',
      heroLead: 'Evalúa tu energía, tensión física y claridad mental en 60 segundos. Lleva tu racha local privada y recibe las 3 herramientas exactas de DopaBrain que necesitas hoy.',
      chip1: 'Pulso Diario en 3 Ejes',
      chip2: 'Racha Local 7 Días',
      chip3: '100% Privado (Local)',
      step1Badge: 'PASO 1 • PULSO DIARIO EN 3 EJES',
      step1Title: '¿Cómo se siente tu sistema nervioso ahora mismo?',
      step1Sub: 'Desliza cada barra con honestidad de 1 (bajo) a 10 (alto). Todo queda estrictamente en tu dispositivo.',
      energyLabel: '⚡ Energía Física y Mental',
      tensionLabel: '🔥 Estrés y Tensión Somática',
      fogLabel: '🌫️ Niebla Mental y Frentes Abiertos',
      step2Badge: 'PASO 2 • FRICCIÓN PRINCIPAL HOY',
      logBtn: 'Guardar Check-In y Ver Herramientas',
      resetBtn: 'Reiniciar',
      resultBadge: 'TU KIT PERSONALIZADO DE HOY',
      meterReadiness: 'Índice de Preparación',
      meterRecovery: 'Prioridad de Recuperación',
      rxTitle: 'Tu Receta DopaBrain de 3 Pasos',
      storyBtn: 'Guardar Tarjeta 1080×1920 (PNG)',
      copyBtn: 'Copiar Check-In',
      shareBtn: 'Compartir Herramienta',
      copied: '¡Check-in diario copiado!',
      cardSaved: '¡Tarjeta 1080×1920 descargada!',
      streakSuffix: ' Días de Racha Local',
      streakSub: 'Guardado en privado en este navegador (últimos 7 registros)',
      vHigh: 'Alta Disponibilidad y Claridad Mental',
      vMid: 'Carga Moderada — Reinicio Específico Recomendado',
      vLow: 'Modo Prioridad Recuperación — Aligera la Carga Hoy',
      metricsTpl: 'Energía {e}/10 • Tensión {t}/10 • Niebla Mental {f}/10',
      frictions: {
        overthinking: ['💭 Mente Acelerada / Rumiación', 'Bucles de preocupación o repeticiones mentales.'],
        burnout: ['🔥 Agotamiento / Sobrecarga Sensorial', 'Sentirse drenado o sobreestimulado.'],
        social_hurt: ['🫧 Crítica / Autoduda', 'Afectado por un comentario o sensación de fraude.'],
        task_freeze: ['🚀 Procrastinación / Parálisis', 'Bloqueado al intentar empezar una tarea clave.'],
        sleepless: ['🌙 Déficit de Sueño / Scroll Nocturno', 'Cuerpo cansado y mente hiperactiva de noche.'],
        relationship: ['🤝 Tensión Relacional', 'Activado por silencios, conflictos o límites.']
      },
      stickyTitle: '¿Necesitas un desglose más profundo del estrés?',
      stickySub: 'Haz el Test de Estrés PSS-10 de 5 áreas en 2 minutos',
      stickyBtn: 'Test de Estrés →',
      refTitle: 'Referencias Científicas y Clínicas',
      discTitle: 'Aviso Editorial de Autorreflexión:',
      discText: 'Este check-in diario es una guía educativa de autorregulación, no atención médica ni psiquiátrica.',
      privacy: 'Privacidad',
      terms: 'Términos'
    },
    pt: {
      title: 'Check-In Mental Diário de 60 Segundos e Rotas | DopaBrain',
      metaDesc: 'Check-in mental diário gratuito em 12 idiomas de 60 segundos com sequência local de 7 dias e 3 ferramentas personalizadas de bem-estar.',
      skip: 'Ir para o check-in diário',
      back: '← Catálogo de Ferramentas',
      langLabel: 'Idioma:',
      kicker: 'PULSO MENTAL DIÁRIO DE 60 SEGUNDOS',
      heroTitle: 'Check-In Mental Diário de 60 Segundos',
      heroLead: 'Avalie sua energia, tensão corporal e clareza mental em 60 segundos. Acompanhe sua sequência privada local e receba as 3 ferramentas exatas da DopaBrain para hoje.',
      chip1: 'Pulso Diário em 3 Eixos',
      chip2: 'Sequência Local 7 Dias',
      chip3: '100% Privado (Local)',
      step1Badge: 'PASSO 1 • CHECK DO PULSO EM 3 EIXOS',
      step1Title: 'Como está seu sistema nervoso agora?',
      step1Sub: 'Ajuste cada barra com sinceridade de 1 (baixo) a 10 (alto). Tudo fica salvo apenas no seu aparelho.',
      energyLabel: '⚡ Energia Física e Mental',
      tensionLabel: '🔥 Estresse e Tensão Somática',
      fogLabel: '🌫️ Névoa Mental e Pendências',
      step2Badge: 'PASSO 2 • PRINCIPAL ATRITO HOJE',
      logBtn: 'Salvar Check-In e Ver Ferramentas',
      resetBtn: 'Redefinir',
      resultBadge: 'SEU KIT PERSONALIZADO DE HOJE',
      meterReadiness: 'Índice de Prontidão',
      meterRecovery: 'Prioridade de Recuperação',
      rxTitle: 'Sua Prescrição DopaBrain em 3 Passos',
      storyBtn: 'Salvar Cartão 1080×1920 (PNG)',
      copyBtn: 'Copiar Check-In',
      shareBtn: 'Compartilhar Ferramenta',
      copied: 'Check-in diário copiado!',
      cardSaved: 'Cartão 1080×1920 baixado!',
      streakSuffix: ' Dias de Check-In Local',
      streakSub: 'Salvo com privacidade neste navegador (últimos 7 registros)',
      vHigh: 'Alta Prontidão e Clareza Mental',
      vMid: 'Carga Moderada — Reset Direcionado Recomendado',
      vLow: 'Modo Prioridade Recuperação — Alivie a Carga Hoje',
      metricsTpl: 'Energia {e}/10 • Tensão {t}/10 • Névoa Mental {f}/10',
      frictions: {
        overthinking: ['💭 Mente Acelerada / Ruminação', 'Preocupações em loop ou repetições mentais.'],
        burnout: ['🔥 Exaustão / Sobrecarga Sensorial', 'Sentindo-se esgotado ou hiperestimulado.'],
        social_hurt: ['🫧 Crítica / Autodúvida', 'Abalado por feedbacks ou sensação de fraude.'],
        task_freeze: ['🚀 Procrastinação / Travamento', 'Preso na hora de iniciar uma tarefa importante.'],
        sleepless: ['🌙 Dívida de Sono / Telas à Noite', 'Corpo cansado e mente ligada antes de dormir.'],
        relationship: ['🤝 Tensão em Relacionamentos', 'Ativado por silêncio, conflito ou limites.']
      },
      stickyTitle: 'Precisa analisar seu estresse mais a fundo?',
      stickySub: 'Faça o Teste de Estresse PSS-10 em 5 categorias em 2 min',
      stickyBtn: 'Teste de Estresse →',
      refTitle: 'Referências Científicas e Clínicas',
      discTitle: 'Aviso Editorial de Autorreflexão:',
      discText: 'Este check-in diário é um guia educativo de autorregulação, não atendimento médico ou psiquiátrico.',
      privacy: 'Privacidade',
      terms: 'Termos'
    }
  };

  var MORE = {
    ru: {"title":"Проверка самочувствия за 60 секунд | DopaBrain","metaDesc":"За минуту отметьте энергию, напряжение и ясность мыслей и получите 3 подходящих инструмента. Записи хранятся в вашем браузере.","skip":"Перейти к проверке","back":"← Инструменты","langLabel":"Язык:","kicker":"60 СЕКУНД В ДЕНЬ","heroTitle":"Проверка самочувствия за 60 секунд","heroLead":"Отметьте энергию, напряжение и ясность мыслей. Покажем три инструмента, которые подходят к сегодняшнему дню.","chip1":"3 шкалы","chip2":"Последние 7 записей","chip3":"Хранится у вас","step1Badge":"ШАГ 1 • КАК ВЫ СЕЙЧАС","step1Title":"Как вы себя чувствуете сейчас?","step1Sub":"Поставьте каждую шкалу от 1 (мало) до 10 (много). Всё остаётся на вашем устройстве.","energyLabel":"⚡ Энергия","tensionLabel":"🔥 Стресс и напряжение","fogLabel":"🌫️ Туман в голове","step2Badge":"ШАГ 2 • ЧТО МЕШАЕТ СЕГОДНЯ","logBtn":"Сохранить и показать инструменты","resetBtn":"Сбросить","resultBadge":"СЕГОДНЯ ДЛЯ ВАС","meterReadiness":"Запас сил","meterRecovery":"Нужен отдых","rxTitle":"3 инструмента на сегодня","storyBtn":"Сохранить картинку","copyBtn":"Скопировать","shareBtn":"Поделиться","copied":"Запись скопирована!","cardSaved":"Картинка сохранена!","streakSuffix":" · записей на этом устройстве","streakSub":"Хранится только в этом браузере (последние 7 записей)","vHigh":"Сил сегодня достаточно","vMid":"Средняя нагрузка — сделайте короткий перерыв","vLow":"Сегодня лучше отдохнуть и убрать лишнее","metricsTpl":"Энергия {e}/10 • Напряжение {t}/10 • Туман {f}/10","stickyTitle":"Хотите узнать о стрессе больше?","stickySub":"Короткий тест на стресс","stickyBtn":"Тест на стресс →","refTitle":"Источники","discTitle":"Обратите внимание:","discText":"Это способ заметить своё состояние, а не диагноз и не лечение. Если вам плохо почти каждый день в течение двух недель или дольше, поговорите со специалистом. При угрозе жизни звоните 112.","privacy":"Политика конфиденциальности","terms":"Условия","faq1Q":"Зачем проверять себя каждый день?","faq1A":"Когда вы называете чувство словами, с ним бывает легче справиться, а записи за несколько дней показывают, когда вам хуже. Это привычка замечать, а не лечение.","faq2Q":"Где хранятся записи за 7 дней?","faq2A":"Только в этом браузере. Оценки, даты и заметки нам не отправляются.","frictions":{"overthinking":["💭 Мысли по кругу","Тревоги и разговоры снова и снова в голове."],"burnout":["🔥 Нет сил","Истощение или слишком много шума и людей."],"social_hurt":["🫧 Критика и сомнения","Задели слова или кажется, что вы не справляетесь."],"task_freeze":["🚀 Откладываю дела","Не получается начать важное."],"sleepless":["🌙 Мало сна","Тело устало, а голова ночью не спит."],"relationship":["🤝 Напряжение в отношениях","Молчание, ссора или трудно сказать «нет»."]}},
    hi: {"title":"60 सेकंड में मन का हाल देखें | DopaBrain","metaDesc":"एक मिनट में ऊर्जा, तनाव और दिमाग़ की स्पष्टता दर्ज करें और 3 काम के टूल पाएँ। रिकॉर्ड आपके ब्राउज़र में रहता है।","skip":"चेक-इन पर जाएँ","back":"← टूल","langLabel":"भाषा:","kicker":"रोज़ 60 सेकंड","heroTitle":"60 सेकंड में मन का हाल देखें","heroLead":"ऊर्जा, तनाव और दिमाग़ की स्पष्टता दर्ज करें। हम आज के लिए तीन टूल दिखाएँगे।","chip1":"3 पैमाने","chip2":"पिछले 7 रिकॉर्ड","chip3":"आपके पास ही रहता है","step1Badge":"चरण 1 • अभी का हाल","step1Title":"अभी आपको कैसा लग रहा है?","step1Sub":"हर पैमाने को 1 (कम) से 10 (ज़्यादा) तक रखें। सब कुछ आपके डिवाइस पर ही रहता है।","energyLabel":"⚡ ऊर्जा","tensionLabel":"🔥 तनाव और खिंचाव","fogLabel":"🌫️ दिमाग़ में धुंध","step2Badge":"चरण 2 • आज सबसे ज़्यादा क्या परेशान कर रहा है","logBtn":"सेव करें और टूल देखें","resetBtn":"रीसेट करें","resultBadge":"आज आपके लिए","meterReadiness":"आज की ताक़त","meterRecovery":"आराम की ज़रूरत","rxTitle":"आज के 3 टूल","storyBtn":"तस्वीर सेव करें","copyBtn":"कॉपी करें","shareBtn":"शेयर करें","copied":"रिकॉर्ड कॉपी हो गया!","cardSaved":"तस्वीर सेव हो गई!","streakSuffix":" रिकॉर्ड इस डिवाइस पर","streakSub":"सिर्फ़ इसी ब्राउज़र में रहता है (पिछले 7 रिकॉर्ड)","vHigh":"आज ताक़त अच्छी है","vMid":"मध्यम भार — थोड़ा विराम लें","vLow":"आज आराम करें और बोझ कम करें","metricsTpl":"ऊर्जा {e}/10 • तनाव {t}/10 • धुंध {f}/10","stickyTitle":"तनाव के बारे में और जानना है?","stickySub":"छोटी सी तनाव जाँच करें","stickyBtn":"तनाव जाँच →","refTitle":"संदर्भ","discTitle":"ध्यान दें:","discText":"यह अपना हाल देखने का तरीका है, निदान या इलाज नहीं। अगर दो हफ़्ते या उससे ज़्यादा समय तक लगभग रोज़ बुरा लगे, तो विशेषज्ञ से बात करें। भारत में Tele-MANAS 14416 पर मुफ़्त, 24 घंटे मदद मिलती है। तुरंत खतरा हो तो 112 पर कॉल करें।","privacy":"गोपनीयता नीति","terms":"शर्तें","faq1Q":"रोज़ हाल देखने से क्या फ़ायदा है?","faq1A":"भावना को शब्दों में कहने से उसे संभालना आसान हो सकता है, और कुछ दिनों के रिकॉर्ड से दिखता है कि आपको कब ज़्यादा बुरा लगता है। यह ध्यान देने की आदत है, इलाज नहीं।","faq2Q":"7 दिन का रिकॉर्ड कहाँ रहता है?","faq2A":"सिर्फ़ इसी ब्राउज़र में। अंक, तारीखें और नोट हमें नहीं भेजे जाते।","frictions":{"overthinking":["💭 बार-बार वही विचार","चिंताएँ या बातें दिमाग़ में घूमती रहती हैं।"],"burnout":["🔥 थकान","ताक़त खत्म या शोर और लोग ज़्यादा लगते हैं।"],"social_hurt":["🫧 आलोचना और खुद पर शक","किसी की बात चुभी या खुद पर भरोसा कम है।"],"task_freeze":["🚀 काम टालना","ज़रूरी काम शुरू नहीं हो रहा।"],"sleepless":["🌙 नींद की कमी","शरीर थका है, पर रात में दिमाग़ जागा रहता है।"],"relationship":["🤝 रिश्ते में तनाव","चुप्पी, झगड़ा या मना करने की मुश्किल।"]}},
    id: {"title":"Cek Perasaan 60 Detik | DopaBrain","metaDesc":"Catat energi, ketegangan, dan kejernihan pikiran dalam satu menit, lalu dapatkan 3 alat yang cocok. Catatan tetap di peramban Anda.","skip":"Langsung ke cek harian","back":"← Daftar alat","langLabel":"Bahasa:","kicker":"60 DETIK SEHARI","heroTitle":"Cek Perasaan 60 Detik","heroLead":"Catat energi, ketegangan, dan kejernihan pikiran. Kami tunjukkan tiga alat yang cocok untuk hari ini.","chip1":"3 skala","chip2":"7 catatan terakhir","chip3":"Tetap di perangkat Anda","step1Badge":"LANGKAH 1 • KEADAAN SEKARANG","step1Title":"Bagaimana perasaan Anda sekarang?","step1Sub":"Geser setiap skala dari 1 (rendah) sampai 10 (tinggi). Semuanya tetap di perangkat Anda.","energyLabel":"⚡ Energi","tensionLabel":"🔥 Stres dan ketegangan","fogLabel":"🌫️ Pikiran berkabut","step2Badge":"LANGKAH 2 • YANG PALING MENGGANGGU HARI INI","logBtn":"Simpan dan lihat alat","resetBtn":"Ulang","resultBadge":"UNTUK ANDA HARI INI","meterReadiness":"Kesiapan","meterRecovery":"Kebutuhan istirahat","rxTitle":"3 alat untuk hari ini","storyBtn":"Simpan gambar","copyBtn":"Salin","shareBtn":"Bagikan","copied":"Catatan disalin!","cardSaved":"Gambar disimpan!","streakSuffix":" catatan di perangkat ini","streakSub":"Hanya disimpan di peramban ini (7 catatan terakhir)","vHigh":"Tenaga Anda cukup baik hari ini","vMid":"Beban sedang — ambil jeda singkat","vLow":"Hari ini lebih baik istirahat dan kurangi beban","metricsTpl":"Energi {e}/10 • Tegang {t}/10 • Berkabut {f}/10","stickyTitle":"Ingin tahu lebih banyak tentang stres Anda?","stickySub":"Coba tes stres singkat","stickyBtn":"Cek stres →","refTitle":"Referensi","discTitle":"Harap diperhatikan:","discText":"Ini cara untuk memperhatikan keadaan diri, bukan diagnosis atau pengobatan. Jika Anda merasa buruk hampir setiap hari selama dua minggu atau lebih, bicaralah dengan tenaga profesional. Di Indonesia, hubungi 119 lalu tekan 8 jika Anda dalam krisis.","privacy":"Kebijakan Privasi","terms":"Ketentuan","faq1Q":"Mengapa perlu cek perasaan setiap hari?","faq1A":"Menyebut perasaan dengan kata-kata bisa membuatnya lebih mudah dihadapi, dan catatan beberapa hari menunjukkan kapan Anda cenderung merasa lebih buruk. Ini kebiasaan untuk memperhatikan, bukan pengobatan.","faq2Q":"Di mana catatan 7 hari disimpan?","faq2A":"Hanya di peramban ini. Nilai, tanggal, dan catatan tidak dikirim kepada kami.","frictions":{"overthinking":["💭 Pikiran berputar","Kekhawatiran atau percakapan terus terulang."],"burnout":["🔥 Kelelahan","Tenaga habis atau suara dan orang terasa terlalu banyak."],"social_hurt":["🫧 Kritik dan ragu diri","Tersinggung oleh komentar atau merasa tidak mampu."],"task_freeze":["🚀 Menunda tugas","Sulit memulai hal penting."],"sleepless":["🌙 Kurang tidur","Badan lelah, pikiran tetap terjaga di malam hari."],"relationship":["🤝 Hubungan tegang","Didiamkan, bertengkar, atau sulit berkata tidak."]}},
    tr: {"title":"60 Saniyede Kendinizi Yoklayın | DopaBrain","metaDesc":"Bir dakikada enerjinizi, gerginliğinizi ve zihin açıklığınızı işaretleyin, size uyan 3 aracı görün. Kayıtlar tarayıcınızda kalır.","skip":"Günlük yoklamaya geç","back":"← Araçlar","langLabel":"Dil:","kicker":"GÜNDE 60 SANİYE","heroTitle":"60 Saniyede Kendinizi Yoklayın","heroLead":"Enerjinizi, gerginliğinizi ve zihin açıklığınızı işaretleyin. Bugüne uyan üç aracı gösterelim.","chip1":"3 ölçek","chip2":"Son 7 kayıt","chip3":"Cihazınızda kalır","step1Badge":"1. ADIM • ŞU ANKİ DURUM","step1Title":"Şu an nasıl hissediyorsunuz?","step1Sub":"Her ölçeği 1 (az) ile 10 (çok) arasında ayarlayın. Hepsi cihazınızda kalır.","energyLabel":"⚡ Enerji","tensionLabel":"🔥 Stres ve gerginlik","fogLabel":"🌫️ Zihin bulanıklığı","step2Badge":"2. ADIM • BUGÜN EN ÇOK NE ZORLUYOR","logBtn":"Kaydet ve araçları gör","resetBtn":"Sıfırla","resultBadge":"BUGÜN SİZİN İÇİN","meterReadiness":"Hazır olma","meterRecovery":"Dinlenme ihtiyacı","rxTitle":"Bugün için 3 araç","storyBtn":"Görseli kaydet","copyBtn":"Kopyala","shareBtn":"Paylaş","copied":"Kayıt kopyalandı!","cardSaved":"Görsel kaydedildi!","streakSuffix":" kayıt bu cihazda","streakSub":"Yalnızca bu tarayıcıda saklanır (son 7 kayıt)","vHigh":"Bugün gücünüz yerinde","vMid":"Orta düzey yük — kısa bir ara verin","vLow":"Bugün dinlenin ve yükü azaltın","metricsTpl":"Enerji {e}/10 • Gerginlik {t}/10 • Bulanıklık {f}/10","stickyTitle":"Stresiniz hakkında daha fazlası için","stickySub":"Kısa stres testini çözün","stickyBtn":"Stres testi →","refTitle":"Kaynaklar","discTitle":"Lütfen dikkat:","discText":"Bu, durumunuzu fark etmenin bir yoludur; tanı ya da tedavi değildir. İki hafta veya daha uzun süre neredeyse her gün kötü hissediyorsanız bir uzmanla görüşün. Acil tehlikede Türkiye'de 112'yi arayın.","privacy":"Gizlilik Politikası","terms":"Şartlar","faq1Q":"Her gün kendini yoklamak neye yarar?","faq1A":"Bir duyguyu sözle anlatmak onunla baş etmeyi kolaylaştırabilir, birkaç günlük kayıt da ne zaman daha kötü hissettiğinizi gösterir. Bu bir fark etme alışkanlığıdır, tedavi değildir.","faq2Q":"7 günlük kayıt nerede saklanıyor?","faq2A":"Yalnızca bu tarayıcıda. Puanlar, tarihler ve notlar bize gönderilmez.","frictions":{"overthinking":["💭 Dönüp duran düşünceler","Endişeler ya da konuşmalar tekrar tekrar akla geliyor."],"burnout":["🔥 Bitkinlik","Güç kalmadı ya da ses ve insanlar fazla geliyor."],"social_hurt":["🫧 Eleştiri ve kendinden şüphe","Bir söz kırdı ya da kendinizi yetersiz hissediyorsunuz."],"task_freeze":["🚀 İş erteleme","Önemli bir işe başlayamıyorsunuz."],"sleepless":["🌙 Uykusuzluk","Beden yorgun ama zihin gece uyanık."],"relationship":["🤝 İlişkide gerginlik","Sessizlik, tartışma ya da hayır diyememe."]}},
    ja: {"faq1Q":"毎日60秒の確認には何の意味がありますか？","faq1A":"気持ちを言葉にすると扱いやすくなることがあり、数日分の記録からつらくなりやすい時がわかります。気づくための習慣で、治療ではありません。","faq2Q":"7日間の記録はどこに保存されますか？","faq2A":"このブラウザだけに保存されます。点数、日付、メモは送信されません。"},
    es: {"faq1Q":"¿Para qué sirve revisar cómo estoy cada día?","faq1A":"Poner un sentimiento en palabras puede hacerlo más manejable, y las notas de unos días muestran cuándo sueles sentirte peor. Es un hábito para darte cuenta, no un tratamiento.","faq2Q":"¿Dónde se guarda el registro de 7 días?","faq2A":"Solo en este navegador. Puntuaciones, fechas y notas no se nos envían."},
    pt: {"faq1Q":"Para que serve ver como estou todo dia?","faq1A":"Colocar um sentimento em palavras pode deixá-lo mais fácil de lidar, e as notas de alguns dias mostram quando você costuma se sentir pior. É um hábito para perceber, não um tratamento.","faq2Q":"Onde fica o registro de 7 dias?","faq2A":"Só neste navegador. Notas, datas e anotações não são enviadas para nós."},
    de: {"faq1Q":"Was bringt ein täglicher Check von 60 Sekunden?","faq1A":"Ein Gefühl in Worte zu fassen kann den Umgang damit erleichtern, und Notizen über einige Tage zeigen, wann es dir eher schlechter geht. Es ist eine Gewohnheit zum Hinschauen, keine Behandlung.","faq2Q":"Wo werden die letzten 7 Tage gespeichert?","faq2A":"Nur in diesem Browser. Werte, Daten und Notizen werden nicht an uns gesendet."},
    fr: {"faq1Q":"À quoi sert de faire le point chaque jour ?","faq1A":"Mettre des mots sur une émotion peut aider à la gérer, et les notes de quelques jours montrent quand vous allez moins bien. C’est une habitude pour remarquer, pas un traitement.","faq2Q":"Où sont gardés les 7 derniers jours ?","faq2A":"Seulement dans ce navigateur. Notes, dates et scores ne nous sont pas envoyés."}
  };
  Object.keys(MORE).forEach(function (code) { T[code] = Object.assign({}, T.en, T[code], MORE[code]); });
  // One very bad slider must not be hidden by a good average.
  var EXTREMES = {
    en: {"vTense": "Very tense today. Calm your body first", "vTired": "Very low energy today. Rest first", "vFoggy": "Foggy head today. One thing at a time"},
    ko: {"vTense": "오늘은 긴장이 아주 높아요. 몸부터 풀어 주세요", "vTired": "오늘은 힘이 많이 없어요. 쉬는 것부터 하세요", "vFoggy": "오늘은 머리가 많이 흐려요. 한 번에 하나만 하세요"},
    ja: {"vTense": "今日は緊張がとても強めです。まず体をゆるめましょう", "vTired": "今日は元気がかなり少なめです。まず休みましょう", "vFoggy": "今日は頭がかなりぼんやりしています。一つずつ進めましょう"},
    zh: {"vTense": "今天非常紧张，先让身体放松下来", "vTired": "今天精力很低，先休息", "vFoggy": "今天脑子很乱，一次只做一件事"},
    es: {"vTense": "Hoy hay mucha tensión. Primero relaja el cuerpo", "vTired": "Hoy tienes muy poca energía. Primero descansa", "vFoggy": "Hoy tienes la mente nublada. Una cosa a la vez"},
    pt: {"vTense": "Muita tensão hoje. Primeiro relaxe o corpo", "vTired": "Muito pouca energia hoje. Primeiro descanse", "vFoggy": "Cabeça confusa hoje. Uma coisa de cada vez"},
    de: {"vTense": "Heute sehr angespannt. Entspanne zuerst den Körper", "vTired": "Heute sehr wenig Energie. Ruh dich zuerst aus", "vFoggy": "Heute viel Nebel im Kopf. Eins nach dem anderen"},
    fr: {"vTense": "Beaucoup de tension aujourd’hui. Détendez d’abord le corps", "vTired": "Très peu d’énergie aujourd’hui. Reposez-vous d’abord", "vFoggy": "L’esprit est embrumé aujourd’hui. Une chose à la fois"},
    ru: {"vTense": "Сегодня сильное напряжение. Сначала расслабьте тело", "vTired": "Сегодня очень мало сил. Сначала отдохните", "vFoggy": "Сегодня в голове туман. Делайте по одному делу"},
    hi: {"vTense": "आज तनाव बहुत ज़्यादा है। पहले शरीर को ढीला छोड़ें", "vTired": "आज ऊर्जा बहुत कम है। पहले आराम करें", "vFoggy": "आज दिमाग़ बहुत धुंधला है। एक बार में एक ही काम करें"},
    id: {"vTense": "Hari ini sangat tegang. Rilekskan tubuh dulu", "vTired": "Energi hari ini sangat rendah. Istirahat dulu", "vFoggy": "Pikiran hari ini berkabut. Kerjakan satu per satu"},
    tr: {"vTense": "Bugün gerginlik çok yüksek. Önce bedeninizi gevşetin", "vTired": "Bugün enerjiniz çok düşük. Önce dinlenin", "vFoggy": "Bugün zihniniz çok bulanık. Her seferinde tek bir iş"},
  };
  Object.keys(EXTREMES).forEach(function (code) { Object.assign(T[code], EXTREMES[code]); });

  var currentLang = 'en';
  var selectedFriction = 'overthinking';
  var hasLoggedOnce = false;

  function detectLang() {
    try {
      var p = new URLSearchParams(window.location.search).get('lang');
      if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    } catch (e) {}
    try {
      var saved = localStorage.getItem('app_language');
      if (SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }
  function dict(lang) { return T[lang] || T.en; }

  function sendSafeEvent(name) {
    if (typeof window.gtag !== 'function') return;
    try {
      window.gtag('event', name, {
        event_category: 'engagement',
        tool_slug: 'daily-mind-checkin',
        content_locale: currentLang
      });
    } catch (e) {}
  }

  function showToast(msg) {
    var old = document.getElementById('wlToast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.id = 'wlToast';
    el.className = 'wl-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    window.setTimeout(function () { if (el && el.parentNode) el.remove(); }, 2600);
  }

  function todayKey() {
    var now = new Date();
    return now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  }

  function loadHistory() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.slice(-7) : [];
    } catch (e) { return []; }
  }

  function saveEntry(readiness) {
    var hist = loadHistory();
    var day = todayKey();
    var idx = hist.findIndex(function (x) { return x && x.day === day; });
    var entry = { day: day, readiness: readiness, friction: selectedFriction };
    if (idx >= 0) hist[idx] = entry;
    else hist.push(entry);
    hist = hist.slice(-7);
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(hist)); } catch (e) {}
    return hist;
  }

  function renderFrictions() {
    var d = dict(currentLang);
    var grid = document.getElementById('frictionGrid');
    if (!grid) return;
    grid.innerHTML = '';
    FRICTION_IDS.forEach(function (id) {
      var info = (d.frictions && d.frictions[id]) || T.en.frictions[id];
      var isOn = selectedFriction === id;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toggle-card' + (isOn ? ' is-selected' : '');
      btn.setAttribute('data-friction', id);
      btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      var t1 = document.createElement('span'); t1.className = 'toggle-card-title'; t1.textContent = info[0];
      var t2 = document.createElement('span'); t2.className = 'toggle-card-desc'; t2.textContent = info[1];
      btn.appendChild(t1); btn.appendChild(t2);
      btn.addEventListener('click', function () {
        selectedFriction = id;
        renderFrictions();
      });
      grid.appendChild(btn);
    });
  }

  function syncSliders() {
    document.getElementById('energyVal').textContent = document.getElementById('energySlider').value + ' / 10';
    document.getElementById('tensionVal').textContent = document.getElementById('tensionSlider').value + ' / 10';
    document.getElementById('fogVal').textContent = document.getElementById('fogSlider').value + ' / 10';
  }

  function renderCheckin(isUserAction) {
    var d = dict(currentLang);
    var energy = parseInt(document.getElementById('energySlider').value, 10) || 6;
    var tension = parseInt(document.getElementById('tensionSlider').value, 10) || 5;
    var fog = parseInt(document.getElementById('fogSlider').value, 10) || 5;

    var readiness = Math.max(10, Math.min(100, Math.round(((energy + (11 - tension) + (11 - fog)) / 30) * 100)));
    var recovery = Math.max(10, 100 - readiness);

    var hist = isUserAction ? saveEntry(readiness) : loadHistory();
    if (hist.length === 0) hist = [{ day: todayKey(), readiness: readiness, friction: selectedFriction }];

    document.getElementById('verdictTitle').textContent = readiness < 45 ? d.vLow : tension >= 8 ? d.vTense : energy <= 3 ? d.vTired : fog >= 8 ? d.vFoggy : readiness >= 70 ? d.vHigh : d.vMid;
    document.getElementById('verdictDesc').textContent = (d.metricsTpl || T.en.metricsTpl)
      .replace('{e}', String(energy))
      .replace('{t}', String(tension))
      .replace('{f}', String(fog));
    document.getElementById('pctReadiness').textContent = readiness + '%';
    document.getElementById('barReadiness').style.width = readiness + '%';
    document.getElementById('pctRecovery').textContent = recovery + '%';
    document.getElementById('barRecovery').style.width = recovery + '%';

    document.getElementById('streakHeadline').textContent = hist.length + (d.streakSuffix || '-Day Local Check-In Streak');
    document.getElementById('streakSub').textContent = d.streakSub;

    var barsEl = document.getElementById('streakBars');
    barsEl.innerHTML = '';
    hist.forEach(function (item) {
      var bar = document.createElement('div');
      bar.className = 'streak-bar';
      bar.style.height = Math.max(10, Math.round((Number(item.readiness) || 50) * 0.56)) + 'px';
      barsEl.appendChild(bar);
    });

    var rxGrid = document.getElementById('rxGrid');
    rxGrid.innerHTML = '';
    var list = ROUTES[selectedFriction] || ROUTES.overthinking;
    list.forEach(function (item) {
      var copy = item[currentLang] || item.en;
      var a = document.createElement('a');
      a.className = 'bridge-card';
      a.setAttribute('href', item.url + '?lang=' + currentLang + '&source=daily_mind_checkin');
      var st = document.createElement('strong');
      st.textContent = item.icon + ' ' + copy[0];
      var sp = document.createElement('span');
      sp.textContent = copy[1];
      a.appendChild(st);
      a.appendChild(sp);
      rxGrid.appendChild(a);
    });

    var card = document.getElementById('resultCard');
    card.hidden = false;
    if (isUserAction) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      if (!hasLoggedOnce) {
        hasLoggedOnce = true;
        sendSafeEvent('daily_checkin_complete');
      }
    }
  }

  function resetAll() {
    document.getElementById('energySlider').value = '6';
    document.getElementById('tensionSlider').value = '5';
    document.getElementById('fogSlider').value = '5';
    selectedFriction = 'overthinking';
    syncSliders();
    renderFrictions();
    document.getElementById('resultCard').hidden = true;
    sendSafeEvent('daily_checkin_reset');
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
    document.getElementById('langSelect').value = currentLang;
    document.querySelector('[data-all-tools]')?.setAttribute('href', currentLang === 'ko' ? '/portal/' : '/portal/' + currentLang + '/');
    document.querySelector('.wl-brand-link')?.setAttribute('href', '/?lang=' + currentLang);
    document.getElementById('backLink')?.setAttribute('href', '/portal/tools/?lang=' + currentLang);
    document.querySelector('.revenue-sticky-cta')?.setAttribute('href', '/stress-check/?lang=' + currentLang + '&source=daily_checkin_sticky');
    renderFrictions();
    if (!document.getElementById('resultCard').hidden) renderCheckin(false);
  }

  function downloadCard() {
    var d = dict(currentLang);
    if (!window.DopaBrainStoryCard) return;
    var ready = parseInt(document.getElementById('pctReadiness')?.textContent || '60', 10) || 60;
    var rec = parseInt(document.getElementById('pctRecovery')?.textContent || '40', 10) || 40;
    var ok = window.DopaBrainStoryCard.downloadStoryCard({
      slug: 'daily-mind-checkin',
      badge: d.kicker,
      emoji: '🧭',
      toolName: document.querySelector('[data-i18n="heroTitle"]')?.textContent || d.heroTitle,
      headline: document.getElementById('verdictTitle')?.textContent || '',
      subtitle: document.getElementById('streakHeadline')?.textContent || '',
      accent: '#14b8a6',
      accent2: '#6366f1',
      metrics: [
        { label: d.meterReadiness, pct: ready, color: '#2dd4bf' },
        { label: d.meterRecovery, pct: rec, color: '#818cf8' }
      ],
      takeawayLabel: document.querySelector('[data-i18n="rxTitle"]')?.textContent || d.rxTitle,
      takeaway: (document.querySelector('#rxGrid strong') || {}).textContent || '',
      footerUrl: 'dopabrain.com/portal/tools/daily-mind-checkin.html'
    });
    if (ok) showToast(d.cardSaved);
  }

  function copyCheckin() {
    var d = dict(currentLang);
    var txt = [d.heroTitle, document.getElementById('verdictTitle')?.textContent || '', document.getElementById('streakHeadline')?.textContent || '', 'https://dopabrain.com/portal/tools/daily-mind-checkin.html?lang=' + currentLang].join('\n');
    SaveShare.copy(txt).then(function (ok) { if (ok) showToast(d.copied); });
  }

  function shareTool() {
    var d = dict(currentLang);
    var url = 'https://dopabrain.com/portal/tools/daily-mind-checkin.html?lang=' + currentLang;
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
    syncSliders();
    sendSafeEvent('daily_checkin_view');

    ['energySlider', 'tensionSlider', 'fogSlider'].forEach(function (id) {
      document.getElementById(id)?.addEventListener('input', syncSliders);
    });
    document.getElementById('langSelect')?.addEventListener('change', function (e) {
      var next = e.target.value;
      try { var u = new URL(window.location.href); u.searchParams.set('lang', next); window.history.replaceState({}, '', u.toString()); } catch (err) {}
      try { localStorage.setItem('app_language', next); } catch (err) {}
      applyLanguage(next);
    });
    document.getElementById('logBtn')?.addEventListener('click', function () { renderCheckin(true); });
    document.getElementById('resetBtn')?.addEventListener('click', resetAll);
    document.getElementById('storyBtn')?.addEventListener('click', downloadCard);
    document.getElementById('copyBtn')?.addEventListener('click', copyCheckin);
    document.getElementById('shareBtn')?.addEventListener('click', shareTool);
  });
})();
