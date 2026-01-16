'use client';
import Link from 'next/link';
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaHeart,
  FaArrowUp,
  FaCreditCard,
  FaShieldAlt,
  FaTruck,
  FaHeadset
} from 'react-icons/fa';
import { useState, useEffect } from 'react';

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Show scroll button when scrolling down
  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Back to Top Button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-purple-600 to-pink-500 text-white p-3 rounded-full shadow-2xl hover:shadow-lg hover:scale-110 transition-all duration-300 z-50 animate-bounce-slow"
          aria-label="Scroll to top"
        >
          <FaArrowUp />
        </button>
      )}

      {/* Main Footer */}
      <footer className="bg-gradient-to-b from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-2 rounded-lg">
                  <span className="text-2xl font-bold">MS</span>
                </div>
                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-300">
                  Next Express Shop
                </h3>
              </div>
              <p className="text-gray-300">
                Your one-stop destination for premium products. We deliver happiness right to your doorstep.
              </p>
              
              {/* Social Media Links */}
              <div className="flex space-x-4 pt-2">
                <SocialIcon href="#" icon={<FaFacebook />} label="Facebook" />
                <SocialIcon href="#" icon={<FaTwitter />} label="Twitter" />
                <SocialIcon href="#" icon={<FaInstagram />} label="Instagram" />
                <SocialIcon href="#" icon={<FaLinkedin />} label="LinkedIn" />
                <SocialIcon href="#" icon={<FaGithub />} label="GitHub" />
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xl font-semibold mb-4 pb-2 border-b border-gray-700">Quick Links</h4>
              <ul className="space-y-3">
                <FooterLink href="/" label="Home" />
                <FooterLink href="/products" label="All Products" />
                <FooterLink href="/categories" label="Categories" />
                <FooterLink href="/sale" label="Sale Items" />
                <FooterLink href="/new" label="New Arrivals" />
                <FooterLink href="/popular" label="Popular Items" />
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="text-xl font-semibold mb-4 pb-2 border-b border-gray-700">Customer Service</h4>
              <ul className="space-y-3">
                <FooterLink href="/help" label="Help Center" />
                <FooterLink href="/shipping" label="Shipping Info" />
                <FooterLink href="/returns" label="Returns & Exchanges" />
                <FooterLink href="/size-guide" label="Size Guide" />
                <FooterLink href="/contact" label="Contact Us" />
                <FooterLink href="/faq" label="FAQ" />
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-xl font-semibold mb-4 pb-2 border-b border-gray-700">Contact Us</h4>
              <div className="space-y-4">
                <ContactItem 
                  icon={<FaMapMarkerAlt />} 
                  text="123 Shopping Street, E-Commerce City, EC 12345"
                />
                <ContactItem 
                  icon={<FaPhone />} 
                  text="+1 (555) 123-4567"
                  href="tel:+15551234567"
                />
                <ContactItem 
                  icon={<FaEnvelope />} 
                  text="support@myshop.com"
                  href="mailto:support@myshop.com"
                />
              </div>

              {/* Newsletter Subscription */}
              <div className="mt-6">
                <h5 className="font-semibold mb-2">Stay Updated</h5>
                <form className="flex flex-col sm:flex-row gap-2">
                  <input 
                    type="email" 
                    placeholder="Your email" 
                    className="flex-1 px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:border-purple-500 focus:outline-none"
                    required
                  />
                  <button 
                    type="submit"
                    className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 px-4 py-2 rounded-lg font-semibold transition-all duration-300"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Trust Badges / Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-gray-700">
            <TrustBadge 
              icon={<FaShieldAlt />} 
              title="Secure Payment"
              desc="100% Secure"
            />
            <TrustBadge 
              icon={<FaTruck />} 
              title="Free Shipping"
              desc="Over $50"
            />
            <TrustBadge 
              icon={<FaCreditCard />} 
              title="Easy Returns"
              desc="30 Days Return"
            />
            <TrustBadge 
              icon={<FaHeadset />} 
              title="24/7 Support"
              desc="Always Here"
            />
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 pt-6 border-t border-gray-700">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} MyShop. All rights reserved.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <span>•</span>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
                <span>•</span>
                <Link href="/cookies" className="hover:text-white transition-colors">
                  Cookie Policy
                </Link>
                <span>•</span>
                <Link href="/sitemap" className="hover:text-white transition-colors">
                  Sitemap
                </Link>
              </div>
              
              <p className="text-gray-400 text-sm flex items-center gap-1">
                Made with <FaHeart className="text-red-500 animate-pulse" /> by MyShop Team
              </p>
            </div>
            
            {/* Payment Methods */}
            <div className="flex justify-center mt-4">
              <div className="flex space-x-2 text-gray-500">
                <span className="text-sm">Accepted Payments:</span>
                <div className="flex space-x-1">
                  {['Visa', 'MasterCard', 'PayPal', 'ApplePay', 'GooglePay'].map((method, index) => (
                    <span key={index} className="bg-gray-700 px-2 py-1 rounded text-xs">
                      {method}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

// Reusable Components
function SocialIcon({ href, icon, label }) {
  return (
    <a 
      href={href} 
      aria-label={label}
      className="p-2 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-500 hover:scale-110 transition-all duration-300"
      target="_blank"
      rel="noopener noreferrer"
    >
      {icon}
    </a>
  );
}

function FooterLink({ href, label }) {
  return (
    <li>
      <Link 
        href={href} 
        className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300 block"
      >
        {label}
      </Link>
    </li>
  );
}

function ContactItem({ icon, text, href }) {
  const content = (
    <div className="flex items-start gap-3">
      <div className="text-purple-400 mt-1">{icon}</div>
      <span className="text-gray-300">{text}</span>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="hover:text-white transition-colors block">
        {content}
      </a>
    );
  }

  return content;
}

function TrustBadge({ icon, title, desc }) {
  return (
    <div className="flex flex-col items-center p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
      <div className="text-2xl text-purple-400 mb-2">
        {icon}
      </div>
      <h5 className="font-semibold">{title}</h5>
      <p className="text-sm text-gray-400">{desc}</p>
    </div>
  );
}