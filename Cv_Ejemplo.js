// 1. Seleccionar los elementos HTML
        const boton = document.getElementById('miBoton');
        const div = document.getElementById('educacion');


        // 2. Añadir un listener al botón para el evento 'click'
        boton.addEventListener('click', function() {
            // 3. Alternar la visibilidad del div
            if (div.style.display === 'none') {
                div.style.display = 'block'; // Mostrar el div
            } else {
                div.style.display = 'none'; // Ocultar el div
            }
        });

const botón = document.getElementById('resaltarBtn');
const miobjetivo = document.getElementById('miobjetivo');

botón.addEventListener('click', function() {
  miobjetivo.classList.toggle('resaltado');
});