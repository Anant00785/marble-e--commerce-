import { useCart } from '../context/CartContext';
import { Package, CreditCard } from 'lucide-react';

export default function OrdersPage({ onTabChange }) {
  const { cartItems, clearCart } = useCart();

  return (
    <div className="pt-16 min-h-screen bg-stone-cream">
      <div className="max-w-4xl mx-auto section-padding">
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-serif text-4xl text-blue-900 font-bold">My <span className="italic text-blue-800">Orders</span></h2>
          <div className="flex gap-3">
            {cartItems.length > 0 && (
              <>
                <button
                  onClick={() => onTabChange('payment')}
                  className="flex items-center gap-2 bg-blue-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-blue-800 transition-colors shadow-sm"
                >
                  <CreditCard size={14} /> Checkout
                </button>
                <button
                  onClick={clearCart}
                  className="text-sm text-stone-muted border border-stone-mid px-4 py-2.5 rounded-full hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all"
                >
                  Clear All
                </button>
              </>
            )}
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-stone-light">
            <Package size={48} className="text-stone-mid mx-auto mb-4" />
            <div className="font-serif text-2xl text-blue-900 font-bold mb-2">Your cart is empty</div>
            <div className="text-stone-muted text-sm mb-6">Add items from our collection to get started</div>
            <button
              onClick={() => onTabChange('home')}
              className="bg-blue-900 text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-blue-800 transition-colors shadow-sm"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-6">
              {cartItems.map((item, i) => (
                <div key={i} className="bg-white border border-stone-light rounded-2xl p-5 flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-stone-cream rounded-xl flex items-center justify-center text-2xl">
                      {item.shape === 'sofa' ? '🛋️' : item.shape === 'chair' ? '🪑' : item.shape === 'marble' ? '🏛️' : '📦'}
                    </div>
                    <div>
                      <div className="font-serif text-lg text-blue-900 font-bold">{item.name}</div>
                      <div className="text-xs text-stone-muted">{item.group} · {item.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-blue-900">₹{item.price.toLocaleString('en-IN')}</span>
                    <span className="bg-amber-50 text-amber-600 text-xs px-3 py-1 rounded-full">Processing</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white border border-stone-light rounded-2xl p-6">
              <div className="flex items-center justify-between text-sm text-stone-muted mb-2">
                <span>Subtotal ({cartItems.length} items)</span>
                <span className="text-black font-bold">
                  ₹{cartItems.reduce((s, i) => s + i.price, 0).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm text-stone-muted mb-4">
                <span>Delivery</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="border-t border-stone-light pt-4 flex items-center justify-between font-serif text-xl text-blue-900 font-bold">
                <span>Total</span>
                <span>₹{cartItems.reduce((s, i) => s + i.price, 0).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
