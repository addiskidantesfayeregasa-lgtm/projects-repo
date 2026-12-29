
const SITE = {

  /* THEME (colours & font)*/
  theme: {
    palette: "ocean",        // colour: "slate" "forest" "sunset" "violet" "rose" "ocean" "mono"
    style: "soft",           // the "look": "soft" (rounded, default) or "flat" (squared/editorial)
    defaultMode: "auto",     // "auto" follows the visitor's device · or force "light" / "dark"
    font: "system",         
  },

  /*  GUIDE  (the "Start here" box for the site owner) */
  guide: {
    show: false,              
  },

  /* COMMUNITY  (where this template comes from) */
  community: {
    show: true,
    label: "Portfolio Community",
    url: "",   
  },

  /*  SITE / SEO  (how your site looks in Google & when shared) */
  site: {
    url: "",   
    title: "Addiskidan Tesfaye — Personal Portfolio",           
    description:                                         
      "Welcome to my personal portfolio — my projects, my story, and how to get in touch.",
    ogImage: "assets/img/og-image.svg",   
  },

  /*  NAVBAR  (the bar pinned to the top)  */
  nav: {
    brand: "Addiskidan Tesfaye",      
    showThemeToggle: true,   // the light/dark switch
    showDotRail: true,       // the little dots on the right that show which section you're in 
    commandPalette: true,    // the quick search (press Ctrl/⌘ + K or "/") — jump anywhere, switch theme, copy email
  },

  /* HERO  (the big first screen — your headline moment)  */
  hero: {
    statusText: "Information Systems Student", 
    statusOpen: true,                 
    eyebrow: "Hi, my name is",         
    name: "Addiskidan Tesfaye",                  
    nameHighlight: "Tesfaye",              
    tagline:                           
               "I am an Information Systems student passionate about technology, software development, and building practical solutions to real-world problems.",
    typewriter: true,                

    // The two buttons under your tagline. The "href" jumps to a section.
    primaryCta:   { label: "View my work", href: "#projects" },  
    secondaryCta: { label: "About me",     href: "#about" },    


    cv: { show: false, label: "Download CV", file: "assets/cv.pdf" },

  
    glanceTitle: "At a glance",
    glance: [
      { icon: "map-pin",   label: "Based in",   value: "Dire-Dawa",   href: "#about" },      
      { icon: "user",      label: "About",      value: "Who I am",    href: "#about" },     
      { icon: "briefcase", label: "Experience", value: "My journey",  href: "#experience" }, 
      { icon: "folder",    label: "Projects",   value: "See my work", href: "#projects" },   
    ],
  },

  /*  SECTION ORDER & VISIBILITY  (the "section registry")  */
  sections: [
    { id: "about",        nav: "About",        show: true  },
    { id: "now",          nav: "Now",          show: true  },  
    { id: "stats",        nav: "Highlights",   show: false },  
    { id: "experience",   nav: "Experience",   show: true  },
    { id: "education",    nav: "Education",     show: true  },
    { id: "skills",       nav: "Skills",       show: true  },
    { id: "projects",     nav: "Projects",     show: true  },
    { id: "gallery",      nav: "Gallery",      show: true  },  
    { id: "writing",      nav: "Writing",      show: true  }, 
    { id: "contact",      nav: "Contact",      show: true  },
  ],

  /* ABOUT  */
  about: {
    intro: "A little about me",                 
    photo: "assets/img/portrait.jpg",           
    photoAlt: "A photo of Addiskidan Tesfaye",            

    paragraphs: [
      "Hi, I'm Addiskidan! I'm a curious person who loves learning new things, working on creative projects, and spending time with good people.",
      "I care about doing thoughtful work and leaving things a little better than I found them. Away from the desk you'll usually find me reading, outdoors, or planning a small adventure.",
      "This is my little corner of the internet — thanks for stopping by.",
    ],
    interests: ["Learning", "Travel", "Photography", "Music", "Reading", "Volunteering"], 
    quickFacts: [
      { label: "Location",  value: "Dire-Dawa, Ethiopia" },          
      { label: "Languages", value: ["English"," Amharic"] },             
      { label: "Email",     value: "addiskidantesfayeregasa@gmail.com" },  
    ],
  },


experience: {
  intro: "My academic journey and practical experience",
  items: [
    {
      title: "Information Systems Student",
      org: "University Student",
      dates: "2023 — Present",
      logo: "",
      bullets: [
        "Studying Information Systems and developing knowledge of software development and information technology.",
        "Working on academic projects involving web development, databases, and programming.",
        "Developing practical skills in problem-solving, teamwork, and system analysis.",
      ],
    },
    {
      title: "Academic Project Developer",
      org: "University Projects",
      dates: "2023 — Present",
      logo: "",
      bullets: [
        "Developed academic projects using programming languages and modern technologies.",
        "Gained practical experience in database design and web application development.",
        "Collaborated with classmates to complete university assignments and projects.",
      ],
    },
  ],
},

  /*  EDUCATION  */
  education: {
  intro: "My academic background",
  items: [
    {
      title: "Information Systems",
      org: "Wollo University",
      dates: "2023 — Present",
      logo: "",
      bullets: [
        "Currently pursuing my undergraduate degree in Information Systems.",
        "Studying programming, database management, systems analysis, and information technology.",
        "Developing practical knowledge through academic assignments and software development projects."
      ],
    },
  ],
},

  /*  SKILLS / TOOLKIT  */
  skills: {
    intro: "What I bring to the table",
    groups: [
      { name: "Strengths", items: ["Communication", "Teamwork", "Problem-solving", "Organisation"] }, 
      { name: "Tools",     items: ["HTML", "CSS", "JavaScript", "Email & calendars",] },         
      { name: "Languages", items: ["English", "Amharic"] },                                           
      { name: "Interests", items: ["Design", "Writing", "Photography"] },                            
    ],
  },

 
projects: {
  filters: true,
  intro: "Some of my university and personal projects",
  items: [
    
    {
      featured: false,
      title: "College Management Website",
      description:
        "A web development project designed to provide college information, including academic programs, announcements, news, and contact details.",
      image: "assets/img/project-2.png",
      tags: ["Laravel", "PHP", "MySQL", "Web Development"],
      links: [
        { type: "demo", label: "View Project", url: "" },
        { type: "source", label: "Source Code", url: "" },
      ],
    },
    {
      featured: false,
      title: "Student Database Management",
      description:
        "A database project focused on organizing student information, managing records, and understanding database design and SQL operations.",
      image: "assets/img/project-3.jpg",
      tags: ["Database", "SQL", "DBMS"],
      links: [
        { type: "demo", label: "View Project", url: "" },
        { type: "source", label: "Source Code", url: "" },
      ],
    },
    {
      featured: false,
      title: "Information Security Project",
      description:
        "An academic programming project exploring classical encryption techniques and how they are used to protect information.",
      image: "assets/img/project-4.jpg",
      tags: ["C++", "Cryptography", "Security"],
      links: [
        { type: "demo", label: "View Project", url: "" },
        { type: "source", label: "Source Code", url: "" },
      ],
    },
  ],
},


  /*  GALLERY  (a photo grid) */
  gallery: {
    intro: "A few moments & visuals",
    items: [
      { image: "assets/img/gallery-1.jpg", caption: "Add a caption — or leave it blank" }, // 👉 EDIT
      { image: "assets/img/gallery-2.jpg", caption: "Click a photo to enlarge it" },
      { image: "assets/img/gallery-3.jpg", caption: "" },
      { image: "assets/img/gallery-4.jpg", caption: "Swap these for your own pictures" },
      { image: "assets/img/gallery-5.jpg", caption: "" },
      { image: "assets/img/gallery-6.jpg", caption: "Add or remove as many as you like" },
    ],
  },

  
writing: {
  intro: "My learning journey and technology interests",
  items: [
    {
      title: "My Journey as an Information Systems Student",
      date: "2026-01-15",
      blurb:
        "My experience studying Information Systems, learning programming, databases, and understanding how technology solves real-world problems.",
      url: "",
    },
    {
      title: "What I Learned from Web Development",
      date: "2026-02-10",
      blurb:
        "My experience learning HTML, CSS, JavaScript, PHP, and Laravel while building practical web development projects.",
      url: "",
    },
    {
      title: "Exploring Artificial Intelligence",
      date: "2026-03-05",
      blurb:
        "My interest in artificial intelligence and how technologies such as machine learning and natural language processing can solve real-world problems.",
      url: "",
    },
  ],
},


  

  /* CONTACT  */
  contact: {
    intro: "Say hello",
    heading: "Let's connect",                      
    text: "I'm always happy to chat — about work, ideas, or just to say hi. Drop me a line and I'll get back to you.", 
    email: "addiskidantesfayeregasa@gmail.com",                    
    emailButtonLabel: "Send me an email",
},

  /*  FOOTER */
  footer: {
    tagline: "Thanks for stopping by.",
    repo: {
      label: "View the code on GitHub",     
      url: "https://github.com/addiskidantesfayeregasa-lgtm/?tab=repositories",  
    },
    showCredit: true,   
  },

  /* SOCIAL LINKS  (used in the hero, contact, and footer) */
  social: [
    { icon: "github",   label: "GitHub",   url: "https://github.com/addiskidantesfayeregasa-lgtm" },   
    { icon: "linkedin", label: "LinkedIn", url: "" }, 
    { icon: "instagram",label: "Instagram",url: "https://instagram.com/adiskidan_17" },  
    { icon: "globe",    label: "Website",  url: "" },                                  
    { icon: "mail",     label: "Email",    url: "mailto:addiskidantesfayeregasa@gmail.com" },          
  ],

};

/* Make the config available to the page. (Leave this line alone.) */
window.SITE = SITE;
