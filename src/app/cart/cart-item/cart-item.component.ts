import { Component, EventEmitter, inject, input, Output } from '@angular/core';
import { CartItem } from '../../Classes/Cart';
import { CurrencyPipe } from '@angular/common';
import { CartSerService } from '../../Services/cart-ser.service';

@Component({
  selector: 'app-cart-item',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.css'
})
export class CartItemComponent {
  item = input.required<CartItem>();
  @Output() deleteItemEvent = new EventEmitter<string>();
  cartSer=inject(CartSerService);
  decreaseQuantity(){
    this.cartSer.removeItemFromCart(this.item().productId);
  }
  increaseQuantity(){
    this.cartSer.addItemToCart(this.item());
  }
  OndeleteItem(){
    console.log("Delete Item Called");
    this.deleteItemEvent.emit(this.item().productId);
  }
}

