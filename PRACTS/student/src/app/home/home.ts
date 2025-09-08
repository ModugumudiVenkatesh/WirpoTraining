import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  constructor(private router: Router) {

  }
  regBtn() {
    // Navigate to the registration page
    this.router.navigate(['/register']);
  }

  logBtn() {
    // Navigate to the login page
    this.router.navigate(['/login']);
  }

  showBtn() {
    // Navigate to the show users page
    this.router.navigate(['/showuser']);
  }
}
