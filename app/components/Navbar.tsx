'use client';

import { useState } from 'react';
import { Shield, Menu, X, Phone } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-blue-600" />
            <span className="font-bold text-xl text-slate-900">Secure<span className="text-blue-600">Eye</span></span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="#hero" className="text-slate-600 hover:text-blue-600 font-medium transition">Home</Link>
            <Link href="#services" className="text-slate-600 hover:text-blue-600 font-medium transition">Services</Link>
            <Link href="#pricing" className="text-slate-600 hover:text-blue-600 font-medium transition">Packages</Link>
            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-blue-700 transition flex items-center gap-2 shadow-lg shadow-blue-600/20">
              <Phone size={18} /> Get Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-900">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t p-4 flex flex-col space-y-4">
          <Link href="#hero" className="block text-slate-700 font-medium" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="#services" className="block text-slate-700 font-medium" onClick={() => setIsOpen(false)}>Services</Link>
          <Link href="#pricing" className="block text-slate-700 font-medium" onClick={() => setIsOpen(false)}>Packages</Link>
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold">Call Now</button>
        </div>
      )}
    </nav>
  );
}