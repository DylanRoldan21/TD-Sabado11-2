
/* =========================================================
   ALUMNO 8 - NOSOTROS Y TESTIMONIOS
   Contadores animados y carrusel interactivo
   ========================================================= */

(() => {
    "use strict";

    // Evitar inicializaciones duplicadas.
    const seccion = document.querySelector(".a8-seccion");

    if (!seccion || seccion.dataset.a8Inicializado === "true") {
        return;
    }

    seccion.dataset.a8Inicializado = "true";

    /* =====================================================
       1. CONTADORES ANIMADOS
    ===================================================== */

    const numeros = document.querySelectorAll(
        ".a8-stat strong[data-numero]"
    );

    function iniciarContador(elemento) {
        const final = Number(elemento.dataset.numero);

        if (!Number.isFinite(final) || final < 0) {
            return;
        }

        const duracion = 1600;
        const inicio = performance.now();

        function actualizar(tiempoActual) {
            const progreso = Math.min(
                (tiempoActual - inicio) / duracion,
                1
            );

            // Movimiento progresivo y suave.
            const suavizado = 1 - Math.pow(1 - progreso, 3);

            const valor = Math.floor(final * suavizado);

            elemento.textContent =
                "+" + valor.toLocaleString("es-PE");

            if (progreso < 1) {
                requestAnimationFrame(actualizar);
            } else {
                elemento.textContent =
                    "+" + final.toLocaleString("es-PE");
            }
        }

        requestAnimationFrame(actualizar);
    }

    if ("IntersectionObserver" in window) {

        const observadorNumeros = new IntersectionObserver(
            (entradas, observador) => {

                entradas.forEach(entrada => {

                    if (!entrada.isIntersecting) {
                        return;
                    }

                    iniciarContador(entrada.target);

                    observador.unobserve(entrada.target);
                });

            },
            {
                threshold: 0.5
            }
        );

        numeros.forEach(numero => {
            observadorNumeros.observe(numero);
        });

    } else {

        numeros.forEach(numero => {
            iniciarContador(numero);
        });

    }


    /* =====================================================
       2. CARRUSEL DE TESTIMONIOS
    ===================================================== */

    const carrusel = document.querySelector(".a8-carrusel");
    const testimonios = document.querySelectorAll(".a8-testimonio");
    const contenedorPuntos = document.querySelector(
        ".a8-controles .a8-puntos"
    );

    const botonAnterior = document.querySelector(".a8-anterior");
    const botonSiguiente = document.querySelector(".a8-siguiente");

    if (
        !carrusel ||
        testimonios.length === 0 ||
        !contenedorPuntos
    ) {
        return;
    }

    let actual = 0;
    let temporizador = null;

    const intervalo = 6000;

    // Detectar si el usuario prefiere menos movimiento.
    const movimientoReducido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================================
       3. CREAR INDICADORES
    ===================================================== */

    testimonios.forEach((testimonio, indice) => {

        const punto = document.createElement("button");

        punto.type = "button";

        punto.setAttribute(
            "aria-label",
            "Ver testimonio " + (indice + 1)
        );

        punto.addEventListener("click", () => {
            mostrar(indice);
            reiniciarAutomatico();
        });

        contenedorPuntos.appendChild(punto);

    });


    /* =====================================================
       4. MOSTRAR TESTIMONIO
    ===================================================== */

    function mostrar(indice) {

        // Permitir desplazamiento circular.
        actual = (indice + testimonios.length) % testimonios.length;

        testimonios.forEach((testimonio, i) => {

            const activo = i === actual;

            testimonio.classList.toggle("activo", activo);

            testimonio.setAttribute(
                "aria-hidden",
                String(!activo)
            );

        });

        Array.from(contenedorPuntos.children).forEach(
            (punto, i) => {

                const activo = i === actual;

                punto.classList.toggle("activo", activo);

                if (activo) {
                    punto.setAttribute("aria-current", "true");
                } else {
                    punto.removeAttribute("aria-current");
                }

            }
        );

    }


    /* =====================================================
       5. BOTONES ANTERIOR Y SIGUIENTE
    ===================================================== */

    if (botonAnterior) {

        botonAnterior.addEventListener("click", () => {

            mostrar(actual - 1);

            reiniciarAutomatico();

        });

    }

    if (botonSiguiente) {

        botonSiguiente.addEventListener("click", () => {

            mostrar(actual + 1);

            reiniciarAutomatico();

        });

    }


    /* =====================================================
       6. CAMBIO AUTOMÁTICO
    ===================================================== */

    function iniciarAutomatico() {

        if (movimientoReducido || testimonios.length <= 1) {
            return;
        }

        detenerAutomatico();

        temporizador = setInterval(() => {

            mostrar(actual + 1);

        }, intervalo);

    }

    function detenerAutomatico() {

        if (temporizador !== null) {

            clearInterval(temporizador);

            temporizador = null;

        }

    }

    function reiniciarAutomatico() {

        detenerAutomatico();

        iniciarAutomatico();

    }


    /* =====================================================
       7. PAUSAR CUANDO EL USUARIO INTERACTÚA
    ===================================================== */

    carrusel.addEventListener("mouseenter", detenerAutomatico);

    carrusel.addEventListener("mouseleave", iniciarAutomatico);

    carrusel.addEventListener("focusin", detenerAutomatico);

    carrusel.addEventListener("focusout", iniciarAutomatico);


    /* =====================================================
       8. SOPORTE PARA CELULARES
    ===================================================== */

    let inicioToque = 0;

    carrusel.addEventListener("touchstart", evento => {

        inicioToque = evento.changedTouches[0].screenX;

    }, { passive: true });

    carrusel.addEventListener("touchend", evento => {

        const finalToque = evento.changedTouches[0].screenX;

        const diferencia = inicioToque - finalToque;

        if (Math.abs(diferencia) < 50) {
            return;
        }

        if (diferencia > 0) {
            mostrar(actual + 1);
        } else {
            mostrar(actual - 1);
        }

        reiniciarAutomatico();

    }, { passive: true });


    /* =====================================================
       9. INICIALIZACIÓN
    ===================================================== */

    mostrar(0);

    iniciarAutomatico();

})();
