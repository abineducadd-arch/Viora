import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { User, MapPin, Heart, ShoppingBag, Package, Settings, LogOut, Edit2, Save, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import PageLayout from '../components/PageLayout';
import Image from '../components/Image';

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'cart', label: 'Cart', icon: ShoppingBag },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const ProfilePage = () => {
  const { user, isAuthenticated, logout, updateProfile } = useAuth();
  const { wishlistItems, moveToCart, removeFromWishlist } = useWishlist();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const defaultTab = searchParams.get('tab') || 'profile';
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: user?.name || '', email: user?.email || '' });

  useEffect(() => {
    if (user) setEditForm({ name: user.name, email: user.email });
  }, [user]);

  if (!isAuthenticated) return <Navigate to="/login" state={{ from: '/profile' }} replace />;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSaveProfile = () => {
    updateProfile({ name: editForm.name, email: editForm.email, avatar: editForm.name.charAt(0).toUpperCase() });
    setEditing(false);
  };

  return (
    <PageLayout>
      <Helmet><title>My Account | Viora</title></Helmet>
      <div className="pt-[140px] lg:pt-[160px] min-h-screen bg-ivory">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 md:py-24">

          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-2">My Account</h4>
              <h1 className="font-serif text-4xl font-light">Welcome, {user?.name?.split(' ')[0]}.</h1>
            </div>
            <div className="w-16 h-16 rounded-full bg-espresso text-ivory text-2xl flex items-center justify-center font-serif">
              {user?.avatar}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <nav className="flex flex-col gap-1">
                {tabs.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    className={`flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-widest font-semibold text-left transition-colors ${
                      activeTab === id ? 'bg-espresso text-ivory' : 'hover:text-gold'
                    }`}
                  >
                    <Icon size={14} /> {label}
                  </button>
                ))}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-widest font-semibold text-left hover:text-gold transition-colors border-t border-espresso/10 mt-2 pt-4 text-espresso/60"
                >
                  <LogOut size={14} /> Sign Out
                </button>
              </nav>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              {/* PROFILE TAB */}
              {activeTab === 'profile' && (
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="font-serif text-2xl">Profile Information</h2>
                    {!editing ? (
                      <button onClick={() => setEditing(true)} className="flex items-center gap-2 text-xs uppercase tracking-widest hover:text-gold transition-colors">
                        <Edit2 size={14} /> Edit
                      </button>
                    ) : (
                      <div className="flex gap-3">
                        <button onClick={handleSaveProfile} className="flex items-center gap-2 text-xs uppercase tracking-widest hover:text-gold transition-colors">
                          <Save size={14} /> Save
                        </button>
                        <button onClick={() => setEditing(false)} className="flex items-center gap-2 text-xs uppercase tracking-widest text-espresso/40 hover:text-espresso transition-colors">
                          <X size={14} /> Cancel
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-espresso/50 block mb-2">Full Name</label>
                      {editing ? (
                        <input value={editForm.name} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))}
                          className="w-full border border-espresso/20 px-4 py-3 text-sm focus:outline-none focus:border-espresso bg-transparent" />
                      ) : (
                        <p className="text-sm py-3 border-b border-espresso/10">{user?.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-espresso/50 block mb-2">Email</label>
                      {editing ? (
                        <input type="email" value={editForm.email} onChange={e => setEditForm(f => ({ ...f, email: e.target.value }))}
                          className="w-full border border-espresso/20 px-4 py-3 text-sm focus:outline-none focus:border-espresso bg-transparent" />
                      ) : (
                        <p className="text-sm py-3 border-b border-espresso/10">{user?.email}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ORDERS TAB */}
              {activeTab === 'orders' && (
                <div>
                  <h2 className="font-serif text-2xl mb-8">Order History</h2>
                  <div className="flex flex-col items-center justify-center py-20 text-center border border-espresso/10">
                    <Package size={48} className="text-espresso/15 mb-6" />
                    <p className="font-serif italic text-2xl text-espresso/40 mb-2">No orders yet.</p>
                    <p className="text-sm text-espresso/40 mb-6">Your order history will appear here.</p>
                    <Link to="/eternity" className="bg-espresso text-ivory px-8 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors">
                      Start Shopping
                    </Link>
                  </div>
                </div>
              )}

              {/* WISHLIST TAB */}
              {activeTab === 'wishlist' && (
                <div>
                  <h2 className="font-serif text-2xl mb-8">Saved Pieces ({wishlistItems.length})</h2>
                  {wishlistItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center border border-espresso/10">
                      <Heart size={48} className="text-espresso/15 mb-6" />
                      <p className="font-serif italic text-2xl text-espresso/40 mb-2">Nothing saved yet.</p>
                      <Link to="/eternity" className="bg-espresso text-ivory px-8 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors mt-4">
                        Explore Collection
                      </Link>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      {wishlistItems.map(product => (
                        <div key={product.id} className="group flex flex-col gap-3">
                          <Link to={`/product/${product.slug}`} className="aspect-square bg-espresso/5 overflow-hidden">
                            <Image src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                          </Link>
                          <div>
                            <Link to={`/product/${product.slug}`}>
                              <h3 className="font-serif hover:text-gold transition-colors">{product.name}</h3>
                            </Link>
                            <p className="text-xs text-espresso/50 mb-3">{product.priceDisplay}</p>
                            <div className="flex gap-2">
                              <button onClick={() => moveToCart(product)} className="flex-1 py-2 bg-espresso text-ivory text-[10px] uppercase tracking-wider hover:bg-gold transition-colors">Add to Cart</button>
                              <button onClick={() => removeFromWishlist(product.id)} className="p-2 border border-espresso/20 hover:border-espresso transition-colors"><X size={12} /></button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* CART TAB */}
              {activeTab === 'cart' && (
                <div>
                  <h2 className="font-serif text-2xl mb-8">Your Cart ({cartItems.length})</h2>
                  {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center border border-espresso/10">
                      <ShoppingBag size={48} className="text-espresso/15 mb-6" />
                      <p className="font-serif italic text-2xl text-espresso/40 mb-2">Your cart is empty.</p>
                      <Link to="/eternity" className="bg-espresso text-ivory px-8 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors mt-4">
                        Explore Collection
                      </Link>
                    </div>
                  ) : (
                    <div>
                      {cartItems.map(item => (
                        <div key={item.key} className="flex gap-4 py-4 border-b border-espresso/10 items-center">
                          <div className="w-16 h-20 shrink-0">
                            <Image src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1">
                            <p className="font-serif">{item.product.name}</p>
                            {item.size && <p className="text-xs text-espresso/50">Size {item.size}</p>}
                            <p className="text-sm">{item.product.priceDisplay} × {item.quantity}</p>
                          </div>
                        </div>
                      ))}
                      <Link to="/cart" className="mt-6 inline-block bg-espresso text-ivory px-8 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors">
                        View Full Cart
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {/* SETTINGS TAB */}
              {activeTab === 'settings' && (
                <div>
                  <h2 className="font-serif text-2xl mb-8">Settings</h2>
                  <div className="border border-espresso/10 p-6">
                    <h3 className="text-xs uppercase tracking-widest font-semibold mb-6">Communication Preferences</h3>
                    <div className="flex items-center justify-between py-4 border-b border-espresso/10">
                      <div>
                        <p className="text-sm font-semibold">Newsletter</p>
                        <p className="text-xs text-espresso/50 mt-1">Receive first looks and private invitations</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-espresso/20 peer-checked:bg-espresso rounded-full transition-colors" />
                        <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-ivory rounded-full shadow transition-transform peer-checked:translate-x-5" />
                      </label>
                    </div>
                    <div className="flex items-center justify-between py-4">
                      <div>
                        <p className="text-sm font-semibold">Order Updates</p>
                        <p className="text-xs text-espresso/50 mt-1">Receive shipping and delivery notifications</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-espresso/20 peer-checked:bg-espresso rounded-full transition-colors" />
                        <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-ivory rounded-full shadow transition-transform peer-checked:translate-x-5" />
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default ProfilePage;
