using EmployeeManagementSystem.Model;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagementSystem.Data
{
    public class EmployeeContext : DbContext
    {
        public EmployeeContext(DbContextOptions<EmployeeContext> options)
            : base(options)
        {
        }

        public DbSet<Employee> Employees { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            var entity = modelBuilder.Entity<Employee>();

            entity.ToTable("Employee");

            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).ValueGeneratedOnAdd();

            // Columns are nullable in the database; do not mark them as required.
            entity.Property(e => e.FirstName)
                  .HasColumnType("varchar(50)")
                  .HasMaxLength(50);

            entity.Property(e => e.MiddleName)
                  .HasColumnType("varchar(50)")
                  .HasMaxLength(50);

            entity.Property(e => e.LastName)
                  .HasColumnType("varchar(50)")
                  .HasMaxLength(50);

            entity.Property(e => e.EmployeeCode)
                  .HasColumnType("varchar(10)")
                  .HasMaxLength(10);

            entity.Property(e => e.Designation)
                  .HasColumnType("varchar(30)")
                  .HasMaxLength(30);

            entity.Property(e => e.Department)
                  .HasColumnType("varchar(50)")
                  .HasMaxLength(50);

            entity.Property(e => e.DateOfBirth)
                  .HasColumnType("date");

            entity.Property(e => e.Gender)
                  .HasColumnType("varchar(10)")
                  .HasMaxLength(10);

            entity.Property(e => e.Email)
                  .HasColumnType("varchar(50)")
                  .HasMaxLength(50);

            entity.Property(e => e.Mobile)
                  .HasColumnType("bigint");
        }
    }
}