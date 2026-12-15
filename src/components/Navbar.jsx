export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <img src="/logo.png" alt="SBL DE LUXE" className="h-11 w-11 rounded-full object-cover border border-[#C08A3E]" />
          <div className="leading-none">
            <p className="font-serif font-bold text-xl tracking-widest">SBL</p>
            <p className="text-[10px] tracking-[0.25em] text-[#C08A3E] font-bold">DE LUXE</p>
          </div>
        </a>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#accueil" className="hover:text-[#C08A3E]">Accueil</a>
          <a href="#creations" className="hover:text-[#C08A3E]">Creations</a>
          <a href="#apropos" className="hover:text-[#C08A3E]">A propos</a>
          <a href="#contact" className="hover:text-[#C08A3E]">Contact</a>
        </nav>

        <a href="https://wa.me/237673398425?text=Bonjour%20SBL%20DE%20LUXE%2C%20je%20veux%20commander" target="_blank" className="bg-[#25D366] text-white px-4 py-2 rounded-full text-sm font-bold">
          WhatsApp
        </a>
      </div>
    </header>
  );
}
