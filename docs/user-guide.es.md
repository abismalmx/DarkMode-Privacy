# DarkMode Privacy — Guía de usuario

**Cómo leer esta guía.** El texto en negrita nombra controles de Firefox; `monospace` señala archivos, valores y direcciones. La instalación y publicación se explican en el [README](../README.es.md).

## Contenido

1. [Qué es DarkMode](#1-qué-es-darkmode-y-qué-no-es) · 2. [Glosario](#2-glosario) · 3. [Antes de empezar](#3-antes-de-empezar) · 4. [Instalación](#4-instalación) · 5. [Primer uso](#5-primer-uso) · 6. [Exclusiones](#6-exclusiones-de-sitios) · 7. [Uso diario](#7-uso-diario) · 8. [Apariencia](#8-apariencia) · 9. [Funciones avanzadas](#9-funciones-avanzadas) · 10. [Funciones de red](#10-funciones-de-red) · 11. [Respaldo](#11-respaldo-y-restauración) · 12. [Ajustes](#12-ajustes) · 13. [Datos](#13-dónde-se-guardan-tus-datos) · 14. [Atajos](#14-atajos-de-teclado) · 15. [Preguntas frecuentes](#15-preguntas-frecuentes) · 16. [Problemas](#16-solución-de-problemas) · 17. [Límites](#17-límites-conocidos) · 18. [Documentos relacionados](#18-documentos-relacionados)

## 1. Qué es DarkMode y qué no es

Imagina DarkMode como un filtro sobre la página: invierte los colores y luego revierte esa inversión en medios comunes. Aplica una apariencia oscura sencilla a páginas HTTP y HTTPS.

No elige colores específicos para cada sitio, sincroniza ajustes, bloquea anuncios ni modifica páginas propias de Firefox. Los diseños complejos pueden verse mal.

## 2. Glosario

| Término | Significado |
| --- | --- |
| Hostname | Nombre del sitio, como `ejemplo.com`, sin su ruta |
| Ventana emergente | Panel pequeño que se abre desde el botón de la barra |
| Exclusión | Hostname donde DarkMode retira su efecto |
| Almacenamiento local | Ajustes que Firefox guarda para esta extensión en este navegador |
| Complemento temporal | Extensión cargada para probar y que se elimina al cerrar Firefox |

## 3. Antes de empezar

- [ ] Usa Firefox 115 o posterior.
- [ ] Decide si cargarás el complemento temporalmente para probar o instalarás un paquete firmado por Mozilla.

| Plataforma | Requisito |
| --- | --- |
| Firefox de escritorio | Firefox 115+; las páginas deben ser HTTP o HTTPS normales |

## 4. Instalación

### Cargar una prueba temporal
1. Abre `about:debugging#/runtime/this-firefox`.
2. Selecciona **Cargar complemento temporal…**.
3. Elige el `manifest.json` del proyecto.
4. Abre un sitio HTTP o HTTPS y recarga su pestaña.

**Resultado esperado:** los colores de la página se invierten. Firefox elimina esta instalación temporal al cerrarse.

### Instalar permanentemente
1. Envía el ZIP a Mozilla Add-ons (AMO) y completa la validación y revisión.
2. Descarga el paquete firmado que proporciona Mozilla.
3. En Firefox, abre **Complementos y temas**, elige el menú de engranaje y luego **Instalar complemento desde archivo…**.

**Resultado esperado:** DarkMode aparece en la lista de complementos y permanece después de reiniciar Firefox. Mozilla controla la firma y aprobación.

## 5. Primer uso

Abre la extensión desde la barra. La línea superior muestra el hostname activo o explica que Firefox restringe la página actual. El interruptor controla el estado global; el botón inferior activa o quita una exclusión. Una línea de estado informa si se guardó el cambio.

## 6. Exclusiones de sitios

1. Ve a una página HTTP o HTTPS del sitio.
2. Abre la ventana emergente de DarkMode.
3. Selecciona **Excluir este sitio**.
4. Recarga o vuelve a visitar la página si hace falta.

**Resultado esperado:** la página deja de mostrar la inversión de DarkMode. Para revertirlo, selecciona **Activar modo oscuro en este sitio** en la ventana emergente.

## 7. Uso diario

Abre la ventana emergente y cambia **Modo oscuro global** para pausar o reanudar el efecto en todas partes. Los ajustes se guardan localmente y los scripts de contenido reaccionan a cambios. No hay flujos de selección ni edición.

**Resultado esperado:** las páginas compatibles abiertas se actualizan al cambiar el ajuste; si alguna no lo hace, recárgala.

## 8. Apariencia

DarkMode usa inversión CSS, incluida una inversión de retorno para imágenes, video y canvas. Agrega reglas para diálogos modales, elementos a pantalla completa y popovers abiertos. No cuenta con selector de temas ni controles de color por sitio.

**Resultado esperado:** las páginas claras comunes se ven oscuras, aunque el resultado depende del sitio.

## 9. Funciones avanzadas

No hay búsquedas, integraciones, cuentas, metadatos personalizados ni herramientas de importación o exportación.

## 10. Funciones de red

DarkMode no tiene funciones de red, cuentas, emparejamiento ni servicios remotos. No transmite los ajustes de la extensión.

## 11. Respaldo y restauración

La extensión no incluye respaldo ni restauración. Para migrar ajustes, debes usar los mecanismos de migración de perfiles de Firefox; la extensión no ofrece un formato de exportación compatible. Es posible que reinstalarla no conserve sus datos locales.

## 12. Ajustes

| Control | Efecto |
| --- | --- |
| **Modo oscuro global** | Guarda si el efecto está habilitado en general |
| **Excluir este sitio / Activar modo oscuro en este sitio** | Agrega o quita el hostname activo de la lista de exclusión |

## 13. Dónde se guardan tus datos

El interruptor y la lista de hostnames excluidos están en `browser.storage.local` de este complemento en Firefox. El proyecto no ofrece una pantalla para consultar la lista completa ni elegir una carpeta. Al desinstalarlo, Firefox puede borrar estos ajustes.

## 14. Atajos de teclado

| Atajo | Acción |
| --- | --- |
| Ninguno | La extensión no define atajos de teclado |

## 15. Preguntas frecuentes

**¿Por qué Firefox quitó el complemento al reiniciar?** Se cargó temporalmente. Instala un paquete firmado por Mozilla para conservarlo.

**¿Por qué la página actual aparece como no compatible?** Firefox protege páginas internas, páginas de complementos y otros documentos frente a scripts de contenido.

**¿Por qué no cambió nada después de cargarlo?** Recarga la pestaña HTTP(S) después de instalar el complemento temporal.

**¿Por qué las fotos se ven normales?** Las imágenes, video y canvas se invierten de vuelta para conservar su apariencia original.

**¿Puedo excluir todo un dominio?** Las exclusiones coinciden con el hostname exacto. Un subdominio cuenta como otro hostname.

**¿El interruptor global borra las exclusiones?** No. Cambia el estado habilitado por separado de la lista guardada.

**¿DarkMode envía mi historial de navegación?** Su código no tiene solicitudes de red y guarda sus ajustes en almacenamiento local de Firefox. Firefox y los sitios visitados tienen su propio comportamiento de red.

**¿Puedo usarlo en Chrome?** Este proyecto está dirigido a Firefox y usa sus APIs `browser` y la configuración Manifest V2.

## 16. Solución de problemas

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| La ventana dice que no es compatible | Página protegida o dirección distinta de HTTP(S) | Abre un sitio normal |
| La página no se actualizó | La pestaña existente no se recargó | Recarga la página |
| Desapareció el complemento temporal | Se reinició Firefox | Vuelve a cargarlo o instala una versión firmada |
| Algunos colores se ven raros | La inversión completa choca con los estilos del sitio | Excluye ese hostname |
| No se guardó el ajuste | Falló la operación de almacenamiento de Firefox | Abre la ventana de nuevo e inténtalo; revisa el estado del complemento |

## 17. Límites conocidos

El efecto es una inversión CSS global, no un motor de temas que analiza cada sitio. Las exclusiones usan hostnames exactos. No hay sincronización, respaldo, atajo de teclado ni suite automatizada de pruebas de navegador. Mozilla controla la firma y revisión del complemento.

## 18. Documentos relacionados

- [README del proyecto](../README.es.md)
- [Guía de desarrollo](developer-guide.es.md)
- [Licencia](../LICENSE)
