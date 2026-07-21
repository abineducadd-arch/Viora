import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AnnouncementBar from '../../layout/AnnouncementBar';
import Footer from '../../layout/Footer';
import Image from '../../components/Image';
import EtherealEternity01 from '../../assets/products/ethereal-eternity-01.webp';

const SignupPage = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    const result = signup(`${form.firstName} ${form.lastName}`, form.email, form.password);
    setLoading(false);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
  };

  return (
    <>
      <Helmet><title>Create Account | Viora</title></Helmet>
      <AnnouncementBar />
      <div className="min-h-screen bg-ivory flex">
        {/* Left: Editorial Image */}
        <div className="hidden lg:block lg:w-1/2 relative">
          <Image src={EtherealEternity01} alt="Signup Image" className="w-full h-full object-cover" />
        </div>

        {/* Right: Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16">
          <Link to="/" className="text-2xl font-serif tracking-[0.2em] mb-16 block hover:text-gold transition-colors">
            VIORA
          </Link>

          <div className="max-w-sm w-full">
            <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-4">Join Us</h4>
            <h1 className="font-serif text-4xl font-light mb-10">Create Account</h1>

            {error && (
              <div className="mb-6 p-4 border border-red-200 bg-red-50 text-red-600 text-sm">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-espresso/60 block mb-2">First Name</label>
                  <input type="text" value={form.firstName} onChange={update('firstName')} required
                    className="w-full border border-espresso/20 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-espresso transition-colors"
                    placeholder="Alexandra" />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-espresso/60 block mb-2">Last Name</label>
                  <input type="text" value={form.lastName} onChange={update('lastName')} required
                    className="w-full border border-espresso/20 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-espresso transition-colors"
                    placeholder="Fontaine" />
                </div>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-espresso/60 block mb-2">Email Address</label>
                <input type="email" value={form.email} onChange={update('email')} required
                  className="w-full border border-espresso/20 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-espresso transition-colors"
                  placeholder="your@email.com" />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-espresso/60 block mb-2">Password</label>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} value={form.password} onChange={update('password')} required
                    className="w-full border border-espresso/20 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-espresso transition-colors pr-12"
                    placeholder="Min. 6 characters" />
                  <button type="button" onClick={() => setShowPass(v => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-espresso/40 hover:text-espresso">
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-espresso/60 block mb-2">Confirm Password</label>
                <input type="password" value={form.confirm} onChange={update('confirm')} required
                  className="w-full border border-espresso/20 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-espresso transition-colors"
                  placeholder="Repeat password" />
              </div>
              <button type="submit" disabled={loading}
                className="w-full py-4 bg-espresso text-ivory text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors duration-300 disabled:opacity-50 mt-2">
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            <p className="text-sm text-espresso/50 mt-8 text-center">
              Already have an account?{' '}
              <Link to="/login" className="text-espresso hover:text-gold transition-colors font-semibold">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SignupPage;
