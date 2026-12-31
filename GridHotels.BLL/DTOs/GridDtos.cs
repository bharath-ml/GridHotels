using System.ComponentModel.DataAnnotations;

namespace GridHotels.BLL.DTOs;

public class PropertyDto
{
    public int Id { get; set; }
    public string CityName { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string GoogleMapsUrl { get; set; } = string.Empty;
}

public class GalleryImageDto
{
    public int Id { get; set; }
    public string Section { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string ImageUrl { get; set; } = string.Empty;
}

public class TestimonialDto
{
    public int Id { get; set; }
    public string LandlordName { get; set; } = string.Empty;
    public string Quote { get; set; } = string.Empty;
}

public class FaqItemDto
{
    public int Id { get; set; }
    public string Question { get; set; } = string.Empty;
    public string Answer { get; set; } = string.Empty;
}

public class BookingRequestDto
{
    [Required, MaxLength(120)]
    public string FullName { get; set; } = string.Empty;

    [Required, Phone, MaxLength(20)]
    public string MobileNumber { get; set; } = string.Empty;

    [Required, EmailAddress, MaxLength(150)]
    public string Email { get; set; } = string.Empty;

    [Range(1, int.MaxValue, ErrorMessage = "Please select a property.")]
    public int PropertyId { get; set; }

    [Range(1, 50, ErrorMessage = "Guests must be between 1 and 50.")]
    public int GuestCount { get; set; } = 1;
}

public class PropertySubmissionDto
{
    [Required, MaxLength(120)]
    public string OwnerName { get; set; } = string.Empty;

    [Required, Phone, MaxLength(20)]
    public string MobileNumber { get; set; } = string.Empty;

    [Required, EmailAddress, MaxLength(150)]
    public string Email { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    public string City { get; set; } = string.Empty;

    [Required, MaxLength(50)]
    public string PropertyType { get; set; } = "2BHK";

    [Required, MaxLength(50)]
    public string FurnishedStatus { get; set; } = "Unfurnished";
}

public class ContactInquiryDto
{
    [Required, MaxLength(120)]
    public string FullName { get; set; } = string.Empty;

    [Required, EmailAddress, MaxLength(150)]
    public string Email { get; set; } = string.Empty;

    [Required, Phone, MaxLength(20)]
    public string MobileNumber { get; set; } = string.Empty;

    public bool OptOutMarketing { get; set; }
}