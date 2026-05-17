import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding:2rem">
      <h2>Protected Home</h2>
      <p>You are authenticated and can see this protected view.</p>
    </div>
  `
})
export class HomeComponent {}
