export default function Header() {
  return (
    <div className="bg-slate-100">
      <div className="container mx-auto px-4">
        <div className="hidden md:flex justify-between items-center py-8">
          <div>
            <a className="text-[#180161] text-4xl lg:text-6xl font-bold" href="/">
              Surena Travels
            </a>
          </div>
          <div className="flex gap-8 lg:gap-12">
            <a href="/">
              <h1 className="text-xl text-[#4F1787] font-bold hover:text-[#180161] transition-colors">
                Home
              </h1>
            </a>
            <a href="/about-us">
              <h1 className="text-xl text-[#4F1787] font-bold hover:text-[#180161] transition-colors">
                About Us
              </h1>
            </a>
            <a href="/services">
              <h1 className="text-xl text-[#4F1787] font-bold hover:text-[#180161] transition-colors">
                Services
              </h1>
            </a>
            <a href="/contact">
              <button className="rounded-full bg-[#4F1787] text-white text-xl font-bold px-5 py-1 hover:bg-[#180161] transition-colors">
                Contact Us
              </button>
            </a>
          </div>
        </div>
        <div className="md:hidden py-4">
          <div className="flex justify-between items-center">
            <a className="text-[#180161] text-2xl font-bold" href="/">
              Surena Travels
            </a>
            <button className="text-[#4F1787] p-2" aria-label="Toggle menu">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </button>
          </div>
          <div className="mt-3 py-2 border-t border-slate-300">
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <a href="tel:+94771075670" className="text-[#4F1787] font-medium">
                📞 +94 771075670
              </a>
              <a href="mailto:Surenatravels@gmail.com" className="text-[#4F1787] font-medium">
                ✉️ Surenatravels@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
