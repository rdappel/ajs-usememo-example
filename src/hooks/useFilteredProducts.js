
import { useMemo } from 'react'

import filterProducts from '../utils/filterProducts'

const useFilteredProducts = (products, searchTerm) => {
	return useMemo(() => filterProducts(products, searchTerm), [products, searchTerm])
}
export default useFilteredProducts
