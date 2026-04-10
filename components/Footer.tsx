import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="w-full rounded-t-[3rem] mt-20 bg-emerald-900 dark:bg-black text-emerald-50">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 py-16 w-full max-layout-width px-6 md:px-12 lg:px-16">
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-1 group relative w-fit">
            <div className="relative flex items-center">
              <span className="text-3xl md:text-5xl font-black tracking-tighter font-headline flex items-baseline bg-gradient-to-br from-white via-emerald-100 to-emerald-400 bg-clip-text text-transparent drop-shadow-md transition-all duration-500 group-hover:drop-shadow-lg">
                M
                <span className="relative inline-block group-hover:animate-bounce mx-[0.5px]">
                  i
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-4 bg-gradient-to-b from-white to-emerald-50 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:-top-3.5 shadow-[0_3px_8px_rgba(255,255,255,0.2)] blur-[0.1px] after:content-[''] after:absolute after:top-1.5 after:left-1 after:w-1.5 after:h-2 after:bg-white after:rounded-full after:opacity-80"></span>
                </span>
                lk
                <span className="tracking-[-0.05em]">oo</span>
              </span>
              <div className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-transparent transition-all duration-700 group-hover:w-full rounded-full"></div>
            </div>
          </Link>          <p className="text-emerald-200/60 font-body text-sm leading-relaxed max-w-xs">
            Revolutionizing the dairy industry by connecting local farmers directly to your doorstep. Pure, fresh, and transparent.
          </p>
          <div className="flex gap-4 mt-6">
            <span className="material-symbols-outlined text-white/40 hover:text-white transition-colors cursor-help">eco</span>
            <span className="material-symbols-outlined text-white/40 hover:text-white transition-colors cursor-help">local_shipping</span>
            <span className="material-symbols-outlined text-white/40 hover:text-white transition-colors cursor-help">verified</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em] mb-2">Navigation</h4>
            <Link href="/contact" className="text-emerald-200/60 hover:text-white transition-all hover:translate-x-1 font-inter text-xs uppercase tracking-widest">
              Contact
            </Link>
            <Link href="/about" className="text-emerald-200/60 hover:text-white transition-all hover:translate-x-1 font-inter text-xs uppercase tracking-widest">
              Our Story
            </Link>
            <Link href="/for-dairies" className="text-emerald-200/60 hover:text-white transition-all hover:translate-x-1 font-inter text-xs uppercase tracking-widest">
              Partners
            </Link>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em] mb-2">Social</h4>
            <a href="#" className="text-emerald-200/60 hover:text-white transition-all hover:translate-x-1 font-inter text-xs uppercase tracking-widest">
              Instagram
            </a>
            <a href="#" className="text-emerald-200/60 hover:text-white transition-all hover:translate-x-1 font-inter text-xs uppercase tracking-widest">
              LinkedIn
            </a>
            <a href="#" className="text-emerald-200/60 hover:text-white transition-all hover:translate-x-1 font-inter text-xs uppercase tracking-widest">
              Twitter
            </a>
          </div>
        </div>
        
        <div className="flex flex-col justify-between items-start md:items-end">
          <div className="text-left md:text-right space-y-4 w-full md:max-w-xs">
             <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em]">Newsletter</h4>
             <div className="flex bg-white/5 rounded-xl p-1 border border-white/10 focus-within:border-white/20 transition-all">
                <input type="email" placeholder="Your email" className="bg-transparent border-none text-xs text-white px-3 py-2 outline-none w-full" />
                <button className="bg-white text-emerald-900 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-tighter hover:bg-emerald-50 transition-colors">Join</button>
             </div>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-emerald-200/40 mt-8">© 2024 Milko. Built with love for nature.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
