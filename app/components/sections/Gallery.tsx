export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&q=80", // Dome Cam
    "https://images.unsplash.com/photo-1581092921461-eab62e97a782?w=800&q=80", // Technician
    "https://images.unsplash.com/photo-1580894742597-87bc8789db3d?w=800&q=80", // Outdoor Bullet
    "https://images.unsplash.com/photo-1584285418504-002d8495f553?w=800&q=80", // Monitor Room
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Recent Installations</h2>
          <p className="text-slate-600">Clean wiring and optimal camera placement.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <div key={index} className="group relative overflow-hidden rounded-xl h-64 cursor-pointer">
              <img 
                src={src} 
                alt={`Installation ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold border border-white px-4 py-2 rounded-lg">View Project</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}