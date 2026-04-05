"use client";

import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/Input';

type CartItem = { name: string; price: number; quantity: number };

export default function GrilzAddaLanding() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', address: '', paymentMode: 'Pay on Delivery' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (name: string, priceStr: string) => {
    const price = parseInt(priceStr.match(/\d+/)?.[0] || '0', 10);
    setCart(prev => {
      const existing = prev.find(i => i.name === name);
      if (existing) return prev.map(i => i.name === name ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { name, price, quantity: 1 }];
    });
  };

  const removeFromCart = (name: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.name === name);
      if (existing && existing.quantity > 1) return prev.map(i => i.name === name ? { ...i, quantity: i.quantity - 1 } : i);
      return prev.filter(i => i.name !== name);
    });
  };

  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, cart, total })
      });
      if (res.ok) { setOrderComplete(true); setCart([]); }
    } catch {}
    setIsSubmitting(false);
  };

  const menuSections = [
    { emoji: '🍔', title: 'Burgers', items: [['Aloo Tikki Burger','50'],['Cheese Aloo Tikki','70'],['Veggie Tikki Burger','60'],['Paneer Tikki Burger','110'],['Mushroom Tikki Burger','110'],['Double Aloo Tikki','80'],['Cheese Corn Burger','90'],['Spl. Burger','120']] },
    { emoji: '🥪', title: 'Jumbo Sandwiches', items: [['Jumbo Veg Grill','70'],['Jumbo Veg Grill Cheese','100'],['Grill Veg Paneer','130'],['Onion & Tomato','60'],['Cheese & Corn','110'],['Aloo Sandwich','50'],['Paneer Tikka Sandwich','160']] },
    { emoji: '🥟', title: 'Momos & Rolls', items: [['Veg Steamed Momos','70'],['Paneer Steamed Momos','90'],['Veg Fried Momos','80'],['Paneer Fried Momos','100'],['Veg Kurkure Momos','160'],['Paneer Kurkure Momos','180'],['Veg Cigar Roll','200'],['Cheese & Corn Momos','180']] },
    { emoji: '🍟', title: 'Sides & Meals', items: [['Salted French Fries','70'],['Peri Peri French Fries','100'],['Cheesy Fries','150'],['Veg Pizza Pocket','50'],['Chili Garlic Potato Shots','50'],['Cheese Balls','60'],['Aloo Tikki + Cold Coffee','105'],['Sandwich Value Meal','125']] },
    { emoji: '🥤', title: 'Beverages', items: [['Cold Coffee','60'],['Oreo Shake','80'],['Kitkat Shake','90'],['Chocolate Shake','100'],['Banana Shake','70'],['Lemonade','50']] },
  ];

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: '#fdf6ee', color: '#1a1a1a', minHeight: '100vh' }}>

      {/* ───── NAVBAR ───── */}
      <nav style={{
        position: 'fixed', top: 0, width: '100%', zIndex: 100,
        background: isScrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
        boxShadow: isScrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        transition: 'all 0.3s ease', padding: '0 24px'
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 68 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 28 }}>🔥</span>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: '-0.5px', color: '#c0392b', lineHeight: 1 }}>GRILZ ADDA</div>
              <div style={{ fontSize: 10, color: '#888', letterSpacing: 2, textTransform: 'uppercase', fontWeight: 600 }}>Sarika's Cloud Kitchen</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            <a href="#menu" style={{ textDecoration: 'none', color: '#333', fontWeight: 600, fontSize: 14 }}>Menu</a>
            <a href="#location" style={{ textDecoration: 'none', color: '#333', fontWeight: 600, fontSize: 14 }}>Location</a>
            <button
              onClick={() => setIsCheckoutOpen(true)}
              style={{ background: '#c0392b', color: '#fff', border: 'none', borderRadius: 8, padding: '9px 18px', fontWeight: 700, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
            >
              🛒 Cart
              {totalItems > 0 && <span style={{ background: '#fff', color: '#c0392b', borderRadius: 50, fontSize: 11, fontWeight: 900, padding: '1px 7px' }}>{totalItems}</span>}
            </button>
          </div>
        </div>
      </nav>

      {/* ───── HERO ───── */}
      <section style={{ position: 'relative', minHeight: '92vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <img src="/hero-bg.png" alt="Grilz Adda kitchen" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.80) 40%, rgba(0,0,0,0.25))' }} />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 1100, margin: '0 auto', padding: '120px 24px 80px', width: '100%' }}>
          <div style={{ maxWidth: 560 }}>
            <div style={{ display: 'inline-block', background: 'rgba(192,57,43,0.9)', color: '#fff', fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', padding: '5px 14px', borderRadius: 4, marginBottom: 20 }}>
              Est. 2026 · Dilshad Colony, Delhi
            </div>
            <h1 style={{ fontSize: 'clamp(38px, 6vw, 72px)', fontWeight: 900, color: '#fff', lineHeight: 1.05, margin: '0 0 20px', letterSpacing: '-2px' }}>
              Grilz where<br />
              <span style={{ color: '#f39c12' }}>flavour lives.</span>
            </h1>
            <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.8)', marginBottom: 36, lineHeight: 1.7, maxWidth: 420 }}>
              Fresh, hot, and made with love — burgers, momos, sandwiches & more. Free delivery on orders above ₹249 (upto 1km).
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                style={{ background: '#c0392b', color: '#fff', border: 'none', borderRadius: 8, padding: '14px 32px', fontWeight: 800, fontSize: 16, cursor: 'pointer', letterSpacing: '-0.3px' }}
              >
                Browse Menu
              </button>
              <a href="tel:+919313978327" style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.3)', borderRadius: 8, padding: '14px 28px', fontWeight: 700, fontSize: 15, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
                📞 Call to Order
              </a>
            </div>
            <div style={{ display: 'flex', gap: 32, marginTop: 48 }}>
              {[['⭐ 4.8', 'Rating'], ['🚀 30 min', 'Delivery'], ['🆓 Free', 'Above ₹249']].map(([v, l]) => (
                <div key={l}>
                  <div style={{ fontSize: 20, fontWeight: 900, color: '#fff' }}>{v}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: 1 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───── MENU ───── */}
      <section id="menu" style={{ padding: '80px 24px', background: '#fdf6ee' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 3, color: '#c0392b', textTransform: 'uppercase', marginBottom: 10 }}>What We Serve</div>
            <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 900, letterSpacing: '-1.5px', margin: 0 }}>Our Full Menu</h2>
            <p style={{ color: '#777', marginTop: 10, fontSize: 15 }}>All items freshly prepared. Free home delivery on orders above ₹249.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>
            {menuSections.map(section => (
              <div key={section.title} style={{ background: '#fff', borderRadius: 16, border: '1px solid #ece5da', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}>
                <div style={{ background: '#c0392b', padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 22 }}>{section.emoji}</span>
                  <h3 style={{ margin: 0, color: '#fff', fontWeight: 800, fontSize: 17, letterSpacing: '-0.3px' }}>{section.title}</h3>
                </div>
                <div style={{ padding: '8px 0' }}>
                  {section.items.map(item => {
                    const cartItem = cart.find(c => c.name === item[0]);
                    return (
                      <div key={item[0]} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 20px', borderBottom: '1px solid #f3ede4' }}>
                        <span style={{ fontSize: 14, fontWeight: 500, color: '#2c2c2c', flex: 1, paddingRight: 12 }}>{item[0]}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span style={{ fontSize: 14, fontWeight: 800, color: '#c0392b', whiteSpace: 'nowrap' }}>₹{item[1]}</span>
                          {cartItem ? (
                            <div style={{ display: 'flex', alignItems: 'center', background: '#c0392b', borderRadius: 6, overflow: 'hidden' }}>
                              <button onClick={() => removeFromCart(item[0])} style={{ background: 'none', border: 'none', color: '#fff', width: 28, height: 28, fontSize: 16, cursor: 'pointer', fontWeight: 900 }}>−</button>
                              <span style={{ color: '#fff', fontSize: 13, fontWeight: 800, minWidth: 20, textAlign: 'center' }}>{cartItem.quantity}</span>
                              <button onClick={() => addToCart(item[0], item[1])} style={{ background: 'none', border: 'none', color: '#fff', width: 28, height: 28, fontSize: 16, cursor: 'pointer', fontWeight: 900 }}>+</button>
                            </div>
                          ) : (
                            <button
                              onClick={() => addToCart(item[0], item[1])}
                              style={{ background: 'none', border: '1.5px solid #c0392b', color: '#c0392b', borderRadius: 6, padding: '4px 12px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                            >
                              ADD
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── FLOATING CART ───── */}
      {totalItems > 0 && !isCheckoutOpen && (
        <div
          onClick={() => setIsCheckoutOpen(true)}
          style={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 90, background: '#c0392b', color: '#fff', borderRadius: 50, padding: '14px 28px', display: 'flex', alignItems: 'center', gap: 20, cursor: 'pointer', boxShadow: '0 8px 32px rgba(192,57,43,0.4)', fontWeight: 800, whiteSpace: 'nowrap' }}
        >
          <span>{totalItems} item{totalItems > 1 ? 's' : ''} in cart</span>
          <span style={{ background: 'rgba(255,255,255,0.2)', padding: '2px 12px', borderRadius: 50, fontSize: 16, fontWeight: 900 }}>₹{total}</span>
          <span>Checkout →</span>
        </div>
      )}

      {/* ───── CHECKOUT MODAL ───── */}
      {isCheckoutOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 16 }}>
          <div style={{ background: '#fff', borderRadius: 20, width: '100%', maxWidth: 700, maxHeight: '92vh', overflowY: 'auto', position: 'relative', boxShadow: '0 32px 80px rgba(0,0,0,0.25)' }}>
            <button onClick={() => { setIsCheckoutOpen(false); setOrderComplete(false); }} style={{ position: 'absolute', top: 16, right: 16, background: '#f4f4f4', border: 'none', borderRadius: 50, width: 36, height: 36, fontSize: 16, cursor: 'pointer', fontWeight: 700, zIndex: 10 }}>✕</button>

            {orderComplete ? (
              <div style={{ padding: 60, textAlign: 'center' }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
                <h2 style={{ fontWeight: 900, fontSize: 28, marginBottom: 8 }}>Order Placed!</h2>
                <p style={{ color: '#666', marginBottom: 28 }}>Thank you, {formData.name}! Your order is being prepared.</p>
                <button onClick={() => { setIsCheckoutOpen(false); setOrderComplete(false); }} style={{ background: '#c0392b', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 32px', fontWeight: 800, fontSize: 16, cursor: 'pointer' }}>Back to Menu</button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>

                {/* Cart side */}
                <div style={{ flex: '1 1 240px', background: '#fdf6ee', padding: 28, borderRight: '1px solid #ece5da', minWidth: 220 }}>
                  <h3 style={{ fontWeight: 900, marginBottom: 20, fontSize: 18 }}>Your Order ({totalItems})</h3>
                  {cart.map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, fontSize: 14 }}>
                      <div>
                        <div style={{ fontWeight: 600 }}>{item.name}</div>
                        <div style={{ color: '#999', fontSize: 12 }}>₹{item.price} × {item.quantity}</div>
                      </div>
                      <div style={{ fontWeight: 800, color: '#c0392b' }}>₹{item.price * item.quantity}</div>
                    </div>
                  ))}
                  <div style={{ borderTop: '1px solid #ddd', paddingTop: 16, marginTop: 8, display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 900 }}>
                    <span>Total</span>
                    <span style={{ color: '#c0392b' }}>₹{total}</span>
                  </div>
                </div>

                {/* Form side */}
                <div style={{ flex: '2 1 340px', padding: 32 }}>
                  <h3 style={{ fontWeight: 900, marginBottom: 20, fontSize: 22 }}>Delivery Details</h3>
                  <form onSubmit={handleCheckout} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: '#555', display: 'block', marginBottom: 5, textTransform: 'uppercase', letterSpacing: 1 }}>Full Name</label>
                      <Input required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="Your name" style={{ borderColor: '#ddd', borderRadius: 8 }} />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: '#555', display: 'block', marginBottom: 5, textTransform: 'uppercase', letterSpacing: 1 }}>Phone Number</label>
                      <Input required value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 98765 43210" style={{ borderColor: '#ddd', borderRadius: 8 }} />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: '#555', display: 'block', marginBottom: 5, textTransform: 'uppercase', letterSpacing: 1 }}>Delivery Address</label>
                      <textarea required value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} placeholder="House number, street, landmark..." style={{ width: '100%', border: '1px solid #ddd', borderRadius: 8, padding: '10px 12px', fontSize: 14, minHeight: 80, resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box' }} />
                    </div>

                    {/* Payment */}
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: '#555', display: 'block', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 }}>Payment Method</label>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                        {[['Pay on Delivery', '💵'], ['QR Code / UPI', '📱']].map(([mode, icon]) => (
                          <div
                            key={mode}
                            onClick={() => setFormData({ ...formData, paymentMode: mode })}
                            style={{ border: `2px solid ${formData.paymentMode === mode ? '#c0392b' : '#e0e0e0'}`, background: formData.paymentMode === mode ? '#fef5f5' : '#fff', borderRadius: 10, padding: '12px 16px', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s' }}
                          >
                            <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
                            <div style={{ fontSize: 12, fontWeight: 700, color: formData.paymentMode === mode ? '#c0392b' : '#555' }}>{mode}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {formData.paymentMode === 'QR Code / UPI' && (
                      <div style={{ background: '#fdf6ee', border: '1px solid #ece5da', borderRadius: 12, padding: 20, textAlign: 'center' }}>
                        <img
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(`upi://pay?pa=yourupi@okaxis&pn=NarangAutomatedAgency&am=${total}&cu=INR&tn=GrilzAdda`)}`}
                          alt="UPI QR Code"
                          style={{ width: 140, height: 140, borderRadius: 8, background: '#fff', padding: 8, marginBottom: 12 }}
                        />
                        <p style={{ fontSize: 13, color: '#666', margin: '0 0 12px' }}>Scan with GPay, PhonePe, or Paytm<br/><strong style={{ color: '#c0392b' }}>₹{total}</strong></p>
                        <div style={{ borderTop: '1px solid #ddd', paddingTop: 12 }}>
                          <a
                            href={`upi://pay?pa=yourupi@okaxis&pn=NarangAutomatedAgency&am=${total}&cu=INR&tn=GrilzAdda`}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#c0392b', color: '#fff', textDecoration: 'none', borderRadius: 8, padding: '10px 20px', fontWeight: 800, fontSize: 14 }}
                          >
                            📱 Click to Pay via UPI App
                          </a>
                        </div>
                        <p style={{ fontSize: 11, color: '#999', margin: '10px 0 0' }}>After paying, click Confirm Order below</p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting || cart.length === 0}
                      style={{ background: isSubmitting ? '#ccc' : '#c0392b', color: '#fff', border: 'none', borderRadius: 10, padding: '16px', fontWeight: 900, fontSize: 17, cursor: isSubmitting ? 'not-allowed' : 'pointer', marginTop: 4, letterSpacing: '-0.2px' }}
                    >
                      {isSubmitting ? 'Placing Order...' : `Confirm Order · ₹${total}`}
                    </button>
                  </form>
                </div>

              </div>
            )}
          </div>
        </div>
      )}

      {/* ───── LOCATION SECTION ───── */}
      <section id="location" style={{ background: '#fff', borderTop: '1px solid #ece5da', padding: '64px 24px' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 3, color: '#c0392b', textTransform: 'uppercase', marginBottom: 10 }}>Find Us</div>
          <h2 style={{ fontSize: 36, fontWeight: 900, margin: '0 0 28px', letterSpacing: '-1px' }}>Visit or Call Us</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 48, flexWrap: 'wrap', marginBottom: 40 }}>
            <div>
              <div style={{ fontSize: 28, marginBottom: 8 }}>📍</div>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>Address</div>
              <div style={{ color: '#666', fontSize: 14, lineHeight: 1.6 }}>F-71, Shop No. 4<br/>Dilshad Colony, Delhi – 110095</div>
            </div>
            <div>
              <div style={{ fontSize: 28, marginBottom: 8 }}>📞</div>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>Call us</div>
              <a href="tel:+919313978327" style={{ color: '#c0392b', textDecoration: 'none', fontWeight: 700, display: 'block' }}>+91 9313978327</a>
              <a href="tel:+918130835750" style={{ color: '#c0392b', textDecoration: 'none', fontWeight: 700 }}>+91 8130835750</a>
            </div>
            <div>
              <div style={{ fontSize: 28, marginBottom: 8 }}>🚚</div>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>Delivery</div>
              <div style={{ color: '#666', fontSize: 14, lineHeight: 1.6 }}>Free above ₹249<br/>Upto 1 km radius</div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── FOOTER ───── */}
      <footer style={{ background: '#1a0a00', color: 'rgba(255,255,255,0.5)', textAlign: 'center', padding: '28px 24px 48px', fontSize: 13 }}>
        <div style={{ marginBottom: 6, fontWeight: 700, color: '#fff', fontSize: 15 }}>🔥 GRILZ ADDA</div>
        <div style={{ marginBottom: 4 }}>© {new Date().getFullYear()} Grilz Adda. All rights reserved.</div>
        <div>Powered by <span style={{ color: '#f39c12' }}>Narang Automated Agency</span></div>
      </footer>
    </div>
  );
}
