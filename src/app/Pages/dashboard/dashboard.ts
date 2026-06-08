import { Component, OnInit } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
import { ExpenseDataType } from '../../Expense';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard  implements OnInit{
  expenses:ExpenseDataType [] = [];

  constructor(private expenseService: ExpenseService ){}
  
  totalExpense:number=0;
  totalIncome:number=0;
  totalSavings:number=0;
  totalTransaction:number=0;

  ngOnInit():void{
    this.expenseService.getExpenseList()
    .subscribe(expense =>{
      this.expenses = expense

      this.calculateSummary();
    });
  }

  calculateSummary():void{
    this.totalIncome = this.expenseService.getTotalIncome();
    this.totalExpense = this.expenseService.getTotalExpense();
    this.totalSavings = this.expenseService.getBalance();
  }
}
