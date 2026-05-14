import { of } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable()
export class ProductService {
  get() {
    const mockData = [
      {
        id: 1,
        code: 'f230fh0g3',
        name: 'Bamboo Watch',
        category: 'Accessories',
        quantity: 24,
      },
      {
        id: 2,
        code: 'nvklal433',
        name: 'Black Watch',
        category: 'Accessories',
        quantity: 61,
      },
      {
        id: 3,
        code: 'zz21cz3c1',
        name: 'Blue Band',
        category: 'Fitness',
        quantity: 2,
      },
      {
        id: 4,
        code: '244wgerg2',
        name: 'Blue T-Shirt',
        category: 'Clothing',
        quantity: 25,
      },
      {
        id: 5,
        code: 'h456wer53',
        name: 'Bracelet',
        category: 'Accessories',
        quantity: 73,
      },
    ];

    return of(mockData);
  }
}
