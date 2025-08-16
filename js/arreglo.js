document.addEventListener("DOMContentLoaded", function () {
  // --- SELECCIÓN DE ELEMENTOS DEL DOM ---
  const containerArreglo = document.querySelector("#idContainerArreglo");
  const containerArregloOrdenado = document.querySelector(
    "#idContainerArregloOrdenado"
  );
  // NUEVO: Accedemos al nuevo contenedor para el ordenamiento descendente.
  const containerArregloDesc = document.querySelector(
    "#idContainerArregloDesc"
  );

  const btnAgregar = document.querySelector("#idBtnAgregar");
  const btnOrdenar = document.querySelector("#idBtnOrdenar");
  // NUEVO: Accedemos al nuevo botón que acabamos de crear en el HTML.
  const btnOrdenarDesc = document.querySelector("#idBtnOrdenarDesc");

  // --- ASIGNACIÓN DE EVENTOS ---
  btnAgregar.addEventListener("click", agregarElemento);
  btnOrdenar.addEventListener("click", ordenarElementos);
  // NUEVO: Asignamos el evento 'click' al nuevo botón y le decimos que ejecute la función 'ordenarElementosDesc'.
  btnOrdenarDesc.addEventListener("click", ordenarElementosDesc);

  // --- ARREGLO PRINCIPAL ---
  let arreglo = []; // Inicializamos el arreglo vacío.

  // --- FUNCIÓN PARA AGREGAR ELEMENTOS ---
  function agregarElemento() {
    const numeroInput = document.querySelector("#inputNumero");
    const numero = parseInt(numeroInput.value);

    if (isNaN(numero)) {
      alert("Debe ingresar un numero valido");
    } else {
      arreglo.push(numero);

      // Limpiamos la vista previa para volver a generarla con el nuevo número
      containerArreglo.innerHTML = "<h3>Valores del arreglo ingresado</h3>";

      // Recorremos todo el arreglo para mostrarlo siempre actualizado
      for (const valorActual of arreglo) {
        let caja = document.createElement("div");
        caja.className = "col-md-1 colum";
        let valorH3 = document.createElement("h3");
        valorH3.textContent = valorActual;
        caja.appendChild(valorH3);
        containerArreglo.insertAdjacentElement("beforeend", caja);
      }

      // Limpiamos el input y lo dejamos listo para el siguiente número
      numeroInput.value = "";
      numeroInput.focus();
    }
  }

  // --- FUNCIÓN PARA ORDENAR DE MENOR A MAYOR ---
  function ordenarElementos() {
    // MEJORA: Limpiamos el contenedor antes de mostrar el resultado para evitar duplicados.
    containerArregloOrdenado.innerHTML =
      "<h3>Arreglo ordenado (Menor a Mayor)</h3>";

    // MEJORA: Usamos una función de comparación (a, b) => a - b para asegurar un ordenamiento numérico correcto.
    // .slice() crea una copia del arreglo para no modificar el original.
    const arregloOrdenado = arreglo.slice().sort((a, b) => a - b);

    for (let i of arregloOrdenado) {
      let caja = document.createElement("div");
      caja.className = "col-md-1 colum-green";
      let valor = document.createElement("h3");
      valor.textContent = i;
      caja.appendChild(valor);
      containerArregloOrdenado.insertAdjacentElement("beforeend", caja);
    }
  }

  // --- NUEVA FUNCIÓN PARA ORDENAR DE MAYOR A MENOR ---
  function ordenarElementosDesc() {
    // 1. Limpiamos el contenedor para no acumular resultados si se presiona el botón varias veces.
    containerArregloDesc.innerHTML =
      "<h3>Arreglo ordenado (Mayor a Menor)</h3>";

    // 2. Usamos .sort() con una función de comparación especial: (a, b) => b - a.
    //    - Javascript usa esta función para comparar cada par de elementos (a, b) del arreglo.
    //    - Si el resultado es positivo, 'b' se posiciona antes que 'a'.
    //    - Al hacer (b - a), si 'b' es mayor que 'a' (ej: 5 - 3 = 2), el resultado es positivo,
    //      por lo que el número mayor (b) se va colocando primero.
    //    - Usamos .slice() para crear una copia y no alterar el orden del arreglo original.
    const arregloOrdenado = arreglo.slice().sort((a, b) => b - a);

    // 3. Recorremos el arreglo ya ordenado de forma descendente.
    for (let i of arregloOrdenado) {
      // 4. Creamos los mismos elementos HTML que en las otras funciones para mostrar el número.
      let caja = document.createElement("div");
      caja.className = "col-md-1 colum-blue"; // Usamos otro color para diferenciarlo
      let valor = document.createElement("h3");
      valor.textContent = i;
      caja.appendChild(valor);

      // 5. Insertamos el elemento en su contenedor correspondiente.
      containerArregloDesc.insertAdjacentElement("beforeend", caja);
    }
  }
});
