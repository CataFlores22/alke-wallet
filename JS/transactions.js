$(document).ready(function () {

  const usuarioActivo = localStorage.getItem("usuarioActivo");
  if (!usuarioActivo) {
    window.location.href = "login.html";
    return;
  }


  const transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];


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


  function renderizar(lista) {
    $("#listaTransacciones").empty();

    if (lista.length === 0) {
      $("#listaTransacciones").html(
        "<p style='color: var(--text-gray); font-size: 13px; text-align: center; padding: 20px 0;'>No hay movimientos para mostrar.</p>"
      );
      return;
    }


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


  renderizar(transacciones);


  $("#filtroTodos").on("click", function () {
    $(".btn-filtro").removeClass("active");  
    $(this).addClass("active");              
    renderizar(transacciones);
  });


  $("#filtroIngresos").on("click", function () {
    $(".btn-filtro").removeClass("active");
    $(this).addClass("active");
   
    const soloIngresos = transacciones.filter(function (t) {
      return t.tipo === "ingreso";
    });
    renderizar(soloIngresos);
  });

  
  $("#filtroEgresos").on("click", function () {
    $(".btn-filtro").removeClass("active");
    $(this).addClass("active");
    
    const soloEgresos = transacciones.filter(function (t) {
      return t.tipo === "egreso";
    });
    renderizar(soloEgresos);
  });

});