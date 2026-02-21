import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../Classes/Product';

@Injectable({
  providedIn: 'root'
})
export class ProductSerService {
 private http=inject(HttpClient);
 basUrl="https://localhost:7008/api/Product/GetAllProducts";
  constructor() { }

  getAllProducts(){
    return this.http.get<Product[]>(this.basUrl);
  }
}
