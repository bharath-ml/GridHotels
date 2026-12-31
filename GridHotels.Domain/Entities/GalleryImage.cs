namespace GridHotels.Domain.Entities;

public class GalleryImage
{
    public int Id { get; set; }
    public string Section { get; set; } = "CorporateGallery"; // CorporateGallery or OwnerFurnishing
    public string Category { get; set; } = "2BHK"; // 2BHK, 3BHK, Furnishing
    public string Title { get; set; } = string.Empty;
    public string ImageUrl { get; set; } = string.Empty;
    public int DisplayOrder { get; set; }
    public bool IsActive { get; set; } = true;
}