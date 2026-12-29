(() => {
  "use strict";

  const rooms = {
    audhd: {
      en: ["AuDHD", "Explore experiences that can overlap between autism and ADHD."],
      es: ["AuDHD", "Explora experiencias que pueden coincidir entre autismo y TDAH."],
      fr: ["AuDHD", "Découvrir les expériences qui peuvent se recouper entre autisme et TDAH."],
      hi: ["AuDHD", "ऑटिज़्म और ADHD से जुड़े हो सकने वाले अनुभवों को जानें।"],
      ar: ["AuDHD", "استكشف التجارب التي قد تتداخل بين التوحّد واضطراب ADHD."]
    },
    adhd: {
      en: ["ADHD / TDAH", "Exchange experiences around attention, energy and organisation."],
      es: ["TDAH / ADHD", "Comparte experiencias sobre atención, energía y organización."],
      fr: ["TDAH", "Échanger autour de l’attention, de l’énergie et de l’organisation."],
      hi: ["ADHD", "ध्यान, ऊर्जा और संगठन से जुड़े अनुभव साझा करें।"],
      ar: ["ADHD", "تبادل التجارب المتعلقة بالانتباه والطاقة والتنظيم."]
    },
    autism: {
      en: ["Autism", "Talk about sensory experiences, communication, routines and interests."],
      es: ["Autismo", "Habla sobre experiencias sensoriales, comunicación, rutinas e intereses."],
      fr: ["Autisme", "Parler des expériences sensorielles, de la communication, des routines et des centres d’intérêt."],
      hi: ["ऑटिज़्म", "संवेदी अनुभवों, संवाद, दिनचर्या और रुचियों पर बात करें।"],
      ar: ["التوحّد", "تحدث عن التجارب الحسية والتواصل والروتين والاهتمامات."]
    },
    gifted: {
      en: ["Giftedness", "Share learning experiences, interests and educational challenges."],
      es: ["Altas capacidades", "Comparte experiencias de aprendizaje, intereses y retos educativos."],
      fr: ["Haut potentiel", "Partager des expériences d’apprentissage, des centres d’intérêt et des défis scolaires."],
      hi: ["उच्च क्षमताएँ", "सीखने के अनुभव, रुचियाँ और शैक्षिक चुनौतियाँ साझा करें।"],
      ar: ["القدرات العالية", "شارك تجارب التعلّم والاهتمامات والتحديات التعليمية."]
    },
    general: {
      en: ["General", "Meet the community and talk about everyday life."],
      es: ["General", "Conoce a la comunidad y habla sobre el día a día."],
      fr: ["Général", "Faire connaissance et parler du quotidien."],
      hi: ["सामान्य", "समुदाय से मिलें और रोज़मर्रा की ज़िंदगी पर बात करें।"],
      ar: ["عام", "تعرّف إلى المجتمع وتحدث عن الحياة اليومية."]
    }
  };

  const copy = {
    en: {
      home:"Home", audhd:"AuDHD", adhd:"ADHD / TDAH", back:"All rooms", community:"COMMUNITY",
      planned:"A moderated community", rooms:"ROOMS", autism:"Autism", gifted:"Giftedness", general:"General",
      privateGroups:"Private groups", privateNote:"Private messages are not available. Room posts are reviewed before publication.",
      plannedStatus:"Review first", backToHub:"← Back to chat home", roomLabel:"COMMUNITY ROOM",
      notOpen:"Moderated posting", languageChannels:"LANGUAGE SPACES", chooseLanguage:"Choose a language",
      fiveLanguages:"5 languages", roomBeingPrepared:"MODERATED COMMUNITY ROOM", nothingHere:"No approved messages yet.",
      emptyDescription:"Messages are reviewed before they appear to everyone.", previewOnly:"Posts require moderator approval",
      safetyTitle:"Your safety comes first.",
      safetyText:"Messages appear only after moderator approval. There are no private messages or file uploads. Never share personal information.",
      footer:"Community posts are moderated. Private messages and file uploads are disabled.",
      selected:"Selected", channelPending:"Posts in this language are reviewed before appearing.",
      messageAreaEyebrow:"ROOM CONVERSATION", messagesHeading:"Messages",
      messagesIntro:"New posts are checked by a trusted moderator before everyone can see them.",
      refreshMessages:"Refresh", writeMessage:"Write a message",
      messagePlaceholder:"Keep it kind. Do not share personal details or links.",
      messageRules:"Up to 700 characters. No links, email addresses, private details or insults. New messages wait for review.",
      sendForReview:"Send for review", chatNotReady:"The chat database is not installed yet. A project owner needs to run supabase-schema.sql in Supabase SQL Editor.",
      chatLoadError:"Messages could not be loaded. Please try again.",
      chatEmpty:"No approved messages in this language yet. You can start a post for review.",
      chatLoading:"Loading messages...", messageSubmitted:"Your message was sent for review. It will appear after approval.",
      messageSendError:"Could not send this message. Check the community rules and try again.",
      messagePending:"Waiting for moderator review", reportMessage:"Report",
      reportReasonLabel:"Why are you reporting this message?",
      reportReasonPersonal:"Personal information", reportReasonBullying:"Bullying or unkind behaviour",
      reportReasonSpam:"Spam or unsafe content", reportReasonOther:"Other concern",
      reportDetailsLabel:"More details (optional)", reportSubmit:"Send report", reportCancel:"Cancel",
      reportSent:"Report sent to the moderators.", reportAlready:"You have already reported this message.",
      reportError:"Could not send the report. Please try again.",
      moderationEyebrow:"TRUSTED ADULT MODERATION", moderationTitle:"Messages awaiting review",
      moderationEmpty:"No messages are waiting for review.", moderationError:"The moderation queue could not be loaded.",
      approve:"Approve", reject:"Reject", reportsTitle:"Reported messages", reportsEmpty:"No open reports.",
      reportFor:"Report reason", markReviewed:"Mark reviewed", reviewed:"Report marked as reviewed.",
      moderationSaved:"Review saved.", moderationSaveError:"Could not save this decision.",
      roomUnknown:"This room could not be found.", messageCount:"characters"
    },
    es: {
      home:"Inicio", audhd:"AuDHD", adhd:"TDAH / ADHD", back:"Todas las salas", community:"COMUNIDAD",
      planned:"Comunidad moderada", rooms:"SALAS", autism:"Autismo", gifted:"Altas capacidades", general:"General",
      privateGroups:"Grupos privados", privateNote:"Los mensajes privados no están disponibles. Las publicaciones se revisan antes de mostrarse.",
      plannedStatus:"Con revisión", backToHub:"← Volver al inicio del chat", roomLabel:"SALA DE LA COMUNIDAD",
      notOpen:"Publicaciones moderadas", languageChannels:"ESPACIOS POR IDIOMA", chooseLanguage:"Elige un idioma",
      fiveLanguages:"5 idiomas", roomBeingPrepared:"SALA COMUNITARIA MODERADA", nothingHere:"Todavía no hay mensajes aprobados.",
      emptyDescription:"Los mensajes se revisan antes de mostrarse a todo el mundo.", previewOnly:"Las publicaciones necesitan aprobación",
      safetyTitle:"Tu seguridad es lo primero.",
      safetyText:"Los mensajes solo aparecen después de que los apruebe una persona moderadora. No hay mensajes privados ni archivos. Nunca compartas datos personales.",
      footer:"Las publicaciones se moderan. Los mensajes privados y los archivos están desactivados.",
      selected:"Seleccionado", channelPending:"Los mensajes de este idioma se revisan antes de publicarse.",
      messageAreaEyebrow:"CONVERSACIÓN DE LA SALA", messagesHeading:"Mensajes",
      messagesIntro:"Una persona adulta de confianza revisará las publicaciones antes de que las vea todo el mundo.",
      refreshMessages:"Actualizar", writeMessage:"Escribe un mensaje",
      messagePlaceholder:"Sé amable. No compartas datos personales ni enlaces.",
      messageRules:"Máximo 700 caracteres. Sin enlaces, correos, datos privados ni insultos. Los mensajes nuevos esperan revisión.",
      sendForReview:"Enviar para revisión", chatNotReady:"La base de datos del chat aún no está instalada. La persona responsable del proyecto debe ejecutar supabase-schema.sql en el Editor SQL de Supabase.",
      chatLoadError:"No se han podido cargar los mensajes. Inténtalo de nuevo.",
      chatEmpty:"Todavía no hay mensajes aprobados en este idioma. Puedes enviar uno para revisión.",
      chatLoading:"Cargando mensajes...", messageSubmitted:"Tu mensaje se ha enviado para revisión. Aparecerá cuando se apruebe.",
      messageSendError:"No se ha podido enviar el mensaje. Revisa las normas e inténtalo de nuevo.",
      messagePending:"Pendiente de revisión", reportMessage:"Denunciar",
      reportReasonLabel:"¿Por qué denuncias este mensaje?",
      reportReasonPersonal:"Datos personales", reportReasonBullying:"Acoso o comportamiento desagradable",
      reportReasonSpam:"Spam o contenido inseguro", reportReasonOther:"Otro motivo",
      reportDetailsLabel:"Más detalles (opcional)", reportSubmit:"Enviar denuncia", reportCancel:"Cancelar",
      reportSent:"La denuncia se ha enviado a moderación.", reportAlready:"Ya has denunciado este mensaje.",
      reportError:"No se ha podido enviar la denuncia. Inténtalo de nuevo.",
      moderationEyebrow:"MODERACIÓN POR ADULTOS DE CONFIANZA", moderationTitle:"Mensajes pendientes de revisión",
      moderationEmpty:"No hay mensajes pendientes.", moderationError:"No se ha podido cargar la cola de moderación.",
      approve:"Aprobar", reject:"Rechazar", reportsTitle:"Mensajes denunciados", reportsEmpty:"No hay denuncias abiertas.",
      reportFor:"Motivo de la denuncia", markReviewed:"Marcar como revisada", reviewed:"Denuncia marcada como revisada.",
      moderationSaved:"Revisión guardada.", moderationSaveError:"No se ha podido guardar la decisión.",
      roomUnknown:"No se ha encontrado esta sala.", messageCount:"caracteres"
    },
    fr: {
      home:"Accueil", audhd:"AuDHD", adhd:"TDAH", back:"Tous les salons", community:"COMMUNAUTÉ",
      planned:"Communauté modérée", rooms:"SALONS", autism:"Autisme", gifted:"Haut potentiel", general:"Général",
      privateGroups:"Groupes privés", privateNote:"Les messages privés ne sont pas disponibles. Les publications sont vérifiées avant leur affichage.",
      plannedStatus:"Vérification", backToHub:"← Retour à l’accueil du chat", roomLabel:"SALON COMMUNAUTAIRE",
      notOpen:"Publications modérées", languageChannels:"ESPACES LINGUISTIQUES", chooseLanguage:"Choisissez une langue",
      fiveLanguages:"5 langues", roomBeingPrepared:"SALON COMMUNAUTAIRE MODÉRÉ", nothingHere:"Aucun message approuvé pour le moment.",
      emptyDescription:"Les messages sont vérifiés avant d’être visibles par tous.", previewOnly:"Approbation requise",
      safetyTitle:"Votre sécurité passe avant tout.",
      safetyText:"Les messages ne sont visibles qu’après approbation par un modérateur. Pas de messages privés ni de fichiers. Ne partagez jamais d’informations personnelles.",
      footer:"Les publications sont modérées. Les messages privés et les fichiers sont désactivés.",
      selected:"Sélectionné", channelPending:"Les messages dans cette langue sont vérifiés avant publication.",
      messageAreaEyebrow:"CONVERSATION DU SALON", messagesHeading:"Messages",
      messagesIntro:"Un modérateur adulte de confiance vérifie les publications avant leur affichage.",
      refreshMessages:"Actualiser", writeMessage:"Écrire un message",
      messagePlaceholder:"Restez bienveillant. Ne partagez pas de détails personnels ni de liens.",
      messageRules:"700 caractères maximum. Pas de liens, d’e-mails, d’informations privées ou d’insultes. Les nouveaux messages sont vérifiés.",
      sendForReview:"Envoyer pour vérification", chatNotReady:"La base de données du chat n’est pas encore installée. Le responsable du projet doit exécuter supabase-schema.sql dans l’éditeur SQL de Supabase.",
      chatLoadError:"Impossible de charger les messages. Veuillez réessayer.",
      chatEmpty:"Aucun message approuvé dans cette langue pour le moment. Vous pouvez envoyer une publication à vérifier.",
      chatLoading:"Chargement des messages...", messageSubmitted:"Votre message a été envoyé pour vérification. Il apparaîtra après approbation.",
      messageSendError:"Impossible d’envoyer ce message. Vérifiez les règles et réessayez.",
      messagePending:"En attente de vérification", reportMessage:"Signaler",
      reportReasonLabel:"Pourquoi signalez-vous ce message ?",
      reportReasonPersonal:"Informations personnelles", reportReasonBullying:"Harcèlement ou comportement blessant",
      reportReasonSpam:"Spam ou contenu dangereux", reportReasonOther:"Autre problème",
      reportDetailsLabel:"Plus de détails (facultatif)", reportSubmit:"Envoyer le signalement", reportCancel:"Annuler",
      reportSent:"Le signalement a été envoyé aux modérateurs.", reportAlready:"Vous avez déjà signalé ce message.",
      reportError:"Impossible d’envoyer le signalement. Veuillez réessayer.",
      moderationEyebrow:"MODÉRATION PAR UN ADULTE DE CONFIANCE", moderationTitle:"Messages à vérifier",
      moderationEmpty:"Aucun message n’attend de vérification.", moderationError:"Impossible de charger la file de modération.",
      approve:"Approuver", reject:"Refuser", reportsTitle:"Messages signalés", reportsEmpty:"Aucun signalement ouvert.",
      reportFor:"Motif du signalement", markReviewed:"Marquer comme vérifié", reviewed:"Signalement marqué comme vérifié.",
      moderationSaved:"Vérification enregistrée.", moderationSaveError:"Impossible d’enregistrer cette décision.",
      roomUnknown:"Ce salon est introuvable.", messageCount:"caractères"
    },
    hi: {
      home:"होम", audhd:"AuDHD", adhd:"ADHD", back:"सभी कमरे", community:"समुदाय",
      planned:"मॉडरेट किया गया समुदाय", rooms:"कमरे", autism:"ऑटिज़्म", gifted:"उच्च क्षमताएँ", general:"सामान्य",
      privateGroups:"निजी समूह", privateNote:"निजी संदेश उपलब्ध नहीं हैं। पोस्ट सबको दिखने से पहले जाँची जाती हैं।",
      plannedStatus:"जाँच आवश्यक", backToHub:"← चैट होम पर लौटें", roomLabel:"समुदाय कक्ष",
      notOpen:"मॉडरेट की गई पोस्ट", languageChannels:"भाषा के स्थान", chooseLanguage:"भाषा चुनें",
      fiveLanguages:"5 भाषाएँ", roomBeingPrepared:"मॉडरेट किया गया समुदाय कक्ष", nothingHere:"अभी कोई स्वीकृत संदेश नहीं है।",
      emptyDescription:"सभी को दिखने से पहले संदेशों की जाँच की जाती है।", previewOnly:"मॉडरेटर की मंज़ूरी आवश्यक",
      safetyTitle:"आपकी सुरक्षा सबसे पहले है।",
      safetyText:"मॉडरेटर की मंज़ूरी के बाद ही संदेश दिखाई देते हैं। निजी संदेश या फ़ाइल अपलोड उपलब्ध नहीं हैं। निजी जानकारी साझा न करें।",
      footer:"पोस्ट मॉडरेट की जाती हैं। निजी संदेश और फ़ाइल अपलोड बंद हैं।",
      selected:"चयनित", channelPending:"इस भाषा के संदेश प्रकाशित होने से पहले जाँचे जाते हैं।",
      messageAreaEyebrow:"कमरे की बातचीत", messagesHeading:"संदेश",
      messagesIntro:"सभी को दिखने से पहले भरोसेमंद वयस्क मॉडरेटर नई पोस्ट की जाँच करते हैं।",
      refreshMessages:"रीफ़्रेश करें", writeMessage:"संदेश लिखें",
      messagePlaceholder:"सम्मान से लिखें। निजी जानकारी या लिंक साझा न करें।",
      messageRules:"अधिकतम 700 अक्षर। लिंक, ईमेल, निजी विवरण या अपमानजनक शब्द नहीं। नए संदेश जाँच के लिए रुकते हैं।",
      sendForReview:"जाँच के लिए भेजें", chatNotReady:"चैट डेटाबेस अभी तैयार नहीं है। प्रोजेक्ट के मालिक को Supabase SQL Editor में supabase-schema.sql चलाना होगा।",
      chatLoadError:"संदेश लोड नहीं हो सके। फिर कोशिश करें।",
      chatEmpty:"इस भाषा में अभी कोई स्वीकृत संदेश नहीं है। आप जाँच के लिए पोस्ट भेज सकते हैं।",
      chatLoading:"संदेश लोड हो रहे हैं...", messageSubmitted:"आपका संदेश जाँच के लिए भेज दिया गया है। मंज़ूरी के बाद दिखाई देगा।",
      messageSendError:"संदेश नहीं भेजा जा सका। नियम जाँचें और फिर कोशिश करें।",
      messagePending:"जाँच की प्रतीक्षा में", reportMessage:"रिपोर्ट करें",
      reportReasonLabel:"आप इस संदेश की रिपोर्ट क्यों कर रहे हैं?",
      reportReasonPersonal:"निजी जानकारी", reportReasonBullying:"धमकाना या अपमानजनक व्यवहार",
      reportReasonSpam:"स्पैम या असुरक्षित सामग्री", reportReasonOther:"अन्य चिंता",
      reportDetailsLabel:"अधिक जानकारी (वैकल्पिक)", reportSubmit:"रिपोर्ट भेजें", reportCancel:"रद्द करें",
      reportSent:"रिपोर्ट मॉडरेटर को भेज दी गई है।", reportAlready:"आप इस संदेश की रिपोर्ट पहले ही कर चुके हैं।",
      reportError:"रिपोर्ट नहीं भेजी जा सकी। फिर कोशिश करें।",
      moderationEyebrow:"भरोसेमंद वयस्क मॉडरेशन", moderationTitle:"जाँच की प्रतीक्षा में संदेश",
      moderationEmpty:"जाँच के लिए कोई संदेश नहीं है।", moderationError:"मॉडरेशन सूची लोड नहीं हो सकी।",
      approve:"स्वीकृत करें", reject:"अस्वीकार करें", reportsTitle:"रिपोर्ट किए गए संदेश", reportsEmpty:"कोई खुली रिपोर्ट नहीं है।",
      reportFor:"रिपोर्ट का कारण", markReviewed:"जाँचा हुआ चिह्नित करें", reviewed:"रिपोर्ट को जाँचा हुआ चिह्नित किया गया।",
      moderationSaved:"जाँच सहेजी गई।", moderationSaveError:"निर्णय सहेजा नहीं जा सका।",
      roomUnknown:"यह कमरा नहीं मिला।", messageCount:"अक्षर"
    },
    ar: {
      home:"الرئيسية", audhd:"AuDHD", adhd:"ADHD", back:"كل الغرف", community:"المجتمع",
      planned:"مجتمع خاضع للإشراف", rooms:"الغرف", autism:"التوحّد", gifted:"القدرات العالية", general:"عام",
      privateGroups:"مجموعات خاصة", privateNote:"الرسائل الخاصة غير متاحة. تتم مراجعة المنشورات قبل عرضها.",
      plannedStatus:"تحتاج إلى مراجعة", backToHub:"العودة إلى صفحة المحادثة الرئيسية ←", roomLabel:"غرفة مجتمعية",
      notOpen:"منشورات خاضعة للإشراف", languageChannels:"مساحات اللغة", chooseLanguage:"اختر لغة",
      fiveLanguages:"5 لغات", roomBeingPrepared:"غرفة مجتمعية خاضعة للإشراف", nothingHere:"لا توجد رسائل معتمدة بعد.",
      emptyDescription:"تتم مراجعة الرسائل قبل أن يراها الجميع.", previewOnly:"تتطلب المنشورات موافقة المشرف",
      safetyTitle:"سلامتك تأتي أولاً.",
      safetyText:"لا تظهر الرسائل إلا بعد موافقة المشرف. لا توجد رسائل خاصة أو ملفات مرفوعة. لا تشارك معلومات شخصية أبداً.",
      footer:"تخضع المنشورات للإشراف. الرسائل الخاصة ورفع الملفات معطّلان.",
      selected:"محدد", channelPending:"تتم مراجعة الرسائل بهذه اللغة قبل نشرها.",
      messageAreaEyebrow:"محادثة الغرفة", messagesHeading:"الرسائل",
      messagesIntro:"يراجع مشرف بالغ موثوق المنشورات الجديدة قبل أن يراها الجميع.",
      refreshMessages:"تحديث", writeMessage:"اكتب رسالة",
      messagePlaceholder:"اكتب بلطف. لا تشارك تفاصيل شخصية أو روابط.",
      messageRules:"حتى 700 حرف. لا روابط أو عناوين بريد أو تفاصيل خاصة أو إهانات. تنتظر الرسائل الجديدة المراجعة.",
      sendForReview:"إرسال للمراجعة", chatNotReady:"قاعدة بيانات المحادثة غير مثبتة بعد. يجب على مسؤول المشروع تشغيل supabase-schema.sql في محرر SQL في Supabase.",
      chatLoadError:"تعذر تحميل الرسائل. يرجى المحاولة مرة أخرى.",
      chatEmpty:"لا توجد رسائل معتمدة بهذه اللغة بعد. يمكنك إرسال منشور للمراجعة.",
      chatLoading:"جارٍ تحميل الرسائل...", messageSubmitted:"أُرسلت رسالتك للمراجعة. ستظهر بعد الموافقة عليها.",
      messageSendError:"تعذر إرسال الرسالة. تحقق من القواعد وحاول مرة أخرى.",
      messagePending:"بانتظار مراجعة المشرف", reportMessage:"إبلاغ",
      reportReasonLabel:"لماذا تبلغ عن هذه الرسالة؟",
      reportReasonPersonal:"معلومات شخصية", reportReasonBullying:"تنمّر أو سلوك مؤذٍ",
      reportReasonSpam:"رسائل مزعجة أو محتوى غير آمن", reportReasonOther:"سبب آخر",
      reportDetailsLabel:"تفاصيل إضافية (اختياري)", reportSubmit:"إرسال البلاغ", reportCancel:"إلغاء",
      reportSent:"أُرسل البلاغ إلى المشرفين.", reportAlready:"لقد أبلغت عن هذه الرسالة بالفعل.",
      reportError:"تعذر إرسال البلاغ. يرجى المحاولة مرة أخرى.",
      moderationEyebrow:"إشراف بالغ موثوق", moderationTitle:"رسائل بانتظار المراجعة",
      moderationEmpty:"لا توجد رسائل بانتظار المراجعة.", moderationError:"تعذر تحميل قائمة الإشراف.",
      approve:"موافقة", reject:"رفض", reportsTitle:"الرسائل المبلغ عنها", reportsEmpty:"لا توجد بلاغات مفتوحة.",
      reportFor:"سبب البلاغ", markReviewed:"وضع علامة تمت المراجعة", reviewed:"تم وضع علامة تمت المراجعة على البلاغ.",
      moderationSaved:"حُفظت المراجعة.", moderationSaveError:"تعذر حفظ القرار.",
      roomUnknown:"لم يتم العثور على هذه الغرفة.", messageCount:"حرفاً"
    }
  };

  const validLanguages = ["en","es","fr","hi","ar"];
  const params = new URLSearchParams(window.location.search);
  const roomId = params.get("room") || "general";
  const room = rooms[roomId];
  const langSelect = document.getElementById("chatLangSelect");
  const messagesEl = document.getElementById("chatMessages");
  const statusEl = document.getElementById("chatStatus");
  const composer = document.getElementById("chatComposer");
  const input = document.getElementById("chatMessageInput");
  const sendButton = document.getElementById("sendMessageButton");
  const moderatorPanel = document.getElementById("moderatorPanel");
  let language = localStorage.getItem("dm-language") || "en";
  if (!validLanguages.includes(language)) language = "en";
  let client = null;
  let currentUser = null;
  let loading = false;
  let moderatorAccess = false;

  function tr(key) {
    return (copy[language] && copy[language][key]) || copy.en[key] || key;
  }

  function setStatus(message, kind) {
    if (!statusEl) return;
    statusEl.textContent = message || "";
    statusEl.className = "chat-status" + (kind ? " " + kind : "");
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-copy]").forEach(function (el) {
      const key = el.dataset.copy;
      if (tr(key)) el.textContent = tr(key);
    });
    document.querySelectorAll("[data-copy-placeholder]").forEach(function (el) {
      el.placeholder = tr(el.dataset.copyPlaceholder);
    });
    document.querySelectorAll("[data-language]").forEach(function (el) {
      const active = el.dataset.language === language;
      el.classList.toggle("active", active);
      el.setAttribute("aria-pressed", String(active));
    });
    const activeButton = document.querySelector("[data-language].active");
    const notice = document.getElementById("channelNotice");
    if (notice) {
      const languageName = activeButton ? activeButton.textContent.trim().replace(/Review first|Con revisión|Vérification|जाँच आवश्यक|تحتاج إلى مراجعة/g, "").trim() : language;
      notice.textContent = languageName + " · " + tr("channelPending");
    }
    const details = room && (room[language] || room.en);
    const title = document.getElementById("roomTitle");
    const description = document.getElementById("roomDescription");
    if (details && title) title.textContent = details[0];
    if (details && description) description.textContent = details[1];
    if (langSelect) langSelect.value = language;
    updateCounter();
  }

  function updateCounter() {
    const counter = document.getElementById("messageCounter");
    if (counter && input) counter.textContent = input.value.length + "/700";
  }

  function formatDate(value) {
    try {
      return new Intl.DateTimeFormat(language, {dateStyle:"medium",timeStyle:"short"}).format(new Date(value));
    } catch (error) {
      return "";
    }
  }

  function makeText(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = value == null ? "" : String(value);
    return node;
  }

  function renderMessages(rows) {
    if (!messagesEl) return;
    messagesEl.replaceChildren();
    if (!rows || rows.length === 0) {
      messagesEl.appendChild(makeText("p", "chat-empty-state", tr("chatEmpty")));
      return;
    }
    rows.forEach(function (message) {
      const card = document.createElement("article");
      card.className = "room-message-card";
      const head = document.createElement("div");
      head.className = "room-message-head";
      const author = makeText("strong", "room-message-author", message.author_name || "Member");
      const date = makeText("time", "room-message-date", formatDate(message.created_at));
      head.append(author, date);
      if (message.status === "pending") {
        head.appendChild(makeText("span", "message-review-status", tr("messagePending")));
      }
      card.appendChild(head);
      card.appendChild(makeText("p", "room-message-body", message.body));
      if (message.status === "approved" && currentUser && message.user_id !== currentUser.id) {
        const actions = document.createElement("div");
        actions.className = "room-message-actions";
        const reportButton = makeText("button", "message-report-button", tr("reportMessage"));
        reportButton.type = "button";
        reportButton.addEventListener("click", function () {
          openReportForm(message.id, actions);
        });
        actions.appendChild(reportButton);
        card.appendChild(actions);
      }
      messagesEl.appendChild(card);
    });
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  async function loadMessages() {
    if (!client || !currentUser || loading || !room) return;
    loading = true;
    setStatus(tr("chatLoading"));
    try {
      const result = await client.from("chat_messages")
        .select("id,room_id,language,author_name,body,status,created_at,user_id")
        .eq("room_id", roomId)
        .eq("language", language)
        .order("created_at", {ascending:false})
        .limit(60);
      if (result.error) {
        const missing = result.error.code === "42P01" || result.error.code === "PGRST205" || result.error.code === "PGRST204";
        setStatus(missing ? tr("chatNotReady") : tr("chatLoadError"), "error");
        messagesEl.replaceChildren();
        return;
      }
      const rows = (result.data || []).slice().reverse();
      renderMessages(rows);
      setStatus("");
      if (isModerator()) await loadModerationQueue();
    } catch (error) {
      setStatus(tr("chatLoadError"), "error");
    } finally {
      loading = false;
    }
  }

  function isModerator() {
    return moderatorAccess;
  }

  async function checkModeratorAccess() {
    moderatorAccess = false;
    if (!client || !currentUser) {
      setComposerState();
      return false;
    }
    try {
      const result = await client.rpc("is_dm_chat_moderator");
      moderatorAccess = !result.error && result.data === true;
    } catch (error) {
      moderatorAccess = false;
    }
    setComposerState();
    return moderatorAccess;
  }

  function setComposerState() {
    const enabled = !!(client && currentUser);
    if (input) input.disabled = !enabled;
    if (sendButton) sendButton.disabled = !enabled;
    if (moderatorPanel) moderatorPanel.hidden = !isModerator();
  }

  async function sendMessage(event) {
    event.preventDefault();
    if (!client || !currentUser || !room) return;
    const body = input.value.trim();
    if (!body) return;
    if (body.length > 700) return;
    sendButton.disabled = true;
    try {
      const result = await client.from("chat_messages").insert({
        user_id: currentUser.id,
        room_id: roomId,
        language: language,
        body: body
      });
      if (result.error) {
        const message = (result.error.message || "").toLowerCase();
        if (message.includes("wait a moment")) setStatus(message, "error");
        else if (message.includes("links are not allowed")) setStatus(message, "error");
        else if (message.includes("email addresses are not allowed")) setStatus(message, "error");
        else if (result.error.code === "42P01" || result.error.code === "PGRST205") setStatus(tr("chatNotReady"), "error");
        else setStatus(tr("messageSendError"), "error");
        return;
      }
      input.value = "";
      updateCounter();
      await loadMessages();
      setStatus(tr("messageSubmitted"), "success");
    } catch (error) {
      setStatus(tr("messageSendError"), "error");
    } finally {
      sendButton.disabled = !(client && currentUser);
    }
  }

  function openReportForm(messageId, holder) {
    const existing = holder.querySelector(".message-report-form");
    if (existing) {
      existing.remove();
      return;
    }
    const form = document.createElement("form");
    form.className = "message-report-form";
    const label = makeText("label", "", tr("reportReasonLabel"));
    const select = document.createElement("select");
    select.required = true;
    [
      ["personal_info","reportReasonPersonal"],
      ["bullying","reportReasonBullying"],
      ["spam","reportReasonSpam"],
      ["other","reportReasonOther"]
    ].forEach(function (pair) {
      const option = document.createElement("option");
      option.value = pair[0];
      option.textContent = tr(pair[1]);
      select.appendChild(option);
    });
    label.appendChild(select);
    const detailsLabel = makeText("label", "", tr("reportDetailsLabel"));
    const details = document.createElement("textarea");
    details.maxLength = 400;
    details.rows = 2;
    detailsLabel.appendChild(details);
    const actions = document.createElement("div");
    actions.className = "report-form-actions";
    const submit = makeText("button", "report-submit-button", tr("reportSubmit"));
    submit.type = "submit";
    const cancel = makeText("button", "report-cancel-button", tr("reportCancel"));
    cancel.type = "button";
    cancel.addEventListener("click", function () { form.remove(); });
    actions.append(submit, cancel);
    form.append(label, detailsLabel, actions);
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (!client || !currentUser) return;
      submit.disabled = true;
      const result = await client.from("chat_reports").insert({
        message_id: messageId,
        reporter_id: currentUser.id,
        reason: select.value,
        details: details.value.trim() || null
      });
      if (result.error) {
        setStatus(result.error.code === "23505" ? tr("reportAlready") : tr("reportError"), "error");
        submit.disabled = false;
        return;
      }
      form.replaceWith(makeText("p", "report-success-note", tr("reportSent")));
    });
    holder.appendChild(form);
  }

  function renderModerationMessages(rows) {
    const queue = document.getElementById("moderationQueue");
    if (!queue) return;
    queue.replaceChildren();
    if (!rows || rows.length === 0) {
      queue.appendChild(makeText("p", "chat-empty-state", tr("moderationEmpty")));
      return;
    }
    rows.forEach(function (message) {
      const card = document.createElement("article");
      card.className = "moderation-card";
      card.appendChild(makeText("div", "moderation-meta", (message.author_name || "Member") + " · " + message.room_id + " · " + message.language));
      card.appendChild(makeText("p", "room-message-body", message.body));
      const actions = document.createElement("div");
      actions.className = "moderation-actions";
      const approve = makeText("button", "moderation-approve", tr("approve"));
      const reject = makeText("button", "moderation-reject", tr("reject"));
      approve.type = reject.type = "button";
      approve.addEventListener("click", function () { moderateMessage(message.id, "approved"); });
      reject.addEventListener("click", function () { moderateMessage(message.id, "rejected"); });
      actions.append(approve, reject);
      card.appendChild(actions);
      queue.appendChild(card);
    });
  }

  async function moderateMessage(messageId, decision) {
    if (!isModerator()) return;
    const result = await client.from("chat_messages").update({
      status: decision,
      moderated_at: new Date().toISOString(),
      moderated_by: currentUser.id
    }).eq("id", messageId).eq("status", "pending");
    if (result.error) {
      setStatus(tr("moderationSaveError"), "error");
      return;
    }
    setStatus(tr("moderationSaved"), "success");
    await loadMessages();
    await loadModerationQueue();
  }

  async function loadModerationQueue() {
    if (!isModerator() || !client) return;
    const queue = await client.from("chat_messages")
      .select("id,room_id,language,author_name,body,created_at,user_id")
      .eq("status", "pending")
      .order("created_at", {ascending:true})
      .limit(75);
    if (queue.error) {
      setStatus(tr("moderationError"), "error");
      return;
    }
    renderModerationMessages(queue.data || []);
    await loadReports();
  }

  async function loadReports() {
    const target = document.getElementById("moderationReports");
    if (!target || !isModerator()) return;
    target.replaceChildren();
    const result = await client.from("chat_reports")
      .select("id,message_id,reason,details,created_at")
      .eq("review_status", "open")
      .order("created_at", {ascending:true})
      .limit(75);
    if (result.error) {
      target.appendChild(makeText("p", "chat-empty-state", tr("moderationError")));
      return;
    }
    if (!result.data || result.data.length === 0) {
      target.appendChild(makeText("p", "chat-empty-state", tr("reportsEmpty")));
      return;
    }
    const messageIds = Array.from(new Set(result.data.map(function (item) { return item.message_id; })));
    const messagesResult = await client.from("chat_messages")
      .select("id,author_name,body,room_id,language")
      .in("id", messageIds);
    const byId = new Map((messagesResult.data || []).map(function (item) { return [item.id, item]; }));
    result.data.forEach(function (report) {
      const card = document.createElement("article");
      card.className = "moderation-card";
      const message = byId.get(report.message_id);
      card.appendChild(makeText("div", "moderation-meta", tr("reportFor") + ": " + report.reason));
      if (message) {
        card.appendChild(makeText("div", "moderation-meta", (message.author_name || "Member") + " · " + message.room_id + " · " + message.language));
        card.appendChild(makeText("p", "room-message-body", message.body));
      }
      if (report.details) card.appendChild(makeText("p", "moderation-report-details", report.details));
      const reviewed = makeText("button", "moderation-approve", tr("markReviewed"));
      reviewed.type = "button";
      reviewed.addEventListener("click", function () { markReportReviewed(report.id); });
      card.appendChild(reviewed);
      target.appendChild(card);
    });
  }

  async function markReportReviewed(reportId) {
    if (!isModerator()) return;
    const result = await client.from("chat_reports").update({
      review_status: "reviewed",
      reviewed_at: new Date().toISOString(),
      reviewed_by: currentUser.id
    }).eq("id", reportId);
    if (result.error) {
      setStatus(tr("moderationSaveError"), "error");
      return;
    }
    setStatus(tr("reviewed"), "success");
    await loadReports();
  }

  function setLanguage(nextLanguage) {
    if (!validLanguages.includes(nextLanguage)) return;
    language = nextLanguage;
    localStorage.setItem("dm-language", language);
    if (langSelect && langSelect.value !== language) {
      langSelect.value = language;
      langSelect.dispatchEvent(new Event("change"));
    }
    applyLanguage();
    loadMessages();
  }

  function init() {
    if (!room) setStatus(tr("roomUnknown"), "error");
    document.querySelectorAll("[data-room-link]").forEach(function (link) {
      const active = link.dataset.roomLink === roomId;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
    });
    applyLanguage();
    if (langSelect) {
      langSelect.addEventListener("change", function () {
        const nextLanguage = langSelect.value;
        if (!validLanguages.includes(nextLanguage)) return;
        language = nextLanguage;
        localStorage.setItem("dm-language", language);
        applyLanguage();
        loadMessages();
      });
    }
    document.querySelectorAll("[data-language]").forEach(function (button) {
      button.addEventListener("click", function () { setLanguage(button.dataset.language); });
    });
    if (composer) composer.addEventListener("submit", sendMessage);
    if (input) input.addEventListener("input", updateCounter);
    const refresh = document.getElementById("refreshMessages");
    if (refresh) refresh.addEventListener("click", loadMessages);
    const modRefresh = document.getElementById("refreshModeration");
    if (modRefresh) modRefresh.addEventListener("click", loadModerationQueue);
    window.addEventListener("dm-auth-changed", async function (event) {
      currentUser = event.detail ? event.detail.user : null;
      client = window.DMAuth && window.DMAuth.getClient ? window.DMAuth.getClient() : null;
      moderatorAccess = false;
      setComposerState();
      if (currentUser && client) {
        await checkModeratorAccess();
        await loadMessages();
      } else if (messagesEl) {
        messagesEl.replaceChildren();
      }
    });
    currentUser = window.DMAuth && window.DMAuth.getUser ? window.DMAuth.getUser() : null;
    client = window.DMAuth && window.DMAuth.getClient ? window.DMAuth.getClient() : null;
    setComposerState();
    if (currentUser && client) checkModeratorAccess().then(loadMessages);
    if (room && !document.querySelector("[data-language].active") && langSelect) setLanguage(langSelect.value);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();