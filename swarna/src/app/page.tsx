"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FaXTwitter, FaYoutube, FaInstagram, FaTiktok } from "react-icons/fa6";

import "swiper/css";
import "swiper/css/navigation";

export default function Home() {
  const events = [
    { img: "/rektor.png", title: "Rektor UNY Cup 2025" },
    { img: "/kai.png", title: "KAI Glow Night Run 2025" },
    { img: "/funrun.png", title: "UNY FUN RUN 2025" },
    { img: "/grad.jpg", title: "Graduation UNY" },
    { img: "/grad2.jpg", title: "Graduation UNY" },
  ];

  const [activeNav, setActiveNav] = useState("home");

  return (
    <div className="overflow-hidden min-h-screen">
      {/* Navigation Bar */}
      <div className="flex justify-between mt-5">
        <div className="flex justify-center items-center font-Montserrat font-bold mr-40 fixed top-0 left-0 w-full z-50">
          <ul className="flex justify-center items-center my-10 max-w-2xl rounded-[15] shadow-xl">
            <a href="#home" className="mx-3 my-1 py-1 px-4 hover:scale-110 transition-transform duration-100 ease-in-out cursor-pointer">
              Home
            </a>
            <a href="#about" className="mx-3 my-1 py-1 px-2 hover:scale-110 transition-transform duration-100 ease-in-out cursor-pointer">
              About Us
            </a>
            <a href="#services" className="mx-3 my-1 py-1 px-2 hover:scale-110 transition-transform duration-100 ease-in-out cursor-pointer">
              Services
            </a>
            <a href="#gallery" className="mx-3 my-1 py-1 px-2 hover:scale-110 transition-transform duration-100 ease-in-out cursor-pointer">
              Gallery
            </a>
          </ul>
        </div>
      </div>

      {/* Hero */}
      <div id="home" className="pt-20 flex justify-center items-center">
        <div className="relative">
          <img src="/Logo.png" alt="" className="absolute left-[-14cm] top-[-2cm] w-[90px]" />
          <img src="/vscode.png" alt="" className="absolute left-[-5cm] w-[142px] rotate-[6rad] pointer-events-none select-none" />
          <img src="/Photoshop.png" alt="" className="absolute left-[18cm] w-[310px] pointer-events-none select-none z-30" />
          <img src="/Kamera.png" alt="" className="absolute top-[-6cm] right-[-17cm] w-[15cm] rotate-[10px] pointer-events-none select-none z-30" />
          <img src="/Keyboard.png" alt="" className="absolute top-[3cm] left-[-17cm] w-[15cm] rotate-[10px] pointer-events-none select-none z-30" />
          <img src="/Figma.png" alt="" className="absolute top-[16cm] left-[-10cm] w-[6cm] rotate-[10px] pointer-events-none select-none z-30" />
          <img src="/Instagram.png" alt="" className="absolute top-[8cm] w-[5cm] rotate-[10px] pointer-events-none select-none z-30" />
          <img src="/Ai.png" alt="" className="absolute top-[13cm] right-[1cm] w-[5cm] rotate-[10px] pointer-events-none select-none z-30" />
          <img src="/Kacamata.png" alt="" className="absolute top-[13cm] right-[-15.4cm] w-[8cm] rotate-[10px] pointer-events-none select-none z-30" />
          <img src="/blurry.png" alt="" className="absolute top-[0.5cm] left-[-17cm] w-[15cm] rotate-[10px] pointer-events-none select-none z-30" />
          <img src="/blurry.png" alt="" className="absolute top-[10cm] left-[20.5cm] w-[15cm] rotate-[3.14rad] pointer-events-none select-none z-30" />
          <div className="flex flex-col justify-center items-center">
            <h1 className="text-6xl w-190 mt-15">we are,</h1>
            <h1 className="flex justify-center items-center text-8xl font-bold text-[#FEC11C] text-shadow-lg/20 tracking-[-11px] z-40">SWARNA WORKS</h1>
            <h1 className="flex justify-end text-right w-190 text-6xl">One Agency, <br />Thousand Solution</h1>
            <div className="flex justify-end w-190">
              <a href="#services" className="mt-4 p-2 px-9 bg-[#FED64B] font-Montserrat font-bold text-xl rounded-full shadow-md hover:shadow-lg cursor-pointer">Get Started</a>
            </div>
          </div>
        </div>
      </div>

      {/* About Us */}
      <div id="about" className="bg-[#F8A108] w-full mt-115 pt-30 overflow-hidden">
        <div className="flex flex-row justify-center mt-10">
          <div className="relative inline-block">
            <img src="/circleSubtract2.png" alt="" className="absolute -top-[300px] left-[-600px] w-[15cm] pointer-events-none select-none" />
            <img src="/circleSubtract2.png" alt="" className="absolute -top-[40px] left-[800px] rotate-[14rad] w-[500px] pointer-events-none select-none z-[1]" />
            <img src="/circleSubtract2.png" alt="" className="absolute top-[500px] left-[1200px] rotate-[14rad] w-[500px] pointer-events-none select-none z-[1]" />
            <img src="/circleSubtract2.png" alt="" className="absolute top-[600px] left-[-300px] rotate-[14rad] w-[500px] pointer-events-none select-none z-[1]" />
            <h1 className="text-5xl w-110 font-bold text-white text-shadow-lg/40">
              We turn ideas into reality.
            </h1>
          </div>

          <div className="flex flex-col text-right">
            <h1 className="text-5xl w-140 font-bold text-white text-shadow-lg/40 z-10">Photography</h1>
            <h1 className="text-5xl w-140 font-bold text-white text-shadow-lg/40 z-10">Videography</h1>
            <h1 className="text-5xl w-140 font-bold text-white text-shadow-lg/40 z-10">Web Development</h1>
          </div>
        </div>
        <div className="flex justify-center pt-10 z-10">
          <div className="bg-[#FED64B] rounded-tl-2xl rounded-tr-2xl w-[1100px] h-[620px] shadow-xl border border-yellow-400 overflow-hidden z-10">
            <div className="flex flex-row m-3">
              <div className="w-[20px] h-[20px] rounded-full bg-[#F8A108] mx-1"></div>
              <div className="w-[20px] h-[20px] rounded-full bg-[#F8A108]"></div>
              <div className="w-[20px] h-[20px] rounded-full bg-[#F8A108] mx-1"></div>
              <div className="w-[940px] h-[20px] rounded-full bg-[#F8A108] mx-2"></div>
              <div className="w-[20px] h-[20px] rounded-full bg-[#F8A108] mx-2"></div>
            </div>
            <div className="flex justify-center">
              <div className="bg-[#F8A108] rounded-2xl w-[1065px] h-[540px] shadow-xl overflow-hidden">
                <div className="flex items-center bg-[#FFF4C6] w-[1200px] h-[70px] overflow-hidden">
                  <img src="/logoMonokrom.png" alt="" className="items-center h-[50px] w-[50px] object-contain rounded-full mx-5" />
                  <h1 className="font-bold text-xl">Swarna</h1>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8 ml-175">
                    <path d="M4.5 4.5a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h8.25a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3H4.5ZM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06Z" />
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-7 ml-12">
                    <path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clipRule="evenodd" />
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-10 ml-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                  </svg>
                </div>

                {/* Text Chat 1 */}
                <div className="relative bg-[#FFF4C6] text-black text-lg p-6 rounded-tr-2xl rounded-br-2xl rounded-bl-2xl shadow-md w-[550px] m-10">
                  <div className="absolute -left-5 top-[0.1px] w-0 h-0 
                  border-t-[px] border-t-transparent 
                  border-b-[25px] border-b-transparent 
                  border-r-[25px] border-r-[#FFF4C6]">
                  </div>
                  <p>
                    We specialize in designing powerful brand narratives through three main pillars:
                    videography, memorable photography, and functional web development.
                  </p>
                  <div className="absolute -bottom-5 left-8 bg-[#FED64B] w-10 h-10 rounded-full shadow-md flex justify-center items-center">
                    <span className="text-2xl">🤩</span>
                  </div>
                </div>

                {/* Text Chat 2 */}
                <div className="relative bg-[#FFF4C6] text-black text-lg p-6 rounded-tl-2xl rounded-br-2xl rounded-bl-2xl shadow-md w-[550px] m-10 left-100">
                  <div className="absolute left-137 top-[0.1px] w-0 h-0
                  border-t-[px] border-t-transparent 
                  border-b-[25px] border-b-transparent 
                  border-l-[25px] border-l-[#FFF4C6]">
                  </div>
                  <p className="text-right">
                    Honestly, I think this is one of the most impressive ideas I’ve seen today, can’t wait to try it out 😍✨
                  </p>
                  <div className="absolute -bottom-5 left-120 bg-[#FED64B] w-10 h-10 rounded-full shadow-md flex justify-center items-center">
                    <span className="text-2xl">💛</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div id="services" className="flex justify-center items-center">
        <div className="absolute top-[1920px]">
          <h1 className="left-[12%] top-[4%] text-[230px] font-bold text-[#F8A108] z-20">
            Get an Offer
          </h1>
          <img src="ellipse1.png" alt="" className="absolute left-[-300px] top-[30px] z-10" />
          <img src="ellipse2.png" alt="" className="absolute right-[-212px] top-[0px] z-10" />
          <img src="ellipse3.png" alt="" className="absolute right-[-212px] top-[500px] z-10" />
          <img src="ellipse4.png" alt="" className="absolute left-[500px] top-[500px] z-10" />
          <img src="ellipse5.png" alt="" className="absolute left-[-100px] top-[700px] z-10" />
        </div>
        {/* Card */}
        <div className="flex justify-center gap-8 mt-45 z-30 h-[780px]">

          {/* Card 1 */}
          <div className="bg-[#FFF4C6]/50 backdrop-blur-sm border border-white/30 rounded-2xl shadow-lg p-8 w-[500px] h-[700px] flex flex-col">
            <div className="flex flex-row">
              <div className="w-[4px] h-[50px] bg-gradient-to-b from-[#F8A108] to-[#000000] rounded-full mr-2"></div>
              <h2 className="text-5xl font-bold bg-gradient-to-r from-[#F8A108] to-[#000000] bg-clip-text text-transparent">
                Photography
              </h2>
            </div>
            <p className="font-semibold text-lg mt-2" >
              From social content to brand storytelling.
            </p>
            <p className="font-semibold text-2xl mt-2 text-[#F8A108]">
              Starts From
            </p>
            <p className="text-5xl font-extrabold bg-gradient-to-r from-[#F8A108] to-[#000000] bg-clip-text text-transparent">
              Rp79.000
            </p>
            <div className="w-full h-[2px] mt-4 bg-gradient-to-r from-[#F8A108] to-[#000000]"></div>
            <div>
              <div className="flex flex-row items-center mt-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#E6960A" className="size-10 mr-4">
                  <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
                <p>Photographer and Editors.</p>
              </div>
              <div className="flex flex-row items-center mt-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#E6960A" className="size-10 mr-4">
                  <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
                <p>High-Quality Photos.</p>
              </div>
              <div className="flex flex-row items-center mt-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#E6960A" className="size-10 mr-4">
                  <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
                <p>Basic Retouch & Color Grading.</p>
              </div>
              <div className="flex flex-row items-center mt-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#E6960A" className="size-10 mr-4">
                  <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
                <p>Fast Delivery (1–2 Days).</p>
              </div>
            </div>
            <button className="absolute top-[96%] left-[32%] bg-[#F8A108] hover:bg-[#EA9D15] text-white font-bold py-3 px-6 rounded-xl shadow-md cursor-pointer">
              Contact Us →
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-[#FFF4C6]/50 backdrop-blur-sm border border-white/30 rounded-2xl shadow-lg p-8 w-[500px] h-[700px] flex flex-col">
            <div className="flex flex-row">
              <div className="w-[4px] h-[50px] bg-gradient-to-b from-[#F8A108] to-[#000000] rounded-full mr-2"></div>
              <h2 className="text-5xl font-bold bg-gradient-to-r from-[#F8A108] to-[#000000] bg-clip-text text-transparent">
                Videography
              </h2>
            </div>
            <p className="font-semibold text-md mt-2" >
              From Social ads to corporate-scale video projects.
            </p>
            <p className="font-semibold text-2xl mt-2 text-[#F8A108]">
              Starts From
            </p>
            <p className="text-5xl font-extrabold bg-gradient-to-r from-[#F8A108] to-[#000000] bg-clip-text text-transparent">
              Rp299.000
            </p>
            <div className="w-full h-[2px] mt-4 bg-gradient-to-r from-[#F8A108] to-[#000000]"></div>
            <div>
              <div className="flex flex-row items-center mt-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#E6960A" className="size-10 mr-4">
                  <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
                <p>Videographers, editors, and scriptwriters.</p>
              </div>
              <div className="flex flex-row items-center mt-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#E6960A" className="size-10 mr-4">
                  <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
                <p>Providing our Best Equipment.</p>
              </div>
              <div className="flex flex-row items-center mt-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#E6960A" className="size-10 mr-4">
                  <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
                <p>Experienced production team.</p>
              </div>
              <div className="flex flex-row items-center mt-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#E6960A" className="size-10 mr-4">
                  <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
                <p>Creative Brief.</p>
              </div>
            </div>
            <button className="absolute top-[96%] left-[32%] bg-[#F8A108] hover:bg-[#EA9D15] text-white font-bold py-3 px-6 rounded-xl shadow-md cursor-pointer mb-10">
              Contact Us →
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-[#FFF4C6]/50 backdrop-blur-sm border border-white/30 rounded-2xl shadow-lg p-8 w-[500px] h-[700px] flex flex-col">
            <div className="flex flex-row">
              <div className="w-[4px] h-[50px] bg-gradient-to-b from-[#F8A108] to-[#000000] rounded-full mr-2"></div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-[#F8A108] to-[#000000] bg-clip-text text-transparent pt-1.5">
                Web Development
              </h2>
            </div>
            <p className="font-semibold text-lg mt-2" >
              Fast and responsive landing page.
            </p>
            <p className="font-semibold text-2xl mt-2 text-[#F8A108]">
              Starts From
            </p>
            <p className="text-5xl font-extrabold bg-gradient-to-r from-[#F8A108] to-[#000000] bg-clip-text text-transparent">
              Rp799.000
            </p>
            <div className="w-full h-[2px] mt-4 bg-gradient-to-r from-[#F8A108] to-[#000000]"></div>
            <div>
              <div className="flex flex-row items-center mt-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#E6960A" className="size-10 mr-4">
                  <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
                <p>Responsive design & brand compliance.</p>
              </div>
              <div className="flex flex-row items-center mt-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#E6960A" className="size-10 mr-4">
                  <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
                <p>Fast delivery: 3 to 7 working days.</p>
              </div>
              <div className="flex flex-row items-center mt-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#E6960A" className="size-10 mr-4">
                  <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
                <p>Hosting and Domain.</p>
              </div>
              <div className="flex flex-row items-center mt-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#E6960A" className="size-10 mr-4">
                  <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
                <p>Free SSL.</p>
              </div>
            </div>
            <button className="absolute top-[96%] left-[32%] bg-[#F8A108] hover:bg-[#EA9D15] text-white font-bold py-3 px-6 rounded-xl shadow-md cursor-pointer">
              Contact Us →
            </button>
          </div>
        </div>
      </div>

      {/* Recent Project */}
      <div id="gallery" className="bg-[#F8A108] w-full min-h-screen">
        <div className="flex justify-center">
          <p className="mt-20 text-7xl font-bold text-white">Our Recent Project</p>
        </div>
        <div className="relative mt-18 w-full max-w-7xl mx-auto">
          <button className="custom-prev pointer-events-auto absolute left-[-45] top-1/2 -translate-y-1/2 
      bg-white/30 backdrop-blur-md text-black p-3 rounded-full shadow-lg 
      hover:scale-110 transition-transform duration-300 ease-in-out cursor-pointer">
            <FaChevronLeft size={24} />
          </button>
          <button className="custom-next absolute right-[-25] top-1/2 -translate-y-1/2 
      bg-white/30 backdrop-blur-md text-black p-3 rounded-full shadow-lg 
      hover:scale-110 transition-transform duration-300 ease-in-out cursor-pointer">
            <FaChevronRight size={24} />
          </button>
          <Swiper
            modules={[Navigation]}
            navigation={{
              nextEl: ".custom-next",
              prevEl: ".custom-prev",
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 1000, disableOnInteraction: false }}
            loop={true}
            slidesPerView={3}
            spaceBetween={40}
            centeredSlides={true}
            className="w-full max-w-7xl"
          >
            {events.map((events, i) => (
              <SwiperSlide key={i}>
                {({ isActive }) => (
                  <div
                    className={`flex flex-col w-[380px] h-[600px] flex items-center justify-center transition-all duration-500 
            ${isActive ? "scale-100 opacity-100" : "scale-85 opacity-50"} rounded-xl overflow-hidden`}
                  >
                    <img
                      src={events.img}
                      className="w-full h-full object-cover shadow-lg"
                    />
                    <h2 className="text-center text-white font-bold text-xl py-3 mt-2">
                      {events.title}
                    </h2>
                  </div>
                )}
              </SwiperSlide>
            ))
            }
          </Swiper>
          <img src="/blurryWhite.png" alt="" className="absolute top-[-250px] left-[-750px] w-[25cm] rotate-[3.14rad] pointer-events-none select-none z-30" />
          <img src="/blurryWhite.png" alt="" className="absolute top-[50px] right-[-750px] w-[25cm] rotate-[3.14rad] pointer-events-none select-none z-30" />
          <img src="/blurryWhite.png" alt="" className="absolute top-[-450px] right-[-750px] w-[25cm] rotate-[3.14rad] pointer-events-none select-none z-30" />
          <img src="/blurryWhite.png" alt="" className="absolute top-[350px] left-[-750px] w-[25cm] rotate-[3.14rad] pointer-events-none select-none z-30" />
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#F8A108] text-white py-8">
        <div className="container mx-auto flex flex-col items-center">
          {/* Logo + Nama */}
          <div className="flex items-center space-x-3 mb-4">
            <img src="/logo2.png" alt="Logo" className="" />
          </div>

          {/* Social Media Icons */}
          <div className="flex space-x-6 mb-4 text-transparent">
            <a href="#" className="bg-white text-black p-3 rounded-full hover:scale-110 transition">
              <FaYoutube size={20} />
            </a>
            <a href="#" className="bg-white text-black p-3 rounded-full hover:scale-110 transition">
              <FaInstagram size={20} />
            </a>
            <a href="#" className="bg-white text-black p-3 rounded-full hover:scale-110 transition">
              <FaTiktok size={20} className="text-current" />
            </a>
          </div>

          {/* Garis */}
          <div className="w-full border-t border-black my-2"></div>

          {/* Copyright */}
          <p className="text-black text-sm mt-2">
            © 2025 Swarna Works. All rights reserved.
          </p>
        </div>
      </footer>

    </div >
  );
}
