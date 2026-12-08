const I18N = {
  en: {
    nav_about: "About", nav_skills: "Skills", nav_projects: "Projects", nav_contact: "Contact",
    hero_badge: "Available for work", hero_name: "Inapanuri Aajesh Babu",
    hero_role: "Aspiring AI/ML Engineer — B.Tech in Artificial Intelligence and Machine Learning",
    hero_cta_projects: "View Projects ↓", hero_cta_hello: "Say Hello ↗",
    stat_years: "Years coding", stat_projects: "Shipped projects", stat_stacks: "Core stacks",
    about_title1: "About", about_title2: "Me.",
    about_p1: "I'm Inapanuri Aajesh Babu, an aspiring AI/ML engineer pursuing a B.Tech in Artificial Intelligence and Machine Learning at St. Mary's Engineering College in Hyderabad.",
    about_p2: "Based in Hyderabad, Telangana, India, I work with programming, web development, machine learning, and generative AI.",
    feature1_title: "Education", feature1_desc: "B.Tech in Artificial Intelligence and Machine Learning, St. Mary's Engineering College, Hyderabad",
    feature2_title: "Location", feature2_desc: "Hyderabad, Telangana, India",
    skills_title: "Skills & Tools.", skills_backend: "BACKEND", skills_db: "DATABASE", skills_other: "OTHER",
    projects_title: "Selected Projects.",
    proj_view: "View Project",
    contact_title1: "Let's Connect", contact_title2: "Together.",
    form_name: "NAME *", form_email: "EMAIL *", form_type: "PROJECT TYPE",
    form_type_web: "Web Application", form_type_api: "API / Backend", form_type_other: "Other",
    form_message: "MESSAGE *", form_message_ph: "Tell me about your project...", form_send: "Send Message ➤",
    back_to_top: "↑ Back to top"
  },
  fa: {
    nav_about: "درباره من", nav_skills: "مهارت‌ها", nav_projects: "پروژه‌ها", nav_contact: "تماس",
    hero_badge: "آماده همکاری", hero_name: "اینپانوری آجش بابو",
    hero_role: "مهندس مشتاق هوش مصنوعی و یادگیری ماشین — کارشناسی هوش مصنوعی و یادگیری ماشین",
    hero_cta_projects: "مشاهده پروژه‌ها ↓", hero_cta_hello: "سلام بگو ↗",
    stat_years: "سال کدنویسی", stat_projects: "پروژه تحویل‌شده", stat_stacks: "استک اصلی",
    about_title1: "درباره", about_title2: "من.",
    about_p1: "من اینپانوری آجش بابو هستم، مهندس مشتاق هوش مصنوعی و یادگیری ماشین. در حال گذراندن کارشناسی هوش مصنوعی و یادگیری ماشین در کالج مهندسی سنت مری، حیدرآباد هستم.",
    about_p2: "در حیدرآباد، تلانگانا، هند زندگی می‌کنم و با برنامه‌نویسی، توسعه وب، یادگیری ماشین و هوش مصنوعی مولد کار می‌کنم.",
    feature1_title: "تحصیلات", feature1_desc: "کارشناسی هوش مصنوعی و یادگیری ماشین، کالج مهندسی سنت مری، حیدرآباد",
    feature2_title: "موقعیت", feature2_desc: "حیدرآباد، تلانگانا، هند",
    skills_title: "مهارت‌ها و ابزارها.", skills_backend: "بک‌اند", skills_db: "پایگاه داده", skills_other: "سایر",
    projects_title: "پروژه‌های منتخب.",
    proj_view: "مشاهده پروژه",
    contact_title1: "بیایید وصل شویم", contact_title2: "با هم.",
    form_name: "نام *", form_email: "ایمیل *", form_type: "نوع پروژه",
    form_type_web: "وب‌اپلیکیشن", form_type_api: "API / بک‌اند", form_type_other: "سایر",
    form_message: "پیام *", form_message_ph: "درباره پروژه‌تان بنویسید...", form_send: "ارسال پیام ➤",
    back_to_top: "↑ بازگشت به بالا"
  }
};

function applyLang(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const key = el.getAttribute("data-i18n-ph");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  const toggle = document.getElementById("langToggle");
  if (toggle) toggle.textContent = lang === "fa" ? "EN" : "FA";
  localStorage.setItem("lang", lang);
}
