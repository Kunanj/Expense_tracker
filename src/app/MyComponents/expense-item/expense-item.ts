import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ExpenseDataType } from '../../Expense';
@Component({
  selector: 'app-expense-item',
  imports: [],
  templateUrl: './expense-item.html',
  styleUrl: './expense-item.css',
})
export class ExpenseItem{
  @Input() expense!: ExpenseDataType;

  @Output() deleteExpense = new EventEmitter<string>();

  onDelete():void{
    console.log("Expense Id: ", this.expense.id);
    this.deleteExpense.emit(this.expense.id);
  }
}
