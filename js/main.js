async function validarRutaConAPI() {
  const origen = document.getElementById('origen').value.trim();
  const destino = document.getElementById('destino').value.trim();
  const caja = document.getElementById('resultadoAPI');

  if (!origen || !destino) {
    caja.innerHTML = '<div class="alert alert-warning py-2 small">Escribe origen y destino para consultar la API.</div>';
    return;
  }

  caja.innerHTML = '<div class="text-muted small">Consultando coordenadas en Nominatim API (JSON)...</div>';
  const resOrigen = await consultarUbicacionAPI(origen);
  const resDestino = await consultarUbicacionAPI(destino);

  if (resOrigen && resDestino) {
    const coords = `${resOrigen.lat}, ${resOrigen.lon} → ${resDestino.lat}, ${resDestino.lon}`;
    document.getElementById('coordenadas').value = coords;
    caja.innerHTML = `
      <div class="alert alert-success py-2 small mb-0">
        <strong><i class="bi bi-geo-alt-fill"></i> Ubicación verificada (API JSON):</strong><br>
        • Origen: ${resOrigen.direccion.split(',')[0]} (${resOrigen.lat}, ${resOrigen.lon})<br>
        • Destino: ${resDestino.direccion.split(',')[0]} (${resDestino.lat}, ${resDestino.lon})
      </div>`;
  } else {
    caja.innerHTML = '<div class="alert alert-danger py-2 small mb-0">No se encontraron coordenadas exactas en León, intenta con otro punto.</div>';
  }
}

// CRUD CONDUCTOR
function guardarViaje(e, usuario) {
  e.preventDefault();
  const viajes = JSON.parse(localStorage.getItem('cumara_viajes')) || [];
  const idEditando = document.getElementById('viajeId').value;

  const nuevoViaje = {
    id: idEditando ? Number(idEditando) : Date.now(),
    conductorCorreo: usuario.correo,
    conductorNombre: usuario.nombre,
    telefono: usuario.telefono,
    origen: document.getElementById('origen').value.trim(),
    destino: document.getElementById('destino').value.trim(),
    fecha: document.getElementById('fecha').value,
    hora: document.getElementById('hora').value,
    asientos: Number(document.getElementById('asientos').value),
    costo: Number(document.getElementById('costo').value),
    coordenadas: document.getElementById('coordenadas').value || 'Sin validar con API',
    pasajeros: []
  };

  if (idEditando) {
    const index = viajes.findIndex(v => v.id === Number(idEditando));
    if (index !== -1) {
      nuevoViaje.pasajeros = viajes[index].pasajeros;
      viajes[index] = nuevoViaje;
    }
  } else {
    viajes.push(nuevoViaje);
  }

  localStorage.setItem('cumara_viajes', JSON.stringify(viajes));
  document.getElementById('formViaje').reset();
  document.getElementById('viajeId').value = '';
  document.getElementById('resultadoAPI').innerHTML = '';
  renderizarViajesConductor(usuario);
}

function cargarEdicion(id) {
  const viajes = JSON.parse(localStorage.getItem('cumara_viajes')) || [];
  const v = viajes.find(item => item.id === id);
  if (!v) return;

  document.getElementById('viajeId').value = v.id;
  document.getElementById('origen').value = v.origen;
  document.getElementById('destino').value = v.destino;
  document.getElementById('fecha').value = v.fecha;
  document.getElementById('hora').value = v.hora;
  document.getElementById('asientos').value = v.asientos;
  document.getElementById('costo').value = v.costo;
  document.getElementById('coordenadas').value = v.coordenadas;
  window.scrollTo(0, 0);
}

function eliminarViaje(id, callback) {
  if (!confirm('¿Confirmas que deseas eliminar/cancelar este viaje?')) return;
  let viajes = JSON.parse(localStorage.getItem('cumara_viajes')) || [];
  viajes = viajes.filter(v => v.id !== id);
  localStorage.setItem('cumara_viajes', JSON.stringify(viajes));
  callback();
}

function renderizarViajesConductor(usuario) {
  const viajes = JSON.parse(localStorage.getItem('cumara_viajes')) || [];
  const misViajes = viajes.filter(v => v.conductorCorreo === usuario.correo);
  const contenedor = document.getElementById('listaMisViajes');
  contenedor.innerHTML = '';

  if (misViajes.length === 0) {
    contenedor.innerHTML = '<div class="col-12"><div class="alert alert-info">Aún no has publicado viajes.</div></div>';
    return;
  }

  misViajes.forEach(v => {
    contenedor.innerHTML += `
      <div class="col-12 col-md-6">
        <div class="card h-100 shadow-sm border-0 overflow-hidden">
          <img src="img/mapa-ruta.png" alt="Mapa simulado de ruta" class="card-img-top" style="height: 125px; object-fit: cover;">
          <div class="card-body">
            <h5 class="card-title fw-bold text-cumara">${v.origen} → ${v.destino}</h5>
            <p class="small mb-1"><i class="bi bi-calendar-event me-1"></i><strong>Fecha/Hora:</strong> ${v.fecha} • ${v.hora}</p>
            <p class="small mb-1"><i class="bi bi-people me-1"></i><strong>Asientos libres:</strong> ${v.asientos} | <strong>Aportación:</strong> $${v.costo}</p>
            <p class="small text-muted mb-2"><i class="bi bi-geo-alt me-1"></i><strong>GPS (API):</strong> ${v.coordenadas}</p>
            <p class="small mb-3"><strong>Pasajeros (${v.pasajeros.length}):</strong> ${v.pasajeros.join(', ') || 'Ninguno aún'}</p>
            <div class="d-flex gap-2">
              <button class="btn btn-sm btn-warning w-50 rounded-pill" onclick="cargarEdicion(${v.id})"><i class="bi bi-pencil-square me-1"></i>Editar</button>
              <button class="btn btn-sm btn-danger w-50 rounded-pill" onclick="eliminarViaje(${v.id}, () => renderizarViajesConductor(usuarioActivo))"><i class="bi bi-trash me-1"></i>Eliminar</button>
            </div>
          </div>
        </div>
      </div>`;
  });
}

// CRUD PASAJERO
function renderizarViajesPasajero(usuario) {
  const viajes = JSON.parse(localStorage.getItem('cumara_viajes')) || [];
  const filtro = (document.getElementById('buscadorViajes')?.value || '').toLowerCase();
  const contenedor = document.getElementById('listaViajesPasajero');
  contenedor.innerHTML = '';

  const filtrados = viajes.filter(v =>
    v.origen.toLowerCase().includes(filtro) || v.destino.toLowerCase().includes(filtro)
  );

  if (filtrados.length === 0) {
    contenedor.innerHTML = '<div class="col-12"><div class="alert alert-info">No se encontraron rutas con ese filtro.</div></div>';
    return;
  }

  filtrados.forEach(v => {
    const yaReservo = v.pasajeros.includes(usuario.correo);
    let accionHtml = '';

    if (yaReservo) {
      accionHtml = `
        <div class="alert alert-success py-1 px-2 small mb-2">
          <i class="bi bi-check-circle-fill me-1"></i>Lugar apartado • Tel: <strong>${v.telefono}</strong>
        </div>
        <button class="btn btn-sm btn-outline-danger w-100 rounded-pill" onclick="cancelarReserva(${v.id})">Cancelar mi lugar</button>`;
    } else if (v.asientos > 0) {
      accionHtml = `<button class="btn btn-sm btn-cumara w-100 rounded-pill fw-semibold" onclick="reservarAsiento(${v.id})">Reservar asiento ($${v.costo} MXN)</button>`;
    } else {
      accionHtml = `<button class="btn btn-sm btn-secondary w-100 rounded-pill" disabled>Sin lugares</button>`;
    }

    contenedor.innerHTML += `
      <div class="col-12 col-md-6 col-xl-4">
        <div class="card h-100 shadow-sm border-0 overflow-hidden">
          <img src="img/mapa-ruta.png" alt="Mapa simulado del viaje" class="card-img-top" style="height: 130px; object-fit: cover;">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title fw-bold text-cumara">${v.origen} → ${v.destino}</h5>
            <p class="small mb-1"><i class="bi bi-person me-1"></i><strong>Conductor:</strong> ${v.conductorNombre}</p>
            <p class="small mb-1"><i class="bi bi-clock me-1"></i><strong>Salida:</strong> ${v.fecha} a las ${v.hora}</p>
            <p class="small mb-1"><i class="bi bi-car-front me-1"></i><strong>Lugares disponibles:</strong> ${v.asientos}</p>
            <p class="small text-muted mb-3"><i class="bi bi-geo-alt me-1"></i><strong>GPS (API):</strong> ${v.coordenadas}</p>
            <div class="mt-auto">${accionHtml}</div>
          </div>
        </div>
      </div>`;
  });
}

function reservarAsiento(id) {
  const viajes = JSON.parse(localStorage.getItem('cumara_viajes')) || [];
  const viaje = viajes.find(v => v.id === id);
  if (viaje && viaje.asientos > 0 && !viaje.pasajeros.includes(usuarioActivo.correo)) {
    viaje.asientos -= 1;
    viaje.pasajeros.push(usuarioActivo.correo);
    localStorage.setItem('cumara_viajes', JSON.stringify(viajes));
    renderizarViajesPasajero(usuarioActivo);
  }
}

function cancelarReserva(id) {
  const viajes = JSON.parse(localStorage.getItem('cumara_viajes')) || [];
  const viaje = viajes.find(v => v.id === id);
  if (viaje) {
    viaje.asientos += 1;
    viaje.pasajeros = viaje.pasajeros.filter(c => c !== usuarioActivo.correo);
    localStorage.setItem('cumara_viajes', JSON.stringify(viajes));
    renderizarViajesPasajero(usuarioActivo);
  }
}

// CRUD ADMIN
function renderizarPanelAdmin() {
  const usuarios = JSON.parse(localStorage.getItem('cumara_usuarios')) || [];
  const viajes = JSON.parse(localStorage.getItem('cumara_viajes')) || [];

  const tbodyUsuarios = document.getElementById('tablaUsuariosAdmin');
  tbodyUsuarios.innerHTML = '';
  usuarios.forEach(u => {
    tbodyUsuarios.innerHTML += `
      <tr>
        <td>${u.nombre}</td>
        <td>${u.correo}</td>
        <td><span class="badge bg-secondary">${u.rol}</span></td>
        <td>
          ${u.rol !== 'admin' ? `<button class="btn btn-sm btn-outline-danger" onclick="eliminarUsuarioAdmin(${u.id})">Dar de baja</button>` : 'Protegido'}
        </td>
      </tr>`;
  });

  const tbodyViajes = document.getElementById('tablaViajesAdmin');
  tbodyViajes.innerHTML = '';
  viajes.forEach(v => {
    tbodyViajes.innerHTML += `
      <tr>
        <td>${v.origen} → ${v.destino}</td>
        <td>${v.conductorNombre}</td>
        <td>${v.fecha} ${v.hora}</td>
        <td>${v.asientos}</td>
        <td>
          <button class="btn btn-sm btn-danger" onclick="eliminarViaje(${v.id}, renderizarPanelAdmin)">Eliminar</button>
        </td>
      </tr>`;
  });
}

function eliminarUsuarioAdmin(id) {
  if (!confirm('¿Dar de baja a este usuario?')) return;
  let usuarios = JSON.parse(localStorage.getItem('cumara_usuarios')) || [];
  usuarios = usuarios.filter(u => u.id !== id);
  localStorage.setItem('cumara_usuarios', JSON.stringify(usuarios));
  renderizarPanelAdmin();
}
