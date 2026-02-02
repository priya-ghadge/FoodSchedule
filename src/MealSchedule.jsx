

export default function MealSchedule(props){

console.log(props)
    return(
        < >
        <div>Meal Schedule</div>
        <table>            
            <thead>
                 <tr>
                    <td>Date</td>
                    <td>Name</td>
                </tr>
            </thead>
            <tbody>
                {props.mealData.length > 0 && props.mealData.map((ele) => (
                                    <tr key={ele}>
                    <td>{ele.mealDate.toLocaleDateString()}</td>
                    <td>{ele.userName}</td>
                </tr>
                )
                )}
            </tbody>
        </table>
        </>
    )
}