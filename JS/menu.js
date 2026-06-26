$(document).ready(function () {

  const usuarioActivo = localStorage.getItem("usuarioActivo");
  if (!usuarioActivo) {
    window.location.href = "login.html";
    return;
  }

  const nombre = usuarioActivo.split("@")[0];
  $("#usuarioNombre").text(nombre);

  const saldo = parseFloat(localStorage.getItem("saldo")) || 0;
  $("#saldoTotal").text("$" + saldo.toLocaleString("es-CL"));

  const transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];

  if (transacciones.length === 0) {
    $("#listaTransacciones").html(
      "<p style='color: var(--text-gray); font-size: 13px; text-align: center;'>Aún no hay movimientos.</p>"
    );
  } else {
  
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

  $("#btnLogout").on("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "login.html";
  });

});