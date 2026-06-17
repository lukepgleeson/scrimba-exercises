import React from "react"

export default function App() {
    const [messages, setMessages] = React.useState([])

    function addMessage(){
        setMessages(prevMessages => [...prevMessages, "a"])
    }

    return (
        <div>
            {
                messages.length === 0 ? <h1>You're all caught up!</h1> : 
                <h1>You have {messages.length} unread message
                        {messages.length > 1 ? "s" : null}</h1>
            }
            <button onClick={addMessage}>Add Message</button>
        </div>
    )
}
