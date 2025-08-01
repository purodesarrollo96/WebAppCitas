namespace WebAppCitas.ViewModels
{
    public class Entidades
    {
        public class MenuItem
        {
            public int Id { get; set; }
            public string Descripcion { get; set; }
            public int Padre { get; set; }
            public string Url { get; set; }
            public string Icono { get; set; }
            public List<MenuItem> Hijos { get; set; } = new List<MenuItem>();
        }
    }
}
