import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'phucdlq@gmail.com',

    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi Do Le Quy Phuc, I am reaching out to you because...',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/DoLeQuyPhucc' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/dolequyphuc/' },
    { name: 'facebook', url: 'https://www.facebook.com/phuc.do.5823/' },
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
        {
            name: 'Figma',
            icon: '/logo/figma.png',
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
        <li>Each transaction will have a separate QR code, users will scan this code to authenticate the transaction</li>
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
            'Axios',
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
        techStack: [
            'Vue.js',
            'Tailwind CSS',
            'Axios',
            'Firebase',
            'Shadcn UI',
            'Vercel',
            'Font Awesome',
            'Pinia',
        ],
        thumbnail: '/projects/thumbnail/lophim.png',
        longThumbnail: '/projects/long/lophim.jpg',
        images: [
            '/projects/images/lophim-1.png',
            '/projects/images/lophim-2.png',
            '/projects/images/lophim-3.png',
            '/projects/images/lophim-4.png',
            '/projects/images/lophim-5.png',
            '/projects/images/lophim-6.png',
        ],
        liveUrl: 'https://vue-project-phi-five.vercel.app/',
        year: 2025,
        description: `Online movie site with tens of thousands of movies, updated daily with new movies`,
        role: `As the frontend developer, I: <br/>
        - Built the frontend from scratch using Vue.js, Shadcn UI, and Tailwind CSS<br/>
        - Make API calls to get data from 3rd parties<br/>
        - Use Pinia to manage the state of the app<br/>
        - Apply Lazy loading to reduce data loading time<br/>
        - Delivered a responsive, user-friendly interface in collaboration with the UI/UX designer`,
    },
    {
        title: 'FPT Academic Blog',
        slug: 'fpt-academic-blog',
        techStack: ['React', 'Framer Motion', 'MUI'],
        thumbnail: '/projects/thumbnail/academicblog.png',
        longThumbnail: '/projects/long/academicblog.png',
        images: [
            '/projects/images/academicblog-1.png',
            '/projects/images/academicblog-2.png',
            '/projects/images/academicblog-3.png',
            '/projects/images/academicblog-4.png',
            '/projects/images/academicblog-5.png',
            '/projects/images/academicblog-6.png',
        ],
        liveUrl: 'https://github.com/DanhYeuLapTrinh/fpt-academic-blog-ui.git',
        year: 2023,
        description:
            'The "Academic Blog at FPTU" project is envisioned to create a dynamic online platform that caters to the needs of students and lecturers at FPT University',
        role: `As the sole developer I:<br/>
        - Design on Figma and build on the drawing using ReactJs, MUI<br/>
        - Use Infinite Loading to continuously load new data as the user scrolls down the page or list<br/>
        - Users can comment and vote on academic articles<br/>
        - Use the TinyMCE text editor to make posting convenient and easy<br/>
        - Easy to use website for administrators`,
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'Frontend Developer',
        company: 'BMD Solutions',
        duration: 'Aug 2025 - Present',
    },
    {
        title: 'Frontend Developer (Freelance)',
        company: 'Enterprise REVA',
        duration: 'Nov 2024 - Jun 2025',
    },
    {
        title: 'Frontend Developer (Intern)',
        company: 'FPT Software',
        duration: 'Jan 2024 - May 2024',
    },
];
