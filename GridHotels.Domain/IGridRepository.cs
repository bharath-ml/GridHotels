using GridHotels.Domain.Entities;

namespace GridHotels.Domain.Interfaces;

public interface IGridRepository
{
    Task<List<SiteImage>> GetActiveSiteImagesAsync();
    Task<List<GalleryImage>> GetGalleryImagesAsync(string? section = null);
    Task<List<Property>> GetActivePropertiesAsync();
    Task<List<Testimonial>> GetTestimonialsAsync();
    Task<List<FaqItem>> GetFaqItemsAsync();

    Task<BookingRequest> AddBookingRequestAsync(BookingRequest request);
    Task<PropertySubmission> AddPropertySubmissionAsync(PropertySubmission submission);
    Task<ContactInquiry> AddContactInquiryAsync(ContactInquiry inquiry);
}