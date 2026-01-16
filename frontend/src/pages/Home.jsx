import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { 
  ArrowRight, 
  Play, 
  Star, 
  MapPin, 
  Calendar, 
  Users, 
  Sparkles,
  Globe,
  Mountain,
  Palmtree,
  Building2,
  Compass,
  Heart,
  Award,
  Clock,
  Shield,
  ChevronRight
} from 'lucide-react';

const Home = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      heroRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const featuredDestinations = [
    {
      name: 'Santorini, Greece',
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&auto=format&fit=crop',
      rating: 4.9,
      price: 'From $1,299',
      tag: 'Popular',
    },
    {
      name: 'Kyoto, Japan',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop',
      rating: 4.8,
      price: 'From $1,499',
      tag: 'Trending',
    },
    {
      name: 'Bali, Indonesia',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop',
      rating: 4.9,
      price: 'From $899',
      tag: 'Best Value',
    },
    {
      name: 'Swiss Alps',
      image: 'https://images.unsplash.com/photo-1528543606781-2f6e6857f318?w=800&auto=format&fit=crop',
      rating: 4.7,
      price: 'From $1,899',
      tag: 'Adventure',
    },
  ];

  const categories = [
    { icon: Mountain, label: 'Mountains', count: '2,345 places' },
    { icon: Palmtree, label: 'Beaches', count: '3,127 places' },
    { icon: Building2, label: 'Cities', count: '1,892 places' },
    { icon: Globe, label: 'Islands', count: '987 places' },
  ];

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Travel Blogger',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop',
      quote: 'Travescape transformed the way I plan my trips. The AI recommendations are incredibly accurate and saved me hours of research.',
      rating: 5,
    },
    {
      name: 'James Chen',
      role: 'Digital Nomad',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop',
      quote: 'As someone who travels constantly, this platform has become indispensable. The personalized itineraries are always spot-on.',
      rating: 5,
    },
    {
      name: 'Emma Rodriguez',
      role: 'Adventure Seeker',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop',
      quote: 'Found hidden gems I never knew existed! The local insights feature helped me experience destinations like a true local.',
      rating: 5,
    },
  ];

  const stats = [
    { value: '50K+', label: 'Happy Travelers' },
    { value: '120+', label: 'Countries' },
    { value: '10K+', label: 'Destinations' },
    { value: '4.9', label: 'User Rating' },
  ];

  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Planning',
      description: 'Our intelligent AI crafts personalized itineraries based on your preferences, budget, and travel style.',
    },
    {
      icon: Clock,
      title: 'Real-Time Updates',
      description: 'Get live updates on weather, local events, and travel advisories for informed decision making.',
    },
    {
      icon: Shield,
      title: 'Secure Booking',
      description: 'Book with confidence knowing your transactions are protected by industry-leading security.',
    },
    {
      icon: Heart,
      title: 'Curated Experiences',
      description: 'Hand-picked experiences and hidden gems recommended by locals and seasoned travelers.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a1628]" data-testid="home-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
        {/* Background Image with Parallax */}
        <div className="absolute inset-0">
          <div 
            ref={heroRef}
            className="absolute inset-[-5%] transition-transform duration-[50ms] ease-out"
          >
            <img 
              src="https://images.unsplash.com/photo-1609678816248-132228a8658b?w=2000&auto=format&fit=crop" 
              alt="Mountain landscape"
              className="w-full h-full object-cover scale-110"
            />
          </div>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/80 via-[#0a1628]/60 to-[#0a1628]"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/90 via-transparent to-[#0a1628]/90"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 rounded-full bg-[#d4a574]/20 blur-3xl animate-float" />
        <div className="absolute bottom-1/3 right-20 w-32 h-32 rounded-full bg-[#14b8a6]/20 blur-3xl animate-float" style={{ animationDelay: '2s' }} />

        {/* Hero Content */}
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 pt-32 pb-20">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-8 animate-fadeInUp">
              <Sparkles className="w-4 h-4 text-[#d4a574]" />
              <span className="text-white/90 text-sm font-medium">AI-Powered Travel Planning</span>
            </div>

            {/* Main Heading */}
            <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl lg:text-8xl font-semibold text-white mb-6 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
              Discover Your
              <span className="block bg-gradient-to-r from-[#d4a574] via-[#f59e0b] to-[#14b8a6] bg-clip-text text-transparent">
                Perfect Escape
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              Experience the world like never before. Let our AI craft your dream journey with personalized destinations and unforgettable adventures.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
              <Link
                to="/chat"
                className="group px-8 py-4 bg-gradient-to-r from-[#d4a574] to-[#f59e0b] text-[#0a1628] font-semibold rounded-full hover:shadow-2xl hover:shadow-amber-500/30 transition-all duration-500 transform hover:-translate-y-1 flex items-center gap-2"
                data-testid="cta-start-planning"
              >
                Start Planning
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="px-8 py-4 border-2 border-white/30 text-white rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300 flex items-center gap-2" data-testid="cta-watch-video">
                <Play className="w-5 h-5" />
                Watch Video
              </button>
            </div>

            {/* Stats Bar */}
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-white/50 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 animate-bounce">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-6" data-testid="categories-section">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link
                  key={category.label}
                  to="/explore"
                  className="group p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 hover:border-[#d4a574]/30 hover:bg-white/[0.08] transition-all duration-500"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#d4a574]/20 to-[#14b8a6]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-[#d4a574]" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-1">{category.label}</h3>
                  <p className="text-white/50 text-sm">{category.count}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 px-6" data-testid="destinations-section">
        <div className="max-w-[1400px] mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-[#d4a574] text-sm font-semibold uppercase tracking-widest mb-3 block">Featured Destinations</span>
              <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-white">
                Trending Places to<br />Explore This Season
              </h2>
            </div>
            <Link
              to="/explore"
              className="flex items-center gap-2 text-white/70 hover:text-[#d4a574] transition-colors group"
            >
              View All Destinations
              <ChevronRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Destination Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDestinations.map((destination, index) => (
              <Link
                key={destination.name}
                to="/explore"
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-medium">
                    {destination.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-1 text-yellow-400 mb-2">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-white text-sm font-medium">{destination.rating}</span>
                  </div>
                  <h3 className="text-white text-xl font-semibold mb-2">{destination.name}</h3>
                  <p className="text-[#d4a574] font-medium">{destination.price}</p>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-[#d4a574]/0 group-hover:bg-[#d4a574]/10 transition-colors duration-300" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent via-[#0f2847]/50 to-transparent" data-testid="features-section">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#14b8a6] text-sm font-semibold uppercase tracking-widest mb-3 block">Why Choose Us</span>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-white mb-6">
              Travel Smarter, Not Harder
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              We combine cutting-edge AI technology with human expertise to deliver unparalleled travel experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-[#14b8a6]/30 hover:bg-white/[0.08] transition-all duration-500"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#14b8a6]/20 to-[#0ea5e9]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-[#14b8a6]" />
                  </div>
                  <h3 className="text-white font-semibold text-xl mb-3">{feature.title}</h3>
                  <p className="text-white/50 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI CTA Section */}
      <section className="py-20 px-6" data-testid="ai-cta-section">
        <div className="max-w-[1400px] mx-auto">
          <div className="relative rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1614484564972-e37b65b5a573?w=1600&auto=format&fit=crop"
              alt="Desert arch"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/95 via-[#0a1628]/80 to-transparent" />
            
            <div className="relative z-10 p-12 md:p-20 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#14b8a6]/20 border border-[#14b8a6]/30 mb-6">
                <Compass className="w-4 h-4 text-[#14b8a6]" />
                <span className="text-[#14b8a6] text-sm font-medium">AI Travel Assistant</span>
              </div>
              
              <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-white mb-6">
                Let AI Plan Your Perfect Journey
              </h2>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                Tell us your dreams, preferences, and budget. Our AI will craft a personalized itinerary that matches your travel style perfectly.
              </p>
              
              <Link
                to="/chat"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#14b8a6] to-[#0ea5e9] text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-teal-500/30 transition-all duration-500 transform hover:-translate-y-1"
                data-testid="ai-planner-cta"
              >
                <Sparkles className="w-5 h-5" />
                Start AI Planning
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6" data-testid="testimonials-section">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#d4a574] text-sm font-semibold uppercase tracking-widest mb-3 block">Testimonials</span>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-white">
              Loved by Travelers Worldwide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 hover:border-[#d4a574]/30 transition-all duration-500"
              >
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-white/80 text-lg leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    <p className="text-white/50 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6" data-testid="final-cta-section">
        <div className="max-w-[1400px] mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8">
            <Award className="w-4 h-4 text-[#d4a574]" />
            <span className="text-white/90 text-sm font-medium">Join 50,000+ Happy Travelers</span>
          </div>
          
          <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl font-semibold text-white mb-6">
            Ready for Your Next<br />
            <span className="bg-gradient-to-r from-[#d4a574] via-[#f59e0b] to-[#14b8a6] bg-clip-text text-transparent">Adventure?</span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto mb-10">
            Create your free account and start planning your dream trip today.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/signup"
              className="group px-8 py-4 bg-gradient-to-r from-[#d4a574] to-[#f59e0b] text-[#0a1628] font-semibold rounded-full hover:shadow-2xl hover:shadow-amber-500/30 transition-all duration-500 transform hover:-translate-y-1 flex items-center gap-2"
              data-testid="final-cta-signup"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/explore"
              className="px-8 py-4 border-2 border-white/30 text-white rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              Explore Destinations
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
