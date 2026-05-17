import { ChangeDetectionStrategy, Component, Input, SimpleChanges } from '@angular/core';
import { UserService } from '../services/user.service';
import { forkJoin } from 'rxjs';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ListProducts } from '../list-products/list-products';
import { OurProducts } from '../Models/appProduct.model';

interface OurFeatures {
  featureID: number;
  title: string;
}

@Component({
  selector: 'app-create-product',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule, ListProducts],
  templateUrl: './create-product.html',
  styleUrl: './create-product.css',
  // changeDetection: ChangeDetectionStrategy.OnPush
})
export class CreateProduct {
  constructor(private userService: UserService) { }

  @Input() lstourFeatures!: OurFeatures[];
  lstourProducts: OurProducts[] = []; // ✅ OWN STATE


  filteredProducts: OurFeatures[] = [];
  lOurProducts: OurProducts = {
    featureID: 0,
    imageUrl: "",
    isNewItem: false,
    productDescription: "",
    productDiscountPrice: 0,
    productName: "",
    productOriginalPrice: 0,
    productViewUrl: "",
    productID: 0
  };

  ngOnChanges(changes: SimpleChanges) {
    this.filteredProducts = this.lstourFeatures.filter(p => p.featureID === 12);
  }

  ngOnInit() {
    forkJoin({
      features: this.userService.getFeatures(),
      products: this.userService.getProducts()
    }).subscribe(({ features, products }) => {
      this.lstourFeatures = features;
      this.lstourProducts = products;
      console.log(features);
      console.log(products);
    });
  }

  submitProduct() {
    this.userService.apiName = "/api/OurProducts";
    this.userService.addProduct(this.lOurProducts).subscribe({
      next: (res) => {
        console.log('Product added successfully:', res);

        // Ensure array
        if (!Array.isArray(this.lstourProducts)) {
          this.lstourProducts = [];
        }

        // Update list → child auto refresh
        this.lstourProducts = [...this.lstourProducts, res];

      },
      error: (err) => {
        console.error('Error:', err)
      }
    });
  }
  previewUrl: string | ArrayBuffer | null = null;

  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  selectedItem: number = 0;

  // Optional: Function to handle selection change
  onItemSelected(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.selectedItem = Number(target.value);
    this.lOurProducts.featureID = this.selectedItem; // Update the featureID in the product model
    //console.log('Selected Item:', this.selectedItem);
  }

  showAlert: boolean = false;
  alertMessage: string = '';

  triggerAlert(message: string) {
    this.alertMessage = message;
    this.showAlert = true;

    // Optional: auto-hide after 3 seconds
    setTimeout(() => {
      this.showAlert = false;
    }, 3000);
  }

  closeAlert() {
    this.showAlert = false;
  }
}
