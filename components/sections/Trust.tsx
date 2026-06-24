export function TrustIndicators() {
  const indicators = [
    {
      title: "5.0 Star Rating",
      subtitle: "On Google Reviews",
      icon: "⭐"
    },
    {
      title: "4000+ Reviews",
      subtitle: "From Happy Parents",
      icon: "👨‍👩‍👧‍👦"
    },
    {
      title: "Advanced Care",
      subtitle: "Modern Technology",
      icon: "🔬"
    },
    {
      title: "Child-Friendly",
      subtitle: "Stress-Free Zone",
      icon: "🧸"
    }
  ];

  return (
    <section className="py-12 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x-0 lg:divide-x divide-y lg:divide-y-0 divide-slate-100">
          {indicators.map((item, idx) => (
            <div key={idx} className={`flex items-center gap-4 ${idx !== 0 ? 'pt-8 lg:pt-0 lg:pl-8' : ''} ${idx === 2 ? 'pt-8 lg:pt-0' : ''}`}>
              <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center text-2xl flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-800">{item.title}</h3>
                <p className="text-sm text-slate-500 font-medium">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
