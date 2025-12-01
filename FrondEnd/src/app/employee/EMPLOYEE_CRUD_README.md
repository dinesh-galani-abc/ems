# Employee Management System - Angular Frontend CRUD

## Overview
This is a complete Angular frontend implementation for CRUD operations on employees, integrated with your ASP.NET Core API.

## Files Created/Modified

### 1. **employee.service.ts** (New)
TypeScript service that handles all HTTP communication with the backend API.

**Methods:**
- `getEmployees()` - Fetches all employees (GET)
- `getEmployee(id)` - Fetches a single employee (GET)
- `createEmployee(employee)` - Creates a new employee (POST)
- `updateEmployee(id, employee)` - Updates an existing employee (PUT)
- `deleteEmployee(id)` - Deletes an employee (DELETE)

**API URL Configuration:**
```typescript
private apiUrl = 'http://localhost:5000/api/employee';
```
Change this URL based on your backend host and port.

### 2. **employee.ts** (Updated)
Angular component class handling the CRUD logic and form management.

**Key Features:**
- **Form Management**: Reactive forms with validation
- **Validation Rules**:
  - Name: Required, minimum 2 characters
  - Email: Required, valid email format
  - Department: Required
  - Salary: Required, minimum 0
- **CRUD Operations**: Full Create, Read, Update, Delete
- **User Feedback**: Success and error messages with auto-dismiss
- **Edit Mode**: Click "Edit" button to populate form for updates

### 3. **employee.html** (Updated)
HTML template with:
- **Alert Messages**: Success and error notifications
- **Form Section**: 
  - Input fields for employee data
  - Form validation display
  - Submit and Clear buttons
  - Edit/Add mode toggle
- **Employee Table**:
  - Displays all employees
  - Edit button for each row
  - Delete button with confirmation
  - Currency formatted salary display

### 4. **employee.scss** (Updated)
Professional styling including:
- Responsive design (mobile-friendly)
- Color-coded buttons (green=add/update, red=delete, blue=edit)
- Alert styling for success/error messages
- Table styling with hover effects
- Form validation styling

## Component Class Interface

```typescript
export interface Employee {
  id?: number;
  name: string;
  email: string;
  department: string;
  salary: number;
}
```

## How to Use

### 1. **API Configuration**
Update the API URL in `employee.service.ts` if your backend runs on a different host/port:
```typescript
private apiUrl = 'http://localhost:5000/api/employee'; // Change this
```

### 2. **Create Employee**
- Fill in the form fields
- Click "Add Employee" button
- Success message appears after 3 seconds

### 3. **Read Employees**
- Employees list loads automatically on component initialization
- Table displays all employee data

### 4. **Update Employee**
- Click "Edit" button on any employee row
- Form fills with employee data
- Modify fields as needed
- Click "Update Employee" button
- Success message confirms update

### 5. **Delete Employee**
- Click "Delete" button on any employee row
- Confirmation dialog appears
- Confirm deletion
- Success message appears after removal

## Form Validation

The form includes comprehensive validation:
- Real-time validation feedback
- Error messages displayed below fields
- Submit button disabled until form is valid
- Clear button to reset all fields

## Error Handling

All HTTP operations include error handling:
- Failed API calls display error messages
- Error messages auto-dismiss after 3 seconds
- Detailed console logging for debugging
- User-friendly error messages

## Department Options

Available departments in the select dropdown:
- HR
- IT
- Finance
- Sales
- Marketing

Add more by modifying the select options in `employee.html`.

## Responsive Design

The application is fully responsive:
- Desktop: 2-column form layout
- Mobile: 1-column form layout
- Adaptive table display
- Flexible button layout

## Required Imports

The component uses Angular modules for:
- Forms: `FormsModule`, `ReactiveFormsModule`, `FormBuilder`, `FormGroup`, `Validators`
- HTTP: `HttpClientModule`
- Common: `CommonModule`

These are automatically imported in the component's import array.

## Notes

1. **CORS Configuration**: Ensure your backend allows CORS requests from your frontend URL
2. **API Response Format**: Backend should return employees in the format matching the Employee interface
3. **Error Messages**: Customize error messages in the component class
4. **Edit Mode**: The component automatically scrolls to top when editing, making the form visible

## Future Enhancements

Consider adding:
- Pagination for large employee lists
- Search/filter functionality
- Sort by column headers
- Bulk operations
- Export to CSV/PDF
- Employee detail view
- Advanced form validation
