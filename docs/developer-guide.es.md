# Guía de desarrollo

**Cómo leer esta guía.** Las secciones 1–7 explican la arquitectura pequeña de la extensión; las secciones 8–13 cubren subsistemas inexistentes y empaquetado; las secciones 14–20 documentan revisión, contribución y solución de problemas. Las etiquetas de interfaz van en negrita; las rutas y comandos usan `monospace`.

## Contenido

1. [Orientación](#1-orientación) · 2. [Tecnología y repositorio](#2-tecnología-y-estructura-del-repositorio) · 3. [Compilación y pruebas](#3-compilar-ejecutar-y-probar) · 4. [Topología](#4-topología-de-ejecución) · 5. [Servicios](#5-backend-y-capa-de-servicios) · 6. [Datos](#6-modelo-de-datos) · 7. [Interfaz](#7-frontend-y-arquitectura-de-la-interfaz-principal) · 8. [Motor](#8-integración-del-motor-principal) · 9. [Flujo secundario](#9-subsistema-de-flujo-secundario) · 10. [Integraciones](#10-integraciones) · 11. [Red](#11-detalles-internos-del-subsistema-de-red) · 12. [Mantenimiento](#12-subsistema-en-segundo-plano-o-mantenimiento) · 13. [Entorno alternativo](#13-entorno-alternativo) · 14. [Seguridad](#14-modelo-de-seguridad) · 15. [Plataforma](#15-detalles-de-la-plataforma) · 16. [Publicación](#16-proceso-de-publicación) · 17. [Pruebas](#17-pruebas) · 18. [Licencia](#18-licencias-y-avisos) · 19. [Contribuir](#19-contribuciones) · 20. [Problemas](#20-solución-de-problemas)

## 1. Orientación

DarkMode es una WebExtension sencilla para Firefox con Manifest V2. Un script de contenido lee ajustes locales y marca la raíz del documento; CSS estático aplica la inversión; una ventana emergente actualiza los ajustes. El diseño prioriza una implementación local pequeña en vez de un motor de temas que interpreta cada sitio. Este proyecto no es Dark Reader ni incluye su código fuente.

## 2. Tecnología y estructura del repositorio

| Capa | Tecnología |
| --- | --- |
| Metadatos | JSON de Firefox Manifest V2 |
| Efecto en páginas | Script JavaScript y CSS |
| Controles | Ventana emergente HTML, CSS y JavaScript |
| Persistencia | `browser.storage.local` de Firefox |

```text
manifest.json       permisos, ventana emergente, iconos y declaración de datos
content.js          lectura de ajustes y marca en la raíz del documento
dark-mode.css       inversión de página y corrección de medios
popup.html          estructura de la ventana
popup.css           presentación de la ventana
popup.js            control de pestaña activa y escritura de ajustes
icons/              iconos de barra y extensión
scripts/package-amo.sh crea el ZIP para subir a AMO
```

| Área | Interfaz | Backend |
| --- | --- | --- |
| Apariencia | `dark-mode.css` | `content.js` controla el atributo raíz |
| Ajustes | `popup.html`, `popup.css`, `popup.js` | API de almacenamiento local de Firefox |
| Permisos y arranque | Interfaz de Firefox | `manifest.json` |

## 3. Compilar, ejecutar y probar

No se incluye dependencia Node.js, sistema de compilación ni suite de pruebas automatizadas. El script de empaquetado requiere `zip`.

| Tarea | Comando o método |
| --- | --- |
| Ejecución temporal | Firefox `about:debugging#/runtime/this-firefox`, cargar `manifest.json` |
| Empaquetar para AMO | `./scripts/package-amo.sh` |
| Revisar el archivo | `unzip -l web-ext-artifacts/DarkMode-0.1.0.zip` |

El script escribe un ZIP con los archivos de la extensión en la raíz del archivo. La validación, firma y revisión de AMO son pasos separados. No se usa servidor ni puerto de desarrollo.

## 4. Topología de ejecución

```text
Navegador Firefox
  ├─ Documento emergente ── browser.tabs + browser.storage.local
  └─ Página web
       ├─ content.js ── browser.storage.local
       └─ dark-mode.css ── html[data-darkmode="on"]
```

No hay proceso en segundo plano, servicio remoto ni host nativo. Las páginas protegidas impiden inyectar scripts de contenido.

## 5. Backend y capa de servicios

Firefox proporciona las APIs de almacenamiento y pestañas; el proyecto no define servidor ni IPC propio. El manifiesto concede `storage` y `<all_urls>`. La ventana usa `tabs.query`, `storage.local.get` y `storage.local.set`.

| Llamada | Propósito | Manejo de fallos |
| --- | --- | --- |
| `browser.tabs.query({active: true, currentWindow: true})` | Identifica el hostname HTTP(S) activo | La ventana informa que la página está restringida o no se puede leer |
| `browser.storage.local.get(DEFAULTS)` | Carga el estado y las exclusiones | El script usa valores predeterminados; la ventana muestra error de estado |
| `browser.storage.local.set(...)` | Guarda una preferencia modificada | La ventana muestra error al guardar |
| `browser.storage.onChanged` | Reacciona a cambios locales | No hay recuperación específica más allá de volver a cargar los ajustes |

## 6. Modelo de datos

El objeto guardado tiene dos claves: `enabled` (booleano, predeterminado `true`) y `excludedHosts` (arreglo de hostnames, predeterminado vacío). No existen migraciones ni versión de esquema. `normalizeSettings` filtra valores no válidos al leer. Agrega claves con valores predeterminados y conserva los valores desconocidos salvo que se definan requisitos de migración.

## 7. Frontend y arquitectura de la interfaz principal

La entrada de la ventana es `popup.html`; `popup.js` obtiene el hostname HTTP(S) activo, carga los ajustes, dibuja controles y guarda acciones. También escucha cambios de almacenamiento local. El script de contenido se ejecuta en `document_start`, lee ajustes y establece `data-darkmode="on"` en `document.documentElement` si está habilitado y no excluido. El CSS declarado en el manifiesto aplica desde esa marca raíz. El estilo vive en `popup.css`; no hay sistema compartido de tokens ni framework.

## 8. Integración del motor principal

No existe motor externo de renderizado. `dark-mode.css` es el motor de apariencia completo: inversión raíz y reversión para medios visuales comunes y elementos en capas superiores. No analiza estilos de página ni contiene modificaciones locales de otro proyecto.

## 9. Subsistema de flujo secundario

No existe editor, toma de notas, exportación ni segundo flujo funcional.

## 10. Integraciones

| Integración | Endpoint o disparador | Manejo de datos |
| --- | --- | --- |
| API de pestañas de Firefox | Inicio de la ventana | Lee localmente la URL de la pestaña activa para obtener el hostname |
| Almacenamiento local de Firefox | Guardado de la ventana e inicio del script | Guarda el estado y las exclusiones en el navegador |
| APIs remotas | Ninguna | No se implementa endpoint externo |

No hay caché, credenciales de cuenta ni sincronización.

## 11. Detalles internos del subsistema de red

No existe subsistema de red. Los ajustes no se cifran ni transmiten; el perfil del navegador controla el almacenamiento.

## 12. Subsistema en segundo plano o mantenimiento

No existe script en segundo plano, tarea de respaldo, indexador, política de retención ni operación de combinación.

## 13. Entorno alternativo

No existe vista previa web ni entorno CLI. La carga temporal en Firefox usa el mismo código y APIs que una instalación firmada; Firefox elimina los complementos temporales al cerrarse.

## 14. Modelo de seguridad

La extensión maneja el hostname activo y dos preferencias locales. Los controles relevantes están en `manifest.json` (permisos, ámbito de coincidencia del script, versión mínima de Firefox y `data_collection_permissions.required: ["none"]`), `content.js` (comprobación de exclusiones) y `popup.js` (solo acepta hostnames HTTP(S)). No hay llamadas de red ni credenciales. `<all_urls>` es amplio y permite cubrir sitios automáticamente; Firefox bloquea las páginas internas. La inversión CSS no es una barrera de seguridad y puede alterar la apariencia de los sitios.

## 15. Detalles de la plataforma

El objetivo es Firefox de escritorio 115 o posterior. El manifiesto usa `browser_action` y Manifest V2. Este repositorio no contiene puente móvil, permiso nativo ni llave de firma. AMO asigna un ID si se envía una extensión Manifest V2 sin uno definido. Mozilla firma los paquetes; nunca incluyas llaves privadas de firma en el repositorio.

## 16. Proceso de publicación

1. Revisa la versión del manifiesto, ámbito de permisos, declaración de privacidad y afirmaciones de la ficha.
2. Ejecuta `./scripts/package-amo.sh` para crear `web-ext-artifacts/DarkMode-0.1.0.zip`.
3. Sube el ZIP en el Developer Hub de AMO; resuelve los problemas del validador y añade instrucciones para las pruebas de revisión.
4. Descarga el paquete firmado cuando Mozilla procese el envío.

El ZIP contiene el manifiesto, scripts, archivos de la ventana e iconos de ejecución. Para una versión posterior, cambia la versión de salida del script junto con `manifest.json`. No hay CI ni publicación automática; empaquetar no garantiza aprobación ni firma.

## 17. Pruebas

| Capa | Qué comprueba | Cobertura actual |
| --- | --- | --- |
| Pruebas unitarias automatizadas | Ninguna | No se incluye suite de pruebas |
| Integración con navegador | Ninguna | Se puede cargar manualmente en Firefox |
| Validación de AMO | Revisión del manifiesto y paquete | Se ejecuta al subir el archivo |

Al agregar pruebas, cubre ajustes predeterminados, coincidencia de exclusiones, cambios de almacenamiento, pestañas protegidas y errores al guardar desde la ventana. Actualmente estos casos no están automatizados.

## 18. Licencias y avisos

El código fuente curado se marca como CC BY-NC 4.0 en `LICENSE`; el archivo enlaza el texto legal canónico. No es una licencia aprobada por OSI como código abierto y Creative Commons no recomienda sus licencias para software. Confirma que tienes derechos suficientes sobre cada archivo fuente e icono antes de distribuirlo bajo esos términos. El directorio `darkreader-main` queda excluido y tiene sus propios términos MIT; no forma parte de esta copia. Según la revisión realizada, los archivos incluidos no requieren avisos de terceros.

## 19. Contribuciones

Mantén los cambios enfocados en la extensión. Verifica la sintaxis JSON, carga la extensión temporalmente en Firefox, revisa una página normal y otra protegida, y crea el ZIP de AMO. Describe el comportamiento visible y los permisos modificados. No incluyas archivos generados, credenciales, llaves de firma, perfiles de navegador ni datos locales de prueba.

## 20. Solución de problemas

| Síntoma | Causa | Solución |
| --- | --- | --- |
| AMO indica que falta declaración de privacidad | El manifiesto no tiene metadatos de recopilación | Mantén `required: ["none"]` si sigue sin transmitirse ningún dato |
| El paquete tiene una carpeta antes del manifiesto | El ZIP se creó desde la carpeta superior | Usa `./scripts/package-amo.sh`; el manifiesto debe estar en la raíz del archivo |
| AMO advierte sobre permisos | `<all_urls>` requiere explicación y revisión | Explica la cobertura automática y retira el permiso solo si rediseñas la función |
| Git ignora el archivo local | `web-ext-artifacts/` está en `.gitignore` | Vuelve a generarlo para el envío; no lo subas al repositorio |
| La firma de AMO no está lista | El envío espera revisión | Consulta el estado de envío en AMO; empaquetar no firma la extensión |
