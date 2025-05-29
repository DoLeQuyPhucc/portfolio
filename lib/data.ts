import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'phucdlq@gmail.com',

    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi PHUC DEV, I am reaching out to you because...',

    oldPortfolio: 'https://www.legacy.me.toinfinite.dev',
    upworkProfile: 'https://www.upwork.com/freelancers/PHUC DEV',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/PHUC DEV' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/PHUC DEV' },
    { name: 'facebook', url: 'https://www.facebook.com/PHUC DEV.2000' },
    { name: 'Old Version', url: GENERAL_INFO.oldPortfolio },
];

export const MY_STACK = {
    frontend: [
        {
            name: 'Javascript',
            icon: '/logo/js.png',
        },
        {
            name: 'Typescript',
            icon: '/logo/ts.png',
        },
        {
            name: 'React & RN',
            icon: '/logo/react.png',
        },
        {
            name: 'Next.js',
            icon: '/logo/next.png',
        },
        {
            name: 'Vue.js',
            icon: '/logo/vuejs.png',
        },
        {
            name: 'Redux',
            icon: '/logo/redux.png',
        },

        {
            name: 'Tailwind CSS',
            icon: '/logo/tailwind.png',
        },
        {
            name: 'Ant Design',
            icon: '/logo/antd.svg',
        },
        {
            name: 'Shadcn',
            icon: '/logo/shadcn-ui.png',
        },
        {
            name: 'MUI',
            icon: '/logo/mui.png',
        },
        {
            name: 'GSAP',
            icon: '/logo/gsap.png',
        },
        {
            name: 'Frammer Motion',
            icon: '/logo/framer-motion.png',
        },
        {
            name: 'SASS',
            icon: '/logo/sass.png',
        },
        {
            name: 'Bootstrap',
            icon: '/logo/bootstrap.svg',
        },
        {
            name: 'HTML',
            icon: '/logo/html.png',
        },
        {
            name: 'CSS',
            icon: '/logo/css.png',
        },
        {
            name: 'Zustand',
            icon: '/logo/zustand.png',
        },
    ],
    backend: [
        {
            name: 'Node.js',
            icon: '/logo/node.png',
        },
        {
            name: 'Nest.js',
            icon: '/logo/nest.svg',
        },
        {
            name: 'Express.js',
            icon: '/logo/express.png',
        },
    ],
    database: [
        {
            name: 'PostgreSQL',
            icon: '/logo/postgreSQL.png',
        },
        {
            name: 'MongoDB',
            icon: '/logo/mongodb.svg',
        },
    ],
    tools: [
        {
            name: 'Git',
            icon: '/logo/git.png',
        },
        {
            name: 'Docker',
            icon: '/logo/docker.svg',
        },
        {
            name: 'AWS',
            icon: '/logo/aws.png',
        },
        {
            name: 'n8n',
            icon: '/logo/n8n.png',
        },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Exchange Gift System',
        slug: 'exchange-gift-system',
        liveUrl:
            'https://play.google.com/store/apps/details?id=com.phucdeptrai0508.giftexchangesystemmo&pcampaignid=web_share',
        year: 2025,
        description: `
      EGS is an app that enables safe, easy donation and exchange of unused items, promoting reuse,
environmental protection, and community sharing. <br/> <br/>
      
      Key Features:<br/>
      <ul>
        <li>🛠️ Easy Access To Items: Users can find items on the home interface and search bar</li>
        <li>📱 Fully Responsive: Optimized for all device sizes</li>
        <li>✍️ User-friendly Administration Page: Admin can manage items, users, item categories and statistics of the entire system</li>
        <li>🤖 Using AI: The system uses AI to detect inappropriate images or words in posts</li>
        <li>⚡ Easily Get Notified: Users can receive notifications like request, requester has arrived and 1 call coming from transaction</li>
      </ul><br/>
      
      Technical Highlights:
      <ul>
        <li>Real-time calling through Agora</li>
        <li>Easy to navigate through the Goong.io platform map</li>
        <li>Developed reusable UI components with shadcn for design consistency</li>
        <li>Use auto loading when scrolling to avoid overloading when data is too much</li>
        <li>Use Zustand to manage the state of the app</li>
      </ul>
      `,
        role: `
      Frontend Developer <br/>
      <ul>
        <li>✅ Frontend: Built all UI components using Tailwind CSS, Shadcn UI and React Native using Expo</li>
        <li>🔄 State Management: Implemented client-side data fetching and caching</li>
        <li>🧩 Third-Party Integration: Added Agora and Goong.io for real-time calling and map</li>
        <li>🔍 Performance Optimization: Used auto loading when scrolling to avoid overloading when data is too much</li>
      </ul>
      `,
        techStack: [
            'React Native',
            'React',
            'Tailwind CSS',
            'Shadcn UI',
            'Expo',
            'Netlify',
            'Cloudinary',
            'Agora',
            'Goong.io',
        ],
        thumbnail: '/projects/thumbnail/egs-system.webp',
        longThumbnail: '/projects/long/egs-system.webp',
        images: [
            '/projects/images/egs-system-1.png',
            '/projects/images/egs-system-2.png',
            '/projects/images/egs-system-3.png',
            '/projects/images/egs-system-4.png',
            '/projects/images/egs-system-5.png',
        ],
    },
    {
        title: 'LoPhim',
        slug: 'lo-phim',
        techStack: ['Vue.js', 'Tailwind CSS', 'Firebase'],
        thumbnail: '/projects/thumbnail/lophim.png',
        longThumbnail: '/projects/long/epikcart.jpg',
        images: [
            '/projects/images/epikcart-1.png',
            '/projects/images/epikcart-2.png',
            '/projects/images/epikcart-3.png',
            '/projects/images/epikcart-4.png',
            '/projects/images/epikcart-5.png',
        ],
        liveUrl: 'https://demo.epikcart.siphertech.com/',
        year: 2023,
        description: `Epikcart is a feature-rich, scalable e-commerce platform tailored for large businesses. It features dynamic product filtering, multi-language support with RTL, advanced inventory management, order tracking, and refund systems, offering a comprehensive solution for multi-vendor operations.`,
        role: `As the frontend developer in a team of five, I: <br/>
        - Built the frontend from scratch using React, Redux, RTK Query, and Tailwind CSS.<br/>
        - Developed dynamic filtering logic for the product search page with admin-configurable parameters.<br/>
        - Integrated multi-language support with React i18n, including RTL handling.<br/>
        - Delivered a responsive, user-friendly interface in collaboration with the UI/UX designer.`,
    },
    {
        title: 'FPT Academic Blog',
        slug: 'fpt-academic-blog',
        techStack: ['React', 'Framer Motion', 'MUI'],
        thumbnail: '/projects/thumbnail/academicblog.png',
        longThumbnail: '/projects/long/resume-roaster.jpg',
        images: [
            '/projects/images/resume-roaster-1.png',
            '/projects/images/resume-roaster-2.png',
            '/projects/images/resume-roaster-3.png',
        ],
        liveUrl: 'https://resume-roaster.vercel.app/',
        year: 2023,
        description:
            'Resume Roaster is a web application designed to provide tailored resume feedback and professional writing services. Built with Next.js, PostgreSQL, Prisma, and Tailwind CSS, it integrates GPT-4 for AI-powered recommendations. The platform also includes peer-to-peer reviews with a points-based system, fostering a collaborative and engaging experience. Targeting freshers, experienced professionals, and programmers, it helps optimize resumes for job-specific success.',
        role: `As the sole developer and business owner, I:<br/>
        - Designed and developed the platform end-to-end using Next.js, PostgreSQL, Prisma, and Tailwind CSS.<br/>
        - Integrated GPT-4 for AI-driven feedback and insights.<br/>
        - Implemented complex SQL queries, including one to identify the top two resumes based on user points.`,
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'Frontend Developer (Freelance)',
        company: 'Enterprise REVA',
        duration: 'Nov 2024 - Present',
    },
    {
        title: 'Frontend Developer (Intern)',
        company: 'FPT Software',
        duration: 'Jan 2024 - May 2024',
    },
];
