"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import { 
  FaPlusCircle, 
  FaUpload, 
  FaImage, 
  FaDollarSign, 
  FaTag,
  FaList,
  FaSave,
  FaArrowLeft,
  FaBox,
  FaPercentage,
  FaLayerGroup
} from "react-icons/fa";

export default function AddItem() {
  const router = useRouter();
  const [form, setForm] = useState({ 
    name: "", 
    description: "", 
    price: "",
    category: "electronics",
    stock: "",
    discount: "",
    image: ""
  });
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  const categories = [
    { value: "electronics", label: "Electronics", icon: "📱" },
    { value: "fashion", label: "Fashion", icon: "👕" },
    { value: "home", label: "Home & Garden", icon: "🏠" },
    { value: "sports", label: "Sports", icon: "⚽" },
    { value: "books", label: "Books", icon: "📚" },
    { value: "beauty", label: "Beauty", icon: "💄" },
    { value: "toys", label: "Toys", icon: "🎮" },
    { value: "food", label: "Food & Beverages", icon: "🍎" }
  ];

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setForm({...form, image: reader.result});
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validation
    if (!form.name || !form.price) {
      toast.error("Please fill in all required fields!");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("https://next-express-shop-server.vercel.app/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: parseFloat(form.price),
          stock: parseInt(form.stock) || 0,
          discount: parseInt(form.discount) || 0
        }),
      });

      if (res.ok) {
        toast.success("🎉 Product Added Successfully!");
        setTimeout(() => {
          router.push("/items");
          router.refresh();
        }, 1500);
      } else {
        const errorData = await res.json();
        toast.error(`Failed: ${errorData.message || "Please try again"}`);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Network error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (form.name || form.description || form.price) {
      if (confirm("Are you sure? Unsaved changes will be lost.")) {
        router.push("/items");
      }
    } else {
      router.push("/items");
    }
  };

  return (
    <>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            iconTheme: {
              primary: '#10B981',
              secondary: '#fff',
            },
          },
        }}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={handleCancel}
                className="p-2 rounded-full hover:bg-white shadow-sm transition-all"
              >
                <FaArrowLeft className="text-gray-600" />
              </button>
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-3 rounded-xl">
                  <FaPlusCircle className="text-2xl text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">Add New Product</h1>
                  <p className="text-gray-600">Fill in the details below to add a new product</p>
                </div>
              </div>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-8">
              {["Basic Info", "Pricing", "Media", "Review"].map((step, index) => (
                <div key={step} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${index === 0 ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                    {index + 1}
                  </div>
                  <span className="ml-2 font-medium hidden sm:inline">{step}</span>
                  {index < 3 && <div className="w-12 h-1 bg-gray-200 mx-2"></div>}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <form onSubmit={handleSubmit} className="p-6 md:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Product Name */}
                  <div className="group">
                    <label className="flex items-center gap-2 text-lg font-semibold mb-3 text-gray-700">
                      <FaTag className="text-purple-500" />
                      Product Name *
                    </label>
                    <div className="relative">
                      <FaBox className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input 
                        type="text" 
                        required 
                        placeholder="Enter product name"
                        value={form.name}
                        onChange={(e) => setForm({...form, name: e.target.value})}
                        className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Category */}
                  <div className="group">
                    <label className="flex items-center gap-2 text-lg font-semibold mb-3 text-gray-700">
                      <FaLayerGroup className="text-blue-500" />
                      Category *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {categories.map((cat) => (
                        <button
                          key={cat.value}
                          type="button"
                          onClick={() => setForm({...form, category: cat.value})}
                          className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all ${form.category === cat.value ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-gray-300'}`}
                        >
                          <span className="text-2xl mb-2">{cat.icon}</span>
                          <span className="text-sm font-medium">{cat.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price and Stock */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="group">
                      <label className="flex items-center gap-2 text-lg font-semibold mb-3 text-gray-700">
                        <FaDollarSign className="text-green-500" />
                        Price ($) *
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                        <input 
                          type="number" 
                          required 
                          min="0"
                          step="0.01"
                          placeholder="0.00"
                          value={form.price}
                          onChange={(e) => setForm({...form, price: e.target.value})}
                          className="w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="group">
                      <label className="flex items-center gap-2 text-lg font-semibold mb-3 text-gray-700">
                        <FaBox className="text-orange-500" />
                        Stock Quantity
                      </label>
                      <input 
                        type="number" 
                        min="0"
                        placeholder="Available quantity"
                        value={form.stock}
                        onChange={(e) => setForm({...form, stock: e.target.value})}
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Discount */}
                  <div className="group">
                    <label className="flex items-center gap-2 text-lg font-semibold mb-3 text-gray-700">
                      <FaPercentage className="text-red-500" />
                      Discount (%)
                    </label>
                    <div className="flex items-center gap-4">
                      <input 
                        type="range" 
                        min="0" 
                        max="90" 
                        value={form.discount}
                        onChange={(e) => setForm({...form, discount: e.target.value})}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="w-20 text-center">
                        <span className="text-2xl font-bold text-purple-600">{form.discount || 0}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Image Upload */}
                  <div className="group">
                    <label className="flex items-center gap-2 text-lg font-semibold mb-3 text-gray-700">
                      <FaImage className="text-pink-500" />
                      Product Image
                    </label>
                    <div 
                      onClick={() => document.getElementById('image-upload').click()}
                      className="border-3 border-dashed border-gray-300 rounded-2xl p-8 text-center cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-all group relative overflow-hidden"
                    >
                      <input 
                        id="image-upload"
                        type="file" 
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                      
                      {imagePreview ? (
                        <div className="relative">
                          <img 
                            src={imagePreview} 
                            alt="Preview" 
                            className="w-full h-48 object-cover rounded-lg mb-4"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setImagePreview("");
                              setForm({...form, image: ""});
                            }}
                            className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                          >
                            ×
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="text-6xl text-gray-400 mb-4">
                            <FaUpload />
                          </div>
                          <p className="text-gray-600 mb-2 font-medium">
                            Click to upload product image
                          </p>
                          <p className="text-gray-500 text-sm">
                            PNG, JPG, WEBP up to 5MB
                          </p>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="group">
                    <label className="flex items-center gap-2 text-lg font-semibold mb-3 text-gray-700">
                      <FaList className="text-indigo-500" />
                      Description *
                    </label>
                    <textarea 
                      required 
                      rows="6"
                      placeholder="Describe your product in detail..."
                      value={form.description}
                      onChange={(e) => setForm({...form, description: e.target.value})}
                      className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all resize-none"
                    />
                    <div className="text-right text-sm text-gray-500 mt-1">
                      {form.description.length}/500 characters
                    </div>
                  </div>

                  {/* Preview Card */}
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-xl border">
                    <h3 className="font-bold text-gray-700 mb-3">Preview</h3>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gray-300 rounded-lg overflow-hidden">
                        {imagePreview ? (
                          <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                            <FaImage className="text-gray-400" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold truncate">{form.name || "Product Name"}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-lg font-bold text-purple-600">
                            ${form.price ? parseFloat(form.price).toFixed(2) : "0.00"}
                          </span>
                          {form.discount > 0 && (
                            <>
                              <span className="text-sm text-gray-400 line-through">
                                ${(parseFloat(form.price) * (1 + parseFloat(form.discount)/100)).toFixed(2)}
                              </span>
                              <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
                                -{form.discount}%
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all flex-1"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={loading}
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold rounded-xl hover:shadow-xl hover:from-purple-700 hover:to-pink-600 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 flex-1"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Creating Product...
                    </>
                  ) : (
                    <>
                      <FaSave />
                      Create Product
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Help Text */}
          <div className="mt-6 text-center text-gray-500 text-sm">
            <p>All fields marked with * are required. Products will be reviewed before publishing.</p>
          </div>
        </div>
      </div>
    </>
  );
}