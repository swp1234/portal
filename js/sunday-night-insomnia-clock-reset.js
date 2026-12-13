/* Sunday-Night Insomnia & Pre-Monday Sleep Clock Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Sunday-Night Insomnia & Pre-Monday Sleep Clock Reset | DopaBrain",
    "metaDesc": "Wide awake at midnight every Sunday dreading your 7 AM Monday alarm? Audit 5 Sunday-insomnia culprits (sleep-in jetlag + performance pressure) and fix tonight’s sleep drive.",
    "kicker": "SLEEP RHYTHM • SUNDAY-NIGHT INSOMNIA & SOCIAL-JETLAG RESET",
    "heroTitle": "Sunday-Night Insomnia & Pre-Monday Sleep Clock Reset",
    "heroLead": "Wide awake at midnight every Sunday dreading your 7 AM Monday alarm? Audit 5 Sunday-insomnia culprits (sleep-in jetlag + performance pressure) and fix tonight’s sleep drive.",
    "chip1": "5 Sunday Traps",
    "chip2": "Social-Jetlag Math",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR SUNDAY-NIGHT SLEEP BLOCKERS (1 = RESTFUL, 5 = WIDE AWAKE)",
    "step1Title": "Why does Sunday night feel impossible to fall asleep?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My Monday first-hour plan parked on paper so my brain stops rehearsing (100% local):",
    "ctaBtn": "Build My Sunday-Night Sleep Reset Plan",
    "resultBadge": "STEP 2 • YOUR CALM SUNDAY-NIGHT SLEEP PROTOCOL",
    "noteTitle": "My Parked Monday Morning Plan",
    "meterLabel": "Sunday Sleep Readiness",
    "scriptTitle": "Anti-Clock-Watching Sleep-Pressure Reassurance",
    "stepsTitle": "3 Evidence-Based Moves That Cure Sunday Insomnia Fast",
    "stickyTitle": "Quiet pre-Monday mental chatter with steady rain or brown noise.",
    "stickySub": "Open Free White Noise & Rain Player",
    "stickyBtn": "Play Sleep Audio →",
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
    "title": "일요일 밤 불면증 & 월요일 전 생체시계 리셋 플래너 | DopaBrain",
    "metaDesc": "유독 일요일 밤만 되면 말똥말똥해져 월요일 아침을 망치시나요? 주말 늦잠 시차와 수면 압박 등 5가지 일요 불면 원인을 점검하고 오늘 밤 숙면 리듬을 되찾으세요.",
    "kicker": "수면 리듬 · 일요일 밤 불면증 & 주말 시차(Social Jetlag) 리셋",
    "heroTitle": "일요일 밤 불면증 & 월요일 전 생체시계 리셋 플래너",
    "heroLead": "유독 일요일 밤만 되면 말똥말똥해져 월요일 아침을 망치시나요? 주말 늦잠 시차와 수면 압박 등 5가지 일요 불면 원인을 점검하고 오늘 밤 숙면 리듬을 되찾으세요.",
    "chip1": "5가지 일요 불면",
    "chip2": "주말 시차 교정",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 일요일 밤 숙면 방해 요인 점검 (1 = 꿀잠, 5 = 완전 말똥)",
    "step1Title": "유독 일요일 밤에 잠이 안 오는 가장 큰 원인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 머릿속 리허설을 멈추기 위해 미리 적어 두는 월요일 첫 1시간 할 일 (100% 로컬):",
    "ctaBtn": "내 일요일 밤 수면 리셋 플랜 보기",
    "resultBadge": "2단계 • 월요일을 살리는 일요일 밤 숙면 프로토콜",
    "noteTitle": "종이에 주차해 둔 월요일 첫 1시간",
    "meterLabel": "일요일 숙면 준비도",
    "scriptTitle": "시계 확인 강박을 풀어 주는 수면 안심 1줄",
    "stepsTitle": "일요일 밤 불면을 빠르게 줄이는 3가지 수면 과학 팁",
    "stickyTitle": "일요일 밤 잡생각을 차분한 빗소리·브라운 노이즈로 부드럽게 덮어 보세요.",
    "stickySub": "무료 백색소음·빗소리 플레이어 열기",
    "stickyBtn": "수면 사운드 재생 →",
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
    "title": "周日夜失眠与周一前生物钟校准重置器 | DopaBrain",
    "heroTitle": "周日夜失眠与周一前生物钟校准重置器",
    "heroLead": "平时都能睡着，偏偏周日晚上瞪着天花板数还剩几小时起床？本地排查5大社会时差与周一焦虑陷阱，用今晚就能起效的睡压恢复法稳住周一状态。",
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
    "metaDesc": "一到周日深夜12点就精神亢奋、紧盯周一早7点闹钟睡不着？本地查明5大“周日失眠”元凶（周末补觉时差 + 入睡表现焦虑），当晚恢复自然睡压。",
    "kicker": "睡眠节律 • 周日失眠与社交时差校准重置",
    "chip1": "5大周日失眠源",
    "chip2": "社交时差校准",
    "step1Badge": "第 1 步 • 评估周日晚间入睡阻碍因素（1 = 踏实困倦，5 = 清醒亢奋）",
    "step1Title": "为什么偏偏每周日晚上感觉怎么也睡不着？",
    "step1Sub": "回答和明日纸上备忘100%存本地，手机离开床头安心休眠。",
    "inputLabel": "选填：我提前落到纸上的周一早晨第1小时安排，好让大脑停止夜里彩排（100%本地）：",
    "ctaBtn": "生成我的周日夜助眠校准方案",
    "resultBadge": "第 2 步 • 你的从容周日夜入睡协议",
    "noteTitle": "已安放上纸的周一早1小时安排",
    "meterLabel": "周日晚入睡准备度",
    "scriptTitle": "戒掉偷瞄时钟算小时数的“睡眠压力安抚句”",
    "stepsTitle": "快速破解周日夜晚翻来覆去睡不着的3条睡眠科学法则",
    "stickyTitle": "想用温柔持续的雨声或棕色白噪音盖过周日晚的杂念吗？",
    "stickySub": "打开免费白噪音与自然雨声播放器",
    "stickyBtn": "助眠声效 →"
  },
  "ja": {
    "title": "日曜夜の不眠症＆月曜前の体内時計リセットプランナー | DopaBrain",
    "heroTitle": "日曜夜の不眠対策＆体内時計リセットプラン",
    "heroLead": "「今寝ればあと何時間…」と時計を見るほど眠れなくなっていませんか？5つの日曜不眠要因をローカルで点検し、自然な眠圧を取り戻す夜の過ごし方を作ります。",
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
    "metaDesc": "毎週日曜の深夜になると目が冴えて月曜朝7時のアラームに焦りませんか？週末の寝だめ時差（ソーシャル・ジェットラグ）など5つの原因を点検し今夜の眠気を取り戻します。",
    "kicker": "睡眠リズム • 日曜夜の不眠＆社会的時差ボケ解消",
    "chip1": "5つの日曜罠",
    "chip2": "社会的時差計算",
    "step1Badge": "STEP 1 • 日曜夜の入眠ブロック要因を評価（1 = 穏やか、5 = 目が冴える）",
    "step1Title": "どうして日曜の夜だけこれほど眠りにつきにくいのでしょうか？",
    "step1Sub": "回答と月曜朝メモはブラウザ内のみに保存され、外部送信されることはありません。",
    "inputLabel": "任意：ベッドでの脳内リハーサルを止めるため紙に預けておく月曜最初の1時間計画（100% ローカル）：",
    "ctaBtn": "日曜夜の睡眠リセット計画を作る",
    "resultBadge": "STEP 2 • 穏やかに月曜を迎える日曜夜スリープ手順",
    "noteTitle": "紙へ預けた月曜朝の計画",
    "meterLabel": "日曜夜の入眠準備度",
    "scriptTitle": "時計カウント計算を手放すための安心フレーズ",
    "stepsTitle": "日曜夜の不眠を素早く改善する3つの睡眠科学アプローチ",
    "stickyTitle": "静かな雨音やブラウンノイズで月曜前の雑念をやさしく包みますか？",
    "stickySub": "無料のホワイトノイズ・雨音プレイヤーを開く",
    "stickyBtn": "睡眠サウンド →"
  },
  "es": {
    "title": "Reinicio contra Insomnio de Domingo y Desfase de Lunes | DopaBrain",
    "metaDesc": "¿Despierto a medianoche cada domingo temiendo la alarma de las 7 AM del lunes? Audita 5 culpables del insomnio dominical en local y recupera tu presión de sueño.",
    "kicker": "RITMO DE SUEÑO • INSOMNIO DE DOMINGO Y JET LAG SOCIAL",
    "heroTitle": "Reinicio de Insomnio de Domingo y Reloj Pre-Lunes",
    "heroLead": "¿Miras el reloj el domingo a medianoche calculando cuántas horas faltan para el lunes? Evalúa 5 frenos dominicales en local y calma tu sueño hoy.",
    "chip1": "5 Trampas de Domingo",
    "chip2": "Matemática Circadiana",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA BLOQUEOS DEL SUEÑO EN DOMINGO (1 = TRANQUILO, 5 = DESVELADO)",
    "step1Title": "¿Por qué los domingos por la noche cuesta tanto conciliar el sueño?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Mi plan de la primera hora del lunes escrito en papel para no rumiar (100% local):",
    "ctaBtn": "Crear Mi Reinicio de Sueño del Domingo",
    "resultBadge": "PASO 2 • TU PROTOCOLO SERENO DE DOMINGO PARA DORMIR",
    "noteTitle": "Mi Plan de Lunes Aparcado en Papel",
    "meterLabel": "Preparación de Sueño Dominical",
    "scriptTitle": "Frase Anti-Reloj Sobre Presión de Sueño",
    "stepsTitle": "3 Pasos con Evidencia que Cortan el Insomnio de Domingo",
    "stickyTitle": "Acaba el parloteo mental pre-lunes con lluvia suave o ruido marrón.",
    "stickySub": "Abre gratis el Reproductor de Ruido Blanco y Lluvia",
    "stickyBtn": "Poner Sonido →",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar Tarjeta Resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar Guion",
    "shareBtn": "Compartir Herramienta",
    "faqTitle": "Preguntas Frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso Editorial de Autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión y no sustituye diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "copied": "¡Guion del plan copiado!",
    "shared": "¡Enlace de la herramienta copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Reset de Insônia de Domingo e Relógio Pré-Segunda | DopaBrain",
    "metaDesc": "Acordado à meia-noite todo domingo temendo o despertador das 7h na segunda? Audite 5 culpados da insônia de domingo localmente e recupere o sono de hoje.",
    "kicker": "RITMO DO SONO • INSÔNIA DE DOMINGO E JET LAG SOCIAL",
    "heroTitle": "Reset de Insônia de Domingo e Relógio Pré-Segunda",
    "heroLead": "Calculando quantas horas faltam para o despertador toda noite de domingo? Mapeie 5 vilões no navegador e acalme a mente para dormir.",
    "chip1": "5 Vilões do Domingo",
    "chip2": "Conta Circadiana",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE BLOQUEIOS DO SONO NO DOMINGO (1 = CALMO, 5 = LIGADO)",
    "step1Title": "Por que dormir no domingo à noite parece tão difícil?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Meu plano da primeira hora de segunda anotado no papel (100% local):",
    "ctaBtn": "Montar Meu Reset de Sono de Domingo",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO CALMO DE SONO NO DOMINGO",
    "noteTitle": "Meu Plano de Segunda Estacionado",
    "meterLabel": "Prontidão do Sono Dominical",
    "scriptTitle": "Frase Anti-Relógio Sobre Pressão de Sono",
    "stepsTitle": "3 Passos Científicos que Curam a Insônia de Domingo",
    "stickyTitle": "Silencie o falatório pré-segunda com som calmo de chuva ou ruído marrom.",
    "stickySub": "Abra grátis o Player de Ruído Branco e Chuva",
    "stickyBtn": "Tocar Áudio →",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Salvar Cartão Resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar Roteiro",
    "shareBtn": "Compartilhar Ferramenta",
    "faqTitle": "Perguntas Frequentes",
    "refTitle": "Modelos Psicológicos e Referências",
    "discTitle": "Nota Editorial de Autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão e não substitui diagnóstico clínico ou tratamento médico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "copied": "Roteiro do plano copiado!",
    "shared": "Link da ferramenta copiado!",
    "savedCard": "Cartão PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Sonntags-Schlaflosigkeit & Schlafuhr-Reset vor Montag | DopaBrain",
    "heroTitle": "Sonntags-Schlaflosigkeit & Montags-Schlafuhr-Reset",
    "heroLead": "Sonntagabend starr auf die Uhr schauen und Reststunden zählen? Analysiere 5 klassische Sonntags-Blocker lokal und hole deinen natürlichen Schlafdruck schon heute Abend zurück.",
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
    "metaDesc": "Sonntag um Mitternacht hellwach vor dem 7-Uhr-Montagswecker? Prüfe 5 Sonntags-Schlafräuber (Social Jetlag & Leistungsdruck) lokal für ruhigen Schlafdruck.",
    "kicker": "SCHLAFRHYTHMUS • SONNTAGS-INSOMNIE & JETLAG-RESET",
    "chip1": "5 Sonntags-Fallen",
    "chip2": "Social-Jetlag-Check",
    "step1Badge": "SCHRITT 1 • SONNTAGS-SCHLAFBLOCKER PRÜFEN (1 = RUHIG, 5 = HELLWACH)",
    "step1Title": "Warum fühlt sich das Einschlafen gerade am Sonntagabend so zäh an?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein Montagmorgen-Start auf Papier geparkt, damit das Grübeln stoppt (100 % lokal):",
    "ctaBtn": "Meinen Sonntags-Schlafplan bauen",
    "resultBadge": "SCHRITT 2 • DEIN RUHIGES SONNTAGS-SCHLAF-PROTOKOLL",
    "noteTitle": "Mein geparkter Montagsstart",
    "meterLabel": "Sonntags-Schlafbereitschaft",
    "scriptTitle": "Entlastungs-Satz gegen nächtliches Stunden-Zählen",
    "stepsTitle": "3 wissenschaftliche Wege gegen Sonntags-Insomnie",
    "stickyTitle": "Sanften Regen oder Brown Noise gegen das Montags-Grübeln einschalten?",
    "stickySub": "Kostenlosen White-Noise- & Regen-Player öffnen",
    "stickyBtn": "Schlafklang →"
  },
  "fr": {
    "title": "Insomnie du Dimanche Soir & Recalage Horloge du Lundi | DopaBrain",
    "heroTitle": "Insomnie du Dimanche Soir & Recalage Circadien",
    "heroLead": "Compter les heures restantes dès le dimanche soir entretient l’éveil. Identifiez 5 bloqueurs de pression de sommeil en local et retrouvez un endormissement naturel ce soir.",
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
    "metaDesc": "Grand éveillé dimanche à minuit par peur du réveil de 7h ? Auditez 5 coupables de l’insomnie du dimanche (grasse matinée + pression du lundi) en local.",
    "kicker": "RYTHME VEILLE-SOMMEIL • RESET DU DIMANCHE SOIR",
    "chip1": "5 pièges du dimanche",
    "chip2": "Jetlag social",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES FREINS AU SOMMEIL (1 = PAISIBLE, 5 = ÉVEILLÉ)",
    "step1Title": "Pourquoi est-il si difficile de s’endormir précisément le dimanche soir ?",
    "step1Sub": "Vos notes restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Mon programme de la 1re heure de lundi posé sur papier (100 % local) :",
    "ctaBtn": "Créer mon protocole de sommeil du dimanche",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE CALME DU DIMANCHE SOIR",
    "noteTitle": "Mon début de lundi posé par écrit",
    "meterLabel": "Préparation au sommeil dimanche",
    "scriptTitle": "Phrase apaisante contre le calcul angoissé de l’heure",
    "stepsTitle": "3 gestes fondés sur la science du sommeil pour ce soir",
    "stickyTitle": "Couvrir les pensées du lundi avec une pluie douce ou un bruit brun ?",
    "stickySub": "Ouvrir notre Lecteur Bruit Blanc & Pluie gratuit",
    "stickyBtn": "Son sommeil →"
  },
  "ru": {
    "title": "Сброс воскресной бессонницы и биоритмов сна | DopaBrain",
    "heroTitle": "Сброс воскресной бессонницы и биоритмов сна",
    "heroLead": "Снимите пред-понедельничное напряжение и социальный джетлаг для спокойного сна.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "रविवार रात की अनिद्रा और स्लीप क्लॉक रीसेट | DopaBrain",
    "heroTitle": "रविवार रात की अनिद्रा और स्लीप क्लॉक रीसेट",
    "heroLead": "सोशल जेटलैग और घड़ी देखने की चिंता छोड़कर रविवार की रात शांत नींद पाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Insomnia Malam Minggu & Jam Tidur | DopaBrain",
    "heroTitle": "Reset Insomnia Malam Minggu & Jam Tidur",
    "heroLead": "Atasi susah tidur malam Minggu dengan atur social jetlag dan parkir agenda Senin.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Pazar Gecesi Uykusuzluk ve Biyolojik Saat Sıfırlama | DopaBrain",
    "heroTitle": "Pazar Gecesi Uykusuzluk ve Biyolojik Saat Sıfırlama",
    "heroLead": "Sosyal jetlag ve saate bakma döngüsünü kırarak Pazar gecesi rahat uykuya geçin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "sunday_late_sleepin",
    "en": "3-Hour Sunday Sleep-In — Waking at 10:30 AM and erasing nighttime sleep pressure (social jetlag)",
    "ko": "일요일 3시간 늦잠 — 오전 10~11시에 일어나 밤 11시 수면 압력이 바닥남",
    "zh": "周日猛睡懒觉晚起3小时——上午十点半才醒，直接把晚上的睡眠压力彻底耗光（社交时差）",
    "ja": "日曜の3時間寝だめ——朝10時半起きになり夜23時の眠気（睡眠圧）がゼロになる",
    "de": "3 Std. Ausschlafen am Sonntag: erst um 10:30 Uhr wach und abends noch keinen Schlafdruck",
    "fr": "Grasse matinée de 3h dimanche : réveil tardif qui efface la pression de sommeil du soir",
    "es": "Dormir 3 Horas Más el Domingo — Despertar a las 10:30 AM borrando el sueño de la noche",
    "pt": "Dormir 3h a Mais no Domingo — Acordar às 10h30 apagando a pressão do sono noturno"
  },
  {
    "id": "early_bed_forcing",
    "en": "Forcing Bed 90 Min Early — Lying in the dark wide awake trying to \"bank sleep\" for Monday",
    "ko": "억지 조기 취침 — 월요일 대비해 평소보다 일찍 누웠다가 오히려 눈만 말똥함",
    "zh": "生怕周一缺觉提早一个半小时硬躺——越早钻被窝越毫无睡意，越躺越清醒挫折感爆棚",
    "ja": "90分早い無理やり就寝——月曜に備えて早く布団に入り逆に暗い部屋で目が冴えてしまう",
    "de": "90 Min. zu früh ins Bett zwingen („Schlaf vorsparen“), nur um hellwach im Dunkeln zu liegen",
    "fr": "Se forcer à se coucher 90 min trop tôt et rester éveillé dans le noir sous pression",
    "es": "Forzar Acostarse 90 Min Antes — Echarse a oscuras sin sueño para \"ahorrar\" horas para el lunes",
    "pt": "Forçar Deitar 90 Min Cedo — Ficar no escuro sem sono tentando \"acumular\" horas"
  },
  {
    "id": "clock_countdown_math",
    "en": "Hours-Left Clock Math — Calculating \"If I sleep right now I’ll get 5h 18m...\" every 15 minutes",
    "ko": "남은 시간 계산 — \"지금 자면 5시간 18분...\" 하며 15분마다 시계를 확인함",
    "zh": "每15分钟算一次剩余睡眠时间——反复盯着手机心算“现在马上睡还能睡5小时18分…”",
    "ja": "残り睡眠時間のカウント計算——15分おきに時計を見て「今寝ればあと5時間18分…」と焦る",
    "de": "Alle 15 Min. Stunden zählen: „Wenn ich jetzt sofort einschlafe, bleiben noch 5 Std. 18 Min.…“",
    "fr": "Calculer toutes les 15 min « si je dors maintenant il me reste 5h18… »",
    "es": "Cálculo de Horas Restantes — Contar \"Si me duermo ya serán 5h 18m...\" cada 15 minutos",
    "pt": "Matemática de Horas Restantes — Calcular \"Se dormir agora serão 5h 18m...\" a cada 15 min"
  },
  {
    "id": "monday_mental_rehearsal",
    "en": "Monday Rehearsal Loop — Running through emails and meetings in bed instead of on paper",
    "ko": "월요일 머릿속 예행연습 — 침대에서 내일 회의와 할 일을 계속 시뮬레이션함",
    "zh": "在被窝里反复预演周一工作——没把想法写上纸，只能在床上逐一彩排明天邮件和汇报",
    "ja": "布団の中で月曜リハーサル——紙に預けず頭の中で明日のメールや会議をシミュレーションする",
    "de": "Montags-Probe im Bett: Mails und Meetings mental durchkauen statt aufs Papier auszulagern",
    "fr": "Répétition mentale du lundi au lit : rejouer e-mails et réunions faute de les avoir écrits",
    "es": "Ensayo Mental del Lunes — Repasar correos y reuniones en la cama en lugar de en papel",
    "pt": "Ensaio Mental da Segunda — Repassar e-mails e reuniões na cama em vez do papel"
  },
  {
    "id": "late_sunday_nap_caffeine",
    "en": "Late Sunday Nap or Sugar/Alcohol — Pushing melatonin back right before the workweek",
    "ko": "일요일 늦은 낮잠·카페인 — 오후 늦은 낮잠이나 음료가 밤 멜라토닌을 밀어냄",
    "zh": "周日下午太晚补小觉或甜食咖啡——傍晚前的咖啡因与午睡把夜晚褪黑素节律向后硬推",
    "ja": "日曜夕方の昼寝・カフェイン——14時以降の仮眠や糖分が夜のメラトニンを後ろ倒しにする",
    "de": "Später Sonntags-Nap, Zucker oder Koffein verschieben das abendliche Melatonin nach hinten",
    "fr": "Sieste tardive ou caféine/sucre en fin de dimanche qui repoussent la mélatonine",
    "es": "Siesta Tardía o Alcohol de Domingo — Frenar la melatonina justo antes de la semana laboral",
    "pt": "Cochilo Tarde ou Álcool no Domingo — Empurrar a melatonina logo antes da semana útil"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Strong Sunday Insomnia — Hide the Clock, Wait Until Sleepy & Cap Sunday Sleep-In to +60 Min",
      "D": "Sleep medicine calls Sunday insomnia a classic double-whammy of \"social jetlag\" (late weekend wake time shifting your circadian clock 2–3 time zones west) plus sleep-performance pressure. Hiding the clock and waiting until genuine eyelid heaviness restores natural sleep fast.",
      "S": "\"Resting calmly in the dark still restores my body—I do not need to force sleep, and one shorter night never ruins Monday.\"",
      "L": [
        "Turn clocks and phones face-down tonight—zero \"hours remaining\" math.",
        "If awake past 20 minutes, sit in dim light reading a calm paper page (cognitive shuffle) until eyelids droop.",
        "Next Sunday: wake within 60 minutes of your weekday time and get 10 minutes of bright morning sun to anchor your clock."
      ]
    },
    "ko": {
      "T": "일요 불면 높음 — 시계 숨기기·졸릴 때 눕기·다음 일요일 늦잠 1시간 이내 제한을 적용하세요",
      "D": "수면의학에서 일요 불면은 주말 늦잠으로 인한 \"사회적 시차(서쪽으로 2~3시간 비행한 효과)\"와 \"월요일 위해 꼭 자야 한다\"는 압박이 겹쳐 생깁니다. 시계를 뒤집어 두고 진짜 졸릴 때 눕는 것만으로도 입면이 훨씬 빨라집니다.",
      "S": "\"어둠 속에서 편안히 눈 감고 쉬는 것만으로도 몸은 회복된다. 억지로 잠들려 애쓰지 않아도 내일은 충분히 해낼 수 있다.\"",
      "L": [
        "오늘 밤 시계와 휴대폰 화면은 뒤집어 두고 남은 수면 시간 계산을 완전히 멈추세요.",
        "20분 넘게 잠이 안 오면 침대에서 버티지 말고 어두운 조명 아래 가벼운 종이책을 읽다 눈꺼풀이 무거워질 때 다시 누우세요.",
        "다음 주 일요일엔 평일 기상 시간 +1시간 이내로 일어나 아침 햇빛을 10분만 쬐어 주세요."
      ]
    },
    "zh": {
      "T": "强烈周日失眠循环——立刻藏起时钟，真困了再躺，下周日起床不晚于平时+60分钟",
      "D": "睡眠医学将周日失眠视为双重夹击：“社交时差”(周末晚起相当于生物钟向西跨了2–3个时区)叠加“被迫入睡焦虑”。盖住所有时钟、等眼皮真正发沉再躺下，天然睡意很快回来。",
      "S": "“哪怕只是在黑暗里安静闭眼躺着，身体也已经在深度恢复——我不用逼迫自己秒睡，偶尔少睡一晚也绝不会毁掉周一。”",
      "L": [
        "今晚把手机和桌面电子钟统统倒扣——彻夜零次看时间做“还剩几小时”减法",
        "如果翻来覆去超过20分钟还不困，就坐起来开盏小暗灯读几页平淡纸质书（认知洗牌）直到眼皮发重再躺下",
        "下个周日起床时间严格控制在工作日起床时间+60分钟以内，并尽快晒10分钟明亮晨光重新锁钟"
      ]
    },
    "ja": {
      "T": "強い日曜不眠ループ——時計を隠し、眠くなるまで待ち、来週は起床ズレを+60分以内へ",
      "D": "睡眠医学では、日曜夜の不眠は週末の寝だめによる「社会的時差ボケ」と「月曜のために早く寝なきゃ」というプレッシャーの二重作用と捉えます。時計を伏せるだけで交感神経が落ち着きます。",
      "S": "「暗闇で静かに目を閉じて横になっているだけでも身体は休まっている。無理に寝ようとしなくていいし、一晩短くても月曜は壊れない。」",
      "L": [
        "今夜は時計とスマホの画面を完全に下向きに伏せ、残り時間の引き算を一切しない",
        "20分以上眠れなければ一度暗い部屋を出て穏やかな紙の本を数ページ読み、まぶたが重くなってから布団へ戻る",
        "来週日曜は平日起床時刻＋60分以内に起き、朝の明るい光を10分浴びて体内時計を固定する"
      ]
    },
    "de": {
      "T": "Starke Sonntags-Insomnie — Uhr verdecken, echte Müdigkeit abwarten & max. +60 Min. länger schlafen",
      "D": "Schlafmedizin beschreibt Sonntags-Insomnie als Kombination aus „Social Jetlag“ (spätes Aufwachen verschiebt deine innere Uhr um 2–3 Zeitzonen) und Schlafdruck-Angst. Uhr weg und auf echte Schwere warten hilft sofort.",
      "S": "„Ruhig im Dunkeln auszuruhen regeneriert meinen Körper bereits — ich muss Schlaf nicht erzwingen, und eine kürzere Nacht ruiniert keinen Montag.“",
      "L": [
        "Alle Uhren und Handys heute Abend mit dem Display nach unten drehen — null Restzeit-Rechnen",
        "Wenn du nach ~20 Min. noch hellwach bist: bei gedimmtem Licht ein ruhiges Papierbuch lesen, bis die Augen schwer werden",
        "Nächsten Sonntag maximal 60 Min. später als werktags aufstehen und direkt 10 Min. helles Morgenlicht tanken"
      ]
    },
    "fr": {
      "T": "Forte insomnie du dimanche — Cachez l’heure, attendez le vrai sommeil & limitez le réveil à +60 min",
      "D": "La médecine du sommeil décrit l’insomnie du dimanche comme l’addition d’un « jetlag social » et d’une anxiété de performance. Cacher l’horloge et attendre les paupières lourdes rétablit vite l’endormissement.",
      "S": "« Me reposer calmement dans le noir régénère déjà mon corps : je n’ai pas besoin de forcer le sommeil, une nuit plus courte ne gâche jamais un lundi. »",
      "L": [
        "Retourner réveils et téléphones face cachée dès ce soir — zéro calcul d’heures restantes",
        "Si éveillé au-delà de 20 min, lire quelques pages papier en lumière douce jusqu’à lourdeur des yeux",
        "Dimanche prochain, se lever à max +60 min de votre horaire de semaine et capter 10 min de lumière du matin"
      ]
    },
    "es": {
      "T": "Insomnio Dominical Fuerte — Oculta el Reloj, Espera Somnolencia Real y Limita el Domingo a +60 Min",
      "D": "La medicina del sueño describe esto como doble impacto de \"jet lag social\" (levantarte tarde corre tu reloj 2–3 husos) más presión por rendir al dormir. Esconder el reloj y esperar pesadez real de párpados devuelve el sueño rápido.",
      "S": "\"Descansar tranquilo en lo oscuro también repara el cuerpo: no necesito forzar el sueño y una noche corta jamás arruina el lunes.\"",
      "L": [
        "Pon relojes y móvil boca abajo esta noche: cero matemáticas de \"cuántas horas quedan\".",
        "Si llevas 20 min despierto, lee una página tranquila con luz tenue (barajado cognitivo) hasta sentir sueño.",
        "El próximo domingo despierta dentro de +60 min de tu hora laboral y sal 10 min al sol matinal."
      ]
    },
    "pt": {
      "T": "Insônia Forte de Domingo — Esconda o Relógio, Espere Sono Real e Trave Domingo em +60 Min",
      "D": "A medicina do sono explica isso pelo combo de \"jet lag social\" (acordar tarde atrasa seu relógio em 2–3 fusos) mais cobrança para dormir. Esconder o relógio e esperar pálpebra pesada devolve o sono rápido.",
      "S": "\"Descansar quieto no escuro já repara meu corpo — não preciso forçar sono e uma noite curta nunca estraga a segunda.\"",
      "L": [
        "Deixe relógios e celular virados para baixo hoje: zero conta de horas restantes.",
        "Se passar de 20 minutos acordado, leia página leve sob luz baixa até os olhos pesarem.",
        "No próximo domingo: acorde em até 60 min do horário útil e pegue 10 min de sol pela manhã."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Sunday Drift — Park Monday’s First Task by 7 PM & Dim Screens at 10 PM",
      "D": "Offloading Monday logistics before dinner keeps bedtime peaceful and familiar.",
      "S": "\"Monday is written down; tonight belongs to rest.\"",
      "L": [
        "Write 3 Monday morning bullets by 7 PM.",
        "Skip naps after 2 PM on Sunday.",
        "Play low rain or brown noise to mask quiet-room thoughts."
      ]
    },
    "ko": {
      "T": "가벼운 일요 시차 — 저녁 7시 월요일 메모 주차와 밤 10시 조명 낮추기만 챙기세요",
      "D": "저녁 전 월요일 첫 1시간만 적어 두어도 침대 위 잡생각이 눈에 띄게 줄어듭니다.",
      "S": "\"월요일은 종이에 맡겨 두었다. 오늘 밤은 온전히 휴식의 시간이다.\"",
      "L": [
        "저녁 7시 전에 월요일 오전 할 일 3줄을 종이에 적어 두세요.",
        "일요일 오후 2시 이후 낮잠은 피해 주세요.",
        "조용한 방 잡생각은 잔잔한 빗소리·브라운 노이즈로 덮어 보세요."
      ]
    },
    "zh": {
      "T": "轻度节律后移——晚上7点前纸上写完周一头件事，10点调暗屏幕",
      "D": "晚饭前就把周一最挂念的几条物流安排落进纸里，临睡前的大脑瞬间安心轻盈得多。",
      "S": "“周一的事已经在纸上安顿好了；今晚只属于平静休息。”",
      "L": [
        "傍晚7点前写完周一早上前3条简短起步备忘",
        "周日下午2点之后绝不再睡长时间午觉",
        "放极低音量的白噪音雨声或棕色噪音掩盖静夜杂念"
      ]
    },
    "ja": {
      "T": "軽度のズレ——19時までに月曜の最初の用事を書き出し22時に画面を暗くする",
      "D": "夕食前に月曜の段取りを外へ出しておくだけで、布団に入ったときの落ち着きが大きく変わります。",
      "S": "「月曜の準備は紙に預けた。今夜は純粋に休むためだけの時間。」",
      "L": [
        "19時までに月曜朝の最初の3タスクをメモへ書き出しておく",
        "日曜14時以降の昼寝はやめて夜の眠圧を温存する",
        "小さな雨音やブラウンノイズを流して静かな夜の思考を和らげる"
      ]
    },
    "de": {
      "T": "Leicht verschobener Takt — Montags-Start vor 19 Uhr notieren & Screens ab 22 Uhr dimmen",
      "D": "Montags-Logistik schon vor dem Abendessen aus dem Kopf zu schaffen beruhigt das Einschlafen spürbar.",
      "S": "„Montag steht auf dem Papier; heute Abend gehört ganz der Ruhe.“",
      "L": [
        "Bis 19 Uhr genau 3 kurze Punkte für Montagmorgen aufschreiben",
        "Sonntags nach 14 Uhr auf Nickerchen verzichten",
        "Leisen Regen oder Brown Noise gegen abendliches Gedankenkreisen nutzen"
      ]
    },
    "fr": {
      "T": "Léger décalage — Posez la 1re tâche du lundi avant 19h & tamisez à 22h",
      "D": "Décharger la logistique du lundi avant le dîner rend le coucher tout de suite plus familier.",
      "S": "« Le lundi est posé par écrit ; cette soirée appartient entièrement au repos. »",
      "L": [
        "Écrire 3 brèves lignes pour lundi matin avant 19h",
        "Éviter toute sieste après 14h le dimanche",
        "Lancer une pluie douce ou un bruit brun pour apaiser le calme du soir"
      ]
    },
    "es": {
      "T": "Desfase Leve de Domingo — Aparca la Primera Tarea a las 19:00 y Atenúa a las 22:00",
      "D": "Descargar la logística del lunes antes de cenar mantiene la hora de dormir tranquila.",
      "S": "\"El lunes ya quedó escrito; esta noche pertenece al descanso.\"",
      "L": [
        "Escribe 3 viñetas para el lunes antes de las 19:00.",
        "Evita siestas después de las 14:00 el domingo.",
        "Usa lluvia suave o ruido marrón para cubrir pensamientos en el silencio."
      ]
    },
    "pt": {
      "T": "Desvio Leve de Domingo — Estacione a Primeira Tarefa às 19h e Baixe Luzes às 22h",
      "D": "Descarregar a logística da segunda antes do jantar mantém a hora de dormir tranquila.",
      "S": "\"A segunda já está anotada; esta noite pertence ao descanso.\"",
      "L": [
        "Escreva 3 tópicos da manhã de segunda até as 19h.",
        "Evite cochilos após as 14h no domingo.",
        "Toque som baixo de chuva ou ruído marrom para cobrir pensamentos."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Anchored Sunday Clock — Smooth Transition Into Monday",
      "D": "Your consistent wake time and calm Sunday evening protect deep sleep.",
      "S": "\"Steady wake times make Sunday sleep effortless.\"",
      "L": [
        "Keep your 60-minute weekend wake window.",
        "Keep Sunday evenings cozy and screen-light.",
        "Enjoy waking refreshed on Monday."
      ]
    },
    "ko": {
      "T": "안정적인 일요일 생체시계 — 가볍게 월요일로 이어집니다",
      "D": "일정한 기상 리듬과 차분한 일요일 저녁 습관이 숙면을 든든히 지켜 줍니다.",
      "S": "\"일정한 기상 시간이 일요일 밤 꿀잠을 자연스럽게 만든다.\"",
      "L": [
        "주말 기상 시간 +1시간 이내 원칙을 계속 유지하세요.",
        "일요일 밤은 화면 대신 포근한 아날로그 휴식으로 채우세요.",
        "상쾌한 월요일 아침 리듬을 만끽하세요."
      ]
    },
    "zh": {
      "T": "稳固锚定的周日生物钟——从容过渡入清爽周一",
      "D": "你稳定的周末起床时刻与温柔周日晚间节律正在牢牢守住深度修复性睡眠。",
      "S": "“稳稳守住起床钟点，周日夜晚就会毫不费力地自然入眠。”",
      "L": [
        "继续保持周末起床与平时不差过60分钟的好习惯",
        "维持周日晚上柔和昏暖、远离屏幕的居家氛围",
        "享受周一清早神清气爽醒来的踏实感"
      ]
    },
    "ja": {
      "T": "安定した日曜体内時計——滑らかに月曜日へ移行できる状態",
      "D": "一定した起床リズムと穏やかな日曜夜の過ごし方が、深い回復睡眠をしっかり守っています。",
      "S": "「起きる時刻が一定だからこそ、日曜の夜も自然に深く眠れる。」",
      "L": [
        "週末の起床ズレ60分以内ルールをそのまま続ける",
        "日曜夜の温かく画面控えめなリラックス空間を保つ",
        "すっきり目覚める月曜の朝を心地よく迎える"
      ]
    },
    "de": {
      "T": "Fest verankerte Sonntags-Uhr — ruhiger Übergang in den Montag",
      "D": "Deine konstante Aufwachzeit und der ruhige Sonntags-Ausklang schützen den Tiefschlaf optimal.",
      "S": "„Konstante Aufstehzeiten machen Sonntagsschlaf mühelos.“",
      "L": [
        "Dein 60-Minuten-Wochenend-Zeitfenster beibehalten",
        "Sonntagabende weiter gemütlich & bildschirmarm halten",
        "Erholt in den Montag starten"
      ]
    },
    "fr": {
      "T": "Horloge du dimanche bien ancrée — transition sereine vers lundi",
      "D": "Votre régularité de lever et votre soirée apaisée protègent un sommeil profond et récupérateur.",
      "S": "« Une heure de lever stable rend l’endormissement du dimanche naturel. »",
      "L": [
        "Conserver votre fenêtre de réveil à 60 min max le week-end",
        "Garder vos dimanches soirs doux et sobres en écrans",
        "Profiter d’un réveil frais dès le lundi matin"
      ]
    },
    "es": {
      "T": "Reloj Dominical Anclado — Transición Suave al Lunes",
      "D": "Tu despertar constante y cierre sereno del domingo protegen el sueño profundo.",
      "S": "\"Despertares estables vuelven fácil dormir el domingo.\"",
      "L": [
        "Mantén tu margen de 60 minutos al despertar en fin de semana.",
        "Conserva tardes de domingo acogedoras y con poca pantalla.",
        "Disfruta despertar fresco el lunes."
      ]
    },
    "pt": {
      "T": "Relógio de Domingo Ancorado — Transição Suave para Segunda",
      "D": "Seu horário firme de acordar e fim de tarde calmo protegem o sono profundo.",
      "S": "\"Despertar estável torna fácil dormir no domingo.\"",
      "L": [
        "Mantenha a janela máxima de 60 minutos no fim de semana.",
        "Conserve noites de domingo acolhedoras e com pouca tela.",
        "Aproveite acordar disposto na segunda."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_sunday_insomnia_v1";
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
      window.gtag('event', "sunday_insomnia_reset_complete", {
        tool_slug: "sunday-night-insomnia-clock-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/sunday-night-insomnia-clock-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "sunday-night-insomnia-clock-reset",
        filename: "dopabrain-sunday-night-insomnia-clock-reset-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#6366f1",
        accent2: "#38bdf8"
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
