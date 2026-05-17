import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { AppLandingPageComponent } from './app-landing-page/app-landing-page.component';
import { FeatureDetails } from './feature-details/feature-details';
import { CreateProduct } from './create-product/create-product';
import { CreateFeature } from './create-feature/create-feature';
import { ListProducts } from './list-products/list-products';
import { featureResolver } from './Resolver/featureResolver';

export const routes: Routes = [
	{ path: '', component: LoginComponent },
	{ path: 'app-app-landing-page', component: AppLandingPageComponent },
	{ path: 'app-feature-details/:id', component: FeatureDetails ,resolve: { featureData: featureResolver }},
	{ path: 'app-create-product', component: CreateProduct },
	{ path: 'app-create-feature', component: CreateFeature },
	{ path: 'app-list-products', component: ListProducts }
];
