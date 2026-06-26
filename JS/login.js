// login.js
// Usamos jQuery para manejar el evento submit del formulario

$(document).ready(function () {

  // Usuarios "registrados" (simulado, sin backend)
  const usuarios = [
    { email: "usuario@alkewallet.com", password: "1234" },
    { email: "admin@alkewallet.com",   password: "admin" }
  ];

  // Cuando se hace submit del formulario
  $("#loginForm").on("submit", function (e) {
    e.preventDefault(); // Evita que la página se recargue

    // Tomamos los valores ingresados
    const email    = $("#email").val().trim();
    const password = $("#password").val().trim();

    // Validación: campos vacíos
    if (email === "" || password === "") {
      $("#errorMsg").text("⚠️ Por favor completá todos los campos.").fadeIn();
      return;
    }

    // Validación: credenciales correctas
    const usuarioValido = usuarios.find(function (u) {
      return u.email === email && u.password === password;
    });

    if (usuarioValido) {
      // Guardamos el email en localStorage para usarlo en otras páginas
      localStorage.setItem("usuarioActivo", email);
      // Redirigimos al menú
      window.location.href = "menu.html";
    } else {
      $("#errorMsg").text("⚠️ Email o contraseña incorrectos.").fadeIn();
    }
  });

  // Ocultar mensaje de error cuando el usuario empieza a escribir
  $(".form-control").on("input", function () {
    $("#errorMsg").fadeOut();
  });

});