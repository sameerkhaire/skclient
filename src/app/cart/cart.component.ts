import { Component, inject } from '@angular/core';
import { CartSerService } from '../Services/cart-ser.service';
import { CartItemComponent } from './cart-item/cart-item.component';
import { OrderSummaryComponent } from './order-summary/order-summary.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CartItemComponent,OrderSummaryComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
cart=inject(CartSerService);
private route=inject(Router);
OndeletedItem(productId:string){
const cart = this.cart.cart();
  if (cart) {
    this.cart.deleteCart(cart?.id,productId).subscribe({
          next: (res) => {
            if(res.id==null){
            localStorage.removeItem('cartId');
            this.cart.cart.set(null);  
            this.route.navigateByUrl('/');
            }
        else{
          this.cart.getCart(res.id).subscribe();
        }
          }
        });
  }
}
}
