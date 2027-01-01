export interface ProjectLink {
  type: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  detailHref: string;
  number: string;
  category: string;
  title: string;
  href: string;
  dates: string;
  projectType: "Website" | "Android App" | "VS Code Extension" | "WordPress Plugin";
  active: boolean;
  featured: boolean;
  spotlight?: boolean;
  description: string;
  technologies: string[];
  links: ProjectLink[];
  image: string;
}

export interface WorkItem {
  company: string;
  href: string;
  location: string;
  title: string;
  logoUrl?: string;
  monogram?: string;
  start: string;
  end: string;
  description: string;
  linkLabel?: string;
}

export interface EducationItem {
  school: string;
  href: string;
  degree: string;
  logoUrl: string;
  start: string;
  end: string;
  description: string;
}

export interface EventItem {
  title: string;
  dates: string;
  location: string;
  description: string;
  image?: string;
  win?: string;
  links: { title: string; href: string }[];
}

export interface ProfileItem {
  id: string;
  platform: string;
  handle: string;
  about: string;
  icon: string;
  link: string;
  btnText: string;
  accent: string;
}

export const SITE_CONFIG = {
  name: "Shubhadip Bhowmik",
  initials: "SB",
  wordmark: "SHUBHADIP.",
  roleHeadline: "SOFTWARE DEVELOPER · PRODUCT BUILDER",
  location: "Chandigarh, India",
  locationShort: "Chandigarh, IN",
  timezone: "IN · IST",
  url: "https://shubhadipbhowmik.in",
  fallbackUrl: "https://shubhadipbhowmik.vercel.app",
  title: "Shubhadip Bhowmik - Software Developer",
  description:
    "Shubhadip Bhowmik - software developer turning ideas into thoughtful web apps, digital tools, and full-stack products.",
  heroTitle: "Building Digital Experiences That Make a Difference.",
  avatarUrl: "/me.png",
  ogImage: "/shubhadip-og.png",
  resumeUrl:
    "https://drive.google.com/file/d/1LTd2ZjWjh8j39mhi_ObAtkxkRELdOxmD/preview",
  localResumeUrl: "/resume/SHUBHADIP_BHOWMIK_SDE_Resume.pdf",
  calBookingUrl: "/book-meeting/",
  topmateUrl: "https://topmate.io/shubhadip_bhowmik",
  email: "shubhadipbhowmikdev@gmail.com",
  phone: "+917550814404",
  whatsappUrl:
    "https://wa.me/917550814404?text=Hi%20Shubhadip!%20I%20visited%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20project%20or%20collaboration.",
  googleVerification: "zO0OXZHRp2b6W2AjxYtvGn97FFaUcVkyB_I0yn3ydGc",
  googleTagManagerId: "GTM-M5RCNDRM",
  googleAnalyticsId: "G-918F6W2R3S",
  googleAdSenseClient: "ca-pub-4244742985577045",
  social: {
    github: "https://github.com/subhadipbhowmik",
    linkedin: "https://www.linkedin.com/in/shubhadip-bhowmik/",
    x: "https://x.com/myselfshubhadip",
    youtube: "https://www.youtube.com/@shubhadipbhowmik",
    freecodecamp: "https://www.freecodecamp.org/news/author/shubhadip/",
    leetcode: "https://leetcode.com/u/shubhadip_bhowmik/",
    vsMarketplace:
      "https://marketplace.visualstudio.com/publishers/ShubhadipBhowmik",
    wordpress: "https://profiles.wordpress.org/shubhadipbhowmikdev/",
    devto: "https://dev.to/shubhadipbhowmik",
  },
} as const;

export const PRIMARY_NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/projects/" },
  { label: "Experience", href: "/#experience" },
  { label: "Blog", href: "/blog/" },
] as const;

export const EXPLORE_ROUTES = [
  {
    label: "Projects",
    href: "/projects/",
    description: "Web apps, Android apps & VS Code extensions",
  },
  {
    label: "Blog",
    href: "/blog/",
    description: "Engineering guides, essays & reflections",
  },
  {
    label: "My Journey",
    href: "/my-journey/",
    description: "Story, philosophy & milestones",
  },
  {
    label: "Tutorials",
    href: "/tutorials/",
    description: "Video courses & mock interviews",
  },
  {
    label: "Notes",
    href: "/notes/",
    description: "Interview prep notes & cheatsheets",
  },
  {
    label: "Certifications",
    href: "/certifications/",
    description: "Verified courses & credentials",
  },
  {
    label: "Memories",
    href: "/memories/",
    description: "Campus, meetups & travel moments",
  },
  {
    label: "Runner",
    href: "/runner/",
    description: "10K marathon stats, race bib & photos",
  },
  {
    label: "Profiles",
    href: "/profiles/",
    description: "Social links & book a 1:1 call",
  },
] as const;

export interface TechSkillItem {
  name: string;
  icon: string;
  invertInDark?: boolean;
}

export interface ToolkitGroup {
  title: string;
  icon: string;
  items: TechSkillItem[];
}

export const TOOLKIT_GROUPS: ToolkitGroup[] = [
  {
    title: "Frontend",
    icon: "/tech-icons/cat-frontend.svg",
    items: [
      { name: "HTML5", icon: "/tech-icons/html5.svg" },
      { name: "CSS3", icon: "/tech-icons/css3.svg" },
      { name: "JavaScript", icon: "/tech-icons/javascript.svg" },
      { name: "React.js", icon: "/tech-icons/react.svg" },
      { name: "Next.js", icon: "/tech-icons/nextjs.svg", invertInDark: true },
      { name: "Tailwind CSS", icon: "/tech-icons/tailwindcss.svg" },
      { name: "Bootstrap", icon: "/tech-icons/bootstrap.svg" },
    ],
  },
  {
    title: "Backend & Databases",
    icon: "/tech-icons/cat-backend.svg",
    items: [
      { name: "Node.js", icon: "/tech-icons/nodejs.svg" },
      { name: "Express.js", icon: "/tech-icons/express.svg", invertInDark: true },
      { name: "PHP", icon: "/tech-icons/php.svg" },
      { name: "MongoDB", icon: "/tech-icons/mongodb.svg" },
      { name: "MySQL", icon: "/tech-icons/mysql.svg" },
    ],
  },
  {
    title: "Languages",
    icon: "/tech-icons/cat-languages.svg",
    items: [
      { name: "C", icon: "/tech-icons/c.svg" },
      { name: "C++", icon: "/tech-icons/cplusplus.svg" },
      { name: "TypeScript", icon: "/tech-icons/typescript.svg" },
      { name: "Kotlin", icon: "/tech-icons/kotlin.svg" },
    ],
  },
  {
    title: "Tools & Workflow",
    icon: "/tech-icons/cat-tools.svg",
    items: [
      { name: "Git", icon: "/tech-icons/git.svg" },
      { name: "GitHub", icon: "/tech-icons/github.svg", invertInDark: true },
      { name: "Figma", icon: "/tech-icons/figma.svg" },
      { name: "Postman", icon: "/tech-icons/postman.svg" },
    ],
  },
  {
    title: "Soft Skills",
    icon: "/tech-icons/cat-soft-skills.svg",
    items: [
      { name: "Problem Solving", icon: "/tech-icons/problem-solving.svg" },
      { name: "Clear Communication", icon: "/tech-icons/communication.svg" },
      { name: "Team Collaboration", icon: "/tech-icons/team-collaboration.svg" },
      { name: "Product Thinking", icon: "/tech-icons/product-thinking.svg" },
      { name: "Project Ownership", icon: "/tech-icons/leadership.svg" },
      { name: "Fast Adaptability", icon: "/tech-icons/adaptability.svg" },
    ],
  },
  {
    title: "Hobbies",
    icon: "/tech-icons/cat-hobbies.svg",
    items: [
      { name: "Reading", icon: "/tech-icons/reading.svg" },
      { name: "Writing", icon: "/tech-icons/writing.svg" },
      { name: "Running", icon: "/tech-icons/running.svg" },
      { name: "Travelling", icon: "/tech-icons/travelling.svg" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "omnitools",
    detailHref: "/projects/omnitools/",
    number: "01",
    category: "Featured · 01",
    title: "OmniTools",
    href: "https://omnitools.vercel.app/",
    dates: "Dec 2024 - Present",
    projectType: "Website",
    active: true,
    featured: true,
    spotlight: true,
    description:
      "An all-in-one toolkit for writing, SEO, profile fetching and other useful productivity tools, designed to make everyday digital tasks easier.",
    technologies: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
    links: [
      { type: "Live Website", href: "https://omnitools.vercel.app/" },
      { type: "GitHub", href: "https://github.com/subhadipbhowmik/omni-tools/" },
    ],
    image: "/projects/optiseo.png",
  },
  {
    id: "repeaterkit",
    detailHref: "/projects/repeaterkit/",
    number: "02",
    category: "02 · WordPress Plugin",
    title: "RepeaterKit",
    href: "https://wordpress.org/plugins/repeaterkit/",
    dates: "2026 - Present",
    projectType: "WordPress Plugin",
    active: true,
    featured: true,
    description:
      "Free, open-source repeater field plugin for ACF Free and Secure Custom Fields featuring single-meta storage, 19+ subfield types, 3 layouts, JSON/CSV export/import, and WCAG 2.2 AA accessibility.",
    technologies: ["PHP", "JavaScript", "WordPress", "ACF Free", "SCF", "WCAG 2.2"],
    links: [
      {
        type: "WordPress Plugin",
        href: "https://wordpress.org/plugins/repeaterkit/",
      },
      {
        type: "GitHub",
        href: "https://github.com/subhadipbhowmik/repeaterkit",
      },
    ],
    image: "/projects/repeaterkit-banner.png",
  },
  {
    id: "qurexo-stock-sync",
    detailHref: "/projects/qurexo-stock-sync/",
    number: "03",
    category: "03 · WordPress Plugin",
    title: "Qurexo Stock Sync",
    href: "https://wordpress.org/plugins/qurexo-stock-sync/",
    dates: "2026 - Present",
    projectType: "WordPress Plugin",
    active: true,
    featured: true,
    description:
      "Free, open-source WooCommerce stock sync plugin for supplier CSV/TSV feeds with shared-warehouse deduplication, HPOS-safe sales protection, checkout conflict guard, and a preview-first Review Queue.",
    technologies: ["PHP", "WooCommerce", "WordPress", "HPOS", "Action Scheduler", "CSV/TSV"],
    links: [
      {
        type: "WordPress Plugin",
        href: "https://wordpress.org/plugins/qurexo-stock-sync/",
      },
      {
        type: "GitHub",
        href: "https://github.com/subhadipbhowmik/qurexo-stock-sync",
      },
    ],
    image: "/projects/qurexo-stock-sync-banner.png",
  },
  {
    id: "examhunt",
    detailHref: "/projects/examhunt/",
    number: "04",
    category: "04 · Android Education",
    title: "Examhunt",
    href: "https://examhunt.netlify.app/",
    dates: "July 2023 - Present",
    projectType: "Android App",
    active: true,
    featured: true,
    description:
      "An educational platform designed to help students prepare for Madhyamik examinations through study materials, notes, suggestions and learning resources.",
    technologies: ["Kotlin", "XML", "Android Studio", "Firebase"],
    links: [
      { type: "Website", href: "https://examhunt.netlify.app/" },
      {
        type: "GitHub",
        href: "https://github.com/subhadipbhowmik/Examhunt-App/",
      },
    ],
    image: "/projects/examhunt.png",
  },
  {
    id: "biobranch",
    detailHref: "/projects/biobranch/",
    number: "05",
    category: "05 · Full-Stack Web App",
    title: "BioBranch",
    href: "https://biobranch.vercel.app/",
    dates: "Aug 2024 - Sep 2024",
    projectType: "Website",
    active: true,
    featured: true,
    description:
      "A customizable platform that allows users to organise and showcase their social media profiles and important links in one place.",
    technologies: [
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Express",
      "MongoDB",
    ],
    links: [
      { type: "Website", href: "https://biobranch.vercel.app/" },
      { type: "GitHub", href: "https://github.com/subhadipbhowmik/bio-branch" },
    ],
    image: "/projects/biotree.png",
  },
  {
    id: "cpp-easy-snippet",
    detailHref: "/projects/cpp-easy-snippet/",
    number: "06",
    category: "06 · Developer Tooling",
    title: "CPP Easy Snippet",
    href: "https://marketplace.visualstudio.com/items?itemName=ShubhadipBhowmik.cpp-easy-snippet",
    dates: "Jan 2025 - Present",
    projectType: "VS Code Extension",
    active: true,
    featured: true,
    description:
      "A VS Code extension designed to simplify C++ project setup with useful boilerplate and code snippets.",
    technologies: ["C++", "JavaScript", "Visual Studio Code"],
    links: [
      {
        type: "Marketplace",
        href: "https://marketplace.visualstudio.com/items?itemName=ShubhadipBhowmik.cpp-easy-snippet",
      },
      {
        type: "GitHub",
        href: "https://github.com/subhadipbhowmik/CPP-Easy-Snippet",
      },
    ],
    image: "/projects/cpp-easy-snippet.png",
  },
  {
    id: "cu-calculator",
    detailHref: "/projects/cu-calculator/",
    number: "07",
    category: "07 · Student Utility",
    title: "CU Calculator",
    href: "https://cucalculator.netlify.app/",
    dates: "June 2023 - Present",
    projectType: "Website",
    active: true,
    featured: false,
    description:
      "A website to calculate SGPA and CGPA for Chandigarh University students with accurate, easy-to-use tools for quick results.",
    technologies: ["HTML5", "CSS3", "JavaScript", "GitHub"],
    links: [
      { type: "Website", href: "https://cucalculator.netlify.app/" },
      {
        type: "GitHub",
        href: "https://github.com/subhadipbhowmik/chandigarh-university-calculator",
      },
    ],
    image: "/projects/cucal.png",
  },
  {
    id: "30-days-of-cpp",
    detailHref: "/projects/30-days-of-cpp/",
    number: "08",
    category: "08 · Open Source Challenge",
    title: "30-Days-Of-CPP",
    href: "https://subhadipbhowmik.github.io/30-Days-Of-CPP/",
    dates: "April 2023 - September 2023",
    projectType: "Website",
    active: true,
    featured: false,
    description:
      "A 30-day step-by-step challenge designed to help learners master C++ programming, core concepts, and problem-solving confidence.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Markdown", "C++"],
    links: [
      {
        type: "Website",
        href: "https://subhadipbhowmik.github.io/30-Days-Of-CPP/",
      },
      {
        type: "GitHub",
        href: "https://github.com/subhadipbhowmik/30-Days-Of-CPP/",
      },
    ],
    image: "/projects/30daysofcpp.png",
  },
  {
    id: "parikshabangla",
    detailHref: "/projects/parikshabangla/",
    number: "09",
    category: "09 · EdTech & AI",
    title: "ParikshaBangla",
    href: "https://parikshabangla.in/",
    dates: "2026 - Present",
    projectType: "Website",
    active: true,
    featured: true,
    description:
      "Bilingual Bengali & English competitive exam portal for 17 West Bengal exams featuring printable A4 OMR, digital bubbling, CBT mocks, All-Bengal ranks, and 24/7 AI Mastermoshai.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare", "AI Tutor"],
    links: [{ type: "Live Website", href: "https://parikshabangla.in/" }],
    image: "/projects/parikshabangla-og.png",
  },
];

export const WORK_EXPERIENCE: WorkItem[] = [
  {
    company: "Qurexo",
    href: "https://qurexo.com/",
    location: "India - Remote",
    title: "Founder",
    logoUrl: "/work/qurexo.png",
    start: "2026",
    end: "Present",
    linkLabel: "qurexo.com",
    description:
      "Founded and lead Qurexo, a technology-driven digital agency focused on web solutions, SaaS products and performance-driven digital systems. Working across product strategy, software engineering, and business growth.",
  },
  {
    company: "NY Softech India",
    href: "https://nysoftech.com/",
    location: "Chandigarh, India - On-site",
    title: "Software Developer",
    logoUrl: "/work/nysoftech.jpeg",
    start: "February 2025",
    end: "Present",
    linkLabel: "nysoftech.com",
    description:
      "Building and developing responsive, user-centred web applications with a focus on functionality, intuitive navigation, performance and accessibility. Collaborating with clients to turn business requirements into effective digital experiences.",
  },
  {
    company: "Hacktoberfest",
    href: "https://www.holopin.io/@subhadipbhowmik",
    location: "Remote",
    title: "Project Maintainer",
    logoUrl: "/work/hactoberfest.jpg",
    start: "October 2024",
    end: "December 2024",
    linkLabel: "Holopin",
    description:
      "Supported open-source collaboration by reviewing pull requests, providing contributor feedback and developing BioBranch.",
  },
  {
    company: "GirlScript Summer of Code",
    href: "https://gssoc.girlscript.tech/project",
    location: "Mohali, Chandigarh",
    title: "Open Source Software Developer",
    logoUrl: "/work/girlscript.png",
    start: "May 2024",
    end: "August 2024",
    description:
      "Contributed to open-source development, maintained the 30-Days-Of-CPP project and collaborated with contributors.",
  },
  {
    company: "freeCodeCamp",
    href: "https://www.freecodecamp.org/news/author/shubhadip/",
    location: "Remote",
    title: "Contributing Author",
    logoUrl: "/work/freecodecamp.png",
    monogram: "fCC",
    start: "August 2024",
    end: "Present",
    linkLabel: "Author Profile",
    description:
      "Contributed technical articles and educational content covering different development technologies.",
  },
  {
    company: "Next Drive India",
    href: "https://nextdriveindia.com/",
    location: "Mohali, Chandigarh",
    title: "Software Engineer",
    logoUrl: "/work/nextdriveindia.png",
    start: "November 2023",
    end: "April 2024",
    description:
      "Worked on web page optimisation and collaborated with the SEO team on website content and search visibility.",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    school: "Chandigarh University",
    href: "https://www.cuchd.in/",
    degree: "B.C.A",
    logoUrl: "/education/chandigarh-university.png",
    start: "2022",
    end: "2025",
    description:
      "Bachelor of Computer Applications covering programming languages, data structures, algorithms, database management, business analytics, and machine learning.",
  },
  {
    school: "Changrachak Jagadish Smriti Vidyapith",
    href: "https://www.cjsvmoyna.org/",
    degree: "Higher Secondary Education",
    logoUrl: "/education/cjsv.png",
    start: "2020",
    end: "2022",
    description:
      "First experience studying away from home, building independence, hostel friendships, and strong academic fundamentals.",
  },
  {
    school: "Moyna Vivekananda Vidyamandir",
    href: "https://schools.org.in/purba-medinipur/19190103302/moyna-vivekananda-vidyamandir.html",
    degree: "Secondary Education",
    logoUrl: "/education/mvv.png",
    start: "2014",
    end: "2020",
    description:
      "Foundational school years filled with supportive teachers, curiosity, and unforgettable memories.",
  },
];

export const HACKATHONS_EVENTS: EventItem[] = [
  {
    title: "Project Expo '25 CU",
    dates: "November 2023",
    location: "Chandigarh University",
    description:
      "Learning application for BCA students providing notes, notifications, teacher details, and academic resources.",
    image: "/events/project-expo-cu.jpg",
    links: [
      { title: "Website", href: "https://codingport.in/" },
      { title: "GitHub", href: "https://github.com/subhadipbhowmik/BCA-Mate" },
    ],
  },
  {
    title: "Bajaj Finance Ideathon",
    dates: "September 2024",
    location: "Chandigarh, India",
    description:
      "Developed a mobile application allocating a daily carbon emission allowance toward sustainable living.",
    image: "/events/bajaj-ideathon.jpg",
    win: "Best Data Hack",
    links: [],
  },
];

export const PROFILES: ProfileItem[] = [
  {
    id: "github",
    platform: "GitHub",
    handle: "@subhadipbhowmik",
    about: "Open source projects, contributions & code",
    icon: "/profile_icons/github.png",
    link: "https://github.com/subhadipbhowmik",
    btnText: "View GitHub",
    accent: "from-gray-800 to-black",
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    handle: "shubhadip-bhowmik",
    about: "Professional experience & networking",
    icon: "/profile_icons/linkedin.png",
    link: "https://www.linkedin.com/in/shubhadip-bhowmik/",
    btnText: "Connect",
    accent: "from-blue-600 to-blue-800",
  },
  {
    id: "twitter",
    platform: "X (Twitter)",
    handle: "@myselfshubhadip",
    about: "Thoughts on dev, open source & tech",
    icon: "/profile_icons/x.svg",
    link: "https://x.com/myselfshubhadip",
    btnText: "Follow",
    accent: "from-neutral-800 to-black",
  },
  {
    id: "freecodecamp",
    platform: "freeCodeCamp",
    handle: "shubhadip-bhowmik",
    about: "Published technical author & articles",
    icon: "/profile_icons/freecodecamp.svg",
    link: "https://www.freecodecamp.org/news/author/shubhadip/",
    btnText: "Read Articles",
    accent: "from-emerald-600 to-green-700",
  },
  {
    id: "youtube",
    platform: "YouTube",
    handle: "@shubhadipbhowmik",
    about: "Tutorials, walkthroughs & dev content",
    icon: "/profile_icons/youtube.png",
    link: "https://www.youtube.com/@shubhadipbhowmik",
    btnText: "Subscribe",
    accent: "from-red-500 to-red-700",
  },
  {
    id: "leetcode",
    platform: "LeetCode",
    handle: "shubhadip_bhowmik",
    about: "DSA & problem solving",
    icon: "/profile_icons/leetcoode.png",
    link: "https://leetcode.com/u/shubhadip_bhowmik/",
    btnText: "View LeetCode",
    accent: "from-amber-500 to-orange-600",
  },
  {
    id: "vsmarketplace",
    platform: "VS Marketplace",
    handle: "ShubhadipBhowmik",
    about: "Published VS Code extensions",
    icon: "/profile_icons/vs-code.png",
    link: "https://marketplace.visualstudio.com/publishers/ShubhadipBhowmik",
    btnText: "View Extensions",
    accent: "from-blue-500 to-indigo-600",
  },
  {
    id: "wordpress",
    platform: "WordPress Developer",
    handle: "@shubhadipbhowmikdev",
    about: "Open-source WordPress plugins & tools",
    icon: "/profile_icons/wordpress.svg",
    link: "https://profiles.wordpress.org/shubhadipbhowmikdev/",
    btnText: "View Plugins",
    accent: "from-sky-600 to-blue-800",
  },
  {
    id: "devto",
    platform: "Dev.to",
    handle: "shubhadipbhowmik",
    about: "Blog posts, tutorials & dev community",
    icon: "/profile_icons/devdotto.svg",
    link: "https://dev.to/shubhadipbhowmik",
    btnText: "Read on Dev.to",
    accent: "from-gray-800 to-gray-950",
  },
  {
    id: "gfg",
    platform: "GeeksforGeeks",
    handle: "shubhadipb",
    about: "Conquering Data Structures and Algorithms",
    icon: "/profile_icons/gfg.png",
    link: "https://www.geeksforgeeks.org/user/shubhadipb/",
    btnText: "Practice Now",
    accent: "from-green-600 to-emerald-800",
  },
  {
    id: "medium",
    platform: "Medium",
    handle: "@shubhadipbhowmik",
    about: "Writing articles & personal thoughts",
    icon: "/profile_icons/medium.png",
    link: "https://shubhadipbhowmik.medium.com/",
    btnText: "Read on Medium",
    accent: "from-zinc-700 to-zinc-900",
  },
  {
    id: "googledev",
    platform: "Google Developer",
    handle: "shubhadipbhowmik",
    about: "Developing with Google technologies",
    icon: "/profile_icons/google_dev.png",
    link: "https://g.dev/shubhadipbhowmik",
    btnText: "Explore Profile",
    accent: "from-sky-500 to-blue-700",
  },
  {
    id: "pinterest",
    platform: "Pinterest",
    handle: "shubhadip_bhaumik",
    about: "Exploring creative visual ideas",
    icon: "/profile_icons/pinterest.png",
    link: "https://www.pinterest.com/shubhadip_bhaumik/",
    btnText: "Explore Ideas",
    accent: "from-rose-500 to-red-700",
  },
];
