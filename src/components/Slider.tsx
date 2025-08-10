import React from 'react';

interface SliderProps {
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
  labels: string[];
}

export const Slider: React.FC<SliderProps> = ({ min, max, value, onChange, labels }) => {
  return (
    <div className="space-y-4">
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, #3B82F6 0%, #3B82F6 ${((value - min) / (max - min)) * 100}%, #E5E7EB ${((value - min) / (max - min)) * 100}%, #E5E7EB 100%)`
          }}
        />
      </div>
      <div className="flex justify-between text-sm text-gray-600">
        {labels.map((label, index) => (
          <span 
            key={index} 
            className={`text-center ${index + 1 === value ? 'text-blue-600 font-medium' : ''}`}
            style={{ width: `${100 / labels.length}%` }}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
};