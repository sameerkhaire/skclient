import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { CartItem } from '../../Classes/Cart';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-order-summary',
  standalone: true,
  imports: [CurrencyPipe, CommonModule, RouterLink],
  templateUrl: './order-summary.component.html',
  styleUrl: './order-summary.component.css'
})
export class OrderSummaryComponent {
route = inject(Router);
@Input() items:CartItem[]=[];
discount=3;
deliveryFee=20;
calculateTotal() {
  return (this.items ?? []).reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
}
private router = inject(Router);

  goToCheckout() {
    this.router.navigate(['/checkout']);
  }

}
