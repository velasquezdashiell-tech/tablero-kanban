# Ingeniería inversa · <Odoo inventario, precios, lotes>

> Historia H1.1. Estudia el sitio con las DevTools del navegador (F12) y documenta al menos
> 10 hallazgos con capturas. Guarda las capturas en `docs/img/`.
>
> Reglas: se recrea la experiencia, no la marca. No descargues sus archivos; no recrees
> pantallas de inicio de sesión ni de pago.

## 1. Estructura (pestaña Elements)

- ¿Qué etiquetas semánticas usa (`header`, `nav`, `main`, `article`…)? ¿Cuáles faltan?
- ¿Cómo está organizado el layout (Flexbox, Grid)?

## 2. Sistema de diseño (pestaña Elements → Computed)

| Elemento | Valor |
| --- | --- |
| Color principal | |
| Color de fondo | |
| Tipografía de títulos | |
| Tipografía de texto | |
| Tamaño base del texto | |
| Espaciado típico | |
| Radio de bordes | |

## 3. Red (pestaña Network → Fetch/XHR)

- ¿Qué peticiones hace al cargar? ¿A qué URL?
- ¿Qué formato tienen los datos (JSON)? Pega un ejemplo resumido.
- ¿Qué pasa en la red cuando filtras o buscas?

## 4. Estado (pestaña Application)

- ¿Qué guarda en la URL (parámetros)? La URL de Odoo incluye parámetros de atribución y seguimiento (como utm_source, utm_medium, utm_campaign y msclkid) junto con la ruta consultada. En nuestra recreación en clon/ mantendremos la navegación y el estado de las pantallas en JavaScript puro sin depender de parámetros de campaña.
- ¿Qué guarda en cookies y localStorage?  En la pestaña *Application* de Edge DevTools se observan las secciones de Almacenamiento local, Session storage, IndexedDB, Cookies y Manifest (sin manifiesto PWA detectado en la captura). En nuestra versión para bodegones guardaremos el estado operativo de ejemplo y las preferencias de interfaz de forma controlada en JavaScript / localStorage, sin recrear pantallas de inicio de sesión ni de pago.

## 5. Rendimiento y accesibilidad (pestaña Lighthouse)

| Métrica | Sitio original | Mi versión |
| --- | --- | --- | 
| Rendimiento |54 |
| Accesibilidad |91 |
| Buenas prácticas |aviso
| SEO|100

## 6. Hallazgos

| # | Hallazgo | Captura | 
| --- | --- | --- |
| # | Hallazgo | Captura | 
| 1 | Estructura de navegación y accesos rápidos: Odoo organiza su interfaz con una barra superior fija (Aplicaciones, Industrias, Comunidad, Precios, Ayuda, Inicia sesión, Pruébalo gratis), un titular principal y una cuadrícula de módulos (Contabilidad, Artículos, Punto de venta, Proyectos, etc.). Para un bodegón conviene separar de forma clara inventario/lotes, precios, fiados/consignaciones y alertas sin saturar la portada. | ![alt text](<generar informe.png>)
| 2 | Distribución en cuadrícula y adaptación al ancho: la cuadrícula de íconos y etiquetas facilita el escaneo visual, pero al reducir el ancho de ventana o abrir DevTools acoplada el espacio se estrecha y exige ajustar columnas en 375 px y 1280 px para evitar desbordes o amontonamientos. ![alt text](rendimiento.png)
| 3 | Distribución en cuadrícula y adaptación al ancho: la cuadrícula de íconos y etiquetas facilita el escaneo visual, pero al reducir el ancho de ventana o abrir DevTools acoplada el espacio se estrecha y exige ajustar columnas en 375 px y 1280 px para evitar desbordes o amontonamientos. ![alt text](aplicacion.png)
| 4 |Parámetros de campaña en la URL: al llegar desde búsqueda, la URL incluye parámetros de seguimiento (utm_source, utm_medium, utm_campaign, msclkid) junto con la ruta. En nuestra recreación con HTML, CSS y JS puro mantendremos el estado de la interfaz limpio sin depender de parámetros externos. ![alt text](<barra de navegacion-1.png>)
| 5 | Auditoría inicial de Lighthouse (Rendimiento): en el reporte base de Lighthouse, Rendimiento obtiene 54, evidenciando que hay margen de optimización en tiempos o recursos de carga frente a otras métricas del informe.  
| 6 | Auditoría inicial de Lighthouse (Accesibilidad): Accesibilidad marca 91 en el informe base, lo que muestra una base sólida pero con detalles de contraste, semántica o etiquetas accesibles que convendrá cuidar en nuestras pantallas. ![alt text](elementos.png)
| 7 | Auditoría inicial de Lighthouse (Prácticas recomendadas y SEO): Prácticas recomendadas muestra un aviso o alerta en el resumen de Lighthouse, mientras que SEO alcanza 100, reforzando la importancia de usar títulos claros, estructura semántica y buenas prácticas en nuestro código. ![alt text](SEO.png)
| 8 | Configuración previa al análisis en Lighthouse: el panel de Lighthouse permite elegir categorías y modo de análisis antes de generar el informe, lo que nos servirá para medir el estado base y comparar después de aplicar las 3 mejoras en clon/. ![alt text](image.png)
| 9 | Ausencia de manifiesto PWA detectado: en el panel Aplicación (sección Manifest) se indica que no se detecta manifiesto PWA en esa vista; para nuestro sistema de bodegones será útil apoyarnos en persistencia local controlada en JavaScript (localStorage) durante las pruebas del prototipo. ![alt text](<ausencia de manifiesto.png>)
| 10| Almacenamiento del navegador y estado local: el panel Aplicación expone Almacenamiento local, Session storage, IndexedDB, Cookies y servicios del navegador. En clon/ gestionaremos el estado de productos, precios, fiados y alertas en JavaScript puro sin recrear pantallas de inicio de sesión ni de pago. ![alt text](almacenamiento.png)

## 7. Tres mejoras que hice en mi versión (H1.3)

1.
2.
3.
