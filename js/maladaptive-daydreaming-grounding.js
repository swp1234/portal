/* Daydreaming Loop & Present-Moment Grounding Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Daydreaming Loop & Present-Moment Grounding Kit | DopaBrain",
    "metaDesc": "Losing hours inside vivid mental movies with music or pacing while real tasks pile up? Map 5 daydream triggers without shame locally and step gently back into the present room.",
    "kicker": "PRESENT-MOMENT RETURN • ZERO-SHAME GROUNDING",
    "heroTitle": "Daydreaming Loop & Present-Moment Grounding Kit",
    "heroLead": "Losing hours inside vivid mental movies with music or pacing while real tasks pile up? Map 5 daydream triggers without shame locally and step gently back into the present room.",
    "chip1": "5 Loop Triggers",
    "chip2": "Gentle Re-Entry",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • NOTICE WHAT PULLS YOU INTO MENTAL MOVIES (1 = RARE, 5 = STRONG)",
    "step1Title": "Which cues most often pull you away from the present moment?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One tiny 2-minute physical action I will do in the real room right now (100% local):",
    "ctaBtn": "Build Gentle Re-Entry Plan",
    "resultBadge": "STEP 2 • YOUR ZERO-SHAME PRESENT ANCHOR",
    "noteTitle": "My 2-Minute Real-Room Action",
    "meterLabel": "Present-Moment Grounding Anchor",
    "scriptTitle": "Kind Re-Entry Statement (Zero Self-Blame)",
    "stepsTitle": "3 Low-Friction Steps to Step Back Into Now",
    "stickyTitle": "Want a guided 5-4-3-2-1 sensory grounding session right now?",
    "stickySub": "Interactive sensory anchoring & calm breath pacer",
    "stickyBtn": "Open Grounding →",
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
    "title": "공상 루프·현실 감각 복귀 그라운딩 키트 | DopaBrain",
    "metaDesc": "음악을 듣거나 서성이며 머릿속 시나리오에 몇 시간씩 빠져 지내다 현실로 돌아오기 힘든가요? 죄책감 없이 5가지 공상 유발 신호를 점검하고 부드럽게 현재로 돌아오세요.",
    "kicker": "과도한 공상 멈춤 · 현재 감각 복귀 키트",
    "heroTitle": "공상 루프·현실 감각 복귀 그라운딩 키트",
    "heroLead": "음악을 듣거나 서성이며 머릿속 시나리오에 몇 시간씩 빠져 지내다 현실로 돌아오기 힘든가요? 죄책감 없이 5가지 공상 유발 신호를 점검하고 부드럽게 현재로 돌아오세요.",
    "chip1": "5가지 유발 신호",
    "chip2": "부드러운 현실 복귀",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 공상 몰입을 부르는 신호 확인 (1 = 드묾, 5 = 매우 강함)",
    "step1Title": "지금 나를 현실에서 공상 시나리오로 가장 자주 이끄는 계기는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 지금 이 방에서 바로 해볼 2분짜리 작은 현실 행동 1가지 (100% 로컬):",
    "ctaBtn": "부드러운 현실 복귀 플랜 만들기",
    "resultBadge": "2단계 • 죄책감 없는 현재 감각 복귀 플랜",
    "noteTitle": "지금 바로 할 2분 현실 행동",
    "meterLabel": "현재 감각 정착 지수",
    "scriptTitle": "자책 없이 돌아오는 다정한 문장",
    "stepsTitle": "부드럽게 현재로 돌아오는 3단계",
    "stickyTitle": "지금 바로 5-4-3-2-1 오감 그라운딩을 따라 해 볼까요?",
    "stickySub": "오감 앵커링과 호흡 페이서로 현재에 부드럽게 착지",
    "stickyBtn": "그라운딩 열기 →",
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
    "title": "白日梦循环与现实感着陆工具包 | DopaBrain",
    "heroTitle": "白日梦循环与现实着陆工具包",
    "heroLead": "一听音乐或独处就陷入逼真脑内剧场几个小时，现实计划却一直拖延？在本地零羞耻排查 5 大诱因，温和回到眼前的房间。",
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
    "metaDesc": "戴着耳机或原地踱步沉浸在脑海剧场数小时、现实任务越堆越多？零羞耻排查 5 大白日梦诱因，柔和切换回当下空间。",
    "kicker": "回到此刻 • 无自责现实着陆",
    "chip1": "5 大诱因信号",
    "chip2": "柔和重返当下",
    "step1Badge": "第 1 步 • 观察是什么把你拉进脑海剧场（1 = 很少，5 = 很强）",
    "step1Title": "眼下哪些线索最常把你带离当下现实？",
    "step1Sub": "回答 100% 保存在本地浏览器中——绝不上传任何个人记录。",
    "inputLabel": "选填：我现在就能在房间里完成的 1 个 2 分钟现实小动作（100% 本地）：",
    "ctaBtn": "生成柔和回归当下方案",
    "resultBadge": "第 2 步 • 你的零自责当下锚定计划",
    "noteTitle": "我即刻执行的 2 分钟现实动作",
    "meterLabel": "当下感官稳定锚点",
    "scriptTitle": "无自责温和回归句式",
    "stepsTitle": "柔和重返此刻的 3 个低阻力步骤",
    "stickyTitle": "想现在跟着做一个 5-4-3-2-1 五感着陆练习吗？",
    "stickySub": "交互式五感锚定 + 平稳呼吸节律引导",
    "stickyBtn": "打开五感着陆 →"
  },
  "ja": {
    "title": "白昼夢ループ・現実感覚グラウンディング | DopaBrain",
    "heroTitle": "白昼夢ループ・現実感覚グラウンディング",
    "heroLead": "音楽や独りの時間に鮮明な脳内映画へ何時間も入り込み、現実に戻りづらくなりますか？5つの誘因をローカルで整理し、責めずに今の部屋へ優しく戻りましょう。",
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
    "metaDesc": "音楽や歩き回りながら頭の中の物語に何時間も没頭し現実が進まない？罪悪感なく5つの白昼夢トリガーを点検し、穏やかに「今ここ」へ着地します。",
    "kicker": "今ここへ戻る • 罪悪感ゼロの着地",
    "chip1": "5つのトリガー",
    "chip2": "やさしい現実復帰",
    "step1Badge": "STEP 1 • 空想へ引き込む合図をチェック（1 = 稀、5 = 強い）",
    "step1Title": "今、現実から頭の中の物語へ最も頻繁に引き寄せるきっかけは？",
    "step1Sub": "回答はブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：今この部屋でできる2分間の小さな現実アクション1つ（100% ローカル）：",
    "ctaBtn": "やさしい現実復帰プランを作成",
    "resultBadge": "STEP 2 • 罪悪感ゼロの「今ここ」アンカー計画",
    "noteTitle": "すぐ実行する2分間の現実アクション",
    "meterLabel": "現在感覚アンカー度",
    "scriptTitle": "自分を責めずに戻るためのやさしい言葉",
    "stepsTitle": "穏やかに現在へ戻る 3 つの低負荷ステップ",
    "stickyTitle": "今すぐ 5-4-3-2-1 五感グラウンディングを試しますか？",
    "stickySub": "インタラクティブな感覚アンカー＆呼吸ペーサー",
    "stickyBtn": "グラウンディング →"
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
    "title": "Kit Arraigo al Presente para Ensoñación Excesiva | DopaBrain",
    "metaDesc": "¿Pierdes horas en películas mentales vívidas mientras se acumulan pendientes? Mapea 5 disparadores sin culpa en local y vuelve suave al presente.",
    "kicker": "RETORNO AL PRESENTE • ARRAIGO SIN CULPA",
    "heroTitle": "Kit de Arraigo para Ensoñación Excesiva",
    "heroLead": "¿Pierdes horas en escenas mentales con música o caminando en círculos mientras las tareas reales esperan? Detecta 5 detonantes sin vergüenza para volver suave a tu cuarto.",
    "chip1": "5 detonantes del bucle",
    "chip2": "Regreso suave",
    "step1Badge": "PASO 1 • OBSERVA QUÉ TE LLEVA A PELÍCULAS MENTALES (1 = RARO, 5 = FUERTE)",
    "step1Title": "¿Qué pistas te desconectan con más frecuencia del momento presente?",
    "step1Sub": "Tus respuestas quedan 100% privadas en tu navegador; no se envía nada fuera.",
    "inputLabel": "Opcional: 1 micro-acción física de 2 min en la habitación real ya (100% local):",
    "ctaBtn": "Crear Plan Suave de Regreso",
    "resultBadge": "PASO 2 • TU ANCLA PRESENTE SIN AUTOCRÍTICA",
    "noteTitle": "Mi Acción Real de 2 Minutos",
    "meterLabel": "Anclaje al Momento Presente",
    "scriptTitle": "Frase Amable de Regreso (Cero Culpa)",
    "stepsTitle": "3 Pasos de Baja Fricción Para Volver al Ahora",
    "stickyTitle": "¿Quieres una sesión guiada de grounding sensorial 5-4-3-2-1?",
    "stickySub": "Anclaje sensorial interactivo y respiración calma",
    "stickyBtn": "Abrir Grounding →",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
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
    "title": "Kit de Aterramento no Presente para Devaneio Excessivo | DopaBrain",
    "metaDesc": "Perdendo horas em filmes mentais vívidos com música enquanto tarefas reais se acumulam? Mapeie 5 gatilhos sem culpa no navegador e volte suave ao agora.",
    "kicker": "RETORNO AO PRESENTE • ATERRAMENTO SEM CULPA",
    "heroTitle": "Kit de Aterramento para Devaneio Excessivo",
    "heroLead": "Perdendo horas em histórias mentais com música ou andando pelo quarto enquanto tarefas reais esperam? Mapeie 5 gatilhos sem vergonha e volte ao ambiente real.",
    "chip1": "5 gatilhos do loop",
    "chip2": "Retorno gentil",
    "step1Badge": "PASSO 1 • NOTE O QUE PUXA VOCÊ PARA FILMES MENTAIS (1 = RARO, 5 = FORTE)",
    "step1Title": "Quais sinais costumam afastar você do momento presente?",
    "step1Sub": "Suas respostas ficam 100% privadas neste navegador — nada é enviado.",
    "inputLabel": "Opcional: 1 microação física de 2 min no quarto real agora (100% local):",
    "ctaBtn": "Gerar Plano Gentil de Retorno",
    "resultBadge": "PASSO 2 • SUA ÂNCORA PRESENTE SEM CULPA",
    "noteTitle": "Minha Ação Real de 2 Minutos",
    "meterLabel": "Âncora no Momento Presente",
    "scriptTitle": "Frase Gentil de Retorno (Zero Autocrítica)",
    "stepsTitle": "3 Passos de Baixa Fricção Para Voltar ao Agora",
    "stickyTitle": "Quer uma sessão guiada de grounding sensorial 5-4-3-2-1?",
    "stickySub": "Ancoragem sensorial interativa e respiração calma",
    "stickyBtn": "Abrir Grounding →",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Tagträumen-Stopp & Gegenwarts-Anker-Kit | DopaBrain",
    "heroTitle": "Tagträumen-Loop & Gegenwarts-Anker-Kit",
    "heroLead": "Mit Kopfhörern oder Umhergehen stundenlang im Kopfkino, während Aufgaben warten? Bewerte 5 Auslöser lokal ohne Selbstvorwürfe und lande sanft im Raum.",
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
    "metaDesc": "Stundenlang in lebhaften Kopffilmen mit Musik oder Umhergehen versinken? Erkenne 5 Tagtraum-Auslöser ohne Scham lokal und kehre sanft ins Hier und Jetzt zurück.",
    "kicker": "PRÄSENZ-RÜCKKEHR • OHNE SCHAM",
    "chip1": "5 Auslöser",
    "chip2": "Sanfter Wiedereinstieg",
    "step1Badge": "SCHRITT 1 • TAGTRAUM-SIGNALE ERKENNEN (1 = SELTEN, 5 = STARK)",
    "step1Title": "Welche Reize ziehen dich am häufigsten aus dem Moment ins Kopfkino?",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal und privat in deinem Browser.",
    "inputLabel": "Optional: Eine winzige 2-Min-Handlung jetzt sofort hier im Raum (100 % lokal):",
    "ctaBtn": "Sanften Rückkehrplan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN SCHAMFREIER GEGENWARTS-ANKER",
    "noteTitle": "Meine 2-Minuten-Realitätsaktion",
    "meterLabel": "Bodenhaftung im Jetzt",
    "scriptTitle": "Freundlicher Rückkehreinstieg ohne Selbstkritik",
    "stepsTitle": "3 leichte Schritte zurück in den Moment",
    "stickyTitle": "Jetzt eine geführte 5-4-3-2-1-Sinnesübung starten?",
    "stickySub": "Interaktive Sinnes-Erdung & ruhiger Atem-Pacer",
    "stickyBtn": "Erdung öffnen →"
  },
  "fr": {
    "title": "Kit Ancrage Présent & Boucles de Rêverie | DopaBrain",
    "heroTitle": "Kit Ancrage Présent & Rêverie Excessive",
    "heroLead": "Aspiré(e) pendant des heures par des scénarios intérieurs avec musique ou va-et-vient ? Évaluez 5 déclencheurs sans culpabilité et revenez doucement dans la pièce.",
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
    "metaDesc": "Des heures perdues dans des films mentaux avec de la musique pendant que les tâches s’accumulent ? Repérez 5 déclencheurs sans honte en local et revenez au réel.",
    "kicker": "RETOUR AU PRÉSENT • ANCRAGE DOUX",
    "chip1": "5 déclencheurs",
    "chip2": "Reprise en douceur",
    "step1Badge": "ÉTAPE 1 • REPÉRER CE QUI LANCE LES FILMS MENTAUX (1 = RARE, 5 = FORT)",
    "step1Title": "Quels indices vous éloignent le plus souvent de l’instant présent ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Un mini geste concret de 2 min ici même tout de suite (100 % local) :",
    "ctaBtn": "Créer mon plan de retour doux",
    "resultBadge": "ÉTAPE 2 • VOTRE ANCRE PRÉSENTE SANS CULPABILITÉ",
    "noteTitle": "Mon action concrète de 2 minutes",
    "meterLabel": "Ancrage dans le moment présent",
    "scriptTitle": "Phrase bienveillante pour revenir sans se blâmer",
    "stepsTitle": "3 gestes légers pour réintégrer l’instant présent",
    "stickyTitle": "Faire une pause guidée sensorielle 5-4-3-2-1 maintenant ?",
    "stickySub": "Ancrage des 5 sens interactif et guide respiratoire calme",
    "stickyBtn": "Ouvrir l’ancrage →"
  },
  "ru": {
    "title": "Заземление при навязчивых грёзах | DopaBrain",
    "heroTitle": "Заземление при навязчивых грёзах",
    "heroLead": "Разберите 5 триггеров без чувства вины и мягко вернитесь в реальность за 2 минуты.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "डेड्रीमिंग लूप व प्रेजेंट ग्राउंडिंग किट | DopaBrain",
    "heroTitle": "डेड्रीमिंग लूप व प्रेजेंट ग्राउंडिंग किट",
    "heroLead": "बिना अपराधबोध के 5 ट्रिगर समझें और 2 मिनट में वर्तमान क्षण में शांति से लौटें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Grounding Saat Terjebak Lamunan | DopaBrain",
    "heroTitle": "Kit Grounding Saat Terjebak Lamunan",
    "heroLead": "Kenali 5 pemicu melamun tanpa rasa bersalah dan kembali tenang ke momen sekarang.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Aşırı Hayal Kurma ve Şimdiki An Kiti | DopaBrain",
    "heroTitle": "Aşırı Hayal Kurma ve Şimdiki An Kiti",
    "heroLead": "Suçluluk duymadan 5 tetikleyiciyi fark edin ve 2 dakikada şimdiki ana dönün.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "music_trigger",
    "en": "Soundtrack Loop — Earbuds or dramatic playlists automatically launching plotlines",
    "ko": "음악 트리거 — 이어폰이나 특정 플레이리스트만 틀면 자동으로 머릿속 영화 시작",
    "zh": "歌单循环诱发 — 一戴耳机或放戏剧感配乐就自动开演脑内剧情",
    "ja": "音楽トリガー — イヤホンやドラマチックな曲をかけると自動で物語が始まる",
    "de": "Soundtrack-Schleife — Kopfhörer oder emotionale Playlists starten sofort Kopfkino",
    "fr": "Boucle musicale — Écouteurs ou playlists épiques déclenchent aussitôt un scénario",
    "es": "Bucle con banda sonora — Auriculares o playlists intensas que disparan escenas",
    "pt": "Gatilho de trilha sonora — Fones de ouvido ou playlists intensas iniciando cenas no automático"
  },
  {
    "id": "stress_escape",
    "en": "Overwhelm Escape — Drifting into fantasy whenever real-life stress or boredom spikes",
    "ko": "스트레스 회피 — 현실의 압박감·지루함이 올라올 때 상상으로 도피",
    "zh": "过载逃避开关 — 现实压力或无聊一升高就瞬间滑入幻想",
    "ja": "ストレス逃避 — 現実のプレッシャーや退屈が上がるとすぐ空想へ逃げる",
    "de": "Überforderungs-Flucht — Bei Alltagsstress oder Langeweile sofort in Fantasie abdriften",
    "fr": "Fuite de surcharge — Glisser dans la rêverie dès que stress ou ennui montent",
    "es": "Escape de saturación — Huir a la fantasía cuando sube el estrés o el aburrimiento real",
    "pt": "Fuga de sobrecarga — Escapar para fantasias quando bate estresse ou tédio real"
  },
  {
    "id": "loneliness_fill",
    "en": "Connection Substitute — Rehearsing ideal conversations when feeling unseen or lonely",
    "ko": "외로움 보완 — 이해받지 못하거나 외로울 때 이상적인 대화를 머릿속에서 반복",
    "zh": "连接感替代 — 感到孤独或不被理解时，在脑海里反复排练理想对话",
    "ja": "つながり代替 — 孤独感や理解されない寂しさを理想の会話シミュレーションで埋める",
    "de": "Nähe-Ersatz — Ideale Gespräche im Kopf proben, wenn man sich einsam fühlt",
    "fr": "Substitut de lien — Répéter des dialogues idéaux quand on se sent seul(e) ou incompris(e)",
    "es": "Sustituto de vínculo — Ensayar charlas ideales al sentirse solo/a o incomprendido/a",
    "pt": "Substituto de conexão — Ensaiar conversas ideais quando se sente só ou invisível"
  },
  {
    "id": "pacing_cue",
    "en": "Kinetic Pacing — Walking in circles or lying in dim rooms fueling long episodes",
    "ko": "반복 움직임 — 방 안을 서성이거나 어두운 침대에 누워 장시간 몰입",
    "zh": "踱步/昏暗线索 — 在房间来回走动或躺暗处听歌越想越久",
    "ja": "徘徊・暗がり癖 — 部屋を歩き回ったり暗い部屋で横になって長時間没頭する",
    "de": "Bewegungs-Reiz — Im Kreis gehen oder im halbdunklen Zimmer stundenlang abtauchen",
    "fr": "Marche en boucle — Tourner en rond ou rester allongé(e) dans la pénombre",
    "es": "Movimiento cinético — Caminar en círculos o acostarse a oscuras alimentando episodios largos",
    "pt": "Movimento cinético — Andar em círculos ou deitar no escuro alimentando longos episódios"
  },
  {
    "id": "shame_spiral",
    "en": "Post-Episode Shame — Feeling guilty for lost time, which ironically triggers more escaping",
    "ko": "종료 후 자책 — 흘려보낸 시간을 자책하다 괴로워서 다시 공상으로 회피",
    "zh": "事后羞愧恶性循环 — 责怪自己浪费时间，痛苦之下反而再次逃回幻想",
    "ja": "事後の自己嫌悪ループ — 時間を失った自責で苦しくなり余計に空想へ逃げる",
    "de": "Schamspirale danach — Schuldgefühle wegen verlorener Zeit lösen erneute Flucht aus",
    "fr": "Spirale de honte après coup — Culpabiliser du temps perdu, ce qui relance l’évasion",
    "es": "Vergüenza posterior — Culparse por el tiempo perdido, lo que irónicamente dispara más huida",
    "pt": "Vergonha pós-episódio — Culpar-se pelo tempo perdido, o que gera ainda mais fuga"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Strong Pull Into Mental Movies — Interrupt the Cue Gently, Not With Shame",
      "D": "Vivid daydreaming often starts as a creative soothing habit. Harsh self-criticism increases stress and fuels the loop; changing one physical cue (music, posture, light) breaks it cleanly.",
      "S": "\"My imagination was trying to soothe me—thank you, brain. Right now I am choosing 5 real minutes in this room without judgment.\"",
      "L": [
        "Pause emotional/cinematic playlists and switch to silence or neutral ambient sound for 15 minutes.",
        "Change posture and room lighting (sit upright, open curtains, splash cool water on hands).",
        "Give your hands a tangible 2-minute physical task (make tea, tidy one surface, write 3 real lines)."
      ]
    },
    "ko": {
      "T": "공상 몰입 강함 — 자책 대신 \"음악·자세\" 환경 신호를 부드럽게 바꿔보세요",
      "D": "생생한 공상은 뇌가 지친 마음을 달래려 만든 창의적 습관인 경우가 많습니다. 스스로를 비난하면 스트레스가 커져 다시 도피하게 되므로, 음악·조명·자세 중 1가지만 가볍게 바꿔보세요.",
      "S": "\"내 상상력이 지친 나를 달래주려 했던 것뿐이야. 자책하지 않고 지금 딱 5분만 현실의 이 방으로 부드럽게 돌아올게.\"",
      "L": [
        "감정선이 강한 플레이리스트를 15분만 멈추고 무음이나 중립적인 백색소음으로 바꾸세요.",
        "자세와 조명을 바꾸세요(바르게 앉기, 커튼 열기, 찬물로 손 씻기).",
        "손을 쓰는 2분짜리 현실 동작(차 끓이기, 책상 한 칸 정리, 메모 3줄 적기)을 바로 실행하세요."
      ]
    },
    "zh": {
      "T": "脑海剧场吸引力强 — 靠调整“声音/姿势”环境线索温柔打断，而非自责",
      "D": "鲜活的幻想往往源于大脑学会的自我安抚习惯。严厉批评自己会制造更大压力并再次催生逃避；只要改换音乐、光线或姿势这三样里的一个物理线索就能稳稳切出。",
      "S": "“谢谢大脑想用想象安慰疲惫的我。不过不带评判地，我选择先在这个真实的房间里待满 5 分钟。”",
      "L": [
        "把情绪强烈或电影感歌单先暂停 15 分钟，换成静音或中性白噪音。",
        "改变姿势与光线：坐直、拉开窗帘，或用冷水洗一下手。",
        "给双手一个 2 分钟触手可及的小事（泡杯茶、收拾桌面一角、写 3 行笔记）。"
      ]
    },
    "ja": {
      "T": "空想への引力が強い状態 — 自責ではなく「音・姿勢」の環境合図を変えよう",
      "D": "鮮やかな空想は、疲れた心を癒やすために脳が覚えた創造的習慣であることがほとんどです。自分を責めると余計に逃避したくなるため、音楽・明かり・姿勢の1つをそっと切り替えましょう。",
      "S": "「想像力で私を休ませようとしてくれてありがとう。今は責めずに、この現実の部屋でまず5分過ごしてみるね。」",
      "L": [
        "感情を揺さぶる音楽を15分だけ止め、無音か落ち着いた環境音に切り替える。",
        "姿勢と光を変える（背筋を伸ばす、カーテンを開ける、冷たい水で手を洗う）。",
        "手を動かす2分間の現実タスク（お茶を淹れる、机の一角を片付ける、3行メモする）をすぐ始める。"
      ]
    },
    "de": {
      "T": "Starker Sog ins Kopfkino — Reiz sanft unterbrechen statt sich zu schämen",
      "D": "Lebhafte Tagträume entstehen oft als kreative Selbstberuhigung. Harte Selbstkritik verstärkt nur den Fluchtimpuls; ein kleiner Wechsel bei Musik, Licht oder Haltung löst ihn sauber.",
      "S": "„Meine Fantasie wollte mich nur entlasten. Jetzt wähle ich ohne Urteil 5 echte Minuten hier in diesem Raum.“",
      "L": [
        "Pausiere emotionale Playlists für 15 Minuten zugunsten von Stille oder neutralem Rauschen.",
        "Verändere Haltung und Licht (aufrecht sitzen, Vorhänge öffnen, Hände kühl abspülen).",
        "Gib deinen Händen eine greifbare 2-Minuten-Aufgabe (Tee kochen, eine Fläche ordnen, 3 Zeilen notieren)."
      ]
    },
    "fr": {
      "T": "Forte attraction des films mentaux — Coupez l’indice physique avec douceur",
      "D": "La rêverie intense naît souvent comme un apaisement créatif. Se blâmer aggrave le stress et relance la fuite ; changer un seul indice concret (musique, lumière, posture) suffit à revenir.",
      "S": "« Mon imagination cherchait juste à m’apaiser. Sans me juger, je choisis maintenant 5 vraies minutes dans cette pièce. »",
      "L": [
        "Mettez les playlists immersives en pause 15 min au profit du silence ou d’un bruit neutre.",
        "Changez posture et luminosité (s’asseoir droit, ouvrir les rideaux, passer l’eau fraîche sur les mains).",
        "Donnez à vos mains une tâche concrète de 2 min (préparer un thé, ranger un coin, écrire 3 lignes)."
      ]
    },
    "es": {
      "T": "Fuerte atracción a películas mentales — Interrumpe la señal con tacto, no vergüenza",
      "D": "La ensoñación intensa suele nacer como hábito creativo de consuelo. Castigarte sube el estrés y alimenta el escape; cambiar una pista física (música, postura, luz) rompe el ciclo limpio.",
      "S": "«Mi imaginación intentaba calmarme; gracias, cerebro. Ahora elijo 5 minutos reales en este cuarto sin juzgarme.»",
      "L": [
        "Pausa playlists emocionales o cinematográficas y pasa a silencio o sonido neutro 15 min.",
        "Cambia postura e iluminación (siéntate recto/a, abre cortinas, moja tus manos con agua fresca).",
        "Da a tus manos una tarea tangible de 2 min (hacer té, ordenar una esquina, anotar 3 líneas)."
      ]
    },
    "pt": {
      "T": "Forte puxão para filmes mentais — Interrompa o sinal com gentileza, sem culpa",
      "D": "Devaneios vívidos geralmente nascem como hábito criativo de consolo. Se punir aumenta o estresse e alimenta a fuga; mudar uma pista física (música, postura, luz) corta o ciclo limpo.",
      "S": "“Minha imaginação estava tentando me acolher — obrigado, cérebro. Agora escolho 5 minutos reais neste quarto sem julgamento.”",
      "L": [
        "Pause playlists emocionais/cinematográficas e troque para silêncio ou som neutro por 15 min.",
        "Mude postura e luz do ambiente (sente ereto, abra cortinas, lave as mãos com água fria).",
        "Dê às mãos uma tarefa física de 2 min (fazer chá, arrumar um canto, escrever 3 linhas reais)."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Noticeable Drift — Schedule a Bounded \"Creative Window\" & Anchor Tasks",
      "D": "You notice when drifting begins, which is half the win. Giving imagination a purposeful outlet (writing, art, bounded walk) keeps it from overtaking work hours.",
      "S": "\"I can enjoy my creativity intentionally later; right now I am present for the next 15 minutes.\"",
      "L": [
        "Notice your #1 trigger cue (often headphones or transitioning between tasks) and add a 30-second pause.",
        "Channel vivid ideas onto paper for 5 minutes instead of replaying them in loops.",
        "Start one small real-world task with a visible 10-minute timer."
      ]
    },
    "ko": {
      "T": "간헐적 몰입 — 정해진 공상·창작 시간과 현실 앵커를 분리해 보세요",
      "D": "공상에 빠지는 순간을 이미 알아차리고 계십니다. 상상력을 글쓰기나 정해진 산책 시간에 배치하면 일상 집중을 훨씬 잘 지킬 수 있습니다.",
      "S": "\"상상력은 이따가 의도적으로 즐길 수 있어—지금 15분은 온전히 현재에 머무를게.\"",
      "L": [
        "가장 잦은 유발 신호(이어폰 착용·업무 전환 순간)에 30초 멈춤 습관을 넣으세요.",
        "반복되는 시나리오는 머릿속 대신 메모장에 5분만 글로 꺼내 적어보세요.",
        "눈에 보이는 10분 타이머를 켜고 작은 현실 과제 하나를 시작하세요."
      ]
    },
    "zh": {
      "T": "偶发走神漂移 — 划出有限度的“创意窗口”与现实锚点",
      "D": "你能察觉自己何时开始走神，这已经成功一半。把想象力放进写作、绘画或限时长散步里，它就不会悄悄占满工作时间。",
      "S": "“我待会可以留段专门时间尽情发挥创意；现在这 15 分钟先稳稳留在眼前。”",
      "L": [
        "盯紧你的头号触发器（常是戴上耳机或两件事切换间隙），先停顿 30 秒再决定。",
        "花 5 分钟把反复浮现的场景落笔写进纸上，而不是在脑内空转循环。",
        "用看得见的 10 分钟倒计时启动一件小而具体的现实任务。"
      ]
    },
    "ja": {
      "T": "ときどき漂う段階 — 枠のある「創作時間」と現実アンカーを分けよう",
      "D": "空想に入りかけた瞬間に気づけている時点で半分成功です。豊かな想像力をメモ書きや散歩など枠ある時間に置くと、日中の集中を守れます。",
      "S": "「創造力はあとで意図的に楽しもう。今の15分間はしっかり現実に居よう。」",
      "L": [
        "一番のきっかけ（イヤホン装着や作業の合間など）に気づいたら30秒だけ立ち止まる。",
        "繰り返す場面を頭の中で回す代わりに、5分だけノートに言葉として書き出してみる。",
        "目に見える10分タイマーをセットして小さな現実タスクを1つ始める。"
      ]
    },
    "de": {
      "T": "Spürbares Abschweifen — Festes „Kreativ-Fenster“ und klare Erdung trennen",
      "D": "Dass du bemerkst, wann du abgleitest, ist schon die halbe Lösung. Gib der Fantasie einen festen Raum (Schreiben, Skizzieren, begrenzter Spaziergang), damit Arbeitszeit frei bleibt.",
      "S": "„Meine Kreativität bekommt später bewusst Zeit; die nächsten 15 Minuten bin ich ganz hier.“",
      "L": [
        "Beobachte deinen Top-Auslöser (oft Kopfhörer oder Übergänge) und baue eine 30-Sek-Pause ein.",
        "Schreibe wiederkehrende Szenen 5 Minuten auf Papier statt sie endlos abzuspulen.",
        "Starte eine kleine greifbare Aufgabe mit sichtbarem 10-Minuten-Timer."
      ]
    },
    "fr": {
      "T": "Dérives intermittentes — Séparez une « plage créative » et des ancres réelles",
      "D": "Repérer le moment où vous dérivez est déjà la moitié du chemin. Donner un débouché volontaire à votre imaginaire (écriture, marche cadrée) protège votre temps de journée.",
      "S": "« Je profiterai de mon imagination volontairement plus tard ; les 15 prochaines min, je reste ici. »",
      "L": [
        "Repérez votre premier déclencheur (souvent casque ou transition) et insérez 30 s d’arrêt.",
        "Posez vos idées récurrentes sur papier pendant 5 min au lieu de les rejouer en boucle.",
        "Lancez une petite action concrète avec un minuteur visible de 10 minutes."
      ]
    },
    "es": {
      "T": "Deriva notable — Reserva una «ventana creativa» acotada y ancla tareas",
      "D": "Notas cuándo empieza la deriva, y eso ya es la mitad del camino. Darle una salida intencional (escribir, arte, paseo breve) evita que invada tus horas de trabajo.",
      "S": "«Luego puedo disfrutar mi creatividad con intención; ahora estoy presente los próximos 15 minutos.»",
      "L": [
        "Detecta tu disparador #1 (a menudo auriculares o transiciones) y mete una pausa de 30s.",
        "Pasa ideas vívidas a papel durante 5 minutos en vez de repetirlas en bucle.",
        "Arranca una micro-tarea real con temporizador visible de 10 minutos."
      ]
    },
    "pt": {
      "T": "Desvio perceptível — Agende uma «janela criativa» fixa e ancore tarefas",
      "D": "Você percebe quando começa a viajar, o que já é metade da vitória. Dar saída intencional à imaginação evita que invada horas de trabalho.",
      "S": "“Posso curtir minha criatividade com intenção mais tarde; agora fico presente nos próximos 15 minutos.”",
      "L": [
        "Identifique seu gatilho #1 (muitas vezes fones ou trocas de tarefa) e faça pausa de 30s.",
        "Coloque ideias vívidas no papel por 5 minutos em vez de reprisá-las em loop.",
        "Comece uma microtarefa real com timer visível de 10 minutos."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Steady Present Awareness — Healthy Balance Between Imagination & Reality",
      "D": "You have strong awareness of your mental state and can step back into the room easily. Keep nurturing real-world micro-pleasures and creative outlets.",
      "S": "\"My imagination is a creative gift I can visit and leave whenever I choose.\"",
      "L": [
        "Keep rewarding real-life routines with enjoyable sensory details (music after tasks, cozy lighting).",
        "Stay connected with real people through low-pressure check-ins.",
        "Use brief sensory check-ins whenever stress rises."
      ]
    },
    "ko": {
      "T": "건강한 현실 감각 유지 중 — 상상력과 일상의 균형이 잘 맞습니다",
      "D": "현재 감각이 안정적이며 원할 때 쉽게 현실로 돌아올 수 있습니다. 일상의 소소한 즐거움과 건강한 창작 활동을 계속 이어가세요.",
      "S": "\"상상력은 내가 원할 때 열고 닫을 수 있는 멋진 창의적 도구다.\"",
      "L": [
        "현실 일상에 기분 좋은 감각 요소(작업 후 좋아하는 음악, 아늑한 조명)를 유지하세요.",
        "부담 없는 짧은 연락으로 현실의 사람들과 꾸준히 연결되세요.",
        "스트레스가 올라오는 날엔 짧은 오감 그라운딩으로 균형을 잡으세요."
      ]
    },
    "zh": {
      "T": "稳定的当下觉察力 — 想象力与现实生活保持着健康平衡",
      "D": "你对心理状态觉察敏锐，也能轻松回到当下房间。继续用日常小美好与现实人际来滋养落地感。",
      "S": "“想象力是我随时可以自如开启与合上的创作礼物。”",
      "L": [
        "在现实生活中多布置让自己舒服的小感官奖励（完工后放歌、柔和台灯）。",
        "通过轻松无压力的日常问候与身边真人保持稳定连结。",
        "一旦压力升起，随时做个简短五感着陆保持平衡。"
      ]
    },
    "ja": {
      "T": "安定した今ここの感覚 — 空想と日常のバランスが良好です",
      "D": "自分の状態をよく把握できており、必要なときに無理なく現実へ戻れています。日常の小さな楽しみや人との接点を大切に続けましょう。",
      "S": "「想像力は私が望むときに開いて閉じられる、心強いクリエイティブな力だ。」",
      "L": [
        "現実の生活にも心地よい感覚のご褒美（作業後のお気に入り音楽や照明）を取り入れる。",
        "無理のない短いやり取りで現実の人間関係とつながり続ける。",
        "ストレスが増えた日は短い五感グラウンディングで素早く整える。"
      ]
    },
    "de": {
      "T": "Stabile Präsenz — Gesunde Balance zwischen Fantasie und Alltag",
      "D": "Du spürst deinen Zustand gut und findest leicht in den Raum zurück. Pflege weiter greifbare Alltagsmomente und kreative Ventile.",
      "S": "„Meine Vorstellungskraft ist eine Gabe, die ich bewusst besuchen und verlassen kann.“",
      "L": [
        "Belohne reale Routinen mit angenehmen Sinnesreizen (Musik danach, gemütliches Licht).",
        "Bleibe durch kurze, lockere Kontakte in realer Verbindung.",
        "Nutze bei steigendem Stress kurz eine 60-Sekunden-Sinneserdung."
      ]
    },
    "fr": {
      "T": "Présence stable — Bel équilibre entre imaginaire et réalité",
      "D": "Vous gardez une bonne conscience de votre état et revenez facilement dans l’instant. Continuez à nourrir de petits plaisirs sensoriels bien réels.",
      "S": "« Mon imagination est une richesse créative que je peux ouvrir et refermer quand je veux. »",
      "L": [
        "Associez vos routines concrètes à des repères sensoriels agréables (musique après l’effort, lumière douce).",
        "Entretenez des échanges légers avec des personnes réelles.",
        "Faites un court point sensoriel dès que le stress remonte."
      ]
    },
    "es": {
      "T": "Presencia estable — Equilibrio sano entre imaginación y realidad",
      "D": "Reconoces bien tu estado mental y vuelves con facilidad al entorno real. Sigue cuidando pequeños placeres reales y salidas creativas.",
      "S": "«Mi imaginación es un don creativo que puedo visitar y dejar cuando yo decida.»",
      "L": [
        "Premia rutinas cotidianas con detalles sensoriales gratos (música tras acabar, luz cálida).",
        "Mantén contacto con personas reales mediante charlas breves sin presión.",
        "Usa chequeos sensoriales cortos cuando suba el estrés."
      ]
    },
    "pt": {
      "T": "Presença estável — Equilíbrio saudável entre imaginação e realidade",
      "D": "Você tem boa percepção do estado mental e volta fácil ao presente. Siga cuidando de pequenos prazeres concretos e válvulas criativas.",
      "S": "“Minha imaginação é um dom criativo que posso visitar e encerrar quando eu escolher.”",
      "L": [
        "Recompense rotinas reais com detalhes sensoriais gostosos (música após tarefas, luz aconchegante).",
        "Mantenha contato com pessoas reais em conversas leves sem pressão.",
        "Use checagens sensoriais curtas sempre que o estresse subir."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_daydream_ground_v1";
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
      window.gtag('event', "daydream_grounding_complete", {
        tool_slug: "maladaptive-daydreaming-grounding",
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
      var shareUrl = "https://dopabrain.com/portal/tools/maladaptive-daydreaming-grounding.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "maladaptive-daydreaming-grounding",
        filename: "dopabrain-maladaptive-daydreaming-grounding-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#a855f7",
        accent2: "#06b6d4"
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
