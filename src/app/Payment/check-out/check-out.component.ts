import { Component, inject } from '@angular/core';
import { CartSerService } from '../../Services/cart-ser.service';
import { OrderSummaryComponent } from '../../cart/order-summary/order-summary.component';
import { StepperComponent } from '../../Common/stepper/stepper.component';
@Component({
  selector: 'app-check-out',
  standalone: true,
  imports: [OrderSummaryComponent,StepperComponent],
  templateUrl: './check-out.component.html',
  styleUrl: './check-out.component.css'
})
export class CheckOutComponent {
cart=inject(CartSerService);

}
