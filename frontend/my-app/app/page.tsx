'use client';
import { useState } from 'react';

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

const INITIAL_FREELANCERS: any[] = [
  { id: '1', name: 'Sarah Jenkins', email: 'sarah@email.com', password: '1234', role: 'freelancer', title: 'UX Designer', rating: 4.9, reviews: 128, price: 80, location: 'Tunis', phone: '99000001', category: 'Designer', experience: '10yr+', jobs: '2.4k', available: true, bio: 'Expert UX designer with 10+ years of experience.', services: [{ name: 'UI Design', desc: 'Full product interface design', price: 80 }], reviews_list: [{ name: 'Michael Chen', time: '3 days ago', rating: 5, text: 'Excellent work!' }], bookings: [{ user: 'Ali Ben Ali', date: '2026-02-22', status: 'pending' }] },
  { id: '2', name: 'Michael Ross', email: 'michael@email.com', password: '1234', role: 'freelancer', title: 'Master Plumber', rating: 5.0, reviews: 84, price: 64, location: 'Sfax', phone: '99000002', category: 'Plumber', experience: '8yr+', jobs: '1.8k', available: true, bio: 'Licensed master plumber specializing in leak repair.', services: [{ name: 'Leak Repair', desc: 'Standard plumbing leak inspection', price: 80 }], reviews_list: [{ name: 'Sarah J.', time: '5 days ago', rating: 5, text: 'Arrived within 30 minutes!' }], bookings: [] },
  { id: '3', name: 'Omar Mansouri', email: 'omar@email.com', password: '1234', role: 'freelancer', title: 'Full Stack Developer', rating: 4.8, reviews: 42, price: 120, location: 'Sfax', phone: '99000003', category: 'Developer', experience: '5yr+', jobs: '300', available: false, bio: 'Full stack developer specializing in React and cloud.', services: [{ name: 'Web App', desc: 'Full stack web application', price: 120 }], reviews_list: [], bookings: [{ user: 'Mariem Jf', date: '2026-02-21', status: 'confirmed' }] },
];

const INITIAL_USERS: any[] = [
  { id: 'u1', name: 'Ali Ben Ali', email: 'ali@email.com', password: '1234', role: 'user', bookings: [{ freelancer: 'Sarah Jenkins', date: '2026-02-22', status: 'pending', category: 'Designer' }] },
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

// ─── LANDING (not logged in) ──────────────────────────────────────────────────
function LandingScreen({ setScreen }: any) {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <div className="inline-block bg-yellow-400 text-yellow-900 text-sm font-bold px-4 py-1 rounded-full mb-6">🎉 LIMITED OFFER — 20% off your first booking</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">Find the right expert<br />for any job</h1>
          <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto">Connect with trusted freelancers in your area. Plumbers, teachers, developers, babysitters and more.</p>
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
          {[{ icon: '🔍', title: 'Search', desc: 'Find the right professional for your needs by category or name' }, { icon: '📅', title: 'Book', desc: 'Book directly through the app and get 20% discount on every service' }, { icon: '⭐', title: 'Review', desc: 'After the service, leave a review to help others find great professionals' }].map(s => (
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
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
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

// ─── LOGIN ────────────────────────────────────────────────────────────────────
function LoginScreen({ setScreen, onLogin, users, freelancers }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!email || !password) { setError('Please fill in all fields'); return; }
    const allAccounts = [...users, ...freelancers];
    const account = allAccounts.find((a: any) => a.email === email && a.password === password);
    if (!account) { setError('Invalid email or password'); return; }
    onLogin(account);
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
          <button onClick={handleLogin} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition">Login</button>
          <p className="text-center text-gray-500 text-sm">Don't have an account? <button onClick={() => setScreen('register')} className="text-blue-600 font-semibold hover:underline">Sign up</button></p>
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-xl">
          <p className="text-xs text-gray-400 font-semibold mb-2">Demo accounts (password: 1234)</p>
          <p className="text-xs text-gray-500">👤 User: ali@email.com</p>
          <p className="text-xs text-gray-500">🔨 Pro: sarah@email.com</p>
        </div>
      </div>
    </div>
  );
}

// ─── USER HOME ────────────────────────────────────────────────────────────────
function UserHome({ setScreen, setSelected, freelancers, currentUser }: any) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = freelancers.filter((f: any) => {
    const matchCategory = activeCategory === 'All' || f.category === activeCategory;
    const matchQuery = f.name.toLowerCase().includes(query.toLowerCase()) || f.title.toLowerCase().includes(query.toLowerCase());
    return matchCategory && matchQuery;
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-1">Hello, {currentUser.name} 👋</h1>
          <p className="text-blue-100 mb-6">What service are you looking for today?</p>
          <div className="flex gap-3">
            <div className="flex-1 flex items-center gap-3 bg-white rounded-2xl px-5 py-3">
              <span className="text-gray-400">🔍</span>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search professionals..." className="flex-1 text-gray-800 outline-none" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* My Bookings */}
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

        {/* Category filters */}
        <div className="flex gap-3 flex-wrap mb-6">
          {['All', ...CATEGORIES.map(c => c.name)].map(c => (
            <button key={c} onClick={() => setActiveCategory(c)}
              className={`px-5 py-2 rounded-full font-medium transition ${activeCategory === c ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'}`}>{c}</button>
          ))}
        </div>

        <p className="text-gray-500 mb-6">{filtered.length} professionals found</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((f: any) => (
            <div key={f.id} onClick={() => { setSelected(f); setScreen('profile'); }}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100 hover:border-blue-200">
              <div className="flex items-center gap-4 mb-4">
                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">{f.name[0]}</div>
                  <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${f.available ? 'bg-green-400' : 'bg-gray-300'}`}></div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{f.name}</h3>
                  <p className="text-gray-500 text-sm">{f.title}</p>
                  <p className="text-xs text-gray-400">📍 {f.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 mb-3">
                <Stars rating={f.rating} />
                <span className="text-sm font-semibold">{f.rating}</span>
                <span className="text-gray-400 text-sm">({f.reviews})</span>
              </div>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{f.bio}</p>
              <div className="flex justify-between items-center mb-3">
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">{f.category}</span>
                <span className="font-bold text-blue-600">${f.price}<span className="text-gray-400 text-sm font-normal">/hr</span></span>
              </div>
              <div className={`text-xs font-semibold mb-3 ${f.available ? 'text-green-600' : 'text-gray-400'}`}>
                {f.available ? '🟢 Available now' : '🔴 Currently unavailable'}
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">Book Now</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── FREELANCER DASHBOARD ─────────────────────────────────────────────────────
function FreelancerDashboard({ currentUser, setCurrentUser }: any) {
  const bookings = currentUser.bookings || [];
  const pending = bookings.filter((b: any) => b.status === 'pending');
  const confirmed = bookings.filter((b: any) => b.status === 'confirmed');

  const confirmBooking = (index: number) => {
    const updated = { ...currentUser, bookings: bookings.map((b: any, i: number) => i === index ? { ...b, status: 'confirmed' } : b) };
    setCurrentUser(updated);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-1">Welcome, {currentUser.name} 👋</h1>
          <p className="text-purple-100">Here's your professional dashboard</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[{ label: 'Rating', value: currentUser.rating, icon: '⭐' }, { label: 'Reviews', value: currentUser.reviews, icon: '💬' }, { label: 'Jobs Done', value: currentUser.jobs, icon: '✅' }, { label: 'Pending', value: pending.length, icon: '⏳' }].map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm text-center">
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="font-bold text-2xl text-gray-900">{s.value}</div>
              <div className="text-gray-400 text-sm">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Availability Toggle */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-gray-800 text-lg">Availability Status</h3>
            <p className="text-gray-500 text-sm">Toggle to show clients if you're available</p>
          </div>
          <button onClick={() => setCurrentUser({ ...currentUser, available: !currentUser.available })}
            className={`relative w-16 h-8 rounded-full transition-colors ${currentUser.available ? 'bg-green-500' : 'bg-gray-300'}`}>
            <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow transition-transform ${currentUser.available ? 'translate-x-9' : 'translate-x-1'}`}></div>
          </button>
          <span className={`font-semibold ${currentUser.available ? 'text-green-600' : 'text-gray-400'}`}>
            {currentUser.available ? 'Available' : 'Unavailable'}
          </span>
        </div>

        {/* Bookings */}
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
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-lg">{b.user[0]}</div>
                <div className="flex-1">
                  <div className="font-bold text-gray-800">{b.user}</div>
                  <div className="text-gray-500 text-sm">📅 Requested for {b.date}</div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${b.status === 'confirmed' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                  {b.status === 'confirmed' ? '✓ Confirmed' : '⏳ Pending'}
                </span>
                {b.status === 'pending' && (
                  <button onClick={() => confirmBooking(i)} className="bg-green-500 text-white px-4 py-2 rounded-xl font-semibold text-sm hover:bg-green-600 transition">Confirm</button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PROFILE ──────────────────────────────────────────────────────────────────
function ProfileScreen({ freelancer: f, setScreen, currentUser, onBook }: any) {
  const [booked, setBooked] = useState(false);
  const discountedPrice = (f.price * 0.8).toFixed(0);

  const handleBook = () => {
    if (onBook) onBook(f);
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
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-4xl">{f.name[0]}</div>
                  <div className={`absolute bottom-0 right-0 w-5 h-5 rounded-full border-2 border-white ${f.available ? 'bg-green-400' : 'bg-gray-300'}`}></div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{f.name}</h1>
                  <p className="text-gray-500 text-lg">{f.title}</p>
                  <div className="flex items-center gap-2 mt-2"><Stars rating={f.rating} /><span className="font-semibold">{f.rating}</span><span className="text-gray-400">({f.reviews} reviews)</span></div>
                  <p className="text-gray-400 text-sm mt-1">📍 {f.location}</p>
                  <p className={`text-sm font-semibold mt-1 ${f.available ? 'text-green-600' : 'text-gray-400'}`}>{f.available ? '🟢 Available now' : '🔴 Currently unavailable'}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-xl mb-4">
                {[{ label: 'Experience', value: f.experience }, { label: 'Jobs Done', value: f.jobs }, { label: 'Available', value: f.available ? '24/7' : 'Busy' }].map(s => (
                  <div key={s.label} className="text-center"><div className="font-bold text-gray-900 text-xl">{s.value}</div><div className="text-gray-400 text-sm">{s.label}</div></div>
                ))}
              </div>
              <p className="text-gray-600">{f.bio}</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Services & Pricing</h2>
              <div className="space-y-3">
                {f.services.map((s: any, i: number) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 text-xl">🔧</div>
                    <div className="flex-1"><div className="font-semibold text-gray-800">{s.name}</div><div className="text-gray-400 text-sm">{s.desc}</div></div>
                    <div className="font-bold text-gray-800 text-lg">${s.price}<span className="text-gray-400 text-sm font-normal">/hr</span></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Reviews</h2>
              {f.reviews_list.length === 0 ? <p className="text-gray-400 text-center py-6">No reviews yet.</p> : (
                <div className="space-y-6">
                  {f.reviews_list.map((r: any, i: number) => (
                    <div key={i} className="flex gap-4 pb-6 border-b border-gray-100 last:border-0">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold flex-shrink-0">{r.name[0]}</div>
                      <div>
                        <div className="flex items-center gap-3 mb-1"><span className="font-semibold text-gray-800">{r.name}</span><span className="text-gray-400 text-sm">{r.time}</span></div>
                        <Stars rating={r.rating} />
                        <p className="text-gray-600 mt-2">{r.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="font-bold text-gray-900 text-lg mb-4">Book {f.name}</h3>
              {!f.available && <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4 text-red-600 text-sm text-center">🔴 This professional is currently unavailable</div>}
              {booked ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                  <div className="text-4xl mb-2">🎉</div>
                  <div className="font-bold text-green-700 text-lg">Booking Sent!</div>
                  <div className="text-green-600 text-sm mt-1">Waiting for confirmation</div>
                  <div className="text-green-600 text-sm">You saved ${(f.price * 0.2).toFixed(0)}/hr</div>
                </div>
              ) : (
                <>
                  <div className="bg-gray-50 rounded-xl p-4 mb-4">
                    <div className="flex justify-between mb-2"><span className="text-gray-600">Original price</span><span className="font-semibold">${f.price}/hr</span></div>
                    <div className="flex justify-between mb-2"><span className="text-green-600 font-semibold">App discount</span><span className="text-green-600 font-semibold">- 20%</span></div>
                    <div className="border-t pt-2 flex justify-between"><span className="font-bold">You pay</span><span className="font-bold text-blue-600 text-xl">${discountedPrice}/hr</span></div>
                  </div>
                  <button onClick={handleBook} disabled={!f.available}
                    className={`w-full py-4 rounded-xl font-bold transition mb-3 ${f.available ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
                    🎉 Book via App & Save ${(f.price * 0.2).toFixed(0)}/hr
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

// ─── REGISTER ─────────────────────────────────────────────────────────────────
function RegisterScreen({ setScreen, onRegisterFreelancer, onRegisterUser }: any) {
  const [role, setRole] = useState<'user' | 'freelancer' | null>(null);
  const [form, setForm] = useState({ name: '', email: '', password: '', category: '', experience: '', price: '', phone: '', location: '', bio: '' });
  const [errors, setErrors] = useState<any>({});
  const [submitted, setSubmitted] = useState(false);
  const [paymentAccepted, setPaymentAccepted] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const validate = () => {
    const newErrors: any = {};
    if (!form.name.trim()) newErrors.name = 'Full Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email format';
    if (!form.password.trim()) newErrors.password = 'Password is required';
    else if (form.password.length < 4) newErrors.password = 'Password must be at least 4 characters';
    if (role === 'freelancer') {
      if (!form.category) newErrors.category = 'Please select a category';
      if (!form.experience.trim()) newErrors.experience = 'Experience is required';
      if (!form.price.trim()) newErrors.price = 'Hourly rate is required';
      if (!form.phone.trim()) newErrors.phone = 'Phone is required';
      else if (form.phone.length !== 8) newErrors.phone = 'Phone must be exactly 8 digits';
      if (!form.location.trim()) newErrors.location = 'Location is required';
      if (!form.bio.trim()) newErrors.bio = 'Bio is required';
    }
    return newErrors;
  };

  const handleSubmit = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    if (role === 'freelancer' && !paymentAccepted) { setShowPayment(true); return; }
    if (role === 'freelancer') {
      onRegisterFreelancer({ id: Date.now().toString(), ...form, role: 'freelancer', title: `${form.category} Specialist`, rating: 5.0, reviews: 0, price: Number(form.price), experience: `${form.experience}yr+`, jobs: '0', available: true, services: [{ name: form.category, desc: form.bio.slice(0, 60), price: Number(form.price) }], reviews_list: [], bookings: [] });
    } else {
      onRegisterUser({ id: Date.now().toString(), ...form, role: 'user', bookings: [] });
    }
    setSubmitted(true);
  };

  if (!role) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-12 text-center max-w-lg shadow-sm w-full">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Join FreelanceConnect</h2>
        <p className="text-gray-500 mb-8">How would you like to use the platform?</p>
        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => setRole('user')} className="border-2 border-gray-200 hover:border-blue-400 rounded-2xl p-6 text-center transition group">
            <div className="text-4xl mb-3">👤</div>
            <div className="font-bold text-gray-800">I need a service</div>
            <div className="text-gray-400 text-sm mt-1">Find and book professionals</div>
          </button>
          <button onClick={() => setRole('freelancer')} className="border-2 border-gray-200 hover:border-purple-400 rounded-2xl p-6 text-center transition group">
            <div className="text-4xl mb-3">🔨</div>
            <div className="font-bold text-gray-800">I am a Professional</div>
            <div className="text-gray-400 text-sm mt-1">Offer your services</div>
          </button>
        </div>
        <p className="text-center text-gray-500 text-sm mt-6">Already have an account? <button onClick={() => setScreen('login')} className="text-blue-600 font-semibold hover:underline">Login</button></p>
      </div>
    </div>
  );

  if (showPayment && !paymentAccepted) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-10 max-w-md w-full shadow-sm text-center">
        <div className="text-5xl mb-4">💳</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Professional Subscription</h2>
        <p className="text-gray-500 mb-6">To be listed on FreelanceConnect as a professional, a monthly subscription is required.</p>
        <div className="bg-blue-50 rounded-2xl p-6 mb-6">
          <div className="text-4xl font-bold text-blue-600 mb-1">29 DT<span className="text-lg font-normal text-gray-400">/month</span></div>
          <div className="text-gray-500 text-sm">Includes profile listing, booking management, and priority support</div>
        </div>
        <div className="space-y-3 text-left mb-6">
          {['✓ Visible to all users on the platform', '✓ Receive and manage bookings', '✓ Priority customer support', '✓ Cancel anytime'].map(f => (
            <p key={f} className="text-gray-600 text-sm">{f}</p>
          ))}
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 mb-6 text-yellow-700 text-sm">⚠ Payment integration coming soon. By clicking Accept, you agree to pay 29 DT/month once payments are enabled.</div>
        <button onClick={() => { setPaymentAccepted(true); setShowPayment(false); handleSubmit(); }}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition mb-3">
          ✓ Accept & Create Account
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
        <p className="text-gray-500 mb-6">Welcome to FreelanceConnect, <strong>{form.name}</strong>!</p>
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
                  <label className="text-sm font-semibold text-gray-700 block mb-2">Phone Number <span className="text-red-500">*</span> <span className="text-gray-400 font-normal">(exactly 8 digits)</span></label>
                  <input type="tel" placeholder="e.g. 99000000" maxLength={8}
                    value={form.phone}
                    onChange={e => { const val = e.target.value.replace(/\D/g, '').slice(0, 8); setForm({ ...form, phone: val }); setErrors({ ...errors, phone: '' }); }}
                    className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.phone ? 'border-red-400 bg-red-50' : 'border-gray-200'}`} />
                  <p className="text-gray-400 text-xs mt-1">{form.phone.length}/8 digits</p>
                  {errors.phone && <p className="text-red-500 text-sm mt-1">⚠ {errors.phone}</p>}
                </div>
                <Field label="Location" fieldKey="location" placeholder="e.g. Tunis, Sfax..." form={form} setForm={setForm} errors={errors} setErrors={setErrors} />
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

            <button onClick={handleSubmit} className="w-full py-4 rounded-2xl font-bold text-white text-lg bg-blue-600 hover:bg-blue-700 transition">
              {role === 'freelancer' ? 'Continue to Payment →' : 'Create Account →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState('landing');
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [selected, setSelected] = useState<any>(null);
  const [freelancers, setFreelancers] = useState(INITIAL_FREELANCERS);
  const [users, setUsers] = useState(INITIAL_USERS);

  const handleLogin = (account: any) => {
    setCurrentUser(account);
    setScreen(account.role === 'freelancer' ? 'freelancer-dashboard' : 'home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setScreen('landing');
  };

  const handleBook = (freelancer: any) => {
    const newBooking = { freelancer: freelancer.name, date: new Date().toISOString().split('T')[0], status: 'pending', category: freelancer.category };
    setCurrentUser((prev: any) => ({ ...prev, bookings: [...(prev.bookings || []), newBooking] }));
    setFreelancers(prev => prev.map((f: any) => f.id === freelancer.id ? { ...f, bookings: [...(f.bookings || []), { user: currentUser.name, date: new Date().toISOString().split('T')[0], status: 'pending' }] } : f));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar setScreen={setScreen} currentUser={currentUser} onLogout={handleLogout} />
      {screen === 'landing' && <LandingScreen setScreen={setScreen} />}
      {screen === 'login' && <LoginScreen setScreen={setScreen} onLogin={handleLogin} users={users} freelancers={freelancers} />}
      {screen === 'register' && <RegisterScreen setScreen={setScreen} onRegisterFreelancer={(f: any) => setFreelancers(prev => [f, ...prev])} onRegisterUser={(u: any) => setUsers(prev => [u, ...prev])} />}
      {screen === 'home' && currentUser && <UserHome setScreen={setScreen} setSelected={setSelected} freelancers={freelancers} currentUser={currentUser} />}
      {screen === 'freelancer-dashboard' && currentUser && <FreelancerDashboard currentUser={currentUser} setCurrentUser={setCurrentUser} />}
      {screen === 'profile' && selected && <ProfileScreen freelancer={selected} setScreen={setScreen} currentUser={currentUser} onBook={handleBook} />}
    </div>
  );
}
