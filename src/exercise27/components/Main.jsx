import React from "react"
import Recipe from "./Recipe.jsx"
import Ingredients from "./Ingredients.jsx"
import getRecipeFromChefClaude from "../ai.js"

export default function Main() {

    const [ingredients, setIngredients] = React.useState(
        ["all the main spices", "pasta", "ground beef", "tomato paste"]
    )

    const [recipe, setRecipe] = React.useState()

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }

    async function getRecipe() {
      setRecipe(await getRecipeFromChefClaude(ingredients))
    }

    return (
        <main>
            <form action={addIngredient} className="add-ingredient-form">
                <input
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button>Add ingredient</button>
            </form>
            {ingredients.length > 0 && <Ingredients ingredients={ingredients} getRecipe={getRecipe}/>}
            {recipe && <Recipe recipe={recipe}/>}
        </main>
    )
}
