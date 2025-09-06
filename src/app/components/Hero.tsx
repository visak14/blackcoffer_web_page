import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-black text-white overflow-hidden">
      <div className="absolute -inset-10 z-10">
        <div className="relative  h-full">
          <div
            className="absolute inset-0 bg-center bg-no-repeat bg-cover"
            style={{ backgroundImage: "url('/images/wave.png')" }}
          />

          <div className="absolute inset-0 bg-gradient-to-l from-black/100 via-black/70 to-transparent" />
        </div>
      </div>

      <div className="relative z-50 max-w-7xl mx-auto px-4 sm:px-6 lg:px-14  md:py-14 grid grid-cols-1 md:grid-cols-[70%_30%] gap-10 items-center">
        <div>
          <h1 className="flex flex-wrap text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase leading-tight gap-0">
            <span>TOGETHER WE</span>
            <span className="text-white mt-4 sm:mt-6 2xl:ml-50 lg:ml-18 md:ml-14 sm:ml-20 ml-0">
              REINVENTED
            </span>
          </h1>
        </div>

        <div className="max-w-full space-y-6 ">
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
            Together, we can reinvent your business. Reinvention is about
            breaking industry norms. Our wide range of capabilities, ecosystem
            partnerships, and unmatched industry expertise can help your
            business become the next best version of itself.
          </p>
          <button className="inline-flex items-center gap-3 transition text-white font-medium px-6 py-3 rounded-lg">
            See what we do
            <ArrowRight className="bg-blue-600 hover:bg-blue-700 w-10 h-8 rounded-lg" />
          </button>
        </div>
      </div>
    </section>
  );
}
