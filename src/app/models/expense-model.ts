export interface ExpenseModel{
    id?:string|undefined|null;
    title?:string|undefined|null;
    date?:string|undefined|null;
    category?:string|undefined|null;
    amount?:number|undefined|null;
    type?: "income" | "expense"|string|undefined|null;
}