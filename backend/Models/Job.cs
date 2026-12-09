
using System.ComponentModel.DataAnnotations;

namespace HireFlow.API.Models;

public class Job
{
    public int Id { get; set; }

    [Required]
    [MaxLength(150)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [MaxLength(150)]
    public string Company { get; set; } = string.Empty;

    [Required]
    public string Description { get; set; } = string.Empty;

    [MaxLength(100)]
    public string Location { get; set; } = string.Empty;

    [MaxLength(50)]
    public string EmploymentType { get; set; } = string.Empty;

    public decimal SalaryMin { get; set; }

    public decimal SalaryMax { get; set; }

    public bool IsActive { get; set; } = true;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
