export const portfolio = {
  name: "Abinash G",
  role: "Cybersecurity & Digital Forensics Student",
  location: "Coimbatore, Tamil Nadu, India",
  email: "abinashganapathy@gmail.com",
  github: "https://github.com/abinash-off",
  linkedin: "https://www.linkedin.com/in/abinash-g-9754bb425",
  resume: "/resume.pdf",
  education: ["BCA Graduate", "MSc Information Security and Digital Forensics — currently pursuing"],
  interests: ["Cybersecurity", "SOC & security operations", "Network security", "Digital forensics"],
  skillGroups: [
    { title: "Security areas", items: ["Vulnerability assessment", "SOC fundamentals", "SIEM", "Incident response", "Network security", "Digital forensics"] },
    { title: "Networking topics", items: ["TCP/IP", "OSI model", "DNS", "HTTP/HTTPS", "Routing", "Switching"] },
    { title: "Tools & technologies", items: ["Linux", "Kali Linux", "Wireshark", "Nmap", "Git/GitHub", "Python", "Flask", "Docker", "Splunk"] },
  ],
  projects: [
    { name: "Vulnerability Scanner Mini Project", category: "Security project", description: "A mini project. Add a concise description of its purpose and what you built.", technologies: ["[ADD TECHNOLOGIES]"], github: "[ADD GITHUB LINK]", demo: "[ADD LIVE DEMO]", image: "/projects/vulnerability-scanner.svg" },
    { name: "Secure Login System", category: "Application security", description: "A project entry for your secure login system. Add confirmed details about its design and behavior.", technologies: ["[ADD TECHNOLOGIES]"], github: "[ADD GITHUB LINK]", demo: "[ADD LIVE DEMO]", image: "/projects/secure-login.svg" },
    { name: "Mini SIEM / SOC Dashboard", category: "Security operations", description: "A mini SIEM / SOC dashboard project. Add the data sources, features, and workflow you implemented.", technologies: ["[ADD TECHNOLOGIES]"], github: "[ADD GITHUB LINK]", demo: "[ADD LIVE DEMO]", image: "/projects/siem-dashboard.svg" },
    { name: "SupplyGuard", category: "Project", description: "Add a short, factual description of SupplyGuard and the problem it addresses.", technologies: ["[ADD TECHNOLOGIES]"], github: "[ADD GITHUB LINK]", demo: "[ADD LIVE DEMO]", image: "/projects/supplyguard.svg" },
    { name: "Liver Disease Prediction", category: "Project", description: "Add a short, factual description of the project and your contribution.", technologies: ["[ADD TECHNOLOGIES]"], github: "[ADD GITHUB LINK]", demo: "[ADD LIVE DEMO]", image: "/projects/liver-disease.svg" },
    { name: "Vulnerability Scanner Mini Project", category: "Security tool", description: "Scan a host with Nmap and review its open ports, detected services, versions, and warnings.", technologies: ["Python", "Flask", "Nmap", "python-nmap", "HTML/CSS"], github: "https://github.com/abinash-off/Vulnerability-Scanner-Mini-Project", demo: "", image: "/projects/vulnerability-scanner.svg" },
    { name: "DFIR Automation Framework", category: "Digital forensics", description: "Track cases and evidence, record SHA-256 hashes, and extract IP, domain, and hash indicators.", technologies: ["Python", "FastAPI", "SQLAlchemy", "JWT", "SQLite"], github: "https://github.com/abinash-off/DFIR-Automation-Framework", demo: "", image: "/projects/dfir-automation.svg" },
    { name: "Threat Intelligence Platform", category: "Threat intelligence", description: "Store and review IP, domain, URL, hash, and email indicators with source and confidence fields.", technologies: ["Python", "Flask", "SQLite", "JSON API"], github: "https://github.com/abinash-off/Threat-Intelligence-Platform", demo: "", image: "/projects/threat-intelligence.svg" },
    { name: "ML Anomaly Detector", category: "Machine learning", description: "Submit numeric observations to an Isolation Forest endpoint and review anomaly flags with scores.", technologies: ["Python", "Flask", "scikit-learn", "Isolation Forest", "NumPy"], github: "https://github.com/abinash-off/ML-Anomaly-Detector", demo: "", image: "/projects/ml-anomaly-detector.svg" },
  ],
  completedCertifications: [] as { name: string; platform: string; date: string; link: string }[],
  learning: ["[ADD CERTIFICATION OR COURSE YOU ARE CURRENTLY STUDYING]"],
};

export const isPlaceholder = (value: string) => value.startsWith("[");
