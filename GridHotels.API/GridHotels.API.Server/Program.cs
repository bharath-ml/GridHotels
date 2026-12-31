using GridHotels.BLL.Services;
using GridHotels.DAL.Data;
using GridHotels.DAL.Repositories;
using GridHotels.Domain.Interfaces;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// 1. Database (SQLite)
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

// 2. Dependency Injection (DAL -> BLL)
builder.Services.AddScoped<IGridRepository, GridRepository>();
builder.Services.AddScoped<IGridHotelService, GridHotelService>();

// 3. Controllers (Swagger removed/disabled)
builder.Services.AddControllers();

// 4. CORS (allows Vite dev server smooth access)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowClient", policy =>
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());
});

var app = builder.Build();

app.UseForwardedHeaders(new ForwardedHeadersOptions
{
    ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto
});

// Ensure SQLite directory exists and seed database once on startup
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    var connString = builder.Configuration.GetConnectionString("DefaultConnection") ?? "";
    var match = System.Text.RegularExpressions.Regex.Match(connString, @"Data Source=(.+?)(;|$)");
    if (match.Success)
    {
        var dbDir = Path.GetDirectoryName(match.Groups[1].Value);
        if (!string.IsNullOrWhiteSpace(dbDir))
        {
            Directory.CreateDirectory(dbDir);
        }
    }

    await DbInitializer.SeedAsync(db);
}

app.UseDefaultFiles();
app.UseStaticFiles();

if (!app.Environment.IsProduction())
{
    app.UseHttpsRedirection();
}

app.UseCors("AllowClient");
app.UseAuthorization();

app.MapControllers();
app.MapFallbackToFile("/index.html");

app.Run();