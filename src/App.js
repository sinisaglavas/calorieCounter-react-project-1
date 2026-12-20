import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import MealForm from './Components/MealForm';
import MealList from './Components/MealList';

function App() {
    const [meals, setMeals] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");
    const [dailyGoal, setDailyGoal] = useState(2000);

    function getTotalCalories(meals) {
        const totalCalories = meals.reduce((total, meal) => {
            return total + meal.calories;
        }, 0);

        return (totalCalories);
    }

    function deleteMeal(mealId) {
        setMeals(currentMeals => currentMeals.filter((meal) => meal.id !== mealId))
    }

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
            <MealList totalMeals={meals} deleteMeal={ deleteMeal } />
            {errorMessage && <p className="text-danger">{errorMessage}</p>}
        </>
    );
}

export default App;