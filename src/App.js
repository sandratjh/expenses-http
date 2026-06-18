import "./App.css";
import NewExpense from "./components/NewExpense/NewExpense";
import Expenses from "./components/Expenses/Expenses";
import { Fragment, useEffect, useState } from "react";
import Error from "./components/UI/Error";

const App = () => {
    const [isFetching, setIsFetching] = useState(false)
    const [expenses, setExpenses] = useState([]);
    const [error, setError] = useState(null)
    const [showError, setShowError] = useState(false)

    useEffect(() => {
        const getExpenses = async () => {
            try{
                const response = await fetch("http://localhost:3005/expenses")
                const responseData = await response.json()
                if(!response.ok){
                    throw new Error('Failed fetching data')
                }
                setExpenses(responseData.expenses)
            } catch (error) {
                setError({
                    title: 'An error occured!',
                    message: 'Failed fetching expenses data'
                })
                setShowError(true)
            }
            setIsFetching(false)
            const response = await fetch("http://localhost:3005/expenses");
            const responseData = await response.json();

            console.log("response.ok:", response.ok);
            console.log("responseData:", responseData);
            console.log("responseData keys:", Object.keys(responseData));
            console.log("responseData:", responseData);
        }
        getExpenses()
        console.log(expenses)
    }, []);

    console.log(error)
    const errorHandler = () => {
        setError(null)
        setShowError(false)
    }

    const addExpenseHandler = async (expense) => {
        try {
            const response = await fetch('http://localhost:3005/expense', {
                method: 'POST',
                body: JSON.stringify(expense),
                headers: {
                    'Content-Type' : 'application/json'
                    }
            })
            const responseData = await response.json()
            if (!response.ok) {
                throw new Error('Failed saving data')
            }
            setExpenses([expense, ...expenses])
        } catch (error) {
            setError({
                title: 'An error occured!',
                message: 'Failed saving expenses data, please try again.'
            })
            setShowError(true)
        }
    };

    return (
        <div className="App">
            { showError && (
                <Error
                    title={error.title}
                    message={error.message}
                    onConfirm={errorHandler}
                />
            )}
            <NewExpense onAddExpense={addExpenseHandler} />
            <Expenses expenses={expenses}
                      isLoading={{isFetching}}/>
        </div>
    );
};

export default App;