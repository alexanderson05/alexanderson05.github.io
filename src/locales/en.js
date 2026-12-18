export default {
  code: 'en', dir: 'ltr', localeName: 'English',
  meta: {
    title: 'Alex Project — Independent Digital Creator, Software & Automation',
    description: 'Personal website of Alex Project: biography, education, languages, freelance services, software projects, automation, translation, and collaboration.'
  },
  skip: 'Skip to content',
  nav: { home:'Home', about:'About', services:'Services', portfolio:'Portfolio', skills:'Skills', interests:'Interests', terminal:'Terminal', contact:'Contact', menu:'Open navigation', close:'Close navigation', theme:'Toggle color theme', language:'Language', print:'Print CV' },
  hero: {
    eyebrow: 'Independent digital creator',
    titleA: 'Alex', titleB: 'Project',
    role: 'Software & Automation · Technology · Translation · Freelance Services',
    intro: 'I build practical digital tools, automate repetitive work, and connect technology with language. This is the home of my biography, independent projects, and the services I can offer collaborators and clients.',
    statement: 'Curious by default. Practical by design. Independent by choice.',
    aboutCta: 'About me', portfolioCta: 'Explore portfolio', servicesCta: 'Freelance services', githubCta: 'GitHub profile',
    availability: 'Open to thoughtful project inquiries',
    focusLabel: 'Current focus', focus: ['Telegram automation','Browser & networking tools','Bilingual digital products'],
    statsLabel: 'Public GitHub snapshot', repos:'Public repositories', followers:'Followers', stars:'Stars across listed projects', liveNote:'Live public data when GitHub is reachable', fallbackNote:'Showing verified fallback values'
  },
  sections: {
    aboutKicker:'01 · Biography', aboutTitle:'A person first, a portfolio second.', aboutLead:'My work sits where language, software, and everyday problem-solving meet.',
    educationKicker:'Education', educationTitle:'English Translation', educationInstitution:'Islamic Azad University, Tabriz', educationText:'Translation shapes how I think about software: meaning matters, context matters, and the interface between people and systems should be clear. I do not publish a graduation date, GPA, or academic claims that have not been verified here.',
    languagesKicker:'Languages', languagesTitle:'Two languages, two ways of seeing.', languagesLead:'No invented certificates or CEFR levels—just how each language fits into my life and work.',
    servicesKicker:'02 · Freelance', servicesTitle:'Services built around real project experience.', servicesLead:'Each service is classified honestly. “Practical experience” means I have built in that area; it is not a claim of seniority or expertise in everything.',
    portfolioKicker:'03 · Portfolio', portfolioTitle:'Personal work, client work, and collaborations—kept separate.', portfolioLead:'Personal projects are never presented as paid client work. Empty categories stay empty until there is verified work that can be shown publicly.',
    skillsKicker:'04 · Skills', skillsTitle:'What I use, and how confidently I use it.', skillsLead:'No percentages or decorative progress bars. Skills are grouped by demonstrated experience, working knowledge, familiarity, and active learning.',
    timelineTitle:'Experience path', timelineLead:'A direction of travel, not an invented employment history.',
    interestsKicker:'05 · Personality', interestsTitle:'The interests behind the interface.', interestsLead:'Technology is only one part of the picture. Learning, language, music, and creative experimentation keep the work human.',
    terminalKicker:'06 · Control panel', terminalTitle:'Ask the site directly.', terminalLead:'A small simulated terminal for exploring Alex Project. Try help, whoami, projects, services, or contact.',
    contactKicker:'07 · Collaboration', contactTitle:'Have a project in mind?', contactLead:'Use the inquiry builder to prepare a clear, structured request. Because this is a static GitHub Pages site and no public email is published, the form creates a copy-ready brief instead of pretending to deliver it silently.'
  },
  about: {
    paragraphs: [
      'I am Alex Project, an independent digital creator working across software, automation, networking tools, and language. I am drawn to useful systems: tools that remove friction, explain themselves clearly, and respect the person using them.',
      'My educational background is in English Translation at Islamic Azad University, Tabriz. That path strengthened my interest in communication—how ideas move between languages, cultures, interfaces, and technical systems without losing their meaning.',
      'Much of my practical experience comes from building independent products: a Chrome-scoped connection client, Telegram bots and Mini Apps on Cloudflare Workers, an Android password manager, automation assistants, and bilingual documentation. I learn by shipping, testing, documenting, and improving.',
      'I value independence, honesty about capability, and steady progress over inflated claims. Freelance work is a natural extension of that approach: understand the real problem, define a sensible scope, build carefully, and communicate clearly throughout.'
    ],
    valuesTitle:'Working values', values:['Honest scope','Clear communication','Privacy by default','Learn by building','Useful over flashy','Document the details'],
    profileTitle:'At a glance', profile:[['Identity','Alex Project'],['Direction','Independent digital creation'],['Education','English Translation'],['Institution','Islamic Azad University, Tabriz'],['Languages','Persian · English'],['Public code','github.com/alexanderson05']]
  },
  languages: [
    {name:'Persian', native:'فارسی', text:'A core language for communication, writing, documentation, and Persian-facing digital products.'},
    {name:'English', native:'English', text:'Central to my translation studies, technical reading, software documentation, and international collaboration.'},
  ],
  services: {
    all:'All services', inquire:'Start an inquiry', scope:'Scope', deliverables:'Typical deliverables', related:'Related work', skills:'Relevant skills',
    statuses:{ practical:'Practical project experience', available:'Available service', complementary:'Complementary skill', development:'Under development / not currently offered' },
    note:'Availability is confirmed per project after scope review. Prices and timelines are quoted only after the requirements are understood.'
  },
  portfolio: {
    all:'All', personal:'Personal projects', client:'Freelance / client work', collaborations:'Collaborations',
    filters:{ all:'All work', web:'Web', automation:'Automation', android:'Android', networking:'Networking', education:'Education', ongoing:'Ongoing' },
    viewRepo:'View repository', visit:'Visit website', noPublicLink:'No public link yet', status:'Status', category:'Category',
    clientEmptyTitle:'Client work will appear here when it can be shown responsibly.', clientEmptyText:'No verified, publicly approved client projects are published yet. Personal projects are not relabelled as client work.',
    collabEmptyTitle:'No public collaborations are listed yet.', collabEmptyText:'Collaborative work will be added with roles, contributions, and collaborators only where disclosure is permitted.',
    invite:'Discuss a project'
  },
  skills: { levels:{ practical:'Demonstrated practical experience', working:'Working knowledge', familiar:'Familiarity', learning:'Learning' } },
  timeline: [
    {phase:'Foundation', title:'Language and translation', text:'English Translation studies built a lasting focus on meaning, context, editing, and communication.'},
    {phase:'Building', title:'Independent software projects', text:'Browser tools, Telegram systems, Android software, and automation projects turned curiosity into shipped, documented work.'},
    {phase:'Direction', title:'Freelance and collaboration', text:'The next step is applying that practical experience to well-scoped projects for clients and collaborators.'}
  ],
  terminal: {
    title:'alex@project: ~/control-panel', placeholder:'Type a command…', inputLabel:'Terminal command', welcome:'Alex Project control panel. Type “help” to see available commands.',
    unknown:'Command not recognized. Type “help”.', cleared:'Terminal cleared.',
    help:'Commands: help · whoami · about · skills · projects · services · education · languages · github · contact · clear',
    whoami:'Alex Project — independent digital creator working across software, automation, technology, translation, and freelance services.',
    about:'A builder interested in practical tools, clear communication, privacy, and continuous learning.',
    skills:'JavaScript, HTML/CSS, Cloudflare Workers, Telegram Bot API, Android, networking tools, translation, and technical documentation.',
    projects:'AlexiRay · AnderX VPN Bot · PassAnder · Automantion Alex · Asanshekan · ZHE / ژ',
    services:'Translation, websites, Telegram bots, automation, utilities, API integrations, networking tools, documentation, and digital content.',
    education:'English Translation — Islamic Azad University, Tabriz.',
    languages:'Persian · English',
    github:'https://github.com/alexanderson05',
    contact:'Use the project inquiry builder below or visit the public GitHub profile.'
  },
  contact: {
    githubTitle:'Public channels', githubText:'GitHub is the verified public channel for code, releases, and project history. Telegram is the public contact channel linked from the GitHub profile; prepare the brief first, then send it there.', openGithub:'Open GitHub', openTelegram:'Open Telegram',
    formTitle:'Project inquiry builder', formLead:'Complete the brief, then copy or download it and send it through an agreed channel. Nothing is stored by this static page.',
    fields:{ name:'Your name or display name', category:'Project / service category', description:'Project description', timeframe:'Desired timeframe (optional)', budget:'Budget range (optional)', method:'Preferred contact method', details:'Contact details for reply', consent:'I understand this static form prepares a brief and does not itself send or store my information.' },
    placeholders:{ name:'How should I address you?', description:'What are you trying to build or solve? Include goals, constraints, links, and what success looks like.', timeframe:'Example: within one month', budget:'Optional — a range is enough', details:'Email, Telegram username, or another reply route you choose to share' },
    methods:['Email','Telegram','GitHub','Other'], categories:['Translation & language','Website development','Telegram bot / automation','Software utility','API integration','Networking tool','Technical documentation','Educational content','Other collaboration'],
    submit:'Prepare inquiry brief', copy:'Copy brief', download:'Download .txt', copied:'Brief copied to clipboard.', prepared:'Your inquiry brief is ready. Copy or download it, then send it through your preferred channel.', privacy:'Privacy: the brief is generated locally in your browser. Do not include passwords, tokens, or sensitive documents. A honeypot and timing check reduce automated abuse if an endpoint is configured later.',
    errors:{ required:'This field is required.', short:'Please add a little more detail.', consent:'Please confirm you understand how the brief is handled.', spam:'The submission looks automated. Please wait a moment and try again.' },
    briefTitle:'Alex Project — Project Inquiry'
  },
  footer: { text:'Designed and built as an independent personal website. No tracking analytics are included.', rights:'© {year} Alex Project', top:'Back to top', source:'Source on GitHub' },
  common: { loading:'Loading…', unavailable:'Unavailable', selected:'Selected' }
};
