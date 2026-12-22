/**
 * PORTFOLIO CONFIGURATION
 * -----------------------------------------------------------
 * Edit this single file to personalize your entire portfolio.
 * All sections (Hero, About, Education, Skills, Projects,
 * Achievements, Contact, Footer) update automatically.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Rudra Alok Kumar Singh",
    initials: "RS",
    firstName: "Rudra",
    role: "Computer Science Engineering Student",
    yearBadge: "2nd Year (SY) B.Tech CSE • MIT ADT University",
    rotatingRoles: [
      "2nd Year CS Student @ MIT ADT University",
      "Learning Python, C & Core CS",
      "Exploring AI & Practical Software",
      "Open to Internships & Collaborations"
    ],
    availability: "Open to Internships & Collaborations",
    tagline:
      "Second-year Computer Science Engineering student at MIT Art, Design & Technology University, Pune — passionate about technology, problem-solving, and building practical solutions.",
    aboutTitle: "Learning by building practical solutions.",
    aboutParagraphs: [
      "I'm a second-year Computer Science Engineering student at MIT Art, Design & Technology University, Pune (2025 – 2029) with a strong interest in technology, problem-solving, and building practical solutions.",
      "Across my first two years of engineering, I've focused on building a solid foundation in Python, C, and core computer science subjects while applying design thinking and AI to real-world problems. I'm eager to learn, collaborate, and take on new challenges."
    ],
    highlights: [
      {
        label: "University",
        value: "MIT ADT University, Pune",
        logo: "assets/logos/mit-adt-seal.png"
      },
      {
        label: "Current Year & Batch",
        value: "Second Year (SY) • 2025 – 2029",
        icon: "calendar"
      },
      {
        label: "Programming Languages",
        value: "Python, C",
        logos: ["assets/logos/python.svg", "assets/logos/c.svg"]
      },
      {
        label: "Certifications",
        value: "Cisco Python Essentials 1 & 2",
        logo: "assets/logos/cisco.svg",
        monoLogo: true
      }
    ],
    stats: [
      { value: "2nd Yr", label: "MIT ADT (2025–2029)" },
      { value: "2", label: "Projects Built" },
      { value: "2", label: "Cisco Certificates" }
    ],
    universityLogo: "assets/logos/mit-adt-seal.png",
    avatarUrl: "assets/images/profile-pfp-cutout.png",
    email: "rudraksingh40@gmail.com",
    resumeUrl: "#contact",
    socials: [
      { name: "GitHub", url: "https://github.com/rudraksingh40-netizen", icon: "github" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/rudra-kumar-singh-508619422/", icon: "linkedin" }
    ]
  },

  /**
   * CONTACT FORM SETTINGS
   * - "netlify"   : Free built-in backend on Netlify (active!).
   * - "web3forms" : Free email delivery on GitHub Pages/Vercel.
   * - "formspree" : Free email delivery on GitHub Pages/Vercel.
   * - "mailto"    : Direct email client fallback.
   */
  contactForm: {
    provider: "netlify",
    web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
    formspreeEndpoint: "https://formspree.io/f/YOUR_FORM_ID"
  },

  education: [
    {
      degree: "Bachelor of Technology in Computer Science Engineering",
      institution: "MIT Art, Design & Technology University, Pune",
      institutionLogo: "assets/logos/mit-adt-seal.png",
      institutionUrl: "https://mituniversity.ac.in",
      period: "2025 – 2029 (Expected)",
      currentYear: "Second Year (SY) — Currently Pursuing",
      duration: {
        totalYears: 4,
        completedYears: 1.5,
        studiedLabel: "~1.5 Years Studied",
        remainingLabel: "~2.5 Years Remaining",
        totalLabel: "4 Years (8 Semesters)",
        progressPercent: 38,
        milestones: [
          { year: "Y1", label: "2025–26", status: "done" },
          { year: "Y2", label: "2026–27", status: "current" },
          { year: "Y3", label: "2027–28", status: "upcoming" },
          { year: "Y4", label: "2028–29", status: "upcoming" }
        ]
      },
      score: "2nd Year CSE • Pune, India",
      description:
        "Currently in my Second Year of the 4-year B.Tech Computer Science Engineering program. Building a strong foundation in programming, software development, and core computer science concepts while collaborating on real-world problem-solving projects.",
      coursework: [
        { name: "Data Structures and Algorithms", icon: "dsa" },
        { name: "Object-Oriented Programming", icon: "oop" },
        { name: "Database Management Systems", icon: "dbms" },
        { name: "Operating Systems", icon: "os" },
        { name: "Software Engineering", icon: "se" },
        { name: "Python Programming", logo: "assets/logos/python.svg" },
        { name: "C Programming", logo: "assets/logos/c.svg" }
      ]
    }
  ],

  skills: [
    {
      category: "Programming",
      icon: "code",
      items: [
        { name: "Python Programming", logo: "assets/logos/python.svg", level: "Core & Cisco Certified" },
        { name: "C Programming", logo: "assets/logos/c.svg", level: "Foundational" }
      ]
    },
    {
      category: "Core Computer Science",
      icon: "layers",
      items: [
        { name: "Data Structures and Algorithms", icon: "dsa", level: "Problem Solving" },
        { name: "Object-Oriented Programming", icon: "oop", level: "Design Principles" },
        { name: "Database Management Systems", icon: "dbms", level: "Data Modeling" },
        { name: "Operating Systems", icon: "os", level: "System Concepts" },
        { name: "Software Engineering", icon: "se", level: "SDLC & Craft" }
      ]
    }
  ],

  projects: [
    {
      id: "swasthyabandhu",
      title: "SwasthyaBandhu",
      category: "AI & Healthcare",
      featured: true,
      logoIcon: "healthcare",
      summary:
        "An AI-based multilingual digital healthcare record management system for migrant workers.",
      details:
        "SwasthyaBandhu is an AI-based, multilingual system for managing digital healthcare records for migrant workers. It aims to make it easier for workers who move between places to keep and access their health records in a language they understand.",
      highlights: [
        "Digital healthcare records tailored for migrant workers",
        "Multilingual support so records work in the user's own language",
        "AI-assisted record organization and accessibility"
      ],
      tech: ["AI", "Multilingual", "Healthcare Records"],
      liveUrl: "",
      repoUrl: "",
      accent: "teal"
    },
    {
      id: "charging-slots",
      title: "Unavailability of Charging Slots in Public Spaces",
      category: "Design Thinking",
      featured: true,
      logoIcon: "charging",
      summary:
        "A design thinking project on the problem of too few charging slots in public spaces.",
      details:
        "A design thinking project that looks at why people struggle to find an available charging slot in public spaces, and works towards practical, user-centered solutions to the problem.",
      highlights: [
        "Identified a real everyday pain point in busy public spaces",
        "Applied the end-to-end design thinking process to empathize and ideate",
        "Proposed practical, scalable solution concepts"
      ],
      tech: ["Design Thinking", "Problem Solving"],
      liveUrl: "",
      repoUrl: "",
      accent: "amber"
    }
  ],

  achievements: [
    {
      title: "Python Essentials 1",
      issuer: "Cisco Networking Academy",
      issuerLogo: "assets/logos/cisco.svg",
      secondaryLogo: "assets/logos/python.svg",
      year: "2026",
      category: "Certification",
      description:
        "Completed Python Essentials 1, offered by Networking Academy through the Cisco Networking Academy program. Completed on 21 Apr 2026.",
      certificateUrl: "assets/certificates/cisco-python-essentials-1.pdf"
    },
    {
      title: "Python Essentials 2",
      issuer: "MIT ADT University × Cisco Networking Academy",
      issuerLogo: "assets/logos/cisco.svg",
      secondaryLogo: "assets/logos/mit-adt-seal.png",
      year: "2026",
      category: "Certification",
      description:
        "Completed Python Essentials 2, offered by MIT Art, Design & Technology University, Pune, through the Cisco Networking Academy program. Completed on 21 Apr 2026.",
      certificateUrl: "assets/certificates/cisco-python-essentials-2.pdf"
    }
  ]
};
