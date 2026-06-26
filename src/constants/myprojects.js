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

export const projectCategories = [
  "All",
  "Laravel",
  "React",
  "E-commerce",
  "Frontend",
  "Backend",
  "JavaScript",
  "Academic",
];

export const webprojects = [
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
    name: "Black Horse Café",
    summary:
      "A dark, atmospheric café website concept designed to communicate brand character and make menu discovery feel inviting.",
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
      "A focused small-business concept suitable for a café, restaurant, or local hospitality brand.",
    images: [blackHorse, blackHorse],
    stack: ["HTML", "CSS", "JavaScript"],
    categories: ["Frontend", "JavaScript"],
  },
  {
    id: "cafe-website",
    name: "Modern Café Website",
    summary:
      "A responsive café concept focused on clear calls to action, product imagery, and a warm customer-facing experience.",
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
