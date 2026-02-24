document.addEventListener('DOMContentLoaded', () => {
    // Project Data with Problem, Solution, and Tools Used headings
    const projectData = {
        'tictactoe': {
            title: 'Tic Tac Toe (Java Full Stack)',
            problem: 'The need to build an interactive web-based game that strengthens logical thinking and demonstrates full stack development skills with real-time game state handling.',
            solution: 'Developing a responsive Java full stack application with backend game logic, winner detection algorithm, and dynamic UI updates.',
            tools: 'VS Code, Java, HTML, CSS, Bootstrap.'
        },
        'transport': {
            title: 'Transport Management System',
            problem: 'Transport organizations struggling to manage drivers and vehicles efficiently, where admins need the ability to add, update, and delete driver and vehicle records in a structured system.',
            solution: 'Building a full stack CRUD-based management system with secure admin access, organized database schema, and user-friendly interface for managing transport data.',
            tools: 'VS Code and MySQL Workbench for database management.'
        },
        'donor': {
            title: 'Donor Tracker (React + Node.js)',
            problem: 'Hospitals facing difficulty in finding immediate blood donors during emergencies, and patients needing a faster way to request specific blood groups.',
            solution: 'Developing a full stack application where users can register as donors, patients can request blood by providing hospital name and patient details, and admins can view donor and patient information and approve or reject requests efficiently.',
            tools: 'VS Code and MongoDB for database management.'
        },
        'ai-tracker': {
            title: 'AI-Based Job Application Tracker',
            problem: 'Job seekers applying to multiple companies but forgetting application status, interview rounds, and lacking clarity about whether their skills match job requirements.',
            solution: 'Building a full stack application that tracks job applications, automatically sends reminder emails for follow-ups, provides AI-based skill quizzes, and uses a machine learning model to predict missing skills based on user skills and quiz scores, integrated with Gemini API for AI features.',
            tools: 'VS Code, MongoDB for database, and Gemini API for AI integration.'
        }
    };

    // Case Study Overlay Handling
    const overlay = document.getElementById('cs-overlay');
    const projectCards = document.querySelectorAll('.project-card');
    const closeBtn = document.getElementById('close-cs');
    const backBtn = document.querySelector('.back-btn');

    const csTitle = document.getElementById('cs-title');
    const csProblem = document.getElementById('cs-problem');
    const csSolution = document.getElementById('cs-solution');
    const csTools = document.getElementById('cs-tools');

    const openCaseStudy = (projectId) => {
        const data = projectData[projectId];
        if (data) {
            csTitle.textContent = data.title;
            csProblem.textContent = data.problem;
            csSolution.textContent = data.solution;
            csTools.textContent = data.tools;

            overlay.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent scroll
        }
    };

    const closeCaseStudy = () => {
        overlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project');
            openCaseStudy(projectId);
        });
    });

    closeBtn.addEventListener('click', closeCaseStudy);
    backBtn.addEventListener('click', closeCaseStudy);

    // Certificate Modal Handling
    const certModal = document.getElementById('cert-modal');
    const certModalImg = document.getElementById('cert-modal-img');
    const certModalCaption = document.getElementById('cert-modal-caption');
    const certTriggers = document.querySelectorAll('.cert-trigger');
    const certClose = document.querySelector('.cert-modal-close');

    const openCert = (imgSrc, caption) => {
        certModalImg.src = imgSrc;
        certModalCaption.textContent = caption;
        certModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeCert = () => {
        certModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    certTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const imgSrc = trigger.getAttribute('data-cert-img');
            const caption = trigger.querySelector('div > div:first-child').textContent;
            openCert(imgSrc, caption);
        });
    });

    certClose.addEventListener('click', closeCert);
    certModal.addEventListener('click', (e) => {
        if (e.target === certModal) closeCert();
    });

    // Close all modals on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCaseStudy();
            closeCert();
        }
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
