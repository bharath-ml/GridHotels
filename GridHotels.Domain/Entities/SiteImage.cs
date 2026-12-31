namespace GridHotels.Domain.Entities;

public class SiteImage
{
    public int Id { get; set; }
    public string PageName { get; set; } = string.Empty; // AboutUs, CorporateTravels, PropertyOwners, ContactUs
    public string SlotName { get; set; } = string.Empty; // Hero, WhyGrid, ShowcaseBanner, Collage1, Collage2, Collage3, TeamIntro
    public string ImageUrl { get; set; } = string.Empty;
    public string AltText { get; set; } = string.Empty;
    public bool IsActive { get; set; } = true;
}