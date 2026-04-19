import { useState } from 'react';
import { Cake, Calendar, MapPin, Mail, Phone, Instagram, Heart, Sparkles, ChevronRight, Menu, X } from 'lucide-react';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cakeConfig, setCakeConfig] = useState({
    size: 'single',
    flavor: 'vanilla',
    frosting: '#F5E6D3',
    frostingName: 'Cream',
    decoration: 'sprinkles',
    occasion: 'birthday'
  });

  const sizes = [
    { id: 'single', label: 'Single Tier', price: 45, tiers: 1 },
    { id: 'double', label: '2 Tiers', price: 85, tiers: 2 },
    { id: 'triple', label: '3 Tiers', price: 140, tiers: 3 }
  ];

  const flavors = [
    { id: 'vanilla', label: 'Vanilla Bean', price: 0 },
    { id: 'chocolate', label: 'Rich Chocolate', price: 5 },
    { id: 'redvelvet', label: 'Red Velvet', price: 8 },
    { id: 'lemon', label: 'Lemon Drizzle', price: 5 },
    { id: 'caramel', label: 'Salted Caramel', price: 10 }
  ];

  const frostings = [
    { color: '#F5E6D3', name: 'Cream' },
    { color: '#D4A574', name: 'Caramel' },
    { color: '#FFF', name: 'White' },
    { color: '#C8D5B9', name: 'Sage' },
    { color: '#F4C2C2', name: 'Blush Pink' },
    { color: '#E6CFA7', name: 'Buttercream' }
  ];

  const decorations = [
    { id: 'sprinkles', label: 'Sprinkles', price: 5 },
    { id: 'flowers', label: 'Sugar Flowers', price: 15 },
    { id: 'topper', label: 'Custom Topper', price: 12 },
    { id: 'drip', label: 'Chocolate Drip', price: 8 },
    { id: 'none', label: 'Minimal', price: 0 }
  ];

  const occasions = [
    { id: 'birthday', label: 'Birthday' },
    { id: 'wedding', label: 'Wedding' },
    { id: 'engagement', label: 'Engagement' },
    { id: 'anniversary', label: 'Anniversary' },
    { id: 'babyshower', label: 'Baby Shower' },
    { id: 'other', label: 'Other' }
  ];

  const calculatePrice = () => {
    const size = sizes.find(s => s.id === cakeConfig.size);
    const flavor = flavors.find(f => f.id === cakeConfig.flavor);
    const decoration = decorations.find(d => d.id === cakeConfig.decoration);
    return size.price + flavor.price + decoration.price;
  };

  const products = [
    {
      name: 'Custom Cakes',
      desc: 'Show-stopping centerpieces for your biggest moments',
      img: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600&h=600&fit=crop'
    },
    {
      name: 'Cupcakes',
      desc: 'Perfectly portioned bites of joy',
      img: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=600&h=600&fit=crop'
    },
    {
      name: 'Brownies',
      desc: 'Rich, fudgy and utterly indulgent',
      img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=600&fit=crop'
    },
    {
      name: 'NYC Cookies',
      desc: 'Thick, gooey, loaded with the good stuff',
      img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&h=600&fit=crop'
    },
    {
      name: 'Blondies',
      desc: 'Our signature — buttery, chewy perfection',
      img: 'https://images.unsplash.com/photo-1621236378699-8597faf6a176?w=600&h=600&fit=crop'
    },
    {
      name: 'Custom Orders',
      desc: 'Dreaming of something special? Let\'s chat',
      img: 'https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=600&h=600&fit=crop'
    }
  ];

  const events = [
    {
      date: '03',
      month: 'May',
      title: 'Rochdale Artisan Market',
      location: 'Town Hall Square, Rochdale',
      time: '10:00 AM - 4:00 PM',
      desc: 'Pop-up stall with fresh blondies, brownies, and seasonal specials.'
    },
    {
      date: '17',
      month: 'May',
      title: 'Manchester Food Festival',
      location: 'Piccadilly Gardens, Manchester',
      time: '11:00 AM - 6:00 PM',
      desc: 'Sampling our NYC cookies and taking custom cake orders for the summer.'
    },
    {
      date: '08',
      month: 'Jun',
      title: 'Summer Wedding Fair',
      location: 'The Turnpike, Manchester',
      time: '12:00 PM - 5:00 PM',
      desc: 'Showcasing our wedding cake collection. Book a tasting!'
    },
    {
      date: '22',
      month: 'Jun',
      title: 'Bury Makers Market',
      location: 'Bury Market, Bury',
      time: '9:00 AM - 3:00 PM',
      desc: 'Full range available. First 20 customers get a free blondie sample!'
    }
  ];

  const gallery = [
    'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1562440499-64c9a111f713?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1599785209707-a456fc1337e0?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1519869325930-281384150729?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1557979619-445218f326b9?w=500&h=500&fit=crop'
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Georgia, serif' }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cake className="w-6 h-6" style={{ color: '#B08968' }} />
            <span className="text-xl tracking-wide" style={{ color: '#6B4F3A', letterSpacing: '0.05em' }}>
              Blondie Bites
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm" style={{ color: '#6B4F3A' }}>
            {['Home', 'About', 'Menu', 'Customise', 'Events', 'Gallery', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="hover:opacity-60 transition-opacity tracking-wide"
              >
                {item}
              </button>
            ))}
          </div>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 px-6 py-4 flex flex-col gap-4 text-sm" style={{ color: '#6B4F3A' }}>
            {['Home', 'About', 'Menu', 'Customise', 'Events', 'Gallery', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-left hover:opacity-60"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="home" className="pt-24 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full opacity-20" style={{ backgroundColor: '#C8D5B9', filter: 'blur(80px)' }} />
        <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full opacity-30" style={{ backgroundColor: '#E6CFA7', filter: 'blur(80px)' }} />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ backgroundColor: '#F5EDE0', color: '#B08968' }}>
              <Sparkles className="w-4 h-4" />
              <span className="text-xs tracking-widest uppercase">Handmade with love</span>
            </div>
            <h1 className="text-5xl md:text-7xl mb-6 leading-tight" style={{ color: '#6B4F3A', fontFamily: 'Georgia, serif' }}>
              Sweet moments,<br />
              <em style={{ color: '#8FA07A' }}>made memorable</em>
            </h1>
            <p className="text-lg mb-8 leading-relaxed max-w-md" style={{ color: '#8B7355' }}>
              Bespoke bakes for birthdays, weddings, engagements and every celebration in between. Crafted with care, designed for you.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo('customise')}
                className="px-8 py-4 rounded-full text-white text-sm tracking-wide hover:opacity-90 transition-all hover:scale-105"
                style={{ backgroundColor: '#B08968' }}
              >
                Design Your Cake
                <ChevronRight className="w-4 h-4 inline ml-2" />
              </button>
              <button
                onClick={() => scrollTo('menu')}
                className="px-8 py-4 rounded-full text-sm tracking-wide border-2 transition-all hover:scale-105"
                style={{ borderColor: '#C8D5B9', color: '#6B4F3A' }}
              >
                Browse Menu
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-full overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=800&fit=crop"
                alt="Custom cake"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#C8D5B9' }}>
                <Heart className="w-6 h-6 text-white" fill="white" />
              </div>
              <div>
                <p className="text-xs" style={{ color: '#8B7355' }}>Trusted by</p>
                <p className="text-sm font-semibold" style={{ color: '#6B4F3A' }}>500+ happy clients</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6" style={{ backgroundColor: '#FDFBF7' }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#8FA07A' }}>Our Story</p>
          <h2 className="text-4xl md:text-5xl mb-6" style={{ color: '#6B4F3A' }}>
            Baked with <em style={{ color: '#8FA07A' }}>heart</em>
          </h2>
          <p className="text-lg leading-relaxed mb-6" style={{ color: '#8B7355' }}>
            Blondie Bites was born from a love of turning life's biggest moments into edible art. Every cake, cupcake, and cookie is made from scratch in small batches — because you deserve something truly special.
          </p>
          <p className="text-lg leading-relaxed" style={{ color: '#8B7355' }}>
            Whether you're planning a dream wedding, a milestone birthday, or just want to treat someone you love, we craft each order to be as unique as the occasion itself.
          </p>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#8FA07A' }}>Our Menu</p>
            <h2 className="text-4xl md:text-5xl" style={{ color: '#6B4F3A' }}>
              Everything <em style={{ color: '#8FA07A' }}>delicious</em>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-square rounded-3xl overflow-hidden mb-4 shadow-md">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <h3 className="text-xl mb-2" style={{ color: '#6B4F3A' }}>{product.name}</h3>
                <p className="text-sm" style={{ color: '#8B7355' }}>{product.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customiser */}
      <section id="customise" className="py-20 px-6" style={{ backgroundColor: '#FDFBF7' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#8FA07A' }}>Design Your Dream</p>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ color: '#6B4F3A' }}>
              Cake <em style={{ color: '#8FA07A' }}>Customiser</em>
            </h2>
            <p className="text-lg" style={{ color: '#8B7355' }}>Build your perfect cake and watch it come to life</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Live Preview */}
            <div className="lg:sticky lg:top-24">
              <div className="bg-white rounded-3xl p-8 shadow-lg" style={{ border: '1px solid #F5EDE0' }}>
                <div className="aspect-square flex items-end justify-center relative overflow-hidden rounded-2xl" style={{ background: 'linear-gradient(180deg, #FDFBF7 0%, #F5EDE0 100%)' }}>
                  <CakePreview config={cakeConfig} />
                </div>
                <div className="mt-6 flex items-center justify-between pt-6 border-t" style={{ borderColor: '#F5EDE0' }}>
                  <div>
                    <p className="text-xs tracking-widest uppercase" style={{ color: '#8FA07A' }}>Estimated</p>
                    <p className="text-3xl" style={{ color: '#6B4F3A' }}>£{calculatePrice()}</p>
                  </div>
                  <button
                    onClick={() => scrollTo('contact')}
                    className="px-6 py-3 rounded-full text-white text-sm hover:opacity-90 transition-opacity"
                    style={{ backgroundColor: '#B08968' }}
                  >
                    Order This Cake
                  </button>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="space-y-8">
              {/* Size */}
              <div>
                <h3 className="text-sm tracking-widest uppercase mb-4" style={{ color: '#8FA07A' }}>Size</h3>
                <div className="grid grid-cols-3 gap-3">
                  {sizes.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setCakeConfig({ ...cakeConfig, size: s.id })}
                      className={`p-4 rounded-2xl border-2 transition-all text-center ${cakeConfig.size === s.id ? 'scale-105' : ''}`}
                      style={{
                        borderColor: cakeConfig.size === s.id ? '#B08968' : '#F5EDE0',
                        backgroundColor: cakeConfig.size === s.id ? '#F5EDE0' : 'white',
                        color: '#6B4F3A'
                      }}
                    >
                      <div className="text-sm">{s.label}</div>
                      <div className="text-xs mt-1 opacity-60">from £{s.price}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Flavor */}
              <div>
                <h3 className="text-sm tracking-widest uppercase mb-4" style={{ color: '#8FA07A' }}>Flavour</h3>
                <div className="grid grid-cols-2 gap-3">
                  {flavors.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setCakeConfig({ ...cakeConfig, flavor: f.id })}
                      className="p-3 rounded-2xl border-2 transition-all text-left text-sm"
                      style={{
                        borderColor: cakeConfig.flavor === f.id ? '#B08968' : '#F5EDE0',
                        backgroundColor: cakeConfig.flavor === f.id ? '#F5EDE0' : 'white',
                        color: '#6B4F3A'
                      }}
                    >
                      {f.label}
                      {f.price > 0 && <span className="opacity-60 text-xs ml-2">+£{f.price}</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Frosting Color */}
              <div>
                <h3 className="text-sm tracking-widest uppercase mb-4" style={{ color: '#8FA07A' }}>Frosting Colour</h3>
                <div className="flex flex-wrap gap-3">
                  {frostings.map((f) => (
                    <button
                      key={f.color}
                      onClick={() => setCakeConfig({ ...cakeConfig, frosting: f.color, frostingName: f.name })}
                      className="flex flex-col items-center gap-2 group"
                    >
                      <div
                        className="w-14 h-14 rounded-full shadow-md transition-all group-hover:scale-110"
                        style={{
                          backgroundColor: f.color,
                          border: cakeConfig.frosting === f.color ? '3px solid #B08968' : '3px solid white',
                          boxShadow: cakeConfig.frosting === f.color ? '0 0 0 2px #B08968' : '0 4px 6px rgba(0,0,0,0.1)'
                        }}
                      />
                      <span className="text-xs" style={{ color: '#6B4F3A' }}>{f.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Decorations */}
              <div>
                <h3 className="text-sm tracking-widest uppercase mb-4" style={{ color: '#8FA07A' }}>Decorations</h3>
                <div className="grid grid-cols-2 gap-3">
                  {decorations.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setCakeConfig({ ...cakeConfig, decoration: d.id })}
                      className="p-3 rounded-2xl border-2 transition-all text-left text-sm"
                      style={{
                        borderColor: cakeConfig.decoration === d.id ? '#B08968' : '#F5EDE0',
                        backgroundColor: cakeConfig.decoration === d.id ? '#F5EDE0' : 'white',
                        color: '#6B4F3A'
                      }}
                    >
                      {d.label}
                      {d.price > 0 && <span className="opacity-60 text-xs ml-2">+£{d.price}</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Occasion */}
              <div>
                <h3 className="text-sm tracking-widest uppercase mb-4" style={{ color: '#8FA07A' }}>Occasion</h3>
                <div className="flex flex-wrap gap-2">
                  {occasions.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setCakeConfig({ ...cakeConfig, occasion: o.id })}
                      className="px-4 py-2 rounded-full border-2 transition-all text-sm"
                      style={{
                        borderColor: cakeConfig.occasion === o.id ? '#8FA07A' : '#F5EDE0',
                        backgroundColor: cakeConfig.occasion === o.id ? '#C8D5B9' : 'white',
                        color: '#6B4F3A'
                      }}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#8FA07A' }}>What's On</p>
            <h2 className="text-4xl md:text-5xl" style={{ color: '#6B4F3A' }}>
              Upcoming <em style={{ color: '#8FA07A' }}>Events</em>
            </h2>
          </div>
          <div className="space-y-4">
            {events.map((event, i) => (
              <div
                key={i}
                className="flex flex-col md:flex-row gap-6 p-6 rounded-3xl transition-all hover:shadow-lg group"
                style={{ backgroundColor: '#FDFBF7', border: '1px solid #F5EDE0' }}
              >
                <div
                  className="flex-shrink-0 w-20 h-20 rounded-2xl flex flex-col items-center justify-center text-white"
                  style={{ backgroundColor: '#B08968' }}
                >
                  <span className="text-2xl leading-none">{event.date}</span>
                  <span className="text-xs tracking-widest uppercase mt-1">{event.month}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl mb-2" style={{ color: '#6B4F3A' }}>{event.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm mb-2" style={{ color: '#8FA07A' }}>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {event.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" /> {event.time}
                    </span>
                  </div>
                  <p className="text-sm" style={{ color: '#8B7355' }}>{event.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-20 px-6" style={{ backgroundColor: '#FDFBF7' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#8FA07A' }}>Past Creations</p>
            <h2 className="text-4xl md:text-5xl" style={{ color: '#6B4F3A' }}>
              Our <em style={{ color: '#8FA07A' }}>Gallery</em>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gallery.map((img, i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden group cursor-pointer">
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#8FA07A' }}>Get in Touch</p>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ color: '#6B4F3A' }}>
              Let's bake something <em style={{ color: '#8FA07A' }}>beautiful</em>
            </h2>
            <p className="text-lg" style={{ color: '#8B7355' }}>
              Ready to place an order or have a question? Drop us a line.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 rounded-2xl" style={{ backgroundColor: '#FDFBF7' }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#C8D5B9' }}>
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#8FA07A' }}>Email</p>
                  <p style={{ color: '#6B4F3A' }}>hello@blondiebites.co.uk</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-6 rounded-2xl" style={{ backgroundColor: '#FDFBF7' }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#C8D5B9' }}>
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#8FA07A' }}>Phone</p>
                  <p style={{ color: '#6B4F3A' }}>+44 7700 900000</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-6 rounded-2xl" style={{ backgroundColor: '#FDFBF7' }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#C8D5B9' }}>
                  <Instagram className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#8FA07A' }}>Follow</p>
                  <p style={{ color: '#6B4F3A' }}>@blondiebites</p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl" style={{ backgroundColor: '#FDFBF7', border: '1px solid #F5EDE0' }}>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl border outline-none"
                  style={{ borderColor: '#F5EDE0', backgroundColor: 'white', color: '#6B4F3A' }}
                />
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-4 py-3 rounded-xl border outline-none"
                  style={{ borderColor: '#F5EDE0', backgroundColor: 'white', color: '#6B4F3A' }}
                />
                <textarea
                  placeholder="Tell us about your order..."
                  rows="4"
                  className="w-full px-4 py-3 rounded-xl border outline-none resize-none"
                  style={{ borderColor: '#F5EDE0', backgroundColor: 'white', color: '#6B4F3A' }}
                />
                <button
                  className="w-full px-6 py-3 rounded-full text-white text-sm tracking-wide hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: '#B08968' }}
                >
                  Send Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t" style={{ backgroundColor: '#FDFBF7', borderColor: '#F5EDE0' }}>
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Cake className="w-5 h-5" style={{ color: '#B08968' }} />
            <span className="text-lg" style={{ color: '#6B4F3A', letterSpacing: '0.05em' }}>Blondie Bites</span>
          </div>
          <p className="text-sm mb-2" style={{ color: '#8B7355' }}>Handmade in Rochdale, delivered with love.</p>
          <p className="text-xs" style={{ color: '#A89580' }}>© 2026 Blondie Bites. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function CakePreview({ config }) {
  const tiers = config.size === 'single' ? 1 : config.size === 'double' ? 2 : 3;
  const frosting = config.frosting;
  const decoration = config.decoration;

  const tierData = [];
  if (tiers === 1) {
    tierData.push({ width: 200, height: 120, y: 280 });
  } else if (tiers === 2) {
    tierData.push({ width: 200, height: 100, y: 300 });
    tierData.push({ width: 140, height: 90, y: 210 });
  } else {
    tierData.push({ width: 220, height: 90, y: 310 });
    tierData.push({ width: 160, height: 80, y: 230 });
    tierData.push({ width: 110, height: 70, y: 160 });
  }

  const darken = (hex, amount = 20) => {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.max(0, (num >> 16) - amount);
    const g = Math.max(0, ((num >> 8) & 0x00ff) - amount);
    const b = Math.max(0, (num & 0x0000ff) - amount);
    return `rgb(${r},${g},${b})`;
  };

  return (
    <svg viewBox="0 0 400 420" className="w-full h-full max-w-sm">
      {/* Plate */}
      <ellipse cx="200" cy="405" rx="160" ry="12" fill="#E6CFA7" opacity="0.5" />
      <ellipse cx="200" cy="400" rx="150" ry="10" fill="#D4A574" />

      {/* Tiers */}
      {tierData.map((tier, i) => {
        const topTier = i === tierData.length - 1;
        return (
          <g key={i}>
            <ellipse
              cx="200"
              cy={tier.y + tier.height + 2}
              rx={tier.width / 2}
              ry="6"
              fill="#000"
              opacity="0.1"
            />
            <rect
              x={200 - tier.width / 2}
              y={tier.y}
              width={tier.width}
              height={tier.height}
              fill={frosting}
              stroke={darken(frosting, 30)}
              strokeWidth="1"
              rx="4"
            />
            <ellipse
              cx="200"
              cy={tier.y}
              rx={tier.width / 2}
              ry="10"
              fill={frosting}
              stroke={darken(frosting, 30)}
              strokeWidth="1"
            />

            {decoration === 'drip' &&
              Array.from({ length: Math.floor(tier.width / 20) }).map((_, j) => {
                const x = 200 - tier.width / 2 + 10 + j * 20;
                const h = 15 + (j % 3) * 8;
                return (
                  <path
                    key={j}
                    d={`M ${x} ${tier.y + 5} Q ${x} ${tier.y + h + 5}, ${x + 5} ${tier.y + h + 8} Q ${x + 10} ${tier.y + h + 5}, ${x + 10} ${tier.y + 5} Z`}
                    fill="#4A2C20"
                  />
                );
              })}

            {decoration === 'sprinkles' &&
              Array.from({ length: Math.floor(tier.width / 8) }).map((_, j) => {
                const angle = (j * 137) % 360;
                const x = 200 - tier.width / 2 + 15 + ((j * 13) % (tier.width - 30));
                const y = tier.y + 10 + ((j * 7) % (tier.height - 15));
                const colors = ['#F4C2C2', '#C8D5B9', '#E6CFA7', '#B08968', '#8FA07A'];
                return (
                  <rect
                    key={j}
                    x={x}
                    y={y}
                    width="2"
                    height="6"
                    fill={colors[j % colors.length]}
                    transform={`rotate(${angle} ${x + 1} ${y + 3})`}
                  />
                );
              })}

            {decoration === 'flowers' &&
              topTier &&
              Array.from({ length: 5 }).map((_, j) => {
                const x = 200 - tier.width / 2 + 15 + j * ((tier.width - 30) / 4);
                const y = tier.y - 5;
                return (
                  <g key={j}>
                    {[0, 72, 144, 216, 288].map((rot, k) => (
                      <ellipse
                        key={k}
                        cx={x}
                        cy={y - 3}
                        rx="2.5"
                        ry="5"
                        fill="#F4C2C2"
                        transform={`rotate(${rot} ${x} ${y})`}
                      />
                    ))}
                    <circle cx={x} cy={y} r="1.8" fill="#E6CFA7" />
                  </g>
                );
              })}

            {decoration === 'flowers' && !topTier &&
              Array.from({ length: 3 }).map((_, j) => {
                const x = 200 - tier.width / 2 + 25 + j * ((tier.width - 50) / 2);
                const y = tier.y + tier.height / 2;
                return (
                  <g key={j}>
                    {[0, 72, 144, 216, 288].map((rot, k) => (
                      <ellipse
                        key={k}
                        cx={x}
                        cy={y - 2.5}
                        rx="2"
                        ry="4"
                        fill="#C8D5B9"
                        transform={`rotate(${rot} ${x} ${y})`}
                      />
                    ))}
                    <circle cx={x} cy={y} r="1.5" fill="#E6CFA7" />
                  </g>
                );
              })}
          </g>
        );
      })}

      {decoration === 'topper' && (
        <g>
          <line
            x1="200"
            y1={tierData[tierData.length - 1].y - 35}
            x2="200"
            y2={tierData[tierData.length - 1].y}
            stroke="#B08968"
            strokeWidth="1.5"
          />
          <path
            d={`M 180 ${tierData[tierData.length - 1].y - 50} Q 200 ${tierData[tierData.length - 1].y - 60}, 220 ${tierData[tierData.length - 1].y - 50} L 215 ${tierData[tierData.length - 1].y - 35} L 200 ${tierData[tierData.length - 1].y - 40} L 185 ${tierData[tierData.length - 1].y - 35} Z`}
            fill="#C8D5B9"
            stroke="#8FA07A"
            strokeWidth="1"
          />
          <text
            x="200"
            y={tierData[tierData.length - 1].y - 43}
            textAnchor="middle"
            fontSize="8"
            fill="#6B4F3A"
            fontFamily="Georgia"
          >
            Love
          </text>
        </g>
      )}
    </svg>
  );
}