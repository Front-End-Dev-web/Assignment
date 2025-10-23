// src/App.js
import ProfileWidget from "./components/ProfileWidget";
import GalleryWidget from "./components/GalleryWidget";

export default function App() {
  return (
    <div className="min-h-screen bg-black flex justify-center items-center w-[100%] h-[100vh]">
   <div className="w-[95%] h-[90%] bg-[#272C31] rounded-[20px] flex justify-end items-center">
       {/* Left Half - Empty but responsive for laptop */}
      <div className="flex-1   hidden lg:block"></div>
      
      {/* Right Half - Widgets Container */}
      <div className="flex-1 max-w-2xl p-8 space-y-6">
        <ProfileWidget />
        <GalleryWidget />
      </div>
   </div>
    </div>
  );
}