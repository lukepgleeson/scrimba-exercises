import {useState} from "react"

export default function Main() {
    const [ingredients, setIngredients] = useState(["Chicken", "Oregano", "Tomatoes"])
    const ingredientElements = ingredients.map(ingredient => <li key={ingredient}>{ingredient}</li>)

    function formSubmit(formData ) {
        setIngredients(prevIngredients => [...prevIngredients, formData.get("ingredient")])
    }

    return (
        <main>
            <form action={formSubmit} className="ingredients-form">
                <input type="text" name="ingredient" placeholder="e.g. oregano" className="ingredients-input"/>
                <input type="submit" name="submit" value="+ Add ingredient" className="ingredients-submit"/>
            </form>
            <ul>
                {ingredientElements}
            </ul>
        </main>
    )
}
