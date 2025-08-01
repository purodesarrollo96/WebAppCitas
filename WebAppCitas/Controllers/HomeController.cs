using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using System.Data;
using System.Diagnostics;
using WebAppCitas.Models;
using static WebAppCitas.ViewModels.Entidades;

namespace WebAppCitas.Controllers;
[Authorize]
public class HomeController : Controller
{
    
    private readonly ILogger<HomeController> _logger;
    private readonly IConfiguration _configuration;

    public HomeController(ILogger<HomeController> logger, IConfiguration configuration)
    {
        _logger = logger;
        _configuration = configuration;
    }

    /*
    public IActionResult Index()
    {
        return View();
    }
    */

    public IActionResult Privacy()
    {
        return View();
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }

    public async Task <IActionResult> Salir()
    {
        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
        return RedirectToAction("Login", "Register");
    }

    public async Task<IActionResult> Index()
    {
        int idUsuario = int.Parse(User.Claims.First(c => c.Type == "IdUsuario").Value);

        var menuItems = await ObtenerMenusPorUsuario(idUsuario);

        //var menuItemsdescripciones = menuItems.Select(m => m.Descripcion).ToList();

        return View(menuItems); // 👈 pasa el menú a la vista
    }

    private async Task<List<MenuItem>> ObtenerMenusPorUsuario(int idUsuario)
    {
        var listaMenus = new List<MenuItem>();

        var connectionString = _configuration.GetConnectionString("CadenaSQL");
        Console.WriteLine("Cadena de conexión: " + connectionString); // O usar logger
        _logger.LogInformation("Cadena de conexión: " + connectionString);


        using (var connection = new SqlConnection(_configuration.GetConnectionString("CadenaSQL")))
        {
            using (var command = new SqlCommand("SP_OBTENER_MENU_POR_USUARIO", connection))
            {
                command.CommandType = CommandType.StoredProcedure;
                command.Parameters.AddWithValue("@IdUsuario", idUsuario);

                await connection.OpenAsync();
                var reader = await command.ExecuteReaderAsync();

                while (await reader.ReadAsync())
                {
                    listaMenus.Add(new MenuItem
                    {
                        Id = (int)reader["MENU_ID"],
                        Descripcion = reader["MENU_DESC"].ToString(),
                        Padre = (int)reader["MENU_PADRE"],
                        Url = reader["MENU_URL"].ToString(),
                        Icono = reader["MENU_ICONO"].ToString()
                    });
                }
            }
        }

        return ConstruirMenuJerarquico(listaMenus);
    }

    private List<MenuItem> ConstruirMenuJerarquico(List<MenuItem> flatMenu)
    {
        var menuDict = flatMenu.ToDictionary(m => m.Id);
        List<MenuItem> raiz = new List<MenuItem>();

        foreach (var item in flatMenu)
        {
            if (item.Padre != 0)
            {
                raiz.Add(item);
            }
            else if (menuDict.ContainsKey(item.Padre))
            {
                menuDict[item.Padre].Hijos.Add(item);
            }
        }

        return raiz;
    }



    [HttpPost]
    [Authorize]
    public IActionResult KeepAlive()
    {
        // Renovar sesión actual
        // En realidad, no necesitas hacer nada aquí si tienes SlidingExpiration habilitado
        return Ok();
    }


}
