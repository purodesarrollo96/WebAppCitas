using System.ComponentModel.DataAnnotations;

namespace WebAppCitas.ViewModels
{
    public class UsuarioVM
    {
        [Required(ErrorMessage = "El nombre es obligatorio.")]
        public required string Nombre { get; set; }



        [Required(ErrorMessage = "Los apellidos son obligatorios.")]
        public required string Apellidos { get; set; }



        [Required(ErrorMessage = "El correo es obligatorio.")]
        [EmailAddress(ErrorMessage = "Ingrese un correo válido.")]
        public required string Correo { get; set; }



        [Required(ErrorMessage = "Numero de telefono obligarotio.")]
        [MinLength(10, ErrorMessage = "El telefono debe tener 10 digitos.")]
        public required string Telefono { get; set; }


        

        [Required(ErrorMessage = "La contraseña es obligatoria.")]
        [MinLength(4, ErrorMessage = "La contraseña debe tener al menos 6 caracteres.")]
        public required string Llave { get; set; }



        [Required(ErrorMessage = "Debe confirmar la contraseña.")]
        //[Compare("Llave", ErrorMessage = "Las contraseñas no coinciden.")]
        public required string Valida_Llave { get; set; }

    }
}
