/* Career Pivot & Uncertainty Fear Reality-Check Audit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Career Pivot & Uncertainty Fear Reality-Check Audit | DopaBrain",
    "metaDesc": "Feeling trapped between staying in a draining role and terror of starting over? Separate real constraints from sunk-cost fear locally and design one low-risk 30-day career prototype.",
    "kicker": "CAREER CLARITY • PIVOT & LAYOFF FEAR AUDIT",
    "heroTitle": "Career Pivot & Uncertainty Fear Reality-Check Audit",
    "heroLead": "Feeling trapped between staying in a draining role and terror of starting over? Separate real constraints from sunk-cost fear locally and design one low-risk 30-day career prototype.",
    "chip1": "5 Pivot Fears",
    "chip2": "30-Day Experiment",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR CAREER-CHANGE FRICTION (1 = CLEAR, 5 = PARALYZED)",
    "step1Title": "Which fear keeps you stuck between staying and pivoting?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One curious adjacent role or skill I could test for 30 days without quitting (100% local):",
    "ctaBtn": "Build My Low-Risk 30-Day Pivot Map",
    "resultBadge": "STEP 2 • YOUR LOW-RISK 30-DAY CAREER PROTOTYPE PLAN",
    "noteTitle": "My 30-Day No-Quit Prototype",
    "meterLabel": "Career Transition Readiness",
    "scriptTitle": "Informational Coffee-Chat Outreach Line",
    "stepsTitle": "3 Prototype Moves That Replace Leap-of-Faith Panic",
    "stickyTitle": "Want to clarify the 10-year direction you are building toward?",
    "stickySub": "Try the free Future Self Archetype Reflection",
    "stickyBtn": "Future Self →",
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
    "title": "이직·커리어 전환 두려움 현실 점검 & 30일 실험 맵 | DopaBrain",
    "metaDesc": "지친 직장에 남기도, 새로 시작하기도 두려워 제자리걸음 중인가요? 매몰비용 두려움과 현실 제약을 비공개로 분리하고 리스크 없는 30일 미니 커리어 실험을 설계하세요.",
    "kicker": "커리어 전환 · 이직·커리어 피벗 두려움 현실 점검기",
    "heroTitle": "이직·커리어 전환 두려움 현실 점검 & 30일 실험 맵",
    "heroLead": "지친 직장에 남기도, 새로 시작하기도 두려워 제자리걸음 중인가요? 매몰비용 두려움과 현실 제약을 비공개로 분리하고 리스크 없는 30일 미니 커리어 실험을 설계하세요.",
    "chip1": "5가지 전환 두려움",
    "chip2": "30일 미니 실험",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 커리어 전환을 가로막는 두려움 점검 (1 = 선명, 5 = 마비)",
    "step1Title": "변화를 원하면서도 첫 발을 떼기 어렵게 만드는 가장 큰 요인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 퇴사 없이 30일간 가볍게 탐색해 볼 인접 직무·스킬 1가지 (100% 로컬):",
    "ctaBtn": "내 저위험 30일 커리어 실험 맵 보기",
    "resultBadge": "2단계 • 저위험 30일 커리어 프로토타입 프로토콜",
    "noteTitle": "퇴사 없는 30일 미니 실험",
    "meterLabel": "커리어 전환 준비도",
    "scriptTitle": "현직자 15분 커피챗 요청 2줄 멘트",
    "stepsTitle": "무모한 도약 대신 안전한 검증을 돕는 3단계",
    "stickyTitle": "10년 뒤 내가 닮고 싶은 커리어·삶의 원형을 그려 볼까요?",
    "stickySub": "무료 3분 미래의 나 아키타입 리플렉션",
    "stickyBtn": "미래의 나 →",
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
    "title": "职业转型与改行恐惧现实核查 & 30天实验图 | DopaBrain",
    "heroTitle": "职业转型与改行恐惧现实核查 & 30天实验图",
    "heroLead": "在消耗中熬着不甘，想换赛道又怕功亏一篑？在本地剥离“沉没成本恐惧”与真实财务底线，设计不辞职就能试水的30天职业原型实验。",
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
    "metaDesc": "困在消耗型岗位既不敢走又怕从零开始？本地拆分沉没成本恐惧与现实约束，用零离职风险的30天微实验验证下一站方向。",
    "kicker": "职业清晰度 • 转型与改行恐惧现实核查",
    "chip1": "5大转型阻力",
    "chip2": "30天低风险实验",
    "step1Badge": "第 1 步 • 评估转型卡顿摩擦感（1 = 清晰，5 = 完全僵住）",
    "step1Title": "是什么恐惧把你卡在“想走又不敢动”的夹缝里？",
    "step1Sub": "回答仅存在当前浏览器本地，绝不会发送任何职业或个人隐私。",
    "inputLabel": "选填：不辞职就能用30天轻度试水的一个邻近岗位或技能（100%本地）：",
    "ctaBtn": "生成我的低风险30天转型地图",
    "resultBadge": "第 2 步 • 你的零辞职30天职业原型方案",
    "noteTitle": "我的30天低风险试水目标",
    "meterLabel": "职业转型准备就绪度",
    "scriptTitle": "15分钟行业前辈咖啡聊私信破冰句",
    "stepsTitle": "用微实验替代“盲目跳崖”的3个现实步骤",
    "stickyTitle": "想理清未来10年真正想靠近的人生原型吗？",
    "stickySub": "体验免费“未来自我原型”心理测试",
    "stickyBtn": "未来自我 →"
  },
  "ja": {
    "title": "キャリア転換・転職の恐怖現実チェック＆30日実験マップ | DopaBrain",
    "heroTitle": "キャリア転換・転職の恐怖現実チェック＆30日実験",
    "heroLead": "今の仕事に留まるのも飛び出すのも怖い状態から抜け出すために。5つの転換ブレーキをローカルで整理し、会社を辞めずに試せる30日キャリア実験を設計。",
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
    "metaDesc": "消耗する職場にとどまるのも、ゼロからやり直すのも怖くて動けませんか？サンクコストの恐怖と現実制約をローカルで切り分け、退職不要の30日ミニ実験を組めます。",
    "kicker": "キャリアの明晰さ • 転身・転職不安の現実点検",
    "chip1": "5つの不安要素",
    "chip2": "30日ミニ実験",
    "step1Badge": "STEP 1 • キャリア転換を止める摩擦度を評価（1 = 明確、5 = フリーズ）",
    "step1Title": "変化を望みながら最初の一歩を止めている最大の恐れは何ですか？",
    "step1Sub": "回答とメモはブラウザ内にのみ保存され、外部へ送信されることはありません。",
    "inputLabel": "任意：退職せず30日間だけ試してみたい隣接職種・スキル1つ（100% ローカル）：",
    "ctaBtn": "低リスク30日実験マップを作る",
    "resultBadge": "STEP 2 • 無理な賭けをしない30日キャリア試作プラン",
    "noteTitle": "退職なしの30日実験ターゲット",
    "meterLabel": "キャリア移行準備度",
    "scriptTitle": "経験者へ15分コーヒーチャットを頼む2行メッセージ",
    "stepsTitle": "一か八かの決断を安全な検証に変える3ステップ",
    "stickyTitle": "10年後に目指したい自分のキャリア像も整理してみませんか？",
    "stickySub": "無料の「未来の自分」アーキタイプ診断へ",
    "stickyBtn": "未来の自分 →"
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
    "title": "Auditoría de Miedo al Cambio de Carrera y Prototipo 30 Días | DopaBrain",
    "heroTitle": "Auditoría de Miedo al Cambio de Carrera e Incertidumbre",
    "heroLead": "¿Bloqueado entre aguantar donde te desgastas o saltar al vacío sin red? Separa miedos imaginarios de datos reales en local y prueba un giro en 30 días sin renunciar.",
    "metaDesc": "¿Atrapado entre un puesto que agota y el terror de empezar de cero? Separa límites reales del sesgo de costo hundido en local y diseña un experimento de 30 días sin riesgo.",
    "kicker": "CLARIDAD PROFESIONAL • CAMBIO DE CARRERA SIN SALTO AL VACÍO",
    "chip1": "5 Miedos al Giro",
    "chip2": "Prueba de 30 Días",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TU FRICCIÓN DE CAMBIO LABORAL (1 = CLARO, 5 = PARALIZADO)",
    "step1Title": "¿Qué temor te deja bloqueado entre quedarte y girar de carrera?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Un rol o habilidad cercana que podría probar 30 días sin dejar mi empleo (100 % local):",
    "ctaBtn": "Crear mi Mapa de Giro de Bajo Riesgo (30 Días)",
    "resultBadge": "PASO 2 • TU PROTOTIPO PROFESIONAL DE 30 DÍAS Y BAJO RIESGO",
    "noteTitle": "Mi Prototipo de 30 Días Sin Renunciar",
    "meterLabel": "Preparación para Transición Profesional",
    "scriptTitle": "Mensaje Corto Para Pedir un Café Informativo",
    "stepsTitle": "3 Prototipos Prácticos Que Sustituyen el Pánico del Salto al Vacío",
    "stickyTitle": "¿Quieres aclarar hacia qué versión tuya a 10 años estás construyendo?",
    "stickySub": "Haz gratis la Reflexión de Tu Yo Futuro",
    "stickyBtn": "Yo Futuro →"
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
    "title": "Auditoria de Medo na Transição de Carreira e Protótipo 30 Dias | DopaBrain",
    "heroTitle": "Auditoria de Medo na Mudança de Carreira e Incerteza",
    "heroLead": "Travado entre permanecer onde drena sua energia e o medo de largar tudo? Separe travas reais de custo afundado localmente e teste caminhos em 30 dias sem pedir demissão.",
    "metaDesc": "Preso entre um cargo que esgota e o pavor de recomeçar do zero? Separe limites reais de medo de custo afundado localmente e desenhe um teste seguro de 30 dias.",
    "kicker": "CLAREZA DE CARREIRA • TRANSIÇÃO SEM SALTO NO ESCURO",
    "chip1": "5 Medos da Virada",
    "chip2": "Teste de 30 Dias",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE O ATRITO NA TRANSIÇÃO (1 = CLARO, 5 = PARALISADO)",
    "step1Title": "Qual medo mantém você empacado entre ficar e mudar de rota?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Uma área vizinha ou habilidade que posso testar por 30 dias sem sair do emprego (100 % local):",
    "ctaBtn": "Montar Mapa Seguro de Virada em 30 Dias",
    "resultBadge": "PASSO 2 • SEU PROTÓTIPO DE CARREIRA EM 30 DIAS",
    "noteTitle": "Meu Teste de 30 Dias Sem Pedir Demissão",
    "meterLabel": "Prontidão para Transição Profissional",
    "scriptTitle": "Mensagem Leve para Pedir Bate-Papo de 15 Min",
    "stepsTitle": "3 Protótipos Reais Que Substituem o Pânico de Largada",
    "stickyTitle": "Quer enxergar melhor a direção de 10 anos que você está construindo?",
    "stickySub": "Experimente grátis o Perfil do Seu Eu Futuro",
    "stickyBtn": "Eu Futuro →"
  },
  "de": {
    "title": "Karrierewechsel- & Neustart-Angst Realitätscheck | DopaBrain",
    "heroTitle": "Karrierewechsel-Angst Realitätscheck & 30-Tage-Plan",
    "heroLead": "Unzufrieden bleiben oder alles hinschmeißen scheint beides riskant? Prüfe 5 Wechsel-Ängste lokal und entwirf einen 30-Tage-Prototyp ohne sofortige Kündigung.",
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
    "metaDesc": "Zwischen auslaugendem Job und Angst vor dem Neuanfang gefangen? Trenne Sunk-Cost-Panik von realen Grenzen lokal für ein risikoarmes 30-Tage-Experiment.",
    "kicker": "KARRIERE-KLARHEIT • WECHSEL- & NEUSTART-AUDIT",
    "chip1": "5 Wechsel-Ängste",
    "chip2": "30-Tage-Experiment",
    "step1Badge": "SCHRITT 1 • KARRIERE-BREMSEN PRÜFEN (1 = KLAR, 5 = GELÄHMT)",
    "step1Title": "Welche Angst hält dich genau zwischen Bleiben und Wechseln fest?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein angrenzendes Feld oder ein Skill zum 30-Tage-Test nebenbei (100 % lokal):",
    "ctaBtn": "Meinen risikoarmen 30-Tage-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN 30-TAGE-KARRIERE-PROTOTYP",
    "noteTitle": "Mein 30-Tage-Testfeld ohne Kündigung",
    "meterLabel": "Wechsel-Bereitschaft",
    "scriptTitle": "Kurze Nachricht für ein 15-Min-Infogespräch",
    "stepsTitle": "3 kleine Tests, die den Sprung ins kalte Wasser ersetzen",
    "stickyTitle": "Möchtest du dein längerfristiges 10-Jahres-Zukunftsbild klären?",
    "stickySub": "Kostenlose Future-Self-Archetyp-Reflexion starten",
    "stickyBtn": "Future Self →"
  },
  "fr": {
    "title": "Audit Peur de Reconversion & Plan Test 30 Jours | DopaBrain",
    "heroTitle": "Audit Peur de Reconversion & Plan Test 30 Jours",
    "heroLead": "Rester s’use, partir effraie ? Démêlez en local 5 freins psychologiques et concevez un prototype de carrière sur 30 jours sans démissionner dans le vide.",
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
    "metaDesc": "Coincé entre un poste épuisant et la peur de tout recommencer ? Séparez coûts irrécupérables et vraies contraintes en local pour tester 30 jours sans risque.",
    "kicker": "CLARTÉ CARRIÈRE • AUDIT PEUR DE PIVOT",
    "chip1": "5 peurs de pivot",
    "chip2": "Test 30 jours",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES FREINS AU CHANGEMENT (1 = CLAIR, 5 = FIGÉ)",
    "step1Title": "Quelle crainte vous bloque entre rester et bifurquer ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Un rôle voisin ou une compétence à tester 30 jours sans quitter (100 % local) :",
    "ctaBtn": "Construire mon plan test 30 jours",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE TEST SANS DÉMISSION",
    "noteTitle": "Mon prototype 30 jours sans risque",
    "meterLabel": "Préparation à la transition",
    "scriptTitle": "Message court pour demander un café-info de 15 min",
    "stepsTitle": "3 micro-expériences pour remplacer le grand saut aveugle",
    "stickyTitle": "Clarifier la direction de vie que vous visez à 10 ans ?",
    "stickySub": "Essayer l’outil gratuit Archétype du Soi Futur",
    "stickyBtn": "Soi Futur →"
  },
  "ru": {
    "title": "Аудит страха смены карьеры и 30-дневный тест | DopaBrain",
    "heroTitle": "Аудит страха смены карьеры и 30-дневный тест",
    "heroLead": "Отделите страх перемен от фактов и проверьте новое направление без риска.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "करियर पिवट डर ऑडिट और 30-दिन का प्रयोग मैप | DopaBrain",
    "heroTitle": "करियर पिवट डर ऑडिट और 30-दिन का प्रयोग मैप",
    "heroLead": "संकोच को वास्तविकता से अलग करें और 30-दिन का कम-जोखिम करियर प्रयोग बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Audit Rasa Takut Pindah Karier & Tes 30 Hari | DopaBrain",
    "heroTitle": "Audit Rasa Takut Pindah Karier & Tes 30 Hari",
    "heroLead": "Pisahkan rasa takut rugi waktu dan rancang eksperimen karier minim risiko 30 hari.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Kariyer Değişimi Korkusu ve 30 Günlük Deney Planı | DopaBrain",
    "heroTitle": "Kariyer Değişimi Korkusu ve 30 Günlük Deney Planı",
    "heroLead": "Batık maliyet korkusunu ayırın ve risksiz 30 günlük kariyer prototipi kurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "sunk_cost_trap",
    "en": "Sunk-Cost Identity — Thinking \"I spent 6 years on this degree/title so I can’t pivot\"",
    "ko": "매몰비용 함정 — \"지금까지 쌓은 경력이 아까워서 못 바꾼다\"는 압박",
    "zh": "沉没成本执念——觉得“都干了这么多年/学了这专业，不能轻易换”",
    "ja": "サンクコスト思考——「長年築いた経歴がもったいなくて変えられない」",
    "de": "Sunk-Cost-Falle („Nach all den Jahren Studium/Beruf darf ich nicht wechseln“)",
    "fr": "Piège des coûts irrécupérables (« j’ai déjà investi tant d’années ici »)",
    "es": "Identidad por costo hundido — Pensar «invertí 6 años en esto, ya no puedo cambiar»",
    "pt": "Identidade por custo afundado — Achar «gastei 6 anos nisso, não posso mudar agora»"
  },
  {
    "id": "all_or_nothing_leap",
    "en": "Cliff-Jump Illusion — Believing a pivot requires quitting blindly overnight",
    "ko": "벼랑 끝 착각 — 전환은 반드시 모든 걸 접고 뛰어내려야 한다고 생각함",
    "zh": "全有或全无幻觉——以为改行就必须一夜裸辞、切断全部退路",
    "ja": "全か無かの錯覚——転身は退職して背水の陣を敷くしかないと思い込む",
    "de": "Alles-oder-nichts-Illusion: Wechsel ginge nur per blindem Sofort-Ausstieg",
    "fr": "Illusion du tout ou rien : croire qu’il faut démissionner du jour au lendemain",
    "es": "Ilusión del salto al vacío — Creer que pivotar exige renunciar de golpe sin red",
    "pt": "Ilusão do penhasco — Acreditar que transição exige pedir demissão no escuro de um dia pro outro"
  },
  {
    "id": "status_loss_dread",
    "en": "Title & Status Fear — Worrying what peers or family will think of a lateral move",
    "ko": "시선·직함 불안 — 수평 이동이나 새 출발에 대한 주변의 평가가 두려움",
    "zh": "头衔与面子焦虑——担心平级转换或从头学起会被同行或家人看轻",
    "ja": "肩書き・体裁への不安——横滑りや再スタートを周囲がどう見るか怖い",
    "de": "Status- & Titel-Angst: Was denken Kollegen oder Familie bei einem Seitenschritt?",
    "fr": "Peur de perte de statut ou du regard des pairs lors d’un pas de côté",
    "es": "Miedo a perder estatus — Temer qué opinarán colegas o familia de un movimiento lateral",
    "pt": "Medo por título e status — Preocupar-se com o que colegas ou família dirão de uma mudança lateral"
  },
  {
    "id": "financial_fog",
    "en": "Unmapped Runway — Feeling financial panic without knowing my exact 6-month buffer",
    "ko": "재무 안개 — 정확한 생활비·비상금 숫자를 보지 않아 막연한 공포만 커짐",
    "zh": "财务迷雾——没算过最低生活维持月数，只剩下模糊的金钱恐慌",
    "ja": "資金の見通し不明——生活防衛資金が何ヶ月分あるか計算せず漠然と怯える",
    "de": "Finanzieller Nebel: ohne klares Puffer-Wissen wächst reine Gelspanik",
    "fr": "Flou financier : panique diffuse faute d’avoir chiffré sa réserve exacte",
    "es": "Colchón sin calcular — Sentir pánico financiero sin saber tus meses exactos de margen",
    "pt": "Reserva não mapeada — Sentir pânico financeiro sem calcular sua margem exata de 6 meses"
  },
  {
    "id": "zero_real_data",
    "en": "Pure Imagination Loop — Researching job titles alone without talking to 2 real practitioners",
    "ko": "머릿속 시뮬레이션 — 현직자 대화 없이 혼자 인터넷 후기만 보며 고민함",
    "zh": "纸上谈兵内耗——只敢在网上刷吐槽帖，从未和2位真实从业者聊过",
    "ja": "頭の中だけの堂々巡り——ネットの評判だけ見て現役2人にすら話を聞いていない",
    "de": "Kopfkino statt Realität: Jobtitel googeln statt mit 2 Praktikern sprechen",
    "fr": "Boucle mentale sans données réelles : lire des forums sans parler à 2 pros",
    "es": "Solo imaginación — Leer vacantes sin hablar con 2 profesionales que ya estén dentro",
    "pt": "Só imaginação — Pesquisar cargos sozinho sem conversar com 2 profissionais da área"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Pivot Paralysis — Replace \"Quit Everything\" With Two 15-Min Coffee Chats",
      "D": "Stanford Life Design research (Burnett & Evans) shows career clarity comes from tiny real-world prototypes, not endless armchair agonizing. Two 15-minute conversations give 10x more insight than 50 hours of anxious searching.",
      "S": "\"Hi [Name], I admire your path into [role]. I’m exploring how my background in [skill] translates—would you have 15 minutes next week for 2 quick questions?\"",
      "L": [
        "Calculate your exact monthly bare-bones runway once so vague money dread turns into a clear number.",
        "List 3 transferable skills you already own—pivots reuse 70% of prior craft, not 0%.",
        "Run one tiny 30-day evening/weekend sample project or 2 informational chats before making any big move."
      ]
    },
    "ko": {
      "T": "전환 마비 높음 — 거창한 퇴사 고민을 멈추고 15분 커피챗 2건으로 현실 데이터를 얻으세요",
      "D": "스탠퍼드 라이프 디자인 연구에 따르면 커리어 확신은 머릿속 고민이 아니라 작은 현실 실험에서 나옵니다. 15분 현직자 대화 2건이 혼자 50시간 고민하는 것보다 10배 정확합니다.",
      "S": "\"안녕하세요 [이름]님, [직무]로 확장하신 여정이 인상 깊어 연락드립니다. 제 [강점] 경험을 연결해 보고 싶은데 다음 주 15분만 여쭤봐도 될까요?\"",
      "L": [
        "최소 월 생활비와 비상금 개월 수를 한 번만 정확히 적어 막연한 공포를 숫자로 바꾸세요.",
        "이미 보유한 전이 가능 역량 3가지를 적으세요. 전환은 0에서 시작이 아니라 70% 재활용입니다.",
        "큰 결정 전에 30일간 미니 포트폴리오 1개 또는 현직자 2명 대화를 먼저 실행하세요."
      ]
    },
    "zh": {
      "T": "高度转型僵直——先做2次15分钟咖啡聊代替“辞职豪赌”",
      "D": "斯坦福人生设计学(Burnett & Evans)指出：职业清晰感来自低成本真实原型验证，而不是在脑海里干熬50小时。两次15分钟对话顶过一百篇焦虑网帖。",
      "S": "“您好[姓名]，很欣赏您在[目标岗位]的路径。我正在思考如何把我现有的[技能]迁移过去，下周方便请教您15分钟、问2个简短问题吗？”",
      "L": [
        "用纸算出你真正的极简月支出与现金可支撑月数，把模糊恐慌变成具体数字",
        "列出你已掌握的3项可迁移底层技能——转行重用的是70%旧功底而非从0开始",
        "做大事决定前先用下班时间做一个30天迷你样品项目或约2位从业者聊聊"
      ]
    },
    "ja": {
      "T": "転換フリーズ状態——「退職」ではなく15分の情報交換2件から始める",
      "D": "スタンフォード式ライフデザイン研究(Burnett & Evans)は、納得のいくキャリアは机上の悩みではなく小さな実地プロトタイプから生まれると示します。",
      "S": "「[お名前]様の[職種]でのご経験に大変関心があります。私の[スキル]をどう活かせるか、来週15分ほど2点だけ伺えないでしょうか。」",
      "L": [
        "最低限の月間生活費と現在の安全余力月数を一度数字で紙に書き出す",
        "今の仕事から持ち越せる転用可能スキルを3つ挙げる（70%は資産として残る）",
        "大きな決断の前に週末30日のミニ試作か実務者2名との15分対話を行う"
      ]
    },
    "de": {
      "T": "Starke Wechsel-Lähmung — Zwei 15-Min-Gespräche statt Sprung ins Leere",
      "D": "Stanford Life Design (Burnett & Evans) zeigt: Klarheit entsteht durch kleine Real-Tests, nicht durch nächtliches Grübeln.",
      "S": "„Hallo [Name], dein Weg in [Rolle] inspiriert mich. Hättest du nächste Woche 15 Minuten für 2 kurze Fragen zur Übertragbarkeit meiner Skills?“",
      "L": [
        "Einmal deinen echten monatlichen Minimal-Puffer ausrechnen, um Nebel zu lichten",
        "3 übertragbare Kernkompetenzen notieren — du startest bei ~70 %, nicht bei 0",
        "Vor großen Entscheidungen erst ein 30-Tage-Mini-Projekt oder 2 Info-Calls testen"
      ]
    },
    "fr": {
      "T": "Paralysie de reconversion — Remplacez la démission par deux cafés-infos",
      "D": "Selon Stanford Life Design (Burnett & Evans), la clarté vient de petits prototypes réels plutôt que de 50h de cogitation solitaire.",
      "S": "« Bonjour [Prénom], votre parcours vers [rôle] m’intéresse beaucoup. Auriez-vous 15 min la semaine prochaine pour 2 questions sur le transfert de mes acquis ? »",
      "L": [
        "Calculer une fois votre seuil de dépenses minimal et vos mois d’avance réels",
        "Lister 3 compétences transférables déjà acquises (on repart souvent à 70 %, pas à zéro)",
        "Tester un micro-projet le soir ou 2 échanges de 15 min avant toute décision majeure"
      ]
    },
    "es": {
      "T": "Parálisis alta — Cambia «renunciar ya» por dos cafés virtuales de 15 minutos",
      "D": "El diseño de vida de Stanford (Burnett y Evans) demuestra que la claridad profesional nace de prototipos reales breves, no de pensar en abstracto. Dos charlas de 15 min enseñan 10x más que 50 horas buscando ofertas.",
      "S": "«Hola [Nombre], admiro tu paso hacia [rol]. Estoy explorando cómo trasladar mi base en [habilidad] — ¿tendrías 15 minutos la próxima semana para 2 dudas rápidas?»",
      "L": [
        "Calcula una vez tu presupuesto mínimo mensual y colchón real para transformar el miedo difuso en cifra clara.",
        "Lista 3 habilidades transferibles que ya dominas — un giro reutiliza el 70 % de tu oficio previo, no el 0 %.",
        "Haz un mini-proyecto de prueba de 30 días por tardes/fines de semana o 2 charlas informativas antes de mover nada grande."
      ]
    },
    "pt": {
      "T": "Paralisia alta — Troque «largar tudo» por dois bate-papos rápidos de 15 min",
      "D": "Pesquisa de Life Design em Stanford (Burnett & Evans) prova que clareza vem de pequenos protótipos práticos no mundo real, não de ruminação infinita. Duas conversas de 15 min revelam 10x mais que 50 horas olhando vagas.",
      "S": "«Oi [Nome], admiro sua trajetória até [área]. Estou avaliando como minha base em [habilidade] se conecta com isso — você teria 15 minutos na próxima semana para 2 perguntas rápidas?»",
      "L": [
        "Calcule uma vez seu custo mensal básico e reserva real para transformar pavor vago em número concreto.",
        "Liste 3 competências transferíveis que já tem — transições reaproveitam ~70 % da bagagem anterior.",
        "Faça um miniprojeto de 30 dias à noite/fim de semana ou 2 conversas exploratórias antes de qualquer passo brusco."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Exploring Actively — Build One Proof-of-Work Artifact in 30 Days",
      "D": "You have good awareness of your options; turning curiosity into one small visible artifact builds confidence fast.",
      "S": "\"Test small, gather real feedback, keep my financial floor calm.\"",
      "L": [
        "Build 1 small public or private case study demonstrating your target skill.",
        "Refresh your resume around outcomes rather than old job titles.",
        "Review energy levels weekly to confirm the new direction truly excites you."
      ]
    },
    "ko": {
      "T": "탐색 궤도 진입 — 30일 안에 보여줄 수 있는 작은 실물 사례 1개를 만드세요",
      "D": "방향성이 꽤 잡혔습니다. 관심 분야의 작은 실물 결과물 1개가 이력서 10줄보다 강력한 자신감이 됩니다.",
      "S": "\"작게 실험하고, 현실 피드백을 얻으며, 재무 바닥을 단단히 지킨다.\"",
      "L": [
        "목표 직무의 문제를 해결해 본 미니 케이스 스터디 1개를 만들어 보세요.",
        "옛 직함 대신 해결한 문제와 성과 중심으로 프로필을 재정렬하세요.",
        "매주 에너지 기록을 보며 새 방향이 진짜 나를 살리는지 확인하세요."
      ]
    },
    "zh": {
      "T": "积极探索中——用30天打造1个可见的“能力证明作品”",
      "D": "你对备选方向已有所了解；把好奇心落成一个小巧的案例或产出，会迅速拉高底气。",
      "S": "“小步验证、收集真实反馈、守住财务与心理底线。”",
      "L": [
        "围绕目标方向做出1个公开或私密的迷你案例研究/作品切片",
        "用“成果与问题解决”而非旧头衔改写一版实验简历",
        "每周复盘做这件事时的精力曲线，确认自己是否真的享受其中"
      ]
    },
    "ja": {
      "T": "探索フェーズ——30日で「実力の証拠」を1つ形にする段階",
      "D": "選択肢は見えています。興味を1つの小さな成果物に変えることで一気に現実感が増します。",
      "S": "「小さく試し、生の反応を集め、生活基盤は穏やかに守り続ける。」",
      "L": [
        "志望領域に関連する小さなサンプル案件・事例メモを1つ作る",
        "過去の肩書きではなく「解決した課題」軸で職務要約を書き換えてみる",
        "週ごとに実験へのエネルギー高揚感を記録して適性を確かめる"
      ]
    },
    "de": {
      "T": "Aktiv am Erkunden — In 30 Tagen 1 kleines Arbeitsbeispiel bauen",
      "D": "Deine Richtung nimmt Form an. Ein greifbares Mini-Projekt verwandelt Theorie schnell in Selbstvertrauen.",
      "S": "„Klein testen, echtes Feedback holen, finanziellen Boden ruhig halten.“",
      "L": [
        "Eine kleine Fallstudie oder ein Arbeitsbeispiel für die Zielrolle erstellen",
        "Lebenslauf-Bullets auf Ergebnisse statt alte Jobtitel umschreiben",
        "Wöchentlich prüfen, ob die neue Arbeit dir spürbar Energie gibt"
      ]
    },
    "fr": {
      "T": "Exploration active — Créez 1 preuve concrète de savoir-faire en 30 jours",
      "D": "Vous voyez déjà des pistes ; transformer votre curiosité en un livrable visible solidifie vite la confiance.",
      "S": "« Tester petit, recueillir du réel, préserver ma stabilité financière. »",
      "L": [
        "Produire une courte étude de cas ou démo liée à la nouvelle voie",
        "Reformuler votre profil autour des résultats concrets plutôt que des anciens titres",
        "Évaluer chaque semaine si cette piste vous redonne réellement de l’énergie"
      ]
    },
    "es": {
      "T": "Exploración activa — Crea una muestra tangible de trabajo en 30 días",
      "D": "Conoces bien tus opciones; convertir curiosidad en un ejemplo visible dispara la confianza.",
      "S": "«Probar en pequeño, recoger feedback real y mantener estable mi base financiera.»",
      "L": [
        "Construye 1 caso práctico corto (público o privado) mostrando la habilidad deseada.",
        "Actualiza tu perfil destacando logros medibles antes que títulos antiguos.",
        "Observa cada semana si explorar ese tema te da energía o solo suena bonito."
      ]
    },
    "pt": {
      "T": "Exploração ativa — Crie uma prova prática de portfólio em 30 dias",
      "D": "Você conhece bem suas opções; transformar curiosidade em um pequeno projeto concreto eleva rápido a confiança.",
      "S": "«Testar pequeno, colher retorno real e manter minha base financeira tranquila.»",
      "L": [
        "Produza 1 estudo de caso simples demonstrando a nova habilidade.",
        "Reescreva o currículo focado em entregas e resultados em vez de cargos antigos.",
        "Observe semanalmente se a nova rota realmente energiza você na prática."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Grounded Transition Clarity — Ready for Intentional Next Steps",
      "D": "Your finances, curiosity, and real-world data are well balanced. Execute your transition steps steadily.",
      "S": "\"Every career chapter builds compound skills—I’m pivoting from strength.\"",
      "L": [
        "Keep nurturing warm peer relationships across industries.",
        "Pace interviews to protect energy and discernment.",
        "Negotiate role scope as thoughtfully as salary."
      ]
    },
    "ko": {
      "T": "명료한 커리어 준비 완료 — 차분하고 주도적인 실행 단계입니다",
      "D": "현실 데이터·재무 안전망·방향성이 잘 맞물려 있습니다. 계획대로 차분히 실행해 나가세요.",
      "S": "\"지금까지의 경력은 버려지는 게 아니라 새 챕터의 복리 자산이 된다.\"",
      "L": [
        "인접 업계 동료들과의 따뜻한 네트워크를 계속 가꾸세요.",
        "체력과 분별력을 지키며 면접·탐색 속도를 조절하세요.",
        "연봉만큼이나 역할 범위와 성장 환경을 꼼꼼히 조율하세요."
      ]
    },
    "zh": {
      "T": "扎实的转型清醒度——稳步推进下一站布局",
      "D": "你的财务安全垫、兴趣信号与现实调研相当均衡，可以按清晰节奏迈出下一步。",
      "S": "“过去的每一段职场积累都是复利——我是站在优势上完成跃迁。”",
      "L": [
        "继续维护跨领域的真诚同行人脉网络",
        "控制面试节奏保护判断力与睡眠质量",
        "谈新机会时把工作边界与职责范围看得和薪资同样重要"
      ]
    },
    "ja": {
      "T": "安定した移行準備——自信を持って次のステップへ",
      "D": "資金面・実データ・意欲のバランスが良好です。落ち着いたペースで移行を進められます。",
      "S": "「すべての経験は複利スキルになる。私は強みを土台に次へ進む。」",
      "L": [
        "異業種・隣接領域の温かい人脈を保ち続ける",
        "面接ペースを詰めすぎず見極めと体力を守る",
        "条件交渉では給与だけでなく業務範囲・裁量も丁寧に確認する"
      ]
    },
    "de": {
      "T": "Geerdete Klarheit — Bereit für gezielte nächste Schritte",
      "D": "Finanzen, Neugier und echte Marktdaten sind gut ausbalanciert — setze deinen Plan ruhig um.",
      "S": "„Jede berufliche Etappe zahlt auf meine Stärken ein — ich wechsle aus Position der Stärke.“",
      "L": [
        "Warme Branchen-Kontakte weiter entspannt pflegen",
        "Gespräche so takten, dass Urteilskraft und Energie stabil bleiben",
        "Bei Angeboten Aufgabenbereich und Grenzen genauso genau verhandeln wie Gehalt"
      ]
    },
    "fr": {
      "T": "Belle clarté de transition — Prêt pour l’étape suivante",
      "D": "Vos finances, votre envie et vos données terrain sont alignées ; avancez à un rythme posé.",
      "S": "« Chaque chapitre enrichit mes atouts : j’évolue depuis une position solide. »",
      "L": [
        "Entretenir vos relations bienveillantes au-delà de votre secteur actuel",
        "Espacer les entretiens pour préserver recul et énergie",
        "Négocier le périmètre réel du poste avec autant de soin que la rémunération"
      ]
    },
    "es": {
      "T": "Claridad firme de transición — Listo para pasos intencionales",
      "D": "Tus finanzas, curiosidad y datos reales están bien equilibrados. Avanza con paso firme.",
      "S": "«Cada etapa profesional suma habilidades compuestas — doy el giro desde fortaleza.»",
      "L": [
        "Sigue cultivando contactos cordiales en distintas industrias.",
        "Espacia entrevistas para proteger energía y criterio.",
        "Negocia alcance y equipo con tanto cuidado como el salario."
      ]
    },
    "pt": {
      "T": "Clareza sólida de transição — Pronto para passos consistentes",
      "D": "Finanças, curiosidade e dados do mercado estão equilibrados. Avance com serenidade.",
      "S": "«Cada etapa soma repertório composto — estou mudando a partir de força real.»",
      "L": [
        "Continue cultivando boas pontes entre setores diferentes.",
        "Espaceie entrevistas para proteger clareza e energia.",
        "Negocie escopo e autonomia com tanto cuidado quanto remuneração."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_career_pivot_audit_v1";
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
      window.gtag('event', "career_pivot_audit_complete", {
        tool_slug: "career-pivot-fear-audit",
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
      var shareUrl = "https://dopabrain.com/portal/tools/career-pivot-fear-audit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "career-pivot-fear-audit",
        filename: "dopabrain-career-pivot-fear-audit-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#6366f1",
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
