export const roadmaps = [
    {
        id: 'frontend',
        title: 'Frontend Development',
        description: 'Master the art of building user interfaces with React, CSS, and modern tools.',
        icon: 'Layout',
        levels: [
            {
                id: 'l1',
                title: 'Level 1: The Basics',
                topics: ['HTML5 Semantic Structure', 'CSS Box Model & Flexbox', 'JavaScript Fundamentals', 'DOM Manipulation']
            },
            {
                id: 'l2',
                title: 'Level 2: Modern Frontend',
                topics: ['React Hooks & Components', 'State Management (Redux/Zustand)', 'Tailwind CSS / Styled Components', 'API Integration']
            },
            {
                id: 'l3',
                title: 'Level 3: Advanced Concepts',
                topics: ['Performance Optimization', 'Server Side Rendering (Next.js)', 'Testing (Jest/Cypress)', 'Web Accessibility']
            }
        ]
    },
    {
        id: 'backend',
        title: 'Backend Development',
        description: 'Build robust server-side applications, APIs, and manage databases.',
        icon: 'Server',
        levels: [
            {
                id: 'l1',
                title: 'Level 1: Server Basics',
                topics: ['Node.js Runtime', 'Express.js Framework', 'RESTful API Design', 'Basic Authentication']
            },
            {
                id: 'l2',
                title: 'Level 2: Databases & Auth',
                topics: ['PostgreSQL / MongoDB', 'ORM (Prisma/Mongoose)', 'JWT & OAuth', 'Docker Basics']
            },
            {
                id: 'l3',
                title: 'Level 3: Scalability',
                topics: ['Microservices Architecture', 'Caching (Redis)', 'Message Queues (RabbitMQ)', 'CI/CD Pipelines']
            }
        ]
    },
    {
        id: 'ai-ml',
        title: 'AI & Machine Learning',
        description: 'Dive into the world of artificial intelligence, data science, and neural networks.',
        icon: 'Brain',
        levels: [
            {
                id: 'l1',
                title: 'Level 1: Python & Math',
                topics: ['Python Programming', 'NumPy & Pandas', 'Linear Algebra Basics', 'Data Visualization']
            },
            {
                id: 'l2',
                title: 'Level 2: Machine Learning',
                topics: ['Scikit-Learn', 'Supervised Learning', 'Unsupervised Learning', 'Model Evaluation']
            },
            {
                id: 'l3',
                title: 'Level 3: Deep Learning',
                topics: ['Neural Networks', 'TensorFlow / PyTorch', 'NLP & Computer Vision', 'Model Deployment']
            }
        ]
    }
];
