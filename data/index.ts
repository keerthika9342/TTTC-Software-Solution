export const navItems = [
  { name: "Home", link: "#Home" },
  { name: "Internship", link: "#Internship" },
  { name: "Services", link: "#Services" },
  { name: "Product", link: "#Products" },
  { name: "Contact", link: "https://wa.me/9345596424" },
];

export const gridItems = [
  {
    id: 1,
    title: "We prioritize client collaboration, fostering open communication",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "We're flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "Our tech stack",
    description: "We constantly evolve & improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech-driven team passionate about innovation.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Currently building next-gen IoT & AI solutions",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "MERN Stack Development",
    des: "Full-stack web development using MongoDB, Express, React and Node.js — building scalable, real-world applications from scratch.",
    img: "https://www.vagdevitechnologies.com/wp-content/uploads/2024/10/Mern-Stack.jpg",
    redirectTo: "https://www.targetpixels.com",
  },
  {
    id: 2,
    title: "UI/UX Design Masterclass",
    des: "Master the art of intuitive, beautiful interface design. Learn Figma, prototyping, and user research to craft world-class digital experiences.",
    img: "/ui:ux.webp",
    redirectTo: "https://test.analyticsedify.com",
  },
  {
    id: 3,
    title: "Python Programming",
    des: "From fundamentals to advanced Python — covering data science, automation, and backend development with hands-on real projects.",
    img: "/Python intern.webp",
    redirectTo: "https://www.infinitecoding.in",
  },
  {
    id: 4,
    title: "React.js Development",
    des: "Build dynamic, high-performance web UIs with React. Learn hooks, state management, and modern patterns used by top tech companies.",
    img: "/react intern.jpg",
    redirectTo: "https://www.firstworldcommunity.org",
  },
];

export const testimonials = [
  {
    quote:
      "Mr. Vincent is the Managing Director of Tiny Todds Therapy Care, a well-established child development and therapy organization focused on supporting children with developmental challenges. TTTSC delivered an outstanding platform that transformed how we connect with families.",
    name: "Vincent",
    title: "Managing Director — Tiny Todds Therapy Care",
  },
  {
    quote:
      "TTTSC Software Solutions built our entire web infrastructure from the ground up. Their team's technical depth, attention to detail, and commitment to timelines made them a true partner — not just a vendor.",
    name: "Vincent",
    title: "CEO & Founder — TTTSC Software Solutions",
  },
  {
    quote:
      "Working with TTTSC was a game-changer for our business. They understood our vision immediately and delivered a product that exceeded every expectation. Their expertise in both mobile and web is unmatched.",
    name: "Vincent",
    title: "CEO & Founder — TTTSC Software Solutions",
  },
  {
    quote:
      "Five years of delivering top-quality software to high-profile clients has taught us one thing — excellence is not optional. At TTTSC, we build solutions that stand the test of time.",
    name: "Vincent",
    title: "CEO & Founder — TTTSC Software Solutions",
  },
];

// ─────────────────────────────────────────────────────────────────
// COMPANIES — Exact 19 tech stack technologies used by TTTSC
// img  → local /public SVG where available, else Wikimedia CDN
// color → brand hex for pill glow accent
// category → Frontend / Backend / Database / Mobile / Cloud / Tools
// ─────────────────────────────────────────────────────────────────
export const companies = [
  // ── FRONTEND ──
  {
    id: 1,
    name: "HTML5",
    img: "/html.svg",
    color: "#E34F26",
    description: "Semantic markup & web structure",
  },
  {
    id: 2,
    name: "CSS3",
    img: "/css.svg",
    color: "#1572B6",
    description: "Styling, animations & responsive design",
  },
  {
    id: 3,
    name: "JavaScript",
    img: "/js.svg",
    color: "#F7DF1E",
    description: "The universal language of the web",
  },
  {
    id: 4,
    name: "React.js",
    img: "/reactjs.svg",
    color: "#61DAFB",
    description: "Component-driven UI library by Meta",
  },
  {
    id: 5,
    name: "Angular",
    img: "/angular.svg",
    color: "#DD0031",
    description: "Enterprise-grade frontend framework by Google",
  },
  {
    id: 6,
    name: "Tailwind CSS",
    img: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg",
    color: "#06B6D4",
    description: "Utility-first CSS framework",
  },

  // ── BACKEND ──
  {
    id: 7,
    name: "Node.js",
    img: "/node.svg",
    color: "#339933",
    description: "Scalable server-side JavaScript runtime",
  },
  {
    id: 8,
    name: "Express.js",
    img: "https://upload.wikimedia.org/wikipedia/commons/6/64/Expressjs.png",
    color: "#00D4AA",
    description: "Minimalist web framework for Node.js",
  },
  {
    id: 9,
    name: "Python",
    img: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg",
    color: "#3776AB",
    description: "Powering our AI, ML & automation pipelines",
  },

  {
    id: 11,
    name: "Java",
    img: "https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg",
    color: "#ED8B00",
    description: "Robust, platform-independent backend language",
  },

  // ── DATABASE ──
  {
    id: 12,
    name: "MongoDB",
    img: "https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg",
    color: "#47A248",
    description: "NoSQL document database for modern apps",
  },
  {
    id: 13,
    name: "MySQL",
    img: "https://upload.wikimedia.org/wikipedia/en/d/dd/MySQL_logo.svg",
    color: "#4479A1",
    description: "Reliable relational database management",
  },
  {
    id: 14,
    name: "PostgreSQL",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/29/Postgresql_elephant.svg",
    color: "#336791",
    description: "Advanced open-source relational database",
  },
  {
    id: 15,
    name: "Firebase",
    img: "https://upload.wikimedia.org/wikipedia/commons/3/37/Firebase_Logo.svg",
    color: "#FFCA28",
    description: "Real-time database & auth by Google",
  },

  // ── MOBILE ──
  {
    id: 16,
    name: "Android",
    img: "/android.svg",
    color: "#3DDC84",
    description: "Native Android app development",
  },

  // ── CLOUD / TOOLS ──
  {
    id: 17,
    name: "AWS",
    img: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
    color: "#FF9900",
    description: "Cloud infrastructure & deployment at scale",
  },
  {
    id: 18,
    name: "Docker",
    img: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Docker_%28container_engine%29_logo.svg",
    color: "#2496ED",
    description: "Containerised app deployment",
  },
  {
    id: 19,
    name: "Git",
    img: "/git.svg",
    color: "#F05032",
    description: "Version control & team collaboration",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "CUSTOMIZED WEBSITE",
    desc: "Your vision, our expertise. We create unique, high-performing websites tailored to your brand and business goals.",
    className: "md:col-span-2",
    thumbnail: "/custsmized.jpeg",
  },
  {
    id: 2,
    title: "STATIC WEBSITE",
    desc: "Built using modern web technologies, our static sites deliver fast, responsive, and secure performance out of the box.",
    className: "md:col-span-2",
    thumbnail: "/static.jpeg",
  },
  {
    id: 3,
    title: "ANDROID & iOS",
    desc: "Transform your idea into a powerful mobile experience. We build exceptional apps for both iOS and Android platforms.",
    className: "md:col-span-2",
    thumbnail: "/apk&ios.png",
  },
  {
    id: 4,
    title: "DESKTOP SOFTWARE",
    desc: "Need a powerful, tailored solution? We build robust desktop applications to streamline workflows and boost productivity.",
    className: "md:col-span-2",
    thumbnail: "/desktop.png",
  },
  {
    id: 5,
    title: "ARDUINO",
    desc: "Bring your ideas to life with custom Arduino hardware solutions. We design and build tailored electronics for any application.",
    className: "md:col-span-2",
    thumbnail: "/ardino.png",
  },
  {
    id: 6,
    title: "IoT SOLUTIONS",
    desc: "Transform your business with connected devices. We deliver end-to-end IoT solutions from hardware design to cloud integration.",
    className: "md:col-span-2",
    thumbnail: "/iot.png",
  },
  {
    id: 7,
    title: "MACHINE LEARNING",
    desc: "We train intelligent algorithms that recognise patterns, make predictions, and give your product a competitive AI edge.",
    className: "md:col-span-2",
    thumbnail: "/machinelearning.png",
  },
  {
    id: 8,
    title: "ARTIFICIAL INTELLIGENCE",
    desc: "From chatbots to computer vision — we build AI systems that simulate human intelligence and automate complex workflows.",
    className: "md:col-span-2",
    thumbnail: "/artifical.png",
  },
];

export const socialMedia = [
  { id: 1, img: "/git.svg", link: "https://github.com" },
  { id: 2, img: "/twit.svg", link: "https://twitter.com" },
  { id: 3, img: "/link.svg", link: "https://linkedin.com" },
  { id: 4, img: "/insta.svg", link: "https://instagram.com" },
];

export const logo = "./TTTC.jpg";

// ── KEY STATS ──
export const stats = [
  { id: 1, value: "5+", label: "Years Experience" },
  { id: 2, value: "50+", label: "Projects Delivered" },
  { id: 3, value: "30+", label: "Happy Clients" },
  { id: 4, value: "17", label: "Technologies Mastered" },
];