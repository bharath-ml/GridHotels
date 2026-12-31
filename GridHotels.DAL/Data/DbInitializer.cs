using GridHotels.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace GridHotels.DAL.Data;

public static class DbInitializer
{
    public static async Task SeedAsync(AppDbContext db)
    {
        await db.Database.MigrateAsync();

        if (!await db.SiteImages.AnyAsync())
        {
            var siteImages = new List<SiteImage>
            {
                // === ABOUT US (HOME) ===
                // Hero pool (rotates every login/load)
                new() { PageName = "AboutUs", SlotName = "Hero", AltText = "Grid Hotels luxury living room", ImageUrl = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80" },
                new() { PageName = "AboutUs", SlotName = "Hero", AltText = "Grid Hotels executive lounge", ImageUrl = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80" },
                new() { PageName = "AboutUs", SlotName = "Hero", AltText = "Grid Hotels warm modern suite", ImageUrl = "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80" },

                // Why Grid Hotels dark banner pool
                new() { PageName = "AboutUs", SlotName = "WhyGrid", AltText = "Dark evening executive lounge", ImageUrl = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80" },
                new() { PageName = "AboutUs", SlotName = "WhyGrid", AltText = "Moody luxury apartment interior", ImageUrl = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80" },

                // Showcase wide banner pool (under By The Numbers)
                new() { PageName = "AboutUs", SlotName = "ShowcaseBanner", AltText = "Modern turnkey kitchen and sofa", ImageUrl = "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80" },
                new() { PageName = "AboutUs", SlotName = "ShowcaseBanner", AltText = "Bright open concept living space", ImageUrl = "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80" },

                // Who We Are 3-image collage pools
                new() { PageName = "AboutUs", SlotName = "Collage1", AltText = "Vibrant contemporary living room", ImageUrl = "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80" },
                new() { PageName = "AboutUs", SlotName = "Collage1", AltText = "Designer penthouse lounge", ImageUrl = "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80" },

                new() { PageName = "AboutUs", SlotName = "Collage2", AltText = "Collaborative remote work stay", ImageUrl = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80" },
                new() { PageName = "AboutUs", SlotName = "Collage2", AltText = "Professionals relaxing in suite", ImageUrl = "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=80" },

                new() { PageName = "AboutUs", SlotName = "Collage3", AltText = "Blue accent luxury living area", ImageUrl = "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=900&q=80" },
                new() { PageName = "AboutUs", SlotName = "Collage3", AltText = "Minimalist warm bedroom suite", ImageUrl = "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80" },

                // === CORPORATE TRAVELS ===
                new() { PageName = "CorporateTravels", SlotName = "Hero", AltText = "Teal sofa and bookshelf suite", ImageUrl = "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80" },
                new() { PageName = "CorporateTravels", SlotName = "Hero", AltText = "Corporate executive apartment", ImageUrl = "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1600&q=80" },
                new() { PageName = "CorporateTravels", SlotName = "Hero", AltText = "Turnkey corporate residence", ImageUrl = "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1600&q=80" },

                // === PROPERTY OWNERS ===
                new() { PageName = "PropertyOwners", SlotName = "Hero", AltText = "Blue study room with desk", ImageUrl = "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80" },
                new() { PageName = "PropertyOwners", SlotName = "Hero", AltText = "Styled owner apartment interior", ImageUrl = "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=80" },

                new() { PageName = "PropertyOwners", SlotName = "TeamIntro", AltText = "Property management team meeting", ImageUrl = "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80" },
                new() { PageName = "PropertyOwners", SlotName = "TeamIntro", AltText = "Grid Hotels operations specialists", ImageUrl = "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80" },

                // === CONTACT US ===
                new() { PageName = "ContactUs", SlotName = "Hero", AltText = "Hospitality concierge on phone", ImageUrl = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1600&q=80" },
                new() { PageName = "ContactUs", SlotName = "Hero", AltText = "Grid Hotels client support desk", ImageUrl = "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=1600&q=80" }
            };

            db.SiteImages.AddRange(siteImages);
        }

        if (!await db.GalleryImages.AnyAsync())
        {
            var galleryImages = new List<GalleryImage>
            {
                // Corporate Travels - 2BHK
                new() { Section = "CorporateGallery", Category = "2BHK", Title = "Executive Master Suite", DisplayOrder = 1, ImageUrl = "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80" },
                new() { Section = "CorporateGallery", Category = "2BHK", Title = "2BHK Living & Dining", DisplayOrder = 2, ImageUrl = "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80" },
                new() { Section = "CorporateGallery", Category = "2BHK", Title = "Air-Conditioned Guest Bedroom", DisplayOrder = 3, ImageUrl = "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80" },
                new() { Section = "CorporateGallery", Category = "2BHK", Title = "Warm Wooden Wardrobe Suite", DisplayOrder = 4, ImageUrl = "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80" },
                new() { Section = "CorporateGallery", Category = "2BHK", Title = "Minimalist Study & Stay Room", DisplayOrder = 5, ImageUrl = "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80" },
                new() { Section = "CorporateGallery", Category = "2BHK", Title = "Bright Corner Lounge", DisplayOrder = 6, ImageUrl = "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80" },

                // Corporate Travels - 3BHK
                new() { Section = "CorporateGallery", Category = "3BHK", Title = "Spacious 6-Seater Dining", DisplayOrder = 7, ImageUrl = "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80" },
                new() { Section = "CorporateGallery", Category = "3BHK", Title = "3BHK Executive Lounge", DisplayOrder = 8, ImageUrl = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80" },
                new() { Section = "CorporateGallery", Category = "3BHK", Title = "King Bedroom with Storage", DisplayOrder = 9, ImageUrl = "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80" },
                new() { Section = "CorporateGallery", Category = "3BHK", Title = "Twin Executive Bedroom", DisplayOrder = 10, ImageUrl = "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80" },
                new() { Section = "CorporateGallery", Category = "3BHK", Title = "Modern En-Suite Bath", DisplayOrder = 11, ImageUrl = "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80" },
                new() { Section = "CorporateGallery", Category = "3BHK", Title = "Fully Furnished Living Hall", DisplayOrder = 12, ImageUrl = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80" },

                // Property Owners - Furnishing & Design Slider
                new() { Section = "OwnerFurnishing", Category = "Furnishing", Title = "Bespoke Hardwood Living Set", DisplayOrder = 1, ImageUrl = "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80" },
                new() { Section = "OwnerFurnishing", Category = "Furnishing", Title = "Architectural Accent Lounge Chair", DisplayOrder = 2, ImageUrl = "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80" },
                new() { Section = "OwnerFurnishing", Category = "Furnishing", Title = "Warm Linen & Oak Dining", DisplayOrder = 3, ImageUrl = "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1000&q=80" },
                new() { Section = "OwnerFurnishing", Category = "Furnishing", Title = "Turnkey Executive Bedroom", DisplayOrder = 4, ImageUrl = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80" }
            };

            db.GalleryImages.AddRange(galleryImages);
        }

        await db.SaveChangesAsync();
    }
}