namespace GridHotels.Domain.Entities;

public class BookingRequest
{
    public int Id { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string MobileNumber { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public int PropertyId { get; set; }
    public Property? Property { get; set; }
    public int GuestCount { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
