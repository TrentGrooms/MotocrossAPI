using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MotocrossStats.Domain.Models;
using MotocrossStats.Infrastructure.Data;
using MotocrossStats.Application.Services;
using Microsoft.AspNetCore.Mvc.Infrastructure;

namespace MotocrossStats.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RiderStatsController : ControllerBase
{
    private readonly RiderDbContext _context;
    private readonly RiderStatsService _service;

    public RiderStatsController(RiderDbContext context, RiderStatsService service)
    {
        _context = context;
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> GetAllRiders()
    {
        var stats = await _context.RiderStats.ToListAsync();
        return Ok(stats);
    }

    [HttpPost("calculate")]
    public async Task<IActionResult> CalculateRiderStats(RiderStats rider)
    {
        _service.CalculateRiderStats(rider);
        return Ok(rider);
    }

    [HttpPost]
    public async Task<IActionResult> CreateRider(RiderStats rider)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        _service.CalculateRiderStats(rider);
        _context.RiderStats.Add(rider);
        await _context.SaveChangesAsync();

        return Ok(rider);
    }

    [HttpGet("summary")]
    public async Task<IActionResult> GetSummary()
    {
        var riderStats = await _context.RiderStats.ToListAsync();
        var summary = new
        {
            TotalRiders = riderStats.Count,
            AverageWinPercentage = riderStats.Any() ? riderStats.Average(r => r.WinPercentage) : 0,
            AveragePodiumPercentage = riderStats.Any() ? riderStats.Average(r => r.PodiumPercentage) : 0,
        };
        return Ok(summary);

    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetRider(int id)
    {
        var rider = await _context.RiderStats.FindAsync(id);
        if (rider == null)
        {
            return NotFound();
        }
        return Ok(rider);
    }

    [HttpGet("rankings")]
    public async Task<IActionResult> GetRiderRankings()
    {
        var rankings = await _context.RiderStats.OrderByDescending(r => r.WinPercentage).Take(100).ToListAsync();
        return Ok(rankings);
    }

    [HttpPost("compare")]
    public async Task<IActionResult> CompareRiders([FromBody] List<RiderStats> riders)
    {
        if (riders == null || riders.Count < 2)
        {
            return BadRequest("Please provide at least two riders for comparison.");
        }

        var rider1 = await _context.RiderStats.FindAsync(riders[0].Id);
        var rider2 = await _context.RiderStats.FindAsync(riders[1].Id);

        if (rider1 == null || rider2 == null)
        {
            return NotFound("One or both riders not found.");
        }

        _service.CalculateRiderStats(rider1);
        _service.CalculateRiderStats(rider2);

        var winner = rider1.WinPercentage > rider2.WinPercentage ? rider1.RiderName : rider2.RiderName;

        return Ok(new
        {
            Winner = winner,
            difference = Math.Abs(rider1.WinPercentage - rider2.WinPercentage)
        });
    }

}