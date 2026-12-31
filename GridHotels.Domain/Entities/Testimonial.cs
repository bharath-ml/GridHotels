namespace GridHotels.Domain.Entities;

public class Testimonial
{
    public int Id { get; set; }
    public string LandlordName { get; set; } = string.Empty;
    public string Quote { get; set; } = string.Empty;
    public int DisplayOrder { get; set; }
}