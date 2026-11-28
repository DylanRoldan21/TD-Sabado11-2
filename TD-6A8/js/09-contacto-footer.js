
/* =========================================================
   ALUMNO 9 - CONTACTO, NEWSLETTER Y FOOTER
   Formularios, validaciones y WhatsApp
   ========================================================= */

(() => {
    "use strict";

    // Número de WhatsApp de la tienda.
    // Formato: código de país + número, sin espacios.
    const NUMERO_WHATSAPP = "51999999999";


    /* =====================================================
       1. FORMULARIO DE CONTACTO
    ===================================================== */

    const formulario = document.getElementById("a9-form");
    const mensajeError = document.getElementById("a9-error");

    if (formulario && mensajeError) {

        formulario.addEventListener("submit", (evento) => {

            evento.preventDefault();

            const nombre = document
                .getElementById("a9-nombre")
                ?.value.trim() || "";

            const celular = document
                .getElementById("a9-celular")
                ?.value.trim() || "";

            const motivo = document
                .getElementById("a9-motivo")
                ?.value || "";

            const mensaje = document
                .getElementById("a9-mensaje")
                ?.value.trim() || "";


            // ---------- VALIDACIONES ----------

            if (nombre.length < 3) {

                mensajeError.textContent =
                    "Por favor, escribe tu nombre completo.";

                document.getElementById("a9-nombre")?.focus();

                return;
            }

            if (!/^[0-9]{9}$/.test(celular) || !celular.startsWith("9")) {

                mensajeError.textContent =
                    "El celular debe tener 9 dígitos y comenzar con 9.";

                document.getElementById("a9-celular")?.focus();

                return;
            }

            if (mensaje.length < 5) {

                mensajeError.textContent =
                    "Escribe un mensaje de al menos 5 caracteres.";

                document.getElementById("a9-mensaje")?.focus();

                return;
            }


            // ---------- CREAR MENSAJE PARA WHATSAPP ----------

            mensajeError.textContent = "";

            const texto = `
¡Hola, Moda Urbana!

Quisiera realizar una consulta.

👤 Nombre: ${nombre}

📱 Celular: ${celular}

📌 Motivo: ${motivo}

💬 Mensaje:
${mensaje}

Gracias por su atención.
            `.trim();


            const enlace =
                "https://wa.me/" +
                NUMERO_WHATSAPP +
                "?text=" +
                encodeURIComponent(texto);


            // Abrir WhatsApp en una nueva pestaña.
            const ventana = window.open(
                enlace,
                "_blank",
                "noopener,noreferrer"
            );

            if (!ventana) {

                mensajeError.textContent =
                    "Tu navegador bloqueó la ventana. Permite las ventanas emergentes para abrir WhatsApp.";

                return;
            }

            // Limpiar formulario después de enviar.
            formulario.reset();

        });

    }


    /* =====================================================
       2. NEWSLETTER / SUSCRIPCIÓN
    ===================================================== */

    const formularioNewsletter =
        document.getElementById("a9-suscribir");

    const correo = document.getElementById("a9-correo");

    const mensajeNewsletter =
        document.getElementById("a9-newsletter-mensaje");


    if (
        formularioNewsletter &&
        correo &&
        mensajeNewsletter
    ) {

        formularioNewsletter.addEventListener(
            "submit",
            (evento) => {

                evento.preventDefault();

                const direccion = correo.value.trim();


                // Validar formato del correo.
                const expresionCorreo =
                    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


                if (!expresionCorreo.test(direccion)) {

                    mensajeNewsletter.textContent =
                        "⚠️ Por favor, introduce un correo electrónico válido.";

                    correo.focus();

                    return;
                }


                // Confirmación visual.
                mensajeNewsletter.textContent =
                    "🎉 ¡Gracias por suscribirte! Tu código de descuento es BIENVENIDO10.";

                // Limpiar el formulario.
                formularioNewsletter.reset();

            }
        );

    }


    /* =====================================================
       3. AÑO AUTOMÁTICO DEL FOOTER
    ===================================================== */

    const anio = document.getElementById("a9-anio");

    if (anio) {

        anio.textContent = new Date().getFullYear();

    }


    /* =====================================================
       4. VALIDACIÓN VISUAL DE CAMPOS
    ===================================================== */

    const campos = document.querySelectorAll(
        ".a9-form input, .a9-form select, .a9-form textarea"
    );

    campos.forEach(campo => {

        campo.addEventListener("input", () => {

            if (mensajeError) {
                mensajeError.textContent = "";
            }

        });

        campo.addEventListener("change", () => {

            if (mensajeError) {
                mensajeError.textContent = "";
            }

        });

    });


    /* =====================================================
       5. AÑO Y FUNCIONES COMPLEMENTARIAS
    ===================================================== */

    console.log(
        "Alumno 9: Contacto, newsletter y footer cargados correctamente."
    );

})();
