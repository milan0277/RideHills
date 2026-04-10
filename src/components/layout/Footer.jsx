import { 
  FaCar, 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram,
  FaArrowRight
} from 'react-icons/fa';
import { Link } from "react-scroll";

const navList = [{label:'Home',link:'home'},{label:'Trip Fare',link:'trip'},{label:'Contact Us',link:'contact'}]


const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-gray-950 via-black to-gray-950 text-white">
      {/* Decorative top border with gradient */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-yellow-500/0 via-yellow-500/70 to-yellow-500/0" />
      
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-500 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-500 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 lg:gap-16">
          
          {/* Column 1: Brand & Social */}
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 group">
              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-2.5 rounded-xl shadow-lg shadow-yellow-500/20 group-hover:scale-105 transition-transform duration-300">
                <FaCar className="text-white text-xl" />
              </div>
              <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                RideHills
              </span>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Reliable cab service for Delhi to Uttarakhand hill station trips. Safe, comfortable, and on-time service.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
              <a href="#" className="w-9 h-9 rounded-full bg-gray-800/50 flex items-center justify-center text-gray-300 hover:bg-yellow-500 hover:text-black transition-all duration-300 hover:scale-110">
                <FaFacebookF size={14} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-gray-800/50 flex items-center justify-center text-gray-300 hover:bg-yellow-500 hover:text-black transition-all duration-300 hover:scale-110">
                <FaTwitter size={14} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-gray-800/50 flex items-center justify-center text-gray-300 hover:bg-yellow-500 hover:text-black transition-all duration-300 hover:scale-110">
                <FaInstagram size={14} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-5 inline-block md:block relative">
              Quick Links
              <span className="absolute -bottom-2 left-1/2 md:left-0 transform -translate-x-1/2 md:translate-x-0 w-8 h-0.5 bg-yellow-500 rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {navList.map((item, index) => (
                <li key={index}>
                  <Link to={item?.link} smooth={true} duration={500} spy={true} activeClass="active"
                    className="group flex items-center justify-center md:justify-start gap-2 text-gray-300 hover:text-yellow-400 transition-all duration-200 hover:translate-x-1"
                  >
                    <FaArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-all duration-200 text-yellow-400" />
                    <span>{item?.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-5 inline-block md:block relative">
              Contact Us
              <span className="absolute -bottom-2 left-1/2 md:left-0 transform -translate-x-1/2 md:translate-x-0 w-8 h-0.5 bg-yellow-500 rounded-full"></span>
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-center md:justify-start gap-3 group">
                <div className="text-yellow-500 group-hover:scale-110 transition-transform">
                  <FaMapMarkerAlt size={16} />
                </div>
                <span className="text-gray-300 text-sm">Delhi, India</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-3 group">
                <div className="text-yellow-500 group-hover:scale-110 transition-transform">
                  <FaPhoneAlt size={14} />
                </div>
                <span className="text-gray-300 text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-3 group">
                <div className="text-yellow-500 group-hover:scale-110 transition-transform">
                  <FaEnvelope size={14} />
                </div>
                <span className="text-gray-300 text-sm">hello@ridehills.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Section */}
        <div className="border-t border-gray-800/50 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-gray-500 order-2 sm:order-1">
            © {currentYear} RideHills. All rights reserved.
          </p>
          <div className="flex gap-6 order-1 sm:order-2">
            <a href="#" className="text-gray-500 hover:text-yellow-400 transition-colors text-xs">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-yellow-400 transition-colors text-xs">
              Terms of Service
            </a>
            <a href="#" className="text-gray-500 hover:text-yellow-400 transition-colors text-xs">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;