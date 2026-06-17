import React from "react"

export default function Main() {

    const [ingredients, setIngredients] = React.useState([])

    const ingredientsListItems = ingredients.map(ingredient => (
        <li key={ingredient}>{ingredient}</li>
    ))

    function AddIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }

    function RenderIngredients() {
      return (
        <>
          <h2>Ingredients on hand:</h2>
          <ul className="ingredients-list" aria-live="polite">{ingredientsListItems}</ul>
        </>
      )

    }

    function RenderRecipePrompt () {
      return (
          <div className="get-recipe-container">
              <div>
                  <h3>Ready for a recipe?</h3>
                  <p>Generate a recipe from your list of ingredients.</p>
              </div>
              <button>Get a recipe</button>
          </div>
      )
  }
    
    /**
     * Challenge:
     * Using conditional rendering, only render the new <section> IF
     * there are ingredients added to the list of ingredients.
     */

    return (
        <main>
          <>
            <form action={AddIngredient} className="add-ingredient-form">
                <input
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button>Add ingredient</button>
            </form>
            <section>
            {ingredientsListItems.length > 0 ? <RenderIngredients /> : null} 
            {ingredientsListItems.length > 3 ? <RenderRecipePrompt /> : null} 
            </section>
          </>
        </main>
    )
}
