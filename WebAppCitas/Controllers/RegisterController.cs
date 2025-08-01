using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using System.Threading.Tasks;
using WebAppCitas.Data;
using WebAppCitas.Models.Entidad_Usuario;
using WebAppCitas.ViewModels;

namespace WebAppCitas.Controllers
{
    public class RegisterController : Controller
    {
        private readonly AppDBContext _appDBContext;
        public RegisterController(AppDBContext appDBContext)
        {
            _appDBContext = appDBContext;
        }

        [HttpGet]
        public IActionResult Registro()
        {
            return View();
        }

        #region EMPIEZA METODO DE RESGITRO DE USUARIO CON ENTITY FRAMEWORK
        /*
        [HttpPost]
        public async Task<IActionResult> Registro(UsuarioVM modelo)
        {
            // Verificar si el modelo es válido (valida email, contraseñas y campos obligatorios)
            if (!ModelState.IsValid)
            {
                return View(); // Devuelve la vista con los mensajes de error
            }

            // Verificar si el correo ya existe en la base de datos
            bool existeCorreo = await _appDBContext.Usuarios.AnyAsync(u => u.Correo == modelo.Correo);
            if (existeCorreo)
            {
                ViewData["Mensaje"] = "El correo ya está registrado.";
                return View(modelo);
            }

            // Verificar si ya existe el numero de telefono en la base
            bool existephone = await _appDBContext.Usuarios.AnyAsync(u => u.Telefono == modelo.Telefono);
            if (existephone)
            {
                ViewData["Mensaje"] = "Este numero de telefono ya se encutra registrado.";
                return View(modelo);
            }

            if (modelo.Llave != modelo.Valida_Llave)
            {
                ViewData["Mensaje"] = "Las contraseñas no coninciden";
            }

            Usuario usuario = new Usuario()
            {
                Nombre = modelo.Nombre,
                Apellidos = modelo.Apellidos,
                Correo = modelo.Correo,
                Llave = modelo.Llave,
                Telefono = modelo.Telefono
            };

            await _appDBContext.Usuarios.AddAsync(usuario);
            await _appDBContext.SaveChangesAsync();

            if (usuario.IdUsuario != 0) return RedirectToAction("Login", "Register");

            ViewData["Mensaje"] = "Error al crear el registro";

            return View();
        }
        */
        #endregion TERMINA METODO DE RESGITRO DE USUARIO CON ENTITY FRAMEWORK

        #region EMPIEZA METODO DE REGISTRO DE USUARIO CON UN PROCEDIMIETO ALMACENADO
        [HttpPost]
        public async Task<IActionResult> Registro(UsuarioVM modelo)
        {
            if (!ModelState.IsValid)
                return View(modelo);

            

            // Parámetro de salida
            var resultadoParam = new SqlParameter
            {
                ParameterName = "@Resultado",
                SqlDbType = System.Data.SqlDbType.Int,
                Direction = System.Data.ParameterDirection.Output
            };

            if (modelo.Llave != modelo.Valida_Llave)
            {
                ViewData["Mensaje"] = "Las contraseñas no coinciden.";
                return View(modelo);
            }

            // Ejecutar el procedimiento almacenado
            await _appDBContext.Database.ExecuteSqlRawAsync(
                "EXEC sp_RegistrarUsuario @Nombre = {0}, @Apellidos = {1}, @Correo = {2}, @Llave = {3}, @Telefono = {4}, @Resultado = @Resultado OUTPUT",
                modelo.Nombre, modelo.Apellidos, modelo.Correo, modelo.Llave, modelo.Telefono, resultadoParam
            );

            int resultado = (int)resultadoParam.Value;

            switch (resultado)
            {
                case 0:
                    return RedirectToAction("Login", "Register");
                case 1:
                    ViewData["Mensaje"] = "El correo ya está registrado.";
                    return View(modelo);
                case 2:
                    ViewData["Mensaje"] = "Este número de teléfono ya se encuentra registrado.";
                    return View(modelo);
                case 3:
                default:
                    ViewData["Mensaje"] = "Error al crear el registro.";
                    return View(modelo);
            }
        }
        #endregion TERMINA METODO DE REGISTRO DE USUARIO CON UN PROCEDIMIETO ALMACENADO

        [HttpGet]
        public IActionResult Login()
        {
            /* esto valida si el usuario tiene una sesion activa, si es asi lo retorna al home de bienvenida */
            if (User.Identity!.IsAuthenticated) return RedirectToAction("Index", "Home");
            return View();
        }

        #region EMPIEZA METODO DE INCIO DE SESION CON ENRITY FRAMEWORK 
        /*
        public async Task<IActionResult> Login(LoginVM modelo)
        {
            Usuario? usuario_encontrado = await _appDBContext.Usuarios
                .Where(u =>
                u.Nombre == modelo.Nombre &&
                u.Llave == modelo.Llave
                ).FirstOrDefaultAsync();

            if (usuario_encontrado == null)
            {
                ViewData["Mensaje"] = "Usuario o Llave incorrecta, favor de validar";
                return View();
            }

            // con esto guardamos los datos del usuario que inicio sesion 
            List<Claim> claims = new List<Claim>()
            {
                new Claim(ClaimTypes.Name, usuario_encontrado.Nombre)
            };

            ClaimsIdentity claimsidentity = new ClaimsIdentity(claims,CookieAuthenticationDefaults.AuthenticationScheme);
            AuthenticationProperties properties = new AuthenticationProperties()
            {
                AllowRefresh = true,
            };
            await HttpContext.SignInAsync(
                CookieAuthenticationDefaults.AuthenticationScheme,
                new ClaimsPrincipal(claimsidentity),
                properties
                );

            return RedirectToAction("Index", "Home");
        }
        */
        #endregion TERMINA METODO DE INCIO DE SESION CON ENRITY FRAMEWORK 

        #region EMPIEZA CODIGO DE INICIO DE SESION CON UN PROCEDIEMTO ALAMECENADO
        [HttpPost]
        public async Task<IActionResult> Login(LoginVM modelo)
        {
            // Ejecutar el SP y obtener el usuario
            var usuario = _appDBContext.UsuarioLoginResult
                .FromSqlRaw("EXEC sp_LoginUsuario @Nombre = {0}, @Llave = {1}", modelo.Nombre, modelo.Llave)
                .AsNoTracking()
                .AsEnumerable()  // 👈 Aquí es la clave
                .FirstOrDefault();

            if (usuario == null)
            {
                ViewData["Mensaje"] = "Usuario o Llave incorrecta, favor de validar";
                return View();
            }

            // Autenticación con claims
            List<Claim> claims = new List<Claim>()
            {
                new Claim(ClaimTypes.Name, usuario.Nombre),
                new Claim("Correo", usuario.Correo),
                new Claim("IdUsuario", usuario.IdUsuario.ToString())
            };

            ClaimsIdentity claimsIdentity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
            AuthenticationProperties properties = new AuthenticationProperties()
            {
                AllowRefresh = true
            };

            await HttpContext.SignInAsync(
                CookieAuthenticationDefaults.AuthenticationScheme,
                new ClaimsPrincipal(claimsIdentity),
                properties
            );

            return RedirectToAction("Index", "Home");
        }
        #endregion TERMINA CODIGO DE INICIO DE SESION CON UN PROCEDIEMTO ALAMECENADO
    }
}
