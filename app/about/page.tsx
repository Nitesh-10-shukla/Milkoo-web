import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Milko | Bridging the Farm-to-Table Gap",
  description: "Milko was born in a small pasture to bridge the gap between small-scale dairy farms and urban consumers.",
};

export default function About() {
  return (
    <main className="pt-24 overflow-x-hidden">
      {/* Hero / Our Story Section */}
      <section className="px-6 md:px-12 lg:px-16 py-12 md:py-24 max-layout-width overflow-hidden">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          <div className="lg:col-span-7 space-y-6 md:space-y-10 text-center lg:text-left">
            <span className="inline-block px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase">Our Story</span>
            <h1 className="text-5xl md:text-7xl xl:text-8xl 2xl:text-9xl font-headline font-extrabold tracking-tighter text-on-surface leading-[0.95] md:leading-[0.9]">
              Pure farm milk, <br />
              <span className="text-primary italic">directly to you.</span>
            </h1>
            <p className="text-base md:text-xl xl:text-2xl text-on-surface-variant leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
              For decades, the gap between small-scale dairy farms and urban consumers has grown. Traditional supply chains prioritize shelf-life over soul, leaving city residents with processed alternatives and farmers with diminishing returns.
            </p>
          </div>
          <div className="lg:col-span-5 relative group px-4 md:px-0">
            <div className="aspect-[4/5] rounded-[3rem] md:rounded-[4rem] overflow-hidden rotate-2 group-hover:rotate-0 transition-all duration-700 shadow-2xl relative">
              <Image 
                alt="Fresh milk" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7TRn8oD_mef-1w_T9_fvq_6vX8Dxorh0iD90f7aKjH_DMkgS-sVhQCqWNftOIVPhKeHrREw8DZ1p2OH4NrdFNM6fbf8ZNFg6JPtbKRNz8N8y2SMQmpEe5JofgL4bqPiIAx0r0phIS_8nwr2zi3qU8bxXEhGIjLIh-r-vo5yzMDCCbsfK9F11mzpRFQ02riJ1jR1_KOhVmVXo44tSsTFyaVrgDzOwyVKFCm0k-AHPCOP0Z7Ky8TNYmW27ApmerTCBTUQ9MsGEJbak"
                width={500}
                height={625}
              />
            </div>
            <div className="absolute -bottom-6 -left-2 md:-bottom-8 md:-left-8 bg-white p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl max-w-[240px] md:max-w-[280px] border border-outline-variant/10 bento-card">
              <p className="text-[10px] md:text-xs font-headline font-black text-primary mb-2 md:mb-3 uppercase tracking-widest">Est. 2024</p>
              <p className="text-sm md:text-base text-on-surface-variant italic font-medium leading-snug">"We believe freshness is a right, not a luxury."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="bg-surface-container-low/50 backdrop-blur-3xl py-20 md:py-32 rounded-[3rem] md:rounded-[5rem] mx-4 md:mx-12 lg:mx-16 mb-24 border border-outline-variant/10">
        <div className="px-6 md:px-12 lg:px-16 max-layout-width">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4 md:gap-8">
                {[
                  { icon: 'precision_manufacturing', title: 'Smart Logistics' },
                  { icon: 'monitoring', title: 'Real-time Data', extra: 'mt-10 md:mt-16' },
                  { icon: 'eco', title: 'Sustainable Tech', extra: '-mt-10 md:-mt-16' },
                  { icon: 'handshake', title: 'Direct Trading' }
                ].map((item, idx) => (
                  <div key={idx} className={`bg-white p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] flex flex-col items-center justify-center text-center shadow-xl shadow-primary/5 bento-card aspect-square ${item.extra || ''}`}>
                    <span className="material-symbols-outlined text-3xl md:text-5xl text-primary mb-4 md:mb-6">{item.icon}</span>
                    <h3 className="font-headline font-black text-sm md:text-xl tracking-tight leading-none uppercase">{item.title}</h3>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-6 md:space-y-10 text-center lg:text-left">
              <h2 className="text-4xl md:text-6xl xl:text-7xl font-headline font-extrabold tracking-tighter leading-none">Empowering Small <br/>Dairies through Tech</h2>
              <p className="text-base md:text-xl xl:text-2xl text-on-surface-variant leading-relaxed font-medium">
                Our mission is to arm local dairy owners with high-precision logistics and digital infrastructure. By automating the "last mile", we allow farmers to focus on raising healthy herds.
              </p>
              <ul className="space-y-4 md:space-y-6 pt-4 text-left">
                {[
                  'Digitizing supply chains for farm sustainability.',
                  'Eliminating middle-man markups for consumers.',
                  'Cold-chain transparency from udder to table.'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="bg-primary/10 p-1.5 md:p-2 rounded-lg md:rounded-xl border border-primary/10">
                      <span className="material-symbols-outlined text-primary text-base md:text-xl font-black">check</span>
                    </div>
                    <span className="font-bold text-base md:text-xl pt-0.5 md:pt-1">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-6 md:px-12 lg:px-16 py-20 md:py-32 max-layout-width">
        <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-16 md:mb-24 gap-8 text-center lg:text-left">
           <h2 className="text-4xl md:text-6xl xl:text-7xl font-headline font-extrabold tracking-tighter leading-none mx-auto lg:mx-0">The Minds <br/>Behind Milko</h2>
           <p className="text-base md:text-xl xl:text-2xl text-on-surface-variant max-w-sm font-medium mx-auto lg:mx-0">A blend of agronomists, farmers, and engineers dedicated to a fresher future.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { name: 'Arthur Vance', role: 'Founder & CEO', img: 'AB6AXuDZEXhboLer54Emz-MWZq6kWT6OL5MN5rJkhAyPVDYhj99Mtq1wYetQC4BXsJt_zZgWPdGwJOZaZptBpoydnrapPmQguLz9k0T24BmyhqUS_VxIEuwJWOjzQRjKFUQth4kasJg6LW9z9cD_Csmj4rFgCcKJPj1vF0Vliwbg6KHtv4VW_sao6cRk5QXScdV9nrbNRsqQ06qVJkpAzoeRn7fiG0EgfMiWCdLaVaWvsTnvNSlFi7GsE_qv4Uo928-v5c-h_0BlINb7KnY' },
            { name: 'Elena Thorne', role: 'Chief Technologist', img: 'AB6AXuC32p08OvGUMS-RMwEhoMCSo7QNCY80E4j9DMjgk6cUztOhzKgAkBDaM7DVz9765YIwkgiFviHyaKuHgeQ51lGO0JBcpE1f239Ia4Leqmqjot8skP2AfjJf-cGkYKtpKKLsI_EqF2aLfq7d4fUZglCSHvuvqIUfl1e8SUNqi3L2zqg1p78HgslxI6Tx5wuU0oLSbt9qtSgmhqPu2jfEpYu1gTZgHKAhaUzQ_Alq4kpsn_PRXF-nheC-KhysHq1SxHrGD1UDasEMhfM' },
            { name: 'Julian Moss', role: 'Head of Operations', img: 'AB6AXuASMyimh94u_yCmUMpeuFRTssmJEw7TyZODp-_IChQ7UqFPRCedVBDLY0cSTWjeqwFtW3DrWgSpiiLZ_gf1nOWG8xddUIRF4d3XeidShdus0F2ptjADBdBH5UpUsKQqyyr8R2gn4kCaiWoh8Bli5flAq9akPyjqww2SJZQugWBJ-XlhJo_JFhf5Z5jwWebu6b--F1tT-IOE1lV66PbXN2QodHgZWsCZp2zYJoR289LlIrR__ZeJVtSvGmlZ1u0RkU_ANCEC4WtY4ug' },
            { name: 'Sarah Lane', role: 'Sustainability Director', img: 'AB6AXuANcAYfMPd-jym4Ag-Tdd0tIoWI5E2Gn53w26tsByGvl_HQNokbYfY2o6OpZZ3Q9d7trwqfMjFZAqLSnoiZkGJ1AeHl3LWN1iAaQVWY2P4ZBWFRtb8DdWO0gwDhkRKWR7ZzZJBxaKKAl_hkojZfB7KWuR1tyz3VpqZX9RTbr1xIV-4tvzX88Izts-o5cttN0kNqmUbXD5u-iX0tiYa4p9tFcA9MKDkrzJZxlKQmOfXqY857YlKjFOI4NosALNrGHIR8TM0Wg6gx1kk' }
          ].map((member, idx) => (
            <div key={idx} className="group cursor-default text-center">
              <div className="aspect-[4/5] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden mb-6 md:mb-8 bg-surface-container-low relative shadow-xl shadow-primary/5 transition-all duration-500 group-hover:shadow-2xl border border-outline-variant/10">
                <Image 
                  alt={member.name} 
                  className="grayscale group-hover:grayscale-0 transition-all duration-700 object-cover scale-110 group-hover:scale-100" 
                  src={`https://lh3.googleusercontent.com/aida-public/${member.img}`}
                  fill
                />
              </div>
              <h4 className="text-xl md:text-2xl font-headline font-black tracking-tight">{member.name}</h4>
              <p className="text-primary font-bold uppercase tracking-widest text-[10px] md:text-xs mt-1 md:mt-2">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 lg:px-16 pb-24 md:pb-32 max-layout-width">
        <div className="bg-primary rounded-[3rem] md:rounded-[5rem] p-12 md:p-24 relative overflow-hidden bento-card shadow-2xl shadow-primary/30 group text-center lg:text-left">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">
            <div className="space-y-6 md:space-y-10 max-w-3xl">
              <h2 className="text-4xl md:text-7xl xl:text-8xl 2xl:text-9xl font-headline font-extrabold tracking-tighter text-white leading-[0.95] md:leading-[0.9]">Ready for a <br/>fresher morning?</h2>
              <p className="text-white/80 text-base md:text-xl xl:text-2xl font-medium max-w-2xl mx-auto lg:mx-0">Join thousands of households who have returned to the source. Experience the Milko difference today.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center pt-4 lg:pt-0 shrink-0">
              <button className="bg-white text-primary px-10 md:px-12 py-4 md:py-5 rounded-2xl font-black text-base md:text-xl shadow-xl hover:bg-emerald-50 transition-all active:scale-95 uppercase tracking-tight">Download App</button>
              <button className="bg-white/10 text-white border border-white/20 px-10 md:px-12 py-4 md:py-5 rounded-2xl font-black text-base md:text-xl hover:bg-white/20 transition-all active:scale-95 backdrop-blur-sm uppercase tracking-tight">Contact Us</button>
            </div>
          </div>
          <div className="absolute -right-20 -bottom-20 w-[400px] h-[400px] bg-white/5 blur-[100px] rounded-full group-hover:scale-125 transition-transform duration-700"></div>
        </div>
      </section>
    </main>
  );
}
