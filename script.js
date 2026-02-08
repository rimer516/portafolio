// ===== DOM Elements =====
const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.getElementById('theme-toggle');
const backToTopBtn = document.getElementById('back-to-top');
const contactForm = document.getElementById('contact-form');
const copyEmailBtn = document.getElementById('copy-email');
const emailLink = document.getElementById('email-link');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const socialButtons = document.querySelector('.social-buttons');
const contactSection = document.getElementById('contact');
const experienceSection = document.getElementById('experience');
const aiChatBtn = document.getElementById('ai-chat-btn');
const aiChatModal = document.getElementById('ai-chat-modal');
const closeModernChatgpt = document.getElementById('close-modern-chatgpt');
const modernInput = document.getElementById('modern-input');
const modernSendBtn = document.getElementById('modern-send-btn');
const modernMessages = document.getElementById('modern-messages');
const modernWelcome = document.getElementById('modern-welcome');
const suggestionCards = document.querySelectorAll('.suggestion-card');
const modernNewChat = document.getElementById('modern-new-chat');
const clearConversations = document.getElementById('clear-conversations');
const modernChatHistory = document.getElementById('modern-chat-history');
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const modelSelect = document.getElementById('model-select');

// ===== Theme Management =====
const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
};

const toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
};

const updateThemeIcon = (theme) => {
    const icon = themeToggle.querySelector('.theme-icon');
    icon.textContent = theme === 'light' ? '🌙' : '☀️';
};

// ===== Navigation =====
const toggleMobileMenu = () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    // Prevent body scroll when menu is open
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
};

const closeMobileMenu = () => {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    document.body.style.overflow = '';
};

const animateSocialCards = () => {
    const socialCards = document.querySelectorAll('.social-card');

    // Resetear animaciones anteriores
    socialCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.8s ease';
    });

    // Animar cada tarjeta con 1 segundo de delay
    socialCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 1000); // 1 segundo entre cada tarjeta (WhatsApp primero)
    });
};

const handleNavClick = (e) => {
    e.preventDefault();
    const targetId = e.target.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        closeMobileMenu();

        // Si es la sección de contacto, activar animación de redes sociales
        if (targetId === 'contact') {
            setTimeout(() => {
                animateSocialCards();
            }, 500); // Pequeño delay para asegurar que la sección sea visible
        }

        // Si es la sección de inicio (hero), activar animación de textos
        if (targetId === 'hero') {
            setTimeout(() => {
                animateHeroWithGSAP();
            }, 800); // Delay para esperar a que el scroll termine
        }

        // Si es la sección de habilidades, activar animación secuencial
        if (targetId === 'skills') {
            setTimeout(() => {
                animateSkillsWithGSAP();
            }, 800); // Delay para esperar a que el scroll termine
        }
    }
};

// ===== Header Scroll Effect =====
const handleHeaderScroll = () => {
    if (window.scrollY > 100) {
        header.style.boxShadow = 'var(--shadow-md)';
        header.style.background = 'var(--bg-color)';
    } else {
        header.style.boxShadow = 'none';
        header.style.background = 'var(--bg-color)';
    }

    // Hide/show social buttons based on scroll position
    if (socialButtons && (contactSection || experienceSection)) {
        let hideSectionTop = Infinity;

        // Find the earliest section to hide at (experience or contact)
        if (experienceSection) {
            hideSectionTop = Math.min(hideSectionTop, experienceSection.offsetTop - 200);
        }
        if (contactSection) {
            hideSectionTop = Math.min(hideSectionTop, contactSection.offsetTop - 200);
        }

        const scrollPosition = window.scrollY;

        if (scrollPosition >= hideSectionTop && hideSectionTop !== Infinity) {
            socialButtons.classList.add('hidden');
        } else {
            socialButtons.classList.remove('hidden');
        }
    }
};

// ===== Back to Top Button =====
const handleBackToTop = () => {
    const scrollY = window.scrollY;

    if (backToTopBtn) {
        if (scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }
};

const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};

// ===== Intersection Observer for Animations =====
const initScrollAnimations = () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');

                // Reset and trigger text animation for about section
                if (entry.target.classList.contains('about-text')) {
                    animateAboutWithGSAP();
                }

                // Trigger text animation for hero section when scrolling to it
                if (entry.target.classList.contains('hero-text')) {
                    animateHeroWithGSAP();
                }



                // Animate service cards one by one
                if (entry.target.classList.contains('services-grid')) {
                    animateServicesWithGSAP();
                }

                // Animate skill columns sequentially: languages -> frameworks -> databases
                if (entry.target.classList.contains('skills-columns')) {
                    animateSkillsWithGSAP();
                }

                // Animate project cards
                if (entry.target.classList.contains('projects-grid')) {
                    const projectCards = entry.target.querySelectorAll('.project-card');

                    // Ocultar todas las cards inicialmente
                    projectCards.forEach((card, index) => {
                        card.style.animation = 'none';
                        card.style.opacity = '0';
                        card.style.visibility = 'hidden';
                        card.style.transform = 'translateY(50px)';
                        card.offsetHeight; // Trigger reflow
                    });

                    // Mostrar cada card una por una
                    projectCards.forEach((card, index) => {
                        setTimeout(() => {
                            console.log(`Animando project card ${index + 1}`);
                            card.style.visibility = 'visible';
                            card.style.animation = `slideUpProject 0.8s ease forwards`;
                        }, index * 800); // 800ms delay entre cada card
                    });
                }

                // Animate social cards in contact section
                if (entry.target.classList.contains('social-hub')) {
                    const socialCards = entry.target.querySelectorAll('.social-card');
                    socialCards.forEach((card, index) => {
                        card.style.animation = 'none';
                        card.offsetHeight; // Trigger reflow
                        card.style.animation = `slideUpSocial 0.8s ease forwards`;
                        card.style.animationDelay = `${index * 0.2}s`;
                    });
                }

            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // Also observe the about-text, hero-text, services-grid, skills-columns, projects-grid, timeline and social-hub specifically
    document.querySelectorAll('.about-text, .hero-text, .services-grid, .skills-columns, .projects-grid, .timeline, .social-hub').forEach(el => {
        observer.observe(el);
    });

    // Reset timeline animation on scroll to viewport
    const resetTimelineAnimation = () => {
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach((item, index) => {
            item.style.animation = 'none';
            item.style.opacity = '0';
        });
    };
};

// ===== Project Filter =====
const filterProjects = (filter) => {
    projectCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
            card.classList.remove('hidden');
            card.style.animation = 'fadeIn 0.5s ease forwards';
        } else {
            card.classList.add('hidden');
        }
    });

    // Update active button
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-filter') === filter) {
            btn.classList.add('active');
        }
    });
};

// ===== Contact Form =====
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

const handleContactSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const message = formData.get('message').trim();

    // Validation
    let isValid = true;
    let errorMessage = '';

    if (!name) {
        errorMessage = 'Por favor, ingresa tu nombre.';
        isValid = false;
    } else if (!email) {
        errorMessage = 'Por favor, ingresa tu correo electrónico.';
        isValid = false;
    } else if (!validateEmail(email)) {
        errorMessage = 'Por favor, ingresa un correo electrónico válido.';
        isValid = false;
    } else if (!message) {
        errorMessage = 'Por favor, ingresa tu mensaje.';
        isValid = false;
    } else if (message.length < 10) {
        errorMessage = 'El mensaje debe tener al menos 10 caracteres.';
        isValid = false;
    }

    if (!isValid) {
        showNotification(errorMessage, 'error');
        return;
    }

    // Simulate form submission
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;

    setTimeout(() => {
        showNotification('¡Mensaje enviado con éxito! Te responderé pronto.', 'success');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
};

// ===== Modern ChatGPT Style Functionality =====
const openModernChatGpt = () => {
    aiChatModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (!modernWelcome.classList.contains('hidden')) {
        setTimeout(() => modernInput.focus(), 300);
    }
};

const closeModernChatGptModal = () => {
    aiChatModal.classList.remove('active');
    document.body.style.overflow = '';
};

const startNewModernChat = () => {
    // Reset to welcome screen
    modernWelcome.classList.remove('hidden');
    modernMessages.classList.add('hidden');
    modernMessages.innerHTML = `
        <div class="message-group">
            <div class="message assistant-message">
                <div class="message-avatar chatgpt-avatar">
                    <img src="https://chat.openai.com/favicon.ico" alt="ChatGPT" />
                </div>
                <div class="message-content">
                    <p>¡Hola! Soy el asistente de Rimer Cadima, powered by ChatGPT. Puedo ayudarte con información sobre sus servicios profesionales de desarrollo de software, proyectos destacados, experiencia técnica y formas de contacto. ¿Qué te gustaría saber sobre Rimer Cadima hoy?</p>
                </div>
            </div>
        </div>
    `;
    modernInput.value = '';
    modernInput.focus();
};

const showModernMessageArea = () => {
    modernWelcome.classList.add('hidden');
    modernMessages.classList.remove('hidden');
};

const addModernMessage = (message, isUser = false) => {
    if (!modernMessages) {
        console.error('modernMessages element not found');
        return;
    }

    showModernMessageArea();

    // Find or create message group
    let messageGroup = modernMessages.querySelector('.message-group:last-child');
    if (!messageGroup || (!isUser && messageGroup.querySelector('.user-message'))) {
        messageGroup = document.createElement('div');
        messageGroup.className = 'message-group';
        modernMessages.appendChild(messageGroup);
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'assistant-message'}`;

    if (!isUser) {
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar chatgpt-avatar';
        avatar.innerHTML = `
            <img src="https://chat.openai.com/favicon.ico" alt="ChatGPT" />
        `;
        messageDiv.appendChild(avatar);
    }

    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.innerHTML = `<p>${message}</p>`;

    messageDiv.appendChild(messageContent);
    messageGroup.appendChild(messageDiv);
    modernMessages.scrollTop = modernMessages.scrollHeight;
};

const addModernChatToHistory = (title) => {
    const historyItem = document.createElement('div');
    historyItem.className = 'chat-history-item';
    historyItem.innerHTML = `
        <div class="history-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2 12C2 6.48 6.48 2 12 2s10 4.48 10 10-4.48 10-10 10S2 17.52 2 12z"/>
            </svg>
        </div>
        <span class="history-title">${title}</span>
    `;

    historyItem.addEventListener('click', () => {
        // Remove active from all items
        document.querySelectorAll('.chat-history-item').forEach(item => {
            item.classList.remove('active');
        });
        historyItem.classList.add('active');
        startNewModernChat();
    });

    modernChatHistory.appendChild(historyItem);
};

const generateAiResponse = async (userMessage) => {
    // Simulated AI responses - replace with actual API call
    const responses = [
        "Soy el asistente virtual de Rimer. Él está especializado en desarrollo de software y puede ayudarte con proyectos web y móviles.",
        "Rimer tiene experiencia en tecnologías como React, Vue.js, Flutter, Node.js y bases de datos como MySQL y MongoDB.",
        "Para contactar directamente con Rimer, puedes usar los botones de redes sociales o enviar un mensaje a través de la sección de contacto.",
        "Rimer ofrece servicios de desarrollo web, aplicaciones móviles, administración de bases de datos y más.",
        "Puedes ver los proyectos de Rimer en la sección de Proyectos de su portafolio."
    ];

    // Simple keyword-based responses
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('hola') || lowerMessage.includes('hi')) {
        return "¡Hola! Soy el asistente virtual de Rimer. ¿En qué puedo ayudarte hoy?";
    } else if (lowerMessage.includes('proyecto')) {
        return "Rimer ha trabajado en diversos proyectos como sistemas de hospedaje, repositorios institucionales y sistemas de farmacia. Puedes ver más detalles en la sección de Proyectos.";
    } else if (lowerMessage.includes('contacto') || lowerMessage.includes('contactar')) {
        return "Puedes contactar a Rimer través de WhatsApp, Telegram, Facebook, Instagram, LinkedIn o su correo electrónico. Todos los enlaces están en la sección de contacto.";
    } else if (lowerMessage.includes('servicio')) {
        return "Rimer ofrece servicios de desarrollo web, aplicaciones móviles, administración de bases de datos, administración de redes e infraestructura y servidores.";
    } else if (lowerMessage.includes('habilidad') || lowerMessage.includes('tecnología')) {
        return "Rimer domina tecnologías como TypeScript, PHP, Python, Dart, Vue.js, Angular, Flutter, React Native, MySQL, SQL Server, Firebase y MongoDB.";
    } else if (lowerMessage.includes('precio') || lowerMessage.includes('costo')) {
        return "Para obtener información sobre precios y cotizaciones, te recomiendo contactar directamente con Rimer a través de WhatsApp o su correo electrónico para discutir los detalles de tu proyecto.";
    } else {
        return responses[Math.floor(Math.random() * responses.length)];
    }
};

const handleModernMessageSend = async () => {
    if (!modernInput || !modernMessages) {
        console.error('Required elements not found');
        return;
    }

    const message = modernInput.value.trim();

    if (!message) return;

    // Add user message
    addModernMessage(message, true);
    modernInput.value = '';
    modernInput.style.height = 'auto';

    // Add to chat history if it's the first message
    const messageGroups = modernMessages.querySelectorAll('.message-group');
    if (messageGroups.length === 2) {
        addModernChatToHistory(message.substring(0, 30) + '...');
    }

    // Show typing indicator
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message assistant-message typing';
    typingDiv.innerHTML = `
        <div class="message-avatar chatgpt-avatar">
            <img src="https://chat.openai.com/favicon.ico" alt="ChatGPT" />
        </div>
        <div class="message-content">
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;

    let messageGroup = modernMessages.querySelector('.message-group:last-child');
    if (!messageGroup) {
        messageGroup = document.createElement('div');
        messageGroup.className = 'message-group';
        modernMessages.appendChild(messageGroup);
    }

    messageGroup.appendChild(typingDiv);
    modernMessages.scrollTop = modernMessages.scrollHeight;

    // Generate and add AI response
    setTimeout(async () => {
        if (modernMessages.contains(typingDiv)) {
            modernMessages.removeChild(typingDiv);
        }
        const aiResponse = await generateModernChatResponse(message);
        addModernMessage(aiResponse);
    }, 1500);
};

const handleSuggestionCard = (prompt) => {
    if (modernInput) {
        modernInput.value = prompt;
        setTimeout(() => {
            handleModernMessageSend();
        }, 100);
    }
};

const generateModernChatResponse = async (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    // Debug para ver si se llama la función
    console.log('IA received message:', userMessage);

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hola') || lowerMessage.includes('hey')) {
        return "¡Hola! Soy el asistente de Rimer Cadima, especializado en proporcionar información sobre sus servicios de desarrollo de software, experiencia profesional, proyectos destacados y formas de contacto. ¿Sobre qué aspecto específico te gustaría saber más?";
    } else if (lowerMessage.includes('background') || lowerMessage.includes('about') || lowerMessage.includes('who is') || lowerMessage.includes('quién es') || lowerMessage.includes('sobre ti')) {
        return "Rimer Cadima Fernández es Ingeniero en Sistemas Informáticos con más de 4 años de experiencia profesional. Se especializa en crear soluciones digitales excepcionales, actualmente enfocado en construir aplicaciones web y móviles accesibles, escalables y de alto rendimiento, con atención a la calidad del código y la experiencia del usuario. Su experiencia abarca frontend, backend, desarrollo móvil, administración de bases de datos e infraestructura en la nube.";
    } else if (lowerMessage.includes('service') || lowerMessage.includes('offer') || lowerMessage.includes('servicio') || lowerMessage.includes('ofrece')) {
        return "Rimer ofrece servicios integrales de tecnología: 🌐 **Desarrollo Web** - Sitios y aplicaciones web modernas, responsivas y optimizadas con React, Vue.js, Angular | 📱 **Desarrollo Móvil** - Apps nativas e híbridas iOS/Android con React Native, Flutter | 💻 **Soluciones Full-Stack** - APIs, microservicios, sistemas empresariales con Node.js, PHP, Python | 🗄️ **Administración de Bases de Datos** - MySQL, PostgreSQL, MongoDB, Firebase, SQL Server | ☁️ **Infraestructura Cloud** - AWS, Azure, Google Cloud, Docker, CI/CD";
    } else if (lowerMessage.includes('project') || lowerMessage.includes('portfolio') || lowerMessage.includes('proyecto')) {
        return "Los proyectos destacados de Rimer demuestran su experiencia técnica: 🏠 **Sistema de Hospedaje** - App móvil Flutter/Firebase para administración de propiedades | 📚 **Repositorio Institucional** - Sistema web React/Node.js/PostgreSQL para gestión documental | 💊 **Sistema de Farmacia** - Aplicación Vue.js/Express/MySQL para control de inventario. Cada proyecto muestra arquitectura escalable, mejores prácticas modernas y código listo para producción.";
    } else if (lowerMessage.includes('technology') || lowerMessage.includes('tech') || lowerMessage.includes('skill') || lowerMessage.includes('stack') || lowerMessage.includes('tecnolog') || lowerMessage.includes('habilidad')) {
        return "Stack técnico de Rimer con alta proficiencia: **Lenguajes**: TypeScript (90%), PHP (95%), Python (75%), Dart (95%) | **Frameworks**: Vue.js (85%), Angular (78%), Flutter (80%), React Native (72%) | **Bases de Datos**: MySQL (95%), SQL Server (95%), Firebase (92%), MongoDB (65%) | **Infraestructura**: AWS, Azure, Google Cloud, Docker, Git, pipelines CI/CD. Se mantiene actualizado con tecnologías emergentes y patrones arquitectónicos modernos.";
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('hire') || lowerMessage.includes('get in touch') || lowerMessage.includes('contacto') || lowerMessage.includes('contratar')) {
        return "Para contactar con Rimer para tus necesidades de desarrollo: 📱 **WhatsApp**: +591 67431673 (preferido para consultas rápidas) | 💬 **Telegram**: @rimercadima | 🌐 **Redes Sociales**: Facebook, Instagram, LinkedIn para actualizaciones | 📧 **Email**: Disponible en la sección de contacto de su portafolio | 🚀 **Proceso**: Consulta inicial → Análisis de requisitos → Propuesta → Desarrollo → Entrega → Soporte. Ofrece arreglos por proyecto y retención continua.";
    } else if (lowerMessage.includes('experience') || lowerMessage.includes('work') || lowerMessage.includes('career') || lowerMessage.includes('experiencia') || lowerMessage.includes('trabajo')) {
        return "Trayectoria profesional de Rimer: 🎓 **2016-2020**: Grado en Ingeniería de Sistemas con base sólida | 🚀 **2019-2022**: Desarrollador Frontend (freelance) creando interfaces modernas y responsivas | 💡 **2022-Presente**: Desarrollador Full Stack enfocado en sistemas backend escalables, APIs y arquitectura cloud. Su experiencia abarca desde startups hasta corporaciones, desarrollando habilidades técnicas y de comunicación para entregas exitosas.";
    } else {
        return "Puedo ayudarte a conocer más sobre los servicios profesionales de Rimer Cadima, sus capacidades técnicas, portafolio de proyectos, trayectoria profesional o información de contacto para colaboraciones potenciales. ¿Qué información específica sería más valiosa para ti?";
    }
};

const generateChatGptResponse = async (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hola')) {
        return "Hello! I'm the Rimer Cadima Assistant, powered by ChatGPT. I can help you with information about Rimer's professional services, development projects, technical expertise, and how to get in touch. What would you like to know about Rimer Cadima?";
    } else if (lowerMessage.includes('rimer') || lowerMessage.includes('who are you') || lowerMessage.includes('qué eres')) {
        return "I am an AI assistant specifically configured to provide information about Rimer Cadima Fernández, a Software Systems Engineer with over 4 years of experience. I can help you learn about his professional background, services offered, technical skills, notable projects, and contact information for potential collaborations.";
    } else if (lowerMessage.includes('service') || lowerMessage.includes('servicio')) {
        return "Rimer offers comprehensive technology services including: 🌐 Modern web development with responsive design, 💻 Complex web applications and enterprise systems, 📱 Native and hybrid mobile development, 🗄️ Database administration (MySQL, PostgreSQL, MongoDB), 🔗 Network administration and security, ☁️ Cloud infrastructure with AWS, Azure, and Google Cloud. Each service is tailored to client needs with focus on scalability and performance.";
    } else if (lowerMessage.includes('project') || lowerMessage.includes('proyecto')) {
        return "Rimer's portfolio includes several notable projects: 🏠 Lodging Management System (Flutter, Firebase) for property administration, 📚 Institutional Repository (React, Node.js, PostgreSQL) for document management, 💊 Pharmacy Management System (Vue.js, Express, MySQL) for inventory and billing. These projects demonstrate his ability to create scalable, robust solutions across different domains.";
    } else if (lowerMessage.includes('technology') || lowerMessage.includes('tech') || lowerMessage.includes('skill') || lowerMessage.includes('tecnolog')) {
        return "Rimer's technical stack: 🔧 Programming Languages - TypeScript (90%), PHP (95%), Python (75%), Dart (95%) | ⚡ Frameworks - Vue.js (85%), Angular (78%), Flutter (80%), React Native (72%) | 🗄️ Databases - MySQL (95%), SQL Server (95%), Firebase (92%), MongoDB (65%). Currently focused on modern architectures and best development practices.";
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('hire') || lowerMessage.includes('contacto') || lowerMessage.includes('contratar')) {
        return "To contact Rimer, you can use multiple channels: 📱 WhatsApp: +591 67431673 | 📧 Email available in the contact section | 🌐 Social Media: Facebook, Instagram, LinkedIn | 💬 Telegram: @rimercadima | ⚡ For quick inquiries, WhatsApp is preferred. For detailed project discussions, a call or video conference is recommended.";
    } else if (lowerMessage.includes('experience') || lowerMessage.includes('work') || lowerMessage.includes('experiencia') || lowerMessage.includes('trabajo')) {
        return "Rimer's professional experience: 🚀 2019-2022: Frontend Developer (freelance) specializing in modern interfaces with React, Vue.js, and Angular | 💡 2022-Present: Full Stack Backend Developer focusing on RESTful APIs, microservices, and scalable architectures | 🎓 2016-2020: Academic formation in Software Systems Engineering. Over 4 years of industry experience.";
    } else {
        return "As Rimer's AI assistant, I can provide specific information about his professional background, technical capabilities, service offerings, completed projects, work experience, or contact details. What specific aspect of Rimer's expertise would you like to explore further?";
    }
};

// ===== Copy Email Function =====
const copyEmailToClipboard = async () => {
    const email = 'rimercadima@example.com';

    try {
        await navigator.clipboard.writeText(email);
        showNotification('¡Email copiado al portapapeles!', 'success');
    } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = email;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();

        try {
            document.execCommand('copy');
            showNotification('¡Email copiado al portapapeles!', 'success');
        } catch (err) {
            showNotification('Error al copiar el email', 'error');
        }

        document.body.removeChild(textArea);
    }
};

// ===== Notification System =====
const showNotification = (message, type = 'info') => {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: 'var(--radius-md)',
        color: 'white',
        fontWeight: '500',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        boxShadow: 'var(--shadow-lg)',
        maxWidth: '300px',
        wordWrap: 'break-word'
    });

    // Set background color based on type
    if (type === 'success') {
        notification.style.backgroundColor = '#10b981';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#ef4444';
    } else {
        notification.style.backgroundColor = '#3b82f6';
    }

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
};

// ===== Smooth Scroll for Navigation Links =====
const initSmoothScroll = () => {
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });
};

// ===== Keyboard Accessibility =====
const handleKeyboardNavigation = (e) => {
    if (e.key === 'Escape') {
        closeMobileMenu();
    }
};

// ===== About Section Animation (GSAP) =====
const animateAboutWithGSAP = () => {
    const aboutText = document.querySelector('.about-text');
    if (!aboutText) return;

    const textLines = aboutText.querySelectorAll('.text-line');

    // Initial state
    gsap.set(textLines, { opacity: 0, visibility: 'hidden', y: -40 });

    gsap.to(textLines, {
        opacity: 1,
        visibility: 'visible',
        y: 0,
        duration: 1.8,
        stagger: 0.6,
        ease: "power3.out",
        onComplete: () => {
            // Start continuous floating animation after entry
            textLines.forEach((line, index) => {
                setTimeout(() => {
                    line.classList.add('text-floating');
                }, index * 200);
            });
        }
    });
};

const animateServicesWithGSAP = () => {
    const servicesGrid = document.querySelector('.services-grid');
    if (!servicesGrid) return;

    const serviceCards = servicesGrid.querySelectorAll('.service-card');

    // Initial state
    gsap.set(serviceCards, { opacity: 0, visibility: 'hidden', y: 50 });

    gsap.to(serviceCards, {
        opacity: 1,
        visibility: 'visible',
        y: 0,
        duration: 1.5,
        stagger: {
            each: 0.8,
            onComplete: function () {
                // Trigger floating animation for each card as it finishes its entrance
                this.targets().forEach(el => el.classList.add('text-floating'));
            }
        },
        ease: "power3.out"
    });
};

// ===== Skills Sequential Animation (GSAP) =====
const animateSkillsWithGSAP = () => {
    const skillsColumns = document.querySelector('.skills-columns');
    if (!skillsColumns) return;

    const columns = skillsColumns.querySelectorAll('.skill-column');

    // Initial state: Shifted further up (-100) for a more pronounced "fall"
    gsap.set(columns, { opacity: 0, visibility: 'hidden', y: -100 });

    const tl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 1.4 }
    });

    // Sequential animation: Languages -> Frameworks -> Databases
    tl.to(columns, {
        opacity: 1,
        visibility: 'visible',
        y: 0,
        stagger: 1.0, // Clear delay between each category
    });

    // Animate progress bars sequentially as they appear
    const bars = skillsColumns.querySelectorAll('.skill-progress');
    gsap.from(bars, {
        width: 0,
        duration: 1.5,
        stagger: 0.15,
        delay: 0.8, // Wait for the first column to start dropping
        ease: "power2.out"
    });
};

// ===== Hero Animation on Load (GSAP) =====
const animateHeroWithGSAP = () => {
    const heroText = document.querySelector('.hero-text');
    if (!heroText) return;

    const textLines = heroText.querySelectorAll('.text-line');
    const heroAvatar = document.querySelector('.hero-avatar');

    // Initial state
    gsap.set(textLines, { opacity: 0, visibility: 'hidden', y: -50 });
    if (heroAvatar) gsap.set(heroAvatar, { opacity: 0, visibility: 'hidden' });

    const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
            // Start continuous floating animation after entry
            textLines.forEach((line, index) => {
                setTimeout(() => {
                    line.classList.add('text-floating');
                }, index * 200);
            });
            // Also float the avatar
            if (heroAvatar) heroAvatar.classList.add('text-floating');
        }
    });

    tl.to(textLines, {
        opacity: 1,
        visibility: 'visible',
        y: 0,
        duration: 1.2,
        stagger: 0.4
    });

    if (heroAvatar) {
        tl.to(heroAvatar, {
            opacity: 1,
            visibility: 'visible',
            duration: 1.5
        }, "-=1"); // Overlap with text animation
    }
}

// ===== Initialize Everything =====
const init = () => {
    // Reset scroll to ensure it works
    document.body.style.overflow = 'auto';
    document.documentElement.style.overflow = 'auto';
    document.body.style.overflowX = 'hidden';
    document.documentElement.style.overflowX = 'hidden';

    // Theme
    initTheme();
    themeToggle.addEventListener('click', toggleTheme);

    // Navigation
    navToggle.addEventListener('click', toggleMobileMenu);
    initSmoothScroll();

    // Scroll effects
    window.addEventListener('scroll', () => {
        handleHeaderScroll();
        handleBackToTop();
    });

    // Back to top
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', scrollToTop);
    }

    // Scroll animations
    initScrollAnimations();

    // Hero animation on load
    setTimeout(animateHeroWithGSAP, 500);

    // Project filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            filterProjects(filter);
        });
    });

    // Contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Copy email
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', copyEmailToClipboard);
    }

    // Modern ChatGPT Style (disabled for now)
    if (aiChatBtn) {
        aiChatBtn.addEventListener('click', openModernChatGpt);
    }

    // ChatGPT modal functions (disabled for now)
    if (closeModernChatgpt && aiChatModal) {
        closeModernChatgpt.addEventListener('click', closeModernChatGptModal);
    }

    if (modernNewChat) {
        modernNewChat.addEventListener('click', startNewModernChat);
    }

    if (clearConversations) {
        clearConversations.addEventListener('click', () => {
            if (confirm('Clear all conversations? This cannot be undone.')) {
                modernChatHistory.innerHTML = `
                    <div class="chat-history-item active">
                        <div class="history-icon">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M2 12C2 6.48 6.48 2 12 2s10 4.48 10 10-4.48 10-10 10S2 17.52 2 12z"/>
                            </svg>
                        </div>
                        <span class="history-title">Rimer Cadima Assistant</span>
                    </div>
                `;
                startNewModernChat();
            }
        });
    }

    if (modernSendBtn) {
        modernSendBtn.addEventListener('click', handleModernMessageSend);
    }

    if (modernInput) {
        modernInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleModernMessageSend();
            }
        });

        // Auto-resize textarea
        modernInput.addEventListener('input', function () {
            this.style.height = 'auto';
            this.style.height = Math.min(this.scrollHeight, 120) + 'px';
        });
    }

    // Suggestion cards
    if (suggestionCards) {
        suggestionCards.forEach(card => {
            card.addEventListener('click', () => {
                const prompt = card.getAttribute('data-prompt');
                handleSuggestionCard(prompt);
            });
        });
    }

    // Menu toggle for mobile
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            document.querySelector('.modern-sidebar').classList.toggle('mobile-open');
        });
    }

    // Model selector
    if (modelSelect) {
        modelSelect.addEventListener('change', (e) => {
            console.log('Model changed to:', e.target.value);
        });
    }

    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && aiChatModal && aiChatModal.classList.contains('active')) {
            closeModernChatGptModal();
        }
    });

    // Close modal on outside click
    if (aiChatModal) {
        aiChatModal.addEventListener('click', (e) => {
            if (e.target === aiChatModal) {
                closeModernChatGptModal();
            }
        });
    }



    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        const isNavClick = navMenu.contains(e.target) || navToggle.contains(e.target);
        if (!isNavClick && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth > 768) {
                closeMobileMenu();
            }
        }, 250);
    });

    // Add loading animation removal
    document.addEventListener('DOMContentLoaded', () => {
        document.body.classList.add('loaded');
    });
};

// ===== Performance Optimization =====
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Apply debounce to scroll events
window.addEventListener('scroll', debounce(() => {
    handleHeaderScroll();
    handleBackToTop();
}, 16)); // ~60fps

// ===== Error Handling =====
window.addEventListener('error', (e) => {
    console.error('Error:', e.error);
    showNotification('Ha ocurrido un error inesperado', 'error');
});

// ===== Service Worker Registration (Optional for PWA) =====
const registerServiceWorker = async () => {
    if ('serviceWorker' in navigator) {
        try {
            const registration = await navigator.serviceWorker.register('/sw.js');
            console.log('Service Worker registered:', registration);
        } catch (error) {
            console.log('Service Worker registration failed:', error);
        }
    }
};

// Uncomment if you want PWA functionality
// registerServiceWorker();

// ===== Analytics (Optional) =====
const trackPageView = () => {
    // Add your analytics tracking here
    console.log('Page viewed:', window.location.pathname);
};

const trackEvent = (eventName, eventDetails) => {
    // Add your event tracking here
    console.log('Event:', eventName, eventDetails);
};

// Track page load
trackPageView();

// Initialize everything when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===== Export for testing (optional) =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        init,
        toggleTheme,
        filterProjects,
        showNotification,
        copyEmailToClipboard
    };
}