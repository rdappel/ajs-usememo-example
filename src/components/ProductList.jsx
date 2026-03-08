const ProductList = ({ products }) => {
	return (
		<>
			<p className="results-count">{products.length} results</p>

			<ul className="product-list">
				{products.map((product) => (
					<li key={product.id} className="product-card">
						<span className="product-name">{product.name}</span>
						<span className="product-price">${product.price}</span>
					</li>
				))}
			</ul>
		</>
	)
}

export default ProductList