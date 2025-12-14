export const programs = [
    {
        id: "web-dev",
        category: "Software Engineering",
        title: "Full Stack Web Development",
        duration: "16 Weeks",
        schedule: "Mon-Fri | 9:00 AM - 1:00 PM",
        description: "A rigorous bootcamp-style program taking you from HTML basics to deploying complex React/Node.js applications.",
        certification: "THIKA Professional Certificate",
        price: "Ksh 45,000",
        modules: [
            "Advanced JavaScript (ES6+)",
            "React.js & State Management",
            "Node.js & Express Architecture",
            "Database Design (MongoDB/SQL)"
        ],
        tools: [
            { name: "React", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" },
            { name: "TypeScript", logo: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg" },
            { name: "Node.js", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg" },
            { name: "VS Code", logo: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg" }
        ]
    },
    {
        id: "cyber-sec",
        category: "Security & Infrastructure",
        title: "Cyberdefense & Network Security",
        duration: "12 Weeks",
        schedule: "Evenings | 5:30 PM - 8:30 PM",
        description: "Prepare for the frontlines of digital defense. Aligned with CompTIA Security+ curriculum.",
        certification: "CompTIA Security+ (Prep)",
        price: "Ksh 35,000",
        modules: [
            "Threats, Attacks & Vulnerabilities",
            "Architecture & Design",
            "Implementation of Secure Protocols",
            "Risk Management & Cryptography"
        ],
        tools: [
            { name: "Kali Linux", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2b/Kali-dragon-icon.svg" },
            { name: "Wireshark", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Wireshark_icon_2019.png" },
            { name: "Python", logo: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg" }
        ]
    },
    {
        id: "azure-cloud",
        category: "Cloud Computing",
        title: "Microsoft Azure Fundamentals",
        duration: "6 Weeks",
        schedule: "Saturdays | 9:00 AM - 4:00 PM",
        description: "Official preparation for Exam AZ-900. Understand cloud concepts and core Azure services.",
        certification: "Exam AZ-900",
        price: "Ksh 20,000",
        modules: [
            "Cloud Concepts & Benefits",
            "Azure Architecture & Services",
            "Management & Governance",
            "Identity, Governance & Compliance"
        ],
        tools: [
            { name: "Microsoft Azure", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Microsoft_Azure.svg" },
            { name: "Docker", logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Docker_%28container_engine%29_logo.svg" }
        ]
    },
    {
        id: "cisco-net",
        category: "Networking",
        title: "Cisco Certified Network Associate (CCNA)",
        duration: "14 Weeks",
        schedule: "Mon-Wed-Fri | 2:00 PM - 5:00 PM",
        description: "The gold standard in networking. Master IP connectivity, security fundamentals, and automation.",
        certification: "Exam 200-301 CCNA",
        price: "Ksh 40,000",
        modules: [
            "Network Fundamentals & Access",
            "IP Connectivity (Routing/Switching)",
            "IP Services (DHCP, DNS, SNMP)",
            "Automation & Programmability"
        ],
        tools: [
            { name: "Cisco", logo: "https://upload.wikimedia.org/wikipedia/commons/6/64/Cisco_logo.svg" },
            { name: "Unix", logo: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Tux.png" }, // Using Tux for generic *nix/sysadmin feel in networking
        ]
    },
    {
        id: "office-mastery",
        category: "Essential Skills",
        title: "Advanced Computer Packages",
        duration: "4 Weeks",
        schedule: "Flexible Options",
        description: "Go beyond the basics. Learn advanced Excel formulas, professional documentation, and data presentation.",
        certification: "THIKA Competency Cert",
        price: "Ksh 8,500",
        modules: [
            "Microsoft Word (Reports & formatting)",
            "Excel (VLOOKUP, Pivot Tables)",
            "PowerPoint (Professional Decks)",
            "Internet Security Basics"
        ],
        tools: [
            { name: "Microsoft Office", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
            { name: "Windows", logo: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Windows_logo_-_2012.svg" }
        ]
    }
];
