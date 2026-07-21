import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import AnnouncementBar from '../../layout/AnnouncementBar';
import Footer from '../../layout/Footer';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Helmet><title>Forgot Password | Viora</title></Helmet>
      <AnnouncementBar />
      <div className="min-h-screen bg-ivory flex flex-col justify-center items-center px-4 py-16">
        <Link to="/" className="text-2xl font-serif tracking-[0.2em] mb-16 hover:text-gold transition-colors">
          VIORA
        </Link>
        <div className="max-w-sm w-full">
          <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-4 text-center">Account Recovery</h4>
          <h1 className="font-serif text-4xl font-light mb-4 text-center">Reset Password</h1>

          {submitted ? (
            <div className="text-center mt-8 p-8 border border-espresso/10">
              <p className="font-serif italic text-xl mb-3">Check your inbox.</p>
              <p className="text-sm text-espresso/60 mb-6">If an account with that email exists, we've sent a reset link.</p>
              <Link to="/login" className="text-xs uppercase tracking-widest hover:text-gold transition-colors">
                Return to Sign In
              </Link>
            </div>
          ) : (
            <>
              <p className="text-sm text-espresso/60 mb-8 text-center leading-relaxed">
                Enter the email address associated with your account and we'll send you a reset link.
              </p>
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
                <button
                  type="submit"
                  className="w-full py-4 bg-espresso text-ivory text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors duration-300"
                >
                  Send Reset Link
                </button>
              </form>
              <p className="text-sm text-espresso/50 mt-6 text-center">
                <Link to="/login" className="hover:text-gold transition-colors">Back to Sign In</Link>
              </p>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ForgotPasswordPage;
