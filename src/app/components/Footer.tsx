export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        <div className="space-y-2">
          <p className="hover:underline cursor-pointer">About us</p>
          <p className="hover:underline cursor-pointer">About Founder</p>
          <p className="hover:underline cursor-pointer">Contact us</p>
          <p className="hover:underline cursor-pointer">Team</p>
          <p className="hover:underline cursor-pointer">Locations</p>
        </div>

        <div className="space-y-2">
          <p className="hover:underline cursor-pointer">FAQ</p>
          <p className="hover:underline cursor-pointer">Terms & Conditions</p>
          <p className="hover:underline cursor-pointer">Careers</p>
          <p className="hover:underline cursor-pointer">Solutions</p>
          <p className="hover:underline cursor-pointer">Our Process</p>
        </div>

        <div>
          <h3 className="text-gray-400 mb-2">Get In Touch</h3>
          <p className="text-sm text-gray-300 leading-relaxed mb-4">
            Taking seamless key performance indicators offline to maximise the
            long tail.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-black rounded-full hover:opacity-80">
              <img
                src="/images/41.png"
                alt="Facebook"
                className="w-6 h-6 object-contain"
              />
            </a>
            <a href="#" className="p-2 bg-black rounded-full hover:opacity-80">
              <img
                src="/images/42.png"
                alt="YouTube"
                className="w-6 h-6 object-contain"
              />
            </a>
            <a href="#" className="p-2 bg-black rounded-full hover:opacity-80">
              <img
                src="/images/43.png"
                alt="LinkedIn"
                className="w-6 h-6 object-contain"
              />
            </a>
            <a href="#" className="p-2 bg-black rounded-full hover:opacity-80">
              <img
                src="/images/44.png"
                alt="Twitter"
                className="w-6 h-6 object-contain"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
