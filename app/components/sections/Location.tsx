import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Location() {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Visit Our Office</h2>
            <p className="text-slate-400 mb-8">Come see a live demo of our camera systems at our experience center.</p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold text-white">Head Office</h3>
                  <p className="text-slate-400">123 Tech Park, Sector 5<br />Salt Lake City, Kolkata - 700091</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold text-white">Phone</h3>
                  <p className="text-slate-400">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold text-white">Email</h3>
                  <p className="text-slate-400">support@secureeye.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Clock className="text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold text-white">Working Hours</h3>
                  <p className="text-slate-400">Mon - Sat: 10:00 AM - 7:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Embed */}
          <div className="h-96 w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.123456789!2d88.4!3d22.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDM0JzU2LjciTiA4OMKwMjQnMzQuNSJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          
        </div>
      </div>
    </section>
  );
}