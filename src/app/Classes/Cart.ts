import { nanoid } from 'nanoid';

export type CartType={
    id:string;
    items:CartItem[];
    deliveryMethodId?:number;
    clientSecret?:string;
    paymentIntentId? :string;
}
export type CartItem={
    productId:string;
    productName:string;
    price:number;
    pictureUrl:string;
    quantity:number;
    typeId:string;
    brandId:string;
}

export class Cart implements CartType{
  id=nanoid();
  items: CartItem[]=[];
    deliveryMethodId?:number;
    clientSecret?:string;
    paymentIntentId? :string;
}