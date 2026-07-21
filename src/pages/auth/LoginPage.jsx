import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AnnouncementBar from '../../layout/AnnouncementBar';
import Footer from '../../layout/Footer';
import Image from '../../components/Image';
import DiamondBand01 from '../../assets/products/diamond-band-01.webp';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = login(email, password, remember);
    setLoading(false);
    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.error);
    }
  };

  return (
    <>
      <Helmet><title>Sign In | Viora</title></Helmet>
      <AnnouncementBar />
      <div className="min-h-screen bg-ivory flex">
        {/* Left: Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16">
          <Link to="/" className="text-2xl font-serif tracking-[0.2em] mb-16 block hover:text-gold transition-colors">
            VIORA
          </Link>

          <div className="max-w-sm w-full">
            <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-4">Welcome Back</h4>
            <h1 className="font-serif text-4xl font-light mb-10">Sign In</h1>

            {error && (
              <div className="mb-6 p-4 border border-red-200 bg-red-50 text-red-600 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-espresso/60 block mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="w-full border border-espresso/20 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-espresso transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-[10px] uppercase tracking-widest text-espresso/60">Password</label>
                  <Link to="/forgot-password" className="text-[10px] uppercase tracking-widest text-espresso/40 hover:text-gold transition-colors">
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="w-full border border-espresso/20 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-espresso transition-colors pr-12"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(v => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-espresso/40 hover:text-espresso transition-colors"
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={e => setRemember(e.target.checked)}
                  className="w-4 h-4 border border-espresso/30 appearance-none checked:bg-espresso checked:border-espresso"
                />
                <span className="text-xs text-espresso/60 uppercase tracking-wider">Remember me</span>
              </label>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-espresso text-ivory text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors duration-300 disabled:opacity-50"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <p className="text-sm text-espresso/50 mt-8 text-center">
              Don't have an account?{' '}
              <Link to="/signup" className="text-espresso hover:text-gold transition-colors font-semibold">
                Create one
              </Link>
            </p>
          </div>
        </div>

        {/* Right: Image */}
        <div className="hidden lg:block lg:w-1/2 relative">
          <Image src={DiamondBand01} alt="Login Image" className="w-full h-full object-cover" />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default LoginPage;
