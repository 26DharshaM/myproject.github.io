import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  loginWithGoogle() {
    window.location.href = 'http://localhost:3000/auth/google';
  }

}