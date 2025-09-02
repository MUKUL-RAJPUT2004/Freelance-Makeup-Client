import React, { useState, useEffect } from 'react';
import { Mail, Briefcase, Camera, Heart, User, MapPin, Quote, Sparkles } from 'lucide-react';

const servicesData = [
  { name: 'Bridal Makeup', description: 'Flawless, long-lasting looks for your special day. Includes pre-bridal consultation.' },
  { name: 'Party Makeup', description: 'Stunning, glamorous looks for parties and social gatherings.' },
  { name: 'Premium Services', description: 'Exclusive, high-end packages with premium products and personalized attention.' },
  { name: 'All Forms of Makeup', description: 'Customized services for photoshoots, editorials, and special requests.' }
];

const caseStudiesData = [
  {
    title: 'The Classic Bridal Look',
    description: 'A timeless, elegant style that enhances natural beauty for a sophisticated and memorable wedding day.',
    beforeImg: 'https://placehold.co/400x400/F4B8C1/FFFFFF?text=Before',
    afterImg: 'https://placehold.co/400x400/E596B3/FFFFFF?text=After'
  },
  {
    title: 'Modern Party Glam',
    description: 'A vibrant and bold look for a night out, featuring a smoky eye and a daring lip to stand out.',
    beforeImg: 'https://placehold.co/400x400/F4B8C1/FFFFFF?text=Before',
    afterImg: 'https://placehold.co/400x400/E596B3/FFFFFF?text=After'
  }
];

const testimonialsData = [
  {
    text: 'Kusum made me feel like an absolute queen on my wedding day. Her work is meticulous and truly magical!',
    author: 'Priya S.',
  },
  {
    text: 'I loved my party makeup! It was exactly what I wanted and it lasted all night. Highly recommend her services.',
    author: 'Anjali V.',
  },
  {
    text: 'Her personalized approach and attention to detail are unmatched. She is a true professional.',
    author: 'Neha R.',
  }
];

const galleryImages = [
  'https://placehold.co/1920x1080/D1B4A3/4B5563?text=Bridal+Makeup',
  'https://placehold.co/1920x1080/A98877/4B5563?text=Party+Glamour',
  'https://placehold.co/1920x1080/9C7C66/4B5563?text=Editorial+Shoot'
];

const Home = () => {
  const [formStatus, setFormStatus] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % galleryImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');

    const form = e.target;
    const formData = new FormData(form);

    try {
      const mailtoLink = `mailto:kusum.verma.makeup@example.com?subject=New Makeup Service Inquiry&body=${encodeURIComponent(
        `Name: ${formData.get('name')}\nEmail: ${formData.get('email')}\nService Type: ${formData.get('service-type')}\nDate: ${formData.get('date')}\nMessage: ${formData.get('message')}`
      )}`;
      window.location.href = mailtoLink;
      setFormStatus('sent');
      form.reset();
    } catch (error) {
      console.error("Error sending form:", error);
      setFormStatus('error');
    }
  };

  return (
    <div className="font-lato bg-pink-50 text-gray-800">

      {/* Header & Navigation */}
      <header className="fixed top-0 left-0 w-full bg-pink-50 bg-opacity-95 backdrop-blur-sm z-50 shadow-lg">
        <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <a href="#" className="font-playfair text-2xl font-bold text-pink-800 tracking-wider">Kusum Verma Makeup Artist</a>
          <ul className="hidden md:flex space-x-8 text-sm uppercase font-semibold">
            <li><a href="#services" className="hover:text-pink-600 transition-colors duration-300">Services</a></li>
            <li><a href="#case-studies" className="hover:text-pink-600 transition-colors duration-300">Case Studies</a></li>
            <li><a href="#gallery" className="hover:text-pink-600 transition-colors duration-300">Gallery</a></li>
            <li><a href="#about" className="hover:text-pink-600 transition-colors duration-300">About</a></li>
            <li><a href="#contact" className="hover:text-pink-600 transition-colors duration-300">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main className="pt-20">

        {/* Hero Section */}
        <section className="relative h-screen overflow-hidden">
          <div className="absolute inset-0 transition-opacity duration-1000 ease-in-out" style={{ opacity: currentImage === 0 ? 1 : 0, backgroundImage: `url(${galleryImages[0]})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          <div className="absolute inset-0 transition-opacity duration-1000 ease-in-out" style={{ opacity: currentImage === 1 ? 1 : 0, backgroundImage: `url(${galleryImages[1]})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          <div className="absolute inset-0 transition-opacity duration-1000 ease-in-out" style={{ opacity: currentImage === 2 ? 1 : 0, backgroundImage: `url(${galleryImages[2]})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>

          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="w-full h-full flex flex-col justify-center items-center text-center relative z-10 text-white p-4">
            <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-lg animate-fadeIn">Crafting Your Perfect Look</h1>
            <p className="mt-4 text-xl md:text-2xl font-light drop-shadow-md animate-fadeIn animation-delay-500">Professional makeup artistry in Delhi for every occasion.</p>
            <div className="mt-8 flex gap-4 animate-fadeIn animation-delay-1000">
              <a href="#services" className="px-6 py-3 bg-white text-pink-800 rounded-full font-bold shadow-lg hover:bg-pink-100 transition-transform transform hover:scale-105 duration-300">Explore Services</a>
              <a href="#contact" className="px-6 py-3 bg-pink-600 text-white rounded-full font-bold shadow-lg hover:bg-pink-700 transition-transform transform hover:scale-105 duration-300">Book Now</a>
            </div>
          </div>
        </section>

        {/* "Bring Out The Best In You" Section */}
        <section className="py-24 bg-pink-100 relative">
          <div className="absolute inset-0 dot-pattern opacity-10"></div>
          <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center relative z-10">
            <div className="flex flex-col items-start space-y-6 animate-fadeInLeft">
              <h2 className="font-playfair text-4xl font-bold text-pink-800">Let Me Bring Out the Best in You</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                As a professional makeup artist based in Delhi, I believe in the power of makeup to enhance confidence and celebrate individuality. My philosophy is to create a look that feels like an elevated version of you. It's about a collaborative process where we work together to find the perfect style that highlights your unique features and matches the occasion flawlessly.
              </p>
              <a href="#about" className="px-6 py-3 bg-pink-800 text-white rounded-full font-bold shadow-lg hover:bg-pink-900 transition-transform transform hover:scale-105 duration-300">Read More About the Artist</a>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl transform rotate-1 hover:rotate-0 transition-all duration-500 animate-fadeInRight">
              <img src="https://placehold.co/600x600/E596B3/FFFFFF?text=Kusum+Verma" alt="Kusum Verma" className="w-full h-auto object-cover" />
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-24 bg-pink-50 relative">
          <div className="absolute inset-0 dot-pattern opacity-10"></div>
          <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center relative z-10">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://placehold.co/300x300/F4B8C1/FFFFFF?text=Premium+Brushes" alt="Premium Brushes" className="w-full h-auto object-cover rounded-xl shadow-lg transform rotate-3 hover:rotate-0 transition-all duration-500" />
              <img src="https://placehold.co/300x300/E596B3/FFFFFF?text=Top+Products" alt="Top Products" className="w-full h-auto object-cover rounded-xl shadow-lg transform -rotate-3 hover:rotate-0 transition-all duration-500" />
              <img src="https://placehold.co/300x300/D1B4A3/FFFFFF?text=Hygienic+Tools" alt="Hygienic Tools" className="w-full h-auto object-cover rounded-xl shadow-lg transform rotate-3 hover:rotate-0 transition-all duration-500" />
              <img src="https://placehold.co/300x300/9C7C66/FFFFFF?text=Beauty+Palette" alt="Beauty Palette" className="w-full h-auto object-cover rounded-xl shadow-lg transform -rotate-3 hover:rotate-0 transition-all duration-500" />
            </div>
            <div className="flex flex-col items-start space-y-6">
              <h2 className="font-playfair text-4xl font-bold text-pink-800">Why Choose Us?</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                I am dedicated to providing a luxury experience with a focus on hygiene, quality, and personalized service. I use only premium, industry-leading products and meticulously sanitize all tools to ensure your safety and comfort. My commitment is to deliver a flawless, long-lasting look that you will love.
              </p>
              <div className="flex items-center space-x-2 text-pink-600 font-semibold">
                <Sparkles size={20} />
                <span>Unmatched Quality & Hygiene</span>
              </div>
            </div>
          </div>
        </section>

        {/* My Journey Section */}
        <section className="py-24 bg-pink-100">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="font-playfair text-4xl font-bold text-pink-800 mb-12">My Journey as a Makeup Artist</h2>
            <div className="flex flex-col lg:flex-row justify-center items-center relative space-y-12 lg:space-y-0 lg:space-x-12">
              <div className="absolute hidden lg:block h-2 bg-pink-200 w-2/3 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
              
              <div className="bg-white p-8 rounded-full shadow-lg relative z-10 w-64 h-64 flex flex-col items-center justify-center border-4 border-pink-200 hover:border-pink-400 transition-colors duration-300">
                <Heart size={48} className="text-pink-600" />
                <h3 className="mt-4 font-playfair text-xl font-bold">Passion Ignited</h3>
                <p className="text-gray-600 text-center text-sm mt-2">Discovering my passion for makeup and art.</p>
              </div>

              <div className="bg-white p-8 rounded-full shadow-lg relative z-10 w-64 h-64 flex flex-col items-center justify-center border-4 border-pink-200 hover:border-pink-400 transition-colors duration-300">
                <Briefcase size={48} className="text-pink-600" />
                <h3 className="mt-4 font-playfair text-xl font-bold">Professional Training</h3>
                <p className="text-gray-600 text-center text-sm mt-2">Completing certified courses and gaining expertise.</p>
              </div>
              
              <div className="bg-white p-8 rounded-full shadow-lg relative z-10 w-64 h-64 flex flex-col items-center justify-center border-4 border-pink-200 hover:border-pink-400 transition-colors duration-300">
                <Camera size={48} className="text-pink-600" />
                <h3 className="mt-4 font-playfair text-xl font-bold">Years of Experience</h3>
                <p className="text-gray-600 text-center text-sm mt-2">Working with countless clients and building a diverse portfolio.</p>
              </div>

              <div className="bg-white p-8 rounded-full shadow-lg relative z-10 w-64 h-64 flex flex-col items-center justify-center border-4 border-pink-200 hover:border-pink-400 transition-colors duration-300">
                <User size={48} className="text-pink-600" />
                <h3 className="mt-4 font-playfair text-xl font-bold">My Delhi Studio</h3>
                <p className="text-gray-600 text-center text-sm mt-2">Opening my studio to serve clients in Delhi.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-pink-50">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="font-playfair text-4xl font-bold text-pink-800 mb-4">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-12">Discover the perfect makeup service for your special occasion. All looks are affordable and tailored to your unique needs.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {servicesData.map((service, index) => (
                <div key={index} className="bg-white p-8 rounded-lg shadow-xl hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
                  <div className="flex justify-center mb-4">
                    <Briefcase size={48} className="text-pink-600" />
                  </div>
                  <h3 className="font-playfair text-2xl font-bold mb-2">{service.name}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section id="case-studies" className="py-24 bg-pink-100 relative">
          <div className="absolute inset-0 pattern-dots opacity-10"></div>
          <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
            <h2 className="font-playfair text-4xl font-bold text-pink-800 mb-4">Case Studies: My Signature Looks</h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Explore my work with before-and-after transformations that showcase my ability to create personalized looks for every client.
            </p>
            <div className="grid md:grid-cols-2 gap-12">
              {caseStudiesData.map((study, index) => (
                <div key={index} className="bg-white rounded-3xl shadow-lg overflow-hidden flex flex-col md:flex-row transform hover:scale-105 transition-transform duration-300">
                  <div className="relative w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                    <img src={study.beforeImg} alt={`${study.title} Before`} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center text-white font-bold text-2xl">BEFORE</div>
                  </div>
                  <div className="relative w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                    <img src={study.afterImg} alt={`${study.title} After`} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-pink-600 bg-opacity-40 flex items-center justify-center text-white font-bold text-2xl">AFTER</div>
                  </div>
                  <div className="p-6 md:p-8 text-left w-full">
                    <h3 className="font-playfair text-2xl font-bold mb-2">{study.title}</h3>
                    <p className="text-gray-600">{study.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Gallery Section */}
        <section id="gallery" className="py-24 bg-pink-50 relative">
          <div className="absolute inset-0 pattern-dots opacity-10"></div>
          <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
            <h2 className="font-playfair text-4xl font-bold text-pink-800 mb-4">Gallery</h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Explore a full gallery of my work, from radiant bridal looks to stunning party makeup and creative editorials.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <img src="https://placehold.co/600x600/F4B8C1/FFFFFF?text=Bridal" alt="Bridal Makeup" className="w-full h-auto object-cover rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300" />
              <img src="https://placehold.co/600x600/E596B3/FFFFFF?text=Party" alt="Party Makeup" className="w-full h-auto object-cover rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300" />
              <img src="https://placehold.co/600x600/D1B4A3/FFFFFF?text=Glam" alt="Glam Makeup" className="w-full h-auto object-cover rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300" />
              <img src="https://placehold.co/600x600/9C7C66/FFFFFF?text=Photoshoot" alt="Photoshoot Makeup" className="w-full h-auto object-cover rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300" />
              <img src="https://placehold.co/600x600/A98877/FFFFFF?text=Editorial" alt="Editorial Makeup" className="w-full h-auto object-cover rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300" />
              <img src="https://placehold.co/600x600/F4B8C1/FFFFFF?text=Bridal+2" alt="Bridal Makeup" className="w-full h-auto object-cover rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300" />
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 bg-pink-100">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="font-playfair text-4xl font-bold text-pink-800 mb-12">What My Clients Say</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonialsData.map((testimonial, index) => (
                <div key={index} className="bg-white p-8 rounded-lg shadow-md border border-pink-200 transform hover:scale-105 transition-transform duration-300">
                  <Quote size={32} className="text-pink-600 mb-4" />
                  <p className="italic text-gray-700 mb-4">"{testimonial.text}"</p>
                  <p className="font-semibold text-gray-900">- {testimonial.author}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-pink-50 relative">
          <div className="absolute inset-0 pattern-dots opacity-10"></div>
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <h2 className="font-playfair text-4xl font-bold text-center text-pink-800 mb-4">Get In Touch</h2>
            <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
              Ready to book your appointment or have a question? Fill out the form below and I will get back to you shortly.
            </p>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-2xl max-w-xl mx-auto space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Name</label>
                <input type="text" id="name" name="name" required className="w-full px-4 py-3 border border-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Email</label>
                <input type="email" id="email" name="email" required className="w-full px-4 py-3 border border-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" />
              </div>
              <div>
                <label htmlFor="service-type" className="block text-gray-700 font-semibold mb-2">Type of Makeup Service</label>
                <select id="service-type" name="service-type" required className="w-full px-4 py-3 border border-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500">
                  <option value="">Select a Service</option>
                  <option value="Bridal">Bridal Makeup</option>
                  <option value="Party">Party Makeup</option>
                  <option value="Premium">Premium Services</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="date" className="block text-gray-700 font-semibold mb-2">Preferred Date</label>
                <input type="date" id="date" name="date" className="w-full px-4 py-3 border border-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">Your Message</label>
                <textarea id="message" name="message" rows="5" required className="w-full px-4 py-3 border border-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"></textarea>
              </div>
              <button type="submit" className="w-full py-3 bg-pink-600 text-white rounded-lg font-bold shadow-lg hover:bg-pink-700 transition-transform transform hover:scale-105 duration-300">
                {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              {formStatus === 'sent' && <p className="text-center text-green-500 mt-4">Thank you! Your message has been sent.</p>}
              {formStatus === 'error' && <p className="text-center text-red-500 mt-4">Something went wrong. Please try again later.</p>}
            </form>
          </div>
        </section>

      </main>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919876543210" 
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors duration-300"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.04 2C7.94 2 4.5 5.44 4.5 9.54c0 1.48.43 2.91 1.25 4.14L4 19l4.58-1.55c1.19.65 2.53 1 3.46 1C16.14 18.45 19.5 15 19.5 10.95c0-4.09-3.46-7.45-7.46-7.45zM17.18 14.41L15 12.23c-.1-.1-.23-.15-.36-.15-.12 0-.25.05-.35.15l-.83.82c-.22.21-.57.21-.78 0l-1.3-.82c-1.22-.76-2.22-1.76-2.98-2.98l-.82-1.3c-.21-.21-.21-.57 0-.78l.82-.83c.1-.1.15-.22.15-.35 0-.12-.05-.25-.15-.35L7.59 5.82c-.32-.32-.86-.32-1.18 0l-.82.82c-.54.54-.54 1.41 0 1.95l.84.85c1.48 1.48 2.68 2.68 4.15 4.15 1.52 1.52 3.1 2.3 4.8 2.3.93 0 1.6-.33 1.95-.68l.82-.82c.54-.54.54-1.41 0-1.95z"></path>
        </svg>
      </a>

      {/* Footer */}
      <footer className="bg-pink-900 text-gray-200 py-12 relative">
        <div className="absolute inset-0 pattern-dots opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 grid md:grid-cols-4 gap-8">
          
          <div className="md:col-span-1">
            <h3 className="font-playfair text-2xl font-bold mb-4">Kusum Verma</h3>
            <p className="text-sm">Professional Makeup Artist</p>
            <p className="text-sm mt-2">Based in Delhi</p>
          </div>

          <div className="md:col-span-1">
            <h3 className="font-semibold text-lg mb-4 text-white">Sitemap</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">Home</a></li>
              <li><a href="#services" className="hover:text-pink-300 transition-colors duration-300">Services</a></li>
              <li><a href="#case-studies" className="hover:text-pink-300 transition-colors duration-300">Case Studies</a></li>
              <li><a href="#gallery" className="hover:text-pink-300 transition-colors duration-300">Gallery</a></li>
              <li><a href="#about" className="hover:text-pink-300 transition-colors duration-300">About</a></li>
              <li><a href="#contact" className="hover:text-pink-300 transition-colors duration-300">Contact</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-1">
            <h3 className="font-semibold text-lg mb-4 text-white">Follow Us</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="https://www.instagram.com/your_instagram" target="_blank" rel="noopener noreferrer" className="hover:text-pink-300 transition-colors duration-300">Instagram</a></li>
              <li><a href="https://www.facebook.com/your_facebook" target="_blank" rel="noopener noreferrer" className="hover:text-pink-300 transition-colors duration-300">Facebook</a></li>
              <li><a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="hover:text-pink-300 transition-colors duration-300">WhatsApp</a></li>
            </ul>
          </div>

          <div className="md:col-span-1">
            <h3 className="font-semibold text-lg mb-4 text-white">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:kusum.verma.makeup@example.com" className="hover:text-pink-300 transition-colors duration-300">Email</a></li>
              <li>Phone: +91 98765 43210</li>
              <li>Address: Delhi, India</li>
            </ul>
          </div>

        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 text-center text-sm">
          <p>&copy; 2025 Kusum Verma. All rights reserved.</p>
        </div>
        <style>{`
          .dot-pattern {
            background-image: radial-gradient(pink 1px, transparent 1px);
            background-size: 15px 15px;
          }
          .animate-fadeIn {
            animation: fadeIn 1s ease-in-out forwards;
          }
          .animate-fadeInLeft {
            animation: fadeInLeft 1s ease-in-out forwards;
          }
          .animate-fadeInRight {
            animation: fadeInRight 1s ease-in-out forwards;
          }
          .animation-delay-500 { animation-delay: 0.5s; }
          .animation-delay-1000 { animation-delay: 1s; }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes fadeInLeft {
            from { opacity: 0; transform: translateX(-50px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes fadeInRight {
            from { opacity: 0; transform: translateX(50px); }
            to { opacity: 1; transform: translateX(0); }
          }
        `}</style>
      </footer>
    </div>
  );
};

export default Home;
