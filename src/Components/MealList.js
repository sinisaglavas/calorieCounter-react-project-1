import MealItem from "./MealItem";

function MealList({ totalMeals, deleteMeal }) {
    if (totalMeals.length === 0) {
        return (
            <div className="d-flex justify-content-center align-items-center text-center w-100"
                style={{ minHeight: "200px" }}>
                <p className="mb-0 text-secondary">Meals list is empty</p>
            </div>
        )
    }
    return (
        <table className="table mt-1">
            <tbody>
            <tr className="text-center">
                <th>Id</th>
                <th>Name</th>
                <th>Calories</th>
                <th>Protein</th>
                <th>Carbs</th>
                <th>Fat</th>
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
