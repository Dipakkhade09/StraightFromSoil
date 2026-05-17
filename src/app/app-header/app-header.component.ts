import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
    selector: 'app-header', // ✅ FIXED
    standalone: true,       // ✅ REQUIRED
    imports: [RouterLink],
    templateUrl: './app-header.component.html',
    styleUrls: ['./app-header.component.css'] // ✅ also fix this (plural)
})
export class AppHeaderComponent {
 public lstrMobileNumber: string = "+91 9404386655";
 public lstrEmailID: string = "KhadeFarm@gmail.com";
}
