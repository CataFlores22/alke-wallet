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

  const contactosDefault = [
    { nombre: "Ana Martínez",  cbu: "0000003100012345678901" },
    { nombre: "Carlos López",  cbu: "0000003100012345678902" },
    { nombre: "Sofía Herrera", cbu: "0000003100012345678903" }
  ];


  function obtenerContactos() {
    return JSON.parse(localStorage.getItem("contactos")) || contactosDefault;
  }

  function mostrarContactos() {
    const contactos = obtenerContactos();
    $("#listaContactos").empty();

    if (contactos.length === 0) {
      $("#listaContactos").html("<p style='color: var(--text-gray); font-size: 13px;'>No tenés contactos aún.</p>");
      return;
    }

    contactos.forEach(function (c) {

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

  function activarAutocompletar() {
    const contactos  = obtenerContactos();
    const nombres    = contactos.map(function (c) { return c.nombre; });

    $("#buscarContacto").autocomplete({
      source: nombres,       
      minLength: 1           
    });
  }

  activarAutocompletar();

  $("#contactForm").on("submit", function (e) {
    e.preventDefault();

    const nombre = $("#nombreContacto").val().trim();
    const cbu    = $("#cbuContacto").val().trim();


    if (nombre === "" || cbu.length !== 22 || isNaN(cbu)) {
      $("#errorContacto").fadeIn();
      return;
    }

    $("#errorContacto").hide();

    
    const contactos = obtenerContactos();
    contactos.push({ nombre: nombre, cbu: cbu });
    localStorage.setItem("contactos", JSON.stringify(contactos));

    
    mostrarContactos();
    activarAutocompletar();

    
    $("#successContacto").fadeIn();
    $("#nombreContacto").val("");
    $("#cbuContacto").val("");

    setTimeout(function () {
      $("#successContacto").fadeOut();
    }, 2000);
  });

  
  $("#sendForm").on("submit", function (e) {
    e.preventDefault();

    const contacto = $("#buscarContacto").val().trim();
    const monto    = parseFloat($("#montoEnvio").val());

  
    if (contacto === "" || isNaN(monto) || monto <= 0) {
      $("#errorMsg").fadeIn();
      $("#errorSaldo").hide();
      return;
    }


    const saldoActual = parseFloat(localStorage.getItem("saldo")) || 0;
    if (monto > saldoActual) {
      $("#errorSaldo").fadeIn();
      $("#errorMsg").hide();
      return;
    }


    $("#errorMsg").hide();
    $("#errorSaldo").hide();


    const nuevoSaldo = saldoActual - monto;
    localStorage.setItem("saldo", nuevoSaldo);

 
    const transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];

    transacciones.push({
      tipo:        "egreso",
      descripcion: "Envío a " + contacto,
      monto:       monto,
      fecha:       new Date().toLocaleDateString("es-CL")
    });

    localStorage.setItem("transacciones", JSON.stringify(transacciones));

  
    mostrarSaldo();
    $("#successMsg").fadeIn();
    $("#buscarContacto").val("");
    $("#montoEnvio").val("");

    setTimeout(function () {
      window.location.href = "menu.html";
    }, 2000);
  });


  $(".form-control").on("input", function () {
    $("#errorMsg").fadeOut();
    $("#errorSaldo").fadeOut();
    $("#errorContacto").fadeOut();
  });

});