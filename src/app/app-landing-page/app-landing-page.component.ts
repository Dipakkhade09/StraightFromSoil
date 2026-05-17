import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { UserService } from '../services/user.service';
import { OurFeatures, OurProducts } from '../Models/appProduct.model';
import { forkJoin } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './app-landing-page.component.html',
  styleUrl: './app-landing-page.component.css'
})
export class AppLandingPageComponent {
  public trigger = 0;

  constructor(private userService: UserService, private auth: AuthService) { console.log('Constructor called.'); }
  isLoggedIn: boolean = false;

  public lstourFeatures: OurFeatures[] = [];
  public lstOurProductsAll: OurProducts[] = [];
  public lstOurProducts: OurProducts[] = [];
  public lstOurProductsFruits: OurProducts[] = [];
  public lstOurProductsFresh: OurProducts[] = [];

  ngOnInit() {
    console.log('ngOnInit called. Fetching features and products...');
    forkJoin({
      features: this.userService.getFeatures(),
      products: this.userService.getProducts()
    }).subscribe(({ features, products }) => {
      this.lstourFeatures = features;
      this.processProducts(products);
    });

    this.isLoggedIn = false;
  }

  processProducts(products: OurProducts[]) {
    this.lstOurProducts = [];
    this.lstOurProductsFresh = [];
    this.lstOurProductsFruits = [];

    for (const p of products) {
      if (p.featureID === 12) this.lstOurProducts.push(p);
      else if (p.featureID === 13) this.lstOurProductsFresh.push(p);
      else if (p.featureID === 14) this.lstOurProductsFruits.push(p);
    }
  }

}
