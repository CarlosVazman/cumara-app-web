function iniciarSesion(correo, pass) {
  const usuarios = JSON.parse(localStorage.getItem('cumara_usuarios')) || [];
  const usuario = usuarios.find(u => u.correo === correo && u.pass === pass);
  if (!usuario) return false;
  sessionStorage.setItem('cumara_sesion', JSON.stringify(usuario));
  return true;
}

function registrarUsuario(nuevo) {
  const usuarios = JSON.parse(localStorage.getItem('cumara_usuarios')) || [];
  if (usuarios.some(u => u.correo === nuevo.correo)) {
    return { ok: false, mensaje: 'Este correo ya está registrado.' };
  }
  nuevo.id = Date.now();
  usuarios.push(nuevo);
  localStorage.setItem('cumara_usuarios', JSON.stringify(usuarios));
  return { ok: true };
}

function actualizarPerfilUsuario(datosActualizados) {
  const usuarios = JSON.parse(localStorage.getItem('cumara_usuarios')) || [];
  const idx = usuarios.findIndex(u => u.id === datosActualizados.id);
  if (idx === -1) return false;

  usuarios[idx] = { ...usuarios[idx], ...datosActualizados };
  localStorage.setItem('cumara_usuarios', JSON.stringify(usuarios));
  sessionStorage.setItem('cumara_sesion', JSON.stringify(usuarios[idx]));
  return true;
}

function protegerVista(rolesPermitidos = []) {
  const raw = sessionStorage.getItem('cumara_sesion');
  if (!raw) {
    window.location.href = 'index.html';
    return null;
  }
  const usuario = JSON.parse(raw);
  if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(usuario.rol)) {
    redirigirPorRol(usuario.rol);
    return null;
  }
  return usuario;
}

function redirigirPorRol(rol) {
  if (rol === 'conductor') window.location.href = 'conductor.html';
  else if (rol === 'admin') window.location.href = 'admin.html';
  else window.location.href = 'pasajero.html';
}

function cerrarSesion() {
  sessionStorage.removeItem('cumara_sesion');
  window.location.href = 'index.html';
}

// Renderiza la barra superior (#0B5D67) y el menú lateral menta (#E3F3F0) idéntico al boceto de Figma
function cargarLayoutFigma(usuario, paginaActiva) {
  const contenedor = document.getElementById('layoutApp');
  if (!contenedor || !usuario) return;

  const panelUrl = usuario.rol === 'conductor' ? 'conductor.html' : (usuario.rol === 'admin' ? 'admin.html' : 'pasajero.html');
  const labelPanel = usuario.rol === 'conductor' ? 'Publicar y Mis Viajes' : (usuario.rol === 'admin' ? 'Panel Admin' : 'Buscar Viajes');

  contenedor.innerHTML = `
    <!-- Barra superior oscura (#0B5D67) igual al boceto Figma -->
    <header class="navbar navbar-dark bg-cumara-oscuro sticky-top px-3 shadow-sm" style="height: 64px;">
      <div class="d-flex align-items-center gap-2">
        <button class="btn btn-outline-light d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#menuLateral" aria-label="Abrir menú">
          <i class="bi bi-list fs-4"></i>
        </button>
        <a href="${panelUrl}" class="d-flex align-items-center gap-2 text-white text-decoration-none fw-bold fs-5">
          <img src="img/logo-cumara.png" alt="Logo CUMARA" class="bg-white rounded px-1" style="height: 36px;">
          <span>${usuario.nombre}</span>
        </a>
      </div>
      <div class="d-flex align-items-center gap-3">
        <span class="badge bg-light text-dark text-uppercase d-none d-sm-inline">${usuario.rol}</span>
        <a href="notificaciones.html" class="text-white fs-5" title="Notificaciones"><i class="bi bi-bell-fill"></i></a>
        <a href="perfil.html" class="btn btn-light btn-sm rounded-circle fw-bold text-cumara" style="width: 36px; height: 36px; line-height: 24px;" title="Mi Perfil">
          ${usuario.nombre.charAt(0).toUpperCase()}
        </a>
      </div>
    </header>

    <!-- Menú lateral menta claro (Offcanvas en móvil, fijo en escritorio) -->
    <aside class="offcanvas-lg offcanvas-start bg-cumara-menta sidebar-figma p-3 d-flex flex-column border-end" tabindex="-1" id="menuLateral">
      <div class="d-flex justify-content-between align-items-center d-lg-none mb-3 pb-2 border-bottom">
        <span class="fw-bold text-cumara">Menú CUMARA</span>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" data-bs-target="#menuLateral"></button>
      </div>

      <nav class="nav flex-column gap-1 mb-auto">
        <a class="nav-link ${paginaActiva === 'panel' ? 'active' : ''}" href="${panelUrl}">
          <i class="bi bi-car-front-fill me-2"></i>${labelPanel}
        </a>
        <a class="nav-link ${paginaActiva === 'notificaciones' ? 'active' : ''}" href="notificaciones.html">
          <i class="bi bi-bell-fill me-2"></i>Notificaciones
        </a>
        <a class="nav-link ${paginaActiva === 'calificaciones' ? 'active' : ''}" href="calificaciones.html">
          <i class="bi bi-star-fill me-2"></i>Calificaciones
        </a>
        <a class="nav-link ${paginaActiva === 'perfil' ? 'active' : ''}" href="perfil.html">
          <i class="bi bi-person-fill me-2"></i>Mi perfil
        </a>
      </nav>

      <div class="pt-3 border-top border-secondary border-opacity-25">
        <button onclick="cerrarSesion()" class="nav-link btn btn-link text-start w-100 text-decoration-none">
          <i class="bi bi-box-arrow-right me-2"></i>Cerrar sesión
        </button>
      </div>
    </aside>`;
}
