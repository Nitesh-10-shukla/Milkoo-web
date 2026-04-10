import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Milko | We're here for you",
  description: "Whether you have a question about our sourcing or need help with your subscription, our team is ready to help.",
};

export default function Contact() {
  return (
    <main className="pt-32 pb-20 overflow-x-hidden px-6 md:px-12 lg:px-16">
      <div className="max-layout-width">
        {/* Hero Section */}
        <header className="mb-16 md:mb-24 text-center md:text-left max-w-4xl mx-auto md:mx-0">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs mb-6 block">Get in touch</span>
          <h1 className="text-5xl md:text-7xl xl:text-8xl 2xl:text-9xl font-extrabold tracking-tighter text-on-surface mb-8 leading-[0.95] md:leading-[0.9]">
            We’re here for you and <span className="text-primary italic">your morning routine.</span>
          </h1>
          <p className="text-lg md:text-2xl text-secondary leading-relaxed font-medium max-w-2xl mx-auto md:mx-0">
            Whether you have a question about our sourcing, need help with your subscription, or just want to say hi, our team is ready to help.
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-start mb-24 md:mb-32">
          {/* Contact Form Section */}
          <section className="lg:col-span-7 bg-white p-8 md:p-16 rounded-[3rem] md:rounded-[4rem] ambient-shadow border border-outline-variant/10">
            <h2 className="text-2xl md:text-3xl font-black mb-8 md:mb-10 tracking-tight uppercase">Send us a message</h2>
            <form className="space-y-6 md:space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="flex flex-col space-y-2 md:space-y-3">
                  <label className="text-[10px] md:text-xs font-bold font-label text-on-surface-variant uppercase tracking-widest">Name</label>
                  <input 
                    className="w-full px-5 md:px-6 py-4 md:py-5 rounded-xl md:rounded-2xl border border-outline-variant/20 bg-surface-container-low focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-on-surface placeholder:text-outline-variant outline-none font-medium" 
                    placeholder="Jane Doe" 
                    type="text" 
                  />
                </div>
                <div className="flex flex-col space-y-2 md:space-y-3">
                  <label className="text-[10px] md:text-xs font-bold font-label text-on-surface-variant uppercase tracking-widest">Email</label>
                  <input 
                    className="w-full px-5 md:px-6 py-4 md:py-5 rounded-xl md:rounded-2xl border border-outline-variant/20 bg-surface-container-low focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-on-surface placeholder:text-outline-variant outline-none font-medium" 
                    placeholder="jane@example.com" 
                    type="email" 
                  />
                </div>
              </div>
              <div className="flex flex-col space-y-2 md:space-y-3">
                <label className="text-[10px] md:text-xs font-bold font-label text-on-surface-variant uppercase tracking-widest">Message</label>
                <textarea 
                  className="w-full px-5 md:px-6 py-4 md:py-5 rounded-xl md:rounded-2xl border border-outline-variant/20 bg-surface-container-low focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-on-surface placeholder:text-outline-variant outline-none font-medium" 
                  placeholder="How can we help you today?" 
                  rows={6}
                ></textarea>
              </div>
              <button className="w-full md:w-auto px-10 md:px-12 py-4 md:py-5 bg-primary text-on-primary rounded-xl md:rounded-2xl font-black text-base md:text-lg shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-95 uppercase tracking-widest">
                Send Message
              </button>
            </form>
          </section>

          {/* Info & Map Column */}
          <aside className="lg:col-span-5 space-y-8 md:space-y-12">
            {/* Contact Details */}
            <div className="bg-surface-container-low/50 backdrop-blur-xl p-8 md:p-12 rounded-[3rem] md:rounded-[4rem] border border-outline-variant/10">
              <h3 className="text-xl md:text-2xl font-black mb-8 md:mb-10 tracking-tight uppercase">Direct Support</h3>
              <div className="space-y-8 md:space-y-10">
                {[
                  { icon: 'mail', label: 'Email', value: 'hello@milko.dairy' },
                  { icon: 'call', label: 'Phone', value: '+1 (555) 000-1234' },
                  { icon: 'location_on', label: 'Office', value: '42 Pasture Lane, Green Valley, CA 90210' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5 md:gap-6 group">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm border border-outline-variant/10 group-hover:bg-primary group-hover:text-on-primary transition-all group-hover:rotate-6">
                      <span className="material-symbols-outlined text-xl md:text-2xl">{item.icon}</span>
                    </div>
                    <div className="pt-1">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-secondary font-black mb-1 md:mb-2">{item.label}</p>
                      <p className="text-on-surface font-bold text-base md:text-lg leading-tight">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Map Placeholder */}
            <div className="relative h-[280px] md:h-[320px] rounded-[3rem] md:rounded-[4rem] overflow-hidden bg-surface-container-highest group border border-outline-variant/10 shadow-xl">
              <Image 
                className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" 
                alt="map" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3l2zf3ZisoCHByc2SYOSpc2HZ6hAC8mlv650s6PQnXtFUlrNZYo7rBblyBa3lOY2C9ujqNMR91kV3I2cxqIDLBpDNv-Ksh-0Po3SNK9QeVPFs4RBIrCnos2kUNjJNLyaBpsAH7-UGAQMghIeJvTXeleoAMJpHQ3iheWvbkE8U8b3y6USr9bM9d06Y9YuHbLMZdMPoTTRzHnX0eU6JhCTEt3yfKkUTsOz1W0tPkU65dTceWWlJyLlr45M8A1Qs2fJa-glzYf7fjkI"
                fill
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-3 md:p-4 rounded-full shadow-2xl animate-bounce">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-primary rounded-full"></div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
