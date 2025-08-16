document.addEventListener("DOMContentLoaded", function () {
  // --- SELECCIÓN DE ELEMENTOS DEL DOM ---
  // Seleccionamos los elementos del HTML con los que vamos a interactuar.
  const productForm = document.getElementById("productForm");
  const productNameInput = document.getElementById("productName");
  const productPriceInput = document.getElementById("productPrice");
  const productListBody = document.getElementById("productList");
  const calculateBtn = document.getElementById("calculateTotalBtn");
  const totalResultSpan = document.getElementById("totalResult");

  // --- ALMACÉN DE DATOS ---
  // Usamos un arreglo para guardar todos los productos que se vayan agregando.
  // Cada producto será un objeto con 'nombre' y 'precio'.
  let productos = [];

  // --- EVENTO PARA AGREGAR PRODUCTOS ---
  productForm.addEventListener("submit", function (event) {
    // Evitamos que el formulario recargue la página, que es su comportamiento por defecto.
    event.preventDefault();

    // Obtenemos los valores de los campos de entrada.
    const nombre = productNameInput.value.trim(); // .trim() quita espacios en blanco al inicio y final.
    const precio = parseFloat(productPriceInput.value); // Convertimos el precio a un número decimal.

    // Validamos que los campos no estén vacíos y que el precio sea un número válido y mayor a cero.
    if (nombre === "" || isNaN(precio) || precio <= 0) {
      alert("Por favor, ingrese un nombre y un precio válidos.");
      return; // Detenemos la ejecución si los datos no son válidos.
    }

    // Creamos un objeto para el nuevo producto.
    const nuevoProducto = {
      nombre: nombre,
      precio: precio,
    };

    // Agregamos el nuevo producto a nuestro arreglo de productos.
    productos.push(nuevoProducto);

    // Actualizamos la tabla en la pantalla para que se refleje el nuevo producto.
    renderProducts();

    // Limpiamos los campos del formulario para el siguiente ingreso.
    productForm.reset();
    productNameInput.focus(); // Colocamos el cursor de nuevo en el campo del nombre.
  });

  // --- EVENTO PARA CALCULAR EL TOTAL ---
  calculateBtn.addEventListener("click", function () {
    // Usamos el método 'reduce' para sumar los precios de todos los productos en el arreglo.
    // 'total' es el acumulador, 'producto' es el elemento actual. Empezamos en 0.
    const total = productos.reduce(
      (total, producto) => total + producto.precio,
      0
    );

    // Mostramos el resultado en la pantalla, formateado a 2 decimales.
    totalResultSpan.textContent = `$${total.toFixed(2)}`;
  });

  // --- FUNCIÓN PARA MOSTRAR LOS PRODUCTOS EN LA TABLA ---
  function renderProducts() {
    // Limpiamos el contenido actual de la tabla para no duplicar datos.
    productListBody.innerHTML = "";

    // Recorremos el arreglo de productos y creamos una fila en la tabla por cada uno.
    productos.forEach((producto) => {
      const row = document.createElement("tr"); // Creamos un elemento <tr> (fila)

      // Llenamos la fila con el nombre y el precio del producto.
      // El precio se formatea a 2 decimales.
      row.innerHTML = `
        <td>${producto.nombre}</td>
        <td>$${producto.precio.toFixed(2)}</td>
      `;

      // Añadimos la nueva fila al cuerpo de la tabla.
      productListBody.appendChild(row);
    });
  }
});
