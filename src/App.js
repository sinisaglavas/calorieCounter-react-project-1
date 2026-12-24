import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import MealForm from './Components/MealForm';
import MealList from './Components/MealList';
import CaloriesSummary from "./Components/CaloriesSummary";
import MealTypeSummary from "./Components/MealTypeSummary";

const mealTypes = [
    { value: "breakfast", label: "Breakfast" },
    { value: "lunch", label: "Lunch" },
    { value: "dinner", label: "Dinner" },
    { value: "snack", label: "Snack" },
];

function App() {
    const [meals, setMeals] = useState([]);
    const [mealError, setMealError] = useState("");
    const [goalError, setGoalError] = useState("");
    const [dailyGoal, setDailyGoal] = useState(2000);

    function resetMeals() {
        setMeals([]);
    }

    function getMealTypeCalories(meals, selectedMealType) {
        let totalMealTypeCalories = 0;
        meals.forEach(meal => {
            if (meal.mealType === selectedMealType) {
                totalMealTypeCalories += meal.calories;
            }
        });

        return totalMealTypeCalories;
    }

    const mealTypeCalories = mealTypes.map((type) => ({
        value: type.value,
        label: type.label,
        calories: getMealTypeCalories(meals, type.value),
    }));

    function handleDailyGoal(newDailyGoal){
        if (newDailyGoal < 500 || newDailyGoal > 5000 || Number.isNaN(newDailyGoal)) {
            handleDailyGoalError('Enter a value from 500 to 5000!');
            return;
        }

        handleDailyGoalError('');

        setDailyGoal(newDailyGoal);
    }

    function getTotalCalories(meals) {
        let totalCalories;
        totalCalories = meals.reduce((total, meal) => {
            return total + meal.calories;
        }, 0);

        return totalCalories;
    }

    function deleteMeal(mealId) {
        setMeals(currentMeals => currentMeals.filter((meal) => meal.id !== mealId))
    }

    function handleAddMeal(newMeal) {
        setMealError("");
        setMeals(currentMeals => [...currentMeals, ...newMeal]);
    }

    function handleMealError(message) {
        setMealError(message);
    }

    function handleDailyGoalError(message) {
        setGoalError(message);
    }

    const totalCalories = getTotalCalories(meals);
    const remainingCalories = dailyGoal - totalCalories;
    const percentage = dailyGoal > 0
        ? Math.round((totalCalories / dailyGoal) * 100) : 0;

    return (
        <>
            <div className="text-center mt-1">
                <h4>Daily Calorie Counter</h4>
                <hr/>
            </div>
            <div className="container">
                <div className="row mt-3">
                    <div className="col-md-8 border-end pe-4">
                        <div className="row">
                            <div className="col-md-4">
                                <div className="text-center"><h6>Meal Form</h6></div>
                                <MealForm onAddMeal={handleAddMeal} onError={handleMealError} onResetMeals={resetMeals}/>
                                {mealError && <p className="text-danger">{mealError}</p>}
                            </div>
                            <div className="col-md">
                                <div className="text-center"><h6>Meal List</h6></div>
                                <MealList totalMeals={meals} deleteMeal={deleteMeal} />
                            </div>
                        </div>
                    </div>
                    <div className="col-md ps-4">
                        <div className="row">
                            <div className="col-md">
                                <div className="text-center"><h6>Meal Statistics</h6></div>
                                <CaloriesSummary totalCalories={totalCalories} dailyGoal={dailyGoal}
                                    remainingCalories={remainingCalories} percentage={percentage} onDailyGoalChange={handleDailyGoal}/>
                                {goalError && <p className="text-danger">{goalError}</p>}
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md">
                                <MealTypeSummary  mealTypeCalories={mealTypeCalories} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
}

export default App;