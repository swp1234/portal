/* Functional Freeze & Shutdown 5-Min Thaw Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Functional Freeze & Shutdown 5-Min Thaw Planner | DopaBrain",
    "metaDesc": "Free 12-language Functional Freeze & Dissociation Thaw Planner. Recognize 5 dorsal-vagal shutdown signs locally and unlock a zero-shame 5-minute somatic micro-movement ladder.",
    "keywords": "functional freeze recovery, dorsal vagal shutdown thaw, couch paralysis coping, dissociation grounding planner, nervous system freeze reset, dopabrain",
    "kicker": "ZERO-SHAME SOMATIC THAW LADDER",
    "heroTitle": "Functional Freeze & Shutdown 5-Min Thaw Planner",
    "heroLead": "Looking \"fine\" on the outside while feeling numb, stuck on the couch, or watching hours vanish on autopilot? Rate 5 freeze signals locally to build a gentle 5-minute thaw—no willpower shaming required.",
    "chip1": "5 Shutdown Signals",
    "chip2": "5m Somatic Thaw",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK SHUTDOWN WEIGHT (1 = FLOWING, 5 = FROZEN)",
    "step1Title": "How strongly are these functional-freeze signals showing up right now?",
    "step1Sub": "Freeze is nervous-system protection, not laziness. Everything stays strictly local.",
    "inputLabel": "Optional: 1 tiny 2-minute physical motion I can try without pressure (100% local):",
    "inputPlaceholder": "Example: Sitting up, drinking half a glass of cool water, and stepping onto the balcony for 60s",
    "ctaBtn": "Build Zero-Shame 5m Thaw Plan",
    "resultBadge": "STEP 2 • YOUR GENTLE 5-MINUTE THAW LADDER",
    "noteTitle": "My Zero-Pressure Tiny First Motion",
    "meterLabel": "Nervous System Mobility Reserve",
    "scriptTitle": "Compassionate Cue to Break Freeze Shame",
    "stepsTitle": "3 Gentle Somatic Steps (Bottom-Up First)",
    "stickyTitle": "Want a guided 60-second nervous-system reset menu?",
    "stickySub": "Try gentle orienting & physiological sighs matched to shutdown",
    "stickyBtn": "Vagal Reset →",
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
    "title": "기능적 동결·해리 5분 부드러운 해동 플래너 | DopaBrain",
    "metaDesc": "겉으로는 일상생활을 하지만 속은 멍하고 소파에서 꼼짝 못 하겠나요? 5가지 기능적 동결(Functional Freeze) 신호를 비공개로 점검하고 자책 없는 5분 신체 해동 단계를 받아보세요.",
    "kicker": "자책 없는 5분 신체 해동 사다리",
    "heroTitle": "기능적 동결·셧다운 5분 해동 플래너",
    "heroLead": "해야 할 일을 알면서도 몸이 납처럼 무겁거나 무의식 스크롤로 몇 시간이 훅 지나가나요? 게으름이 아니라 신경계 보호 반응입니다. 5가지 동결 신호를 점검해 아주 작은 움직임부터 해동하세요.",
    "chip1": "5가지 동결 신호",
    "chip2": "5분 신체 해동",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 현재 동결·멍함 정도 점검 (1 = 가벼움, 5 = 단단히 굳음)",
    "step1Title": "지금 아래 기능적 동결 신호가 얼마나 크게 느껴지나요?",
    "step1Sub": "동결은 의지 부족이 아니라 과부하 차단기입니다. 모든 입력은 기기 안에만 남습니다.",
    "inputLabel": "선택: 부담 없이 시도할 아주 작은 2분 움직임 1가지 (100% 로컬):",
    "ctaBtn": "자책 없는 5분 해동 플랜 만들기",
    "resultBadge": "2단계 • 나의 5분 부드러운 해동 사다리",
    "noteTitle": "부담 없이 시작할 나의 첫 번째 미세 움직임",
    "meterLabel": "현재 신경계 가동 여유도",
    "scriptTitle": "게으름 자책을 멈추는 따뜻한 전환 문장",
    "stepsTitle": "뇌가 아니라 몸부터 부드럽게 깨우는 3단계",
    "stickyTitle": "60초 미주신경 리셋과 생리적 한숨이 필요하신가요?",
    "stickySub": "동결 상태에 맞춘 부드러운 신체 활성화 메뉴를 열어보세요",
    "stickyBtn": "미주신경 리셋 →",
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
    "title": "功能性冻结5分钟温和解冻器 | DopaBrain",
    "heroTitle": "功能性冻结解冻计划",
    "ctaBtn": "生成5分钟解冻步骤",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "機能的フリーズ 5分解凍プランナー | DopaBrain",
    "heroTitle": "機能的フリーズ解凍",
    "ctaBtn": "5分解凍プランを作成",
    "back": "← Wellness Lab"
  },
  "es": {
    "chip3": "100% privado (local)",
    "skip": "Ir a la herramienta",
    "back": "← Mental Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar Tarjeta Resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar Guion",
    "shareBtn": "Compartir",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso de autorreflexión editorial:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión; no constituye diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "copied": "¡Plan copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta resumen 1080×1920 guardada!",
    "title": "Planificador de Deshielo 5m para Bloqueo Funcional | DopaBrain",
    "metaDesc": "Reconoce 5 señales de bloqueo dorsal-vagal en local y desbloquea una escalera somática de 5 minutos sin culpa ni autoexigencia.",
    "keywords": "bloqueo funcional, paralisis en el sofa, descongelar sistema nervioso, disociacion leve, dopabrain",
    "kicker": "ESCALERA DE DESHIELO SOMÁTICO SIN CULPA",
    "heroTitle": "Deshielo 5m para Bloqueo Funcional",
    "heroLead": "¿Pareces «normal» por fuera pero te sientes entumecido/a, pegado/a al sofá o viendo pasar horas en piloto automático? Evalúa 5 señales para activar un deshielo suave de 5 minutos.",
    "chip1": "5 señales de bloqueo",
    "chip2": "Deshielo somático 5m",
    "step1Badge": "PASO 1 • MIDE EL PESO DEL BLOQUEO (1 = FLUIDO, 5 = CONGELADO)",
    "step1Title": "¿Con qué fuerza aparecen estas señales de apagado funcional ahora?",
    "step1Sub": "El bloqueo es protección del sistema nervioso, no pereza. Todo queda en tu navegador.",
    "inputLabel": "Opcional: 1 micro-movimiento físico de 2 min sin presión (100% local):",
    "inputPlaceholder": "Ejemplo: Sentarme, beber medio vaso de agua fresca y salir al balcón 60s",
    "ctaBtn": "Crear Plan de Deshielo 5m Sin Culpa",
    "resultBadge": "PASO 2 • TU ESCALERA SUAVE DE DESHIELO",
    "noteTitle": "Mi Primer Micro-Movimiento Sin Presión",
    "meterLabel": "Reserva de Movilidad Nerviosa",
    "scriptTitle": "Frase Compasiva para Cortar la Vergüenza",
    "stepsTitle": "3 Pasos Somáticos Suaves (Del Cuerpo Hacia Arriba)",
    "stickyTitle": "¿Quieres un menú guiado de 60 segundos de reseteo vagal?",
    "stickySub": "Prueba orientación suave y suspiros adaptados al bloqueo",
    "stickyBtn": "Reset vagal →"
  },
  "pt": {
    "chip3": "100% privado (local)",
    "skip": "Ir para a ferramenta",
    "back": "← Mental Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Salvar Card Resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar Script",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências Psicológicas e Científicas",
    "discTitle": "Aviso de autorreflexão editorial:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão; não substitui diagnóstico clínico nem tratamento médico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "copied": "Plano copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card resumo 1080×1920 salvo!",
    "title": "Planejador de Degelo 5m para Congelamento Funcional | DopaBrain",
    "metaDesc": "Reconheça 5 sinais de desligamento dorsal-vagal no navegador e destrave uma escada somática de 5 minutos sem culpa.",
    "keywords": "congelamento funcional, paralisia no sofa, desligamento dorsal vagal, dopabrain",
    "kicker": "ESCADA DE DEGELO SOMÁTICO SEM CULPA",
    "heroTitle": "Degelo 5m para Congelamento Funcional",
    "heroLead": "Parece “tudo bem” por fora, mas sente dormência, peso no sofá ou horas sumindo no piloto automático? Avalie 5 sinais no navegador para um degelo gentil de 5 minutos.",
    "chip1": "5 sinais de travamento",
    "chip2": "Degelo somático 5m",
    "step1Badge": "PASSO 1 • MEÇA O PESO DO CONGELAMENTO (1 = FLUINDO, 5 = TRAVADO)",
    "step1Title": "Com que força esses sinais de desligamento funcional aparecem agora?",
    "step1Sub": "Congelar é proteção do sistema nervoso, não preguiça. Tudo fica local.",
    "inputLabel": "Opcional: 1 micromovimento físico de 2 min sem pressão (100% local):",
    "inputPlaceholder": "Exemplo: Sentar na cama, beber meio copo de água fria e ir à janela por 60s",
    "ctaBtn": "Gerar Plano de Degelo 5m Sem Culpa",
    "resultBadge": "PASSO 2 • SUA ESCADA GENTIL DE DEGELO",
    "noteTitle": "Meu Primeiro Micromovimento Sem Pressão",
    "meterLabel": "Reserva de Mobilidade Nervosa",
    "scriptTitle": "Frase Compassiva Contra a Culpa",
    "stepsTitle": "3 Passos Somáticos Gentis (De Baixo Para Cima)",
    "stickyTitle": "Quer um menu guiado de 60s de reset vagal?",
    "stickySub": "Experimente orientação suave e suspiros adaptados",
    "stickyBtn": "Reset vagal →"
  },
  "de": {
    "title": "Functional-Freeze-Auftau-Planer (5m) | DopaBrain",
    "heroTitle": "Functional-Freeze-Planer",
    "ctaBtn": "5-Min-Auftauplan erstellen",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Plan de Dégel Functional Freeze (5m) | DopaBrain",
    "heroTitle": "Plan de Dégel Nerveux",
    "ctaBtn": "Créer mon plan 5 min",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "План выхода из функционального ступора | DopaBrain",
    "heroTitle": "Выход из ступора (5 мин)",
    "ctaBtn": "Создать план на 5 мин",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "फंक्शनल फ्रीज़ 5-मिनट थॉ प्लानर | DopaBrain",
    "heroTitle": "फंक्शनल फ्रीज़ प्लानर",
    "ctaBtn": "5-मिनट प्लान बनाएं",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Cairkan Functional Freeze | DopaBrain",
    "heroTitle": "Cairkan Functional Freeze",
    "ctaBtn": "Buat Rencana 5 Menit",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "İşlevsel Donma 5 Dk Çözülme Planı | DopaBrain",
    "heroTitle": "İşlevsel Donma Planı",
    "ctaBtn": "5 Dk Çözülme Planı",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "autopilot",
    "en": "Autopilot Numbness — Doing bare-minimum tasks while feeling detached or foggy inside",
    "ko": "자동조종 멍함 — 겉으로는 일상을 해내지만 속은 텅 비거나 남의 일처럼 느껴짐",
    "zh": "自动驾驶麻木 — 勉强完成最低限度任务，内心却像隔了一层雾",
    "ja": "自動操縦の麻痺 — 最低限の用事だけこなし内側は霧がかかったよう",
    "de": "Autopilot-Taubheit — Minimalprogramm abspulen, innerlich wie im Nebel",
    "fr": "Pilote automatique figé — Faire le strict minimum en se sentant détaché et embrumé",
    "es": "Entumecimiento en piloto automático — Cumplir mínimos sintiendo niebla interna",
    "pt": "Dormência no piloto automático — Fazer o mínimo sentindo nevoeiro interno"
  },
  {
    "id": "couch_lock",
    "en": "Body Heaviness / Couch Lock — Knowing what to do yet feeling glued in place",
    "ko": "몸의 납덩이감 — 할 일이 머리에 있는데 손가락 하나 까딱하기가 너무 무거움",
    "zh": "身体沉重定身 — 脑子知道该做什么，身体却像被胶水粘在原地",
    "ja": "身体の重さ・動けなさ — やるべきことは分かるのにソファから動けない",
    "de": "Körperliche Schwere / Couch-Lock — Wissen was ansteht, aber wie festgeklebt",
    "fr": "Lourdeur corporelle — Savoir quoi faire tout en se sentant collé sur place",
    "es": "Pesadez corporal / sofá — Saber qué hacer pero sentirse pegado/a al sitio",
    "pt": "Corpo pesado / preso ao sofá — Saber o que fazer e não conseguir levantar"
  },
  {
    "id": "scroll_trance",
    "en": "Numbed Scroll Trance — Losing 1–2 hours to feeds without actually enjoying them",
    "ko": "무감각 스크롤 — 재미도 없는데 화면을 내리며 1~2시간이 멍하게 사라짐",
    "zh": "麻木刷屏出神 — 毫无乐趣地刷掉 1–2 小时信息流却停不下来",
    "ja": "無感覚スクロール — 楽しくもないのにSNSで1〜2時間溶けてしまう",
    "de": "Taube Scroll-Trance — 1–2 Stunden im Feed verlieren ohne echten Spaß",
    "fr": "Transe de scroll anesthésiée — Perdre 1 à 2h sur les fils sans même aimer ça",
    "es": "Trance anestesiado — Perder 1–2 horas en feeds sin siquiera disfrutarlo",
    "pt": "Transe anestesiado de tela — Perder 1–2h em feeds sem sequer aproveitar"
  },
  {
    "id": "time_fog",
    "en": "Time & Sensory Fuzziness — Feeling slightly outside the room or losing track of hours",
    "ko": "시간·감각 흐림 — 방 안이 약간 멀게 느껴지거나 몇 시인지 감각이 흐려짐",
    "zh": "时间与感官失焦 — 像轻微游离在房间之外，不知不觉几个小时滑过",
    "ja": "時間と感覚のぼやけ — 現実感が薄く気づくと数時間経っている",
    "de": "Zeit- & Sinnes-Nebel — Leicht entrückt wirken und Stunden verlieren",
    "fr": "Flou temporel et sensoriel — Se sentir légèrement ailleurs et perdre la notion des heures",
    "es": "Niebla temporal y sensorial — Sentirse fuera del cuarto o perder la noción de la hora",
    "pt": "Névoa de tempo e ambiente — Sentir-se meio fora da sala ou perder a noção das horas"
  },
  {
    "id": "shame_loop",
    "en": "Self-Shame Spiral — Calling yourself \"lazy\" which only deepens the shutdown",
    "ko": "자책 악순환 — \"왜 이렇게 게으르지\" 자책할수록 몸이 더 굳어버림",
    "zh": "自责羞耻循环 — 骂自己“太懒”，结果把冻结关机推得更深",
    "ja": "自己嫌悪ループ — 自分を「怠け者」と責めるほど余計に動けなくなる",
    "de": "Selbstscham-Spirale — Sich „faul“ nennen, was den Freeze nur vertieft",
    "fr": "Spirale de honte — Se traiter de « paresseux », ce qui aggrave le figement",
    "es": "Espiral de autocrítica — Llamarse «vago/a», lo cual profundiza el bloqueo",
    "pt": "Espiral de vergonha — Chamar-se de “preguiçoso(a)”, aprofundando a trava"
  }
];
  var TIERS = {
  "low": {
    "enT": "Deep Dorsal Freeze — Micro-Sensory Thaw Only (Zero Big Tasks)",
    "koT": "깊은 동결 상태 — 큰 목표 금지, 미세 감각 해동부터 시작하세요",
    "enD": "Forcing productivity during deep freeze backfires because your nervous system is conserving energy after overload. Start with warm temperature, gentle eye movement, and a single tiny motion.",
    "koD": "깊은 동결 상태에서 큰 할 일을 밀어붙이면 신경계가 더 단단히 닫힙니다. 따뜻한 온도·시선 돌리기·발가락 움직이기 같은 아주 작은 감각 신호부터 천천히 깨우세요.",
    "enS": "\"My body hit the circuit breaker to protect me from overload—I am not broken or lazy. One gentle 60-second movement is enough right now.\"",
    "koS": "\"내 몸이 과부하를 막으려고 차단기를 내린 것뿐이야—게으른 게 아니야. 지금은 60초짜리 아주 작은 움직임 하나면 충분해.\"",
    "enL": [
      "Wiggle your toes and roll your wrists slowly for 20 seconds while staying seated.",
      "Look slowly around the room and name 3 colors or textures to cue present-time safety.",
      "Hold a warm mug or splash cool water on your wrists—skip big to-do lists for the next hour."
    ],
    "koL": [
      "앉은 채로 발가락과 손목을 20초간 아주 천천히 꼼지락거려 몸의 감각을 깨우세요.",
      "고개를 천천히 돌려 방 안의 색깔 3가지를 눈으로 확인하며 현재 공간을 인식하세요.",
      "따뜻한 컵을 쥐거나 손목에 시원한 물을 적신 뒤, 1시간 동안 큰 할 일 목록은 덮어두세요."
    ],
    "zhT": "深度背侧冻结 — 只做微感官解冻（绝不强推大任务）",
    "zhD": "深度冻结时硬逼效率只会反噬，因为神经系统正在过载后强制节能。先从温热触感、轻柔眼动和一个极小动作开始。",
    "zhS": "“身体拉下断路器是为了保护我免于过载——我既没坏也不懒。此刻一个温和的 60 秒微动作就够了。”",
    "zhL": [
      "坐着不动也可以：慢慢勾动脚趾、轻轻转动手腕 20 秒。",
      "缓慢环顾房间，在心里说出 3 种颜色或纹理，把意识带回当下安全感。",
      "捧一杯温水或用凉水轻拍手腕——未来 1 小时先彻底放过宏大待办。"
    ],
    "jaT": "深いフリーズ状態 — 微細な感覚解凍だけ行う（大きな作業は禁止）",
    "jaD": "過負荷から身を守るため神経系が省エネモードに入っています。生産性を無理強いせず、温かさ・視線・極小の動きから始めましょう。",
    "jaS": "「体が過負荷から守るためブレーカーを落としただけ。壊れても怠けてもいない。今は60秒の優しい動きだけで十分。」",
    "jaL": [
      "座ったまま20秒間、足の指を動かし手首をゆっくり回す。",
      "部屋をゆっくり見渡し3つの色や質感を言葉にして今ここに戻る。",
      "温かい飲み物を両手で持つか手首を冷やし、次の1時間は大きなタスクを忘れる。"
    ],
    "deT": "Tiefer Freeze-Zustand — Nur Mikro-Sinnes-Auftauen (keine großen Aufgaben)",
    "deD": "Produktivität im Freeze zu erzwingen schlägt fehl, weil dein Nervensystem Energie schützt. Beginne mit Wärme, Blickbewegung und einer winzigen Geste.",
    "deS": "„Mein Körper hat die Sicherung gezogen, um mich vor Überlast zu schützen – ich bin nicht faul. Eine sanfte 60-Sekunden-Bewegung genügt jetzt.“",
    "deL": [
      "Im Sitzen 20 Sekunden langsam Zehen bewegen und Handgelenke kreisen.",
      "Langsam umsehen und 3 Farben oder Texturen im Raum benennen.",
      "Eine warme Tasse halten oder kühles Wasser an die Handgelenke lassen – große Listen 1 Stunde parken."
    ],
    "frT": "Figement profond — Dégel micro-sensoriel uniquement (zéro grosse tâche)",
    "frD": "Forcer la productivité en figement échoue car votre système nerveux économise son énergie après surcharge. Commencez par chaleur et micro-mouvements.",
    "frS": "« Mon corps a fait sauter le disjoncteur pour me protéger de la surcharge : je ne suis ni cassé(e) ni paresseux(se). Un doux mouvement de 60s suffit. »",
    "frL": [
      "Assis, bougez doucement les orteils et tournez les poignets 20 secondes.",
      "Regardez lentement la pièce et nommez 3 couleurs ou textures.",
      "Tenez une tasse chaude ou passez de l’eau fraîche sur les poignets ; oubliez la grande to-do 1 heure."
    ],
    "esT": "Bloqueo dorsal profundo — Solo deshielo micro-sensorial (cero tareas grandes)",
    "esD": "Forzar productividad durante bloqueo profundo empeora la parálisis porque tu cuerpo ahorra energía tras saturarse. Empieza con temperatura cálida, mirada y un gesto mínimo.",
    "esS": "«Mi cuerpo bajó el interruptor para protegerme de la sobrecarga: no estoy roto/a ni soy vago/a. Un movimiento suave de 60 segundos basta ahora.»",
    "esL": [
      "Mueve los dedos de los pies y gira las muñecas lento 20 segundos sentado/a.",
      "Mira despacio alrededor y nombra 3 colores o texturas para señalar seguridad presente.",
      "Sostén una taza tibia o moja tus muñecas con agua fresca; deja tareas grandes 1 hora."
    ],
    "ptT": "Congelamento dorsal profundo — Só degelo micro-sensorial (zero cobrança grande)",
    "ptD": "Forçar produtividade durante travamento profundo piora a paralisia porque o corpo poupa energia pós-exaustão. Comece por calor, olhar e movimento mínimo.",
    "ptS": "“Meu corpo desarmou o disjuntor para me proteger da sobrecarga — não sou falho(a) nem preguiçoso(a). Um movimento leve de 60 segundos basta agora.”",
    "ptL": [
      "Mexa os dedos dos pés e gire os punhos devagar por 20s ainda sentado(a).",
      "Olhe devagar pelo quarto e nomeie 3 cores ou texturas para ancorar segurança.",
      "Segure uma caneca morna ou molhe os punhos com água fresca; adie listas grandes por 1h."
    ]
  },
  "mid": {
    "enT": "Partial Functional Freeze — Gentle Activation Ladder (5 Minutes)",
    "koT": "부분 기능적 동결 — 5분 부드러운 활성화 사다리",
    "enD": "You have enough energy to shift from numbness into light motion as long as the first step feels almost laughably small and pleasant.",
    "koD": "첫걸음만 부담 없이 작고 기분 좋게 잡으면 멍한 상태에서 부드러운 흐름으로 넘어갈 수 있는 구간입니다.",
    "enS": "\"I do not have to finish everything today—I am just going to move my body for 5 gentle minutes and see how I feel.\"",
    "koS": "\"오늘 다 끝낼 필요 없어—딱 5분만 부드럽게 몸을 움직여 보고 그다음에 결정하자.\"",
    "enL": [
      "Put on 1 familiar upbeat or warm song and stand up to stretch for its length.",
      "Drink a full glass of water and open a window or curtains for natural light.",
      "Pick 1 two-minute tidy or comfort step (not your hardest chore) to build momentum."
    ],
    "koL": [
      "좋아하는 음악 1곡을 틀고 곡이 끝날 때까지만 일어나 가볍게 기지개를 켜세요.",
      "물 한 잔을 천천히 마시고 창문이나 커튼을 열어 자연광과 공기를 들이세요.",
      "가장 어려운 일 말고 2분 만에 끝나는 기분 좋은 작은 일 1개만 먼저 움직여 보세요."
    ],
    "zhT": "轻中度功能冻结 — 5 分钟温和激活阶梯",
    "zhD": "只要第一步小到轻松甚至带点愉悦，你完全有精力从麻木切换回轻盈行动。",
    "zhS": "“今天不必做完所有事——我只温和活动身体 5 分钟，再看看感觉如何。”",
    "zhL": [
      "放 1 首熟悉轻快或温暖的歌，站起来跟着伸展完这一首歌。",
      "喝满一大杯水，拉开窗帘或开窗迎接自然光与空气。",
      "挑 1 件只需 2 分钟的小整理或舒适步骤（而非最难任务）启动惯性。"
    ],
    "jaT": "部分的な機能フリーズ — 5分間のやさしい起動ラダー",
    "jaD": "最初の一歩が拍子抜けするほど小さく心地よければ、麻痺から穏やかな動きへ切り替える余力があります。",
    "jaS": "「今日全部終わらせなくていい——まず5分だけ優しく体を動かして様子を見よう。」",
    "jaL": [
      "好きな明るい曲を1曲流し、その間だけ立ってストレッチする。",
      "コップ1杯の水を飲み、カーテンや窓を開けて自然光を入れる。",
      "一番難しい仕事ではなく2分で終わる心地よい小片付けを1つ選ぶ。"
    ],
    "deT": "Teilweiser Freeze — Sanfte 5-Minuten-Aktivierungsleiter",
    "deD": "Du hast genug Kraft für leichte Bewegung, wenn der erste Schritt winzig und angenehm bleibt.",
    "deS": "„Ich muss heute nicht alles schaffen – ich bewege mich einfach 5 sanfte Minuten und schaue dann weiter.“",
    "deL": [
      "Einen vertrauten, warmen Song anmachen und währenddessen aufstehen & dehnen.",
      "Ein volles Glas Wasser trinken und Vorhänge oder Fenster für Tageslicht öffnen.",
      "Einen winzigen 2-Minuten-Schritt (nicht die schwerste Pflicht) wählen."
    ],
    "frT": "Figement fonctionnel partiel — Échelle douce d’activation (5 minutes)",
    "frD": "Vous avez assez d’énergie pour relancer le mouvement si le premier geste reste minuscule et agréable.",
    "frS": "« Je n’ai pas à tout finir aujourd’hui : je bouge simplement 5 minutes en douceur et j’avise ensuite. »",
    "frL": [
      "Lancez une chanson familière agréable et étirez-vous debout le temps du morceau.",
      "Buvez un grand verre d’eau et ouvrez volets ou fenêtre pour la lumière naturelle.",
      "Choisissez une micro-action de 2 minutes plaisante plutôt que la tâche la plus dure."
    ],
    "esT": "Bloqueo parcial — Escalera de activación amable de 5 minutos",
    "esD": "Tienes energía suficiente para pasar de entumecimiento a movimiento ligero si el primer paso es diminuto y agradable.",
    "esS": "«No tengo que resolver todo hoy; solo moveré el cuerpo 5 minutos con calma y veré cómo me siento.»",
    "esL": [
      "Pon 1 canción conocida agradable y ponte de pie para estirarte mientras suena.",
      "Bebe un vaso entero de agua y abre persianas o cortinas para luz natural.",
      "Elige 1 tarea de confort de 2 minutos (no la más difícil) para ganar impulso."
    ],
    "ptT": "Congelamento parcial — Escada de ativação leve em 5 minutos",
    "ptD": "Você já tem energia para sair da inércia para movimento leve se o primeiro passo for minúsculo e agradável.",
    "ptS": "“Não preciso resolver tudo hoje — vou apenas mexer o corpo com calma por 5 minutos e observar como fico.”",
    "ptL": [
      "Coloque 1 música querida e levante para espreguiçar enquanto ela toca.",
      "Beba um copo cheio de água e abra a janela ou cortina para entrar luz natural.",
      "Escolha 1 tarefa de conforto de 2 minutos (não a mais pesada) para criar embalo."
    ]
  },
  "high": {
    "enT": "Connected & Mobile — Protect Gentle Pacing Before Overload",
    "koT": "연결되고 유연한 상태 — 과부하 전에 부드러운 페이스를 지키세요",
    "enD": "Your nervous system is engaged and present without needing shutdown protection. Keep inserting short sensory breaks so exhaustion never forces another freeze.",
    "koD": "신경계가 안전하게 연결되어 움직일 수 있는 상태입니다. 다시 차단기가 내려가지 않도록 바쁜 날에도 짧은 감각 휴식을 중간중간 넣어주세요.",
    "enS": "\"I can stay steady today by pacing my energy instead of sprinting until I crash.\"",
    "koS": "\"방전될 때까지 달리지 않고 중간중간 쉬어가며 오늘의 흐름을 안정적으로 지킬 수 있어.\"",
    "enL": [
      "Take a 3-minute posture & sunlight reset every 90 minutes.",
      "Notice early zoning-out as a cue to rest, not push harder.",
      "Keep evening screen friction gentle so sleep restores real energy."
    ],
    "koL": [
      "90분마다 3분씩 일어나 기지개와 창밖 보기로 신경계를 환기하세요.",
      "살짝 멍해지는 초기 신호를 \"더 버틸 때\"가 아니라 \"잠깐 쉴 때\"로 읽으세요.",
      "저녁 화면 자극을 줄여 수면 중에 진짜 에너지가 채워지도록 도우세요."
    ],
    "zhT": "连通且灵活 — 趁过载前守住温和配速",
    "zhD": "你的神经系统此刻在线且松弛，无需启动关机保护。保持简短感官喘息，不让疲惫再次逼出冻结。",
    "zhS": "“我通过匀速配速保持稳定，而不是冲刺到崩溃。”",
    "zhL": [
      "每 90 分钟做 3 分钟体态舒展与望向窗外日光。",
      "把早期的轻微发呆视为休息提示，而非硬撑命令。",
      "保持晚间柔和低屏幕摩擦，让睡眠真正回血。"
    ],
    "jaT": "つながりと動きが回復 — 過負荷前に穏やかなペースを守る",
    "jaD": "神経系が今ここにつながっています。短い感覚休憩を挟んで再フリーズを防ぎましょう。",
    "jaS": "「燃え尽きるまで走るのではなく、ペース配分で安定して進める。」",
    "jaL": [
      "90分ごとに3分の姿勢リセットと自然光ブレイクを入れる。",
      "ぼーっとし始めた初期サインを「休む合図」として扱う。",
      "夜の画面刺激を穏やかに保ち深い睡眠を守る。"
    ],
    "deT": "Verbunden & beweglich — Sanftes Tempo vor Überlast schützen",
    "deD": "Dein Nervensystem ist präsent ohne Schutz-Shutdown. Kurze Sinnespausen halten diesen Zustand stabil.",
    "deS": "„Ich bleibe stabil, indem ich meine Energie einteile statt bis zum Absturz zu sprinten.“",
    "deL": [
      "Alle 90 Minuten 3 Minuten Haltung & Tageslicht tanken.",
      "Frühes Wegdriften als Pause-Signal ernst nehmen.",
      "Abendliche Bildschirmzeit sanft halten für echte Regeneration."
    ],
    "frT": "Connecté et mobile — Protégez un rythme doux avant surcharge",
    "frD": "Votre système nerveux est présent et fluide. De courtes pauses sensorielles maintiennent cet équilibre.",
    "frS": "« Je reste stable en dosant mon énergie plutôt qu’en sprintant jusqu’à l’épuisement. »",
    "frL": [
      "Prenez 3 minutes de posture et lumière naturelle toutes les 90 minutes.",
      "Accueillez les premiers signes d’absence comme un signal de pause.",
      "Gardez des soirées douces sans écran pour restaurer votre énergie."
    ],
    "esT": "Conectado/a y móvil — Cuida un ritmo amable antes de saturarte",
    "esD": "Tu sistema nervioso está presente sin necesidad de apagado protector. Inserta pausas sensoriales cortas para evitar futuros bloqueos.",
    "esS": "«Mantengo mi energía estable dosificando esfuerzos en vez de correr hasta chocar.»",
    "esL": [
      "Haz una pausa de postura y luz natural de 3 min cada 90 minutos.",
      "Interpreta la desconexión temprana como invitación a descansar, no a exigirte más.",
      "Cuida fricción suave de pantallas por la noche."
    ],
    "ptT": "Conectado(a) e móvel — Mantenha ritmo gentil antes de saturar",
    "ptD": "Seu sistema nervoso está presente sem precisar de travamento protetor. Insira micro-pausas sensoriais ao longo do dia.",
    "ptS": "“Sigo estável hoje dosando minha energia em vez de correr até travar.”",
    "ptL": [
      "Faça uma pausa de 3 min com postura e luz natural a cada 90 minutos.",
      "Leia desconexão precoce como sinal de descanso, não de cobrança extra.",
      "Mantenha redução leve de telas antes de dormir."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_freeze_thaw_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "freeze_thaw_complete", {
        tool_slug: "functional-freeze-thaw-planner",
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
      var lk = locKey(); lbl.textContent = ax[lk] || ax.en;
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
    var lk = locKey();

    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;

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
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/functional-freeze-thaw-planner.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "functional-freeze-thaw-planner",
        filename: 'dopabrain-functional-freeze-thaw-planner-card.png',
        badge: "ZERO-SHAME SOMATIC THAW LADDER",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#38bdf8",
        accent2: "#6366f1"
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
