(() => {
  "use strict";

  const locales = {
    en: {
      welcome: "DIFFERENT MINDS ACCOUNT", welcomeTitle: "A space that is yours", loginTab: "Log in", signupTab: "Sign up",
      email: "Email", password: "Password", username: "Username (optional)", usernamePlaceholder: "Leave blank for a generated username",
      avatar: "Choose an avatar", privacyShort: "Your email is used for account access. Avoid using your full name or other identifying details as a username.",
      loginButton: "Log in", signupButton: "Create account", myProfile: "My profile", favorites: "Favorites", settings: "Settings", logout: "Log out",
      safety: "Accounts are for profiles and saved topics. Community conversations are not open yet. Read the privacy information with a trusted adult before creating an account.",
      configMissing: "Account setup is not connected yet. The page needs the project URL and public anon key, plus the database setup, before accounts can work.",
      invalidUsername: "Use 3–24 letters, numbers or underscores for your username.",
      signupSuccess: "Check your email for a confirmation link. You can sign in after confirming your address.",
      loginSuccess: "You are signed in.", signupError: "We couldn't create the account. Check the details and try again.", loginError: "We couldn't sign you in. Check your email and password.",
      profileTitle: "Your profile", savedTitle: "Your saved topics", noFavorites: "You haven't saved any topics yet.", settingsTitle: "Preferences", preferredLanguage: "Preferred language",
      saveChanges: "Save changes", profileSaved: "Profile updated.", saveTopic: "☆ Save", savedTopic: "★ Saved", remove: "Remove", accountRequired: "Sign in to save topics to your profile.",
      chatSignInTitle: "Sign in to enter the rooms", chatSignInText: "You can explore all educational content without an account. A Different Minds account is required to enter the community room previews.",
      communityAccess: "COMMUNITY ACCESS", backToLearning: "Back to learning", chatNotLive: "The rooms are still previews. There are no live messages or private conversations.",
      signedOut: "You have signed out.", genericError: "Something went wrong. Please try again.",
      profileName: "Username", profileAvatar: "Avatar", accountEmail: "Account email", databaseMissing: "The profile database is not ready yet. Apply the included SQL setup in Supabase first."
    },
    es: {
      welcome: "CUENTA DE DIFFERENT MINDS", welcomeTitle: "Un espacio propio", loginTab: "Iniciar sesión", signupTab: "Registrarse",
      email: "Correo electrónico", password: "Contraseña", username: "Nombre de usuario (opcional)", usernamePlaceholder: "Déjalo vacío para generar uno automáticamente",
      avatar: "Elige un avatar", privacyShort: "Tu correo se utiliza para acceder a la cuenta. Evita usar tu nombre completo u otros datos identificativos como nombre de usuario.",
      loginButton: "Iniciar sesión", signupButton: "Crear cuenta", myProfile: "Mi perfil", favorites: "Favoritos", settings: "Ajustes", logout: "Cerrar sesión",
      safety: "La cuenta sirve para tener un perfil y guardar temas. Las conversaciones comunitarias todavía no están abiertas. Lee la información de privacidad con un adulto de confianza antes de registrarte.",
      configMissing: "La conexión de las cuentas aún no está configurada. Faltan la URL del proyecto, la clave pública anon y la configuración de la base de datos.",
      invalidUsername: "El nombre debe tener entre 3 y 24 letras, números o guiones bajos.",
      signupSuccess: "Revisa tu correo y confirma la cuenta desde el enlace que te hemos enviado.",
      loginSuccess: "Has iniciado sesión.", signupError: "No se ha podido crear la cuenta. Revisa los datos e inténtalo de nuevo.", loginError: "No se ha podido iniciar sesión. Revisa el correo y la contraseña.",
      profileTitle: "Tu perfil", savedTitle: "Tus temas guardados", noFavorites: "Todavía no has guardado ningún tema.", settingsTitle: "Preferencias", preferredLanguage: "Idioma preferido",
      saveChanges: "Guardar cambios", profileSaved: "Perfil actualizado.", saveTopic: "☆ Guardar", savedTopic: "★ Guardado", remove: "Quitar", accountRequired: "Inicia sesión para guardar temas en tu perfil.",
      chatSignInTitle: "Inicia sesión para entrar en las salas", chatSignInText: "Puedes consultar todo el contenido educativo sin cuenta. Para entrar en las vistas previas de las salas necesitas una cuenta de Different Minds.",
      communityAccess: "ACCESO A LA COMUNIDAD", backToLearning: "Volver al contenido", chatNotLive: "Las salas siguen siendo vistas previas. No hay mensajes reales ni conversaciones privadas.",
      signedOut: "Has cerrado sesión.", genericError: "Algo ha salido mal. Inténtalo de nuevo.",
      profileName: "Nombre de usuario", profileAvatar: "Avatar", accountEmail: "Correo de la cuenta", databaseMissing: "La base de datos del perfil aún no está preparada. Ejecuta primero el SQL incluido en Supabase."
    },
    fr: {
      welcome: "COMPTE DIFFERENT MINDS", welcomeTitle: "Un espace à vous", loginTab: "Se connecter", signupTab: "S’inscrire",
      email: "Adresse e-mail", password: "Mot de passe", username: "Nom d’utilisateur (facultatif)", usernamePlaceholder: "Laissez vide pour en générer un automatiquement",
      avatar: "Choisissez un avatar", privacyShort: "Votre adresse e-mail sert à accéder au compte. Évitez d’utiliser votre nom complet ou d’autres informations permettant de vous identifier.",
      loginButton: "Se connecter", signupButton: "Créer un compte", myProfile: "Mon profil", favorites: "Favoris", settings: "Paramètres", logout: "Se déconnecter",
      safety: "Le compte permet de créer un profil et d’enregistrer des sujets. Les conversations communautaires ne sont pas encore ouvertes. Consultez les informations de confidentialité avec un adulte de confiance avant de créer un compte.",
      configMissing: "La connexion des comptes n’est pas encore configurée. Il faut ajouter l’URL du projet, la clé publique anon et configurer la base de données.",
      invalidUsername: "Le nom doit contenir 3 à 24 lettres, chiffres ou traits de soulignement.",
      signupSuccess: "Consultez votre boîte mail et confirmez votre compte avec le lien reçu.", loginSuccess: "Vous êtes connecté(e).", signupError: "Impossible de créer le compte. Vérifiez les informations et réessayez.", loginError: "Connexion impossible. Vérifiez votre adresse e-mail et votre mot de passe.",
      profileTitle: "Votre profil", savedTitle: "Vos sujets enregistrés", noFavorites: "Vous n’avez encore enregistré aucun sujet.", settingsTitle: "Préférences", preferredLanguage: "Langue préférée", saveChanges: "Enregistrer", profileSaved: "Profil mis à jour.",
      saveTopic: "☆ Enregistrer", savedTopic: "★ Enregistré", remove: "Retirer", accountRequired: "Connectez-vous pour enregistrer des sujets dans votre profil.",
      chatSignInTitle: "Connectez-vous pour accéder aux salons", chatSignInText: "Vous pouvez consulter tous les contenus éducatifs sans compte. Un compte Different Minds est nécessaire pour accéder aux aperçus des salons.",
      communityAccess: "ACCÈS À LA COMMUNAUTÉ", backToLearning: "Retour aux contenus", chatNotLive: "Les salons sont encore des aperçus. Il n’y a pas de messages en direct ni de conversations privées.",
      signedOut: "Vous êtes déconnecté(e).", genericError: "Une erreur s’est produite. Veuillez réessayer.", profileName: "Nom d’utilisateur", profileAvatar: "Avatar", accountEmail: "E-mail du compte", databaseMissing: "La base de données du profil n’est pas prête. Exécutez d’abord le SQL fourni dans Supabase.",
      noFavorites: "Vous n’avez encore enregistré aucun sujet."
    },
    hi: {
      welcome: "DIFFERENT MINDS खाता", welcomeTitle: "आपकी अपनी जगह", loginTab: "लॉग इन करें", signupTab: "साइन अप करें",
      email: "ईमेल", password: "पासवर्ड", username: "उपयोगकर्ता नाम (वैकल्पिक)", usernamePlaceholder: "खाली छोड़ें; नाम अपने-आप बनाया जाएगा",
      avatar: "अवतार चुनें", privacyShort: "आपके खाते में प्रवेश के लिए ईमेल का उपयोग होगा। उपयोगकर्ता नाम में अपना पूरा नाम या पहचान बताने वाली जानकारी न डालें।",
      loginButton: "लॉग इन करें", signupButton: "खाता बनाएँ", myProfile: "मेरी प्रोफ़ाइल", favorites: "पसंदीदा", settings: "सेटिंग्स", logout: "लॉग आउट",
      safety: "खाते से आप प्रोफ़ाइल बना सकते हैं और विषय सहेज सकते हैं। समुदाय की बातचीत अभी शुरू नहीं हुई है। खाता बनाने से पहले किसी भरोसेमंद वयस्क के साथ गोपनीयता की जानकारी पढ़ें।",
      configMissing: "खाता सुविधा अभी जुड़ी नहीं है। इसके लिए प्रोजेक्ट URL, सार्वजनिक anon key और डेटाबेस सेटअप आवश्यक हैं।",
      invalidUsername: "उपयोगकर्ता नाम में 3–24 अक्षर, अंक या अंडरस्कोर होने चाहिए।", signupSuccess: "अपने ईमेल में पुष्टि लिंक देखें। पुष्टि के बाद आप लॉग इन कर सकते हैं।", loginSuccess: "आप लॉग इन हो गए हैं।",
      signupError: "खाता नहीं बन पाया। जानकारी जाँचकर फिर कोशिश करें।", loginError: "लॉग इन नहीं हो पाया। ईमेल और पासवर्ड जाँचें।", profileTitle: "आपकी प्रोफ़ाइल", savedTitle: "आपके सहेजे गए विषय", noFavorites: "आपने अभी कोई विषय सहेजा नहीं है।", settingsTitle: "प्राथमिकताएँ", preferredLanguage: "पसंदीदा भाषा", saveChanges: "बदलाव सहेजें", profileSaved: "प्रोफ़ाइल अपडेट हो गई।",
      saveTopic: "☆ सहेजें", savedTopic: "★ सहेजा गया", remove: "हटाएँ", accountRequired: "विषय सहेजने के लिए लॉग इन करें।", chatSignInTitle: "कमरों में जाने के लिए लॉग इन करें", chatSignInText: "शैक्षिक सामग्री देखने के लिए खाते की ज़रूरत नहीं है। समुदाय के कमरों के पूर्वावलोकन में जाने के लिए Different Minds खाता आवश्यक है।",
      communityAccess: "समुदाय तक पहुँच", backToLearning: "सीखने वाले पेज पर लौटें", chatNotLive: "ये कमरे अभी केवल पूर्वावलोकन हैं। यहाँ लाइव संदेश या निजी बातचीत उपलब्ध नहीं है।", signedOut: "आप लॉग आउट हो गए हैं।", genericError: "कुछ गड़बड़ हुई। कृपया फिर कोशिश करें।",
      profileName: "उपयोगकर्ता नाम", profileAvatar: "अवतार", accountEmail: "खाते का ईमेल", databaseMissing: "प्रोफ़ाइल डेटाबेस तैयार नहीं है। पहले Supabase में दी गई SQL फ़ाइल लागू करें।"
    },
    ar: {
      welcome: "حساب DIFFERENT MINDS", welcomeTitle: "مساحة خاصة بك", loginTab: "تسجيل الدخول", signupTab: "إنشاء حساب",
      email: "البريد الإلكتروني", password: "كلمة المرور", username: "اسم المستخدم (اختياري)", usernamePlaceholder: "اتركه فارغًا لإنشاء اسم تلقائيًا",
      avatar: "اختر صورة رمزية", privacyShort: "يُستخدم بريدك الإلكتروني للدخول إلى الحساب. تجنّب استخدام اسمك الكامل أو أي معلومات تكشف هويتك في اسم المستخدم.",
      loginButton: "تسجيل الدخول", signupButton: "إنشاء حساب", myProfile: "ملفي الشخصي", favorites: "المفضلة", settings: "الإعدادات", logout: "تسجيل الخروج",
      safety: "يتيح لك الحساب إنشاء ملف شخصي وحفظ الموضوعات. محادثات المجتمع غير متاحة بعد. اقرأ معلومات الخصوصية مع شخص بالغ موثوق قبل إنشاء الحساب.",
      configMissing: "لم يتم ربط نظام الحسابات بعد. يلزم إدخال عنوان المشروع والمفتاح العام anon وإعداد قاعدة البيانات.",
      invalidUsername: "يجب أن يتكون اسم المستخدم من 3 إلى 24 حرفًا أو رقمًا أو شرطة سفلية.", signupSuccess: "تحقق من بريدك الإلكتروني وافتح رابط التأكيد. يمكنك تسجيل الدخول بعد تأكيد عنوانك.", loginSuccess: "تم تسجيل دخولك.",
      signupError: "تعذر إنشاء الحساب. تحقق من البيانات وحاول مرة أخرى.", loginError: "تعذر تسجيل الدخول. تحقق من البريد الإلكتروني وكلمة المرور.", profileTitle: "ملفك الشخصي", savedTitle: "الموضوعات المحفوظة", noFavorites: "لم تحفظ أي موضوع بعد.", settingsTitle: "التفضيلات", preferredLanguage: "اللغة المفضلة", saveChanges: "حفظ التغييرات", profileSaved: "تم تحديث الملف الشخصي.",
      saveTopic: "☆ حفظ", savedTopic: "★ محفوظ", remove: "إزالة", accountRequired: "سجّل الدخول لحفظ الموضوعات في ملفك الشخصي.", chatSignInTitle: "سجّل الدخول لدخول الغرف", chatSignInText: "يمكنك تصفح كل المحتوى التثقيفي دون حساب. يلزم حساب Different Minds لدخول معاينات غرف المجتمع.",
      communityAccess: "الدخول إلى المجتمع", backToLearning: "العودة إلى المحتوى", chatNotLive: "الغرف لا تزال معاينات فقط. لا توجد رسائل مباشرة أو محادثات خاصة.", signedOut: "تم تسجيل خروجك.", genericError: "حدث خطأ. يرجى المحاولة مرة أخرى.",
      profileName: "اسم المستخدم", profileAvatar: "الصورة الرمزية", accountEmail: "بريد الحساب", databaseMissing: "قاعدة بيانات الملف الشخصي غير جاهزة. طبّق ملف SQL المرفق في Supabase أولاً."
    }
  };

  const topicNames = { adhd: {en:"ADHD",es:"TDAH",fr:"TDAH",hi:"ADHD",ar:"ADHD"}, autism:{en:"Autism",es:"Autismo",fr:"Autisme",hi:"ऑटिज़्म",ar:"التوحّد"}, gifted:{en:"Giftedness",es:"Altas capacidades",fr:"Haut potentiel",hi:"उच्च क्षमताएँ",ar:"القدرات العالية"}, audhd:{en:"AuDHD",es:"AuDHD",fr:"AuDHD",hi:"AuDHD",ar:"AuDHD"} };
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const lang = () => document.documentElement.lang || localStorage.getItem('dm-language') || 'en';
  const t = key => (locales[lang()] || locales.en)[key] || locales.en[key] || key;
  const modal = $('#authModal');
  const status = $('#authStatus');
  let client = null;
  let currentUser = null;
  let currentProfile = null;
  let favoriteIds = new Set();

  function translateAuth() {
    $$('[data-auth]').forEach(el => { const key=el.dataset.auth; if(t(key)) el.textContent=t(key); });
    $$('[data-auth-placeholder]').forEach(el => { el.placeholder=t(el.dataset.authPlaceholder); });
    const usernameInput = $('#signupForm [name="username"]');
    if(usernameInput) usernameInput.placeholder=t('usernamePlaceholder');
    $$('.favorite-toggle').forEach(updateFavoriteButton);
  }
  function setStatus(message, isError=false) {
    if(!status) return;
    status.textContent=message || '';
    status.classList.toggle('is-error',!!isError);
  }
  function setTab(tab) {
    const signup=tab==='signup';
    $('#loginForm').hidden=signup;
    $('#signupForm').hidden=!signup;
    $('#accountPanel').hidden=true;
    $$('#authTabs [data-auth-tab]').forEach(btn=>btn.classList.toggle('active',btn.dataset.authTab===tab));
    $('#authTabs').hidden=false;
    setStatus('');
  }
  function open(tab='login') {
    if(!modal) return;
    modal.classList.add('open'); modal.setAttribute('aria-hidden','false');
    if(currentUser) showAccountPanel('profile'); else setTab(tab);
    document.body.classList.add('auth-open');
  }
  function close() {
    if(!modal) return;
    modal.classList.remove('open'); modal.setAttribute('aria-hidden','true');
    document.body.classList.remove('auth-open');
    setStatus('');
  }
  function updateHeader() {
    const authHeader=$('#authHeader'); const userWrap=$('#userMenuWrap');
    if(authHeader) authHeader.hidden=!!currentUser;
    if(userWrap) userWrap.hidden=!currentUser;
    const avatar=$('#userAvatarButton');
    if(avatar) avatar.innerHTML=avatarMarkup(currentProfile?.avatar || '✦');
    const menuName=$('#accountUsername'); if(menuName) menuName.textContent=currentProfile?.username || '';
    const menuAvatar=$('#accountAvatar'); if(menuAvatar) menuAvatar.innerHTML=avatarMarkup(currentProfile?.avatar || '✦');
    const email=$('#accountEmail'); if(email) email.textContent=currentUser?.email || '';
    document.body.classList.toggle('is-authenticated',!!currentUser);
  }
  async function loadProfile() {
    if(!client || !currentUser) return false;
    try {
      const {data,error}=await client.from('profiles').select('id,username,avatar,preferred_language').eq('id',currentUser.id).maybeSingle();
      if(error || !data) {
        currentProfile=null;
        favoriteIds.clear();
        updateHeader();
        setStatus(t('databaseMissing'),true);
        return false;
      }
      currentProfile=data;
      const {data:favs,error:favoritesError}=await client.from('favorites').select('topic_id').eq('user_id',currentUser.id);
      if(favoritesError) {
        favoriteIds.clear();
        setStatus(t('genericError'),true);
      } else {
        favoriteIds=new Set((favs||[]).map(row=>row.topic_id));
      }
      updateHeader();
      $('.favorite-toggle').forEach(updateFavoriteButton);
      return true;
    } catch(error) {
      currentProfile=null;
      favoriteIds.clear();
      updateHeader();
      setStatus(t('genericError'),true);
      return false;
    }
  }
  function updateFavoriteButton(button) {
    const id=button.dataset.favorite;
    const saved=favoriteIds.has(id);
    button.textContent=saved?t('savedTopic'):t('saveTopic');
    button.setAttribute('aria-pressed',String(saved));
    button.classList.toggle('is-saved',saved);
  }
  async function toggleFavorite(id) {
    if(!currentUser) { open('login'); setStatus(t('accountRequired')); return; }
    if(!client || !['adhd','autism','gifted','audhd'].includes(id)) return;
    if(favoriteIds.has(id)) {
      const {error}=await client.from('favorites').delete().eq('user_id',currentUser.id).eq('topic_id',id);
      if(error) { setStatus(t('genericError'),true); return; }
      favoriteIds.delete(id);
    } else {
      const {error}=await client.from('favorites').insert({user_id:currentUser.id,topic_id:id});
      if(error) { setStatus(t('genericError'),true); return; }
      favoriteIds.add(id);
    }
    $$('.favorite-toggle').forEach(updateFavoriteButton);
  }
  const avatarDefaults={skin:'#f2c6a5',hair:'#49352f',shirt:'#7da9d6',bg:'#dceefa',style:'short',accessory:'none'};
  function parseAvatar(value){
    if(typeof value!=='string' || !value.startsWith('dmav1|')) return null;
    const [,skin,hair,shirt,bg,style,accessory]=value.split('|');
    return {skin:skin||avatarDefaults.skin,hair:hair||avatarDefaults.hair,shirt:shirt||avatarDefaults.shirt,bg:bg||avatarDefaults.bg,style:style||'short',accessory:accessory||'none'};
  }
  function avatarMarkup(value){
    const a=parseAvatar(value);
    if(!a) return escapeHtml(value||'✦');
    const hairShape=a.style==='curly'?'M28 42 Q15 18 38 17 Q48 4 61 17 Q84 12 82 40 L78 54 L24 54 Z':a.style==='long'?'M24 39 Q20 10 54 12 Q88 10 84 42 L82 91 L25 91 Z':'M25 42 Q20 13 53 13 Q83 13 82 43 L75 52 L31 52 Z';
    const accessory=a.accessory==='glasses'?'<g fill="none" stroke="#344b65" stroke-width="3"><circle cx="40" cy="48" r="9"/><circle cx="66" cy="48" r="9"/><path d="M49 48h8"/></g>':a.accessory==='star'?'<path d="M78 20l2.5 5.5 6 1-4.5 4.1 1.1 6-5.1-3-5.2 3 1-6-4.4-4.1 6-1z" fill="#f2c76e"/>':'';
    return `<svg viewBox="0 0 108 108" role="img" aria-label="Custom illustrated avatar" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="avbg" x2="1" y2="1"><stop stop-color="${a.bg}"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs><circle cx="54" cy="54" r="52" fill="url(#avbg)"/><circle cx="18" cy="27" r="4" fill="#fff" opacity=".8"/><circle cx="88" cy="77" r="6" fill="#fff" opacity=".7"/><path d="M20 108 Q24 77 54 76 Q84 77 88 108" fill="${a.shirt}"/><path d="${hairShape}" fill="${a.hair}"/><ellipse cx="54" cy="51" rx="27" ry="31" fill="${a.skin}"/><path d="${hairShape}" fill="${a.hair}"/><ellipse cx="44" cy="51" rx="2.5" ry="3.5" fill="#33404b"/><ellipse cx="64" cy="51" rx="2.5" ry="3.5" fill="#33404b"/><path d="M47 64 Q54 70 62 64" fill="none" stroke="#a65e59" stroke-width="2.5" stroke-linecap="round"/>${accessory}</svg>`;
  }
  function openAvatarStudio(){
    if(!currentUser || !client) return;
    let modal=$('#avatarStudio');
    if(!modal){
      modal=document.createElement('div');modal.id='avatarStudio';modal.className='avatar-studio-modal';
      modal.innerHTML=`<section class="avatar-studio" role="dialog" aria-modal="true" aria-labelledby="avatarStudioTitle"><button type="button" class="avatar-studio-close" id="avatarStudioClose" aria-label="Close">×</button><p class="eyebrow">DIFFERENT MINDS · CREATIVE SPACE</p><h2 id="avatarStudioTitle">Avatar Studio</h2><p class="avatar-studio-intro">Create an illustrated avatar that feels like you. No photo needed.</p><div class="avatar-studio-preview" id="avatarStudioPreview"></div><div class="avatar-controls"><label>Skin tone<select id="avSkin"><option value="#f2c6a5">Warm beige</option><option value="#e4ad85">Golden</option><option value="#c98562">Copper</option><option value="#8d5945">Deep brown</option><option value="#f4d8c5">Light peach</option></select></label><label>Hair colour<select id="avHair"><option value="#49352f">Dark brown</option><option value="#17191e">Black</option><option value="#9a633d">Chestnut</option><option value="#d5b16b">Blonde</option><option value="#74518f">Lavender</option><option value="#477f8d">Ocean teal</option></select></label><label>Clothing<select id="avShirt"><option value="#7da9d6">Sky blue</option><option value="#8a79a8">Lavender</option><option value="#83a88e">Sage</option><option value="#d49a83">Terracotta</option><option value="#e0c779">Soft yellow</option></select></label><label>Background<select id="avBg"><option value="#dceefa">Aqua Mist</option><option value="#e9e2f5">Lavender</option><option value="#e2eee4">Sage</option><option value="#f5e6d9">Peach</option></select></label><label>Hairstyle<select id="avStyle"><option value="short">Short</option><option value="curly">Curly</option><option value="long">Long</option></select></label><label>Accessory<select id="avAccessory"><option value="none">None</option><option value="glasses">Glasses</option><option value="star">Little star</option></select></label></div><div class="avatar-studio-actions"><button type="button" class="button secondary" id="avRandom">Surprise me</button><button type="button" class="button primary" id="avSave">Save avatar</button></div><p class="avatar-studio-status" id="avStatus" role="status"></p></section>`;
      document.body.append(modal);
      $('#avatarStudioClose').addEventListener('click',()=>modal.classList.remove('open'));
      modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('open');});
      ['avSkin','avHair','avShirt','avBg','avStyle','avAccessory'].forEach(id=>$('#'+id).addEventListener('change',drawAvatar));
      $('#avRandom').addEventListener('click',()=>{const sets={avSkin:['#f2c6a5','#e4ad85','#c98562','#8d5945','#f4d8c5'],avHair:['#49352f','#17191e','#9a633d','#d5b16b','#74518f','#477f8d'],avShirt:['#7da9d6','#8a79a8','#83a88e','#d49a83','#e0c779'],avBg:['#dceefa','#e9e2f5','#e2eee4','#f5e6d9'],avStyle:['short','curly','long'],avAccessory:['none','glasses','star']};Object.entries(sets).forEach(([id,vals])=>$('#'+id).value=vals[Math.floor(Math.random()*vals.length)]);drawAvatar();});
      $('#avSave').addEventListener('click',saveAvatar);
    }
    const current=parseAvatar(currentProfile?.avatar);
    const a=current||avatarDefaults;
    $('#avSkin').value=a.skin;$('#avHair').value=a.hair;$('#avShirt').value=a.shirt;$('#avBg').value=a.bg;$('#avStyle').value=a.style;$('#avAccessory').value=a.accessory;
    drawAvatar();modal.classList.add('open');
  }
  function drawAvatar(){
    const value=['dmav1',$('#avSkin').value,$('#avHair').value,$('#avShirt').value,$('#avBg').value,$('#avStyle').value,$('#avAccessory').value].join('|');
    $('#avatarStudioPreview').innerHTML=avatarMarkup(value);
  }
  async function saveAvatar(){
    const value=['dmav1',$('#avSkin').value,$('#avHair').value,$('#avShirt').value,$('#avBg').value,$('#avStyle').value,$('#avAccessory').value].join('|');
    const button=$('#avSave');button.disabled=true;
    const {data,error}=await client.from('profiles').update({avatar:value}).eq('id',currentUser.id).select('id,username,avatar,preferred_language').single();
    button.disabled=false;
    if(error){$('#avStatus').textContent=t('genericError');return;}
    currentProfile=data;updateHeader();$('#accountAvatar').innerHTML=avatarMarkup(value);$('#avStatus').textContent='Avatar saved to your profile.';
    $('#avatarStudio').classList.remove('open');
    const preview=$('#profileAvatarPreview');if(preview)preview.innerHTML=avatarMarkup(value);
  }

  function showAccountPanel(view='profile') {
    if(!currentUser) return setTab('login');
    $('#loginForm').hidden=true; $('#signupForm').hidden=true; $('#authTabs').hidden=true; $('#accountPanel').hidden=false;
    const detail=$('#accountDetail');
    if(view==='favorites') {
      const ids=[...favoriteIds];
      detail.innerHTML=`<h3>${t('savedTitle')}</h3>` + (ids.length ? `<ul class="favorite-list">${ids.map(id=>`<li><a href="#learn" data-favorite-jump="${id}">${topicNames[id]?.[lang()]||topicNames[id]?.en||id}</a><button type="button" data-remove-favorite="${id}">${t('remove')}</button></li>`).join('')}</ul>` : `<p>${t('noFavorites')}</p>`);
    } else if(view==='settings') {
      const currentLang=lang();
      detail.innerHTML=`<h3>${t('settingsTitle')}</h3><label class="account-setting"><span>${t('preferredLanguage')}</span><select id="accountLanguage"><option value="en">English</option><option value="es">Español</option><option value="fr">Français</option><option value="hi">हिन्दी</option><option value="ar">العربية</option></select></label>`;
      $('#accountLanguage').value=currentLang;
      $('#accountLanguage').addEventListener('change',e=>{
        const main=$('#langSelect') || $('#chatLangSelect');
        if(main){main.value=e.target.value;main.dispatchEvent(new Event('change'));}
        else {localStorage.setItem('dm-language',e.target.value);document.documentElement.lang=e.target.value;document.documentElement.dir=e.target.value==='ar'?'rtl':'ltr';}
        translateAuth();
      });
    } else {
      detail.innerHTML=`<h3>${t('profileTitle')}</h3><div class="profile-avatar-editor"><span id="profileAvatarPreview">${avatarMarkup(currentProfile?.avatar||'✦')}</span><button type="button" class="button secondary" id="editAvatarBtn">Create / edit avatar</button></div><form id="profileEditForm" class="profile-edit-form"><label><span>${t('profileName')}</span><input name="username" minlength="3" maxlength="24" pattern="[A-Za-z0-9_]{3,24}" required value="${escapeHtml(currentProfile?.username||'')}"></label><p class="profile-email-line">${t('accountEmail')}: ${escapeHtml(currentUser.email||'')}</p><button class="button primary" type="submit">${t('saveChanges')}</button></form>`;
      $('#profileEditForm').addEventListener('submit',saveProfile);
      $('#editAvatarBtn').addEventListener('click',openAvatarStudio);
    }
    setStatus('');
  }
  function escapeHtml(value) { return String(value).replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
  async function saveProfile(event) {
    event.preventDefault();
    const form=new FormData(event.currentTarget); const username=String(form.get('username')||'').trim();
    if(!/^[A-Za-z0-9_]{3,24}$/.test(username)) { setStatus(t('invalidUsername'),true); return; }
    const {data,error}=await client.from('profiles').update({username}).eq('id',currentUser.id).select('id,username,avatar,preferred_language').single();
    if(error) { setStatus(error.code==='23505'?t('invalidUsername'):t('genericError'),true); return; }
    currentProfile=data; updateHeader(); setStatus(t('profileSaved'));
  }
  async function signUp(event) {
    event.preventDefault();
    if(!client) { setStatus(t('configMissing'),true); return; }
    const form=new FormData(event.currentTarget); const email=String(form.get('email')||'').trim(); const password=String(form.get('password')||''); const username=String(form.get('username')||'').trim(); const avatar=String(form.get('avatar')||'✦');
    if(username && !/^[A-Za-z0-9_]{3,24}$/.test(username)) { setStatus(t('invalidUsername'),true); return; }
    const button=$('#signupForm button[type="submit"]');
    if(button) button.disabled=true;
    try {
      const {data,error}=await client.auth.signUp({email,password,options:{data:{username:username||null,avatar},emailRedirectTo:window.location.origin+window.location.pathname}});
      if(error) { setStatus(error.message || t('signupError'),true); return; }
      if(data.session && data.user) {
        currentUser=data.user;
        const profileLoaded=await loadProfile();
        updateHeader();
        showAccountPanel('profile');
        setStatus(profileLoaded?t('loginSuccess'):t('databaseMissing'),!profileLoaded);
      } else {
        setStatus(t('signupSuccess'));
      }
    } catch(error) {
      setStatus(t('genericError'),true);
    } finally {
      if(button) button.disabled=false;
    }
  }
  async function signIn(event) {
    event.preventDefault();
    if(!client) { setStatus(t('configMissing'),true); return; }
    const form=new FormData(event.currentTarget);
    const button=$('#loginForm button[type="submit"]');
    if(button) button.disabled=true;
    try {
      const {data,error}=await client.auth.signInWithPassword({email:String(form.get('email')||'').trim(),password:String(form.get('password')||'')});
      if(error) { setStatus(t('loginError'),true); return; }
      currentUser=data.user;
      const profileLoaded=await loadProfile();
      updateHeader();
      showAccountPanel('profile');
      setStatus(profileLoaded?t('loginSuccess'):t('databaseMissing'),!profileLoaded);
    } catch(error) {
      setStatus(t('genericError'),true);
    } finally {
      if(button) button.disabled=false;
    }
  }
  async function signOut() {
    if(!client) return;
    const {error}=await client.auth.signOut();
    if(error) { setStatus(t('genericError'),true); return; }
    currentUser=null; currentProfile=null; favoriteIds.clear(); updateHeader(); close(); setStatus(t('signedOut'));
    if(document.body.classList.contains('chat-page')) applyChatGate();
  }
  function applyChatGate() {
    if(!document.body.classList.contains('chat-page')) return;
    const gate=$('#chatAuthGate'); const shell=$('#chatShell');
    const needsAuth=!currentUser;
    document.body.classList.toggle('chat-needs-auth',needsAuth);
    if(gate) gate.hidden=!needsAuth;
    if(shell) shell.hidden=needsAuth;
  }
  function notifyAuthChanged() {
    window.dispatchEvent(new CustomEvent('dm-auth-changed',{detail:{user:currentUser}}));
  }
  function bindEvents() {
    $$('[data-auth-open]').forEach(btn=>btn.addEventListener('click',()=>open(btn.dataset.authOpen)));
    $$('[data-auth-tab]').forEach(btn=>btn.addEventListener('click',()=>setTab(btn.dataset.authTab)));
    $('#authClose')?.addEventListener('click',close);
    modal?.addEventListener('click',e=>{if(e.target===modal)close();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
    $('#loginForm')?.addEventListener('submit',signIn);
    $('#signupForm')?.addEventListener('submit',signUp);
    $('#userAvatarButton')?.addEventListener('click',()=>$('#userDropdown').hidden=!$('#userDropdown').hidden);
    $$('[data-user-menu]').forEach(btn=>btn.addEventListener('click',async()=>{
      $('#userDropdown').hidden=true;
      if(btn.dataset.userMenu==='logout') return signOut();
      open('login'); showAccountPanel(btn.dataset.userMenu);
    }));
    $$('[data-account-action]').forEach(btn=>btn.addEventListener('click',async()=>{
      if(btn.dataset.accountAction==='logout') return signOut();
      showAccountPanel(btn.dataset.accountAction);
    }));
    document.addEventListener('click',async e=>{
      const fav=e.target.closest('[data-favorite]'); if(fav) return toggleFavorite(fav.dataset.favorite);
      const jump=e.target.closest('[data-favorite-jump]'); if(jump){const id=jump.dataset.favoriteJump;close();document.querySelector(`[data-open="${id}"]`)?.click();return;}
      const remove=e.target.closest('[data-remove-favorite]'); if(remove) return toggleFavorite(remove.dataset.removeFavorite);
    });
    const langSelect=$('#langSelect')||$('#chatLangSelect');
    langSelect?.addEventListener('change',async()=>{
      translateAuth();
      if(client && currentUser) await client.from('profiles').update({preferred_language:langSelect.value}).eq('id',currentUser.id);
    });
  }
  async function init() {
    translateAuth(); bindEvents();
    const url=window.DM_SUPABASE_URL; const key=window.DM_SUPABASE_ANON_KEY;
    const configured=url && key && !url.includes('YOUR_') && !key.includes('YOUR_') && window.supabase?.createClient;
    if(configured) {
      client=window.supabase.createClient(url,key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
      const {data}=await client.auth.getSession(); currentUser=data.session?.user||null;
      if(currentUser) await loadProfile();
      client.auth.onAuthStateChange((_event,session)=>{
        const nextUser=session?.user||null;
        currentUser=nextUser;
        setTimeout(()=>{
          if((currentUser?.id||null)!==(nextUser?.id||null)) return;
          notifyAuthChanged();
          if(nextUser) { loadProfile().then(()=>{updateHeader();applyChatGate();}); }
          else {currentProfile=null;favoriteIds.clear();updateHeader();applyChatGate();}
        },0);
      });
    }
    updateHeader(); applyChatGate();
    notifyAuthChanged();
    if(!configured && document.body.classList.contains('chat-page')) setStatus(t('configMissing'));
  }
  window.DMAuth={open,close,translate:translateAuth,getUser:()=>currentUser,getClient:()=>client};
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
