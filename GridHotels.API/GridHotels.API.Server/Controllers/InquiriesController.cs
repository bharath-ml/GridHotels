using GridHotels.BLL.DTOs;
using GridHotels.BLL.Services;
using Microsoft.AspNetCore.Mvc;

namespace GridHotels.API.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class InquiriesController : ControllerBase
{
    private readonly IGridHotelService _service;

    public InquiriesController(IGridHotelService service)
    {
        _service = service;
    }

    [HttpPost("booking")]
    public async Task<IActionResult> CreateBooking([FromBody] BookingRequestDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);
        var id = await _service.CreateBookingAsync(dto);
        return Ok(new { id, message = "Booking request submitted! Our corporate hospitality team will reach out shortly." });
    }

    [HttpPost("property")]
    public async Task<IActionResult> SubmitProperty([FromBody] PropertySubmissionDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);
        var id = await _service.SubmitPropertyAsync(dto);
        return Ok(new { id, message = "Property submitted! We will send you an offer within 24 hours." });
    }

    [HttpPost("contact")]
    public async Task<IActionResult> SubmitContact([FromBody] ContactInquiryDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);
        var id = await _service.SubmitContactAsync(dto);
        return Ok(new { id, message = "Thank you! Your details have been submitted for review." });
    }
}