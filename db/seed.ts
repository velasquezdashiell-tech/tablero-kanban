// Datos de prueba (historia H10.3).  Ejecuta:  npm run seed
//
// Genera 10.000 tareas de ejemplo con una sola consulta usando generate_series,
// una función de PostgreSQL que produce una serie de números. Adáptalo a tus tablas.
// El script es reproducible: borra lo anterior y siempre deja los mismos datos.
import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Falta DATABASE_URL. Copia .env.example a .env.');
  process.exit(1);
}

const TOTAL_OBJETIVO = 10_000;
const client = new pg.Client({ connectionString: url });

await client.connect();

try {
  await client.query('BEGIN');

  await client.query(`
    TRUNCATE TABLE
      detalle_fiado,
      fiados,
      lotes_inventario,
      alertas_precios,
      clientes,
      productos
    RESTART IDENTITY CASCADE
  `);

  await client.query(`
    INSERT INTO productos (codigo, nombre, categoria, precio_venta, stock_minimo, activo)
    SELECT
      'PROD-' || LPAD(n::text, 5, '0'),
      'Producto Bodega #' || n,
      (ARRAY['Viveres', 'Bebidas', 'Lacteos', 'Limpieza', 'Snacks'])[1 + (n % 5)],
      ROUND((1.50 + ((n * 7) % 45) + ((n % 99) / 100.0))::numeric, 2),
      5 + (n % 20),
      (n % 15 <> 0)
    FROM generate_series(1, 500) AS n
  `);

  await client.query(`
    INSERT INTO clientes (nombre, telefono, limite_credito)
    SELECT
      'Cliente Bodega #' || n,
      '0414-' || LPAD((1000000 + n)::text, 7, '0'),
      ROUND((50 + ((n * 13) % 450))::numeric, 2)
    FROM generate_series(1, 500) AS n
  `);

  await client.query(`
    INSERT INTO lotes_inventario (producto_id, codigo_lote, cantidad, fecha_vencimiento)
    SELECT
      1 + ((n - 1) % 500),
      'LOTE-' || (1 + ((n - 1) % 500)) || '-' || n,
      10 + (n % 90),
      CURRENT_DATE + ((n % 180) - 30)
    FROM generate_series(1, 2000) AS n
  `);

  await client.query(`
    INSERT INTO fiados (cliente_id, fecha_apertura, fecha_limite, estado, monto_total)
    SELECT
      1 + ((n - 1) % 500),
      CURRENT_DATE - (n % 60),
      CURRENT_DATE - (n % 60) + (7 + (n % 23)),
      (ARRAY['pendiente', 'parcial', 'pagado', 'vencido'])[1 + (n % 4)],
      ROUND((10 + ((n * 11) % 240) + ((n % 90) / 100.0))::numeric, 2)
    FROM generate_series(1, 2000) AS n
  `);

  await client.query(`
    INSERT INTO detalle_fiado (fiado_id, producto_id, cantidad, precio_unitario)
    SELECT
      fiado_id,
      producto_id,
      1 + (seq % 6),
      ROUND((1.50 + ((producto_id * 7) % 45) + ((producto_id % 99) / 100.0))::numeric, 2)
    FROM (
      SELECT
        1 + ((k - 1) % 2000) AS fiado_id,
        1 + ((((k - 1) / 2000)::int + ((k - 1) % 2000)) % 500) AS producto_id,
        k AS seq
      FROM generate_series(1, 4000) AS k
    ) sub
  `);

  await client.query(`
    INSERT INTO alertas_precios (producto_id, precio_anterior, precio_nuevo, motivo, resuelta)
    SELECT
      1 + ((n - 1) % 500),
      ROUND((5.00 + (n % 30))::numeric, 2),
      ROUND((5.50 + (n % 32))::numeric, 2),
      'Ajuste por tasa / reposicion #' || n,
      (n % 3 = 0)
    FROM generate_series(1, 1000) AS n
  `);

  await client.query('COMMIT');
  console.log(`Listo: ${TOTAL_OBJETIVO.toLocaleString('es-VE')} registros de Bodega Al Día insertados.`);
} catch (error) {
  await client.query('ROLLBACK');
  console.error('Error al ejecutar el seed:', error);
  process.exitCode = 1;
} finally {
  await client.end();
}