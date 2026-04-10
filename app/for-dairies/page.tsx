import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Milko | For Dairies",
  description: "Digitize Your Dairy Legacy. Milko empowers local dairy owners with professional tools to manage deliveries, payments, and customer growth.",
};

export default function ForDairies() {
  return (
    <main className="pt-24 overflow-x-hidden">
      {/* Hero Section */}
      <section className="px-6 md:px-12 lg:px-16 py-12 md:py-20 max-layout-width grid lg:grid-cols-2 gap-12 md:gap-24 items-center">
        <div className="space-y-6 md:space-y-10 text-center lg:text-left">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs block">Partner with us</span>
          <h1 className="text-5xl md:text-7xl xl:text-8xl 2xl:text-9xl font-extrabold font-headline text-on-surface tracking-tighter leading-[0.95] md:leading-[0.85]">
            Digitize Your <br /><span className="text-primary">Dairy Legacy.</span>
          </h1>
          <p className="text-base md:text-xl xl:text-2xl text-on-surface-variant max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            Milko empowers local dairy owners with professional tools to manage deliveries, payments, and customer growth in one seamless platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center lg:justify-start pt-4">
            <button className="bg-primary text-on-primary px-10 py-4 md:py-5 rounded-2xl font-black text-base md:text-xl shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-95 uppercase tracking-tight">
              Register Now
            </button>
            <button className="bg-surface-container-high text-on-surface px-10 py-4 md:py-5 rounded-2xl font-black text-base md:text-xl border border-outline-variant/10 hover:bg-surface-container-highest transition-all active:scale-95 uppercase tracking-tight">
              Watch Demo
            </button>
          </div>
        </div>
        <div className="relative group px-4 md:px-0">
          <div className="absolute -inset-10 bg-primary/5 rounded-[4rem] blur-[100px] group-hover:bg-primary/10 transition-all duration-700"></div>
          <div className="animate-float">
            <Image 
              alt="Local dairy owner" 
              className="relative rounded-[2.5rem] md:rounded-[4rem] w-full h-[400px] md:h-[600px] object-cover shadow-2xl transition-all duration-700 group-hover:scale-[1.02]" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCr-lZYhwUSmHiNVrUt8UNuWltxazEbCCAUl7R5H__pLee48VppgrqspFzoatkBPnXVZANGEpF5bghuMsg5tU6k1oii2XS7yoO3ZvmUvltqmDe_RJ5IzR6qQiTFkZKY5EtwUyNEz7cpBAEDQLibLsL70jl93y5hkbPmJfWchbLssG8NviLJAQerTaQiiF2eNSPSBcNG1oYXBpRPRUjGvK_kHiKPiv9ZCR0BHyHeV0PglatgqEncTdCiQfs3yJGSkEvpkwJI5XuCoRM"
              width={600}
              height={600}
              priority
            />
          </div>
        </div>
      </section>

      {/* Why Join Milko? */}
      <section className="bg-surface-container-low/50 backdrop-blur-3xl py-20 md:py-32 rounded-[3rem] md:rounded-[5rem] mx-4 md:mx-12 lg:mx-16 mb-24 border border-outline-variant/10">
        <div className="max-layout-width px-6 md:px-12 lg:px-16">
          <div className="mb-16 md:mb-24 space-y-4 text-center lg:text-left">
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs block">The Advantage</span>
            <h2 className="text-4xl md:text-6xl xl:text-7xl font-extrabold font-headline text-on-surface tracking-tighter leading-none">Why Join Milko?</h2>
            <p className="text-base md:text-xl text-on-surface-variant max-w-2xl mx-auto lg:mx-0 font-medium">Everything you need to move your dairy business from paper notebooks to the palm of your hand.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] flex flex-col justify-between group bento-card shadow-xl shadow-primary/5 border border-outline-variant/5">
              <div className="space-y-6 md:space-y-8">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center transition-all group-hover:rotate-12 group-hover:scale-110">
                  <span className="material-symbols-outlined text-primary text-3xl md:text-4xl font-black">trending_up</span>
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl md:text-4xl font-black font-headline tracking-tight leading-none uppercase">Reach More Customers</h3>
                  <p className="text-base md:text-xl text-on-surface-variant leading-relaxed max-w-xl font-medium">Connect with thousands of urban households looking for fresh, local dairy products. We handle the marketing, you handle the quality.</p>
                </div>
              </div>
              <div className="mt-10 md:mt-12 flex items-center text-primary font-black font-headline text-base md:text-lg group-hover:translate-x-4 transition-transform uppercase tracking-wider">
                Learn about growth <span className="material-symbols-outlined ml-3 font-black">arrow_forward</span>
              </div>
            </div>
            <div className="bg-primary p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] text-on-primary flex flex-col justify-between bento-card shadow-2xl shadow-primary/20 relative overflow-hidden group min-h-[320px]">
               <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
               <div className="relative z-10 space-y-6 md:space-y-8">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center transition-all group-hover:rotate-12 group-hover:scale-110 border border-white/10">
                  <span className="material-symbols-outlined text-white text-3xl md:text-4xl">receipt_long</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black font-headline tracking-tight leading-none uppercase">Digital Logs</h3>
                <p className="text-white/80 text-base md:text-lg leading-relaxed font-medium">No more lost notebooks. Automated daily delivery logs for every single customer, synced in real-time.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-16 max-layout-width">
        <div className="text-center mb-16 md:mb-24 space-y-4">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs block">Onboarding</span>
          <h2 className="text-4xl md:text-6xl xl:text-7xl font-extrabold font-headline text-on-surface tracking-tighter leading-none">Start Your Digital Journey</h2>
          <p className="text-base md:text-xl text-on-surface-variant max-w-xl mx-auto font-medium leading-relaxed">Three simple steps to transition your traditional dairy to the Milko ecosystem.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 relative">
          {[
            { num: '01', title: 'Register', desc: 'Download the Milko Partner app and fill in your dairy\'s verification details.' },
            { num: '02', title: 'Set up profile', desc: 'Upload your product list, prices, and your daily delivery coverage areas.' },
            { num: '03', title: 'Receive Orders', desc: 'Get instant notifications for new subscriptions and daily order changes.' }
          ].map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center group">
              <div className="w-20 h-24 md:w-24 md:h-24 rounded-[2rem] md:rounded-[2.5rem] bg-surface-container flex items-center justify-center mb-8 md:mb-10 transition-all group-hover:bg-primary group-hover:text-on-primary group-hover:scale-110 group-hover:rotate-6 shadow-sm">
                <span className="text-3xl md:text-4xl font-black font-headline tracking-tighter">{step.num}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-black font-headline mb-4 tracking-tight uppercase leading-none">{step.title}</h3>
              <p className="text-on-surface-variant text-base md:text-lg leading-relaxed font-medium px-4">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-white py-20 md:py-32 px-6 md:px-12 lg:px-16 rounded-[3rem] md:rounded-[5rem] mx-4 md:mx-12 lg:mx-16 shadow-2xl shadow-primary/5 mb-24 md:mb-32 border border-outline-variant/10">
        <div className="max-layout-width text-center">
          <h2 className="text-4xl md:text-7xl xl:text-8xl font-black font-headline text-on-surface tracking-tighter leading-none mb-6 md:mb-8">Simple, <br/>Transparent Pricing</h2>
          <p className="text-lg md:text-2xl text-on-surface-variant mb-12 md:mb-16 font-medium">No hidden fees. Just one flat monthly rate.</p>
          <div className="bg-surface p-10 md:p-16 rounded-[3rem] md:rounded-[4rem] border border-outline-variant/20 max-w-lg mx-auto shadow-xl bento-card relative group">
            <span className="bg-primary/10 text-primary px-6 py-2 rounded-full text-[10px] font-black font-headline uppercase tracking-[0.2em] border border-primary/10">Partner Plan</span>
            <div className="mt-10 md:mt-12 mb-8">
              <span className="text-6xl md:text-8xl font-black font-headline tracking-tighter">₹99</span>
              <span className="text-on-surface-variant text-lg md:text-xl font-bold">/month</span>
            </div>
            <ul className="text-left space-y-4 md:space-y-6 mb-12 md:mb-16">
              {['Unlimited Delivery Logs', 'Customer Management App', 'Automated Invoicing', '24/7 Priority Support'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 md:gap-5">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0"><span className="material-symbols-outlined text-primary text-sm md:text-base font-black">check</span></div>
                  <span className="text-on-surface font-bold text-base md:text-lg leading-tight">{item}</span>
                </li>
              ))}
            </ul>
            <button className="w-full bg-primary text-on-primary py-5 md:py-6 rounded-2xl md:rounded-3xl font-black text-xl md:text-2xl hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-95 tracking-tighter uppercase tracking-wider">
              Get Started Today
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
