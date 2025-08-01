

/* VALIDA CORREO VALIDO */
document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("registroForm");
    if (form) {
        form.addEventListener("submit", function (event) {
            var correo = document.getElementById("correo").value;
            var regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!regexCorreo.test(correo)) {
                alert("Ingrese un correo válido.");
                event.preventDefault(); // Evita que el formulario se envíe
            }
        });
    }
});