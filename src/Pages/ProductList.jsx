import React from 'react'
import SearchFilter from '../Components/SearchFilter'
import CategoryFilter from '../Components/CategoryFilter'
import ProductCard from '../Components/ProductCard'
import { useCart } from '../Context/CartContext'

const ProductList = () => {
  const[ searchTerm, setSearchTerm] = React.useState('');
  const[ selectedCategory, setSelectedCategory] = React.useState('All');
  const{Products}=useCart();
  const filteredProducts = Products.filter((product) => {
    const matchesSearchTerm = product.name.toLowerCase().includes(searchTerm.toLowerCase())|| product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearchTerm && matchesCategory;
  });
  return (
    <div className='container mx-auto px-4 md:px-8 pt-8'>
      
    <SearchFilter  searchTerm ={searchTerm}  setSearchTerm={setSearchTerm}/>
    <CategoryFilter selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
    <h2 className='text-2xl font-bold mx-auto px-6 md:px-6 mt-4 pb-4'>Featured Gears ({Products.length} items)</h2>
    <div className='grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-center items-center'>
      {filteredProducts.map((product, index) => (
        <ProductCard key={index} product={product} />
      ))}
    </div>

    </div>
  
  )
}

export default ProductList