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
    availability: "Open to Internships & Collaborations",
    tagline:
      "Computer Science Engineering student with a strong interest in technology, problem-solving, and building practical solutions.",
    aboutTitle: "Learning by building practical solutions.",
    aboutParagraphs: [
      "I'm a Computer Science Engineering student with a strong interest in technology, problem-solving, and building practical solutions.",
      "I'm developing my skills in programming, software development, and core computer science concepts, and I'm eager to learn, collaborate, and take on new challenges."
    ],
    highlights: [
      { label: "Studying", value: "Computer Science Engineering" },
      { label: "Focus", value: "Programming & Software Development" },
      { label: "Languages", value: "Python, C" },
      { label: "Certifications", value: "Cisco Python Essentials 1 & 2" }
    ],
    stats: [
      { value: "2", label: "Projects" },
      { value: "2", label: "Cisco Certificates" },
      { value: "7", label: "Core Skills" }
    ],
    email: "rudraksingh40@gmail.com",
    resumeUrl: "#contact",
    socials: [
      { name: "GitHub", url: "https://github.com/rudraksingh40-netizen", icon: "github" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/rudra-kumar-singh-508619422/", icon: "linkedin" }
    ]
  },

  /**
   * CONTACT FORM SETTINGS
   * Choose one provider:
   * - "mailto"    : Works immediately with zero setup (opens user's email app).
   * - "netlify"   : Free built-in backend when hosted on Netlify (no API key needed!).
   * - "web3forms" : Free email delivery on GitHub Pages/Vercel/anywhere.
   *                 Get a free key at https://web3forms.com and paste below.
   * - "formspree" : Free email delivery on GitHub Pages/Vercel/anywhere.
   *                 Create a form at https://formspree.io and paste endpoint below.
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
      period: "",
      score: "",
      description:
        "Building a strong foundation in programming, software development, and core computer science concepts.",
      coursework: [
        "Data Structures and Algorithms",
        "Object-Oriented Programming",
        "Database Management Systems",
        "Operating Systems",
        "Software Engineering",
        "Python Programming",
        "C Programming"
      ]
    }
  ],

  skills: [
    {
      category: "Programming",
      items: ["Python Programming", "C Programming"]
    },
    {
      category: "Core Computer Science",
      items: [
        "Data Structures and Algorithms",
        "Object-Oriented Programming",
        "Database Management Systems",
        "Operating Systems",
        "Software Engineering"
      ]
    }
  ],

  projects: [
    {
      id: "swasthyabandhu",
      title: "SwasthyaBandhu",
      category: "AI & Healthcare",
      featured: true,
      summary:
        "An AI-based multilingual digital healthcare record management system for migrant workers.",
      details:
        "SwasthyaBandhu is an AI-based, multilingual system for managing digital healthcare records for migrant workers. It aims to make it easier for workers who move between places to keep and access their health records in a language they understand.",
      highlights: [
        "Digital healthcare records for migrant workers",
        "Multilingual, so records can be used in the worker's own language",
        "AI-based record management"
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
      summary:
        "A design thinking project on the problem of too few charging slots in public spaces.",
      details:
        "A design thinking project that looks at why people struggle to find an available charging slot in public spaces, and works towards practical solutions to the problem.",
      highlights: [
        "Studied a real everyday problem in public spaces",
        "Applied the design thinking process to understand it",
        "Worked towards practical solutions"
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
      year: "2026",
      category: "Certification",
      description:
        "Completed Python Essentials 1, offered by Networking Academy through the Cisco Networking Academy program. Completed on 21 Apr 2026.",
      certificateUrl: "assets/certificates/cisco-python-essentials-1.pdf"
    },
    {
      title: "Python Essentials 2",
      issuer: "Cisco Networking Academy",
      year: "2026",
      category: "Certification",
      description:
        "Completed Python Essentials 2, offered by MIT Art, Design & Technology University, Pune, through the Cisco Networking Academy program. Completed on 21 Apr 2026.",
      certificateUrl: "assets/certificates/cisco-python-essentials-2.pdf"
    }
  ]
};
