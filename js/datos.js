function inicializarDatos() {
  if (!localStorage.getItem('cumara_usuarios')) {
    const usuariosBase = [
      { id: 1, nombre: 'Admin Cumara', correo: 'admin@cumara.com', pass: '1234', rol: 'admin', telefono: '4770000000' },
      { id: 2, nombre: 'Carlos Conductor', correo: 'conductor@cumara.com', pass: '1234', rol: 'conductor', telefono: '4771234567' },
      { id: 3, nombre: 'Uriel Pasajero', correo: 'pasajero@cumara.com', pass: '1234', rol: 'pasajero', telefono: '4779876543' }
    ];
    localStorage.setItem('cumara_usuarios', JSON.stringify(usuariosBase));
  }

  if (!localStorage.getItem('cumara_viajes')) {
    const viajesBase = [
      {
        id: 101,
        conductorCorreo: 'conductor@cumara.com',
        conductorNombre: 'Carlos Conductor',
        telefono: '4771234567',
        origen: 'Plaza Mayor, León',
        destino: 'Universidad Tecnológica de León (UTL)',
        fecha: '2026-12-06',
        hora: '07:30',
        asientos: 3,
        costo: 25,
        coordenadas: '21.1583, -101.6947 → 21.0645, -101.5794',
        pasajeros: []
      },
      {
        id: 102,
        conductorCorreo: 'conductor@cumara.com',
        conductorNombre: 'Carlos Conductor',
        telefono: '4771234567',
        origen: 'Centro Max, León',
        destino: 'Zona Piel / Central Camionera',
        fecha: '2026-12-06',
        hora: '14:15',
        asientos: 2,
        costo: 20,
        coordenadas: '21.1026, -101.6421 → 21.1165, -101.6669',
        pasajeros: []
      }
    ];
    localStorage.setItem('cumara_viajes', JSON.stringify(viajesBase));
  }
}

inicializarDatos();
