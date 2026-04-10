import React, { useState } from 'react';
import { FaMapMarkerAlt, FaRupeeSign, FaRoad, FaClock, FaSearch, FaFilter, FaStar, FaCar } from 'react-icons/fa';
import { Element } from "react-scroll";

const FarePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedCar, setSelectedCar] = useState({});

  const trips = [
    { id: 1, from: "Delhi", to: "Pauri", basePrice: 6000, distance: 250, duration: "6-7 hours", type: "hillstation", rating: 4.7 },
    { id: 2, from: "Delhi", to: "Mussoorie", basePrice: 5500, distance: 280, duration: "7-8 hours", type: "hillstation", rating: 4.8 },
    { id: 3, from: "Delhi", to: "Nainital", basePrice: 6500, distance: 300, duration: "7-8 hours", type: "hillstation", rating: 4.9 },
    { id: 4, from: "Delhi", to: "Rishikesh", basePrice: 4500, distance: 230, duration: "5-6 hours", type: "pilgrimage", rating: 4.6 },
    { id: 5, from: "Delhi", to: "Haridwar", basePrice: 4000, distance: 210, duration: "5-6 hours", type: "pilgrimage", rating: 4.5 },
    { id: 6, from: "Delhi", to: "Shimla", basePrice: 7500, distance: 350, duration: "8-9 hours", type: "hillstation", rating: 4.8 },
    { id: 7, from: "Delhi", to: "Manali", basePrice: 9500, distance: 550, duration: "12-13 hours", type: "hillstation", rating: 4.9 },
    { id: 8, from: "Delhi", to: "Dharamshala", basePrice: 8500, distance: 480, duration: "11-12 hours", type: "hillstation", rating: 4.7 },
    { id: 9, from: "Delhi", to: "Agra", basePrice: 3500, distance: 230, duration: "4-5 hours", type: "heritage", rating: 4.4 },
    { id: 10, from: "Delhi", to: "Jaipur", basePrice: 5000, distance: 280, duration: "5-6 hours", type: "heritage", rating: 4.6 },
    { id: 11, from: "Mumbai", to: "Pune", basePrice: 3500, distance: 150, duration: "3-4 hours", type: "city", rating: 4.5 },
    { id: 12, from: "Bangalore", to: "Mysore", basePrice: 4000, distance: 145, duration: "3-4 hours", type: "heritage", rating: 4.6 },
    { id: 13, from: "Delhi", to: "Chandigarh", basePrice: 4500, distance: 260, duration: "5-6 hours", type: "city", rating: 4.5 },
    { id: 14, from: "Delhi", to: "Dehradun", basePrice: 5000, distance: 250, duration: "6-7 hours", type: "hillstation", rating: 4.7 },
    { id: 15, from: "Kolkata", to: "Darjeeling", basePrice: 8000, distance: 620, duration: "13-14 hours", type: "hillstation", rating: 4.8 },
  ];

  const carOptions = {
    'swift-dzire': { name: 'Swift Dzire', priceMultiplier: 1, seats: 4, ac: true, luggage: '2 bags' },
    'ertiga': { name: 'Ertiga', priceMultiplier: 1.4, seats: 6, ac: true, luggage: '4 bags' }
  };

  const getCarPrice = (basePrice, carType) => {
    if (!carType) return basePrice;
    return Math.round(basePrice * carOptions[carType].priceMultiplier);
  };

  const handleCarSelect = (tripId, carType) => {
    setSelectedCar(prev => ({
      ...prev,
      [tripId]: carType
    }));
  };

  const filteredTrips = trips.filter(trip => {
    const matchesSearch = trip.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trip.to.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || trip.type === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <div className="relative bg-black border-b border-yellow-500/20 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
           <Element name="trip">Trip Fares & Packages</Element> 
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-8">
            Discover affordable rides to your favorite destinations
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search by city (e.g., Delhi, Mumbai, Manali)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-900 border border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2">
            <FaFilter className="text-yellow-500" />
            <span className="font-semibold text-gray-300">Filter by:</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {['all', 'hillstation', 'pilgrimage', 'heritage', 'city'].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-lg capitalize transition-all duration-300 ${
                  selectedFilter === filter
                    ? 'bg-yellow-500 text-black font-semibold'
                    : 'bg-gray-900 text-gray-300 hover:bg-gray-800 border border-gray-800'
                }`}
              >
                {filter === 'all' ? 'All Trips' : filter}
              </button>
            ))}
          </div>
          <div className="text-sm text-gray-500">
            Showing {filteredTrips.length} of {trips.length} trips
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrips.map((trip, index) => {
            const currentCar = selectedCar[trip.id];
            const currentPrice = currentCar ? getCarPrice(trip.basePrice, currentCar) : trip.basePrice;
            
            return (
              <div
                key={trip.id}
                className="group bg-gray-900 rounded-lg border border-gray-800 overflow-hidden transform transition-all duration-300 hover:scale-105 hover:border-yellow-500/50 hover:shadow-xl hover:shadow-yellow-500/10"
              >
                {/* Card Header */}
                <div className="relative h-28 bg-gradient-to-r from-gray-800 to-gray-900 p-4 border-b border-gray-800">
                  <div className="flex justify-between items-start">
                    <div className="bg-yellow-500/10 border border-yellow-500/30 rounded px-3 py-1">
                      <span className="text-yellow-500 text-sm font-semibold capitalize">{trip.type}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-800 rounded px-2 py-1">
                      <FaStar className="text-yellow-500 text-sm" />
                      <span className="text-white text-sm font-semibold">{trip.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  {/* Route */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-gray-300 mb-2">
                      <FaMapMarkerAlt className="text-yellow-500" />
                      <span className="font-semibold text-lg">{trip.from}</span>
                    </div>
                    <div className="relative flex justify-center my-1">
                      <div className="w-px h-6 bg-gray-700"></div>
                      <div className="absolute text-gray-600 text-xs">▼</div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300 mt-2">
                      <FaMapMarkerAlt className="text-yellow-500" />
                      <span className="font-semibold text-lg">{trip.to}</span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-3 mt-4">
                    <div className="flex items-center justify-between text-gray-400">
                      <div className="flex items-center gap-2">
                        <FaRoad className="text-yellow-500" />
                        <span>Distance</span>
                      </div>
                      <span className="font-semibold text-white">{trip.distance} km</span>
                    </div>
                    
                    <div className="flex items-center justify-between text-gray-400">
                      <div className="flex items-center gap-2">
                        <FaClock className="text-yellow-500" />
                        <span>Duration</span>
                      </div>
                      <span className="font-semibold text-white">{trip.duration}</span>
                    </div>

                    {/* Car Selection */}
                    <div className="pt-2">
                      <div className="flex items-center gap-2 text-gray-400 mb-2">
                        <FaCar className="text-yellow-500" />
                        <span className="text-sm">Select Car</span>
                      </div>
                      <div className="flex gap-2">
                        {Object.entries(carOptions).map(([carKey, car]) => (
                          <button
                            key={carKey}
                            onClick={() => handleCarSelect(trip.id, carKey)}
                            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                              currentCar === carKey
                                ? 'bg-yellow-500 text-black'
                                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                            }`}
                          >
                            <div>{car.name}</div>
                            <div className="text-xs opacity-75">{car.seats} seats</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-800">
                      <div className="flex items-center gap-2">
                        <FaRupeeSign className="text-yellow-500 text-xl" />
                        <span className="text-gray-400 font-semibold">Price</span>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-yellow-500">
                          ₹{currentPrice.toLocaleString()}
                        </div>
                        {currentCar && currentCar !== 'swift-dzire' && (
                          <div className="text-xs text-gray-500">
                            Base: ₹{trip.basePrice.toLocaleString()}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button className="w-full mt-6 py-3 bg-yellow-500 text-black font-semibold rounded-lg transform transition-all duration-300 hover:bg-yellow-400 hover:scale-105">
                    Book Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredTrips.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🚗</div>
            <h3 className="text-2xl font-semibold text-gray-300 mb-2">No trips found</h3>
            <p className="text-gray-500">Try searching for a different destination</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FarePage;