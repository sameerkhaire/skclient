import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CartSerService } from '../../Services/cart-ser.service';
import { AccountService } from '../../Services/account.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
cartSer=inject(CartSerService);
accountSer=inject(AccountService);
private route=inject(Router);

logout(){
  this.accountSer.logOut().subscribe({
    next:()=>{
      this.accountSer.currentUser.set(null);
      this.route.navigateByUrl('/account/login');
    }
  });
}
}
