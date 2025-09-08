import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { noSpacesValidator } from '../validators/no_space validators';// ✅ fixed path & file name

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  loginForm: FormGroup;
  userRecords: any[] = [];

  constructor(private fb: FormBuilder, private router: Router) {
    // ✅ Custom validator is in the same array as other validators
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email, noSpacesValidator]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  doLogin() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const formValues = this.loginForm.value;
    this.userRecords = JSON.parse(localStorage.getItem('user') || '[]');

    const user = this.userRecords.find(
      (u) => u.email === formValues.email && u.password === formValues.password
    );

    if (user) {
      alert('Login successful');
      this.router.navigate(['/showuser']);
    } else {
      alert('Invalid email or password');
    }
  }
}
