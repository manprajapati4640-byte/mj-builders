import React, { useState } from 'react';

// મેં અહીં props માં 'github' ઉમેર્યું છે
const ProjectCards = ({ title, image, netlify, github, tech, isActive, onClick }) => {
  const [showTech, setShowTech] = useState(false);

  const techList = tech ? tech.split(',').map(item => item.trim()) : [];

  const handleMainClick = () => {
    if (isActive) {
      setShowTech(false); 
    }
    onClick();
  };

  return (
    <div className={`bg-white p-5 rounded-4xl shadow-sm border transition-all duration-300 hover:shadow-xl hover:scale-105 hover:border-orange-500 group relative text-left ${isActive ? 'border-orange-500 shadow-md' : 'border-gray-100'}`}>
      
      <div className="overflow-hidden rounded-2xl mb-4">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-56 object-cover transform transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>

      <div className="relative">
        <button 
          onClick={handleMainClick}
          className="flex items-center text-gray-500 text-sm font-medium hover:text-orange-500 transition-colors"
        >
          View Details <span className={`ml-2 transition-transform ${isActive ? 'rotate-90' : ''}`}>→</span>
        </button>

        {isActive && (
          <div className="mt-4 transition-all duration-300 ease-in-out">
            <div className="flex flex-wrap gap-2 mb-3">
              <a 
                href={netlify || "#"} 
                target="_blank" 
                rel="noreferrer"
                className="bg-orange-500 text-white px-3 py-2 rounded-lg text-[10px] hover:bg-orange-600 transition-all font-bold flex-1 text-center shadow-md shadow-orange-100"
              >
                Visit Site 
              </a>
              <a 
                href={github || "#"} 
                target="_blank" 
                rel="noreferrer"
                className="bg-gray-100 text-gray-700 border border-gray-300 px-3 py-2 rounded-lg text-[10px] hover:bg-gray-200 transition-all font-bold flex-1 text-center"
              >
                GitHub Code
              </a>

              <button 
                onClick={() => setShowTech(!showTech)}
                className={`border-2 px-3 py-2 rounded-lg text-[10px] transition-all font-bold flex-1 ${
                  showTech ? "bg-gray-800 text-white border-gray-800" : "border-gray-300 text-gray-600 hover:bg-gray-100 hover:border-gray-400"
                }`}
              >
                {showTech ? "Hide Tech" : "Tech Used"}
              </button>
            </div>

            {showTech && (
              <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-xl border border-gray-200 animate-in zoom-in-95 duration-200">
                {techList.map((item, index) => (
                  <span 
                    key={index}
                    className="bg-white text-gray-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase  border border-gray-200 shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCards;