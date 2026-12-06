# PRD · <Bodega al dia>

> Documento de requisitos del producto (Product Requirements Document).
> Complétalo en el Sprint 0 (historia H0.3) y pide la aprobación del profesor en un Issue.
> Cada requisito funcional (RF) se convierte en un Issue con la plantilla "Historia de usuario".

| Campo | Valor |
| --- | --- |
| Alumno |Anuzka Dashiell Gomez Velasquez (dashiell) |
| Proyecto n.º | sprint 1 . bodega al dia |
| Sitio de referencia | sistema de gestion operativa de inventario y bodega (requeacion sin marca original)|
| Compañero revisor | por asignar |
| URL desplegada | (se completa en el Sprint 5) | http://localhost:5500/index.html (y repositorio velasquezdashiell-tech/tablero-kanban en clon/)

## 1. Problema

¿Qué problema real resuelve y a quién le duele? (3 a 5 líneas) 
En una bodega o comercio de barrio, llevar el control de existencias, lotes próximos a vencer o vencidos, cambios de precios y cuentas por cobrar de fiados o consignaciones suele hacerse de forma manual o dispersa. Esto provoca quiebres de stock sin aviso, pérdidas por productos vencidos, cobros con precios desactualizados y olvidos en pagos fiados. Le duele principalmente al dueño o encargado de la bodega al operar rápido desde el teléfono o la computadora.


## 2. Usuarios

-- *Usuario principal:* Dueño o encargado de la bodega, que necesita registrar entradas de lotes, vigilar stock bajo y vencimientos, actualizar precios/alertas y controlar fiados desde móvil (375 px) o escritorio (1280 px).
- *Usuario secundario:* Cajero, personal de reposición o revisor del proyecto, que consulta existencias, precios vigentes y vencimientos o valida el flujo de la aplicación.

## 3. Objetivo y métrica de éxito


Ejemplo: «Un bodeguero registra una venta en menos de 10 segundos».
Un bodeguero registra una entrada de lote, actualiza un precio o revisa alertas de vencimiento y fiados en menos de 15 segundos, conservando los datos en el navegador (localStorage) al recargar la página y logrando mejoras medibles en Lighthouse (antes y después).

## 4. Alcance del MVP

Entre 5 y 8 funcionalidades que SÍ entran este semestre.

1. Pantalla de *Inventario y Vencimientos* con registro de entradas/lotes, conteo de productos, stock mínimo/bajo y control de lotes por vencer o vencidos.
2. Búsqueda y filtrado rápido de productos o códigos en el inventario.
3. Pantalla de *Precios y Alertas* para actualizar precios vigentes y revisar alertas operativas.
4. Pantalla de *Fiados y Consignaciones* para registrar cuentas fiadas con detalle, monto y fecha límite.
5. Persistencia local del estado operativo en localStorage bajo la clave bodega_al_dia_v1.
6. Diseño adaptable funcional tanto en vista móvil (375 px) como en escritorio (1280 px).
7. Optimización base de HTML/CSS y medición comparativa con Lighthouse (antes y después).

### Funcionalidades → carpetas de `src/` (screaming architecture)

Cada funcionalidad del alcance será una carpeta en `src/`. Nómbralas en inglés y en plural.

| Funcionalidad | Carpeta |
| --- | --- |
| Inventario y control de vencimientos/lotes | src/inventory/ |
| Precios vigentes y alertas operativas | src/pricing-alerts/ |
| Cuentas de fiados y consignaciones | src/credits/ |
| Persistencia local en localStorage (bodega_al_dia_v1) | src/storage/ |

## 5. Fuera de alcance

Lo que NO vas a construir.
- Pantallas de inicio de sesión, registro de usuarios o pasarelas de pago reales del sitio de referencia.
- Sincronización en la nube o base de datos remota compartida en tiempo real.
- Facturación fiscal automatizada, control multi-sucursal complejo o reportes contables avanzados.

## 6. Requisitos funcionales

| ID | Requisito | Prioridad (alta, media, baja) |
| --- | --- | --- |
| RF-01 | Registrar entradas/lotes y consultar stock, stock mínimo y lotes por vencer o vencidos en Inventario y Vencimientos. | alta |
| RF-02 | Buscar y filtrar productos o códigos dentro del inventario. | alta |
| RF-03 | Actualizar precios vigentes y visualizar alertas operativas en Precios y Alertas. | alta |
| RF-04 | Registrar y consultar cuentas de fiados o consignaciones con monto y fecha límite. | alta |
| RF-05 | Persistir automáticamente los cambios en localStorage bajo la clave bodega_al_dia_v1 al recargar. | alta |
| RF-06 | Mantener una interfaz utilizable y legible tanto en 375 px como en 1280 px. | media |
| RF-07 | Documentar mejoras de rendimiento/calidad y comparar puntajes de Lighthouse (antes y después). | media |

## 7. Requisitos no funcionales

- Responsive, móvil primero (375 px y 1280 px).
- Lighthouse ≥ 90 en Accesibilidad y Buenas prácticas.
- 0 errores en la consola del navegador.
- Funciona con 10.000 registros sin congelarse.

## 8. Modelo de datos

Diagrama entidad-relación en PostgreSQL con 6 tablas y una relación muchos a muchos entre `FIADOS` y `PRODUCTOS` resuelta mediante `DETALLE_FIADO`:

```mermaid
erDiagram
  PRODUCTOS ||--o{ LOTES_INVENTARIO : "registra entradas"
  PRODUCTOS ||--o{ ALERTAS_PRECIOS : "genera alertas"
  CLIENTES ||--o{ FIADOS : "solicita"
  FIADOS ||--o{ DETALLE_FIADO : "incluye"
  PRODUCTOS ||--o{ DETALLE_FIADO : "forma parte de"

  PRODUCTOS {
    int id PK
    string codigo UK
    string nombre
    string categoria
    numeric precio_venta
    int stock_minimo
    boolean activo
  }

  LOTES_INVENTARIO {
    int id PK
    int producto_id FK
    int cantidad
    date fecha_vencimiento
    timestamp creado_en
  }

  CLIENTES {
    int id PK
    string nombre
    string telefono
    numeric limite_credito
    timestamp creado_en
  }

  FIADOS {
    int id PK
    int cliente_id FK
    date fecha_apertura
    date fecha_limite
    string estado
    numeric monto_total
  }

  DETALLE_FIADO {
    int id PK
    int fiado_id FK
    int producto_id FK
    int cantidad
    numeric precio_unitario
  }

  ALERTAS_PRECIOS {
    int id PK
    int producto_id FK
    numeric precio_anterior
    numeric precio_nuevo
    string motivo
    boolean resuelta
    timestamp creada_en
  }
  ss
## Modelo de datos (Prototipo Bodegón)

### 1. Productos (`productos`)
| Campo | Tipo | Descripción | Ejemplo |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Identificador único del producto | `"PRD-001"` |
| `nombre` | `string` | Nombre del producto en el bodegón | `"Café molido 250g"` |
| `categoria` | `string` | Categoría operativa | `"Víveres"` |
| `precioActual` | `number` | Precio de venta vigente | `4.50` |
| `unidad` | `string` | Unidad de medida o empaque | `"unidad"` |
| `stockActual` | `number` | Existencia actual disponible | `6` |
| `stockMinimo` | `number` | Nivel mínimo para alertar reposición | `10` |

### 2. Lotes y vencimientos (`lotes`)
| Campo | Tipo | Descripción | Ejemplo |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Identificador interno del lote | `"LOT-010"` |
| `productoId` | `string` | Relación con `productos.id` | `"PRD-001"` |
| `codigoLote` | `string` | Código del lote físico | `"L26-08A"` |
| `cantidad` | `number` | Unidades en el lote | `6` |
| `fechaVencimiento` | `string` | Fecha de vencimiento (`YYYY-MM-DD`) | `"2026-12-10"` |
| `diasAvisoVencimiento` | `number` | Días previos para generar alerta | `7` |

### 3. Fiados y consignaciones (`fiados`)
| Campo | Tipo | Descripción | Ejemplo |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Identificador del crédito/consignación | `"FIA-008"` |
| `clienteNombre` | `string` | Nombre del cliente | `"Carlos Méndez"` |
| `detalleItems` | `string` | Resumen de artículos fiados/consignados | `"2 harinas, 1 aceite"` |
| `montoTotal` | `number` | Monto total del registro | `12.00` |
| `montoAbonado` | `number` | Monto abonado a la fecha | `5.00` |
| `saldoPendiente` | `number` | Saldo restante por cobrar | `7.00` |
| `fechaLimite` | `string` | Fecha límite de pago (`YYYY-MM-DD`) | `"2026-12-05"` |
| `estado` | `string` | `"pendiente"` \| `"abonado_parcial"` \| `"vencido"` | `"abonado_parcial"` |

### 4. Alertas (`alertas`)
| Campo | Tipo | Descripción | Ejemplo |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Identificador de la alerta | `"ALT-030"` |
| `tipo` | `string` | `"stock_bajo"` \| `"por_vencer"` \| `"fiado_vencido"` \| `"cambio_precio"` | `"stock_bajo"` |
| `entidadId` | `string` | ID del registro asociado | `"PRD-001"` |
| `mensaje` | `string` | Resumen claro de la acción requerida | `"Stock bajo en Café molido 250g (6/10)"` |
| `resuelta` | `boolean` | Estado de atención de la alerta | `false` |
## 9. Reto técnico distintivo

El que te tocó en el catálogo y cómo piensas resolverlo.

## 10. Riesgos y preguntas abiertas

-
