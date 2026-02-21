import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccountService } from '../../Services/account.service';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  private fb = inject(FormBuilder);
  private accountSer = inject(AccountService);
  private router = inject(Router);
  private activeRoute = inject(ActivatedRoute);

  returnUrl = '/';

  loginForm!: FormGroup;

  constructor() {
    const url = this.activeRoute.snapshot.queryParams['returnUrl'];
    if (url) this.returnUrl = url;

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    this.accountSer.login(this.loginForm.value).pipe(
      switchMap(() => this.accountSer.getUserInfo())
    ).subscribe({
      next: () => {
        this.router.navigateByUrl(this.returnUrl);
      }
    });
  }
}
