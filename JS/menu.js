// menu.js

$(document).ready(function () {

  // ── PROTECCIÓN DE RUTA ──────────────────────────────────────────
  // Si no hay usuario logueado en localStorage, volvemos al login
  const usuarioActivo = localStorage.getItem("usuarioActivo");
  if (!usuarioActivo) {
    window.location.href = "login.html";
    return;
  }

  // ── SALUDO ──────────────────────────────────────────────────────
  // Mostramos el email antes del @ como nombre
  const nombre = usuarioActivo.split("@")[0];
  $("#usuarioNombre").text(nombre);

  // ── SALDO ───────────────────────────────────────────────────────
  // Leemos el saldo guardado en localStorage (o 0 si no existe)
  const saldo = parseFloat(localStorage.getItem("saldo")) || 0;
  $("#saldoTotal").text("$" + saldo.toLocaleString("es-CL"));

  // ── TRANSACCIONES ───────────────────────────────────────────────
  // Leemos el historial guardado (o array vacío si no hay nada)
  const transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];

  if (transacciones.length === 0) {
    $("#listaTransacciones").html(
      "<p style='color: var(--text-gray); font-size: 13px; text-align: center;'>Aún no hay movimientos.</p>"
    );
  } else {
    // Mostramos las últimas 5 transacciones (las más recientes primero)
    const ultimas = transacciones.slice(-5).reverse();

    ultimas.forEach(function (t) {
      const esIngreso = t.tipo === "ingreso";
      const signo     = esIngreso ? "+" : "-";
      const clase     = esIngreso ? "income" : "expense";
      const icono     = esIngreso ? "💵" : "📤";

      const html = `
        <div class="transaction-item">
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

  // ── CERRAR SESIÓN ───────────────────────────────────────────────
  $("#btnLogout").on("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "login.html";
  });

});