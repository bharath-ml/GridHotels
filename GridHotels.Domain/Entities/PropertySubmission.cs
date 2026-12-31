namespace GridHotels.Domain.Entities;

public class PropertySubmission
{
    public int Id { get; set; }
    public string OwnerName { get; set; } = string.Empty;
    public string MobileNumber { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string PropertyType { get; set; } = string.Empty; // 1BHK, 2BHK, 3BHK, Entire Building
    public string FurnishedStatus { get; set; } = "Unfurnished";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}