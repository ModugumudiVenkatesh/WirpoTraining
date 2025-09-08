import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edituser',
  standalone: false,
  templateUrl: './edituser.html',
  styleUrls: ['./edituser.css']
})
export class EditUser implements OnInit {
  editForm: FormGroup;
  userRecords: any[] = [];
  editIndex: number = -1;

  constructor(private fb: FormBuilder, private router: Router) {
    this.editForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      address: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.userRecords = JSON.parse(localStorage.getItem('user') || '[]');
    const editUser = JSON.parse(localStorage.getItem('editUser') || '{}');

    // Find the index of the editing user
    this.editIndex = this.userRecords.findIndex(u => u.email === editUser.email);

    if (this.editIndex !== -1) {
      this.editForm.patchValue(editUser); // Prefill the form
    }
  }

  updateUser() {
    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }

    this.userRecords[this.editIndex] = this.editForm.value;
    localStorage.setItem('user', JSON.stringify(this.userRecords));
    alert('User updated successfully');
    this.router.navigate(['/showuser']);
  }
  cancelEdit() {
  this.router.navigate(['/showuser']);
}

}
