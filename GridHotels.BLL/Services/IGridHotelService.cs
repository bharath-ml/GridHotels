using GridHotels.BLL.DTOs;

namespace GridHotels.BLL.Services;

public interface IGridHotelService
{
    Task<Dictionary<string, Dictionary<string, string>>> GetRotatedSiteImagesAsync(Dictionary<string, string>? previousSlotUrls = null);
    Task<List<GalleryImageDto>> GetGalleryImagesAsync(string? section = null);
    Task<List<PropertyDto>> GetPropertiesAsync();
    Task<List<TestimonialDto>> GetTestimonialsAsync();
    Task<List<FaqItemDto>> GetFaqsAsync();

    Task<int> CreateBookingAsync(BookingRequestDto dto);
    Task<int> SubmitPropertyAsync(PropertySubmissionDto dto);
    Task<int> SubmitContactAsync(ContactInquiryDto dto);
}