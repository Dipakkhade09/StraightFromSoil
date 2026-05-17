export interface ProductDto {
  id?: number | string;
  name: string;
  description?: string;
  price: number;
  category?: string;
  tags?: string[];
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Product model used across the client application.
 * Provides helpers to map to/from DTOs and simple validations.
 */
export class Product implements ProductDto {
  id?: number | string;
  name: string;
  description?: string;
  price: number;
  category?: string;
  tags: string[];
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;

  constructor(init?: Partial<ProductDto>) {
    this.id = init?.id;
    this.name = init?.name ?? '';
    this.description = init?.description;
    this.price = init?.price ?? 0;
    this.category = init?.category;
    this.tags = init?.tags ?? [];
    this.isActive = init?.isActive ?? true;
    this.createdAt = init?.createdAt;
    this.updatedAt = init?.updatedAt;
  }

  static fromDto(dto: ProductDto): Product {
    return new Product({
      id: dto.id,
      name: dto.name,
      description: dto.description,
      price: dto.price,
      category: dto.category,
      tags: dto.tags,
      isActive: dto.isActive,
      createdAt: dto.createdAt,
      updatedAt: dto.updatedAt,
    });
  }

  toDto(): ProductDto {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      price: this.price,
      category: this.category,
      tags: this.tags.length ? [...this.tags] : undefined,
      isActive: this.isActive,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  clone(): Product {
    return Product.fromDto(this.toDto());
  }

  /**
   * Basic validation. Returns an array of error messages.
   * Empty array means the model is valid.
   */
  validate(): string[] {
    const errors: string[] = [];

    if (!this.name || this.name.trim().length === 0) {
      errors.push('Name is required.');
    }

    if (this.price == null || Number.isNaN(this.price)) {
      errors.push('Price must be a valid number.');
    } else if (this.price < 0) {
      errors.push('Price cannot be negative.');
    }

    if (this.tags && !Array.isArray(this.tags)) {
      errors.push('Tags must be an array of strings.');
    }

    return errors;
  }

  get displayPrice(): string {
    return `$${this.price.toFixed(2)}`;
  }
}

export interface OurFeatures {
  featureID: number;
  imgUrl: string;
  title: string;
  description: string;
  redirectUrl: string;
}

export interface OurProducts {
  productID: number;
  featureID: number;
  isNewItem: boolean;
  imageUrl: string;
  productName: string;
  productOriginalPrice: number;
  productDiscountPrice: number;
  productViewUrl: string;
  productDescription: string;
}

export interface OurFeaturesDropDown {
  featureID: number;
  title: string;
}
