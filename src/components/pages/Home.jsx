import bgImage from '../../assets/home-bg.jpg';
import { Element } from "react-scroll";


const Home = () => {
  return (
    <div className="relative min-h-screen bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${bgImage})` }}>
      {/* Dark Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-start justify-center min-h-screen px-6 md:px-16 lg:px-24 max-w-7xl mx-auto">
        {/* Trusted Cab Badge */}
        <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
          <Element name="home"><span className="text-white text-sm font-medium tracking-wide">Trusted Cab Service Since 2010</span></Element>
        </div>
        
        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-3xl">
          Your Ride to the
          <span className="block text-yellow-400">Mountains Starts Here</span>
        </h1>
        
        {/* Description */}
        <p className="text-white/90 text-base md:text-lg max-w-2xl mt-6 leading-relaxed">
          Comfortable & reliable cab service from Delhi to Uttarakhand hill stations. 
          Fixed prices, experienced drivers, 24/7 availability.
        </p>
        
        {/* Features */}
        <div className="flex flex-wrap gap-6 md:gap-8 mt-8">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-white text-sm md:text-base font-medium">Safe & Verified Drivers</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-white text-sm md:text-base font-medium">24/7 Availability</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2 2 4-4m6 0l4 4 2-2M5 12v6a2 2 0 002 2h10a2 2 0 002-2v-6" />
            </svg>
            <span className="text-white text-sm md:text-base font-medium">Door-to-Door Pickup</span>
          </div>
        </div>
        
        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 mt-10">
          <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
            Book Your Ride
          </button>
          <button className="border-2 border-white/60 hover:border-white hover:bg-white/10 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 backdrop-blur-sm">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;