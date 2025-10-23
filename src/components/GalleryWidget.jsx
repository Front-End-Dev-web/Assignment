// src/components/GalleryWidget.jsx
import { useState, useRef } from "react";
import myimg from '../images/profile (1).png';
import myimg1 from '../images/help (2).png';
export default function GalleryWidget() {
  const [images, setImages] = useState([
    "https://images.unsplash.com/photo-1431794062232-2a99a5431c6c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdpbmRvd3MlMjAxMCUyMHdhbGxwYXBlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=400",
    "https://images.unsplash.com/photo-1499678329028-101435549a4e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2luZG93cyUyMDEwJTIwd2FsbHBhcGVyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=400",
    "https://img.freepik.com/free-photo/beautiful-view-tranquil-desert-clear-sky-captured-morocco_181624-8496.jpg?semt=ais_hybrid&w=740&q=80",
  "https://cdn.pixabay.com/photo/2018/03/18/18/16/sunset-3237771_1280.jpg"
  ]);

  const fileInputRef = useRef(null);
  const galleryRef = useRef(null);
  const [activeButton, setActiveButton] = useState(null);

  const handleAddImage = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImages(prev => [...prev, e.target.result]);
      };
      reader.readAsDataURL(file);
    }
    event.target.value = '';
  };

  const scrollLeft = () => {
    if (galleryRef.current) {
      galleryRef.current.scrollBy({ left: -250, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (galleryRef.current) {
      galleryRef.current.scrollBy({ left: 250, behavior: 'smooth' });
    }
  };

  // Enhanced function for left button with active state
  const handleLeftClick = (event) => {
    // Set active state
    setActiveButton('left');
    
    // Perform scroll action
    scrollLeft();
    
    // Create ripple effect
    createRippleEffect(event);
    
    // Reset active state after animation
  
  };

  // Enhanced function for right button with active state
  const handleRightClick = (event) => {
    // Set active state
    setActiveButton('right');
    
    // Perform scroll action
    scrollRight();
    
    // Create ripple effect
    createRippleEffect(event);
    
    // Reset active state after animation
 
  };

  // Ripple effect function
  const createRippleEffect = (event) => {
    const button = event.currentTarget;
    const ripple = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    ripple.style.width = ripple.style.height = `${diameter}px`;
    ripple.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    ripple.style.top = `${event.clientY - button.offsetTop - radius}px`;
    ripple.classList.add("ripple");

    const existingRipple = button.getElementsByClassName("ripple")[0];
    if (existingRipple) {
      existingRipple.remove();
    }

    button.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  };

  return (
    <>
      <div className="bg-[#31373D] rounded-2xl py-6 px-4  shadow-box flex gap-3 items-start">
        {/* Header */}
   <div className="w-[8%] h-[150px] flex flex-col gap-2 justify-between items-center pt-3">
<img src={myimg1} alt=""  className="h-[20px] w-[20px] object-cover"/>
<img src={myimg} alt="" className="h-[20px] w-[20px] object-cover"/>

   </div>
   <div >

         <div id="row"></div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-md font-semibold text-white bg-[#171717] py-[13px] px-[35px] rounded-xl">Gallery</h2>
          
          <div className="flex items-center space-x-3">
            {/* Add Image Button */}
            <button
              onClick={handleAddImage}
              className="bg-[#53585F] hover:bg-[#272C31] text-white px-5 py-3 rounded-full text-sm font-medium shadow-md transition-all duration-300 img-shadow hover:scale-105 active:scale-95"
            >
              + ADD IMAGE
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={handleLeftClick}
              className={`
                btn-shadow p-3 text-gray-400 w-11 h-11 rounded-full flex items-center justify-center 
                transition-all duration-300 transform relative overflow-hidden
                ${activeButton === 'left' 
                  ? 'bg-[#62768C] text-white scale-95 shadow-inner' 
                  : 'bg-[#272A2D] hover:bg-[#62768C] hover:text-white hover:scale-105'
                }
                hover:shadow-2xl
              `}
            >
              {/* Active state indicator */}
              {activeButton === 'left' && (
                <div className="absolute inset-0 bg-white opacity-20 animate-pulse rounded-full" />
              )}
              <svg className="w-4 h-4 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button
              onClick={handleRightClick}
              className={`
                btn-shadow p-3 text-gray-400 w-11 h-11 rounded-full flex items-center justify-center 
                transition-all duration-300 transform relative overflow-hidden
                ${activeButton === 'right' 
                  ? 'bg-[#62768C] text-white scale-95 shadow-inner' 
                  : 'bg-[#272A2D] hover:bg-[#62768C] hover:text-white hover:scale-105'
                }
                hover:shadow-2xl
              `}
            >
              {/* Active state indicator */}
              {activeButton === 'right' && (
                <div className="absolute inset-0 bg-white opacity-20 animate-pulse rounded-full" />
              )}
              <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept="image/*"
            className="hidden"
          />
        </div>

        {/* Image Gallery */}
        <div 
          ref={galleryRef}
          className="flex space-x-4 overflow-x-auto pb-2 scrollbar-visible h-[200px] flex justify-start items-center px-4"
        >
          {images.map((img, index) => (
            <div key={index} className="flex-shrink-0">
              <img
                src={img}
                alt={`Gallery ${index + 1}`}
                className="rounded-lg w-48 hover:rotate-[-2deg] hover:scale-[1.1] origin-bottom grayscale-[100%] hover:grayscale-[0%] transition-full h-[150px] w-[150px] object-cover border border-gray-600 hover:shadow-2xl transition-all duration-500 delay-100"
              />
            </div>
          ))}
          {/* Add Image Placeholder */}
          <div 
            className="flex-shrink-0 w-48 h-32 bg-[#21262d] rounded-lg border-2 border-dashed border-gray-600 flex items-center justify-center cursor-pointer hover:border-gray-400 transition-all duration-300"
            onClick={handleAddImage}
          >
            <span className="text-gray-500 text-sm hover:text-gray-300 transition-colors duration-300">Add more images</span>
          </div>
        </div>
   </div>
      </div>
      <div className="bg-[#31373D] h-[5px] w-[90%] m-auto shadow-custom"></div>
    </>
  );
}