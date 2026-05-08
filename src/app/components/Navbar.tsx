import { useState, useEffect } from 'react';
import { Search, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#FFF3E0] shadow-lg' : 'bg-[#FFF3E0]/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('home')}>
            <span className="text-4xl text-[#7B2D26]" style={{ fontFamily: "'Pacifico', cursive" }}>
              Hang Out
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-[#4E342E] hover:text-[#FF9933] transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('menu')} className="text-[#4E342E] hover:text-[#FF9933] transition-colors">
              Menu
            </button>
            <button onClick={() => scrollToSection('about')} className="text-[#4E342E] hover:text-[#FF9933] transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-[#4E342E] hover:text-[#FF9933] transition-colors">
              Testimonials
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-[#4E342E] hover:text-[#FF9933] transition-colors">
              Gallery
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-[#4E342E] hover:text-[#FF9933] transition-colors">
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#4E342E]"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#FFF3E0] border-t border-[#FF9933]/20">
          <div className="px-4 pt-2 pb-4 space-y-3">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2 text-[#4E342E] hover:text-[#FF9933] transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('menu')} className="block w-full text-left py-2 text-[#4E342E] hover:text-[#FF9933] transition-colors">
              Menu
            </button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 text-[#4E342E] hover:text-[#FF9933] transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="block w-full text-left py-2 text-[#4E342E] hover:text-[#FF9933] transition-colors">
              Testimonials
            </button>
            <button onClick={() => scrollToSection('gallery')} className="block w-full text-left py-2 text-[#4E342E] hover:text-[#FF9933] transition-colors">
              Gallery
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 text-[#4E342E] hover:text-[#FF9933] transition-colors">
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}