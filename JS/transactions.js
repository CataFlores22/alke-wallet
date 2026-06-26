// transactions.js

$(document).ready(function () {

  // ── PROTECCIÓN DE RUTA ──────────────────────────────────────────
  const usuarioActivo = localStorage.getItem("usuarioActivo");
  if (!usuarioActivo) {
    window.location.href = "login.html";
    return;
  }

  // ── LEER TRANSACCIONES ───────────────────────────────────────────
  const transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];

  // ── CALCULAR TOTALES ─────────────────────────────────────────────
  let totalIngresos = 0;
  let totalEgresos  = 0;

  transacciones.forEach(function (t) {
    if (t.tipo === "ingreso") {
      totalIngresos += parseFloat(t.monto);
    } else {
      totalEgresos += parseFloat(t.monto);
    }
  });

  $("#totalIngresos").text("$" + totalIngresos.toLocaleString("es-CL"));
  $("#totalEgresos").text("$" + totalEgresos.toLocaleString("es-CL"));

  // ── RENDERIZAR TRANSACCIONES ─────────────────────────────────────
  // Recibe un array y lo dibuja en pantalla (más recientes primero)
  function renderizar(lista) {
    $("#listaTransacciones").empty();

    if (lista.length === 0) {
      $("#listaTransacciones").html(
        "<p style='color: var(--text-gray); font-size: 13px; text-align: center; padding: 20px 0;'>No hay movimientos para mostrar.</p>"
      );
      return;
    }

    // Invertimos para mostrar los más recientes primero
    const listaInvertida = lista.slice().reverse();

    listaInvertida.forEach(function (t) {
      const esIngreso = t.tipo === "ingreso";
      const signo     = esIngreso ? "+" : "-";
      const clase     = esIngreso ? "income" : "expense";
      const icono     = esIngreso ? "💵" : "📤";

      const html = `
        <div class="transaction-item" data-tipo="${t.tipo}">
          <div class="d-flex align-items-center">
            <div class="t-icon">${icono}</div>
            <div class="t-info">
              <p class="t-name mb-0">${t.descripcion}</p>
              <p class="t-date mb-0">${t.fecha}</p>
            </div>
          </div>
          <span class="t-amount ${clase}">${signo}$${parseFloat(t.monto).toLocaleString("es-CL")}</span>
        </div>
      `;

      $("#listaTransacciones").append(html);
    });
  }

  // Mostramos todas al cargar
  renderizar(transacciones);

  // ── FILTROS ──────────────────────────────────────────────────────
  // Botón "Todos"
  $("#filtroTodos").on("click", function () {
    $(".btn-filtro").removeClass("active");  // Sacamos active de todos
    $(this).addClass("active");              // Lo ponemos solo en este
    renderizar(transacciones);
  });

  // Botón "Ingresos"
  $("#filtroIngresos").on("click", function () {
    $(".btn-filtro").removeClass("active");
    $(this).addClass("active");
    // Filtramos solo los ingresos
    const soloIngresos = transacciones.filter(function (t) {
      return t.tipo === "ingreso";
    });
    renderizar(soloIngresos);
  });

  // Botón "Egresos"
  $("#filtroEgresos").on("click", function () {
    $(".btn-filtro").removeClass("active");
    $(this).addClass("active");
    // Filtramos solo los egresos
    const soloEgresos = transacciones.filter(function (t) {
      return t.tipo === "egreso";
    });
    renderizar(soloEgresos);
  });

});