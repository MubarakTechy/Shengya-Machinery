"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../../Componet/Navbar";
import Footer from "../../Componet/Footer";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ContactPage = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const formRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: headingRef.current, start: "top 80%" } }
      );
      gsap.fromTo(
        formRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.3, ease: "power3.out", scrollTrigger: { trigger: formRef.current, start: "top 80%" } }
      );
      gsap.fromTo(
        mapRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: "power3.out", scrollTrigger: { trigger: mapRef.current, start: "top 80%" } }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
    <Navbar />
    <section
      ref={sectionRef}
      className="bg-[#FFF5EF] min-h-screen flex flex-col items-center justify-center py-16 px-4 sm:px-6 md:px-12 lg:px-16"
    >
      {/* Heading */}
      <div className="text-center mb-12 max-w-3xl">
        <h1 ref={headingRef} className="text-4xl md:text-5xl font-bold text-[#00563D]">
          Contact Shengya Machinery
        </h1>
        <p className="text-gray-700 mt-4 text-lg">
          Have questions or need support? Reach out to us and our team will assist you promptly.
        </p>
      </div>

      {/* Flex Container: Form + Map */}
      <div className="flex flex-col lg:flex-row gap-12 w-full max-w-7xl"> 
        {/* Contact Form */}
        <form ref={formRef} className="bg-white rounded-xl shadow-lg p-8 space-y-6 border border-[#00563D]/20 flex-1">
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Full Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00563D]"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Email</label>
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00563D]"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Message</label>
            <textarea
              placeholder="Your Message"
              className="w-full px-4 py-3 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00563D]"
              rows={5}
            />
          </div>
          <button
            type="submit"
            className="bg-[#00563D] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#004830] transition duration-300 w-full"
          >
            Send Message
          </button>
        </form>

      {/* Google Map */}
        <div
          ref={mapRef}
          className="flex-1 h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-lg border border-[#00563D]/20"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d7926.049375987376!2d3.3772257407443957!3d6.643855970554818!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sWihu%20Industrial%20Avenue%20Beside%20Enyo%20filling%20Station%20Ojodu%20Berger-Lagos%20code%20map!5e0!3m2!1sen!2sng!4v1759136079263!5m2!1sen!2sng"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>


      </div>
    </section>
    <Footer />
    </>
  );
};

export default ContactPage;
