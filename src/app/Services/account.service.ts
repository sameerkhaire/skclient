import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { Address, User } from '../Classes/User';
import { map, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  baseUrl=environment.apiUrl;
  private http=inject(HttpClient);
  currentUser= signal<User | null>(null);
  login(values:any){
    let params=new HttpParams();
    params=params.append('useCookies',true);
    return this.http.post<any>(this.baseUrl+'Account/login',values);
  }
  register(values:any){
    return this.http.post<any>(this.baseUrl+'Account/register',values);
  }
  getUserInfo(){
    return this.http.get<User>(this.baseUrl+'Account/user-info').pipe(
      map(user=>{
        this.currentUser.set(user);
        return user;
      })
    )
  }
  logOut(){
    return this.http.post(this.baseUrl+'Account/logOut',{});
  }
  updateAddress(address:Address){
    return this.http.post<Address>(this.baseUrl+'Account/address',address).pipe(
      tap(()=>{
        this.currentUser.update(user=>{
          if(user){
            user.address=address;
          }
          return user;
        })
      })
    );
  }
  getAuthState(){
    return this.http.get<{isAuthenticated:boolean}>(this.baseUrl+'Account/user-info');
  }

  constructor() { }
}
