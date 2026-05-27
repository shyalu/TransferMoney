import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { DataService } from '../data.service';
import { CommonModule } from '@angular/common';
import { UserService } from '../user.service';
import { UpdateBalanceDTO } from '../UpdateBalanceDTO.model';
import { SearchPipe } from '../search.pipe';
import { OrderByPipe } from '../orderby.pipe';

@Component({
  selector: 'app-transfermoney',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule, SearchPipe, OrderByPipe],
  templateUrl: './transfermoney.component.html',
  styleUrl: './transfermoney.component.css'
})

export class TransfermoneyComponent implements OnInit {
  transferForm!: FormGroup;
  transactionDetails: any[] = [];
  fromAccountDetails: any;
  maxAllowedBalance = -500.00;
  searchText: string = '';
  sortBy: string = '';
  sortDirection: string = 'asc';
  isPreviewVisible = false;
  formData: any;

  constructor(private fb: FormBuilder, private data:DataService, private userService: UserService) {
    this.transferForm = this.fb.group({
      fromAccount: ['', Validators.required], 
      toAccount: ['', Validators.required],
      amount: [null, Validators.required],
    });
  }

  ngOnInit() {
    // Assuming you have the user's ID, replace 1 with the actual ID
    const userId = 1;

    this.fetchTransactionData();
    this.fetchUserDetails(userId);
  }
 
  onSubmit() {
    if (this.transferForm.valid) {
      this.formData = this.transferForm.value;
      console.log('Form submitted:', this.formData);
      this.isPreviewVisible = true;
    } else {
      console.error('Form has validation errors.');
    }
  }

  fetchTransactionData(){
    this.data.getTransactionData().subscribe(
      (data: any) => {
        console.log(data);
        this.transactionDetails = data;
      },
      (error) => {
        console.error('Error fetching table data:', error);
      }
    );
  }

  fetchUserDetails(userId: number){

    this.userService.getUserDetails(userId).subscribe(
      (userDetails) => {
            console.log(userDetails);
            this.fromAccountDetails = userDetails;
            this.updateFromAccountField(); // Update the form control value
        },
            (error) => {
              console.error('Error fetching user details:', error);
             }
        );
  }

  updateFromAccountField(): void {
    // Concatenate or format the user name and balance and set it in the form control
    const displayNameAndBalance = `${this.fromAccountDetails?.userName} - $${this.fromAccountDetails?.balance}`;
    this.transferForm.get('fromAccount')?.setValue(displayNameAndBalance);
  }

  resetForm(): void {
    // Reset the form to its initial state
    this.transferForm.reset();
    this.updateFromAccountField();
  }
  
  updateBackendBalance(userId: number, updateBalanceModel:UpdateBalanceDTO){
    this.userService.updateBackendBalance(userId, updateBalanceModel)
    .subscribe(
      (data:any) => {
         console.log(data);
         console.log('Backend updated successfully');
     },
     (error) => {
       console.error('Error updating backend:', error);
      }
    );
  }

  sort(field: string): void {
    if (this.sortBy === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = field;
      this.sortDirection = 'asc';
    }
  }

  clearFilter(): void {
    this.searchText = '';
  }

  cancelPreview(): void {
    this.isPreviewVisible = false;
  }

  confirmTransfer(): void {
    if( this.fromAccountDetails.balance > this.maxAllowedBalance){
      // Call the API service to post the data
      this.data.postNewTransactionData(this.formData).subscribe(
       (response) => {
         console.log('API Response:', response);
         alert('Money successfully transferred')

       //Assuming you have the transferred amount
         const transferredAmount = this.transferForm.get('amount')?.value || 0;
       // Update the displayed balance in the form
         this.fromAccountDetails.balance =  this.fromAccountDetails.balance - transferredAmount;
         this.updateFromAccountField();

         const updateBalanceModel: UpdateBalanceDTO = { newBalance: this.fromAccountDetails.balance };
       //Reset the form after submission
          this.resetForm();
      
       //When transfer is successful the new transfer should appear in the transactions list
          this.fetchTransactionData();

       // Update the backend with the new balance
          this.updateBackendBalance(this.fromAccountDetails.userId, updateBalanceModel)
       },
       (error) => {
         console.error('API Error:', error);
       }
     );
   } else {
     console.log('A User should not be able to transfer money beyond a balance of $ -500.00')
     alert('A User should not be able to transfer money beyond a balance of $ -500.00');
     this.resetForm();
   }
    this.isPreviewVisible = false;
  }
}