export default function SecondServices() {
  return (
    <section className="bg-black text-white py-20">
      <div className="text-start mb-12 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <p className="text-gray-400 text-sm sm:text-base">
          The reason why we stand out
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          We Unfold Solutions To Everything
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-0">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          <div className="lg:col-span-2 space-y-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-0">
              {[
                { label: "Years of Experience", value: "12+" },
                { label: "Clients", value: "100+" },
                { label: "Client Retention Rate", value: "97%" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-black border border-gray-300 rounded-sm p-6 flex flex-col justify-center"
                >
                  <h3 className="text-2xl sm:text-3xl font-bold">
                    {item.value}
                  </h3>
                  <p className="text-gray-300 text-sm sm:text-base">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-0">
              <div className="relative border border-gray-300 rounded-sm overflow-hidden min-h-[120px]">
                <img
                  src="/images/22.png"
                  alt="AI Solutions"
                  className="absolute inset-0 w-full h-full object-cover opacity-30"
                />
                <div className="relative p-6">
                  <h3 className="text-2xl sm:text-3xl font-bold">40+</h3>
                  <p className="text-gray-300">AI Solutions</p>
                </div>
              </div>

              <div className="bg-black border border-gray-300 rounded-sm p-6 flex flex-col justify-center">
                <h3 className="text-2xl sm:text-3xl font-bold">350+</h3>
                <p className="text-gray-300">Employees</p>
              </div>

              <div className="bg-black border border-gray-300 rounded-sm p-6 flex flex-col justify-center">
                <h3 className="text-2xl sm:text-3xl font-bold">2+</h3>
                <p className="text-gray-300">Countries</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              <div className="relative border border-gray-300 rounded-sm overflow-hidden min-h-[200px]">
                <div className="relative p-6">
                  <h3 className="text-2xl sm:text-3xl font-bold">80+</h3>
                  <p className="text-gray-300">Big Data Solutions</p>
                </div>
              </div>

              <div className="bg-black border border-gray-300 rounded-sm p-6 flex flex-col justify-center">
                <p className="text-sm text-gray-400 mb-2">Dedicated to</p>
                <h3 className="text-lg font-semibold leading-snug">
                  Providing Top-Notch Big Data Analytics & BI Services
                </h3>
              </div>
            </div>
          </div>

          <div className="relative rounded-lg overflow-hidden min-h-[300px]">
            <img
              src="/images/21.png"
              alt="AI Solutions"
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
