/* New City & Adult Friendship 30-Day Rhythm Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "New City & Adult Friendship 30-Day Rhythm Planner | DopaBrain",
    "metaDesc": "Realized making friends after school feels 10x harder without built-in classrooms? Use friendship-science \"repeated unplanned interaction\" (1 weekly third-place anchor + low-pressure invites) locally.",
    "kicker": "SOCIAL CONNECTION • MAKING FRIENDS IN A NEW CITY PLANNER",
    "heroTitle": "New City & Adult Friendship 30-Day Rhythm Planner",
    "heroLead": "Realized making friends after school feels 10x harder without built-in classrooms? Use friendship-science \"repeated unplanned interaction\" (1 weekly third-place anchor + low-pressure invites) locally.",
    "chip1": "5 Social Barriers",
    "chip2": "30-Day Third-Place",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR ADULT FRIENDSHIP BARRIERS (1 = EASY, 5 = STUCK)",
    "step1Title": "What makes building new adult friendships feel hardest right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One recurring weekly \"third place\" I will attend 4 times in a row (100% local):",
    "ctaBtn": "Build My 30-Day Adult Friendship Rhythm",
    "resultBadge": "STEP 2 • YOUR REPEATED-CONTACT 30-DAY CONNECTION PLAN",
    "noteTitle": "My 4-Week Recurring Third Place",
    "meterLabel": "Connection Momentum",
    "scriptTitle": "Zero-Awkwardness \"Level-Up\" Coffee Invite",
    "stepsTitle": "3 Research-Backed Rules of Adult Friendship (Jeffrey Hall)",
    "stickyTitle": "Curious how your attachment style shapes opening up to new people?",
    "stickySub": "Take the free Attachment Style Test",
    "stickyBtn": "Attachment Test →",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "resetBtn": "Reset",
    "storyBtn": "Save 1080×1920 Summary Card (PNG)",
    "copyBtn": "Copy Script",
    "shareBtn": "Share Tool",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "새로운 도시·성인 친구 만들기 30일 반복 접점 플래너 | DopaBrain",
    "metaDesc": "졸업·이직·이사 후 어른이 되어 새 친구 사귀기가 너무 막막한가요? 우정 심리학의 \"반복 접점(주 1회 제3의 공간)\"과 부담 없는 초대 멘트로 30일 연결 루틴을 설계하세요.",
    "kicker": "관계 연결 · 타지·이직 후 어른의 친구 만들기 30일 루틴 플래너",
    "heroTitle": "새로운 도시·성인 친구 만들기 30일 반복 접점 플래너",
    "heroLead": "졸업·이직·이사 후 어른이 되어 새 친구 사귀기가 너무 막막한가요? 우정 심리학의 \"반복 접점(주 1회 제3의 공간)\"과 부담 없는 초대 멘트로 30일 연결 루틴을 설계하세요.",
    "chip1": "5가지 연결 장벽",
    "chip2": "30일 제3의 공간",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 성인 인간관계·새 도시 정착 장벽 점검 (1 = 수월, 5 = 막막함)",
    "step1Title": "새로운 사람과 자연스럽게 친해지기 가장 어렵게 만드는 요인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 앞으로 4주 연속 매주 같은 시간에 가 볼 \"제3의 공간\" 1곳 (100% 로컬):",
    "ctaBtn": "내 30일 성인 친구 만들기 루틴 보기",
    "resultBadge": "2단계 • 반복 접점 기반 30일 관계 형성 프로토콜",
    "noteTitle": "4주 연속 출석할 제3의 공간",
    "meterLabel": "관계 형성 모멘텀",
    "scriptTitle": "어색함 없이 다음 만남으로 이어주는 1줄 초대",
    "stepsTitle": "우정 심리학(Jeffrey Hall)이 밝힌 친밀감 3원칙",
    "stickyTitle": "새로운 사람에게 다가가는 내 애착 패턴을 2분 테스트로 알아볼까요?",
    "stickySub": "무료 2분 애착 유형 테스트 바로가기",
    "stickyBtn": "애착 유형 →",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "storyBtn": "1080×1920 요약 카드 저장 (PNG)",
    "copyBtn": "문장 복사",
    "shareBtn": "도구 공유",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "copied": "맞춤 문장을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "title": "新城市成年人交友30天重复接触规划器 | DopaBrain",
    "heroTitle": "新城市成年人交友30天重复接触规划器",
    "heroLead": "利用每周固定“第三空间”与无压力20分钟咖啡邀请，自然建立成年友谊。",
    "back": "← 心理健康实验室",
    "skip": "跳至工具",
    "langLabel": "语言：",
    "chip3": "100% 本地隐私",
    "step1Sub": "所有输入与评分 100% 仅保存在本地浏览器中。",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡 (PNG)",
    "copyBtn": "复制内容",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "自我觉察说明：",
    "discText": "本互动工具仅供日常自我觉察与科普参考，不构成临床诊断或医疗建议。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "kicker": "成年人社交 • 新城市交友 30 天节奏规划",
    "chip1": "5 大交友阻碍",
    "chip2": "30 天固定第三空间",
    "step1Badge": "第 1 步 • 检视阻碍新友谊的卡点（1 = 轻松，5 = 卡住）",
    "step1Title": "眼下是什么让成年后在新城市交朋友感觉最困难？",
    "inputLabel": "可选：我打算连续参加 4 周的每周固定“第三空间”（100% 本地）：",
    "ctaBtn": "生成 30 天交友节奏方案",
    "resultBadge": "第 2 步 • 基于重复接触的 30 天破冰计划",
    "noteTitle": "我的 4 周固定第三空间计划",
    "meterLabel": "关系推进势能",
    "scriptTitle": "零尴尬“顺便喝杯咖啡”邀约模板",
    "stepsTitle": "成年人交友的 3 条研究实证规律（Jeffrey Hall）",
    "stickyTitle": "想了解你的依恋模式如何影响结交新朋友吗？",
    "stickySub": "体验免费依恋类型测试",
    "stickyBtn": "依恋测试 →",
    "copied": "已复制邀约句！",
    "shared": "已复制链接！",
    "savedCard": "已保存 1080×1920 总结卡 (PNG)！"
  },
  "ja": {
    "title": "新しい街・大人の友達づくり30日リズム計画 | DopaBrain",
    "heroTitle": "新しい街・大人の友達づくり30日リズム計画",
    "heroLead": "週1回のサードプレイス4回連続参加と気軽な20分コーヒー誘いで繋がりを育てます。",
    "back": "← ウェルネスラボ",
    "skip": "ツールへ移動",
    "langLabel": "言語：",
    "chip3": "100% ローカル完結",
    "step1Sub": "入力内容と評価は 100% ブラウザ内にのみ保存されます。",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "コピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学的フレームワークと参考文献",
    "discTitle": "セルフケアに関するご案内：",
    "discText": "本ツールは日常のセルフチェック用であり、医学的診断や治療に代わるものではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "kicker": "大人のつながり • 新しい街での友人づくり30日プラン",
    "chip1": "5つの社交ハードル",
    "chip2": "30日サードプレイス",
    "step1Badge": "ステップ 1 • 友人づくりの壁を確認（1 = 気楽、5 = 難しい）",
    "step1Title": "今、大人になってからの新しい友人づくりで一番難しい点は何ですか？",
    "inputLabel": "任意：4週連続で通う週1回の「サードプレイス」（100%ローカル）：",
    "ctaBtn": "30日間の交流リズムを作成",
    "resultBadge": "ステップ 2 • 反復接触に基づく30日コネクション計画",
    "noteTitle": "4週連続で通うサードプレイス",
    "meterLabel": "つながり推進モメンタム",
    "scriptTitle": "気まずさゼロの「軽くお茶」お誘いフレーズ",
    "stepsTitle": "大人の友情研究に基づく3つのルール（Jeffrey Hall）",
    "stickyTitle": "愛着スタイルが新しい人間関係に与える影響を見ますか？",
    "stickySub": "無料の愛着スタイル診断を試す",
    "stickyBtn": "愛着診断 →",
    "copied": "お誘い文をコピーしました！",
    "shared": "URLをコピーしました！",
    "savedCard": "1080×1920 要約カードを保存しました！"
  },
  "es": {
    "title": "Plan de 30 Días para Hacer Amigos Adultos en una Ciudad Nueva | DopaBrain",
    "metaDesc": "¿Te mudaste a otra ciudad y cuesta pasar de saludos superficiales a amistades reales? Mide 5 bloqueos y arma un ritmo semanal en terceros lugares con calma.",
    "kicker": "CONEXIÓN SOCIAL • AMISTAD ADULTA EN CIUDAD NUEVA",
    "heroTitle": "Plan de Amistad Adulta en una Ciudad Nueva",
    "heroLead": "¿Sientes la brecha de agradar y te cuesta transformar caras conocidas en vínculos reales tras mudarte? Evalúa 5 barreras y diseña tu ritmo semanal de 30 días.",
    "chip1": "Ritmo de 30 días",
    "chip2": "Efecto Liking Gap",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • DETECTA QUÉ FRENA TU RED LOCAL (1 = POCO, 5 = MUCHO)",
    "step1Title": "¿Qué está dificultando construir vínculos nuevos en esta ciudad?",
    "step1Sub": "Tus respuestas permanecen 100% en tu navegador local.",
    "inputLabel": "Opcional: 1 tercer lugar o actividad semanal cerca de ti (club de lectura, cerámica, running — 100% local):",
    "ctaBtn": "Crear mi plan de amistad de 30 días",
    "resultBadge": "PASO 2 • TU HOJA DE RUTA DE CONEXIÓN EN TERCEROS LUGARES",
    "noteTitle": "Mi ancla semanal elegida",
    "meterLabel": "Impulso de arraigo local",
    "scriptTitle": "Guion ligero para pasar de conocido a café de 25 minutos",
    "stepsTitle": "3 hábitos basados en ciencia para crear cercanía sin forzar",
    "stickyTitle": "¿Aún dudas cómo abrir conversación tras semanas de silencio?",
    "stickySub": "Descubre el umbral real de microconexión y reduce la soledad",
    "stickyBtn": "Microconexión →",
    "skip": "Ir a la herramienta",
    "back": "← Los 220 Laboratorios",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar guion",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Guion copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
  },
  "pt": {
    "title": "Plano de 30 Dias para Fazer Amigos Adultos em Cidade Nova | DopaBrain",
    "metaDesc": "Mudou de cidade e sente dificuldade de transformar conhecidos em amizades reais? Mapeie 5 barreiras no navegador e monte uma rotina semanal em terceiros lugares.",
    "kicker": "CONEXÃO SOCIAL • AMIZADES ADULTAS EM CIDADE NOVA",
    "heroTitle": "Plano para Amizades em uma Cidade Nova",
    "heroLead": "Depois dos 25, fazer amigos sem escola ou faculdade exige repetição gentil. Audite 5 travas localmente e crie seu ritmo de 30 dias em um terceiro lugar.",
    "chip1": "Ritmo de 30 dias",
    "chip2": "Efeito Liking Gap",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA O QUE TRAVA SUA REDE LOCAL (1 = POUCO, 5 = MUITO)",
    "step1Title": "O que mais dificulta criar novos laços nessa mudança de cidade?",
    "step1Sub": "Suas escolhas ficam 100% locais no navegador — nada é enviado.",
    "inputLabel": "Opcional: 1 terceiro lugar fixo perto de você (corrida, cerâmica, clube do livro — 100% local):",
    "ctaBtn": "Montar meu plano de 30 dias",
    "resultBadge": "PASSO 2 • SEU MAPA SEMANAL DE TERCEIROS LUGARES",
    "noteTitle": "Meu ponto de encontro escolhido",
    "meterLabel": "Ritmo de conexão local",
    "scriptTitle": "Convite leve para transformar conhecido em café de 25 min",
    "stepsTitle": "3 hábitos simples de proximidade sem forçar intimidade",
    "stickyTitle": "Quer vencer a trava das primeiras conversas sem exagero?",
    "stickySub": "Teste nosso gerador de microconexões de 2 minutos",
    "stickyBtn": "Microconexão →",
    "skip": "Ir para a ferramenta",
    "back": "← Todos os 220 Laboratórios",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar roteiro",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Marcos psicológicos e referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Roteiro copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!"
  },
  "de": {
    "title": "Neue Stadt & Erwachsenen-Freundschafts-Planer (30 Tage) | DopaBrain",
    "heroTitle": "Neue Stadt & Erwachsenen-Freundschafts-Planer (30 Tage)",
    "heroLead": "Finde echte Freunde mit wöchentlichem „Drittem Ort“ und entspannten Kaffee-Einladungen.",
    "back": "← Mental-Wellness-Labor",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "chip3": "100% Privat (Lokal)",
    "step1Sub": "Deine Angaben bleiben zu 100% lokal in deinem Browser.",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der eigenen Reflexion im Alltag und ersetzt keine klinische Diagnose oder Therapie.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "kicker": "SOZIALE VERBINDUNG • FREUNDE FINDEN IN EINER NEUEN STADT",
    "chip1": "5 Kontakt-Hürden",
    "chip2": "30-Tage-Dritter-Ort",
    "step1Badge": "SCHRITT 1 • KONTAKT-BREMSEN PRÜFEN (1 = LEICHT, 5 = FESTGEFAHREN)",
    "step1Title": "Was macht neue Freundschaften als Erwachsene gerade am schwersten?",
    "inputLabel": "Optional: Ein wöchentlicher „Dritter Ort“ für 4 Besuche in Folge (100% lokal):",
    "ctaBtn": "30-Tage-Freundschaftsplan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN 30-TAGE-KONTAKTRHYTHMUS",
    "noteTitle": "Mein wöchentlicher Dritter Ort (4 Wochen)",
    "meterLabel": "Verbindungs-Momentum",
    "scriptTitle": "Lockere 20-Min-Kaffee-Einladung ohne Druck",
    "stepsTitle": "3 belegte Regeln für Freundschaften (Jeffrey Hall)",
    "stickyTitle": "Wie prägt dein Bindungsstil das Öffnen für neue Menschen?",
    "stickySub": "Kostenlosen Bindungsstil-Test machen",
    "stickyBtn": "Bindungstest →",
    "copied": "Einladung kopiert!",
    "shared": "Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!"
  },
  "fr": {
    "title": "Planificateur Amitiés Adultes & Nouvelle Ville (30 Jours) | DopaBrain",
    "heroTitle": "Planificateur Amitiés Adultes & Nouvelle Ville (30 Jours)",
    "heroLead": "Créez de vrais liens grâce à un tiers-lieu hebdomadaire et des invitations sans pression.",
    "back": "← Labo Bien-Être Mental",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "chip3": "100% Privé (Local)",
    "step1Sub": "Vos réponses restent 100% locales dans votre navigateur.",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier",
    "shareBtn": "Partager",
    "faqTitle": "Questions Fréquentes",
    "refTitle": "Cadres Psychologiques et Références",
    "discTitle": "Note d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif de réflexion personnelle, et non un diagnostic clinique ou traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "kicker": "LIENS SOCIAUX • SE FAIRE DES AMIS DANS UNE NOUVELLE VILLE",
    "chip1": "5 freins sociaux",
    "chip2": "Tiers-lieu 30 jours",
    "step1Badge": "ÉTAPE 1 • REPÉRER VOS FREINS ACTUELS (1 = FACILE, 5 = BLOQUÉ)",
    "step1Title": "Qu’est-ce qui rend les nouvelles amitiés adultes difficiles aujourd’hui ?",
    "inputLabel": "Optionnel : 1 tiers-lieu hebdomadaire à fréquenter 4 fois de suite (100% local) :",
    "ctaBtn": "Créer mon rythme de 30 jours",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE LIEN PAR CONTACT RÉPÉTÉ",
    "noteTitle": "Mon tiers-lieu récurrent sur 4 semaines",
    "meterLabel": "Élan de connexion",
    "scriptTitle": "Invitation café simple sans malaise",
    "stepsTitle": "3 règles validées de l’amitié adulte (Jeffrey Hall)",
    "stickyTitle": "Comment votre style d’attachement influence-t-il vos rencontres ?",
    "stickySub": "Faire le test gratuit Style d’Attachement",
    "stickyBtn": "Test Attachement →",
    "copied": "Invitation copiée !",
    "shared": "Lien copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !"
  },
  "ru": {
    "title": "30-дневный план поиска друзей в новом городе | DopaBrain",
    "heroTitle": "30-дневный план поиска друзей в новом городе",
    "heroLead": "Стройте взрослую дружбу через регулярное «третье место» и лёгкие приглашения на кофе.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "नए शहर में एडल्ट फ्रेंडशिप 30-दिवसीय प्लानर | DopaBrain",
    "heroTitle": "नए शहर में एडल्ट फ्रेंडशिप 30-दिवसीय प्लानर",
    "heroLead": "साप्ताहिक ग्रुप और सहज कॉफी निमंत्रण के साथ नए शहर में सच्ची दोस्ती बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Pertemanan Dewasa di Kota Baru (30 Hari) | DopaBrain",
    "heroTitle": "Perencana Pertemanan Dewasa di Kota Baru (30 Hari)",
    "heroLead": "Bangun pertemanan nyata lewat komunitas rutin mingguan dan ajakan kopi santai.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Yeni Şehir ve Yetişkin Arkadaşlığı 30 Günlük Planı | DopaBrain",
    "heroTitle": "Yeni Şehir ve Yetişkin Arkadaşlığı 30 Günlük Planı",
    "heroLead": "Haftalık düzenli mekanlar ve baskısız kahve davetleriyle gerçek dostluklar kurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "one_off_events",
    "en": "One-Off Mixers Only — Attending random single events where you never see the same faces twice",
    "ko": "일회성 모임만 참석 — 두 번 다시 못 볼 사람만 만나는 단발 모임에서 에너지만 소진함",
    "zh": "只去一次性活动 — 参加随机聚会但之后再也见不到同一批人",
    "ja": "単発イベント中心 — 1回きりの交流会で終わり同じ顔ぶれに再会しない",
    "de": "Nur Einzel-Events — Zufällige Treffen besuchen, bei denen man niemanden wiedersieht",
    "fr": "Sorties ponctuelles — Aller à des événements isolés sans jamais revoir les mêmes visages",
    "es": "Sin tercer lugar fijo — Pasar solo entre trabajo y casa sin horarios repetidos",
    "pt": "Sem terceiro lugar fixo — Rotina presa entre casa e trabalho sem encontros repetidos"
  },
  {
    "id": "waiting_to_be_invited",
    "en": "Waiting to Be Invited — Hoping others make the first move while feeling lonely at home",
    "ko": "초대 기다리기 — 먼저 말 걸기 민망해 상대가 다가오길 기다리다 집에서 외로워짐",
    "zh": "被动等别人邀约 — 期待对方先开口，自己独自在家感到孤单",
    "ja": "誘われ待ち — 相手からの誘いを待ちながら家で寂しさを感じてしまう",
    "de": "Auf Einladungen warten — Hoffen, dass andere starten, während man allein bleibt",
    "fr": "Attendre d’être invité — Espérer que l’autre fasse le premier pas tout en restant seul",
    "es": "Sesgo del Liking Gap — Creer erróneamente que agradaste menos de lo real",
    "pt": "Viés do Liking Gap — Achar que agradou menos do que realmente agradou na conversa"
  },
  {
    "id": "liking_gap_fear",
    "en": "The \"Liking Gap\" — Assuming new people liked me way less than they actually did",
    "ko": "호감 격차 착각 — 상대가 나를 좋아한 것보다 훨씬 낮게 평가해 연락을 포기함",
    "zh": "“好感偏差”错觉 — 总低估新朋友在聊天后对自己的喜欢程度",
    "ja": "ライキング・ギャップ — 初対面の人が思っている以上に好感を持ったことを過小評価する",
    "de": "Der „Liking Gap“ — Unterschätzen, wie sympathisch man neuen Bekannten wirklich war",
    "fr": "Biais du « Liking Gap » — Croire qu’on a moins plu après une discussion que ce qui est réel",
    "es": "Miedo al primer mensaje — Esperar a que los demás propongan el café",
    "pt": "Trava no primeiro convite — Esperar sempre que a outra pessoa chame primeiro"
  },
  {
    "id": "big_hangout_pressure",
    "en": "Heavy Invite Pressure — Thinking an invite must be an elaborate dinner instead of a 20-min coffee",
    "ko": "거창한 약속 부담 — 가벼운 커피 20분 대신 거창한 식사·주말 약속만 떠올림",
    "zh": "邀约压力过大 — 以为约人必须吃正式大餐，而不是轻松的 20 分钟咖啡",
    "ja": "大げさな約束の思い込み — 20分のお茶ではなく立派な食事に誘うべきだと構えてしまう",
    "de": "Großer Einladungsdruck — Denken, es brauche ein großes Abendessen statt 20 Min. Kaffee",
    "fr": "Pression de la grande sortie — Croire qu’il faut un dîner complet plutôt qu’un café de 20 min",
    "es": "Cansancio tras la jornada — Llegar sin batería social al final del día",
    "pt": "Cansaço pós-trabalho — Chegar à noite sem bateria social para sair de casa"
  },
  {
    "id": "quitting_week_2",
    "en": "Quitting After Visit 1 — Stopping a class or club before familiarity kicks in on Week 4",
    "ko": "1회차 포기 — 얼굴이 익기 시작하는 3~4주 차 전에 어색해서 그만둠",
    "zh": "去一两次就放弃 — 没等到第 4 周产生自然熟络感就停止参加",
    "ja": "1〜2回で離脱 — 4週目ごろに生まれる自然な親近感の前に通うのをやめてしまう",
    "de": "Nach Besuch 1 aufgeben — Aufhören, bevor ab Woche 4 Vertrautheit entsteht",
    "fr": "Arrêter après 1 visite — Abandonner un club avant que la familiarité ne naisse à la semaine 4",
    "es": "Comparación con viejos amigos — Esperar intimidad de 10 años en semanas",
    "pt": "Comparar com amigos antigos — Cobrar em semanas uma intimidade de anos"
  }
];

  var TIERS = {
  "low": {
    "enT": "New-City Isolation — Pick ONE Weekly Recurring Group & Commit to 4 Visits Before Judging",
    "koT": "초기 정착 고립감 — 매주 같은 사람이 오는 모임 1곳을 골라 \"4주 연속 출석\"만 약속하세요",
    "enD": "Friendship research (Jeffrey Hall; Boothby’s \"Liking Gap\") shows adult friendships require ~50 shared hours of casual proximity—and people consistently like you MORE after chatting than your anxious brain assumes.",
    "koD": "우정 심리학(Jeffrey Hall)과 호감 격차 연구에 따르면 성인 우정은 우연한 반복 접촉(약 50시간)에서 자라며, 대화 후 상대는 내가 생각하는 것보다 나를 훨씬 더 호의적으로 기억합니다.",
    "enS": "\"Hey [Name], loved chatting after class today—there’s a great coffee spot around the corner, want to grab a quick cup after next Tuesday’s session?\"",
    "koS": "\"오늘 모임에서 이야기 너무 반가웠어요! 다음 주 끝날 때 근처 카페에서 20분만 가볍게 커피 한 잔 하실래요?\"",
    "enL": [
      "Choose 1 recurring weekly group (running, climbing, book club, language exchange, volunteering) and show up 4 weeks straight—mere familiarity melts awkwardness.",
      "Keep first invites tiny and anchored to the existing event (\"coffee right after class\" beats \"free Saturday?\").",
      "Remember the Liking Gap: assume they enjoyed talking to you and send the warm follow-up text!"
    ],
    "koL": [
      "매주 같은 얼굴을 보는 정기 모임(러닝·독서·운동·언어교환·봉사) 1곳을 골라 딱 4주만 연속 출석하세요.",
      "첫 제안은 거창한 주말 약속 대신 모임 직후 \"근처에서 20분 커피\"처럼 가볍게 연결하세요.",
      "호감 격차를 기억하세요: 상대도 나를 반가워했을 가능성이 높으니 먼저 따뜻한 연락을 보내 보세요."
    ],
    "zhT": "新城市孤岛期 — 选 1 个每周固定社群，连续出现 4 次再评价",
    "jaT": "新しい街での孤立期 — 週1の固定グループを1つ選び、まず4回連続で通おう",
    "deT": "Neu-in-der-Stadt-Isolation — EINE wöchentliche Gruppe wählen & 4× hingehen",
    "frT": "Isolement d’arrivée — Choisir UN groupe hebdomadaire et tenir 4 visites",
    "zhD": "人际研究（Jeffrey Hall；Boothby“好感偏差”）表明：成年友谊需要约 50 小时轻松共处，且人们聊天后对你的好感往往高于你焦虑时的猜测。",
    "jaD": "友情研究（Jeffrey Hall／BoothbyのLiking Gap）では、大人の友情には約50時間の気楽な共有時間が必要であり、相手はあなたの予想以上に好感を持っていると示されています。",
    "deD": "Forschung (Jeffrey Hall; Boothby „Liking Gap“) zeigt: Erwachsenen-Freundschaft braucht ca. 50 lockere Stunden – und andere mögen Sie meist mehr, als Sie vermuten.",
    "frD": "Les recherches (Jeffrey Hall ; biais du Liking Gap) montrent qu’une amitié demande ~50 h de proximité détendue, et qu’on vous apprécie plus que vous ne le pensez.",
    "zhS": "“嗨 [名字]，今天课后聊得很开心！拐角有家不错的咖啡店，下周二结束后一起喝一杯吗？”",
    "jaS": "「〇〇さん、今日のクラス後のお話楽しかったです！角にいいカフェがあるので、来週火曜の後に軽く1杯どうですか？」",
    "deS": "„Hey [Name], das Gespräch nach dem Kurs war super – nächste Woche kurz auf einen Kaffee um die Ecke?“",
    "frS": "« Salut [Prénom], j’ai adoré discuter après le cours aujourd’hui — ça te dit un rapide café mardi prochain juste après ? »",
    "zhL": [
      "只选 1 个每周固定团体（跑团、攀岩、读书会、语言交换或公益）并连续去满 4 周，熟悉感会自然消融尴尬。",
      "把第一次邀约缩小并绑定在原有活动后（“下课顺便喝杯咖啡”远胜于“周六有空吗”）。",
      "记住好感偏差：默认对方也很开心和你聊天，大方发一条温暖跟进消息。"
    ],
    "jaL": [
      "週1回のグループを1つだけ選び（運動・読書・語学・ボランティア等）、まず4週連続で顔を出す。",
      "最初の誘いは小さく既存の予定に紐づける（「終わったらコーヒー」は「土曜空いてる？」より気楽）。",
      "Liking Gapを思い出し、相手も会話を喜んでくれた前提で軽くメッセージを送る。"
    ],
    "deL": [
      "Eine wöchentliche Gruppe wählen (Laufen, Klettern, Buchclub, Ehrenamt) und 4 Wochen bleiben.",
      "Erste Einladung winzig halten und direkt ans Treffen koppeln („Kaffee danach?“).",
      "An den Liking Gap denken: Davon ausgehen, dass das Gespräch gefallen hat, und kurz schreiben."
    ],
    "frL": [
      "Choisissez 1 groupe hebdomadaire (sport, lecture, langue, bénévolat) et tenez 4 semaines.",
      "Gardez la première invitation légère et liée à la séance (« un café juste après ? »).",
      "Rappelez-vous le Liking Gap : supposez que l’échange leur a plu et envoyez un petit message."
    ],
    "esT": "Aislamiento por mudanza — Instala 1 tercer lugar semanal y regla de 4 repeticiones",
    "esD": "La sociología muestra que la amistad adulta nace de la proximidad repetida no planificada (~50 horas para amistad casual). No necesitas brillar; solo ir al mismo horario cuatro semanas seguidas.",
    "esS": "\"Me gustó mucho charlar contigo hoy. Si quieres, la semana próxima podemos tomar un café rápido de 25 minutos antes de la clase.\"",
    "esL": [
      "Elige 1 actividad presencial recurrente en mismo día y hora por 4 semanas (sin cambiar de grupo cada vez).",
      "Llega 7 minutos antes y quédate 5 minutos después: es la ventana exacta de charlas espontáneas.",
      "Recuerda el Liking Gap: casi todos sobreestiman qué tan incómodos resultaron y subestiman cuánto cayeron bien."
    ],
    "ptT": "Isolamento pós-mudança — Escolha 1 terceiro lugar fixo por 4 semanas",
    "ptD": "Estudos de proximidade mostram que amizades adultas surgem de encontros repetidos sem pressão (~50h até virar amizade leve). Você não precisa brilhar na primeira noite — basta aparecer no mesmo horário.",
    "ptS": "\"Curti muito nossa conversa hoje! Na semana que vem topa um café rápido de 25 min antes do encontro?\"",
    "ptL": [
      "Feche 1 atividade presencial recorrente no mesmo dia e horário por 4 semanas seguidas.",
      "Chegue 7 minutos antes e fique 5 minutos depois: é nessa janela que surgem as melhores conversas.",
      "Lembre do Liking Gap: as pessoas gostam mais de você do que sua autocrítica faz parecer."
    ]
  },
  "mid": {
    "enT": "Building Familiarity — Turn One Regular Acquaintance Into a 20-Min Coffee Invite",
    "koT": "얼굴 익힘 단계 — 자주 보는 지인 1명에게 20분 커피 제안을 건네 볼 타이밍입니다",
    "enD": "You are showing up in good spaces; bridging one conversation outside the group unlocks real friendship.",
    "koD": "좋은 공간에 잘 출석하고 있습니다. 모임 밖 20분 커피 1번이 지인을 친구로 바꿔 줍니다.",
    "enS": "\"Familiarity opens the door; one tiny low-pressure invite walks through it.\"",
    "koS": "\"반복 출석이 문을 열고, 20분짜리 가벼운 초대 한 번이 친구로 이어진다.\"",
    "enL": [
      "Ask one curious follow-up question remembering something they mentioned last week.",
      "Host a casual 3-person coffee or walk.",
      "Keep nurturing 1–2 long-distance old friends alongside new locals."
    ],
    "koL": [
      "지난주 상대가 했던 이야기를 기억해 가벼운 안부 질문을 건네 보세요.",
      "2~3명이 가볍게 산책하거나 커피 마시는 소모임을 열어 보세요.",
      "새로운 지역 친구와 더불어 오래된 원거리 친구와도 가끔 통화를 이어 가세요."
    ],
    "zhT": "熟悉感建立中 — 把 1 位熟面孔升级为 20 分钟咖啡小聚",
    "jaT": "親近感が育つ段階 — 顔見知り1人を20分のコーヒーへ誘ってみよう",
    "deT": "Wachsende Vertrautheit — Eine Bekanntschaft auf 20 Min. Kaffee einladen",
    "frT": "Familiarité en cours — Inviter une connaissance régulière pour 20 min de café",
    "zhD": "你已经出现在稳定的场域里了；把其中一次群内聊天延伸到活动外，就是真正友谊的起点。",
    "jaD": "良い場所に通えています。グループ内の会話を1つだけ外の世界へつなげると一気に親しくなります。",
    "deD": "Sie sind bereits in guten Kreisen präsent; ein einzelner Schritt über die Gruppe hinaus öffnet echte Freundschaft.",
    "frD": "Vous fréquentez déjà les bons lieux ; prolonger une seule conversation hors du groupe crée le déclic.",
    "zhS": "“熟悉感打开了门，一次轻松低压力的小邀约就能跨进去。”",
    "jaS": "「顔見知りが扉を開き、気負わない小さなお誘いが一歩目を踏み出す。」",
    "deS": "„Vertrautheit öffnet die Tür; eine kleine Einladung ohne Druck geht hindurch.“",
    "frS": "« La familiarité ouvre la porte ; une petite invitation sans pression la franchit. »",
    "zhL": [
      "记住对方上周提过的一件小事，这周顺着它多问一句关心。",
      "发起一次轻松的 3 人咖啡或饭后散步。",
      "结交本地新朋友的同时，也保持与 1–2 位老友的联系。"
    ],
    "jaL": [
      "先週相手が話していた話題を覚えていて、今週ひとつ質問してみる。",
      "気楽な3人でのコーヒーや散歩を企画してみる。",
      "地元の新しい縁と並行して、遠方の旧友1〜2人ともつながりを保つ。"
    ],
    "deL": [
      "Eine neugierige Rückfrage stellen zu etwas, das letzte Woche erwähnt wurde.",
      "Einen lockeren Kaffee oder Spaziergang zu dritt anregen.",
      "Neben neuen Kontakten auch 1–2 alte Freunde weiter pflegen."
    ],
    "frL": [
      "Posez une question sur un détail mentionné la semaine précédente.",
      "Proposez un café ou une marche décontractée à trois.",
      "Continuez à nourrir 1 ou 2 amitiés de longue date en parallèle."
    ],
    "esT": "Contacto esporádico — Da el salto a microinvitaciones con inicio y fin",
    "esD": "Ya coincides con gente agradable, pero falta un puente de baja presión hacia fuera del grupo.",
    "esS": "\"Voy a probar la cafetería de la esquina el sábado a las 10:30, avísame si te apuntas media horita.\"",
    "esL": [
      "Haz invitaciones con horario acotado (\"café de 25 min\"): reduce la fricción en adultos ocupados.",
      "Guarda en notas 1 detalle de cada conocido (mascota, barrio, libro) para retomarlo naturalmente.",
      "Alterna días activos con tardes en casa para cuidar tu energía."
    ],
    "ptT": "Bons contatos soltos — Crie convites curtos com hora para acabar",
    "ptD": "Você já encontra gente legal, mas ainda falta uma ponte leve para sair do grupo para o café.",
    "ptS": "\"Vou testar aquela padaria nova no sábado às 10h30 por uns 30 min — se estiver por perto, aparece lá!\"",
    "ptL": [
      "Use convites com duração fechada (\"café de 25 min\") para diminuir a resistência de agendas adultas.",
      "Anote 1 detalhe simples de quem você conheceu para puxar assunto natural na semana seguinte.",
      "Respeite seu ritmo introvertido: 1 saída bem escolhida vale mais que 4 eventos cansativos."
    ]
  },
  "high": {
    "enT": "Thriving Social Roots — Consistent, Warm Community Rhythm",
    "koT": "따뜻한 관계 뿌리내림 — 건강한 지역 커뮤니티 리듬을 잘 가꾸고 있습니다",
    "enD": "You have built reliable third-place rhythms and genuine reciprocal warmth.",
    "koD": "꾸준한 반복 접점과 따뜻한 상호 교류로 든든한 관계망을 만들어 가고 있습니다.",
    "enS": "\"Community grows one small repeated hello at a time.\"",
    "koS": "\"공동체는 거창한 이벤트가 아니라 매주 반복되는 작은 인사에서 자란다.\"",
    "enL": [
      "Welcome newcomers in your recurring groups.",
      "Keep small low-pressure rituals on the calendar.",
      "Enjoy the genuine roots you’ve grown."
    ],
    "koL": [
      "모임에 새로 온 분에게 먼저 반갑게 인사를 건네 보세요.",
      "부담 없는 소소한 정기 만남을 캘린더에 유지하세요.",
      "스스로 키워낸 든든한 관계의 뿌리를 기쁘게 누리세요."
    ],
    "zhT": "扎根成长的社交圈 — 稳定而温暖的本地支持网络",
    "jaT": "心地よく根づいた交流リズム — 温かなコミュニティが育っています",
    "deT": "Starke soziale Wurzeln — Verlässlicher, warmer Gemeinschaftsrhythmus",
    "frT": "Racines sociales solides — Un rythme communautaire chaleureux",
    "zhD": "你已经建立起稳定的第三空间习惯与真诚的双向社交连结。",
    "jaD": "頼れるサードプレイスと、お互いを気遣い合える温かな人間関係がしっかり育っています。",
    "deD": "Sie haben verlässliche Orte der Begegnung und echte gegenseitige Wärme aufgebaut.",
    "frD": "Vous avez bâti des repères fiables et des échanges réciproques sincères.",
    "zhS": "“社群是一次次微小却重复的问候慢慢长出来的。”",
    "jaS": "「コミュニティは、小さな繰り返しの挨拶から少しずつ育っていく。」",
    "deS": "„Gemeinschaft wächst aus vielen kleinen, wiederkehrenden Hallos.“",
    "frS": "« Une communauté grandit un petit bonjour répété à la fois. »",
    "zhL": [
      "在固定社群里主动欢迎刚来的新面孔。",
      "把轻松低压力的小聚留在日常日历里。",
      "好好享受你亲手扎下的这片人际根基。"
    ],
    "jaL": [
      "通っているグループで新しく来た人に自分から声をかけてみる。",
      "無理のない小さな集まりをカレンダーに保ち続ける。",
      "自分で育てた心地よい人とのつながりを大切にする。"
    ],
    "deL": [
      "Neue Gesichter in Ihren festen Gruppen herzlich willkommen heißen.",
      "Kleine, unkomplizierte Rituale im Kalender bewahren.",
      "Die gewachsenen Wurzeln genießen."
    ],
    "frL": [
      "Accueillez chaleureusement les nouveaux venus dans vos groupes.",
      "Gardez de petits rituels simples au calendrier.",
      "Savourez les liens durables que vous avez créés."
    ],
    "esT": "Buena base de arraigo — Profundiza 2 vínculos prometedores",
    "esD": "Ya construiste presencia local constante. Ahora toca pasar de charlas grupales a pequeños planes de 2 o 3 personas.",
    "esS": "\"Estamos armando una caminata tranquila el domingo por la mañana, ¿te vienes?\"",
    "esL": [
      "Invita a 2 personas que se llevarían bien entre sí para quitar presión de mano a mano.",
      "Acepta invitaciones pequeñas aunque no sean tu plan favorito al inicio.",
      "Mantén viva la cadencia semanal durante este primer semestre."
    ],
    "ptT": "Boa rede inicial — Aprofunde 2 ou 3 conexões mais afinadas",
    "ptD": "Você já tem presença na cidade. Agora vale transformar conhecidos frequentes em planos pequenos.",
    "ptS": "\"Vou dar uma volta no parque domingo de manhã com mais uma amiga, bora junto?\"",
    "ptL": [
      "Reúna 2 pessoas com gostos parecidos para criar microgrupos sem peso.",
      "Aceite convites curtos no começo para ganhar familiaridade.",
      "Mantenha seu terceiro lugar fixo nos primeiros 6 meses."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_adult_friendship_plan_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function pickTier(tier, suffix) {
    return (tier && (tier[state.lang + suffix] || tier['en' + suffix])) || '';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "adult_friendship_plan_complete", {
        tool_slug: "new-city-adult-friendship-plan",
        result_band: band,
        locale: state.lang
      });
    }
  }

  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    AXES.forEach(function (ax) {
      var row = document.createElement('div');
      row.className = 'axis-row';
      var head = document.createElement('div');
      head.className = 'axis-head';
      var lbl = document.createElement('label');
      lbl.setAttribute('for', 'ax-' + ax.id);
      lbl.textContent = ax[state.lang] || ax.en;
      var val = document.createElement('span');
      val.className = 'axis-val';
      val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl);
      head.appendChild(val);

      var inp = document.createElement('input');
      inp.type = 'range';
      inp.min = '1';
      inp.max = '5';
      inp.value = String(state.vals[ax.id]);
      inp.id = 'ax-' + ax.id;
      inp.className = 'axis-range';
      inp.addEventListener('input', function () {
        state.vals[ax.id] = Number(inp.value);
        val.textContent = inp.value + ' / 5';
        saveLocal();
      });
      row.appendChild(head);
      row.appendChild(inp);
      wrap.appendChild(row);
    });
  }

  function compute() {
    var sum = 0;
    AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 38 ? 'low' : pct < 70 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }

  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute();

    document.getElementById('verdictTitle').textContent = pickTier(res.tier, 'T');
    document.getElementById('verdictDesc').textContent = pickTier(res.tier, 'D');
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = pickTier(res.tier, 'S');

    var nb = document.getElementById('noteBox');
    var no = document.getElementById('noteOut');
    if (state.note) {
      no.textContent = state.note;
      nb.hidden = false;
    } else {
      no.textContent = '';
      nb.hidden = true;
    }

    var ul = document.getElementById('actionList');
    ul.textContent = '';
    (pickTier(res.tier, 'L') || []).forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });

    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(res.band);
  }

  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {}
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals);
      if (typeof p.note === 'string') state.note = p.note;
    } catch (_) {}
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
    buildAxes();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
  }

  function showToast(msg) {
    var toast = document.getElementById('statusToast');
    if (toast) toast.textContent = msg;
  }

  function init() {
    state.lang = detectLang();
    loadLocal();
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
    var ni = document.getElementById('noteInput');
    if (ni && state.note) ni.value = state.note;

    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      AXES.forEach(function (a) { state.vals[a.id] = 3; });
      state.note = '';
      if (ni) ni.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true;
      buildAxes();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('scriptOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = "https://dopabrain.com/portal/tools/new-city-adult-friendship-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "new-city-adult-friendship-plan",
        filename: 'dopabrain-new-city-adult-friendship-plan-card.png',
        badge: "SOCIAL CONNECTION • MAKING FRIENDS IN A NEW CITY PLANNER",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#8b5cf6",
        accent2: "#ec4899"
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
