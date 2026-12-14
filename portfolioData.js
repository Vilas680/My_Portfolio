import vilasProfile from "@/assets/vilas-profile.png";
import vilasAbout from "@/assets/vilas-about.png";

export const profile = {
  name: "Vilas Bamanavat",
  displayName: "VILAS BAMANAVAT",
  initials: "VB",
  title: "Cybersecurity Enthusiast",
  specialization: ["VAPT", "Penetration Testing", "Web Application Security"],
  headline: "SECURING THE DIGITAL WORLD, ONE VULNERABILITY AT A TIME.",
  photo: "/src/assets/vilas-profile.png",
  aboutPhoto: "/src/assets/vilas-about.png",
  email: "vilasbamanavat05@gmail.com",
  photo: vilasProfile,
  aboutPhoto: vilasAbout,
  github: "https://github.com/Vilas680",
  linkedin: "https://www.linkedin.com/in/vilas-bamanavat",
  location: "Pune, Maharashtra, India",
};

export const typingRoles = [
  "Cybersecurity Enthusiast",
  "VAPT Analyst",
  "Penetration Tester",
  "Web Application Security",
];

export const aboutText =
  "Computer Science graduate passionate about Cybersecurity, Vulnerability Assessment and Penetration Testing. Interested in identifying security vulnerabilities and securing web applications through practical security testing.";

export const aboutHighlights = [
  { label: "CERT-In Hall of Fame", detail: "Recognised by the Government of India" },
  { label: "VAPT Trainee", detail: "Connecting Whizztech, 2026" },
  { label: "CCNA", detail: "Networking, currently learning" },
];

export const skillGroups = [
  {
    title: "Offensive Tooling",
    note: "The tools I use to probe, intercept and prove a weakness.",
    items: [
      { name: "Burp Suite", note: "Web app interception & testing", icon: "bug" },
      { name: "Nmap", note: "Port scanning & enumeration", icon: "radar" },
      { name: "Wireshark", note: "Packet capture & analysis", icon: "activity" },
      { name: "Linux", note: "Security testing environment", icon: "terminal" },
      { name: "Nuclei", note: "Vulnerability scanning", icon: "alertTriangle" },
      { name: "Metasploit Framework", note: "Exploitation framework", icon: "zap" },
      { name: "DVWA", note: "Damn Vulnerable Web Application", icon: "shield" },
    ],
  },
  {
    title: "Security & Networking",
    note: "The concepts the tooling is built on.",
    items: [
      { name: "Ethical Hacking", note: "Securing digital assets", icon: "shield" },
      { name: "OWASP Top 10", note: "Web application risk categories", icon: "shieldCheck" },
      { name: "Web Application VAPT", note: "Assessment & testing workflow", icon: "shield" },
      { name: "Network Security", note: "Perimeter, filtering & defence", icon: "lock" },
      { name: "Python", note: "Tooling & automation scripts", icon: "code" },
      { name: "Cryptography", note: "Tooling & automation scripts", icon: "code" },
      { name: "SQL", note: "Querying & injection fundamentals", icon: "database" },
    ],
  },
];

export const projects = [
  {
    title: "AI Powered Web Vulnerability Scanner & Phishing URL Detection",
    tagline: "",
    description:
      "A security tool that pairs automated web vulnerability scanning with AI-assisted URL analysis, flagging phishing patterns and suspicious application behaviour before they reach a user.",
    tags: ["Python", "Machine Learning", "Phishing Detection", "OWASP Top 10"],
    accent: "primary",
    image:
      "https://filesystem.site/cdn/20250421/2QGbmrJvytF8N2ww3KcZXpRbCOegDz.png",
    github:
    "https://github.com/Vilas680/Cyber-Security-Projects/tree/main/AI-Powered%20Voice%20Assistant%20With%20Web%20Vulnerabilities%20Scanner%20And%20Phishing%20URL-Detection"
  },
  {
    title: "Web Application Penetration Testing Framework",
    tagline: "Methodology, end to end",
    description:
      "A structured framework for running a web application penetration test from reconnaissance and enumeration through exploitation and reporting, mapped against the OWASP Top 10.",
    tags: ["Burp Suite", "Nmap", "Reconnaissance", "Reporting"],
    accent: "accent",
    image:
      "https://res.cloudinary.com/jerrick/image/upload/v1747201618/68242e52b45b2a001d56ee43.jpg",
    github:
    "https://github.com/Vilas680"
  },
  {
  title: "Cyber Law",
  description:
    "A project focused on understanding cyber laws, IT Act 2000, digital rights, cybercrime awareness and legal aspects of online security.",
  tags: ["Cyber Law", "IT Act 2000", "Cybercrime", "Digital Rights"],
  accent: "primary",
  image: "https://planetlex.in/img/blogcyber.webp",
  github: "https://github.com/Vilas680/Cyber-Security-Projects/tree/main/Cyber%20Law%20Project",
},
{
  title: "Cyber Awareness Chatbot",
  description:
    "An interactive chatbot designed to educate users about cybersecurity, phishing attacks, password safety, online fraud and safe internet practices.",
  tags: ["Python", "Chatbot", "Cybersecurity", "Phishing Awareness"],
  accent: "accent",
  image: "https://cdn.prod.website-files.com/5beadfea1f5053857f010486/677f9fbb2acda3033276019f_tsa-blog-cyber-sec-awareness-2025-01.webp",
  github: "https://github.com/Vilas680/Cyber-Security-Projects/blob/main/Cyber%20Awareness%20Chatbot",
},
{
  title: "URL Phishing Detection",
  description:
    "A cybersecurity project focused on identifying and detecting suspicious and phishing URLs to help users avoid malicious websites, online scams and fraudulent links.",
  tags: [
    "Python",
    "Phishing Detection",
    "URL Analysis",
    "Cybersecurity"
  ],
  accent: "primary",
  image:
    "https://www.dexpose.io/wp-content/uploads/2026/08/AI-Phishing-Detection.webp",
  github:
    "https://github.com/Vilas680/Cyber-Security-Projects/blob/main/URL%20Phishing%20Detection",
},
{
    title: "Python Projects",
    description:
      "A collection of Python-based projects showcasing programming skills, automation, application development. These projects demonstrate practical implementation of Python concepts through real-world applications.",
    tags: ["Python","Automation", "Chatbot Development",
    "AI",
    "Software Development",
    "Application Development",
    "Problem Solving"
  ],
    accent: "accent",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb68vuM6vZCW2waYipTArKWwaMJXQ5v-yjKRUULkrIcEse8F8BFQYYUC6x&s=10",
    github:
    "https://github.com/Vilas680/PYTHON-PROJECT"
  },
];

export const internship = {
  role: "Cyber Security Intern",
  company: "Connecting Whizztech",
  duration: "February 2026 – June 2026",
  summary:
    "Hands-on training across vulnerability assessment and penetration testing, working on web application security and the practical security testing process from reconnaissance to reporting.",
  points: [
    "Performed vulnerability assessment and penetration testing (VAPT) exercises on web applications.",
    "Used industry security tooling for reconnaissance, scanning, exploitation and evidence collection.",
    "Assessed web application security posture and documented findings with clear remediation guidance.",
    "Built practical experience in network security fundamentals alongside application testing.",
  ],
  focus: [
    "VAPT",
    "Penetration Testing",
    "Vulnerability Assessment",
    "Web Application Security",
    "Practical Security Testing",
  ],
};

export const achievement = {
  title: "CERT-In Hall of Frame",
  organisation: "CERT-In — Government of India",
  date: "January 2026",
  description:
    "Responsibly disclosed a critical Session Management vulnerability, recognised with a place in the CERT-In Hall of Fame.",
  tag: "Responsible disclosure",
  facts: [
    { label: "Vulnerability class", value: "Session Management" },
    { label: "Reported", value: "January 2026" },
    { label: "Recognised by", value: "CERT-In, Government of India" },
  ],
};

export const certifications = [
  {
    title: "Cybersecurity Training — VAPT",
    org: "Connecting Whizztech",
    detail: "Vulnerability assessment, penetration testing and web application security.",
    state: "Completed · 2026",
  },
  {
    title: "CCNA",
    org: "Cisco Certified Network Associate",
    detail: "Routing, switching and network fundamentals.",
    state: "In progress",
  },
  {
    title: "Network Security Fundamentals",
    org: "Self-directed practice",
    detail: "TCP/IP, firewalls and defending the perimeter.",
    state: "Ongoing",
  },
];


export const education = [
  {
    degree: "Bachelor of Computer Science",
    detail:
      "Activities and societies: Actively participated in programming, database management, web development, networking, and practical projects, developing problem-solving skills and applying technical concepts to real-world applications.",
    state: "2023 – 2026",
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "learning-platforms", label: "Learning" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];