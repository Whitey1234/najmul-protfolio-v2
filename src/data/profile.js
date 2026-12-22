// Everything personal lives here. Edit this file to change the site's content.
import photo from '../assets/img/najmul.jpeg';

export const profile = {
  firstName: 'Najmul',
  lastName: 'Hassan Siyam',
  designation: 'Full Stack Developer',
  location: 'Dhaka, Bangladesh',
  photo,
  intro:
    'From the database schema to the last button state, I take products from idea to launch and keep them fast once real users arrive.',

  // Put your resume at public/resume.pdf (same file name) and both buttons work.
  resumeUrl: '/Najmul Hassan siyam full stack developer  cv.pdf',

  // TODO: paste your YouTube video ID (the part after watch?v=) or a full Google Drive /preview link.
  videoResume: {
    youtubeId: '',
    driveUrl: 'https://drive.google.com/file/d/1NQbGj-jWmJeLRVXZEapp1po5tAM09JVY/preview',
  },

  email: 'najmulsiyam20@gmail.com',
  phone: '+880 1743 299 919',
  phoneHref: 'tel:+8801743299919',
  whatsapp: 'https://wa.me/8801743299919',

  socials: [
    { label: 'GitHub', href: 'https://github.com/Whitey1234' },
    // TODO: replace with your LinkedIn profile URL
    { label: 'LinkedIn', href: 'www.linkedin.com/in/najmul-hassan-siyam' },
    { label: 'Facebook', href: 'https://www.facebook.com/najmul.hassan.571047' },
    { label: 'X', href: 'https://x.com/NajmulHassn_' },
  ],

  // About me.
  journey: [
    'I became curious about how websites worked when I was 16, so I started learning HTML, CSS and JavaScript. At first, fixing errors and turning what I had learned into working projects took patience, but each challenge made me want to understand more.',
    'During my Computer Science and Engineering studies, I kept building projects and grew interested in backend development, databases, APIs, authentication and application logic. Working on projects such as Bazarica and SocialBD helped me see how those parts come together in a complete application.',
    'After completing my BSc in Computer Science and Engineering in 2026, I continued focusing on Full Stack Development. I enjoy solving practical problems across frontend and backend, and I am always learning. If you would like to discuss my work or a potential opportunity, please get in touch through the Contact section.',
  ],
  enjoys: [
    'Building complete Full Stack applications',
    'Designing and developing REST APIs',
    'Database design and backend architecture',
    'Developing real-time features',
    'Solving complex technical problems',
    'Exploring new technologies and improving existing applications',
  ],
  hobbies: [
    { name: 'Technology Research', note: 'Exploring new technologies, developer tools and emerging innovations' },
    { name: 'Cricket', note: 'I enjoy playing cricket in my free time' },
    { name: 'Travelling', note: 'Exploring new places and experiencing different environments' },
  ],

  education: [
    {
      period: '2022 to 2026',
      degree: 'B.Sc. in Computer Science and Engineering',
      school: 'University of Global Village',
      details: [
        // 'CGPA 3.30 out of 4.00, Dean’s List',
        'Winner, University programming contest 2023',
        'Lead developer of the student portal project',
      ],
    },
  ],

  // Numbers shown at the top of the Experience section. TODO: make sure each one is true.
  // The technologies number is counted from skillGroups.js, so it stays correct by itself.
  stats: [
    { value: 1, suffix: '+', label: 'Year of experience' },
    { value: 25, suffix: '+', label: 'Projects shipped' },
    { value: 'tech', suffix: '+', label: 'Technologies' },
    { value: 40, suffix: '+', label: 'GitHub contributions' },
  ],

  // Jobs and freelance work, newest first.
  experience: [
    {
      period: '1+ Years',
      role: 'Full Stack Developer',
      org: 'Digital Fighter',
      overview: 'Developed Bazarica, a multi-vendor e-commerce platform with dedicated Admin, Vendor and User dashboards.',
      points: [
        'Implemented JWT-based authentication and role-based authorization for Admin, Vendor and User roles.',
        'Built RESTful APIs with Node.js, Express.js and MongoDB.',
        'Integrated Pathao and RedX courier APIs into the checkout and delivery workflow.',
        'Developed inventory, order and vendor management modules with sales analytics.',
      ],
      stack: ['Next.js', 'React.js', 'Redux Toolkit', 'Tailwind CSS', 'shadcn/ui', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Firebase', 'Cloudinary', 'Pathao API', 'RedX API'],
      project: { name: 'Bazarica – Multi-Vendor E-commerce Platform', href: 'https://bazarica.vercel.app/' },
    },
    {
      period: '2025 to present',
      role: 'Freelance Full Stack Developer',
      org: 'Self-employed, remote',
      points: [
        'Build and ship full-stack web apps with Next.js, Node.js and MongoDB, from database design to deployment.',
        'Integrate local services such as Pathao and RedX courier APIs into checkout and order flows.',
        'Add real-time features with Socket.IO: chat, notifications and live order status.',
        'Deploy and maintain apps on Vercel, Firebase and a Linux VPS with Docker.',
      ],
      stack: ['Next.js', 'Node.js', 'MongoDB', 'Socket.IO', 'Docker'],
    },
  ],
};
