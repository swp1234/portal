/* Layoff & Job-Security Anxiety Safety-Net Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Layoff & Job-Security Anxiety Safety-Net Planner | DopaBrain",
    "metaDesc": "Rumor mills and tech/corporate headlines keeping your stomach in knots? Turn helpless layoff dread into a concrete 7-day career safety net (metrics backup, runway math, warm contacts) locally.",
    "kicker": "CAREER RESILIENCE • LAYOFF & JOB-SECURITY ANXIETY PLAN",
    "heroTitle": "Layoff & Job-Security Anxiety Safety-Net Planner",
    "heroLead": "Rumor mills and tech/corporate headlines keeping your stomach in knots? Turn helpless layoff dread into a concrete 7-day career safety net (metrics backup, runway math, warm contacts) locally.",
    "chip1": "5 Dread Loops",
    "chip2": "7-Day Safety Net",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR JOB-SECURITY STRESS SIGNALS (1 = GROUNDED, 5 = SPIRALING)",
    "step1Title": "What amplifies your job-uncertainty stress right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One concrete backup action I can finish in 30 minutes this week (100% local):",
    "ctaBtn": "Build My 7-Day Career Safety-Net Plan",
    "resultBadge": "STEP 2 • YOUR CALM 7-DAY CAREER SAFETY-NET PROTOCOL",
    "noteTitle": "My 30-Min Action Anchor",
    "meterLabel": "Career Readiness Calm",
    "scriptTitle": "Low-Key Warm Network Check-In Line",
    "stepsTitle": "3 Control-Restoring Moves That Shrink Layoff Dread",
    "stickyTitle": "Is constant job vigilance pushing you toward chronic burnout?",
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
    "title": "구조조정·고용 불안 현실 안전망 & 7일 행동 플래너 | DopaBrain",
    "metaDesc": "사내 소문과 구조조정 뉴스 때문에 매일 밤 불안하신가요? 막연한 고용 공포를 7일 커리어 안전망(성과 아카이브·생활비 계산·따뜻한 연락 3명)으로 전환하세요.",
    "kicker": "커리어 회복탄력성 · 구조조정·고용 불안 현실 안전망 플래너",
    "heroTitle": "구조조정·고용 불안 현실 안전망 & 7일 행동 플래너",
    "heroLead": "사내 소문과 구조조정 뉴스 때문에 매일 밤 불안하신가요? 막연한 고용 공포를 7일 커리어 안전망(성과 아카이브·생활비 계산·따뜻한 연락 3명)으로 전환하세요.",
    "chip1": "5가지 고용 불안",
    "chip2": "7일 안전망 플랜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 고용 불안·구조조정 스트레스 신호 점검 (1 = 차분, 5 = 극도 불안)",
    "step1Title": "현재 고용 불확실성 스트레스를 가장 크게 키우는 요인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 30분 안에 끝낼 수 있는 커리어 안전망 행동 1가지 (100% 로컬):",
    "ctaBtn": "내 7일 커리어 안전망 플랜 보기",
    "resultBadge": "2단계 • 차분한 7일 커리어 안전망 프로토콜",
    "noteTitle": "이번 주 30분 안전망 첫 행동",
    "meterLabel": "커리어 안전망 준비도",
    "scriptTitle": "부담 없이 안부를 나누는 따뜻한 네트워크 1줄",
    "stepsTitle": "막연한 고용 불안을 통제감으로 바꾸는 3단계",
    "stickyTitle": "지속적인 고용 경계심이 만성 번아웃으로 번지고 있는지 점검해 볼까요?",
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
    "title": "裁员潮与职场安全感焦虑7天自救安全网 | DopaBrain",
    "heroTitle": "裁员潮与职场安全感焦虑7天自救安全网",
    "heroLead": "公司小道消息与行业寒冬让你坐立难安？用理性拆解5大恐慌循环，7天内在本地建起属于自己的“个人Plan B”安全垫。",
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
    "metaDesc": "传言满天飞、新闻天天报裁员让你整夜揪心？在本地把无助恐慌拆成7天个人安全网：成果归档、现金跑道账与2个老同事问候。",
    "kicker": "职业韧性 • 裁员与岗位不确定性7天自救",
    "chip1": "5大焦虑回路",
    "chip2": "7天个人安全网",
    "step1Badge": "第 1 步 • 评估近期职业不确定性紧绷度（1 = 踏实，5 = 持续紧绷）",
    "step1Title": "是什么让“可能裁员”的担忧在脑子里越滚越大？",
    "step1Sub": "仅存在当前浏览器本地，任何公司、薪资或备忘都绝不外传。",
    "inputLabel": "选填：这周内花30分钟就能完成的一件备份小事（100%本地）：",
    "ctaBtn": "生成我的7天职业安全网方案",
    "resultBadge": "第 2 步 • 你的冷静7天职场Plan B协议",
    "noteTitle": "本周30分钟首要行动",
    "meterLabel": "职业抗风险从容度",
    "scriptTitle": "不显窘迫的老同事/同行轻问候模板",
    "stepsTitle": "瞬间把“被动等待裁决”拉回自主掌控的3步行动",
    "stickyTitle": "持续绷紧神经是否在悄悄把你推向彻底职业倦怠？",
    "stickySub": "做一次免费2分钟职业倦怠速测",
    "stickyBtn": "倦怠自测 →"
  },
  "ja": {
    "title": "リストラ・雇用不安を鎮める7日間キャリア安全網プラン | DopaBrain",
    "heroTitle": "リストラ・雇用不安7日間セーフティネット設計",
    "heroLead": "先の読めない雇用ニュースに心が削られていませんか？5つの不安増幅ループをローカルで整理し、持っているだけで落ち着く個人Plan Bを7日で整えます。",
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
    "metaDesc": "社内の噂や人員削減ニュースで夜も落ち着きませんか？無力な不安を7日間の具体行動（実績の控え・防衛資金試算・温かい2件の近況連絡）へ変えます。",
    "kicker": "キャリア防衛力 • 雇用不安7日間セーフティネット",
    "chip1": "5つの不安要因",
    "chip2": "7日安全網プラン",
    "step1Badge": "STEP 1 • 雇用不安の警戒レベルを評価（1 = 安定、5 = 過敏）",
    "step1Title": "雇用の不透明感へのストレスを強めている習慣は何ですか？",
    "step1Sub": "入力と個人メモはブラウザ内にのみ保存され、外部に送られることはありません。",
    "inputLabel": "任意：今週30分以内で終わらせられる現実的な備え1つ（100% ローカル）：",
    "ctaBtn": "7日間セーフティネットを作成する",
    "resultBadge": "STEP 2 • 冷静さを取り戻す7日キャリア防衛プロトコル",
    "noteTitle": "今週30分で片づける備え",
    "meterLabel": "キャリア備え・安心度",
    "scriptTitle": "構えずに送れる元同僚への近況連絡1行",
    "stepsTitle": "受け身の恐怖から主導権を取り戻す3つの具体策",
    "stickyTitle": "張り詰めた警戒心がバーンアウト（燃え尽き）に繋がっていませんか？",
    "stickySub": "無料の2分バーンアウトチェックを試す",
    "stickyBtn": "燃え尽き診断 →"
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
    "title": "Plan de Seguridad Ante Ansiedad por Despidos | DopaBrain",
    "heroTitle": "Planificador de Calma y Red de Seguridad Ante Miedo a Despidos",
    "heroLead": "¿Noticias de reestructuras y rumores te quitan el sueño? Convierte la angustia impotente en una red concreta de 7 días en tu navegador sin alarmar a nadie.",
    "metaDesc": "¿Los rumores y titulares de recortes te mantienen en vilo? Convierte el miedo en una red práctica de 7 días (logros guardados, colchón claro y contactos) en local.",
    "kicker": "RESILIENCIA LABORAL • RED DE SEGURIDAD 7 DÍAS",
    "chip1": "5 Bucles de Miedo",
    "chip2": "Red Segura 7 Días",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TU ESTRÉS POR INESTABILIDAD LABORAL (1 = FIRME, 5 = ESPIRAL)",
    "step1Title": "¿Qué amplifica ahora mismo tu ansiedad sobre la seguridad del empleo?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Una acción concreta de respaldo que puedo terminar en 30 min esta semana (100 % local):",
    "ctaBtn": "Crear mi Plan de Red de Seguridad (7 Días)",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE RESILIENCIA LABORAL EN 7 DÍAS",
    "noteTitle": "Mi Acción Concreta de 30 Minutos",
    "meterLabel": "Calma de Preparación Laboral",
    "scriptTitle": "Mensaje Cordial Para Reactivar Contactos Sin Urgencia",
    "stepsTitle": "3 Pasos Que Devuelven el Control y Reducen el Miedo al Despido",
    "stickyTitle": "¿La vigilancia constante te está acercando al agotamiento crónico?",
    "stickySub": "Haz gratis el Test de Burnout en 2 Minutos",
    "stickyBtn": "Test Burnout →"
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
    "title": "Plano de Segurança Contra Ansiedade por Demissão | DopaBrain",
    "heroTitle": "Planejador de Calma e Rede de Segurança Contra Medo de Demissão",
    "heroLead": "Notícias de cortes e boatos internos deixando o estômago embrulhado? Converta insegurança passiva em plano concreto de 7 dias 100 % privado no navegador.",
    "metaDesc": "Rumores e manchetes de cortes estão tirando sua paz? Transforme o medo em uma rede de segurança prática de 7 dias (conquistas salvas, caixa claro e contatos) localmente.",
    "kicker": "RESILIÊNCIA PROFISSIONAL • REDE DE SEGURANÇA 7 DIAS",
    "chip1": "5 Loops de Medo",
    "chip2": "Rede Segura 7 Dias",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SEU ESTRESSE DE INSEGURANÇA (1 = ESTÁVEL, 5 = EM ESPIRAL)",
    "step1Title": "O que está amplificando sua insegurança no trabalho agora?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Uma ação prática de proteção que posso concluir em 30 min na semana (100 % local):",
    "ctaBtn": "Montar Rede de Segurança de 7 Dias",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE ESTABILIDADE EM 7 DIAS",
    "noteTitle": "Minha Ação Prática de 30 Minutos",
    "meterLabel": "Índice de Preparo e Calma",
    "scriptTitle": "Mensagem Leve Para Reaquecer Contatos Sem Pedir Nada",
    "stepsTitle": "3 Ações Práticas Que Devolvem Controle e Baixam o Pavor",
    "stickyTitle": "A hipervigilância constante está levando você ao burnout?",
    "stickySub": "Faça grátis o Teste de Burnout em 2 Minutos",
    "stickyBtn": "Teste Burnout →"
  },
  "de": {
    "title": "Jobunsicherheit & Kündigungsangst 7-Tage-Sicherheitsnetz | DopaBrain",
    "heroTitle": "Jobunsicherheit & Entlassungsangst 7-Tage-Plan",
    "heroLead": "Wenn Flurfunk und News den Schlaf rauben: Analysiere 5 Angst-Schleifen lokal und baue in 7 Tagen dein ruhiges persönliches Sicherheitsnetz (Erfolge, Finanzpuffer, Kontakte).",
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
    "metaDesc": "Gerüchteküche und Entlassungs-Schlagzeilen schlagen dir auf den Magen? Verwandle ohnmächtige Angst lokal in einen konkreten 7-Tage-Plan-B.",
    "kicker": "KARRIERE-RESILIENZ • 7-TAGE-SICHERHEITSNETZ",
    "chip1": "5 Angst-Treiber",
    "chip2": "7-Tage-Plan-B",
    "step1Badge": "SCHRITT 1 • JOB-STRESS-SIGNALE PRÜFEN (1 = RUHIG, 5 = ALARM)",
    "step1Title": "Was schürt deine Sorge um die Jobsicherheit gerade am stärksten?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein konkreter Backup-Schritt in 30 Min. diese Woche (100 % lokal):",
    "ctaBtn": "Mein 7-Tage-Sicherheitsnetz bauen",
    "resultBadge": "SCHRITT 2 • DEIN RUHIGES 7-TAGE-BACK-UP-PROTOKOLL",
    "noteTitle": "Mein 30-Min-Sicherheitsanker",
    "meterLabel": "Karriere-Gelassenheit",
    "scriptTitle": "Ungezwungene Kontakt-Nachricht an frühere Kollegen",
    "stepsTitle": "3 Schritte, die dir sofort Handlungsfähigkeit zurückgeben",
    "stickyTitle": "Treibt dich die Daueranspannung Richtung chronischem Burnout?",
    "stickySub": "Kostenlosen 2-Min-Burnout-Check machen",
    "stickyBtn": "Burnout-Test →"
  },
  "fr": {
    "title": "Anxiété Licenciement : Plan Filet de Sécurité 7 Jours | DopaBrain",
    "heroTitle": "Anxiété Emploi & Filet de Sécurité 7 Jours",
    "heroLead": "Les bruits de couloir et titres anxiogènes vous pèsent ? Auditez 5 boucles de stress en local et montez un Plan B serein en 7 jours (preuves d’impact, trésorerie, réseau).",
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
    "metaDesc": "Rumeurs internes et plans sociaux vous nouent l’estomac ? Transformez l’angoisse impuissante en filet de sécurité concret sur 7 jours en local.",
    "kicker": "RÉSILIENCE PRO • FILET DE SÉCURITÉ 7 JOURS",
    "chip1": "5 boucles de peur",
    "chip2": "Filet 7 jours",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA TENSION PRO (1 = SEREIN, 5 = EN ALERTE)",
    "step1Title": "Qu’est-ce qui amplifie votre inquiétude face à l’avenir du poste ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Une action filet de sécurité faisable en 30 min cette semaine (100 % local) :",
    "ctaBtn": "Créer mon filet de sécurité 7 jours",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE PLAN B EN 7 JOURS",
    "noteTitle": "Mon action de 30 min cette semaine",
    "meterLabel": "Sérénité professionnelle",
    "scriptTitle": "Message simple pour reprendre des nouvelles d’un ancien pair",
    "stepsTitle": "3 gestes concrets pour reprendre la main sur l’incertitude",
    "stickyTitle": "Cette vigilance permanente frôle-t-elle le burn-out ?",
    "stickySub": "Faire le test gratuit Burn-out en 2 min",
    "stickyBtn": "Test Burn-out →"
  },
  "ru": {
    "title": "План спокойствия и подушки безопасности при тревоге увольнения | DopaBrain",
    "heroTitle": "План спокойствия и подушки безопасности при тревоге увольнения",
    "heroLead": "Превратите страх сокращения в спокойный 7-дневный план карьерной опоры.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "लेऑफ और जॉब-सिक्योरिटी चिंता 7-दिवसीय सुरक्षा योजना | DopaBrain",
    "heroTitle": "लेऑफ और जॉब-सिक्योरिटी चिंता 7-दिवसीय सुरक्षा योजना",
    "heroLead": "नौकरी की अनिश्चितता को 7-दिन के ठोस करियर बैकअप प्लान में बदलें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Jaring Pengaman Cemas PHK (7 Hari) | DopaBrain",
    "heroTitle": "Perencana Jaring Pengaman Cemas PHK (7 Hari)",
    "heroLead": "Ubah kecemasan pekerjaan menjadi rencana cadangan karier 7 hari yang tenang.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "İş Güvencesi Kaygısı ve 7 Günlük Güvenlik Ağı Planı | DopaBrain",
    "heroTitle": "İş Güvencesi Kaygısı ve 7 Günlük Güvenlik Ağı Planı",
    "heroLead": "İşten çıkarma endişesini somut 7 günlük kariyer hazırlığına dönüştürün.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "rumor_doomscroll",
    "en": "Layoff Forum Doomscrolling — Refreshing anonymous boards and news late at night",
    "ko": "익명 게시판·뉴스 과다 확인 — 밤늦게까지 구조조정 소문을 찾아보며 공포를 키움",
    "zh": "深夜猛刷匿名职场论坛和裁员八卦，越刷胃越紧",
    "ja": "深夜まで匿名掲示板やリストラ速報を見続けて不安を増やす",
    "de": "Spätabends anonyme Gerüchte-Foren & Entlassungsnews doomscrollen",
    "fr": "Scroller tard le soir sur les forums anonymes et rumeurs de coupes",
    "es": "Leer foros de rumores de noche — Refrescar noticias y tablones anónimos antes de dormir",
    "pt": "Fóruns de boatos à noite — Atualizar notícias de cortes e fóruns anônimos de madrugada"
  },
  {
    "id": "unbacked_wins",
    "en": "Unrecorded Impact — Having zero personal copy of my measurable achievements & portfolio",
    "ko": "성과 기록 부재 — 개인 노트에 정리해 둔 내 핵심 성과·수치가 전혀 없음",
    "zh": "个人电脑里没有任何自己近年关键成果与数据的备份笔记",
    "ja": "自身の成果や数値実績を手元メモに全く控え残していない",
    "de": "Kein privates Logbuch meiner eigenen messbaren Arbeitserfolge",
    "fr": "Aucune trace personnelle de mes réalisations et chiffres clés",
    "es": "Logros sin respaldo propio — No tener copia personal de tus hitos ni resultados medibles",
    "pt": "Conquistas não registradas — Não ter arquivo pessoal com suas entregas e métricas"
  },
  {
    "id": "unknown_runway",
    "en": "Vague Cash Runway — Guessing finances instead of knowing exact bare-bones months",
    "ko": "비상금 숫자 미파악 — 실제 몇 달 버틸 수 있는지 계산 없이 막연히 두려워함",
    "zh": "从没认真算过存款真正够撑几个月的极简生活跑道",
    "ja": "生活防衛資金で何ヶ月暮らせるか計算せず感覚だけで怖がる",
    "de": "Unklare Finanz-Reichweite: Lebenshaltungskosten pro Monat nicht berechnet",
    "fr": "Trésorerie floue faute d’avoir calculé mes vrais mois de réserve",
    "es": "Margen financiero difuso — Adivinar cuentas en lugar de saber meses exactos de respaldo",
    "pt": "Fôlego financeiro vago — Chutar valores sem saber exatamente quantos meses cobre sua reserva"
  },
  {
    "id": "overwork_shield",
    "en": "Panic Overworking — Working 12-hour days hoping exhaustion buys immunity",
    "ko": "공포 과로 — 야근으로 버티면 안전할 거라 믿고 체력을 소진함",
    "zh": "恐慌性每天拼命加班到12小时，误以为累垮自己就能买平安",
    "ja": "「長時間残業で尽くせば切られない」と思い込み体力を削る",
    "de": "Panik-Überstunden (12-Std.-Tage) in der Hoffnung auf Immunität",
    "fr": "S’épuiser en heures sup par réflexe de survie en croyant acheter la sécurité",
    "es": "Sobretrabajo por pánico — Meter 12 horas creyendo que el agotamiento da inmunidad",
    "pt": "Trabalhar 12h por medo — Achar que exaustão extrema protege contra reestruturações"
  },
  {
    "id": "isolated_network",
    "en": "Dormant Network — Feeling awkward reaching out to past peers only during emergencies",
    "ko": "네트워크 단절 — 평소 연락이 끊겨 비상시에 도움을 청하기 막막함",
    "zh": "平时完全不联系外界同行，只怕真出事才开口求人会特别尴尬",
    "ja": "普段の繋がりがなく、非常時だけ急に連絡するのが気まずい",
    "de": "Brachliegendes Netzwerk: Kontaktaufnahme nur in Notfällen wirkt unangenehm",
    "fr": "Réseau en sommeil : appréhension à recontacter uniquement en urgence",
    "es": "Red dormida — Sentir incomodidad por escribir a excompañeros solo en crisis",
    "pt": "Rede adormecida — Sentir vergonha de procurar antigos colegas só na emergência"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Layoff Dread — Mute Rumor Boards & Execute a 3-Step Personal Safety Net This Week",
      "D": "Occupational stress research shows uncertainty triggers stronger cortisol than known bad news because the brain lacks a concrete contingency plan. Building a quiet personal \"Plan B\" restores agency immediately—even if you never need it.",
      "S": "\"Hey [Name], saw your recent update and thought of our old project—would love to catch up for a quick 15-min coffee or call next month!\"",
      "L": [
        "Save a clean personal log of your 5 biggest measurable wins (no confidential company IP—just public outcomes & skills).",
        "Calculate your bare-bones monthly survival budget + emergency runway once on paper.",
        "Send 2 genuinely warm, zero-ask check-in notes to former teammates this week."
      ]
    },
    "ko": {
      "T": "고용 불안 높음 — 소문 게시판 알림을 끄고 이번 주 3단계 안전망부터 구축하세요",
      "D": "직업 스트레스 연구에 따르면 불확실성 자체가 실제 나쁜 소식보다 더 강한 불안을 만듭니다. 실제로 쓰지 않더라도 나만의 \"플랜 B\"를 한 번 정리해 두면 뇌의 경보음이 즉시 낮아집니다.",
      "S": "\"안녕하세요 [이름]님, 문득 예전 함께했던 프로젝트가 떠올라 연락드렸습니다! 다음 달쯤 15분 가볍게 근황 나눌 수 있을까요?\"",
      "L": [
        "사내 기밀 제외, 내가 만든 핵심 성과 지표 5가지를 개인 노트에 깔끔히 정리해 두세요.",
        "최소 월 생활비와 비상금 유지 개월 수를 종이에 한 번만 정확히 적어 불안을 숫자로 바꾸세요.",
        "이번 주 예전 동료 2명에게 부탁 없이 따뜻한 안부 메시지를 먼저 보내 보세요."
      ]
    },
    "zh": {
      "T": "高危裁员恐慌——屏蔽八卦区并本周搭好3件套安全垫",
      "D": "职业压力研究证实，“未知”引发的皮质醇反应往往比明确坏消息更伤人，因为大脑找不到预案。把精力投向个人可控的B计划，恐慌会立刻退潮。",
      "S": "“Hi [名字]，刚看到你最近的动态想起我们以前合作的项目——下个月方便抽15分钟约杯咖啡或语音近况叙旧吗！”",
      "L": [
        "用个人记事本整理你最突出的5项可量化战绩（不带公司机密，只写公开结果与技能）",
        "亲手算清极简生活成本和应急现金够撑几个整月，看清真实底线",
        "本周发2条不求帮忙、单纯温暖叙旧的消息给昔日靠谱同事"
      ]
    },
    "ja": {
      "T": "雇用恐怖が強い状態——掲示板を閉じ今週中に3つの安全網を作る",
      "D": "職業ストレス研究では、確定した悪い知らせよりも「不確実で対策がない状態」の方が強いコルチゾール反応を引き起こすと知られています。",
      "S": "「お久しぶりです！最近の近況を拝見し、以前ご一緒した案件を思い出しました。来月あたり15分ほど近況交換しませんか？」",
      "L": [
        "会社の機密を除いた自分の公開実績・数値成果を5つ個人メモに整理する",
        "最低限の月間生活費と現在の貯蓄で何ヶ月耐えられるかを紙で算出する",
        "見返りを求めない純粋な近況挨拶を元同僚2名に今週送ってみる"
      ]
    },
    "de": {
      "T": "Starke Zukunftsangst — Foren stumm schalten & 3-Punkte-Netz spannen",
      "D": "Arbeitsstress-Studien zeigen: Ungewissheit ohne Notfallplan erzeugt mehr Cortisol als schlechte Gewissheit. Dein Plan B beruhigt das System sofort.",
      "S": "„Hey [Name], dein Update hat mich an unser altes Projekt erinnert — hättest du nächsten Monat Lust auf 15 Min. Kaffee-Catch-up?“",
      "L": [
        "5 messbare eigene Erfolge privat dokumentieren (ohne vertrauliche Firmendaten)",
        "Minimal-Monatsbudget und tatsächliche Rücklagen-Monate einmal sauber berechnen",
        "Diese Woche 2 lockere, absichtslose Hallo-Nachrichten an Ex-Kollegen senden"
      ]
    },
    "fr": {
      "T": "Forte anxiété d’emploi — Coupez les rumeurs & posez 3 filets cette semaine",
      "D": "Les études montrent que l’incertitude sans plan B génère plus de cortisol qu’une mauvaise nouvelle connue. Bâtir ce plan vous rend immédiatement la maîtrise.",
      "S": "« Salut [Prénom], ton actu m’a rappelé notre ancien projet — ça te dirait un café ou appel de 15 min le mois prochain ? »",
      "L": [
        "Sauvegarder en privé vos 5 plus beaux résultats chiffrés (hors données confidentielles)",
        "Calculer noir sur blanc votre budget vital mensuel et vos vrais mois de réserve",
        "Envoyer cette semaine 2 messages chaleureux sans demande à d’anciens pairs"
      ]
    },
    "es": {
      "T": "Miedo elevado — Silencia foros de rumores y arma tu red en 3 pasos esta semana",
      "D": "La psicología ocupacional muestra que la incertidumbre eleva más el cortisol que una mala noticia clara porque falta un Plan B concreto. Armar tu respaldo personal devuelve sensación de agencia al instante.",
      "S": "«¡Hola [Nombre]! Vi tu publicación reciente y recordé aquel proyecto juntos — ¿hacemos un café o llamada de 15 min el mes que viene para ponernos al día?»",
      "L": [
        "Guarda en tu archivo personal tus 5 mayores logros medibles (sin información confidencial, solo habilidades e impacto público).",
        "Calcula una vez tu presupuesto mínimo mensual y cuántos meses cubre tu reserva.",
        "Envía esta semana 2 mensajes afectuosos sin pedir nada a excompañeros de trabajo."
      ]
    },
    "pt": {
      "T": "Medo elevado — Silencie fóruns de boatos e monte sua rede em 3 passos nesta semana",
      "D": "A psicologia ocupacional mostra que incerteza prolongada gera mais cortisol do que uma notícia ruim concreta por falta de Plano B. Ter contingência própria devolve senso de controle imediatamente.",
      "S": "«Oi [Nome]! Vi sua atualização e lembrei daquele projeto nosso — topa um papo rápido de 15 min no próximo mês para colocarmos a conversa em dia?»",
      "L": [
        "Salve um registro pessoal com suas 5 maiores entregas mensuráveis (sem dados sigilosos da empresa, apenas resultados e habilidades).",
        "Calcule uma única vez seu orçamento mínimo mensal e quantos meses sua reserva cobre.",
        "Envie 2 mensagens sinceras sem pedir nada para ex-colegas de trabalho nesta semana."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Cautious Awareness — Refresh Resume Bullets & Cap News Checks to Once Daily",
      "D": "You have solid grounding; keeping your achievements fresh once a quarter removes sudden scrambling.",
      "S": "\"Prepare quietly on calm days so headlines never hijack my peace.\"",
      "L": [
        "Update LinkedIn/resume bullets with 2 fresh metrics.",
        "Stop refreshing anonymous layoff forums after 8 PM.",
        "Protect sleep and focus—overworking never replaces clear visibility."
      ]
    },
    "ko": {
      "T": "건전한 경계 상태 — 이력서 3줄 업데이트와 뉴스 1일 1회 제한만 추가하세요",
      "D": "균형이 잘 잡혀 있습니다. 분기마다 성과 3줄만 업데이트해 두면 어떤 변화에도 흔들리지 않습니다.",
      "S": "\"평온한 날 조용히 준비해 두면 어떤 뉴스에도 마음이 흔들리지 않는다.\"",
      "L": [
        "프로필·이력서에 최근 6개월 성과 지표 2줄을 반영해 두세요.",
        "밤 8시 이후에는 익명 직장 게시판 확인을 멈추세요.",
        "무작정 야근하기보다 핵심 성과 가시성과 체력을 지키세요."
      ]
    },
    "zh": {
      "T": "理性警惕中——更新2条成绩亮点，每日新闻限制1次",
      "D": "你的根基很稳，只要每季度随手备份成果指标，就不会在变动来临时手忙脚乱。",
      "S": "“在风平浪静的日子从容备好退路，头条新闻就永远吓不到我。”",
      "L": [
        "在简历或LinkedIn档案里更新2条近期量化成果",
        "晚上8点后绝不再刷新匿名职场八卦板块",
        "保证规律睡眠与精力产出——盲目无效加班从不等于安全"
      ]
    },
    "ja": {
      "T": "適度な危機管理——実績を2件更新し情報確認は1日1回まで",
      "D": "土台はしっかりしています。四半期に一度の成果メモ更新で突発時への焦りはほぼ消えます。",
      "S": "「穏やかな平時に静かに備えておけば、見出しのニュースに心を奪われない。」",
      "L": [
        "職務経歴メモに直近の数値成果を2つ書き足す",
        "夜20時以降の匿名掲示板・リストラ噂の巡回をやめる",
        "体力と睡眠を守る（疲労残業が雇用の盾になることはない）"
      ]
    },
    "de": {
      "T": "Wachsame Basis — Lebenslauf auffrischen & News auf 1x täglich deckeln",
      "D": "Solide Ausgangslage: Wer Erfolge vierteljährlich festhält, gerät bei Umbrüchen nie in Hektik.",
      "S": "„Ich sorge in ruhigen Zeiten vor, damit Schlagzeilen mich nie überrollen.“",
      "L": [
        "Profil/Lebenslauf mit 2 frischen Ergebniskennzahlen aktualisieren",
        "Anonyme Foren nach 20 Uhr strikt meiden",
        "Schlaf & echte Leistung schützen statt Erschöpfungs-Überstunden schieben"
      ]
    },
    "fr": {
      "T": "Vigilance saine — Actualisez 2 résultats & limitez les infos à 1x/jour",
      "D": "Votre socle est solide ; mettre à jour vos réalisations chaque trimestre supprime toute précipitation.",
      "S": "« Je prépare sereinement mes arrières les jours calmes pour rester imperméable aux gros titres. »",
      "L": [
        "Ajouter 2 chiffres d’impact récents à votre profil/CV",
        "Bannir les forums anxiogènes après 20h",
        "Préserver votre sommeil et efficacité (s’épuiser ne protège aucun poste)"
      ]
    },
    "es": {
      "T": "Alerta prudente — Actualiza logros en tu CV y limita noticias a 1 vez al día",
      "D": "Tienes buen suelo; actualizar métricas cada trimestre evita correr ante cualquier cambio.",
      "S": "«Prepararse con calma en días tranquilos impide que los titulares roben mi paz.»",
      "L": [
        "Actualiza LinkedIn/CV con 2 resultados recientes.",
        "Deja de mirar foros anónimos de despidos después de las 8 PM.",
        "Protege sueño y visibilidad clara — desgastarte en silencio no blinda tu puesto."
      ]
    },
    "pt": {
      "T": "Atenção prudente — Atualize conquistas no currículo e limite notícias a 1x ao dia",
      "D": "Sua base é sólida; atualizar resultados a cada trimestre evita correria de última hora.",
      "S": "«Preparo tranquilo em dias calmos impede que manchetes sequestrem minha paz.»",
      "L": [
        "Atualize LinkedIn e currículo com 2 resultados concretos recentes.",
        "Pare de checar fóruns anônimos de cortes após as 20h.",
        "Proteja sono e visibilidade real — exaustão silenciosa não protege emprego."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Resilient & Ready — Strong Contingency Clarity",
      "D": "Your finances, portfolio, and relationships give you genuine career optionality.",
      "S": "\"My skills and relationships belong to me—not to any single org chart.\"",
      "L": [
        "Keep quarterly wins notes fresh.",
        "Continue nurturing warm industry friendships.",
        "Invest energy into high-leverage craft."
      ]
    },
    "ko": {
      "T": "탄탄한 회복탄력성 — 든든한 커리어 안전망이 준비되어 있습니다",
      "D": "성과 기록·재무 감각·네트워크가 모두 탄탄해 높은 주도권을 지키고 있습니다.",
      "S": "\"내 실력과 신뢰 관계는 특정 조직도가 아니라 온전히 나의 자산이다.\"",
      "L": [
        "분기별 성과 기록 습관을 계속 유지하세요.",
        "업계 동료들과의 따뜻한 교류를 이어 가세요.",
        "어디서나 통하는 핵심 역량에 에너지를 집중하세요."
      ]
    },
    "zh": {
      "T": "极具抗风险底气——自主且可随时切换赛道的状态",
      "D": "你的应急资金、可展示成绩与日常同行关系为你保留了真实的职场选择权。",
      "S": "“我的专业能力与行业信任属于我自己，而不是绑定在单一组织架构图上。”",
      "L": [
        "保持每季度整理亮点案例的习惯",
        "继续以轻松态度维系同行友谊",
        "把主要精力投入到高复利的核心技能打磨上"
      ]
    },
    "ja": {
      "T": "高いキャリア耐性——確かな選択肢を持てている状態",
      "D": "資金・実績ポートフォリオ・人間関係が整っており、どの組織にいても通用する安心感があります。",
      "S": "「スキルと信頼は私個人の資産であり、一つの組織図に縛られるものではない。」",
      "L": [
        "四半期ごとの成果メモ更新をそのまま継続する",
        "利害を超えた業界内の信頼関係を育て続ける",
        "高付加価値な専門スキルの深化にエネルギーを注ぐ"
      ]
    },
    "de": {
      "T": "Resilient & souverän — echte Karriere-Unabhängigkeit",
      "D": "Rücklagen, dokumentierte Erfolge und lebendige Kontakte schenken dir echte Wahlfreiheit.",
      "S": "„Meine Fähigkeiten und Kontakte gehören mir — keinem einzelnen Organigramm.“",
      "L": [
        "Vierteljährliche Erfolgs-Notizen beibehalten",
        "Warme Branchenkontakte weiter pflegen",
        "Energie in Fähigkeiten mit hoher Hebelwirkung investieren"
      ]
    },
    "fr": {
      "T": "Solide résilience — vraie autonomie professionnelle",
      "D": "Vos réserves, résultats documentés et relations vous donnent une vraie liberté de choix.",
      "S": "« Mes compétences et mon réseau m’appartiennent, pas à un organigramme unique. »",
      "L": [
        "Conserver votre mise à jour trimestrielle de réalisations",
        "Cultiver vos amitiés professionnelles sans intérêt immédiat",
        "Investir votre énergie dans vos savoir-faire à fort levier"
      ]
    },
    "es": {
      "T": "Resiliente y preparado — Alta claridad ante contingencias",
      "D": "Tus finanzas, logros y relaciones te dan verdadera libertad de opciones.",
      "S": "«Mis habilidades y mi red me pertenecen — no dependen de un solo organigrama.»",
      "L": [
        "Mantén al día tu registro trimestral de logros.",
        "Sigue cuidando amistades genuinas en tu sector.",
        "Invierte tu energía en trabajo de alto valor."
      ]
    },
    "pt": {
      "T": "Resiliente e pronto — Ótima clareza de contingência",
      "D": "Suas finanças, portfólio e relacionamentos dão liberdade real de escolha.",
      "S": "«Minhas habilidades e contatos pertencem a mim — não a um único organograma.»",
      "L": [
        "Mantenha seu diário trimestral de entregas atualizado.",
        "Continue nutrindo amizades verdadeiras na área.",
        "Invista energia no trabalho que traz impacto real."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_layoff_anxiety_plan_v1";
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
      window.gtag('event', "layoff_anxiety_plan_complete", {
        tool_slug: "layoff-job-security-anxiety-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/layoff-job-security-anxiety-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "layoff-job-security-anxiety-plan",
        filename: "dopabrain-layoff-job-security-anxiety-plan-card.png",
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
