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
    driveUrl: '',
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
    'I did not start coding with a career plan. Around age 16, I became curious about how websites worked and how people built things others could open in a browser. That curiosity led me to HTML, CSS and JavaScript. Learning the basics was one thing; getting them to work in a project was another. I spent time tracing small bugs and figuring out why the result differed from what I expected. Those challenges made me more curious, not less.',
    'During my Computer Science and Engineering studies, I kept learning and building projects. I became interested in the parts behind the interface too, including backend development, databases, APIs, authentication and application logic. Projects such as Bazarica and SocialBD gave me practical opportunities to bring different parts of an application together and work through problems as they came up.',
    'I completed my BSc in Computer Science and Engineering in 2026 and continue to focus on Full Stack Development. I enjoy taking an idea, breaking it into smaller problems and patiently working towards a solution. I am still learning, but the curiosity that got me started at 16 is still part of how I approach development. If you would like to talk about my work or a potential opportunity, please get in touch through the Contact section.',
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
