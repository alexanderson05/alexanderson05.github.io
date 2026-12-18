export const site = {
  name: 'Alex Project',
  githubUsername: 'alexanderson05',
  githubUrl: 'https://github.com/alexanderson05',
  telegramUrl: 'https://t.me/alexanderson05',
  canonicalUrl: 'https://alexanderson05.github.io/',
  repositoryUrl: 'https://github.com/alexanderson05/alexanderson05.github.io',
  formEndpoint: '',
  fallbackStats: { publicRepos: 7, followers: 5, listedStars: 23 }
};

export const services = [
  {
    id:'translation', icon:'Aa', status:'available', category:'language',
    title:{en:'Translation & Language Services',fa:'خدمات ترجمه و زبان'},
    description:{en:'English–Persian translation, editing, proofreading, technical text translation, localization, and website or app copy. Certified translation is not claimed.',fa:'ترجمه انگلیسی–فارسی، ویرایش، نمونه‌خوانی، ترجمه متن فنی، بومی‌سازی و متن وب‌سایت یا برنامه. ادعای ترجمه رسمی نمی‌شود.'},
    scope:{en:'Documents, interfaces, product copy, technical guides, and bilingual content with terminology consistency.',fa:'اسناد، رابط‌ها، متن محصول، راهنمای فنی و محتوای دوزبانه با انسجام اصطلاحات.'},
    deliverables:{en:['Translated text','Edited / proofread version','Terminology notes when useful'],fa:['متن ترجمه‌شده','نسخه ویرایش‌شده / نمونه‌خوانی‌شده','یادداشت اصطلاحات در صورت نیاز']},
    skills:['Persian','English','Localization','Editing'], related:['ZHE / ژ','Bilingual project documentation']
  },
  {
    id:'websites', icon:'</>', status:'practical', category:'web',
    title:{en:'Website Development',fa:'توسعه وب‌سایت'},
    description:{en:'Personal, portfolio, landing, and small-business websites with responsive interfaces and maintainable structure.',fa:'وب‌سایت شخصی، نمونه‌کار، لندینگ و کسب‌وکار کوچک با رابط واکنش‌گرا و ساختار قابل نگهداری.'},
    scope:{en:'Design implementation, frontend development, bilingual/RTL layouts, performance, accessibility, and iterative improvements.',fa:'پیاده‌سازی طراحی، توسعه فرانت‌اند، چیدمان دوزبانه و راست‌به‌چپ، عملکرد، دسترس‌پذیری و بهبود تدریجی.'},
    deliverables:{en:['Responsive website','Source code','Deployment setup','Basic SEO metadata'],fa:['وب‌سایت واکنش‌گرا','کد منبع','تنظیم استقرار','فراداده پایه سئو']},
    skills:['HTML','CSS','JavaScript','Tailwind CSS','Vite'], related:['Alex Project website','Telegram Mini Apps']
  },
  {
    id:'telegram', icon:'✈', status:'practical', category:'automation',
    title:{en:'Telegram Bots & Automation',fa:'ربات تلگرام و اتوماسیون'},
    description:{en:'Telegram bots, Mini Apps, notifications, admin flows, and automated workflows powered by the Telegram Bot API and Cloudflare Workers.',fa:'ربات تلگرام، مینی‌اپ، اعلان، جریان مدیریت و گردش‌کار خودکار با Telegram Bot API و Cloudflare Workers.'},
    scope:{en:'Commands, menus, forms, subscriptions, support flows, scheduled jobs, data processing, and small-business automation.',fa:'دستورها، منوها، فرم‌ها، اشتراک، پشتیبانی، کار زمان‌بندی‌شده، پردازش داده و اتوماسیون کسب‌وکار کوچک.'},
    deliverables:{en:['Working bot / Mini App','Configuration guide','Deployment notes','Test checklist'],fa:['ربات / مینی‌اپ فعال','راهنمای تنظیمات','یادداشت استقرار','چک‌لیست آزمون']},
    skills:['Telegram Bot API','Cloudflare Workers','D1','JavaScript','TypeScript'], related:['AnderX VPN Bot','Automantion Alex']
  },
  {
    id:'utilities', icon:'⚙', status:'practical', category:'software',
    title:{en:'Software & Utility Development',fa:'توسعه نرم‌افزار و ابزار کاربردی'},
    description:{en:'Small custom applications, browser tools, desktop utilities, and workflow tools focused on a clear practical job.',fa:'برنامه‌های سفارشی کوچک، ابزار مرورگر، ابزار دسکتاپ و ابزار گردش‌کار با تمرکز بر یک کار عملی روشن.'},
    scope:{en:'Problem definition, interface, local data handling, packaging guidance, and documentation.',fa:'تعریف مسئله، رابط کاربری، مدیریت داده محلی، راهنمای بسته‌بندی و مستندات.'},
    deliverables:{en:['Functional utility','User instructions','Source code','Known-limitations note'],fa:['ابزار فعال','دستورالعمل کاربر','کد منبع','یادداشت محدودیت‌های شناخته‌شده']},
    skills:['JavaScript','Android / Kotlin','WPF / .NET','SQLite'], related:['PassAnder','AlexiRay']
  },
  {
    id:'apis', icon:'⇄', status:'practical', category:'automation',
    title:{en:'API & Integration Services',fa:'خدمات API و یکپارچه‌سازی'},
    description:{en:'REST API, Telegram, and Cloudflare integrations that connect services and move data reliably between them.',fa:'یکپارچه‌سازی REST API، تلگرام و Cloudflare برای اتصال سرویس‌ها و انتقال مطمئن داده میان آن‌ها.'},
    scope:{en:'Webhooks, scheduled synchronization, notifications, data transformation, error handling, and secure secret configuration.',fa:'وب‌هوک، همگام‌سازی زمان‌بندی‌شده، اعلان، تبدیل داده، مدیریت خطا و تنظیم امن اسرار.'},
    deliverables:{en:['Integration code','Environment template','Failure-state handling','Setup documentation'],fa:['کد یکپارچه‌سازی','قالب محیط','مدیریت وضعیت خطا','مستندات راه‌اندازی']},
    skills:['REST APIs','Webhooks','Cloudflare Workers','JSON','SQL'], related:['AnderX VPN Bot','PassAnder sync architecture']
  },
  {
    id:'networking', icon:'◎', status:'practical', category:'networking',
    title:{en:'Networking & Technical Tools',fa:'ابزارهای شبکه و فنی'},
    description:{en:'Lawful networking-related software, configuration management utilities, and browser-scoped connection tools for configurations the user is authorized to use.',fa:'نرم‌افزار قانونی مرتبط با شبکه، ابزار مدیریت پیکربندی و ابزار اتصال محدود به مرورگر برای پیکربندی‌هایی که کاربر مجاز به استفاده از آن‌هاست.'},
    scope:{en:'Xray, sing-box, and V2Ray client interfaces; subscription/config handling; diagnostics; routing controls. No unauthorized access or third-party service guarantees.',fa:'رابط کلاینت Xray، sing-box و V2Ray؛ مدیریت اشتراک و پیکربندی؛ عیب‌یابی؛ کنترل مسیریابی. بدون دسترسی غیرمجاز یا تضمین سرویس شخص ثالث.'},
    deliverables:{en:['Client interface / utility','Configuration workflow','Diagnostics','Safety and limitation notes'],fa:['رابط کلاینت / ابزار','گردش‌کار پیکربندی','عیب‌یابی','یادداشت ایمنی و محدودیت']},
    skills:['Xray','sing-box','V2Ray','Chrome Extensions','SOCKS5'], related:['AlexiRay','Asanshekan']
  },
  {
    id:'documentation', icon:'¶', status:'practical', category:'language',
    title:{en:'Technical Documentation',fa:'مستندات فنی'},
    description:{en:'Technical documentation, user guides, software instructions, Persian technical writing, and bilingual documentation.',fa:'مستندات فنی، راهنمای کاربر، دستورالعمل نرم‌افزار، نگارش فنی فارسی و مستندات دوزبانه.'},
    scope:{en:'README files, installation guides, troubleshooting, configuration references, and structured product help.',fa:'فایل README، راهنمای نصب، رفع اشکال، مرجع تنظیمات و راهنمای ساخت‌یافته محصول.'},
    deliverables:{en:['Structured guide','Bilingual version when scoped','Examples and checklists','Maintenance-friendly source'],fa:['راهنمای ساخت‌یافته','نسخه دوزبانه در صورت تعریف دامنه','مثال و چک‌لیست','منبع قابل نگهداری']},
    skills:['Technical writing','Persian','English','Markdown','Information architecture'], related:['AnderX documentation','PassAnder documentation']
  },
  {
    id:'education', icon:'✎', status:'complementary', category:'education',
    title:{en:'Educational & Digital Content',fa:'محتوای آموزشی و دیجیتال'},
    description:{en:'Educational content preparation, digital learning materials, technical tutorials, and structured documentation as a complementary service.',fa:'آماده‌سازی محتوای آموزشی، مواد یادگیری دیجیتال، آموزش فنی و مستندات ساخت‌یافته به‌عنوان خدمت مکمل.'},
    scope:{en:'Lesson structure, explanations, examples, exercises, and clear learning pathways for defined topics.',fa:'ساختار درس، توضیح، مثال، تمرین و مسیر یادگیری روشن برای موضوع‌های مشخص.'},
    deliverables:{en:['Structured material','Tutorial draft','Examples / exercises','Review pass'],fa:['ماده ساخت‌یافته','پیش‌نویس آموزش','مثال / تمرین','بازبینی']},
    skills:['Instructional structure','Translation','Technical writing','Digital publishing'], related:['ZHE / ژ']
  }
];

export const projects = [
  {
    id:'alexiray', category:'personal', filters:['web','networking'], icon:'◉', version:'v2.0.0', license:'MIT', stars:5,
    title:{en:'AlexiRay',fa:'AlexiRay'},
    status:{en:'Released personal project',fa:'پروژه شخصی منتشرشده'},
    description:{en:'A Chrome-only V2Ray/Xray and sing-box client with a liquid-glass interface. It routes Chrome traffic through a local SOCKS5 proxy without changing Windows system-wide proxy settings or unrelated applications.',fa:'کلاینت V2Ray/Xray و sing-box مخصوص Chrome با رابط شیشه‌ای. ترافیک Chrome را از پروکسی محلی SOCKS5 عبور می‌دهد، بدون تغییر تنظیمات پروکسی سراسری Windows یا برنامه‌های دیگر.'},
    highlights:{en:['Dual Xray-core / sing-box engine','Subscriptions and config links','Ping and real-delay tests','Global and bypass routing modes','Persian and English UI'],fa:['موتور دوگانه Xray-core و sing-box','اشتراک و لینک پیکربندی','آزمون پینگ و تأخیر واقعی','حالت‌های مسیریابی سراسری و دورزدن','رابط فارسی و انگلیسی']},
    tech:['JavaScript','Chrome Extension','Xray-core','sing-box','Native Messaging'], url:'https://github.com/alexanderson05/AlexiRay', linkType:'repo'
  },
  {
    id:'anderx', category:'personal', filters:['automation','networking','web'], icon:'✈', version:'v3.0.0', license:'MIT', stars:4,
    title:{en:'AnderX VPN Bot',fa:'AnderX VPN Bot'},
    status:{en:'Released personal project',fa:'پروژه شخصی منتشرشده'},
    description:{en:'A self-hosted Telegram bot, Mini App, and web admin for managing VPN subscription catalogs, orders, delivery, wallet, support tickets, and related workflows on Cloudflare Workers and D1.',fa:'ربات تلگرام، مینی‌اپ و پنل مدیریت وب خودمیزبان برای مدیریت کاتالوگ اشتراک VPN، سفارش، تحویل، کیف پول، تیکت پشتیبانی و گردش‌کارهای مرتبط روی Cloudflare Workers و D1.'},
    highlights:{en:['Telegram catalog and ordering','Mini App and web admin','D1-backed state','Support and wallet flows','Bilingual documentation'],fa:['کاتالوگ و سفارش تلگرام','مینی‌اپ و پنل مدیریت وب','وضعیت مبتنی بر D1','جریان پشتیبانی و کیف پول','مستندات دوزبانه']},
    tech:['JavaScript','Telegram Bot API','Cloudflare Workers','D1','Mini App'], url:'https://github.com/alexanderson05/AnderX-vpn-bot', linkType:'repo'
  },
  {
    id:'passander', category:'personal', filters:['android','web'], icon:'⬢', version:'v1.0', license:'MIT', stars:1,
    title:{en:'PassAnder',fa:'PassAnder'},
    status:{en:'Released personal project',fa:'پروژه شخصی منتشرشده'},
    description:{en:'An Android password manager with an offline vault and optional encrypted sync, accompanied by backend contracts, Cloudflare Worker components, tests, and bilingual documentation.',fa:'مدیر رمز عبور اندروید با گاوصندوق آفلاین و همگام‌سازی رمزنگاری‌شده اختیاری، همراه با قراردادهای بک‌اند، اجزای Cloudflare Worker، آزمون و مستندات دوزبانه.'},
    highlights:{en:['Encrypted offline vault','Passwords, TOTP, secure notes','Optional self-hosted encrypted sync','Security dashboard and generator','English/Persian RTL interface'],fa:['گاوصندوق رمزنگاری‌شده آفلاین','رمز عبور، TOTP و یادداشت امن','همگام‌سازی رمزنگاری‌شده خودمیزبان اختیاری','داشبورد امنیتی و تولید رمز','رابط انگلیسی/فارسی راست‌به‌چپ']},
    tech:['Kotlin','Jetpack Compose','Room / SQLCipher','Cloudflare Workers','D1'], url:'https://github.com/alexanderson05/PassAnder-app', linkType:'repo'
  },
  {
    id:'automantion', category:'personal', filters:['automation'], icon:'↻', version:'v1.0.0', license:'', stars:4,
    title:{en:'Automantion Alex',fa:'Automantion Alex'},
    status:{en:'Personal automation project',fa:'پروژه اتوماسیون شخصی'},
    description:{en:'A configurable Telegram backup-account auto-reply assistant built around Cloudflare Workers, the Telegram Bot API, and practical automation workflows.',fa:'دستیار پاسخ خودکار قابل تنظیم برای حساب پشتیبان تلگرام، بر پایه Cloudflare Workers، Telegram Bot API و گردش‌کارهای عملی اتوماسیون.'},
    highlights:{en:['Configurable auto-replies','Telegram Bot API','Cloudflare Workers','Automation workflow design'],fa:['پاسخ خودکار قابل تنظیم','Telegram Bot API','Cloudflare Workers','طراحی گردش‌کار اتوماسیون']},
    tech:['TypeScript','JavaScript','Telegram Bot API','Cloudflare Workers'], url:'https://github.com/alexanderson05/automantion-alex', linkType:'repo'
  },
  {
    id:'anonymous-bot', category:'personal', filters:['automation','web'], icon:'◐', version:'', license:'', stars:4,
    title:{en:'Anonymous Bot + Admin Panel',fa:'ربات ناشناس + پنل مدیریت'},
    status:{en:'Personal project',fa:'پروژه شخصی'},
    description:{en:'An anonymous Telegram bot with an admin panel and Mini App powered by Cloudflare Workers and D1.',fa:'ربات ناشناس تلگرام با پنل مدیریت و مینی‌اپ، مبتنی بر Cloudflare Workers و D1.'},
    highlights:{en:['Anonymous messaging flow','Admin panel','Telegram Mini App','D1-backed state'],fa:['جریان پیام ناشناس','پنل مدیریت','مینی‌اپ تلگرام','وضعیت مبتنی بر D1']},
    tech:['JavaScript','Telegram Bot API','Cloudflare Workers','D1'], url:'https://github.com/alexanderson05/anonymous-bot-admin-panel-mini-app', linkType:'repo'
  },
  {
    id:'kollbarbot', category:'personal', filters:['automation'], icon:'⌘', version:'', license:'', stars:5,
    title:{en:'Kollbarbot Discord',fa:'Kollbarbot Discord'},
    status:{en:'Personal project',fa:'پروژه شخصی'},
    description:{en:'A collection of Discord bots with a one-command Ubuntu systemd installer.',fa:'مجموعه‌ای از ربات‌های Discord با نصب‌کننده تک‌دستوری systemd در Ubuntu.'},
    highlights:{en:['Discord bot collection','Ubuntu deployment','systemd installer','Automation utilities'],fa:['مجموعه ربات Discord','استقرار Ubuntu','نصب‌کننده systemd','ابزارهای اتوماسیون']},
    tech:['Python','Discord','Ubuntu','systemd'], url:'https://github.com/alexanderson05/kollbarbot-Discord', linkType:'repo'
  },
  {
    id:'asanshekan', category:'personal', filters:['android','networking','ongoing'], icon:'◇', version:'', license:'', stars:null,
    title:{en:'Asanshekan',fa:'Asanshekan'},
    status:{en:'Ongoing / under development',fa:'در حال توسعه'},
    description:{en:'A Windows and Android VPN application under development. It is presented as ongoing work, without claims of fully verified production connectivity or completed backend infrastructure.',fa:'برنامه VPN برای Windows و Android در حال توسعه. به‌عنوان کار جاری معرفی می‌شود، بدون ادعای اتصال تولیدی کاملاً تأییدشده یا زیرساخت بک‌اند تکمیل‌شده.'},
    highlights:{en:['Windows client direction','Android client direction','Networking interface work','Backend still evolving'],fa:['جهت‌گیری کلاینت Windows','جهت‌گیری کلاینت Android','کار رابط شبکه','بک‌اند همچنان در حال تکامل']},
    tech:['Windows','Android','Networking','VPN tooling'], url:'', linkType:'none'
  },
  {
    id:'zhe', category:'personal', filters:['web','education'], icon:'ژ', version:'', license:'', stars:null,
    title:{en:'ZHE / ژ',fa:'ZHE / ژ'},
    status:{en:'Education platform',fa:'پلتفرم آموزشی'},
    description:{en:'An education and learning platform presented without unsupported claims about ownership or a specific role. The public link is provided for direct inspection.',fa:'پلتفرم آموزش و یادگیری که بدون ادعای پشتیبانی‌نشده درباره مالکیت یا نقش مشخص معرفی می‌شود. لینک عمومی برای بررسی مستقیم ارائه شده است.'},
    highlights:{en:['Learning-focused product','Digital education','Content structure'],fa:['محصول یادگیری‌محور','آموزش دیجیتال','ساختار محتوا']},
    tech:['Web','Education','Digital content'], url:'https://biazhe.ir', linkType:'site'
  }
];

export const clientProjects = [];
export const collaborations = [];

export const skillGroups = [
  { id:'software', icon:'{ }', title:{en:'Software Development',fa:'توسعه نرم‌افزار'}, items:[['JavaScript','practical'],['TypeScript','working'],['PHP','working'],['Laravel','familiar'],['Git & GitHub','practical']] },
  { id:'web', icon:'</>', title:{en:'Web Development',fa:'توسعه وب'}, items:[['HTML','practical'],['CSS','practical'],['Responsive UI','practical'],['Tailwind CSS','working'],['Vite','working']] },
  { id:'automation', icon:'⇄', title:{en:'Automation & APIs',fa:'اتوماسیون و API'}, items:[['Telegram Bot API','practical'],['Cloudflare Workers','practical'],['REST APIs','practical'],['Webhooks','practical'],['D1 / SQLite / SQL','practical']] },
  { id:'networking', icon:'◎', title:{en:'Networking & VPN Technologies',fa:'فناوری شبکه و VPN'}, items:[['Xray','practical'],['sing-box','practical'],['V2Ray','practical'],['SOCKS5','working'],['Routing controls','working']] },
  { id:'platforms', icon:'▣', title:{en:'Desktop & Android',fa:'دسکتاپ و اندروید'}, items:[['Android','practical'],['Kotlin','working'],['WPF','learning'],['.NET','learning'],['Chrome Extensions','practical']] },
  { id:'language', icon:'Aa', title:{en:'Translation & Language',fa:'ترجمه و زبان'}, items:[['Persian','practical'],['English','practical'],['Localization','working'],['Editing & proofreading','working']] },
  { id:'docs', icon:'¶', title:{en:'Technical Documentation',fa:'مستندات فنی'}, items:[['README & guides','practical'],['Bilingual docs','practical'],['Troubleshooting','working'],['Markdown','practical']] },
  { id:'creative', icon:'✦', title:{en:'Creative & Digital Work',fa:'کار خلاقانه و دیجیتال'}, items:[['Interface design','working'],['Digital content','working'],['Educational structure','familiar'],['Music interests','familiar']] }
];

export const interests = [
  {icon:'⌁', title:{en:'Technology',fa:'فناوری'}, text:{en:'Following how tools evolve and where they can remove real friction.',fa:'دنبال‌کردن تکامل ابزارها و جاهایی که می‌توانند اصطکاک واقعی را حذف کنند.'}},
  {icon:'⚙', title:{en:'Software experimentation',fa:'تجربه‌گری نرم‌افزاری'}, text:{en:'Testing ideas by building small, inspectable systems.',fa:'آزمودن ایده‌ها با ساخت سیستم‌های کوچک و قابل بررسی.'}},
  {icon:'♪', title:{en:'Music',fa:'موسیقی'}, text:{en:'A creative counterweight to technical work and a source of rhythm and mood.',fa:'تعادلی خلاقانه در برابر کار فنی و منبعی از ریتم و حال‌وهوا.'}},
  {icon:'✎', title:{en:'Learning',fa:'یادگیری'}, text:{en:'Continuous learning across software, language, and digital craft.',fa:'یادگیری پیوسته در نرم‌افزار، زبان و مهارت دیجیتال.'}},
  {icon:'Aa', title:{en:'Languages',fa:'زبان‌ها'}, text:{en:'Persian and English as bridges between people and systems.',fa:'فارسی و انگلیسی به‌عنوان پل میان انسان‌ها و سیستم‌ها.'}},
  {icon:'✦', title:{en:'Creative work',fa:'کار خلاقانه'}, text:{en:'Interfaces, words, and visual systems with a personal point of view.',fa:'رابط‌ها، واژه‌ها و سیستم‌های بصری با دیدگاه شخصی.'}},
  {icon:'▣', title:{en:'Digital tools',fa:'ابزارهای دیجیتال'}, text:{en:'Small utilities that make repeated work calmer and clearer.',fa:'ابزارهای کوچکی که کار تکراری را آرام‌تر و روشن‌تر می‌کنند.'}},
  {icon:'↗', title:{en:'Personal development',fa:'رشد شخصی'}, text:{en:'Building independence, discipline, and better judgment over time.',fa:'ساختن استقلال، نظم و قضاوت بهتر در طول زمان.'}}
];
