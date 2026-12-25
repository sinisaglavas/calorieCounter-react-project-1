import { useState } from 'react';

function MealForm({ onAddMeal, onError, onResetMeals }) {
    const [meal, setMeal] = useState("");
    const [calories, setCalories] = useState("");
    const [mealType, setMealType] = useState("");

    function handleQuickAdd(quickMeal, quickCalories) {
        setMeal(quickMeal);
        setCalories(quickCalories);
    }

    function addData(e) {
        e.preventDefault();
        if (meal.trim() === "" || calories.trim() === "" || calories <= 0 || mealType === "") {
            onError('The data has not been entered correctly!');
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
                <label htmlFor="meal">Meal</label>
                <input id="meal" className="form-control" type="text" value={meal} onInput={(e) => setMeal(e.currentTarget.value)} />
                <label htmlFor="calories">Calories</label>
                <input id="calories" className="form-control" type="number" value={calories} min="0" onInput={(e) => setCalories(e.currentTarget.value) } />
                <label htmlFor="mealType">Meal Type</label>
                <select id="mealType" className="form-control" value={mealType} onChange={(e) => setMealType(e.currentTarget.value)} >
                    <option value="" disabled>Choose meal...</option>
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                    <option value="snack">Snack</option>
                </select>
                <button className="form-control mt-2 btn btn-secondary" type="submit">Add</button>
            </form>

            <div className="mt-4">
                <p className="mb-2 text-center">Quick add</p>
                <div className="d-flex gap-2">
                    <button className="btn btn-outline-primary w-50" type="button" onClick={() => handleQuickAdd('Apple', '52')}>
                        Apple - 52 kcal
                    </button>
                    <button className="btn btn-outline-warning w-50" type="button" onClick={() => handleQuickAdd('Egg', '78')}>
                        Egg - 78 kcal
                    </button>
                </div>
            </div>

            <button className="form-control mt-4 btn btn-warning" type="button" onClick={onResetMeals}>New day</button>

        </>
    )

}

export default MealForm;
