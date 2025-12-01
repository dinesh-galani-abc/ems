import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Employee {
  id?: number;
  firstName: string;
  middleName?: string;
  lastName: string;
  employeeCode: string;
  designation: string;
  department: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  mobile: number;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
//   private apiUrl = 'http://localhost:5000/api/employee';
  private apiUrl = 'https://localhost:7232/api/Employee';

  constructor(private http: HttpClient) { }

  // GET: Get all employees
  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiUrl);
  }

  // GET: Get employee by ID
  getEmployee(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/${id}`);
  }

  // POST: Create new employee
  createEmployee(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, employee);
  }

  // PUT: Update employee
  updateEmployee(id: number, employee: Employee): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, employee);
  }

  // DELETE: Delete employee
  deleteEmployee(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
