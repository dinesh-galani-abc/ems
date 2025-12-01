namespace EmployeeManagementSystem.Model
{
    public class Employee
    {
        public int Id { get; set; }

        public string? FirstName { get; set; }
        public string? MiddleName { get; set; }
        public string? LastName { get; set; }

        public string? EmployeeCode { get; set; }
        public string? Designation { get; set; }
        public string? Department { get; set; }

        public DateOnly? DateOfBirth { get; set; }

        public string? Gender { get; set; }
        public string? Email { get; set; }

        public long? Mobile { get; set; }
    }
}