using Microsoft.EntityFrameworkCore;
using MotocrossStats.Domain.Models;
using MotocrossStats.Application.Services;

namespace MotocrossStats.Infrastructure.Data;

public class RiderDbContext : DbContext
{
    public RiderDbContext(DbContextOptions<RiderDbContext> options) : base(options)
    {
    }

    public DbSet<RiderStats> RiderStats { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        var services = new RiderStatsService();

        var riders = new List<RiderStats>
        {
            new RiderStats
            {
                Id = 1,
                RiderName = "Ricky Carmichael",
                TotalRaces = 88,
                TotalWins = 76,
                TotalPodiums = 84,
               
                
            },
            new RiderStats
            {
                Id = 2,
                RiderName = "Jett Lawrence",
                TotalRaces = 27,
                TotalWins = 24,
                TotalPodiums = 25,
            }
        };

        foreach (var rider in riders)
        {
           services.CalculateRiderStats(rider);
        }

        modelBuilder.Entity<RiderStats>().HasData(riders);
    }
}