/* 50-Tab Browser Overload & Single-Task Focus Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "50-Tab Browser Overload & Single-Task Focus Reset | DopaBrain",
    "metaDesc": "47 tiny favicons silently screaming for your attention while you stall on one task? Audit 5 tab-hoarding traps locally and run a guilt-free 3-minute Parking Folder reset.",
    "kicker": "DIGITAL FOCUS • 50-TAB BROWSER OVERLOAD RESET",
    "heroTitle": "50-Tab Browser Overload & Single-Task Focus Reset",
    "heroLead": "47 tiny favicons silently screaming for your attention while you stall on one task? Audit 5 tab-hoarding traps locally and run a guilt-free 3-minute Parking Folder reset.",
    "chip1": "5 Tab Traps",
    "chip2": "3-Tab Rule",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR BROWSER TAB FRICTION (1 = CLEAN, 5 = 50+ TABS)",
    "step1Title": "Why do dozens of open tabs quietly drain your brain?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The ONLY 1–3 tabs I actually need open for the next 30 minutes (100% local):",
    "ctaBtn": "Build My 3-Minute Tab Reset Protocol",
    "resultBadge": "STEP 2 • YOUR ZERO-GUILT 3-TAB FOCUS PROTOCOL",
    "noteTitle": "My Active 30-Min Tabs",
    "meterLabel": "Screen Clarity Score",
    "scriptTitle": "Zero-Loss Permission Rule (Ends \"What If I Need It?\" Fear)",
    "stepsTitle": "3 Moves to Collapse 50 Tabs Into Calm Focus in 180 Seconds",
    "stickyTitle": "Now that your screen is clean, lock in one 25-minute sprint.",
    "stickySub": "Launch the free Pomodoro Focus Timer",
    "stickyBtn": "Start 25-Min Focus →",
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
    "title": "브라우저 탭 50개 과부하 정리 & 3탭 단일 집중 리셋 | DopaBrain",
    "metaDesc": "열려 있는 브라우저 탭 47개가 눈앞에서 주의력을 갉아먹고 있나요? 5가지 탭 축적 습관을 점검하고 죄책감 없는 3분 \"보관 폴더\" 리셋으로 3탭 집중 모드를 되찾으세요.",
    "kicker": "디지털 집중력 · 50개 브라우저 탭 과부하 & 3탭 집중 리셋",
    "heroTitle": "브라우저 탭 50개 과부하 정리 & 3탭 단일 집중 리셋",
    "heroLead": "열려 있는 브라우저 탭 47개가 눈앞에서 주의력을 갉아먹고 있나요? 5가지 탭 축적 습관을 점검하고 죄책감 없는 3분 \"보관 폴더\" 리셋으로 3탭 집중 모드를 되찾으세요.",
    "chip1": "5가지 탭 함정",
    "chip2": "3탭 집중 법칙",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 브라우저 탭 과부하·주의 분산 점검 (1 = 깔끔, 5 = 50개 이상)",
    "step1Title": "수십 개의 열린 탭이 집중력을 빼앗는 주된 패턴은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 앞으로 30분 동안 정말 필요한 딱 1~3개 탭만 적어 두기 (100% 로컬):",
    "ctaBtn": "내 3분 브라우저 탭 리셋 프로토콜 보기",
    "resultBadge": "2단계 • 죄책감 없는 3탭 단일 집중 프로토콜",
    "noteTitle": "지금 30분 핵심 허용 탭",
    "meterLabel": "화면 명료도 지수",
    "scriptTitle": "\"나중에 필요할까 봐\" 불안을 끝내는 무손실 정리 원칙",
    "stepsTitle": "3분 만에 50개 탭을 차분한 집중 화면으로 줄이는 3단계",
    "stickyTitle": "화면이 깔끔해졌다면 바로 25분 집중 타이머로 1개만 끝내 보세요.",
    "stickySub": "무료 25분 뽀모도로 타이머 시작",
    "stickyBtn": "25분 집중 시작 →",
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
    "title": "50个浏览器标签页过载清零与单任务3标签焦点重置 | DopaBrain",
    "heroTitle": "50个浏览器标签页过载清零与单任务3标签重置",
    "heroLead": "满屏密密麻麻连标题都挤没了的小标签正在偷偷烧干大脑带宽。本地诊断5大不敢关窗口的“收藏焦虑”，180秒全打包安放、零丢失回归3标签极简视界。",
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
    "metaDesc": "47个缩成芝麻大小的小图标在屏幕顶端默默扯碎注意力，让你对着正事发呆？本地自查5大标签囤积心理，一键存进“今日停靠文件夹”秒切干净3标签专注窗。",
    "kicker": "数字专注力 • 50个浏览器标签页瞬间瘦身",
    "chip1": "5大囤标签陷阱",
    "chip2": "3标签极简规则",
    "step1Badge": "第 1 步 • 评估浏览器标签页摩擦过载（1 = 清爽，5 = 50个+爆屏）",
    "step1Title": "是什么心理让你任由几十个打开的网页一直在视野上方嗡嗡抽血？",
    "step1Sub": "回答和精选核心标签笔记100%存本地，不扫描任何浏览器历史。",
    "inputLabel": "选填：我接下来30分钟真正只需要留下的那1–3个网页（100%本地）：",
    "ctaBtn": "生成我的3分钟极速收标签协议",
    "resultBadge": "第 2 步 • 你的零损失零内疚3标签聚焦协议",
    "noteTitle": "本轮30分钟唯三允许开启的页面",
    "meterLabel": "屏幕视界清明度",
    "scriptTitle": "彻底治愈“万一以后要用”焦虑的零丢失快捷键口诀",
    "stepsTitle": "180秒内把50个碎标签折叠回宁静专注窗的3步动作",
    "stickyTitle": "屏幕瞬间变干净啦！现在要不要趁热开一局25分钟单任务冲刺？",
    "stickySub": "启动免费25分钟番茄专注计时器",
    "stickyBtn": "开始25分钟专注 →"
  },
  "ja": {
    "title": "50タブ過負荷リセット＆3タブ単一集中プロトコル | DopaBrain",
    "heroTitle": "50タブ過負荷整理＆3タブ単一集中リセット",
    "heroLead": "アイコンしか見えないほどのタブの山を見るだけで疲れていませんか？5つのタブ溜め込み罠をローカルで診断し、何も失わず3分で最大3タブのクリアな画面に戻します。",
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
    "metaDesc": "47個もの極小タブアイコンが画面上部で静かに注意力を奪っていませんか？5つの「閉じられない心理」を点検し、情報ゼロ損失の3分間一時保管リセットを実行します。",
    "kicker": "デジタル集中 • 50タブ整理＆3タブ集中リセット",
    "chip1": "5つのタブ罠",
    "chip2": "3タブ集中ルール",
    "step1Badge": "STEP 1 • ブラウザタブの過密・散漫度を評価（1 = スッキリ、5 = 50個以上）",
    "step1Title": "何十個もの開きっぱなしタブが頭を重くさせている原因は何ですか？",
    "step1Sub": "回答や絞ったタブメモはブラウザ内にのみ保存され外部へ送信されません。",
    "inputLabel": "任意：これから30分間の作業に本当に必要な1〜3個のタブ（100% ローカル）：",
    "ctaBtn": "3分間タブ整理プロトコルを作る",
    "resultBadge": "STEP 2 • 罪悪感も紛失もゼロの3タブ集中プロトコル",
    "noteTitle": "今後30分間だけ開く厳選タブ",
    "meterLabel": "画面クリア度スコア",
    "scriptTitle": "「後で使うかも」の不安を消す無損失一括保存ルール",
    "stepsTitle": "180秒で50タブを静かな1画面へ畳み込む3ステップ",
    "stickyTitle": "画面がスッキリ整った今、そのまま25分集中スプリントに入りますか？",
    "stickySub": "無料の25分ポモドーロタイマーを起動する",
    "stickyBtn": "25分集中へ →"
  },
  "es": {
    "title": "Reinicio de Sobrecarga de 50 Pestañas y Foco Único | DopaBrain",
    "metaDesc": "¿47 pestañas abiertas pidiendo atención mientras te bloqueas en una tarea? Audita 5 trampas de acumulación digital en local y ejecuta un reinicio de 3 minutos sin perder nada.",
    "kicker": "FOCO DIGITAL • REINICIO DE SOBRECARGA DE PESTAÑAS",
    "heroTitle": "Reinicio de Sobrecarga de 50 Pestañas y Foco Único",
    "heroLead": "¿Decenas de pestañas diminutas saturando tu mente mientras postergas una sola tarea? Evalúa 5 hábitos de acumulación digital y ordena todo en 3 minutos sin culpa.",
    "chip1": "5 Trampas de Pestañas",
    "chip2": "Regla de 3 Pestañas",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TU FRICCIÓN DE NAVEGADOR (1 = LIMPIO, 5 = 50+ PESTAÑAS)",
    "step1Title": "¿Por qué tantas pestañas abiertas agotan tu mente en silencio?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Las ÚNICAS 1–3 pestañas que necesito los próximos 30 minutos (100% local):",
    "ctaBtn": "Crear Mi Protocolo de Orden en 3 Min",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE FOCO EN 3 PESTAÑAS SIN CULPA",
    "noteTitle": "Mis Pestañas Activas de 30 Min",
    "meterLabel": "Claridad Visual de Pantalla",
    "scriptTitle": "Permiso Sin Pérdidas (Adiós al \"¿Y si luego lo necesito?\")",
    "stepsTitle": "3 Pasos para Colapsar 50 Pestañas en Foco Sereno en 180 Segundos",
    "stickyTitle": "Con la pantalla limpia, asegura un bloque de 25 minutos de foco.",
    "stickySub": "Abre gratis el Temporizador Pomodoro",
    "stickyBtn": "Iniciar 25 Min →",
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
    "title": "Reset de Sobrecarga de 50 Abas e Foco Único | DopaBrain",
    "metaDesc": "47 ícones minúsculos disputando sua atenção enquanto você trava em uma tarefa? Audite 5 armadilhas de abas no navegador e organize tudo em 3 minutos sem perder links.",
    "kicker": "FOCO DIGITAL • RESET DE SOBRECARGA DE ABAS",
    "heroTitle": "Reset de Sobrecarga de 50 Abas e Foco Único",
    "heroLead": "Dezenas de abas abertas sugando seu foco enquanto uma única tarefa fica parada? Avalie 5 hábitos digitais no navegador e limpe sua tela em 3 minutos sem culpa.",
    "chip1": "5 Armadilhas de Abas",
    "chip2": "Regra de 3 Abas",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE SEU ATRITO NO NAVEGADOR (1 = LIMPO, 5 = 50+ ABAS)",
    "step1Title": "Por que dezenas de abas abertas cansam seu cérebro em silêncio?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: As ÚNICAS 1–3 abas de que preciso nos próximos 30 minutos (100% local):",
    "ctaBtn": "Gerar Meu Protocolo de 3 Minutos",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE FOCO COM 3 ABAS SEM CULPA",
    "noteTitle": "Minhas Abas Ativas de 30 Min",
    "meterLabel": "Clareza Visual da Tela",
    "scriptTitle": "Permissão Sem Perdas (Fim do \"E se eu precisar?\")",
    "stepsTitle": "3 Passos para Colapsar 50 Abas em Foco Calmo em 180 Segundos",
    "stickyTitle": "Com a tela limpa, engate um bloco de 25 minutos agora.",
    "stickySub": "Abra grátis o Timer Pomodoro de Foco",
    "stickyBtn": "Iniciar 25 Min →",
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
    "title": "50-Tab-Browser-Überflutung & 3-Tab-Fokus-Reset | DopaBrain",
    "heroTitle": "50-Tab-Browser-Overload & 3-Tab-Fokus-Reset",
    "heroLead": "Dutzende offene Tabs zehren still an deiner Seh- und Denkkraft. Analysiere 5 Tab-Fallen lokal und reduziere deinen Browser in 180 Sekunden ganz ohne Verlustangst auf maximal 3 Tabs.",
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
    "metaDesc": "47 winzige Favicons schreien still um Aufmerksamkeit, während du vor einer Aufgabe blockierst? Prüfe 5 Tab-Hort-Fallen lokal für deinen verlustfreien 3-Min-Reset.",
    "kicker": "DIGITALER FOKUS • 50-TAB-ÜBERLASTUNGS-RESET",
    "chip1": "5 Tab-Fallen",
    "chip2": "3-Tab-Regel",
    "step1Badge": "SCHRITT 1 • BROWSER-TAB-LAST PRÜFEN (1 = KLAR, 5 = 50+ TABS)",
    "step1Title": "Warum rauben Dutzende offene Browser-Tabs deinem Kopf im Hintergrund Kraft?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Die EINZIGEN 1–3 Tabs für die nächsten 30 Minuten (100 % lokal):",
    "ctaBtn": "Meinen 3-Min-Tab-Reset bauen",
    "resultBadge": "SCHRITT 2 • DEIN VERLUSTFREIES 3-TAB-FOKUSPROTOKOLL",
    "noteTitle": "Meine aktiven 30-Min-Tabs",
    "meterLabel": "Bildschirm-Klarheits-Index",
    "scriptTitle": "Kein-Verlust-Shortcut gegen „Was, wenn ich den Link noch brauche?“",
    "stepsTitle": "3 Griffe, die 50 Tabs in 180 Sekunden zu ruhigem Fokus schrumpfen",
    "stickyTitle": "Jetzt, wo dein Screen sauber ist: direkt 25 Minuten Fokussprint starten?",
    "stickySub": "Kostenlosen Pomodoro-Fokus-Timer öffnen",
    "stickyBtn": "25m Fokus →"
  },
  "fr": {
    "title": "Surcharge de 50 Onglets : Reset Focus à 3 Onglets en 3 Min | DopaBrain",
    "heroTitle": "Reset Surcharge 50 Onglets & Focus Mono-Tâche",
    "heroLead": "Les dizaines d’onglets ouverts usent votre cortex visuel sans bruit. Repérez 5 pièges en local et archivez tout en 180 secondes pour ne garder que 1 à 3 onglets actifs.",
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
    "metaDesc": "47 minuscules icônes d’onglets réclament silencieusement votre attention ? Auditez 5 réflexes d’accumulation en local et passez à 3 onglets sereins sans rien perdre.",
    "kicker": "FOCUS NUMÉRIQUE • RESET 50 ONGLETS",
    "chip1": "5 pièges d’onglets",
    "chip2": "Règle des 3 onglets",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA SATURATION D’ONGLETS (1 = NET, 5 = 50+ ONGLETS)",
    "step1Title": "Pourquoi des dizaines d’onglets ouverts vident-ils votre concentration ?",
    "step1Sub": "Vos notes restent 100 % locales dans votre navigateur, rien n’est lu ni transmis.",
    "inputLabel": "Optionnel : Les SEULS 1 à 3 onglets vraiment nécessaires pour les 30 prochaines min (100 % local) :",
    "ctaBtn": "Créer mon reset onglets en 3 min",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE FOCUS À 3 ONGLETS SANS PERTE",
    "noteTitle": "Mes seuls onglets actifs pour 30 min",
    "meterLabel": "Clarté visuelle d’écran",
    "scriptTitle": "Règle zéro perte contre la peur de fermer un onglet",
    "stepsTitle": "3 gestes pour réduire 50 onglets au calme en 180 secondes",
    "stickyTitle": "Maintenant que votre écran respire, lancez un sprint de 25 min ?",
    "stickySub": "Démarrer notre Minuteur Pomodoro gratuit",
    "stickyBtn": "Sprint 25m →"
  },
  "ru": {
    "title": "Сброс перегрузки 50 вкладок браузера и фокус 3 вкладок | DopaBrain",
    "heroTitle": "Сброс перегрузки 50 вкладок браузера и фокус 3 вкладок",
    "heroLead": "Сохраните все вкладки в папку без потерь за 5 секунд и верните ясный фокус.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "50-टैब ब्राउज़र ओवरलोड और 3-टैब फोकस रीसेट | DopaBrain",
    "heroTitle": "50-टैब ब्राउज़र ओवरलोड और 3-टैब फोकस रीसेट",
    "heroLead": "बिना लिंक खोए 50 खुले टैब 3 मिनट में समेटें और शांत एकाग्रता पाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Kelebihan 50 Tab Browser & Fokus 3 Tab | DopaBrain",
    "heroTitle": "Reset Kelebihan 50 Tab Browser & Fokus 3 Tab",
    "heroLead": "Simpan semua tab ke folder parkir tanpa takut hilang dan pulihkan fokus dalam 3 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "50 Sekme Yükü ve 3 Sekme Odak Sıfırlama | DopaBrain",
    "heroTitle": "50 Sekme Yükü ve 3 Sekme Odak Sıfırlama",
    "heroLead": "Tüm sekmeleri kayıpsız klasörleyip 3 dakikada sakin tek görev odağına dönün.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "tabs_as_todolist",
    "en": "Tabs as a Chaotic To-Do List — Leaving 30 articles open hoping sight equals action",
    "ko": "탭=할일 목록 착각 — 열어 두면 언젠가 읽겠지 하며 30개씩 쌓아 둠",
    "zh": "把浏览器栏当混乱待办清单——开着30篇长文幻想着只要留着以后总有一天会看",
    "ja": "タブをToDoリスト代わりにする——30記事を開きっぱなしにしていつか読む気になっている",
    "de": "Tabs als chaotische To-do-Liste: 30 Artikel offenlassen in der Hoffnung auf späteres Lesen",
    "fr": "Onglets utilisés en to-do list chaotique en espérant lire 30 articles un jour",
    "es": "Pestañas como Lista Caótica — Dejar 30 artículos abiertos creyendo que verlos equivale a hacerlos",
    "pt": "Abas como Lista Caótica — Deixar 30 links abertos achando que vê-los equivale a fazê-los"
  },
  {
    "id": "close_fear_fomo",
    "en": "Bookmark FOMO — Feeling anxious closing a tab even if untouched for 2 weeks",
    "ko": "닫기 불안(FOMO) — 2주째 안 본 탭인데도 닫으면 손해 볼 것 같아 못 닫음",
    "zh": "关闭网页恐慌症(FOMO)——明明两周没点开那个页面了，却怕一点叉号就损失宝贝资料",
    "ja": "閉じると損する不安（FOMO）——2週間触れていないタブでも消す瞬間に惜しくなる",
    "de": "Lesezeichen-FOMO: Angst vorm Schließen, selbst bei Tabs die 2 Wochen unberührt blieben",
    "fr": "Peur de fermer (FOMO) : bloquer devant la croix même sur un onglet oublié depuis 15 jours",
    "es": "Miedo a Cerrar Marcadores — Sentir ansiedad al cerrar una pestaña sin tocar hace 2 semanas",
    "pt": "FOMO de Favoritos — Ansiedade para fechar uma aba parada há 2 semanas"
  },
  {
    "id": "chat_email_pinned",
    "en": "Always-Visible Chat/Mail Badges — Watching red unread dots pull eyes every 4 minutes",
    "ko": "메신저·메일 상시 노출 — 빨간 숫자 배지가 4분마다 시선을 빼앗음",
    "zh": "置顶常驻聊天与邮箱标签——每4分钟就被顶端一闪的未读小红点把眼睛拽跑",
    "ja": "チャット・メール常駐タブ——4分おきに上の赤い未読ドットへ視線を奪われる",
    "de": "Dauerhaft angepinnte Chat-/Mail-Tabs ziehen mit roten Badges alle 4 Min. den Blick ab",
    "fr": "Onglets mail/chat épinglés dont la pastille rouge attire l’œil toutes les 4 minutes",
    "es": "Insignias de Chat y Correo — Ver puntos rojos sin leer que atraen la vista cada 4 minutos",
    "pt": "Selos de Chat e E-mail — Bolinhas vermelhas atraindo o olhar a cada 4 minutos"
  },
  {
    "id": "rabbit_hole_spawning",
    "en": "Curiosity Rabbit Holes — Opening 8 research links mid-task and forgetting the original goal",
    "ko": "꼬리물기 검색 — 작업 중 궁금한 링크 8개를 새 탭으로 열다 원래 일을 잊음",
    "zh": "好奇心无底洞分叉——干着主线活突然点进8个新链接查百科，回过神早忘了原本干嘛",
    "ja": "好奇心の横道ループ——作業中に疑問を調べて8タブ開き本来の目的を見失う",
    "de": "Neugier-Kaninchenbau: mitten in der Aufgabe 8 neue Links öffnen und das Hauptziel vergessen",
    "fr": "Terrier de lapin curieux : ouvrir 8 liens en cours de tâche et oublier l’objectif initial",
    "es": "Madrigueras de Curiosidad — Abrir 8 enlaces a mitad de tarea y olvidar el objetivo inicial",
    "pt": "Tocas de Curiosidade — Abrir 8 pesquisas no meio da tarefa e esquecer o foco inicial"
  },
  {
    "id": "ram_and_brain_lag",
    "en": "Visual Noise Exhaustion — Feeling tired just looking at tiny unreadable tab icons",
    "ko": "시각 소음 피로 — 글자도 안 보이는 작은 탭 아이콘들만 봐도 머리가 무거움",
    "zh": "视觉噪声与电脑双卡顿——光是看着那一排连字母都看不清的小图标就已经觉得好累",
    "ja": "視覚ノイズ疲労——文字も見えないほど細くなったアイコン列を眺めるだけで脳が重くなる",
    "de": "Visuelle Reiz-Erschöpfung: schon der Anblick unlesbarer Mini-Tab-Icons macht müde",
    "fr": "Fatigue visuelle : rien que regarder cette rangée d’icônes illisibles donne envie de décrocher",
    "es": "Fatiga por Ruido Visual — Cansarte solo de mirar decenas de iconos diminutos ilegibles",
    "pt": "Exaustão de Ruído Visual — Cansaço só de olhar dezenas de favicons espremidos"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Tab Overload — Run \"Bookmark All Tabs → Fresh Window\" Right Now (Zero Loss)",
      "D": "Visual-clutter attention studies (McMains & Kastner) show competing items in your field of view continuously drain visual cortex bandwidth. Saving all open tabs into a dated folder (\"Park-Nov28\") satisfies FOMO in 5 seconds so you can close 45 tabs guilt-free.",
      "S": "\"Ctrl+Shift+D (Bookmark All Open Tabs to today’s Park folder) → Open 1 clean window → Keep max 3 tabs for this sprint.\"",
      "L": [
        "Press Ctrl+Shift+D (Cmd+Shift+D on Mac) to save every open tab into one dated Parking folder—nothing is lost.",
        "Close the old 50-tab window and open a fresh window with ONLY the 1–3 tabs for your active task.",
        "Move Slack, email, and social feeds to a separate minimized window so red badges never sit in your sightline."
      ]
    },
    "ko": {
      "T": "탭 과부하 높음 — 지금 즉시 \"모든 탭 폴더 저장 → 새 창 1개\"로 무손실 초기화하세요",
      "D": "시각 주의력 연구에 따르면 시야에 경쟁 자극이 많을수록 뇌의 작업 대역폭이 계속 소모됩니다. \"모든 탭을 날짜 폴더로 저장(Ctrl+Shift+D)\" 후 새 창에 핵심 1~3탭만 열면 1개도 잃지 않고 5초 만에 시야가 트입니다.",
      "S": "\"Ctrl+Shift+D(열린 탭 전체 오늘 날짜 폴더 저장) → 깨끗한 새 창 1개 열기 → 이번 30분은 최대 3탭만 유지!\"",
      "L": [
        "Ctrl+Shift+D(맥 Cmd+Shift+D)로 열린 탭을 오늘 날짜 폴더에 한 번에 보관하세요—절대 잃어버리지 않습니다.",
        "기존 50탭 창을 닫고 지금 할 일에 꼭 필요한 1~3개 탭만 새 창에 띄우세요.",
        "메신저·메일은 별도 창으로 분리해 최소화하고 작업 중 시야에서 치워 두세요."
      ]
    },
    "zh": {
      "T": "极度标签爆屏——现在就按“全部存进日期书签夹 → 开全新纯净窗”(绝对零丢失！)",
      "D": "注意力视觉干扰实验(McMains & Kastner)证实：视野里任何多余的竞品信号都在持续抢占视觉皮层带宽。用Ctrl+Shift+D 5秒钟把全部页面存进“Park-日期”夹里，瞬间安抚丢失焦虑、爽快关掉45个标签！",
      "S": "“Ctrl+Shift+D（全选书签存进今日停靠文件夹）→ 新开1个干净独立窗口 → 本轮冲刺最多只留3个核心网页。”",
      "L": [
        "立刻按 Ctrl+Shift+D（Mac为 Cmd+Shift+D）把当前窗口所有页全打包存进一个日期书签夹——一个字都不会丢",
        "关掉那个挤了50页的老窗口，只开一个全新窗、唯独贴进你当前要做的1–3个页面",
        "把Slack、工作邮箱和社交信息流全拖到另一个最小化的副窗里，彻底不让红点站在视线顶头"
      ]
    },
    "ja": {
      "T": "重度のタブ過密——今すぐ「全タブ一括ブックマーク→新規ウィンドウ」を（紛失ゼロ！）",
      "D": "視覚的雑多さの研究(McMains & Kastner)では、視界に入る不要要素が常に脳の処理帯域を削ることが分かっています。Ctrl+Shift+Dで5秒で全退避させれば不安なく45タブを閉じられます。",
      "S": "「Ctrl+Shift+D（開いている全タブを今日の日付フォルダへ保存）→ 真っ白な新ウィンドウを1つ開く → このスプリントは最大3タブだけ。」",
      "L": [
        "今すぐ Ctrl+Shift+D（Macは Cmd+Shift+D）で全タブを日付入り退避フォルダへ一括保存する（1つも消えない）",
        "50タブ詰まった古い窓を閉じ、今の作業に使う1〜3タブだけを開いた新しい窓を立ち上げる",
        "チャット・メール・SNSは最小化した別窓へ移し、赤いバッジを視界の上端に置かない"
      ]
    },
    "de": {
      "T": "Starker Tab-Overload — Jetzt „Alle Tabs als Lesezeichen → Neues Fenster“ (0 % Verlust)",
      "D": "Studien zu visueller Unordnung (McMains & Kastner) belegen: Konkurrierende Reize im Blickfeld ziehen permanent Aufmerksamkeit ab. Strg+Umschalt+D sichert alle Tabs in 5 Sek. in einen Datumsordner.",
      "S": "„Strg+Umschalt+D (alle offenen Tabs in Park-Ordner sichern) → 1 frisches Fenster öffnen → max. 3 Tabs für diesen Sprint.“",
      "L": [
        "Strg+Umschalt+D (Mac: Cmd+Shift+D) drücken und alle Tabs sicher in einen Datumsordner parken",
        "Das alte 50-Tab-Fenster schließen & ein neues Fenster mit NUR den 1–3 Arbeits-Tabs öffnen",
        "Slack, Mail und Feeds in ein separates minimiertes Fenster auslagern (keine roten Punkte im Blick)"
      ]
    },
    "fr": {
      "T": "Saturation sévère — Lancez « Tout mettre en favoris → Nouvelle fenêtre » (Zéro perte)",
      "D": "Les études sur l’encombrement visuel (McMains & Kastner) montrent que chaque stimulus parasite consomme votre bande passante cognitive. Tout archiver en 5 s rassure la peur de perdre et libère l’écran.",
      "S": "« Ctrl+Maj+D (tout enregistrer dans un dossier daté) → ouvrir 1 fenêtre vierge → garder 3 onglets max pour ce sprint. »",
      "L": [
        "Presser Ctrl+Maj+D (Cmd+Shift+D sur Mac) pour sauver tous les onglets ouverts dans un dossier daté",
        "Fermer l’ancienne fenêtre de 50 onglets et n’ouvrir qu’une nouvelle fenêtre avec vos 1 à 3 onglets utiles",
        "Déplacer messagerie, mail et réseaux dans une fenêtre réduite à part loin de votre regard"
      ]
    },
    "es": {
      "T": "Sobrecarga Alta — Haz \"Guardar Todas las Pestañas → Ventana Nueva\" Ahora (Cero Pérdidas)",
      "D": "Estudios de atención visual (McMains y Kastner) muestran que los estímulos en tu campo visual consumen ancho de banda cortical sin parar. Guardar todo en una carpeta con fecha calma el FOMO en 5 segundos para cerrar 45 pestañas sin culpa.",
      "S": "\"Ctrl+Shift+D (Guardar todas las pestañas en carpeta de hoy) → Abrir 1 ventana limpia → Dejar máximo 3 pestañas.\"",
      "L": [
        "Pulsa Ctrl+Shift+D (Cmd+Shift+D en Mac) para guardar todas las pestañas en una carpeta fechada: no pierdes nada.",
        "Cierra la ventana de 50 pestañas y abre una limpia con SOLO las 1–3 pestañas de tu tarea actual.",
        "Mueve chat, correo y redes a otra ventana minimizada para quitar los puntos rojos de tu vista."
      ]
    },
    "pt": {
      "T": "Sobrecarga Alta — Salve \"Todas as Abas → Nova Janela\" Agora (Zero Perda)",
      "D": "Estudos de atenção visual (McMains & Kastner) mostram que itens competindo na tela drenam o córtex visual continuamente. Salvar tudo em uma pasta com data acalma o medo de perder links em 5 segundos.",
      "S": "\"Ctrl+Shift+D (Salvar todas as abas na pasta de hoje) → Abrir 1 janela limpa → Manter no máximo 3 abas.\"",
      "L": [
        "Aperte Ctrl+Shift+D (Cmd+Shift+D no Mac) para salvar todas as abas em uma pasta datada — nada se perde.",
        "Feche a janela de 50 abas e abra uma nova com APENAS as 1–3 abas da tarefa atual.",
        "Jogue Slack, e-mail e redes para outra janela minimizada para tirar selos vermelhos da vista."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Tab Creep — Split Active Work & Reference Into Two Windows",
      "D": "Keeping under 6 active tabs preserves speed without feeling restrictive.",
      "S": "\"One window for creating, one tucked window for reference.\"",
      "L": [
        "Do a 60-second tab sweep at lunch and 5 PM.",
        "Close finished search tabs immediately.",
        "Use full-screen mode for writing or coding."
      ]
    },
    "ko": {
      "T": "중간 탭 누적 — 작업 창과 참고 창을 2개로 분리해 시야를 비우세요",
      "D": "적정선 가까이 있습니다. 작업 창은 6탭 이하로 유지하면 몰입감이 확 올라갑니다.",
      "S": "\"만드는 창 1개, 참고 자료 창 1개를 분리해 둔다.\"",
      "L": [
        "점심 전과 퇴근 전 60초 탭 정리를 습관화하세요.",
        "해결된 검색 탭은 바로 닫아 주세요.",
        "글쓰기·코딩할 때는 전체 화면 모드를 활용해 보세요."
      ]
    },
    "zh": {
      "T": "轻度标签蔓延——拆成“纯创作执行窗”和“参考资料备查窗”两套窗口",
      "D": "当前工作区维持在6个标签以内就能兼顾顺手调阅速度与视觉零压迫感。",
      "S": "“一个窗口专心造东西，另一个折叠起来安放参考资料。”",
      "L": [
        "每天午饭前与下午5点各做一次60秒闭环收标签扫除",
        "查完一条资料一旦得到答案立刻随手关掉那页搜索窗",
        "写长文或敲代码时善用F11全屏把标签栏彻底隐形"
      ]
    },
    "ja": {
      "T": "中程度のタブ増殖——「制作ウィンドウ」と「参照ウィンドウ」の2つに分離",
      "D": "作業ウィンドウを6タブ以内に保つだけで、不自由さなしにスピードと明晰さを両立できます。",
      "S": "「作るための窓1つ、資料参照のための控えた窓1つ。」",
      "L": [
        "昼休み前と17時に各60秒のタブ棚卸しを行う",
        "検索して答えが出たタブはその場ですぐ閉じる",
        "執筆やコーディング時は全画面表示を活用する"
      ]
    },
    "de": {
      "T": "Leichter Tab-Drift — Aktive Arbeit & Nachschlagen auf 2 Fenster aufteilen",
      "D": "Unter 6 aktiven Tabs bleibt dein Browser flink, ohne dich einzuengen.",
      "S": "„Ein Fenster fürs Schaffen, ein abgelegtes Fenster für Recherche.“",
      "L": [
        "Mittags und um 17 Uhr einen 60-Sekunden-Tab-Sweep einbauen",
        "Erledigte Such-Tabs direkt nach der Antwort schließen",
        "Beim Schreiben oder Programmieren den Vollbildmodus nutzen"
      ]
    },
    "fr": {
      "T": "Dérive modérée — Séparez création active et références en deux fenêtres",
      "D": "Rester sous 6 onglets actifs préserve la fluidité sans sensation de contrainte.",
      "S": "« Une fenêtre pour produire, une fenêtre en retrait pour consulter. »",
      "L": [
        "Faire un balayage de 60 secondes à midi et à 17h",
        "Fermer aussitôt chaque onglet de recherche dès la réponse trouvée",
        "Passer en mode plein écran pour rédiger ou coder"
      ]
    },
    "es": {
      "T": "Acumulación Moderada — Separa Creación y Referencia en Dos Ventanas",
      "D": "Mantener menos de 6 pestañas activas conserva agilidad sin sensación de restricción.",
      "S": "\"Una ventana para crear, otra apartada para consulta.\"",
      "L": [
        "Haz una limpieza de pestañas de 60 segundos al mediodía y a las 17:00.",
        "Cierra al instante las búsquedas ya resueltas.",
        "Usa pantalla completa al redactar o programar."
      ]
    },
    "pt": {
      "T": "Acúmulo Moderado — Separe Trabalho Ativo e Consulta em Duas Janelas",
      "D": "Ficar abaixo de 6 abas ativas preserva agilidade sem sensação de aperto.",
      "S": "\"Uma janela para criar, outra recolhida para referência.\"",
      "L": [
        "Faça uma varredura de 60 segundos no almoço e às 17h.",
        "Feche imediatamente buscas já concluídas.",
        "Use tela cheia ao escrever ou programar."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Crisp Digital Workspace — Clean Visual Focus",
      "D": "Your browser serves your task instead of scattering your attention.",
      "S": "\"Calm screen, calm mind.\"",
      "L": [
        "Keep ending days with a clean tab bar.",
        "Continue separating communication from deep work.",
        "Park cool articles into one weekly reading folder."
      ]
    },
    "ko": {
      "T": "깔끔한 디지털 작업대 — 시야 방해 없는 높은 집중력",
      "D": "브라우저가 주의력을 흩뜨리지 않고 일의 도구로 깔끔하게 기능하고 있습니다.",
      "S": "\"화면이 고요하면 생각도 또렷해진다.\"",
      "L": [
        "하루를 빈 탭바로 마무리하는 습관을 유지하세요.",
        "소통 창과 집중 창의 분리를 계속 지켜 주세요.",
        "흥미로운 글은 주간 읽기 폴더 1곳에만 모아 두세요."
      ]
    },
    "zh": {
      "T": "清澈数字工作台——极高屏幕视觉净度与单线程聚焦感",
      "D": "你完美地驾驭着浏览器工具为人服务，而不是任由网页牵着神志东奔西走。",
      "S": "“清爽干净的屏幕界面，自然滋养出清明宁静的头脑。”",
      "L": [
        "延续每天结束工位时清空回归干净标签栏的优雅闭环",
        "继续把沟通回复窗和深度创造窗分开运行",
        "把周末想看的好文章顺手扔进单一每周阅读书签夹"
      ]
    },
    "ja": {
      "T": "澄み切った作業環境——美しい視覚集中力",
      "D": "ブラウザに注意を散らされることなく、目的のために道具を使いこなせています。",
      "S": "「澄んだ画面は、澄んだ頭脳と心のゆとりを保つ。」",
      "L": [
        "1日の終わりにタブバーをすっきり閉じる習慣を継続する",
        "連絡ツールと集中作業の分離をそのまま守る",
        "面白い記事は週1の「あとで読むフォルダ」へすっきり預ける"
      ]
    },
    "de": {
      "T": "Klarer digitaler Arbeitsplatz — starker visueller Fokus",
      "D": "Dein Browser dient genau deiner Aufgabe statt deine Aufmerksamkeit zu zerstreuen.",
      "S": "„Ruhiger Bildschirm, ruhiger Geist.“",
      "L": [
        "Den Arbeitstag weiter mit sauberer Tab-Leiste abschließen",
        "Kommunikation und Deep Work konsequent getrennt halten",
        "Spannende Artikel gesammelt in einen wöchentlichen Leseordner legen"
      ]
    },
    "fr": {
      "T": "Poste numérique limpide — excellente hygiène attentionnelle",
      "D": "Votre navigateur reste un outil au service de votre tâche sans disperser votre regard.",
      "S": "« Écran dégagé, esprit apaisé. »",
      "L": [
        "Continuer de boucler chaque journée avec une barre d’onglets nette",
        "Maintenir la séparation entre messagerie et travail profond",
        "Déposer vos lectures coup de cœur dans un seul dossier hebdomadaire"
      ]
    },
    "es": {
      "T": "Espacio Digital Nítido — Foco Visual Limpio",
      "D": "Tu navegador sirve a tu tarea en lugar de dispersar tu atención.",
      "S": "\"Pantalla serena, mente serena.\"",
      "L": [
        "Sigue cerrando el día con la barra de pestañas despejada.",
        "Mantén separadas la comunicación y el trabajo profundo.",
        "Guarda lecturas interesantes en una sola carpeta semanal."
      ]
    },
    "pt": {
      "T": "Espaço Digital Limpo — Foco Visual Nítido",
      "D": "Seu navegador trabalha a favor da tarefa em vez de espalhar sua mente.",
      "S": "\"Tela calma, mente calma.\"",
      "L": [
        "Continue terminando o dia com a barra de abas limpa.",
        "Siga separando comunicação de trabalho profundo.",
        "Guarde artigos legais em uma única pasta de leitura semanal."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_tab_overload_v1";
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
      window.gtag('event', "tab_overload_reset_complete", {
        tool_slug: "tab-overload-browser-focus-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/tab-overload-browser-focus-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "tab-overload-browser-focus-reset",
        filename: "dopabrain-tab-overload-browser-focus-reset-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#0ea5e9",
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
