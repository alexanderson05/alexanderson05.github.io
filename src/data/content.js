export const site = {
  name: 'Alex Anderson',
  githubUsername: 'alexanderson05',
  githubUrl: 'https://github.com/alexanderson05',
  telegramUrl: 'https://t.me/alexanderson05',
  canonicalUrl: 'https://alexanderson05.github.io/',
  repositoryUrl: 'https://github.com/alexanderson05/alexanderson05.github.io',
  formEndpoint: '',
  fallbackStats: { publicRepos: 8, followers: 5, listedStars: 23 }
};

export const services = [
  {
    id:'voiceover', icon:'🎙', status:'practical', category:'language',
    title:{en:'English Voice-Over & Narration',fa:'گویندگی و روایت انگلیسی'},
    description:{en:'English narration for short texts, product and hotel-review videos, explainers, and digital content that needs a clear, natural voice.',fa:'روایت انگلیسی برای متن‌های کوتاه، ویدیوهای محصول و معرفی هتل، ویدیوهای توضیحی و محتوای دیجیتالی که به صدایی روشن و طبیعی نیاز دارد.'},
    scope:{en:'Short-form narration, review and promotional scripts, pronunciation-checked delivery, and clean edited audio.',fa:'روایت فرم کوتاه، متن‌های معرفی و تبلیغاتی، تحویل با بررسی تلفظ و صدای ویرایش‌شده و تمیز.'},
    deliverables:{en:['Recorded narration','Clean edited audio file','Revised take when scoped'],fa:['روایت ضبط‌شده','فایل صوتی ویرایش‌شده و تمیز','ضبط اصلاحی در صورت تعریف دامنه']},
    skills:['English narration','Pronunciation','Audio editing'], related:['Freelance voice-over work']
  },
  {
    id:'video', icon:'▶', status:'practical', category:'creative',
    title:{en:'Video Editing',fa:'تدوین ویدیو'},
    description:{en:'Editing for review, promotional, and social videos — pacing, cuts, captions, and a clean final export.',fa:'تدوین ویدیوهای معرفی، تبلیغاتی و شبکه‌های اجتماعی؛ ریتم، برش، زیرنویس و خروجی نهایی تمیز.'},
    scope:{en:'Hotel and product review videos, short promotional clips, subtitles/captions, and bilingual text overlays.',fa:'ویدیوهای معرفی هتل و محصول، کلیپ‌های تبلیغاتی کوتاه، زیرنویس و متن‌های دوزبانه روی ویدیو.'},
    deliverables:{en:['Edited video export','Captions when scoped','Thumbnail-ready still when scoped'],fa:['خروجی ویدیوی تدوین‌شده','زیرنویس در صورت تعریف دامنه','تصویر آماده کاور در صورت تعریف دامنه']},
    skills:['Video editing','Captions','Bilingual overlays'], related:['Freelance video editing work']
  },
  {
    id:'translation', icon:'Aa', status:'available', category:'language',
    title:{en:'English–Persian Translation',fa:'ترجمه انگلیسی–فارسی'},
    description:{en:'English–Persian translation, editing, proofreading, technical text translation, and localization of websites, apps, and product copy. Certified translation is not claimed.',fa:'ترجمه انگلیسی–فارسی، ویرایش، نمونه‌خوانی، ترجمه متن فنی و بومی‌سازی وب‌سایت، برنامه و متن محصول. ادعای ترجمه رسمی نمی‌شود.'},
    scope:{en:'Documents, interfaces, product copy, technical guides, and bilingual content with terminology consistency.',fa:'اسناد، رابط‌ها، متن محصول، راهنمای فنی و محتوای دوزبانه با انسجام اصطلاحات.'},
    deliverables:{en:['Translated text','Edited / proofread version','Terminology notes when useful'],fa:['متن ترجمه‌شده','نسخه ویرایش‌شده / نمونه‌خوانی‌شده','یادداشت اصطلاحات در صورت نیاز']},
    skills:['Persian','English','Localization','Editing'], related:['Bilingual project documentation','This website (EN/FA)']
  },
  {
    id:'websites', icon:'</>', status:'practical', category:'web',
    title:{en:'Website Development',fa:'توسعه وب‌سایت'},
    description:{en:'Personal, portfolio, landing, and small-business websites — including WordPress/WooCommerce shops — with responsive, bilingual interfaces.',fa:'وب‌سایت شخصی، نمونه‌کار، لندینگ و کسب‌وکار کوچک — از جمله فروشگاه WordPress/WooCommerce — با رابط واکنش‌گرا و دوزبانه.'},
    scope:{en:'Design implementation, frontend development, RTL/LTR layouts, shop setup, payment-gateway configuration guidance, SEO basics, and iterative improvements.',fa:'پیاده‌سازی طراحی، توسعه فرانت‌اند، چیدمان راست‌به‌چپ و چپ‌به‌راست، راه‌اندازی فروشگاه، راهنمای تنظیم درگاه پرداخت، مبانی سئو و بهبود تدریجی.'},
    deliverables:{en:['Responsive website','Source / site access handover','Deployment setup','Basic SEO metadata'],fa:['وب‌سایت واکنش‌گرا','تحویل کد / دسترسی سایت','تنظیم استقرار','فراداده پایه سئو']},
    skills:['HTML','CSS','JavaScript','WordPress','WooCommerce'], related:['Nexo Gadget','Asannio','This website']
  },
  {
    id:'telegram-bots', icon:'✈', status:'practical', category:'automation',
    title:{en:'Telegram Bot Development',fa:'توسعه ربات تلگرام'},
    description:{en:'Telegram bots and Mini Apps for sales, subscriptions, anonymous messaging, support, and admin workflows on Cloudflare Workers.',fa:'ربات و مینی‌اپ تلگرام برای فروش، اشتراک، پیام ناشناس، پشتیبانی و گردش‌کار مدیریت روی Cloudflare Workers.'},
    scope:{en:'Commands, menus, catalogs and orders, wallets, tickets, admin panels, Mini Apps, and D1-backed state.',fa:'دستورها، منوها، کاتالوگ و سفارش، کیف پول، تیکت، پنل مدیریت، مینی‌اپ و وضعیت مبتنی بر D1.'},
    deliverables:{en:['Working bot / Mini App','Admin panel when scoped','Configuration guide','Deployment notes'],fa:['ربات / مینی‌اپ فعال','پنل مدیریت در صورت تعریف دامنه','راهنمای تنظیمات','یادداشت استقرار']},
    skills:['Telegram Bot API','Cloudflare Workers','D1','JavaScript'], related:['AnderX VPN Bot','Anonymous Bot + Admin Panel']
  },
  {
    id:'automation', icon:'↻', status:'practical', category:'automation',
    title:{en:'Telegram Automation',fa:'اتوماسیون تلگرام'},
    description:{en:'Auto-replies, notifications, scheduled jobs, and workflow automation that removes repetitive manual work.',fa:'پاسخ خودکار، اعلان، کار زمان‌بندی‌شده و اتوماسیون گردش‌کار برای حذف کار دستی تکراری.'},
    scope:{en:'Backup-account auto-reply assistants, FAQ matching, channel/group workflows, and scheduled data processing.',fa:'دستیار پاسخ خودکار حساب پشتیبان، تطبیق پرسش‌های متداول، گردش‌کار کانال/گروه و پردازش زمان‌بندی‌شده داده.'},
    deliverables:{en:['Automation workflow','Configuration guide','Test checklist'],fa:['گردش‌کار اتوماسیون','راهنمای تنظیمات','چک‌لیست آزمون']},
    skills:['Telegram Bot API','TypeScript','Cloudflare Workers','Webhooks'], related:['Automantion Alex','Kollbarbot Discord']
  },
  {
    id:'utilities', icon:'⚙', status:'practical', category:'software',
    title:{en:'Small Software & Digital Utilities',fa:'نرم‌افزار کوچک و ابزار دیجیتال'},
    description:{en:'Small custom applications, browser tools, and Android utilities focused on one clear practical job.',fa:'برنامه‌های سفارشی کوچک، ابزار مرورگر و ابزار اندروید با تمرکز بر یک کار عملی روشن.'},
    scope:{en:'Problem definition, interface, local data handling, packaging guidance, and documentation.',fa:'تعریف مسئله، رابط کاربری، مدیریت داده محلی، راهنمای بسته‌بندی و مستندات.'},
    deliverables:{en:['Functional utility','User instructions','Source code','Known-limitations note'],fa:['ابزار فعال','دستورالعمل کاربر','کد منبع','یادداشت محدودیت‌های شناخته‌شده']},
    skills:['JavaScript','Kotlin / Android','Chrome Extensions','SQLite'], related:['PassAnder','AlexiRay']
  },
  {
    id:'apis', icon:'⇄', status:'practical', category:'automation',
    title:{en:'API Integrations',fa:'یکپارچه‌سازی API'},
    description:{en:'REST API, Telegram, and Cloudflare integrations that connect services and move data reliably between them.',fa:'یکپارچه‌سازی REST API، تلگرام و Cloudflare برای اتصال سرویس‌ها و انتقال مطمئن داده میان آن‌ها.'},
    scope:{en:'Webhooks, scheduled synchronization, notifications, data transformation, error handling, and secure secret configuration.',fa:'وب‌هوک، همگام‌سازی زمان‌بندی‌شده، اعلان، تبدیل داده، مدیریت خطا و تنظیم امن اسرار.'},
    deliverables:{en:['Integration code','Environment template','Failure-state handling','Setup documentation'],fa:['کد یکپارچه‌سازی','قالب محیط','مدیریت وضعیت خطا','مستندات راه‌اندازی']},
    skills:['REST APIs','Webhooks','Cloudflare Workers','JSON','SQL'], related:['AnderX VPN Bot','PassAnder sync']
  },
  {
    id:'documentation', icon:'¶', status:'practical', category:'language',
    title:{en:'Technical Documentation',fa:'مستندات فنی'},
    description:{en:'Technical documentation, user guides, and bilingual README files that make software understandable.',fa:'مستندات فنی، راهنمای کاربر و README دوزبانه که نرم‌افزار را قابل فهم می‌کند.'},
    scope:{en:'Installation guides, troubleshooting, configuration references, and structured product help in Persian and English.',fa:'راهنمای نصب، رفع اشکال، مرجع تنظیمات و راهنمای ساخت‌یافته محصول به فارسی و انگلیسی.'},
    deliverables:{en:['Structured guide','Bilingual version when scoped','Examples and checklists'],fa:['راهنمای ساخت‌یافته','نسخه دوزبانه در صورت تعریف دامنه','مثال و چک‌لیست']},
    skills:['Technical writing','Persian','English','Markdown'], related:['AnderX documentation','PassAnder documentation']
  },
  {
    id:'support', icon:'◎', status:'complementary', category:'software',
    title:{en:'Basic Technical Setup & Support',fa:'راه‌اندازی و پشتیبانی فنی پایه'},
    description:{en:'Practical help setting up small digital tools, bots, websites, and lawful networking utilities you are authorized to use.',fa:'کمک عملی برای راه‌اندازی ابزارهای دیجیتال کوچک، ربات‌ها، وب‌سایت‌ها و ابزارهای قانونی شبکه که مجاز به استفاده از آن‌ها هستید.'},
    scope:{en:'Installation guidance, configuration review, troubleshooting, and clear next steps. No unauthorized access or third-party service guarantees.',fa:'راهنمای نصب، بررسی تنظیمات، رفع اشکال و گام‌های بعدی روشن. بدون دسترسی غیرمجاز یا تضمین سرویس شخص ثالث.'},
    deliverables:{en:['Setup session / guide','Configuration checklist','Troubleshooting notes'],fa:['جلسه / راهنمای راه‌اندازی','چک‌لیست تنظیمات','یادداشت رفع اشکال']},
    skills:['Troubleshooting','Configuration','Documentation'], related:['AlexiRay','Telegram bot setups']
  }
];

export const projects = [
  {
    id:'alexiray', categories:['personal','opensource'], filters:['web','networking'], icon:'◉', version:'v2.0.0', license:'MIT', stars:5,
    image:'assets/projects/alexiray-logo.png', imageAlt:{en:'AlexiRay logo',fa:'لوگوی AlexiRay'}, imageKind:'logo',
    title:{en:'AlexiRay',fa:'AlexiRay'},
    status:{en:'Released · open-source',fa:'منتشرشده · متن‌باز'},
    role:{en:'Designer & developer',fa:'طراح و توسعه‌دهنده'},
    description:{en:'A Chrome-only V2Ray/Xray and sing-box client. It routes only Chrome traffic through a local SOCKS5 proxy, leaving Windows system-wide proxy settings and other apps untouched.',fa:'کلاینت V2Ray/Xray و sing-box مخصوص Chrome. فقط ترافیک Chrome را از پروکسی محلی SOCKS5 عبور می‌دهد و تنظیمات پروکسی سراسری Windows و برنامه‌های دیگر را دست نمی‌زند.'},
    highlights:{en:['Dual Xray-core / sing-box engine','Subscriptions and config links','Ping and real-delay tests','Persian and English UI'],fa:['موتور دوگانه Xray-core و sing-box','اشتراک و لینک پیکربندی','آزمون پینگ و تأخیر واقعی','رابط فارسی و انگلیسی']},
    tech:['JavaScript','Chrome Extension','Python','Xray-core','sing-box'], url:'https://github.com/alexanderson05/AlexiRay', linkType:'repo'
  },
  {
    id:'passander', categories:['personal','opensource'], filters:['android','web'], icon:'⬢', version:'v1.0.0', license:'MIT', stars:1,
    image:'assets/projects/passander-vault.png', imageFa:'assets/projects/passander-vault-fa.png', imageAlt:{en:'PassAnder app vault screen (real screenshot, fictional records)',fa:'صفحه گاوصندوق برنامه PassAnder (اسکرین‌شات واقعی، داده‌های ساختگی)'},
    title:{en:'PassAnder',fa:'PassAnder'},
    status:{en:'Released · open-source',fa:'منتشرشده · متن‌باز'},
    role:{en:'Designer & developer',fa:'طراح و توسعه‌دهنده'},
    description:{en:'An Android password manager with an offline encrypted vault and optional self-hosted encrypted sync — passwords, TOTP, secure notes, biometric unlock, English/Persian RTL interface.',fa:'مدیر رمز عبور اندروید با گاوصندوق رمزنگاری‌شده آفلاین و همگام‌سازی رمزنگاری‌شده خودمیزبان اختیاری؛ رمز عبور، TOTP، یادداشت امن، بازکردن بیومتریک و رابط انگلیسی/فارسی.'},
    highlights:{en:['Encrypted offline vault','TOTP and secure notes','Optional encrypted sync','EN/FA RTL interface'],fa:['گاوصندوق رمزنگاری‌شده آفلاین','TOTP و یادداشت امن','همگام‌سازی رمزنگاری‌شده اختیاری','رابط انگلیسی/فارسی راست‌به‌چپ']},
    tech:['Kotlin','Jetpack Compose','Room / SQLCipher','Argon2id','Cloudflare Workers'], url:'https://github.com/alexanderson05/PassAnder-app', linkType:'repo'
  },
  {
    id:'automantion', categories:['personal'], filters:['automation'], icon:'↻', version:'v1.0.0', license:'', stars:4,
    title:{en:'Automantion Alex',fa:'Automantion Alex'},
    status:{en:'Released personal project',fa:'پروژه شخصی منتشرشده'},
    role:{en:'Developer',fa:'توسعه‌دهنده'},
    description:{en:'A configurable Telegram backup-account auto-reply assistant with Persian replies and FAQ matching, built on Cloudflare Workers and D1.',fa:'دستیار پاسخ خودکار قابل تنظیم برای حساب پشتیبان تلگرام با پاسخ‌های فارسی و تطبیق پرسش‌های متداول، روی Cloudflare Workers و D1.'},
    highlights:{en:['Configurable auto-replies','FAQ matching','Telegram Business automation'],fa:['پاسخ خودکار قابل تنظیم','تطبیق پرسش‌های متداول','اتوماسیون Telegram Business']},
    tech:['TypeScript','Telegram Bot API','Cloudflare Workers','D1'], url:'https://github.com/alexanderson05/automantion-alex', linkType:'repo'
  },
  {
    id:'kollbarbot', categories:['personal'], filters:['automation'], icon:'⌘', version:'v1.0.0', license:'', stars:5,
    title:{en:'Kollbarbot Discord',fa:'Kollbarbot Discord'},
    status:{en:'Released personal project',fa:'پروژه شخصی منتشرشده'},
    role:{en:'Developer',fa:'توسعه‌دهنده'},
    description:{en:'A Discord bot with welcome embeds, button tickets with transcripts, and moderation tools — plus a one-command Ubuntu systemd installer.',fa:'ربات Discord با پیام خوش‌آمد، تیکت دکمه‌ای با رونوشت و ابزار مدیریت؛ همراه با نصب‌کننده تک‌دستوری systemd در Ubuntu.'},
    highlights:{en:['Welcome embeds','Ticket system with transcripts','Moderation and warnings','One-command installer'],fa:['پیام خوش‌آمد','سیستم تیکت با رونوشت','مدیریت و اخطار','نصب‌کننده تک‌دستوری']},
    tech:['Python','discord.py','Ubuntu','systemd'], url:'https://github.com/alexanderson05/kollbarbot-Discord', linkType:'repo'
  },
  {
    id:'voiceover-work', categories:['freelance'], filters:['language','creative'], icon:'🎙', version:'', license:'', stars:null,
    title:{en:'English Voice-Over Work',fa:'کار گویندگی انگلیسی'},
    status:{en:'Freelance work · completed',fa:'کار فریلنسری · انجام‌شده'},
    role:{en:'Voice-over artist',fa:'گوینده'},
    description:{en:'Freelance English voice-over for short texts, completed on Karlancer with a 5-star employer review. Recordings belong to the clients, so no audio samples are published here yet.',fa:'گویندگی انگلیسی فریلنسری برای متن‌های کوتاه، انجام‌شده در کارلنسر با نظر پنج‌ستاره کارفرما. ضبط‌ها متعلق به مشتریان است و هنوز نمونه صوتی اینجا منتشر نشده است.'},
    highlights:{en:['Short-text English narration','Pronunciation-checked delivery'],fa:['روایت انگلیسی متن کوتاه','تحویل با بررسی تلفظ']},
    tech:['English narration','Audio editing'], url:'', linkType:'none'
  },
  {
    id:'video-work', categories:['freelance'], filters:['creative'], icon:'▶', version:'', license:'', stars:null,
    title:{en:'Video Editing Work',fa:'کار تدوین ویدیو'},
    status:{en:'Freelance work · completed',fa:'کار فریلنسری · انجام‌شده'},
    role:{en:'Video editor',fa:'تدوین‌گر'},
    description:{en:'Premiere editing of a hotel-review clip, completed on Karlancer with a 5-star employer review — pacing, cuts, and a clean final export.',fa:'تدوین پریمیر کلیپ نقد و بررسی هتل، انجام‌شده در کارلنسر با نظر پنج‌ستاره کارفرما؛ ریتم، برش و خروجی نهایی تمیز.'},
    highlights:{en:['Hotel-review videos','Clean final exports'],fa:['ویدیوهای معرفی هتل','خروجی نهایی تمیز']},
    tech:['Video editing','Captions'], url:'', linkType:'none'
  },
  {
    id:'anderx', categories:['freelance','opensource'], filters:['automation','networking','web'], icon:'✈', version:'v3.0.0', license:'MIT', stars:4,
    image:'assets/projects/anderx-mini-app.webp', imageAlt:{en:'AnderX Mini App home screen (real screenshot, synthetic data)',fa:'صفحه اصلی مینی‌اپ AnderX (اسکرین‌شات واقعی، داده مصنوعی)'},
    title:{en:'AnderX VPN Bot',fa:'AnderX VPN Bot'},
    status:{en:'Freelance origin · open-source edition',fa:'ریشه فریلنسری · نسخه متن‌باز'},
    role:{en:'Developer',fa:'توسعه‌دهنده'},
    description:{en:'A self-hosted Telegram bot, Mini App, and web admin for VPN subscription sales — catalog, orders, wallet, support tickets. It began as freelance work; the public open-source edition on GitHub is a modified version of the original commissioned build, not an identical copy.',fa:'ربات تلگرام، مینی‌اپ و پنل مدیریت وب خودمیزبان برای فروش اشتراک VPN؛ کاتالوگ، سفارش، کیف پول و تیکت پشتیبانی. کار با یک پروژه فریلنسری آغاز شد؛ نسخه عمومی متن‌باز در GitHub نسخه‌ای تغییر‌یافته از ساخت اولیه سفارشی است، نه کپی یکسان آن.'},
    highlights:{en:['Catalog, orders and wallet','Mini App + web admin','Support tickets','Bilingual documentation'],fa:['کاتالوگ، سفارش و کیف پول','مینی‌اپ و پنل مدیریت وب','تیکت پشتیبانی','مستندات دوزبانه']},
    tech:['JavaScript','Telegram Bot API','Cloudflare Workers','D1'], url:'https://github.com/alexanderson05/AnderX-vpn-bot', linkType:'repo'
  },
  {
    id:'anonymous-bot', categories:['freelance'], filters:['automation','web'], icon:'◐', version:'v1.1.0', license:'', stars:4,
    image:'assets/projects/anonymous-mini-app.png', imageAlt:{en:'Anonymous Bot Mini App settings screen (real screenshot)',fa:'صفحه تنظیمات مینی‌اپ ربات ناشناس (اسکرین‌شات واقعی)'},
    title:{en:'Anonymous Bot + Admin Panel',fa:'ربات ناشناس + پنل مدیریت'},
    status:{en:'Freelance origin · public edition',fa:'ریشه فریلنسری · نسخه عمومی'},
    role:{en:'Developer',fa:'توسعه‌دهنده'},
    description:{en:'An anonymous Telegram messaging bot with a Mini App inbox and a granular-permission admin panel. Like AnderX, it started as freelance work; the public GitHub edition is modified compared with the original commissioned version.',fa:'ربات پیام ناشناس تلگرام با صندوق ورودی مینی‌اپ و پنل مدیریت با دسترسی‌های جزئی. مانند AnderX با کار فریلنسری آغاز شد؛ نسخه عمومی GitHub نسبت به نسخه اولیه سفارشی تغییر کرده است.'},
    highlights:{en:['Anonymous messaging flow','Mini App inbox (EN/FA)','Admin panel: broadcasts, tickets, monitor'],fa:['جریان پیام ناشناس','صندوق ورودی مینی‌اپ (انگلیسی/فارسی)','پنل مدیریت: پیام همگانی، تیکت، مانیتور']},
    tech:['JavaScript','Telegram Mini Apps','Cloudflare Workers','D1'], url:'https://github.com/alexanderson05/anonymous-bot-admin-panel-mini-app', linkType:'repo'
  },
  {
    id:'nexo-gadget', categories:['websites'], filters:['web'], icon:'🛒', version:'', license:'', stars:null,
    title:{en:'Nexo Gadget',fa:'Nexo Gadget'},
    status:{en:'Archived project',fa:'پروژه بایگانی‌شده'},
    role:{en:'Website builder & operator',fa:'سازنده و گرداننده وب‌سایت'},
    description:{en:'An independent e-commerce brand for mobile and electronic accessories with owner-managed sales, eNAMAD certification, and a payment gateway. The project is archived; it was promoted through my Telegram channel.',fa:'برند مستقل تجارت الکترونیک برای لوازم جانبی موبایل و الکترونیک با فروش مدیریت‌شده توسط مالک، نماد اعتماد الکترونیکی و درگاه پرداخت. پروژه بایگانی شده و از طریق کانال تلگرام من معرفی شده بود.'},
    highlights:{en:['E-commerce storefront','Payment gateway','eNAMAD certification'],fa:['فروشگاه اینترنتی','درگاه پرداخت','نماد اعتماد الکترونیکی']},
    tech:['E-commerce','Web'], url:'', linkType:'none'
  },
  {
    id:'asannio', categories:['websites'], filters:['web'], icon:'▣', version:'', license:'', stars:null,
    title:{en:'Asannio',fa:'Asannio'},
    status:{en:'Offline / discontinued',fa:'آفلاین / متوقف‌شده'},
    role:{en:'Website developer',fa:'توسعه‌دهنده وب‌سایت'},
    description:{en:'An e-commerce site for digital products, accounts, and subscriptions, built with WordPress and WooCommerce — custom theme, custom homepage layouts, payment gateway, and eNAMAD. Now offline; promoted earlier through my Telegram channel.',fa:'وب‌سایت تجارت الکترونیک برای محصولات دیجیتال، حساب‌ها و اشتراک‌ها با WordPress و WooCommerce؛ قالب سفارشی، چیدمان‌های سفارشی صفحه اصلی، درگاه پرداخت و نماد اعتماد. اکنون آفلاین است و پیش‌تر از کانال تلگرام من معرفی شده بود.'},
    highlights:{en:['WordPress + WooCommerce','Custom theme & homepage','Payment gateway + eNAMAD'],fa:['WordPress و WooCommerce','قالب و صفحه اصلی سفارشی','درگاه پرداخت و نماد اعتماد']},
    tech:['WordPress','WooCommerce','HTML','CSS'], url:'', linkType:'none'
  },
  {
    id:'laravel-education', categories:['websites'], filters:['web','education'], icon:'L', version:'', license:'', stars:null,
    title:{en:'Educational Platform with Custom Dashboard',fa:'پلتفرم آموزشی با داشبورد اختصاصی'},
    status:{en:'Portfolio sample · Karlancer',fa:'نمونه‌کار · کارلنسر'},
    role:{en:'Designer & developer',fa:'طراح و توسعه‌دهنده'},
    description:{en:'Design and development of an educational platform with a custom dashboard, built with Laravel. Shown among my Karlancer portfolio samples.',fa:'طراحی و توسعه یک پلتفرم آموزشی با داشبورد اختصاصی با استفاده از Laravel؛ از نمونه‌کارهای من در کارلنسر.'},
    highlights:{en:['Custom dashboard','Laravel build'],fa:['داشبورد اختصاصی','ساخته‌شده با Laravel']},
    tech:['Laravel','PHP','Web'], url:'', linkType:'none'
  },
  {
    id:'zhe', categories:['websites'], filters:['web','education'], icon:'ژ', version:'', license:'', stars:null,
    title:{en:'ZHE / ژ',fa:'ZHE / ژ'},
    status:{en:'Education platform',fa:'پلتفرم آموزشی'},
    role:{en:'Digital project',fa:'پروژه دیجیتال'},
    description:{en:'An education and learning platform. The public link is provided for direct inspection; no unsupported claims are made about its current state.',fa:'پلتفرم آموزش و یادگیری. لینک عمومی برای بررسی مستقیم ارائه شده و درباره وضعیت فعلی آن ادعای پشتیبانی‌نشده‌ای نمی‌شود.'},
    highlights:{en:['Learning-focused product','Digital education'],fa:['محصول یادگیری‌محور','آموزش دیجیتال']},
    tech:['Web','Education','Digital content'], url:'https://biazhe.ir', linkType:'site'
  },
  {
    id:'this-website', categories:['websites','opensource'], filters:['web'], icon:'AX', version:'', license:'', stars:null,
    title:{en:'This Website',fa:'همین وب‌سایت'},
    status:{en:'Live · bilingual',fa:'زنده · دوزبانه'},
    role:{en:'Designer & developer',fa:'طراح و توسعه‌دهنده'},
    description:{en:'My personal portfolio — Persian RTL and English, dark/light themes and a Telegram inquiry builder, deployed with GitHub Actions to GitHub Pages.',fa:'نمونه‌کار شخصی من؛ فارسی راست‌به‌چپ و انگلیسی، تم روشن/تیره و سازنده درخواست تلگرام، مستقر با GitHub Actions روی GitHub Pages.'},
    highlights:{en:['EN/FA with RTL/LTR','No tracking analytics'],fa:['انگلیسی/فارسی با راست‌به‌چپ و چپ‌به‌راست','بدون ابزار ردیابی']},
    tech:['HTML','CSS','JavaScript','GitHub Actions'], url:'https://github.com/alexanderson05/alexanderson05.github.io', linkType:'repo'
  },
  {
    id:'asanshekan', categories:['development'], filters:['android','networking','ongoing'], icon:'◇', version:'', license:'', stars:null,
    title:{en:'Asanshekan',fa:'Asanshekan'},
    status:{en:'In development',fa:'در حال توسعه'},
    role:{en:'Developer',fa:'توسعه‌دهنده'},
    description:{en:'A Windows and Android VPN application currently in development. Presented honestly as ongoing work, without claims of finished infrastructure or production connectivity.',fa:'برنامه VPN برای Windows و Android که هم‌اکنون در حال توسعه است. صادقانه به‌عنوان کار جاری معرفی می‌شود، بدون ادعای زیرساخت تمام‌شده یا اتصال تولیدی.'},
    highlights:{en:['Windows client direction','Android client direction','Interface and networking work in progress'],fa:['جهت‌گیری کلاینت Windows','جهت‌گیری کلاینت Android','کار رابط و شبکه در جریان است']},
    tech:['Windows','Android','Networking'], url:'', linkType:'none'
  }
];

export const skillGroups = [
  { id:'language', icon:'Aa', title:{en:'Language & Voice',fa:'زبان و صدا'}, items:[['Persian','practical'],['English','practical'],['Translation EN↔FA','practical'],['English voice-over','practical'],['Editing & proofreading','working']] },
  { id:'software', icon:'{ }', title:{en:'Software Development',fa:'توسعه نرم‌افزار'}, items:[['JavaScript','practical'],['TypeScript','working'],['Python','working'],['PHP','working'],['Git & GitHub','practical']] },
  { id:'web', icon:'</>', title:{en:'Web Development',fa:'توسعه وب'}, items:[['HTML','practical'],['CSS','practical'],['Responsive UI','practical'],['WordPress / WooCommerce','practical'],['RTL/LTR bilingual UI','practical']] },
  { id:'automation', icon:'⇄', title:{en:'Automation & APIs',fa:'اتوماسیون و API'}, items:[['Telegram Bot API','practical'],['Cloudflare Workers','practical'],['REST APIs','practical'],['Webhooks','practical'],['D1 / SQLite / SQL','practical']] },
  { id:'networking', icon:'◎', title:{en:'Networking Tools',fa:'ابزارهای شبکه'}, items:[['Xray','practical'],['sing-box','practical'],['V2Ray','practical'],['SOCKS5','working'],['Routing controls','working']] },
  { id:'platforms', icon:'▣', title:{en:'Desktop & Android',fa:'دسکتاپ و اندروید'}, items:[['Android','practical'],['Kotlin','working'],['Chrome Extensions','practical'],['WPF / .NET','learning']] },
  { id:'creative', icon:'✦', title:{en:'Creative & Media',fa:'خلاقیت و رسانه'}, items:[['Video editing','practical'],['Interface design','working'],['Digital content','working'],['Music','familiar']] },
  { id:'docs', icon:'¶', title:{en:'Technical Documentation',fa:'مستندات فنی'}, items:[['README & guides','practical'],['Bilingual docs','practical'],['Troubleshooting','working'],['Markdown','practical']] }
];

export const interests = [
  {icon:'⌁', title:{en:'Technology',fa:'فناوری'}, text:{en:'Following how tools evolve and where they can remove real friction.',fa:'دنبال‌کردن تکامل ابزارها و جاهایی که می‌توانند اصطکاک واقعی را حذف کنند.'}},
  {icon:'🎮', title:{en:'Gaming roots',fa:'ریشه‌های گیمینگ'}, text:{en:'It started with games in the Windows XP era — and never really stopped.',fa:'از بازی‌های دوران Windows XP شروع شد و واقعاً هیچ‌وقت تمام نشد.'}},
  {icon:'⚙', title:{en:'Building small tools',fa:'ساختن ابزارهای کوچک'}, text:{en:'Testing ideas by shipping small, inspectable systems.',fa:'آزمودن ایده‌ها با انتشار سیستم‌های کوچک و قابل بررسی.'}},
  {icon:'♪', title:{en:'Music',fa:'موسیقی'}, text:{en:'A creative counterweight to technical work.',fa:'تعادلی خلاقانه در برابر کار فنی.'}},
  {icon:'Aa', title:{en:'Languages',fa:'زبان‌ها'}, text:{en:'Persian and English as bridges between people and systems.',fa:'فارسی و انگلیسی به‌عنوان پل میان انسان‌ها و سیستم‌ها.'}},
  {icon:'✎', title:{en:'Learning',fa:'یادگیری'}, text:{en:'Continuous learning across software, language, and digital craft.',fa:'یادگیری پیوسته در نرم‌افزار، زبان و مهارت دیجیتال.'}}
];

export const karlancerReviews = [
  { project:{en:'Short English voice-over with a human voice',fa:'گویندگی متن کوتاه انگلیسی با صدای انسانی'}, author:'AhmadReza.V', date:{en:'23 Tir 1405',fa:'۲۳ تیر ۱۴۰۵'}, stars:5,
    text:{en:'“Excellent — pronunciation and voice.”',fa:'«عالی بود؛ تلفظ و صدا.»'} },
  { project:{en:'Premiere editing for a hotel-review clip',fa:'تدوین پریمیر برای کلیپ نقد و بررسی هتل'}, author:'Maziar.M', date:{en:'1 Tir 1400',fa:'۱ تیر ۱۴۰۰'}, stars:5,
    text:{en:'“Very satisfied — the work was done well and earned my satisfaction. We will work together again.”',fa:'«خیلی راضی بودم؛ کار رو خوب انجام داد و رضایت منو جلب کرد. قراره بازم کار کنیم.»'} },
  { project:{en:'English essay',fa:'انشای انگلیسی'}, author:'Karlancer employer', date:{en:'21 Bahman 1399',fa:'۲۱ بهمن ۱۳۹۹'}, stars:5,
    text:{en:'“I had a handwritten essay; it was written beautifully, without any flaw. Thank you.”',fa:'«یک انشا با دست‌خط داشتم؛ به زیبایی تمام برام نوشتند، بدون هیچ ایرادی. ممنونم.»'} },
  { project:{en:'100-page typing job',fa:'تایپ ۱۰۰ صفحه‌ای'}, author:'Karlancer employer', date:{en:'21 Bahman 1399',fa:'۲۱ بهمن ۱۳۹۹'}, stars:5,
    text:{en:'“The work was done without spelling errors — the best choice. Thank you; we will definitely work together again.”',fa:'«بدون غلط املایی کار را انجام دادند؛ بهترین گزینه هستی، ممنون. حتماً با هم کار خواهیم کرد.»'} }
];
