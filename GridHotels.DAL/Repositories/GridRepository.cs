using GridHotels.DAL.Data;
using GridHotels.Domain.Entities;
using GridHotels.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace GridHotels.DAL.Repositories;

public class GridRepository : IGridRepository
{
    private readonly AppDbContext _context;

    public GridRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<SiteImage>> GetActiveSiteImagesAsync()
    {
        return await _context.SiteImages
            .AsNoTracking()
            .Where(i => i.IsActive)
            .ToListAsync();
    }

    public async Task<List<GalleryImage>> GetGalleryImagesAsync(string? section = null)
    {
        var query = _context.GalleryImages
            .AsNoTracking()
            .Where(g => g.IsActive);

        if (!string.IsNullOrWhiteSpace(section))
        {
            query = query.Where(g => g.Section == section);
        }

        return await query.OrderBy(g => g.DisplayOrder).ToListAsync();
    }

    public async Task<List<Property>> GetActivePropertiesAsync()
    {
        return await _context.Properties
            .AsNoTracking()
            .Where(p => p.IsActive)
            .OrderBy(p => p.CityName)
            .ToListAsync();
    }

    public async Task<List<Testimonial>> GetTestimonialsAsync()
    {
        return await _context.Testimonials
            .AsNoTracking()
            .OrderBy(t => t.DisplayOrder)
            .ToListAsync();
    }

    public async Task<List<FaqItem>> GetFaqItemsAsync()
    {
        return await _context.FaqItems
            .AsNoTracking()
            .OrderBy(f => f.DisplayOrder)
            .ToListAsync();
    }

    public async Task<BookingRequest> AddBookingRequestAsync(BookingRequest request)
    {
        _context.BookingRequests.Add(request);
        await _context.SaveChangesAsync();
        return request;
    }

    public async Task<PropertySubmission> AddPropertySubmissionAsync(PropertySubmission submission)
    {
        _context.PropertySubmissions.Add(submission);
        await _context.SaveChangesAsync();
        return submission;
    }

    public async Task<ContactInquiry> AddContactInquiryAsync(ContactInquiry inquiry)
    {
        _context.ContactInquiries.Add(inquiry);
        await _context.SaveChangesAsync();
        return inquiry;
    }
}