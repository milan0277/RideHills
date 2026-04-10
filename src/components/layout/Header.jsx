import { FaCar } from "react-icons/fa";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { Link } from "react-scroll";

const navList = [{label:'Home',link:'home'},{label:'Trip Fare',link:'trip'},{label:'Contact Us',link:'contact'}]

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className='h-[80px] w-full bg-black/95 backdrop-blur-sm border-b border-white/10 sticky top-0 z-50'>
      <div className='h-full max-w-7xl mx-auto px-6 flex justify-between items-center'>

        {/* Logo Section */}
        <div className='flex items-center gap-3 group'>
          <div className='relative'>
            <div className='absolute inset-0 bg-yellow-500 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300'></div>
            <div className='relative h-12 w-12 rounded-xl bg-yellow-500 flex items-center justify-center transform transition-all duration-300 group-hover:scale-110'>
              <FaCar size={24} className="text-black" />
            </div>
          </div>
          <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            RideHills
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex gap-6">
            {navList.map((item,index) => (
              <Link to={item?.link} smooth={true} duration={500} key={index} spy={true} activeClass="active" className="text-white">
                {item?.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>
          
          {/* <button className="px-6 py-2 bg-yellow-500 text-black font-semibold rounded-full text-sm tracking-wide transition-all duration-300 hover:bg-yellow-400 hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/25">
            Get Started
          </button> */}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm md:hidden z-40" onClick={() => setIsOpen(false)} />
        )}
        
        {/* Mobile Menu Panel */}
        <div className={`${isOpen ? 'translate-x-0' : 'translate-x-full'} fixed top-[80px] right-0 w-80 h-[calc(100vh-80px)] bg-black/95 backdrop-blur-md border-l border-white/10 shadow-2xl transition-transform duration-300 ease-out md:hidden z-50`}>
          <div className="flex flex-col p-6 space-y-4">
            {['Home', 'Trip Fare', 'Contact Us'].map((item) => (
              <a
                key={item}
                href="#"
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 text-gray-300 font-medium text-lg transition-all duration-300 hover:bg-white/10 hover:text-yellow-500 rounded-xl"
              >
                {item}
              </a>
            ))}
            <div className="pt-4 border-t border-white/10">
              <button className="w-full px-4 py-3 bg-yellow-500 text-black font-semibold rounded-xl transition-all duration-300 hover:bg-yellow-400 hover:scale-105">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;