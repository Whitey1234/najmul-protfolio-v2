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
  resumeUrl: '/resume.pdf',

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
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/najmul.hassan.571047' },
    { label: 'X', href: 'https://x.com/NajmulHassn_' },
  ],

  // About me. TODO: rewrite in your own words; the hobbies below are placeholders.
  journey: [
    'I wrote my first HTML page in my first year of Computer Science at University of Global Village. It was a plain page with a table and a background colour, and I was hooked on the idea that something I typed could be opened by anyone.',
    'JavaScript and React came next, then Node.js and MongoDB once I wanted my apps to remember things. My early projects were assignments: a tutor booking site, a recipe book, a payments dashboard. Each one taught me something the last one got wrong.',
    'Today I work across the stack with Next.js, Node.js, MongoDB and Socket.IO. I have built a multi-vendor marketplace with Pathao and RedX delivery, a social network with live chat, and an OCR tool that reads passports.',
    'I also work outside JavaScript: Python with FastAPI and PHP for APIs, .NET, PostgreSQL and Supabase for data, Flutter for mobile apps, Electron for desktop apps, and Docker to ship them the same way everywhere.',
  ],
  enjoys: [
    'Turning a messy requirement into a clear data model before writing any UI',
    'Real-time features: chat, notifications, live order status',
    'Products for Bangladeshi users, with local couriers, payments and Bangla content',
  ],
  hobbies: [
    { name: 'Cricket', note: 'Weekend tape-ball matches with friends' },
    { name: 'Travel', note: 'Short trips outside Dhaka whenever I get the chance' },
    { name: 'Reading', note: 'Tech blogs, and history books when I need a break from screens' },
  ],

  education: [
    {
      period: '2022 to 2026',
      degree: 'B.Sc. in Computer Science and Engineering',
      school: 'University of Global Village',
      details: [
        'CGPA 3.80 out of 4.00, Dean’s List',
        'Winner, University Hackathon 2023',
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

  // Jobs and freelance work, newest first. TODO: replace with your real work history.
  experience: [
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
