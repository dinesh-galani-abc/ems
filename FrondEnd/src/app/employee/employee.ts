import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { EmployeeService, Employee as EmployeeModel } from './employee.service';

@Component({
  selector: 'app-employee',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, HttpClientModule],
  providers: [EmployeeService],
  templateUrl: './employee.html',
  styleUrl: './employee.scss',
})
export class EmployeeComponent implements OnInit {
  employees: EmployeeModel[] = [];
  form!: FormGroup;
  editingId: number | null = null;
  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private employeeService: EmployeeService,
    private fb: FormBuilder
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.loadEmployees();
  }

  initializeForm(): void {
    this.form = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      middleName: [''],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      employeeCode: ['', [Validators.required, Validators.minLength(1)]],
      designation: ['', Validators.required],
      department: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      gender: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]]
    });
  }

  loadEmployees(): void {
    this.loading = true;
    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.loading = false;
      },
      error: (error) => {
        this.setErrorMessage('Failed to load employees');
        this.loading = false;
        console.error(error);
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.setErrorMessage('Please fill all required fields correctly');
      return;
    }

    const formData: EmployeeModel = this.form.value;

    if (this.editingId !== null) {
      // Update existing employee

      formData.id = this.editingId;
      this.employeeService.updateEmployee(this.editingId, formData).subscribe({
        next: () => {
          this.setSuccessMessage('Employee updated successfully');
          this.resetForm();
          this.loadEmployees();
        },
        error: (error) => {
          this.setErrorMessage('Failed to update employee');
          console.error(error);
        }
      });
    } else {
      // Create new employee
      this.employeeService.createEmployee(formData).subscribe({
        next: () => {
          this.setSuccessMessage('Employee created successfully');
          this.resetForm();
          this.loadEmployees();
        },
        error: (error) => {
          this.setErrorMessage('Failed to create employee');
          console.error(error);
        }
      });
    }
  }

  editEmployee(employee: EmployeeModel): void {
    this.editingId = employee.id!;
    this.form.patchValue(employee);
    console.log(this.form.value);
    window.scrollTo(0, 0);
  }

  deleteEmployee(id: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(id).subscribe({
        next: () => {
          this.setSuccessMessage('Employee deleted successfully');
          this.loadEmployees();
        },
        error: (error) => {
          this.setErrorMessage('Failed to delete employee');
          console.error(error);
        }
      });
    }
  }

  resetForm(): void {
    this.form.reset();
    this.editingId = null;
  }

  setSuccessMessage(message: string): void {
    this.successMessage = message;
    setTimeout(() => {
      this.successMessage = '';
    }, 3000);
  }

  setErrorMessage(message: string): void {
    this.errorMessage = message;
    setTimeout(() => {
      this.errorMessage = '';
    }, 3000);
  }

  closeAlert(type: string): void {
    if (type === 'success') {
      this.successMessage = '';
    } else {
      this.errorMessage = '';
    }
  }

  getFormButtonText(): string {
    return this.editingId !== null ? 'Update Employee' : 'Add Employee';
  }
}
