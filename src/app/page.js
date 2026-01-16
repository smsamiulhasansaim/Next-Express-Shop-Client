'use client';
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  FaRocket, 
  FaShieldAlt, 
  FaHeadset, 
  FaShoppingBag,
  FaStar,
  FaTruck,
  FaCreditCard,
  FaUserFriends,
  FaHeart,
  FaGift,
  FaArrowRight,
  FaCheck,
  FaEnvelope,
  FaQuoteLeft,
  FaQuoteRight,
  FaShoppingCart,
  FaBoxOpen
} from "react-icons/fa";

export default function Home() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Tech Enthusiast",
      comment: "The product quality and delivery speed exceeded my expectations!",
      rating: 5,
      avatar: "👩‍💼"
    },
    {
      name: "Michael Chen",
      role: "Business Owner",
      comment: "Best customer service I've ever experienced. Highly recommended!",
      rating: 5,
      avatar: "👨‍💼"
    },
    {
      name: "Emma Wilson",
      role: "Fashion Blogger",
      comment: "Great variety and amazing deals. My go-to shopping destination!",
      rating: 4,
      avatar: "👩‍🎨"
    }
  ];

  const faqs = [
    {
      question: "Do you ship internationally?",
      answer: "Yes! We ship to over 100 countries worldwide with competitive shipping rates."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day hassle-free return policy for all products in original condition."
    },
    {
      question: "How secure is my payment information?",
      answer: "We use 256-bit SSL encryption and never store your payment details. All transactions are PCI-DSS compliant."
    },
    {
      question: "How long does delivery take?",
      answer: "Standard delivery takes 3-5 business days. Express shipping is available for 1-2 day delivery."
    }
  ];

  const features = [
    {
      icon: <FaTruck />,
      title: "Fast Delivery",
      description: "Free 2-3 day shipping on orders over $50",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure Payment",
      description: "256-bit SSL encryption for safe transactions",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      description: "Round-the-clock customer service",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <FaGift />,
      title: "Easy Returns",
      description: "30-day hassle-free return policy",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div className="space-y-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 opacity-90"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2070')] bg-cover bg-center mix-blend-overlay"></div>
        
        <div className="relative container mx-auto px-4 py-24 md:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Discover Amazing
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                Products & Deals
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 mb-10 max-w-3xl mx-auto">
              Experience premium shopping with the best quality products at unbeatable prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/items" 
                className="group bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <FaShoppingBag />
                Start Shopping
                <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link 
                href="/items/add" 
                className="group bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-purple-600 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <FaBoxOpen />
                Sell Products
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <div className="absolute bottom-10 left-10 animate-bounce">
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
            <FaShoppingCart className="text-white text-2xl" />
          </div>
        </div>
        <div className="absolute top-10 right-10 animate-pulse">
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
            <FaGift className="text-white text-2xl" />
          </div>
        </div>
      </section>

      {/* 2. Features */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Why Shop With <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Us?</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We're committed to providing the best shopping experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.color} mb-6 group-hover:scale-110 transition-transform`}>
                <div className="text-white text-2xl">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Stats */}
      <section className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-3xl p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-5xl font-bold text-purple-600 mb-2">5K+</div>
              <div className="text-gray-700 font-semibold">Happy Customers</div>
              <div className="flex justify-center mt-2">
                <FaUserFriends className="text-purple-400" />
              </div>
            </div>
            <div className="p-6">
              <div className="text-5xl font-bold text-pink-600 mb-2">100+</div>
              <div className="text-gray-700 font-semibold">Premium Products</div>
              <div className="flex justify-center mt-2">
                <FaShoppingBag className="text-pink-400" />
              </div>
            </div>
            <div className="p-6">
              <div className="text-5xl font-bold text-blue-600 mb-2">4.8</div>
              <div className="text-gray-700 font-semibold">Average Rating</div>
              <div className="flex justify-center gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
            </div>
            <div className="p-6">
              <div className="text-5xl font-bold text-green-600 mb-2">24/7</div>
              <div className="text-gray-700 font-semibold">Support Available</div>
              <div className="flex justify-center mt-2">
                <FaHeadset className="text-green-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. About Us */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Story</span>
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Since 2020, we've been revolutionizing the online shopping experience. 
              Our mission is to bring you the finest products with unparalleled service.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Premium quality guaranteed",
                "Ethical sourcing practices",
                "Sustainable packaging",
                "Customer-first approach"
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="bg-green-100 p-1 rounded-full">
                    <FaCheck className="text-green-600" />
                  </div>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link 
              href="/about" 
              className="inline-flex items-center gap-2 text-purple-600 font-bold hover:text-purple-800 transition-colors"
            >
              Learn More About Us
              <FaArrowRight />
            </Link>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl h-96 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800"
                alt="Our Team"
                className="w-full h-full object-cover mix-blend-overlay opacity-80"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl">
              <div className="text-3xl font-bold text-purple-600">98%</div>
              <div className="text-gray-600">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Customers Say</span>
          </h2>
          <p className="text-gray-600 text-lg">Real stories from real customers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className={`${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`} />
                ))}
              </div>
              <div className="relative">
                <FaQuoteLeft className="text-gray-300 text-xl mb-2" />
                <p className="text-gray-700 italic pl-6">{testimonial.comment}</p>
                <FaQuoteRight className="text-gray-300 text-xl mt-2 ml-auto" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Questions</span>
          </h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details 
                key={index} 
                className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all"
              >
                <summary className="p-6 cursor-pointer list-none flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-800 group-open:text-purple-600">
                    {faq.question}
                  </span>
                  <div className="text-purple-600 group-open:rotate-180 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </summary>
                <div className="px-6 pb-6 pt-2 border-t border-gray-100">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Newsletter */}
      <section className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-3xl p-12 text-center relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full"></div>
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Never Miss a Deal!
            </h2>
            <p className="text-purple-100 mb-8 text-lg">
              Subscribe to our newsletter and get 15% off your first order
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <div className="flex-1 relative">
                <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="w-full pl-12 pr-4 py-4 rounded-full outline-none text-gray-800"
                  required
                />
              </div>
              <button 
                type="submit"
                className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <FaEnvelope />
                Subscribe Now
              </button>
            </form>
            
            <p className="text-purple-200 text-sm mt-4">
              By subscribing, you agree to our Privacy Policy
            </p>
          </div>
        </div>
      </section>

      {/* 8. CTA Banner */}
      <section className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Start Shopping?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us for their shopping needs
          </p>
          <Link 
            href="/items" 
            className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <FaShoppingCart />
            Explore All Products
            <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}