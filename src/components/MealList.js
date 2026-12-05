import Meal from './Meal';

function MealList(props)
{
	return (
		<div className="category-list">
			{
				props.meals.map
				(
					meal =>
					{
						return <Meal key={meal.idMeal} {...meal} />
					}
				)
			}
		</div>
	)
}
export default MealList;