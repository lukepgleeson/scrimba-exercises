import React from "react"
import avatar from "./images/user.png"
import starFilled from "./images/star-filled.png"
import starEmpty from "./images/star-empty.png"


export default function App() {
    const [contact, setContact] = React.useState({
        firstName: "John",
        lastName: "Doe",
        phone: "+1 (212) 555-1212",
        email: "itsmyrealname@example.com",
        isFavorite: false
    })

    const favDetails = contact.isFavorite ?
        {
            img: starFilled,
            alt: "filled star icon",
            ariaLabel: "Remove from favourites"
        }
        :
        {
            img: starEmpty,
            alt: "empty star icon",
            ariaLabel: "Add to favourites"
        }

    function toggleFavorite() {
        setContact(prevContact => {
            return {...prevContact, isFavorite : !prevContact.isFavorite}
        })
        console.log("Toggle Favorite")
        console.log(contact)
    }

        /**
     * Challenge:
     * Update the following:
     * - aria-pressed should reflect the same value as contact.isFavorite.
     * - aria-label should switch to say "Remove from favorites" if
     *   contact.isFavorite is `true`.
     * - img alt should say "filled star icon" when it is filled.
     */

    return (
        <main>
            <article className="card">
                <img
                    src={avatar}
                    className="avatar"
                    alt="User profile picture of John Doe"
                />
                <div className="info">
                    <button
                        onClick={toggleFavorite}
                        aria-pressed={contact.isFavorite}
                        aria-label={favDetails.ariaLabel}
                        className="favorite-button"
                    >
                    <img
                            src={favDetails.img}
                            alt={favDetails.alt}
                            className="favorite"
                    />
                    </button>
                    <h2 className="name">
                        {contact.firstName + " " + contact.lastName}
                    </h2>
                    <p className="contact">{contact.phone}</p>
                    <p className="contact">{contact.email}</p>
                </div>

            </article>
        </main>
    )
}
