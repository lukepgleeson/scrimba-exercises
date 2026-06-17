export default function Main() {
    const ingredients = ["Chicken", "Oregano", "Tomatoes"]
    const ingredientElements = ingredients.map(ingredient => <li key={ingredient}>{ingredient}</li>)

    function formSubmit(event) {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        ingredients.push(formData.get("ingredient"))
        console.log(ingredients)
    }

    return (
        <main>
            <form onSubmit={formSubmit} className="ingredients-form">
                <input type="text" name="ingredient" placeholder="e.g. oregano" className="ingredients-input"/>
                <input type="submit" name="submit" value="+ Add ingredient" className="ingredients-submit"/>
            </form>
            <ul>
                {ingredientElements}
            </ul>
        </main>
    )
}
