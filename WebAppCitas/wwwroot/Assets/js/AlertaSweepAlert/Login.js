
/* ACCESO DENEGADO AL INICIAR SESION  */
function AccesoDenegado() {
    Swal.fire({
        icon: "error",
        title: "Acceso denegado",
        text: "Favor de verificar su usuario"
    });
}

function CerrarSesion() {

    const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
            confirmButton: "btn btn-success",
            cancelButton: "btn btn-danger"
        },
        buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
        title: "Esta seguro de cerrar sesion?",
        text: "Volveras a la pagina de inicio de sesion!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Aceptar",
        cancelButtonText: "Cancelar",
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {

            window.location.href = '/Login.aspx';
            
        } 
    });
}

/* CAMPOS VACIOS */
function validaCampo() {
    Swal.fire({
        icon: "error",
        title: "Usuario vacio",
        text: "Favor de ingresar un usuario"
    });
}