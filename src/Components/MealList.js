import MealItem from "./MealItem";

function MealList({ totalMeals, deleteMeal }) {
    if (totalMeals.length === 0) {
        return (
            <div className="empty-meals d-flex justify-content-center align-items-center text-center w-100">
                <p className="mb-0 text-secondary">Meals list is empty</p>
            </div>
        )
    }
    return (
        <div className="table-responsive">
        <table className="table modern-table mt-1">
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
        </div>
    )
}

export default MealList;
