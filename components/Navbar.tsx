import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-emerald-50/70 backdrop-blur-xl shadow-sm border-b border-emerald-900/5">
      <div className="flex justify-between items-center py-3 max-layout-width px-6 md:px-12 lg:px-16">
        <Link href="/" className="flex items-center gap-1 group relative">
          <div className="relative flex items-center">
            <span className="text-2xl md:text-4xl font-black tracking-tighter font-headline flex items-baseline bg-gradient-to-br from-emerald-600 via-emerald-800 to-emerald-950 bg-clip-text text-transparent drop-shadow-sm transition-all duration-500 group-hover:drop-shadow-md">
              M
              <span className="relative inline-block group-hover:animate-bounce mx-[0.5px]">
                i
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-2.5 h-3.5 bg-gradient-to-b from-white to-emerald-100 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:-top-3.5 shadow-[0_2px_4px_rgba(0,0,0,0.1)] blur-[0.1px] after:content-[''] after:absolute after:top-1 after:left-1 after:w-1 after:h-1.5 after:bg-white after:rounded-full after:opacity-70"></span>
              </span>
              lk
              <span className="tracking-[-0.05em]">oo</span>
            </span>
            <div className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-600 to-transparent transition-all duration-700 group-hover:w-full rounded-full"></div>
          </div>
        </Link>        
        <div className="hidden md:flex items-center gap-8 lg:gap-12">
          <Link 
            href="/" 
            className="font-headline font-bold text-sm tracking-tight text-emerald-700/70 hover:text-emerald-900 transition-all hover:scale-105"
          >
            Home
          </Link>
          <Link 
            href="/about" 
            className="font-headline font-bold text-sm tracking-tight text-emerald-700/70 hover:text-emerald-900 transition-all hover:scale-105"
          >
            About
          </Link>
          <Link 
            href="/for-dairies" 
            className="font-headline font-bold text-sm tracking-tight text-emerald-700/70 hover:text-emerald-900 transition-all hover:scale-105"
          >
            For Dairies
          </Link>
          <Link 
            href="/contact" 
            className="font-headline font-bold text-sm tracking-tight text-emerald-700/70 hover:text-emerald-900 transition-all hover:scale-105"
          >
            Contact
          </Link>
        </div>
        
        <button className="bg-primary text-on-primary px-6 md:px-8 py-2 md:py-2.5 rounded-xl font-bold text-xs md:text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20 uppercase tracking-widest">
          Download App
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
