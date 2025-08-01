using WebAppCitas.Data;
using Microsoft.EntityFrameworkCore;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using System.Linq;
using System.Net;

using Microsoft.AspNetCore.Authentication.Cookies;


var builder = WebApplication.CreateBuilder(args);

/* CODIGO PARA AGREGAR MI IP LOCAL, TAMBIEN DE MODIFICA EL ARCHIVO Properties/launchSettings.json */
/* OBTENEMOS LA IP DEL EQUUPO LOCAL */
var ipAddress= GetLocalIPv4();

builder.WebHost.ConfigureKestrel(options =>
{
    if (ipAddress != null)
    {
        options.Listen(IPAddress.Parse(ipAddress), 5000); // HTTP
        options.Listen(IPAddress.Parse(ipAddress), 5001, listenOptions =>
        {
            listenOptions.UseHttps();
        });
    }
    else
    {
        Console.WriteLine("No se pudo obtener una IP local válida.");
    }
});

string? GetLocalIPv4()
{
    return Dns.GetHostEntry(Dns.GetHostName())
              .AddressList
              .FirstOrDefault(ip =>
                  ip.AddressFamily == AddressFamily.InterNetwork &&
                  !IPAddress.IsLoopback(ip) &&
                  !ip.ToString().StartsWith("169.254"))
              ?.ToString();
}

// Add services to the container.
builder.Services.AddControllersWithViews();


// Agregar DbContext al contenedor de dependencias
builder.Services.AddDbContext<AppDBContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("CadenaSQL")));

/* esto define cuantos minutos dura la sesion */
builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.LoginPath = "/Register/Login";
        options.ExpireTimeSpan = TimeSpan.FromMinutes(5);
    });

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
}
app.UseStaticFiles();

app.UseRouting();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllerRoute(
    name: "default",
    //pattern: "{controller=Home}/{action=Index}/{id?}");

    /* esto define la pagina principal con la que se va iniciar el proyecto al ejecutarlo */
    pattern: "{controller=Register}/{action=Login}/{id?}");

app.Run();
