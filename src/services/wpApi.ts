import {
  SkillItem,
  ProjectItem,
  WordPressProfilePayload,
  EducationItem,
  VolunteerExperience,
  PublicationItem,
  CertificationItem
} from '../types/portfolio';

declare global {
  interface Window {
    wpApiSettings?: {
      root: string;
      nonce: string;
      versionString?: string;
    };
    maheswariWPData?: Partial<WordPressProfilePayload>;
  }
}

/**
 * Full Tech Stack & Projects Data with Direct GitHub Links
 */
export const defaultProfileData: WordPressProfilePayload = {
  name: "Maheswari Pinneti",
  title: "Frontend & WordPress Developer | Salesforce | AI/ML & Power BI",
  status: "Available for Frontend, Salesforce & Analytics Roles",
  location: "Bengaluru, Karnataka, India",
  bio: "Software Engineer specializing in React.js, TypeScript, Custom WordPress Themes, Salesforce LWC/Apex, Deep Learning (LSTM), and Power BI Executive Analytics.",
  stats: {
    repos: "14+",
    certifications: "22+",
    papers: "2",
    degree: "7.29 CGPA",
    rbacTiers: 5,
    specialty: "Full Stack & AI",
    responsive: "100%"
  },
  skills: [
    // Frontend
    { id: "s1", name: "React.js", category: "frontend", icon: "⚛️", level: "Expert" },
    { id: "s2", name: "TypeScript", category: "frontend", icon: "📘", level: "Advanced" },
    { id: "s3", name: "JavaScript (ES6+)", category: "frontend", icon: "💛", level: "Advanced" },
    { id: "s4", name: "Redux Toolkit", category: "frontend", icon: "🔄", level: "Advanced" },
    { id: "s5", name: "React Query", category: "frontend", icon: "⚡", level: "Advanced" },
    { id: "s6", name: "Material UI (MUI)", category: "frontend", icon: "🎨", level: "Advanced" },
    { id: "s7", name: "Vite", category: "frontend", icon: "⚡", level: "Advanced" },
    // WordPress
    { id: "s8", name: "Custom WP Themes", category: "wordpress", icon: "🌐", level: "Advanced" },
    { id: "s9", name: "Gutenberg React Blocks", category: "wordpress", icon: "🧩", level: "Advanced" },
    { id: "s10", name: "Headless WordPress", category: "wordpress", icon: "🔌", level: "Advanced" },
    { id: "s11", name: "ACF / ACF Pro", category: "wordpress", icon: "🛠️", level: "Advanced" },
    // Salesforce
    { id: "s12", name: "Lightning Web Components", category: "salesforce", icon: "⚡", level: "Advanced" },
    { id: "s13", name: "Apex & Triggers", category: "salesforce", icon: "☁️", level: "Advanced" },
    { id: "s14", name: "SOQL & SOSL", category: "salesforce", icon: "🔍", level: "Advanced" },
    { id: "s15", name: "Flows & Automation", category: "salesforce", icon: "⚙️", level: "Advanced" },
    // AI/ML
    { id: "s16", name: "Python", category: "aiml", icon: "🐍", level: "Advanced" },
    { id: "s17", name: "LSTM & Deep Learning", category: "aiml", icon: "🧠", level: "Advanced" },
    { id: "s18", name: "Computer Vision / OpenCV", category: "aiml", icon: "👁️", level: "Intermediate" },
    { id: "s19", name: "Google Cloud GenAI", category: "aiml", icon: "✨", level: "Intermediate" },
    // Power BI
    { id: "s20", name: "Power BI Desktop", category: "powerbi", icon: "📊", level: "Advanced" },
    { id: "s21", name: "DAX Measures & Modeling", category: "powerbi", icon: "📈", level: "Advanced" },
    { id: "s22", name: "Power Query ETL", category: "powerbi", icon: "🧹", level: "Advanced" },
    // Backend
    { id: "s23", name: "Node.js & Express", category: "backend", icon: "🟢", level: "Intermediate" },
    { id: "s24", name: "RESTful APIs", category: "backend", icon: "📡", level: "Advanced" },
    { id: "s25", name: "SQL & SQLite", category: "backend", icon: "🗄️", level: "Advanced" },
    { id: "s26", name: "Git & GitHub", category: "backend", icon: "🐙", level: "Advanced" }
  ],
  projects: [
    {
      id: "p1",
      title: "HR Analytics Dashboard",
      category: "powerbi",
      description: "Interactive Power BI dashboard analyzing employee attrition, workforce demographics, job satisfaction, and HR KPIs for data-driven decisions.",
      tags: ["Power BI", "DAX", "Power Query", "HR Analytics"],
      icon: "📊",
      githubUrl: "https://github.com/maheswari-pinneti/HR-Dashboard-Analytics"
    },
    {
      id: "p2",
      title: "DeepFake Face Detection using LSTM",
      category: "aiml",
      description: "Led a 3-member team to build an LSTM neural network model to detect synthetic facial manipulation and deepfake video sequences.",
      tags: ["Python", "LSTM", "Deep Learning", "Computer Vision"],
      icon: "🛡️",
      githubUrl: "https://github.com/maheswari-pinneti/DeepFake-Face-Detection-using-LSTM"
    },
    {
      id: "p3",
      title: "CRM Web Application & Architecture",
      category: "salesforce",
      description: "Full-featured CRM application featuring lead tracking, client pipelines, communication timelines, and role-based workflows.",
      tags: ["Salesforce", "JavaScript", "CRM", "REST APIs"],
      icon: "💼",
      githubUrl: "https://github.com/maheswari-pinneti/CRM-WEB-APPLICATION"
    },
    {
      id: "p4",
      title: "AI Career Coach Chatbot",
      category: "aiml",
      description: "Intelligent conversational chatbot offering personalized career roadmaps, resume evaluations, and interview guidance.",
      tags: ["Python", "Generative AI", "NLP", "Streamlit"],
      icon: "🤖",
      githubUrl: "https://github.com/maheswari-pinneti/-AI-Career-Coach-Chatbot"
    },
    {
      id: "p5",
      title: "Chest X-Ray Medical Classifier",
      category: "aiml",
      description: "Deep learning convolutional network classifier to assist clinical screening from radiograph medical imaging.",
      tags: ["Deep Learning", "CNN", "Computer Vision", "Python"],
      icon: "🩺",
      githubUrl: "https://github.com/maheswari-pinneti/Chest-X-ray-Classifier"
    },
    {
      id: "p6",
      title: "Workforce Analytics Dashboard",
      category: "powerbi",
      description: "Comprehensive operational dashboard monitoring workforce allocation, productivity tiers, and department efficiency.",
      tags: ["Power BI", "Analytics", "Data Visualization", "SQL"],
      icon: "📈",
      githubUrl: "https://github.com/maheswari-pinneti/WorkForce-Analytics-Dashboard-"
    },
    {
      id: "p7",
      title: "Dynamic RBAC System",
      category: "frontend",
      description: "Dynamic Role-Based Access Control engine handling granular permissions across Admin, HR, Manager, Team Lead, and Employee tiers.",
      tags: ["React.js", "TypeScript", "Node.js", "RBAC"],
      icon: "🔐",
      githubUrl: "https://github.com/maheswari-pinneti/dynamic-rbac-system"
    },
    {
      id: "p8",
      title: "Doctor Appointment System",
      category: "frontend",
      description: "Modern patient booking and clinical scheduling portal with doctor availability filters and calendar interfaces.",
      tags: ["React.js", "JavaScript", "REST APIs", "UI/UX"],
      icon: "🏥",
      githubUrl: "https://github.com/maheswari-pinneti/Doctor-Appointment-System"
    },
    {
      id: "p9",
      title: "Mahi APIverse",
      category: "backend",
      description: "Centralized API ecosystem integrating heterogeneous REST endpoints with caching, validation, and error resilience.",
      tags: ["REST APIs", "Node.js", "Express", "Microservices"],
      icon: "🌐",
      githubUrl: "https://github.com/maheswari-pinneti/Mahi-APIverse"
    },
    {
      id: "p10",
      title: "HashX 256-Bit Hashing Algorithm",
      category: "aiml",
      description: "High-performance 256-bit hashing algorithm engineered for data integrity, checksums, and avalanche effect resistance.",
      tags: ["Algorithms", "Data Integrity", "Hashing", "Python"],
      icon: "⚡",
      githubUrl: "https://github.com/maheswari-pinneti/HashX"
    },
    {
      id: "p11",
      title: "WFA SQLite Frontend Project",
      category: "frontend",
      description: "Desktop and web dashboard connecting local SQLite database queries with a responsive analytical interface for workforce management.",
      tags: ["React.js", "SQLite", "better-sqlite3", "REST API", "Analytics"],
      icon: "🗄️",
      githubUrl: "https://github.com/maheswari-pinneti/WFA-SQLITE-Frontend-project"
    },
    {
      id: "p12",
      title: "Applied AI Lab - Computer Vision (WorldQuant)",
      category: "aiml",
      description: "Practical implementations of modern visual computing architectures, feature extraction pipelines, and transfer learning models from WorldQuant University.",
      tags: ["Computer Vision", "PyTorch", "Transfer Learning", "WorldQuant"],
      icon: "👁️",
      githubUrl: "https://github.com/maheswari-pinneti/Applied-AI-Lab-Deep-Learning-for-Computer-Vision-WorldQuant-University"
    },
    {
      id: "p13",
      title: "Frontend Developer Production Notes & Patterns",
      category: "frontend",
      description: "Curated repository of production frontend design patterns, state management strategies, CSS architectures, and performance optimization guides.",
      tags: ["React", "TypeScript", "CSS Architecture", "Performance", "a11y"],
      icon: "📝",
      githubUrl: "https://github.com/maheswari-pinneti/Frontend-Developer-Notes"
    },
    {
      id: "p14",
      title: "Maheswari Pinneti 3D Portfolio & WordPress System",
      category: "wordpress",
      description: "Interactive 3D developer portfolio with perspective tilt, collapsible sidebar dock, React 18 + TS architecture, and custom WordPress plugin & REST API.",
      tags: ["React 18", "TypeScript", "WordPress Plugin", "REST API", "3D CSS"],
      icon: "🌟",
      githubUrl: "https://github.com/maheswari-pinneti/Maheswari-Pinneti-Portfolio"
    }
  ],
  education: [
    {
      degree: "Bachelor of Technology (B.Tech) — Computer Science Engineering",
      institution: "Acharya Nagarjuna University (ANU), Guntur • Bapatla Women's Engineering College",
      period: "Aug 2020 – Apr 2024",
      grade: "7.29 CGPA",
      details: "Comprehensive coursework in Computer Science, full-stack development, and algorithms. Active NSS Camp participant.",
      skills: ["Computer Science", "Algorithms", "DBMS", "OOPs"],
      linkedinUrl: "https://www.linkedin.com/in/maheswari-pinneti/details/education/edit/forms/846037072/"
    },
    {
      degree: "Pre-University Course (Intermediate) — MPC (Mathematics, Physics, Chemistry)",
      institution: "Vignan Girls Junior College • Board of Intermediate Education",
      period: "Jun 2018 – Mar 2020",
      grade: "7.34 CGPA",
      details: "2-year Pre-University Course (Intermediate) in the MPC stream with comprehensive foundation in Higher Mathematics, Classical & Modern Physics, and Organic/Inorganic Chemistry.",
      skills: ["Pre-University", "MPC Stream", "Mathematics", "Physics", "Chemistry", "Analytical Reasoning"],
      linkedinUrl: "https://www.linkedin.com/in/maheswari-pinneti/details/education/edit/forms/1024090649/"
    },
    {
      degree: "Secondary School Certificate (Class X - SSC)",
      institution: "SRINIVASA HIGH SCHOOL",
      period: "Jun 2017 – Apr 2018",
      grade: "8.5 CGPA",
      details: "High school distinction in Mathematics, Science, and Languages.",
      skills: ["Science", "Mathematics"],
      linkedinUrl: "https://www.linkedin.com/in/maheswari-pinneti/details/education/edit/forms/1024087892/"
    }
  ],
  volunteering: [
    {
      role: "National Service Scheme (NSS) Volunteer",
      organization: "Bapatla Women's Engineering College",
      period: "Jan 2022 – Dec 2023 · 2 yrs",
      domain: "Social Services & Rural Outreach",
      responsibilities: [
        "Participated in community service initiatives to promote education, health, and environmental awareness in rural areas.",
        "Organized and conducted awareness drives on social issues such as sanitation, clean water, and women’s empowerment.",
        "Led tree-plantation drives and cleanliness campaigns to champion environmental sustainability.",
        "Assisted in organizing health check-up camps, working with local healthcare professionals to provide basic medical services.",
        "Conducted educational sessions for underprivileged children, focusing on literacy and personal hygiene.",
        "Collaborated with fellow volunteers and community members to execute large-scale events like cultural programs and rallies."
      ],
      skills: ["Community Outreach", "Leadership", "Teamwork", "Public Health", "Environmental Sustainability", "Communication"],
      linkedinUrl: "https://www.linkedin.com/in/maheswari-pinneti/details/volunteer-experiences/edit/forms/473265049/"
    }
  ],
  publications: [
    {
      title: "DEEP FAKE FACE DETECTION USING LSTM",
      journal: "International Advanced Research Journal in Science, Engineering and Technology (IARJSET)",
      date: "Mar 3, 2024",
      metric: "99.9% Accuracy",
      url: "https://iarjset.com/papers/deep-fake-face-detection-using-lstm/",
      description: "Developed an AI model using LSTM networks to detect deep fake videos, capturing temporal patterns in video sequences to achieve 99.9% accuracy.",
      tags: ["LSTM", "Deep Learning", "Computer Vision", "Forensics"]
    },
    {
      title: "Computer - Driven Rock Paper Scissors",
      journal: "International Advanced Research Journal in Science, Engineering and Technology (IARJSET)",
      date: "Jun 15, 2024",
      metric: "Game Architecture",
      url: "https://iarjset.com/papers/computer-driven-rock-paper-scissors/",
      description: "Designed a Rock Paper Scissors game allowing players to compete against a computer opponent with randomized decision logic in JavaScript and responsive HTML/CSS UI.",
      tags: ["JavaScript", "Game Architecture", "Algorithms", "Responsive UI"]
    }
  ],
  certifications: [
    {
      title: "Copado AI",
      issuer: "Copado",
      date: "Apr 2026",
      id: "066451",
      skills: ["AI-Powered User Stories", "Agile Methodologies"],
      url: "https://www.linkedin.com/in/maheswari-pinneti/overlay/Certifications/1146054828/treasury/"
    },
    {
      title: "Salesforce Certified Agentforce Specialist",
      issuer: "Salesforce",
      date: "Dec 2025",
      id: "7297364",
      skills: ["AI Agents", "Deployment LifeCycle", "Agentforce"],
      url: "https://drive.google.com/file/d/1GfebUrjMTo-irfhW_plDjlZIedjBAMSf/view?usp=drivesdk"
    },
    {
      title: "Apex Programming Course: OOPs, Triggers & Sync/Async Mastery",
      issuer: "Udemy",
      date: "Dec 2025",
      id: "UC-28fe7a8a-7a7b-4ed2-be27-e16d11431faf",
      skills: ["Apex Triggers", "Salesforce Apex Programming", "OOPs"],
      url: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-28fe7a8a-7a7b-4ed2-be27-e16d11431faf.pdf"
    },
    {
      title: "1Z0-1122-25 - Oracle Cloud Infrastructure 2025 AI Foundations Associate",
      issuer: "Oracle",
      date: "Aug 2025",
      id: "321778171OCI25AICFA",
      skills: ["Gen AI", "Oracle Cloud Infrastructure (OCI) AI Services"],
      url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=B469DADF8C2E0BCBE2CA2269F7C15E49DD67F6E4CF750B9E6D3E105A0A5FEE33"
    },
    {
      title: "Agentic AI: A Framework for Planning and Execution",
      issuer: "LinkedIn Learning",
      date: "Jul 2025",
      skills: ["Artificial Intelligence (AI)", "Agentic Workflows"],
      url: "https://www.linkedin.com/learning/certificates/e4baba9410027015187c1464fd11c5f25590eac1147aa63991dd9e2fd0253a7d/"
    },
    {
      title: "How to Build Apps with Windsurf's AI Coding Agents",
      issuer: "DeepLearning.AI",
      date: "Mar 2025",
      id: "076982df-025c-4895-8688-6f9c63453572",
      skills: ["AI Coding Agents", "Windsurf IDE", "Agentic Pipelines"],
      url: "https://learn.deeplearning.ai/accomplishments/076982df-025c-4895-8688-6f9c63453572?usp=sharing"
    },
    {
      title: "Generative AI Fundamentals",
      issuer: "Databricks",
      date: "Mar 2025",
      id: "136128795",
      skills: ["Generative AI", "LLMs", "Databricks"],
      url: "https://credentials.databricks.com/d5a9d8bb-6927-4a0b-93ae-c0fc4979e3fa"
    },
    {
      title: "Getting Started with GitHub Copilot",
      issuer: "LinkedIn Learning",
      date: "Feb 2025",
      skills: ["GitHub Copilot", "AI Pair Programming"],
      url: "https://www.linkedin.com/learning/certificates/4405a460b540131ee68cfbbd1db671a5cb1c20165c7ae0ca631169622d164d11/"
    },
    {
      title: "Generative AI: The Evolution of Thoughtful Online Search",
      issuer: "LinkedIn Learning",
      date: "Feb 2025",
      skills: ["Generative AI", "Search Engines", "AI Search"],
      url: "https://www.linkedin.com/learning/certificates/bb02eb4b78df4923e512ce2e99f07f4337b58798bb2c23ae2c40c1e8ba83391b/"
    },
    {
      title: "Prompt Engineering: How to Talk to the AIs",
      issuer: "LinkedIn Learning",
      date: "Feb 2025",
      skills: ["Prompt Engineering", "Conversational AI"],
      url: "https://www.linkedin.com/learning/certificates/1fa5e96aae2ec8df79bcba0236a28ff7ca8e0ae7fc28a7e584ceca6bf80ba5a9/"
    },
    {
      title: "Python Data Structures & Algorithms + LEETCODE Exercises",
      issuer: "Udemy",
      date: "Feb 2025",
      id: "UC-827fc298-508b-4b13-a41d-e0ec4e287ff9",
      skills: ["Algorithms", "Data Structures", "LeetCode", "Python"],
      url: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-827fc298-508b-4b13-a41d-e0ec4e287ff9.pdf"
    },
    {
      title: "React.js Essential Training",
      issuer: "LinkedIn Learning",
      date: "Feb 2025",
      skills: ["React.js", "Frontend Engineering"],
      url: "https://www.linkedin.com/learning/certificates/9cfd229eaee3cf374a5ea7baeb3ae1494916a04874c7604d5e89a3ca4ba02568/"
    },
    {
      title: "Learning GitHub",
      issuer: "LinkedIn Learning",
      date: "Feb 2025",
      skills: ["GitHub", "Git Version Control"],
      url: "https://www.linkedin.com/learning/certificates/db49906d4e5f7623910543666f7f6ecad5d1d6a36f56e9c609ecf808fe8c04ec/"
    },
    {
      title: "React: Creating and Hosting a Full-Stack Site",
      issuer: "LinkedIn Learning",
      date: "Jan 2025",
      skills: ["Full-Stack React", "Cloud Deployment"],
      url: "https://www.linkedin.com/learning/certificates/d3c2678dcfe18bc4db2d685c490a61838cf48c3b77be3cb32b8e3fc6c34f8263/"
    },
    {
      title: "Technical Support Fundamentals",
      issuer: "Coursera",
      date: "Aug 2024",
      id: "G2P9Z62J5UUX",
      skills: ["Troubleshooting", "System Architecture"],
      url: "https://coursera.org/verify/G2P9Z62J5UUX"
    },
    {
      title: "Foundations of Project Management",
      issuer: "Coursera",
      date: "Aug 2024",
      id: "YW8B9TYV3K5V",
      skills: ["Project Management", "Agile Methodologies"],
      url: "https://coursera.org/verify/YW8B9TYV3K5V"
    },
    {
      title: "Applied AI Lab - Deep Learning for Computer Vision",
      issuer: "WorldQuant University",
      date: "Apr 2024",
      id: "94443194",
      skills: ["Computer Vision", "Deep Learning", "PyTorch"],
      url: "https://www.credly.com/badges/4eebc953-b1d9-436f-b2d9-e93cb5e8dfdc/public_url"
    },
    {
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      date: "Mar 2024",
      skills: ["Responsive Design", "CSS Flexbox/Grid", "Semantic HTML"],
      url: "https://freecodecamp.org/certification/fcccd24e93c-cf7a-4299-8d7b-40294e339b6b/responsive-web-design"
    },
    {
      title: "Web Development Masterclass - Online Certification Course",
      issuer: "Udemy",
      date: "Mar 2024",
      id: "UC-fe31b5c2-f1e1-4549-9df5-daae433946ea",
      skills: ["Full Stack Web", "HTML5", "CSS3", "JavaScript"],
      url: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-fe31b5c2-f1e1-4549-9df5-daae433946ea.pdf"
    },
    {
      title: "SQL (Basic)",
      issuer: "HackerRank",
      date: "Mar 2024",
      id: "A1867AEBE7EE",
      skills: ["SQL", "Relational Database Queries"],
      url: "https://www.hackerrank.com/certificates/a1867aebe7ee"
    },
    {
      title: "Deep Learning with Python: Zero to Neural Network Mastery",
      issuer: "Udemy",
      date: "Feb 2024",
      id: "UC-4b360f04-8b63-4702-861f-93d3957864f1",
      skills: ["Neural Networks", "Deep Learning", "Python"],
      url: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-4b360f04-8b63-4702-861f-93d3957864f1.pdf"
    },
    {
      title: "Deep Learning for Beginners with Python",
      issuer: "Udemy",
      date: "Dec 2023",
      id: "UC-bb6aa956-6138-4e89-8d19-4bbd8e063857",
      skills: ["Deep Learning Basics", "Python"],
      url: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-bb6aa956-6138-4e89-8d19-4bbd8e063857.pdf"
    }
  ]
};

export async function fetchProfileData(): Promise<WordPressProfilePayload> {
  if (window.maheswariWPData && window.maheswariWPData.name) {
    return { ...defaultProfileData, ...window.maheswariWPData };
  }

  if (window.wpApiSettings?.root) {
    try {
      const endpoint = `${window.wpApiSettings.root}maheswari/v1/profile`;
      const response = await fetch(endpoint, {
        headers: { 'X-WP-Nonce': window.wpApiSettings.nonce || '' }
      });
      if (response.ok) {
        return (await response.json()) as WordPressProfilePayload;
      }
    } catch (err) {
      console.warn("Using fallback profile data:", err);
    }
  }

  return defaultProfileData;
}
