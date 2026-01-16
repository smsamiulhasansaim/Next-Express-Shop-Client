"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { 
  FaEnvelope, 
  FaLock, 
  FaEye, 
  FaEyeSlash, 
  FaSignInAlt, 
  FaGoogle, 
  FaGithub, 
  FaFacebook,
  FaUserCircle,
  FaShieldAlt,
  FaKey,
  FaExclamationCircle
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showDemoHint, setShowDemoHint] = useState(true);
  
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Demo validation
    if (email === "admin@example.com" && password === "123456") {
      Cookies.set("auth_token", "demo_jwt_token_xyz123", { 
        expires: rememberMe ? 7 : 1, // 7 days if remember me
        secure: true,
        sameSite: 'strict'
      });
      
      Cookies.set("user_email", email, { 
        expires: rememberMe ? 7 : 1,
        secure: true,
        sameSite: 'strict'
      });

      toastSuccess("Login Successful!");
      
      setTimeout(() => {
        router.push("/items");
        router.refresh();
      }, 1500);
    } else {
      setError("Invalid credentials. Use: admin@example.com / 123456");
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    toastInfo(`${provider} login is for demo only`);
  };

  const handleForgotPassword = () => {
    toastInfo("Password reset feature is for demo only");
  };

  const handleSignUp = () => {
    toastInfo("Sign up feature is for demo only");
  };

  const toastSuccess = (message) => {
    // You can integrate react-hot-toast or sweetalert2 here
    alert(`✅ ${message}`); // Temporary
  };

  const toastInfo = (message) => {
    alert(`ℹ️ ${message}`); // Temporary
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-pink-50 p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row">
          {/* Left Side - Login Form */}
          <div className="lg:w-1/2 p-8 md:p-12">
            <div className="max-w-md mx-auto">
              {/* Header */}
              <div className="text-center mb-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl mb-4">
                  <FaUserCircle className="text-4xl text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                  Welcome Back
                </h1>
                <p className="text-gray-600">
                  Sign in to your account to continue
                </p>
              </div>

              {/* Demo Hint */}
              <AnimatePresence>
                {showDemoHint && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200"
                  >
                    <div className="flex items-start gap-3">
                      <FaKey className="text-blue-500 mt-1" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-blue-800 mb-1">
                          Demo Credentials
                        </h3>
                        <p className="text-blue-700 text-sm">
                          Email: <span className="font-mono">admin@example.com</span><br />
                          Password: <span className="font-mono">123456</span>
                        </p>
                      </div>
                      <button 
                        onClick={() => setShowDemoHint(false)}
                        className="text-blue-400 hover:text-blue-600"
                      >
                        &times;
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Error Message */}
              {error && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <FaExclamationCircle className="text-red-500" />
                    <span className="text-red-700">{error}</span>
                  </div>
                </motion.div>
              )}

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-6">
                {/* Email Field */}
                <div className="group">
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                    <FaEnvelope className="text-purple-500" />
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <FaEnvelope className="text-gray-400" />
                    </div>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="group">
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                    <FaLock className="text-purple-500" />
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <FaLock className="text-gray-400" />
                    </div>
                    <input 
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                    />
                    <span className="text-gray-600">Remember me</span>
                  </label>
                  
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-purple-600 hover:text-purple-800 font-medium transition-colors"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Login Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:from-purple-700 hover:to-pink-600 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <>
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Signing In...
                    </>
                  ) : (
                    <>
                      <FaSignInAlt />
                      Sign In
                    </>
                  )}
                </motion.button>
              </form>

              {/* Divider */}
              <div className="flex items-center my-8">
                <div className="flex-1 h-px bg-gray-200"></div>
                <span className="px-4 text-gray-500 text-sm">Or continue with</span>
                <div className="flex-1 h-px bg-gray-200"></div>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <SocialButton 
                  icon={<FaGoogle className="text-red-500" />}
                  label="Google"
                  onClick={() => handleSocialLogin("Google")}
                  color="hover:bg-red-50 border-red-200"
                />
                <SocialButton 
                  icon={<FaGithub className="text-gray-800" />}
                  label="GitHub"
                  onClick={() => handleSocialLogin("GitHub")}
                  color="hover:bg-gray-50 border-gray-200"
                />
                <SocialButton 
                  icon={<FaFacebook className="text-blue-600" />}
                  label="Facebook"
                  onClick={() => handleSocialLogin("Facebook")}
                  color="hover:bg-blue-50 border-blue-200"
                />
              </div>

              {/* Sign Up Link */}
              <div className="text-center">
                <p className="text-gray-600">
                  Don't have an account?{" "}
                  <button
                    onClick={handleSignUp}
                    className="text-purple-600 hover:text-purple-800 font-semibold transition-colors"
                  >
                    Sign up now
                  </button>
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Hero/Info Section */}
          <div className="lg:w-1/2 bg-gradient-to-br from-purple-600 to-pink-500 text-white p-8 md:p-12 flex flex-col justify-center relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-32 -translate-y-32"></div>
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-48 translate-y-48"></div>
            </div>

            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="max-w-md mx-auto"
              >
                <div className="mb-8">
                  <h2 className="text-4xl font-bold mb-4">
                    Experience Premium Shopping
                  </h2>
                  <p className="text-purple-100 text-lg opacity-90">
                    Access exclusive deals, personalized recommendations, and seamless shopping experience.
                  </p>
                </div>

                {/* Features List */}
                <div className="space-y-6 mb-12">
                  <FeatureItem 
                    icon={<FaShieldAlt />}
                    title="Secure & Encrypted"
                    description="Bank-level security for all transactions"
                  />
                  <FeatureItem 
                    icon={<FaUserCircle />}
                    title="Personalized Dashboard"
                    description="Tailored recommendations just for you"
                  />
                  <FeatureItem 
                    icon={<FaKey />}
                    title="Quick Checkout"
                    description="One-click purchases with saved details"
                  />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold">10K+</div>
                    <div className="text-purple-200 text-sm">Happy Customers</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">500+</div>
                    <div className="text-purple-200 text-sm">Premium Products</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">24/7</div>
                    <div className="text-purple-200 text-sm">Support</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Reusable Components
function SocialButton({ icon, label, onClick, color }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center justify-center p-4 border rounded-xl bg-white hover:shadow-md transition-all ${color}`}
    >
      <div className="text-2xl mb-2">
        {icon}
      </div>
      <span className="text-sm font-medium">{label}</span>
    </motion.button>
  );
}

function FeatureItem({ icon, title, description }) {
  return (
    <div className="flex items-start gap-4">
      <div className="bg-white/20 p-3 rounded-xl">
        <div className="text-xl">{icon}</div>
      </div>
      <div>
        <h4 className="font-semibold text-lg mb-1">{title}</h4>
        <p className="text-purple-200 opacity-90">{description}</p>
      </div>
    </div>
  );
}