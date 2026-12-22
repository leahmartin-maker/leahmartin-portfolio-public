"use client";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";
import SwimmingTurtles from "./components/SwimmingTurtles";

export default function Home() {
  return (
    <>
      {/* Navigation Header */}
      <Navbar />
      
      {/* Hero Section */}
      <SwimmingTurtles />
      <main className="min-h-screen bg-gradient-to-b from-stucco to-white">
        <div className="max-w-6xl mx-auto px-8 py-20">
          
          {/* Hero Content */}
          <div className="flex flex-col lg:flex-row items-center gap-[-4] lg:gap-12 mb-20">
            
            {/* Left: Profile Image */}
            <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-sea-life shadow-2xl flex-shrink-0">
              <Image
                src="/images/profile.jpg" 
                alt="Leah Grundhauser"
                fill
                className="object-cover"
                priority
              />
            </div>
            
            {/* Right: Text Content */}
            <div className="flex-1 text-center lg:text-left">
              {/* Signature */}
              <div className="relative w-full max-w-[500px] h-60 mb-[-2.75rem] mx-auto lg:mx-0">
                <Image
                  src="/images/grundhausersignature.png"
                  alt="Leah Grundhauser"
                  fill
                  className="object-contain object-center lg:object-left"
                  priority
                />
              </div>
              <p className="text-2xl text-gray-600 mb-2 font-semibold">
                Fine Artist • Muralist • Creator
              </p>
              <p className="text-lg text-[#d89b85] italic mb-6">
                Cinematic Realism and AR projects
              </p>
              <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mb-8">
                I'm a self taught painter and creator working across massive public murals, narrative fine art collections, and custom digital builds. 
                It's all about turning <span className="text-sea-life font-semibold">big ideas</span> into physical spaces and visual stories worth experiencing.
              </p>
              
              {/* Social & Contact Links */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-4">
                <a href="https://www.tiktok.com/@leahgrundhauser?_r=1&_t=ZP-9CRsDfoo0h4"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok Profile"
                  className="bg-coral text-white px-6 py-2 rounded-lg font-semibold border-2 border-coral hover:bg-coral/90 transition-colors shadow-lg inline-flex items-center gap-2 text-lg"
                >
                  <span className="inline-flex items-center gap-2">
                    <FaGithub size={22} aria-hidden="true" />
                    Tiktok
                  </span>
                </a>
                <a
                  href="https://www.instagram.com/leahmuralartist?lqvp=cmRmMmlqM3FraWlwr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="bg-sea-life text-white px-6 py-2 rounded-lg font-semibold hover:bg-sea-life/90 transition-colors shadow-lg inline-flex items-center gap-2 text-lg"
                >
                  <span className="inline-flex items-center gap-2">
                    <FaLinkedin size={22} aria-hidden="true" />
                    Instagram
                  </span>
                </a>
                <a
                  href="https://www.facebook.com/share/1EXfXWkasK/"
                  aria-label="Contact Form"
                  className="bg-coral text-white px-6 py-2 rounded-lg font-semibold border-2 border-coral hover:bg-coral/90 transition-colors shadow-lg inline-flex items-center gap-2 text-lg"
                >
                  <span className="inline-flex items-center gap-2">
                    <MdEmail size={22} aria-hidden="true" />
                    Facebook
                  </span>
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* Quick Preview Section */}
        <div className="border-t-2 border-gray-200 pt-16">
            <h3 className="text-3xl font-bold text-center text-gray-600 mb-8">
              What Im Doing
            </h3>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-sea-life flex flex-col h-full text-center">
                <h4 className="text-xl font-bold text-sea-life mb-3">Interactive Mural Maps</h4>
                <p className="text-gray-600 mb-4">
                  Location-based experiences showcasing public art with custom markers and detailed galleries.
                </p>
       cc         <div className="flex justify-center mt-2">
                  <Link 
                    href="/murals"
                    className="bg-sea-life text-white px-6 py-2 rounded-lg font-semibold hover:bg-sea-life/90 transition-colors shadow-lg"
                    aria-label="Explore My Murals"
                  >
                    Explore My Murals
                  </Link>
                </div>
              </div>
              
              {/* Card 2 */}
              <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-coral flex flex-col h-full text-center">
                <h4 className="text-xl font-bold text-coral mb-3">Fine Art Collections</h4>
                <p className="text-gray-600 mb-4">
                  Currated fine art collections capturing unscripted moments, cinematic lighting, and the quiet beauty of everyday life on canvas. 
                </p>
                <div className="flex justify-center mt-2">
                  <button
                    className="bg-coral text-white px-6 py-2 rounded-lg font-semibold border-2 border-coral hover:bg-coral/90 transition-colors shadow-lg cursor-not-allowed"
                    aria-label="fine art"
                    disabled
                  >
                    Explore Collections
                  </button>
                </div>
              </div>
              
              {/* Card 3 */}
              <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-sea-life flex flex-col h-full text-center">
                <h4 className="text-xl font-bold text-sea-life mb-3"> Digital Art Experiences</h4>
                <p className="text-gray-600 mb-4">
                  Immersive virtual environments where art and technology merge for unique storytelling.
                </p>
                <div className="flex justify-center mt-2">
                  <button
                    className="bg-sea-life text-white px-6 py-2 rounded-lg font-semibold hover:bg-sea-life/90 transition-colors shadow-lg cursor-not-allowed"
                    aria-label="3D Galleries Coming Soon"
                    disabled
                  >
                    Coming Soon
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div id="contact" className="mt-20 text-center bg-gradient-to-r from-sea-life/30 via-sunset-yellow/30 to-coral/50 rounded-lg p-12">
            <h3 className="text-3xl font-bold text-sea-life/80 mb-4">
              Let's Create Something Together
            </h3>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              Whether you're looking for Fine art, a large scale mural, or digital experience — 
              I'd love to hear about your project.
            </p>
            <Link 
              href="/contact"
              className="inline-block bg-coral text-white px-10 py-4 rounded-lg font-semibold hover:bg-coral/90 transition-colors shadow-lg text-lg"
            >
              Get in Touch
            </Link>
          </div>
      </main>
    </>
  );
}
