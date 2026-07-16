
import { Link } from "react-router-dom";
import { FiCamera, FiCalendar, FiAward, FiClock, FiUsers, FiStar } from "react-icons/fi";

const packages = [
  {
    name: "Wedding Shoot",
    price: "$499",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRM_WwqifALbAq8r_jwXaLzUkoT9cWjLEZyS4kymHInpVgLVf6WpmYUFY&s=10",
  },
  {
    name: "Pre-Wedding Shoot",
    price: "$399",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfg09u4nQ8iO0S47Q3VSuwhKVJ5GXkqEeAaHUwpGGRTOsGCfNL6S1i6es&s=10",
  },
  {
    name: "Engagement Shoot",
    price: "$349",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Birthday Shoot",
    price: "$199",
    image: "https://png.pngtree.com/thumb_back/fh260/background/20241224/pngtree-happy-birthday-amit-in-glittery-cursive-text-with-festive-design-image_16862488.jpg",
  },
  {
    name: "Baby Shoot",
    price: "$149",
    image: "https://static.vecteezy.com/system/resources/thumbnails/048/632/474/small/baby-with-enchanting-fairy-wings-and-cute-costume-background-free-photo.jpg",
  },
  {
    name: "Baby Shower Shoot",
    price: "$249",
    image: "https://www.shutterstock.com/image-photo/baby-shower-couples-indian-faces-260nw-2651205827.jpg",
  },
  {
    name: "Opening Shoot",
    price: "$299",
    image: "https://media.gettyimages.com/id/501653332/photo/we-will-always-remember-this-day.jpg?s=612x612&w=gi&k=20&c=OUTOlPiNN14bwQN9xgQ6K-vJxMotUYpXuA_gS2Gw28w=",
  },
  {
    name: "Advertisement",
    price: "$399",
    image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Personal Shoot",
    price: "$179",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF6rhophC5XzvMCBlsmLUx0nrcR1DIzJ_WCVJvOqrNYaoSBcpasylPfO5k&s=10",
  },
  {
    name: "Product Photography",
    price: "$199",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
  },
];

const Home = () => {
  return (
    <div className="-mt-6 -mx-4">
      {/* Hero Section */}
      <div className="relative min-h-[550px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1920&q=80"
            alt="Photographer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1D3A] via-[#0A1D3A]/90 to-[#0A1D3A]/60"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 py-16">
          <div className="max-w-2xl">
            <p className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-4">
              SnapSlot — Professional Photography Services
            </p>
            <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              WE CAPTURE
            </h1>
            <h1 className="text-[#D4AF37] text-4xl md:text-6xl font-bold leading-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              YOUR BEST MOMENTS
            </h1>
            <p className="text-gray-300 text-lg mb-8 max-w-lg">
              Professional photography services for every occasion. Book your session with us today!
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/book-session"
                className="btn-gold px-8 py-3 rounded font-bold flex items-center gap-2 text-sm"
              >
                <FiCalendar /> Book a Session
              </Link>
              <a
                href="#packages"
                className="border-2 border-white/30 text-white px-8 py-3 rounded font-semibold hover:border-[#D4AF37] hover:text-[#D4AF37] transition flex items-center gap-2 text-sm"
              >
                <FiStar /> Explore Services
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Packages Section */}
      <div id="packages" className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-[#D4AF37]"></div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#0A1D3A]" style={{ fontFamily: "'Playfair Display', serif" }}>
              OUR PHOTOGRAPHY PACKAGES
            </h2>
            <div className="h-px w-16 bg-[#D4AF37]"></div>
          </div>
          <p className="text-gray-500">Choose the perfect package for your special moment</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {packages.map((pkg, index) => (
            <Link
              to="/book-session"
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden group border-2 border-transparent hover:border-[#D4AF37]/50 hover:shadow-xl hover:scale-[1.03] transition-all duration-300"
            >
              {/* Package Image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D3A]/60 to-transparent"></div>
                {/* Gold shimmer on hover */}
                <div className="absolute inset-0 bg-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                {/* Camera Icon */}
                <div className="absolute top-2 right-2 w-7 h-7 bg-[#0A1D3A]/60 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                  <FiCamera className="text-[#D4AF37] text-xs" />
                </div>
              </div>

              {/* Package Info */}
              <div className="p-4 text-center">
                <h3 className="font-semibold text-[#0A1D3A] text-sm">{pkg.name}</h3>
                <p className="text-xs text-gray-400 mt-1">Starting at</p>
                <p className="text-[#D4AF37] font-bold text-xl mt-0.5">{pkg.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-[#0A1D3A] py-14">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <FiUsers className="text-[#D4AF37] text-3xl mx-auto mb-3" />
              <p className="text-[#D4AF37] text-3xl font-bold">500+</p>
              <p className="text-gray-400 text-sm mt-1">Happy Clients</p>
            </div>
            <div className="text-center">
              <FiCamera className="text-[#D4AF37] text-3xl mx-auto mb-3" />
              <p className="text-[#D4AF37] text-3xl font-bold">1200+</p>
              <p className="text-gray-400 text-sm mt-1">Sessions Completed</p>
            </div>
            <div className="text-center">
              <FiClock className="text-[#D4AF37] text-3xl mx-auto mb-3" />
              <p className="text-[#D4AF37] text-3xl font-bold">5+</p>
              <p className="text-gray-400 text-sm mt-1">Years Experience</p>
            </div>
            <div className="text-center">
              <FiAward className="text-[#D4AF37] text-3xl mx-auto mb-3" />
              <p className="text-[#D4AF37] text-3xl font-bold">50+</p>
              <p className="text-gray-400 text-sm mt-1">Photography Awards</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#061325] text-gray-400 py-8">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <FiCamera className="text-[#D4AF37]" />
            <span className="text-white font-bold text-lg">Snap<span className="text-[#D4AF37]">Slot</span></span>
          </div>
          <p className="text-sm">© 2026 SnapSlot. All rights reserved.</p>
          <p className="text-xs mt-1 text-gray-500">Built by Komal | Kumarinfotech Internship</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;

