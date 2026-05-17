import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { OurFeatures, OurProducts } from '../Models/appProduct.model';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class UserService {
  public apiName: string = "";
  private apiUrl = 'https://localhost:7173' // Adjust port if needed
  constructor(private http: HttpClient) { }


//   Fetch all features (uses credentials so HttpOnly cookie is sent)
  public getFeatures() {
    return this.http.get<OurFeatures[]>(this.apiUrl + '/api/OurFeatures/GetAllFeatures', { withCredentials: true });
  }

  //   Fetch all features (uses credentials so HttpOnly cookie is sent)
  public GetFeatureByID(featureID: number) {
    return this.http.get<OurFeatures>(this.apiUrl + `/api/OurFeatures/GetFeatureByID/${featureID}`, { withCredentials: true });
  }

//   Fetch all products
  public getProducts() {
    return this.http.get<OurProducts[]>(this.apiUrl + '/api/OurProducts/GetOurProducts', { withCredentials: true });
  }

  addFeature(feature: { ImgUrl: string; Title: string; Description: string; RedirectUrl: string; }) {
    return this.http.post(this.apiUrl + this.apiName, feature, { withCredentials: true });
  }

  addProduct(product: OurProducts): Observable<OurProducts> {
    console.log(this.apiUrl + this.apiName);    
    return this.http.post<OurProducts>(this.apiUrl + this.apiName, product, { withCredentials: true });
  }

  login(credentials: { userName: string; password: string }) {
    return this.http.post<any>(
      this.apiUrl + this.apiName,
      credentials,
      { withCredentials: true } // 🔥 REQUIRED
    );
  }

  logout(): void { sessionStorage.removeItem('KF_token'); }

  getToken(): string | null { return sessionStorage.getItem('KF_token'); }

  isAuthenticated(): boolean { return !!this.getToken(); }

}
