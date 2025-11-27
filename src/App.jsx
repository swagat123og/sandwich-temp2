import React from 'react'
import tomato from './assets/tomato.png'
import logo from './assets/logo.png'
import main1 from './assets/main.png'
import rolls from './assets/rolls.png'
import drink from './assets/drink.png'
import leaf from './assets/leaf.png'
import oni from './assets/oni.png'
import panner from './assets/panner.png'
import fries from './assets/fries.png'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import { Heart, ShoppingBag, Search,Settings,CirclePower,Instagram,Facebook,Twitter,Youtube } from 'lucide-react'

const App = () => {
  
let tl=gsap.timeline();

useGSAP(() => {

    tl.from('.left_div', {
      y: -80,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.1
    })
    
    // tl.from('.bur',{
    //   z:-80,
    //   opacity:0,
    //   duration:2,
    //   delay:1,
    //   rotate:360,
    //   ease:"power3.out",
    // })

    tl.from('.test', {
      x: -80,
      opacity: 0,
      duration: 1.3,
      ease: "power3.out",
    })

  })
  
  return (
    <div className="w-full h-screen main overflow-hidden"> 
      
      {/* NAVBAR */}
      <nav className="w-full h-20 flex items-center justify-between px-10 shadow-md main relative">

        {/* LEFT ICON */}
          <img className="h-20 w-20 object-contain absolute left-[-30px] left_div" src={rolls} alt="tomato" />
          <div className='absolute right-[-40px]'>
       <img src={oni} className='h-22 w-22 right-[-110px] left_div' alt="" />
    </div>

        {/* LEFT MENU */}
        <div className="flex items-center gap-8 text-white font-semibold text-sm uppercase tracking-wide">
          <h3 className="cursor-pointer hover:text-yellow-300">About Us</h3>
          <h3 className="cursor-pointer hover:text-yellow-300">Contact</h3>
          <h3 className="cursor-pointer hover:text-yellow-300">Franchise</h3>
          <h3 className="cursor-pointer hover:text-yellow-300">Home</h3>

          
        </div>

        {/* CENTER LOGO */}
        <div>
          <h2 className='text-white text-4xl ml-15 left_div'>Fav Odisha</h2>
        </div>

        {/* RIGHT MENU */}
        <div className="flex items-center gap-10 ml-10 text-white font-semibold text-sm uppercase tracking-wide">
          <h3 className="cursor-pointer hover:text-yellow-300">Menu</h3>
          <h3 className="cursor-pointer hover:text-yellow-300">Help</h3>
          <CirclePower className="cursor-pointer hover:text-yellow-300"/>

        </div>

        {/* ICONS */}
        <div className="flex items-center gap-6 text-white">
          <Heart className="cursor-pointer hover:text-yellow-300" />
          <Search className="cursor-pointer hover:text-yellow-300" />
          <ShoppingBag className="cursor-pointer hover:text-yellow-300" />
          <Settings className="cursor-pointer hover:text-yellow-300" />
        </div>

      </nav>

      {/* HERO SECTION */}
{/* HERO SECTION */}
<div className="w-full flex mt-4">

  {/* LEFT TEXT SECTION */}
  <div className="flex flex-col gap-6 w-[20%] pt-10 ml-12 mr-25 left_div">
    <h1 className="text-7xl font-extrabold text-white leading-[70px] ">
      COME <br /> HUNGRY
    </h1>

    <p className="text-[#f3c7c7] w-[300px] leading-6 ">
      Best fresh-based sandwiches, burgers. Made with sizzling
      veggies & pure Indian perfection. Taste that speaks!
    </p>

    {/* PRICE SECTION */}
    <div className="flex items-center gap-5 text-white mt-1">
      <span className="line-through opacity-60 ">Rs.200</span>
      <span className="text-yellow-300 font-bold text-xl ">Rs.160</span>
    </div>

    {/* ORDER BUTTON */}
    <button className="bg-yellow-400 text-black font-bold px-8 py-2 rounded-full mt-2 shadow-md hover:bg-yellow-500 transition">
      ORDER NOW
    </button>

    <div className='flex  w-full gap-5 mt-28 justify-center items-center test'>
      <button className='p-2 rounded-full border-2 border-white insta text-white opacity-60'><Instagram/></button>
      <button className='p-2 rounded-full border-2 border-white opacity-60 face'><Facebook/></button>
      <button className='p-2 rounded-full border-2 border-white opacity-60 twit'><Twitter/></button>
      <button className='p-2 rounded-full border-2 border-white opacity-60 you'><Youtube/></button>

  
    </div>
  </div>

  {/* CENTER BURGER IMAGE */}
  <div className="flex  w-[40%] h-153 items-center  mt-10">
    <img
      src={main1}
      className="h-[800px] w-auto object-contain drop-shadow-2xl"
      alt="burger"
    />
  </div>

  {/* RIGHT SIDE MENU & DISCOUNT SECTION */}
  <div className="flex flex-col items-end w-[29%] top-0 test">
    <div className='mt-2 relative flex flex-col' >
      <h3 className=' text-white text-7xl font-bold mt-6'>Sip the Freshness</h3>
      <p className=' ml-2 mt-4 text-gray-300'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate, temporibus?</p>
      <div className='absolute'>
              <img src={drink} className='h-50 w-40 ml-73 mb-10' alt="" />

      </div>
      
      <div>
        <button className="bg-yellow-400 text-black font-bold px-8 py-2 rounded-full mt-2 shadow-md hover:bg-yellow-500 transition">
      FULL MENU
    </button>
      </div>
    </div>

    <div className="w-100 h-[150px] rounded-3xl mt-10 overflow-hidden">
    
                {/* SLIDER (3 ROTATION CARDS) */}
                <Swiper
                  modules={[Autoplay]}
                  spaceBetween={20}
                  slidesPerView={1}
                  loop={true}
                  autoplay={{
                    delay: 2000,
                    disableOnInteraction: false,
                  }}
                  speed={1500}
                  className="w-[520px] "
                >
    
                  {/* Slide 1 – Paneer */}
                  <SwiperSlide>
                    <div className="w-100 h-[150px] bg-white rounded-3xl  
                        flex items-center gap-2 p-2 overflow-hidden card ">
    
                      <img src={panner} alt="Paneer" className="h-30 w-35 drop-shadow-xl" />
    
                      <div>
                        <h2 className="text-2xl font-bold text-white">FRESHLY GRILLED PANEER</h2>
                        <p className="text-lg font-medium text-gray-700 mt-2">Soft • Juicy • Smoky</p>
                        <p className="italic text-white mt-2 text-md">Perfect for Grill Lovers.</p>
                      </div>
                    </div>
                  </SwiperSlide>
    
                  {/* Slide 2 – Burger */}
                  <SwiperSlide>
                    <div className="w-100 h-[150px] bg-white rounded-3xl  
                        flex items-center gap-6 p-4 overflow-hidden card">
    
                      <img src={fries} alt="Burger" className="h-28 w-auto drop-shadow-xl" />
    
                      <div>
                        <h2 className="text-2xl font-bold text-white">CLASSIC BURGER COMBO</h2>
                        <p className="text-lg font-medium text-gray-700 mt-2">Crispy • Cheesy • Juicy</p>
                        <p className="italic text-white mt-2 text-md">Perfect for Food Lovers.</p>
                      </div>
                    </div>
                  </SwiperSlide>
    
                  {/* Slide 3 – Drink */}
                  <SwiperSlide>
                    <div className="w-100 h-[150px] bg-white rounded-3xl
                        flex items-center gap-6 p-4 overflow-hidden card">
    
                      <img src={drink} alt="Drink" className="h-28 w-auto drop-shadow-xl" />
    
                      <div>
                        <h2 className="text-2xl font-bold text-white">CHILLED COKE GLASS</h2>
                        <p className="text-lg font-medium text-gray-700 mt-2">Cold • Refreshing</p>
                        <p className="italic text-white mt-2 text-md">Perfect with Every Meal.</p>
                      </div>
                    </div>
                  </SwiperSlide>
    
                </Swiper>
    
              </div>
    

    

    <div className='relative w-full flex'>
       <img src={leaf} className='h-56 w-64 ml-50 mt-1 right-[-110px] absolute right_div' alt="" />
    </div>
  </div>
</div>






    </div>
  );
};

export default App;
