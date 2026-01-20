import { CheckCircle2 } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Installation Packages</h2>
          <p className="text-slate-600">Transparent pricing including installation and hardware.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Starter Plan */}
          <div className="border border-slate-200 rounded-2xl p-8 hover:border-blue-300 transition">
            <h3 className="text-xl font-semibold text-slate-900">Basic Home</h3>
            <div className="my-6">
              <span className="text-4xl font-bold text-slate-900">₹14,999</span>
              <span className="text-slate-500">/ set</span>
            </div>
            <ul className="space-y-4 mb-8">
              {['4 HD Dome Cameras', '1TB HDD (15 Days Rec)', 'Mobile App Setup', 'Standard Installation', '1 Year Warranty'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-600">
                  <CheckCircle2 size={20} className="text-green-500" /> {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 border-2 border-slate-900 rounded-xl font-semibold hover:bg-slate-900 hover:text-white transition">Select Basic</button>
          </div>

          {/* Pro Plan */}
          <div className="bg-slate-900 text-white rounded-2xl p-8 transform md:-translate-y-4 shadow-2xl relative">
            <div className="absolute top-0 right-0 bg-blue-500 text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-xl">POPULAR</div>
            <h3 className="text-xl font-semibold">Premium IP</h3>
            <div className="my-6">
              <span className="text-4xl font-bold">₹28,999</span>
              <span className="text-slate-400">/ set</span>
            </div>
            <ul className="space-y-4 mb-8">
              {['4 IP Bullet Cameras (4MP)', 'Color Night Vision', '2TB HDD (30 Days Rec)', 'AI Human Detection', 'Free Service (1 Year)'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 size={20} className="text-blue-400" /> {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 bg-blue-600 rounded-xl font-semibold hover:bg-blue-500 transition">Select Premium</button>
          </div>

          {/* Business Plan */}
          <div className="border border-slate-200 rounded-2xl p-8 hover:border-blue-300 transition">
            <h3 className="text-xl font-semibold text-slate-900">Commercial</h3>
            <div className="my-6">
              <span className="text-4xl font-bold text-slate-900">Custom</span>
            </div>
            <ul className="space-y-4 mb-8">
              {['8 to 32 Channel Setup', 'Server Grade Storage', 'License Plate Recognition', 'Central Monitoring Station', 'Priority Support'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-600">
                  <CheckCircle2 size={20} className="text-green-500" /> {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 border-2 border-slate-900 rounded-xl font-semibold hover:bg-slate-900 hover:text-white transition">Contact Sales</button>
          </div>
        </div>
      </div>
    </section>
  );
}