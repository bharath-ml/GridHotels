namespace GridHotels.Domain.Entities;

public class Property
{
    public int Id { get; set; }
    public string CityName { get; set; } = string.Empty; // Sricity, Chennai, Krishnapatnam, Tirupathi
    public string Address { get; set; } = string.Empty;
    public string GoogleMapsUrl { get; set; } = string.Empty;
    public bool IsActive { get; set; } = true;
}