export default function Filters() {
  return (
    <div className="filters">
      <section>
        <h3>Category</h3>
        <label><input type="checkbox" /> Clothing</label><br/>
        <label><input type="checkbox" /> Accessories</label><br/>
        <label><input type="checkbox" /> Home</label>
      </section>
      <section>
        <h3>Price Range</h3>
        <input type="range" min="0" max="500" />
      </section>
    </div>
  )
}
