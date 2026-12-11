/* Phone-Call Anxiety & 2-Minute Opening Script Builder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Phone-Call Anxiety & 2-Minute Opening Script Builder | DopaBrain",
    "metaDesc": "Putting off a 3-minute phone call for three weeks because you dread freezing mid-sentence? Audit 5 call-anxiety blocks locally and build a crisp 2-line opening card so you can dial calmly.",
    "kicker": "COMMUNICATION CALM • PHONE-CALL ANXIETY & OPENING SCRIPT",
    "heroTitle": "Phone-Call Anxiety & 2-Minute Opening Script Builder",
    "heroLead": "Putting off a 3-minute phone call for three weeks because you dread freezing mid-sentence? Audit 5 call-anxiety blocks locally and build a crisp 2-line opening card so you can dial calmly.",
    "chip1": "5 Call Blocks",
    "chip2": "2-Line Opener",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR PHONE-CALL FRICTION (1 = EASY, 5 = AVOIDING FOR DAYS)",
    "step1Title": "What makes pressing the green dial button feel hardest?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The 1 exact thing I need from this call (name, account #, or question — 100% local):",
    "ctaBtn": "Build My 2-Minute Call Opener Card",
    "resultBadge": "STEP 2 • YOUR CALM DIALING & OPENING-LINE CARD",
    "noteTitle": "My 1-Line Call Goal (Read Directly)",
    "meterLabel": "Dialing Confidence",
    "scriptTitle": "Exact First 10 Seconds Script",
    "stepsTitle": "3 Simple Tricks That Dissolve Phone-Call Dread Fast",
    "stickyTitle": "Feeling lingering social tension in your body after tough tasks?",
    "stickySub": "Check your nervous-system stress in 2 minutes",
    "stickyBtn": "Stress Check →",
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
    "savedCard": "1080×1920 PNG Summary Card saved!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Mode"
  },
  "ko": {
    "title": "전화 공포(콜포비아) 완화 & 2분 첫마디·용건 카드 빌더 | DopaBrain",
    "metaDesc": "3분이면 끝날 예약·문의 전화를 말문이 막힐까 봐 3주째 미루고 있나요? 5가지 콜포비아 장벽을 점검하고 보고 그대로 읽는 2줄 첫마디 카드로 편안하게 통화를 시작하세요.",
    "kicker": "소통 평온 · 전화 공포(콜포비아) 2분 첫마디 빌더",
    "heroTitle": "전화 공포(콜포비아) 완화 & 2분 첫마디·용건 카드 빌더",
    "heroLead": "3분이면 끝날 예약·문의 전화를 말문이 막힐까 봐 3주째 미루고 있나요? 5가지 콜포비아 장벽을 점검하고 보고 그대로 읽는 2줄 첫마디 카드로 편안하게 통화를 시작하세요.",
    "chip1": "5가지 통화 장벽",
    "chip2": "2줄 첫마디 카드",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 전화 걸기 전 막히는 지점 점검 (1 = 편함, 5 = 며칠째 회피)",
    "step1Title": "통화 버튼을 누르기 직전 가장 긴장되는 순간은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 통화에서 얻을 딱 1가지 용건 (예약일·문의번호 등 — 100% 로컬):",
    "ctaBtn": "내 2분 통화 첫마디 카드 만들기",
    "resultBadge": "2단계 • 차분한 통화 시작 & 첫마디 카드",
    "noteTitle": "보고 읽는 핵심 용건 1줄",
    "meterLabel": "통화 착수 자신감",
    "scriptTitle": "연결 직후 그대로 읽는 첫 10초 대본",
    "stepsTitle": "전화 공포를 빠르게 녹이는 3가지 실전 팁",
    "stickyTitle": "미뤄둔 연락이나 대인 업무로 몸에 긴장이 남아 있나요?",
    "stickySub": "무료 2분 스트레스 체크로 긴장도 점검",
    "stickyBtn": "스트레스 체크 →",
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
    "savedCard": "1080×1920 요약 카드를 저장했습니다!",
    "cardIdxLabel": "지수",
    "cardModeLabel": "단계"
  },
  "zh": {
    "title": "电话恐惧症(Call-Phobia)破冰 & 2分钟开场台词卡片 | DopaBrain",
    "heroTitle": "电话恐惧破冰与2分钟开场台词卡片",
    "heroLead": "看手机号盯十分钟就是按不下绿色拨通键？其实真正通话才90秒，吓坏你的全是不拨之前大脑编的恐怖片。在本地备好“照念就行”前10秒台词卡！",
    "back": "← 心理健康实验室",
    "chip3": "100% 本地隐私",
    "skip": "跳至工具正文",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制脚本",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本交互工作区为教育性自我反思工具，不构成临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制定制方案脚本！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 卡片！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "模式",
    "metaDesc": "明明3分钟就能办完的预约或咨询电话，却因为怕打通瞬间结巴卡壳硬拖三个礼拜？本地排查5大拨号障碍，做好“站起来照着念前2句”卡片从容按下拨通键。",
    "kicker": "沟通破冰 • 社恐打电话与2分钟开场脚本卡",
    "chip1": "5大拨号阻力",
    "chip2": "2行开场词卡",
    "step1Badge": "第 1 步 • 排查拨号那一秒让你卡住的阻力（1 = 轻松，5 = 拖了好几天）",
    "step1Title": "在手指按下绿色拨号键之前，什么最让你打退堂鼓？",
    "step1Sub": "全部评估和开场念白卡片100%存本地，安全随时照着念。",
    "inputLabel": "选填：我这通电话只想弄清或办妥的那唯一1件事（姓名、单号或问题 — 100%本地）：",
    "ctaBtn": "生成我的2分钟打电话照念开场卡",
    "resultBadge": "第 2 步 • 你的稳健拨号与开场10秒念白卡片",
    "noteTitle": "我的1行通话核心目标（照着直说）",
    "meterLabel": "拨号破冰行动力",
    "scriptTitle": "接通最初10秒一字不改照着读的开场脚本",
    "stepsTitle": "几十秒融化打电话恐惧感的3个立竿见影小动作",
    "stickyTitle": "硬着头皮干完麻烦联络后，感觉身上还残留着社交紧绷感吗？",
    "stickySub": "用2分钟查查看当下神经压力读数",
    "stickyBtn": "压力检查 →"
  },
  "ja": {
    "title": "電話恐怖（テレフォビア）緩和＆2分・最初の一言カード | DopaBrain",
    "heroTitle": "電話恐怖緩和＆2分オープニング台本カード",
    "heroLead": "緑の発信ボタンを押す前が一番怖いもの。実際の通話は90秒でも頭のシミュレーションが重荷になります。5つの障壁をローカル点検し、そのまま読める最初の10秒カードを用意。",
    "back": "← メンタルウェルネス・ラボ",
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カード保存 (PNG)",
    "copyBtn": "文面をコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己省察に関する注記:",
    "discText": "本ツールは教育目的の自己省察ワークスペースであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "カスタム文面をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNG カードを保存しました！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "モード",
    "metaDesc": "3分で終わる予約や問い合わせ電話を「噛んだらどうしよう」と3週間先延ばしにしていませんか？5つの発信ブレーキを点検し、そのまま音読できる最初の2行カードを作ります。",
    "kicker": "連絡の落ち着き • 電話不安＆最初の一言カードビルダー",
    "chip1": "5つの発信障壁",
    "chip2": "2行オープナー",
    "step1Badge": "STEP 1 • 電話をかける前の引っかかりを評価（1 = 平気、5 = 何日も先延ばし）",
    "step1Title": "発信ボタンを押す直前、何が一番気持ちを重くさせますか？",
    "step1Sub": "入力した用件メモやカードはブラウザ内にのみ保存され、外部送信されません。",
    "inputLabel": "任意：この電話で達成したい唯一の用件1つ（予約日・番号・質問 — 100% ローカル）：",
    "ctaBtn": "2分通話オープニングカードを作る",
    "resultBadge": "STEP 2 • そのまま読める安心発信＆冒頭10秒カード",
    "noteTitle": "見ながらそのまま読む1行目標",
    "meterLabel": "発信着手の自信スコア",
    "scriptTitle": "つながった瞬間そのまま読む最初の10秒スクリプト",
    "stepsTitle": "電話の億劫さを一気に消す3つのシンプルなコツ",
    "stickyTitle": "緊張する連絡のあと体に強ばりが残っている感覚はありますか？",
    "stickySub": "無料の2分ストレスチェックで状態を確認",
    "stickyBtn": "ストレス診断 →"
  },
  "es": {
    "title": "Ansiedad por Llamadas Telefónicas y Guion de Inicio en 2 Minutos | DopaBrain",
    "metaDesc": "¿Llevas semanas aplazando una llamada de 3 minutos por miedo a quedarte en blanco? Audita 5 bloqueos en tu navegador y arma un guion claro de 2 líneas para llamar con calma.",
    "kicker": "CALMA AL COMUNICAR • ANSIEDAD TELEFÓNICA Y GUION DE INICIO",
    "heroTitle": "Guion para Superar la Ansiedad al Llamar por Teléfono",
    "heroLead": "¿Aplazas llamadas breves durante semanas por miedo a trabarte al empezar? Detecta 5 bloqueos en tu navegador y lleva una tarjeta clara de apertura de 2 líneas.",
    "chip1": "5 Bloqueos al llamar",
    "chip2": "Apertura en 2 líneas",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU FRICCIÓN ANTES DE MARCAR (1 = FÁCIL, 5 = LO EVITO DÍAS)",
    "step1Title": "¿Qué vuelve más difícil pulsar el botón verde de llamada?",
    "step1Sub": "Tus datos permanecen 100% privados en tu navegador local.",
    "inputLabel": "Opcional: El objetivo exacto de esta llamada (nombre, nº de gestión o duda — 100% local):",
    "ctaBtn": "Crear mi tarjeta de apertura de llamada",
    "resultBadge": "PASO 2 • TU TARJETA SERENA PARA LLAMAR SIN BLOQUEO",
    "noteTitle": "Mi meta en 1 línea (leer directo)",
    "meterLabel": "Confianza para marcar",
    "scriptTitle": "Guion exacto para los primeros 10 segundos",
    "stepsTitle": "3 trucos sencillos que disuelven el miedo a llamar rápido",
    "stickyTitle": "¿Notas tensión física residual tras gestiones difíciles?",
    "stickySub": "Mide tu nivel de estrés en 2 minutos gratis",
    "stickyBtn": "Test de estrés →",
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
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Ansiedade para Ligar e Roteiro de Abertura em 2 Minutos | DopaBrain",
    "metaDesc": "Adiando uma ligação de 3 minutos há semanas com medo de travar na primeira frase? Mapeie 5 bloqueios localmente e monte um roteiro de 2 linhas para discar tranquilo.",
    "kicker": "COMUNICAÇÃO CALMA • ANSIEDADE AO TELEFONE E ROTEIRO",
    "heroTitle": "Roteiro contra Ansiedade de Ligar por Telefone",
    "heroLead": "Empurrando uma ligação curta com a barriga por medo de dar branco? Audite 5 travas no navegador e leve uma abertura pronta de 2 linhas.",
    "chip1": "5 Travas ao ligar",
    "chip2": "Abertura em 2 linhas",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SEU ATRITO ANTES DE DISCAR (1 = FÁCIL, 5 = ADIO HÁ DIAS)",
    "step1Title": "O que torna apertar o botão verde de chamada mais pesado?",
    "step1Sub": "Suas respostas ficam 100% locais no navegador — nada é enviado.",
    "inputLabel": "Opcional: A 1 coisa exata que preciso resolver nesta ligação (100% local):",
    "ctaBtn": "Montar meu cartão de abertura de chamada",
    "resultBadge": "PASSO 2 • SEU CARTÃO DE ABERTURA CALMA NO TELEFONE",
    "noteTitle": "Minha meta em 1 linha (ler direto)",
    "meterLabel": "Confiança ao discar",
    "scriptTitle": "Fala exata dos primeiros 10 segundos",
    "stepsTitle": "3 truques simples que dissolvem o medo de ligar",
    "stickyTitle": "Sentindo tensão corporal acumulada após tarefas difíceis?",
    "stickySub": "Cheque seu nível de estresse gratuitamente em 2 min",
    "stickyBtn": "Check-up →",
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
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Telefonangst überwinden: 2-Minuten-Einstiegssatz-Karte | DopaBrain",
    "heroTitle": "Telefonangst-Starter & 2-Minuten-Einstiegskarte",
    "heroLead": "Der Moment vor dem grünen Hörer ist 10x schwerer als das 90-Sekunden-Gespräch. Prüfe 5 Hemmnisse lokal und starte stehend mit klarem Ablese-Einstieg auf 3-2-1.",
    "back": "← Mental-Wellness-Labor",
    "chip3": "100 % Privat (Lokal)",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Infokarte speichern (PNG)",
    "copyBtn": "Text kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Referenzen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieser interaktive Bereich dient der edukativen Selbstreflexion und ersetzt keine klinische Diagnose oder Behandlung.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Plan-Text kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Modus",
    "metaDesc": "Einen 3-Minuten-Anruf 3 Wochen aufgeschoben aus Angst vor dem Verhaspeln? Prüfe 5 Anruf-Blockaden lokal & nimm dir eine glatte 2-Zeilen-Ablesekarte mit.",
    "kicker": "KOMMUNIKATIONS-RUHE • TELEFONANGST-STARTER",
    "chip1": "5 Anruf-Bremsen",
    "chip2": "2-Zeilen-Einstieg",
    "step1Badge": "SCHRITT 1 • TELEFON-HEMMUNG PRÜFEN (1 = LEICHT, 5 = TAGE AUFGESCHOBEN)",
    "step1Title": "Was macht den Tipp auf die grüne Anruftaste für dich am schwersten?",
    "step1Sub": "Alle Notizen bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Die EINE genaue Sache, die ich in diesem Anruf brauche (Name, Nr., Frage — 100 % lokal):",
    "ctaBtn": "Meine 2-Min-Anruf-Startkarte bauen",
    "resultBadge": "SCHRITT 2 • DEINE RUHIGE ANRUFS- & ERÖFFNUNGSKARTE",
    "noteTitle": "Mein 1-Zeilen-Anrufziel (direkt ablesen)",
    "meterLabel": "Anruf-Selbstvertrauen",
    "scriptTitle": "Wörtlicher Einstieg für die ersten 10 Sekunden",
    "stepsTitle": "3 simple Kniffe, die Telefonangst sofort auflösen",
    "stickyTitle": "Hält sich nach schwierigen Aufgaben soziale Anspannung im Körper fest?",
    "stickySub": "Nervensystem-Stress in 2 Min. kostenlos checken",
    "stickyBtn": "Stress-Check →"
  },
  "fr": {
    "title": "Peur du Téléphone : Kit d’Amorce en 2 Minutes | DopaBrain",
    "heroTitle": "Débloqueur Peur du Téléphone & Fiche d’Ouverture 2 Min",
    "heroLead": "Le plus dur est d’appuyer sur le bouton vert : l’appel réel dure souvent 90 secondes. Identifiez 5 freins en local et lisez tranquillement vos 2 premières lignes debout.",
    "back": "← Labo Bien-Être Mental",
    "chip3": "100 % Privé (Local)",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer carte Résumé 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques & références",
    "discTitle": "Avertissement éditorial d’autoréflexion :",
    "discText": "Cet espace interactif est un outil pédagogique d’autoréflexion, non un diagnostic clinique ni un traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "cardIdxLabel": "Indice",
    "cardModeLabel": "Mode",
    "metaDesc": "Repousser un coup de fil de 3 minutes pendant trois semaines de peur de bafouiller ? Auditez 5 blocages en local et préparez votre fiche en 2 lignes à lire à voix haute.",
    "kicker": "AISANCE VOCALE • KIT PEUR DU TÉLÉPHONE",
    "chip1": "5 freins d’appel",
    "chip2": "Amorce 2 lignes",
    "step1Badge": "ÉTAPE 1 • MESURER LA RÉSISTANCE AU TÉLÉPHONE (1 = FACILE, 5 = REPORTÉ)",
    "step1Title": "Qu’est-ce qui rend l’appui sur le bouton d’appel si difficile ?",
    "step1Sub": "Vos repères et scripts restent 100 % locaux dans votre navigateur.",
    "inputLabel": "Optionnel : L’UNIQUE chose précise dont j’ai besoin sur cet appel (nom, réf., question — 100 % local) :",
    "ctaBtn": "Créer ma fiche d’appel en 2 minutes",
    "resultBadge": "ÉTAPE 2 • VOTRE CARTE CALME POUR PASSER L’APPEL",
    "noteTitle": "Mon objectif en 1 ligne (à lire directement)",
    "meterLabel": "Confiance pour composer",
    "scriptTitle": "Script mot pour mot des 10 premières secondes",
    "stepsTitle": "3 astuces simples pour dissoudre vite l’appréhension vocale",
    "stickyTitle": "Une tension sociale persiste-t-elle dans votre corps après ce genre d’effort ?",
    "stickySub": "Évaluer votre niveau de stress en 2 min",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "title": "Помощник при страхе звонков и скрипт первых 10 секунд | DopaBrain",
    "heroTitle": "Помощник при страхе звонков и скрипт первых 10 секунд",
    "heroLead": "Преодолейте откладывание звонков с готовой карточкой спокойного начала.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "फ़ोन कॉल एंग्ज़ायटी और 2-मिनट ओपनिंग स्क्रिप्ट | DopaBrain",
    "heroTitle": "फ़ोन कॉल एंग्ज़ायटी और 2-मिनट ओपनिंग स्क्रिप्ट",
    "heroLead": "कॉल करने की झिझक हटाएं और सीधे पढ़ने वाला 10-सेकंड का शुरुआती कार्ड बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pembuat Skrip Pembuka 2 Menit Anti Cemas Telepon | DopaBrain",
    "heroTitle": "Pembuat Skrip Pembuka 2 Menit Anti Cemas Telepon",
    "heroLead": "Atasi gugup menelepon dengan kartu kalimat pembuka 10 detik siap baca.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Telefon Görüşmesi Kaygısı ve 2 Dk Açılış Kartı | DopaBrain",
    "heroTitle": "Telefon Görüşmesi Kaygısı ve 2 Dk Açılış Kartı",
    "heroLead": "Arama çekincesini 10 saniyelik hazır açılış cümlesi ve sakin adımlarla aşın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "blank_first_sentence",
    "en": "First-Sentence Freeze — Worrying I’ll stumble over \"Hi, I’m calling about...\"",
    "ko": "첫 문장 정지 — \"안녕하세요, 다름이 아니라...\"부터 꼬일까 봐 걱정됨",
    "zh": "开场第一句话就打结卡壳——怕说出“您好，请问我找……”瞬间舌头打架",
    "ja": "最初の一言フリーズ——「もしもし、〇〇の件でお電話したのですが…」で噛みそうで怖い",
    "de": "Erster-Satz-Stottern: Sorge, bei „Hallo, ich rufe an wegen…“ zu stolpern",
    "fr": "Blocage dès la 1re phrase : craindre de bafouiller dès « Bonjour, j’appelle pour… »",
    "es": "Bloqueo en la primera frase — Temer tropezar con \"Hola, llamaba por...\"",
    "pt": "Trava na primeira frase — Medo de gaguejar em \"Oi, estou ligando sobre...\""
  },
  {
    "id": "no_visual_cues",
    "en": "Missing Facial Cues — Feeling tense without seeing the other person’s expression",
    "ko": "표정 부재 불안 — 상대 표정이 안 보여 반응을 알기 어려워 긴장됨",
    "zh": "看不见对方表情没底——听不到画面只有纯声音不知道对方是烦了还是懂了",
    "ja": "表情が見えない不安——声だけで相手の反応や機嫌を読み取れない緊張感",
    "de": "Fehlende Mimik des Gegenübers macht die Einschätzung der Reaktion unsicher",
    "fr": "Absence de repères visuels : ne pas voir le visage rend l’échange plus tendu",
    "es": "Sin pistas visuales — Sentirte tenso al no ver la expresión de la otra persona",
    "pt": "Sem pistas visuais — Tensão por não enxergar a expressão de quem atende"
  },
  {
    "id": "unexpected_question",
    "en": "Curveball Fear — Dreading a question I don’t immediately have the answer to",
    "ko": "돌발 질문 두려움 — 예상 못 한 번호나 일정을 물으면 당황할까 봐 두려움",
    "zh": "最怕对方反问突发问题——万一问到没查在手边的订单号或日期直接傻眼",
    "ja": "不意の質問恐怖——手元にない番号や日程を急に聞かれたら固まりそうで怖い",
    "de": "Kurvenball-Angst vor einer plötzlichen Rückfrage ohne sofortige Antwort",
    "fr": "Peur de la question surprise à laquelle je n’ai pas la réponse sous la main",
    "es": "Miedo a preguntas inesperadas — Temer algo cuya respuesta no tengas a mano",
    "pt": "Medo de pergunta surpresa — Receio de não ter a resposta pronta na hora"
  },
  {
    "id": "overhead_listeners",
    "en": "Being Overheard — Feeling self-conscious talking when coworkers or roommates are nearby",
    "ko": "주변 시선 의식 — 사무실이나 가족 옆에서 통화 목소리가 들리는 게 불편함",
    "zh": "旁边有人听着特别不自在——在工位或合租室友旁边打电话总觉得像上台演讲",
    "ja": "周囲の耳が気になる——職場や同居人が近くにいる空間で話すのが恥ずかしい",
    "de": "Zuhörer in der Nähe: sich beobachtet fühlen, wenn Kollegen oder Mitbewohner mithören",
    "fr": "Crainte d’être entendu par des collègues ou proches autour de soi",
    "es": "Ser escuchado cerca — Sentir incomodidad si colegas o familia están alrededor",
    "pt": "Medo de ouvirem perto — Vergonha de conversar perto de colegas ou casa cheia"
  },
  {
    "id": "avoidance_snowball",
    "en": "3-Week Snowball — Delaying so long that calling now feels even heavier",
    "ko": "회피 눈덩이 — 오래 미뤄둔 탓에 이제 와서 걸기가 더 부담스러워짐",
    "zh": "拖越久雪球滚越大——正因为拖了三周没打，现在觉得更沉重开不了口",
    "ja": "先延ばし雪だるま——3週間放置したせいで今さらさらに掛けづらくなっている",
    "de": "3-Wochen-Schneeball: je länger aufgeschoben, desto schwerer wirkt der Anruf",
    "fr": "Boule de neige de 3 semaines : plus on a reporté, plus passer l’appel paraît lourd",
    "es": "Bola de nieve de 3 semanas — Postergar tanto que ahora pesa el doble",
    "pt": "Bola de neve de 3 semanas — Adiar tanto que a ligação parece bem mais pesada"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Strong Call Dread — Stand Up, Read Your First 2 Lines Verbatim & Dial on 3-2-1",
      "D": "CBT exposure principles show phone avoidance grows solely from anticipatory uncertainty—not the actual 90-second call. Reading a written opening line while standing up steadies your diaphragm and removes cognitive load.",
      "S": "\"Hi, my name is [Name]. I’m calling to [1-line goal]—could you point me in the right direction? (And if asked something unexpected: Let me check and call right back, thank you!)\"",
      "L": [
        "Step into a private hallway or room and stand up while dialing—standing opens your breathing.",
        "Keep your 1-line goal, calendar, and reference number open right in front of you.",
        "Count 3-2-1 and tap Dial before your brain talks you out of it; celebrate the instant relief afterward."
      ]
    },
    "ko": {
      "T": "콜포비아 강함 — 조용한 자리에서 서서 2줄 첫마디를 보고 읽으며 3-2-1에 바로 누르세요",
      "D": "인지행동치료(CBT) 원리에 따르면 전화 공포는 실제 90초 통화가 아니라 \"걸기 전의 불확실성\"에서 커집니다. 첫 2줄을 미리 적고 서서 통화하면 호흡이 안정되고 1분 만에 해방감을 느낍니다.",
      "S": "\"안녕하세요, [이름]입니다. [핵심 용건 1줄] 문의드리려고 연락드렸습니다. 확인 부탁드려도 될까요? (예상 밖 질문 시: 잠깐 확인 후 다시 연락드리겠습니다!)\"",
      "L": [
        "다른 사람 시선이 없는 조용한 곳으로 이동해 일어선 채로 통화 버튼을 누르세요.",
        "핵심 용건 1줄·달력·예약번호를 눈앞 화면에 미리 띄워 두세요.",
        "고민이 길어지기 전에 3-2-1 세고 바로 누르세요. 끊는 순간의 시원함이 다음 통화를 쉽게 만듭니다."
      ]
    },
    "zh": {
      "T": "强烈畏惧拨号——站起身来、一字不差照念前2句，默数3-2-1按通！",
      "D": "CBT暴露原理证实：打电话痛苦100%来自拨通前的未知幻想，而不是真开口那90秒。站立起来能撑开横膈膜让声音稳定，拿小纸条照念开场句更直接卸光工作记忆焦虑！",
      "S": "“您好，我叫[姓名]。我打电话是想办理/咨询[这一件具体目标]——请问您这边能帮我转接或指引一下吗？（真遇到意外没查到的问题时说：不好意思我确认一下稍后再回电给您，谢谢！）”",
      "L": [
        "躲进安静楼梯间或空房间，并且务必站着拨号——站姿一秒打开胸腔呼吸",
        "通话目标1句话、日历和订单参考号提前全摊在眼前桌面绝不用脑背",
        "心里数3-2-1抢在大脑开始找借口前按通；挂完后痛快享受如释重负的感觉"
      ]
    },
    "ja": {
      "T": "電話恐怖が強め——立ち上がって最初の2行をそのまま音読し、3-2-1で発信！",
      "D": "CBTのエクスポージャー原則が示す通り、電話回避の苦痛は実際の90秒間ではなく「かける前の不確実な想像」だけで膨らみます。立って台本を読むだけで声と呼吸が安定します。",
      "S": "「お世話になっております、〇〇と申します。［1行の目的］について伺いたくお電話しました。ご担当の方をお願いできますでしょうか？（※不意の質問には：確認して折り返しお電話いたします、ありがとうございます！）」",
      "L": [
        "静かな廊下や個室へ移動し、立った姿勢のままダイヤルする（立つことで横隔膜が開く）",
        "1行の目的メモ・予定表・照会番号を目の前にすべて開いてから押す",
        "脳が言い訳を考える前に3-2-1で発信ボタンを押し、通話後の解放感をしっかり味わう"
      ]
    },
    "de": {
      "T": "Starke Anruf-Hemmung — Aufstehen, 2 Zeilen wörtlich ablesen & auf 3-2-1 wählen!",
      "D": "CBT-Prinzipien zeigen: Telefonangst nährt sich allein aus der Ungewissheit VOR dem Gespräch — fast nie aus den realen 90 Sekunden. Aufstehen öffnet das Zwerchfell, und Ablesen nimmt jeden Denk-Druck weg.",
      "S": "„Hallo, mein Name ist [Name]. Ich rufe an wegen [1-Zeilen-Ziel] — könnten Sie mir da kurz weiterhelfen? (Bei unerwarteter Frage: Ich schaue kurz nach und melde mich gleich wieder, danke!)“",
      "L": [
        "In einen ruhigen Flur oder Raum gehen & beim Wählen hinstellen — Stehen beruhigt die Stimme",
        "1-Zeilen-Ziel, Kalender und Referenznummer schon sichtbar vor dir liegen haben",
        "3-2-1 zählen und tippen, bevor der Kopf Ausreden erfindet; die Erleichterung danach genießen"
      ]
    },
    "fr": {
      "T": "Forte appréhension — Levez-vous, lisez vos 2 lignes mot à mot & appelez sur 3-2-1 !",
      "D": "Selon les principes TCC, la peur vient uniquement de l’incertitude avant de composer, rarement des 90 secondes d’échange. Être debout stabilise la respiration et lire un script soulage l’esprit.",
      "S": "« Bonjour, je m’appelle [Prénom]. J’appelle pour [objectif en 1 ligne] — pouvez-vous m’orienter vers la bonne personne ? (Et si question imprévue : Je vérifie cela et je vous rappelle, merci !) »",
      "L": [
        "Passer dans un couloir ou pièce calme et appeler debout pour ouvrir la respiration",
        "Avoir sous les yeux objectif, agenda et numéro de dossier avant de composer",
        "Compter 3-2-1 et appuyer avant que votre cerveau n’invente un report ; savourer le soulagement aussitôt"
      ]
    },
    "es": {
      "T": "Miedo intenso a llamar — Ponte de pie, lee 2 líneas literales y marca en 3-2-1",
      "D": "La terapia cognitivo-conductual muestra que la evitación crece por la incertidumbre anticipada, no por los 90 segundos reales de charla. Leer tu apertura escrito mientras estás de pie relaja el diafragma y quita carga mental.",
      "S": "\"Hola, me llamo [Nombre]. Llamo por [meta en 1 línea]: ¿podría indicarme cómo gestionarlo? (Y si preguntan algo imprevisto: Déjeme verificarlo y vuelvo a llamar en un momento, gracias.)\"",
      "L": [
        "Sal a un pasillo o cuarto tranquilo y quédate de pie al marcar para liberar la respiración.",
        "Ten abiertos delante tu meta de 1 línea, calendario y número de expediente.",
        "Cuenta 3-2-1 y pulsa Llamar antes de pensarlo dos veces; disfruta el alivio inmediato al colgar."
      ]
    },
    "pt": {
      "T": "Receio forte de ligar — Fique de pé, leia 2 linhas prontas e disque em 3-2-1",
      "D": "Princípios da TCC mostram que a evitação cresce pela incerteza antecipada, não pelos 90 segundos reais da conversa. Ler sua abertura escrita em pé abre a respiração e tira o peso da memória.",
      "S": "\"Oi, meu nome é [Nome]. Estou ligando para [meta em 1 linha] — você consegue me orientar? (E se surgir algo inesperado: Deixa eu checar aqui e retorno em seguida, obrigado!)\"",
      "L": [
        "Vá para um corredor ou quarto reservado e fique de pé ao discar para soltar o fôlego.",
        "Deixe sua meta de 1 linha, agenda e protocolo abertos bem na sua frente.",
        "Conte 3-2-1 e toque em Ligar antes do cérebro inventar desculpas; comemore o alívio logo após desligar."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Call Friction — Batch 2 Quick Calls Into One 10-Minute Slot",
      "D": "Once you dial Call #1, momentum carries you effortlessly through Call #2.",
      "S": "\"Write 2 bullets, stand up, clear both calls in 10 minutes flat.\"",
      "L": [
        "Write 2 bullet points before dialing so nothing gets skipped.",
        "Use speakerphone or earbuds so your hands stay free to jot notes.",
        "Reward yourself with coffee or a stretch right after hanging up."
      ]
    },
    "ko": {
      "T": "가벼운 통화 부담 — 미뤄둔 전화 2건을 10분 한 타임에 몰아서 끝내세요",
      "D": "첫 통화 버튼만 누르면 탄력이 붙어 두 번째 통화는 훨씬 가볍게 끝납니다.",
      "S": "\"메모 2줄, 서서 통화, 10분 만에 2건 깔끔히 끝내기.\"",
      "L": [
        "통화 전 확인할 항목 2가지만 메모해 빠뜨림을 막으세요.",
        "이어폰을 끼고 손을 자유롭게 두면 메모하기 훨씬 편합니다.",
        "전화를 끊자마자 작은 휴식으로 깔끔한 성취감을 챙기세요."
      ]
    },
    "zh": {
      "T": "轻度打怵——把两通小电话打包进一个“10分钟清零段”连拨搞定",
      "D": "只要第1通拨通打破沉默，顺着热乎手感10分钟连打完第2通简直毫不费力。",
      "S": "“列好2条重点，站起来，10分钟整两通电话全清零。”",
      "L": [
        "拨号前随手记2条要点免得挂断漏问事情",
        "打开免提或戴上耳机，腾出双手方便记对方报的日期时间",
        "挂掉电话立马奖励自己喝口好咖啡或畅快伸个大懒腰"
      ]
    },
    "ja": {
      "T": "軽い抵抗感——2本の電話を「10分バッチ枠」にまとめて一気に片づける",
      "D": "1本目をかけてエンジンが温まれば、そのまま2本目も驚くほど楽にかけられます。",
      "S": "「要点を2つ書き、立ち上がり、10分で2本とも片づける。」",
      "L": [
        "発信前に聞くこと2点をメモして聞き忘れを防ぐ",
        "スピーカーかイヤホンを使い、両手を空けて日時をメモできるようにする",
        "切った直後に美味しいコーヒーや伸びで小さなご褒美をあげる"
      ]
    },
    "de": {
      "T": "Leichte Reibung — 2 Anrufe in einen einzigen 10-Min-Slot bündeln",
      "D": "Sobald Anruf #1 durch ist, trägt dich der Schwung mühelos durch Anruf #2.",
      "S": "„2 Stichpunkte notieren, aufstehen, beide Anrufe in 10 Minuten erledigen.“",
      "L": [
        "2 knappe Stichpunkte vor dem Wählen aufschreiben",
        "Freisprecher oder Headset nutzen, damit die Hände zum Notieren frei bleiben",
        "Direkt nach dem Auflegen mit Kaffee oder kurzem Strecken belohnen"
      ]
    },
    "fr": {
      "T": "Légère friction — Groupez 2 petits appels dans un créneau de 10 minutes",
      "D": "Une fois le premier appel passé, l’élan porte facilement jusqu’au second.",
      "S": "« Noter 2 points, se lever, boucler les deux appels en 10 min chrono. »",
      "L": [
        "Noter 2 repères clés avant de composer pour ne rien oublier",
        "Utiliser haut-parleur ou écouteurs afin de garder les mains libres pour noter",
        "S’offrir un café ou un grand étirement juste après avoir raccroché"
      ]
    },
    "es": {
      "T": "Fricción leve — Agrupa 2 llamadas cortas en una franja de 10 minutos",
      "D": "En cuanto haces la llamada nº 1, la inercia hace que la segunda salga sin esfuerzo.",
      "S": "\"Anoto 2 puntos, me pongo de pie y resuelvo ambas llamadas en 10 minutos.\"",
      "L": [
        "Escribe 2 guiones breves antes de discar para no olvidar nada.",
        "Usa altavoz o auriculares para tener manos libres y tomar nota.",
        "Premia el cierre con agua, café o un estiramiento al colgar."
      ]
    },
    "pt": {
      "T": "Atrito leve — Agrupe 2 ligações rápidas num bloco de 10 minutos",
      "D": "Depois da primeira chamada, o embalo leva você direto pela segunda sem peso.",
      "S": "\"2 tópicos anotados, postura de pé e resolvo as duas em 10 minutos.\"",
      "L": [
        "Anote 2 pontos objetivos antes de discar para não pular nada.",
        "Use viva-voz ou fone para deixar as mãos livres para anotações.",
        "Recompense-se com um café ou alongamento assim que desligar."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Comfortable Communicator — Clear & Steady Phone Presence",
      "D": "You handle live voice calls smoothly. Keep using concise opening lines to save everyone time.",
      "S": "\"Clear opener, kind tone, fast resolution.\"",
      "L": [
        "Confirm any dates or numbers briefly before hanging up.",
        "Keep a pen nearby for confirmation codes.",
        "Enjoy solving in 2 minutes what 10 emails would take."
      ]
    },
    "ko": {
      "T": "편안한 통화 자신감 — 명료하고 차분한 소통 역량입니다",
      "D": "실시간 음성 통화를 여유롭게 소화하고 계십니다. 지금의 간결한 소통 습관을 유지하세요.",
      "S": "\"명확한 첫마디, 따뜻한 톤, 빠른 해결.\"",
      "L": [
        "통화 마무리 전 날짜·시간을 한 번만 복창해 정확도를 높이세요.",
        "접수번호를 적을 메모지를 곁에 두세요.",
        "메일 10통 걸릴 일을 2분 만에 해결하는 효율을 누리세요."
      ]
    },
    "zh": {
      "T": "沟通顺畅老练——清晰平稳的语音气场",
      "D": "你早已能坦然自若打各类即时电话。继续用好干脆利落的开场白替双方省下宝贵时间。",
      "S": "“清晰开场、温和语调、2分钟搞定10封邮件才扯清的事。”",
      "L": [
        "挂断前简明复述一遍确认双方说好的时间或数字",
        "桌边常备一支笔随时顺手记受理编号",
        "享受2分钟爽快拍板胜过打十来回拉锯文字消息的效率感"
      ]
    },
    "ja": {
      "T": "快適なコミュニケーター——落ち着いて明快な電話力",
      "D": "音声通話をスムーズにこなせています。簡潔な切り出しでお互いの時間を節約できています。",
      "S": "「明快なひと言、穏やかな声、10通のメールより速い2分間。」",
      "L": [
        "切る前に日時や番号を短く復唱して確認する",
        "受付番号用のペンを手元に常備する",
        "メール10往復分の用件を2分で終える爽快さを楽しむ"
      ]
    },
    "de": {
      "T": "Entspannter Kommunikator — klar & ruhig am Telefon",
      "D": "Du meisterst Live-Telefonate souverän und kommst freundlich auf den Punkt.",
      "S": "„Klarer Einstieg, freundlicher Ton, schnelle Lösung.“",
      "L": [
        "Termine oder Zahlen vor dem Auflegen kurz bestätigen",
        "Einen Stift für Vorgangsnummern griffbereit halten",
        "Genießen, in 2 Min. zu klären, wofür 10 Mails nötig wären"
      ]
    },
    "fr": {
      "T": "À l’aise à l’oral — présence calme et efficace au téléphone",
      "D": "Vous gérez les appels sans heurt et faites gagner du temps à tout le monde.",
      "S": "« Amorce claire, ton cordial, solution en 2 minutes. »",
      "L": [
        "Recaler brièvement dates ou numéros avant de raccrocher",
        "Garder un stylo à portée pour les références de suivi",
        "Apprécier de régler en 2 min ce qui demanderait 10 e-mails"
      ]
    },
    "es": {
      "T": "Comunicación telefónica fluida — Presencia clara y serena",
      "D": "Manejas llamadas en vivo con soltura. Sigue usando aperturas breves para ahorrar tiempo.",
      "S": "\"Apertura directa, tono cordial y solución rápida.\"",
      "L": [
        "Confirma fechas o códigos brevemente antes de despedirte.",
        "Ten papel o notas a mano para códigos de confirmación.",
        "Disfruta resolver en 2 minutos lo que llevaría 10 correos."
      ]
    },
    "pt": {
      "T": "Boa desenvoltura ao telefone — Voz clara e firme",
      "D": "Você lida bem com ligações diretas. Mantenha aberturas enxutas para ganhar tempo.",
      "S": "\"Abertura clara, tom gentil, resolução rápida.\"",
      "L": [
        "Confirme datas ou números brevemente antes de encerrar.",
        "Tenha notas prontas para códigos de atendimento.",
        "Curta resolver em 2 minutos o que levaria 10 e-mails."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_difficult_call_starter_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function loc(o) {
    if (!o) return '';
    return o[state.lang] || o.en || '';
  }

  function pickTier(tierObj) {
    return tierObj[state.lang] || tierObj.en;
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "difficult_call_starter_complete", {
        tool_slug: "difficult-phone-call-starter",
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
      lbl.textContent = loc(ax);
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
    var tObj = pickTier(res.tier);

    document.getElementById('verdictTitle').textContent = tObj.T;
    document.getElementById('verdictDesc').textContent = tObj.D;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = tObj.S;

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
    tObj.L.forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/difficult-phone-call-starter.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "difficult-phone-call-starter",
        filename: "dopabrain-difficult-phone-call-starter-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#14b8a6",
        accent2: "#0ea5e9"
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
