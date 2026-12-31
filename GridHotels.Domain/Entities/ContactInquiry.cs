namespace GridHotels.Domain.Entities;

public class ContactInquiry
{
    public int Id { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string MobileNumber { get; set; } = string.Empty;
    public bool OptOutMarketing { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}