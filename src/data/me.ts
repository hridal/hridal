// Edit everything about you in this one file.
export const me = {
  name: 'Hridal',
  surname: 'Gujrati',
  pronunciation: '/ rih · dul /',
  soundsLike: 'the H is silent',
  origin: 'Sanskrit name',
  meaning: [
    'Of the heart.',
    'One who is pure of heart.',
  ],
  etymology: 'From hriday (Sanskrit hṛdaya), “heart”.',
  tagline: "Welcome to hridal.com, and thanks for stopping by! This is an insight into my life and what I've been up to. I study Materials Science and Engineering at Imperial and I'm part of the AI Society's research team. I've interned at Roland Berger and IBM, so a lot of my experience so far is in consulting, and I'm always looking for the chance to learn something new and put it into practice. Outside of that, I keep active with bouldering and netball, and stay creative by writing essays and sketching. Have a look around, and I hope you enjoy your visit!",
  about: [
    "Hello! I'm Hridal, a Materials Science and Engineering student at Imperial College London. This summer I was a Junior Consultant (Intern) at Roland Berger, where I worked on a review of a client's graduate programme, a commercial due diligence and an M&A pitch. Before that I supported NHS ESR at IBM, the HR and payroll system behind 1.3 million NHS staff, and worked on bridge design options at Wood Group.",
    "At Imperial I'm on the AI Society's research team, and most recently I helped with operations and logistics throughout AI Week, which had speakers from Anthropic and Google DeepMind and finished with Imperial AI Hack, a hackathon with 350 participants. I was also elected EDI representative to support around 500 students in the Department of Materials. I'm interested in AI research and how it can be applied, and I like building things too, from a machine learning model that predicts the properties of materials to the start-up I'm working on now.",
    "I love writing essays, which I publish here on this site, and I'm really interested in web design, digital design and UX. I designed the branding and logo for Imperial AI Hack, and I'm always adding to this site. Away from all this, I play netball, go bouldering and draw in my sketchbook when I get the chance.",
  ],
  // "The story behind hridal.com" on the homepage: the story of why the site exists.
  story: [
    "I first built this site for myself, as a way to keep track of my own life and have it all in one place, from what I\u2019m reading and cooking to how much I\u2019m studying and everywhere I\u2019ve been.",
    "Along the way I thought it would be a nice personal touch to make it more interactive, so that friends could pull up a chair while I study, add themselves to the places on my globe or save a recipe they liked. Somewhere in the middle of all that it turned into a portfolio as well, and now it\u2019s a bit of both, a record of what I\u2019m working on and a little corner of the internet that I get to share.",
  ],
  // The "Currently" section on the homepage. Change these whenever you like.
  // The profile card beside the welcome text on the homepage.
  // Set `status` to '' to hide the line with the dot.
  profile: {
    status: '',
    rows: [
      { label: 'Studying', value: 'MEng Materials Science, Imperial (Year 3)' },
      { label: 'Latest role', value: 'Junior Consultant (Intern), Roland Berger' },
      { label: 'Based in', value: 'London' },
      { label: 'At Imperial', value: 'AI Society research team, EDI rep for Materials' },
    ],
  },
  // Change this whenever you update the Currently cards below.
  currentlyUpdated: 'November 2026',
  currently: [
    { label: 'Reading', icon: 'book', title: 'Brave New World', note: 'Aldous Huxley' },
    { label: 'Writing', icon: 'pen', title: 'Create more than you consume', note: 'An essay on individuality and doomscrolling' },
    { label: 'Listening to', icon: 'music', title: 'Depeche Mode', note: 'plus a lot of rock and indie rock' },
    { label: 'Watching', icon: 'film', title: 'The Mentalist', note: 'On Netflix' },
    { label: 'Learning', icon: 'spark', title: 'AI safety', note: 'Fresh off an AI Safety and Practices course' },
    { label: 'Playing', icon: 'ball', title: 'Netball', note: 'and bouldering whenever I can' },
  ],
  facts: [
    { label: 'Studying', value: 'MEng, Imperial' },
    { label: 'Based in', value: 'London' },
    { label: 'Experience in', value: 'Consulting, AI and data' },
  ],
  education: [
    { school: 'Imperial College London', detail: 'MEng Materials Science and Engineering', period: 'Sep 2024 — Jun 2028', body: 'Relevant modules include Mathematics and Computing, Managerial Economics, Theory and Simulation, and Entrepreneurship.' },
    { school: 'Kendrick School', detail: 'A Levels: Mathematics, Physics, Philosophy; AS Economics, AS Further Mathematics. Gold Medal, British Physics Olympiad; Gold Award, UKMT Senior Mathematical Challenge.', period: 'Sep 2017 — Jun 2024' },
  ],
  projects: [
    { title: 'Portfolio risk dashboard', period: 'Oct 2026 \u2014 Present', body: 'Before I started investing I wanted to see how the portfolios I was considering actually behave, so I built a dashboard in Python that\u2019s live on GitHub Pages. It compares four portfolios made up of five ETFs on volatility, drawdown, one-day 99% VaR and returns, including how each one held up through five historical market shocks. Before every publish it runs 21 automated data checks, keeps a run log and warns me about missing prices or extreme moves. It also tracks how far each portfolio has drifted from its target weights and works out the trades needed to rebalance.' },
    { title: 'Jewellness (Start-up)', period: 'Oct 2026 \u2014 Present', body: 'Jewellness is my start-up idea from my Entrepreneurship module, a luxury bracelet that discreetly tracks health and safety for women. The idea came from my own experience of not finding a tracker I\u2019d actually want to wear. I interviewed around 30 potential customers and nearly three-quarters were interested, so I built the financial model and tested demand with a fake-door website. It had 156 visitors and 32 sign-ups, a conversion rate of about 20% against my 15% target.' },
    { title: 'Machine learning classification of materials', period: 'Oct 2025 \u2014 Dec 2025', body: 'For a university project I built a classification pipeline in Python on 5,000 alloy samples. Using five-fold cross-validation, I found that band gap on its own predicted the class as well as all ten measurements together, which would cut the lab tests needed from ten to one.' },
  ],
  skills: [
    { group: 'Technical', items: ['Python (data analysis, machine learning)', 'SQL', 'Excel (financial modelling)', 'PowerPoint', 'Git and GitHub', 'Claude Code'] },
    { group: 'Communication', items: ['LAMDA Public Speaking, Gold Medal with Distinction'] },
    { group: 'Courses', items: ['AI Safety and Practices', 'Agile Foundations', 'Project Management Fundamentals'] },
    { group: 'Languages', items: ['English (native)', 'Hindi (fluent)', 'Gujarati (fluent)'] },
    { group: 'Interests', items: ['Investing and markets', 'Coding with AI', 'Web design', 'Digital design and UX', 'Writing essays', 'Netball', 'Bouldering', 'Drawing'] },
  ],
  // Skills as they are on my CV, shown on the Experience page.
  cvSkills: [
    { group: 'Technical', items: ['Excel (financial modelling, budget tracking)', 'SQL', 'Python (data analysis)', 'PowerPoint', 'Git and GitHub'] },
    { group: 'Communication', items: ['LAMDA Public Speaking, Gold Medal with Distinction'] },
    { group: 'Languages', items: ['English', 'Hindi (fluent)', 'Gujarati (fluent)'] },
    { group: 'Courses', items: ['Project Management Fundamentals', 'Agile Foundations', 'AI Safety and Practices'] },
    { group: 'Interests', items: ['Investing and markets', 'Coding with AI', 'Writing essays for hridal.com', 'Netball', 'Bouldering', 'Sketching'] },
  ],
  // What shows on the laptop screen on the About page (matches my LinkedIn).
  linkedin: {
    fullName: 'Hridal Gujrati',
    headline: 'Materials Engineering @ Imperial | Prev @ Roland Berger, IBM',
    location: 'Reading, England, United Kingdom',
    connections: '500+ connections',
    followers: '1,012 followers',
    photo: '/logos/profile.jpg',
    current: { name: 'Imperial College London', logo: '/logos/imperial.png' },
    about: [
      'I’m a third-year Materials Science and Engineering student at Imperial College London, with interests spanning consulting, technology and entrepreneurship. Alongside my degree, I’m taking an entrepreneurship module and to develop a startup, giving me the chance to put business ideas into practice.',
      'Last summer, I interned at Roland Berger as a Junior Consultant, gaining exposure to strategy consulting and a range of business challenges. Previously, I worked at IBM as an Analyst supporting an NHS HR and payroll platform, where I gained experience working with clients and supporting a large-scale system in a high-stakes environment.',
      'Outside my studies, I’m part of the AI Research Team at Imperial’s AI Society, helping secure projects with academics and companies and organising events. Previously, I was the External Relations Officer for Imperial’s Netball Club, one of the university’s largest female societies, where I developed experience in stakeholder engagement and building external partnerships.',
      'I’m always happy to connect with people interested in consulting, technology and entrepreneurship. I enjoy exchanging ideas and hearing about what others are working on, so please feel free to reach out!',
    ],
    // The post shown under Activity. Set latestPost to '' to hide it.
    latestPost: 'I\u2019m excited to announce that I will be joining Roland Berger in their London office this summer as a Junior Consultant!',
    postAge: '7mo',
    postImage: '/logos/rb-post.png',
    postStats: { reactions: 144, comments: 16, impressions: '8,830' },
    logos: { 'Roland Berger': '/logos/roland-berger.png', 'IBM': '/logos/ibm.png', 'Wood Group': '/logos/wood.png', 'Imperial': '/logos/imperial.png', 'Kendrick School': '/logos/kendrick.png' } as Record<string, string>,
  },
  email: 'hridal.gujrati@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hridal' },
  ],
};
