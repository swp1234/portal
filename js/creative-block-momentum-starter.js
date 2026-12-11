/* Creative Block & Blank-Page Momentum Starter
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Creative Block & Blank-Page Momentum Starter | DopaBrain",
    "metaDesc": "Staring at a blinking cursor on a blank doc, canvas, or codebase while your inner editor kills every first line? Diagnose 5 creative-friction locks locally and ship a messy 5-minute draft.",
    "kicker": "CREATIVE BLOCK • UGLY-FIRST-DRAFT MOMENTUM",
    "heroTitle": "Creative Block & Blank-Page Momentum Starter",
    "heroLead": "Staring at a blinking cursor on a blank doc, canvas, or codebase while your inner editor kills every first line? Diagnose 5 creative-friction locks locally and ship a messy 5-minute draft.",
    "chip1": "5 Creative Locks",
    "chip2": "5-Min Ugly Draft",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT WHAT IS FREEZING YOUR CREATIVE FLOW (1 = FLOWING, 5 = STUCK)",
    "step1Title": "Which friction trap is keeping the page blank right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Write 1 intentionally messy, imperfect starting sentence or bullet right here (100% local):",
    "ctaBtn": "Unlock My 5-Minute Creative Sprint",
    "resultBadge": "STEP 2 • YOUR CREATIVE MOMENTUM PROTOCOL",
    "noteTitle": "Seed Line Already Started (Blank Page Broken!)",
    "meterLabel": "Creative Momentum Index",
    "scriptTitle": "Inner-Editor Timeout Cue",
    "stepsTitle": "3 Fast Moves to Separate Creating from Editing",
    "stickyTitle": "Ready to lock in a 10-minute no-backspace messy draft sprint?",
    "stickySub": "Launch the free Pomodoro Focus Timer next",
    "stickyBtn": "10-Min Sprint →",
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
    "title": "창작 막힘·백지 공포 탈출 & 첫 5분 모멘텀 스타터 | DopaBrain",
    "metaDesc": "빈 문서·캔버스·코드 에디터 앞에서 첫 줄을 쓰자마자 지우기를 반복하고 있나요? 5가지 창작 마찰 요인을 진단하고 5분 만에 거친 초안의 시동을 거세요.",
    "kicker": "창작 슬럼프·백지 공포 탈출 · 초안 스타터",
    "heroTitle": "창작 막힘·백지 공포 탈출 & 첫 5분 모멘텀 스타터",
    "heroLead": "빈 문서·캔버스·코드 에디터 앞에서 첫 줄을 쓰자마자 지우기를 반복하고 있나요? 5가지 창작 마찰 요인을 진단하고 5분 만에 거친 초안의 시동을 거세요.",
    "chip1": "5가지 창작 잠금",
    "chip2": "5분 거친 초안",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 창작 흐름을 막고 있는 요인 점검 (1 = 원활함, 5 = 꽉 막힘)",
    "step1Title": "지금 첫 줄을 못 쓰게 만드는 가장 큰 방해 요소는 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 일부러 투박하고 완벽하지 않게 써보는 나의 첫 문장·아이디어 1줄 (100% 로컬):",
    "ctaBtn": "내 5분 창작 시동 프로토콜 보기",
    "resultBadge": "2단계 • 백지 공포 탈출 모멘텀 프로토콜",
    "noteTitle": "이미 시작된 첫 문장 (백지 상태 돌파!)",
    "meterLabel": "창작 시동 탄력도",
    "scriptTitle": "내면의 비평가를 잠시 내보내는 문장",
    "stepsTitle": "생성과 수정을 분리해 흐름을 여는 3단계",
    "stickyTitle": "지금 바로 백스페이스 금지 10분 초안 스프린트를 시작해 볼까요?",
    "stickySub": "무료 뽀모도로 타이머로 10분 거침없이 써 내려가기",
    "stickyBtn": "10분 스프린트 →",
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
    "title": "创意卡壳与空白页起步动能激活器 | DopaBrain",
    "heroTitle": "创意卡壳与空白页起步动能激活器",
    "heroLead": "写不出或画不出来通常不是没才华，而是内心的“评审员”上岗太早。在本地找出卡住你的5类心理阻力，用7分钟无修改初稿瞬间起跑。",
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
    "metaDesc": "盯着空白页半小时写不出一个字？本地诊断5大创意冻结卡点，激活“7分钟无退格草稿”跳过内部挑刺瞬间起步。",
    "kicker": "创造破冰 • 空白页起步动能激活",
    "chip1": "5大创意阻力",
    "chip2": "7分钟起步法",
    "step1Badge": "第 1 步 • 评估面对空白页时的卡顿度（1 = 顺畅，5 = 完全冻结）",
    "step1Title": "是什么让你停在起跑线前迟迟下不了第一笔？",
    "step1Sub": "创意草稿提示与回答100%留在本地，安全保护未成品灵感。",
    "inputLabel": "选填：我准备在7分钟内硬着头皮开写/起稿的一个粗糙主题（100%本地）：",
    "ctaBtn": "解锁我的起步动能方案",
    "resultBadge": "第 2 步 • 关掉内心评审员的7分钟起跑协议",
    "noteTitle": "本轮7分钟草稿起点",
    "meterLabel": "创意流动与破冰度",
    "scriptTitle": "对内心完美主义挑刺者说的一句话",
    "stepsTitle": "打破空白页焦虑、先让作品动起来的3个反直觉小招",
    "stickyTitle": "想边开轻柔环境音边进行7分钟不许删改冲刺？",
    "stickySub": "打开免费白噪音自然混音器进入流状态",
    "stickyBtn": "7分钟起跑音 →"
  },
  "ja": {
    "title": "クリエイティブ停滞＆白紙突破モーメンタム | DopaBrain",
    "heroTitle": "クリエイティブ停滞＆白紙突破モーメンタム",
    "heroLead": "手が止まる原因は才能不足ではなく「内なる検閲官の早すぎる登場」です。5つの心理的ブレーキをローカルで見極め、7分間の粗い初稿で流れを取り戻します。",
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
    "metaDesc": "白い画面の前で30分以上手が止まっていませんか？5つの創造性ブロック要因をローカル点検し、7分間のバックスペース禁止下書きで一気に動き出します。",
    "kicker": "創造性起動 • 白紙フリーズ突破",
    "chip1": "5つのブレーキ",
    "chip2": "7分粗稿起動",
    "step1Badge": "STEP 1 • 白紙フリーズ度を評価（1 = スムーズ、5 = 完全停止）",
    "step1Title": "最初の一歩を重くして手を止めている原因は何ですか？",
    "step1Sub": "入力とテーマメモはブラウザ内にのみ保存され、外部へは送信されません。",
    "inputLabel": "任意：このあと7分だけ荒く書き出してみるテーマ1つ（100% ローカル）：",
    "ctaBtn": "突破モーメンタムを起動する",
    "resultBadge": "STEP 2 • 内なる批判を黙らせる7分スタート手順",
    "noteTitle": "7分粗稿のターゲット",
    "meterLabel": "創造的モーメンタム度",
    "scriptTitle": "完璧主義のブレーキを外す合言葉",
    "stepsTitle": "白紙の緊張をほどき流れを呼び戻す3つの逆説メソッド",
    "stickyTitle": "穏やかな環境音を流しながら7分間ノンストップ下書きを試しますか？",
    "stickySub": "無料のホワイトノイズ・自然音ミキサーを開く",
    "stickyBtn": "7分集中音 →"
  },
  "es": {
    "skip": "Ir a la herramienta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Arranque Contra Bloqueo Creativo y Página en Blanco | DopaBrain",
    "heroTitle": "Arranque Contra Bloqueo Creativo y Página en Blanco",
    "heroLead": "¿Atrapado mirando el cursor mientras tu editor interno destruye cada línea antes de nacer? Diagnostica 5 frenos en local y arranca con un borrador libre de 5 minutos.",
    "metaDesc": "¿Frente al cursor parpadeando en un documento en blanco porque tu editor interno borra cada primera frase? Diagnostica 5 bloqueos en local y saca un borrador de 5 min.",
    "kicker": "BLOQUEO CREATIVO • IMPULSO CON PRIMER BORRADOR",
    "chip1": "5 Frenos Creativos",
    "chip2": "Borrador Feo 5 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • DETECTA QUÉ CONGELA TU FLUJO CREATIVO (1 = FLUIDO, 5 = BLOQUEADO)",
    "step1Title": "¿Qué trampa de fricción mantiene la página en blanco ahora mismo?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Escribe aquí 1 frase o idea intencionalmente imperfecta para romper el hielo (100 % local):",
    "ctaBtn": "Desbloquear mi Sprint Creativo de 5 Min",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE IMPULSO CREATIVO",
    "noteTitle": "Línea Semilla Ya Iniciada (¡Página en Blanco Rota!)",
    "meterLabel": "Índice de Impulso Creativo",
    "scriptTitle": "Pausa del Editor Interno",
    "stepsTitle": "3 Pasos Rápidos Para Separar Crear de Editar",
    "stickyTitle": "¿Listo para 10 minutos seguidos sin pulsar la tecla de borrar?",
    "stickySub": "Abre gratis el Temporizador de Enfoque 10 Min",
    "stickyBtn": "Sprint 10 Min →"
  },
  "pt": {
    "skip": "Ir para a ferramenta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Impulso Contra Bloqueio Criativo e Página em Branco | DopaBrain",
    "heroTitle": "Arranque Contra Bloqueio Criativo e Página em Branco",
    "heroLead": "Encarando a tela vazia enquanto seu crítico interno reprova cada frase antes mesmo de sair? Identifique 5 travas localmente e destrave um rascunho de 5 minutos.",
    "metaDesc": "Parado olhando o cursor piscar no documento vazio porque o crítico interno apaga toda primeira linha? Diagnostique 5 travas localmente e escreva um rascunho em 5 minutos.",
    "kicker": "BLOQUEIO CRIATIVO • RASCUNHO IMPERFEITO 5 MIN",
    "chip1": "5 Travas Criativas",
    "chip2": "Rascunho Livre 5m",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • IDENTIFIQUE O QUE TRAVA SUA CRIAÇÃO (1 = FLUINDO, 5 = TRAVADO)",
    "step1Title": "Qual armadilha está deixando a página em branco neste momento?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Escreva 1 frase ou tópico propositalmente imperfeito agora mesmo (100 % local):",
    "ctaBtn": "Destravar Meu Sprint Criativo de 5 Min",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE IMPULSO CRIATIVO",
    "noteTitle": "Semente Já Iniciada (Página em Branco Quebrada!)",
    "meterLabel": "Índice de Tração Criativa",
    "scriptTitle": "Comando de Pausa para o Crítico Interno",
    "stepsTitle": "3 Movimentos Rápidos para Separar Criar de Editar",
    "stickyTitle": "Pronto para rodar 10 minutos sem encostar na tecla Backspace?",
    "stickySub": "Abra grátis o Timer de Foco Pomodoro",
    "stickyBtn": "Sprint 10 Min →"
  },
  "de": {
    "title": "Kreativblockade-Löser & Leere-Seite-Starter | DopaBrain",
    "heroTitle": "Kreativblockade-Löser & Leere-Seite-Starter",
    "heroLead": "Blockaden entstehen selten durch Ideenmangel, sondern weil der innere Kritiker zu früh übernimmt. Prüfe 5 mentale Bremsen lokal für deinen 7-Min-Kickstart.",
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
    "metaDesc": "Starrst du seit 30 Minuten auf ein leeres Dokument? Analysiere 5 Kreativ-Bremsen lokal und starte sofort mit einem 7-Minuten-Roh-Entwurf ohne Rücktaste.",
    "kicker": "KREATIV-FLOW • LEERE-SEITE-STARTER",
    "chip1": "5 Kreativ-Bremsen",
    "chip2": "7-Min-Rohstart",
    "step1Badge": "SCHRITT 1 • BLOCKADEGRAD PRÜFEN (1 = IM FLOW, 5 = BLOCKIERT)",
    "step1Title": "Was hält dich gerade vor dem allerersten Strich oder Satz zurück?",
    "step1Sub": "Alle Notizen bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein grobes Thema für einen 7-Minuten-Schreibsprint ohne Löschen (100 % lokal):",
    "ctaBtn": "Mein Start-Protokoll generieren",
    "resultBadge": "SCHRITT 2 • DEIN 7-MINUTEN-KICKSTART OHNE KRITIKER",
    "noteTitle": "Mein 7-Min-Startthema",
    "meterLabel": "Kreativer Bewegungsfluss",
    "scriptTitle": "Satz gegen den inneren Zensor",
    "stepsTitle": "3 unkonventionelle Impulse für sofortige Bewegung auf der Seite",
    "stickyTitle": "Sanftes Hintergrundrauschen für 7 Minuten Roh-Entwurf aktivieren?",
    "stickySub": "Kostenlosen White-Noise-Mixer öffnen",
    "stickyBtn": "7m Flow-Klang →"
  },
  "fr": {
    "title": "Débloqueur Créatif & Élan Page Blanche | DopaBrain",
    "heroTitle": "Débloqueur Créatif & Élan Page Blanche",
    "heroLead": "Le blocage vient rarement d’un manque d’idées : c’est le critique intérieur qui s’allume trop tôt. Auditez 5 résistances en local et lancez votre premier jet en 7 minutes.",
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
    "metaDesc": "Bloqué devant une page blanche depuis 30 minutes ? Auditez 5 freins créatifs en local et démarrez avec un brouillon brut de 7 minutes sans touche retour.",
    "kicker": "ÉLAN CRÉATIF • SORTIR DE LA PAGE BLANCHE",
    "chip1": "5 freins créatifs",
    "chip2": "Jet brut 7 min",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LE BLOCAGE (1 = FLUIDE, 5 = FIGÉ)",
    "step1Title": "Qu’est-ce qui retient votre tout premier mot ou trait aujourd’hui ?",
    "step1Sub": "Vos brouillons et réponses restent 100 % locaux dans votre navigateur.",
    "inputLabel": "Optionnel : Le sujet que j’esquisse sans censure pendant 7 min (100 % local) :",
    "ctaBtn": "Débloquer mon élan créatif",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE PREMIER JET EN 7 MIN",
    "noteTitle": "Mon thème d’élan en 7 minutes",
    "meterLabel": "Fluidité créative actuelle",
    "scriptTitle": "Phrase pour couper le critique intérieur",
    "stepsTitle": "3 leviers rapides pour faire bouger la matière dès maintenant",
    "stickyTitle": "Un son ambiant doux pour tenir 7 minutes d’écriture brute ?",
    "stickySub": "Ouvrir notre Mixeur Bruit Blanc gratuit",
    "stickyBtn": "Son 7m →"
  },
  "ru": {
    "title": "Старт против творческого ступора | DopaBrain",
    "heroTitle": "Старт против творческого ступора",
    "heroLead": "Отключите внутреннего критика и сломайте страх чистого листа за 5 минут.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "क्रिएटिव ब्लॉक व ब्लैंक-पेज स्टार्टर | DopaBrain",
    "heroTitle": "क्रिएटिव ब्लॉक व ब्लैंक-पेज स्टार्टर",
    "heroLead": "भीतर के आलोचक को रोकें और 5-मिनट रफ़ ड्राफ्ट स्प्रिंट से रचनात्मक प्रवाह शुरू करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pemecah Creative Block & Halaman Kosong | DopaBrain",
    "heroTitle": "Pemecah Creative Block & Halaman Kosong",
    "heroLead": "Matikan editor batin terlalu dini dan mulai draf kasar 5 menit tanpa takut salah.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Yaratıcı Tıkanıklık ve Boş Sayfa Başlatıcı | DopaBrain",
    "heroTitle": "Yaratıcı Tıkanıklık ve Boş Sayfa Başlatıcı",
    "heroLead": "İç eleştirmeni susturun ve 5 dakikalık ham taslakla akışı hemen başlatın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "premature_editing",
    "en": "Premature Editing — Judging and deleting every sentence before finishing paragraph one",
    "ko": "조기 편집 병목 — 첫 문단도 끝나기 전에 문장을 평가하고 계속 지움",
    "zh": "刚写出第一句话就在心里挑刺、忍不住按退格重改",
    "ja": "1行書くたびに脳内でダメ出しして消してしまう",
    "de": "Vorzeitiges Redigieren: jeden ersten Satz sofort wieder löschen",
    "fr": "Édition prématurée : corriger ou effacer dès la première phrase",
    "es": "Edición prematura — Juzgar y borrar cada frase antes de terminar siquiera el primer párrafo",
    "pt": "Edição precoce — Julgar e apagar cada frase antes mesmo de terminar o primeiro parágrafo"
  },
  {
    "id": "vague_scope",
    "en": "Oversized Scope — Trying to imagine the finished masterpiece instead of one tiny piece",
    "ko": "거대한 완성품 압박 — 작은 조각 하나가 아니라 최종 걸작 전체를 한 번에 떠올림",
    "zh": "题目太大太泛（比如“写一篇很棒的东西”），无从下口",
    "ja": "テーマが広すぎて（「良い作品を作る」など）どこから手をつけるか曖昧",
    "de": "Vages Riesenziel („etwas Tolles machen“) ohne klaren Einstieg",
    "fr": "Cadre trop flou (« faire un chef-d’œuvre ») sans angle d’attaque",
    "es": "Alcance gigante — Intentar visualizar toda la obra maestra en vez de una esquina pequeña",
    "pt": "Escopo gigante — Tentar enxergar a obra pronta inteira em vez de uma única peça pequena"
  },
  {
    "id": "taste_gap",
    "en": "Taste-Skill Friction — Comparing your raw draft to someone else’s 10th published revision",
    "ko": "안목과 초안의 괴리 — 내 날것의 초안을 타인의 10차 완성본과 비교함",
    "zh": "自己的审美眼界太高，讨厌刚开始写出来那么“丑”的初稿",
    "ja": "理想の完成度が高すぎて、未熟な初稿を見るのがつらい",
    "de": "Geschmacks-Lücke: der raue Entwurf wirkt neben Idealen peinlich",
    "fr": "Écart avec son propre goût : supporter difficilement un brouillon imparfait",
    "es": "Brecha entre gusto y práctica — Comparar tu borrador crudo con la décima revisión publicada de otros",
    "pt": "Abismo gosto vs. prática — Comparar seu rascunho cru com a 10ª versão polida de outra pessoa"
  },
  {
    "id": "input_drought",
    "en": "Empty Tank / Burnout — Trying to produce ideas without recent walks, reading, or play",
    "ko": "영감 고갈 — 산책·관찰·충전 없이 메마른 상태에서 아이디어만 쥐어짬",
    "zh": "脑子已经空转疲惫，却没有先去散步或补充真实素材输入",
    "ja": "インプット切れや脳疲労のまま無理にひねり出そうとしている",
    "de": "Input-Dürre: leerer Kopf ohne frische Beobachtung oder Bewegung",
    "fr": "Panne d’inspiration par manque de recharge ou d’observation réelle",
    "es": "Tanque vacío / desgaste — Intentar producir ideas sin caminatas, lectura o juego reciente",
    "pt": "Tanque vazio — Tentar gerar ideias novas sem caminhadas, leitura ou lazer recente"
  },
  {
    "id": "audience_fear",
    "en": "Imagined Critics — Writing defensively for skeptical critics instead of one curious friend",
    "ko": "가상의 비평가 의식 — 호기심 있는 친구 1명이 아니라 까다로운 심사위원을 의식함",
    "zh": "下笔前就总在脑补“别人或甲方看到会不会觉得很蠢”",
    "ja": "公開する前から「他人に変だと思われないか」を気にして固まる",
    "de": "Publikumsangst („Was denken andere?“) blockiert die Rohfassung",
    "fr": "Peur du regard des autres dès le brouillon privé",
    "es": "Críticos imaginarios — Escribir a la defensiva para escépticos en lugar de un amigo curioso",
    "pt": "Críticos imaginários — Criar na defensiva pensando em julgadores em vez de um amigo curioso"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Inner-Editor Lockout — Ban Backspace for 7 Minutes & Write \"Badly\" on Purpose",
      "D": "Neuroscience imaging of jazz improvisation and writing (Charles Limb) shows the brain’s self-monitoring editor (DLPFC) actively suppresses generative flow when both run simultaneously. Give yourself permission to write a terrible first draft; you can always polish an existing page.",
      "S": "\"My job in the next 7 minutes is not to make it brilliant—my job is to make it exist.\"",
      "L": [
        "Open a scratchpad titled \"UGLY DRAFT — NO ONE SEES THIS\" and type 5 messy bullets without hitting backspace.",
        "Shrink the target to 1 tiny corner (one 3-line intro, one rough sketch, or one stub function).",
        "Step away for a 5-minute phone-free walk afterward—incubation solves stuck angles automatically."
      ]
    },
    "ko": {
      "T": "내면 비평가 과열 — 7분간 삭제 금지 룰로 \"일부러 형편없는 초안\"을 써 내려가세요",
      "D": "창작 뇌과학 연구에 따르면 평가·검열 회로(배외측 전전두피질)가 동시에 켜지면 아이디어 생성 회로가 억제됩니다. 일단 \"일부러 엉성한 초안\"을 7분간 쏟아내면 편집할 재료가 생겨 흐름이 즉시 열립니다.",
      "S": "\"앞으로 7분 동안 내 목표는 멋지게 만드는 게 아니라, 일단 존재하게 만드는 거야.\"",
      "L": [
        "파일명을 \"거친 초안 — 비공개\"로 열고 백스페이스 없이 5줄 메모만 거침없이 적으세요.",
        "전체 완성이 아니라 아주 작은 모서리 1개(3줄 도입·러프 스케치 1장)로 목표를 쪼개세요.",
        "7분 뒤 5분간 폰 없이 걸으면 뇌의 부화(Incubation) 효과로 다음 아이디어가 자연히 떠오릅니다."
      ]
    },
    "zh": {
      "T": "启动“允许写出垃圾初稿”的7分钟破冰",
      "D": "神经科学家Charles Limb在即兴创作脑扫描中发现：创作瞬间必须先让自我审查的前额叶退场，草稿才能流出来。",
      "S": "“前7分钟允许我写出世界上最乱七八糟的版本——不准改，只负责把原材料铺到纸上。”",
      "L": [
        "定好7分钟闹钟写“丑陋草稿”：期间禁止按退格键、字号调大只管写",
        "把范围缩成微小一角（例如只先写“正文第2段”或一个具体场景）",
        "真的完全空白时先不带手机快走5分钟再回来写第一句"
      ]
    },
    "ja": {
      "T": "「雑な7分間ドラフト」で検閲官を黙らせる段階",
      "D": "神経科学者チャールズ・リムの即興演奏研究では、創造的フローには自己評価ブレーキを一時的に緩める切り替えが不可欠と示されています。",
      "S": "「最初の7分間は史上最悪の下書きでいい。一切消さずに素材だけ紙に出し切る。」",
      "L": [
        "7分タイマーを押しバックスペース禁止で「粗い下書き」を一気に書く",
        "対象を最小の1パーツ（中間の1段落・1シーンだけ）に縮小する",
        "5分だけスマホを持たず歩いてから最初の一文に飛び込む"
      ]
    },
    "de": {
      "T": "7-Minuten-„Ugly-Draft“ gegen den inneren Zensor",
      "D": "Neurowissenschaftler Charles Limb zeigte im fMRT: Kreativer Fluss braucht ein vorübergehendes Abschalten des kritischen Selbst-Monitors.",
      "S": "„Die ersten 7 Minuten darf mein Entwurf furchtbar unfertig sein — nur Material zählt.“",
      "L": [
        "7 Min. „Ugly Draft“ tippen: Rücktaste verboten, erst nach dem Timer korrigieren",
        "Aufgabe radikal auf ein kleines Eckstück schrumpfen (z. B. nur einen Absatz)",
        "5 Minuten ohne Handy um den Block gehen und direkt mit dem ersten Satz starten"
      ]
    },
    "fr": {
      "T": "Démarrage en « Brouillon Moche » de 7 minutes",
      "D": "Les travaux de Charles Limb montrent que la fluidité créative exige de mettre en veille le juge intérieur le temps du premier jet.",
      "S": "« Pendant 7 minutes, j’ai le droit d’écrire un brouillon affreux — je mets juste la matière sur la table. »",
      "L": [
        "Régler 7 min de « brouillon moche » : touche retour interdite, on avance coûte que coûte",
        "Réduire l’objectif à une seule micro-partie (ex. juste le 2e paragraphe)",
        "Marcher 5 min sans téléphone avant d’attaquer directement par le milieu"
      ]
    },
    "es": {
      "T": "Bloqueo por editor interno — Prohíbe borrar 7 minutos y escribe «mal» a propósito",
      "D": "Estudios de neuroimagen sobre improvisación (Charles Limb) muestran que el monitor crítico (DLPFC) apaga la creatividad cuando intentas crear y editar a la vez. Date permiso para un borrador terrible: siempre puedes pulir una página ya escrita.",
      "S": "«Mi trabajo los próximos 7 minutos no es hacerlo brillante — mi trabajo es hacerlo existir.»",
      "L": [
        "Abre un archivo llamado «BORRADOR FEO — NADIE LO VE» y escribe 5 puntos crudos sin usar Retroceso.",
        "Reduce el blanco a 1 esquina diminuta (una intro de 3 líneas, un boceto o una función mínima).",
        "Sal a caminar 5 minutos sin móvil después; la incubación destraba ángulos sola."
      ]
    },
    "pt": {
      "T": "Crítico interno travado — Proíba Backspace por 7 minutos e escreva «feio» de propósito",
      "D": "Neuroimagens de improvisação e criação (Charles Limb) mostram que a área crítica (DLPFC) desliga o fluxo criativo quando criação e edição rodam juntas. Permita um primeiro rascunho ruim — é muito fácil lapidar algo que já existe.",
      "S": "«Meu trabalho nos próximos 7 minutos não é ficar brilhante — é existir no papel.»",
      "L": [
        "Abra um arquivo chamado «RASCUNHO FEIO — NINGUÉM VÊ» e digite 5 tópicos crus sem apagar nada.",
        "Encolha a meta para um cantinho mínimo (introdução de 3 linhas, rascunho de tela ou função base).",
        "Faça depois uma caminhada de 5 minutos sem celular — a incubação resolve nós sozinha."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Friction — Explain It Out Loud to One Friend First",
      "D": "You have real ideas waiting just beneath stiffness. Switching from \"formal presentation voice\" to \"explaining over coffee to a friend\" breaks stiffness in 60 seconds.",
      "S": "\"Write like I’m sending a helpful voice note to one curious friend.\"",
      "L": [
        "Start in the middle—skip the intro and build the single part you find most interesting first.",
        "Set a playful constraint (3 bullets only, 10-minute timer, or 2 colors).",
        "Save editing for a completely separate pass at least 30 minutes later."
      ]
    },
    "ko": {
      "T": "가벼운 시동 지연 — 친구 1명에게 말로 설명하듯 편하게 시작하세요",
      "D": "아이디어는 이미 안에 있지만 형식적인 완벽함이 입구를 막고 있습니다. 카페에서 친구에게 설명하듯 가볍게 시작하면 60초 만에 풀립니다.",
      "S": "\"호기심 많은 친구 한 명에게 편하게 설명해 주듯 가볍게 써 내려가자.\"",
      "L": [
        "어려운 도입부는 건너뛰고 가장 재미있는 중간 파트부터 먼저 만드세요.",
        "10분 제한이나 3문장 요약 같은 가벼운 제약 조건을 걸어 재미를 붙이세요.",
        "수정과 다듬기는 최소 30분 뒤 완전히 별도의 시간으로 분리하세요."
      ]
    },
    "zh": {
      "T": "改用“口述破冰”和限时小约束起飞",
      "D": "你已经有作品意识，只是总卡在开头那“完美的第一句”上消耗掉热情。",
      "S": "“假装我正在给一位好朋友语音口述这个想法，不追求华丽，先把意思讲顺。”",
      "L": [
        "先用手机语音备忘录或直接开口把核心意思说出来",
        "跳过让人纠结的开头引言，直接从中间最熟悉的一块写起",
        "先设定“10分钟只列5个丑点子”这种低压力起点"
      ]
    },
    "ja": {
      "T": "声に出す説明＆小さな制約で勢いをつける段階",
      "D": "作る力は十分ありますが、「完璧な書き出し」に引っかかって初速が落ちやすい状態です。",
      "S": "「親しい友人に面白く話して聞かせるつもりで、まず声とメモで形にする。」",
      "L": [
        "知人に口頭で説明する口調で音声メモや箇条書きを録る",
        "難しい冒頭を飛ばし、一番書きたい真ん中のパートから始める",
        "「10分で雑な案を5つだけ出す」という軽い制限でスタートする"
      ]
    },
    "de": {
      "T": "Laut-Erzählen & enge Zeitbox lösen den Einstieg",
      "D": "Die Substanz ist da — nur der Anspruch an den perfekten Einstieg bremst deinen ersten Impuls.",
      "S": "„Ich tue so, als würde ich diese Idee kurz einem neugierigen Freund erklären.“",
      "L": [
        "Idee 2 Minuten laut oder per Sprachnotiz wie für einen Freund erzählen",
        "Einleitung überspringen und direkt in der spannenden Mitte starten",
        "10-Min-Challenge: „Nur 5 unperfekte Skizzen aufs Papier bringen“"
      ]
    },
    "fr": {
      "T": "Passer par l’oral et démarrer par le milieu",
      "D": "La matière est là, mais la pression sur une introduction parfaite freine votre mise en route.",
      "S": "« Je raconte cette idée à voix haute comme à un ami curieux, puis je note tel quel. »",
      "L": [
        "Enregistrer un mémo vocal de 2 min comme pour expliquer à un ami",
        "Sauter l’introduction et démarrer directement par la scène du milieu",
        "Contrainte légère : trouver 5 ébauches imparfaites en 10 minutes"
      ]
    },
    "es": {
      "T": "Fricción moderada — Cuéntaselo en voz alta a un amigo primero",
      "D": "Tienes ideas listas justo debajo de la rigidez. Cambiar el «tono formal» por «contárselo con un café a un amigo» suelta todo en 60 segundos.",
      "S": "«Escribo como si enviara una nota de voz útil a una amistad curiosa.»",
      "L": [
        "Empieza por la mitad — salta la introducción y crea primero la parte que más te interesa.",
        "Ponte una restricción lúdica (solo 3 viñetas, timer de 10 minutos o 2 colores).",
        "Guarda la edición para una pasada totalmente separada al menos 30 minutos después."
      ]
    },
    "pt": {
      "T": "Atrito leve — Explique em voz alta para um amigo primeiro",
      "D": "Boas ideias já estão logo abaixo da rigidez. Trocar a «voz de palestra formal» por «contar tomando café com um amigo» destrava em 60 segundos.",
      "S": "«Escrevo como quem manda um áudio útil para um amigo curioso.»",
      "L": [
        "Comece pelo meio — pule a introdução e crie primeiro a parte que acha mais interessante.",
        "Crie uma regra divertida (só 3 tópicos, timer de 10 minutos ou 2 cores).",
        "Guarde a revisão para uma sessão separada pelo menos 30 minutos depois."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Open Creative Channel — Ride the Wave & Leave a Hook for Tomorrow",
      "D": "Your generative flow is humming. Stop while you still know what comes next (the Hemingway Bridge) so tomorrow’s session starts effortlessly.",
      "S": "\"Create freely first, edit kindly second.\"",
      "L": [
        "Protect this 30–45 minute window from notifications.",
        "Before stopping, jot 1 rough bullet for where tomorrow’s session picks up.",
        "Feed the tank later with curiosity—a walk, book, or music unrelated to work."
      ]
    },
    "ko": {
      "T": "창작 흐름 개방 — 좋은 탄력을 타되 내일 이어갈 고리를 남겨 두세요",
      "D": "생성 에너지가 아주 원활합니다. 완전히 바닥날 때까지 쓰기보다 다음에 쓸 1줄이 보일 때 멈추는 \"헤밍웨이 브릿지\"를 쓰면 내일도 쉽게 시작할 수 있습니다.",
      "S": "\"생성은 자유롭게 먼저, 편집은 다정하게 나중에.\"",
      "L": [
        "지금의 30~45분 몰입 구간은 알림을 완전히 차단해 지켜 주세요.",
        "마무리 전 내일 바로 이어갈 첫 줄 메모 1개를 남겨 두세요.",
        "작업 후에는 일과 무관한 산책·독서·음악으로 영감 탱크를 채워 두세요."
      ]
    },
    "zh": {
      "T": "稳定创作者节奏——用“海明威停笔法”延续动能",
      "D": "你能区分“狂奔起稿”和“冷静打磨”两个独立阶段，创作摩擦力已降到很低。",
      "S": "“在灵感还滚烫时留下清晰下一句路标停笔，明天坐下零秒继续。”",
      "L": [
        "在每天创作收尾前刻意写半截、留一句“明日接着写XX”的钩子",
        "固定每周补充一次不功利的散步、看展或阅读输血时段",
        "彻底拆开日程：今天只起稿、明天再来当挑剔的编辑"
      ]
    },
    "ja": {
      "T": "安定した創作リズム——「ヘミングウェイの橋」で継続",
      "D": "「勢いで出す時間」と「冷静に磨く時間」をうまく切り分けられています。",
      "S": "「次の一行が見えているところで筆を置き、明日の着手をゼロ秒にする。」",
      "L": [
        "毎日の終わりにあえて「次に書く一文」をメモしてから中断する",
        "週1回、目的のない散歩や美術・読書インプットの時間を確保する",
        "生成フェーズと編集フェーズを別日に分けて流れを守る"
      ]
    },
    "de": {
      "T": "Starker Schaffensfluss — mit „Hemingway-Brücke“ verstetigen",
      "D": "Du trennst souverän zwischen rohem Erzeugen und späterem Schleifen und kommst leicht in Schwung.",
      "S": "„Ich höre auf, solange ich die nächste Zeile schon weiß — morgen geht es nahtlos weiter.“",
      "L": [
        "Arbeitsblock beenden, wenn der nächste Gedanke bereits notiert ist",
        "Wöchentlich frische, zweckfreie Eindrücke (Walk, Buch, Ausstellung) tanken",
        "Schreib-Tag und Korrektur-Tag konsequent trennen"
      ]
    },
    "fr": {
      "T": "Belle fluidité créative — entretenez le « pont d’Hemingway »",
      "D": "Vous séparez naturellement la phase de création brute de la phase de relecture critique.",
      "S": "« Je m’arrête en sachant déjà la phrase suivante pour redémarrer sans friction demain. »",
      "L": [
        "Couper sa séance en notant la piste précise du lendemain",
        "Nourrir chaque semaine une sortie ou lecture gratuite sans objectif",
        "Séparer sur des créneaux distincts l’élan brut et l’édition exigeante"
      ]
    },
    "es": {
      "T": "Canal creativo abierto — Aprovecha la ola y deja un gancho para mañana",
      "D": "Tu flujo generativo avanza con fuerza. Detente cuando aún sepas qué sigue (Puente de Hemingway) para arrancar sin esfuerzo mañana.",
      "S": "«Crear con libertad primero, editar con amabilidad después.»",
      "L": [
        "Protege esta ventana de 30–45 minutos lejos de notificaciones.",
        "Antes de parar, deja 1 línea cruda indicando dónde retomas mañana.",
        "Alimenta tu mente luego con curiosidad — paseo, lectura o música distinta."
      ]
    },
    "pt": {
      "T": "Canal criativo aberto — Surfe a onda e deixe um gancho para amanhã",
      "D": "Seu fluxo está rendendo bem. Pare ainda sabendo qual é a próxima frase (Ponte de Hemingway) para retomar sem esforço amanhã.",
      "S": "«Criar com liberdade primeiro, lapidar com gentileza depois.»",
      "L": [
        "Proteja essa janela de 30–45 minutos sem notificações.",
        "Antes de parar, deixe 1 linha solta indicando onde continua amanhã.",
        "Abasteça sua criatividade depois com caminhada, música ou leitura fora do trabalho."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_creative_block_v1";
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
      window.gtag('event', "creative_block_complete", {
        tool_slug: "creative-block-momentum-starter",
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
      var shareUrl = "https://dopabrain.com/portal/tools/creative-block-momentum-starter.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "creative-block-momentum-starter",
        filename: "dopabrain-creative-block-momentum-starter-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#ec4899",
        accent2: "#8b5cf6"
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
