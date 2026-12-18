export default {
  code: 'en', dir: 'ltr', localeName: 'English',
  meta: {
    title: 'Alex Anderson — Digital Creator | Language, Translation & Technology',
    description: 'Personal website of Alex Anderson: biography, education, freelance services, software projects, Telegram bots, websites, English voice-over, translation, and automation.'
  },
  skip: 'Skip to content',
  nav: { home:'Home', about:'About', services:'Services', portfolio:'Portfolio', skills:'Skills', interests:'Interests', terminal:'Terminal', contact:'Contact', menu:'Open navigation', close:'Close navigation', theme:'Toggle color theme', language:'Language', print:'Print resume' },
  hero: {
    eyebrow: 'Digital creator · Language × Technology',
    titleA: 'Alex', titleB: 'Anderson',
    role: 'Digital Creator | Language, Translation & Technology',
    intro: 'I work where words meet systems: English translation and voice-over on one side, software, Telegram bots, websites, and automation on the other — and bilingual digital products where the two sides meet.',
    statement: 'Curious by default. Practical by design.',
    aboutCta: 'About me', portfolioCta: 'Explore portfolio', servicesCta: 'Freelance services', githubCta: 'GitHub profile', telegramCta: 'Message on Telegram', resumeCta: 'Resume (PDF)',
    availability: 'Open to thoughtful project inquiries via Telegram',
    focusLabel: 'Current focus', focus: ['Telegram bots & automation','Bilingual websites & products','English voice-over & translation'],
    statsLabel: 'Public GitHub snapshot', repos:'Public repositories', followers:'Followers', stars:'Stars across listed projects', liveNote:'Live public data from GitHub', fallbackNote:'Showing verified fallback values'
  },
  sections: {
    aboutKicker:'01 · Biography', aboutTitle:'A person first, a portfolio second.', aboutLead:'My work sits where language, software, and everyday problem-solving meet.',
    educationKicker:'Education', educationTitle:'Where I studied',
    educationItems:[
      {title:'English Translation', institution:'IAU', text:'Translation shapes how I think about software: meaning matters, context matters, and the interface between people and systems should be clear.'},
      {title:'Mechatronics Diploma', institution:'Vahdat Technical School', text:'A technical foundation in how machines, electronics, and control systems fit together — the hardware side of my curiosity.'}
    ],
    languagesKicker:'Languages', languagesTitle:'Two languages, two ways of seeing.', languagesLead:'No invented certificates or levels — just how each language fits into my life and work.',
    servicesKicker:'02 · Freelance', servicesTitle:'Services built around real work.', servicesLead:'Each service is classified honestly by demonstrated experience. It is not a claim of seniority or expertise in everything.',
    portfolioKicker:'03 · Portfolio', portfolioTitle:'Real work, kept in its real category.', portfolioLead:'Personal projects, freelance work, websites, open-source, and work in development are shown separately — nothing is relabelled.',
    skillsKicker:'04 · Skills', skillsTitle:'What I use, and how confidently I use it.', skillsLead:'No percentages or decorative progress bars — demonstrated experience, working knowledge, familiarity, and active learning.',
    timelineTitle:'Experience path', timelineLead:'A direction of travel, not an invented employment history.',
    interestsKicker:'05 · Personality', interestsTitle:'The interests behind the interface.', interestsLead:'Technology is only one part of the picture.',
    terminalKicker:'06 · Control panel', terminalTitle:'Ask the site directly.', terminalLead:'A small simulated terminal. Try help, whoami, projects, services, or contact.',
    contactKicker:'07 · Collaboration', contactTitle:'Have a project in mind?', contactLead:'Message me on Telegram — that is where project conversations happen. Use the brief builder below to prepare a clear, structured first message, then continue in Telegram.'
  },
  about: {
    paragraphs: [
      "I'm Ali, but I prefer to be called Alex Anderson.",
      'My interest in computers started in childhood, in the Windows XP era — games first, then the question behind every game: how does this actually work? That curiosity never left; it just grew up into building things myself.',
      'Today I work across two fields that look different but feel the same to me. On one side: English language and translation, voice-over, and writing that has to land exactly right. On the other: software, Telegram bots, websites, and automation that has to work exactly right. Both are about removing friction between people and systems.',
      'I have built and shipped a Chrome-scoped connection client, Telegram sales and anonymous-messaging bots with admin panels, an Android password manager, automation assistants, and e-commerce websites. Some began as freelance work; some are open-source; all of them taught me by being real.',
      "I'm generally quiet, curious, and more interested in whether something works than in how impressive it sounds. I have several small software and digital projects in mind that I would like to build in the future — not as promises, just as the natural next questions. If you have a project where language and technology meet, I would probably enjoy hearing about it."
    ],
    valuesTitle:'Working values', values:['Honest scope','Clear communication','Privacy by default','Learn by building','Useful over flashy','Document the details'],
    profileTitle:'At a glance', profile:[['Name','Alex Anderson'],['Direction','Language × Technology'],['Education','English Translation — IAU'],['Also','Mechatronics Diploma — Vahdat Technical School'],['Languages','Persian · English'],['Public code','github.com/alexanderson05'],['Contact','Telegram @alexanderson05']]
  },
  languages: [
    {name:'Persian', native:'فارسی', text:'My first language — communication, writing, documentation, and Persian-facing digital products.'},
    {name:'English', native:'English', text:'Central to my translation studies, voice-over work, technical reading, and international collaboration.'}
  ],
  services: {
    all:'All services', inquire:'Ask on Telegram', scope:'What I can take on', deliverables:'What you receive', related:'Related work', skills:'Relevant skills',
    statuses:{ practical:'Demonstrated practical experience', available:'Available service', complementary:'Complementary / developing skill', development:'Under development / not currently offered' },
    note:'Availability is confirmed per project after scope review. Prices and timelines are quoted only after the requirements are understood — message me on Telegram to start.'
  },
  portfolio: {
    all:'All', personal:'Personal Projects', freelance:'Freelance Work', websites:'Websites & Digital Projects', opensource:'Open-Source Projects', development:'In Development',
    filters:{ all:'All work', web:'Web', automation:'Automation', android:'Android', networking:'Networking', language:'Language & Voice', creative:'Creative', education:'Education', ongoing:'Ongoing' },
    viewRepo:'View repository', visit:'Visit website', noPublicLink:'No public link', status:'Status', category:'Category', role:'My role',
    invite:'Discuss a project on Telegram'
  },
  skills: { levels:{ practical:'Demonstrated practical experience', working:'Working knowledge', familiar:'Familiarity', learning:'Learning' } },
  timeline: [
    {phase:'Roots', title:'Computers and gaming', text:'Interest in technology and gaming began around the Windows XP era and turned into a habit of asking how systems work.'},
    {phase:'Foundation', title:'Mechatronics and language', text:'A Mechatronics diploma from Vahdat Technical School, then English Translation studies at IAU — hardware logic on one side, meaning and communication on the other.'},
    {phase:'Building', title:'Shipped projects and freelance work', text:'E-commerce websites, Telegram bots that began as freelance commissions, open-source tools, voice-over and video-editing work.'},
    {phase:'Direction', title:'Small useful things, continuously', text:'Several small software and digital projects in mind for the future, built out of curiosity and a love of useful tools.'}
  ],
  terminal: {
    title:'alex@anderson: ~/control-panel', placeholder:'Type a command…', inputLabel:'Terminal command', welcome:'Alex Anderson control panel. Type “help” to see available commands.',
    unknown:'Command not recognized. Type “help”.', cleared:'Terminal cleared.',
    help:'Commands: help · whoami · about · skills · projects · services · education · languages · github · contact · clear',
    whoami:"I'm Ali, but I prefer to be called Alex Anderson — a digital creator working across language, translation, software, and automation.",
    about:'Curious since the Windows XP era. I build practical tools, bots, and bilingual products, and I do English voice-over and translation.',
    skills:'JavaScript, HTML/CSS, Cloudflare Workers, Telegram Bot API, Android/Kotlin, WordPress, networking tools, translation, voice-over, video editing.',
    projects:'AlexiRay · PassAnder · AnderX VPN Bot · Anonymous Bot · Automantion Alex · Nexo Gadget · Asannio · ZHE · Asanshekan (in development)',
    services:'English voice-over, video editing, translation, websites, Telegram bots & automation, utilities, API integrations, documentation, technical setup.',
    education:'English Translation — IAU. Mechatronics Diploma — Vahdat Technical School.',
    languages:'Persian · English',
    github:'https://github.com/alexanderson05',
    contact:'Telegram is the fastest route: https://t.me/alexanderson05 — or prepare a brief in the contact section below.'
  },
  contact: {
    githubTitle:'Message me on Telegram', githubText:'Project inquiries go to my Telegram channel’s direct-message panel at @alexanderson05. Prepare a structured brief below, copy it, and send it there — on desktop or mobile. GitHub holds the public code and project history.', openGithub:'Open GitHub', openTelegram:'Open Telegram',
    formTitle:'Project inquiry builder', formLead:'Complete the brief, then copy it and continue the conversation on Telegram. Nothing is stored or sent by this static page.',
    fields:{ name:'Your name or display name', category:'Project / service category', description:'Project description', timeframe:'Desired timeframe (optional)', budget:'Budget range (optional)', method:'Preferred contact method', details:'Contact details for reply', consent:'I understand this static form prepares a brief and does not itself send or store my information.' },
    placeholders:{ name:'How should I address you?', description:'What are you trying to build or solve? Include goals, constraints, links, and what success looks like.', timeframe:'Example: within one month', budget:'Optional — a range is enough', details:'Telegram username or another reply route you choose to share' },
    methods:['Telegram','Email','GitHub','Other'], categories:['English voice-over / narration','Video editing','Translation & language','Website development','Telegram bot development','Telegram automation','Software utility','API integration','Technical documentation','Technical setup & support','Other collaboration'],
    submit:'Prepare inquiry brief', copy:'Copy brief', download:'Download .txt', sendTelegram:'Copy & open Telegram', copied:'Brief copied to clipboard.', prepared:'Your brief is ready. Copy it and send it via Telegram @alexanderson05.', privacy:'Privacy: the brief is generated locally in your browser. Do not include passwords, tokens, or sensitive documents.',
    errors:{ required:'This field is required.', short:'Please add a little more detail.', consent:'Please confirm you understand how the brief is handled.', spam:'The submission looks automated. Please wait a moment and try again.' },
    briefTitle:'Alex Anderson — Project Inquiry'
  },
  footer: { text:'Personal website of Alex Anderson. No tracking analytics are included.', rights:'© {year} Alex Anderson', top:'Back to top', source:'Source on GitHub', resume:'Resume (PDF)' },
  common: { loading:'Loading…', unavailable:'Unavailable', selected:'Selected' }
};
