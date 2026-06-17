import React from "react"

export default function App() {
    /**
     * Challenge: 
     * Create state to track our count value (initial value is 0)
     * Don't forget to replace the hard-coded "0" with your new state
     */
    const [count, setCount] = React.useState(0)

    function onClickMinus(event) {
        event.preventDefault()
        setCount(prevCount => prevCount-1)
    }

    function onClickPlus(event) {
        event.preventDefault()
        setCount(prevCount => prevCount+1)
    }

    const [isGoingOut, setIsGoingOut] = React.useState(true)

    function goingOut() {
        setIsGoingOut(prevIsGoingOut => !prevIsGoingOut)
    }

    return (
        <>
            <main className="container">
                <h1>How many times will Bob say "state" in this section?</h1>
                <div className="counter">
                    <button onClick={onClickMinus} className="minus" aria-label="Decrease count">–</button>
                    <h2 className="count">{count}</h2>
                    <button onClick={onClickPlus} className="plus" aria-label="Increase count">+</button>
                </div>
                <div>
                    <h1 className="title">Do I feel like going out tonight?</h1>
                    <button onClick={goingOut} className="value">{isGoingOut?"Yes":"No"}</button>
                </div>
            </main>
        </>
    )
}
