// ==========================
// Animación del logo
// ==========================
const logo = document.getElementById('logo');
if (logo) {
    let scaleUp = true;
    setInterval(() => {
        if (scaleUp) {
            logo.style.transform = 'scale(1.15) rotate(-2deg)';
            logo.style.filter = 'drop-shadow(0 0 20px rgba(255,255,255,0.7))';
        } else {
            logo.style.transform = 'scale(1) rotate(0deg)';
            logo.style.filter = 'drop-shadow(0 0 10px rgba(0,0,0,0.3))';
        }
        scaleUp = !scaleUp;
    }, 1200);

    logo.addEventListener('mouseenter', () => {
        logo.style.transform = 'scale(1.25) rotate(0deg)';
        logo.style.filter = 'drop-shadow(0 0 25px rgba(255,255,255,0.9))';
    });

    logo.addEventListener('mouseleave', () => {
        logo.style.transform = 'scale(1) rotate(0deg)';
        logo.style.filter = 'drop-shadow(0 0 10px rgba(0,0,0,0.3))';
    });
}

// ==========================
// Partículas de fondo uwuuu! aaa
// ==========================
function initParticles() {
    const canvas = document.getElementById('particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const total = 80;

    for (let i = 0; i < total; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 3 + 1,
            dx: (Math.random() - 0.5) * 1.5,
            dy: (Math.random() - 0.5) * 1.5,
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255,255,255,0.7)';
            ctx.fill();
            p.x += p.dx;
            p.y += p.dy;

            // rebote en los bordes
            if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        });
        requestAnimationFrame(animate);
    }
    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ==========================
// Mostrar login / registro xd
// ==========================
function mostrarLogin() {
    document.getElementById('registro').style.display = 'none';
    document.getElementById('login').style.display = 'flex';
    limpiarMensajes();
}

function mostrarRegistro() {
    document.getElementById('login').style.display = 'none';
    document.getElementById('registro').style.display = 'flex';
    limpiarMensajes();
}

// ==========================
// Limpiar errores de pantalla
// ==========================
function limpiarMensajes() {
    document.querySelectorAll('.error').forEach(span => {
        span.textContent = '';
        span.classList.remove('show');
    });
}

// ==========================
// Mostrar error
// ==========================
function mostrarError(id, mensaje) {
    const span = document.getElementById(id);
    if (span) {
        span.textContent = mensaje;
        span.classList.add('show');
    }
}

// ==========================
// Función de registro (MySQL backend) El backend Acuerdense que es el area de "BD"
// ==========================
function registrar() {
    limpiarMensajes();

    const nombre = document.getElementById('nombre').value.trim();
    const apellidos = document.getElementById('apellidos').value.trim();
    const edad = parseInt(document.getElementById('edad').value);
    const fechaNacimiento = document.getElementById('fechaNacimiento').value;
    const telefono = document.getElementById('telefono').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const direccion = document.getElementById('direccion').value.trim();
    const contraseña = document.getElementById('contraseña').value;

    let valido = true;

    if (!nombre) { mostrarError('nombreError', 'El nombre es obligatorio'); valido = false; }
    if (!apellidos) { mostrarError('apellidosError', 'Los apellidos son obligatorios'); valido = false; }
    if (!edad || edad < 18) { mostrarError('edadError', 'Debes ser mayor de 18 años'); valido = false; }
    if (!fechaNacimiento) { mostrarError('fechaError', 'La fecha es obligatoria'); valido = false; }
    const telRegex = /^\d{10}$/;
    if (!telRegex.test(telefono)) { mostrarError('telefonoError', 'El teléfono debe tener 10 dígitos'); valido = false; }
    if (!correo) { mostrarError('correoError', 'El correo es obligatorio'); valido = false; }
    if (!direccion) { mostrarError('direccionError', 'La dirección es obligatoria'); valido = false; }
    if (!contraseña) { mostrarError('contraseñaError', 'La contraseña es obligatoria'); valido = false; }

    if (!valido) return;

    // --------------------------
    // Aquí enviamos registro al backend que conecta MySQL Segun estan trabajando en MYSQL....
    // Backend debe hacer INSERT INTO usuarios ...
    // --------------------------
    fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, apellidos, edad, fechaNacimiento, telefono, correo, direccion, contraseña })
    })
    .then(res => res.json())
    .then(data => {
        if(data.success){
            alert('¡Registro exitoso!');
            mostrarLogin();
        } else {
            alert(data.message);
        }
    })
    .catch(err => console.error('Error al registrar:', err));
}

// ==========================
// Función de login (MySQL backend)
// ==========================
function iniciarSesion() {
    limpiarMensajes();

    const correo = document.getElementById('usuarioLogin').value.trim();
    const contraseña = document.getElementById('contraseñaLogin').value;

    let valido = true;
    if (!correo) { mostrarError('loginCorreoError', 'Ingresa tu correo'); valido = false; }
    if (!contraseña) { mostrarError('loginContraseñaError', 'Ingresa tu contraseña'); valido = false; }
    if (!valido) return;

    // --------------------------
    // Mandar login al backend que revisa MySQL. ... El que lo lea es PK
    // Backend hace SELECT * FROM usuarios WHERE correo= AND contraseña=   SI TIENEN DUDAS DIGANME OSEA ME REFIERO AL JS!
    // --------------------------
    fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, contraseña })
    })
    .then(res => res.json())
    .then(data => {
        if(data.success){
            mostrarPerfil(data.usuario);
        } else {
            mostrarError('loginCorreoError', data.message);
        }
    })
    .catch(err => console.error('Error al iniciar sesión:', err));
}

// ==========================
// Mostrar perfil
// ==========================
function mostrarPerfil(usuario) {
    const container = document.createElement('div');
    container.className = 'profile-card';
    container.innerHTML = `
        <h2>Perfil de Usuario</h2>
        <p><strong>Nombre:</strong> ${usuario.nombre} ${usuario.apellidos}</p>
        <p><strong>Edad:</strong> ${usuario.edad}</p>
        <p><strong>Fecha de nacimiento:</strong> ${usuario.fechaNacimiento}</p>
        <p><strong>Teléfono:</strong> ${usuario.telefono}</p>
        <p><strong>Correo:</strong> ${usuario.correo}</p>
        <p><strong>Dirección:</strong> ${usuario.direccion}</p>
        <button onclick="location.reload()">Cerrar sesión</button>
    `;
    document.body.innerHTML = '';
    document.body.appendChild(container);
}

// ==========================
// Mensaje de bienvenida
// ==========================
function mostrarBienvenida() {
    const now = new Date();
    const hora = now.getHours();
    let mensaje = '';
    if (hora >= 6 && hora < 12) mensaje = '¡Buenos días!';
    else if (hora >= 12 && hora < 18) mensaje = '¡Buenas tardes!';
    else mensaje = '¡Buenas noches!';

    const bienvenidaDiv = document.getElementById('bienvenida');
    if (bienvenidaDiv) bienvenidaDiv.textContent = mensaje;
}

// ==========================
// Ejecutar al cargar
// ==========================
window.onload = function() {
    mostrarBienvenida();
    initParticles(); // inicializamos partículas al cargar
};