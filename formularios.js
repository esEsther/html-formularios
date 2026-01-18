const formulario = document.getElementById("formularioRegistroClub");

formulario.addEventListener("submit", function (event) {
  let valido = true;

  const nombre = formulario.elements["nombre"];
  const apellidos = formulario.elements["apellidos"];
  const edad = formulario.elements["edad"];
  const email = formulario.elements["email"];

  if (nombre.value === "" || nombre.value.length < 2) {
    alert("No te puedes registrar sin escribir un nombre.");
    valido = false;
  }

  if (apellidos.value === "" || apellidos.value.length < 2) {
    alert("Es necesario que escribas tu apellido para registrarte");
    valido = false;
  }

  if (edad.value < 15) {
    alert("Debes tener al menos 15 años.");
    valido = false;
  }

  // Validación de formato de email 
  // /^ comienzo de texto 
  // [^\s@] letas sin espacios /s o @
  // @ 
  // [^\s@] letas sin espacios /s o @
  // \. punto
  // [^\s@] letas sin espacios /s o @
  // $ final de texto
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    alert("Por favor, ingresa un email válido.");
    valido = false;
  }

  if (!valido) {
    event.preventDefault();
  }

  if (valido) {
  formulario.submit();
}});


