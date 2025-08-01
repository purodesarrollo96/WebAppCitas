using Microsoft.EntityFrameworkCore;
using WebAppCitas;
using WebAppCitas.Models.Entidad_Usuario;
using WebAppCitas.ViewModels;


namespace WebAppCitas.Data
{
    public class AppDBContext:DbContext
    {
        public AppDBContext(DbContextOptions<AppDBContext> options) : base(options)
        {
            
        }
        /* ABRIR LA TERMINAL DE CONSOLA DE ADMINSTRADOR DE PAQUETES NUGETS */
        /* comando para migrar crar la carpeta Migrations */
        /* Add-Migration "Primera Migracion" */
        /* crae la base de datos en sql server */
        /* Update-Database  */

        /* esto es la tabla que estamos agregando, si tenemos mas tablas solo agregamos otra DbSet*/
        public DbSet<Usuario> Usuarios { get; set; }
        public DbSet<UsuarioLoginResult> UsuarioLoginResult { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Usuario>(tb =>
            {
                tb.HasKey(col => col.IdUsuario);
                tb.Property(col => col.IdUsuario)
                .UseIdentityColumn()
                .ValueGeneratedOnAdd();

                tb.Property(col => col.Nombre).HasMaxLength(50);
                tb.Property(col => col.Apellidos).HasMaxLength(50);
                tb.Property(col => col.Correo).HasMaxLength(50);
                tb.Property(col => col.Llave).HasMaxLength(50);
                tb.Property(col => col.Telefono).HasMaxLength(10);
            });
            /* esto nombra la base de datos */
            modelBuilder.Entity<Usuario>().ToTable("USUARIOS");


            // Configuración de la clase resultado del SP (sin clave primaria)
            modelBuilder.Entity<UsuarioLoginResult>().HasNoKey();
        }

 

    }
}
