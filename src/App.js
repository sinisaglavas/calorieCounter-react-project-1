import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import MealForm from './Components/MealForm';
import MealList from './Components/MealList';
import CaloriesSummary from "./Components/CaloriesSummary";
import MealTypeSummary from "./Components/MealTypeSummary";
import mealTypes from "./data/mealTypes";
import MacroSummary from "./Components/MacroSummary";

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

    const mealTypeCalories = mealTypes.map((item) => ({
        type: item.type,
        label: item.label,
        calories: getMealTypeCalories(meals, item.type),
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

    function getTotalMacronutrients(meals) {

        return meals.reduce((total, meal) => {
            return {
                protein: total.protein + (Number(meal.protein) || 0),
                carbs: total.carbs + (Number(meal.carbs) || 0),
                fat: total.fat + Number((meal.fat) || 0),
            };
        }, {protein: 0, carbs: 0, fat: 0});
    }

    const totalMacronutrients = getTotalMacronutrients(meals);
    const totalCalories = getTotalCalories(meals);
    const remainingCalories = dailyGoal - totalCalories;
    const percentage = dailyGoal > 0
        ? Math.round((totalCalories / dailyGoal) * 100) : 0;

    return (
        <div className="app-shell">
            <header className="app-header">
                <div className="container-fluid app-container">
                    <div>
                        <p className="app-eyebrow">DAILY WELLNESS</p>
                        <h1>Calorie Counter</h1>
                        <p className="app-subtitle mb-0">Keep track of your meals and stay on target.</p>
                    </div>
                    <div className="header-badge">
                        <span className="header-badge-dot" />
                        Today&apos;s overview
                    </div>
                </div>
            </header>

            <main className="container-fluid app-container py-4 py-lg-5">
                <div className="row g-4 align-items-start">
                    <div className="col-xl-8">
                        <section className="workspace-panel">
                            <div className="panel-heading">
                                <div>
                                    <p className="section-eyebrow mb-1">MEAL PLANNER</p>
                                    <h2 className="mb-0">Build your day</h2>
                                </div>
                                <span className="meal-count-badge">{meals.length} {meals.length === 1 ? 'meal' : 'meals'}</span>
                            </div>

                            <div className="row g-4 p-3 p-lg-4">
                                <div className="col-lg-4">
                                    <div className="form-panel h-100">
                                        <div className="panel-title-row">
                                            <div className="panel-icon">+</div>
                                            <h3 className="mb-0">Add a meal</h3>
                                        </div>
                                        <MealForm onAddMeal={handleAddMeal} onError={handleMealError} onResetMeals={resetMeals}/>
                                        {mealError && <p className="alert alert-danger py-2 mt-3 mb-0">{mealError}</p>}
                                    </div>
                                </div>

                                <div className="col-lg-8">
                                    <div className="list-panel h-100">
                                        <div className="panel-title-row">
                                            <div className="panel-icon panel-icon-green">✓</div>
                                            <h3 className="mb-0">Today&apos;s meals</h3>
                                        </div>
                                        <MealList totalMeals={meals} deleteMeal={deleteMeal} />
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    <div className="col-xl-4">
                        <aside className="stats-column">
                            <div className="section-heading">
                                <p className="section-eyebrow mb-1">YOUR PROGRESS</p>
                                <h2 className="mb-0">Daily statistics</h2>
                            </div>
                            <CaloriesSummary totalCalories={totalCalories} dailyGoal={dailyGoal}
                                remainingCalories={remainingCalories} percentage={percentage} onDailyGoalChange={handleDailyGoal}/>
                            {goalError && <p className="alert alert-danger py-2 mt-3 mb-0">{goalError}</p>}
                            <MealTypeSummary mealTypeCalories={mealTypeCalories} />
                            <MacroSummary totalMacronutrients={totalMacronutrients}/>
                        </aside>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default App;
