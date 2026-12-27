import { useState } from 'react';
import foodOptions from "../data/foodOptions";
import mealTypes from "../data/mealTypes";
function MealForm({ onAddMeal, onError, onResetMeals }) {
    const [mealType, setMealType] = useState("");
    const [selectedFoodId, setSelectedFoodId] = useState("");

    function addData(e) {
        e.preventDefault();
        if (selectedFoodId === "" || mealType === "") {
            onError('The data has not been entered correctly!');
            return;
        }

        let selectedFood = foodOptions.find((food) =>
            food.id === Number(selectedFoodId));

        let selectedMealType = mealTypes.find(item =>
            item.type === mealType);

        const id = Date.now();

        const newData = [{
            id: id,
            name: selectedFood.name,
            calories: selectedFood.calories,
            protein: selectedFood.protein,
            carbs: selectedFood.carbs,
            fat: selectedFood.fat,
            mealType: selectedMealType.type,
        }];

        onAddMeal(newData);

        setSelectedFoodId("");
        setMealType("");
    }

    return(
        <>
            <form onSubmit={addData}>
                <label htmlFor="foodOptions">Food Options</label>
                <select id="foodOptions" className="form-control" value={selectedFoodId}
                        onChange={(e) => setSelectedFoodId(e.currentTarget.value)}>
                    <option value="" disabled>Choose food...</option>
                    {foodOptions.map((food) => (
                        <option key={food.id} value={food.id}>
                            {food.name}
                        </option>
                    ))}
                </select>
                <label htmlFor="mealType">Meal Type</label>
                <select id="mealType" className="form-control" value={mealType}
                        onChange={(e) => setMealType(e.currentTarget.value)} >
                    <option value="" disabled>Choose meal...</option>
                    {mealTypes.map((meal) => (
                        <option key={meal.type} value={meal.type}>
                            {meal.label}
                        </option>
                    ))}
                </select>
                <button className="form-control mt-2 btn btn-secondary" type="submit">Add</button>
            </form>

            <button className="form-control mt-4 mb-3 btn btn-warning" type="button" onClick={onResetMeals}>New day</button>

        </>
    )

}

export default MealForm;
