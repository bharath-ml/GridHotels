using GridHotels.BLL.Services;
using Microsoft.AspNetCore.Mvc;

namespace GridHotels.API.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SiteContentController : ControllerBase
{
    private readonly IGridHotelService _service;

    public SiteContentController(IGridHotelService service)
    {
        _service = service;
    }

    [HttpGet("images")]
    public async Task<IActionResult> GetImages()
    {
        var images = await _service.GetRotatedSiteImagesAsync();
        return Ok(images);
    }

    [HttpPost("images/rotate")]
    public async Task<IActionResult> RotateImages([FromBody] Dictionary<string, string>? previousSlotUrls)
    {
        var images = await _service.GetRotatedSiteImagesAsync(previousSlotUrls);
        return Ok(images);
    }

    [HttpGet("gallery")]
    public async Task<IActionResult> GetGallery([FromQuery] string? section = null)
    {
        return Ok(await _service.GetGalleryImagesAsync(section));
    }

    [HttpGet("properties")]
    public async Task<IActionResult> GetProperties()
    {
        return Ok(await _service.GetPropertiesAsync());
    }

    [HttpGet("testimonials")]
    public async Task<IActionResult> GetTestimonials()
    {
        return Ok(await _service.GetTestimonialsAsync());
    }

    [HttpGet("faqs")]
    public async Task<IActionResult> GetFaqs()
    {
        return Ok(await _service.GetFaqsAsync());
    }
}