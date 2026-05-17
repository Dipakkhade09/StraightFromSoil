import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  UserName = '';
  Password = '';
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router, private http: HttpClient) {console.log(' Login Constructor called.');}

  onSubmit() {
    const userdetails = { userName: this.UserName, password: this.Password };
    alert('test');
    this.errorMessage = '';
    this.auth.login(userdetails).subscribe({
      next: () => this.router.navigate(['app-app-landing-page']),
      error: (err) => (this.errorMessage = err?.error?.message || 'Login failed')
    });
  }
}
