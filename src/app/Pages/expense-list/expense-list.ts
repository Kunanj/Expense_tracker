import { Component, OnInit } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
import { ExpenseItem } from '../../MyComponents/expense-item/expense-item';
import { ExpenseDataType } from '../../Expense';

@Component({
  selector: 'app-expense-list',
  imports: [ExpenseItem],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
})
export class ExpenseList implements OnInit{
  expenseList:ExpenseDataType[]=[];

  constructor(private expenseService:ExpenseService){}

  ngOnInit(): void {
    this.expenseService.getExpenseList().subscribe(data=>{
      this.expenseList=data;
    });

    console.log("expense-list : ", this.expenseList);
  }

  deleteExpense(id:string):void{
    this.expenseService.deleteExpense(id);
  }

}
