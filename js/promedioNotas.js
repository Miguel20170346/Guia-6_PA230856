document.addEventListener("DOMContentLoaded", function () {
  const containerEstudiantes = document.querySelector(
    "#idContainerEstudiantes"
  );

  const btnPromedio = document.querySelector("#idBtnPromedio");

  btnPromedio.addEventListener("click", generarEstudiantes);

  function generarEstudiantes() {
    let arrayEstudiante = new Array();
    let totalEstudiantes = document.querySelector(
      "#inputNumeroEstudiantes"
    ).value;
    let contador = 1;
    let estudiante,
      calificacion,
      convertir = 0;
    while (contador <= totalEstudiantes) {
      estudiante = prompt(`Ingrese el nombre del estudiante ${contador}`);
      /* verificando que esea un valor entero positivo y que se encuentre entre el rango 0 - 10 */
      do {
        calificacion = prompt(
          `Ingrese la calificación del estudiante ${contador} (0-10):`
        );
        convertir = parseFloat(calificacion);
      } while (isNaN(convertir) || convertir < 0 || convertir > 10);

      // asignando los valores al arreglo
      arrayEstudiante[contador - 1] = new Array(
        estudiante,
        parseFloat(calificacion).toFixed(2)
      );
      contador++;
      //recorriendo el arreglo con for..of
      // verificaremos cual es el promedio de las calificaciones
      // y cual de los estudiantes tiene la mejor calificación
      let calificacionAlta = 0;
      let promedio = 0;
      let posicion = 0;

      let listado = "<h3>Listado de estudiantes registrados   </h3>";
      listado += "<ol>";
      for (let indice of arrayEstudiante) {
        let nombre = indice[0],
          nota = indice[1];
        //imprimiendo lista de estudiantes
        listado += `<li><b>Nombre :</b>${nombre} - <b>Calificacion : </b>${nota}</li>`;
        // verificando la mejor calificación
        if (nota > calificacionAlta) {
          calificacionAlta = nota;
          posicion = indice;
        }
        //calculando el promedio
        promedio += parseFloat(nota);
      }
      listado += "</ol>";
      promedio = parseFloat(promedio / arrayEstudiante.length).toFixed(2);
      listado += `<p><b>Promedio de calificaciones ${promedio}`;
      listado += `<br><b>Estudiante con mejor calificación: </b>${posicion[0]}</p>`;
      containerEstudiantes.innerHTML = listado;
    }
  }
});
