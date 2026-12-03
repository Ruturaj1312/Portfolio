import profilePhoto from '../assets/images/ruturaj-profile.jpg';

export const personalData = {
  name: 'Ruturaj Bhandari',
  initials: 'RB',
  designation: 'Software Developer',
  professionalTitle: 'Full Stack Developer | MERN Stack Developer',
  experienceDuration: '1+ Years',
  experienceBadge: '1+ Years Experience',
  currentCompany: 'SoftGrid Info Pvt. Ltd.',
  joiningDate: 'September 2025',
  employmentStatus: 'Present',
  location: 'Maharashtra, India',
  email: 'ruturaj3897@gmail.com',
  phone: '+91 9325716859',
  github: 'https://github.com/Ruturaj1312',
  linkedin: 'https://linkedin.com/in/ruturaj-bhandari/',
  resumePath: '/resume/Ruturaj-Bhandari-Resume.pdf',
  resumeFileName: 'Ruturaj-Bhandari-Resume.pdf',
  // Replace `src/assets/images/ruturaj-profile.jpg` or update the import above to swap the profile photo.
  profileImage: profilePhoto,
  hero: {
    greeting: "Hi, I'm Ruturaj Bhandari.",
    headline: 'Full Stack Developer building modern, scalable and user-focused web applications.',
    supportingText:
      'Software Developer with 1+ years of experience building full-stack applications using React.js, Node.js, Express.js and MongoDB.',
    highlights: [
      '1+ Years Experience',
      'MERN Stack Development',
      'Enterprise Application Development',
    ],
  },
  about: {
    eyebrow: 'About Me',
    title: 'Engineering reliable full-stack systems from database schema to admin interface.',
    paragraphs: [
      "I'm Ruturaj Bhandari, a Software Developer currently working at SoftGrid Info Pvt. Ltd. with 1+ years of hands-on experience building production web applications across the MERN stack.",
      'On the frontend, I build responsive, component-driven interfaces with React.js, JavaScript, Tailwind CSS, and Ant Design, managing complex application state and server caching cleanly through Redux Toolkit and RTK Query.',
      'On the backend, I design and maintain RESTful APIs using Node.js and Express.js backed by MongoDB and Mongoose. My work regularly involves implementing JWT authentication, Role-Based Access Control (RBAC) across multi-role admin systems, and real-time event workflows powered by Socket.IO.',
      'Day to day, I focus on developing enterprise management modules—from multi-module delivery operations to academic ERP systems—writing maintainable code, debugging production workflows, and collaborating closely with cross-functional teams.',
    ],
    focusAreas: [
      {
        title: 'React.js & UI Architecture',
        description:
          'Modular, responsive admin dashboards and public portals built with React.js, Tailwind CSS, and customized Ant Design.',
      },
      {
        title: 'Node.js, Express & MongoDB',
        description:
          'Structured REST APIs, Mongoose schemas, validation middleware, and aggregation pipelines for analytics and reporting.',
      },
      {
        title: 'State & Real-Time Data',
        description:
          'Predictable client state and API caching with Redux Toolkit & RTK Query alongside live Socket.IO event synchronization.',
      },
      {
        title: 'Security & Enterprise Modules',
        description:
          'JWT authentication, granular Role-Based Access Control (RBAC), protected routes, and scalable business workflows.',
      },
    ],
  },
  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
};
