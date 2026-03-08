import { useState } from 'react'
import './App.css'

import products from './data/products'
import useFilteredProducts from './hooks/useFilteredProducts'
import SearchBar from './components/SearchBar'
import ProductList from './components/ProductList'

const App = () => {
	const [searchTerm, setSearchTerm] = useState('')
	const [cartCount, setCartCount] = useState(0)

	const filteredProducts = useFilteredProducts(products, searchTerm)

	return (
		<div className="app">
			<h1>Product Search</h1>

			<div className="toolbar">
				<SearchBar value={searchTerm} onChange={setSearchTerm} />

				<button onClick={() => setCartCount((c) => c + 1)}>
					🛒 Cart ({cartCount})
				</button>
			</div>

			<ProductList products={filteredProducts} />
		</div>
	)
}

export default App
