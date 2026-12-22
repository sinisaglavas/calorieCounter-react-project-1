
function MealTypeSummary({ mealTypeCalories }) {

    return(
        <div className="mt-4">
            <div className="card shadow-sm">
                <div className="card-header text-center">Daily overview consumed calories per meal type</div>
                <div className="card-body">
                    {mealTypeCalories.map((mealType) => (
                        <div key={mealType.value} className="d-flex justify-content-between border-bottom py-2">
                            <span>{mealType.label} total calories</span>
                            <strong>{mealType.calories} kcal</strong>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default MealTypeSummary;