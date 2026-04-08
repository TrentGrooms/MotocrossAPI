using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace MotocrossStats.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "RiderStats",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    RiderName = table.Column<string>(type: "TEXT", nullable: false),
                    TotalRaces = table.Column<int>(type: "INTEGER", nullable: false),
                    TotalWins = table.Column<int>(type: "INTEGER", nullable: false),
                    TotalPodiums = table.Column<int>(type: "INTEGER", nullable: false),
                    WinPercentage = table.Column<double>(type: "REAL", nullable: false),
                    PodiumPercentage = table.Column<double>(type: "REAL", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RiderStats", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "RiderStats",
                columns: new[] { "Id", "PodiumPercentage", "RiderName", "TotalPodiums", "TotalRaces", "TotalWins", "WinPercentage" },
                values: new object[,]
                {
                    { 1, 95.454545454545453, "Ricky Carmichael", 84, 88, 76, 86.36363636363636 },
                    { 2, 92.592592592592595, "Jett Lawrence", 25, 27, 24, 88.888888888888886 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "RiderStats");
        }
    }
}
