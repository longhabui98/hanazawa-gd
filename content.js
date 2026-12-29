const CONTENT = {
  site: {
    name: 'Bui Long Ha',
    version: 'v0.0.1',
    titleImage: './asset/portfolio_text.png',
    titleImageAlt: 'Portfolio'
  },

  ui: {
    initializing: 'Initializing',
    exit: 'Exit',
    back: '← Back',
    next: 'Next →',
    continueReading: 'Continue reading >>>',
    returnLabel: '<<< Return',
    close: 'X',
    missingLink: (label) => `The "${label}" link hasn't been added yet`,
    missingImage: '#Error 404#'
  },

  nav: [
    { view: 'about', label: 'About Me' },
    { view: 'work', label: 'Projects' },
    { view: 'achievements', label: 'Achievements' },
    { view: 'media', label: 'Media' },
    { view: 'contact', label: 'Contacts' }
  ],

  profile: {
    heading: 'PROFILE',
    photo: './asset/profile_img.jpg',
    photoAlt: 'Ha Bui under cherry blossoms',
    paragraphs: [
      'Hi! I’m Ha.',
      'A *Game Designer* with 5 years of experience. Currently employed at Gameloft SE.',
      'I received the Bachelor of Social Science in Culture, Society and Media at Ritsumeikan Asia Pacific University in 2021.',
      'I’m fluent in Vietnamese, English and Japanese.'
    ]
  },

  skills: {
    heading: 'SKILLS',
    rows: [
      ['DOB:', 'August 11^th^, 1998'],
      ['Game Design Skills:', 'Gameplay, Narrative, System, Level, UI/UX'],
      ['Other Skills:', 'Video Editing, Writing (English), R&D'],
      ['Tools:', 'Microsoft Office, Figma, Unity Engine Editor, Unreal Engine Editor, Godot Engine, Photoshop, DaVinci Resolve'],
      ['Languages:', 'English, Vietnamese, Japanese']
    ],
    photoLink: { label: 'At-the-office.PNG', image: './asset/office.jpg', caption: 'At the office' }
  },

  projectsHeading: 'PROJECTS',
  scopeHeading: 'Scope of Work',
  projectLabels: { role: 'Role:', period: 'Period:', type: 'Type of Project:' },

  projects: [
    {
      id: 'asphalt-legends', name: 'Asphalt Legends', title: 'Asphalt Legends', img: './asset/asphalt.png',
      role: 'Game Designer', period: 'July 2023 – May 2026', type: 'Porting, Game Evolution',
      links: [['PlayStation', 'https://store.playstation.com/en-us/concept/10008740'], ['Home Page', 'https://asphaltlegends.com/']],
      scope: [
        { h: 'Porting:', items: [
          'Redesign UI flows and specific features to meet PlayStation’s technical requirements',
          'Design for PlayStation DualSense and DualShock’s control scheme and hardware features: Haptic feedback, Adaptive Trigger, Dynamic Lightbar.'
        ] },
        { h: 'Game Evolution:', items: [
          'PlayStation’s Virtual Currency', 'PS+ Exclusive Rewards', 'PlayStation Tournament',
          'Steering wheel control', 'Club Event', 'First Purchase Reward'
        ] }
      ]
    },
    {
      id: 'project-dmh', name: 'Project: Unannounced', title: 'Project: Unannounced', img: '',
      role: 'Game Designer, Feature Owner', period: 'May 2026 – Now', type: 'Creation',
      links: [],
      scope: [
        { t: 'Decoration Mode Feature Owner/Designer', items: [
          'Gameplay', 'Camera Behavior', 'Interaction', 'Controls', 'UI/UX Flow', 'Object Grouping and Prefabs'
        ] }
      ]
    },
    {
      id: 'whack-the-puck', name: 'Whack The Puck', title: 'Whack The Puck', img: './asset/whack.png',
      role: 'Lead Game Designer', period: 'July 2025 – November 2025', type: 'Creation, Prototype',
      links: [['Itch.io', 'https://hanazawa-gd.itch.io/whack-the-puck'], ['Intro Video', 'https://youtu.be/uciBjUHh6jk?si=ecCdoN6hURCVWBxc']],
      scope: [
        { t: 'Game Design:', items: ['Gameplay', 'Systems', 'Characters/skills', 'Interactions', 'Camera Behavior', 'UI/UX', 'Balancing'] }
      ]
    },
    {
      id: 'gangstar-new-york', name: 'Gangstar New York', title: 'Gangstar New York (Cancelled)', img: './asset/gangstar.jpg',
      role: 'Game Designer', period: 'August 2021 – June 2023', type: 'Porting, Creation',
      links: [['Home Page (old)', 'https://gangstarny.com/']],
      scope: [
        { h: 'Porting:', items: [
          'Redesign UI/UX and specific features to meet XBOX technical requirements.',
          'XBOX Control Scheme Design', 'XBOX Controller Specific Features.'
        ] },
        { h: 'Creation:', items: [
          'UI/UX and controls for the Mobile version', 'Performance Debug Level.', 'Account Linking System.', 'Achievements System.'
        ] }
      ]
    },
    {
      id: 'oceans-glow', name: 'Ocean’s Glow', title: 'Ocean’s Glow (Boardgame)', img: './asset/oceans-glow.png',
      role: 'Game Designer, Team Leader', period: 'July 2022', type: 'Board Game, Side Project',
      links: [['Itch.io', 'https://hanazawa-gd.itch.io/oceans-glow']],
      scope: [
        { h: 'Game Design:', items: [
          'Design core gameplay loop, game feel, rules, win-lose condition.', 'Rulebook Design.',
          'Draw mock-up and wireframe for other components.', 'Game Balancing.'
        ] },
        { h: 'Team Leader:', items: [
          'Lead a team of 2 other UI/UX Designer and Game Designer.', 'Organize Meetings, Brainstorm Sessions'
        ] }
      ]
    },
    {
      id: 'terraquarian', name: 'Terraquarian', title: 'Terraquarian (On-going)', img: './asset/terraquarian.png',
      role: 'Game Designer, Creative Director, Narrative Designer', period: 'June 2026 – Ongoing', type: 'Creation, Side Project',
      links: [['Itch.io', 'https://hanazawa-gd.itch.io/terraquarian']],
      scope: [
        'Hold the creative direction of the game.',
        { t: 'Design gameplay loop, game feel, rules.', items: ['Boat control gameplay'] },
        { t: 'System Design.', items: ['Visual Novel System', 'Dispatch System', 'Destination selection gameplay', 'Life Sim system'] },
        { t: 'Narrative Design.', items: ['World Building', 'Character Design', 'Writing'] }
      ]
    },
    {
      id: 'lumina', name: 'Lumina', title: 'Lumina (Gamejam)', img: './asset/lumina.png',
      role: 'Game Designer', period: 'July 2023', type: 'Creation, Gamejam',
      links: [['Itch.io', 'https://hanazawa-gd.itch.io/lumina'], ['Intro Video', 'https://youtu.be/GTdAPUFBPag?si=1aQT4dtcB02OHYUo']],
      scope: [
        'Design gameplay loop, game feel, rules.', 'System Design.', 'Level Design.', 'Enemy Design.',
        { t: 'Narrative Design.', items: ['Dialogue writing'] }
      ]
    },
    {
      id: 'shattered-delusion', name: 'Shattered Delusion', title: 'Shattered Delusion (Gamejam)', img: './asset/shattered.png',
      role: 'Game Designer', period: 'December 2024', type: 'Creation, Gamejam',
      links: [['Itch.io', 'https://schim-digital.itch.io/shattered-delusion'], ['Intro Video', 'https://youtu.be/11zGo67LpOI?si=mAxSuUkP-S3TR6s2']],
      scope: [
        'Design gameplay and rules.', 'Game balancing', 'System Design.',
        { t: 'Narrative Design.', items: ['Dialogue Writing'] }
      ]
    }
  ],

  achievements: {
    heading: 'ACHIEVEMENTS',
    items: [
      { text: '2021, Outstanding Thesis Award for a paper about Video Game Narrative Immersion.' },
      { text: '2023, Gameloft Hanoi Boardgame Contest 1st Place.',
        photo: { label: 'BoardGameContest.png', image: './asset/boardgame-contest.jpg', caption: 'Boardgame Contest 1st Place' } },
      { text: 'July 17^th^, 2024, successfully launched Asphalt Legends Unite.',
        link: { label: 'AsphaltLaunchIntroVideo', url: 'https://youtu.be/rH-eZd01NEQ' } },
      { text: 'July 24^th^, 2025, fully designed and successfully delivered the PlayStation Tournament feature for Asphalt Legends.',
        photo: { label: 'PlayStationTournament.png', image: './asset/ps-tournament.png', caption: 'PlayStation Tournament' } },
      { text: 'August 15^th^, 2025, became the #1 PlayStation tournament game on the entire platform.',
        photo: { label: 'PlayStationTournamentEndorse.png', image: './asset/ps-endorse.png', caption: 'PlayStation endorsement' } }
    ],
    team: {
      text: 'Gameloft Hanoi Most Valuable Team:',
      photos: [
        { label: 'Q4/2022', image: './asset/mvt-q4-2022.jpg', caption: 'Most Valuable Team Q4/2022' },
        { label: 'Q2/2023', image: './asset/mvt-q2-2023.png', caption: 'Most Valuable Team Q2/2023' },
        { label: 'Q2/2024', image: './asset/mvt-q2-2024.png', caption: 'Most Valuable Team Q2/2024' },
        { label: 'Q2/2025', image: './asset/mvt-q2-2025.png', caption: 'Most Valuable Team Q2/2025' }
      ]
    }
  },

  media: {
    heading: 'MEDIA',
    groups: [
      {
        kind: 'Paper',
        items: [
          {
            title: 'Narrative Immersion in Video Games: A theoretical approach on how video game story creates immersion.',
            link: ['(PDF)', './asset/thesis.pdf'],
            description: 'My award-winning thesis which takes an in-depth look at narrative immersion in video games. Through textual analysis, I came up with a theoretical framework that can be used for game analysis, as well as building the foundation for further study in this field.'
          }
        ]
      }
    ]
  },

  contact: {
    heading: 'CONTACT INFORMATION',
    intro: 'Contact me at',
    rows: [
      ['Email:', 'longhabui98@gmail.com', 'mailto:longhabui98@gmail.com'],
      ['Phone Number:', '+84 90 620 8815', 'tel:+84906208815'],
      ['LinkedIn:', 'linkedin.com/in/long-ha-bui-961973204', 'https://www.linkedin.com/in/long-ha-bui-961973204/'],
      ['Facebook:', 'facebook.com/long.ha.bui', 'https://www.facebook.com/long.ha.bui/'],
      ['Instagram:', 'instagram.com/longhabui', 'https://www.instagram.com/longhabui/'],
      ['Itch.io:', 'hanazawa-gd.itch.io', 'https://hanazawa-gd.itch.io/']
    ]
  }
};
