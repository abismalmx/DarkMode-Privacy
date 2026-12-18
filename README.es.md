<div align="center">

<img src="docs/assets/logo.png" alt="Logotipo de DarkMode" width="140" height="140" />

# DarkMode — modo oscuro local para Firefox

[![Firefox](https://img.shields.io/badge/Firefox-WebExtension-orange)](https://www.mozilla.org/firefox/)
[![Licencia](https://img.shields.io/badge/License-CC--BY--NC--4.0-blue.svg)](LICENSE)
[![Privacidad](https://img.shields.io/badge/Privacy-local%20storage-brightgreen)](#privacidad-y-seguridad)

**Aplica un tema oscuro sencillo y permite excluir sitios desde el botón de la extensión.**  
*Una extensión pequeña que guarda sus preferencias en el almacenamiento local de Firefox.*

<p><a href="README.md">English</a> | <strong>Español</strong></p>
<p>📖 <strong>Guía de usuario:</strong> <a href="docs/user-guide.en.md">English</a> • <a href="docs/user-guide.es.md">Español</a><br>💻 <strong>Guía de desarrollo:</strong> <a href="docs/developer-guide.en.md">English</a> • <a href="docs/developer-guide.es.md">Español</a></p>

</div>

## Contenido

- [Resumen](#resumen)
- [Diferencias](#diferencias)
- [Funciones](#funciones)
- [Privacidad y seguridad](#privacidad-y-seguridad)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Desarrollo](#desarrollo)
- [Ubicación de datos](#ubicación-de-datos)
- [Estado y límites](#estado-y-límites)
- [Documentación](#documentación)
- [Licencia](#licencia)
- [Agradecimientos](#agradecimientos)

## Resumen

DarkMode es una extensión para Firefox con Manifest V2 (versión 0.1.0) que aplica una inversión CSS de colores a páginas HTTP y HTTPS. Una ventana emergente ofrece un interruptor global y exclusiones por hostname. La configuración usa `browser.storage.local`; esta copia fuente no requiere servidor ni compilación.

## Diferencias

| Necesidad | DarkMode | Tema o ajuste del sitio |
| --- | --- | --- |
| Activar o desactivar en el sitio actual | Exclusión desde la ventana emergente | Depende del sitio o navegador |
| Conservar preferencias | Almacenamiento local de la extensión | Varía |
| Cambiar apariencia | Inversión CSS del documento | Depende del sitio |

## Funciones

### Apariencia
- Invierte la página y revierte la inversión en imágenes, video y canvas.
- Añade manejo para diálogos modales, elementos a pantalla completa y popovers abiertos.

### Controles
- Interruptor global en la ventana emergente.
- Agrega o elimina una exclusión para el hostname HTTP(S) activo.

## Privacidad y seguridad

El código de la extensión no contiene solicitudes de red. Guarda el interruptor global y los hostnames excluidos en el almacenamiento local de Firefox. El manifiesto solicita `storage` y `<all_urls>` para que el script de contenido funcione en sitios compatibles. Firefox restringe la inyección en páginas internas y protegidas. Esto describe el código de la extensión; Firefox, los sitios, el sistema operativo y los servicios de distribución tienen comportamientos y políticas propios.

## Requisitos

| Destino | Requisito |
| --- | --- |
| Firefox | Firefox 115 o posterior, según `strict_min_version` |

## Instalación

### Prueba temporal
1. Abre `about:debugging#/runtime/this-firefox`.
2. Elige **Cargar complemento temporal…**.
3. Selecciona `manifest.json` en esta carpeta.
4. Recarga la página objetivo.

Firefox elimina los complementos temporales al cerrarse. Para uso persistente en Firefox estándar, envía un paquete a Mozilla Add-ons para que lo firme; Firefox Release y Beta no permiten instalación permanente sin firma. Para actualizar, instala el nuevo paquete firmado desde `about:addons`.

## Desarrollo

| Acción | Comando |
| --- | --- |
| Cargar para prueba local | Usa `about:debugging` según los pasos anteriores; no se requiere compilación |
| Empaquetar para AMO | `./scripts/package-amo.sh` |

La extensión usa JavaScript, CSS y HTML sin procesar. Esta copia no incluye gestor de paquetes, compilación de código ni pruebas automatizadas. El script de empaquetado crea un ZIP para subir en `web-ext-artifacts/`; envíalo mediante el Developer Hub de AMO para validación, firma y revisión. Mozilla asigna un ID permanente a este complemento Manifest V2 al enviarlo sin ID fijo. El script no publica ni firma el complemento automáticamente.

## Ubicación de datos

| Datos | Ubicación |
| --- | --- |
| Interruptor y hostnames excluidos | `browser.storage.local` de la extensión en Firefox |
| Código fuente | Archivos de este repositorio |

Al desinstalar la extensión, Firefox puede borrar sus datos locales; no hay exportación ni respaldo implementado.

## Estado y límites

Es la versión 0.1.0. La técnica invierte la página completa, por lo que los sitios complejos pueden mostrar colores o imágenes inesperados. El repositorio no incluye pruebas automatizadas, paquete firmado ni flujo de publicación. No puede modificar páginas internas de Firefox ni otros documentos protegidos.

## Documentación

| Documento | English | Español |
| --- | --- | --- |
| Guía de usuario | [User guide](docs/user-guide.en.md) | [Guía de usuario](docs/user-guide.es.md) |
| Guía de desarrollo | [Developer guide](docs/developer-guide.en.md) | [Guía de desarrollo](docs/developer-guide.es.md) |
| Avisos de terceros | No aplicable: esta copia no incluye código ni fuentes de terceros | No aplica: esta copia no incluye código ni fuentes de terceros |

## Licencia

El proyecto se ofrece bajo CC BY-NC 4.0, que permite compartir y adaptar con atribución para fines no comerciales. El uso comercial queda fuera del permiso y requiere autorización independiente. Creative Commons no recomienda sus licencias para software; esta licencia no está aprobada por OSI como código abierto. Consulta [LICENSE](LICENSE) y el [texto legal oficial](https://creativecommons.org/licenses/by-nc/4.0/legalcode). Aplica esta licencia solo si tienes los derechos necesarios sobre todos los elementos incluidos.

## Agradecimientos

La extensión es una WebExtension pequeña e independiente. Su README indica que no copia código de Dark Reader. Esta copia curada no incluye software ni fuentes de terceros.
