document.addEventListener("DOMContentLoaded", function () {
  // Selecciona el formulario y el área de resultados del documento HTML.
  const form = document.querySelector("form");
  const resultDiv = document.getElementById("result");

  // Agrega un detector de eventos para cuando se envía el formulario.
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Evita que la página se recargue al enviar el formulario.

    // Obtiene el valor del campo de entrada y lo convierte a una cadena de texto.
    const numberInput = document.getElementById("numberInput").value;
    const numberString = numberInput.toString();

    // Inicializa las variables para almacenar los resultados de los cálculos.
    let digitCount = numberString.length;
    let oddDigitCount = 0;
    let evenDigitCount = 0;
    let oddDigitSum = 0;
    let evenDigitSum = 0;
    let maxDigit = -1; // Se inicia en -1 para que cualquier dígito sea mayor.
    let minDigit = 10; // Se inicia en 10 para que cualquier dígito sea menor.

    // Itera sobre cada caracter (dígito) de la cadena de texto.
    for (let i = 0; i < digitCount; i++) {
      const digit = parseInt(numberString[i]); // Convierte el caracter a un número entero.

      // Verifica si el dígito es par o impar y actualiza los contadores y sumas.
      if (digit % 2 === 0) {
        evenDigitCount++;
        evenDigitSum += digit;
      } else {
        oddDigitCount++;
        oddDigitSum += digit;
      }

      // Compara para encontrar la cifra mayor.
      if (digit > maxDigit) {
        maxDigit = digit;
      }

      // Compara para encontrar la cifra menor.
      if (digit < minDigit) {
        minDigit = digit;
      }
    }

    // Calcula la suma total de todas las cifras.
    const totalDigitSum = evenDigitSum + oddDigitSum;

    // Genera el HTML para mostrar los resultados en una tabla.
    resultDiv.innerHTML = `
      <h3 class="mb-3">Resultados para el número ${numberInput}:</h3>
      <table class="table table-bordered table-striped">
        <thead class="table-dark">
          <tr>
            <th scope="col">Descripción</th>
            <th scope="col">Valor</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>a) Cantidad de cifras</td>
            <td>${digitCount}</td>
          </tr>
          <tr>
            <td>b) Cantidad de cifras impares</td>
            <td>${oddDigitCount}</td>
          </tr>
          <tr>
            <td>c) Cantidad de cifras pares</td>
            <td>${evenDigitCount}</td>
          </tr>
          <tr>
            <td>d) Suma de cifras impares</td>
            <td>${oddDigitSum}</td>
          </tr>
          <tr>
            <td>e) Suma de cifras pares</td>
            <td>${evenDigitSum}</td>
          </tr>
          <tr>
            <td>f) Suma de todas las cifras</td>
            <td>${totalDigitSum}</td>
          </tr>
          <tr>
            <td>g) Cifra mayor</td>
            <td>${maxDigit}</td>
          </tr>
          <tr>
            <td>h) Cifra menor</td>
            <td>${minDigit}</td>
          </tr>
        </tbody>
      </table>
    `;
  });
});
