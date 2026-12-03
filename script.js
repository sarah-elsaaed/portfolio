/* =========================================================
   Sarah El-Saeed — Portfolio
   1. CONFIG  (the only place you need to edit later)
   2. Translations (EN / AR)
   3. Language, links, navigation, reveal, lightbox
   4. Feedback form (validation + backend integration point)
   ========================================================= */

/* =========================================================
   1. CONFIG — EDIT HERE
   Leave a value as '' until you have the real one.
   Anything left empty shows as a "coming soon" (inactive) item,
   so there are never broken or fake links.
   ========================================================= */
const CONFIG = {
  // PLACEHOLDER — add your LinkedIn profile URL, e.g. 'https://www.linkedin.com/in/your-name'
  LINKEDIN_URL: 'https://www.linkedin.com/in/sarah-eldeeb31s/',

  // PLACEHOLDER — add your Behance profile URL, e.g. 'https://www.behance.net/your-name'
  BEHANCE_URL: 'https://www.behance.net/saraheldeeb3',

  // PLACEHOLDER — Behance page of the Rafiq case study (opens from "View Full Case Study")
  BEHANCE_PROJECT_URL: 'https://www.behance.net/gallery/259208589/_',

  // PLACEHOLDER — WhatsApp number in international format, digits only (e.g. '201001234567')
  WHATSAPP_NUMBER: '01557895356',

  // PLACEHOLDER — email address, e.g. 'name@example.com'
  EMAIL_ADDRESS: 'sarahelsaaed682@gmail.com',

  // PLACEHOLDER — path to the real CV file once available, e.g. 'assets/Sarah-El-Saeed-CV.pdf'
  // While empty, the "Download CV" button stays visible but disabled.
  CV_URL: '',

  // PLACEHOLDER — path to the personal photo, e.g. 'assets/sarah.jpg'
  // While empty, the temporary photo placeholder is shown.
  PROFILE_PHOTO_URL: 'assets/profile.png',

  // PLACEHOLDER — your backend endpoint that receives feedback (POST, JSON).
  // While empty, the form validates but does NOT send or store anything.
  FEEDBACK_API_URL: ''
};

/* =========================================================
   2. TRANSLATIONS
   ========================================================= */
const I18N = {
  en: {
    docTitle: 'Sarah El-Saeed | UI/UX Designer',
    skip: 'Skip to content',
    brandLabel: 'Sarah El-Saeed — Home',
    navLabel: 'Main navigation',
    menuOpen: 'Open menu', menuClose: 'Close menu',
    langSwitchLabel: 'Switch language to Arabic',
    nav_home: 'Home', nav_about: 'About', nav_education: 'Education', nav_experience: 'Experience',
    nav_skills: 'Skills', nav_projects: 'Projects', nav_services: 'Services',
    nav_certifications: 'Certifications', nav_feedback: 'Feedback', nav_contact: 'Contact',
    cv: 'Download CV', cvSoon: 'The CV will be available soon',
    linkSoon: 'This link will be added soon',
    hero_hello: "Hello, I'm", hero_name: 'Sarah El-Saeed', hero_role: 'UI/UX Designer',
    photoAlt: 'Personal photo placeholder', photoNote: 'Photo coming soon',

    about_title: 'About Me',
    about_p1: 'Sometimes, finding the right path means having the courage to start a new one.',
    about_p2: 'My journey started with a degree in Law, but along the way, I discovered my passion for something completely different: UI/UX Design.',
    about_p3: 'What started as an interest gradually became a field I wanted to explore, learn, and grow in. I became fascinated by the process of turning ideas into digital experiences that are both visually appealing and easy to use.',
    about_p4: 'To take my first step, I completed UI/UX Design training at (NTI), where I learned the fundamentals of UX and UI design.',
    about_p5: 'During my training, I worked on a complete mobile application project, starting with the initial idea and UX process, moving through UI design and creating a design system, and finishing with an interactive prototype using Figma.',
    about_p6: 'I believe good design is not just about how things look, but also about how they work and how they make people feel.',
    about_p7: 'As a person, I consider myself calm, committed, and detail-oriented. I believe in taking things one step at a time, staying consistent, and always being open to learning and improvement.',
    about_p8: 'I know I am still at the beginning of my journey, but I am excited about what lies ahead and looking forward to growing, gaining practical experience, and creating meaningful digital experiences as a UI/UX Designer.',
    about_p9: 'Thanks for stopping by and getting to know me!',

    edu_title: 'Education',
    edu_university: 'University', edu_university_v: 'Mansoura University',
    edu_faculty: 'Faculty', edu_faculty_v: 'Faculty of Law',
    edu_year: 'Graduation Year',

    exp_title: 'Experience',
    exp_position_v: 'UI/UX Design Trainee',
    exp_org_v: 'National Telecommunication Institute (NTI)',
    exp_duration: 'Duration', exp_duration_v: '2 Months',
    exp_type: 'Type', exp_type_v: 'Offline / On-site Training',
    exp_desc: 'Completed UI/UX Design training, learning UX and UI fundamentals and working on a complete mobile application project. The work included the UX process, UI design, a basic design system, and an interactive Figma prototype.',

    skills_title: 'Skills', skills_design: 'Design Skills', skills_tools: 'Tools',
    sk_ux: 'UX Design', sk_ui: 'UI Design', sk_flow: 'User Flow', sk_wire: 'Wireframing',
    sk_proto: 'Prototyping', sk_research: 'User Research', sk_ds: 'Design Systems',

    proj_title: 'Projects',
    proj_name: 'Rafiq – Medicine Reminder App',
    proj_desc: 'Rafiq is a mobile application designed to help users remember their medication schedules through reminders, making it easier to track medications and stay consistent with their prescribed times.',
    proj_work: 'The project work includes',
    pw_1: 'UX Research and UX Process', pw_2: 'User Flow', pw_3: 'Wireframes', pw_4: 'User Persona',
    pw_5: 'Empathy Map', pw_6: 'Competitor Analysis', pw_7: 'Design System', pw_8: 'Final UI Screens',
    pw_9: 'Interactive Figma Prototype',
    proj_cta: 'View Full Case Study',
    img_cover: 'Rafiq project cover showing two mobile phone mockups',
    img_overview: 'Rafiq project overview: problem, solution, target audience and work steps',
    img_screens: 'Rafiq final app screens collage',
    img_ds: 'Rafiq design system: typography, colors and UI components',
    cap_overview: 'Project overview', cap_screens: 'Final UI screens', cap_ds: 'Design system',

    serv_title: 'Services',
    serv_name: 'Mobile App UI/UX Design',
    serv_desc: 'I offer UI/UX design services for mobile applications, starting with understanding users and their needs, moving through research and analysis, and ending with clear, visually consistent user interfaces.',
    st_a: 'UX Research', st_a1: 'User Interviews & Surveys', st_a2: 'Competitor Analysis', st_a3: 'Empathy Map', st_a4: 'User Personas', st_a5: 'User Journey Map',
    st_b: 'UX Structure', st_b1: 'User Flow', st_b2: 'Wireframing',
    st_c: 'UI Design', st_c1: 'Color Selection', st_c2: 'Typography', st_c3: 'Basic Design System (Colors, Typography, and Components)', st_c4: 'Final UI Screens',
    st_d: 'Prototyping', st_d1: 'Basic Interactive Prototype using Figma',
    serv_cta_text: "Interested in working together or have a project to discuss? I'd love to hear from you.",
    serv_cta_btn: 'Get in touch',

    cert_title: 'Certifications',
    cert_empty: 'Certifications will be added soon.',

    fb_title: 'Feedback',
    fb_sub: 'Submitted feedback is marked Pending Review and is shown publicly only after approval.',
    fb_name: 'Name', fb_rating: 'Rating', fb_comment: 'Comment', fb_submit: 'Submit feedback',
    starLabel: (n) => `${n} out of 5 stars`,
    errName: 'Please enter your name (at least 2 characters).',
    errRating: 'Please choose a rating from 1 to 5 stars.',
    errCommentShort: 'Please write a comment of at least 10 characters.',
    errCommentLinks: 'Links are not allowed in comments.',
    errTooFast: 'Please take a moment to review your feedback, then try again.',
    errCooldown: 'You already submitted feedback recently. Please wait a minute before sending another.',
    msgNotConfigured: 'Feedback sending is not set up yet, so nothing was sent or saved. Please try again later.',
    msgSending: 'Sending…',
    msgSuccess: 'Thank you! Your feedback was received and is marked Pending Review. It will appear publicly only after approval.',
    msgFail: 'Your feedback could not be sent. Please try again later.',

    contact_title: 'Contact',
    contact_sub: 'You can reach me directly through the following channels.',
    contact_email: 'Email',

    footer_name: 'Sarah El-Saeed',
    footer_copy: '© 2026 Sarah El-Saeed. All Rights Reserved.',
    footer_line: 'Designed with care, built with purpose.',
    toTop: 'Back to top', close: 'Close'
  },

  ar: {
    docTitle: 'سارة السعيد | مصممة UI/UX',
    skip: 'تخطي إلى المحتوى',
    brandLabel: 'سارة السعيد — الرئيسية',
    navLabel: 'التنقل الرئيسي',
    menuOpen: 'فتح القائمة', menuClose: 'إغلاق القائمة',
    langSwitchLabel: 'تغيير اللغة إلى الإنجليزية',
    nav_home: 'الرئيسية', nav_about: 'نبذة عني', nav_education: 'التعليم', nav_experience: 'الخبرة',
    nav_skills: 'المهارات', nav_projects: 'المشاريع', nav_services: 'الخدمات',
    nav_certifications: 'الشهادات', nav_feedback: 'الآراء والتقييمات', nav_contact: 'تواصل معي',
    cv: 'تحميل السيرة الذاتية', cvSoon: 'ستتوفر السيرة الذاتية قريبًا',
    linkSoon: 'سيتم إضافة هذا الرابط قريبًا',
    hero_hello: 'مرحبًا، أنا', hero_name: 'سارة السعيد', hero_role: 'مصممة UI/UX',
    photoAlt: 'مكان مؤقت للصورة الشخصية', photoNote: 'الصورة قريبًا',

    about_title: 'نبذة عني',
    about_p1: 'أحياناً، الوصول إلى الطريق المناسب يتطلب الشجاعة للبدء في طريق جديد.',
    about_p2: 'بدأت رحلتي بالحصول على شهادة في الحقوق، لكن مع الوقت اكتشفت شغفي بمجال مختلف تماماً، وهو تصميم واجهات وتجارب المستخدم.',
    about_p3: 'ما بدأ كاهتمام بسيط تحول تدريجياً إلى مجال أردت استكشافه وتعلمه والتطور فيه. وأصبحت مهتمة بعملية تحويل الأفكار إلى تجارب رقمية جذابة بصرياً وسهلة الاستخدام.',
    about_p4: 'كانت خطوتي الأولى من خلال إتمام تدريب UI/UX Design في (NTI)، حيث تعلمت أساسيات تصميم تجربة المستخدم وواجهات المستخدم.',
    about_p5: 'خلال فترة التدريب، عملت على مشروع متكامل لتطبيق موبايل، بدايةً من الفكرة الأولية ومراحل تجربة المستخدم، مروراً بتصميم الواجهات وإنشاء نظام التصميم، وصولاً إلى إنشاء نموذج تفاعلي باستخدام Figma.',
    about_p6: 'أؤمن أن التصميم الجيد لا يتعلق فقط بالشكل الذي تبدو عليه الأشياء، بل أيضاً بكيفية عملها والشعور الذي تتركه لدى الأشخاص.',
    about_p7: 'على المستوى الشخصي، أرى نفسي شخصية هادئة وملتزمة وتهتم بالتفاصيل. أؤمن بأهمية التقدم خطوة بخطوة، والاستمرار في بذل الجهد، والانفتاح دائماً على التعلم والتطور.',
    about_p8: 'أعلم أنني ما زلت في بداية رحلتي، لكنني متحمسة لما هو قادم، وأتطلع إلى التطور واكتساب الخبرة العملية وإنشاء تجارب رقمية ذات قيمة كمصممة UI/UX.',
    about_p9: 'شكراً لزيارتك والتعرف عليّ!',

    edu_title: 'التعليم',
    edu_university: 'الجامعة', edu_university_v: 'جامعة المنصورة',
    edu_faculty: 'الكلية', edu_faculty_v: 'كلية الحقوق',
    edu_year: 'سنة التخرج',

    exp_title: 'الخبرة',
    exp_position_v: 'متدربة UI/UX Design',
    exp_org_v: 'المعهد القومي للاتصالات (NTI)',
    exp_duration: 'المدة', exp_duration_v: 'شهران',
    exp_type: 'نوع التدريب', exp_type_v: 'حضوري (Offline / On-site)',
    exp_desc: 'إتمام تدريب UI/UX Design، وتعلم أساسيات تجربة المستخدم وواجهات المستخدم، والعمل على مشروع متكامل لتطبيق موبايل شمل مراحل تجربة المستخدم، وتصميم الواجهات، وإنشاء نظام تصميم أساسي، وإعداد نموذج تفاعلي باستخدام Figma.',

    skills_title: 'المهارات', skills_design: 'مهارات التصميم', skills_tools: 'الأدوات',
    sk_ux: 'تصميم تجربة المستخدم (UX)', sk_ui: 'تصميم واجهات المستخدم (UI)', sk_flow: 'User Flow', sk_wire: 'Wireframing',
    sk_proto: 'Prototyping', sk_research: 'User Research', sk_ds: 'Design Systems',

    proj_title: 'المشاريع',
    proj_name: 'رفيق – تطبيق تذكير بالأدوية',
    proj_desc: 'رفيق هو تطبيق موبايل يساعد المستخدمين على تذكر مواعيد أدويتهم من خلال التذكيرات، لتسهيل متابعة الأدوية والالتزام بمواعيد تناولها.',
    proj_work: 'يشمل العمل على المشروع',
    pw_1: 'UX Research and UX Process', pw_2: 'User Flow', pw_3: 'Wireframes', pw_4: 'User Persona',
    pw_5: 'Empathy Map', pw_6: 'Competitor Analysis', pw_7: 'Design System', pw_8: 'Final UI Screens',
    pw_9: 'Interactive Figma Prototype',
    proj_cta: 'عرض المشروع على بيهانس',
    img_cover: 'غلاف مشروع رفيق يعرض نموذجين لهاتف محمول',
    img_overview: 'نظرة عامة على مشروع رفيق: المشكلة والحل والفئة المستهدفة وخطوات العمل',
    img_screens: 'مجموعة الشاشات النهائية لتطبيق رفيق',
    img_ds: 'نظام تصميم رفيق: الخطوط والألوان ومكونات الواجهة',
    cap_overview: 'نظرة عامة على المشروع', cap_screens: 'الشاشات النهائية', cap_ds: 'نظام التصميم',

    serv_title: 'الخدمات',
    serv_name: 'تصميم تجربة المستخدم وواجهات تطبيقات الموبايل',
    serv_desc: 'أقدم خدمات تصميم تجربة المستخدم وواجهات تطبيقات الموبايل، بدايةً من فهم المستخدم واحتياجاته، مرورًا بمرحلة البحث وتحليل المعلومات، وصولًا إلى تصميم واجهات واضحة ومتناسقة بصريًا.',
    st_a: 'أبحاث تجربة المستخدم', st_a1: 'مقابلات واستبيانات المستخدمين', st_a2: 'تحليل المنافسين', st_a3: 'خريطة التعاطف', st_a4: 'شخصيات المستخدمين', st_a5: 'خريطة رحلة المستخدم',
    st_b: 'هيكلة تجربة المستخدم', st_b1: 'مسار المستخدم', st_b2: 'الهياكل الأولية (Wireframing)',
    st_c: 'تصميم الواجهات', st_c1: 'اختيار الألوان', st_c2: 'اختيار الخطوط', st_c3: 'نظام تصميم أساسي (الألوان والخطوط والمكونات)', st_c4: 'الشاشات النهائية للواجهات',
    st_d: 'النماذج التفاعلية', st_d1: 'نموذج تفاعلي أساسي باستخدام Figma',
    serv_cta_text: 'هل ترغب في التعاون أو لديك مشروع تود مناقشته؟ يسعدني التواصل معك.',
    serv_cta_btn: 'تواصل معي',

    cert_title: 'الشهادات',
    cert_empty: 'سيتم إضافة الشهادات قريبًا.',

    fb_title: 'الآراء والتقييمات',
    fb_sub: 'تخضع جميع الآراء والتقييمات المرسلة للمراجعة قبل ظهورها للعامة.',
    fb_name: 'الاسم', fb_rating: 'التقييم', fb_comment: 'التعليق', fb_submit: 'إرسال التقييم',
    starLabel: (n) => `${n} من 5 نجوم`,
    errName: 'من فضلك أدخل اسمك (حرفان على الأقل).',
    errRating: 'من فضلك اختر تقييمًا من 1 إلى 5 نجوم.',
    errCommentShort: 'من فضلك اكتب تعليقًا لا يقل عن 10 أحرف.',
    errCommentLinks: 'لا يُسمح بإضافة روابط في التعليق.',
    errTooFast: 'من فضلك خذ لحظة لمراجعة ملاحظاتك ثم حاول مرة أخرى.',
    errCooldown: 'لقد أرسلت ملاحظات مؤخرًا. من فضلك انتظر دقيقة قبل إرسال ملاحظات أخرى.',
    msgNotConfigured: 'إرسال الملاحظات غير مفعّل بعد، لذلك لم يتم إرسال أو حفظ أي شيء. من فضلك حاول لاحقًا.',
    msgSending: 'جارٍ الإرسال…',
    msgSuccess: 'شكرًا لك! تم استلام ملاحظاتك وهي الآن قيد المراجعة، ولن تظهر للعامة إلا بعد الموافقة عليها.',
    msgFail: 'تعذر إرسال ملاحظاتك. من فضلك حاول لاحقًا.',

    contact_title: 'تواصل معي',
    contact_sub: 'يمكنك التواصل معي مباشرة عبر الوسائل التالية.',
    contact_email: 'البريد الإلكتروني',

    footer_name: 'سارة السعيد',
    footer_copy: '© 2026 سارة السعيد. جميع الحقوق محفوظة.',
    footer_line: 'صُمم بعناية، وبُني بهدف.',
    toTop: 'العودة إلى الأعلى', close: 'إغلاق'
  }
};

/* =========================================================
   3. APP
   ========================================================= */
(function () {
  'use strict';

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let currentLang = 'en';
  const t = (key, ...args) => {
    const v = (I18N[currentLang] && I18N[currentLang][key]) ?? I18N.en[key] ?? key;
    return typeof v === 'function' ? v(...args) : v;
  };

  /* ---------- Safe localStorage (language preference only) ---------- */
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  /* ---------- Language ---------- */
  function applyLanguage(lang) {
    if (!I18N[lang]) lang = 'en';
    currentLang = lang;
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('docTitle');

    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('[data-i18n-alt]').forEach(el => { el.setAttribute('alt', t(el.dataset.i18nAlt)); });

    // language switcher state
    $$('[data-lang-toggle]').forEach(btn => {
      btn.setAttribute('aria-label', t('langSwitchLabel'));
      $$('[data-lang-opt]', btn).forEach(o => o.classList.toggle('is-current', o.dataset.langOpt === lang));
    });

    // menu button label depends on state
    updateMenuLabel();
    // star labels
    $$('#stars label').forEach(l => l.setAttribute('aria-label', t('starLabel', l.dataset.star)));
    // placeholders / dynamic pieces
    refreshLinks();
    refreshCv();
    refreshFormMessages();

    store.set('lang', lang);
  }

  /* ---------- Links from CONFIG ---------- */
  function resolveLink(kind) {
    const c = CONFIG;
    switch (kind) {
      case 'linkedin':       return c.LINKEDIN_URL || '';
      case 'behance':        return c.BEHANCE_URL || '';
      case 'behanceProject': return c.BEHANCE_PROJECT_URL || '';
      case 'whatsapp': {
        const digits = String(c.WHATSAPP_NUMBER || '').replace(/\D/g, '');
        return digits ? `https://wa.me/${digits}` : '';
      }
      case 'email':          return c.EMAIL_ADDRESS ? `mailto:${c.EMAIL_ADDRESS}` : '';
      default:               return '';
    }
  }

  function refreshLinks() {
    $$('[data-link]').forEach(a => {
      const href = resolveLink(a.dataset.link);
      if (href) {
        a.setAttribute('href', href);
        a.removeAttribute('aria-disabled');
        a.removeAttribute('title');
        a.classList.remove('is-pending');
        if (/^https?:/i.test(href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      } else {
        a.removeAttribute('href');
        a.removeAttribute('target');
        a.setAttribute('role', 'link');
        a.setAttribute('aria-disabled', 'true');
        a.setAttribute('title', t('linkSoon'));
        a.classList.add('is-pending');
      }
    });
  }

  // Inactive placeholder links never navigate
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-link][aria-disabled="true"], [data-cv][aria-disabled="true"]');
    if (a) e.preventDefault();
  });

  /* ---------- CV button (disabled until CONFIG.CV_URL is set) ---------- */
  function refreshCv() {
    $$('[data-cv]').forEach(a => {
      if (CONFIG.CV_URL) {
        a.setAttribute('href', CONFIG.CV_URL);
        a.setAttribute('download', '');
        a.removeAttribute('aria-disabled');
        a.removeAttribute('title');
      } else {
        a.removeAttribute('href');
        a.removeAttribute('download');
        a.setAttribute('role', 'link');
        a.setAttribute('aria-disabled', 'true');
        a.setAttribute('title', t('cvSoon'));
      }
    });
  }

  /* ---------- Profile photo ---------- */
  function initPhoto() {
    if (!CONFIG.PROFILE_PHOTO_URL) return;
    const img = $('#photoImg');
    img.addEventListener('load', () => { img.hidden = false; $('#photoPlaceholder').hidden = true; });
    img.src = CONFIG.PROFILE_PHOTO_URL;
  }

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menuToggle');
  const nav = $('#primaryNav');
  const mq = window.matchMedia('(max-width: 1240px)');

  function updateMenuLabel() {
    const open = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-label', t(open ? 'menuClose' : 'menuOpen'));
  }
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.body.style.overflow = open && mq.matches ? 'hidden' : '';
    updateMenuLabel();
  }
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a[href^="#"]')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
  });
  mq.addEventListener('change', () => setMenu(false));

  // Hide the off-canvas menu from keyboard/AT when closed on small screens
  function syncNavInert() {
    const hidden = mq.matches && !nav.classList.contains('is-open');
    if (hidden) nav.setAttribute('inert', ''); else nav.removeAttribute('inert');
  }
  new MutationObserver(syncNavInert).observe(nav, { attributes: true, attributeFilter: ['class'] });
  mq.addEventListener('change', syncNavInert);
  syncNavInert();

  /* ---------- Header state, back-to-top ---------- */
  const header = $('#siteHeader');
  const toTop = $('#toTop');
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 10);
    if (y > 600) { toTop.hidden = false; requestAnimationFrame(() => toTop.classList.add('is-visible')); }
    else { toTop.classList.remove('is-visible'); setTimeout(() => { if (window.scrollY <= 600) toTop.hidden = true; }, 250); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' }));

  /* ---------- Active nav link while scrolling ---------- */
  const navLinks = $$('[data-nav]');
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  function setActive(id) {
    navLinks.forEach(a => {
      const on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(s => spy.observe(s));
  }
  setActive('home');

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(el => io.observe(el));
  }

  /* ---------- Image lightbox (shows the original file, uncropped) ---------- */
  const dialog = $('#lightbox');
  const lbImg = $('#lightboxImg');
  let lastTrigger = null;
  $$('[data-lightbox]').forEach(btn => {
    btn.addEventListener('click', () => {
      const img = $('img', btn);
      lastTrigger = btn;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      if (typeof dialog.showModal === 'function') dialog.showModal();
    });
  });
  $('#lightboxClose').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { if (lastTrigger) lastTrigger.focus(); });

  /* ---------- Language switch ---------- */
  $$('[data-lang-toggle]').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(currentLang === 'en' ? 'ar' : 'en'));
  });

  /* =========================================================
     4. FEEDBACK FORM
     ========================================================= */
  const form = $('#feedbackForm');
  const fields = {
    name: $('#fbName'), comment: $('#fbComment'), honeypot: $('#fbWebsite'),
    nameErr: $('#fbNameErr'), ratingErr: $('#fbRatingErr'), commentErr: $('#fbCommentErr'),
    status: $('#fbStatus'), submit: $('#fbSubmit'), count: $('#fbCount')
  };
  const COOLDOWN_MS = 60 * 1000;     // one submission per minute per page visit
  const MIN_FILL_MS = 4000;          // forms submitted faster than this are likely bots
  const formShownAt = Date.now();
  let lastSubmitAt = 0;              // in-memory only — not a database

  // remember which message key each element currently shows, so language switches re-translate it
  const shown = { name: null, rating: null, comment: null, status: null, statusType: null };

  function setFieldError(field, key) {
    shown[field] = key;
    const errEl = fields[field + 'Err'];
    errEl.textContent = key ? t(key) : '';
    const input = field === 'rating' ? null : fields[field];
    if (input) input.setAttribute('aria-invalid', key ? 'true' : 'false');
  }
  function setStatus(key, type) {
    shown.status = key; shown.statusType = type || null;
    fields.status.textContent = key ? t(key) : '';
    fields.status.className = 'form-status' + (type ? ' is-' + type : '');
  }
  function refreshFormMessages() {
    ['name', 'rating', 'comment'].forEach(f => { if (shown[f]) fields[f + 'Err'].textContent = t(shown[f]); });
    if (shown.status) fields.status.textContent = t(shown.status);
  }

  // star rating visuals
  const starLabels = $$('#stars label');
  function paintStars(value) { starLabels.forEach(l => l.classList.toggle('on', Number(l.dataset.star) <= value)); }
  const checkedRating = () => { const c = $('input[name="rating"]:checked', form); return c ? Number(c.value) : 0; };
  starLabels.forEach(l => {
    l.addEventListener('mouseenter', () => paintStars(Number(l.dataset.star)));
    l.addEventListener('mouseleave', () => paintStars(checkedRating()));
  });
  $$('input[name="rating"]', form).forEach(r => r.addEventListener('change', () => { paintStars(checkedRating()); setFieldError('rating', null); }));

  fields.comment.addEventListener('input', () => {
    fields.count.textContent = `${fields.comment.value.length} / 600`;
  });
  fields.name.addEventListener('input', () => { if (shown.name) setFieldError('name', null); });
  fields.comment.addEventListener('input', () => { if (shown.comment) setFieldError('comment', null); });

  const URL_PATTERN = /(https?:\/\/|www\.|[a-z0-9-]+\.(com|net|org|io|ru|cn|xyz|top|info)\b)/i;

  function validate(values) {
    let ok = true;
    if (values.name.length < 2 || values.name.length > 60) { setFieldError('name', 'errName'); ok = false; } else setFieldError('name', null);
    if (!values.rating) { setFieldError('rating', 'errRating'); ok = false; } else setFieldError('rating', null);
    if (values.comment.length < 10) { setFieldError('comment', 'errCommentShort'); ok = false; }
    else if (URL_PATTERN.test(values.comment) || URL_PATTERN.test(values.name)) { setFieldError('comment', 'errCommentLinks'); ok = false; }
    else setFieldError('comment', null);
    return ok;
  }

  /* ---------------------------------------------------------
     BACKEND INTEGRATION POINT
     Set CONFIG.FEEDBACK_API_URL to your endpoint. This function POSTs JSON:
       { name, rating, comment, status: 'pending_review', language, submittedAt, elapsedMs }
     Your server MUST (do not rely on the browser):
       - force status = 'pending_review' regardless of what is sent
       - re-validate and sanitize every field
       - rate-limit per IP and verify a CAPTCHA (e.g. Cloudflare Turnstile / reCAPTCHA)
       - only publish entries after the portfolio owner approves them
     Return any 2xx response on success.
     --------------------------------------------------------- */
  async function submitFeedback(payload) {
    if (!CONFIG.FEEDBACK_API_URL) return { ok: false, reason: 'not_configured' };
    try {
      const res = await fetch(CONFIG.FEEDBACK_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      return { ok: res.ok, reason: res.ok ? null : 'http_' + res.status };
    } catch (err) {
      return { ok: false, reason: 'network' };
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setStatus(null);

    // Basic spam protection ---------------------------------
    if (fields.honeypot.value.trim() !== '') return;             // honeypot filled → silently drop
    const elapsed = Date.now() - formShownAt;

    const values = {
      name: fields.name.value.trim().replace(/\s+/g, ' '),
      rating: checkedRating(),
      comment: fields.comment.value.trim()
    };
    if (!validate(values)) {
      const firstBad = !shown.name ? (!shown.rating ? fields.comment : $('input[name="rating"]', form)) : fields.name;
      firstBad.focus();
      return;
    }
    if (elapsed < MIN_FILL_MS) { setStatus('errTooFast', 'error'); return; }
    if (Date.now() - lastSubmitAt < COOLDOWN_MS) { setStatus('errCooldown', 'error'); return; }

    // Backend not connected: say so honestly, send/store nothing
    if (!CONFIG.FEEDBACK_API_URL) { setStatus('msgNotConfigured', 'info'); return; }

    fields.submit.disabled = true;
    setStatus('msgSending', 'info');
    const result = await submitFeedback({
      name: values.name,
      rating: values.rating,
      comment: values.comment,
      status: 'pending_review',
      language: currentLang,
      submittedAt: new Date().toISOString(),
      elapsedMs: elapsed
    });
    fields.submit.disabled = false;

    if (result.ok) {
      lastSubmitAt = Date.now();
      setStatus('msgSuccess', 'ok');
      form.reset();
      paintStars(0);
      fields.count.textContent = '0 / 600';
    } else {
      setStatus('msgFail', 'error');
    }
  });

  /* ---------- Init ---------- */
  initPhoto();
  const saved = store.get('lang');
  applyLanguage(saved === 'ar' ? 'ar' : 'en');
  onScroll();
})();
