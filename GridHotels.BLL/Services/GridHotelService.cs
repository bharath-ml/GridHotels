using GridHotels.BLL.DTOs;
using GridHotels.Domain.Entities;
using GridHotels.Domain.Interfaces;

namespace GridHotels.BLL.Services;

public class GridHotelService : IGridHotelService
{
    private readonly IGridRepository _repo;

    public GridHotelService(IGridRepository repo)
    {
        _repo = repo;
    }

    /// <summary>
    /// Picks a fresh random image for every Page/Slot on each login or page load,
    /// avoiding repeating the immediately previous image when multiple options exist.
    /// </summary>
    public async Task<Dictionary<string, Dictionary<string, string>>> GetRotatedSiteImagesAsync(
        Dictionary<string, string>? previousSlotUrls = null)
    {
        var allImages = await _repo.GetActiveSiteImagesAsync();
        var result = new Dictionary<string, Dictionary<string, string>>();

        var pageGroups = allImages.GroupBy(i => i.PageName);
        foreach (var pageGroup in pageGroups)
        {
            var slotDict = new Dictionary<string, string>();

            foreach (var slotGroup in pageGroup.GroupBy(i => i.SlotName))
            {
                var pool = slotGroup.ToList();
                var key = $"{pageGroup.Key}_{slotGroup.Key}";

                if (pool.Count > 1 &&
                    previousSlotUrls != null &&
                    previousSlotUrls.TryGetValue(key, out var prevUrl))
                {
                    var filtered = pool.Where(i => i.ImageUrl != prevUrl).ToList();
                    if (filtered.Count > 0) pool = filtered;
                }

                var chosen = pool[Random.Shared.Next(pool.Count)];
                slotDict[slotGroup.Key] = chosen.ImageUrl;
            }

            result[pageGroup.Key] = slotDict;
        }

        return result;
    }

    public async Task<List<GalleryImageDto>> GetGalleryImagesAsync(string? section = null)
    {
        var items = await _repo.GetGalleryImagesAsync(section);
        return items.Select(g => new GalleryImageDto
        {
            Id = g.Id,
            Section = g.Section,
            Category = g.Category,
            Title = g.Title,
            ImageUrl = g.ImageUrl
        }).ToList();
    }

    public async Task<List<PropertyDto>> GetPropertiesAsync()
    {
        var props = await _repo.GetActivePropertiesAsync();
        return props.Select(p => new PropertyDto
        {
            Id = p.Id,
            CityName = p.CityName,
            Address = p.Address,
            GoogleMapsUrl = p.GoogleMapsUrl
        }).ToList();
    }

    public async Task<List<TestimonialDto>> GetTestimonialsAsync()
    {
        var list = await _repo.GetTestimonialsAsync();
        return list.Select(t => new TestimonialDto
        {
            Id = t.Id,
            LandlordName = t.LandlordName,
            Quote = t.Quote
        }).ToList();
    }

    public async Task<List<FaqItemDto>> GetFaqsAsync()
    {
        var faqs = await _repo.GetFaqItemsAsync();
        return faqs.Select(f => new FaqItemDto
        {
            Id = f.Id,
            Question = f.Question,
            Answer = f.Answer
        }).ToList();
    }

    public async Task<int> CreateBookingAsync(BookingRequestDto dto)
    {
        var entity = new BookingRequest
        {
            FullName = dto.FullName.Trim(),
            MobileNumber = dto.MobileNumber.Trim(),
            Email = dto.Email.Trim(),
            PropertyId = dto.PropertyId,
            GuestCount = dto.GuestCount,
            CreatedAt = DateTime.UtcNow
        };
        var saved = await _repo.AddBookingRequestAsync(entity);
        return saved.Id;
    }

    public async Task<int> SubmitPropertyAsync(PropertySubmissionDto dto)
    {
        var entity = new PropertySubmission
        {
            OwnerName = dto.OwnerName.Trim(),
            MobileNumber = dto.MobileNumber.Trim(),
            Email = dto.Email.Trim(),
            City = dto.City.Trim(),
            PropertyType = dto.PropertyType,
            FurnishedStatus = dto.FurnishedStatus,
            CreatedAt = DateTime.UtcNow
        };
        var saved = await _repo.AddPropertySubmissionAsync(entity);
        return saved.Id;
    }

    public async Task<int> SubmitContactAsync(ContactInquiryDto dto)
    {
        var entity = new ContactInquiry
        {
            FullName = dto.FullName.Trim(),
            Email = dto.Email.Trim(),
            MobileNumber = dto.MobileNumber.Trim(),
            OptOutMarketing = dto.OptOutMarketing,
            CreatedAt = DateTime.UtcNow
        };
        var saved = await _repo.AddContactInquiryAsync(entity);
        return saved.Id;
    }
}