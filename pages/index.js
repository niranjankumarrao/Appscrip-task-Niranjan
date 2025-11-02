import Head from 'next/head'
import Header from '../components/Header'
import Filters from '../components/Filters'
import ProductGrid from '../components/ProductGrid'

export default function Home({ products }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.title,
      url: p.image,
      description: p.description
    }))
  }

  return (
    <>
      <Head>
        <title>Product Listing Page - Niranjan</title>
        <meta name="description" content="Explore our curated collection of products with responsive layout and SEO optimization." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>
      <Header />
      <main className="container">
        <aside className="filters-area">
          <h2>Filters</h2>
          <Filters />
        </aside>
        <section className="products-area">
          <h1>Our Products</h1>
          <ProductGrid products={products} />
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <p>&copy; {new Date().getFullYear()} Niranjan Store. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}

export async function getStaticProps() {
  try {
    const res = await fetch('https://fakestoreapi.com/products')
    const data = await res.json()
    return { props: { products: data } }
  } catch (err) {
    return { props: { products: [] } }
  }
}
