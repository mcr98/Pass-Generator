document.querySelector("#copiar").addEventListener("click", copiar);
document.querySelector("#generar").addEventListener("click", generar);

function copiar() {
  const passwordInput = document.querySelector(".password");
  passwordInput.select();
  document.execCommand("copy");
  alert("¡Contraseña copiada!");
}

function generar(event) {
  if (!comprobarCheckBox()) {
    event.preventDefault();
    return;
  }

  // Obtener la longitud de la contraseña
  const longitud = parseInt(document.querySelector(".length").value);

  // Inicializamos un array donde guardaremos los caracteres generados
  let caracteres = [];

  // Definir las opciones disponibles
  const opciones = {
    mayusculas: document.querySelector("#mayusculas").checked,
    minusculas: document.querySelector("#minusculas").checked,
    simbolos: document.querySelector("#simbolos").checked,
    numeros: document.querySelector("#numeros").checked,
  };

  // Contar cuántos tipos de caracteres están seleccionados
  const tiposSeleccionados = Object.values(opciones).filter(Boolean).length;

  if (tiposSeleccionados === 0) {
    alert("Por favor, seleccione al menos una opción");
    return;
  }

  // Calcular cuántos caracteres generar por tipo
  const cantidadPorTipo = Math.floor(longitud / tiposSeleccionados);
  let sobrante = longitud % tiposSeleccionados; // Para repartir los sobrantes si los hay

  // Función para generar caracteres aleatorios
  function generarCaracteres(rango, cantidad) {
    let caracteresGenerados = [];
    for (let i = 0; i < cantidad; i++) {
      const caracter = rango[Math.floor(Math.random() * rango.length)];
      caracteresGenerados.push(caracter);
    }
    return caracteresGenerados;
  }

  // Generar los caracteres de cada tipo seleccionado
  if (opciones.mayusculas) {
    const mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    caracteres.push(
      ...generarCaracteres(mayusculas, cantidadPorTipo + (sobrante > 0 ? 1 : 0))
    );
    sobrante--; // Reducir el sobrante si hemos añadido una mayúscula
  }

  if (opciones.minusculas) {
    const minusculas = "abcdefghijklmnopqrstuvwxyz";
    caracteres.push(
      ...generarCaracteres(minusculas, cantidadPorTipo + (sobrante > 0 ? 1 : 0))
    );
    sobrante--; // Reducir el sobrante si hemos añadido una minúscula
  }

  if (opciones.simbolos) {
    const simbolos = "!@#$%^&*()-_=+[]{}|;:,.<>?/`~";
    caracteres.push(
      ...generarCaracteres(simbolos, cantidadPorTipo + (sobrante > 0 ? 1 : 0))
    );
    sobrante--; // Reducir el sobrante si hemos añadido un símbolo
  }

  if (opciones.numeros) {
    const numeros = "1234567890";
    caracteres.push(
      ...generarCaracteres(numeros, cantidadPorTipo + (sobrante > 0 ? 1 : 0))
    );
    sobrante--; // Reducir el sobrante si hemos añadido un número
  }

  // Mezclar aleatoriamente los caracteres
  for (let i = caracteres.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [caracteres[i], caracteres[j]] = [caracteres[j], caracteres[i]]; // Intercambiar los elementos
  }

  // Asignar la contraseña generada al campo correspondiente
  document.querySelector(".password").value = caracteres.join("");
}

function comprobarCheckBox() {
  {
    const opciones = document.querySelector(".opciones");
    const checkBoxes = opciones.querySelectorAll('input[type="checkbox"]'); //Dentro del contenedor, selecciona todos los inputs que sean tipo checkbox
    //transforma los elementos seleccionados en array y luego comprueba si al menos uno cumple una condición
    const seleccionado = Array.from(checkBoxes).some((cb) => cb.checked);

    if (!seleccionado) {
      alert("Por favor, seleccione al menos una opción");
      return false;
    }

    return true;
  }
}

/*
function generar(event) {
  if (!comprobarCheckBox()) {
    event.preventDefault();
    return;
  }

  const mayusculasCheckbox = document.querySelector("#mayusculas");
  const minusculasCheckbox = document.querySelector("#minusculas");
  const simbolosCheckbox = document.querySelector("#simbolos");
  const numerosCheckbox = document.querySelector("#numeros");
  const longitud = parseInt(document.querySelector(".length").value);
  const contraseñaMin = [];
  const contraseñaMayusc = [];
  const contraseñaSimb = [];
  const contraseñaNum = [];

  const contraseñaFinal = [];
  //generar mayusc
  if (mayusculasCheckbox.checked) {
    for (let i = 0; i < longitud; i++) {
      const letra = String.fromCharCode(Math.floor(Math.random() * 26) + 65); // "A" a "Z" en su correspondiente código ASCII
      contraseñaMayusc.push(letra);
    }
  }
  //generar minusc
  if (minusculasCheckbox.checked) {
    for (let i = 0; i < longitud; i++) {
      const letra = String.fromCharCode(Math.floor(Math.random() * 26) + 97); // "a" a "z" en código ASCII
      contraseñaMin.push(letra);
    }
  }
  //generar simbolos
  if (simbolosCheckbox.checked) {
    const simbolos = "!@#$%^&*()-_=+[]{}|;:,.<>?/`~"; // Definir los símbolos disponibles
    for (let i = 0; i < longitud; i++) {
      const simbolo = simbolos[Math.floor(Math.random() * simbolos.length)]; // Selección aleatoria de símbolo
      contraseñaSimb.push(simbolo);
    }
  }

  //generar números
  if (numerosCheckbox.checked) {
    const numeros = "123456789"; // Definir los numeros disponibles
    for (let i = 0; i < longitud; i++) {
      const numero = numeros[Math.floor(Math.random() * numeros.length)]; // Selección aleatoria de números
      contraseñaNum.push(numero);
    }
  }

  contraseñaFinal = [
    [contraseñaMin],
    [contraseñaMayusc],
    [contraseñaSimb],
    [contraseñaNum],
  ];

  document.querySelector(".password").value = contraseñaFinal.join("");
}
*/
