import React, { useState, useEffect } from 'react';
import { Mail, Briefcase, Camera, Heart, User, MapPin, Quote, Sparkles, Star, Calendar, CheckCircle, Phone, Instagram, Facebook, Play, Pause } from 'lucide-react';

const servicesData = [
  { 
    name: 'Bridal Makeup', 
    description: 'Complete bridal transformation with pre-wedding trial, airbrush makeup, and touch-up kit.',
    price: '₹8,000 - ₹15,000',
    duration: '2-3 hours',
    icon: '👰'
  },
  { 
    name: 'Party Makeup', 
    description: 'Glamorous evening looks perfect for parties, events, and special occasions.',
    price: '₹3,000 - ₹6,000',
    duration: '1-1.5 hours',
    icon: '✨'
  },
  { 
    name: 'Premium Services', 
    description: 'Luxury packages with premium products, hair styling, and complete makeover.',
    price: '₹10,000 - ₹25,000',
    duration: '3-4 hours',
    icon: '💎'
  },
  { 
    name: 'Photoshoot Makeup', 
    description: 'Professional makeup for fashion shoots, portfolios, and editorial photography.',
    price: '₹4,000 - ₹8,000',
    duration: '1.5-2 hours',
    icon: '📸'
  }
];

const portfolioCategories = [
  { name: 'All', key: 'all' },
  { name: 'Bridal', key: 'bridal' },
  { name: 'Party', key: 'party' },
  { name: 'Editorial', key: 'editorial' },
  { name: 'Photoshoot', key: 'photoshoot' }
];

const portfolioImages = [
  { src: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=800', category: 'bridal', title: 'Classic Bridal Look', description: 'Timeless elegance with soft glam' },
  { src: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=800', category: 'party', title: 'Glamorous Evening', description: 'Bold smokey eyes with nude lips' },
  { src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800', category: 'editorial', title: 'Editorial Shoot', description: 'High-fashion editorial makeup' },
  { src: 'https://images.unsplash.com/photo-1534551767192-78b8dd45b51b?w=800', category: 'bridal', title: 'Modern Bride', description: 'Contemporary bridal styling' },
  { src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800', category: 'party', title: 'Party Glam', description: 'Vibrant and bold party look' },
  { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800', category: 'photoshoot', title: 'Portfolio Shoot', description: 'Professional portfolio makeup' },
  { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800', category: 'bridal', title: 'Traditional Bridal', description: 'Classic Indian bridal look' },
  { src: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800', category: 'editorial', title: 'Fashion Editorial', description: 'Creative editorial styling' },
  { src: 'https://images.unsplash.com/photo-1506629905607-c44a3f2f0b78?w=800', category: 'party', title: 'Cocktail Ready', description: 'Elegant cocktail party makeup' }
];

const testimonialsData = [
  {
    text: 'Kusum transformed me into the most beautiful version of myself on my wedding day. Her attention to detail and professionalism is unmatched!',
    author: 'Priya Sharma',
    rating: 5,
    service: 'Bridal Makeup',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100'
  },
  {
    text: 'Absolutely loved my party makeup! It lasted the entire night and I received so many compliments. Highly recommend Kusum!',
    author: 'Anjali Verma',
    rating: 5,
    service: 'Party Makeup',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100'
  },
  {
    text: 'Professional, talented, and so easy to work with. Kusum understood exactly what I wanted and delivered beyond expectations.',
    author: 'Neha Gupta',
    rating: 5,
    service: 'Premium Services',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100'
  }
];

const galleryImages = [
  'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=1920',
  'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=1920',
  'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1920'
];

const Home = () => {
  const [formStatus, setFormStatus] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    location: '',
    message: ''
  });
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % galleryImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');

    try {
      const mailtoLink = `mailto:kusum.verma.makeup@example.com?subject=Makeup Service Booking - ${bookingData.service}&body=${encodeURIComponent(
        `New Booking Request:
        
Name: ${bookingData.name}
Email: ${bookingData.email}
Phone: ${bookingData.phone}
Service: ${bookingData.service}
Date: ${bookingData.date}
Time: ${bookingData.time}
Location: ${bookingData.location}
Message: ${bookingData.message}`
      )}`;
      window.location.href = mailtoLink;
      setFormStatus('sent');
      setBookingStep(1);
      setBookingData({
        name: '',
        email: '',
        phone: '',
        service: '',
        date: '',
        time: '',
        location: '',
        message: ''
      });
    } catch (error) {
      console.error("Error sending booking:", error);
      setFormStatus('error');
    }
  };

  const filteredPortfolio = selectedCategory === 'all' 
    ? portfolioImages 
    : portfolioImages.filter(img => img.category === selectedCategory);

  const nextBookingStep = () => {
    if (bookingStep < 3) setBookingStep(bookingStep + 1);
  };

  const prevBookingStep = () => {
    if (bookingStep > 1) setBookingStep(bookingStep - 1);
  };

  return (
    <div className="font-sans bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 text-gray-800">

      {/* Enhanced Header & Navigation */}
      <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-lg z-50 shadow-xl border-b border-pink-100">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
              K
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold text-gray-800">Kusum Verma</h1>
              <p className="text-xs text-gray-600">Makeup Artist</p>
            </div>
          </div>
          <ul className="hidden md:flex space-x-8 text-sm font-medium">
            <li><a href="#home" className="hover:text-pink-600 transition-colors duration-300">Home</a></li>
            <li><a href="#services" className="hover:text-pink-600 transition-colors duration-300">Services</a></li>
            <li><a href="#portfolio" className="hover:text-pink-600 transition-colors duration-300">Portfolio</a></li>
            <li><a href="#about" className="hover:text-pink-600 transition-colors duration-300">About</a></li>
            <li><a href="#testimonials" className="hover:text-pink-600 transition-colors duration-300">Reviews</a></li>
            <li><a href="#contact" className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-full hover:shadow-lg transition-all duration-300">Book Now</a></li>
          </ul>
        </nav>
      </header>

      <main className="pt-20">

        {/* Enhanced Hero Section */}
        <section id="home" className="relative h-screen overflow-hidden">
          <div className="absolute inset-0">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
                style={{
                  opacity: currentImage === index ? 1 : 0,
                  backgroundImage: `url(${img})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40"></div>
          
          <div className="relative z-10 h-full flex items-center justify-center text-center text-white px-4">
            <div className="max-w-4xl">
              <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fade-in-up">
                Beauty That
                <span className="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                  Speaks Volumes
                </span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 font-light opacity-90 animate-fade-in-up-delay">
                Professional makeup artistry in Delhi crafting unforgettable looks for your most precious moments
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up-delay-2">
                <a href="#portfolio" className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                  View Portfolio
                </a>
                <a href="#contact" className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white border-2 border-white rounded-full font-semibold hover:bg-white/30 transition-all duration-300">
                  Book Consultation
                </a>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </section>

        {/* Enhanced Services Section */}
        <section id="services" className="py-24 bg-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-50/50 to-purple-50/50"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Services</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From bridal perfection to editorial glamour, we create looks that tell your unique story
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {servicesData.map((service, index) => (
                <div key={index} className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-pink-100">
                  <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-3 text-gray-800">{service.name}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                  <div className="space-y-2 mb-6">
                    <p className="text-pink-600 font-bold text-lg">{service.price}</p>
                    <p className="text-gray-500 text-sm">Duration: {service.duration}</p>
                  </div>
                  <button className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                    Book Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced Portfolio Section */}
        <section id="portfolio" className="py-24 bg-gradient-to-br from-pink-50 to-purple-50 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">Portfolio</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                Explore our collection of transformative makeup artistry across various styles and occasions
              </p>
              
              {/* Portfolio Filter */}
              <div className="flex flex-wrap justify-center gap-3 mb-12">
                {portfolioCategories.map((category) => (
                  <button
                    key={category.key}
                    onClick={() => setSelectedCategory(category.key)}
                    className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                      selectedCategory === category.key
                        ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
                        : 'bg-white/80 text-gray-700 hover:bg-pink-100'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Portfolio Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPortfolio.map((item, index) => (
                <div key={index} className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
                  <img 
                    src={item.src} 
                    alt={item.title}
                    className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <h3 className="font-serif text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-sm opacity-90">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section with Video */}
        <section id="about" className="py-24 bg-white relative">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                    Meet Kusum Verma
                  </h2>
                  <p className="text-lg text-gray-600 leading-relaxed mb-6">
                    With over 8 years of experience in the beauty industry, I've had the privilege of transforming countless clients for their most important moments. My journey began with a passion for enhancing natural beauty and has evolved into a commitment to creating unforgettable experiences.
                  </p>
                  <p className="text-lg text-gray-600 leading-relaxed mb-8">
                    Based in Delhi, I specialize in bridal makeup, editorial shoots, and luxury beauty services. My approach combines technical expertise with artistic vision, ensuring every client feels confident and radiant.
                  </p>
                </div>
                
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div className="p-4">
                    <div className="text-3xl font-bold text-pink-600 mb-2">500+</div>
                    <div className="text-gray-600 text-sm">Happy Brides</div>
                  </div>
                  <div className="p-4">
                    <div className="text-3xl font-bold text-pink-600 mb-2">8+</div>
                    <div className="text-gray-600 text-sm">Years Experience</div>
                  </div>
                  <div className="p-4">
                    <div className="text-3xl font-bold text-pink-600 mb-2">1000+</div>
                    <div className="text-gray-600 text-sm">Transformations</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600" 
                    alt="Kusum Verma at work"
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <button 
                      onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                      className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors duration-300"
                    >
                      {isVideoPlaying ? <Pause size={32} className="text-gray-800" /> : <Play size={32} className="text-gray-800 ml-1" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Testimonials Section */}
        <section id="testimonials" className="py-24 bg-gradient-to-br from-purple-50 to-pink-50 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">Client Love</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Don't just take our word for it - hear from our amazing clients about their experience
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonialsData.map((testimonial, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-pink-100">
                  <div className="flex items-center mb-6">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.author}
                      className="w-16 h-16 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="font-bold text-gray-800">{testimonial.author}</h4>
                      <p className="text-pink-600 text-sm">{testimonial.service}</p>
                    </div>
                  </div>
                  
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  <Quote size={32} className="text-pink-300 mb-4" />
                  <p className="text-gray-600 leading-relaxed italic">"{testimonial.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced Booking Section */}
        <section id="contact" className="py-24 bg-white relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">Book Your Session</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Ready to transform your look? Let's create something beautiful together
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-8 md:p-12 shadow-2xl">
                
                {/* Booking Steps Indicator */}
                <div className="flex justify-center mb-12">
                  <div className="flex items-center space-x-4">
                    {[1, 2, 3].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          bookingStep >= step 
                            ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white' 
                            : 'bg-gray-200 text-gray-500'
                        }`}>
                          {bookingStep > step ? <CheckCircle size={20} /> : step}
                        </div>
                        {step < 3 && (
                          <div className={`w-16 h-1 mx-2 ${
                            bookingStep > step ? 'bg-gradient-to-r from-pink-500 to-purple-500' : 'bg-gray-200'
                          }`}></div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  
                  {/* Step 1: Personal Information */}
                  {bookingStep === 1 && (
                    <div className="space-y-6 animate-fade-in">
                      <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">Personal Information</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                          <input 
                            type="text" 
                            value={bookingData.name}
                            onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                            required 
                            className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-500 transition-colors duration-300" 
                            placeholder="Enter your full name"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
                          <input 
                            type="email" 
                            value={bookingData.email}
                            onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                            required 
                            className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-500 transition-colors duration-300"
                            placeholder="your.email@example.com"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                        <input 
                          type="tel" 
                          value={bookingData.phone}
                          onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                          required 
                          className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-500 transition-colors duration-300"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 2: Service Details */}
                  {bookingStep === 2 && (
                    <div className="space-y-6 animate-fade-in">
                      <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">Service Details</h3>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">Select Service</label>
                        <select 
                          value={bookingData.service}
                          onChange={(e) => setBookingData({...bookingData, service: e.target.value})}
                          required 
                          className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-500 transition-colors duration-300"
                        >
                          <option value="">Choose a service</option>
                          {servicesData.map((service) => (
                            <option key={service.name} value={service.name}>{service.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">Preferred Date</label>
                          <input 
                            type="date" 
                            value={bookingData.date}
                            onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                            required 
                            className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-500 transition-colors duration-300"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">Preferred Time</label>
                          <select 
                            value={bookingData.time}
                            onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                            required 
                            className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-500 transition-colors duration-300"
                          >
                            <option value="">Select time</option>
                            <option value="9:00 AM">9:00 AM</option>
                            <option value="10:00 AM">10:00 AM</option>
                            <option value="11:00 AM">11:00 AM</option>
                            <option value="12:00 PM">12:00 PM</option>
                            <option value="2:00 PM">2:00 PM</option>
                            <option value="3:00 PM">3:00 PM</option>
                            <option value="4:00 PM">4:00 PM</option>
                            <option value="5:00 PM">5:00 PM</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">Location Preference</label>
                        <select 
                          value={bookingData.location}
                          onChange={(e) => setBookingData({...bookingData, location: e.target.value})}
                          required 
                          className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-500 transition-colors duration-300"
                        >
                          <option value="">Select location</option>
                          <option value="Studio (Delhi)">Studio (Delhi)</option>
                          <option value="Home Visit">Home Visit</option>
                          <option value="Venue">At Venue</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Additional Details */}
                  {bookingStep === 3 && (
                    <div className="space-y-6 animate-fade-in">
                      <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">Additional Details</h3>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">Special Requests or Message</label>
                        <textarea 
                          value={bookingData.message}
                          onChange={(e) => setBookingData({...bookingData, message: e.target.value})}
                          rows="5" 
                          className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-500 transition-colors duration-300"
                          placeholder="Tell us about your vision, any specific requirements, or questions you might have..."
                        ></textarea>
                      </div>
                      
                      {/* Booking Summary */}
                      <div className="bg-white/70 p-6 rounded-2xl border border-pink-200">
                        <h4 className="font-bold text-lg mb-4 text-gray-800">Booking Summary</h4>
                        <div className="space-y-2 text-gray-600">
                          <p><span className="font-semibold">Name:</span> {bookingData.name}</p>
                          <p><span className="font-semibold">Service:</span> {bookingData.service}</p>
                          <p><span className="font-semibold">Date:</span> {bookingData.date}</p>
                          <p><span className="font-semibold">Time:</span> {bookingData.time}</p>
                          <p><span className="font-semibold">Location:</span> {bookingData.location}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between pt-8">
                    {bookingStep > 1 && (
                      <button 
                        type="button"
                        onClick={prevBookingStep}
                        className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-colors duration-300"
                      >
                        Previous
                      </button>
                    )}
                    
                    <div className="ml-auto">
                      {bookingStep < 3 ? (
                        <button 
                          type="button"
                          onClick={nextBookingStep}
                          className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          Next
                        </button>
                      ) : (
                        <button 
                          type="submit"
                          className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          {formStatus === 'sending' ? 'Sending...' : 'Confirm Booking'}
                        </button>
                      )}
                    </div>
                  </div>

                  {formStatus === 'sent' && (
                    <div className="text-center p-4 bg-green-100 border border-green-300 rounded-xl text-green-700">
                      <CheckCircle className="mx-auto mb-2" size={24} />
                      <p className="font-semibold">Booking request sent successfully! We'll contact you within 24 hours.</p>
                    </div>
                  )}
                  {formStatus === 'error' && (
                    <div className="text-center p-4 bg-red-100 border border-red-300 rounded-xl text-red-700">
                      <p className="font-semibold">Something went wrong. Please try again or contact us directly.</p>
                    </div>
                  )}
                </form>
              </div>

              {/* Quick Contact Options */}
              <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
                <a href="tel:+919876543210" className="flex items-center justify-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <Phone className="text-pink-500 mr-3 group-hover:scale-110 transition-transform duration-300" size={24} />
                  <div>
                    <p className="font-semibold text-gray-800">Call Now</p>
                    <p className="text-gray-600 text-sm">+91 98765 43210</p>
                  </div>
                </a>
                
                <a href="https://wa.me/919876543210" className="flex items-center justify-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <div className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform duration-300">
                    <svg fill="#25D366" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">WhatsApp</p>
                    <p className="text-gray-600 text-sm">Quick Chat</p>
                  </div>
                </a>
                
                <a href="mailto:kusum.verma.makeup@example.com" className="flex items-center justify-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <Mail className="text-pink-500 mr-3 group-hover:scale-110 transition-transform duration-300" size={24} />
                  <div>
                    <p className="font-semibold text-gray-800">Email</p>
                    <p className="text-gray-600 text-sm">Send Details</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Enhanced Footer */}
      <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-gray-200 py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-900/20 to-purple-900/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  K
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-white">Kusum Verma</h3>
                  <p className="text-sm text-gray-400">Professional Makeup Artist</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Creating beautiful transformations and unforgettable experiences in Delhi since 2016.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4 text-white">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#home" className="text-gray-400 hover:text-pink-400 transition-colors duration-300">Home</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-pink-400 transition-colors duration-300">Services</a></li>
                <li><a href="#portfolio" className="text-gray-400 hover:text-pink-400 transition-colors duration-300">Portfolio</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-pink-400 transition-colors duration-300">About</a></li>
                <li><a href="#testimonials" className="text-gray-400 hover:text-pink-400 transition-colors duration-300">Reviews</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4 text-white">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><span className="text-gray-400">Bridal Makeup</span></li>
                <li><span className="text-gray-400">Party Makeup</span></li>
                <li><span className="text-gray-400">Editorial Shoots</span></li>
                <li><span className="text-gray-400">Premium Services</span></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4 text-white">Contact Info</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center text-gray-400">
                  <Phone size={16} className="mr-3 text-pink-400" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center text-gray-400">
                  <Mail size={16} className="mr-3 text-pink-400" />
                  <span>kusum.verma.makeup@example.com</span>
                </div>
                <div className="flex items-center text-gray-400">
                  <MapPin size={16} className="mr-3 text-pink-400" />
                  <span>Delhi, India</span>
                </div>
              </div>
              
              <div className="flex space-x-4 mt-6">
                <a href="https://www.instagram.com/kusum_verma_makeup" className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
                  <Instagram size={20} />
                </a>
                <a href="https://www.facebook.com/kusum.verma.makeup" className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
                  <Facebook size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              &copy; 2025 Kusum Verma Makeup Artist. All rights reserved. | 
              <span className="text-pink-400"> Crafted with ❤️ for beautiful transformations</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3">
        <a 
          href="https://wa.me/919876543210" 
          className="w-14 h-14 bg-green-500 text-white rounded-full shadow-2xl hover:bg-green-600 hover:scale-110 transition-all duration-300 flex items-center justify-center"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
          </svg>
        </a>
        
        <a 
          href="tel:+919876543210" 
          className="w-14 h-14 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center"
        >
          <Phone size={20} />
        </a>
      </div>

      {/* Custom Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;500;600;700&display=swap');
        
        * {
          font-family: 'Inter', sans-serif;
        }
        
        .font-serif {
          font-family: 'Playfair Display', serif;
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        
        .animate-fade-in-up-delay {
          animation: fade-in-up 0.6s ease-out 0.2s forwards;
          opacity: 0;
        }
        
        .animate-fade-in-up-delay-2 {
          animation: fade-in-up 0.6s ease-out 0.4s forwards;
          opacity: 0;
        }
        
        .animate-fade-in {
          animation: fade-in-up 0.4s ease-out forwards;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(45deg, #ec4899, #8b5cf6);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(45deg, #db2777, #7c3aed);
        }
      `}</style>
    </div>
  );
};

export default Home;