
function filterProducts(products, searchTerm) {
	// Artificial slow-down — pretend this is a heavy computation
	const start = Date.now()
	while (Date.now() - start < 300) { }

	return products.filter((p) =>
		p.name.toLowerCase().includes(searchTerm.toLowerCase())
	)
}

export default filterProducts
