export const profile = {
  name: "Shahadat Hossain",
  firstName: "Shahadat",
  role: ["Full-Stack Developer", "Laravel Engineer", "React Native Builder"],
  tagline:
    "Turning ideas into full-stack products through elegant, reliable code.",
  bio: "I build scalable applications with a strong focus on clean architecture, delightful UX, and performance. My toolkit spans Laravel, React, and React Native — bringing ideas to life from concept to production with robust APIs and smooth interfaces.",
  location: "South Middle Halishahar, Bandar ,Chattogram, Bangladesh",
  email: "s0735949@gmail.com",
  photo:
    "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=800&auto=format&fit=crop",
  stats: [
    { label: "Experience", value: "2+ years" },
    { label: "Specialty", value: "Full Stack" },
    { label: "Focus", value: "Laravel + React" },
  ],
  socials: [
    { label: "GitHub", url: "https://github.com/shahadat1993", icon: "github" },
    { label: "LinkedIn", url: "#", icon: "linkedin" },
    { label: "Twitter", url: "#", icon: "twitter" },
  ],
};

export const skills = [
  { name: "Laravel", icon: "laravel", desc: "Backend Framework" },
  { name: "PHP", icon: "php", desc: "Server-Side Language" },
  { name: "MySQL", icon: "mysql", desc: "Relational Database" },
  { name: "React", icon: "react", desc: "UI Component Library" },
  { name: "React Native", icon: "reactnative", desc: "Cross-Platform Mobile" },
  { name: "JavaScript", icon: "javascript", desc: "ES6+ Modern Syntax" },
  { name: "REST API", icon: "api", desc: "System Integration" },
  { name: "Tailwind CSS", icon: "tailwind", desc: "Utility-First Styling" },
  { name: "Bootstrap", icon: "bootstrap", desc: "UI Framework" },
  { name: "Git & GitHub", icon: "git", desc: "Version Control" },
  { name: "Sanctum", icon: "lock", desc: "API Authentication" },
  { name: "Stripe / SSLCommerz", icon: "payment", desc: "Payment Integration" },
];

export const stats = [
  { label: "Technologies", value: 16 },
  { label: "Projects Shipped", value: 12 },
  { label: "Years Experience", value: 2 },
];

export const timeline = [
  {
    id: 1,
    period: "Present",
    title: "Full-Stack Developer",
    subtitle: "Freelance / Contract Work",
    location: "Remote",
    description:
      "Building full-stack Laravel + React Native products end to end — e-commerce, LMS, and admin dashboards for clients.",
    type: "experience",
    tags: ["Laravel", "React Native", "MySQL"],
  },
  {
    id: 2,
    period: "2023 — 2025",
    title: "Web Developer",
    subtitle: "Client Projects",
    location: "Chattogram",
    description:
      "Delivered Laravel-based e-commerce and business sites with custom admin panels and payment integrations.",
    type: "experience",
    tags: ["Laravel", "Bootstrap", "jQuery"],
  },
  {
    id: 3,
    period: "2022 — 2026",
    title: "BSc in Computer Science",
    subtitle: "University",
    location: "Chattogram",
    description:
      "Studied core computer science fundamentals alongside building real client projects on the side.",
    type: "education",
    tags: [],
  },
  {
    id: 4,
    period: "2022",
    title: "Started self-taught journey",
    subtitle: "PHP & Laravel",
    location: "Chattogram",
    description:
      "Began learning web development, focused on PHP and Laravel fundamentals through hands-on projects.",
    type: "milestone",
    tags: [],
  },
];

export const projectCategories = [
  "All",
  "E-commerce",
  "LMS",
  "Mobile App",
  "Landing Page",
];

export const projects = [
  {
    id: 1,
    slug: "shopbd-ecommerce",
    title: "ShopBD",
    category: "E-commerce",
    badge: "Full Stack",
    short_description:
      "Full-stack e-commerce platform with RBAC, payments, and a mobile app.",
    description:
      "ShopBD is a complete e-commerce system built with Laravel and a React Native (Expo) mobile app. It handles everything from product variants and role-based admin access to real payments and push notifications — designed to be a real production-ready store, not a demo.",
    thumbnail:
      "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1200&auto=format&fit=crop",
    ],
    features: [
      "Role-based access control with Spatie permissions",
      "Sanctum-secured REST API for the mobile app",
      "SSLCommerz & Stripe payment integration",
      "Product variants (size, color, stock per variant)",
      "FCM push notifications for order updates",
      "ApexCharts-powered admin analytics dashboard",
    ],
    tech_stack: [
      "Laravel",
      "React Native",
      "MySQL",
      "Sanctum",
      "Stripe",
      "SSLCommerz",
      "Expo",
    ],
    live_url: "#",
    github_url: "https://github.com/shahadat1993",
    featured: true,
    client: "Personal / Case Study",
    year: "2025",
  },
  {
    id: 2,
    slug: "learnify-lms",
    title: "Learnify LMS",
    category: "LMS",
    badge: "Education Platform",
    short_description:
      "A Laravel 11 learning management system with a custom design identity.",
    description:
      "Learnify is a full learning management system — courses, modules, video lessons, wishlists, and notifications — wrapped in a custom terracotta-and-teal visual identity so it doesn't feel like a generic LMS template.",
    thumbnail:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
    ],
    features: [
      "Module & video tree-view course structure",
      "Wishlist with live badge counts",
      "Stripe-powered course checkout",
      "SEO/meta settings panel per course",
      "Notification system for enrollments & updates",
    ],
    tech_stack: [
      "Laravel 11",
      "Spatie Permissions",
      "Stripe",
      "Bootstrap",
      "Alpine.js",
    ],
    live_url: "#",
    github_url: "#",
    featured: true,
    client: "Personal / Case Study",
    year: "2025",
  },
  {
    id: 3,
    slug: "expo-ecommerce",
    title: "Expo E-commerce",
    category: "Mobile App",
    badge: "Mobile",
    short_description:
      "React Native storefront with a Node/Express/MongoDB backend.",
    description:
      "A three-part e-commerce system: a Node/Express/MongoDB backend, a React admin panel, and an Expo React Native mobile app — using Clerk for auth, Stripe for payments, and Cloudinary for media.",
    thumbnail:
      "https://images.unsplash.com/photo-1512428813834-c702c7702b78?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1512428813834-c702c7702b78?q=80&w=1200&auto=format&fit=crop",
    ],
    features: [
      "Clerk authentication across web + mobile",
      "Cloudinary image pipeline",
      "Real-time order status sync",
      "Admin analytics panel",
    ],
    tech_stack: ["React Native", "Node.js", "MongoDB", "Clerk", "Cloudinary"],
    live_url: "#",
    github_url: "#",
    featured: false,
    client: "Personal / Case Study",
    year: "2024",
  },
  {
    id: 4,
    slug: "agency-landing",
    title: "Adopte Consultant",
    category: "Landing Page",
    badge: "Marketing Site",
    short_description:
      "Animated marketing landing page with SVG wave sections.",
    description:
      "A pixel-accurate marketing site built from client design references, featuring layered SVG wave dividers, scroll-based reveals, and a fully responsive layout.",
    thumbnail:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1200&auto=format&fit=crop",
    ],
    features: [
      "Custom SVG wave section dividers",
      "Scroll-to-top interaction",
      "Pixel-accurate design match",
      "Fully responsive down to 320px",
    ],
    tech_stack: ["HTML", "CSS", "JavaScript", "Elementor"],
    live_url: "#",
    github_url: "#",
    featured: false,
    client: "Adopte Team Consultant",
    year: "2024",
  },
];

export const blogCategories = ["All", "Laravel", "React", "Career"];

export const blogs = [
  {
    id: 1,
    slug: "laravel-11-routing-changes",
    title: "What changed in Laravel 11 routing",
    category: "Laravel",
    excerpt:
      "A quick look at bootstrap/app.php and how route registration moved away from Kernel.php.",
    thumbnail:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop",
    tags: ["Laravel", "PHP"],
    published_at: "2026-05-12",
    read_time: "6 min read",
    author: "Shahadat Hossain",
    content: [
      {
        type: "paragraph",
        text: "Laravel 11 simplified the application skeleton significantly. Route registration, middleware, and exception handling all moved into bootstrap/app.php, replacing the old Kernel.php files most Laravel developers grew up with.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop",
        align: "right",
        caption: "The new bootstrap/app.php structure",
      },
      { type: "heading", text: "Why api.php stopped loading automatically" },
      {
        type: "paragraph",
        text: "By default, a fresh Laravel 11 install only registers routes/web.php. If your project needs an API, you have to explicitly tell withRouting() where to find routes/api.php — otherwise every API route silently 404s, which is a confusing first bug to hit.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
        align: "left",
        caption: "Registering routes explicitly",
      },
      {
        type: "paragraph",
        text: "Once you register it explicitly, everything works the same way you'd expect from Laravel 10 — it's really just a relocation of configuration, not a change in behavior.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=1200&auto=format&fit=crop",
        align: "center",
        caption: "A clean, minimal application skeleton",
      },
      {
        type: "paragraph",
        text: "Overall, the change makes small projects easier to reason about, at the cost of a few gotchas for anyone porting an older app forward.",
      },
    ],
  },
  {
    id: 2,
    slug: "react-native-reanimated-pinning",
    title: "Why pinning reanimated versions matters",
    category: "React",
    excerpt:
      "A note on keeping react-native-reanimated and worklets versions in sync for Expo Go.",
    thumbnail:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    tags: ["React Native", "Expo"],
    published_at: "2026-04-02",
    read_time: "4 min read",
    author: "Shahadat Hossain",
    content: [
      {
        type: "paragraph",
        text: "When working with Expo SDK 54, pinning react-native-reanimated@4.1.1 and react-native-worklets@0.5.1 avoids native crash issues that show up only on physical devices, not in the simulator.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
        align: "right",
        caption: "Version mismatches only show up at runtime",
      },
      {
        type: "paragraph",
        text: "The safest approach is to lock exact versions in package.json rather than using caret ranges, then verify with expo doctor before every release build.",
      },
    ],
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Dheeresh Kumar",
    role: "Client",
    quote:
      "His projects consistently stand out because of the craftsmanship. He combines design with solid backend architecture — a rare combination.",
  },
  {
    id: 2,
    name: "Aryan Jha",
    role: "Fellow Developer",
    quote:
      "Every project he ships feels smooth, modern, and far more considered than a typical freelance build.",
  },
  {
    id: 3,
    name: "Manish Pandit",
    role: "Project Collaborator",
    quote:
      "He has shown excellent consistency in learning modern tools and applying them creatively in real, shipped projects.",
  },
  {
    id: 4,
    name: "Aditya Rajput",
    role: "Client",
    quote:
      "I honestly thought he'd used a template at first — turned out he built the entire admin panel and storefront from scratch.",
  },
  {
    id: 5,
    name: "Fahim Chowdhury",
    role: "Client",
    quote:
      "Communication was excellent throughout — he flagged edge cases before I even thought to ask about them.",
  },
  {
    id: 6,
    name: "Nusrat Jahan",
    role: "Product Manager",
    quote:
      "Turned a messy spec into a clean, working admin panel in days. Genuinely impressive turnaround.",
  },
];
