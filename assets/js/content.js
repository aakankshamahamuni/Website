/*
 * The ONLY place facts live. The page and Hazel (the portfolio guide) both read from here.
 * Source: Akanksha's CV (Dec 2026 version). Change a fact here and it changes everywhere.
 *
 * Deliberately NOT published (it's on the CV but shouldn't be on a public site): phone number.
 * Kept general on purpose: the CV is tailored to one employer; this site is for every application.
 */
window.SITE = {
  person: {
    name: "Akanksha Mahamuni",
    first: "Akanksha",
    title: "Junior DevOps & Security Tooling Engineer",
    location: "Stuttgart, Germany",
    email: "aakankshavk18@gmail.com",
    linkedin: "https://www.linkedin.com/in/akanksha-mahamuni-054b06236",
    github: "", // e.g. "https://github.com/your-handle". Leave "" to hide.
    photo: "assets/img/akanksha-960.jpg", // set to "" to show Hazel instead
    photoSmall: "assets/img/akanksha-520.jpg",
    available: "1 April 2027",
    lookingFor: "junior DevOps, security tooling and security engineering roles",
    lede:
      "Cybersecurity M.Sc. candidate and network administrator. I work where security meets operations: " +
      "access controls, infrastructure monitoring and Python automation.",
    about: [
      "I'm completing my M.Sc. in Cybersecurity at Saarland University (expected February 2027), after a B.Sc. in " +
        "Information Technology. Alongside my studies I work as a network administrator, with hands-on experience in " +
        "enterprise security controls, infrastructure monitoring, Linux and Python automation.",
      "I've independently delivered access-security and monitoring implementations, improved operational efficiency " +
        "and documented the technical changes behind them. Next, I want to build secure tooling and automation full-time.",
    ],
    focus: [
      { title: "Security tooling & automation", text: "Python and Google Apps Script automation; adapting and documenting open-source tools." },
      { title: "Access security", text: "Context-Aware Access, endpoint access controls and company-wide MDM." },
      { title: "Infrastructure & monitoring", text: "Checkmk, Linux, Windows, Active Directory, TCP/IP, DNS, VPN." },
      { title: "Security testing", text: "Network and web security testing with Wireshark, Burp Suite and Nmap." },
    ],
    outside: "Yoga, singing and guitar",
  },

  highlights: [
    { big: "83%", text: "less daily manual effort on a recurring process, through Apps Script automation" },
    { big: "M.Sc.", text: "Cybersecurity at Saarland University, expected February 2027" },
    { big: "Apr 2027", text: "available for full-time roles" },
    { big: "C1", text: "English · German A2, TELC B1 exam in December 2026" },
  ],

  experience: [
    {
      id: "adler",
      role: "Network Administrator (Working Student)",
      org: "ADLER Vertriebs GmbH & Co. KG",
      place: "Saarbrücken",
      when: "Mar 2025 – present",
      current: true,
      points: [
        "Deployed and configured Checkmk monitoring for switches, routers and servers; investigated infrastructure issues and documented system operations.",
        "Implemented Google Workspace Context-Aware Access to restrict access to registered devices and authorized browsers; independently administered company-wide iOS/Android MDM under GDPR requirements.",
        "Automated a recurring process with Google Apps Script, reducing daily manual effort from 30 to 5 minutes (83% reduction).",
        "Adapted an open-source Python tool for an internal Slack-to-Google Chat migration; maintained documentation and an internal knowledge base.",
        "Troubleshot Windows, Active Directory, VPN and AS400 incidents using the IT ticketing system.",
      ],
      tags: ["Checkmk", "Context-Aware Access", "MDM", "Apps Script", "Python", "Active Directory"],
    },
    {
      id: "hackveda",
      role: "Cybersecurity Intern",
      org: "Hackveda Pvt. Ltd.",
      place: "Mumbai",
      when: "Apr – May 2023",
      points: [
        "Performed controlled network and web security testing using Wireshark, Burp Suite and Metasploit; documented security findings and proposed mitigations.",
      ],
      tags: ["Wireshark", "Burp Suite", "Metasploit"],
    },
    {
      id: "research",
      role: "Research Intern",
      org: "Narsee Monjee College",
      place: "Mumbai",
      when: "Sep – Nov 2022",
      points: [
        "Researched road-surface detection with TensorFlow, Keras and OpenCV, and evaluated security and data-handling considerations.",
      ],
      tags: ["TensorFlow", "Keras", "OpenCV"],
    },
  ],

  work: [
    {
      id: "thesis",
      featured: true,
      kind: "M.Sc. thesis · in progress",
      title: "Internet routing security analysis",
      summary: "Python- and PostgreSQL-based analysis of Internet routing security, cross-validating IRR objects with BGP, RPKI and DNS data.",
      tags: ["Python", "PostgreSQL", "BGP", "RPKI", "IRR", "DNS"],
    },
    {
      id: "access",
      kind: "ADLER · access security",
      title: "Context-Aware Access & MDM",
      summary: "Restricted Google Workspace access to registered devices and authorized browsers using Context-Aware Access, and independently administered company-wide iOS/Android MDM under GDPR requirements.",
      tags: ["Google Workspace", "MDM", "GDPR"],
    },
    {
      id: "monitoring",
      kind: "ADLER · infrastructure",
      title: "Checkmk monitoring",
      summary: "Deployed and configured Checkmk for switches, routers and servers; investigated infrastructure issues and documented system operations.",
      tags: ["Checkmk", "Networking", "Documentation"],
    },
    {
      id: "automation",
      kind: "ADLER · automation",
      title: "Process automation",
      outcome: "30 → 5 min per day · −83%",
      summary: "Automated a recurring process with Google Apps Script, cutting daily manual effort from 30 to 5 minutes.",
      tags: ["Google Apps Script", "Automation"],
    },
    {
      id: "migration",
      kind: "ADLER · tooling",
      title: "Slack → Google Chat migration",
      summary: "Adapted an open-source Python tool for an internal Slack-to-Google Chat migration, and maintained the documentation and internal knowledge base.",
      tags: ["Python", "Open source", "Documentation"],
    },
    {
      id: "extension",
      kind: "Academic · security assessment",
      title: "Browser extension security assessment",
      summary: "HTTP proxy and request inspection, permission review and vulnerability checks with Burp Suite, including a code review for hardcoded credentials and excessive permissions.",
      tags: ["Burp Suite", "Web security", "Code review"],
    },
    {
      id: "farming",
      kind: "Academic · secure app",
      title: "Secure smart farming application",
      summary: "Android app with Firebase authentication, role-based access control and a TensorFlow Lite model for plant-disease detection.",
      tags: ["Android", "Firebase", "RBAC", "TensorFlow Lite"],
    },
  ],

  skills: [
    { group: "Automation & development", items: ["Python", "Google Apps Script", "Java", "SQL", "PostgreSQL", "Adapting & documenting open-source Python software"] },
    { group: "Platforms & networking", items: ["Linux", "Windows", "Active Directory", "Checkmk", "TCP/IP", "DNS", "VPN", "Routing & switching", "Enterprise endpoint / MDM administration"] },
    { group: "Security", items: ["Context-Aware Access", "Endpoint access controls", "Network analysis", "Vulnerability assessment", "Wireshark", "Burp Suite", "Nmap", "Metasploit"] },
  ],

  education: [
    {
      degree: "M.Sc. Cybersecurity",
      school: "Saarland University",
      when: "Expected February 2027",
      note: "Thesis: Python- and PostgreSQL-based analysis of Internet routing security, cross-validating IRR objects with BGP, RPKI and DNS data.",
      current: true,
    },
    {
      degree: "B.Sc. Information Technology",
      school: "Narsee Monjee College, Mumbai",
      when: "Completed April 2024",
    },
  ],

  certifications: ["Google IT Support Professional Certificate"],

  languages: [
    { name: "English", level: "C1" },
    { name: "German", level: "A2 · TELC B1 exam on 16 Dec 2026" },
    { name: "Marathi, Hindi", level: "Native" },
  ],

  guide: {
    name: "Hazel",
    tagline: "Portfolio guide · from her CV",
  },
};
