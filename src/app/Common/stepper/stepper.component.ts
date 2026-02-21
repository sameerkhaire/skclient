import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { StripeService } from '../../Services/stripe.service';
import { StripeAddressElement } from '@stripe/stripe-js';
import { Address } from '../../Classes/User';
import { firstValueFrom } from 'rxjs';
import { AccountService } from '../../Services/account.service';

@Component({
  selector: 'app-stepper',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.css'
})
export class StepperComponent implements OnInit, OnDestroy{
  saveAddress=false;
async toggleSaveAddress($event: Event) {
this.saveAddress = ($event.target as HTMLInputElement).checked;
       if(this.saveAddress){
        const address= await this.getAddressFromStripeAddress();
        address && firstValueFrom(this.accountSer.updateAddress(address));
      }
}
  ngOnDestroy(): void {
    this.stripeService.disposeElements();
  }
  private stripeService=inject(StripeService);
  private accountSer=inject(AccountService);
  addressElemet?:StripeAddressElement;
  async ngOnInit(){
    try{
    this.addressElemet=await this.stripeService.createAddressElement();
    this.addressElemet.mount('#address-element');
    }catch(error:any){
      console.error('Error creating address element:',error);
    }
  }
currentStep = 1;

  next() {
    if (this.currentStep < 4) {
      this.currentStep++;
    }
  }

  previous() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  async setStep(step: number) {
    this.currentStep = step;
  }
  async getAddressFromStripeAddress() :Promise<Address | null>{
    const result = await this.addressElemet?.getValue();
    const address=result?.value.address;
    if(address){
      return {
        line1: address.line1,
        line2: address.line2 || '',
        city: address.city,
        state: address.state,
        country: address.country,
        postalCode: address.postal_code
      };
    }
    return null;
  }

}
