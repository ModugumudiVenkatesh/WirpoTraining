import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: false, // module-based approach
  templateUrl: './register.html',
  styleUrls: ['./register.css'] // ✅ plural
})
export class Register {
  registerForm: FormGroup;
  userRecords: any[] = [];

  constructor(private fb: FormBuilder) {
    // ✅ Create Reactive Form
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      address: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched(); // Show all errors
      return;
    }

    const formValues = this.registerForm.value;

    // Retrieve stored users
    this.userRecords = JSON.parse(localStorage.getItem('user') || '[]');

    // Check if email already exists
    if (this.userRecords.some((u) => u.email === formValues.email)) {
      alert('User already exists');
      return;
    }

    // Save new user
    this.userRecords.push(formValues);
    localStorage.setItem('user', JSON.stringify(this.userRecords));

    alert('Registration successful');
    this.registerForm.reset();
  }
}
