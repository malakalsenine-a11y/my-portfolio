import { Injectable } from '@angular/core';
import { product } from './product';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
products: product[] = [
  {id:1111 , name:"Lasptop",price: 1200, used: false },
  {id:2222 , name:"Smartphone",price: 800, used: true },
  {id:3333 , name:"Headxphones",price: 150, used: false },
  {id:4444 , name:"Smartwatch",price: 250, used: true },
];
}
