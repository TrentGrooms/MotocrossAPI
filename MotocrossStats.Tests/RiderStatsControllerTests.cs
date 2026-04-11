
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MotocrossStats.API.Controllers;
using MotocrossStats.Application.Services;
using MotocrossStats.Domain.Models;
using MotocrossStats.Infrastructure.Data;


namespace MotocrossStats.Tests;

public class RiderStatsControllerTests
{

    
    private RiderDbContext GetInMemoryDbContext() {
        var options = new DbContextOptionsBuilder<RiderDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;

        return new RiderDbContext(options);
        
    }

    [Fact]
    public async Task GetAllRiders_ReturnsOkResult_WithRiders()
    {
        
        var context = GetInMemoryDbContext();
        var service = new RiderStatsService();
        var controller = new RiderStatsController(context, service);

        var result = await controller.GetAllRiders();

        Assert.IsType<OkObjectResult>(result);
        
    }

    [Fact]
    public async Task CreateRider_ReturnsOkResult_WithCreatedRider()
    {
        var context = GetInMemoryDbContext();
        var service = new RiderStatsService();
        var controller = new RiderStatsController(context, service);

        var newRider = new RiderStats
        {
            RiderName = "Test Rider",
            TotalRaces = 100,
            TotalWins = 50,
            TotalPodiums = 75,

        };

        var result = await controller.CreateRider(newRider);

        Assert.IsType<OkObjectResult>(result);
        Assert.Equal("Test Rider", newRider.RiderName);
        Assert.Equal(100, newRider.TotalRaces);
        Assert.Equal(50, newRider.TotalWins);
        Assert.Equal(75, newRider.TotalPodiums);
        Assert.Equal(50, newRider.WinPercentage);
        Assert.Equal(75, newRider.PodiumPercentage);

    }


    [Fact]
    public async Task GetSummary_ReturnsOkResult_WithSummary()
    {
        var context = GetInMemoryDbContext();
        var service = new RiderStatsService();
        var controller = new RiderStatsController(context, service);

        context.RiderStats.AddRange(
            new RiderStats { RiderName = "Rider 1", TotalRaces = 100, TotalWins = 50, TotalPodiums = 75 },
            new RiderStats { RiderName = "Rider 2", TotalRaces = 80, TotalWins = 40, TotalPodiums = 60 }
        );

        await context.SaveChangesAsync();

        var result = await controller.GetSummary();

        var ok = Assert.IsType<OkObjectResult>(result);

        Assert.NotNull(ok.Value);
        
    }

    [Fact]
    public async Task CompareRiders_ReturnsWinner_WithComparison()
    {
        var context = GetInMemoryDbContext();
        var service = new RiderStatsService();
        var controller = new RiderStatsController(context, service);

        context.RiderStats.AddRange(
            new RiderStats { Id = 1, RiderName = "Rider 1", TotalRaces = 100, TotalWins = 50, TotalPodiums = 75 },
            new RiderStats { Id = 2, RiderName = "Rider 2", TotalRaces = 80, TotalWins = 40, TotalPodiums = 60 }
        );

        await context.SaveChangesAsync();

        var newRiders = new List<RiderStats>
        {
            new RiderStats { Id = 1},
            new RiderStats { Id = 2}
        };

        var result = await controller.CompareRiders(newRiders);

        Assert.IsType<OkObjectResult>(result);
        
    }

    [Fact]
    public async Task GetRiderRankings_ReturnsOkResult_OrderedByWinPercentage()
    {
        var context = GetInMemoryDbContext();
        var service = new RiderStatsService();
        var controller = new RiderStatsController(context, service);

        context.RiderStats.AddRange(
            new RiderStats { RiderName = "Rider 1", TotalRaces = 100, TotalWins = 90, TotalPodiums = 95 },
            new RiderStats { RiderName = "Rider 2", TotalRaces = 80, TotalWins = 40, TotalPodiums = 60 }
        );

        await context.SaveChangesAsync();

        var result = await controller.GetRiderRankings();

        var ok =Assert.IsType<OkObjectResult>(result);
        var rankings = Assert.IsAssignableFrom<List<RiderStats>>(ok.Value);
        Assert.Equal(2, rankings.Count);
        Assert.Equal("Rider 1", rankings[0].RiderName);
        Assert.Equal("Rider 2", rankings[1].RiderName);

    }

   


            

   
}
