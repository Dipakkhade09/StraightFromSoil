import { Component, Input } from '@angular/core';
import { UserService } from '../services/user.service';
import { OurProducts } from '../Models/appProduct.model';
import { ProperCasePipe } from '../proper-case-pipe';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-products',
  imports: [ProperCasePipe, ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './list-products.html',
  styleUrl: './list-products.css',
})
export class ListProducts {
  constructor(private userService: UserService) { }

  @Input() lstourProducts: OurProducts[] = [];

  // Preview Image from Grid
  selectedImage: string | null = null;
  ViewProductName: string | null = null;

  showModal = false;

  openPreview(url: string, name: string) {
    this.selectedImage = url;
    this.ViewProductName = name;
    this.showModal = true;
  }

  closePreview() {
    this.showModal = false;
  }
  // Preview Image from Grid
}
