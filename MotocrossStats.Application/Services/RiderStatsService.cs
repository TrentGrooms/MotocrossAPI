namespace MotocrossStats.Application.Services;
using MotocrossStats.Domain.Models;

public class RiderStatsService
{
    public void CalculateRiderStats(RiderStats riderStats)
    {
        if(riderStats.TotalRaces <= 0)
        {
            throw new Exception("Total Races must be greater than zero to calculate statistics.");
            
        }

        if (riderStats.TotalWins > riderStats.TotalRaces || riderStats.TotalPodiums > riderStats.TotalRaces)
        {
            throw new Exception("Total Wins and Total Podiums cannot exceed Total Races.");
        }
        
      
        riderStats.WinPercentage = (double)riderStats.TotalWins / riderStats.TotalRaces * 100;
        riderStats.PodiumPercentage = (double)riderStats.TotalPodiums / riderStats.TotalRaces * 100;
        
        
        
    }




}