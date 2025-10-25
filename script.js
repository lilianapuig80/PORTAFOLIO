// ===== CONFIGURACIÓN INICIAL =====
// Esperamos a que el DOM esté completamente cargado antes de ejecutar el código
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portafolio de Liliana Puig cargado correctamente');
    
    // Inicializamos todas las funcionalidades
    initNavigation();
    initContactForm();
    initScrollEffects();
    initProjectButtons();
});

// ===== NAVEGACIÓN MÓVIL =====
// Función para manejar la navegación móvil (menú hamburguesa)
function initNavigation() {
    // Obtenemos los elementos del DOM que necesitamos
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Si el menú hamburguesa existe (para móviles)
    if (hamburger && navMenu) {
        // Agregamos un evento click al botón hamburguesa
        hamburger.addEventListener('click', function() {
            // Alternamos la clase 'active' para mostrar/ocultar el menú
            navMenu.classList.toggle('active');
            
            // Animamos las barras del hamburguesa
            hamburger.classList.toggle('active');
        });
        
        // Cerramos el menú cuando se hace click en un enlace
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
    
    // Navegación suave al hacer scroll
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevenimos el comportamiento por defecto del enlace
            e.preventDefault();
            
            // Obtenemos el ID de la sección a la que queremos ir
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            // Si la sección existe, hacemos scroll suave hacia ella
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== FORMULARIO DE CONTACTO =====
// Función para manejar el envío del formulario de contacto
function initContactForm() {
    // Obtenemos el formulario por su ID
    const contactForm = document.getElementById('contactForm');
    
    // Si el formulario existe
    if (contactForm) {
        // Agregamos un evento para cuando se envía el formulario
        contactForm.addEventListener('submit', function(e) {
            // Prevenimos el envío por defecto del formulario
            e.preventDefault();
            
            // Obtenemos los datos del formulario
            const formData = new FormData(contactForm);
            const nombre = formData.get('nombre');
            const correo = formData.get('correo');
            const mensaje = formData.get('mensaje');
            
            // Validamos que todos los campos estén llenos
            if (nombre && correo && mensaje) {
                // Mostramos mensaje de éxito en la consola
                console.log('Formulario enviado correctamente');
                console.log('Datos del formulario:', {
                    nombre: nombre,
                    correo: correo,
                    mensaje: mensaje
                });
                
                // Mostramos un mensaje visual al usuario
                showSuccessMessage();
                
                // Limpiamos el formulario
                contactForm.reset();
            } else {
                // Si faltan campos, mostramos un mensaje de error
                showErrorMessage();
            }
        });
    }
}

// ===== MENSAJES DEL FORMULARIO =====
// Función para mostrar mensaje de éxito
function showSuccessMessage() {
    // Creamos un elemento div para el mensaje
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div style="
            background: linear-gradient(135deg, #4CAF50, #45a049);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            margin: 1rem 0;
            text-align: center;
            font-weight: 500;
            box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
        ">
            ✅ ¡Mensaje enviado correctamente! Me pondré en contacto contigo pronto.
        </div>
    `;
    
    // Insertamos el mensaje después del formulario
    const contactForm = document.getElementById('contactForm');
    contactForm.parentNode.insertBefore(successMessage, contactForm.nextSibling);
    
    // Removemos el mensaje después de 5 segundos
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
}

// Función para mostrar mensaje de error
function showErrorMessage() {
    // Creamos un elemento div para el mensaje de error
    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.innerHTML = `
        <div style="
            background: linear-gradient(135deg, #f44336, #d32f2f);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            margin: 1rem 0;
            text-align: center;
            font-weight: 500;
            box-shadow: 0 4px 15px rgba(244, 67, 54, 0.3);
        ">
            ❌ Por favor, completa todos los campos del formulario.
        </div>
    `;
    
    // Insertamos el mensaje después del formulario
    const contactForm = document.getElementById('contactForm');
    contactForm.parentNode.insertBefore(errorMessage, contactForm.nextSibling);
    
    // Removemos el mensaje después de 5 segundos
    setTimeout(() => {
        errorMessage.remove();
    }, 5000);
}

// ===== EFECTOS DE SCROLL =====
// Función para agregar efectos cuando se hace scroll
function initScrollEffects() {
    // Obtenemos todos los elementos que queremos animar
    const animatedElements = document.querySelectorAll('.experience-card, .skill-item, .project-card');
    
    // Creamos un observador de intersección para detectar cuando los elementos son visibles
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Si el elemento es visible en la pantalla
            if (entry.isIntersecting) {
                // Agregamos la clase de animación
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1, // El elemento debe estar al menos 10% visible
        rootMargin: '0px 0px -50px 0px' // Margen adicional para activar la animación
    });
    
    // Configuramos el estado inicial de los elementos
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        // Observamos cada elemento
        observer.observe(element);
    });
}

// ===== BOTONES DE PROYECTOS =====
// Función para manejar los botones "Ver más" de los proyectos
function initProjectButtons() {
    // Obtenemos todos los botones de proyectos
    const projectButtons = document.querySelectorAll('.project-btn');
    
    // Agregamos un evento click a cada botón
    projectButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            // Simulamos la acción de "Ver más" con un mensaje en consola
            console.log(`Ver más detalles del proyecto ${index + 1}`);
            
            // Mostramos un mensaje visual al usuario
            showProjectMessage(index + 1);
        });
    });
}

// ===== MENSAJES DE PROYECTOS =====
// Función para mostrar información del proyecto
function showProjectMessage(projectNumber) {
    // Creamos un elemento div para el mensaje
    const projectMessage = document.createElement('div');
    projectMessage.className = 'project-message';
    projectMessage.innerHTML = `
        <div style="
            background: linear-gradient(135deg, #88415b, #b0657f);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            margin: 1rem 0;
            text-align: center;
            font-weight: 500;
            box-shadow: 0 4px 15px rgba(136, 65, 91, 0.3);
        ">
            📋 Proyecto ${projectNumber} - Próximamente más detalles disponibles
        </div>
    `;
    
    // Insertamos el mensaje después del botón que se hizo click
    const button = event.target;
    button.parentNode.insertBefore(projectMessage, button.nextSibling);
    
    // Removemos el mensaje después de 4 segundos
    setTimeout(() => {
        projectMessage.remove();
    }, 4000);
}

// ===== EFECTOS ADICIONALES =====
// Función para agregar efectos de hover a las tarjetas
function addHoverEffects() {
    // Obtenemos todas las tarjetas
    const cards = document.querySelectorAll('.experience-card, .skill-item, .project-card');
    
    cards.forEach(card => {
        // Efecto cuando el mouse entra en la tarjeta
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        // Efecto cuando el mouse sale de la tarjeta
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ===== NAVEGACIÓN ACTIVA =====
// Función para resaltar la sección activa en la navegación
function updateActiveNavigation() {
    // Obtenemos todas las secciones
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Función que se ejecuta cuando se hace scroll
    function handleScroll() {
        let current = '';
        
        // Verificamos qué sección está visible
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        // Actualizamos los enlaces de navegación
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Agregamos el evento de scroll
    window.addEventListener('scroll', handleScroll);
}

// ===== CHATBASE USER IDENTIFICATION =====
// Función para identificar usuarios en Chatbase
function initChatbaseUserIdentification() {
    let retryCount = 0;
    const maxRetries = 5;
    
    // Esperamos a que Chatbase esté disponible
    const checkChatbase = () => {
        if (window.chatbase && typeof window.chatbase === 'function') {
            // Simulamos un usuario (en un caso real, obtendrías esto del servidor)
            const mockUser = {
                id: 'user_' + Date.now(),
                email: 'visitor@example.com',
                name: 'Visitante del Portafolio'
            };
            
            // Identificamos al usuario con Chatbase
            try {
                window.chatbase('identify', {
                    user_id: mockUser.id,
                    email: mockUser.email,
                    name: mockUser.name,
                    // Puedes agregar más atributos personalizados aquí
                    visit_type: 'portfolio_visitor',
                    source: 'website'
                });
                
                console.log('Usuario identificado en Chatbase:', mockUser);
            } catch (error) {
                console.error('Error al identificar usuario en Chatbase:', error);
            }
        } else {
            retryCount++;
            if (retryCount < maxRetries) {
                // Si Chatbase no está disponible, reintentamos en 2 segundos
                console.log(`Chatbase no disponible, reintentando... (${retryCount}/${maxRetries})`);
                setTimeout(checkChatbase, 2000);
            } else {
                console.warn('Chatbase no se pudo cargar después de varios intentos. El chat puede no estar disponible.');
            }
        }
    };
    
    // Iniciamos la verificación
    checkChatbase();
}

// ===== FUNCIÓN PARA OBTENER TOKEN DE USUARIO =====
// Esta función simula la obtención de un token del servidor
// En un caso real, harías una llamada a tu API
async function getUserToken() {
    try {
        // Simulamos una llamada al servidor
        // En un caso real, esto sería algo como:
        // const response = await fetch('/api/get-user-token');
        // const data = await response.json();
        // return data.token;
        
        // Por ahora, retornamos un token simulado
        const mockToken = 'mock_token_' + Date.now();
        return mockToken;
    } catch (error) {
        console.error('Error al obtener token de usuario:', error);
        return null;
    }
}

// ===== FUNCIÓN PARA IDENTIFICAR USUARIO CON TOKEN =====
// Función para identificar usuario usando token JWT (implementación completa)
async function identifyUserWithToken() {
    try {
        const token = await getUserToken();
        if (token && window.chatbase) {
            window.chatbase('identify', { token });
            console.log('Usuario identificado con token en Chatbase');
        }
    } catch (error) {
        console.error('Error al identificar usuario con token:', error);
    }
}

// ===== INICIALIZACIÓN COMPLETA =====
// Ejecutamos todas las funciones adicionales cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Agregamos efectos de hover
    addHoverEffects();
    
    // Inicializamos la navegación activa
    updateActiveNavigation();
    
    // Inicializamos la identificación de Chatbase
    initChatbaseUserIdentification();
    
    // Agregamos un efecto de carga suave
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    // Hacemos visible el cuerpo después de un pequeño delay
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ===== FUNCIONES UTILITARIAS =====
// Función para hacer scroll suave a una sección específica
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== MANEJO DE ERRORES =====
// Función para manejar errores de JavaScript
window.addEventListener('error', function(e) {
    console.error('Error en el portafolio:', e.error);
});

// ===== INFORMACIÓN ADICIONAL =====
// Mensaje de bienvenida en la consola
console.log(`
🚀 Portafolio de Liliana Puig - Ingeniero Industrial
📧 Contacto: Formulario disponible en la sección de contacto
💼 Experiencia: Visitador Médico, Administradora General, Gerente Comercial
🎯 Habilidades: Liderazgo, Administración, Coaching, Experiencia Farmacéutica
`);

// ===== EFECTOS DE TECLADO =====
// Función para agregar efectos cuando se presionan teclas
document.addEventListener('keydown', function(e) {
    // Si se presiona Escape, cerramos cualquier menú abierto
    if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
});
