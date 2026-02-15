// ========================================
// INICIALIZACIÓN Y CONFIGURACIÓN
// ========================================

// Inicializar AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
});

// ========================================
// NAVEGACIÓN Y SIDEBAR
// ========================================

// Elementos del DOM
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const mobileToggle = document.getElementById('mobileToggle');
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');

// Toggle sidebar en móvil
mobileToggle?.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Cerrar sidebar al hacer clic en el overlay (móvil)
sidebar?.addEventListener('click', (e) => {
    if (e.target === sidebar && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
    }
});

// Navegación entre secciones
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();

        // Remover clase active de todos los items
        navItems.forEach(nav => nav.classList.remove('active'));

        // Agregar clase active al item clickeado
        item.classList.add('active');

        // Obtener la sección objetivo
        const targetSection = item.getAttribute('data-section');

        // Ocultar todas las secciones
        contentSections.forEach(section => {
            section.classList.remove('active');
        });

        // Mostrar la sección objetivo
        const activeSection = document.getElementById(targetSection);
        if (activeSection) {
            activeSection.classList.add('active');

            // Actualizar el título de la página
            const pageTitle = document.querySelector('.page-title');
            const sectionTitle = item.querySelector('span').textContent;
            pageTitle.textContent = sectionTitle;

            // Cerrar sidebar en móvil después de seleccionar
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }

            // Scroll al inicio de la página
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
});

// ========================================
// TEMA OSCURO / CLARO
// ========================================

const themeToggle = document.getElementById('themeToggle');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const body = document.body;

// Cargar tema guardado
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-theme');
    updateThemeIcon(true);
}

// Toggle tema desde sidebar
themeToggle?.addEventListener('click', () => {
    toggleTheme();
});

// Toggle tema desde topbar
themeToggleBtn?.addEventListener('click', () => {
    toggleTheme();
});

function toggleTheme() {
    body.classList.toggle('dark-theme');
    const isDark = body.classList.contains('dark-theme');

    // Guardar preferencia
    localStorage.setItem('theme', isDark ? 'dark' : 'light');

    // Actualizar iconos
    updateThemeIcon(isDark);
}

function updateThemeIcon(isDark) {
    // Actualizar icono en sidebar
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        const text = themeToggle.querySelector('span');

        if (isDark) {
            icon.className = 'fas fa-sun';
            text.textContent = 'Modo Claro';
        } else {
            icon.className = 'fas fa-moon';
            text.textContent = 'Modo Oscuro';
        }
    }

    // Actualizar icono en topbar
    if (themeToggleBtn) {
        const icon = themeToggleBtn.querySelector('i');

        if (isDark) {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }
}

// ========================================
// ANIMACIÓN DE CONTADORES
// ========================================

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000; // 2 segundos
    const increment = target / (duration / 16); // 60 FPS
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Observador para animar contadores cuando sean visibles
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            animateCounter(entry.target);
            entry.target.classList.add('counted');
        }
    });
}, { threshold: 0.5 });

// Observar todos los contadores
document.querySelectorAll('.stat-value[data-count]').forEach(counter => {
    counterObserver.observe(counter);
});

// ========================================
// GRÁFICOS CON CHART.JS
// ========================================

// Gráfico de Habilidades (Radar)
const skillsChartElement = document.getElementById('skillsChart');
if (skillsChartElement) {
    const skillsChart = new Chart(skillsChartElement, {
        type: 'radar',
        data: {
            labels: ['Frontend', 'Backend', 'DevOps', 'Database', 'Mobile', 'UI/UX'],
            datasets: [{
                label: 'Nivel de Habilidad',
                data: [95, 90, 85, 88, 80, 82],
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(102, 126, 234, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(102, 126, 234, 1)',
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20,
                        font: {
                            size: 12
                        }
                    },
                    pointLabels: {
                        font: {
                            size: 13,
                            weight: '600'
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function (context) {
                            return context.parsed.r + '%';
                        }
                    }
                }
            }
        }
    });
}

// Gráfico de Proyectos (Doughnut)
const projectsChartElement = document.getElementById('projectsChart');
if (projectsChartElement) {
    const projectsChart = new Chart(projectsChartElement, {
        type: 'doughnut',
        data: {
            labels: ['Web Apps', 'Mobile Apps', 'APIs', 'Dashboards', 'E-commerce'],
            datasets: [{
                data: [35, 20, 25, 12, 8],
                backgroundColor: [
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(118, 75, 162, 0.8)',
                    'rgba(79, 172, 254, 0.8)',
                    'rgba(250, 112, 154, 0.8)',
                    'rgba(48, 207, 208, 0.8)'
                ],
                borderColor: [
                    'rgba(102, 126, 234, 1)',
                    'rgba(118, 75, 162, 1)',
                    'rgba(79, 172, 254, 1)',
                    'rgba(250, 112, 154, 1)',
                    'rgba(48, 207, 208, 1)'
                ],
                borderWidth: 2,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 13,
                            weight: '600'
                        },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function (context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} proyectos (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// ========================================
// ANIMACIÓN DE BARRAS DE HABILIDADES
// ========================================

const skillBarsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBar = entry.target;
            const targetWidth = progressBar.getAttribute('data-progress');

            // Resetear ancho
            progressBar.style.width = '0%';

            // Animar después de un pequeño delay
            setTimeout(() => {
                progressBar.style.width = targetWidth + '%';
            }, 100);

            // Dejar de observar después de animar
            skillBarsObserver.unobserve(progressBar);
        }
    });
}, { threshold: 0.5 });

// Observar todas las barras de progreso
document.querySelectorAll('.skill-progress').forEach(bar => {
    skillBarsObserver.observe(bar);
});

// ========================================
// FORMULARIO DE CONTACTO
// ========================================

const contactForm = document.getElementById('contactForm');

contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    // Obtener valores del formulario
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    // Simular envío (aquí conectarías con tu backend)
    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;

    // Mostrar estado de carga
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    submitBtn.disabled = true;

    // Simular delay de envío
    setTimeout(() => {
        // Mostrar mensaje de éxito
        submitBtn.innerHTML = '<i class="fas fa-check"></i> ¡Mensaje Enviado!';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';

        // Limpiar formulario
        contactForm.reset();

        // Restaurar botón después de 3 segundos
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
        }, 3000);

        // Mostrar notificación (opcional)
        showNotification('Mensaje enviado exitosamente', 'success');
    }, 2000);
});

// ========================================
// SISTEMA DE NOTIFICACIONES
// ========================================

function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;

    // Estilos inline para la notificación
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: type === 'success' ? '#10b981' : '#3b82f6',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        zIndex: '10000',
        animation: 'slideInRight 0.3s ease',
        fontWeight: '600'
    });

    // Agregar al body
    document.body.appendChild(notification);

    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Agregar animaciones CSS para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// BÚSQUEDA EN TIEMPO REAL
// ========================================

const searchInput = document.querySelector('.search-box input');

searchInput?.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();

    if (searchTerm.length === 0) return;

    // Buscar en todas las secciones
    const allText = document.querySelectorAll('.content-section h2, .content-section h3, .content-section p');

    allText.forEach(element => {
        const text = element.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            element.style.background = 'rgba(102, 126, 234, 0.2)';
            element.style.transition = 'background 0.3s ease';
        } else {
            element.style.background = '';
        }
    });

    // Limpiar highlights después de 2 segundos
    setTimeout(() => {
        allText.forEach(element => {
            element.style.background = '';
        });
    }, 2000);
});

// ========================================
// EFECTOS DE HOVER AVANZADOS
// ========================================

// Efecto parallax en tarjetas de proyectos
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ========================================
// LAZY LOADING DE IMÁGENES
// ========================================

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
});

document.querySelectorAll('img').forEach(img => {
    imageObserver.observe(img);
});

// ========================================
// SCROLL SUAVE PARA ANCLAS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========================================
// DETECCIÓN DE SCROLL PARA EFECTOS
// ========================================

let lastScroll = 0;
const topbar = document.querySelector('.topbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Ocultar/mostrar topbar al hacer scroll
    if (currentScroll > lastScroll && currentScroll > 100) {
        topbar.style.transform = 'translateY(-100%)';
    } else {
        topbar.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
});

// ========================================
// COPIAR AL PORTAPAPELES
// ========================================

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copiado al portapapeles', 'success');
    }).catch(err => {
        console.error('Error al copiar:', err);
    });
}

// Agregar funcionalidad de copiar a elementos de contacto
document.querySelectorAll('.contact-details p').forEach(element => {
    element.style.cursor = 'pointer';
    element.title = 'Click para copiar';

    element.addEventListener('click', () => {
        copyToClipboard(element.textContent);
    });
});

// ========================================
// ACTUALIZACIÓN DE FECHA Y HORA
// ========================================

function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };

    const dateTimeString = now.toLocaleDateString('es-ES', options);

    // Puedes agregar esto a algún elemento si lo deseas
    // document.querySelector('.datetime').textContent = dateTimeString;
}

// Actualizar cada minuto
setInterval(updateDateTime, 60000);
updateDateTime();

// ========================================
// MODO DE IMPRESIÓN
// ========================================

window.addEventListener('beforeprint', () => {
    // Expandir todas las secciones para impresión
    contentSections.forEach(section => {
        section.style.display = 'block';
    });
});

window.addEventListener('afterprint', () => {
    // Restaurar vista normal
    contentSections.forEach(section => {
        if (!section.classList.contains('active')) {
            section.style.display = 'none';
        }
    });
});

// ========================================
// ATAJOS DE TECLADO
// ========================================

document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K para abrir búsqueda
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput?.focus();
    }

    // Ctrl/Cmd + D para cambiar tema
    if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        themeToggle?.click();
    }

    // Escape para cerrar sidebar en móvil
    if (e.key === 'Escape') {
        sidebar.classList.remove('active');
    }
});

// ========================================
// INICIALIZACIÓN FINAL
// ========================================

console.log('%cCV Interactivo Cargado Exitosamente', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 16px; padding: 10px 20px; border-radius: 8px; font-weight: bold;');

console.log('%cAtajos de teclado disponibles:', 'color: #667eea; font-weight: bold; font-size: 14px;');
console.log('• Ctrl/Cmd + K: Abrir búsqueda');
console.log('• Ctrl/Cmd + D: Cambiar tema');
console.log('• Escape: Cerrar menú móvil');

// Mostrar mensaje de bienvenida
setTimeout(() => {
    showNotification('Bienvenido a mi CV Interactivo', 'success');
}, 1000);

// ========================================
// GRÁFICO DE ESPECIALIDADES (PENTÁGONO)
// ========================================

const specialtiesChartElement = document.getElementById('specialtiesChart');
if (specialtiesChartElement) {
    const specialtiesChart = new Chart(specialtiesChartElement, {
        type: 'radar',
        data: {
            labels: [
                'Proactivo',
                'Adaptabilidad',
                'Analista',
                'Trabajo en equipo',
                'Resolución de problemas'
            ],
            datasets: [{
                label: 'Nivel de Especialidad',
                data: [95, 92, 88, 80, 95],
                backgroundColor: 'rgba(19, 89, 155, 0.2)',
                borderColor: 'rgba(19, 89, 155, 1)',
                borderWidth: 3,
                pointBackgroundColor: 'rgba(19, 89, 155, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(80, 182, 255, 1)',
                pointRadius: 6,
                pointHoverRadius: 8,
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    min: 0,
                    ticks: {
                        stepSize: 20,
                        font: {
                            size: 11
                        },
                        backdropColor: 'transparent'
                    },
                    pointLabels: {
                        font: {
                            size: 12,
                            weight: '600'
                        },
                        color: getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim() || '#19213A'
                    },
                    grid: {
                        color: 'rgba(19, 89, 155, 0.1)',
                        lineWidth: 2
                    },
                    angleLines: {
                        color: 'rgba(19, 89, 155, 0.1)',
                        lineWidth: 2
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function (context) {
                            return 'Nivel: ' + context.parsed.r + '%';
                        }
                    }
                }
            }
        }
    });




    // Actualizar colores del gráfico cuando cambie el tema
    const updateChartTheme = () => {
        const isDark = document.body.classList.contains('dark-theme');
        const textColor = isDark ? '#ffffff' : '#19213A';
        const chartColor = isDark ? '#00d4ff' : '#13599B';
        const chartColorRgba = isDark ? 'rgba(0, 212, 255, 0.2)' : 'rgba(19, 89, 155, 0.2)';

        if (specialtiesChart && specialtiesChart.options) {
            // Actualizar colores de texto
            specialtiesChart.options.scales.r.pointLabels.color = textColor;
            specialtiesChart.options.scales.r.ticks.color = textColor;

            // Actualizar colores del gráfico
            specialtiesChart.data.datasets[0].backgroundColor = chartColorRgba;
            specialtiesChart.data.datasets[0].borderColor = chartColor;
            specialtiesChart.data.datasets[0].pointBackgroundColor = chartColor;
            specialtiesChart.data.datasets[0].pointHoverBorderColor = chartColor;

            // Actualizar grid
            specialtiesChart.options.scales.r.grid.color = isDark ? 'rgba(0, 212, 255, 0.1)' : 'rgba(19, 89, 155, 0.1)';
            specialtiesChart.options.scales.r.angleLines.color = isDark ? 'rgba(0, 212, 255, 0.1)' : 'rgba(19, 89, 155, 0.1)';

            specialtiesChart.update();
        }
    };

    // Escuchar cambios de tema
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class') {
                updateChartTheme();
            }
        });
    });

    observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// ========================================
// DESCARGA DE CV
// ========================================

const btnDownloadCV = document.getElementById('btnDownloadCV');

btnDownloadCV?.addEventListener('click', () => {
    // Animación del botón
    const icon = btnDownloadCV.querySelector('i');
    const originalIcon = icon.className;

    // Cambiar icono a spinner
    icon.className = 'fas fa-spinner fa-spin';

    // Simular preparación de descarga
    setTimeout(() => {
        // Restaurar icono
        icon.className = originalIcon;

        // Mostrar notificación
        showNotification('Descargando CV...', 'success');

        // Crear enlace temporal para descargar el PDF
        const link = document.createElement('a');
        link.href = 'pdf/CV2026@kevinLeandro.pdf';
        link.download = 'CV_Kevin_Leandro_2026.pdf';
        link.style.display = 'none';

        // Agregar al DOM, hacer clic y remover
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Notificación de éxito
        setTimeout(() => {
            showNotification('CV descargado exitosamente', 'success');
        }, 500);
    }, 800);
});

