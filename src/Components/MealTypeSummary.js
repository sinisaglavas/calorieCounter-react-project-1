
function MealTypeSummary({ mealTypeCalories }) {
    const mealTypeStyles = {
        breakfast: "text-bg-warning",
        lunch: "text-bg-success",
        dinner: "text-bg-primary",
        snack: "text-bg-info",
    };

    return(
        <div className="mt-4">
            <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
                <div className="card-header bg-primary-subtle text-primary-emphasis text-center fw-semibold py-3">
                    Calories by meal type
                </div>
                <div className="card-body bg-body-tertiary">
                    {mealTypeCalories.map((mealType) => (
                        <div key={mealType.value} className="d-flex align-items-center justify-content-between bg-white rounded-2 px-3 py-2 mb-2 shadow-sm">
                            <span className={`badge ${mealTypeStyles[mealType.value]}`}>
                                {mealType.label}
                            </span>
                            <strong>{mealType.calories} kcal</strong>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default MealTypeSummary;
