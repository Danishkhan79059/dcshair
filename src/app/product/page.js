"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { FaStar, FaCheckCircle, FaGlobe, FaShippingFast, FaAward, FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Product() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Hair product carousel images
  const carouselImages = [
    { src: "/image/main-product.jpg", alt: "Premium Hair Products", title: "Premium Double Drawn Hair" },
    { src: "/image/straighthair.png", alt: "Straight Hair Extensions", title: "Straight Hair Extensions" },
    { src: "/image/remyhair.png", alt: "Remy Hair Products", title: "Remy Hair Collection" },
    { src: "/image/premeiumhair.png", alt: "Premium Hair Collection", title: "Premium Hair Collection" },
    { src: "/image/Non-Remy.png", alt: "Non-Remy Hair", title: "Non-Remy Hair Products" },
    { src: "/image/hairwhite.png", alt: "Hair Weaves", title: "Professional Hair Weaves" },
    // { src: "/image/carousel-2.jpg", alt: "Hair Extensions", title: "Natural Hair Extensions" },
    // { src: "/image/carousel-3.jpg", alt: "Hair Closures", title: "Premium Hair Closures" },
    // { src: "/image/carousel-4.jpg", alt: "Bulk Hair", title: "Bulk Hair Collection" },
    // { src: "/image/carousel-5.jpg", alt: "Hair Processing", title: "Hair Processing Solutions" },
    // { src: "/image/service-1.jpg", alt: "Hair Services", title: "Professional Hair Services" },
    // { src: "/image/service-2.jpg", alt: "Hair Treatment", title: "Hair Treatment Products" },
    // { src: "/image/service-3.jpg", alt: "Hair Care", title: "Hair Care Solutions" },
    // { src: "/image/team-1.jpg", alt: "Hair Team", title: "Expert Hair Team" },
    // { src: "/image/team-2.jpg", alt: "Hair Specialists", title: "Hair Specialists" },
    // { src: "/image/team-3.jpg", alt: "Hair Experts", title: "Hair Experts" },
    // { src: "/image/team-4.jpg", alt: "Hair Professionals", title: "Hair Professionals" },
    // { src: "/image/team-5.jpg", alt: "Hair Consultants", title: "Hair Consultants" },
    // { src: "/image/team-6.jpg", alt: "Hair Advisors", title: "Hair Advisors" },
    // { src: "/image/award.jpg", alt: "Hair Awards", title: "Award-Winning Hair Products" },
  ];

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [carouselImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const categories = [
    { id: "all", name: "All Products", icon: "🌟" },
    { id: "weaves", name: "Weaves", icon: "💇‍♀️" },
    { id: "extensions", name: "Extensions", icon: "✨" },
    { id: "closures", name: "Closures", icon: "🎯" },
    { id: "bulk", name: "Bulk Hair", icon: "📦" },
    { id: "remy", name: "Remy Hair", icon: "👑" },
  ];

  const products = [
    {
      id: 1,
      name: "Premium Double Drawn Hair",
      category: "weaves",
      description: "100% Indian Human Hair - Double Drawn for maximum thickness and natural look",
      lengths: ["12\"", "14\"", "16\"", "18\"", "20\"", "22\"", "24\""],
      styles: ["Straight", "Wavy", "Curly"],
      image: "/image/main-product.jpg",
      features: ["Double Drawn", "Natural Look", "Tangle Free", "Shedding Free"],
      rating: 5,
      reviews: 128,
      isFeatured: true,
    },
    {
      id: 2,
      name: "Single Drawn Hair Extensions",
      category: "extensions",
      description: "High-quality single drawn hair extensions for natural volume and texture",
      lengths: ["8\"", "10\"", "12\"", "14\"", "16\"", "18\""],
      styles: ["Straight", "Body Wave", "Deep Wave"],
      image: "/image/straighthair.png",
      features: ["Single Drawn", "Natural Volume", "Easy to Style", "Long Lasting"],
      rating: 4.8,
      reviews: 95,
      isFeatured: true,
    },
    {
      id: 3,
      name: "Remy Hair Closures",
      category: "closures",
      description: "Premium Remy hair closures for seamless hair integration",
      lengths: ["12\"", "14\"", "16\"", "18\"", "20\""],
      styles: ["Straight", "Wavy", "Curly"],
      image: "/image/remyhair.png",
      features: ["Remy Hair", "Seamless", "Natural Part", "Easy Installation"],
      rating: 4.9,
      reviews: 156,
      isFeatured: true,
    },
    {
      id: 4,
      name: "Bulk Hair Collection",
      category: "bulk",
      description: "Wholesale bulk hair for salons and distributors",
      lengths: ["5\"", "8\"", "10\"", "12\"", "14\"", "16\"", "18\"", "20\"", "22\"", "24\"", "26\"", "28\"", "30\"", "32\"", "34\"", "36\"", "38\""],
      styles: ["Straight", "Wavy", "Curly", "Body Wave", "Deep Wave"],
      image: "/image/premeiumhair.png",
      features: ["Bulk Quantity", "Wholesale Price", "Quality Assured", "Export Ready"],
      rating: 4.7,
      reviews: 203,
      isFeatured: false,
    },
    {
      id: 5,
      name: "Non-Remy Hair Weaves",
      category: "weaves",
      description: "Affordable non-Remy hair weaves for budget-conscious customers",
      lengths: ["10\"", "12\"", "14\"", "16\"", "18\"", "20\""],
      styles: ["Straight", "Wavy"],
      image: "/image/Non-Remy.png",
      features: ["Affordable", "Good Quality", "Easy Maintenance", "Value for Money"],
      rating: 4.5,
      reviews: 87,
      isFeatured: false,
    },
    {
      id: 6,
      name: "Premium Remy Hair Extensions",
      category: "remy",
      description: "Ultra-premium Remy hair extensions with cuticle alignment",
      lengths: ["14\"", "16\"", "18\"", "20\"", "22\"", "24\"", "26\""],
      styles: ["Straight", "Wavy", "Curly", "Body Wave"],
      image: "/image/premeiumhair.png",
      features: ["Cuticle Aligned", "Premium Quality", "Natural Movement", "Longevity"],
      rating: 5,
      reviews: 234,
      isFeatured: true,
    },
  ];

  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const featuredProducts = products.filter(product => product.isFeatured);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FaStar 
        key={i} 
        className={`${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'} text-sm`} 
      />
    ));
  };

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center bg-center bg-cover"
        style={{
          backgroundImage: "url('/image/pro.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center px-4 sm:px-6 max-w-2xl md:max-w-3xl">
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-4 drop-shadow-lg">
            Premium Hair Products
          </h1>
          <h2 className="text-white text-base sm:text-lg md:text-2xl font-semibold leading-relaxed drop-shadow-lg">
            From design to delivery, each product is built to bring you value,
            comfort, and performance that fits your lifestyle.
          </h2>
        </div>
      </section>

      {/* Product Carousel */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1a2a5a] mb-4">
            Explore Our Products
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Discover our wide range of premium hair products, from weaves to extensions, all crafted with the highest quality standards.
          </p>

        </div>
      </section>

      {/* Product Carousel */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1a2a5a] mb-4">
            Explore Our Hair Products
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Discover our wide range of premium hair products, from weaves to extensions, all crafted with the highest quality standards.
          </p>

          <div className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            {/* Navigation Buttons */}
            <button 
              onClick={prevSlide} 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 p-3 text-white bg-black/50 rounded-full hover:bg-black/70 transition-all duration-300 backdrop-blur-sm"
            >
              <FaChevronLeft className="text-2xl" />
            </button>
            <button 
              onClick={nextSlide} 
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 p-3 text-white bg-black/50 rounded-full hover:bg-black/70 transition-all duration-300 backdrop-blur-sm"
            >
              <FaChevronRight className="text-2xl" />
            </button>

            {/* Carousel Container */}
            <div className="w-full h-full overflow-hidden">
              <div
                className="w-full h-full flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {carouselImages.map((image, index) => (
                  <div key={index} className="w-full h-full flex-shrink-0 relative">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      priority={index < 3}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                      <h3 className="text-3xl md:text-4xl font-bold mb-3 drop-shadow-lg">
                        {image.title}
                      </h3>
                      <p className="text-lg md:text-xl font-medium drop-shadow-lg opacity-90">
                        {image.alt}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel Indicators */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-white scale-125' 
                      : 'bg-white/50 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>

            {/* Slide Counter */}
            <div className="absolute top-6 right-6 z-20 bg-black/50 text-white px-4 py-2 rounded-full backdrop-blur-sm">
              <span className="text-sm font-medium">
                {currentSlide + 1} / {carouselImages.length}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1a2a5a] mb-12">
            Our Product Categories
          </h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-[#1a2a5a] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <span className="text-lg">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1a2a5a] mb-4">
            Featured Products
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Discover our most popular and premium hair products, crafted with excellence and trusted by customers worldwide.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                {/* Product Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Featured Badge */}
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </div>
                  
                  {/* Rating */}
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg">
                    <div className="flex items-center gap-1">
                      {renderStars(product.rating)}
                      <span className="text-sm font-medium text-gray-700 ml-1">
                        {product.rating}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-[#1a2a5a] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.slice(0, 2).map((feature, index) => (
                      <span
                        key={index}
                        className="bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-xs font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Lengths and Styles */}
                  <div className="space-y-2 mb-4">
                    <div>
                      <span className="text-sm font-medium text-gray-700">Available Lengths: </span>
                      <span className="text-sm text-gray-600">
                        {product.lengths.slice(0, 3).join(", ")}
                        {product.lengths.length > 3 && "..."}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Styles: </span>
                      <span className="text-sm text-gray-600">
                        {product.styles.join(", ")}
                      </span>
                    </div>
                  </div>

                  {/* Reviews */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FaCheckCircle className="text-green-500 text-sm" />
                      <span className="text-sm text-gray-600">
                        {product.reviews} reviews
                      </span>
                    </div>
                    <button className="bg-[#1a2a5a] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Products Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1a2a5a] mb-4">
            All Products
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Explore our complete range of premium hair products, from weaves to extensions, all crafted with the highest quality standards.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group"
              >
                {/* Product Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.isFeatured && (
                    <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      Featured
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-[#1a2a5a] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex">
                      {renderStars(product.rating)}
                    </div>
                    <span className="text-sm text-gray-600">
                      ({product.reviews})
                    </span>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {product.features.slice(0, 3).map((feature, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <button className="w-full bg-[#1a2a5a] text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-800 transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1a2a5a] mb-12">
            Why Choose Our Products?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-[#1a2a5a] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaAward className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Premium Quality</h3>
              <p className="text-gray-600 text-sm">
                100% Indian Human Hair with 56 years of expertise in hair processing
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-[#1a2a5a] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaGlobe className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Global Export</h3>
              <p className="text-gray-600 text-sm">
                Exporting to 50+ countries with international quality standards
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-[#1a2a5a] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShippingFast className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Fast Delivery</h3>
              <p className="text-gray-600 text-sm">
                Prompt shipment by Air & Sea with effective tracking details
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-[#1a2a5a] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCheckCircle className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Quality Assured</h3>
              <p className="text-gray-600 text-sm">
                Rigorous quality control and inspection for every product
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Specifications */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1a2a5a] mb-12">
            Product Specifications
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Available Lengths</h3>
              <div className="grid grid-cols-3 gap-4">
                {["5\"", "8\"", "10\"", "12\"", "14\"", "16\"", "18\"", "20\"", "22\"", "24\"", "26\"", "28\"", "30\"", "32\"", "34\"", "36\"", "38\""].map((length) => (
                  <div key={length} className="bg-gray-50 p-3 rounded-lg text-center">
                    <span className="font-medium text-gray-800">{length}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Available Styles</h3>
              <div className="grid grid-cols-2 gap-4">
                {["Straight", "Wavy", "Curly", "Body Wave", "Deep Wave", "Loose Wave"].map((style) => (
                  <div key={style} className="bg-gray-50 p-4 rounded-lg">
                    <span className="font-medium text-gray-800">{style}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
