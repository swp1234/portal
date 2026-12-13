/* Workplace Stress Triage & Decompression Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Workplace Stress Triage & 10-Minute Decompression Reset | DopaBrain",
    "metaDesc": "Free 12-language Workplace Stress Triage tool. Measure 5 daily job-pressure axes locally, separate acute workload spikes from chronic burnout, and build a 10-minute workday reset.",
    "keywords": "workplace stress triage, work stress relief tool, job stress vs burnout, workday decompression protocol, office stress boundary script, dopabrain",
    "kicker": "WORKDAY PRESSURE & 10-MINUTE RESET",
    "heroTitle": "Workplace Stress Triage & Decompression Planner",
    "heroLead": "Carrying work tension into your evening or drowning in competing \"urgent\" pings? Rate 5 workplace friction signals privately to cut low-value pressure and run a 10-minute nervous system shift.",
    "chip1": "5 Work Pressure Axes",
    "chip2": "10m Reset Protocol",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT TODAY’S WORKDAY LOAD (1 = LIGHT, 5 = OVERLOAD)",
    "step1Title": "Which workplace stressors are squeezing your bandwidth most today?",
    "step1Sub": "100% browser-local—nothing about your workplace or team is ever sent to any server.",
    "inputLabel": "Optional: 1 non-urgent task I can defer or clarify today (100% local):",
    "inputPlaceholder": "Example: Moving the optional deck polish to Thursday so I finish the core deliverable calmly",
    "ctaBtn": "Run Stress Triage & Build 10m Reset",
    "resultBadge": "STEP 2 • YOUR WORKDAY STRESS TRIAGE PLAN",
    "noteTitle": "Today’s Protected Scope Decision",
    "meterLabel": "Sustainable Workday Capacity",
    "scriptTitle": "Calm Bandwidth & Priority-Clarification Script",
    "stepsTitle": "3 Moves to Decompress Your Next 10 Minutes",
    "stickyTitle": "Not sure if this is temporary stress or deeper burnout?",
    "stickySub": "Run the Burnout vs. Stress Differential Matrix in 2 minutes",
    "stickyBtn": "Burnout Matrix →",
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
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "직장 스트레스 트리아지 & 10분 퇴근 디컴프레션 | DopaBrain",
    "metaDesc": "끝없는 메신저 알림과 모호한 업무 범위로 퇴근 후에도 머리가 안 쉬나요? 5가지 직장 압박 축을 로컬에서 점검하고 우선순위 대화문과 10분 리셋 루틴을 받으세요.",
    "kicker": "직장 압박 트리아지 & 10분 신경계 전환",
    "heroTitle": "직장 스트레스 트리아지 & 10분 리셋 플래너",
    "heroLead": "모든 일이 다 급하다고 쏟아지거나 퇴근 후에도 업무 긴장이 이어지나요? 5가지 직장 스트레스 축을 비공개로 점검해 우선순위를 정리하고 10분 만에 스위치를 끄세요.",
    "chip1": "5가지 직장 압박 축",
    "chip2": "10분 전환 루틴",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 오늘의 업무 부하 점검 (1 = 여유, 5 = 한계 초과)",
    "step1Title": "오늘 내 집중력과 에너지를 가장 크게 갉아먹은 요소는 무엇인가요?",
    "step1Sub": "모든 선택은 내 브라우저 안에서만 계산되며 외부로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 당장 뒤로 미루거나 범위를 조율할 업무 1가지 (100% 로컬):",
    "ctaBtn": "업무 스트레스 트리아지 & 10분 리셋 생성",
    "resultBadge": "2단계 • 오늘의 직장 스트레스 트리아지 플랜",
    "noteTitle": "오늘 보호하기로 정한 나의 업무 범위",
    "meterLabel": "지속 가능한 업무 여력",
    "scriptTitle": "상사·동료에게 우선순위를 차분히 조율하는 문장",
    "stepsTitle": "지금 10분 안에 긴장을 내리는 3단계 리셋",
    "stickyTitle": "단순 스트레스인지 만성 번아웃인지 헷갈리나요?",
    "stickySub": "번아웃 vs 스트레스 감별 매트릭스로 2분 만에 확인하세요",
    "stickyBtn": "번아웃 감별 →",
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
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "title": "职场压力分级与10分钟减压器 | DopaBrain",
    "heroTitle": "职场压力分级器",
    "ctaBtn": "生成10分钟减压方案",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "職場ストレス・トリアージ（10分切替） | DopaBrain",
    "heroTitle": "職場ストレス・トリアージ",
    "ctaBtn": "10分リセットを作成",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Triaje de Estrés Laboral y Pausa de Descompresión de 10 Minutos | DopaBrain",
    "metaDesc": "¿Llevas la tensión laboral a la noche? Mide 5 ejes de presión laboral en local, distingue estrés agudo de burnout y crea una descompresión de 10 minutos.",
    "keywords": "triaje estrés laboral, alivio estrés trabajo, descompresión laboral 10 minutos, límites oficina, dopabrain",
    "kicker": "PRESIÓN LABORAL • REINICIO DE 10 MINUTOS",
    "heroTitle": "Triaje de Estrés Laboral y Planificador de Descompresión",
    "heroLead": "¿Sigues tenso tras cerrar la jornada o rodeado de mensajes \"urgentes\"? Evalúa 5 señales de fricción en privado para recortar presión y activar un reinicio de 10 minutos.",
    "chip1": "5 Ejes de Presión",
    "chip2": "Protocolo de 10 Min",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • EVALÚA LA CARGA DE HOY (1 = LIGERA, 5 = SOBRECARGA)",
    "step1Title": "¿Qué factores laborales están consumiendo más tu capacidad hoy?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: 1 tarea no urgente que puedo posponer o aclarar hoy (100% local):",
    "inputPlaceholder": "Ej.: Mover la revisión opcional al jueves para cerrar el entregable principal con calma",
    "ctaBtn": "Hacer Triaje y Crear Reinicio de 10 Min",
    "resultBadge": "PASO 2 • TU PLAN DE TRIAJE DE ESTRÉS LABORAL",
    "noteTitle": "Decisión de Alcance Protegido Hoy",
    "meterLabel": "Capacidad Laboral Sostenible",
    "scriptTitle": "Frase Serena para Aclarar Prioridades",
    "stepsTitle": "3 Pasos para Descomprimir tus Próximos 10 Minutos",
    "stickyTitle": "¿No sabes si es estrés puntual o burnout más profundo?",
    "stickySub": "Haz la Matriz Burnout vs. Estrés en 2 minutos",
    "stickyBtn": "Matriz Burnout →",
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
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
  },
  "pt": {
    "title": "Triagem de Estresse no Trabalho e Pausa de 10 Minutos | DopaBrain",
    "metaDesc": "Levando tensão do trabalho para a noite? Meça 5 eixos de pressão no navegador, separe sobrecarga aguda de burnout e monte uma pausa de 10 minutos.",
    "keywords": "triagem estresse trabalho, alívio pressão laboral, descompressão 10 minutos, limites trabalho, dopabrain",
    "kicker": "PRESSÃO DIÁRIA • RESET DE 10 MINUTOS",
    "heroTitle": "Triagem de Estresse no Trabalho e Plano de Descompressão",
    "heroLead": "Levando tensão do expediente para a noite ou cercado por alertas \"urgentes\"? Avalie 5 sinais de atrito em sigilo para cortar pressões extras e ativar um reset de 10 minutos.",
    "chip1": "5 Eixos de Pressão",
    "chip2": "Protocolo 10 Min",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE A CARGA DE HOJE (1 = LEVE, 5 = SOBRECARGA)",
    "step1Title": "Quais estressores do trabalho mais consomem sua energia hoje?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: 1 tarefa não urgente que posso adiar ou alinhar hoje (100% local):",
    "inputPlaceholder": "Ex.: Passar o ajuste opcional para quinta e fechar o principal com calma",
    "ctaBtn": "Fazer Triagem e Criar Pausa de 10 Min",
    "resultBadge": "PASSO 2 • SEU PLANO DE TRIAGEM DE ESTRESSE LABORAL",
    "noteTitle": "Decisão de Escopo Protegido Hoje",
    "meterLabel": "Capacidade Sustentável de Trabalho",
    "scriptTitle": "Fala Calma para Alinhar Prioridades",
    "stepsTitle": "3 Passos para Descomprimir Seus Próximos 10 Minutos",
    "stickyTitle": "Em dúvida se é estresse passageiro ou burnout mais fundo?",
    "stickySub": "Faça a Matriz Burnout vs. Estresse em 2 minutos",
    "stickyBtn": "Matriz Burnout →",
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
    "savedCard": "Cartão PNG 1080×1920 salvo!"
  },
  "de": {
    "title": "Arbeitsstress-Triage & 10-Min-Reset | DopaBrain",
    "heroTitle": "Arbeitsstress-Triage",
    "ctaBtn": "10-Min-Reset erstellen",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Triage du Stress au Travail (Reset 10m) | DopaBrain",
    "heroTitle": "Triage Stress Professionnel",
    "ctaBtn": "Créer mon reset 10 min",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Триаж рабочего стресса (сброс 10 мин) | DopaBrain",
    "heroTitle": "Триаж рабочего стресса",
    "ctaBtn": "Создать план на 10 мин",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "वर्कप्लेस स्ट्रेस ट्राइएज (10-मिनट रीसेट) | DopaBrain",
    "heroTitle": "वर्कप्लेस स्ट्रेस ट्राइएज",
    "ctaBtn": "10-मिनट प्लान बनाएँ",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Triase Stres Kerja & Reset 10 Menit | DopaBrain",
    "heroTitle": "Triase Stres Kerja",
    "ctaBtn": "Buat Reset 10 Menit",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "İş Stresi Triyajı ve 10 Dk Sıfırlama | DopaBrain",
    "heroTitle": "İş Stresi Triyajı",
    "ctaBtn": "10 Dk Plan Oluştur",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "urgency_pings",
    "en": "Constant Context Switching — Slack, email & ad-hoc \"quick\" pings breaking deep focus",
    "ko": "끊임없는 알림 전환 — 메신저·메일·갑작스런 요청으로 깊은 몰입이 계속 끊김",
    "zh": "持续上下文切换 — 聊天、邮件和“顺便问一下”不断打碎深度专注",
    "ja": "絶え間ない割り込み — チャット・メール・「ちょっと相談」が集中を分断",
    "de": "Dauer-Kontextwechsel — Slack, E-Mails & „kurze“ Pings zerreißen den Fokus",
    "fr": "Changements de contexte incessants — Slack, e-mails et pings qui brisent le focus",
    "es": "Cambios Constantes de Contexto — Mensajes y pedidos \"rápidos\" que cortan el foco profundo",
    "pt": "Troca Constante de Contexto — Mensagens, e-mails e \"rapidinhos\" quebrando o foco fundo"
  },
  {
    "id": "scope_fog",
    "en": "Unclear Priorities — Everything labeled high priority with no clear trade-off",
    "ko": "모호한 우선순위 — 무엇을 먼저 버려야 할지 기준 없이 모든 일이 급함",
    "zh": "优先级迷雾 — 件事都标着最高优先级，却没人说清该延后哪件",
    "ja": "優先順位の霧 — 全部が最優先とされトレードオフが不明確",
    "de": "Unklare Prioritäten — Alles gilt als dringend ohne klare Abwägung",
    "fr": "Priorités floues — Tout est marqué urgent sans arbitrage clair",
    "es": "Prioridades Confusas — Todo marcado como urgente sin criterios claros de renuncia",
    "pt": "Prioridades Confusas — Tudo marcado como alta prioridade sem troca clara"
  },
  {
    "id": "boundary_bleed",
    "en": "After-Hours Spillover — Checking messages late or replaying work talks at night",
    "ko": "퇴근 경계 붕괴 — 저녁·주말에도 업무 알림을 보거나 머릿속으로 계속 복기함",
    "zh": "下班后渗漏 — 深夜还在刷工作消息或在脑中反复回放会议",
    "ja": "業務時間外への流出 — 夜遅くまで連絡確認や会議の反省を繰り返す",
    "de": "Feierabend-Überlauf — Spät noch Nachrichten prüfen oder Gespräche wälzen",
    "fr": "Débordement hors horaires — Vérifier les messages tard ou rejouer les réunions",
    "es": "Desborde Fuera de Horario — Revisar mensajes tarde o repasar reuniones en la noche",
    "pt": "Transbordamento Pós-Horário — Checar mensagens à noite ou repassar reuniões na cabeça"
  },
  {
    "id": "control_gap",
    "en": "High Responsibility, Low Control — Tight deadlines without matching authority or support",
    "ko": "높은 책임·낮은 통제권 — 권한이나 지원은 부족한데 마감 압박만 큼",
    "zh": "高责任低掌控 — 死线极紧却缺少匹配的权限或资源支持",
    "ja": "高責任・低裁量 — 厳しい締切に対して権限やサポートが不足",
    "de": "Hohe Verantwortung, wenig Kontrolle — Enge Fristen ohne passenden Spielraum",
    "fr": "Forte responsabilité, faible marge — Délais serrés sans soutien adapté",
    "es": "Mucha Responsabilidad, Poco Control — Plazos ajustados sin autoridad ni apoyo acorde",
    "pt": "Alta Responsabilidade, Baixo Controle — Prazos curtos sem autonomia ou apoio compatível"
  },
  {
    "id": "recovery_debt",
    "en": "Skipped Micro-Breaks — Working straight through lunch with stiff shoulders & shallow breath",
    "ko": "휴식 부채 누적 — 점심·쉬는 시간 없이 내리 달려 어깨 결림과 두통이 쌓임",
    "zh": "跳过微休息 — 连午饭都在工位硬扛，双肩僵硬、呼吸浅短",
    "ja": "小休憩スキップ — 昼休みも働き続け肩が固まり呼吸が浅い",
    "de": "Ausgelassene Mikropausen — Ohne Pause durcharbeiten mit steifen Schultern",
    "fr": "Micro-pauses sautées — Travailler d’une traite épaules tendues et souffle court",
    "es": "Sin Micropausas — Trabajar de corrido sin almorzar bien, con hombros tensos y poca respiración",
    "pt": "Pausas Puladas — Trabalhar direto sem almoço tranquilo, ombros tensos e respiração curta"
  }
];
  var TIERS = {
  "low": {
    "enT": "Red-Zone Overload — Cut Scope Today & Close the Stress Cycle",
    "koT": "적색 과부하 구간 — 오늘 범위를 자르고 스트레스 회로를 닫으세요",
    "enD": "Trying to sprint harder at red-zone load lowers output quality and accelerates burnout. Force a clean priority trade-off today and run a physical 10-minute shutdown ritual.",
    "koD": "과부하 상태에서 무리하게 버티면 집중력과 판단력이 급락합니다. 오늘 당장 우선순위 트레이드오프를 요청하고 10분 물리적 퇴근 의식으로 회로를 끊으세요.",
    "enS": "\"To deliver [Project A] at high quality by Friday, I will need to move [Task B] to early next week—which priority should take the lead?\"",
    "koS": "\"[A 업무]를 금요일까지 완성도 있게 마무리하려면 [B 업무]는 다음 주 초로 조정해야 할 것 같습니다. 두 가지 중 어느 쪽을 우선순위로 둘까요?\"",
    "enL": [
      "Mute non-critical notifications for 60 minutes and finish ONLY 1 visible milestone.",
      "At clock-out, write tomorrow’s top 2 items on paper, close the laptop, and walk outside for 10 minutes.",
      "Do 60 seconds of shoulder drops + long exhales before entering home mode."
    ],
    "koL": [
      "60분간 비필수 알림을 끄고 눈에 보이는 핵심 마일스톤 단 1개만 끝내세요.",
      "퇴근 시 내일 할 핵심 2가지를 종이에 적은 뒤 노트북을 덮고 10분간 바깥 공기를 쐬세요.",
      "집 모드에 들어가기 전 60초간 어깨 이완과 긴 날숨 호흡으로 업무 모드를 종료하세요."
    ],
    "zhT": "红区过载 — 今天立刻砍范围，并走完 10 分钟生理下班收尾",
    "zhD": "在红区继续硬冲只会拉低质量并加速倦怠。今天必须明确优先级置换，并做一次 10 分钟躯体下班切换。",
    "zhS": "“为了在周五前高质量交付[项目 A]，我需要把[任务 B]挪到下周初——请问哪一项作为首要优先级？”",
    "zhL": [
      "静音非关键通知 60 分钟，今天只先拿下 1 个可见里程碑。",
      "下班时在纸上写好明天最核心的 2 件事，合上电脑出门走 10 分钟。",
      "切入居家模式前花 60 秒松沉双肩并长呼气。"
    ],
    "jaT": "レッドゾーン過負荷 — 今日すぐ範囲を絞り10分の退勤儀式で区切る",
    "jaD": "限界負荷で無理に走ると品質が落ち燃え尽きが加速します。優先順位のトレードオフを明確にし、身体から仕事を閉じましょう。",
    "jaS": "「金曜までに[案件A]を高品質で仕上げるため、[タスクB]は来週頭へ移す必要があります。どちらを最優先にしましょうか？」",
    "jaL": [
      "重要以外の通知を60分オフにし、見える節目1つだけ完了させる。",
      "退勤時に明日の重要2件を紙に書いてPCを閉じ、外を10分歩く。",
      "帰宅モード前に60秒肩を下ろし長く息を吐く。"
    ],
    "deT": "Rotbereich-Überlastung — Umfang heute kürzen & Stresszyklus schließen",
    "deD": "Im roten Bereich noch schneller zu sprinten senkt die Qualität und fördert Burnout. Kläre heute einen echten Trade-off und schließe körperlich ab.",
    "deS": "„Um [Projekt A] bis Freitag in hoher Qualität zu liefern, müsste ich [Aufgabe B] auf Anfang nächster Woche verschieben – welche Priorität führt?“",
    "deL": [
      "Unwichtige Pings 60 Minuten stummen und NUR 1 sichtbaren Meilenstein beenden.",
      "Zum Feierabend die Top-2 für morgen notieren, Laptop schließen, 10 Min. rausgehen.",
      "60 Sekunden Schultern fallen lassen + lang ausatmen vor dem Privatmodus."
    ],
    "frT": "Surcharge zone rouge — Réduisez le périmètre aujourd’hui et clôturez le stress",
    "frD": "Accélérer en zone rouge dégrade la qualité et mène au burn-out. Arbitrez clairement aujourd’hui et faites un rituel physique de sortie de 10 min.",
    "frS": "« Pour livrer [Projet A] à haut niveau d’ici vendredi, il faudra déplacer [Tâche B] en début de semaine prochaine : quelle priorité passe en premier ? »",
    "frL": [
      "Coupez les notifications non critiques 60 min et bouclez UN seul jalon visible.",
      "En fin de journée, notez vos 2 priorités de demain, fermez l’ordi et marchez 10 min.",
      "Relâchez les épaules 60s avec de longues expirations avant la soirée."
    ],
    "esT": "Sobrecarga Zona Roja — Recorta Alcance Hoy y Cierra el Ciclo de Estrés",
    "esD": "Acelerar más en sobrecarga roja baja la calidad y acelera el agotamiento. Negocia un trueque claro de prioridades hoy y realiza un cierre físico de 10 minutos.",
    "esS": "\"Para entregar [Proyecto A] con calidad el viernes, necesito mover [Tarea B] al inicio de la próxima semana. ¿Qué prioridad lideramos primero?\"",
    "esL": [
      "Silencia avisos no críticos 60 minutos y termina SOLO 1 hito visible.",
      "Al cerrar, anota los 2 pendientes clave de mañana, cierra la laptop y camina 10 minutos afuera.",
      "Haz 60 segundos de soltar hombros y exhalaciones largas antes de pasar al modo hogar."
    ],
    "ptT": "Sobrecarga Zona Vermelha — Corte Escopo Hoje e Feche o Ciclo de Estresse",
    "ptD": "Correr ainda mais em zona vermelha derruba a qualidade e acelera o burnout. Negocie hoje uma troca clara de prioridades e faça um ritual físico de fechamento de 10 minutos.",
    "ptS": "\"Para entregar o [Projeto A] com qualidade até sexta, precisarei mover a [Tarefa B] para o início da próxima semana — qual prioridade segue na frente?\"",
    "ptL": [
      "Silencie avisos não críticos por 60 minutos e finalize APENAS 1 marco visível.",
      "Ao encerrar, anote os 2 focos de amanhã no papel, feche o notebook e caminhe 10 minutos fora.",
      "Faça 60 segundos soltando os ombros e exalando longo antes de entrar no modo casa."
    ]
  },
  "mid": {
    "enT": "Yellow-Zone Friction — Batch Pings & Protect One 90-Min Block",
    "koT": "황색 마찰 구간 — 알림을 묶고 90분 집중 블록 1개를 잠그세요",
    "enD": "Your workload is manageable once fragmentation stops. Batching communication into 2–3 check windows immediately cuts cognitive fatigue by half.",
    "koD": "업무량 자체보다 잦은 끊김이 피로의 주범입니다. 메신저 확인을 하루 2~3회로 묶고 90분 집중 블록을 확보하면 체감 스트레스가 크게 줄어듭니다.",
    "enS": "\"I am heads-down in a focus block until 2:30 PM to wrap up the draft—I will reply to messages right after.\"",
    "koS": "\"초안 마무리를 위해 오후 2시 30분까지 집중 블록 진행 중입니다. 마치는 대로 메시지 답변드릴게요.\"",
    "enL": [
      "Take a genuine 10-minute screen-free break away from your desk mid-afternoon.",
      "Group similar small admin tasks into one 25-minute end-of-day sprint.",
      "Name your exact stop time today and honor it."
    ],
    "koL": [
      "오후 중반 자리를 떠나 화면 없이 10분간 진짜 휴식을 취하세요.",
      "자잘한 행정·답변 업무는 하루 말미 25분 블록에 한 번에 몰아서 처리하세요.",
      "오늘 업무 종료 시각을 미리 정하고 알람이 울리면 깔끔하게 마무리하세요."
    ],
    "zhT": "黄区摩擦 — 批量处理消息并守住 1 个 90 分钟深度块",
    "zhD": "只要停掉碎片打断，当前工作量完全可控。把消息收口到每天 2–3 个时段，认知疲劳立刻减半。",
    "zhS": "“下午 2:30 前我在深度专注块收尾草稿——结束后第一时间统一回复消息。”",
    "zhL": [
      "下午安排一次真正离开工位、远离屏幕的 10 分钟休息。",
      "把琐碎行政杂事打包进下班前 25 分钟一次清完。",
      "现在定下今晚准确停工时间并严格遵守。"
    ],
    "jaT": "イエローゾーン摩擦 — 連絡をまとめ90分集中ブロックを1つ死守",
    "jaD": "分断を止めれば十分回せる業務量です。連絡確認を1日2〜3回にまとめるだけで脳疲労が半減します。",
    "jaS": "「14:30まで資料仕上げの集中ブロックに入ります。終了後すぐにまとめて返信します。」",
    "jaL": [
      "午後にデスクと画面から離れる本物の10分休憩をとる。",
      "細かい事務作業は終業前25分にまとめて片付ける。",
      "今日の終了時刻を今決めてそのまま守る。"
    ],
    "deT": "Gelbbereich-Reibung — Pings bündeln & einen 90-Min-Block schützen",
    "deD": "Dein Pensum ist machbar, sobald die Zerfaserung endet. Kommunikation in 2–3 Fenster bündeln halbiert mentale Erschöpfung.",
    "deS": "„Ich bin bis 14:30 Uhr im Fokusblock für den Entwurf – danach melde ich mich direkt zurück.“",
    "deL": [
      "Nachmittags eine echte 10-Minuten-Pause ohne Bildschirm weg vom Schreibtisch machen.",
      "Kleine Admin-Aufgaben in einen 25-Minuten-Sprint am Tagesende packen.",
      "Deine exakte Feierabendzeit heute festlegen und einhalten."
    ],
    "frT": "Friction zone jaune — Groupez les messages et protégez un bloc de 90 min",
    "frD": "Votre charge reste gérable une fois la fragmentation stoppée. Grouper vos messages sur 2–3 créneaux divise vite la fatigue par deux.",
    "frS": "« Je suis en bloc de concentration jusqu’à 14h30 pour boucler le brouillon, je réponds juste après. »",
    "frL": [
      "Prenez une vraie pause de 10 minutes sans écran loin du bureau l’après-midi.",
      "Regroupez les petites tâches admin en un sprint de 25 min en fin de journée.",
      "Fixez votre heure exacte de fin aujourd’hui et tenez-la."
    ],
    "esT": "Fricción Zona Amarilla — Agrupa Mensajes y Protege un Bloque de 90 Min",
    "esD": "Tu carga es manejable en cuanto detienes la fragmentación. Revisar mensajes en 2–3 ventanas al día reduce la fatiga mental a la mitad.",
    "esS": "\"Estoy en bloque de concentración hasta las 14:30 cerrando el borrador; respondo mensajes justo al terminar.\"",
    "esL": [
      "Toma una pausa real de 10 minutos lejos de pantallas a mitad de la tarde.",
      "Agrupa tareas administrativas menores en un sprint de 25 minutos al final del día.",
      "Define tu hora exacta de salida hoy y respétala."
    ],
    "ptT": "Atrito Zona Amarela — Agrupe Mensagens e Proteja 1 Bloco de 90 Min",
    "ptD": "Sua carga é administrável assim que para a fragmentação. Conferir mensagens em 2–3 janelas corta o cansaço mental pela metade.",
    "ptS": "\"Estou em bloco de foco até 14h30 fechando o rascunho — respondo as mensagens logo em seguida.\"",
    "ptL": [
      "Faça uma pausa real de 10 minutos longe da tela e da mesa à tarde.",
      "Junte pequenas tarefas administrativas em um sprint de 25 minutos no fim do dia.",
      "Defina sua hora exata de parar hoje e honre esse limite."
    ]
  },
  "high": {
    "enT": "Green-Zone Sustainable Pace — Lock In Your Winning Habits",
    "koT": "녹색 지속 가능 페이스 — 현재의 건강한 업무 리듬을 고정하세요",
    "enD": "Your workday boundaries and pacing are supporting clear execution without burnout spillover. Keep your micro-breaks and clear shutdown cue steady.",
    "koD": "업무 경계와 리듬이 안정적으로 유지되고 있습니다. 바쁜 시즌이 와도 무너지지 않도록 지금의 작은 휴식과 퇴근 신호를 루틴으로 고정하세요.",
    "enS": "\"I have room to support this cleanly—let us confirm the exact deliverable and timeline up front.\"",
    "koS": "\"여유 있게 지원 가능합니다—시작 전에 목표 산출물과 일정만 명확히 맞춰두고 진행하죠.\"",
    "enL": [
      "Keep protecting one deep-work morning block before checking inbox noise.",
      "Maintain a 5-minute physical transition between work and personal time.",
      "Check in weekly before minor scope creep compounds."
    ],
    "koL": [
      "메일함 열기 전 오전 핵심 집중 블록 1개를 계속 지켜주세요.",
      "업무와 개인 시간 사이 5분 물리적 전환 습관을 유지하세요.",
      "작은 업무 확장이 쌓이기 전에 주 1회 부하를 가볍게 점검하세요."
    ],
    "zhT": "绿区可持续配速 — 锁牢你的高效好习惯",
    "zhD": "你的工作边界与节奏正在支撑稳定输出且无倦怠溢出，继续保持微休息与清晰收尾。",
    "zhS": "“我这边有余量稳妥支持这项任务——我们先对齐清楚交付标准和时间节点。”",
    "zhL": [
      "继续在查看收件箱前守住早晨 1 个深度专注块。",
      "保持工作与生活间 5 分钟的物理切换动作。",
      "每周复盘一次，在范围蔓延扩大前及时对齐。"
    ],
    "jaT": "グリーンゾーン持続ペース — 好調な習慣をしっかり固定",
    "jaD": "業務境界とペース配分が機能し、燃え尽きなく成果を出せています。小休憩と終了合図を保ちましょう。",
    "jaS": "「しっかり対応できる余力があります。最初に成果物とスケジュールを明確に揃えましょう。」",
    "jaL": [
      "朝のメール確認前に深い集中ブロックを1つ守り続ける。",
      "仕事と私生活の5分切替ルーティンを維持する。",
      "小さな範囲膨張が積もる前に週1回軽く点検する。"
    ],
    "deT": "Grünbereich-Tempo — Deine starken Gewohnheiten halten",
    "deD": "Deine Grenzen und dein Takt tragen saubere Leistung ohne Burnout-Überlauf.",
    "deS": "„Ich habe Kapazität dafür – lass uns kurz das genaue Ergebnis und den Zeitplan festzurren.“",
    "deL": [
      "Morgens weiter einen Fokusblock vor dem Postfach schützen.",
      "Den 5-Minuten-Übergang zwischen Job und Freizeit pflegen.",
      "Wöchentlich kurz prüfen, bevor Scope Creep anwächst."
    ],
    "frT": "Rythme durable zone verte — Verrouillez vos bonnes habitudes",
    "frD": "Vos limites et votre allure soutiennent une exécution claire sans débordement.",
    "frS": "« J’ai la marge pour bien accompagner cela : confirmons d’emblée le livrable et l’échéance. »",
    "frL": [
      "Protégez chaque matin un bloc de travail profond avant vos e-mails.",
      "Maintenez votre sas physique de 5 minutes en fin de journée.",
      "Faites un point hebdomadaire avant que le périmètre ne dérive."
    ],
    "esT": "Ritmo Sostenible Zona Verde — Fija tus Buenos Hábitos Actuales",
    "esD": "Tus límites y ritmo sostienen una ejecución clara sin desborde de burnout. Mantén micropausas y tu señal de cierre.",
    "esS": "\"Tengo margen para apoyar esto con claridad: confirmemos el entregable exacto y las fechas antes de empezar.\"",
    "esL": [
      "Sigue protegiendo un bloque matinal de foco profundo antes del correo.",
      "Mantén una transición física de 5 minutos entre trabajo y vida personal.",
      "Revisa tu carga semanalmente antes de que pequeños extras se acumulen."
    ],
    "ptT": "Ritmo Sustentável Zona Verde — Trave Seus Bons Hábitos Atuais",
    "ptD": "Seus limites e cadência sustentam execução limpa sem transbordamento. Mantenha micropausas e sinal claro de fim de expediente.",
    "ptS": "\"Tenho espaço para apoiar isso bem — vamos alinhar entregável exato e prazo logo no início.\"",
    "ptL": [
      "Continue protegendo um bloco matinal de trabalho profundo antes dos e-mails.",
      "Mantenha uma transição física de 5 minutos entre trabalho e descanso.",
      "Revise a carga semanalmente antes que pequenos acréscimos se somem."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_work_stress_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "workplace_stress_complete", {
        tool_slug: "workplace-stress-triage",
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
      var lk = locKey(); lbl.textContent = ax[lk] || ax.en;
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
    var lk = locKey();

    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;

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
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/workplace-stress-triage.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "workplace-stress-triage",
        filename: 'dopabrain-workplace-stress-triage-card.png',
        badge: "WORKDAY PRESSURE & 10-MINUTE RESET",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#0ea5e9",
        accent2: "#14b8a6"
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
