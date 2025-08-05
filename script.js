// Variables globales
let currentUser = null;

// Variables para elementos del DOM
let loginScreen, loadingScreen, mainScreen, loginForm, registerForm;
let userNameDisplay, loadingBar, loadingText, category4_5, category6_10, categoryProgramming;
let courses4_5, courses6_10, coursesProgramming, loginUser, loginPassword, loginBtn, showRegisterBtn;
let regFirstName, regLastName, regAge, regParentName, regEmail, regPassword;
let registerBtn, showLoginBtn, userMenuBtn, userMenu, progressBtn, logoutBtn, progressBar;

// Función para inicializar elementos del DOM
function initializeElements() {
    loginScreen = document.getElementById('loginScreen');
    loadingScreen = document.getElementById('loadingScreen');
    mainScreen = document.getElementById('mainScreen');
    loginForm = document.getElementById('loginForm');
    registerForm = document.getElementById('registerForm');
    userNameDisplay = document.getElementById('userNameDisplay');
    loadingBar = document.getElementById('loadingBar');
    loadingText = document.getElementById('loadingText');
    category4_5 = document.getElementById('category4-5');
    category6_10 = document.getElementById('category6-10');
    categoryProgramming = document.getElementById('categoryProgramming');
    courses4_5 = document.getElementById('courses4-5');
    courses6_10 = document.getElementById('courses6-10');
    coursesProgramming = document.getElementById('coursesProgramming');
    
    // Elementos de login
    loginUser = document.getElementById('loginUser');
    loginPassword = document.getElementById('loginPassword');
    loginBtn = document.getElementById('loginBtn');
    showRegisterBtn = document.getElementById('showRegisterBtn');
    
    // Elementos de registro
    regFirstName = document.getElementById('regFirstName');
    regLastName = document.getElementById('regLastName');
    regAge = document.getElementById('regAge');
    regParentName = document.getElementById('regParentName');
    regEmail = document.getElementById('regEmail');
    regPassword = document.getElementById('regPassword');
    registerBtn = document.getElementById('registerBtn');
    showLoginBtn = document.getElementById('showLoginBtn');
    
    // Elementos del menú de usuario
    userMenuBtn = document.getElementById('userMenuBtn');
    userMenu = document.getElementById('userMenu');
    progressBtn = document.getElementById('progressBtn');
    logoutBtn = document.getElementById('logoutBtn');
    

    
    // Configurar event listeners después de inicializar elementos
    setupEventListeners();
}

// Funciones de almacenamiento local
function saveUser(userData) {
    let users = JSON.parse(localStorage.getItem('robotikids_users') || '[]');
    users.push(userData);
    localStorage.setItem('robotikids_users', JSON.stringify(users));
}

function findUser(identifier, password) {
    const users = JSON.parse(localStorage.getItem('robotikids_users') || '[]');
    return users.find(user => 
        (user.email === identifier || user.firstName === identifier) && 
        user.password === password
    );
}

function saveUserProgress(userId, progress) {
    localStorage.setItem(`robotikids_progress_${userId}`, JSON.stringify(progress));
}

function getUserProgress(userId) {
    return JSON.parse(localStorage.getItem(`robotikids_progress_${userId}`) || '{}');
}

// Función para mostrar modal personalizado
function showCustomModal(title, message, type = 'success') {
    // Crear el modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 p-8 rounded-3xl shadow-2xl max-w-md mx-4 transform scale-95 transition-transform duration-300';
    
    const icon = type === 'success' ? '🎉' : '❌';
    const iconColor = type === 'success' ? 'text-green-600' : 'text-red-600';
    
    modalContent.innerHTML = `
        <div class="text-center">
            <div class="text-6xl mb-4">${icon}</div>
            <h3 class="text-2xl font-bold text-white mb-4">${title}</h3>
            <p class="text-white text-lg mb-6">${message}</p>
            <button id="modalCloseBtn" class="bg-white text-purple-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg">
                ¡Entendido!
            </button>
        </div>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Animar la entrada
    setTimeout(() => {
        modalContent.classList.remove('scale-95');
        modalContent.classList.add('scale-100');
    }, 10);
    
    // Cerrar modal
    const closeModal = () => {
        modalContent.classList.add('scale-95');
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    };
    
    document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// Validación de formularios
function validateLoginForm() {
    if (!loginUser || !loginPassword || !loginBtn) return;
    
    const user = loginUser.value.trim();
    const password = loginPassword.value.trim();
    const isValid = user.length > 0 && password.length > 0;
    
    loginBtn.disabled = !isValid;
    if (isValid) {
        loginBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    } else {
        loginBtn.classList.add('opacity-50', 'cursor-not-allowed');
    }
}

function validateRegisterForm() {
    if (!regFirstName || !regLastName || !regAge || !regParentName || !regEmail || !regPassword || !registerBtn) return;
    
    const firstName = regFirstName.value.trim();
    const lastName = regLastName.value.trim();
    const age = regAge.value;
    const parentName = regParentName.value.trim();
    const email = regEmail.value.trim();
    const password = regPassword.value.trim();
    
    const isValid = firstName.length > 0 && lastName.length > 0 && 
                   age >= 3 && age <= 12 && parentName.length > 0 && 
                   email.includes('@') && password.length >= 4;
    
    registerBtn.disabled = !isValid;
    if (isValid) {
        registerBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    } else {
        registerBtn.classList.add('opacity-50', 'cursor-not-allowed');
    }
}

// Función para configurar event listeners
function setupEventListeners() {
    // Event listeners para validación
    if (loginUser) loginUser.addEventListener('input', validateLoginForm);
    if (loginPassword) loginPassword.addEventListener('input', validateLoginForm);
    
    if (regFirstName) regFirstName.addEventListener('input', validateRegisterForm);
    if (regLastName) regLastName.addEventListener('input', validateRegisterForm);
    if (regAge) regAge.addEventListener('input', validateRegisterForm);
    if (regParentName) regParentName.addEventListener('input', validateRegisterForm);
    if (regEmail) regEmail.addEventListener('input', validateRegisterForm);
    if (regPassword) regPassword.addEventListener('input', validateRegisterForm);
    
    // Cambiar entre formularios
    if (showRegisterBtn) {
        showRegisterBtn.addEventListener('click', function() {
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
        });
    }
    
    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', function() {
            registerForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
        });
    }
    
    // Función de registro
    if (registerBtn) {
        registerBtn.addEventListener('click', function() {
        const userData = {
            id: Date.now().toString(),
            firstName: regFirstName.value.trim(),
            lastName: regLastName.value.trim(),
            age: parseInt(regAge.value),
            parentName: regParentName.value.trim(),
            email: regEmail.value.trim(),
            password: regPassword.value.trim(),
            registeredAt: new Date().toISOString()
        };
        
        // Verificar si el email ya existe
        const users = JSON.parse(localStorage.getItem('robotikids_users') || '[]');
        if (users.find(user => user.email === userData.email)) {
            showCustomModal('¡Oops!', 'Este email ya está registrado. Por favor, inicia sesión.', 'error');
            return;
        }
        
        saveUser(userData);
        currentUser = userData;
        showCustomModal(
            '¡Bienvenido a RobotiKids!', 
            `¡Hola ${userData.firstName}! Tu cuenta ha sido creada exitosamente. ¡Prepárate para una aventura robótica increíble! 🤖✨`
        );
        
        // Esperar a que se cierre el modal antes de continuar
        setTimeout(() => {
            startLoading();
        }, 2000);
        });
    }
    
    // Función de login
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
        const identifier = loginUser.value.trim();
        const password = loginPassword.value.trim();
        
        const user = findUser(identifier, password);
        if (user) {
            currentUser = user;
            saveLastUser(user.id); // Guardar el ID del último usuario logueado
            showCustomModal(
                '¡Bienvenido de vuelta!', 
                `¡Hola ${user.firstName}! Nos alegra verte de nuevo. ¡Continuemos aprendiendo! 🚀`
            );
            
            setTimeout(() => {
                startLoading();
            }, 2000);
        } else {
            showCustomModal('Error de acceso', 'Usuario o contraseña incorrectos. Por favor, verifica tus datos.', 'error');
        }
        });
    }
    
    // Permitir login con Enter
    if (loginPassword && loginBtn) {
        loginPassword.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !loginBtn.disabled) {
                loginBtn.click();
            }
        });
    }
    
    // Menú de usuario
    if (userMenuBtn && userMenu) {
        userMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            userMenu.classList.toggle('hidden');
        });
    }
    
    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function() {
        if (userMenu) userMenu.classList.add('hidden');
    });
    
    // Función de progreso
    if (progressBtn && userMenu) {
        progressBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Cerrar el menú inmediatamente
        userMenu.classList.add('hidden');
        
        const progress = getUserProgress(currentUser.id);
        const completedCourses = Object.keys(progress).length;
        
        // Generar recomendaciones según la edad
        let recommendations = '';
        if (currentUser.age >= 4 && currentUser.age <= 5) {
            recommendations = '\n🎯 Recomendado para ti:\n• Mi Primer Robot\n• Colores y Formas\n• Sonidos Mágicos';
        } else if (currentUser.age >= 6 && currentUser.age <= 10) {
            recommendations = '\n🎯 Recomendado para ti:\n• Construcción Básica\n• Programación Visual\n• Misiones Espaciales';
        }
        
        showCustomModal(
            '¡Tu Progreso!',
            `¡Hola ${currentUser.firstName}!\n\n📊 Cursos completados: ${completedCourses}\n🎂 Edad: ${currentUser.age} años\n📅 Registrado: ${new Date(currentUser.registeredAt).toLocaleDateString()}${recommendations}\n\n¡Sigue así, eres increíble! 🌟`
        );
        });
    }
    
    // Función de logout - Botón independiente
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('🔄 Iniciando logout...');
            
            // Mensaje personalizado de despedida
            const name = currentUser?.firstName || '';
            showCustomModal(
                '¡Hasta pronto!',
                name 
                    ? `¡Adiós ${name}! Esperamos verte pronto para seguir aprendiendo juntos. 👋`
                    : 'Esperamos verte pronto para seguir aprendiendo juntos. 👋'
            );
            
            // Ejecutar limpieza después de mostrar el modal
            setTimeout(() => {
                try {
                    console.log('🧹 Limpiando datos de sesión...');
                    
                    // Limpiar datos del usuario
                    currentUser = null;
                    localStorage.removeItem('robotikids_last_user');
                    
                    // Evitar auto-login eliminando parámetros de la URL
                    if (window.location.search.includes('goto=main')) {
                        window.history.replaceState({}, document.title, window.location.pathname);
                    }
                    
                    // Cambiar pantallas
                    if (mainScreen) mainScreen.classList.add('hidden');
                    if (loginScreen) loginScreen.classList.remove('hidden');
                    document.body.classList.add('overflow-hidden');
                    
                    // Limpiar formularios
                    if (loginUser) loginUser.value = '';
                    if (loginPassword) loginPassword.value = '';
                    if (regFirstName) regFirstName.value = '';
                    if (regLastName) regLastName.value = '';
                    if (regAge) regAge.value = '';
                    if (regParentName) regParentName.value = '';
                    if (regEmail) regEmail.value = '';
                    if (regPassword) regPassword.value = '';
                    
                    // Mostrar formulario de login
                    if (registerForm) registerForm.classList.add('hidden');
                    if (loginForm) loginForm.classList.remove('hidden');
                    
                    // Validar formularios
                    validateLoginForm();
                    validateRegisterForm();
                    
                    console.log('✅ Logout completado exitosamente');
                } catch (error) {
                    console.error('❌ Error durante logout:', error);
                }
            }, 2000); // Tiempo suficiente para ver el modal
        });
    }
    
    // Funcionalidad del menú de categorías
    if (category4_5 && courses4_5 && courses6_10 && category6_10 && categoryProgramming && coursesProgramming) {
        category4_5.addEventListener('click', function() {
        // Ocultar todas las secciones primero
        courses4_5.classList.add('hidden');
        courses6_10.classList.add('hidden');
        coursesProgramming.classList.add('hidden');
        
        // Mostrar la sección correspondiente
        setTimeout(() => {
            courses4_5.classList.remove('hidden');
        }, 100);
        
        // Actualizar estilos de botones
        category4_5.classList.add('bg-pink-500', 'text-white');
        category4_5.classList.remove('bg-white', 'text-purple-600');
        category6_10.classList.add('bg-white', 'text-purple-600');
        category6_10.classList.remove('bg-pink-500', 'text-white');
        categoryProgramming.classList.add('bg-white', 'text-purple-600');
        categoryProgramming.classList.remove('bg-pink-500', 'text-white');
        });
        
        category6_10.addEventListener('click', function() {
            // Ocultar todas las secciones primero
            courses4_5.classList.add('hidden');
            courses6_10.classList.add('hidden');
            coursesProgramming.classList.add('hidden');
            
            // Mostrar la sección correspondiente
            setTimeout(() => {
                courses6_10.classList.remove('hidden');
            }, 100);
            
            // Actualizar estilos de botones
            category6_10.classList.add('bg-pink-500', 'text-white');
            category6_10.classList.remove('bg-white', 'text-purple-600');
            category4_5.classList.add('bg-white', 'text-purple-600');
            category4_5.classList.remove('bg-pink-500', 'text-white');
            categoryProgramming.classList.add('bg-white', 'text-purple-600');
            categoryProgramming.classList.remove('bg-pink-500', 'text-white');
        });
        
        categoryProgramming.addEventListener('click', function() {
            // Ocultar todas las secciones primero
            courses4_5.classList.add('hidden');
            courses6_10.classList.add('hidden');
            coursesProgramming.classList.add('hidden');
            
            // Mostrar la sección correspondiente
            setTimeout(() => {
                coursesProgramming.classList.remove('hidden');
            }, 100);
            
            // Actualizar estilos de botones
            categoryProgramming.classList.add('bg-pink-500', 'text-white');
            categoryProgramming.classList.remove('bg-white', 'text-purple-600');
            category4_5.classList.add('bg-white', 'text-purple-600');
            category4_5.classList.remove('bg-pink-500', 'text-white');
            category6_10.classList.add('bg-white', 'text-purple-600');
            category6_10.classList.remove('bg-pink-500', 'text-white');
        });
    }
}

// Función para iniciar la carga
function startLoading() {
    if (currentUser) {
        loginScreen.classList.add('hidden');
        loadingScreen.classList.remove('hidden');
        
        // Simular barra de carga de 5 segundos
        let progress = 0;
        const interval = setInterval(() => {
            progress += 2;
            loadingBar.style.width = progress + '%';
            loadingText.textContent = `Cargando... ${progress}%`;
            
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    loadingScreen.classList.add('hidden');
                    mainScreen.classList.remove('hidden');
                    userNameDisplay.textContent = currentUser.firstName;
                    document.body.classList.remove('overflow-hidden');
                    
                    // Mostrar material apropiado según la edad del usuario
                    showAgeAppropriateContent();
                }, 500);
            }
        }, 100); // 100ms * 50 iteraciones = 5 segundos
    }
}

// Función para mostrar contenido apropiado según la edad
function showAgeAppropriateContent() {
    if (!currentUser || !currentUser.age) return;
    
    const userAge = currentUser.age;
    
    // Ocultar todas las secciones primero
    if (courses4_5) courses4_5.classList.add('hidden');
    if (courses6_10) courses6_10.classList.add('hidden');
    if (coursesProgramming) coursesProgramming.classList.add('hidden');
    
    // Mostrar contenido según la edad
    if (userAge >= 4 && userAge <= 5) {
        // Mostrar contenido para 4-5 años
        setTimeout(() => {
            if (courses4_5) courses4_5.classList.remove('hidden');
        }, 100);
        
        // Actualizar estilos de botones
        if (category4_5 && category6_10) {
            category4_5.classList.add('bg-pink-500', 'text-white');
            category4_5.classList.remove('bg-white', 'text-purple-600');
            category6_10.classList.add('bg-white', 'text-purple-600');
            category6_10.classList.remove('bg-pink-500', 'text-white');
        }
        
        // Mostrar mensaje personalizado
        setTimeout(() => {
            showCustomModal(
                '¡Contenido Personalizado!',
                `¡Hola ${currentUser.firstName}! Hemos preparado actividades especiales para niños de ${userAge} años. ¡Diviértete aprendiendo! 🎨🤖`
            );
        }, 1000);
        
    } else if (userAge >= 6 && userAge <= 10) {
        // Mostrar contenido para 6-10 años
        setTimeout(() => {
            if (courses6_10) courses6_10.classList.remove('hidden');
        }, 100);
        
        // Actualizar estilos de botones
        if (category4_5 && category6_10) {
            category6_10.classList.add('bg-pink-500', 'text-white');
            category6_10.classList.remove('bg-white', 'text-purple-600');
            category4_5.classList.add('bg-white', 'text-purple-600');
            category4_5.classList.remove('bg-pink-500', 'text-white');
        }
        
        // Mostrar mensaje personalizado
        setTimeout(() => {
            showCustomModal(
                '¡Contenido Personalizado!',
                `¡Hola ${currentUser.firstName}! Hemos seleccionado desafíos perfectos para niños de ${userAge} años. ¡Prepárate para programar! 🚀⚙️`
            );
        }, 1000);
        
    } else {
        // Para edades fuera del rango, mostrar contenido por defecto (4-5 años)
        setTimeout(() => {
            if (courses4_5) courses4_5.classList.remove('hidden');
        }, 100);
        
        if (category4_5 && category6_10) {
            category4_5.classList.add('bg-pink-500', 'text-white');
            category4_5.classList.remove('bg-white', 'text-purple-600');
            category6_10.classList.add('bg-white', 'text-purple-600');
            category6_10.classList.remove('bg-pink-500', 'text-white');
        }
        
        setTimeout(() => {
            showCustomModal(
                '¡Bienvenido!',
                `¡Hola ${currentUser.firstName}! Explora nuestros cursos y encuentra el que más te guste. ¡La aventura robótica te espera! 🤖✨`
            );
        }, 1000);
    }
}



// Función para verificar si debe ir al menú principal
function checkForMainMenuRedirect() {
    const urlParams = new URLSearchParams(window.location.search);
    const gotoMain = urlParams.get('goto');
    
    if (gotoMain === 'main') {
        // Limpiar el parámetro de la URL inmediatamente
        window.history.replaceState({}, document.title, window.location.pathname);
        
        // Verificar si hay un usuario logueado en localStorage
        const users = JSON.parse(localStorage.getItem('robotikids_users') || '[]');
        const lastUser = localStorage.getItem('robotikids_last_user');
        
        // Solo proceder si hay datos válidos
        if (lastUser && users.length > 0) {
            // Encontrar el último usuario logueado
            const user = users.find(u => u.id === lastUser);
            if (user && user.firstName && user.id) {
                currentUser = user;
                // Ir directamente al menú principal
                if (loginScreen) loginScreen.classList.add('hidden');
                if (mainScreen) mainScreen.classList.remove('hidden');
                if (userNameDisplay) userNameDisplay.textContent = currentUser.firstName;
                document.body.classList.remove('overflow-hidden');
                
                // Mostrar contenido apropiado según la edad
                showAgeAppropriateContent();
                
                return true;
            } else {
                // Si el usuario no es válido, limpiar datos corruptos
                localStorage.removeItem('robotikids_last_user');
            }
        }
        
        // Si no hay usuario válido, asegurar que se muestre el login
        if (loginScreen) loginScreen.classList.remove('hidden');
        if (mainScreen) mainScreen.classList.add('hidden');
        document.body.classList.add('overflow-hidden');
    }
    return false;
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    
    // Verificar si debe ir directamente al menú principal
    if (!checkForMainMenuRedirect()) {
        // Mostrar por defecto la categoría 4-5 años
        if (courses4_5) courses4_5.classList.remove('hidden');
        if (courses6_10) courses6_10.classList.add('hidden');
    }
    
    // Validar formularios inicialmente
    validateLoginForm();
    validateRegisterForm();
});

// Guardar el ID del usuario cuando hace login exitoso
function saveLastUser(userId) {
    localStorage.setItem('robotikids_last_user', userId);
}