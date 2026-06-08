import { Injectable } from '@angular/core';
import { expensesList } from '../dummy-list-data';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { ExpenseDataType } from '../Expense';
import { ExpenseModel } from '../models/expense-model';

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {

  private expenseSubject = new BehaviorSubject<ExpenseDataType[]>([]);

  expenses$ = this.expenseSubject.asObservable();


  constructor(){
    this.loadExpneses();
  }

  //Get all expenses
  getExpenseList():Observable<ExpenseDataType[]>{
    return this.expenses$;
  }

  //Add Expense
  addExpense(expense:ExpenseDataType){
    const currentExpense = this.expenseSubject.value;

    currentExpense.push(expense);

    this.expenseSubject.next([...currentExpense]);
    this.saveExpenses();
  }

  //Delete Expense
  deleteExpense(id:string):void{
    const updatedExpenses = this.expenseSubject.value.filter(
      expense => expense.id !== id
    );

    this.expenseSubject.next(updatedExpenses);
    this.saveExpenses();
  }

  //Save in local Storage
  private saveExpenses():void{
    localStorage.setItem('expenses', JSON.stringify(this.expenseSubject.value));
  }

  //Load from  local storage
  private loadExpneses():void{
    
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem('expenses');
      if (data) {
        const expenses: ExpenseDataType[] = JSON.parse(data);

        this.expenseSubject.next(expenses);
      }
    }
  }

  //Dashboard Data
  getTotalIncome():number{
    return this.expenseSubject.value
    .filter(expense => expense.type==="income")
    .reduce((sum, expense)=> sum + expense.amount, 0 );
  }

  getTotalExpense():number{
    return this.expenseSubject.value
    .filter(expense => expense.type==="expense")
    .reduce((sum, expense) => sum+expense.amount, 0);
  }

  getBalance():number{
    return this.getTotalIncome() - this.getTotalExpense();
  }
}
