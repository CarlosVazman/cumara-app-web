async function consultarUbicacionAPI(lugar) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(lugar + ', Leon, Guanajuato, Mexico')}`;
  try {
    const respuesta = await fetch(url, { headers: { 'Accept-Language': 'es' } });
    if (!respuesta.ok) throw new Error('Error de red al consultar API');
    const datos = await respuesta.json();
    if (!datos || datos.length === 0) return null;

    return {
      direccion: datos[0].display_name,
      lat: parseFloat(datos[0].lat).toFixed(4),
      lon: parseFloat(datos[0].lon).toFixed(4)
    };
  } catch (error) {
    console.error('Error en API REST JSON:', error);
    return null;
  }
}
