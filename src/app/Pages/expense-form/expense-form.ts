import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ReactiveFormsModule, Validators, FormGroup, FormControl, FormBuilder } from '@angular/forms';
import { validate } from '@angular/forms/signals';
import { ExpenseService } from '../../services/expense-service';
import { ExpenseModel } from '../../models/expense-model';
import { ExpenseDataType } from '../../Expense';

@Component({
  selector: 'app-expense-form',
  imports: [ReactiveFormsModule],
  templateUrl: './expense-form.html',
  styleUrl: './expense-form.css',
})
export class ExpenseForm implements OnInit{

  expenseForm:FormGroup;

  constructor(private fb: FormBuilder, private expenseService:ExpenseService){

    this.expenseForm = this.fb.group({
      id: crypto.randomUUID(),
      date: ['', Validators.required],
      title: ['', Validators.required],
      category: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(1)]],
      type: ['', Validators.required]
    });

  }



  ngOnInit(): void {
  }

  addExpense():void{
    if(this.expenseForm.invalid){
      this.expenseForm.markAllAsTouched();
      return;
    }
    
    const expenses:ExpenseDataType = {
      id:this.expenseForm.value.id,
      date: this.expenseForm.value.date,
      title:this.expenseForm.value.title,
      category: this.expenseForm.value.category,
      amount: this.expenseForm.value.amount,
      type: this.expenseForm.value.type
    };

    this.expenseService.addExpense(expenses);

    console.log("Expenses Added: ", expenses);

    this.expenseForm.reset({
      type: this.expenseForm.value.type
    });
  }

  //Getters for Validation
  get title(){
    return this.expenseForm.get('title');
  }

  get date(){
    return this.expenseForm.get('date');
  }

  get category(){
    return this.expenseForm.get('category');
  }

  get amount(){
    return this.expenseForm.get('amount');
  }

  get type(){
    return this.expenseForm.get('type');
  }

}