document.addEventListener('DOMContentLoaded', function() {
    // Variable para llevar el seguimiento de la diapositiva actual
    let currentSlide = 1;
  
    // Número total de diapositivas
    const totalSlides = 3;
  
    // Función para mostrar una diapositiva específica
    function showSlide(slide) {
      // Desmarcamos todos los inputs con el nombre "slide"
      document.querySelectorAll(`input[name="slide"]`).forEach(input => {
        input.checked = false;
      });
      // Marcamos el input correspondiente a la diapositiva que queremos mostrar
      document.getElementById(`slide-${slide}`).checked = true;
      // Actualizamos la variable currentSlide
      currentSlide = slide;
    }
  
    // Función para pasar a la siguiente diapositiva
    function nextSlide() {
      if (!paused) { // Verificamos si el slider está pausado
        currentSlide = (currentSlide % totalSlides) + 1;
        showSlide(currentSlide);
      }
    }
  
    // Función para volver a la diapositiva anterior
    function prevSlide() {
      if (!paused) { // Verificamos si el slider está pausado
        currentSlide = ((currentSlide - 2 + totalSlides) % totalSlides) + 1;
        showSlide(currentSlide);
      }
    }
  
    // EventListeners para las flechas de control
    document.querySelectorAll('.slide-control').forEach(control => {
      control.addEventListener('click', function() {
        if (this.classList.contains('prev')) {
          prevSlide();
        } else if (this.classList.contains('next')) {
          nextSlide();
        }
      });
    });
  
    // EventListeners para las tarjetas
    document.querySelectorAll('.flip-card').forEach(card => {
      card.addEventListener('mouseenter', function() {
        paused = true; // Pausamos el slider al entrar en una tarjeta
        clearInterval(sliderInterval); // Limpiamos el intervalo actual
      });
  
      card.addEventListener('mouseleave', function() {
        paused = false; // Despausamos el slider al salir de una tarjeta
        clearInterval(sliderInterval); // Limpiamos el intervalo actual
        sliderInterval = setInterval(nextSlide, 3000); // Establecemos un nuevo intervalo
      });
    });
  
    // Intervalo inicial para cambiar automáticamente las diapositivas
    let sliderInterval = setInterval(nextSlide, 3000);
  
    // Variable para controlar si el slider está pausado o no
    let paused = false;
  });
      


  const botonAceptarCookies = document.getElementById('btn-aceptar-cookies');
const avisoCookies = document.getElementById('aviso-cookies');
const fondoAvisoCookies = document.getElementById('fondo-aviso-cookies');

dataLayer = [];

if(!localStorage.getItem('cookies-aceptadas')){
	avisoCookies.classList.add('activo');
	fondoAvisoCookies.classList.add('activo');
} else {
	dataLayer.push({'event': 'cookies-aceptadas'});
}

botonAceptarCookies.addEventListener('click', () => {
	avisoCookies.classList.remove('activo');
	fondoAvisoCookies.classList.remove('activo');

	localStorage.setItem('cookies-aceptadas', true);

	dataLayer.push({'event': 'cookies-aceptadas'});
});