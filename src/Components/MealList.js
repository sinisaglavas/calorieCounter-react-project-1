import MealItem from "./MealItem";

function MealList({ totalMeals, deleteMeal}) {
    if (totalMeals.length === 0) {
        return <p>Meals list is empty</p>
    }
    return (
        <table>
            <tbody>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Calories</th>
                <th>Meal Type</th>
                <th></th>
            </tr>
            {totalMeals.map(meal => (
                <MealItem key={meal.id} meal={meal} deleteMeal={deleteMeal} />
            ))}
            </tbody>
        </table>
    )
}

export default MealList;