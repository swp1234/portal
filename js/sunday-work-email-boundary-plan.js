/* Weekend & After-Hours Work Email Boundary Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Weekend & After-Hours Work Email Boundary Kit | DopaBrain",
    "metaDesc": "Checking work Slack \"just for 30 seconds\" on Saturday morning and ruining the next 6 hours? Audit 5 off-hours leak habits locally and install a clean Delay-Send + Monday-9AM boundary.",
    "kicker": "WORK RECOVERY • WEEKEND & AFTER-HOURS WORK EMAIL BOUNDARY KIT",
    "heroTitle": "Weekend & After-Hours Work Email Boundary Kit",
    "heroLead": "Checking work Slack \"just for 30 seconds\" on Saturday morning and ruining the next 6 hours? Audit 5 off-hours leak habits locally and install a clean Delay-Send + Monday-9AM boundary.",
    "chip1": "5 Off-Hours Leaks",
    "chip2": "Schedule-Send Rule",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR OFF-HOURS WORK BLEED (1 = UNPLUGGED, 5 = ALWAYS ON)",
    "step1Title": "How does work keep sneaking into your evenings and weekends?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One concrete notification rule I will switch on before Friday 6 PM (100% local):",
    "ctaBtn": "Build My Weekend Unplug Protocol",
    "resultBadge": "STEP 2 • YOUR CLEAN RIGHT-TO-DISCONNECT PROTOCOL",
    "noteTitle": "My Friday 6 PM Switch",
    "meterLabel": "True Off-Hours Recovery",
    "scriptTitle": "Polite Expectation-Setting Signature / Status Line",
    "stepsTitle": "3 Switches That Reclaim 48 Hours of Genuine Mental Rest",
    "stickyTitle": "Is always-on weekend alertness draining your weekday energy?",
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
    "title": "주말·퇴근 후 업무 메일·슬랙 차단 & 진짜 휴식 복원 키트 | DopaBrain",
    "metaDesc": "토요일 아침 \"딱 30초만\" 업무 메일을 봤다가 하루 기분을 다 망치시나요? 5가지 퇴근 후 업무 침투 습관을 점검하고 예약 발송·알림 차단 프로토콜을 세팅하세요.",
    "kicker": "주말 회복 · 퇴근·주말 업무 메일·슬랙 알림 차단 & 복원 플래너",
    "heroTitle": "주말·퇴근 후 업무 메일·슬랙 차단 & 진짜 휴식 복원 키트",
    "heroLead": "토요일 아침 \"딱 30초만\" 업무 메일을 봤다가 하루 기분을 다 망치시나요? 5가지 퇴근 후 업무 침투 습관을 점검하고 예약 발송·알림 차단 프로토콜을 세팅하세요.",
    "chip1": "5가지 주말 침투",
    "chip2": "예약 발송 규칙",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 퇴근·주말 업무 침투 습관 점검 (1 = 완전 분리, 5 = 상시 대기)",
    "step1Title": "퇴근 후와 주말 휴식에 업무가 스며드는 가장 큰 경로는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 금요일 오후 6시 전에 설정할 알림 차단 규칙 1가지 (100% 로컬):",
    "ctaBtn": "내 주말 완전 분리 프로토콜 보기",
    "resultBadge": "2단계 • 뇌를 진짜로 쉬게 하는 연결 차단 프로토콜",
    "noteTitle": "금요일 6시 알림 차단 스위치",
    "meterLabel": "주말 순수 회복 지수",
    "scriptTitle": "상대에게 부담 없이 주말 응답 기준을 알리는 1줄",
    "stepsTitle": "48시간 진짜 휴식을 되찾는 3가지 물리적 스위치",
    "stickyTitle": "주말 상시 대기 긴장이 평일 에너지까지 갉아먹고 있는지 확인해 볼까요?",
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
    "title": "周末与下班后工作邮件/微信防侵入及“周一9点定时发送”边界 | DopaBrain",
    "heroTitle": "周末与下班后工作邮件消息防侵入边界工具",
    "heroLead": "周六随手点开一条工作消息，看了一眼明知周一才能改的小问题却郁闷整天？本地查明5大休息漏电路径，装上“延迟至周一早9点发送”双保险开关。",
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
    "metaDesc": "周六早上一念“只看30秒工作群”，结果整个周六全毁？本地排查5大非工作时间漏电习惯，立好勿扰时段 + 周一9点定时发送防线。",
    "kicker": "休息主权 • 周末与非工作时间邮件消息隔离工具",
    "chip1": "5大休息漏电",
    "chip2": "定时周一发送",
    "step1Badge": "第 1 步 • 评估非工作时间被工作侵蚀程度（1 = 彻底断线，5 = 随叫随到）",
    "step1Title": "工作是怎么一步步偷溜进你的晚间和周末休息时间的？",
    "step1Sub": "回答和设置的防打扰开关100%留在本地，安全无私密泄露。",
    "inputLabel": "选填：我准备这周五下午6点前就打开的1条通知隔离规则（100%本地）：",
    "ctaBtn": "生成我的周末彻底断线协议",
    "resultBadge": "第 2 步 • 你的职场“离线休息权”防线方案",
    "noteTitle": "本周五晚6点开启的隔离开关",
    "meterLabel": "周末纯正恢复力得分",
    "scriptTitle": "礼貌明确传达周末响应节奏的自动签名/状态栏句",
    "stepsTitle": "用3个物理开关抢回完整48小时真休息",
    "stickyTitle": "周末也始终处于“待命戒备状态”，是否正在透支你平时的工作效率？",
    "stickySub": "体验免费2分钟职业倦怠速测",
    "stickyBtn": "倦怠检查 →"
  },
  "ja": {
    "title": "週末・時間外の業務メール・チャット遮断＆真の休息復元キット | DopaBrain",
    "heroTitle": "週末・時間外メール遮断＆48時間休息キット",
    "heroLead": "休日に仕事メッセージを開いてしまい結局月曜まで解決できない悩みに囚われていませんか？5つの漏れをローカル点検し、完全オフの仕組みを整えます。",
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
    "metaDesc": "土曜の朝に「30秒だけ」とチャットを開いて残りの休日を台無しにしていませんか？5つの時間外侵入ループを点検し、月曜9時予約送信ルールを設定します。",
    "kicker": "週末の回復 • 時間外メール・チャット遮断プロトコル",
    "chip1": "5つの時間外漏れ",
    "chip2": "月曜予約送信ルール",
    "step1Badge": "STEP 1 • 時間外の仕事侵入度を評価（1 = 完全オフ、5 = 常時待機）",
    "step1Title": "退勤後や週末の休息に仕事が入り込む主なルートは何ですか？",
    "step1Sub": "回答と設定メモはブラウザ内にのみ保存され、外部送信されることはありません。",
    "inputLabel": "任意：今週金曜18時までに必ずオンにする通知遮断ルール1つ（100% ローカル）：",
    "ctaBtn": "週末完全オフ・プロトコルを作る",
    "resultBadge": "STEP 2 • つながらない権利を守る休日回復プロトコル",
    "noteTitle": "金曜18時に押すオフスイッチ",
    "meterLabel": "週末の純粋回復スコア",
    "scriptTitle": "角を立てず休日の連絡基準を伝えるステータス／署名文",
    "stepsTitle": "48時間の本物の休息を取り戻す3つのスイッチ",
    "stickyTitle": "週末も気が休まらない待機緊張が平日の気力を削っていませんか？",
    "stickySub": "無料の2分バーンアウト診断へ",
    "stickyBtn": "燃え尽き診断 →"
  },
  "es": {
    "title": "Kit de Límites para Correos y Mensajes de Trabajo en Finde | DopaBrain",
    "metaDesc": "¿Revisas Slack del trabajo \"solo 30 segundos\" el sábado y arruinas las siguientes 6 horas? Audita 5 fugas en local e instala horario silencioso y envío lunes 9 AM.",
    "kicker": "RECUPERACIÓN LABORAL • LÍMITE DE CORREO EN FINDE Y TARDES",
    "heroTitle": "Kit de Límites para Trabajo y Correos Fuera de Horario",
    "heroLead": "¿Abres el chat laboral un minuto el fin de semana y se arruina todo el descanso? Evalúa 5 fugas en local y activa envío diferido al lunes 9 AM.",
    "chip1": "5 Fugas Fuera de Hora",
    "chip2": "Regla Envío Lunes 9 AM",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA INVASIONES FUERA DE HORARIO (1 = DESCONECTADO, 5 = SIEMPRE ACTIVO)",
    "step1Title": "¿Cómo sigue colándose el trabajo en tus tardes y fines de semana?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Una regla de notificaciones que activaré antes del viernes 18:00 (100% local):",
    "ctaBtn": "Crear Mi Protocolo de Desconexión de Finde",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE DERECHO A DESCONECTAR",
    "noteTitle": "Mi Interruptor del Viernes 18:00",
    "meterLabel": "Recuperación Real Fuera de Horario",
    "scriptTitle": "Firma o Estado Cortés para Fijar Expectativas",
    "stepsTitle": "3 Ajustes que Rescatan 48 Horas de Descanso Mental Real",
    "stickyTitle": "¿La alerta constante en fines de semana drena tu energía semanal?",
    "stickySub": "Haz gratis el Check de Burnout en 2 Min",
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
    "title": "Kit de Limites para E-mail e Chat de Trabalho no Finde | DopaBrain",
    "metaDesc": "Espiando o Slack \"só 30 segundos\" no sábado de manhã e estragando as 6 horas seguintes? Audite 5 vazamentos localmente e ative envio agendado para segunda 9h.",
    "kicker": "RECUPERAÇÃO NO TRABALHO • LIMITE DE E-MAIL FORA DO HORÁRIO",
    "heroTitle": "Kit de Limites para E-mail e Chat Fora do Expediente",
    "heroLead": "Uma olhadinha rápida no sábado estraga metade do seu fim de semana? Mapeie 5 brechas no navegador e trave envio agendado para segunda às 9h.",
    "chip1": "5 Vazamentos de Folga",
    "chip2": "Regra Segunda 9h",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE INVASÕES FORA DO HORÁRIO (1 = DESLIGADO, 5 = SEMPRE ON)",
    "step1Title": "Como o trabalho continua entrando nas suas noites e fins de semana?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Uma regra de notificação que ativarei antes de sexta 18h (100% local):",
    "ctaBtn": "Montar Meu Protocolo de Folga Real",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE DIREITO À DESCONEXÃO",
    "noteTitle": "Minha Chave de Sexta 18h",
    "meterLabel": "Recuperação Real Fora do Expediente",
    "scriptTitle": "Frase Educada de Status para Alinhar Expectativas",
    "stepsTitle": "3 Chaves que Devolvem 48 Horas de Descanso Mental Real",
    "stickyTitle": "O alerta constante no fim de semana drena sua energia útil?",
    "stickySub": "Faça grátis o Check de Burnout em 2 Min",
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
    "title": "Wochenend- & Feierabend-Grenze für Job-Mails & Slack | DopaBrain",
    "heroTitle": "Wochenend- & Feierabend-Grenze für Job-Nachrichten",
    "heroLead": "Ein schneller Blick ins Postfach am Samstag zerstört oft den halben Tag. Prüfe 5 stille Einbruchstellen lokal und sichere dir volle 48 Stunden echte Erholung.",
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
    "metaDesc": "Samstagmorgen „nur kurz 30 Sekunden“ in Slack geschaut und damit 6 Stunden ruiniert? Prüfe 5 Off-Hours-Lecks lokal & setze auf „Senden planen: Montag 9 Uhr“.",
    "kicker": "ERHOLUNGSRECHT • WOCHENEND-MAIL-SCHUTZ",
    "chip1": "5 Off-Hours-Lecks",
    "chip2": "Montag-9-Uhr-Plan",
    "step1Badge": "SCHRITT 1 • FREIZEIT-EINBRUCH PRÜFEN (1 = OFFLINE, 5 = IMMER ERREICHBAR)",
    "step1Title": "Wie schleicht sich die Arbeit in deine Abende und Wochenenden?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine konkrete Ruhe-Regel, die ich vor Freitag 18 Uhr aktiviere (100 % lokal):",
    "ctaBtn": "Mein Wochenend-Offline-Protokoll bauen",
    "resultBadge": "SCHRITT 2 • DEIN RECHT-AUF-NICHTERREICHBARKEIT-PLAN",
    "noteTitle": "Mein Freitag-18-Uhr-Schalter",
    "meterLabel": "Echte Wochenend-Erholung",
    "scriptTitle": "Höfliche Signatur / Status-Zeile für klare Erwartungen",
    "stepsTitle": "3 Schalter für echte 48 Stunden geistige Pause",
    "stickyTitle": "Zehrt Wochenend-Bereitschaft still an deiner Energie unter der Woche?",
    "stickySub": "Kostenlosen 2-Min-Burnout-Check starten",
    "stickyBtn": "Burnout-Test →"
  },
  "fr": {
    "title": "Coupure E-mails & Messagerie Pro le Week-end | DopaBrain",
    "heroTitle": "Protocole Zéro Mail Pro le Soir & le Week-end",
    "heroLead": "Un coup d’œil le samedi sur un souci impossible à régler avant lundi suffit à polluer votre repos. Repérez 5 brèches en local pour retrouver 48h de vraie coupure.",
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
    "metaDesc": "Ouvrir Slack samedi matin « juste 30 secondes » et gâcher les 6 heures suivantes ? Auditez 5 failles en local et adoptez l’envoi différé à lundi 9h.",
    "kicker": "DROIT À LA DÉCONNEXION • PROTECTION WEEK-END",
    "chip1": "5 fuites hors horaires",
    "chip2": "Envoi différé lundi 9h",
    "step1Badge": "ÉTAPE 1 • MESURER L’INTRUSION HORS HORAIRES (1 = COUPÉ, 5 = CONTINU)",
    "step1Title": "Comment le travail s’infiltre-t-il dans vos soirées et week-ends ?",
    "step1Sub": "Vos réglages restent 100 % locaux dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : La règle de notification que j’active avant vendredi 18h (100 % local) :",
    "ctaBtn": "Créer mon protocole de coupure week-end",
    "resultBadge": "ÉTAPE 2 • VOTRE BOUCLIER DE DÉCONNEXION RÉELLE",
    "noteTitle": "Mon réflexe du vendredi 18h",
    "meterLabel": "Qualité de récupération week-end",
    "scriptTitle": "Mention courtoise en signature ou statut pour poser le cadre",
    "stepsTitle": "3 gestes concrets pour regagner 48h de vrai repos mental",
    "stickyTitle": "La vigilance du week-end grignote-t-elle votre énergie en semaine ?",
    "stickySub": "Faire le test gratuit Burn-out en 2 min",
    "stickyBtn": "Test Burn-out →"
  },
  "ru": {
    "title": "Набор границ рабочей почты в выходные и после работы | DopaBrain",
    "heroTitle": "Набор границ рабочей почты в выходные и после работы",
    "heroLead": "Остановите субботние проверки чатов с режимом тишины и отложенной отправкой на понедельник.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "वीकेंड और ऑफ-आवर्स वर्क ईमेल बाउंड्री किट | DopaBrain",
    "heroTitle": "वीकेंड और ऑफ-आवर्स वर्क ईमेल बाउंड्री किट",
    "heroLead": "क्वाइट आवर्स और सोमवार शेड्यूल-सेंड के साथ शनिवार-रविवार सच्चा आराम पाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Batas Email & Chat Kerja Akhir Pekan | DopaBrain",
    "heroTitle": "Kit Batas Email & Chat Kerja Akhir Pekan",
    "heroLead": "Hentikan kebiasaan intip Slack hari Sabtu dengan jadwal senyap dan kirim terjadwal Senin.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Hafta Sonu ve Mesai Dışı İş E-postası Sınır Kiti | DopaBrain",
    "heroTitle": "Hafta Sonu ve Mesai Dışı İş E-postası Sınır Kiti",
    "heroLead": "Sessiz saatler ve Pazartesi zamanlı gönderimle hafta sonu zihinsel dinlenmenizi koruyun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "quick_peek_habit",
    "en": "The \"30-Second Peek\" — Opening Slack on Saturday morning and spiraling over an issue you cannot fix until Monday",
    "ko": "\"30초만 확인\" 습관 — 토요일에 슬랙을 열었다가 월요일까지 못 고칠 일로 주말 내내 찜찜함",
    "zh": "“我就瞄30秒”魔咒——周六早随手看眼工作群，结果对着周一才能处理的事焦虑一整天",
    "ja": "「30秒だけ確認」の呪い——土曜朝にSlackを開き月曜まで直せない件で半日気をもむ",
    "de": "Der „30-Sekunden-Blick“ am Samstag auf ein Problem, das ohnehin erst Montag lösbar ist",
    "fr": "Le « coup d’œil de 30 s » samedi sur un sujet impossible à régler avant lundi",
    "es": "El \"Vistazo de 30 Segundos\" — Abrir Slack el sábado y angustiarte por algo irresoluble hasta lunes",
    "pt": "A \"Espiadinha de 30 Segundos\" — Abrir chat sábado de manhã e travar num problema só da segunda"
  },
  {
    "id": "bedtime_badge_red",
    "en": "Home-Screen Red Badges — Seeing work email counts every time you check the weather or texts",
    "ko": "홈 화면 빨간 배지 — 날씨나 가족 문자를 볼 때마다 업무 메일 숫자가 눈에 밟힘",
    "zh": "首屏红色未读角标——每次查天气看短信都顺带被工作未读数刺痛神经",
    "ja": "ホーム画面の赤い未読バッジ——天気や私用連絡を見るたびに業務メール数が視界に入る",
    "de": "Rote Badges am Startbildschirm bei jedem Blick aufs Wetter oder private SMS",
    "fr": "Pastilles rouges sur l’écran d’accueil vues à chaque regard sur le téléphone",
    "es": "Globos Rojos en Pantalla Principal — Ver correos pendientes cada vez que miras el clima",
    "pt": "Bolinhas Vermelhas na Tela Inicial — Ver contadores de trabalho toda vez que checa o clima"
  },
  {
    "id": "guilty_weekend_reply",
    "en": "Training Weekend Expectations — Replying Sunday afternoon and accidentally signaling you are always available",
    "ko": "주말 즉시 답장 — 일요일에 답장해서 오히려 주말 연락 기대치를 높여 놓음",
    "zh": "周末愧疚秒回“驯化”了他人期待——周日下午回复一次，无意中让对方以为你随叫随到",
    "ja": "日曜の即レス習慣——良かれと思って休日に返してしまい「いつでも捕まる人」と認識させる",
    "de": "Wochenend-Erwartungen trainieren: durch Sonntags-Antworten ständige Erreichbarkeit signalisieren",
    "fr": "Éduquer à l’urgence : répondre le dimanche et laisser croire qu’on est toujours disponible",
    "es": "Entrenar Expectativas en Finde — Responder en domingo señalando disponibilidad constante",
    "pt": "Treinar Expectativa no Finde — Responder no domingo sinalizando plantão permanente"
  },
  {
    "id": "laptop_in_livingroom",
    "en": "Open Work Laptop on Table — Visual cue keeping your nervous system half-clocked-in all weekend",
    "ko": "거실 위 업무 노트북 — 시야에 업무 기기가 보여 뇌가 쉬지 못하고 대기 상태를 유지함",
    "zh": "工作电脑摆在客厅桌面上——周末每次走过都触发半开机警觉神经反应",
    "ja": "リビングに置きっぱなしの仕事PC——休日に目に入るたび交感神経が半分オンのままになる",
    "de": "Offener Dienst-Laptop auf dem Tisch hält das Nervensystem das ganze Wochenende auf Standby",
    "fr": "PC pro visible sur la table du salon maintenant le système nerveux en semi-veille",
    "es": "Laptop Abierta en la Sala — Recordatorio visual manteniendo el sistema nervioso medio trabajando",
    "pt": "Notebook Aberto na Sala — Estímulo visual mantendo o sistema nervoso meio ligado"
  },
  {
    "id": "vague_emergency_channel",
    "en": "No Clear True-Emergency Path — Checking every channel because you do not separate real 911s from routine FYI",
    "ko": "진짜 비상 채널 미분리 — 일반 참고 공지와 진짜 긴급 연락을 구분하지 않아 전부 열어 봄",
    "zh": "没有独立拆分“真·911急事”通道——分不清普通FYI通知与真正救火，只能全开监控",
    "ja": "緊急連絡ルート未分離——ただの共有と本当の緊急を分けられず全部チェックしてしまう",
    "de": "Kein eigener Notfall-Kanal: alles durchsehen müssen, weil echte Krisen nicht getrennt sind",
    "fr": "Aucun canal distinct pour les vraies urgences obligeant à tout surveiller",
    "es": "Sin Canal Claro de Urgencia Real — Revisar todo por no separar emergencias reales de mensajes informativos",
    "pt": "Sem Canal Claro de Emergência Real — Conferir tudo por não separar 190 real de recado comum"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Always-On Bleed — Schedule Quiet Hours, Hide Work Apps & Use Monday 9 AM Schedule-Send",
      "D": "Occupational recovery research (Sonnentag) shows \"psychological detachment\" during non-work hours is the #1 predictor of Monday vigor and lower burnout—even a 2-minute Saturday work peek disrupts full detachment for hours.",
      "S": "\"Note: I’m unplugged evenings & weekends to recharge—if anything is genuinely urgent, please call/SMS; otherwise I’ll reply promptly Monday at 9 AM!\"",
      "L": [
        "Enable automated Quiet Hours on Slack/Teams/Mail (Fri 6 PM – Mon 9 AM) and move work icons off Page 1 of your phone.",
        "If you ever draft a thought over the weekend, hit \"Schedule Send → Monday 9:05 AM\" so you never trigger weekend reply ping-pong.",
        "Close and tuck your work laptop out of sight Friday at 6 PM so your living space feels 100% yours."
      ]
    },
    "ko": {
      "T": "상시 대기 과다 — 주말 방해금지 예약·업무 앱 폴더 숨김·월요일 오전 9시 예약 발송을 켜세요",
      "D": "직업 회복 연구(Sonnentag)에 따르면 퇴근 후 \"심리적 분리\"가 월요일 활력과 번아웃 예방의 핵심입니다. 토요일 2분 확인만으로도 뇌의 휴식 모드가 몇 시간씩 끊어집니다.",
      "S": "\"주말과 퇴근 후에는 재충전을 위해 알림을 꺼 두고 있습니다. 진짜 긴급한 사안은 전화/문자 부탁드리며, 일반 업무는 월요일 오전 9시에 빠르게 회신드리겠습니다!\"",
      "L": [
        "업무 메신저·메일에 자동 방해금지(금 18시~월 09시)를 걸고 업무 앱을 휴대폰 두 번째 페이지 폴더로 옮기세요.",
        "주말에 문득 떠오른 답장은 바로 보내지 말고 반드시 \"월요일 오전 9시 예약 발송\"으로 설정하세요.",
        "금요일 저녁 업무 노트북을 가방이나 서랍에 넣어 시야에서 완전히 치워 두세요."
      ]
    },
    "zh": {
      "T": "全天候渗透警报——设置勿扰时段、藏起工作图标并启用周一早9点定时发送",
      "D": "恢复研究(Sonnentag)表明：非工作时段的“心理抽离”才是预测周一干劲与防倦怠的头号指标——哪怕周六偷看2分钟工作消息，也会打断好几个小时的深层修复。",
      "S": "“温馨提示：晚间与周末期间我将离线休整——如遇真·十万火急大事请直接电话或短信联系，其余事务我会在周一早9点第一时间回复！”",
      "L": [
        "周五18:00至周一9:00自动开启Slack/Teams/工作邮箱静音，并把图标挪出手机第一屏",
        "周末万一灵感突现写了草稿，一律点击“定时发送 → 周一上午9:05”，绝不当场发出去引发乒乓回复",
        "每周五下午6点合上工作电脑彻底收进柜子或背包，还客厅一个纯粹属于生活的界面"
      ]
    },
    "ja": {
      "T": "常時浸食アラート——「おやすみ設定・アプリアイコン退避・月曜9時予約送信」を実行",
      "D": "回復研究(Sonnentag)でも、休日のたった2分間のメール覗き見が何時間分もの心理的回復を壊すことが示されています。",
      "S": "「夜間・週末は充電のためオフラインにしております。真の緊急時のみお電話ください。通常のご連絡は月曜9時に迅速にお返事します！」",
      "L": [
        "金曜18時〜月曜9時の自動おやすみ通知を設定し、スマホ1ページ目から業務アイコンを外す",
        "週末に返信を下書きしても必ず「月曜9:05に予約送信」にして休日ラリーを発生させない",
        "金曜18時に仕事PCを閉じて視界からしまい、リビングを100%プライベート空間に戻す"
      ]
    },
    "de": {
      "T": "Dauer-Einbruch — Ruhezeiten aktivieren, Apps verstecken & Montag 9 Uhr zeitversetzt senden",
      "D": "Erholungsforschung (Sonnentag) belegt: Schon ein 2-Minuten-Jobblick am Samstag unterbricht die geistige Regeneration für Stunden.",
      "S": "„Hinweis: Abends & am Wochenende lade ich auf — bei echten Notfällen bitte anrufen/SMS, ansonsten antworte ich direkt Montag um 9 Uhr!“",
      "L": [
        "Automatische Ruhezeit (Fr 18 – Mo 9 Uhr) in Chat & Mail aktivieren und Apps von Seite 1 schieben",
        "Wochenend-Entwürfe konsequent auf „Montag 9:05 Uhr senden“ planen statt Ping-Pong auszulösen",
        "Dienst-Laptop Freitag 18 Uhr schließen und komplett außer Sichtweite verstauen"
      ]
    },
    "fr": {
      "T": "Débordement continu — Activez les heures calmes, masquez les apps & différez à lundi 9h",
      "D": "Les études de récupération (Sonnentag) montrent qu’un simple coup d’œil de 2 min le samedi brise le détachement psychologique pour des heures.",
      "S": "« Note : je suis déconnecté soirs et week-ends pour recharger — en cas d’urgence réelle appelez/SMS, sinon je réponds dès lundi 9h ! »",
      "L": [
        "Activer le mode calme automatique (ven 18h – lun 9h) et sortir les apps pro de l’écran 1",
        "Programmer tout brouillon du week-end en « Envoi différé lundi 9h05 » sans déclencher d’échanges",
        "Fermer et ranger l’ordinateur pro hors de vue dès vendredi 18h"
      ]
    },
    "es": {
      "T": "Desborde Continuo — Programa Horas Silenciosas, Oculta Apps y Usa Envío Lunes 9 AM",
      "D": "La investigación en recuperación laboral (Sonnentag) demuestra que la desconexión psicológica fuera de horario predice el vigor del lunes; incluso 2 minutos de vistazo el sábado rompen esa desconexión por horas.",
      "S": "\"Nota: Desconecto tardes y fines de semana para recargar; ante cualquier urgencia real por favor llamar/SMS, y si no responderé con gusto el lunes a las 9:00 AM.\"",
      "L": [
        "Activa Horas Silenciosas automáticas (vie 18:00 – lun 9:00) y saca iconos laborales de tu primera pantalla.",
        "Si redactas una idea en finde, usa \"Programar envío → Lunes 9:05 AM\" para no abrir ping-pong el domingo.",
        "Cierra y guarda la laptop fuera de vista el viernes a las 18:00 para recuperar tu casa."
      ]
    },
    "pt": {
      "T": "Transbordamento Contínuo — Programe Modo Silencioso, Oculte Apps e Agende Envio Segunda 9h",
      "D": "Pesquisas de recuperação laboral (Sonnentag) mostram que desapego psicológico fora do expediente é o #1 preditor de vigor na segunda — até 2 minutos espiando no sábado quebram o desligamento por horas.",
      "S": "\"Obs.: Desconecto noites e fins de semana para recarregar — em caso realmente urgente ligue/SMS; no mais respondo segunda às 9h!\"",
      "L": [
        "Ative Horário Silencioso automático (sex 18h – seg 9h) e tire ícones de trabalho da tela inicial.",
        "Se rascunhar ideia no fim de semana, clique em \"Agendar envio → Segunda 9h05\" para não iniciar ping-pong.",
        "Feche e guarde o notebook fora de vista sexta às 18h para o lar voltar a ser seu."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mostly Detached — Swap Quick Peeks for Monday 9 AM Schedule-Send",
      "D": "Removing home-screen badges closes the last tiny leak in your weekend rest.",
      "S": "\"Rested weekends produce sharper Mondays.\"",
      "L": [
        "Turn off red unread badges on work mail.",
        "Keep work phone/laptop outside the bedroom.",
        "Define one true phone-call channel for real emergencies."
      ]
    },
    "ko": {
      "T": "대체로 분리 중 — 가끔 확인하는 습관만 월요일 예약 발송으로 바꾸세요",
      "D": "홈 화면 배지만 꺼도 주말 휴식의 밀도가 확연히 높아집니다.",
      "S": "\"온전히 쉰 주말이 가장 명료한 월요일을 만든다.\"",
      "L": [
        "업무 메일 앱의 빨간 숫자 배지를 꺼 두세요.",
        "업무 기기는 침실 밖에 보관하세요.",
        "진짜 비상시 연락 수단(전화) 1개만 명확히 정해 두세요."
      ]
    },
    "zh": {
      "T": "大体抽离——戒掉随手瞄一眼，统统改用周一早9点定时发出",
      "D": "只要抹掉手机主屏幕的红色数字提示，你就能堵住周末休息的最后一丝缝隙。",
      "S": "“睡足养透的周末，才能造就思路极其锋利的周一。”",
      "L": [
        "彻底关闭工作邮箱的桌面红色未读数字角标",
        "工作设备严禁带入卧室或床边",
        "和核心团队明确“真出事故直接打电话”这一条单独紧急规则"
      ]
    },
    "ja": {
      "T": "ほぼ分離済み——チラ見を月曜9時の予約送信へ置き換える段階",
      "D": "ホーム画面の未読バッジをオフにするだけで休日の小さな気掛かりが完全に消えます。",
      "S": "「よく休んだ週末が、冴えわたる月曜日をつくる。」",
      "L": [
        "業務メールアプリの赤い未読バッジ表示をオフにする",
        "寝室には仕事用デバイスを持ち込まない",
        "本当に緊急な時だけ電話をもらうシンプルな合意を持っておく"
      ]
    },
    "de": {
      "T": "Weitgehend abgeschaltet — Kurze Blicke durch Montag-9-Uhr-Planung ersetzen",
      "D": "Das Abschalten roter Badges am Startbildschirm schließt die letzte Lücke in deiner Erholung.",
      "S": "„Ausgeruhte Wochenenden liefern die schärfsten Montage.“",
      "L": [
        "Rote Ungelesen-Badges bei Job-Mails deaktivieren",
        "Arbeitsgeräte strikt aus dem Schlafzimmer verbannen",
        "Einen klaren Telefon-Kanal für echte Notfälle benennen"
      ]
    },
    "fr": {
      "T": "Coupure presque complète — Passez les vérifications en envoi différé lundi 9h",
      "D": "Couper les pastilles rouges de l’écran d’accueil ferme la dernière petite brèche.",
      "S": "« Des week-ends reposés produisent des lundis beaucoup plus vifs. »",
      "L": [
        "Désactiver les badges rouges sur vos messageries pro",
        "Garder ordinateur et mobile pro hors de la chambre",
        "Définir un seul canal téléphonique pour les vraies urgences"
      ]
    },
    "es": {
      "T": "Casi Desconectado — Cambia Vistazos Rápidos por Envío Lunes 9 AM",
      "D": "Quitar los puntos rojos de la pantalla de inicio sella la última fuga del fin de semana.",
      "S": "\"Fines de semana descansados producen lunes más nítidos.\"",
      "L": [
        "Desactiva globos rojos de no leídos en el correo laboral.",
        "Deja teléfono o portátil laboral fuera del dormitorio.",
        "Define un único canal de llamada real para emergencias verdaderas."
      ]
    },
    "pt": {
      "T": "Quase Desligado — Troque Espiadinhas por Envio Agendado na Segunda 9h",
      "D": "Tirar bolinhas vermelhas de não lidos fecha a última fresta do descanso de fim de semana.",
      "S": "\"Fins de semana descansados geram segundas mais afiadas.\"",
      "L": [
        "Desligue selos vermelhos de contagem no e-mail profissional.",
        "Deixe celular ou notebook da empresa fora do quarto.",
        "Combine um único canal de ligação para urgências reais."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Clean Psychological Detachment — Restorative Off-Hours",
      "D": "Your boundaries protect genuine recovery and healthy team norms.",
      "S": "\"When I’m off, I’m truly off.\"",
      "L": [
        "Keep modeling Monday schedule-send for teammates.",
        "Enjoy screen-light weekend mornings.",
        "Protect your Friday shutdown ritual."
      ]
    },
    "ko": {
      "T": "완벽한 심리적 분리 — 주말이 온전히 내 회복 시간입니다",
      "D": "건강한 연결 차단 습관으로 본인과 팀 모두의 리듬을 잘 지키고 있습니다.",
      "S": "\"쉴 때는 온전히 쉬고, 일할 때 깊게 몰입한다.\"",
      "L": [
        "동료들에게도 월요일 예약 발송 문화를 자연스럽게 보여 주세요.",
        "주말 아침의 여유를 계속 누리세요.",
        "금요일 퇴근 마감 루틴을 꾸준히 이어 가세요."
      ]
    },
    "zh": {
      "T": "清晰的心理脱钩典范——滋养身心的离线假期",
      "D": "你的作息边界既保护了个人真正回血，也为整个团队示范了健康的职场文化。",
      "S": "“下线休息的时候，我就百分之百真正在休息。”",
      "L": [
        "继续保持“周一9点定时发”善待队友周末的好榜样",
        "好好享受少屏幕清爽惬意的周末早晨",
        "守牢每周五收工仪式的节律感"
      ]
    },
    "ja": {
      "T": "見事な心理的デタッチメント——質の高い休日回復",
      "D": "あなたの境界線は自分自身の休息だけでなくチームの健全な文化づくりにも貢献しています。",
      "S": "「オフの時間は、完全にオフでいる。」",
      "L": [
        "チーム仲間にも優しい月曜朝予約送信の習慣を続ける",
        "スクリーン控えめの穏やかな週末朝を楽しむ",
        "金曜の終業儀式を大切に守り続ける"
      ]
    },
    "de": {
      "T": "Saubere Erholung — echte Offline-Wochenenden gelebt",
      "D": "Deine Grenzen sichern dir tiefe Regeneration und leben gesunde Team-Normen vor.",
      "S": "„Wenn ich frei habe, habe ich wirklich frei.“",
      "L": [
        "Montag-Versandplanung als entspanntes Vorbild beibehalten",
        "Bildschirmarme Wochenend-Morgen genießen",
        "Das Freitags-Feierabend-Ritual treu schützen"
      ]
    },
    "fr": {
      "T": "Vrai détachement psychologique — repos authentique garanti",
      "D": "Vos limites préservent votre récupération et installent des normes saines pour toute l’équipe.",
      "S": "« Quand je coupe, je suis vraiment hors ligne. »",
      "L": [
        "Continuer l’envoi différé du lundi comme bon exemple collectif",
        "Profiter de matinées de week-end légères en écrans",
        "Conserver votre rituel de coupure du vendredi soir"
      ]
    },
    "es": {
      "T": "Desconexión Psicológica Limpia — Descanso Real Fuera de Horario",
      "D": "Tus límites protegen descanso genuino y normas sanas de equipo.",
      "S": "\"Cuando cierro sesión, descanso de verdad.\"",
      "L": [
        "Sigue dando ejemplo programando envíos para el lunes.",
        "Disfruta mañanas de fin de semana lejos de pantallas.",
        "Cuida tu ritual de cierre del viernes."
      ]
    },
    "pt": {
      "T": "Desapego Psicológico Limpo — Descanso Real na Folga",
      "D": "Seus limites protegem recuperação genuína e normas saudáveis no time.",
      "S": "\"Quando desligo, estou realmente fora.\"",
      "L": [
        "Continue dando exemplo com agendamento de envios para segunda.",
        "Curta manhãs de sábado e domingo leves e sem telas.",
        "Proteja seu ritual de fechamento na sexta."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_weekend_email_v1";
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
      window.gtag('event', "weekend_email_boundary_complete", {
        tool_slug: "sunday-work-email-boundary-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/sunday-work-email-boundary-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "sunday-work-email-boundary-plan",
        filename: "dopabrain-sunday-work-email-boundary-plan-card.png",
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
