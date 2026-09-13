import React, { useEffect, useState } from 'react'
import style from './Home.module.css'
import axios from 'axios';
import RecentProducts from '../RecentProducts/RecentProducts';
import Spinner from '../Spinner/Spinner';
import CategoriesSlider from '../categoriesSlider/categoriesSlider';
import MainSlider from '../mainSlider/mainSlider';
import BrandSlider from '../BrandsSlider/BrandsSlider';

export default function Home() {
  const [loading, setLoading] = useState(true); 
  const [products, setProducts] = useState([]);
  const [visibleProducts, setVisibleProducts] = useState(15); 

  async function getRecentProducts() {
    try {
      let { data } = await axios.get('https://ecommerce.routemisr.com/api/v1/products');
      setProducts(data.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
    }
  }

    useEffect(() => {
      getRecentProducts();
    }, [])
    
  const handleShowMore = () => {
    setVisibleProducts(prevVisible => prevVisible + 15); 
  };
    
  return (
    <div className="container mx-auto my-8 px-4">
      <MainSlider />
      
      <CategoriesSlider />

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between my-6 border-b border-gray-100 pb-3">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
            Featured Products
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Explore our curated selection of trending and top-rated items
          </p>
        </div>
        {products.length > 0 && (
          <span className="text-xs sm:text-sm font-semibold text-gray-500 mt-2 sm:mt-0">
            Showing {Math.min(visibleProducts, products.length)} of {products.length} Products
          </span>
        )}
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 my-6">
          {products.slice(0, visibleProducts).map((product) => (
            <RecentProducts
              key={product._id || product.id}
              product={product}
            />
          ))}
        </div>
      )}

      {visibleProducts < products.length && (
        <div className="flex items-center justify-center my-10">
          <button
            onClick={handleShowMore}
            className="px-8 py-3 bg-green-600 hover:bg-green-700 active:scale-95 text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2 text-sm sm:text-base"
          >
            <span>Discover More Products</span>
            <span>&darr;</span>
          </button>
        </div>
      )}
      
      <BrandSlider />
    </div>
  );
}
