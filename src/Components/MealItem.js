
function MealItem({ meal, deleteMeal }) {
    return(
        <tr className="text-center meal-row">
            <td>{meal.id}</td>
            <td>{meal.name}</td>
            <td>{meal.calories}</td>
            <td>{meal.protein}</td>
            <td>{meal.carbs}</td>
            <td>{meal.fat}</td>
            <td>{meal.mealType}</td>
            <td><button className="btn btn-danger btn-sm" onClick={() => deleteMeal(meal.id)}>Delete</button></td>
        </tr>
    )
}

export default MealItem;
