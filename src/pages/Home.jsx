import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">FRESH IDEAS FOR EVERYDAY COOKING</span>
          <h1>Find your next<br /><em>favorite</em> meal.</h1>
          <p>Explore recipes from around the world, discover new flavors, and bring something delicious to your table.</p>
          <Link to="/recipes" className="button">Explore recipes <span>↗</span></Link>
          <div className="hero-note"><span className="note-dot" /> Simple recipes. Happy kitchens.</div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=85" alt="Colorful fresh meal in a bowl" />
          <div className="image-caption"><span>✳</span><div><b>Made to be shared</b><small>Discover something delicious</small></div></div>
        </div>
      </section>
      <section className="home-bottom">
        <div><span className="eyebrow">YOUR KITCHEN, YOUR ADVENTURE</span><h2>A little inspiration<br />goes a long way.</h2></div>
        <p>Browse meal categories, choose a dish, and follow the ingredients and instructions to make it at home.</p>
        <Link to="/recipes" className="text-link">Browse all recipes ↗</Link>
      </section>
    </div>
  )
}