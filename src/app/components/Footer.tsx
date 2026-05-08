import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gradient-to-b from-[#4E342E] to-[#7B2D26] text-[#FFF3E0] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-3xl mb-4 text-[#FF9933]" style={{ fontFamily: "'Pacifico', cursive" }}>
              Hang Out
            </h3>
            <p className="text-[#FFF3E0]/80">
              Your perfect escape for authentic Indian beverages and ultimate relaxation.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-[#FF9933]">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#menu" className="text-[#FFF3E0]/80 hover:text-[#FF9933] transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#about" className="text-[#FFF3E0]/80 hover:text-[#FF9933] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-[#FFF3E0]/80 hover:text-[#FF9933] transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-[#FFF3E0]/80 hover:text-[#FF9933] transition-colors">
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[#FF9933]">Opening Hours</h4>
            <ul className="space-y-2 text-[#FFF3E0]/80">
              <li>Monday - Friday: 7am - 8pm</li>
              <li>Saturday: 8am - 9pm</li>
              <li>Sunday: 8am - 7pm</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[#FF9933]">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-[#FFF3E0]/80">
                <MapPin size={18} className="text-[#FF9933]" />
                <span>Bapatla, 522101</span>
              </li>
              <li className="flex items-center gap-2 text-[#FFF3E0]/80">
                <Phone size={18} className="text-[#FF9933]" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-[#FFF3E0]/80">
                <Mail size={18} className="text-[#FF9933]" />
                <span>hello@hangout.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#FFF3E0]/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
            <p className="text-[#FFF3E0]/80">
              © 2026 Hang Out. All rights reserved.
            </p>

            <div className="flex gap-4">
              <a href="#" className="text-[#FFF3E0] hover:text-[#FF9933] transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-[#FFF3E0] hover:text-[#FF9933] transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-[#FFF3E0] hover:text-[#FF9933] transition-colors">
                <Twitter size={24} />
              </a>
            </div>
          </div>

          <div className="text-center text-[#FFF3E0]/70 text-sm">
            <p>Created by Jayakrishna.G | Founder of hone-webzen</p>
          </div>
        </div>
      </div>
    </footer>
  );
}