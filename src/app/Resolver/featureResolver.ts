import { inject } from "@angular/core";
import { ResolveFn } from "@angular/router";
import { UserService } from "../services/user.service";

export const featureResolver: ResolveFn<any> = (route) => {
  // Simulating API call
    const service = inject(UserService);
    const id = route.paramMap.get('id');
    console.log('Resolver called for feature ID:', route.paramMap.get('id')); // Debug log

    return service.GetFeatureByID(id ? +id : 0);
};