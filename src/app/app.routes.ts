import { Routes } from '@angular/router';
import { Dashboard } from './Pages/dashboard/dashboard';
import { ExpenseList } from './Pages/expense-list/expense-list';
import { ExpenseForm } from './Pages/expense-form/expense-form';

export const routes: Routes = [
    {path:"", redirectTo:"dashboard", pathMatch:"full"},
    {path:"dashboard", component:Dashboard},
    {path:"expenses", component:ExpenseList},
    {path:"addExpense", component:ExpenseForm}
];
