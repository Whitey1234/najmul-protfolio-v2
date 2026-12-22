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
    'I became curious about how websites work when I was 16, so I started exploring HTML, CSS and JavaScript. Seeing a page take shape from code made me want to keep learning.',
    'When I entered university, I continued learning web development and began building practical projects. Over time, I moved beyond frontend work and explored backend technologies, databases, APIs and application architecture.',
    'After completing my BSc in Computer Science and Engineering, I kept building on those skills and gradually grew into a Full Stack Developer.',
    'Today, I enjoy working across the stack: building complete web applications, designing APIs, working with databases and solving real-world technical problems. I am curious, self-motivated and always looking for ways to learn and improve.',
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
        'CGPA 3.30 out of 4.00, Dean’s List',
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
