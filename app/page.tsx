import Image from "next/image";

export default function Home() {
  return (
    <main className="pt-24 overflow-x-hidden">
      {/* Background Blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[20%] -right-[5%] w-[30%] h-[30%] bg-secondary-container/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Hero Section */}
      <section className="max-layout-width px-6 md:px-12 lg:px-16 py-12 md:py-24 grid lg:grid-cols-2 gap-12 lg:gap-24 items-center" id="home">
        <div className="order-2 lg:order-1 space-y-6 md:space-y-10 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-[10px] md:text-xs font-bold border border-primary/10 tracking-widest uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available in 20+ Cities
          </div>
          <h1 className="font-headline text-5xl md:text-7xl xl:text-8xl 2xl:text-9xl font-extrabold text-on-surface tracking-tighter leading-[0.95] md:leading-[0.9]">
            Fresh Milk, <br /><span className="text-primary italic">Direct from Dairy</span>
          </h1>
          <p className="text-base md:text-xl xl:text-2xl text-on-surface-variant max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            Revolutionizing the way you source your morning essentials. Connect with trusted local dairies and experience farm-fresh quality daily.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
            <button className="group bg-primary text-on-primary px-8 md:px-10 py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-95">
              <span className="material-symbols-outlined transition-transform group-hover:translate-y-1">download</span>
              Download App
            </button>
            <button className="bg-surface-container-high text-on-surface px-8 md:px-10 py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg flex items-center justify-center gap-2 hover:bg-surface-container-highest transition-all border border-outline-variant/20 shadow-sm active:scale-95">
              Register as Dairy
            </button>
          </div>
        </div>
        <div className="order-1 lg:order-2 relative group px-4 md:px-0">
          <div className="absolute -inset-10 -z-10 bg-primary/5 rounded-[4rem] blur-[80px] rotate-6 group-hover:rotate-12 transition-transform duration-700"></div>
          <div className="animate-float">
            <Image
              className="w-full h-auto rounded-[2.5rem] md:rounded-[4rem] object-cover aspect-[4/5] shadow-2xl transition-all duration-700 hover:scale-[1.02]"
              alt="Fresh milk bottles"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxyz9ERQrlv5DVYdiPzPD_mLTZDsQ1R7YPfdNSr2PvAwGJ60U6EU-2zFc__24dHJqr9SiM0LxW21_gzWJS4Yz3qkiXBUVBI51qT1MvoYkhwNfNfHQ8KYYe8FwRWq535PZbN_aZEBGEmiDVaIDOtMkwAivPxNQw5qoYEgF74gfHE6RF_ENhtLDHqBa39g6hOTP5tOeBjP3hguNvRpCC8MXQ_X7dL5AuIlB9DSRy7fo7-Yp_rKwhau8ykIVQ2-MZbijWqzqwZ9njYgs"
              width={600}
              height={750}
              priority
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-surface-container-low/50 backdrop-blur-3xl py-20 md:py-32 rounded-[3rem] md:rounded-[5rem] mx-4 md:mx-12 lg:mx-16 mb-24 border border-outline-variant/10" id="how-it-works">
        <div className="max-layout-width px-6 md:px-12 lg:px-16">
          <div className="text-center mb-16 md:mb-24">
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs mb-4 block">The Process</span>
            <h2 className="font-headline text-4xl md:text-6xl xl:text-7xl font-bold tracking-tight">How It Works</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { icon: 'location_on', title: 'Discover nearby dairies', desc: 'Browse a curated list of trusted local dairies in your immediate vicinity using GPS.' },
              { icon: 'compare_arrows', title: 'Compare & connect', desc: 'Check reviews, delivery timings, and pricing. Connect with one that fits your family\'s needs.' },
              { icon: 'local_shipping', title: 'Get daily fresh milk', desc: 'Enjoy fresh milk delivered to your door every morning without subscription overheads.' }
            ].map((step, idx) => (
              <div key={idx} className="bg-white/40 backdrop-blur-sm p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] bento-card border border-white/40 flex flex-col items-center text-center group">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 text-primary rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center mb-6 md:mb-10 transition-all group-hover:rotate-12 group-hover:scale-110">
                  <span className="material-symbols-outlined text-3xl md:text-4xl">{step.icon}</span>
                </div>
                <h3 className="font-headline text-xl md:text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-on-surface-variant leading-relaxed text-sm md:text-base font-medium">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="max-layout-width px-6 md:px-12 lg:px-16 py-20 md:py-32">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-surface-container-high/40 rounded-[3rem] p-10 md:p-16 overflow-hidden relative group bento-card border border-outline-variant/10">
            <div className="relative z-10 flex flex-col h-full justify-center">
              <span className="bg-primary/10 text-primary px-4 py-1 rounded-full text-[10px] font-bold mb-6 inline-block w-fit tracking-widest border border-primary/10 uppercase">FOR CONSUMERS</span>
              <h3 className="font-headline text-4xl md:text-6xl xl:text-7xl font-bold mb-8 tracking-tighter leading-none">Pure Joy, <br/>Simplified.</h3>
              <ul className="space-y-4 md:space-y-6 mb-10">
                {['Find nearby dairies instantly', 'Compare price, timing & quality', 'Easy management of daily quantity', 'No hidden subscription fees'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4 font-bold text-base md:text-xl"><span className="material-symbols-outlined text-primary bg-primary/10 p-1.5 rounded-full text-sm md:text-base">check</span> {item}</li>
                ))}
              </ul>
            </div>
            <div className="absolute -bottom-10 -right-10 w-80 h-80 bg-primary/5 rounded-full blur-[100px] transition-transform duration-700 group-hover:scale-125"></div>
          </div>
          <div className="lg:col-span-5 bg-primary rounded-[3rem] p-10 md:p-16 text-on-primary flex flex-col justify-between bento-card shadow-2xl shadow-primary/20 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
            <div className="relative z-10">
              <span className="bg-white/20 px-4 py-1 rounded-full text-[10px] font-bold mb-6 inline-block uppercase tracking-widest border border-white/10">FOR DAIRIES</span>
              <h3 className="font-headline text-4xl md:text-5xl xl:text-6xl font-bold mb-8 tracking-tighter leading-none">Grow Your <br/>Dairy Brand.</h3>
              <p className="text-primary-fixed/80 text-lg md:text-xl mb-12 leading-relaxed font-medium">Modernize your delivery routes and scale your customer base with our enterprise-grade digital tools.</p>
            </div>
            <div className="relative z-10 space-y-6 pt-12 border-t border-white/10">
              <div className="flex justify-between items-center">
                <span className="font-medium text-sm md:text-base opacity-80 uppercase tracking-widest">Monthly Reach</span>
                <span className="font-bold text-2xl md:text-3xl tracking-tighter">2k+ Users</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium text-sm md:text-base opacity-80 uppercase tracking-widest">Admin Fee</span>
                <span className="font-bold text-2xl md:text-3xl tracking-tighter">₹99/mo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-20 md:py-32 bg-surface">
        <div className="max-layout-width px-6 md:px-12 lg:px-16">
          <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-16 md:mb-24 gap-8 text-center lg:text-left">
            <div className="max-w-2xl mx-auto lg:mx-0">
              <span className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs mb-4 block">Innovation</span>
              <h2 className="font-headline text-4xl md:text-6xl xl:text-7xl font-bold tracking-tight leading-none">Smart Features for Fresh Living</h2>
            </div>
            <p className="text-on-surface-variant max-w-xs mx-auto lg:mx-0 text-base md:text-xl font-medium leading-snug lg:pb-2">Everything you need to manage your daily dairy needs from a single tap.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              { icon: 'my_location', title: 'Location Discovery', desc: 'Hyper-local dairy discovery ensuring you only see providers who can deliver to your doorstep.' },
              { icon: 'tune', title: 'Advanced Filters', desc: 'Filter by milk type (A1, A2, Buffalo), fat content, or specific delivery slots.' },
              { icon: 'track_changes', title: 'Delivery Tracking', desc: 'Real-time status updates from the moment the milk leaves the dairy until it reaches you.' },
              { icon: 'add_shopping_cart', title: 'Extra Order Support', desc: 'Hosting guests? One-tap request for additional quantity for the next morning.' },
              { icon: 'verified', title: 'Trust System', desc: 'Verified ratings and reviews from your neighbors to ensure consistent quality.' },
              { icon: 'calendar_today', title: 'Pause Anytime', desc: 'Going on vacation? Pause delivery with a single toggle in the app.' }
            ].map((feature, idx) => (
              <div key={idx} className="p-8 md:p-10 border border-outline-variant/10 rounded-[2.5rem] md:rounded-[3rem] bento-card hover:bg-white flex flex-col items-start group shadow-sm">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-surface-container rounded-2xl flex items-center justify-center mb-8 transition-all group-hover:bg-primary group-hover:text-on-primary group-hover:rotate-6">
                   <span className="material-symbols-outlined text-2xl md:text-3xl">{feature.icon}</span>
                </div>
                <h4 className="font-headline text-xl md:text-2xl font-bold mb-4">{feature.title}</h4>
                <p className="text-on-surface-variant leading-relaxed text-sm md:text-base font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 md:py-32 bg-surface" id="pricing">
        <div className="max-layout-width px-6 md:px-12 lg:px-16">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="font-headline text-4xl md:text-7xl xl:text-8xl font-bold tracking-tighter mb-4 leading-none">Simple, Fair Pricing</h2>
            <p className="text-base md:text-2xl font-medium text-on-surface-variant">No hidden fees. Just pure partnership.</p>
          </div>
          <div className="max-w-2xl mx-auto bg-white p-10 md:p-16 rounded-[3rem] md:rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(13,99,27,0.1)] relative border border-outline-variant/10 group">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-6 md:px-8 py-2 md:py-3 rounded-full text-[10px] md:text-xs font-bold tracking-[0.2em] shadow-xl border-4 border-surface group-hover:scale-110 transition-transform uppercase">Standard Plan</div>
            <div className="text-center space-y-4 mb-12 md:mb-16">
               <h3 className="font-headline text-2xl md:text-3xl font-bold">Enterprise Access</h3>
               <div className="flex items-baseline justify-center gap-2">
                 <span className="text-6xl md:text-8xl xl:text-9xl font-black tracking-tighter">₹99</span>
                 <span className="text-on-surface-variant text-lg md:text-2xl font-bold">/month</span>
               </div>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
              {[
                { label: 'Unlimited customers', desc: 'Scale without limits' },
                { label: 'Delivery tracking', desc: 'Real-time logistics' },
                { label: 'Billing reports', desc: 'Automated finance' },
                { label: 'Priority listing', desc: 'Higher visibility' }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center"><span className="material-symbols-outlined text-primary text-base font-black">check</span></div>
                  <div>
                    <p className="font-bold text-base md:text-lg leading-none mb-1">{item.label}</p>
                    <p className="text-xs md:text-sm text-on-surface-variant font-medium">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <button className="w-full bg-primary text-on-primary py-5 md:py-7 rounded-2xl md:rounded-3xl font-black text-lg md:text-2xl hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-95 tracking-tight uppercase">
              Start Selling Now
            </button>
          </div>
          <p className="mt-12 text-center text-on-surface-variant font-black opacity-40 uppercase tracking-[0.3em] text-[10px] md:text-xs">Free for users. No commission on orders.</p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-32 max-layout-width px-6 md:px-12 lg:px-16 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center" id="about">
        <div className="order-2 lg:order-1 relative px-4 md:px-0">
           <div className="absolute -inset-8 bg-secondary-container/10 rounded-[3rem] -rotate-3 transition-transform hover:rotate-0 duration-700"></div>
           <Image
            className="w-full rounded-[2.5rem] md:rounded-[4rem] h-[400px] md:h-[600px] object-cover shadow-2xl relative"
            alt="Dairy pasture"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAopASHeE25Uc1C6MvWDGSnqX2yXlyEH2c6frexgL0p5Tsz8E6aHjm5uM0p_YSePog6yTNnX6qImcdPVbcZWz7Mj8krRYTt0Zll6oTg04ovEO4vs1q3qGBGuZnWU4ah1wokAJm5HulbRQfwV2PUYZ29FXiExX_XAsLpq9nQxJuU_t8o2GjQ0b6gZpPNheMCMnV6hswD5zJG-hlfN03kAfyKIKhHWF3DXEEeOnEgkjR-4FKnNJJOxvQmQb-ATQhtZy-8qK4ohwrH6JM"
            width={600}
            height={500}
          />
        </div>
        <div className="order-1 lg:order-2 space-y-6 md:space-y-10 text-center lg:text-left">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs block">Our Story</span>
          <h2 className="font-headline text-4xl md:text-7xl xl:text-8xl font-bold tracking-tighter leading-none">Bridging the Gap, <br/>One Glass at a Time</h2>
          <p className="text-base md:text-2xl font-medium text-on-surface-variant leading-relaxed mx-auto lg:mx-0 max-w-xl">
            Milko was born out of a simple observation: pure, local farm milk was becoming a luxury. We've replaced complex supply chains with a direct digital link.
          </p>
          <div className="pt-8 flex flex-row gap-8 md:gap-16 justify-center lg:justify-start">
             <div>
                <p className="text-4xl md:text-6xl xl:text-7xl font-black tracking-tighter text-primary">500+</p>
                <p className="font-bold text-[10px] md:text-xs uppercase tracking-widest opacity-60">Dairies Joined</p>
             </div>
             <div>
                <p className="text-4xl md:text-6xl xl:text-7xl font-black tracking-tighter text-primary">50k+</p>
                <p className="font-bold text-[10px] md:text-xs uppercase tracking-widest opacity-60">Daily Deliveries</p>
             </div>
          </div>
        </div>
      </section>
    </main>
  );
}
