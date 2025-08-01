namespace WebAppCitas.Models.Entidad_Usuario
{
    public class Usuario
    {
        public int IdUsuario { get; set; }
        public required string Nombre { get; set; }
        public required string Apellidos { get; set; }
        public required string Correo { get; set; }
        public required string Llave { get; set; }
        public required string Telefono { get; set; }
    }
}
