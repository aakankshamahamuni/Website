/*
 * Hazel: Akanksha's portfolio guide.
 * Fully scripted: no AI, no server, nothing typed here leaves the browser.
 * Every answer is assembled from window.SITE (content.js), so it can't make things up.
 */
(function () {
  var S = window.SITE, P = S.person, G = S.guide;
  var FIRST = P.first;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function ul(items) { return "<ul>" + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>"; }
  function byId(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }
  function exp(id) { return byId(S.experience, id); }
  function work(id) { return byId(S.work, id); }
  function group(name) { return S.skills.filter(function (g) { return g.group === name; })[0].items; }
  var mail = { label: "Email " + FIRST, href: "mailto:" + P.email };
  var linkedin = P.linkedin ? { label: "LinkedIn", href: P.linkedin } : null;
  function contactLinks() { return linkedin ? [mail, linkedin] : [mail]; }

  function expAnswer(x) {
    return {
      html: "<p><b>" + esc(x.role) + "</b>, " + esc(x.org) + " <span class='muted'>(" + esc(x.when) + ", " + esc(x.place) + ")</span></p>" +
        ul(x.points.map(esc)),
      links: [{ label: "See experience", href: "#experience" }],
      source: "Professional experience",
    };
  }
  function workAnswer(w) {
    return {
      html: "<p><b>" + esc(w.title) + "</b> <span class='muted'>· " + esc(w.kind) + "</span></p>" +
        (w.outcome ? "<p><b>Outcome:</b> " + esc(w.outcome) + "</p>" : "") +
        "<p>" + esc(w.summary) + "</p><p class='muted'>" + esc(w.tags.join(" · ")) + "</p>",
      links: [{ label: "Open the card", href: "#work-" + w.id }],
      source: w.id === "thesis" ? "Education" : "Experience & projects",
    };
  }

  var TIPS = [
    "Use a password manager and let it generate long, unique passwords.",
    "Turn on two-factor authentication for your email first. It's the key that resets everything else.",
    "Install updates promptly. Many attacks use bugs that already have a fix.",
    "Check where a link really goes before you click, especially in 'urgent' emails.",
    "Back up what matters, and test that the backup actually restores.",
  ];
  var tipIndex = Math.floor(Math.random() * TIPS.length);

  /* Each intent: keys (words/phrases), weight w (specific beats generic), answer(). */
  var INTENTS = [
    { id: "greet", w: 0.4, keys: ["hi", "hello", "hey", "hallo", "hiya", "namaste", "good morning", "good evening"],
      answer: function () { return { html: "<p>Hello! What would you like to know about " + FIRST + "?</p>", chips: STARTERS }; } },
    { id: "thanks", w: 0.6, keys: ["thanks", "thank", "thx", "danke", "cool", "nice", "great", "awesome", "perfect"],
      answer: function () { return { html: "<p>You're welcome. Anything else?</p>", chips: STARTERS.slice(0, 3) }; } },
    { id: "hazel", w: 1.2, keys: ["who are you", "who is hazel", "your name", "are you ai", "are you a bot", "chatgpt", "how do you work", "hazel", "squirrel", "are you real"],
      answer: function () { return { html: "<p>I'm " + esc(G.name) + ", " + FIRST + "'s portfolio guide. Being a squirrel, I'm good at storing things, mostly her CV.</p>" +
        "<p>I'm <b>scripted</b>: no AI and no server. Nothing you type leaves your browser, and I only answer from her CV. If something isn't there, I'll say so.</p>" }; } },
    { id: "about", w: 1, keys: ["who is", "about her", "about akanksha", "summary", "introduce", "tell me about her", "background", "profile", "what does she do", "overview", "elevator pitch"],
      answer: function () { return {
        html: "<p>" + FIRST + " is a <b>Cybersecurity M.Sc. candidate</b> at Saarland University (expected Feb 2027) and a <b>network administrator</b> at ADLER.</p>" +
          "<p>She works where security meets operations: access controls, infrastructure monitoring and Python automation. She's looking for " + esc(P.lookingFor) + ".</p>",
        links: [{ label: "Read more", href: "#about" }], source: "Profile", chips: ["What has she built at ADLER?", "When is she available?"] }; } },
    { id: "hire", w: 1.3, keys: ["open to work", "looking for", "job", "jobs", "hire", "hiring", "available now", "available","availability", "start date", "when can she start", "start", "role", "roles", "position", "full-time", "full time", "opportunit", "recruit", "seeking", "notice"],
      answer: function () { return {
        html: "<p>She's available <b>full-time from " + esc(P.available) + "</b>, for " + esc(P.lookingFor) + ". She's based in " + esc(P.location) + ".</p>" +
          "<p class='muted'>Visa, salary or relocation details aren't on her CV, so it's best to ask her directly.</p>",
        links: contactLinks().concat([{ label: "Match a job description", ask: "Match a job description" }]), source: "Profile" }; } },
    { id: "experience", w: 1, keys: ["experience", "worked", "work history", "career", "internship", "internships", "employment", "companies", "cv", "resume"],
      answer: function () { return {
        html: "<p>Three roles so far:</p>" + ul(S.experience.map(function (x) {
          return "<b>" + esc(x.role) + "</b>, " + esc(x.org) + " <span class='muted'>(" + esc(x.when) + ")</span>"; })),
        links: [{ label: "See experience", href: "#experience" }], source: "Professional experience",
        chips: ["What does she do at ADLER?", "Tell me about the Hackveda internship", "What is her thesis about?"] }; } },
    { id: "adler", w: 2.5, keys: ["adler", "current job", "currently", "working student", "werkstudent", "now", "network admin", "network administrator", "built at adler"],
      answer: function () { return expAnswer(exp("adler")); } },
    { id: "hackveda", w: 2, keys: ["hackveda", "cybersecurity intern", "security intern"],
      answer: function () { return expAnswer(exp("hackveda")); } },
    { id: "research", w: 1.8, keys: ["research intern", "research internship", "road", "road-surface", "narsee", "tensorflow research"],
      answer: function () { return expAnswer(exp("research")); } },
    { id: "thesis", w: 2.4, keys: ["thesis", "master thesis", "masters thesis", "bgp", "rpki", "irr", "routing security", "internet routing", "research topic", "research"],
      answer: function () { return workAnswer(work("thesis")); } },
    { id: "testing", w: 1.6, keys: ["pentest", "pen test", "pen testing", "penetration", "ethical hacking", "hacking", "hacker", "offensive", "security testing", "web security", "vulnerab", "burp", "wireshark", "metasploit", "nmap"],
      answer: function () { var w = work("extension"); return {
        html: "<p>Security testing on her CV:</p>" + ul([
          "<b>Hackveda internship</b>: controlled network and web security testing with Wireshark, Burp Suite and Metasploit; documented findings and proposed mitigations.",
          "<b>" + esc(w.title) + "</b>: " + esc(w.summary),
          "Tools: " + esc(group("Security").slice(4).join(", ")) + ".",
        ]),
        links: [{ label: "See the assessment", href: "#work-" + w.id }], source: "Experience, projects & skills" }; } },
    { id: "access", w: 2, keys: ["context-aware", "context aware", "access control", "access security", "zero trust", "mdm", "mobile device", "device management", "endpoint", "endpoints", "gdpr", "dsgvo", "google workspace", "iam", "identity"],
      answer: function () { return workAnswer(work("access")); } },
    { id: "monitoring", w: 2, keys: ["checkmk", "monitoring", "observability", "alerting", "infrastructure"],
      answer: function () { return workAnswer(work("monitoring")); } },
    { id: "automation", w: 1.8, keys: ["automation", "automate", "automated", "apps script", "appscript", "scripting", "efficiency", "83", "saved time", "time saved"],
      answer: function () { return workAnswer(work("automation")); } },
    { id: "migration", w: 2.2, keys: ["migration", "slack", "google chat", "open source", "open-source"],
      answer: function () { return workAnswer(work("migration")); } },
    { id: "extension", w: 2.2, keys: ["extension", "browser", "browser extension", "hardcoded"],
      answer: function () { return workAnswer(work("extension")); } },
    { id: "farming", w: 2.2, keys: ["farming", "farm", "plant", "agriculture", "smart farming", "firebase", "android app"],
      answer: function () { return workAnswer(work("farming")); } },
    { id: "network", w: 1.4, keys: ["network", "networking", "router", "routers", "switch", "switches", "routing", "tcp/ip", "tcp", "dns", "vpn", "active directory", "windows", "as400", "troubleshoot", "troubleshooting", "support", "ticket", "ticketing"],
      answer: function () { var a = exp("adler"); return {
        html: "<p>At <b>ADLER</b> she runs the day-to-day network side:</p>" + ul([esc(a.points[0]), esc(a.points[4])]) +
          "<p>Platforms & networking: " + esc(group("Platforms & networking").join(", ")) + ".</p>",
        links: [{ label: "See experience", href: "#experience" }], source: "Experience & skills" }; } },
    { id: "devops", w: 1.5, keys: ["devops", "tooling", "security tooling", "python", "linux", "code", "coding", "programming", "developer", "java", "sql", "postgres", "postgresql", "scripts"],
      answer: function () { return {
        html: "<p>Her tooling and automation work:</p>" + ul([
          "<b>Apps Script automation</b> that cut a daily task from 30 to 5 minutes (−83%).",
          "<b>Adapted an open-source Python tool</b> for a Slack → Google Chat migration, with documentation.",
          "<b>Thesis</b>: Python + PostgreSQL analysis of Internet routing security (IRR, BGP, RPKI, DNS).",
        ]) + "<p>Languages & tools: " + esc(group("Automation & development").slice(0, 5).join(", ")) + "; Linux.</p>",
        links: [{ label: "Selected work", href: "#work" }], source: "Experience, education & skills" }; } },
    { id: "ml", w: 1.5, keys: ["machine learning", "ml", "ai", "artificial intelligence", "tensorflow", "keras", "opencv", "deep learning", "model", "models"],
      answer: function () { return {
        html: "<p>Some ML experience alongside security:</p>" + ul([
          "<b>Research internship</b>: road-surface detection with TensorFlow, Keras and OpenCV, including security and data-handling considerations.",
          "<b>Smart farming app</b>: TensorFlow Lite model for plant-disease detection.",
        ]), source: "Experience & projects" }; } },
    { id: "projects", w: 1, keys: ["project", "projects", "built", "build", "portfolio", "made", "work samples", "selected work", "case study"],
      answer: function () { return {
        html: "<p>Selected work:</p>" + ul(S.work.map(function (w) { return "<b>" + esc(w.title) + "</b> <span class='muted'>· " + esc(w.kind) + "</span>"; })),
        links: [{ label: "See all work", href: "#work" }], source: "Experience & projects",
        chips: ["What is her thesis about?", "Tell me about Context-Aware Access", "Tell me about the automation"] }; } },
    { id: "skills", w: 1, keys: ["skill", "skills", "tools", "tool", "stack", "tech", "technologies", "know", "proficient"],
      answer: function () { return {
        html: S.skills.map(function (g) { return "<p class='h-label'>" + esc(g.group) + "</p><p>" + esc(g.items.join(" · ")) + "</p>"; }).join(""),
        links: [{ label: "See skills", href: "#skills" }], source: "Technical skills" }; } },
    { id: "education", w: 1.3, keys: ["where did she study", "where does she study", "education", "study", "studies", "studying", "university", "uni", "degree", "master", "masters", "msc", "bachelor", "bsc", "college", "saarland", "graduate", "graduation"],
      answer: function () { return {
        html: ul(S.education.map(function (e) { return "<b>" + esc(e.degree) + "</b>, " + esc(e.school) + " <span class='muted'>(" + esc(e.when) + ")</span>"; })) +
          "<p>Thesis: " + esc(S.education[0].note.replace(/^Thesis: /, "")) + "</p>",
        links: [{ label: "See education", href: "#education" }], source: "Education" }; } },
    { id: "certs", w: 1.6, keys: ["certificate", "certificates", "certification", "certifications", "certified", "oscp", "cissp", "security+", "ceh", "comptia", "google it"],
      answer: function () { return {
        html: "<p>Certification on her CV: <b>" + esc(S.certifications.join(", ")) + "</b>.</p>",
        links: [{ label: "See education", href: "#education" }], source: "Certification" }; } },
    { id: "languages", w: 1.5, keys: ["language", "languages", "german", "deutsch", "english", "speak", "speaks", "hindi", "marathi", "telc", "b1"],
      answer: function () { return {
        html: ul(S.languages.map(function (l) { return "<b>" + esc(l.name) + "</b>: " + esc(l.level); })),
        source: "Languages" }; } },
    { id: "location", w: 1.4, keys: ["where", "location", "based", "live", "lives", "city", "relocate", "relocation", "remote", "germany", "stuttgart"],
      answer: function () { return {
        html: "<p>She's based in <b>" + esc(P.location) + "</b>.</p><p class='muted'>Remote or relocation preferences aren't on her CV, so please ask her.</p>",
        links: contactLinks() }; } },
    { id: "hobbies", w: 1.5, keys: ["hobby", "hobbies", "fun", "free time", "interests", "yoga", "sing", "singing", "guitar", "music", "outside work"],
      answer: function () { return { html: "<p>Outside work: " + esc(P.outside.toLowerCase()) + ".</p>" }; } },
    { id: "contact", w: 1.5, keys: ["contact", "email", "e-mail", "mail", "reach", "linkedin", "github", "talk to her", "get in touch", "phone", "call"],
      answer: function () {
        return { html: "<p>Email is best: <b>" + esc(P.email) + "</b>" + (linkedin ? ", or LinkedIn" : "") + ".</p>", links: contactLinks() }; } },
    { id: "tip", w: 1.6, keys: ["tip", "tips", "advice", "security tip", "stay safe", "protect", "password", "passwords"],
      answer: function () { var t = TIPS[tipIndex++ % TIPS.length]; return { html: "<p><b>Security tip:</b> " + esc(t) + "</p>", chips: ["Another tip"] }; } },
    { id: "nuts", w: 1.5, keys: ["nut", "nuts", "acorn", "acorns", "snack", "hungry"],
      answer: function () { return { html: "<p>Hazelnuts. Stored with role-based access control, naturally. 🌰</p>" }; } },
    { id: "fit", w: 1.4, keys: ["should we hire", "good fit", "is she good", "why hire", "why should", "strengths", "strongest"],
      answer: function () { return {
        html: "<p>I'm a little biased. From her CV: real enterprise security work (Context-Aware Access, MDM under GDPR), infrastructure monitoring, and automation with a measured result (−83% manual effort), plus a thesis in routing security.</p>" +
          "<p>Paste a job description and I'll compare it with her CV, word for word.</p>",
        links: [{ label: "Match a job description", ask: "Match a job description" }, mail] }; } },
    { id: "jobmatch", w: 3, keys: ["match a job", "job description", "match job", "compare a job", "jd", "job posting", "job ad", "stellenanzeige"],
      answer: function () { awaitingJD = true; return {
        html: "<p>Paste the job description below and I'll compare it with her CV.</p><p class='muted'>Word-matching only, no AI. It stays in your browser.</p>" }; } },
  ];

  var STARTERS = ["What does she do?", "When is she available?", "What has she built at ADLER?", "What is her thesis about?", "Match a job description"];

  /* ---------- matching ---------- */
  function norm(s) { return " " + s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9äöüß+#\-/ ]+/g, " ").replace(/\s+/g, " ").trim() + " "; }
  function hits(text, key) {
    if (key.indexOf(" ") > -1 || key.length <= 4) return text.indexOf(" " + key + " ") > -1 || (key.indexOf(" ") > -1 && text.indexOf(key) > -1);
    // longer single words: allow suffixes (project -> projects, vulnerab -> vulnerability)
    return new RegExp("(^| )" + key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(text);
  }
  function classify(q) {
    var t = norm(q), best = null, bestScore = 0;
    INTENTS.forEach(function (it) {
      var n = 0;
      it.keys.forEach(function (k) { if (hits(t, k)) n += k.indexOf(" ") > -1 ? 2 : 1; });
      var score = n * it.w;
      if (score > bestScore) { bestScore = score; best = it; }
    });
    return best;
  }

  /* ---------- job description matcher ---------- */
  var MATCH = [
    ["Python", ["python"], "Thesis analysis; adapted an open-source Python tool."],
    ["Automation / scripting", ["automation", "automate", "automating", "scripting", "scripts", "apps script"], "Apps Script automation: 30 → 5 min per day (−83%)."],
    ["DevOps / internal tooling", ["devops", "tooling", "internal tools", "developer tools"], "Python & Apps Script automation, Checkmk monitoring, Linux, open-source tool adaptation."],
    ["Linux", ["linux", "unix"], "Listed under platforms."],
    ["Windows / Active Directory", ["windows", "active directory"], "Troubleshoots Windows and AD incidents at ADLER."],
    ["Networking (TCP/IP, DNS, routing)", ["network", "networks", "networking", "tcp/ip", "tcp", "dns", "routing", "switching", "router", "routers", "switch", "switches", "lan", "wan"], "Network administrator at ADLER."],
    ["VPN", ["vpn"], "VPN incident troubleshooting at ADLER."],
    ["Monitoring", ["monitoring", "checkmk"], "Deployed Checkmk for switches, routers and servers."],
    ["Access control / zero trust", ["access control", "access management", "context-aware", "context aware", "zero trust", "conditional access", "iam", "identity"], "Implemented Google Workspace Context-Aware Access."],
    ["MDM / endpoint management", ["mdm", "mobile device management", "endpoint", "endpoints", "ios", "android"], "Company-wide iOS/Android MDM at ADLER."],
    ["GDPR / data protection", ["gdpr", "dsgvo", "data protection", "privacy"], "Administers MDM under GDPR requirements."],
    ["Google Workspace", ["google workspace", "g suite", "gsuite", "google chat"], "Context-Aware Access, Apps Script, Slack → Google Chat migration."],
    ["Security testing", ["penetration", "pentest", "pen test", "security testing", "ethical hack", "burp", "web security", "application security", "appsec"], "Controlled network & web testing (Hackveda); browser extension assessment."],
    ["Vulnerability assessment", ["vulnerability", "vulnerabilities"], "Listed under security skills; browser extension assessment."],
    ["Network analysis", ["wireshark", "packet", "traffic analysis", "network analysis"], "Wireshark; Hackveda internship."],
    ["Nmap / Metasploit", ["nmap", "metasploit", "port scan"], "Security toolkit."],
    ["SQL / PostgreSQL", ["sql", "postgresql", "postgres", "database", "databases"], "Thesis analysis in PostgreSQL."],
    ["Java", ["java"], "Listed under development."],
    ["BGP / RPKI / routing security", ["bgp", "rpki", "irr", "routing security", "internet routing"], "M.Sc. thesis topic."],
    ["Documentation", ["documentation", "knowledge base", "document"], "Documents system operations; maintains an internal knowledge base."],
    ["IT support / ticketing", ["it support", "helpdesk", "help desk", "service desk", "ticket", "ticketing", "itsm", "troubleshoot", "troubleshooting", "1st level", "2nd level", "first level", "second level", "incidents"], "Resolves incidents through the IT ticketing system at ADLER."],
    ["Open source", ["open source", "open-source"], "Adapted an open-source Python tool."],
    ["Machine learning", ["machine learning", "ml", "ai", "tensorflow", "keras", "opencv", "computer vision", "artificial intelligence"], "Research internship; TensorFlow Lite in the farming app."],
    ["English", ["english"], "C1."],
    ["German", ["german", "deutsch", "deutschkenntnisse"], "A2, TELC B1 exam on 16 Dec 2026. Check the level the role needs."],
    ["Degree in security / IT", ["master", "masters", "bachelor", "degree", "computer science", "information technology", "cybersecurity", "cyber security", "information security", "infosec", "studium", "informatik"], "M.Sc. Cybersecurity (expected Feb 2027); B.Sc. IT."],
    ["Certification", ["certification", "certificate", "certified"], "Google IT Support Professional Certificate."],
    ["AS400 / IBM i", ["as400", "as/400", "ibm i"], "AS400 incident troubleshooting at ADLER."],
  ];
  var GAPS = [
    ["SIEM (e.g. Splunk)", ["siem", "splunk", "qradar", "sentinel", "elastic"]], ["SOC", ["soc"]], ["Incident response", ["incident response", "incident handling"]],
    ["Forensics", ["forensic", "forensics"]], ["EDR / XDR", ["edr", "xdr", "crowdstrike", "defender"]], ["AWS", ["aws"]], ["Azure", ["azure"]], ["GCP", ["gcp", "google cloud"]],
    ["Docker / Kubernetes", ["docker", "kubernetes", "k8s", "container", "containers"]], ["Terraform / Ansible", ["terraform", "ansible"]],
    ["CI/CD", ["ci/cd", "cicd", "jenkins", "gitlab ci", "github actions", "pipelines"]], ["Git", ["git"]],
    ["Software supply chain (SBOM, signing)", ["sbom", "supply chain", "supply-chain", "sigstore", "slsa"]],
    ["ISO 27001 / NIST / BSI", ["iso 27001", "iso27001", "nist", "bsi", "grundschutz", "tisax"]],
    ["Threat modelling / intel", ["threat model", "threat modeling", "threat modelling", "threat intelligence"]], ["Malware / reverse engineering", ["malware", "reverse engineering"]],
    ["C / C++", ["c++", "c/c++"]], ["Go / Rust", ["golang", "rust"]], ["PowerShell / Bash", ["powershell", "bash"]],
    ["Cisco / Fortinet / Palo Alto", ["cisco", "ccna", "fortinet", "palo alto"]], ["IDS / IPS", ["ids", "ips"]], ["PKI", ["pki"]],
    ["Security certifications (OSCP, CISSP…)", ["oscp", "cissp", "security+", "ceh", "comptia"]],
  ];
  var EXTRA_GAPS = [["JavaScript", ["javascript", "js"]], ["TypeScript", ["typescript"]], ["React", ["react"]], ["Node.js", ["nodejs", "node js"]],
    ["C#", ["c#"]], ["PHP", ["php"]], ["Kotlin", ["kotlin"]], ["Swift", ["swift"]]];
  function anyHit(text, keys) { return keys.some(function (k) { return hits(text, k); }); }
  // "Does she know AWS?" -> say plainly it's not on the CV instead of guessing
  function notOnCV(q, intent) {
    if (intent && /^(certs|jobmatch|tip|hazel|contact)$/.test(intent.id)) return null;
    var t = norm(q);
    var g = GAPS.concat(EXTRA_GAPS).filter(function (x) { return anyHit(t, x[1]); });
    if (!g.length) return null;
    return {
      html: "<p><b>" + esc(g.map(function (x) { return x[0]; }).join(", ")) + "</b> isn't on " + FIRST + "'s CV, so I can't say.</p>" +
        "<p>Closest things she does list: " + esc(group("Automation & development").slice(0, 3).concat(group("Platforms & networking").slice(0, 4)).join(", ")) + ".</p>" +
        "<p class='muted'>Not on the CV doesn't mean she can't. Worth asking her.</p>",
      links: [mail, { label: "See skills", href: "#skills" }],
    };
  }
  function jobMatch(jd) {
    var t = norm(jd);
    var found = MATCH.filter(function (m) { return anyHit(t, m[1]); });
    var gaps = GAPS.filter(function (g) { return anyHit(t, g[1]); });
    if (!found.length && !gaps.length) {
      return { html: "<p>I couldn't spot any skills in that. Could you paste the requirements section of the posting?</p>", chips: ["Match a job description"] };
    }
    var html = "<p>Compared with her CV (word-matching only, no AI):</p>";
    if (found.length) {
      html += "<p class='h-label ok'>✓ On her CV · " + found.length + "</p>" +
        ul(found.map(function (m) { return "<b>" + esc(m[0]) + "</b> <span class='muted'>· " + esc(m[2]) + "</span>"; }));
    }
    if (gaps.length) {
      html += "<p class='h-label gap'>Mentioned in the posting, not on her CV</p><p>" + esc(gaps.map(function (g) { return g[0]; }).join(", ")) +
        "</p><p class='muted'>Not on the CV doesn't mean she can't. Worth asking her.</p>";
    }
    html += "<p>I can't judge fit, but she'd be happy to talk.</p>";
    return { html: html, links: contactLinks(), source: "All sections" };
  }

  /* ---------- UI ---------- */
  var awaitingJD = false;
  var launcher = document.createElement("button");
  launcher.className = "hz-launch";
  launcher.type = "button";
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-controls", "hz-panel");
  launcher.setAttribute("aria-label", "Ask " + G.name + ", " + FIRST + "'s portfolio guide");
  launcher.innerHTML = window.hazelSVG({ className: "hazel--launch" });

  var bubble = document.createElement("div");
  bubble.className = "hz-bubble";
  bubble.innerHTML = "<span>Questions about " + esc(FIRST) + "'s experience? Ask me.</span>" +
    '<button type="button" class="hz-bubble__x" aria-label="Dismiss">×</button>';

  var panel = document.createElement("section");
  panel.id = "hz-panel";
  panel.className = "hz-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Chat with " + G.name);
  panel.hidden = true;
  panel.innerHTML =
    '<header class="hz-head">' +
      '<span class="hz-avatar">' + window.hazelSVG({ className: "hazel--avatar" }) + "</span>" +
      '<div class="hz-title"><p class="hz-name">' + esc(G.name) + '</p><p class="hz-sub"><span class="hz-live"></span><span>' + esc(G.tagline) + "</span></p></div>" +
      '<button type="button" class="hz-hbtn hz-clear" data-hz="clear" aria-label="Start over" title="Start over"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/></svg></button>' +
      '<button type="button" class="hz-hbtn hz-x" data-hz="close" aria-label="Close chat">×</button>' +
    "</header>" +
    '<div class="hz-log" role="log" aria-live="polite"></div>' +
    '<form class="hz-form">' +
      '<label class="sr" for="hz-input">Message ' + esc(G.name) + "</label>" +
      '<textarea id="hz-input" rows="1" placeholder="Ask about ' + esc(FIRST) + '…" autocomplete="off"></textarea>' +
      '<button type="submit" class="hz-send" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></button>' +
    "</form>";

  document.body.appendChild(panel);
  document.body.appendChild(bubble);
  document.body.appendChild(launcher);

  var log = panel.querySelector(".hz-log");
  var form = panel.querySelector(".hz-form");
  var input = panel.querySelector("#hz-input");
  var busy = false;

  function scrollDown() { log.scrollTop = log.scrollHeight; }

  function addUser(text) {
    var m = document.createElement("div");
    m.className = "hz-msg hz-msg--me";
    m.textContent = text.length > 400 ? text.slice(0, 400) + "…" : text;
    log.appendChild(m);
    scrollDown();
    return m;
  }

  function addBot(ans) {
    var m = document.createElement("div");
    m.className = "hz-msg hz-msg--bot";
    var html = ans.html;
    if (ans.links && ans.links.length) {
      html += '<div class="hz-links">' + ans.links.map(function (l) {
        if (l.ask) return '<button type="button" class="hz-link" data-q="' + esc(l.ask) + '">' + esc(l.label) + " →</button>";
        var ext = /^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : "";
        return '<a class="hz-link" href="' + esc(l.href) + '"' + ext + ">" + esc(l.label) + " →</a>";
      }).join("") + "</div>";
    }
    if (ans.source) html += '<p class="hz-source">Source: CV · ' + esc(ans.source) + "</p>";
    m.innerHTML = html;
    log.appendChild(m);
    if (ans.chips && ans.chips.length) {
      var c = document.createElement("div");
      c.className = "hz-chips";
      c.innerHTML = ans.chips.map(function (q) { return '<button type="button" data-q="' + esc(q) + '">' + esc(q) + "</button>"; }).join("");
      log.appendChild(c);
    }
    scrollDown();
  }

  function reply(q) {
    if (awaitingJD && q.trim().length > 40) { awaitingJD = false; return jobMatch(q); }
    if (q.trim().length > 220) return jobMatch(q); // a pasted posting
    if (/^another tip/i.test(q.trim())) return byId(INTENTS, "tip").answer();
    var it = classify(q);
    var gap = notOnCV(q, it);
    if (gap) { awaitingJD = false; return gap; }
    if (it) { if (it.id !== "jobmatch") awaitingJD = false; return it.answer(); }
    awaitingJD = false;
    return {
      html: "<p>That isn't on " + FIRST + "'s CV, and I only answer from what's there. You could ask her directly, or try one of these:</p>",
      links: [mail], chips: STARTERS.slice(0, 4),
    };
  }

  function ask(q) {
    q = (q || "").trim();
    if (!q || busy) return;
    var mine = addUser(q);
    busy = true;
    var typing = document.createElement("div");
    typing.className = "hz-msg hz-msg--bot hz-typing";
    typing.setAttribute("aria-label", G.name + " is typing");
    typing.innerHTML = "<i></i><i></i><i></i>";
    log.appendChild(typing);
    scrollDown();
    launcher.classList.add("hop");
    setTimeout(function () {
      typing.remove();
      addBot(reply(q));
      // long answers: show them from the top (the question stays visible) instead of jumping to the end
      if (log.scrollHeight - mine.offsetTop > log.clientHeight) log.scrollTop = mine.offsetTop - 12;
      busy = false;
      launcher.classList.remove("hop");
    }, reduce ? 60 : 380 + Math.random() * 280);
  }

  function greet() {
    addBot({ html: "<p>Hi, I'm <b>" + esc(G.name) + "</b>, " + esc(FIRST) + "'s portfolio guide. I answer from her CV. Ask about her experience, projects or availability, or pick one:</p>", chips: STARTERS });
  }

  var lastFocus = null;
  function open(q) {
    hideBubble();
    if (panel.hidden) {
      lastFocus = document.activeElement;
      panel.hidden = false;
      requestAnimationFrame(function () { panel.classList.add("open"); });
      launcher.setAttribute("aria-expanded", "true");
      document.documentElement.classList.add("hz-open");
      if (!log.children.length) greet();
    }
    if (q) ask(q);
    setTimeout(function () { input.focus({ preventScroll: true }); }, 30);
  }
  function close() {
    panel.classList.remove("open");
    launcher.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("hz-open");
    setTimeout(function () { panel.hidden = true; }, reduce ? 0 : 200);
    (lastFocus && lastFocus.focus ? lastFocus : launcher).focus({ preventScroll: true });
  }

  launcher.addEventListener("click", function () { panel.hidden ? open() : close(); });
  panel.addEventListener("click", function (e) {
    var b = e.target.closest("[data-hz], [data-q], a.hz-link");
    if (!b) return;
    if (b.dataset.hz === "close") close();
    else if (b.dataset.hz === "clear") { log.innerHTML = ""; awaitingJD = false; greet(); input.focus(); }
    else if (b.dataset.q) ask(b.dataset.q);
    else if (b.matches("a.hz-link") && b.getAttribute("href").charAt(0) === "#") {
      if (window.matchMedia("(max-width: 640px)").matches) close();
    }
  });
  form.addEventListener("submit", function (e) { e.preventDefault(); var q = input.value; input.value = ""; autosize(); ask(q); });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); }
  });
  function autosize() { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 140) + "px"; }
  input.addEventListener("input", autosize);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) close();
    var tag = (e.target.tagName || "").toLowerCase();
    if (e.key === "/" && panel.hidden && tag !== "input" && tag !== "textarea") { e.preventDefault(); open(); }
  });
  document.querySelectorAll("[data-ask]").forEach(function (b) {
    b.addEventListener("click", function () { open(b.getAttribute("data-ask") || ""); });
  });

  // small speech bubble, once per visit
  function hideBubble() { bubble.classList.remove("show"); }
  bubble.querySelector(".hz-bubble__x").addEventListener("click", function (e) {
    e.stopPropagation(); hideBubble();
    try { sessionStorage.setItem("hz-bubble", "1"); } catch (err) {}
  });
  bubble.addEventListener("click", function () { open(); });
  var seen = false;
  try { seen = sessionStorage.getItem("hz-bubble") === "1"; } catch (err) {}
  if (!seen) {
    setTimeout(function () { if (panel.hidden) bubble.classList.add("show"); }, 3000);
    setTimeout(hideBubble, 11000);
    try { sessionStorage.setItem("hz-bubble", "1"); } catch (err) {}
  }

  window.Hazel = { open: open, close: close, ask: ask };
})();
