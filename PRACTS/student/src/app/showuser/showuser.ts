import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-showuser',
  standalone: false,
  templateUrl: './showuser.html',
  styleUrls: ['./showuser.css'] // ✅ changed to styleUrls (plural)
})
export class Showuser {
  userRecords: any[] = [];

  constructor(private router: Router) {
    this.userRecords = JSON.parse(localStorage.getItem('user') || '[]');
  }

  // Delete a student
  deleteStudent(index: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.userRecords.splice(index, 1);
      localStorage.setItem('user', JSON.stringify(this.userRecords));
    }
  }

  // Edit a student
  editStudent(index: number) {
    const student = this.userRecords[index];
    localStorage.setItem('editUser', JSON.stringify(student)); // save to localStorage for edit page
    this.router.navigate(['/edituser']); // navigate to edit page
  }
}
