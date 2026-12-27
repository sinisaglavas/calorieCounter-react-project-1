
function MacroSummary( {totalMacronutrients} ) {

    return (
        <div className="mt-4">
            <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
                <div className="card-header bg-primary-subtle text-primary-emphasis text-center fw-semibold py-3">
                    Macronutrient Summary
                </div>
                <div className="card-body bg-body-tertiary">
                    <div className="d-flex align-items-center justify-content-between bg-white rounded-2 px-3 py-2 mb-2 shadow-sm">
                        <span>
                            Protein:
                        </span>
                        <strong>{Number(totalMacronutrients.protein).toFixed(2)} g</strong>
                    </div>
                    <div className="d-flex align-items-center justify-content-between bg-white rounded-2 px-3 py-2 mb-2 shadow-sm">
                        <span>
                            Carbs:
                        </span>
                        <strong>{Number(totalMacronutrients.carbs).toFixed(2)} g</strong>
                    </div>
                    <div className="d-flex align-items-center justify-content-between bg-white rounded-2 px-3 py-2 mb-2 shadow-sm">
                        <span>
                            Fat:
                        </span>
                        <strong>{Number(totalMacronutrients.fat).toFixed(2)} g</strong>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MacroSummary;