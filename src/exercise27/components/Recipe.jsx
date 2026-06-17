import ReactMarkdown from 'react-markdown'

export default function Recipe(params) {
  return (
    <section className="suggested-recipe-container">
      <div>
        <h1>Chef Claude Recommends</h1>
        <ReactMarkdown>{params.recipe}</ReactMarkdown>
      </div>
    </section>

  )
}
