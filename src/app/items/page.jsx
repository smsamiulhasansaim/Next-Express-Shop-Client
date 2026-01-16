
import Link from 'next/link';
import { 
  FaSearch, 
  FaFilter, 
  FaSortAmountDown, 
  FaStar, 
  FaShoppingCart,
  FaEye,
  FaHeart,
  FaTag,
  FaFire,
  FaTimes
} from 'react-icons/fa';

async function getItems() {
  try {
    const res = await fetch('https://next-express-shop-server.vercel.app/api/items', { cache: 'no-store' });
    if (!res.ok) throw new Error("Failed to fetch items");
    return res.json();
  } catch (e) {
    console.error("Error fetching items:", e);
    return [];
  }
}

export default async function ItemsPage() {
  const items = await getItems();
  
  // Sample categories for filter
  const categories = ['All', 'Electronics', 'Fashion', 'Home', 'Sports', 'Books', 'Beauty'];
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Amazing Products</h1>
          <p className="text-xl opacity-90 max-w-2xl">
            Find exactly what you're looking for from our premium collection
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filter Bar */}
        <div className="mb-8 bg-white rounded-2xl shadow-lg p-4 md:p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            
            {/* Search Bar */}
            <div className="flex-1 w-full">
              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                />
              </div>
            </div>

            {/* Filter and Sort */}
            <div className="flex flex-wrap gap-3 w-full lg:w-auto">
              {/* Category Filter */}
              <div className="relative group flex-1 lg:flex-none">
                <button className="flex items-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all w-full lg:w-auto">
                  <FaFilter />
                  <span className="hidden sm:inline">Categories</span>
                  <FaTimes className="ml-2 text-sm" />
                </button>
                <div className="absolute hidden group-hover:block bg-white shadow-2xl rounded-xl p-4 mt-2 min-w-[200px] z-50">
                  {categories.map(cat => (
                    <button key={cat} className="block w-full text-left px-3 py-2 hover:bg-purple-50 rounded-lg mb-1 last:mb-0">
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Button */}
              <button className="flex items-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all flex-1 lg:flex-none">
                <FaSortAmountDown />
                <span className="hidden sm:inline">Sort By</span>
              </button>

              {/* View Toggle */}
              <div className="flex bg-gray-100 p-1 rounded-xl">
                <button className="p-2 rounded-lg bg-white shadow">Grid</button>
                <button className="p-2 rounded-lg hover:bg-white">List</button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            Showing <span className="font-bold text-purple-600">{items.length}</span> products
          </p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1 bg-red-50 text-red-600 px-3 py-1 rounded-full">
              <FaFire /> Hot Deals
            </span>
            <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
              <FaTag /> Sale
            </span>
          </div>
        </div>

        {/* Products Grid */}
        {items.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">😔</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No Products Found</h3>
            <p className="text-gray-500">Check back later for new arrivals!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {/* Load More / Pagination */}
        {items.length > 0 && (
          <div className="mt-12 text-center">
            <button className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
              Load More Products
            </button>
            <div className="flex justify-center gap-2 mt-6">
              {[1, 2, 3, '...', 10].map((num, idx) => (
                <button 
                  key={idx}
                  className={`w-10 h-10 rounded-full ${num === 1 ? 'bg-purple-600 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Features Banner */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl">
            <h3 className="text-xl font-bold mb-2">🚚 Free Shipping</h3>
            <p className="text-gray-600">On orders over $50</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
            <h3 className="text-xl font-bold mb-2">💯 Quality Guarantee</h3>
            <p className="text-gray-600">30-day return policy</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl">
            <h3 className="text-xl font-bold mb-2">🛡️ Secure Payment</h3>
            <p className="text-gray-600">100% secure transactions</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Product Card Component
function ProductCard({ item }) {
  const isSale = Math.random() > 0.7;
  const isNew = Math.random() > 0.5;
  const rating = 4 + Math.random();

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      {/* Product Image Container */}
      <div className="relative overflow-hidden">
        <img 
          src={item.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"} 
          alt={item.name} 
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isSale && (
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              -25% OFF
            </span>
          )}
          {isNew && (
            <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              NEW
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="bg-white p-2 rounded-full shadow hover:bg-gray-100 mb-2">
            <FaHeart className="text-gray-600 hover:text-red-500" />
          </button>
          <button className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
            <FaEye className="text-gray-600 hover:text-blue-500" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        {/* Category */}
        <div className="text-xs text-gray-500 uppercase font-semibold mb-1">
          {item.category || "Electronics"}
        </div>
        
        {/* Name */}
        <h3 className="font-bold text-lg mb-2 group-hover:text-purple-600 transition-colors line-clamp-1">
          {item.name}
        </h3>
        
        {/* Description */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {item.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <FaStar 
              key={i} 
              className={`text-sm ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
            />
          ))}
          <span className="text-gray-500 text-sm ml-1">({Math.floor(Math.random() * 1000)})</span>
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              ${item.price}
            </span>
            {isSale && (
              <span className="text-sm text-gray-500 line-through ml-2">
                ${(item.price * 1.25).toFixed(2)}
              </span>
            )}
          </div>
          
          <div className="flex gap-2">
            <Link 
              href={`/items/${item.id}`}
              className="bg-gray-900 text-white px-4 py-2 rounded-xl hover:bg-black transition-colors flex items-center gap-2"
            >
              <FaEye />
              <span className="hidden sm:inline">View</span>
            </Link>
            <button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-4 py-2 rounded-xl hover:from-purple-700 hover:to-pink-600 transition-all flex items-center gap-2">
              <FaShoppingCart />
              <span className="hidden sm:inline">Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}