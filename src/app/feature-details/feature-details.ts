import { Component } from '@angular/core';
import { UserService } from '../services/user.service';
import { OurFeatures } from '../Models/appProduct.model';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-feature-details',
  standalone: true,
  imports: [],
  templateUrl: './feature-details.html',
  styleUrl: './feature-details.css',
})
export class FeatureDetails {

  constructor(private userService: UserService,private route: ActivatedRoute) {
    console.log('FeatureDetails component constructor called'); // Debug log
   }
  public lobjFeatures: OurFeatures | null = null;
  

  ngOnInit(){
    this.lobjFeatures = this.route.snapshot.data['featureData'];
  }

}
