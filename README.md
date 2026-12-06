# CUMARA — Plataforma Web de Movilidad Compartida

Aplicación web responsiva desarrollada para la materia de **Aplicaciones Web** (Universidad Tecnológica de León, grupo LDSM_402).

## Integrantes y Roles del Equipo
- **Carlos Roberto Manríquez Vázquez** (25001435) — Coordinador, gestor de repositorio, integración de API REST JSON y diseño visual.
- **Exon Uriel Estrada Calderón** (25001442) — Desarrollador Front-End 1: Inicio de sesión, registro, edición de perfil (`sessionStorage` / `localStorage`) y menú lateral.
- **Miguel Ángel Piña Ramírez** (25000501) — Desarrollador Front-End 2: Módulos CRUD de viajes (`localStorage`) por rol (Pasajero, Conductor, Admin).
- **Axel Aaron Cortes Ramírez** (25001545) — QA responsivo, tablero Kanban y documentación.

## Credenciales de Demostración
- **Pasajero:** `pasajero@cumara.com` | Contraseña: `1234`
- **Conductor:** `conductor@cumara.com` | Contraseña: `1234`
- **Administrador:** `admin@cumara.com` | Contraseña: `1234`

## API REST JSON Consumida
- **Nombre:** Nominatim Geocoding API (OpenStreetMap)
- **URL:** `https://nominatim.openstreetmap.org/search?format=json&limit=1&q={ubicacion}`
- **Función:** Valida ubicaciones en León, Guanajuato y devuelve dirección oficial y coordenadas (`lat`, `lon`) en formato JSON.

## Matriz de Trazabilidad (Requerimientos → Vistas)

| ID | Requerimiento | Vista(s) | Componentes Bootstrap / JS | Evidencia de Verificación |
| :--- | :--- | :--- | :--- | :--- |
| **RF-01** | Registro de usuarios (Pasajero/Conductor) | `registro.html` | Formulario Bootstrap 5 estilo Figma; persistencia en `localStorage` | Crea usuario nuevo y valida coincidencia de contraseñas |
| **RF-02** | Inicio de sesión, roles y edición de perfil | `index.html`, `perfil.html` | Validación y sesión en `sessionStorage` (`js/auth.js`) | Redirige por rol y permite actualizar nombre, teléfono y clave |
| **RF-03** | Publicar, editar y eliminar rutas | `conductor.html` | Formulario responsivo, cards con mapa simulado y CRUD en `localStorage` | El conductor crea, edita y elimina sus viajes |
| **RF-04** | Buscar rutas y reservar/cancelar asiento | `pasajero.html` | Buscador en tiempo real, cards con mapa simulado y cupos dinámicos | Descuenta o libera asientos al reservar/cancelar |
| **RF-05** | Consulta de contacto directo | `pasajero.html` | Alerta Bootstrap dinámica al confirmar reservación | Muestra el teléfono del conductor tras apartar lugar |
| **RF-06** | Validación geográfica de puntos de ruta | `conductor.html` | Consumo `fetch()` a Nominatim API JSON (`js/api.js`) | Devuelve latitud, longitud y dirección verificada |
| **RF-07 / RF-08** | Notificaciones y Calificaciones | `notificaciones.html`, `calificaciones.html` | Vistas informativas integradas en el menú lateral | Delimitadas explícitamente como fuera de alcance (fase futura) |
| **RNF-01** | Diseño responsivo mobile-first | Todas las vistas | Rejilla (`col-12`, `col-sm-*`, `col-md-*`, `col-xl-*`), `table-responsive` y menú Offcanvas | Sin scroll horizontal en 360px, 768px y 1366px |

## Declaración de Uso de IA
Se utilizaron herramientas de inteligencia artificial como apoyo para la refactorización a Bootstrap 5 y estructuración modular de JavaScript, siendo revisado y validado por todos los integrantes del equipo.
