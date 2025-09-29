
"use client"
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Build = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const featuresRef = useRef([]);
  const ctaRef = useRef(null);

  // Add to ref array
  const addToRefs = (el) => {
    if (el && !featuresRef.current.includes(el)) {
      featuresRef.current.push(el);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(headerRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Features grid animation
      featuresRef.current.forEach((feature, index) => {
        gsap.from(feature, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: feature,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        });
      });

      // CTA section animation
      gsap.from(ctaRef.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Optional: Add hover animation enhancement
      featuresRef.current.forEach((feature) => {
        feature.addEventListener('mouseenter', () => {
          gsap.to(feature, {
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        feature.addEventListener('mouseleave', () => {
          gsap.to(feature, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert(); // Cleanup
  }, []);

  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Advanced Technology",
      description: "State-of-the-art equipment and innovative engineering solutions that ensure superior performance and reliability in every machine we manufacture."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "30 Years Experience",
      description: "Three decades of practical experience in block moulding machine market development, understanding every aspect of the industry's needs."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Nigeria Focused",
      description: "Specialized solutions designed specifically for Nigerian block molding businesses, understanding local market requirements and conditions."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Quality Manufacturing",
      description: "Precision engineering and quality control processes ensure every machine meets the highest standards for durability and performance."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      ),
      title: "Investment Flexibility",
      description: "Diverse product range suitable for different investment needs, from startup businesses to large-scale industrial operations."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Comprehensive Support",
      description: "Complete after-sales support including installation, training, maintenance, and technical assistance to ensure optimal machine performance."
    }
  ];

  return (
    <section ref={sectionRef} className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div ref={headerRef} className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-[#00563D]">Shengya Machinery</span>?
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Three decades of excellence in concrete block moulding technology, delivering innovative solutions for Nigeria's construction industry.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              ref={addToRefs}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 group hover:-translate-y-2 border border-[#00563D]/10"
            >
              {/* Icon Container */}
              <div className="flex items-center justify-center w-16 h-16 bg-[#00563D]/10 rounded-lg mb-6 group-hover:bg-[#00563D] transition-all duration-300">
                <div className="text-[#00563D] group-hover:text-white transition-colors duration-300">
                  {feature.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#00563D] transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div ref={ctaRef} className="mt-16 text-center">
          <div className="bg-gradient-to-r from-[#00563D] to-[#004830] rounded-2xl p-8 md:p-12 text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Start Your Block Molding Business?
            </h2>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Join hundreds of successful businesses across Nigeria who trust Shengya Machinery for their block production needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#00563D] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300">
                Get Free Consultation
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#00563D] transition duration-300">
                View Our Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Build;