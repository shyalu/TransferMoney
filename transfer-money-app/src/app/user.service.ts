import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UpdateBalanceDTO } from './UpdateBalanceDTO.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'https://localhost:7065/api/UserAccount';
  
  constructor(private http: HttpClient) {}
  
  getUserDetails(userId: number){
      return this.http.get(`${this.apiUrl}/${userId}`);
    }


  updateBackendBalance(userId: number, updateBalanceModel: UpdateBalanceDTO): Observable<UpdateBalanceDTO> {
      return this.http.patch<UpdateBalanceDTO>(`${this.apiUrl}/${userId}`, updateBalanceModel);
    }
}
