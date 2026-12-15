import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import MealForm from './Components/MealForm';

function App() {
    const [meals, setMeals] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");

    function handleAddMeal(newMeal) {
        setErrorMessage("");
        setMeals(currentMeals => [...currentMeals, ...newMeal]);
    }

    function handleError(message) {
        setErrorMessage(message);
    }

    return (
        <>
            <MealForm onAddMeal={handleAddMeal} onError={handleError} />
            {errorMessage && <p className="text-danger">{errorMessage}</p>}
        </>
    );
}

export default App;