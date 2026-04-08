using System.ComponentModel.DataAnnotations;

namespace MotocrossStats.Domain.Models;

public class RiderStats
{
    public int Id { get; set; }

    [Required]
    public string RiderName { get; set; }= "";

    [Range(1, 1000)]
    public int TotalRaces { get; set; }= 0;

    [Range(0, 1000)]
    public int TotalWins { get; set; }= 0;

    [Range(0, 1000)]
    public int TotalPodiums { get; set; }= 0;


    public double WinPercentage {get; set;}
    public double PodiumPercentage { get; set; } 


    
}