// ============================================
// CLASE 1: CONTROL DE LOGIN Y SESSIONSTORAGE
// ============================================

// 📌 EXPLICACIÓN: sessionStorage vs localStorage
// - sessionStorage: los datos se borran al cerrar la pestaña/ventana del navegador.
// - localStorage: los datos persisten hasta que los borremos manualmente.
// Para un login usamos sessionStorage porque queremos que al cerrar el navegador
// el usuario tenga que volver a identificarse (más seguro).
/*  Podríamos guardar:
    - productos agregados
    - cantidades
    - total del carrito
    - usuario logueado
    - tema oscuro
    - preferencias 
    
    Podríamos guardar:
    Abrir:
    F12 0 Ctrll + Shift + I
    Application
    Session Storage*/
const usuarioLogueado = sessionStorage.getItem("usuario");

// 📌 REDIRECCIONES CONDICIONALES
// Si estoy en login.html y ya hay sesión activa → no tiene sentido mostrar el login
if (window.location.pathname.includes("login.html") && usuarioLogueado) {
    window.location.href = "index.html";
}

// Si NO estoy en login.html y tampoco hay sesión → redirijo al login
// El operador ! significa "NO". !usuarioLogueado = "no hay usuario logueado"
if (!window.location.pathname.includes("login.html") && !usuarioLogueado) {
    window.location.href = "login.html";
}

// 📌 MOSTRAR EL NOMBRE DEL USUARIO EN EL BOTÓN DE LOGOUT
if (usuarioLogueado) {
    const logoutLink = document.getElementById("logoutLink");
    if (logoutLink) {
        logoutLink.textContent = `🚪 Cerrar sesión (${usuarioLogueado})`;
    }
}

// ============================================
// CLASE 2: FORMULARIO DE LOGIN (simulado sin backend)
// ============================================

const loginForm = document.getElementById("loginForm");//declaramos la variable loginForm y le asignamos el elemento del DOM con id "loginForm"
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {//addEventListener es un método que permite escuchar eventos en un elemento del DOM. En este caso, escuchamos el evento "submit" del formulario de login.
        e.preventDefault(); // Evita que el formulario recargue la página
        
        const username = document.getElementById("username").value.trim();
        
        // Validación simple: si el campo está vacío, mostramos alerta
        if (username === "") {
            alert("Por favor, ingresá tu nombre de usuario");
            return;
        }
        
        // Guardamos en sessionStorage (persiste mientras la pestaña esté abierta)
        sessionStorage.setItem("usuario", username);
        
        // Redirigimos al index (página principal de la tienda)
        window.location.href = "index.html";
    });
}

// ============================================
// CLASE 3: LOGOUT (CERRAR SESIÓN)
// ============================================

// Buscamos el enlace de "Cerrar sesión" en cualquier página
const logoutLink = document.getElementById("logoutLink");
if (logoutLink && usuarioLogueado) {
    logoutLink.addEventListener("click", (e) => {
        e.preventDefault(); // Evita que siga el enlace href original
        
        // Eliminamos el item "usuario" del sessionStorage
        sessionStorage.removeItem("usuario");
        
        // Redirigimos al login
        window.location.href = "login.html";
    });
}

// ============================================
// CLASE 4: ESTRUCTURA DE DATOS PARA NAVBAR DINÁMICO
// ============================================

// 📌 Array de objetos: cada objeto representa una página del menú
// Esta estructura es mantenible: si queremos agregar una página nueva,
// solo agregamos un objeto más al array.
const paginas = [//array de objetos llamado paginas, cada objeto tiene dos propiedades: titulo y url. Este array se puede usar para generar un navbar dinámico en todas las páginas del sitio.
    { titulo: "🏠 Inicio", url: "index.html" },
    { titulo: "📦 Cat 1", url: "pages/cat1.html" },
    { titulo: "📦 Cat 2", url: "pages/cat2.html" },
    { titulo: "📦 Cat 3", url: "pages/cat3.html" },
    { titulo: "🛒 Carrito", url: "pages/carrito.html" }
];

// ============================================
// NAVBAR DINÁMICO (CÓDIGO COMENTADO PARA EXPLICAR EN CLASE)
// ============================================

/*
📌 EXPLICACIÓN: ¿Por qué un navbar dinámico es mejor?
- Con el hardcodeado, si queremos cambiar un enlace, debemos modificar 5 archivos HTML.
- Con el dinámico, modificamos SOLO el array 'paginas' y todas las páginas se actualizan.
- También podemos ocultar/mostrar items según el rol del usuario (admin, cliente, etc.)
*/
function generarNavbarDinamico() {
    const menu = document.getElementById("menuDinamico");
    if (!menu) return;
    
    menu.innerHTML = ""; // Limpiamos el contenido existente
    
    // Recorremos el array con forEach
    paginas.forEach(pagina => {
        const li = document.createElement("li");
        li.className = "nav-item";
        
        const a = document.createElement("a");
        a.className = "nav-link";
        a.href = pagina.url;
        a.textContent = pagina.titulo;
        
        li.appendChild(a);
        menu.appendChild(li);
    });
    
    // Agregamos el botón de logout dinámicamente
    const liLogout = document.createElement("li");
    liLogout.className = "nav-item";
    
    const aLogout = document.createElement("a");
    aLogout.className = "nav-link text-danger";
    aLogout.href = "login.html";
    aLogout.textContent = "🚪 Cerrar sesión";
    aLogout.id = "logoutLinkDinamico";
    
    liLogout.appendChild(aLogout);
    menu.appendChild(liLogout);
}

// Llamamos a la función SOLO si existe el navbar dinámico
if (document.getElementById("navbarDinamico")) {
    generarNavbarDinamico();
}


// ============================================
// CLASE 5: COMPONENTE DE CANTIDAD (BOTONES + / -)
// ============================================

// 📌 Explicación: Este código selecciona TODOS los botones con clase "btn-cantidad"
// y les agrega un evento click. Cada botón sabe si es "+" o "-" por su atributo data-accion.

document.querySelectorAll(".btn-cantidad").forEach(btn => {
    btn.addEventListener("click", function() {
        // closest() busca el contenedor más cercano con la clase "card" o "card-body"
        // Es más robusto que usar parentElement repetidamente.
        const card = this.closest(".card, .card-body");
        const cantidadSpan = card.querySelector(".cantidad-producto");
        let cantidad = parseInt(cantidadSpan.textContent);
        
        if (this.dataset.accion === "mas") {
            cantidad++;
        } else if (this.dataset.accion === "menos" && cantidad > 1) {
            cantidad--;
        }
        
        cantidadSpan.textContent = cantidad;
    });
});

// 📌 BONUS: Pequeño mensaje en consola para el profesor
console.log("✅ Script cargado correctamente");
console.log("📌 Usuario logueado:", sessionStorage.getItem("usuario") || "No hay sesión activa");