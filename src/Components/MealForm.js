import { useState } from 'react';

function MealForm({ onAddMeal, onError }) {
    const [meal, setMeal] = useState("");
    const [calories, setCalories] = useState("");
    const [mealType, setMealType] = useState("");

    function addData(e) {
        e.preventDefault();
        if (meal.trim() === "" || calories.trim() === "" || calories <= 0 || mealType === "") {
            onError('The data has not been entered correctly.');
            return;
        }

        const cleanMeal = meal.trim();

        const id = Date.now();

        const newData = [{
            id: id,
            name: cleanMeal,
            calories: Number(calories),
            mealType: mealType,
        }];

        onAddMeal(newData);

        setMeal("");
        setCalories("");
        setMealType("");
    }

    return(
        <>
            <form onSubmit={addData}>
                <input type="text" value={meal} onInput={(e) => setMeal(e.currentTarget.value)} />
                <input type="number" value={calories} min="0" onInput={(e) => setCalories(e.currentTarget.value) } />
                <select value={mealType} onChange={(e) => setMealType(e.currentTarget.value)} >
                    <option value="" disabled>Choose meal...</option>
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                    <option value="snack">Snack</option>
                </select>
                <button type="submit">Add</button>
            </form>

        </>
    )

}

export default MealForm;