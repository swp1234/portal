/* Year-End Burnout & Open-Loop Closure Audit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Year-End Burnout & Open-Loop Closure Audit | DopaBrain",
    "metaDesc": "Dragging 11 months of unfinished goals and holiday fatigue into December? Audit 5 year-end exhaustion triggers locally and build a guilt-free 3-item closure plan.",
    "kicker": "SEASONAL RECOVERY • YEAR-END BURNOUT & CLOSURE AUDIT",
    "heroTitle": "Year-End Burnout & Open-Loop Closure Audit",
    "heroLead": "Dragging 11 months of unfinished goals and holiday fatigue into December? Audit 5 year-end exhaustion triggers locally and build a guilt-free 3-item closure plan.",
    "chip1": "5 Exhaustion Leaks",
    "chip2": "3-Item Closure",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR YEAR-END FATIGUE SIGNALS (1 = LIGHT, 5 = DRAINED)",
    "step1Title": "What is draining your energy most as the year closes?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One unfinished 2026 goal I consciously defer or drop without guilt (100% local):",
    "ctaBtn": "Build My Guilt-Free Year-End Closure Plan",
    "resultBadge": "STEP 2 • YOUR CALM YEAR-END CLOSURE BLUEPRINT",
    "noteTitle": "Consciously Deferred / Released Loop",
    "meterLabel": "Year-End Recovery Margin",
    "scriptTitle": "Polite Year-End Scope Boundary Line",
    "stepsTitle": "3 Moves to Close the Year Rested Instead of Crawling",
    "stickyTitle": "Want a 2-minute check on your current burnout depth?",
    "stickySub": "Take the free Burnout Risk Test next",
    "stickyBtn": "Burnout Test →",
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
    "title": "연말 번아웃 & 미완결 업무 깔끔 마감 리셋기 | DopaBrain",
    "metaDesc": "11개월치 미완결 목표와 연말 피로를 끌어안은 채 지쳐가고 있나요? 5가지 연말 번아웃 원인을 점검하고 죄책감 없는 3가지 마감·이월 플랜을 만드세요.",
    "kicker": "연말 회복 · 연말 번아웃 & 미완결 업무 마감 점검기",
    "heroTitle": "연말 번아웃 & 미완결 업무 깔끔 마감 리셋기",
    "heroLead": "11개월치 미완결 목표와 연말 피로를 끌어안은 채 지쳐가고 있나요? 5가지 연말 번아웃 원인을 점검하고 죄책감 없는 3가지 마감·이월 플랜을 만드세요.",
    "chip1": "5가지 연말 소진",
    "chip2": "3가지 마감 룰",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 연말 피로·마감 압박 신호 점검 (1 = 여유, 5 = 극도 피로)",
    "step1Title": "연말로 갈수록 에너지를 가장 크게 깎아먹는 요인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 올해 안에 억지로 끝내지 않고 깔끔히 이월·포기할 목표 1가지 (100% 로컬):",
    "ctaBtn": "내 죄책감 없는 연말 마감 플랜 보기",
    "resultBadge": "2단계 • 차분한 연말 마감·회복 프로토콜",
    "noteTitle": "죄책감 없이 이월·종료할 항목",
    "meterLabel": "연말 회복 여유도",
    "scriptTitle": "연말 무리한 요청 정중히 이월하는 1줄 멘트",
    "stepsTitle": "녹초가 아닌 회복 상태로 한 해를 닫는 3단계",
    "stickyTitle": "현재 번아웃 깊이를 2분 테스트로 객관적으로 점검해 볼까요?",
    "stickySub": "무료 2분 번아웃 테스트 바로가기",
    "stickyBtn": "번아웃 테스트 →",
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
    "title": "年末职业倦怠与未完待办体面收口审计 | DopaBrain",
    "heroTitle": "年末倦怠与未完待办零愧疚收口审计",
    "heroLead": "一到年底就对着一堆没做完的年计划、伪紧急截止线和连轴聚餐焦虑到精疲力竭？在本地审计5大年末消耗源，果断把余项顺延到一月并列好今年5件真实成绩。",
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
    "metaDesc": "拖着攒了11个月没做完的目标和年底聚会疲惫硬撑进十二月？在本地审计5大年末掏空漏斗，制订零愧疚「只收口3件要事」放行清单。",
    "kicker": "年末复原 • 年底倦怠与未结项体面收口审计",
    "chip1": "5大年末漏电点",
    "chip2": "3项体面收口",
    "step1Badge": "第 1 步 • 检视年末能量消耗信号（1 = 轻盈，5 = 被年末掏空）",
    "step1Title": "临近收官时节，什么正在最狠地抽干你的精力？",
    "step1Sub": "全部评估和主动放手延期的年度小目标只存在本地浏览器，绝无泄露。",
    "inputLabel": "选填：我今年决定不带一丝愧疚感延后或直接放手的那1项年度目标（100%本地）：",
    "ctaBtn": "生成我的零愧疚年末收口方案",
    "resultBadge": "第 2 步 • 你的从容年末收口与留白蓝图",
    "noteTitle": "有意识顺延或优雅放手的挂念项",
    "meterLabel": "年末恢复精力余量",
    "scriptTitle": "体面婉拒或顺延年底工作范围的金句",
    "stepsTitle": "让你饱满休息过好年底而不是连滚带爬收场的3招",
    "stickyTitle": "想花2分钟看看自己当前的倦怠深度到底有多深吗？",
    "stickySub": "接下来做一次免费的职业倦怠风险测试",
    "stickyBtn": "倦怠测评 →"
  },
  "ja": {
    "title": "年末バーンアウト＆やり残しタスク潔い締めくくり監査 | DopaBrain",
    "heroTitle": "年末バーンアウト・未完了タスク締めくくり監査",
    "heroLead": "12月31日までの架空の締切や忘年会ラッシュでボロボロになっていませんか？5つの年末疲れをローカル点検し、今年本当に片付ける3件だけを残して穏やかに年を越します。",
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
    "metaDesc": "11ヶ月分の未完了目標と年末イベント疲れを抱えたまま12月に突入していませんか？5つの年末消耗トリガーをローカル整理し罪悪感ゼロ「3つだけ完了」締め計画を作成。",
    "kicker": "季節のリカバリー • 年末燃え尽き＆未完了タスク整理",
    "chip1": "5つの年末消耗",
    "chip2": "3件の潔い締め",
    "step1Badge": "STEP 1 • 年末の疲労サインを確認（1 = 軽やか、5 = 消耗中）",
    "step1Title": "年の瀬が近づく中、一番エネルギーを奪っているのは何ですか？",
    "step1Sub": "回答や見送りメモはお使いのブラウザ内のみで処理されます。",
    "inputLabel": "任意：罪悪感なしで来年に回す・手放すと決めた今年の未完了目標1つ（100%ローカル）：",
    "ctaBtn": "罪悪感ゼロの年末締めくくりプランを作る",
    "resultBadge": "STEP 2 • 穏やかな年末クロージャー＆余白設計図",
    "noteTitle": "意識的に手放す・来年へ送る項目",
    "meterLabel": "年末リカバリー余力",
    "scriptTitle": "角の立たない年末スコープ調整・延期フレーズ",
    "stepsTitle": "這いつくばらず休んで年を越すための3つの動き",
    "stickyTitle": "現在の燃え尽き度合いを2分で詳しく測ってみませんか？",
    "stickySub": "無料のバーンアウト・リスク診断を受ける",
    "stickyBtn": "燃え尽き診断 →"
  },
  "es": {
    "title": "Auditoría de Burnout de Fin de Año y Cierre de Ciclos | DopaBrain",
    "metaDesc": "¿Llevas 11 meses de metas pendientes y cansancio a diciembre? Audita 5 fugas de agotamiento de fin de año en local y arma un plan de cierre en 3 puntos sin culpa.",
    "kicker": "RECUPERACIÓN ESTACIONAL • AUDITORÍA DE FIN DE AÑO",
    "heroTitle": "Auditoría de Burnout de Fin de Año y Cierre de Ciclos",
    "heroLead": "¿Arrastras 11 meses de metas inconclusas y fatiga navideña hacia diciembre? Evalúa 5 fugas de desgaste estacional en local y cierra el año sin culpa con solo 3 prioridades.",
    "chip1": "5 Fugas de Desgaste",
    "chip2": "Cierre en 3 Hitos",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TU FATIGA DE FIN DE AÑO (1 = LIGERO, 5 = AGOTADO)",
    "step1Title": "¿Qué está drenando más tu energía al cerrar el año?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Una meta inconclusa de 2026 que pospongo o suelto sin culpa (100% local):",
    "ctaBtn": "Crear Mi Plan de Cierre Sin Culpa",
    "resultBadge": "PASO 2 • TU HOJA DE RUTA SERENA DE CIERRE DE AÑO",
    "noteTitle": "Ciclo Pospuesto o Liberado Conscientemente",
    "meterLabel": "Margen de Recuperación Anual",
    "scriptTitle": "Frase Cortés de Límite de Alcance en Diciembre",
    "stepsTitle": "3 Pasos para Terminar el Año Descansado en Vez de Arrastrándote",
    "stickyTitle": "¿Quieres revisar en 2 minutos tu nivel actual de burnout?",
    "stickySub": "Haz el Test de Riesgo de Burnout gratis",
    "stickyBtn": "Test de Burnout →",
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
    "title": "Auditoria de Burnout de Fim de Ano e Fechamento de Ciclos | DopaBrain",
    "metaDesc": "Arrastando 11 meses de metas pendentes e cansaço para dezembro? Audite 5 ralos de exaustão de fim de ano localmente e crie um fechamento leve em 3 itens.",
    "kicker": "RECUPERAÇÃO SAZONAL • AUDITORIA DE FIM DE ANO",
    "heroTitle": "Auditoria de Burnout de Fim de Ano e Fechamento de Ciclos",
    "heroLead": "Carregando 11 meses de pendências e cansaço para dezembro? Avalie 5 ralos de energia sazonais no navegador e faça um fechamento de ano sem culpa em 3 prioridades.",
    "chip1": "5 Ralos de Energia",
    "chip2": "Fechamento em 3 Itens",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE SUA FADIGA DE FIM DE ANO (1 = LEVE, 5 = ESGOTADO)",
    "step1Title": "O que mais está drenando sua energia neste fechamento de ano?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Uma meta aberta de 2026 que adio para janeiro ou solto sem culpa (100% local):",
    "ctaBtn": "Gerar Meu Plano de Fechamento Sem Culpa",
    "resultBadge": "PASSO 2 • SEU ROTEIRO CALMO DE FECHAMENTO DE ANO",
    "noteTitle": "Ciclo Adiado ou Liberado Conscientemente",
    "meterLabel": "Margem de Recuperação Anual",
    "scriptTitle": "Frase Educada de Limite de Escopo em Dezembro",
    "stepsTitle": "3 Passos para Terminar o Ano Descansado em Vez de Exausto",
    "stickyTitle": "Quer medir em 2 minutos a profundidade atual do seu burnout?",
    "stickySub": "Faça o Teste de Risco de Burnout gratuito",
    "stickyBtn": "Teste de Burnout →",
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
    "title": "Jahresend-Burnout & offene Punkte schuldfrei schließen | DopaBrain",
    "heroTitle": "Jahresend-Burnout & offene Schleifen ruhig schließen",
    "heroLead": "Künstliche 31.-Dezember-Deadlines und Feier-Marathon rauben den letzten Nerv? Analysiere 5 Lecks lokal und schließe das Jahr mit genau 3 wesentlichen Dingen ab.",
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
    "metaDesc": "Mit 11 Monaten offener Ziele und Festtags-Müdigkeit in den Dezember? Prüfe 5 Jahresend-Energielecks lokal für einen ruhigen 3-Punkte-Abschluss.",
    "kicker": "SAISON-ERHOLUNG • JAHRESEND-CLOSURE-AUDIT",
    "chip1": "5 Energie-Lecks",
    "chip2": "3-Punkte-Abschluss",
    "step1Badge": "SCHRITT 1 • JAHRESEND-MÜDIGKEIT PRÜFEN (1 = LEICHT, 5 = LEER)",
    "step1Title": "Was saugt am Jahresende deine Energie am stärksten leer?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein unfertiges Jahresziel, das ich schuldfrei schiebe oder streiche (100 % lokal):",
    "ctaBtn": "Meinen schuldfreien Jahresend-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN RUHIGER JAHRESABSCHLUSS-PLAN",
    "noteTitle": "Bewusst verschobener / losgelassener Punkt",
    "meterLabel": "Jahresend-Erholungsreserve",
    "scriptTitle": "Höflicher Satz zur Jahresend-Abgrenzung",
    "stepsTitle": "3 Schritte, um ausgeruht statt kriechend ins neue Jahr zu gehen",
    "stickyTitle": "Möchtest du in 2 Minuten deine aktuelle Burnout-Tiefe messen?",
    "stickySub": "Starte den kostenlosen Burnout-Risiko-Test",
    "stickyBtn": "Burnout-Test →"
  },
  "fr": {
    "title": "Burn-out de Fin d’Année : Clôturer Sans Culpabilité | DopaBrain",
    "heroTitle": "Audit Burn-out & Clôture Sereine de Fin d’Année",
    "heroLead": "Fausses urgences au 31 décembre et agenda saturé vous épuisent ? Auditez 5 fuites en local et fermez l’année reposé(e) avec 3 vraies priorités.",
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
    "metaDesc": "Traîner 11 mois d’objectifs inachevés et la fatigue des fêtes jusqu’en décembre ? Auditez 5 fuites en local pour boucler 3 essentiels sans culpabiliser.",
    "kicker": "RÉCUPÉRATION SAISONNIÈRE • CLÔTURE DE FIN D’ANNÉE",
    "chip1": "5 fuites de décembre",
    "chip2": "Clôture en 3 points",
    "step1Badge": "ÉTAPE 1 • MESURER LA FATIGUE DE FIN D’ANNÉE (1 = LÉGER, 5 = VIDÉ)",
    "step1Title": "Qu’est-ce qui pompe le plus votre énergie à l’approche des fêtes ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Un objectif inachevé de l’année que je reporte ou lâche sans regret (100 % local) :",
    "ctaBtn": "Créer mon plan de clôture sans culpabilité",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE FIN D’ANNÉE APAISÉE",
    "noteTitle": "Boucle reportée ou lâchée en conscience",
    "meterLabel": "Marge de récupération annuelle",
    "scriptTitle": "Phrase polie de report de fin d’année",
    "stepsTitle": "3 leviers pour finir l’année reposé(e) plutôt qu’à bout de souffle",
    "stickyTitle": "Envie de mesurer votre niveau actuel d’épuisement en 2 min ?",
    "stickySub": "Faites le test Risque de Burn-out gratuit ensuite",
    "stickyBtn": "Test burn-out →"
  },
  "ru": {
    "title": "Аудит выгорания в конце года и план закрытия дел | DopaBrain",
    "heroTitle": "Аудит выгорания в конце года и план закрытия дел",
    "heroLead": "Снимите декабрьский перегруз: 3 главных итога и спокойный перенос остального на январь.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "ईयर-एंड बर्नआउट और क्लोज़र ऑडिट | DopaBrain",
    "heroTitle": "ईयर-एंड बर्नआउट और क्लोज़र ऑडिट",
    "heroLead": "दिसंबर की थकान जांचें और 3 मुख्य लक्ष्यों के साथ शांत वर्षांत योजना बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Audit Burnout Akhir Tahun & Rencana Penutup | DopaBrain",
    "heroTitle": "Audit Burnout Akhir Tahun & Rencana Penutup",
    "heroLead": "Atasi lelah Desember dengan 3 target inti dan penjadwalan ulang yang tenang ke Januari.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Yıl Sonu Tükenmişlik ve Kapanış Denetimi | DopaBrain",
    "heroTitle": "Yıl Sonu Tükenmişlik ve Kapanış Denetimi",
    "heroLead": "Aralık yorgunluğunu 3 temel hedef ve suçluluksuz Ocak erteleme planıyla azaltın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "fake_dec_deadline",
    "en": "Artificial Dec 31 Urgency — Treating optional projects as life-or-death year-end deadlines",
    "ko": "가짜 12월 31일 마감 — 굳이 올해 안 끝내도 될 일까지 억지 마감에 몰아넣음",
    "zh": "自造12月31日死限——把原本可缓的普通项目当成不过年底就天塌的生死线",
    "ja": "架空の12/31締切 — 任意の案件を年内に終えないと大惨事になるかのように焦る",
    "de": "Künstliche 31.12.-Fristen — Optionale Projekte zu Lebens-Deadlines aufblasen",
    "fr": "Fausses urgences du 31 déc. — Traiter des projets optionnels comme vitaux avant minuit",
    "es": "Urgencia Artificial del 31 de Diciembre — Tratar proyectos opcionales como entregas de vida o muerte",
    "pt": "Urgência Artificial de 31 de Dezembro — Tratar projetos opcionais como prazo de vida ou morte"
  },
  {
    "id": "social_event_pileup",
    "en": "Holiday Event Overload — Stacking dinners, errands, and deadlines with zero blank evenings",
    "ko": "연말 모임 과밀 — 모임·선물·마감이 겹쳐 비어 있는 저녁이 하루도 없음",
    "zh": "年末聚会日程扎堆——聚餐、置办与收尾工作叠满整周，零空白喘息晚间",
    "ja": "忘年会・用事の山積み — 会食や買い物・締切が連日重なり空白の夜がゼロ",
    "de": "Feiertags-Stau — Essen, Besorgungen & Deadlines ohne leere Abende stapeln",
    "fr": "Empilement de sorties — Dîners, courses et bilans sans aucune soirée vide",
    "es": "Sobrecarga de Eventos — Apilar cenas, compras y cierres sin una sola noche libre",
    "pt": "Sobrecarga de Confraternizações — Empilhar jantares, recados e prazos sem nenhuma noite livre"
  },
  {
    "id": "unclaimed_wins",
    "en": "Zero Celebration — Focusing only on missed goals while erasing 10 real wins",
    "ko": "성취 삭제 — 해낸 10가지는 잊고 못 끝낸 2가지만 자책함",
    "zh": "零庆祝自我抹除——死盯没完成的几件遗憾，却把今年10个真实收获全抹掉",
    "ja": "達成の無視 — できた10の成果を忘れ、未達成の数個だけを見て落ち込む",
    "de": "Null Würdigung — Nur verpasste Ziele sehen und 10 echte Erfolge streichen",
    "fr": "Zéro célébration — Ne voir que les objectifs manqués en effaçant 10 vraies réussites",
    "es": "Cero Celebración — Mirar solo lo faltante borrando 10 logros reales del año",
    "pt": "Zero Celebração — Olhar só o que faltou e apagar 10 vitórias reais do ano"
  },
  {
    "id": "short_daylight_dip",
    "en": "Winter Daylight Slump — Expecting July energy during the darkest weeks of the year",
    "ko": "일조량 저하 무시 — 가장 해가 짧은 계절에 여름과 같은 체력을 강요함",
    "zh": "黑夜漫长精力下滑——在全年日照最短的深冬，却要求自己像7月盛夏那样高效运转",
    "ja": "冬の日照低下 — 一年で最も暗い時期に真夏と同じ生産性を自分に要求してしまう",
    "de": "Winter-Tageslichttief — In dunkelsten Wochen Juli-Energie von sich verlangen",
    "fr": "Creux hivernal — Exiger un rendement de plein mois de juillet au cœur de l’hiver",
    "es": "Bajón de Luz Invernal — Exigirte energía de verano en las semanas con menos luz del año",
    "pt": "Queda de Luz no Fim do Ano — Cobrar pique máximo quando cansaço e dias curtos pesam"
  },
  {
    "id": "open_inbox_carryover",
    "en": "No Clean Out-of-Office Boundary — Leaving half-open threads hanging over break",
    "ko": "휴식 경계 실종 — 연휴 전 정리를 안 해 쉬면서도 머리가 계속 일함",
    "zh": "假期前没收干净消息——留着一堆半生不熟的待复事项拖着放假心里一直悬着",
    "ja": "休暇前の中途半端残し — 未決スレッドを抱えたまま休みに入りずっと気が休まらない",
    "de": "Offene Threads über die Pause — Halberledigtes mit in den Urlaub schleppen",
    "fr": "Fils laissés ouverts — Partir en pause avec des demandes à moitié bouclées en suspens",
    "es": "Pendientes Abiertos sin Límite — Dejar hilos a medias flotando durante el descanso",
    "pt": "Fios Soltos nas Férias — Deixar demandas mal fechadas penduradas durante a folga"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Peak December Drain — Cut Scope to 3 Essential Finishes & Protect 2 Blank Evenings",
      "D": "Zeigarnik-effect research shows unclosed goals drain mental RAM until they receive an explicit \"done, deferred to January, or dropped\" decision. Closing loops intentionally beats frantic multitasking.",
      "S": "\"To deliver quality on our top priorities before break, let’s move [item] to the first week of January—does Jan 8 work?\"",
      "L": [
        "Pick only 3 true year-end must-finishes and explicitly reschedule everything else to January.",
        "Write 5 real wins from this year before writing a single resolution for next year.",
        "Schedule 2 completely blank evenings this week with zero errands or events."
      ]
    },
    "ko": {
      "T": "연말 소진 경보 — 핵심 마감 3개만 남기고 빈 저녁 2일을 즉시 잠그세요",
      "D": "자이가르닉 효과 연구에 따르면 미완결 목표는 \"완료·1월 이월·종료\" 중 하나로 명시적 결정을 내릴 때까지 뇌 메모리를 계속 소모합니다.",
      "S": "\"연말 핵심 과제 완성도를 지키기 위해 [항목]은 1월 첫째 주 일정으로 깔끔히 배치해 진행하면 어떨까요?\"",
      "L": [
        "올해 꼭 끝낼 3가지만 남기고 나머지는 모두 1월 날짜로 공식 이월하세요.",
        "새해 계획을 쓰기 전에 올해 실제로 버텨내고 해낸 5가지를 먼저 적으세요.",
        "이번 주 약속과 집안일 없는 완전한 빈 저녁 2일을 캘린더에 잠그세요."
      ]
    },
    "zh": {
      "T": "年末倦怠见顶 — 砍到只剩3件必完收口项，守住2个彻彻底底的空白夜晚",
      "D": "蔡格尼克效应研究表明：没收口的目标会持续霸占大脑后台内存，直到你对它做出明确的「做完 / 明确改到1月8日 / 果断放弃」裁决。主动关掉后台循环远胜过慌忙同时抓十件事。",
      "S": "“为了确保节前核心重点的交付品质，这项我们挪到一月第一周推进好吗？1月8日可以吗？”",
      "L": [
        "只挑选【3件】真正必须在年底前收尾的事，其余全部白纸黑字改期到明年一月。",
        "先亲笔写出今年已经真实做成的5项小胜或成长，再去写哪怕一条新年计划。",
        "这周在日历上强行留出2个彻底空白的夜晚——不买东西也不赶任何聚会。"
      ]
    },
    "ja": {
      "T": "12月消耗ピーク — 完了は「必須3件」だけに絞り、空白の夜を2晩死守する",
      "D": "ツァイガルニク効果が示す通り、未完了の目標は「完了・1月に明確延期・手放す」のどれかを決めるまで脳のメモリを食い続けます。焦って全部回すより、意識的に棚上げするほうが頭はスッキリします。",
      "S": "「年内の最優先事項の質をしっかり守るため、この件は1月第1週に回してもよろしいでしょうか？1月8日あたりはいかがですか？」",
      "L": [
        "今年中に本当に終わらせるべき項目は「3つだけ」に絞り、残りはすべて明確に1月へリスケする。",
        "新年の目標を1行書く前に、今年すでにやり遂げた5つの確かな成果を書き出す。",
        "今週中に用事もイベントも一切ない「完全空白の夜」を2晩スケジュールに予約する。"
      ]
    },
    "de": {
      "T": "Dezember-Tiefpunkt — Auf 3 Pflicht-Abschlüsse kürzen & 2 leere Abende schützen",
      "D": "Der Zeigarnik-Effekt zeigt: Unerledigtes frisst Arbeitsspeicher bis zu einer klaren Entscheidung („fertig, auf Januar verschoben oder gestrichen“). Gezieltes Abschließen schlägt hektisches Multitasking.",
      "S": "„Damit wir vor der Pause unsere Top-Prioritäten sauber abschließen, lass uns [Punkt] in die erste Januarwoche schieben – passt der 8. Januar?“",
      "L": [
        "Nur 3 echte Jahresend-Pflichtpunkte wählen und alles Übrige explizit auf Januar legen.",
        "5 echte Erfolge dieses Jahres aufschreiben, bevor ein einziger Neujahrsvorsatz entsteht.",
        "Diese Woche 2 komplett leere Abende ohne Besorgungen oder Feiern blocken."
      ]
    },
    "fr": {
      "T": "Pic d’usure de décembre — Limitez à 3 bouclages essentiels & gardez 2 soirées vides",
      "D": "L’effet Zeigarnik montre qu’un objectif ouvert consomme votre mémoire mentale tant qu’il n’a pas reçu de décision nette (« fait, reporté en janvier ou abandonné »).",
      "S": "« Pour soigner la qualité de nos priorités avant la coupure, décalons [sujet] à la première semaine de janvier — le 8 janvier vous convient ? »",
      "L": [
        "Ne retenez que 3 vrais essentiels à finir et replanifiez explicitement tout le reste en janvier.",
        "Notez 5 vraies réussites de cette année avant d’écrire la moindre résolution.",
        "Bloquez 2 soirées entièrement libres cette semaine sans courses ni dîner."
      ]
    },
    "es": {
      "T": "Desgaste Máximo de Diciembre — Reduce a 3 Cierres Esenciales y Protege 2 Noches Libres",
      "D": "La investigación del efecto Zeigarnik muestra que las metas abiertas consumen RAM mental hasta recibir una decisión explícita: terminado, movido a enero o soltado. Cerrar ciclos intencionalmente supera a la multitarea frenética.",
      "S": "\"Para entregar calidad en nuestras prioridades clave antes del receso, pasemos [tema] a la primera semana de enero: ¿el 8 de enero funciona?\"",
      "L": [
        "Elige solo 3 cierres imprescindibles de fin de año y reprograma explícitamente todo lo demás a enero.",
        "Escribe 5 victorias reales de este año antes de redactar un solo propósito del próximo.",
        "Agenda 2 noches completamente en blanco esta semana sin recados ni eventos."
      ]
    },
    "pt": {
      "T": "Exaustão de Pico em Dezembro — Corte para 3 Entregas Essenciais e 2 Noites Livres",
      "D": "Pesquisas sobre o efeito Zeigarnik mostram que metas em aberto drenam RAM mental até ganharem uma decisão explícita: concluído, adiado para janeiro ou descartado. Fechar ciclos com intenção vence a correria.",
      "S": "\"Para entregar nossas prioridades com qualidade antes do recesso, vamos mover o [item] para a primeira semana de janeiro — dia 8 funciona?\"",
      "L": [
        "Escolha apenas 3 entregas realmente essenciais e reprograme todo o resto de forma explícita para janeiro.",
        "Anote 5 vitórias reais deste ano antes de escrever qualquer meta do próximo.",
        "Bloqueie 2 noites totalmente livres esta semana, sem compras nem compromissos."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Manageable Pace — Lock Your Break Boundary & Capture 5 Yearly Wins",
      "D": "Your workload is within reach; trimming optional holiday commitments keeps your energy intact.",
      "S": "\"Close 3 things well, defer the rest cleanly, enter the new year rested.\"",
      "L": [
        "Set a crisp out-of-office or quiet-hours responder early.",
        "Decline 1 low-joy optional gathering warmly.",
        "Get 15 minutes of morning daylight daily to steady winter mood."
      ]
    },
    "ko": {
      "T": "안정적 마무리 — 휴식 경계선과 올해의 성취 5줄만 정리하면 완벽합니다",
      "D": "충분히 관리 가능한 상태입니다. 선택적 일정 1~2개만 덜어내면 편안히 연말을 보낼 수 있습니다.",
      "S": "\"3가지를 깔끔히 닫고 나머지는 정중히 이월하며 회복된 상태로 새해를 맞는다.\"",
      "L": [
        "연휴 전 부재중·응답 지연 안내를 미리 세팅해 두세요.",
        "부담만 큰 선택 모임 1개는 따뜻하게 정중히 거절하세요.",
        "아침 15분 햇빛으로 겨울철 기분 리듬을 챙기세요."
      ]
    },
    "zh": {
      "T": "节奏尚可驾驭 — 早早锁住假期边界并盘点5项今年小胜",
      "D": "手头工作还在可控范围；推掉一两场可有可无的年底应酬，能量就够轻松跨年。",
      "S": "“做好3件事、体面延后其余项、睡得饱饱地跨进新年。”",
      "L": [
        "早点提前设好清清爽爽的休假自动回复与勿扰时间。",
        "礼貌推掉1场自己根本不太想去的低电量年末聚会。",
        "每天早晨尽量接触15分钟自然天光稳住深冬精神。"
      ]
    },
    "ja": {
      "T": "調整可能なペース — 休暇の境界を先に固め今年の5つの成果を祝う",
      "D": "仕事量は射程圏内です。任意のクリスマス・年末イベントを1つ減らせば余力を残せます。",
      "S": "「3つを丁寧に終え、残りは綺麗に送り、休養十分な状態で新年へ。」",
      "L": [
        "分かりやすい休暇中の自動応答・静音設定を早めにセットする。",
        "気の進まない任意の集まりを1つだけ温かくお断りする。",
        "毎日15分朝の自然光を浴びて冬の気分の安定を保つ。"
      ]
    },
    "de": {
      "T": "Machbares Tempo — Pausen-Grenze setzen & 5 Jahres-Erfolge festhalten",
      "D": "Das Pensum ist greifbar; ein gestrichener Pflicht-Termin bewahrt die Reserve.",
      "S": "„3 Dinge gut abschließen, den Rest sauber verschieben, ausgeruht ins neue Jahr.“",
      "L": [
        "Abwesenheitsnotiz oder Ruhezeiten frühzeitig aktivieren.",
        "Eine wenig freudige Verabredung herzlich absagen.",
        "Täglich 15 Min Morgenlicht für stabile Winterlaune tanken."
      ]
    },
    "fr": {
      "T": "Rythme gérable — Verrouillez la coupure et notez 5 réussites de l’année",
      "D": "La charge reste à portée ; alléger une sortie optionnelle garde votre réserve intacte.",
      "S": "« Boucler 3 choses bien, reporter le reste proprement, entrer reposé dans la nouvelle année. »",
      "L": [
        "Paramétrez tôt votre message d’absence ou mode silencieux.",
        "Déclinez avec douceur une sortie facultative peu nourrissante.",
        "Prenez 15 min de lumière du jour chaque matin."
      ]
    },
    "es": {
      "T": "Ritmo Manejable — Asegura tu Límite de Descanso y Rescata 5 Logros",
      "D": "Tu carga está al alcance; recortar compromisos opcionales protege tu energía intacta.",
      "S": "\"Cierra 3 cosas bien, difiere el resto limpio y entra descansado al año nuevo.\"",
      "L": [
        "Configura temprano un mensaje claro de ausencia o horario de silencio.",
        "Declina con afecto 1 reunión social que te aporte poca alegría.",
        "Toma 15 minutos diarios de luz natural matinal para estabilizar el ánimo invernal."
      ]
    },
    "pt": {
      "T": "Ritmo Administrável — Trave Seu Limite de Folga e Salve 5 Vitórias do Ano",
      "D": "Sua carga é viável; podar compromissos opcionais mantém sua energia inteira.",
      "S": "\"Feche 3 itens bem, adie o restante com clareza e entre descansado no ano novo.\"",
      "L": [
        "Programe cedo uma resposta clara de ausência ou horário silencioso.",
        "Recuse com carinho 1 evento opcional que suga mais do que alegra.",
        "Pegue 15 minutos de luz natural pela manhã para sustentar o humor."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Grounded Year-End Rhythm — Finishing With Clarity & Rest",
      "D": "You are closing the year intentionally without letting artificial urgency hijack your peace.",
      "S": "\"Rest is part of the craft, not a prize earned only after exhaustion.\"",
      "L": [
        "Savor unhurried time with people who recharge you.",
        "Keep January’s first week intentionally light.",
        "Celebrate showing up steadily all year."
      ]
    },
    "ko": {
      "T": "여유로운 연말 리듬 — 명료함과 회복을 모두 지키고 있습니다",
      "D": "불필요한 조급함에 휘둘리지 않고 차분하게 한 해를 정리하고 있습니다.",
      "S": "\"휴식은 탈진 뒤에 받는 상이 아니라 다음 해를 여는 기본 설계다.\"",
      "L": [
        "에너지를 채워주는 사람들과 여유로운 시간을 만끽하세요.",
        "1월 첫 주는 무리한 회의 없이 가볍게 열어 두세요.",
        "한 해 동안 꾸준히 걸어온 스스로를 따뜻하게 격려하세요."
      ]
    },
    "zh": {
      "T": "稳重清醒的年末节奏 — 带着明朗与好眠收官",
      "D": "你在有意识地温柔收官，不让年底虚假的紧迫感绑架自己的安宁。",
      "S": "“好好休息本身就是专业与创造力的一部分，而不是耗到筋疲力尽才配领的奖品。”",
      "L": [
        "和真正能给自己充电的亲友一起慢悠悠享受年底相聚。",
        "一月第一周也特意保留轻盈不塞满的起跑空间。",
        "好好为这一整年踏踏实实坚持下来的自己点个赞。"
      ]
    },
    "ja": {
      "T": "落ち着いた年末リズム — 明晰さと休息を携えて締めくくる",
      "D": "人工的な「年末の焦り」に振り回されず、自分の意志で穏やかに年を締めくくれています。",
      "S": "「休息は燃え尽きた後のご褒美ではなく、健やかな営みそのものの一部。」",
      "L": [
        "心からエネルギーが湧く大切な人たちとゆっくり過ごす時間を味わう。",
        "1月の第1週もあえて予定を詰め込まず軽やかに始める。",
        "1年間コツコツ歩み続けた自分自身を温かく讃える。"
      ]
    },
    "de": {
      "T": "Geerdeter Jahresausklang — Klar & ausgeruht abschließen",
      "D": "Du schließt das Jahr bewusst ab, ohne künstlicher Eile die Ruhe zu opfern.",
      "S": "„Ruhe ist Teil guter Arbeit – keine Belohnung erst nach völliger Erschöpfung.“",
      "L": [
        "Entspannte Zeit mit Menschen genießen, die gut tun.",
        "Die erste Januarwoche bewusst luftig halten.",
        "Die eigene Beständigkeit über das ganze Jahr wertschätzen."
      ]
    },
    "fr": {
      "T": "Rythme de fin d’année apaisé — Clore avec clarté et repos",
      "D": "Vous bouclez l’année en conscience sans céder à l’urgence artificielle.",
      "S": "« Le repos fait partie du savoir-faire, pas une médaille après l’épuisement. »",
      "L": [
        "Savourez des moments sans hâte avec les gens qui vous rechargent.",
        "Gardez la première semaine de janvier volontairement légère.",
        "Félicitez-vous d’avoir tenu bon toute l’année."
      ]
    },
    "es": {
      "T": "Ritmo Sereno de Fin de Año — Cerrando con Claridad y Descanso",
      "D": "Estás cerrando el año con intención sin dejar que la urgencia artificial secuestre tu paz.",
      "S": "\"Descansar es parte del oficio, no un premio tras quedar exhausto.\"",
      "L": [
        "Disfruta tiempo sin prisa con personas que de verdad te recargan.",
        "Mantén ligera intencionadamente la primera semana de enero.",
        "Celebra tu constancia a lo largo de todo el año."
      ]
    },
    "pt": {
      "T": "Ritmo Sólido de Fim de Ano — Fechando com Clareza e Descanso",
      "D": "Você fecha o ano com intenção, sem deixar urgência artificial roubar sua paz.",
      "S": "\"Descanso faz parte do trabalho, não é prêmio só depois do esgotamento.\"",
      "L": [
        "Saboreie tempo sem pressa com quem realmente recarrega você.",
        "Mantenha a primeira semana de janeiro propositalmente leve.",
        "Celebre sua constância ao longo de todo o ano."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_year_end_burnout_v1";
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
      window.gtag('event', "year_end_burnout_audit_complete", {
        tool_slug: "year-end-burnout-closure-audit",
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
      var shareUrl = "https://dopabrain.com/portal/tools/year-end-burnout-closure-audit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "year-end-burnout-closure-audit",
        filename: "dopabrain-year-end-burnout-closure-audit-card.png",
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
