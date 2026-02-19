'use client';
import { useState, useEffect } from 'react';

const API = 'http://127.0.0.1:8000';

const CATEGORIES = [
  'Plumber', 'Teacher', 'Programmer', 'Painter',
  'Babysitter', 'Electrician', 'Designer', 'Other'
];

export default function Home() {
  const [mode, setMode] = useState<'home' | 'user' | 'freelancer'>('home');
  const [freelancers, setFreelancers] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    name: '', category: 'Plumber', description: '',
    phone: '', price: 0, location: ''
  });
  const [booking, setBooking] = useState<any>(null);
  const [message, setMessage] = useState('');

  const fetchFreelancers = async (category = '') => {
    const url = category
      ? `${API}/freelancers/search/${category}`
      : `${API}/freelancers`;
    const res = await fetch(url);
    const data = await res.json();
    setFreelancers(data);
  };

  useEffect(() => {
    if (mode === 'user') fetchFreelancers();
  }, [mode]);

  const registerFreelancer = async () => {
    const res = await fetch(`${API}/freelancers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    setMessage(data.message);
  };

  const bookFreelancer = async (useApp: boolean) => {
    const res = await fetch(`${API}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        freelancer_id: booking.id,
        user_name: 'Test User',
        user_phone: '0000000',
        date: new Date().toISOString(),
        use_app: useApp
      })
    });
    const data = await res.json();
    setMessage(`${data.message} Discount: ${data.discount}`);
    setBooking(null);
  };

  // HOME SCREEN
  if (mode === 'home') return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex flex-col items-center justify-center text-white p-8">
      <h1 className="text-5xl font-bold mb-4">FreelanceConnect</h1>
      <p className="text-xl mb-12 text-blue-100">Find trusted freelancers or offer your services</p>
      <div className="flex gap-6">
        <button onClick={() => setMode('user')}
          className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition">
          I need a service
        </button>
        <button onClick={() => setMode('freelancer')}
          className="border-2 border-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-blue-600 transition">
          I am a Freelancer
        </button>
      </div>
    </div>
  );

  // FREELANCER REGISTRATION
  if (mode === 'freelancer') return (
    <div className="min-h-screen bg-gray-50 p-8">
      <button onClick={() => setMode('home')} className="text-blue-600 mb-6 flex items-center gap-2">← Back</button>
      <div className="max-w-lg mx-auto bg-white rounded-2xl shadow p-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Create Your Profile</h2>
        {message && <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">{message}</div>}
        {['name', 'description', 'phone', 'location'].map(field => (
          <input key={field} placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            className="w-full border rounded-lg p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={e => setForm({ ...form, [field]: e.target.value })} />
        ))}
        <select className="w-full border rounded-lg p-3 mb-3"
          onChange={e => setForm({ ...form, category: e.target.value })}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <input type="number" placeholder="Price per hour (DZD)"
          className="w-full border rounded-lg p-3 mb-6"
          onChange={e => setForm({ ...form, price: Number(e.target.value) })} />
        <button onClick={registerFreelancer}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition">
          Register as Freelancer
        </button>
      </div>
    </div>
  );

  // USER SEARCH
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <button onClick={() => setMode('home')} className="text-blue-600 mb-6">← Back</button>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Find a Freelancer</h2>
      {message && <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">{message}</div>}
      <div className="flex gap-3 mb-8 flex-wrap">
        <button onClick={() => fetchFreelancers()}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg">All</button>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => fetchFreelancers(c)}
            className="bg-white border px-4 py-2 rounded-lg hover:bg-blue-50 transition">{c}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {freelancers.length === 0 && (
          <p className="text-gray-500">No freelancers found. Be the first to register!</p>
        )}
        {freelancers.map((f, i) => (
          <div key={i} className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-xl font-bold text-gray-800">{f.name}</h3>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">{f.category}</span>
            </div>
            <p className="text-gray-600 mb-2">{f.description}</p>
            <p className="text-gray-500 text-sm mb-1">📍 {f.location}</p>
            <p className="text-gray-500 text-sm mb-4">📞 {f.phone}</p>
            <p className="text-2xl font-bold text-blue-600 mb-4">{f.price} DZD/hr</p>
            <button onClick={() => setBooking(f)}
              className="w-full bg-blue-600 text-white py-2 rounded-xl font-semibold hover:bg-blue-700 transition">
              Book Now
            </button>
          </div>
        ))}
      </div>

      {booking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold mb-2">Book {booking.name}</h3>
            <p className="text-gray-600 mb-6">How would you like to contact them?</p>
            <button onClick={() => bookFreelancer(true)}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold mb-3 hover:bg-blue-700 transition">
              Book via App (Get 20% Discount! 🎉)
            </button>
            <a href={`tel:${booking.phone}`}
              className="w-full border-2 border-gray-300 py-3 rounded-xl font-bold text-center block hover:bg-gray-50 transition">
              Call Directly 📞
            </a>
            <button onClick={() => setBooking(null)} className="w-full mt-3 text-gray-500 hover:text-gray-700">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}