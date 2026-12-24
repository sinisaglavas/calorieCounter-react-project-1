import { useState } from 'react';

function CaloriesSummary({ totalCalories,  dailyGoal, remainingCalories, percentage, onDailyGoalChange}) {

    const [goalInput, setGoalInput] = useState(dailyGoal);

    const progressWidth = Math.min(percentage, 100);
    const progressColor = percentage >= 100
        ? "bg-danger"
        : percentage >= 75
            ? "bg-warning"
            : "bg-success";

    function handleSubmit(e) {
        e.preventDefault();

        const newGoal = Number(goalInput);

        onDailyGoalChange(newGoal);
    }

    return (
        <div className="card shadow-sm">
            <div className="card-header text-center">Daily overview</div>
            <div className="card-body">
                <div className="d-flex justify-content-between border-bottom py-2">
                    <span>Consumed calories</span>
                    <strong>{totalCalories} kcal</strong>
                </div>

                <div className="d-flex justify-content-between border-bottom py-2">
                    <span>Daily goal</span>
                    <strong>{dailyGoal} kcal</strong>
                </div>

                <div className="d-flex justify-content-between border-bottom py-2">
                    <span>Remaining calories</span>
                    <strong className={remainingCalories < 0 ? "text-danger" : "text-success"}>
                        {remainingCalories} kcal
                    </strong>
                </div>

                <div className="pt-2">
                    <div className="d-flex justify-content-between mb-1">
                        <span>Progress</span>
                        <strong>{percentage}%</strong>
                    </div>
                    <div className="progress rounded-pill shadow-sm" style={{ height: "24px" }}>
                        <div
                            className={`progress-bar ${progressColor} rounded-pill fw-semibold`}
                            role="progressbar"
                            style={{ width: `${progressWidth}%` }}
                            aria-valuenow={progressWidth}
                            aria-valuemin="0"
                            aria-valuemax="100">{percentage}%
                        </div>
                    </div>
                </div>
            </div>
            <div className="card-footer">
                <form onSubmit={handleSubmit} className="m-1">
                    <div className="row">
                        <div className="col-8">
                            <input value={goalInput} onChange={(e) => setGoalInput(e.currentTarget.value)}
                                   className="form-control" type="number"
                                   placeholder="Change Goal"/>
                        </div>
                        <div className="col">
                            <button type="submit" className="form-control btn btn-secondary btn-sm">Save goal</button>
                        </div>
                    </div>

                </form>

            </div>
        </div>
    )
}

export default CaloriesSummary;
