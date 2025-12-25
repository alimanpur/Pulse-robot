import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden font-sans text-slate-900 flex flex-col">
      
      <div className="bg-glow-container">
        <div className="glow-core animate-pulse-glow"></div>
        <div className="glow-wash"></div>
        <div className="glow-right"></div>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <nav className="max-w-7xl mx-auto w-full px-12 py-8 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center text-white font-bold">P</div>
            <span className="text-2xl font-black tracking-tighter text-slate-950">Pulse Robot</span>
          </div>
          <div className="hidden md:flex space-x-12 text-sm font-bold text-gray-400">
            <a href="#" className="hover:text-black transition-colors">Home</a>
            <a href="#" className="hover:text-black transition-colors">About</a>
            <a href="#" className="hover:text-black transition-colors">Contact</a>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto w-full px-12 flex-1 flex items-center">
          <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
            <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="inline-flex items-center gap-2 bg-[#FFF1E9] border border-[#FFD8C2] px-4 py-1.5 rounded-full mb-8">
                <span className="bg-[#FF5F05] text-white text-[11px] font-black px-1.5 py-0.5 rounded">01</span>
                <span className="text-[#CC4C04] text-[11px] font-black uppercase tracking-widest">Purpose</span>
              </div>
              <h1 className="text-6xl lg:text-[82px] font-[950] tracking-tighter text-slate-950 mb-8 leading-[0.95]">
                Atlas: Where Code <br /> Meets Motion
              </h1>
              <p className="text-xl text-slate-500 mb-12 max-w-sm leading-relaxed font-semibold">
                The humanoid companion that learns and adapts alongside you.
              </p>
              <button className="bg-[#FF5F05] text-white px-10 py-5 rounded-full font-bold shadow-[0_20px_40px_-10px_rgba(255,95,5,0.4)] flex items-center gap-3 hover:bg-[#E65604] transition-all hover:scale-105 active:scale-95 text-lg">
                Request Access <span>→</span>
              </button>
            </div>

            <div className={`transition-all duration-1000 delay-500 flex justify-end ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <div className="robot-frame">
                <img 
                  src="https://image2url.com/r2/bucket1/images/1766642413351-014807c2-baf9-492d-9ea9-5f74b0aed3d2.png" 
                  className="w-full h-full object-cover"
                  alt="Atlas Robot"
                />
              </div>
            </div>
          </div>
        </main>

        <footer className={`footer-container transition-opacity duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
          </div>
          <div className="copyright">
            © 2024 PULSE ROBOTICS INC. ALL RIGHTS RESERVED.
          </div>
        </footer>

      </div>
    </div>
  );
};

export default App;