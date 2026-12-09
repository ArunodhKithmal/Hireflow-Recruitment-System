
using HireFlow.API.Models;
using Microsoft.EntityFrameworkCore;

namespace HireFlow.API.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(
        DbContextOptions<ApplicationDbContext> options
    ) : base(options)
    {
    }

    public DbSet<Job> Jobs { get; set; } = null!;
}
