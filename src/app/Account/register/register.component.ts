import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccountService } from '../../Services/account.service';
import { Router } from '@angular/router';
import { first } from 'rxjs';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
private fb=inject(FormBuilder);
private accountSer=inject(AccountService);
private reouter=inject(Router);
 registerForm!: FormGroup;
constructor() {
   this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  
}
onSubmit(){
  this.accountSer.register(this.registerForm.value).subscribe({
    next:(res)=>{
      if(res!=null){
      this.accountSer.getUserInfo().subscribe();
      this.reouter.navigateByUrl('/');
      }
    }
  });
}
}
