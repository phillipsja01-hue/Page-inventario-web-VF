/******************************************
 *      SISTEMA DE LOGEO / AUTENTICACIÓN
 ******************************************/

// Crear usuarios iniciales si no existen
if (!localStorage.getItem("usuarios")) {
    localStorage.setItem(
        "usuarios",
        JSON.stringify([{ usuario: "admin", pass: "1234" }])
    );
}

// 🔥 Nombre único y permanente para la sesión
const SESSION_KEY = "usuario_activo";

// Función para verificar si hay sesión activa
function verificarLogin() {
    const pagina = location.pathname.split("/").pop() || "index.html";

    // Permitir acceso libre al login
    if (pagina.includes("index")) return;

    // Si no hay sesión → volver al login
    if (!localStorage.getItem(SESSION_KEY)) {
        location.href = "index.html";
    }
}
verificarLogin();

/******************************************
 *             LOGIN
 ******************************************/

const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const user = document.getElementById("username").value.trim();
        const pass = document.getElementById("password").value.trim();

        const usuarios = JSON.parse(localStorage.getItem("usuarios"));

        const valido = usuarios.find(
            (u) => u.usuario === user && u.pass === pass
        );

        if (valido) {
            localStorage.setItem(SESSION_KEY, user);
            location.href = "home.html";
        } else {
            alert("Usuario o contraseña incorrectos");
        }
    });
}

// Logout
const logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem(SESSION_KEY);
        location.href = "index.html";
    });
}

/******************************************
 *        SISTEMA DE INVENTARIO
 ******************************************/

// Crear inventario si no existe
if (!localStorage.getItem("productos")) {
    localStorage.setItem("productos", JSON.stringify([]));
}

// ⭐ AGREGAR PRODUCTOS DE EJEMPLO SOLO SI EL INVENTARIO ESTÁ VACÍO
let prodIniciales = JSON.parse(localStorage.getItem("productos"));
if (prodIniciales.length === 0) {
    const ejemplo = [
        { id: 1, nombre: "Laptop Lenovo", categoria: "Tecnología", cantidad: 10, precio: 450 },
        { id: 2, nombre: "Mouse Inalámbrico", categoria: "Accesorios", cantidad: 50, precio: 12 },
        { id: 3, nombre: "Teclado Mecánico", categoria: "Accesorios", cantidad: 20, precio: 35 },
        { id: 4, nombre: "Monitor 24''", categoria: "Pantallas", cantidad: 15, precio: 120 },
        { id: 5, nombre: "Silla Ergonómica", categoria: "Mobiliario", cantidad: 8, precio: 180 }
    ];

    localStorage.setItem("productos", JSON.stringify(ejemplo));
}

/******************************************
 *        RENDERIZAR TABLA DE PRODUCTOS
 ******************************************/

// Renderizar tabla de productos
function renderizarTabla() {
    const tbody = document.querySelector("tbody");
    if (!tbody) return;

    tbody.innerHTML = "";

    const productos = JSON.parse(localStorage.getItem("productos"));

    productos.forEach((p) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${p.id}</td>
            <td>${p.nombre}</td>
            <td>${p.categoria}</td>
            <td>${p.cantidad}</td>
            <td>$${p.precio}</td>
            <td>
                <button class="btn btn-warning btn-sm editar" data-id="${p.id}">Editar</button>
                <button class="btn btn-danger btn-sm eliminar" data-id="${p.id}">Eliminar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

/******************************************
 *        AGREGAR PRODUCTO
 ******************************************/

const formAgregar = document.getElementById("form-agregar");
if (formAgregar) {
    formAgregar.addEventListener("submit", (e) => {
        e.preventDefault();

        const productos = JSON.parse(localStorage.getItem("productos"));

        const nuevo = {
            id: Date.now(),
            nombre: document.getElementById("nombre").value,
            categoria: document.getElementById("categoria").value,
            cantidad: document.getElementById("cantidad").value,
            precio: document.getElementById("precio").value,
        };

        productos.push(nuevo);
        localStorage.setItem("productos", JSON.stringify(productos));

        alert("Producto agregado correctamente");
        location.href = "productos.html";
    });
}

/******************************************
 *        CONFIGURACIÓN DE USUARIOS
 ******************************************/

function cargarConfiguracion() {
    const lista = document.getElementById("lista-usuarios");
    if (!lista) return;

    const usuarios = JSON.parse(localStorage.getItem("usuarios"));

    lista.innerHTML = "";
    usuarios.forEach((u) => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between";
        li.innerHTML = `
            <span>${u.usuario}</span>
            <button class="btn btn-danger btn-sm eliminar-usuario" data-user="${u.usuario}">X</button>
        `;
        lista.appendChild(li);
    });
}

// Crear nuevo usuario
const formNuevoUsuario = document.getElementById("form-nuevo-usuario");
if (formNuevoUsuario) {
    formNuevoUsuario.addEventListener("submit", (e) => {
        e.preventDefault();

        const usuarios = JSON.parse(localStorage.getItem("usuarios"));

        const nuevo = {
            usuario: document.getElementById("nuevo-usuario").value.trim(),
            pass: document.getElementById("nueva-contraseña").value.trim(),
        };

        usuarios.push(nuevo);
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        alert("Usuario creado");
        location.reload();
    });
}

