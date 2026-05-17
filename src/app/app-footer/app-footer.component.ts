import { Component } from '@angular/core';

@Component({
  selector: 'app-footer', // ✅ FIXED
  standalone: true,       // ✅ REQUIRED
  imports: [],
  templateUrl: './app-footer.component.html',
  styleUrls: ['./app-footer.component.css'] // ✅ also fix this (plural)
})
export class AppFooterComponent {
 public lstrMobileNumber: string = "+91 9404386655";
 public lstrEmailID: string = "KhadeFarm@gmail.com";


 SignUp()
 {

  
 }
}
