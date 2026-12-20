
function MealItem({ meal, deleteMeal }) {
    return(
        <tr>
            <td>{meal.id}</td>
            <td>{meal.name}</td>
            <td>{meal.calories}</td>
            <td>{meal.mealType}</td>
            <td><button onClick={() => deleteMeal(meal.id)}>Delete</button></td>
        </tr>
    )
}

export default MealItem;