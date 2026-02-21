import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../Classes/Product';
import { ProductSerService } from '../Services/product-ser.service';
import { CommonModule } from "@angular/common";
import { CartSerService } from '../Services/cart-ser.service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit{
  productList!:Product[];
  productSer=inject(ProductSerService);
  cartSer=inject(CartSerService);
  ngOnInit(): void {
   this.productSer.getAllProducts().subscribe(x=>{
    this.productList=x;
   })
  }

}
