import facebook from "../images/facebook.jpeg";
import facebookHover from "../images/facebook haver.jpeg";
import blog from "../images/blogL.png";
import blogHover from "../images/blogLH.png";
import ecommerceNative from "../images/ecL.png";
import ecommerceNativeHover from "../images/ecLH.png";
import ecommerceLaravel from "../images/e_laravel.jpeg";
import ecommerceLaravelHover from "../images/e_laravelhaver.jpeg";
import cppLearning from "../images/clern.jpeg";
import cppLearningHover from "../images/clernhaver.jpeg";
import blackHorse from "../images/black_horse_caffe.jpg";
import cafe from "../images/caffe.png";
import cafeHover from "../images/caffehaver.png";
import food from "../images/food.png";
import foodHover from "../images/foodhaver.png";
import space from "../images/duh.png";
import spaceHover from "../images/duhhaver.png";
import portfolio from "../images/myprotofolio.png";
import portfolioHover from "../images/myprotofoliohaver.png";
import technovaHome from "../images/technova-home.png";
import technovaProductDetails from "../images/technova-product-details.png";
import novaStorefront from "../images/nova-storefront.png";
import rivaHome from "../images/riva-home.png";
import rivaLogin from "../images/riva-login.png";

export const projectCategories = [
  "All",
  "Laravel",
  "Full Stack",
  "Healthcare",
  "React",
  "E-commerce",
  "Frontend",
  "Backend",
  "JavaScript",
  "Academic",
];

export const webprojects = [
  {
    id: "riva-healthcare-platform",
    name: "Riva - Integrated Healthcare Platform",
    summary:
      "A full-stack healthcare platform that helps patients connect with specialists, manage appointments, access dashboards, and use AI-assisted health workflows.",
    overview:
      "Riva is an integrated healthcare platform built with an Angular frontend and Laravel backend. The project combines a polished healthcare landing experience with authentication, dashboards, appointments, doctor and caregiver workflows, chat and call features, medication reminders, emergency alerts, reports, notifications, and an AI assistant layer confirmed in the source structure.",
    features: [
      "Responsive healthcare landing page and authentication screens",
      "Patient dashboard and profile workflows",
      "Appointment booking and appointment details",
      "Doctor, caregiver, hospital, and disease management controllers",
      "Chat, group chat, and call-related workflows",
      "Medication and medication reminder workflows",
      "Emergency alerts, notifications, reports, and daily status tracking",
      "AI assistant integration using the Google Generative AI package",
    ],
    responsibilities: [
      "Built and organized the Angular healthcare frontend screens and reusable UI flows.",
      "Developed Laravel backend workflows for appointments, doctors, caregivers, medication, reports, alerts, and notifications.",
      "Implemented authentication-related screens and dashboard access flows.",
      "Connected healthcare domain features across frontend components and backend controllers.",
      "Worked with real-time communication tooling and AI assistant functionality confirmed in the project dependencies.",
      "Improved the landing and login presentation for a clean, trustworthy healthcare experience.",
    ],
    challenge:
      "Combining many healthcare workflows - appointments, users, caregivers, chat, calls, alerts, reminders, reports, and AI support - inside a structure that remains understandable and expandable.",
    result:
      "A substantial full-stack healthcare system with a modern Angular interface, Laravel API foundation, and practical healthcare modules suitable for a graduation-level product showcase.",
    images: [rivaHome, rivaLogin],
    imageAlt: "Riva integrated healthcare platform home page",
    galleryAlts: [
      "Riva integrated healthcare platform home page",
      "Riva healthcare sign in screen",
    ],
    stack: ["Angular", "Laravel 11", "PHP", "Sanctum", "Reverb", "Tailwind CSS", "Gemini AI"],
    categories: ["Full Stack", "Healthcare", "Laravel", "Frontend", "Backend"],
    featured: true,
  },
  {
    id: "technova-electronics-commerce",
    name: "TechNova - Electronics E-Commerce Platform",
    summary:
      "A Laravel electronics store built for browsing, searching, and purchasing smartphones, laptops, gaming devices, accessories, and computer hardware.",
    overview:
      "TechNova is a full-stack electronics e-commerce platform built to deliver a modern shopping experience for technology products. The application includes storefront browsing, category discovery, product details, search, cart workflows, checkout routes, reviews, authentication, and admin-side product, category, order, user, and review management routes confirmed in the source code.",
    features: [
      "Responsive electronics storefront",
      "Dynamic product and category browsing",
      "Product search and product details pages",
      "Shopping cart, quantity updates, checkout, and order success flow",
      "Wishlist-focused customer experience in the UI",
      "Login and registration workflows",
      "Product ratings and review submission route",
      "Admin routes for orders, categories, products, users, and reviews",
    ],
    responsibilities: [
      "Developed and organized dynamic storefront pages.",
      "Implemented product and category browsing workflows.",
      "Built product details, cart, wishlist, search, and authentication interfaces.",
      "Connected dynamic product data and image assets.",
      "Improved responsive behavior and navigation across devices.",
      "Worked on backend and database-driven commerce workflows confirmed in the Laravel routes.",
    ],
    challenge:
      "Connecting a polished electronics storefront with practical commerce flows while keeping product discovery, cart actions, and admin management routes organized.",
    result:
      "A complete Laravel commerce foundation with customer-facing shopping flows and admin-ready product, category, order, user, and review management structure.",
    images: [technovaHome, technovaProductDetails],
    imageAlt: "TechNova electronics e-commerce home page",
    galleryAlts: [
      "TechNova electronics e-commerce home page",
      "TechNova Samsung product details page",
    ],
    stack: ["Laravel 11", "PHP", "Blade", "MySQL", "Bootstrap", "Sass", "Vite"],
    categories: ["Laravel", "Full Stack", "E-commerce", "Backend"],
    featured: true,
  },
  {
    id: "nova-modular-commerce",
    name: "Nova - Modular E-Commerce Platform",
    summary:
      "A Laravel 12 modular e-commerce platform with an Arabic RTL storefront, admin dashboard, product management, carts, wishlists, and orders.",
    overview:
      "Nova is a full e-commerce platform developed with Laravel 12 and a modular architecture. Its codebase is organized around dedicated modules for storefront, catalog, cart, wishlist, orders, admin, authentication, reviews, coupons, accounts, and core workflows, making the project easier to maintain, expand, and work on as a team.",
    features: [
      "Laravel modular architecture using nwidart/laravel-modules",
      "Responsive Arabic RTL storefront",
      "Dynamic product and category browsing",
      "Product details and product listing pages",
      "Shopping cart and wishlist modules",
      "Authentication and account workflows",
      "Admin dashboard with products, categories, orders, inventory, reviews, coupons, and analytics views",
      "Database migrations, seeders, reusable Blade views, and upload folders for product/category/banner images",
    ],
    responsibilities: [
      "Designed and developed the Laravel 12 modular project structure.",
      "Built product, category, order, cart, and wishlist workflows.",
      "Developed the Admin Dashboard and management features visible in the module structure.",
      "Implemented authentication, authorization packages, migrations, and seeders.",
      "Created reusable Blade views and responsive interfaces.",
      "Implemented dynamic image handling through organized upload directories.",
    ],
    challenge:
      "Structuring a larger commerce project so storefront, catalog, cart, orders, wishlist, admin, and account features can evolve independently without becoming tightly coupled.",
    result:
      "A scalable Laravel 12 commerce codebase with clear module boundaries, Arabic storefront support, and management workflows ready for future expansion.",
    images: [novaStorefront],
    imageAlt: "Nova Arabic e-commerce storefront categories",
    galleryAlts: ["Nova Arabic e-commerce storefront categories"],
    stack: ["Laravel 12", "PHP", "MySQL", "Blade", "JavaScript", "Bootstrap", "Vite"],
    categories: ["Laravel", "Full Stack", "E-commerce", "Backend"],
    featured: true,
  },
  {
    id: "laravel-commerce",
    name: "Laravel E-commerce Platform",
    summary:
      "A full-stack online store structured around product discovery, customer accounts, cart workflows, and maintainable commerce operations.",
    overview:
      "This project explores the core architecture of a production-style e-commerce experience using Laravel. It brings the customer journey and the underlying product structure together in one cohesive application.",
    features: [
      "Product and category browsing",
      "Customer authentication flow",
      "Shopping cart experience",
      "Database-backed Laravel architecture",
    ],
    challenge:
      "Organizing the application so customer-facing flows and backend commerce logic remain clear and extensible.",
    result:
      "A strong full-stack foundation that can be extended with payments, inventory, order management, and an admin dashboard.",
    images: [ecommerceLaravel, ecommerceLaravelHover],
    stack: ["Laravel", "PHP", "MySQL", "Blade"],
    categories: ["Laravel", "E-commerce", "Backend"],
    github: "https://github.com/or455510/E_commers-Laravel",
    featured: true,
  },
  {
    id: "native-commerce",
    name: "Native E-commerce Store",
    summary:
      "A commerce experience built with native web technologies, focused on product presentation, clear navigation, and responsive shopping flows.",
    overview:
      "A hands-on e-commerce build that demonstrates core frontend and backend fundamentals without relying on a large UI framework.",
    features: [
      "Responsive product catalogue",
      "Category-led navigation",
      "Shopping interface patterns",
      "Reusable page structure",
    ],
    challenge:
      "Creating a consistent store experience while keeping the implementation lightweight and understandable.",
    result:
      "A practical commerce project that demonstrates solid web fundamentals and attention to customer-facing UI.",
    images: [ecommerceNative, ecommerceNativeHover],
    stack: ["PHP", "MySQL", "JavaScript", "CSS"],
    categories: ["E-commerce", "Frontend", "Backend", "JavaScript"],
    github: "https://github.com/or455510/E_commers_Native",
    featured: true,
  },
  {
    id: "laravel-blog",
    name: "Laravel Publishing Platform",
    summary:
      "A structured blog application for creating and presenting content through a clean, database-driven Laravel experience.",
    overview:
      "This project focuses on the essential workflows behind a content platform, pairing a readable frontend with Laravel-powered content management.",
    features: [
      "Database-driven articles",
      "Organized content views",
      "Laravel routing and MVC structure",
      "Responsive reading experience",
    ],
    challenge:
      "Keeping content management logic organized while presenting articles in a simple, readable interface.",
    result:
      "A maintainable foundation for a blog, company newsroom, or lightweight publishing product.",
    images: [blog, blogHover],
    stack: ["Laravel", "PHP", "MySQL", "Blade"],
    categories: ["Laravel", "Backend"],
    github: "https://github.com/or455510/Blog_Laravel",
    featured: true,
  },
  {
    id: "social-comments",
    name: "Social Comment Experience",
    summary:
      "A Facebook-inspired interface that explores social interactions, comment presentation, and familiar community UI patterns.",
    overview:
      "A focused social media project created to practise interaction design and the structure behind posts and comment-driven experiences.",
    features: [
      "Social feed-inspired layout",
      "Comment interaction patterns",
      "Responsive interface",
      "Component-oriented UI",
    ],
    challenge:
      "Translating a familiar, information-dense social pattern into a clean and manageable interface.",
    result:
      "A recognizable social experience that demonstrates frontend composition and interaction thinking.",
    images: [facebook, facebookHover],
    stack: ["React", "JavaScript", "CSS"],
    categories: ["React", "Frontend", "JavaScript"],
    github: "https://github.com/or455510/Facebook_Clone",
  },
  {
    id: "cpp-learning",
    name: "C++ Learning Hub",
    summary:
      "An educational website designed to make programming topics easier to explore through clear sections and approachable visual structure.",
    overview:
      "An academic project centred on presenting C++ learning material in a way that feels less intimidating and easier to navigate.",
    features: [
      "Topic-based learning structure",
      "Responsive lesson pages",
      "Clear visual hierarchy",
      "Beginner-friendly navigation",
    ],
    challenge:
      "Organizing technical learning content so students can quickly understand where to begin and what to study next.",
    result:
      "A focused educational interface that combines academic content with practical frontend design.",
    images: [cppLearning, cppLearningHover],
    stack: ["HTML", "CSS", "JavaScript", "C++"],
    categories: ["Frontend", "JavaScript", "Academic"],
  },
  {
    id: "space-exploration",
    name: "Space Exploration Experience",
    summary:
      "An immersive frontend concept using bold imagery, layered composition, and responsive layouts to present space content.",
    overview:
      "A visual web experience that experiments with cinematic composition while preserving readable content and clear navigation.",
    features: [
      "Immersive visual direction",
      "Responsive page composition",
      "Interactive frontend details",
      "Content-led navigation",
    ],
    challenge:
      "Balancing a dramatic visual style with usability and responsive behaviour.",
    result:
      "A memorable interface that demonstrates creative frontend execution beyond standard dashboard layouts.",
    images: [space, spaceHover],
    stack: ["HTML", "CSS", "JavaScript"],
    categories: ["Frontend", "JavaScript", "Academic"],
    github: "https://github.com/or455510/DUH",
  },
  {
    id: "cafe-brand",
    name: "Black Horse CafÃƒÆ’Ã‚Â©",
    summary:
      "A dark, atmospheric cafÃƒÆ’Ã‚Â© website concept designed to communicate brand character and make menu discovery feel inviting.",
    overview:
      "A hospitality-focused landing experience that uses strong imagery and simple content hierarchy to create a distinct brand mood.",
    features: [
      "Brand-led landing page",
      "Menu and offering highlights",
      "Responsive layout",
      "Atmospheric visual treatment",
    ],
    challenge:
      "Building a distinctive mood without allowing decorative styling to overpower the content.",
    result:
      "A focused small-business concept suitable for a cafÃƒÆ’Ã‚Â©, restaurant, or local hospitality brand.",
    images: [blackHorse, blackHorse],
    stack: ["HTML", "CSS", "JavaScript"],
    categories: ["Frontend", "JavaScript"],
  },
  {
    id: "cafe-website",
    name: "Modern CafÃƒÆ’Ã‚Â© Website",
    summary:
      "A responsive cafÃƒÆ’Ã‚Â© concept focused on clear calls to action, product imagery, and a warm customer-facing experience.",
    overview:
      "A frontend project exploring the structure of a modern hospitality site, from hero messaging to product presentation.",
    features: [
      "Responsive marketing sections",
      "Product and menu presentation",
      "Clear calls to action",
      "Mobile-friendly navigation",
    ],
    challenge:
      "Creating a flexible layout that keeps promotional content easy to scan on every screen size.",
    result:
      "A reusable frontend direction for hospitality and local business websites.",
    images: [cafe, cafeHover],
    stack: ["HTML", "CSS", "JavaScript"],
    categories: ["Frontend", "JavaScript"],
  },
  {
    id: "food-landing",
    name: "Food Ordering Landing Page",
    summary:
      "A colourful food experience that prioritizes appetite-led imagery, fast scanning, and responsive promotional sections.",
    overview:
      "A marketing-focused interface for a food brand, created to practise visual hierarchy and conversion-oriented layout.",
    features: [
      "Food and offer highlights",
      "Responsive promotional layout",
      "Strong visual hierarchy",
      "Conversion-focused calls to action",
    ],
    challenge:
      "Using rich imagery while keeping text, actions, and mobile layouts clear.",
    result:
      "A lively frontend concept that can be adapted for food delivery, restaurants, or product campaigns.",
    images: [food, foodHover],
    stack: ["HTML", "CSS", "JavaScript"],
    categories: ["Frontend", "JavaScript"],
  },
  {
    id: "portfolio-concept",
    name: "Creative Portfolio Concept",
    summary:
      "An earlier personal portfolio experiment exploring cinematic presentation, motion, and project storytelling.",
    overview:
      "A creative portfolio iteration used to explore visual identity, animation, and ways of presenting development work.",
    features: [
      "Personal brand presentation",
      "Animated interface details",
      "Responsive sections",
      "Project showcase",
    ],
    challenge:
      "Combining visual personality with a structure that still keeps projects and contact information accessible.",
    result:
      "A useful design study that informed the clearer, more professional portfolio you are viewing now.",
    images: [portfolio, portfolioHover],
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    categories: ["React", "Frontend"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    description: "Responsive, accessible interfaces with reusable UI patterns.",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    description: "Structured application logic, APIs, and secure user workflows.",
    skills: ["PHP", "Laravel", "REST APIs", "Authentication", "MVC", "CRUD"],
  },
  {
    title: "Data & tools",
    description: "The practical toolkit I use to build, test, and ship.",
    skills: ["MySQL", "Git", "GitHub", "Postman", "VS Code", "phpMyAdmin"],
  },
  {
    title: "Product focus",
    description: "Areas where frontend and backend decisions meet real needs.",
    skills: ["E-commerce", "Responsive Design", "Clean Code", "Problem Solving", "OOP"],
  },
];
