import Link from 'next/link';
import { 
  FaArrowLeft, 
  FaShoppingCart, 
  FaHeart, 
  FaShareAlt,
  FaStar,
  FaTruck,
  FaShieldAlt,
  FaUndo,
  FaCreditCard,
  FaTag,
  FaCheck,
  FaMinus,
  FaPlus
} from 'react-icons/fa';

async function getItem(id) {
  try {
    const res = await fetch(`https://next-express-shop-server.vercel.app/api/items/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return res.json();
  } catch (e) {
    return null;
  }
}

export default async function ItemDetails({ params }) {
  const { id } = await params;
  const item = await getItem(id);

  if (!item) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center">
        <div className="text-center p-10">
          <div className="text-8xl mb-6">😞</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Item Not Found</h2>
          <p className="text-gray-600 mb-8 max-w-md">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link 
            href="/items" 
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
          >
            <FaArrowLeft />
            Browse All Products
          </Link>
        </div>
      </div>
    );
  }

  // Mock data for additional features
  const rating = 4.5;
  const reviews = 128;
  const inStock = true;
  const isSale = true;
  const originalPrice = item.price * 1.3;
  const features = [
    "High Quality Material",
    "Water Resistant",
    "1 Year Warranty",
    "Free Returns",
    "Eco Friendly"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center text-sm text-gray-600">
            <Link href="/" className="hover:text-purple-600 transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/items" className="hover:text-purple-600 transition-colors">Products</Link>
            <span className="mx-2">/</span>
            <span className="font-semibold text-gray-900 truncate max-w-xs">{item.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link 
            href="/items" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors"
          >
            <FaArrowLeft />
            <span className="font-semibold">Back to Products</span>
          </Link>
        </div>

        {/* Main Product Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            
            {/* Product Images */}
            <div className="p-6 lg:p-8 bg-gray-50">
              <div className="relative">
                {/* Main Image */}
                <div className="rounded-2xl overflow-hidden mb-4">
                  <img 
                    src={item.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"} 
                    alt={item.name} 
                    className="w-full h-auto object-cover aspect-square rounded-2xl"
                  />
                </div>
                
                {/* Sale Badge */}
                {isSale && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-red-500 text-white font-bold px-4 py-2 rounded-full shadow-lg">
                      SALE -25%
                    </span>
                  </div>
                )}

                {/* Image Thumbnails */}
                <div className="flex gap-3 mt-4">
                  {[1, 2, 3, 4].map((num) => (
                    <button 
                      key={num}
                      className="w-20 h-20 rounded-lg overflow-hidden border-2 border-transparent hover:border-purple-500 transition-all"
                    >
                      <img 
                        src={item.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200"} 
                        alt={`${item.name} view ${num}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="p-6 lg:p-8">
              {/* Category & Availability */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
                  {item.category || "Electronics"}
                </span>
                {inStock ? (
                  <span className="inline-flex items-center gap-1 text-green-600 bg-green-50 px-3 py-1 rounded-full">
                    <FaCheck className="text-xs" />
                    In Stock
                  </span>
                ) : (
                  <span className="text-red-600 bg-red-50 px-3 py-1 rounded-full">
                    Out of Stock
                  </span>
                )}
              </div>

              {/* Product Title */}
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {item.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar 
                      key={i} 
                      className={`text-lg ${i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  {rating.toFixed(1)} ({reviews} reviews)
                </span>
                <span className="text-blue-600 font-medium cursor-pointer hover:underline">
                  Write a review
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-4xl lg:text-5xl font-bold text-gray-900">
                    ${item.price.toFixed(2)}
                  </span>
                  {isSale && (
                    <>
                      <span className="text-2xl text-gray-400 line-through">
                        ${originalPrice.toFixed(2)}
                      </span>
                      <span className="text-red-600 font-bold text-lg">
                        Save ${(originalPrice - item.price).toFixed(2)}
                      </span>
                    </>
                  )}
                </div>
                <p className="text-green-600 font-medium mt-2">
                  ✓ Free shipping & returns
                </p>
              </div>

              {/* Product Description */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-3">Description</h3>
                <p className="text-gray-700 leading-relaxed">
                  {item.description || "Premium quality product designed for exceptional performance and durability. Perfect for everyday use with modern features and elegant design."}
                </p>
              </div>

              {/* Key Features */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-3">Key Features</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-gray-700">
                      <FaCheck className="text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity Selector */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">Quantity</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border rounded-full">
                    <button className="p-3 hover:bg-gray-100 rounded-l-full">
                      <FaMinus />
                    </button>
                    <span className="px-6 text-lg font-semibold">1</span>
                    <button className="p-3 hover:bg-gray-100 rounded-r-full">
                      <FaPlus />
                    </button>
                  </div>
                  <div className="text-gray-600">
                    Only <span className="font-bold text-purple-600">12</span> left in stock
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 px-6 rounded-xl font-bold hover:shadow-lg hover:from-purple-700 hover:to-pink-600 transition-all duration-300">
                  <FaShoppingCart />
                  Add to Cart
                </button>
                <button className="flex-1 flex items-center justify-center gap-3 border-2 border-purple-600 text-purple-600 py-4 px-6 rounded-xl font-bold hover:bg-purple-50 transition-all">
                  Buy Now
                </button>
                <div className="flex gap-2">
                  <button className="p-4 border rounded-xl hover:bg-gray-50 transition-colors">
                    <FaHeart className="text-xl text-gray-600 hover:text-red-500" />
                  </button>
                  <button className="p-4 border rounded-xl hover:bg-gray-50 transition-colors">
                    <FaShareAlt className="text-xl text-gray-600 hover:text-blue-500" />
                  </button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t">
                <TrustBadge icon={<FaTruck />} title="Free Shipping" desc="Over $50" />
                <TrustBadge icon={<FaUndo />} title="30-Day Returns" desc="Easy Returns" />
                <TrustBadge icon={<FaShieldAlt />} title="2-Year Warranty" desc="Guaranteed" />
                <TrustBadge icon={<FaCreditCard />} title="Secure Payment" desc="SSL Encrypted" />
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information Sections */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Specifications */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-4">Specifications</h3>
            <div className="space-y-3">
              <SpecRow label="Brand" value="PremiumBrand" />
              <SpecRow label="Model" value="PRO-2024" />
              <SpecRow label="Color" value="Matte Black" />
              <SpecRow label="Weight" value="1.2 kg" />
              <SpecRow label="Dimensions" value="15 x 10 x 5 cm" />
              <SpecRow label="Material" value="Aluminum Alloy" />
            </div>
          </div>

          {/* Shipping Info */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-4">Shipping & Delivery</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="font-medium">Free standard shipping</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div>
                  <span className="font-medium">Express Delivery:</span>
                  <p className="text-sm text-gray-600">1-2 business days</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div>
                  <span className="font-medium">International:</span>
                  <p className="text-sm text-gray-600">5-10 business days</p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Tags */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-4">Product Tags</h3>
            <div className="flex flex-wrap gap-2">
              {["Electronics", "Premium", "Gadget", "Modern", "Tech", "Innovative"].map(tag => (
                <span key={tag} className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-purple-100 hover:text-purple-700 cursor-pointer transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Reusable Components
function TrustBadge({ icon, title, desc }) {
  return (
    <div className="flex flex-col items-center text-center p-3">
      <div className="text-2xl text-purple-600 mb-2">
        {icon}
      </div>
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-gray-600">{desc}</div>
    </div>
  );
}

function SpecRow({ label, value }) {
  return (
    <div className="flex justify-between py-2 border-b border-gray-100 last:border-0">
      <span className="text-gray-600">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}