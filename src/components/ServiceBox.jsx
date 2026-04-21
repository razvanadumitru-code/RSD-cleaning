import React from 'react';

const icons = ['/icons/bubbles.svg', '/icons/clock-check.svg', '/icons/users-three.svg'];

export default function ServiceBox({ title, description, index = 0 }) {
  return (
    <div className="w-full h-auto min-h-[180px] md:min-h-[206px] bg-white rounded-lg shadow-lg flex flex-col items-left justify-center p-4 md:p-6">
      <div className="w-12 h-12 md:w-16 md:h-16 bg-purple-200 rounded-full flex items-center justify-center mb-3 md:mb-4 flex-shrink-0">
        <img 
          src={icons[index % icons.length]} 
          alt="Service icon" 
          className="w-6 h-6 md:w-8 md:h-8 text-purple-600"
          style={{ filter: 'brightness(0) invert(1)' }}
        />
      </div>
      <h3 className="text-base md:text-lg font-fraunces font-semibold text-gray-900 mb-2 text-left h-7">{title}</h3>
      <p className="text-gray-600 font-fraunces font-light italic text-left h-16 overflow-hidden text-sm md:text-base">{description}</p>
    </div>
  );
}
