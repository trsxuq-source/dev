"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  CreditCard,
  Package,
  BarChart3,
  Smartphone,
  Globe,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const slides = [
  {
    id: 1,
    title: "Build Your Dream Online Store",
    subtitle: "Complete E-commerce Solutions",
    description:
      "From product catalogs to secure checkout, we create online stores that convert visitors into customers.",
    image:
      "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    icon: ShoppingCart,
    features: [
      "Product Management",
      "Shopping Cart",
      "Payment Processing",
      "Order Tracking",
    ],
    cta: "Start Your Store",
    href: "/contact",
  },
  {
    id: 2,
    title: "Secure Payment Integration",
    subtitle: "Trusted Payment Solutions",
    description:
      "Integrate with major payment gateways to accept payments securely and increase your conversion rates.",
    image:
      "https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    icon: CreditCard,
    features: [
      "Stripe Integration",
      "PayPal Support",
      "Apple Pay",
      "Google Pay",
    ],
    cta: "Get Payment Setup",
    href: "/services",
  },
  {
    id: 3,
    title: "Inventory Management System",
    subtitle: "Smart Stock Control",
    description:
      "Keep track of your products with our advanced inventory management system that syncs across all channels.",
    image:
      "https://images.pexels.com/photos/4386436/pexels-photo-4386436.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    icon: Package,
    features: [
      "Real-time Stock",
      "Low Stock Alerts",
      "Multi-channel Sync",
      "Analytics Dashboard",
    ],
    cta: "Manage Inventory",
    href: "/services",
  },
  {
    id: 4,
    title: "Mobile-First Shopping Experience",
    subtitle: "Responsive Design",
    description:
      "Optimized for mobile devices to ensure your customers can shop seamlessly on any device.",
    image:
      "https://images.pexels.com/photos/4048182/pexels-photo-4048182.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    icon: Smartphone,
    features: [
      "Mobile Optimization",
      "Touch-Friendly UI",
      "Fast Loading",
      "App-like Experience",
    ],
    cta: "Optimize Mobile",
    href: "/services",
  },
  {
    id: 5,
    title: "Analytics & Insights",
    subtitle: "Data-Driven Growth",
    description:
      "Track your store performance with detailed analytics and insights to make informed business decisions.",
    image:
      "https://images.pexels.com/photos/186461/pexels-photo-186461.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    icon: BarChart3,
    features: [
      "Sales Analytics",
      "Customer Insights",
      "Conversion Tracking",
      "Performance Reports",
    ],
    cta: "View Analytics",
    href: "/services",
  },
  {
    id: 6,
    title: "Global Reach & SEO",
    subtitle: "Worldwide Visibility",
    description:
      "Expand your market reach with SEO optimization and multi-language support for global customers.",
    image:
      "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    icon: Globe,
    features: [
      "SEO Optimization",
      "Multi-language",
      "Global Shipping",
      "Currency Support",
    ],
    cta: "Go Global",
    href: "/services",
  },
];

const IconRenderer = ({
  icon: IconComponent,
  className,
}: {
  icon: any;
  className: string;
}) => {
  return <IconComponent className={className} />;
};

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [startX, setStartX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);


  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Mouse and touch event handlers
  const handleStart = (clientX: number) => {
    setStartX(clientX);
    setIsDragging(true);
  };

  const handleEnd = (clientX: number) => {
    if (!isDragging) return;

    const diff = startX - clientX;
    const threshold = 50; 

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        goToNext(); 
      } else {
        goToPrevious(); 
      }
    }

    setIsDragging(false);
  };


  const handleMouseDown = (e: React.MouseEvent) => {
    handleStart(e.clientX);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    handleEnd(e.clientX);
  };


  const handleTouchStart = (e: React.TouchEvent) => {
    handleStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    handleEnd(e.changedTouches[0].clientX);
  };

  return (
    <div className="relative isolate overflow-hidden h-[60vh] md:h-[80vh]">

      <div
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>


      <div
        className={`relative h-full cursor-grab active:cursor-grabbing select-none ${
          isDragging ? "cursor-grabbing" : ""
        }`}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseLeave={() => setIsDragging(false)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0"
          >
         
            <motion.div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 flex items-center h-full">
              <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:px-8">
                <div className="mx-auto max-w-2xl lg:max-w-4xl">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-center lg:text-left"
                  >
                    {/* Icon */}
                    <div className="flex justify-center lg:justify-start mb-6">
                      <div className="p-3 bg-primary/20 rounded-full backdrop-blur-sm">
                        <IconRenderer
                          icon={slides[currentSlide].icon}
                          className="h-8 w-8 text-white"
                        />
                      </div>
                    </div>

                    {/* Subtitle */}
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                      className="text-lg font-medium text-white mb-2"
                    >
                      {slides[currentSlide].subtitle}
                    </motion.p>

                    {/* Title */}
                    <motion.h1
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 }}
                      className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
                    >
                      {slides[currentSlide].title}
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.5 }}
                      className="mt-6 text-lg leading-8 text-gray-200 max-w-2xl mx-auto lg:mx-0"
                    >
                      {slides[currentSlide].description}
                    </motion.p>

                    {/* Features */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 }}
                      className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3"
                    >
                      {slides[currentSlide].features.map((feature, index) => (
                        <motion.span
                          key={feature}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.3,
                            delay: 0.7 + index * 0.05,
                          }}
                          className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white border border-white/20"
                        >
                          {feature}
                        </motion.span>
                      ))}
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

    
        <div className="hidden md:flex absolute bottom-6 right-6 z-20 flex gap-2">
          <button
            onClick={goToPrevious}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={goToNext}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Slide Counter */}
        <div className="absolute top-6 right-6 z-20">
          <div className="bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
            <span className="text-white text-sm font-medium">
              {currentSlide + 1}{" "}
              <span className="text-white/60">/ {slides.length}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div
        className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
    </div>
  );
}
