using GridHotels.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using System.Reflection.Emit;

namespace GridHotels.DAL.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Property> Properties => Set<Property>();
    public DbSet<SiteImage> SiteImages => Set<SiteImage>();
    public DbSet<GalleryImage> GalleryImages => Set<GalleryImage>();
    public DbSet<BookingRequest> BookingRequests => Set<BookingRequest>();
    public DbSet<PropertySubmission> PropertySubmissions => Set<PropertySubmission>();
    public DbSet<ContactInquiry> ContactInquiries => Set<ContactInquiry>();
    public DbSet<Testimonial> Testimonials => Set<Testimonial>();
    public DbSet<FaqItem> FaqItems => Set<FaqItem>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Seed Properties
        modelBuilder.Entity<Property>().HasData(
            new Property { Id = 1, CityName = "Sricity", Address = "Sricity Industrial Cluster, AP", GoogleMapsUrl = "https://maps.google.com/?q=Sri+City+Andhra+Pradesh" },
            new Property { Id = 2, CityName = "Chennai", Address = "Chennai Metro Hub, TN", GoogleMapsUrl = "https://maps.google.com/?q=Chennai+Tamil+Nadu" },
            new Property { Id = 3, CityName = "Krishnapatnam", Address = "Nellore / Krishnapatnam Corridor, AP", GoogleMapsUrl = "https://maps.google.com/?q=Nellore+Andhra+Pradesh" },
            new Property { Id = 4, CityName = "Tirupathi", Address = "Tirupathi Urban Center, AP", GoogleMapsUrl = "https://maps.google.com/?q=Tirupati+Andhra+Pradesh" }
        );

        // Seed Landlord Testimonials (Grid Hotels)
        modelBuilder.Entity<Testimonial>().HasData(
            new Testimonial { Id = 1, LandlordName = "Saurabh Petkar", Quote = "The services provided by Grid Hotels are exceptional. Zero hassle with tenants and guaranteed rent right on schedule every month.", DisplayOrder = 1 },
            new Testimonial { Id = 2, LandlordName = "Vignesh Kumar", Quote = "Grid Hotels transformed my unfurnished flat into an executive suite. Their maintenance team looks after the home like their own.", DisplayOrder = 2 },
            new Testimonial { Id = 3, LandlordName = "Ananya Reddy", Quote = "Partnering with Grid Hotels gave me complete peace of mind. Corporate guests keep the apartment spotless and payments never miss a date.", DisplayOrder = 3 },
            new Testimonial { Id = 4, LandlordName = "Karthik Subramanian", Quote = "From styling to photography and tenant screening, Grid Hotels handled everything seamlessly within days.", DisplayOrder = 4 }
        );

        // Seed Property Owners FAQs (Your exact 5 Q&As updated to Grid Hotels)
        modelBuilder.Entity<FaqItem>().HasData(
            new FaqItem
            {
                Id = 1,
                DisplayOrder = 1,
                Question = "Why should I trust my property to Grid Hotels? What makes Grid Hotels different?",
                Answer = "Quite simply, Grid Hotels will be your perfect tenant. We ensure maximum yield, steady cash-flow of your rental payments, and at the same time we raise the value of your real estate investment.\n\nOur offering is differentiated in the following ways:\n• We do not just manage your property. We actually rent the apartment from you for the long-run\n• We will be paying you the rent every month for the duration of our agreement\n• We work with large multinational companies and host their business professionals for at least one month with an average period of five months\n• We help coordinate maintenance and handle client communication\n• Our contracts are flexible, giving you the option to take your property back for other uses, within a short-term notice\n\nAll of the above reasons have helped us to gain the trust of more than 2,000 property owners across the many cities we operate."
            },
            new FaqItem
            {
                Id = 2,
                DisplayOrder = 2,
                Question = "How long will Grid Hotels rent my property for?",
                Answer = "Our aim is to hold each property for at least three years; our minimum contract duration is 1 year. We want to have a steady list of properties for the long-run, so we build happy, long-term partnerships with our property owners."
            },
            new FaqItem
            {
                Id = 3,
                DisplayOrder = 3,
                Question = "Who will stay in my apartment?",
                Answer = "Grid Hotels offers corporate accommodation services to more than 80 large multinational companies across major industrial and global hubs. Thus, the typical Grid Hotels guest is a senior business executive who needs accommodation on a medium and long-term stay basis (one month or longer). The average stay period of our guests is five months. Outside of corporate guests, we also host embassy staff, freelancers, and individual business travelers."
            },
            new FaqItem
            {
                Id = 4,
                DisplayOrder = 4,
                Question = "What happens when there is no tenant?",
                Answer = "Keeping the apartments under rent is our responsibility. As far as you are concerned, your property is occupied 100% of the time. So, even if there is no tenant during a specific period, you have nothing to worry about, as Grid Hotels guarantees to pay the rent."
            },
            new FaqItem
            {
                Id = 5,
                DisplayOrder = 5,
                Question = "Should my apartment be furnished or unfurnished in order for Grid Hotels to lease it?",
                Answer = "In most cases we prefer to take unfurnished properties and furnish them. With that said, we do examine each property on a case-by-case basis. If your property is furnished, we will need to review the furniture and discuss the available options."
            }
        );
    }
}