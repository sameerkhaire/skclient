import { inject, Injectable } from '@angular/core';
import { loadStripe, Stripe, StripeAddressElement, StripeAddressElementOptions, StripeElements } from '@stripe/stripe-js';
import { environment } from '../../environments/environment';
import { CartSerService } from './cart-ser.service';
import { HttpClient } from '@angular/common/http';
import { Cart } from '../Classes/Cart';
import { firstValueFrom, map } from 'rxjs';
import { AccountService } from './account.service';

@Injectable({
  providedIn: 'root'
})
export class StripeService {
  cartSer=inject(CartSerService);
  http=inject(HttpClient);
  baseUrl=environment.apiUrl;
  private elements?:StripeElements;
  private addresssElement?:StripeAddressElement;
 private stripePromises:Promise<Stripe|null>
   private accountService=inject(AccountService);
  constructor() {
    this.stripePromises = loadStripe(environment.stripePublicKey);
   }
   getStripeInstance(){
    return this.stripePromises;
   }
   async initializeElements(){
    if(!this.elements){
      const stripe= await this.getStripeInstance();
      if(stripe){
        const cart= await firstValueFrom(this.createOrUpdatePaymentIntent());
      this.elements=stripe.elements({clientSecret:cart.clientSecret,appearance:{labels:'floating'}});
      } 
      else{
        throw new Error('Stripe failed to initialize');
      }
    }
    return this.elements;
   }
   async createAddressElement(){
    if(!this.addresssElement){
      const elements=await this.initializeElements();
      if(elements){
        const user= this.accountService.currentUser();
        
        let defaultValues:StripeAddressElementOptions['defaultValues']={};
        if(user){
          defaultValues.name=user.firstName+" "+user.lastName;
          if(user?.address){
            defaultValues.address={
               line1: user.address.line1,
                line2: user.address.line2,
                city: user.address.city,
                state: user.address.state,
                country: user.address.country,
                postal_code: user.address.postalCode
            };
          }
        }
        const options:StripeAddressElementOptions={
          mode:'shipping',
          defaultValues
        };
        this.addresssElement=elements.create('address',options);
    }
    else{
      throw new Error('Elements has not been loaded');
    }
   }
    return this.addresssElement;
  }
   createOrUpdatePaymentIntent(){
    const cart=this.cartSer.cart();
    if(!cart) throw new Error('Problem with cart');
    return this.http.post<Cart>(
  this.baseUrl + 'Payment/CartId',
  {},
  {
    params: { CartId: cart.id }
  }
).pipe(
      map(cart=>{
        this.cartSer.setCart(cart);
        return cart;
      })
    );

   }

     disposeElements(){
    this.elements=undefined;
    this.addresssElement=undefined;
  }
}
