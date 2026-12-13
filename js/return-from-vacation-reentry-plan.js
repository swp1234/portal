/* Post-Vacation & Holiday Work Re-Entry Buffer Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Post-Vacation & Holiday Work Re-Entry Buffer Planner | DopaBrain",
    "metaDesc": "Losing an entire week of vacation relaxation in the first 90 minutes back at your desk? Build a calm Day-1 re-entry buffer (2-hour protected triage + zero Day-1 meetings) locally.",
    "kicker": "WORK RECOVERY • POST-VACATION & HOLIDAY RE-ENTRY PLANNER",
    "heroTitle": "Post-Vacation & Holiday Work Re-Entry Buffer Planner",
    "heroLead": "Losing an entire week of vacation relaxation in the first 90 minutes back at your desk? Build a calm Day-1 re-entry buffer (2-hour protected triage + zero Day-1 meetings) locally.",
    "chip1": "5 Re-Entry Traps",
    "chip2": "2-Hour Day-1 Ramp",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR POST-BREAK RE-ENTRY STRESSORS (1 = SMOOTH, 5 = SHOCK)",
    "step1Title": "What erases your vacation calm fastest on Day 1 back?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Only 2 priorities I will complete on Day 1 back—and nothing else (100% local):",
    "ctaBtn": "Build My Smooth Day-1 Re-Entry Buffer",
    "resultBadge": "STEP 2 • YOUR CALM POST-VACATION RE-ENTRY PROTOCOL",
    "noteTitle": "My Day-1 Top-2 Finish Line",
    "meterLabel": "Re-Entry Smoothness",
    "scriptTitle": "Extended Buffer Out-of-Office / Slack Status Line",
    "stepsTitle": "3 Moves That Preserve Vacation Energy All Week",
    "stickyTitle": "Still exhausted even right after taking time off?",
    "stickySub": "Take the free 2-Min Burnout Check",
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
    "title": "휴가·연휴 후 출근 충격 완화 & 첫날 2시간 복귀 램프 | DopaBrain",
    "metaDesc": "일주일 푹 쉰 휴가 효과가 출근 첫날 90분 만에 증발해 버리나요? 첫날 오전 2시간 비공개 정리 블록과 회의 방어 멘트로 연휴 후유증을 부드럽게 넘기세요.",
    "kicker": "업무 복귀 · 휴가·연휴 후 출근 충격 완화 & 2시간 복귀 램프",
    "heroTitle": "휴가·연휴 후 출근 충격 완화 & 첫날 2시간 복귀 램프",
    "heroLead": "일주일 푹 쉰 휴가 효과가 출근 첫날 90분 만에 증발해 버리나요? 첫날 오전 2시간 비공개 정리 블록과 회의 방어 멘트로 연휴 후유증을 부드럽게 넘기세요.",
    "chip1": "5가지 복귀 함정",
    "chip2": "첫날 2시간 램프",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 연휴·휴가 복귀 직후 스트레스 요인 점검 (1 = 여유, 5 = 충격)",
    "step1Title": "휴가 후 출근 첫날 가장 빠르게 평온을 깨뜨리는 요소는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 복귀 첫날 딱 이것만 끝내면 성공인 2가지 우선순위 (100% 로컬):",
    "ctaBtn": "내 부드러운 첫날 복귀 버퍼 보기",
    "resultBadge": "2단계 • 휴가 효과를 지켜주는 복귀 프로토콜",
    "noteTitle": "복귀 첫날 핵심 완료 2가지",
    "meterLabel": "복귀 순항 지수",
    "scriptTitle": "복귀 첫날 오전을 지켜주는 상태 안내 1줄",
    "stepsTitle": "휴가 회복 효과를 일주일 내내 유지하는 3단계",
    "stickyTitle": "충분히 쉬고 돌아왔는데도 피로가 안 풀린다면 번아웃 신호일 수 있습니다.",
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
    "title": "长假旅行返工首日平稳着陆缓冲计划 | DopaBrain",
    "heroTitle": "旅行与休假返工首日平滑缓冲规划器",
    "heroLead": "休假好不容易找回来的松弛感，周一上午不到两小时就被未读消息和连环会彻底抹平？在本地排查5大返工踩坑点，用“从新到旧阅读”和2小时保护窗护住假期能量。",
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
    "metaDesc": "休假攒了一周的好状态，一回到工位90分钟就被消息和会议瞬间清零？在本地预埋第一天「2小时零会议分拣窗口 + 倒序看最新消息」平滑返工缓冲。",
    "kicker": "工作恢复 • 节后/休假返工首日平滑着陆计划",
    "chip1": "5大返工冲击",
    "chip2": "首日2小时缓冲",
    "step1Badge": "第 1 步 • 检视返工第一天最消耗人的冲击点（1 = 丝滑，5 = 瞬间崩盘）",
    "step1Title": "返工第一天到底是什么最快把你的假期松弛感打没？",
    "step1Sub": "全部评估与首日头2件要事计划只存本地浏览器，绝无泄露。",
    "inputLabel": "选填：返工第一天我唯一保证做完的2件高优小事——其余果断顺延（100%本地）：",
    "ctaBtn": "搭好我的返工首日平滑着陆垫",
    "resultBadge": "第 2 步 • 你的零震荡返工第一天缓冲协议",
    "noteTitle": "我的返工首日Top-2收口线",
    "meterLabel": "返工着陆平滑度",
    "scriptTitle": "多护住一上午的自动回复/群状态温柔提示语",
    "stepsTitle": "让假期好状态延续一整周的3个聪明做法",
    "stickyTitle": "明明刚休完假回来却还是觉得浑身发沉疲惫吗？",
    "stickySub": "体验免费的2分钟职业倦怠深度自测",
    "stickyBtn": "倦怠测评 →"
  },
  "ja": {
    "title": "長期休暇・連休明け「初日ショック」を和らげる仕事復帰バッファ | DopaBrain",
    "heroTitle": "休暇明け仕事復帰・初日スムーズ着陸プランナー",
    "heroLead": "休みのリフレッシュが月曜午前中だけで消滅していませんか？5つの復帰ショックをローカル整理し、最初の2時間トリアージ確保と「最新メッセージから読む」技で疲れを守ります。",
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
    "metaDesc": "せっかく1週間休んで回復したのに、復帰初日の朝90分で会議と未読メールに押し潰されていませんか？5つの連休明け罠をローカル点検し「最初の2時間会議ゼロ＋最新順処理」を準備。",
    "kicker": "仕事リカバリー • 休暇・連休明け初日着陸プラン",
    "chip1": "5つの復帰ショック",
    "chip2": "初日2時間バッファ",
    "step1Badge": "STEP 1 • 休暇明け初日のストレス源を確認（1 = スムーズ、5 = 衝撃大）",
    "step1Title": "復帰1日目に、休みのリフレッシュ感を一番早く消し去るのはどれですか？",
    "step1Sub": "回答や優先タスクはお使いのブラウザ内のみで処理されます。",
    "inputLabel": "任意：復帰初日にこれだけ終わらせればOKと決める最重要2件（100%ローカル）：",
    "ctaBtn": "滑らかな休暇明け着陸プランを作る",
    "resultBadge": "STEP 2 • 消耗ゼロの連休明け・仕事復帰プロトコル",
    "noteTitle": "初日にやり切るトップ2目標",
    "meterLabel": "仕事復帰の滑らかさ",
    "scriptTitle": "半日バッファを守る不在着信・チャットステータス一言",
    "stepsTitle": "休みの回復エネルギーを1週間ずっと持たせる3つのコツ",
    "stickyTitle": "休んだ直後なのにすでに疲れ切っている感覚はありませんか？",
    "stickySub": "無料の2分バーンアウト診断へ",
    "stickyBtn": "燃え尽き診断 →"
  },
  "es": {
    "title": "Plan de Regreso al Trabajo Post-Vacaciones Sin Agobio | DopaBrain",
    "metaDesc": "¿Pierdes una semana de descanso en los primeros 90 minutos frente al escritorio? Crea en local un aterrizaje suave el Día 1 con 2 horas protegidas y cero reuniones.",
    "kicker": "RECUPERACIÓN LABORAL • REGRESO POST-VACACIONES",
    "heroTitle": "Plan de Regreso al Trabajo Post-Vacaciones Sin Estrés",
    "heroLead": "¿Sientes que el descanso de las vacaciones se evapora apenas abres la bandeja de entrada? Organiza en local un aterrizaje suave el Día 1 sin avalanchas.",
    "chip1": "5 Trampas de Regreso",
    "chip2": "Rampa Día 1 de 2h",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TU ESTRÉS DE REINGRESO (1 = FLUIDO, 5 = CHOQUE)",
    "step1Title": "¿Qué borra más rápido tu calma de vacaciones el primer día?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Solo 2 prioridades que completaré el Día 1 de vuelta —y nada más (100% local):",
    "ctaBtn": "Crear Mi Rampa Suave de Día 1",
    "resultBadge": "PASO 2 • TU PROTOCOLO SERENO DE REINGRESO LABORAL",
    "noteTitle": "Mi Meta Máxima de 2 Prioridades Día 1",
    "meterLabel": "Suavidad del Reingreso",
    "scriptTitle": "Mensaje Extendido de Estado / Regreso Escalonado",
    "stepsTitle": "3 Pasos que Conservan tu Energía Vacacional Toda la Semana",
    "stickyTitle": "¿Sigues agotado incluso recién regresando de vacaciones?",
    "stickySub": "Haz gratis el Test de Burnout de 2 min",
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
    "title": "Plano de Volta ao Trabalho Pós-Férias Sem Sobrecarga | DopaBrain",
    "metaDesc": "Perdendo uma semana inteira de descanso nos primeiros 90 minutos de escritório? Monte localmente uma aterrissagem suave no Dia 1 com 2h protegidas e zero reuniões.",
    "kicker": "RECUPERAÇÃO NO TRABALHO • VOLTA PÓS-FÉRIAS",
    "heroTitle": "Plano de Volta ao Trabalho Pós-Férias Sem Estresse",
    "heroLead": "A paz das férias some assim que você abre a caixa de entrada? Organize no navegador um retorno gradual no Dia 1 com triagem calma e horário normal.",
    "chip1": "5 Armadilhas na Volta",
    "chip2": "Rampa de 2h no Dia 1",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SEU CHOQUE DE RETORNO (1 = SUAVE, 5 = PESADO)",
    "step1Title": "O que apaga mais depressa a calma das férias no Dia 1 de volta?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Apenas 2 prioridades que fecharei no Dia 1 de volta — e nada além (100% local):",
    "ctaBtn": "Montar Minha Rampa Suave de Dia 1",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO CALMO DE RETORNO PÓS-FÉRIAS",
    "noteTitle": "Minha Linha de Chegada Top-2 do Dia 1",
    "meterLabel": "Suavidade do Retorno",
    "scriptTitle": "Status Estendido de Ausência / Retorno Gradual",
    "stepsTitle": "3 Passos que Preservam a Energia das Férias a Semana Toda",
    "stickyTitle": "Continua exausto mesmo logo após voltar de férias ou folga?",
    "stickySub": "Faça grátis o Check de Burnout de 2 min",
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
    "title": "Urlaubsrückkehr ohne Schock: Sanfter Tag-1-Puffer | DopaBrain",
    "heroTitle": "Sanfter Wiedereinstieg nach Urlaub & Feiertagen",
    "heroLead": "Am ersten Arbeitstag in Calls und alten Mail-Ketten ersaufen? Prüfe 5 Rückkehr-Fallen lokal und rette deine Urlaubserholung in die ganze Woche.",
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
    "metaDesc": "Eine ganze Woche Erholung binnen 90 Minuten am Schreibtisch wieder verloren? Baue lokal einen 2-Std-Sortierpuffer ohne Tag-1-Meetings und lies Mails von neu nach alt.",
    "kicker": "ARBEITS-ERHOLUNG • SANFTE RÜCKKEHR NACH URLAUB",
    "chip1": "5 Rückkehr-Fallen",
    "chip2": "2-Std-Tag-1-Schutz",
    "step1Badge": "SCHRITT 1 • RÜCKKEHR-STRESS PRÜFEN (1 = SANFT, 5 = SCHOCK)",
    "step1Title": "Was radiert deine Urlaubsruhe am ersten Arbeitstag am schnellsten aus?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Nur 2 Prioritäten für Tag 1 – und sonst nichts (100 % lokal):",
    "ctaBtn": "Meinen sanften Tag-1-Puffer bauen",
    "resultBadge": "SCHRITT 2 • DEIN SCHOCKFREIES RÜCKKEHR-PROTOKOLL",
    "noteTitle": "Meine Tag-1-Top-2-Ziellinie",
    "meterLabel": "Wiedereinstiegs-Ruhe",
    "scriptTitle": "Verlängerter Puffer-Satz für Abwesenheitsnotiz / Slack",
    "stepsTitle": "3 Kniffe, die Urlaubs-Energie die ganze Woche retten",
    "stickyTitle": "Trotz frischem Urlaub direkt wieder völlig ausgepowert?",
    "stickySub": "Starte den kostenlosen 2-Min-Burnout-Check",
    "stickyBtn": "Burnout-Test →"
  },
  "fr": {
    "title": "Retour de Vacances Sans Choc : Tampon Jour 1 | DopaBrain",
    "heroTitle": "Tampon Doux de Reprise Après Vacances & Jours Fériés",
    "heroLead": "Noyé(e) sous les réunions et vieux fils dès lundi 9 h ? Auditez 5 pièges du retour en local et prolongez les bénéfices du repos toute la semaine.",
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
    "metaDesc": "Perdre toute une semaine de détente dès les 90 premières minutes au bureau ? Créez en local un sas de 2 h de tri sans réunion et lisez vos mails du plus récent au plus vieux.",
    "kicker": "RÉCUPÉRATION PRO • PLAN DE REPRISE APRÈS CONGÉS",
    "chip1": "5 chocs du retour",
    "chip2": "Sas de 2 h Jour 1",
    "step1Badge": "ÉTAPE 1 • MESURER LES FACTEURS DE CHOC AU RETOUR (1 = DOUX, 5 = BRUTAL)",
    "step1Title": "Qu’est-ce qui efface le plus vite votre calme dès le premier jour ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Seulement 2 priorités à boucler le Jour 1 — rien d’autre (100 % local) :",
    "ctaBtn": "Créer mon tampon doux de reprise",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE REPRISE SANS CHOC",
    "noteTitle": "Ma ligne d’arrivée Top-2 Jour 1",
    "meterLabel": "Douceur du retour",
    "scriptTitle": "Message d’absence prolongée / statut calme du matin",
    "stepsTitle": "3 gestes qui gardent l’élan des vacances toute la semaine",
    "stickyTitle": "Toujours épuisé(e) juste après avoir pourtant pris des congés ?",
    "stickySub": "Faites le test Burn-out gratuit en 2 minutes",
    "stickyBtn": "Test burn-out →"
  },
  "ru": {
    "title": "План мягкого возвращения к работе после отпуска | DopaBrain",
    "heroTitle": "План мягкого возвращения к работе после отпуска",
    "heroLead": "Сохраните эффект отдыха с 2-часовым буфером без встреч в первый рабочий день.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "छुट्टी के बाद शांत काम वापसी (री-एंट्री) प्लानर | DopaBrain",
    "heroTitle": "छुट्टी के बाद शांत काम वापसी (री-एंट्री) प्लानर",
    "heroLead": "पहले दिन 2 घंटे के शांत ट्रायेज ब्लॉक से पोस्ट-वेकेशन तनाव कम करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Kembali Kerja Mulus Setelah Liburan | DopaBrain",
    "heroTitle": "Perencana Kembali Kerja Mulus Setelah Liburan",
    "heroLead": "Jaga energi liburan dengan blok triase 2 jam tanpa rapat di hari pertama masuk.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Tatil Sonrası Yumuşak İşe Dönüş Planlayıcı | DopaBrain",
    "heroTitle": "Tatil Sonrası Yumuşak İşe Dönüş Planlayıcı",
    "heroLead": "İlk gün 2 saatlik toplantısız toparlanma bloğuyla tatil sonrası şoku azaltın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "sunday_night_landing",
    "en": "Zero Home Buffer Day — Landing late Sunday night and jumping straight into 9 AM Monday",
    "ko": "귀가 직후 출근 — 일요일 밤늦게 돌아와 짐도 못 풀고 월요일 9시에 직행함",
    "zh": "零居家过渡日——周日晚深更半夜才落地到家，周一早9点直接硬着头皮连轴干",
    "ja": "自宅バッファ日ゼロ — 日曜深夜に帰国・帰宅して月曜朝9時から即フル稼働する",
    "de": "Null Puffer-Tag daheim — Sonntag spät landen und Montag 9 Uhr durchstarten",
    "fr": "Zéro jour tampon à la maison — Rentrer dimanche tard pour enchaîner lundi 9 h",
    "es": "Cero Día Colchón en Casa — Aterrizar el domingo tarde y entrar directo a lunes 9 AM",
    "pt": "Zero Dia Tampão em Casa — Chegar domingo à noite e mergulhar direto na segunda às 9h"
  },
  {
    "id": "day1_meeting_wall",
    "en": "Back-to-Back Day-1 Meetings — Letting calendars fill with 6 calls before reading a single update",
    "ko": "첫날 회의 폭탄 — 상황 파악도 하기 전에 오전부터 회의가 빽빽하게 잡힘",
    "zh": "第一天排满会议墙——连一条最新情况都还没看清，日历已被6个会塞爆",
    "ja": "初日会議の壁 — 状況を1つも把握する前に6件の会議でカレンダーが埋まる",
    "de": "Tag-1-Meeting-Wand — 6 Calls im Kalender, bevor eine einzige Notiz gelesen ist",
    "fr": "Mur de réunions Jour 1 — Enchaîner 6 appels avant même de lire un point d’équipe",
    "es": "Muro de Reuniones el Día 1 — Dejar 6 llamadas seguidas antes de leer una sola novedad",
    "pt": "Parede de Reuniões no Dia 1 — Lotar a agenda com 6 chamadas antes de ler novidades"
  },
  {
    "id": "inbox_chronological",
    "en": "Reading Oldest Emails First — Replying to resolved 5-day-old threads before seeing the latest update",
    "ko": "오래된 메일부터 읽기 — 이미 해결된 5일 전 메일에 답장하느라 시간을 날림",
    "zh": "从最老邮件傻读起——挨个回复5天前其实早就解决掉的旧帖子浪费生命",
    "ja": "古いメール順読みの罠 — 5日前にすでに解決済みのスレッドを律儀に上から処理する",
    "de": "Älteste Mails zuerst — Auf längst gelöste 5-Tage-alte Threads antworten",
    "fr": "Lire par les plus vieux mails — Répondre à des fils vieux de 5 jours déjà réglés",
    "es": "Leer Desde el Correo Más Antiguo — Responder hilos resueltos de hace 5 días antes de ver lo actual",
    "pt": "Ler dos E-mails Mais Antigos — Responder tópicos resolvidos de 5 dias atrás antes do atual"
  },
  {
    "id": "catchup_sprint",
    "en": "Guilty Catch-Up Overwork — Working 11 hours Day 1 to \"make up\" for taking earned rest",
    "ko": "죄책감 야근 — 쉰 걸 만회하려고 첫날부터 11시간씩 무리해서 일함",
    "zh": "愧疚式报复性加班——第一天干满11小时想把休假天数“补回来”",
    "ja": "休んだ罪悪感の長時間労働 — 有給を取った分を取り戻そうと初日に11時間働く",
    "de": "Schuld-Überstunden — Tag 1 elf Stunden arbeiten, um verdiente Pause „abzutragen“",
    "fr": "Surcharge de culpabilité — Travailler 11 h le Jour 1 pour « rattraper » ses congés",
    "es": "Maratón Culposo de Puesta al Día — Trabajar 11 horas el Día 1 para \"compensar\" el descanso",
    "pt": "Sprint Culpado de Compensação — Trabalhar 11h no Dia 1 para \"pagar\" pela folga merecida"
  },
  {
    "id": "zero_next_joy",
    "en": "Post-Holiday Cliff — Returning with nothing pleasant scheduled for the upcoming week",
    "ko": "기대감 절벽 — 복귀 후 이번 주에 기대할 소소한 즐거움이 하나도 없음",
    "zh": "节后情绪断崖——回来后未来一周日历上空无一件让人盼望的小开心事",
    "ja": "連休明けの楽しみゼロ — 今週の予定が仕事だけで楽しみが1つも入っていない",
    "de": "Nach-Urlaubs-Loch — Zurück ohne ein einziges kleines Highlight diese Woche",
    "fr": "Falaise post-vacances — Revenir sans le moindre petit plaisir prévu cette semaine",
    "es": "Precipicio Post-Viaje — Volver sin nada agradable planeado para la semana siguiente",
    "pt": "Penhasco Pós-Viagem — Voltar sem nada gostoso marcado para a semana seguinte"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Re-Entry Shock — Block First 2 Hours Private, Read Newest-First & Cap Day 1 at Normal Hours",
      "D": "Vacation-fadeout research (de Bloom et al.) shows relaxation fades within days when workers dive straight into chaotic catch-up marathons. Keeping a 2-hour protected landing block and reading threads newest-first preserves recovery.",
      "S": "\"Back online today and catching up on messages from the break—blocking this morning for triage and will reply by afternoon!\"",
      "L": [
        "Block the first 2 hours of Day 1 as \"Re-entry Triage\" on your calendar—zero calls.",
        "Sort inbox/chat NEWEST-first so you skip 60% of threads that resolved themselves while you were away.",
        "Schedule one tiny pleasant ritual on Day 1 evening (good dinner, walk, or favorite show) so work doesn’t feel like a cliff."
      ]
    },
    "ko": {
      "T": "복귀 충격 높음 — 첫날 오전 2시간 비공개 잠금 + 최신순 메일 읽기 + 정시 퇴근을 고정하세요",
      "D": "휴가 회복 연구(de Bloom 등)에 따르면 복귀 첫날 무리한 만회 야근을 하면 휴가 효과가 며칠 만에 사라집니다. 첫날 2시간 정리 블록과 최신순 스레드 확인이 회복을 지켜 줍니다.",
      "S": "\"오늘 복귀해 밀린 소식을 정리 중입니다! 오전은 파악 시간으로 비워 두었고, 오후부터 순차적으로 회신드리겠습니다.\"",
      "L": [
        "복귀 첫날 오전 2시간은 캘린더에 \"복귀 정리\"로 잠그고 회의를 잡지 마세요.",
        "메일·메신저는 반드시 최신순(위에서 아래)으로 읽어 이미 해결된 스레드 60%를 건너뛰세요.",
        "첫날 저녁에 좋아하는 식사나 산책 같은 작은 즐거움 1개를 미리 예약해 두세요."
      ]
    },
    "zh": {
      "T": "高返工休克风险 — 锁死首日上午前2小时专注分拣、按最新时间倒序看消息、第一天准点下班",
      "D": "休假消退效应研究（de Bloom 等）表明：一旦一头扎进混乱补课马拉松，假期回血会在几天内归零。首日留2小时无会议着陆窗，并按「从最新到最旧」扫群聊与邮件，能护住宝贵精力。",
      "S": "“今天已回归上线正在梳理假期间的消息！上午先留出来集中分拣汇总，下午起逐一回复您！”",
      "L": [
        "在日程表锁死返工第一天前2小时为「Re-entry 集中分拣」，一个会也不接。",
        "收件箱与工作群一律按【最新消息优先】排序往下扫，直接跳过60%你在不在期间早已自己解决的旧事。",
        "在返工第一天晚上安排1件小确幸（一顿好吃的晚饭、散步或追一集心爱剧），让上班不至于像悬崖跳水。"
      ]
    },
    "ja": {
      "T": "復帰ショック大 — 初日の朝2時間を非公開ブロック、新着順処理＆定時上がりを固定",
      "D": "休暇効果の減衰研究（デ・ブルームら）が示す通り、復帰直後に無秩序な追い上げマラソンをすると休養効果は数日で消えます。初日2時間の保護枠と「新しい順処理」が回復を守ります。",
      "S": "「本日復帰し休暇中のご連絡を順次整理中です！午前は全体のトリアージに充て、午後から順番にお返事いたします！」",
      "L": [
        "初日の最初の2時間をカレンダーで「復帰トリアージ枠」として非公開ロック（会議ゼロ）。",
        "メール・チャットは必ず「新しい順」から読み、不在中に自己解決した6割の過去スレッドを飛ばす。",
        "復帰1日目の夜に小さな楽しみ（美味しい夕食・散歩・好きなドラマ）を入れ、仕事再開の落差を緩める。"
      ]
    },
    "de": {
      "T": "Hoher Rückkehr-Schock — Erste 2 Std. privat blocken, Neuestes zuerst & pünktlich Schluss",
      "D": "Urlaubs-Forschung (de Bloom et al.) zeigt: Hektische Aufhol-Marathons löschen Erholung in Tagen. Ein 2-Std-Sortierblock und „Neuestes zuerst“ schützen deine Frische.",
      "S": "„Heute wieder zurück und beim Sortieren der Nachrichten – ich blocke den Vormittag zum Überblick und antworte ab nachmittags!“",
      "L": [
        "Die ersten 2 Std. an Tag 1 als „Re-Entry Triage“ blocken – null Calls.",
        "Postfach und Chats NEUESTE zuerst sortieren, um 60 % längst geklärter Threads zu überspringen.",
        "Für Tag 1 abends ein kleines Highlight planen (gutes Essen, Spaziergang, Lieblingsserie)."
      ]
    },
    "fr": {
      "T": "Forte secousse de reprise — Bloquez 2 h de tri le matin, lisez du plus récent et sortez à l’heure",
      "D": "Les études de de Bloom montrent que plonger dans un marathon de rattrapage efface le repos en quelques jours. Garder 2 h de sas protégé et trier du plus récent préserve votre élan.",
      "S": "« De retour aujourd’hui pour trier les messages ! Je garde ma matinée pour faire le point et vous réponds dès cet après-midi. »",
      "L": [
        "Bloquez les 2 premières heures du Jour 1 en « Tri de reprise » — zéro réunion.",
        "Triez mails et messages du PLUS RÉCENT au plus ancien pour sauter 60 % des sujets déjà réglés sans vous.",
        "Planifiez un petit plaisir dès le soir du Jour 1 (bon dîner, balade ou série favorite) pour adoucir la reprise."
      ]
    },
    "es": {
      "T": "Choque Alto de Regreso — Bloquea 2 Horas Privadas, Ordena Más Reciente Primero y Sal a Tu Hora",
      "D": "Estudios de retorno vacacional (de Bloom et al.) muestran que la relajación se disuelve en días cuando se salta directo a maratones caóticos. Proteger 2 horas iniciales y leer de lo más nuevo a lo antiguo preserva tu descanso.",
      "S": "\"De vuelta hoy y poniéndome al día tras el descanso: reservo esta mañana para triaje y respondo por la tarde.\"",
      "L": [
        "Bloquea las primeras 2 horas del Día 1 en calendario como \"Triaje de Reingreso\", sin llamadas.",
        "Ordena correo y chat del MÁS RECIENTE al más antiguo para saltar el 60% de temas ya resueltos.",
        "Agenda un pequeño gusto la primera tarde (buena cena, paseo o serie) para evitar sensación de abismo."
      ]
    },
    "pt": {
      "T": "Choque Alto na Volta — Bloqueie 2h Privadas, Leia Mais Recente Primeiro e Pare no Horário",
      "D": "Pesquisas sobre volta das férias (de Bloom et al.) mostram que o relaxamento some em dias ao mergulhar em maratonas caóticas. Proteger 2 horas iniciais e ler do mais novo ao antigo preserva a energia.",
      "S": "\"De volta hoje e organizando mensagens da folga — reservei esta manhã para triagem e respondo à tarde!\"",
      "L": [
        "Bloqueie as 2 primeiras horas do Dia 1 na agenda como \"Triagem de Retorno\", zero reuniões.",
        "Ordene e-mail e chat do MAIS NOVO ao mais antigo para pular 60% do que já se resolveu sozinho.",
        "Marque um pequeno ritual bom na primeira noite (jantar legal, caminhada ou série) para não parecer um abismo."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Manageable Landing — Sort Newest-First & Protect One Normal-Length Day 1",
      "D": "You pace re-entry fairly well; skipping solved old threads saves an hour instantly.",
      "S": "\"Ease in steadily—vacation recovery is meant to last past Tuesday.\"",
      "L": [
        "Keep OOO active an extra half-day if culture allows.",
        "Finish only your top 2 priorities on Day 1.",
        "Leave on time and get a full night’s sleep."
      ]
    },
    "ko": {
      "T": "순조로운 복귀 — 최신순 정리와 첫날 정시 퇴근만 지키면 완벽합니다",
      "D": "기본 복귀 감각이 좋습니다. 최신순 확인과 정시 퇴근으로 휴가 여운을 오래 지키세요.",
      "S": "\"서두르지 않고 부드럽게 착륙한다. 휴가의 여유는 화요일 이후까지 이어져야 한다.\"",
      "L": [
        "가능하다면 복귀 첫날 오전까지 부재중 안내를 여유 있게 유지하세요.",
        "첫날엔 핵심 2가지만 끝내도 충분합니다.",
        "정시 퇴근 후 푹 자며 생체 리듬을 부드럽게 맞추세요."
      ]
    },
    "zh": {
      "T": "平稳度过的着陆 — 倒序清消息 + 护住第一天正常工时",
      "D": "你的返工把控已经不错；跳过已经解决的旧对话至少直接省出1小时。",
      "S": "“稳稳滑进工作轨道——休假恢复力是拿来用过周二的。”",
      "L": [
        "团队氛围允许的话，把自动回复多延半天缓冲。",
        "第一天只求做完列好的前2项核心任务。",
        "到点准时下班，今晚睡个踏实好觉。"
      ]
    },
    "ja": {
      "T": "スムーズな着陸域 — 新着順整理＆初日の定時退社をキープ",
      "D": "復帰のペース配分は良好です。解決済みの古いスレッドを飛ばすだけで即1時間浮きます。",
      "S": "「ゆっくり慣らして入る——休みの回復は火曜日以降も続くもの。」",
      "L": [
        "職場の文化が許せば不在通知を半日だけ長めに設定しておく。",
        "初日は自分のトップ2タスクを完了させるだけに絞る。",
        "定時で切り上げてしっかり睡眠をとる。"
      ]
    },
    "de": {
      "T": "Guter Wiedereinstieg — Neuestes zuerst & normalen Arbeitstag halten",
      "D": "Dein Tempo passt; erledigte Alt-Threads auszulassen spart sofort eine Stunde.",
      "S": "„Ruhig einrollen – Erholung darf gern über Dienstag hinaus halten.“",
      "L": [
        "Abwesenheitsnotiz wenn möglich einen halben Tag länger aktiv lassen.",
        "An Tag 1 nur deine Top-2-Prioritäten erledigen.",
        "Pünktlich gehen und gut schlafen."
      ]
    },
    "fr": {
      "T": "Atterrissage gérable — Triez du plus récent et gardez une journée normale",
      "D": "Vous dosez déjà bien le retour ; sauter les vieux fils réglés fait gagner une heure nette.",
      "S": "« Reprendre sans forcer — la détente des vacances est faite pour dépasser mardi. »",
      "L": [
        "Laissez le message d’absence une demi-journée de plus si possible.",
        "Ne bouclez que vos 2 priorités du Jour 1.",
        "Quittez à l’heure et dormez pleinement."
      ]
    },
    "es": {
      "T": "Aterrizaje Manejable — Lee de Más Nuevo a Antiguo y Cuida Un Día 1 Normal",
      "D": "Moderas bien el regreso; saltar hilos viejos ya cerrados ahorra una hora al instante.",
      "S": "\"Entrada gradual: el descanso vacacional está hecho para durar más allá del martes.\"",
      "L": [
        "Mantén activo el aviso de ausencia media jornada extra si la cultura lo permite.",
        "Completa solo tus 2 prioridades clave el Día 1.",
        "Sal puntual y duerme completo esa noche."
      ]
    },
    "pt": {
      "T": "Pouso Administrável — Ordene Mais Recentes Primeiro e Faça Dia 1 Normal",
      "D": "Você dosa bem o retorno; pular conversas antigas resolvidas economiza uma hora fácil.",
      "S": "\"Engrene devagar — a recuperação das férias foi feita para durar além de terça-feira.\"",
      "L": [
        "Deixe a resposta automática ativa meio período extra se a cultura permitir.",
        "Conclua apenas suas 2 prioridades centrais no Dia 1.",
        "Saia no horário e garanta uma noite cheia de sono."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Smooth Re-Entry Pro — Sustained Post-Break Energy",
      "D": "Your boundaries protect rest before, during, and after time off.",
      "S": "\"Rest fuels clarity—I return rested, not indebted.\"",
      "L": [
        "Keep planning a tiny joy in your return week.",
        "Share one favorite trip memory with a colleague.",
        "Protect normal hours all week."
      ]
    },
    "ko": {
      "T": "프로급 복귀 리듬 — 휴가의 에너지를 일주일 내내 잘 이어가고 있습니다",
      "D": "휴가 전·중·후의 경계선이 매우 건강합니다. 차분한 페이스를 유지하세요.",
      "S": "\"휴식은 빚이 아니라 명료함의 연료다. 죄책감 없이 가볍게 돌아온다.\"",
      "L": [
        "복귀 주간의 작은 즐거움 루틴을 유지하세요.",
        "동료와 휴가 중 좋았던 순간을 가볍게 나누어 보세요.",
        "복귀 첫 주 정시 퇴근 리듬을 지켜 주세요."
      ]
    },
    "zh": {
      "T": "返工缓冲大师 — 假期能量持续在线",
      "D": "你的工作边界在休假前、休假中、回来后都把休息护得极好。",
      "S": "“休息是为了更清明的产出——我带着饱满电量回来，绝不是回来还债的。”",
      "L": [
        "回来那周也保留安排一件让人开心的小事。",
        "和同事分享一个旅途中最喜欢的有趣瞬间。",
        "这一整周都维持稳健正常的下班时间。"
      ]
    },
    "ja": {
      "T": "スムーズ復帰マスター — 休暇エネルギー持続",
      "D": "休暇の前後を通じて境界線がしっかり機能しています。",
      "S": "「休息は明晰さの燃料——休みの借金を返すのではなく整って戻る。」",
      "L": [
        "復帰週にも小さな楽しみを1つ入れ続ける。",
        "同僚に旅先のちょっとした良い思い出を1つシェアする。",
        "その週全体を通して通常の勤務時間を守る。"
      ]
    },
    "de": {
      "T": "Rückkehr-Profi — Nachhaltige Energie nach der Pause",
      "D": "Deine Grenzen schützen Erholung vor, während und nach dem Urlaub.",
      "S": "„Pause schenkt Klarheit – ich komme erholt zurück, nicht verschuldet.“",
      "L": [
        "Weiter eine kleine Freude in der Rückkehr-Woche einplanen.",
        "Eine schöne Reise-Erinnerung mit Kollegen teilen.",
        "Die ganze Woche normale Arbeitszeiten schützen."
      ]
    },
    "fr": {
      "T": "Pro de la reprise fluide — Énergie durable post-congés",
      "D": "Vos limites protègent votre repos avant, pendant et après les vacances.",
      "S": "« Le repos nourrit la clarté — je reviens reposé(e), pas endetté(e). »",
      "L": [
        "Gardez un petit plaisir prévu dans la semaine de retour.",
        "Partagez un bon souvenir de voyage avec un collègue.",
        "Protégez des horaires normaux toute la semaine."
      ]
    },
    "es": {
      "T": "Experto en Reingreso Sereno — Energía Sostenida Post-Descanso",
      "D": "Tus límites protegen la recuperación antes, durante y después de ausentarte.",
      "S": "\"El descanso nutre la claridad: regreso renovado, no en deuda.\"",
      "L": [
        "Sigue planeando un pequeño gusto en la semana de vuelta.",
        "Comparte un buen recuerdo del viaje con un colega.",
        "Protege jornadas normales toda la semana."
      ]
    },
    "pt": {
      "T": "Mestre em Retorno Suave — Energia Sustentada Pós-Folga",
      "D": "Seus limites protegem o descanso antes, durante e depois dos dias livres.",
      "S": "\"Descanso gera clareza — volto descansado, não em dívida.\"",
      "L": [
        "Continue planejando uma pequena alegria na semana de retorno.",
        "Compartilhe uma boa lembrança da viagem com colegas.",
        "Mantenha carga horária normal a semana inteira."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_vacation_reentry_v1";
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
      window.gtag('event', "vacation_reentry_plan_complete", {
        tool_slug: "return-from-vacation-reentry-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/return-from-vacation-reentry-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "return-from-vacation-reentry-plan",
        filename: "dopabrain-return-from-vacation-reentry-plan-card.png",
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
