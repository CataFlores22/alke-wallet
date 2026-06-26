// sendmoney.js

$(document).ready(function () {

  // ── PROTECCIÓN DE RUTA ──────────────────────────────────────────
  const usuarioActivo = localStorage.getItem("usuarioActivo");
  if (!usuarioActivo) {
    window.location.href = "login.html";
    return;
  }

  // ── MOSTRAR SALDO ────────────────────────────────────────────────
  function mostrarSaldo() {
    const saldo = parseFloat(localStorage.getItem("saldo")) || 0;
    $("#saldoActual").text("$" + saldo.toLocaleString("es-CL"));
  }

  mostrarSaldo();

  // ── CONTACTOS ────────────────────────────────────────────────────
  // Contactos iniciales de ejemplo
  const contactosDefault = [
    { nombre: "Ana Martínez",  cbu: "0000003100012345678901" },
    { nombre: "Carlos López",  cbu: "0000003100012345678902" },
    { nombre: "Sofía Herrera", cbu: "0000003100012345678903" }
  ];

  // Leemos contactos del localStorage, si no hay usamos los default
  function obtenerContactos() {
    return JSON.parse(localStorage.getItem("contactos")) || contactosDefault;
  }

  // ── MOSTRAR LISTA DE CONTACTOS ───────────────────────────────────
  function mostrarContactos() {
    const contactos = obtenerContactos();
    $("#listaContactos").empty();

    if (contactos.length === 0) {
      $("#listaContactos").html("<p style='color: var(--text-gray); font-size: 13px;'>No tenés contactos aún.</p>");
      return;
    }

    contactos.forEach(function (c) {
      // Tomamos la inicial del nombre para el avatar
      const inicial = c.nombre.charAt(0).toUpperCase();

      const html = `
        <div class="contact-item">
          <div class="contact-avatar">${inicial}</div>
          <div>
            <p style="font-size: 14px; font-weight: 600; margin: 0;">${c.nombre}</p>
            <p style="font-size: 11px; color: var(--text-gray); margin: 0;">CBU: ${c.cbu}</p>
          </div>
        </div>
      `;
      $("#listaContactos").append(html);
    });
  }

  mostrarContactos();

  // ── AUTOCOMPLETAR (jQuery UI) ────────────────────────────────────
  // Cada vez que el usuario escribe en "Buscar contacto",
  // jQuery UI muestra sugerencias con los nombres de los contactos
  function activarAutocompletar() {
    const contactos  = obtenerContactos();
    const nombres    = contactos.map(function (c) { return c.nombre; });

    $("#buscarContacto").autocomplete({
      source: nombres,       // Lista de sugerencias
      minLength: 1           // Empieza a sugerir desde el primer caracter
    });
  }

  activarAutocompletar();

  // ── EVENTO: AGREGAR CONTACTO ─────────────────────────────────────
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();

    const nombre = $("#nombreContacto").val().trim();
    const cbu    = $("#cbuContacto").val().trim();

    // Validación: nombre no vacío y CBU de exactamente 22 dígitos
    if (nombre === "" || cbu.length !== 22 || isNaN(cbu)) {
      $("#errorContacto").fadeIn();
      return;
    }

    $("#errorContacto").hide();

    // Guardamos el nuevo contacto
    const contactos = obtenerContactos();
    contactos.push({ nombre: nombre, cbu: cbu });
    localStorage.setItem("contactos", JSON.stringify(contactos));

    // Actualizamos la lista y el autocompletar
    mostrarContactos();
    activarAutocompletar();

    // Feedback y limpieza
    $("#successContacto").fadeIn();
    $("#nombreContacto").val("");
    $("#cbuContacto").val("");

    setTimeout(function () {
      $("#successContacto").fadeOut();
    }, 2000);
  });

  // ── EVENTO: ENVIAR DINERO ────────────────────────────────────────
  $("#sendForm").on("submit", function (e) {
    e.preventDefault();

    const contacto = $("#buscarContacto").val().trim();
    const monto    = parseFloat($("#montoEnvio").val());

    // Validación: campos completos
    if (contacto === "" || isNaN(monto) || monto <= 0) {
      $("#errorMsg").fadeIn();
      $("#errorSaldo").hide();
      return;
    }

    // Validación: saldo suficiente
    const saldoActual = parseFloat(localStorage.getItem("saldo")) || 0;
    if (monto > saldoActual) {
      $("#errorSaldo").fadeIn();
      $("#errorMsg").hide();
      return;
    }

    // Ocultamos errores
    $("#errorMsg").hide();
    $("#errorSaldo").hide();

    // ── ACTUALIZAR SALDO ─────────────────────────────────────────
    const nuevoSaldo = saldoActual - monto;
    localStorage.setItem("saldo", nuevoSaldo);

    // ── REGISTRAR TRANSACCIÓN ────────────────────────────────────
    const transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];

    transacciones.push({
      tipo:        "egreso",
      descripcion: "Envío a " + contacto,
      monto:       monto,
      fecha:       new Date().toLocaleDateString("es-CL")
    });

    localStorage.setItem("transacciones", JSON.stringify(transacciones));

    // ── FEEDBACK ─────────────────────────────────────────────────
    mostrarSaldo();
    $("#successMsg").fadeIn();
    $("#buscarContacto").val("");
    $("#montoEnvio").val("");

    setTimeout(function () {
      window.location.href = "menu.html";
    }, 2000);
  });

  // ── OCULTAR ERRORES AL ESCRIBIR ──────────────────────────────────
  $(".form-control").on("input", function () {
    $("#errorMsg").fadeOut();
    $("#errorSaldo").fadeOut();
    $("#errorContacto").fadeOut();
  });

});