import ProductCard from './ProductCard'

export default function ProductGrid({ products }) {
  if (!products.length) return null

  return (
    <ul className="product-grid">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}
