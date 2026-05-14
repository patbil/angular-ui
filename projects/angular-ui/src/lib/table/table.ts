import { Product } from './product';
import { TableModule } from 'primeng/table';
import { ProductService } from './product-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';

@Component({
  selector: 'lib-table',
  templateUrl: './table.html',
  imports: [TableModule],
  providers: [ProductService],
})
export class Table implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  private readonly productService = inject(ProductService);

  protected products!: Product[];

  ngOnInit(): void {
    this.productService
      .get()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((response) => (this.products = response));
  }
}
