const services = [
  { title: "Big Data & Analytics", img: "/images/1.png" },
  { title: "Consultancy", img: "/images/2.png" },
  { title: "HR & staffing", img: "/images/3.png" },
  { title: "Cybersecurity", img: "/images/4.png" },
  { title: "Consultancy", img: "/images/5.png" },
  { title: "Sustainability", img: "/images/6.png" },
  { title: "Cloud", img: "/images/7.png" },
  { title: "Metaverse", img: "/images/8.png" },
];

export default function Services() {
  return (
    <section className="bg-black text-white px-4 sm:px-6 lg:px-16 py-0">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="relative group rounded-sm overflow-hidden shadow-lg cursor-pointer"
            >
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-48 sm:h-56 md:h-64 lg:h-72 object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

              <h3 className="absolute top-4 left-4 text-base sm:text-lg font-semibold">
                {service.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
