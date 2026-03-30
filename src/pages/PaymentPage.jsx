import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { CheckCircle } from 'lucide-react';

export default function PaymentPage({ onTabChange }) {
  const { cartItems, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', email: '', phone: '', method: 'upi' });
  const [done, setDone] = useState(false);

  const total = cartItems.reduce((s, i) => s + i.price, 0);

  const handlePay = () => {
    if (!form.name || !form.email) return;
    setDone(true);
    setTimeout(() => { clearCart(); onTabChange('home'); }, 3000);
  };

  if (done) {
    return (
      <div className="pt-16 min-h-screen bg-stone-cream flex items-center justify-center">
        <div className="text-center bg-white rounded-3xl p-12 border border-stone-light max-w-md w-full mx-4">
          <CheckCircle size={56} className="text-green-500 mx-auto mb-5" />
          <h2 className="font-serif text-3xl text-dark-DEFAULT mb-3">Payment Successful!</h2>
          <p className="text-stone-muted text-sm">Your order has been placed. Redirecting to home…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-stone-cream">
      <div className="max-w-5xl mx-auto section-padding">
        <h2 className="font-serif text-4xl text-dark-DEFAULT mb-10">
          Dummy <span className="italic text-gradient-gold">Payment</span>
        </h2>
        <p className="text-sm text-stone-muted mb-8">Test checkout flow only. No real payment will be processed.</p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-3xl border border-stone-light p-8">
            <h3 className="font-serif text-2xl text-dark-DEFAULT mb-6">Payment Details</h3>
            <div className="space-y-4">
              {[
                { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your full name' },
                { key: 'email', label: 'Email', type: 'email', placeholder: 'email@example.com' },
                { key: 'phone', label: 'Phone', type: 'tel', placeholder: '+91 98765 43210' },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-xs text-stone-muted uppercase tracking-widest">{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    className="w-full mt-1.5 px-4 py-3 rounded-xl border border-stone-light text-sm focus:outline-none focus:border-gold-DEFAULT transition-colors"
                  />
                </div>
              ))}

              <div>
                <label className="text-xs text-stone-muted uppercase tracking-widest">Payment Method</label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {[['upi', 'UPI'], ['card', 'Card'], ['cod', 'Cash on Delivery']].map(([v, l]) => (
                    <label key={v} className={`flex items-center justify-center gap-2 p-3 rounded-xl border cursor-pointer transition-all text-xs font-medium ${form.method === v ? 'border-gold-DEFAULT bg-gold-DEFAULT/5 text-gold-DEFAULT' : 'border-stone-light text-stone-muted hover:border-stone-mid'}`}>
                      <input type="radio" name="method" value={v} checked={form.method === v} onChange={e => setForm(p => ({ ...p, method: e.target.value }))} className="sr-only" />
                      {l}
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={handlePay}
                disabled={!form.name || !form.email}
                className="w-full bg-gold-DEFAULT text-white py-4 rounded-xl font-medium hover:bg-gold-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Pay ₹{total.toLocaleString('en-IN')} (Dummy)
              </button>
            </div>
          </div>

          {/* Order summary */}
          <div className="bg-white rounded-3xl border border-stone-light p-8">
            <h3 className="font-serif text-2xl text-dark-DEFAULT mb-6">Order Summary</h3>
            {cartItems.length === 0 ? (
              <div className="text-stone-muted text-sm text-center py-8">Cart is empty</div>
            ) : (
              <>
                <div className="space-y-3 mb-6">
                  {cartItems.map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <div className="text-dark-DEFAULT">{item.name}</div>
                      <div className="text-stone-muted">₹{item.price.toLocaleString('en-IN')}</div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-stone-light pt-4">
                  <div className="flex items-center justify-between font-serif text-xl text-dark-DEFAULT">
                    <span>Total</span>
                    <span>₹{total.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="text-xs text-green-600 mt-2">✓ Free delivery included</div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
