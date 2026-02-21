'use client';
import { useState, useEffect } from 'react';

const API = 'https://backend-734952576929.us-central1.run.app';

const CATEGORIES = [
  { name: 'Plumber', icon: '🔧' },
  { name: 'Baby Sitter', icon: '👶' },
  { name: 'Developer', icon: '💻' },
  { name: 'Home Cleaner', icon: '🧹' },
  { name: 'Teacher', icon: '📚' },
  { name: 'Painter', icon: '🎨' },
  { name: 'Electrician', icon: '⚡' },
  { name: 'Designer', icon: '✏️' },
];

function Stars({ rating }: { rating: number }) {
  return <span className="text-yellow-400">{'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}</span>;
}

function Field({ label, fieldKey, form, setForm, errors, setErrors, type = 'text', placeholder, maxLength }: any) {
  return (
    <div>
      <label className="text-sm font-semibold text-gray-700 block mb-2">{label} <span className="text-red-500">*</span></label>
      <input type={type} placeholder={placeholder} value={form[fieldKey]} maxLength={maxLength}
        onChange={e => { setForm({ ...form, [fieldKey]: e.target.value }); setErrors({ ...errors, [fieldKey]: '' }); }}
        className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors[fieldKey] ? 'border-red-400 bg-red-50' : 'border-gray-200'}`} />
      {errors[fieldKey] && <p className="text-red-500 text-sm mt-1">⚠ {errors[fieldKey]}</p>}
    </div>
  );
}

function Navbar({ setScreen, currentUser, onLogout }: any) {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setScreen(currentUser ? (currentUser.role === 'freelancer' ? 'freelancer-dashboard' : 'home') : 'landing')}>
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">F</div>
          <span className="text-xl font-bold text-gray-900">FreelanceConnect</span>
        </div>
        {currentUser ? (
          <div className="flex items-center gap-4">
            <span className="text-gray-600 font-medium">👋 {currentUser.name}</span>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${currentUser.role === 'freelancer' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
              {currentUser.role === 'freelancer' ? '🔨 Pro' : '👤 User'}
            </span>
            <button onClick={onLogout} className="border border-gray-200 text-gray-600 px-4 py-2 rounded-xl font-medium hover:bg-gray-50 transition">Logout</button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button onClick={() => setScreen('login')} className="text-gray-600 font-medium hover:text-blue-600 transition">Login</button>
            <button onClick={() => setScreen('register')} className="bg-blue-600 text-white px-5 py-2 rounded-xl font-semibold hover:bg-blue-700 transition">Get Started</button>
          </div>
        )}
      </div>
    </nav>
  );
}

function LandingScreen({ setScreen }: any) {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <div className="inline-block bg-yellow-400 text-yellow-900 text-sm font-bold px-4 py-1 rounded-full mb-6">🎉 LIMITED OFFER — 20% off your first booking</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">Find the right expert<br />for any job</h1>
          <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto">Connect with trusted freelancers in your area.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button onClick={() => setScreen('login')} className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 transition">Login</button>
            <button onClick={() => setScreen('register')} className="border-2 border-white text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-blue-600 transition">Create Account</button>
          </div>
          <div className="flex justify-center gap-8 mt-8 text-blue-200 text-sm">
            <span>✓ Verified Professionals</span>
            <span>✓ Secure Payments</span>
            <span>✓ 20% App Discount</span>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">How it works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[{ icon: '🔍', title: 'Search', desc: 'Find the right professional for your needs' }, { icon: '📅', title: 'Book', desc: 'Book directly and get 20% discount' }, { icon: '⭐', title: 'Review', desc: 'Leave a review to help others' }].map(s => (
            <div key={s.title} className="text-center p-8 bg-white rounded-2xl shadow-sm">
              <div className="text-5xl mb-4">{s.icon}</div>
              <h3 className="font-bold text-xl text-gray-900 mb-2">{s.title}</h3>
              <p className="text-gray-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Popular Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map(c => (
              <div key={c.name} className="bg-gray-50 rounded-2xl p-6 flex flex-col items-center gap-3">
                <span className="text-4xl">{c.icon}</span>
                <span className="font-semibold text-gray-700">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LoginScreen({ setScreen, onLogin }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) { setError('Please fill in all fields'); return; }
    setLoading(true);
    try {
      const res = await fetch(`${API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (!res.ok) { setError('Invalid email or password'); setLoading(false); return; }
      const account = await res.json();
      onLogin(account);
    } catch {
      setError('Connection error. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
      <div className="bg-white rounded-2xl shadow-sm p-10 w-full max-w-md">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back</h2>
        <p className="text-gray-500 mb-8">Login to your FreelanceConnect account</p>
        {error && <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4 text-red-600 text-sm">⚠ {error}</div>}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-2">Email</label>
            <input type="email" placeholder="your@email.com" value={email} onChange={e => { setEmail(e.target.value); setError(''); }}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-2">Password</label>
            <input type="password" placeholder="••••••••" value={password} onChange={e => { setPassword(e.target.value); setError(''); }}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>
          <button onClick={handleLogin} disabled={loading}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-50">
            {loading ? 'Logging in...' : 'Login'}
          </button>
          <p className="text-center text-gray-500 text-sm">Don't have an account? <button onClick={() => setScreen('register')} className="text-blue-600 font-semibold hover:underline">Sign up</button></p>
        </div>
      </div>
    </div>
  );
}

function UserHome({ setScreen, setSelected, currentUser }: any) {
  const [freelancers, setFreelancers] = useState<any[]>([]);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/freelancers`)
      .then(r => r.json())
      .then(data => { setFreelancers(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = freelancers.filter(f => {
    const matchCategory = activeCategory === 'All' || f.category === activeCategory;
    const matchQuery = f.name?.toLowerCase().includes(query.toLowerCase()) || f.title?.toLowerCase().includes(query.toLowerCase()) || f.category?.toLowerCase().includes(query.toLowerCase());
    return matchCategory && matchQuery;
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-1">Hello, {currentUser.name} 👋</h1>
          <p className="text-blue-100 mb-6">What service are you looking for today?</p>
          <div className="flex gap-3 max-w-2xl">
            <div className="flex-1 flex items-center gap-3 bg-white rounded-2xl px-5 py-3">
              <span className="text-gray-400">🔍</span>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search professionals..." className="flex-1 text-gray-800 outline-none" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {currentUser.bookings?.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">My Bookings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentUser.bookings.map((b: any, i: number) => (
                <div key={i} className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xl">📅</div>
                  <div className="flex-1">
                    <div className="font-bold text-gray-800">{b.freelancer}</div>
                    <div className="text-gray-500 text-sm">{b.category} · {b.date}</div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${b.status === 'confirmed' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                    {b.status === 'confirmed' ? '✓ Confirmed' : '⏳ Pending'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3 flex-wrap mb-6">
          {['All', ...CATEGORIES.map(c => c.name)].map(c => (
            <button key={c} onClick={() => setActiveCategory(c)}
              className={`px-5 py-2 rounded-full font-medium transition ${activeCategory === c ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'}`}>{c}</button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-16 text-gray-400">
            <div className="text-5xl mb-4">⏳</div>
            <p>Loading professionals...</p>
          </div>
        ) : (
          <>
            <p className="text-gray-500 mb-6">{filtered.length} professionals found</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.length === 0 && (
                <div className="col-span-3 text-center py-16 text-gray-400">
                  <div className="text-5xl mb-4">🔍</div>
                  <p>No professionals found.</p>
                </div>
              )}
              {filtered.map((f: any) => (
                <div key={f.id} onClick={() => { setSelected(f); setScreen('profile'); }}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100 hover:border-blue-200">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">{f.name?.[0]}</div>
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${f.available !== false ? 'bg-green-400' : 'bg-gray-300'}`}></div>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{f.name}</h3>
                      <p className="text-gray-500 text-sm">{f.title || f.category}</p>
                      <p className="text-xs text-gray-400">📍 {f.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mb-3">
                    <Stars rating={f.rating || 5} />
                    <span className="text-sm font-semibold">{f.rating || '5.0'}</span>
                    <span className="text-gray-400 text-sm">({f.reviews || 0})</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{f.description || f.bio}</p>
                  <div className="flex justify-between items-center mb-3">
                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">{f.category}</span>
                    <span className="font-bold text-blue-600">{f.price} DT<span className="text-gray-400 text-sm font-normal">/hr</span></span>
                  </div>
                  <div className={`text-xs font-semibold mb-3 ${f.available !== false ? 'text-green-600' : 'text-gray-400'}`}>
                    {f.available !== false ? '🟢 Available now' : '🔴 Currently unavailable'}
                  </div>
                  <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">Book Now</button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function FreelancerDashboard({ currentUser, setCurrentUser }: any) {
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${API}/bookings/freelancer/${currentUser.id}`)
      .then(r => r.json())
      .then(data => setBookings(data))
      .catch(() => { });
  }, []); const pending = bookings.filter((b: any) => b.status === 'pending');

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-1">Welcome, {currentUser.name} 👋</h1>
          <p className="text-purple-100">Here's your professional dashboard</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[{ label: 'Rating', value: currentUser.rating || '5.0', icon: '⭐' }, { label: 'Reviews', value: currentUser.reviews || 0, icon: '💬' }, { label: 'Category', value: currentUser.category, icon: '🔧' }, { label: 'Pending', value: pending.length, icon: '⏳' }].map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm text-center">
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="font-bold text-2xl text-gray-900">{s.value}</div>
              <div className="text-gray-400 text-sm">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-gray-800 text-lg">Availability Status</h3>
            <p className="text-gray-500 text-sm">Toggle to show clients if you're available</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentUser({ ...currentUser, available: !currentUser.available })}
              className={`relative w-16 h-8 rounded-full transition-colors ${currentUser.available !== false ? 'bg-green-500' : 'bg-gray-300'}`}>
              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow transition-transform ${currentUser.available !== false ? 'translate-x-9' : 'translate-x-1'}`}></div>
            </button>
            <span className={`font-semibold ${currentUser.available !== false ? 'text-green-600' : 'text-gray-400'}`}>
              {currentUser.available !== false ? 'Available' : 'Unavailable'}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h3 className="font-bold text-gray-800 text-lg mb-3">Your Profile</h3>
          <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
            <div>📍 {currentUser.location}</div>
            <div>📞 {currentUser.phone}</div>
            <div>💰 {currentUser.price} DT/hr</div>
            <div>📧 {currentUser.email}</div>
          </div>
          <p className="text-gray-500 mt-3">{currentUser.description || currentUser.bio}</p>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Booking Requests</h2>
        {bookings.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center text-gray-400 shadow-sm">
            <div className="text-5xl mb-3">📅</div>
            <p>No bookings yet. Your schedule is clear!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b: any, i: number) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-lg">{b.user?.[0]}</div>
                <div className="flex-1">
                  <div className="font-bold text-gray-800">{b.user}</div>
                  <div className="text-gray-500 text-sm">📅 {b.date}</div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${b.status === 'confirmed' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                  {b.status === 'confirmed' ? '✓ Confirmed' : '⏳ Pending'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ProfileScreen({ freelancer: f, setScreen, currentUser, onBook }: any) {
  const [booked, setBooked] = useState(false);
  const discountedPrice = (f.price * 0.8).toFixed(0);

  const handleBook = async () => {
    if (onBook) await onBook(f);
    setBooked(true);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <button onClick={() => setScreen('home')} className="text-blue-600 font-medium mb-6 flex items-center gap-2 hover:underline">← Back</button>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-4xl">{f.name?.[0]}</div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{f.name}</h1>
                  <p className="text-gray-500 text-lg">{f.title || f.category}</p>
                  <div className="flex items-center gap-2 mt-2"><Stars rating={f.rating || 5} /><span className="font-semibold">{f.rating || '5.0'}</span><span className="text-gray-400">({f.reviews || 0} reviews)</span></div>
                  <p className="text-gray-400 text-sm mt-1">📍 {f.location}</p>
                  <p className={`text-sm font-semibold mt-1 ${f.available !== false ? 'text-green-600' : 'text-gray-400'}`}>{f.available !== false ? '🟢 Available now' : '🔴 Currently unavailable'}</p>
                </div>
              </div>
              <p className="text-gray-600">{f.description || f.bio}</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Contact Info</h2>
              <div className="space-y-2 text-gray-600">
                <p>📞 {f.phone}</p>
                <p>📧 {f.email}</p>
                <p>📍 {f.location}</p>
                <p>💰 {f.price} DT/hr</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="font-bold text-gray-900 text-lg mb-4">Book {f.name}</h3>
              {!currentUser && <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 mb-4 text-yellow-700 text-sm">⚠ Please login to book</div>}
              {booked ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                  <div className="text-4xl mb-2">🎉</div>
                  <div className="font-bold text-green-700 text-lg">Booking Sent!</div>
                  <div className="text-green-600 text-sm mt-1">You saved {(f.price * 0.2).toFixed(0)} DT/hr</div>
                </div>
              ) : (
                <>
                  <div className="bg-gray-50 rounded-xl p-4 mb-4">
                    <div className="flex justify-between mb-2"><span className="text-gray-600">Original price</span><span className="font-semibold">{f.price} DT/hr</span></div>
                    <div className="flex justify-between mb-2"><span className="text-green-600 font-semibold">App discount</span><span className="text-green-600 font-semibold">- 20%</span></div>
                    <div className="border-t pt-2 flex justify-between"><span className="font-bold">You pay</span><span className="font-bold text-blue-600 text-xl">{discountedPrice} DT/hr</span></div>
                  </div>
                  <button onClick={handleBook} disabled={!currentUser || f.available === false}
                    className={`w-full py-4 rounded-xl font-bold transition mb-3 ${currentUser && f.available !== false ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
                    🎉 Book via App & Save {(f.price * 0.2).toFixed(0)} DT/hr
                  </button>
                  <a href={`tel:${f.phone}`} className="w-full border-2 border-gray-200 py-3 rounded-xl font-semibold text-gray-700 flex items-center justify-center gap-2 hover:bg-gray-50 transition">
                    📞 Call Directly
                  </a>
                </>
              )}
              <div className="mt-4 text-center text-gray-400 text-xs">🛡 Secure booking — money back guarantee</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RegisterScreen({ setScreen }: any) {
  const [role, setRole] = useState<'user' | 'freelancer' | null>(null);
  const [form, setForm] = useState({ name: '', email: '', password: '', category: '', experience: '', price: '', phone: '', location: '', bio: '' });
  const [errors, setErrors] = useState<any>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [message, setMessage] = useState('');

  const validate = () => {
    const newErrors: any = {};
    if (!form.name.trim()) newErrors.name = 'Full Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email format';
    if (!form.password.trim()) newErrors.password = 'Password is required';
    else if (form.password.length < 4) newErrors.password = 'Min 4 characters';
    if (role === 'freelancer') {
      if (!form.category) newErrors.category = 'Please select a category';
      if (!form.experience.trim()) newErrors.experience = 'Required';
      if (!form.price.trim()) newErrors.price = 'Required';
      if (!form.phone.trim()) newErrors.phone = 'Required';
      else if (form.phone.length !== 8) newErrors.phone = 'Must be exactly 8 digits';
      if (!form.location.trim()) newErrors.location = 'Required';
      if (!form.bio.trim()) newErrors.bio = 'Required';
    }
    return newErrors;
  };

  const handleSubmit = async (paymentAccepted = false) => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    if (role === 'freelancer' && !paymentAccepted) { setShowPayment(true); return; }
    setLoading(true);
    try {
      let res;
      if (role === 'freelancer') {
        res = await fetch(`${API}/freelancers`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: form.name, email: form.email, password: form.password, category: form.category, description: form.bio, phone: form.phone, price: Number(form.price), location: form.location })
        });
      } else {
        res = await fetch(`${API}/users/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: form.name, email: form.email, password: form.password, role: 'user' })
        });
      }
      const data = await res.json();
      if (!res.ok) { setMessage(data.detail || 'Error creating account'); setLoading(false); return; }
      setSubmitted(true);
    } catch {
      setMessage('Connection error. Please try again.');
    }
    setLoading(false);
  };

  if (!role) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-12 text-center max-w-lg shadow-sm w-full">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Join FreelanceConnect</h2>
        <p className="text-gray-500 mb-8">How would you like to use the platform?</p>
        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => setRole('user')} className="border-2 border-gray-200 hover:border-blue-400 rounded-2xl p-6 text-center transition">
            <div className="text-4xl mb-3">👤</div>
            <div className="font-bold text-gray-800">I need a service</div>
            <div className="text-gray-400 text-sm mt-1">Find and book professionals</div>
          </button>
          <button onClick={() => setRole('freelancer')} className="border-2 border-gray-200 hover:border-purple-400 rounded-2xl p-6 text-center transition">
            <div className="text-4xl mb-3">🔨</div>
            <div className="font-bold text-gray-800">I am a Professional</div>
            <div className="text-gray-400 text-sm mt-1">Offer your services</div>
          </button>
        </div>
        <p className="text-center text-gray-500 text-sm mt-6">Already have an account? <button onClick={() => setScreen('login')} className="text-blue-600 font-semibold hover:underline">Login</button></p>
      </div>
    </div>
  );

  if (showPayment) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-10 max-w-md w-full shadow-sm text-center">
        <div className="text-5xl mb-4">💳</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Professional Subscription</h2>
        <div className="bg-blue-50 rounded-2xl p-6 mb-6">
          <div className="text-4xl font-bold text-blue-600 mb-1">29 DT<span className="text-lg font-normal text-gray-400">/month</span></div>
          <div className="text-gray-500 text-sm">Profile listing, booking management, priority support</div>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 mb-6 text-yellow-700 text-sm">⚠ Payment integration coming soon. By clicking Accept, you agree to pay 29 DT/month once payments are enabled.</div>
        <button onClick={() => { setShowPayment(false); handleSubmit(true); }} disabled={loading}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition mb-3 disabled:opacity-50">
          {loading ? 'Creating account...' : '✓ Accept & Create Account'}
        </button>
        <button onClick={() => setShowPayment(false)} className="w-full border border-gray-200 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition">Go Back</button>
      </div>
    </div>
  );

  if (submitted) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-12 text-center max-w-md shadow-sm">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Account Created!</h2>
        <p className="text-gray-500 mb-6">Welcome, <strong>{form.name}</strong>! You can now login.</p>
        <button onClick={() => setScreen('login')} className="w-full bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition">Login Now →</button>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-2xl mx-auto px-6">
        <button onClick={() => setRole(null)} className="text-blue-600 font-medium mb-6 flex items-center gap-2 hover:underline">← Back</button>
        <div className="bg-white rounded-2xl shadow-sm p-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{role === 'freelancer' ? 'Create Professional Account' : 'Create User Account'}</h2>
          <p className="text-red-500 text-sm mb-6">* All fields are required</p>
          {message && <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4 text-red-600 text-sm">⚠ {message}</div>}
          <div className="space-y-5">
            <Field label="Full Name" fieldKey="name" placeholder="e.g. Johnathan Smith" form={form} setForm={setForm} errors={errors} setErrors={setErrors} />
            <Field label="Email" fieldKey="email" type="email" placeholder="your@email.com" form={form} setForm={setForm} errors={errors} setErrors={setErrors} />
            <Field label="Password" fieldKey="password" type="password" placeholder="Min 4 characters" form={form} setForm={setForm} errors={errors} setErrors={setErrors} />
            {role === 'freelancer' && (
              <>
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-2">Service Category <span className="text-red-500">*</span></label>
                  <select value={form.category} onChange={e => { setForm({ ...form, category: e.target.value }); setErrors({ ...errors, category: '' }); }}
                    className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.category ? 'border-red-400 bg-red-50' : 'border-gray-200'} text-gray-700`}>
                    <option value="">Select your specialty</option>
                    {CATEGORIES.map(c => <option key={c.name}>{c.name}</option>)}
                  </select>
                  {errors.category && <p className="text-red-500 text-sm mt-1">⚠ {errors.category}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Years of Experience" fieldKey="experience" type="number" placeholder="e.g. 5" form={form} setForm={setForm} errors={errors} setErrors={setErrors} />
                  <Field label="Hourly Rate (DT)" fieldKey="price" type="number" placeholder="e.g. 80" form={form} setForm={setForm} errors={errors} setErrors={setErrors} />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-2">Phone <span className="text-red-500">*</span> <span className="text-gray-400 font-normal">(8 digits)</span></label>
                  <input type="tel" placeholder="e.g. 99000000" maxLength={8} value={form.phone}
                    onChange={e => { const val = e.target.value.replace(/\D/g, '').slice(0, 8); setForm({ ...form, phone: val }); setErrors({ ...errors, phone: '' }); }}
                    className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.phone ? 'border-red-400 bg-red-50' : 'border-gray-200'}`} />
                  <p className="text-gray-400 text-xs mt-1">{form.phone.length}/8 digits</p>
                  {errors.phone && <p className="text-red-500 text-sm mt-1">⚠ {errors.phone}</p>}
                </div>
                <Field label="Location" fieldKey="location" placeholder="e.g. Tunis" form={form} setForm={setForm} errors={errors} setErrors={setErrors} />
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-semibold text-gray-700">Bio <span className="text-red-500">*</span></label>
                    <span className="text-gray-400 text-xs">{form.bio.length}/300</span>
                  </div>
                  <textarea rows={4} maxLength={300} placeholder="Tell clients about your expertise..." value={form.bio}
                    onChange={e => { setForm({ ...form, bio: e.target.value }); setErrors({ ...errors, bio: '' }); }}
                    className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none ${errors.bio ? 'border-red-400 bg-red-50' : 'border-gray-200'}`} />
                  {errors.bio && <p className="text-red-500 text-sm mt-1">⚠ {errors.bio}</p>}
                </div>
              </>
            )}
            {Object.keys(errors).filter(k => errors[k]).length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-red-600 font-semibold text-sm mb-2">⚠ Please fix these errors:</p>
                <ul className="list-disc list-inside space-y-1">
                  {Object.values(errors).filter(Boolean).map((e: any, i) => <li key={i} className="text-red-500 text-sm">{e}</li>)}
                </ul>
              </div>
            )}
            <button onClick={() => handleSubmit(false)} disabled={loading}
              className="w-full py-4 rounded-2xl font-bold text-white text-lg bg-blue-600 hover:bg-blue-700 transition disabled:opacity-50">
              {loading ? 'Creating...' : role === 'freelancer' ? 'Continue to Payment →' : 'Create Account →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP — with localStorage so refresh keeps you logged in ───────────────
export default function App() {
  // ✅ Restore user from localStorage on page load
  const [currentUser, setCurrentUser] = useState<any>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('currentUser');
      return saved ? JSON.parse(saved) : null;
    }
    return null;
  });

  const [screen, setScreen] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('currentUser');
      if (saved) {
        const user = JSON.parse(saved);
        return user.role === 'freelancer' ? 'freelancer-dashboard' : 'home';
      }
    }
    return 'landing';
  });

  const [selected, setSelected] = useState<any>(null);

  // ✅ Save user to localStorage whenever it changes
  const handleSetCurrentUser = (user: any) => {
    setCurrentUser(user);
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    }
  };

  const handleLogin = (account: any) => {
    handleSetCurrentUser(account);
    setScreen(account.role === 'freelancer' ? 'freelancer-dashboard' : 'home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    setScreen('landing');
  };

  const handleBook = async (freelancer: any) => {
    if (!currentUser) return;
    await fetch(`${API}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        freelancer_id: freelancer.id,
        user_name: currentUser.name,
        user_phone: currentUser.phone || '00000000',
        date: new Date().toISOString(),
        use_app: true
      })
    });
    const newBooking = { freelancer: freelancer.name, date: new Date().toISOString().split('T')[0], status: 'pending', category: freelancer.category };
    const updatedUser = { ...currentUser, bookings: [...(currentUser.bookings || []), newBooking] };
    handleSetCurrentUser(updatedUser);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar setScreen={setScreen} currentUser={currentUser} onLogout={handleLogout} />
      {screen === 'landing' && <LandingScreen setScreen={setScreen} />}
      {screen === 'login' && <LoginScreen setScreen={setScreen} onLogin={handleLogin} />}
      {screen === 'register' && <RegisterScreen setScreen={setScreen} />}
      {screen === 'home' && currentUser && <UserHome setScreen={setScreen} setSelected={setSelected} currentUser={currentUser} />}
      {screen === 'freelancer-dashboard' && currentUser && <FreelancerDashboard currentUser={currentUser} setCurrentUser={handleSetCurrentUser} />}
      {screen === 'profile' && selected && <ProfileScreen freelancer={selected} setScreen={setScreen} currentUser={currentUser} onBook={handleBook} />}
    </div>
  );
}
