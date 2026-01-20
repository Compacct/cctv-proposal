import { Shield, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-500 py-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-blue-600" />
          <span className="font-bold text-lg text-slate-300">SecureEye</span>
        </div>

        <div className="text-sm">
          © {new Date().getFullYear()} SecureEye Systems. All rights reserved.
        </div>
        
        <div className="flex gap-6">
          <Facebook size={20} className="hover:text-blue-500 cursor-pointer transition" />
          <Twitter size={20} className="hover:text-blue-500 cursor-pointer transition" />
          <Instagram size={20} className="hover:text-blue-500 cursor-pointer transition" />
          <Linkedin size={20} className="hover:text-blue-500 cursor-pointer transition" />
        </div>
      </div>
    </footer>
  );
}