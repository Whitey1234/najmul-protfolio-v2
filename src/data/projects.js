import bazarica from '../assets/img/bazarica.png';
import socialbd from '../assets/img/socialbd.png';
import passport from '../assets/img/passport.png';
import quadra from '../assets/img/quadra.png';
import languageMaster from '../assets/img/language-master.jpg';
import recipeBook from '../assets/img/recipe-book.png';
import payNeeds from '../assets/img/pay-needs.jpg';

// githubClient: link to the CLIENT (frontend) repository. Leave '' if it is private;
// the page then says the repository is private instead of showing a broken button.
export const projects = [
  {
    slug: 'nhs-erp',
    name: 'NHS ERP',
    image: '/images/projects/nhs-erp/dashboard.jpeg',
    summary: 'Flutter and Supabase business management app for products, inventory, POS, sales and role-based user management.',
    description: 'NHS ERP is a mobile-first business management application developed with Flutter and Supabase. It brings product management, inventory tracking, point-of-sale operations, sales monitoring and user management into one application. The shared Flutter codebase targets Android and web, while Supabase provides authentication, PostgreSQL data, storage and realtime capabilities.',
    stack: ['Flutter', 'Dart', 'Supabase', 'Supabase Authentication', 'PostgreSQL', 'Supabase Storage', 'Supabase Realtime', 'Provider', 'Material 3', 'PDF', 'Printing', 'Image Picker', 'Intl'],
    live: 'https://github.com/Whitey1234/nhs-erp-app',
    githubClient: 'https://github.com/Whitey1234/nhs-erp-app',
    gallery: [
      { src: '/images/projects/nhs-erp/dashboard.jpeg', alt: 'NHS ERP admin dashboard showing product, stock and sales summaries' },
      { src: '/images/projects/nhs-erp/users.jpeg', alt: 'NHS ERP user management screen with role controls' },
      { src: '/images/projects/nhs-erp/users-overview.jpeg', alt: 'NHS ERP user list and role management' },
      { src: '/images/projects/nhs-erp/navigation.jpeg', alt: 'NHS ERP mobile navigation menu' },
      { src: '/images/projects/nhs-erp/login.jpeg', alt: 'NHS ERP login screen' },
      { src: '/images/projects/nhs-erp/invoice.jpeg', alt: 'NHS ERP invoice detail with print and PDF actions' },
    ],
    challenges: [
      'Building a mobile-first interface for connected product, inventory, POS, sales and user-management workflows.',
      'Integrating the Flutter application with Supabase authentication, PostgreSQL, storage and realtime services.',
      'Supporting Admin and Staff permissions with database-level role controls.',
      'Handling stock movements, POS calculations and invoice generation as related business operations.',
    ],
    future: ['Continue improving the mobile and web experience', 'Refine reporting and business workflows as requirements grow'],
  },
  {
    slug: 'bazarica',
    name: 'Bazarica',
    image: bazarica,
    summary: 'Multi-vendor marketplace with admin, seller and buyer dashboards and courier delivery.',
    description:
      'Bazarica lets many sellers run their own shop inside one marketplace. Buyers order from several shops in one checkout, sellers manage stock and orders from their dashboard, and admins approve sellers and watch sales. Orders go out through Pathao and RedX, so delivery is booked without leaving the app.',
    stack: ['Next.js', 'Redux Toolkit', 'Tailwind CSS', 'shadcn/ui', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Firebase', 'Cloudinary'],
    live: 'https://bazarica.vercel.app/',
    githubClient: '', // TODO
    demo: [
      { role: 'Admin', email: 'admin@gmail.com', password: '12345678' },
      { role: 'Seller', email: 'riyaz@gmail.com', password: '12345678' },
      { role: 'Buyer', email: 'user@gmail.com', password: '12345678' },
    ],
    challenges: [
      'Three roles with different permissions on the same data. I moved every permission check to the API with JWT claims instead of hiding buttons in the UI.',
      'Pathao and RedX expect different address formats and status names. I wrote one delivery adapter so the rest of the app only knows one shape.',
      'Keeping stock correct when two buyers check out the last item at the same time.',
    ],
    future: [
      'Live order tracking with Socket.IO',
      'bKash and Nagad payments',
      'Sales forecasts per product for sellers',
    ],
  },
  {
    slug: 'socialbd',
    name: 'SocialBD',
    image: socialbd,
    summary: 'Social network with a community forum, quizzes, points and live chat.',
    description:
      'SocialBD is a community platform for Bangladeshi users. People post, discuss in a forum, take quizzes and earn points and streaks for taking part. Chat and notifications arrive live, and admins moderate posts from their own dashboard.',
    stack: ['Next.js', 'Zustand', 'Tailwind CSS', 'shadcn/ui', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'JWT', 'Cloudinary'],
    live: 'https://socialbd.net/',
    githubClient: '', // TODO
    demo: [
      { role: 'User', email: 'user@gmail.com', password: '12345678' },
      { role: 'Admin', email: 'admin@gmail.com', password: '12345678' },
    ],
    challenges: [
      'Showing who is online without flooding the server: presence updates are batched and sent only to a user’s contacts.',
      'Points and streaks had to be awarded exactly once per action, even when a request was retried.',
      'Feeds, forum threads and quizzes share one user model with different moderation rules.',
    ],
    future: ['End-to-end encrypted direct messages', 'Voice rooms', 'A feed ranked by what each user engages with'],
  },
  {
    slug: 'passport-extractor',
    name: 'Passport Extractor',
    image: passport,
    summary: 'Reads the machine-readable zone of a passport photo and fills in the holder’s details.',
    description:
      'Upload a photo of a passport and the tool finds the two machine-readable lines at the bottom, reads them with Tesseract.js and returns the passport number, name, nationality, date of birth, sex and expiry date. It checks the built-in check digits and fixes common OCR mistakes such as O read as 0.',
    stack: ['Next.js', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Tesseract.js'],
    live: 'https://passport-extractor-lac.vercel.app/',
    githubClient: '', // TODO
    challenges: [
      'Finding the MRZ lines on phone photos taken at an angle or in poor light.',
      'OCR confuses similar characters. I used the ICAO 9303 check digits to decide which reading is right.',
      'Keeping processing fast enough that the result appears while the user is still looking at the page.',
    ],
    future: ['Read the NFC chip as a second source', 'Support visas and ID cards', 'Detect photos of screens and printed copies'],
  },
  {
    slug: 'quadra',
    name: 'Quadra',
    image: quadra,
    summary: 'Social media app with live messaging, reactions and notifications.',
    description:
      'Quadra is a full-stack social app: users follow each other, post, react and comment, and message in real time. Notifications update without a page reload.',
    stack: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'shadcn/ui'],
    live: 'https://quadra-blush.vercel.app/',
    githubClient: '', // TODO
    challenges: [
      'Delivering messages in order when a user has the app open in two tabs.',
      'Updating like and comment counts live without re-fetching the whole feed.',
      'Designing the follow graph so the home feed stays fast as it grows.',
    ],
    future: ['Voice and video calls', 'Encrypted private chats', 'Personalised feed ranking'],
  },
  {
    slug: 'language-master',
    name: 'Language Master',
    image: languageMaster,
    summary: 'Tutor booking platform with scheduling, community posts and an admin dashboard.',
    description:
      'Learners find a language tutor, book a session and manage their bookings. Tutors list their languages and prices, and an admin dashboard keeps listings in check.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Firebase'],
    live: 'https://tutor-booking--ass-11.web.app',
    githubClient: 'https://github.com/Whitey1234/tutor-booked',
    challenges: [
      'Showing availability correctly for tutors and learners in different time zones.',
      'Keeping the booking flow usable on slow mobile connections.',
      'Splitting one large admin screen into views per role.',
    ],
    future: ['Tutor suggestions based on goals and level', 'Offline schedule as a PWA', 'Session feedback analytics'],
  },
  {
    slug: 'recipe-book',
    name: 'Recipe Book',
    image: recipeBook,
    summary: 'More than 100 searchable recipes with filters and personal collections.',
    description:
      'A recipe site where users browse, filter by cuisine and category, like recipes and add their own. Each user can edit only the recipes they created.',
    stack: ['React', 'Firebase', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    live: 'https://recipe-book-1fb64.web.app/',
    githubClient: 'https://github.com/Whitey1234/recipe-books',
    challenges: [
      'Keeping likes in sync across devices.',
      'Letting users edit only their own recipes.',
      'Keeping filters instant on a long list.',
    ],
    future: ['Weekly meal planner', 'Find recipes from what is in your kitchen', 'Nutrition per serving'],
  },
  {
    slug: 'pay-needs',
    name: 'Pay Needs',
    image: payNeeds,
    summary: 'Bill payment app with a dashboard of spending charts.',
    description:
      'Users pay utility bills from one place and see where their money went in charts built with D3.js.',
    stack: ['React', 'Tailwind CSS', 'Express', 'MongoDB', 'D3.js'],
    live: 'https://payneeds-ass9.web.app/',
    githubClient: 'https://github.com/Whitey1234/payNeeds',
    challenges: [
      'Charting large transaction histories without slowing the page.',
      'Making charts readable on small screens.',
      'Protecting payment routes behind authentication.',
    ],
    future: ['Spending predictions', 'More billers', 'Monthly email summaries'],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
