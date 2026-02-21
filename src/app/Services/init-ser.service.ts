import { inject, Injectable } from '@angular/core';
import { CartSerService } from './cart-ser.service';
import { forkJoin, of } from 'rxjs';
import { AccountService } from './account.service';

@Injectable({
  providedIn: 'root'
})
export class InitSerService {
private cart=inject(CartSerService);
private accountSer=inject(AccountService);
  constructor() { }
  init(){
    const cartId=localStorage.getItem('cartId');
    const cart$=cartId?this.cart.getCart(cartId):of(null);
    return forkJoin({
      cart:cart$,
      user:this.accountSer.getUserInfo()
    });
  }
}
