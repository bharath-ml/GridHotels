using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace GridHotels.DAL.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "ContactInquiries",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    FullName = table.Column<string>(type: "TEXT", nullable: false),
                    Email = table.Column<string>(type: "TEXT", nullable: false),
                    MobileNumber = table.Column<string>(type: "TEXT", nullable: false),
                    OptOutMarketing = table.Column<bool>(type: "INTEGER", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ContactInquiries", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "FaqItems",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Question = table.Column<string>(type: "TEXT", nullable: false),
                    Answer = table.Column<string>(type: "TEXT", nullable: false),
                    DisplayOrder = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_FaqItems", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "GalleryImages",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Section = table.Column<string>(type: "TEXT", nullable: false),
                    Category = table.Column<string>(type: "TEXT", nullable: false),
                    Title = table.Column<string>(type: "TEXT", nullable: false),
                    ImageUrl = table.Column<string>(type: "TEXT", nullable: false),
                    DisplayOrder = table.Column<int>(type: "INTEGER", nullable: false),
                    IsActive = table.Column<bool>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GalleryImages", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Properties",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    CityName = table.Column<string>(type: "TEXT", nullable: false),
                    Address = table.Column<string>(type: "TEXT", nullable: false),
                    GoogleMapsUrl = table.Column<string>(type: "TEXT", nullable: false),
                    IsActive = table.Column<bool>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Properties", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "PropertySubmissions",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    OwnerName = table.Column<string>(type: "TEXT", nullable: false),
                    MobileNumber = table.Column<string>(type: "TEXT", nullable: false),
                    Email = table.Column<string>(type: "TEXT", nullable: false),
                    City = table.Column<string>(type: "TEXT", nullable: false),
                    PropertyType = table.Column<string>(type: "TEXT", nullable: false),
                    FurnishedStatus = table.Column<string>(type: "TEXT", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PropertySubmissions", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "SiteImages",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    PageName = table.Column<string>(type: "TEXT", nullable: false),
                    SlotName = table.Column<string>(type: "TEXT", nullable: false),
                    ImageUrl = table.Column<string>(type: "TEXT", nullable: false),
                    AltText = table.Column<string>(type: "TEXT", nullable: false),
                    IsActive = table.Column<bool>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SiteImages", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Testimonials",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    LandlordName = table.Column<string>(type: "TEXT", nullable: false),
                    Quote = table.Column<string>(type: "TEXT", nullable: false),
                    DisplayOrder = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Testimonials", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "BookingRequests",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    FullName = table.Column<string>(type: "TEXT", nullable: false),
                    MobileNumber = table.Column<string>(type: "TEXT", nullable: false),
                    Email = table.Column<string>(type: "TEXT", nullable: false),
                    PropertyId = table.Column<int>(type: "INTEGER", nullable: false),
                    GuestCount = table.Column<int>(type: "INTEGER", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BookingRequests", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BookingRequests_Properties_PropertyId",
                        column: x => x.PropertyId,
                        principalTable: "Properties",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "FaqItems",
                columns: new[] { "Id", "Answer", "DisplayOrder", "Question" },
                values: new object[,]
                {
                    { 1, "Quite simply, Grid Hotels will be your perfect tenant. We ensure maximum yield, steady cash-flow of your rental payments, and at the same time we raise the value of your real estate investment.\n\nOur offering is differentiated in the following ways:\n• We do not just manage your property. We actually rent the apartment from you for the long-run\n• We will be paying you the rent every month for the duration of our agreement\n• We work with large multinational companies and host their business professionals for at least one month with an average period of five months\n• We help coordinate maintenance and handle client communication\n• Our contracts are flexible, giving you the option to take your property back for other uses, within a short-term notice\n\nAll of the above reasons have helped us to gain the trust of more than 2,000 property owners across the many cities we operate.", 1, "Why should I trust my property to Grid Hotels? What makes Grid Hotels different?" },
                    { 2, "Our aim is to hold each property for at least three years; our minimum contract duration is 1 year. We want to have a steady list of properties for the long-run, so we build happy, long-term partnerships with our property owners.", 2, "How long will Grid Hotels rent my property for?" },
                    { 3, "Grid Hotels offers corporate accommodation services to more than 80 large multinational companies across major industrial and global hubs. Thus, the typical Grid Hotels guest is a senior business executive who needs accommodation on a medium and long-term stay basis (one month or longer). The average stay period of our guests is five months. Outside of corporate guests, we also host embassy staff, freelancers, and individual business travelers.", 3, "Who will stay in my apartment?" },
                    { 4, "Keeping the apartments under rent is our responsibility. As far as you are concerned, your property is occupied 100% of the time. So, even if there is no tenant during a specific period, you have nothing to worry about, as Grid Hotels guarantees to pay the rent.", 4, "What happens when there is no tenant?" },
                    { 5, "In most cases we prefer to take unfurnished properties and furnish them. With that said, we do examine each property on a case-by-case basis. If your property is furnished, we will need to review the furniture and discuss the available options.", 5, "Should my apartment be furnished or unfurnished in order for Grid Hotels to lease it?" }
                });

            migrationBuilder.InsertData(
                table: "Properties",
                columns: new[] { "Id", "Address", "CityName", "GoogleMapsUrl", "IsActive" },
                values: new object[,]
                {
                    { 1, "Sricity Industrial Cluster, AP", "Sricity", "https://maps.google.com/?q=Sri+City+Andhra+Pradesh", true },
                    { 2, "Chennai Metro Hub, TN", "Chennai", "https://maps.google.com/?q=Chennai+Tamil+Nadu", true },
                    { 3, "Nellore / Krishnapatnam Corridor, AP", "Krishnapatnam", "https://maps.google.com/?q=Nellore+Andhra+Pradesh", true },
                    { 4, "Tirupathi Urban Center, AP", "Tirupathi", "https://maps.google.com/?q=Tirupati+Andhra+Pradesh", true }
                });

            migrationBuilder.InsertData(
                table: "Testimonials",
                columns: new[] { "Id", "DisplayOrder", "LandlordName", "Quote" },
                values: new object[,]
                {
                    { 1, 1, "Saurabh Petkar", "The services provided by Grid Hotels are exceptional. Zero hassle with tenants and guaranteed rent right on schedule every month." },
                    { 2, 2, "Vignesh Kumar", "Grid Hotels transformed my unfurnished flat into an executive suite. Their maintenance team looks after the home like their own." },
                    { 3, 3, "Ananya Reddy", "Partnering with Grid Hotels gave me complete peace of mind. Corporate guests keep the apartment spotless and payments never miss a date." },
                    { 4, 4, "Karthik Subramanian", "From styling to photography and tenant screening, Grid Hotels handled everything seamlessly within days." }
                });

            migrationBuilder.CreateIndex(
                name: "IX_BookingRequests_PropertyId",
                table: "BookingRequests",
                column: "PropertyId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "BookingRequests");

            migrationBuilder.DropTable(
                name: "ContactInquiries");

            migrationBuilder.DropTable(
                name: "FaqItems");

            migrationBuilder.DropTable(
                name: "GalleryImages");

            migrationBuilder.DropTable(
                name: "PropertySubmissions");

            migrationBuilder.DropTable(
                name: "SiteImages");

            migrationBuilder.DropTable(
                name: "Testimonials");

            migrationBuilder.DropTable(
                name: "Properties");
        }
    }
}
