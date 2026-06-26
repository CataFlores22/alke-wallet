$(document).ready(function () {

  const usuarioActivo = localStorage.getItem("usuarioActivo");
  if (!usuarioActivo) {
    window.location.href = "login.html";
    return;
  }

  function mostrarSaldo() {
    const saldo = parseFloat(localStorage.getItem("saldo")) || 0;
    $("#saldoActual").text("$" + saldo.toLocaleString("es-CL"));
  }

  mostrarSaldo();

  $("#depositForm").on("submit", function (e) {
    e.preventDefault();

    const monto = parseFloat($("#monto").val());
    const descripcion = $("#descripcion").val().trim() || "Depósito";

    if (isNaN(monto) || monto <= 0) {
      $("#errorMsg").fadeIn();
      $("#successMsg").hide();
      return;
    }

    $("#errorMsg").hide();


    const saldoActual = parseFloat(localStorage.getItem("saldo")) || 0;
    const nuevoSaldo  = saldoActual + monto;
    localStorage.setItem("saldo", nuevoSaldo);

    const transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];

    const nuevaTransaccion = {
      tipo:        "ingreso",
      descripcion: descripcion,
      monto:       monto,
      fecha:       new Date().toLocaleDateString("es-CL")
    };

    transacciones.push(nuevaTransaccion);
    localStorage.setItem("transacciones", JSON.stringify(transacciones));


    mostrarSaldo();
    $("#saldoActual").hide().fadeIn(400);

    $("#successMsg").fadeIn();

    $("#monto").val("");
    $("#descripcion").val("");

    setTimeout(function () {
      window.location.href = "menu.html";
    }, 2000);

  });

  $("#monto").on("input", function () {
    $("#errorMsg").fadeOut();
  });

});