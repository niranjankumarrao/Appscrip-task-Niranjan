export default function ProductCard({ product }) {
  const seoName = (product.title || 'product').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.jpg'
  return (
    <article className="product-card" role="listitem">
      <div className="product-image">
        <img src={product.image} alt={`Image of ${product.title}`} data-filename={seoName} />
      </div>
      <div className="product-body">
        <h2 className="product-title">{product.title}</h2>
        <p className="product-price">${product.price}</p>
        <p className="product-desc">{product.description.slice(0, 100)}...</p>
        <button className="btn">Add to Cart</button>
      </div>
    </article>
  )
}
