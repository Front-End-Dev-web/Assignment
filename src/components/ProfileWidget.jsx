// src/components/ProfileWidget.jsx
import { useState, useRef } from "react";
import myimg from '../images/profile (1).png';
import myimg1 from '../images/help (2).png';
export default function ProfileWidget() {
  const [activeTab, setActiveTab] = useState("about");
  const [isAnimating, setIsAnimating] = useState(false);
  const tabsRef = useRef([]);

  const tabs = [
    { id: "about", label: "About Me" },
    { id: "experience", label: "Experiences" },
    { id: "recommended", label: "Recommended" },
  ];

  const createRipple = (event, tabId) => {
    if (isAnimating || activeTab === tabId) return;
    
    const button = event.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add("ripple");

    const ripple = button.getElementsByClassName("ripple")[0];
    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
    
    setIsAnimating(true);
    setActiveTab(tabId);
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 400);
  };

  const tabContent = {
    about: (
      <div className="space-y-4 text-gray-300 leading-relaxed text-sm">
        <p>
          Hello! I'm Dave, your sales rep here from Salesforce. I've been working 
          at this awesome company for 3 years now.
        </p>
        <p>
          I was born and raised in Albany. NY& have been living in Santa Carla 
          for the past 10 years my wife Tiffany and my 4 year old twin 
          daughters- Emma and Ella. Both of them are just starting school, 
          so my calendar is usually blocked between 9–10 AM. This is a...
        </p>
        <p>
          I was born and raised in Albany. NY& have been living in Santa Carla 
          for the past 10 years my wife Tiffany and my 4 year old twin 
          daughters- Emma and Ella. Both of them are just starting school, 
          so my calendar is usually blocked between 9–10 AM. This is a...
        </p>
      </div>
    ),
    experience: (
      <div className="text-gray-300 text-sm">
    I was born and raised in Albany. NY& have been living in Santa Carla 
          for the past 10 years my wife Tiffany and my 4 year old twin 
          daughters- Emma and Ella. Both of them are just starting school, 
          so my calendar is usually blocked between 9–10 AM. This is a...
      </div>
    ),
    recommended: (
      <div className="text-gray-300 text-sm">
      <p>
          Hello! I'm Dave, your sales rep here from Salesforce. I've been working 
          at this awesome company for 3 years now.
        </p>
        <p>
          I was born and raised in Albany. NY& have been living in Santa Carla 
          for the past 10 years my wife Tiffany and my 4 year old twin 
          daughters- Emma and Ella. Both of them are just starting school, 
          so my calendar is usually blocked between 9–10 AM. This is a...
        </p>
      </div>
    ),
  };

  return (
 <>
   
    <div className="bg-[#31373D] rounded-xl  py-6 px-3  shadow-box flex gap-3">
      {/* Tabs Container with Enhanced Animations */}
   <div className="w-[5%] h-[150px] flex flex-col gap-2 justify-between items-center pt-3">
<img src={myimg1} alt=""  className="h-[20px] w-[20px] object-cover"/>
<img src={myimg} alt="" className="h-[20px] w-[20px] object-cover"/>

   </div>
    <div className="w-[95%]">
        <div className="bg-[#171717]  p-1 rounded-[20px] border border-gray-700 mb-6 relative overflow-hidden">
        {/* Animated Background Slider */}
        <div 
          className={`absolute top-1 h-[calc(100%-8px)] bg-[#28292F] rounded-[15px]  transition-all duration-400 ease-out ${
            activeTab === "about" ? "left-1 w-[calc(33.333%-8px)]" :
            activeTab === "experience" ? "left-[calc(33.333%+4px)] w-[calc(33.333%-8px)]" :
            "left-[calc(66.666%+4px)] w-[calc(33.333%-8px)] "
          }`}
        />
        
        <div className="flex relative z-10">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              ref={el => tabsRef.current[index] = el}
              className={` flex-1 py-3 rounded-md text-sm font-medium transition-all duration-300 relative overflow-hidden ${
                activeTab === tab.id
                  ? "text-white transform scale-105 "
                  : "text-gray-400 w-[calc(33.333%-8px)] hover:rounded-[15px] hover:bg-[#31373D] hover:text-white hover:scale-100 "
              } ${isAnimating ? "pointer-events-none" : ""}`}
              onClick={(e) => createRipple(e, tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content with Enhanced Fade Animation */}
      <div 
        className={`text-gray-300 h-40 overflow-y-auto pr-2 text-sm leading-relaxed transition-all duration-500 ${
          isAnimating ? "opacity-0 transform translate-y-2" : "opacity-100 transform translate-y-0"
        }`}
      >
        {tabContent[activeTab]}
      </div>
    </div>
    </div>
    <div className="bg-[#31373D] h-[5px] w-[85%]  m-auto shadow-custom"></div>
 
 </>
  );
}