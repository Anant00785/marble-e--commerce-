import { Instagram, Twitter, Facebook, Youtube, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const quickLinks = ['Furniture', 'Marble Tiles', 'Home Decor', 'Custom Tiles', 'About Us', 'Careers'];
const socialLinks = [
  { icon: <Instagram size={18} />, label: 'Instagram', href: '#' },
  { icon: <Twitter size={18} />, label: 'Twitter', href: '#' },
  { icon: <Facebook size={18} />, label: 'Facebook', href: '#' },
  { icon: <Youtube size={18} />, label: 'YouTube', href: '#' },
];

export default function Footer({ onTabChange }) {
  return (
    <footer className="bg-dark-DEFAULT text-white">
      {/* Gold top accent */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-gold-DEFAULT to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="font-serif text-2xl tracking-widest mb-4">MARBLÉ CASA</div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Premium furniture, marble tiles and interior design services. 
              Your one-stop destination for a beautiful home.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold-DEFAULT transition-colors duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-xs font-medium tracking-widest uppercase text-gold-DEFAULT mb-5">Quick Links</div>
            <ul className="space-y-3">
              {quickLinks.map(l => (
                <li key={l}>
                  <button
                    onClick={() => onTabChange(l === 'Furniture' || l === 'Marble Tiles' || l === 'Home Decor' ? 'shop' : l === 'Custom Tiles' ? 'customizer' : 'home')}
                    className="text-white/60 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block transition-transform duration-200"
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="text-xs font-medium tracking-widest uppercase text-gold-DEFAULT mb-5">Contact Us</div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <MapPin size={15} className="text-gold-DEFAULT shrink-0 mt-0.5" />
                <span>204, Design Hub, Bandra West<br />Mumbai, Maharashtra 400050</span>
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <Phone size={15} className="text-gold-DEFAULT shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <Mail size={15} className="text-gold-DEFAULT shrink-0" />
                <span>hello@marblecasa.in</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <div className="text-xs font-medium tracking-widest uppercase text-gold-DEFAULT mb-5">Newsletter</div>
            <p className="text-white/50 text-sm mb-5 leading-relaxed">
              Get design inspiration, new arrivals and exclusive offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white/10 text-white placeholder-white/40 text-sm px-4 py-3 rounded-full border border-white/10 focus:outline-none focus:border-gold-DEFAULT transition-colors"
              />
              <button className="bg-gold-DEFAULT p-3 rounded-full hover:bg-gold-dark transition-colors shrink-0">
                <ArrowRight size={16} />
              </button>
            </div>
            <div className="text-white/30 text-xs mt-3">No spam. Unsubscribe anytime.</div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-xs">
          <div>© 2026 Marblé Casa · All Rights Reserved</div>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map(l => (
              <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
