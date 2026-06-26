// deposit.js

$(document).ready(function () {

  // ── PROTECCIÓN DE RUTA ──────────────────────────────────────────
  const usuarioActivo = localStorage.getItem("usuarioActivo");
  if (!usuarioActivo) {
    window.location.href = "login.html";
    return;
  }

  // ── MOSTRAR SALDO ACTUAL ─────────────────────────────────────────
  function mostrarSaldo() {
    const saldo = parseFloat(localStorage.getItem("saldo")) || 0;
    $("#saldoActual").text("$" + saldo.toLocaleString("es-CL"));
  }

  mostrarSaldo();

  // ── EVENTO: REALIZAR DEPÓSITO ────────────────────────────────────
  $("#depositForm").on("submit", function (e) {
    e.preventDefault();

    const monto = parseFloat($("#monto").val());
    const descripcion = $("#descripcion").val().trim() || "Depósito";

    // Validación: monto debe ser un número mayor a 0
    if (isNaN(monto) || monto <= 0) {
      $("#errorMsg").fadeIn();
      $("#successMsg").hide();
      return;
    }

    // Ocultamos error si había uno
    $("#errorMsg").hide();

    // ── ACTUALIZAR SALDO ─────────────────────────────────────────
    // Leemos el saldo actual, le sumamos el monto y lo guardamos
    const saldoActual = parseFloat(localStorage.getItem("saldo")) || 0;
    const nuevoSaldo  = saldoActual + monto;
    localStorage.setItem("saldo", nuevoSaldo);

    // ── REGISTRAR TRANSACCIÓN ────────────────────────────────────
    // Leemos el historial, agregamos la nueva transacción y lo guardamos
    const transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];

    const nuevaTransaccion = {
      tipo:        "ingreso",
      descripcion: descripcion,
      monto:       monto,
      fecha:       new Date().toLocaleDateString("es-CL")
    };

    transacciones.push(nuevaTransaccion);
    localStorage.setItem("transacciones", JSON.stringify(transacciones));

    // ── FEEDBACK AL USUARIO ──────────────────────────────────────
    // Actualizamos el saldo en pantalla con animación
    mostrarSaldo();
    $("#saldoActual").hide().fadeIn(400);

    // Mostramos mensaje de éxito
    $("#successMsg").fadeIn();

    // Limpiamos el formulario
    $("#monto").val("");
    $("#descripcion").val("");

    // Después de 2 segundos, redirigimos al menú
    setTimeout(function () {
      window.location.href = "menu.html";
    }, 2000);

  });

  // ── OCULTAR ERROR AL ESCRIBIR ────────────────────────────────────
  $("#monto").on("input", function () {
    $("#errorMsg").fadeOut();
  });

});