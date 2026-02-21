import { computed, inject ,Injectable, signal} from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Cart, CartItem } from '../Classes/Cart';
import { Product } from '../Classes/Product';
import { map } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class CartSerService {
  baseUrl=environment.apiUrl;
  private http=inject(HttpClient);
  private route=inject(Router)
  cart= signal<Cart | null>(null);
  itemCount=computed(()=>{
    const cart=this.cart();
    return cart?.items.reduce((sum,item)=>sum+item.quantity,0)??0;
  })
  constructor() { }
  getCart(id: string){
    return this.http.get<Cart>(this.baseUrl+'cart/'+id).pipe(
      map(cart=>{
        this.cart.set(cart);
        return cart;
      })
    );
  }

  setCart(cart: Cart){
    return this.http.post<Cart>(this.baseUrl+'cart',cart).subscribe({
      next:(cart)=>{
        this.cart.set(cart);
      }
    });
  }
  addItemToCart(item: CartItem | Product, quantity = 1) {
  const cart = this.cart() ?? this.createCart();
  cart.items = this.addOrUpdateItem(cart.items, item, quantity);
  this.setCart(cart);
}

   removeItemFromCart(productId: string, quantity = 1) {
  const cart = this.cart();
  if (!cart) return;

  const index = cart.items.findIndex(i => i.productId === productId);
  if (index === -1) return;

  if (cart.items[index].quantity > quantity) {
    cart.items[index].quantity -= quantity;
  } else {
    cart.items.splice(index, 1);
  }

    this.setCart(cart);
  
}

  deleteCart(id: string, productId: string) {
    return this.http.delete<Cart>(this.baseUrl + 'cart/' + id + '/' + productId);
  }
  private createCart():Cart{
const cart=new Cart();
    localStorage.setItem('cartId',cart.id);
    this.cart.set(cart);
    return cart; 
  }
  private isProduct(item:CartItem|Product):item is Product{
   return (item as Product).id!==undefined;
  }
  private mapProductToCartItem(product:Product,quantity:number):CartItem{
    return{
      productId:product.id!,
      productName:product.productName,
      price:product.unitPrice,
      pictureUrl:product.pictureUrl,
      quantity:0,
      brandId:product.brandId,
      typeId:product.typeId
    }
  }
  private addOrUpdateItem(items:CartItem[],item:CartItem|Product,quantity:number):CartItem[]{
    const cartItem=this.isProduct(item)?this.mapProductToCartItem(item,quantity):item;
    const existingItem=items.find(i=>i.productId===cartItem.productId);
    if(existingItem){
      existingItem.quantity+=quantity;
    }else{
      cartItem.quantity=quantity;
      items.push(cartItem);
    }
    return items;
  }
}
