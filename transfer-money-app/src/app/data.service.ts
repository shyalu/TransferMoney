import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { Transaction } from './transaction.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'https://localhost:7065/api/Transaction';

  constructor(private http: HttpClient) {}

  //Method to get all transactions
  getTransactionData() {
    return this.http.get(this.apiUrl);
  }

  //Method to add new transaction
  postNewTransactionData(data: any){
    return this.http.post(this.apiUrl, data);
      
  }
}
