import { useState } from "react";
import Card from "../UI/Card";
import "./Expenses.css";
import ExpensesFilter from "./ExpensesFilter";
import ExpensesList from "./ExpensesList";

const Expenses = (props) => {
    const [filteredYear, setFilteredYear] = useState("2023");

    const filterChangeHandler = (year) => {
        setFilteredYear(year);
    };

    const filteredExpenses = props.expenses.filter((expense) => {
        const expenseYear = new Date(expense.date).getFullYear().toString();
        return expenseYear === filteredYear;
    });

    return (
        <Card className="expenses">

            <ExpensesFilter
                selected={filteredYear}
                onChangeFilter={filterChangeHandler}
            />

            <ExpensesList expenses={filteredExpenses} />

            {filteredExpenses.length === 0 && (
                <p>No expenses found for selected year.</p>
            )}

        </Card>
    );
};

export default Expenses;