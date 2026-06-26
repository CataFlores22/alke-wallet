$(document).ready(function () {

  const usuarios = [
    { email: "usuario@alkewallet.com", password: "1234" },
    { email: "admin@alkewallet.com",   password: "admin" }
  ];

  $("#loginForm").on("submit", function (e) {
    e.preventDefault(); 

 
    const email    = $("#email").val().trim();
    const password = $("#password").val().trim();


    if (email === "" || password === "") {
      $("#errorMsg").text("⚠️ Por favor completá todos los campos.").fadeIn();
      return;
    }

    const usuarioValido = usuarios.find(function (u) {
      return u.email === email && u.password === password;
    });

    if (usuarioValido) {

      localStorage.setItem("usuarioActivo", email);

      window.location.href = "menu.html";
    } else {
      $("#errorMsg").text("⚠️ Email o contraseña incorrectos.").fadeIn();
    }
  });

  
  $(".form-control").on("input", function () {
    $("#errorMsg").fadeOut();
  });

});