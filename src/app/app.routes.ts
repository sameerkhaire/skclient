import { Routes } from '@angular/router';
import { ProductComponent } from './product/product.component';
import { CartComponent } from './cart/cart.component';
import { CheckOutComponent } from './Payment/check-out/check-out.component';
import { LoginComponent } from './Account/login/login.component';
import { RegisterComponent } from './Account/register/register.component';
import { authGuardGuard } from './guards/auth-guard.guard';

export const routes: Routes = [
    {path:'',component:ProductComponent},
    {path:'cart',component:CartComponent,canActivate:[authGuardGuard]},
    {path:'checkout',component:CheckOutComponent,canActivate:[authGuardGuard]},
    {path:'account/login',component:LoginComponent},
    {path:'account/register',component:RegisterComponent}
];
