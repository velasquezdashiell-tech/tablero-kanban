const STORAGE_KEY = "bodega_al_dia_v1";

const DEFAULT_DATA = {
    productos: [
        { id: "PRD-001", nombre: "Harina de maíz precocida 1 kg", categoria: "Víveres", precioActual: 1.35, unidad: "kg", stockActual: 6, stockMinimo: 10 },
        { id: "PRD-002", nombre: "Café molido 250g", categoria: "Víveres", precioActual: 4.50, unidad: "unidad", stockActual: 14, stockMinimo: 6 },
        { id: "PRD-003", nombre: "Leche líquida 1L", categoria: "Lácteos", precioActual: 1.80, unidad: "litro", stockActual: 5, stockMinimo: 8 },
        { id: "PRD-004", nombre: "Refresco cola 2L", categoria: "Bebidas", precioActual: 2.20, unidad: "unidad", stockActual: 12, stockMinimo: 6 },
        { id: "PRD-005", nombre: "Lavaplatos líquido 500ml", categoria: "Limpieza", precioActual: 1.60, unidad: "unidad", stockActual: 9, stockMinimo: 5 }
    ],
    lotes: [
        { id: "LOT-001", productoId: "PRD-001", codigoLote: "HM-2611", cantidad: 6, fechaVencimiento: "2026-12-20", diasAvisoVencimiento: 7 },
        { id: "LOT-002", productoId: "PRD-003", codigoLote: "LC-2612", cantidad: 5, fechaVencimiento: "2026-12-04", diasAvisoVencimiento: 7 },
        { id: "LOT-003", productoId: "PRD-002", codigoLote: "CF-2702", cantidad: 14, fechaVencimiento: "2027-02-15", diasAvisoVencimiento: 10 }
    ],
    fiados: [
        {
            id: "FIA-001",
            clienteNombre: "Carlos Méndez",
            detalleItems: "2 harinas, 1 refresco",
            montoTotal: 4.90,
            montoAbonado: 2.00,
            saldoPendiente: 2.90,
            fechaLimite: "2026-12-10",
            estado: "abonado_parcial"
        },
        {
            id: "FIA-002",
            clienteNombre: "Elena Rivas",
            detalleItems: "1 leche, 1 café",
            montoTotal: 6.30,
            montoAbonado: 0,
            saldoPendiente: 6.30,
            fechaLimite: "2026-11-28",
            estado: "vencido"
        }
    ],
    alertas: [
        { id: "ALT-001", tipo: "stock_bajo", entidadId: "PRD-001", mensaje: "Stock bajo en Harina de maíz precocida 1 kg (6/10)", resuelta: false },
        { id: "ALT-002", tipo: "por_vencer", entidadId: "LOT-002", mensaje: "Lote LC-2612 de Leche líquida 1L vence el 2026-12-04", resuelta: false }
    ]
};

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
            return structuredClone(DEFAULT_DATA);
        }
        return JSON.parse(raw);
    } catch {
        return structuredClone(DEFAULT_DATA);
    }
}

let state = loadState();

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getEstadoVencimiento(fechaStr, diasAviso = 7) {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const vence = new Date(`${fechaStr}T00:00:00`);
    const diffDias = Math.ceil((vence - hoy) / (1000 * 60 * 60 * 24));

    if (diffDias < 0) return { label: "Vencido", cls: "badge-bad" };
    if (diffDias <= diasAviso) return { label: `Por vencer (${diffDias}d)`, cls: "badge-warn" };
    return { label: "Vigente", cls: "badge-ok" };
}

function setupNavigation() {
    const buttons = document.querySelectorAll(".tab-btn");
    const screens = document.querySelectorAll(".screen");

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = btn.dataset.screen;
            buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
            screens.forEach((s) => s.classList.toggle("is-active", s.id === `screen-${target}`));
        });
    });
}

function renderInventario() {
    const search = document.getElementById("inv-search").value.trim().toLowerCase();
    const cat = document.getElementById("inv-categoria").value;

    const stockBajoCount = state.productos.filter((p) => p.stockActual <= p.stockMinimo).length;
    const porVencerCount = state.lotes.filter((l) => {
        const st = getEstadoVencimiento(l.fechaVencimiento, l.diasAvisoVencimiento);
        return st.cls !== "badge-ok";
    }).length;

    document.getElementById("inv-kpis").innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Productos registrados</div><div class="kpi-value">${state.productos.length}</div></div>
    <div class="kpi-card"><div class="kpi-label">Stock en mínimo o bajo</div><div class="kpi-value">${stockBajoCount}</div></div>
    <div class="kpi-card"><div class="kpi-label">Lotes por vencer / vencidos</div><div class="kpi-value">${porVencerCount}</div></div>
  `;

    const selectProd = document.getElementById("lote-producto");
    const prevSelected = selectProd.value;
    selectProd.innerHTML = state.productos
        .map((p) => `<option value="${p.id}">${p.nombre} (${p.stockActual} ${p.unidad})</option>`)
        .join("");
    if (prevSelected) selectProd.value = prevSelected;

    const tbody = document.getElementById("inv-tbody");
    const filas = state.productos.filter((p) => {
        const matchCat = cat === "todas" || p.categoria === cat;
        const lotesProd = state.lotes.filter((l) => l.productoId === p.id);
        const matchText =
            !search ||
            p.nombre.toLowerCase().includes(search) ||
            p.categoria.toLowerCase().includes(search) ||
            lotesProd.some((l) => l.codigoLote.toLowerCase().includes(search));
        return matchCat && matchText;
    });

    tbody.innerHTML = filas.map((p) => {
        const lote = state.lotes.find((l) => l.productoId === p.id);
        const venceInfo = lote
            ? `${lote.codigoLote} · ${lote.fechaVencimiento}`
            : "Sin lote";
        const estadoVence = lote
            ? getEstadoVencimiento(lote.fechaVencimiento, lote.diasAvisoVencimiento)
            : { label: "Sin lote", cls: "badge-warn" };

        return `
      <tr>
        <td><strong>${p.nombre}</strong><br><small>${p.categoria}</small></td>
        <td>${p.stockActual} / mín. ${p.stockMinimo} ${p.unidad}</td>
        <td>${venceInfo}</td>
        <td><span class="badge ${estadoVence.cls}">${estadoVence.label}</span></td>
        <td><button type="button" class="btn-small" onclick="reponerProducto('${p.id}', 5)">+5</button></td>
      </tr>
    `;
    }).join("") || `<tr><td colspan="5">No hay productos que coincidan con el filtro.</td></tr>`;
}

window.reponerProducto = function (productoId, cantidad) {
    const prod = state.productos.find((p) => p.id === productoId);
    if (!prod) return;
    prod.stockActual += cantidad;
    saveState();
    renderAll();
};

function setupFormLote() {
    document.getElementById("form-lote").addEventListener("submit", (e) => {
        e.preventDefault();
        const productoId = document.getElementById("lote-producto").value;
        const codigoLote = document.getElementById("lote-codigo").value.trim();
        const cantidad = Number(document.getElementById("lote-cantidad").value);
        const fechaVencimiento = document.getElementById("lote-vence").value;

        const prod = state.productos.find((p) => p.id === productoId);
        if (!prod || !codigoLote || cantidad <= 0 || !fechaVencimiento) return;

        const nuevoLoteId = `LOT-${String(state.lotes.length + 1).padStart(3, "0")}`;
        state.lotes.unshift({
            id: nuevoLoteId,
            productoId,
            codigoLote,
            cantidad,
            fechaVencimiento,
            diasAvisoVencimiento: 7
        });

        prod.stockActual += cantidad;

        const estado = getEstadoVencimiento(fechaVencimiento, 7);
        if (estado.cls !== "badge-ok") {
            state.alertas.unshift({
                id: `ALT-${Date.now()}`,
                tipo: "por_vencer",
                entidadId: nuevoLoteId,
                mensaje: `Lote ${codigoLote} de ${prod.nombre} (${estado.label} · ${fechaVencimiento})`,
                resuelta: false
            });
        }

        saveState();
        e.target.reset();
        document.getElementById("lote-cantidad").value = 10;
        renderAll();
    });
}

function renderPreciosYAlertas() {
    const ul = document.getElementById("alertas-list");
    ul.innerHTML = state.alertas.map((a) => `
    <li class="alert-item ${a.resuelta ? "is-resolved" : ""}">
      <div><span class="badge ${a.resuelta ? "badge-ok" : "badge-warn"}">${a.tipo}</span></div>
      <p style="margin:6px 0;">${a.mensaje}</p>
      ${a.resuelta
            ? `<small>Resuelta</small>`
            : `<button type="button" class="btn-small" onclick="resolverAlerta('${a.id}')">Marcar resuelta</button>`
        }
    </li>
  `).join("") || `<p>No hay alertas registradas.</p>`;

    const tbody = document.getElementById("precios-tbody");
    tbody.innerHTML = state.productos.map((p) => `
    <tr>
      <td><strong>${p.nombre}</strong></td>
      <td>${p.categoria}</td>
      <td>$${p.precioActual.toFixed(2)}</td>
      <td>
        <button type="button" class="btn-small" onclick="actualizarPrecio('${p.id}')">Editar precio</button>
      </td>
    </tr>
  `).join("");
}

window.resolverAlerta = function (alertaId) {
    const alerta = state.alertas.find((a) => a.id === alertaId);
    if (!alerta) return;
    alerta.resuelta = true;
    saveState();
    renderAll();
};

window.actualizarPrecio = function (productoId) {
    const prod = state.productos.find((p) => p.id === productoId);
    if (!prod) return;
    const entrada = prompt(`Nuevo precio para "${prod.nombre}" (actual: $${prod.precioActual.toFixed(2)}):`, prod.precioActual);
    if (entrada === null) return;
    const nuevoPrecio = Number(entrada);
    if (Number.isNaN(nuevoPrecio) || nuevoPrecio <= 0) return;

    const anterior = prod.precioActual;
    prod.precioActual = nuevoPrecio;
    state.alertas.unshift({
        id: `ALT-${Date.now()}`,
        tipo: "cambio_precio",
        entidadId: prod.id,
        mensaje: `Precio de ${prod.nombre} actualizado de $${anterior.toFixed(2)} a $${nuevoPrecio.toFixed(2)}`,
        resuelta: false
    });

    saveState();
    renderAll();
};

function renderFiados() {
    const query = document.getElementById("fiados-search").value.trim().toLowerCase();
    const estadoFiltro = document.getElementById("fiados-estado").value;

    const totalPorCobrar = state.fiados.reduce((acc, f) => acc + f.saldoPendiente, 0);
    const cuentasVencidas = state.fiados.filter((f) => f.estado === "vencido").length;

    document.getElementById("fiados-kpis").innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Saldo total por cobrar</div><div class="kpi-value">$${totalPorCobrar.toFixed(2)}</div></div>
    <div class="kpi-card"><div class="kpi-label">Cuentas abiertas</div><div class="kpi-value">${state.fiados.length}</div></div>
    <div class="kpi-card"><div class="kpi-label">Cuentas vencidas</div><div class="kpi-value">${cuentasVencidas}</div></div>
  `;

    const filtrados = state.fiados.filter((f) => {
        const matchEstado = estadoFiltro === "todos" || f.estado === estadoFiltro;
        const matchText =
            !query ||
            f.clienteNombre.toLowerCase().includes(query) ||
            f.detalleItems.toLowerCase().includes(query);
        return matchEstado && matchText;
    });

    const cont = document.getElementById("fiados-list");
    cont.innerHTML = filtrados.map((f) => {
        const badgeClass =
            f.estado === "vencido" ? "badge-bad" : f.estado === "abonado_parcial" ? "badge-warn" : "badge-ok";
        return `
      <div class="fiado-card">
        <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
          <strong>${f.clienteNombre}</strong>
          <span class="badge ${badgeClass}">${f.estado}</span>
        </div>
        <p style="margin:6px 0;">${f.detalleItems}</p>
        <small>Total: $${f.montoTotal.toFixed(2)} · Abonado: $${f.montoAbonado.toFixed(2)} · <strong>Pendiente: $${f.saldoPendiente.toFixed(2)}</strong> · Límite: ${f.fechaLimite}</small>
        ${f.saldoPendiente > 0
                ? `<div class="fiado-actions">
                <input type="number" id="abono-${f.id}" min="0.01" max="${f.saldoPendiente}" step="0.01" placeholder="Monto" />
                <button type="button" class="btn-small" onclick="registrarAbono('${f.id}')">Registrar abono</button>
              </div>`
                : `<div style="margin-top:8px;"><span class="badge badge-ok">Saldado</span></div>`
            }
      </div>
    `;
    }).join("") || `<p>No hay cuentas que coincidan con el filtro.</p>`;
}

window.registrarAbono = function (fiadoId) {
    const input = document.getElementById(`abono-${fiadoId}`);
    const fiado = state.fiados.find((f) => f.id === fiadoId);
    if (!input || !fiado) return;

    const abono = Number(input.value);
    if (Number.isNaN(abono) || abono <= 0 || abono > fiado.saldoPendiente) return;

    fiado.montoAbonado = Number((fiado.montoAbonado + abono).toFixed(2));
    fiado.saldoPendiente = Number((fiado.montoTotal - fiado.montoAbonado).toFixed(2));
    fiado.estado = fiado.saldoPendiente === 0 ? "abonado_parcial" : "abonado_parcial";

    saveState();
    renderAll();
};

function setupFormFiado() {
    document.getElementById("form-fiado").addEventListener("submit", (e) => {
        e.preventDefault();
        const clienteNombre = document.getElementById("fiado-cliente").value.trim();
        const detalleItems = document.getElementById("fiado-detalle").value.trim();
        const montoTotal = Number(document.getElementById("fiado-monto").value);
        const fechaLimite = document.getElementById("fiado-fecha").value;

        if (!clienteNombre || !detalleItems || Number.isNaN(montoTotal) || montoTotal <= 0 || !fechaLimite) return;

        state.fiados.unshift({
            id: `FIA-${String(state.fiados.length + 1).padStart(3, "0")}`,
            clienteNombre,
            detalleItems,
            montoTotal,
            montoAbonado: 0,
            saldoPendiente: montoTotal,
            fechaLimite,
            estado: "pendiente"
        });

        saveState();
        e.target.reset();
        renderAll();
    });
}

function renderAll() {
    renderInventario();
    renderPreciosYAlertas();
    renderFiados();
}

document.addEventListener("DOMContentLoaded", () => {
    setupNavigation();
    setupFormLote();
    setupFormFiado();

    document.getElementById("inv-search").addEventListener("input", renderInventario);
    document.getElementById("inv-categoria").addEventListener("change", renderInventario);
    document.getElementById("fiados-search").addEventListener("input", renderFiados);
    document.getElementById("fiados-estado").addEventListener("change", renderFiados);

    renderAll();
});