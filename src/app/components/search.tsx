
import React, { useState } from 'react';

interface SearchInputProps {
    placeholderTexts?: string[];
    className?: string;
    containerClassName?: string;
    animationDuration?: number;
}

const SearchInput: React.FC<SearchInputProps> = ({
    placeholderTexts = ["'rice'", "'pasta'", "'chicken'", "'salad'", "'pizza'", "'sushi'"],
    className = '',
    containerClassName = '',
    animationDuration = 15
}) => {
    const [inputValue, setInputValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    const totalItems = placeholderTexts.length + 1;
    const stepPercentage = 100 / totalItems;
    const holdPercentage = stepPercentage * 0.7;

    const generateKeyframes = () => {
        let keyframes = '@keyframes verticalScroll { ';

        for (let i = 0; i <= totalItems; i++) {
            const startPercent = i * stepPercentage;
            const holdPercent = Math.min(startPercent + holdPercentage, 100);
            const translateValue = i * -24;

            if (startPercent <= 100) {
                keyframes += `${startPercent}% { transform: translateY(${translateValue}px); } `;
            }
            if (holdPercent <= 100 && holdPercent !== startPercent) {
                keyframes += `${holdPercent}% { transform: translateY(${translateValue}px); } `;
            }
        }

        keyframes += '}';
        return keyframes;
    };

    return (
        <>
            <style>
                {generateKeyframes()}
                {`
                    .animated-text-wrapper {
                        height: 24px;
                        overflow: hidden;
                        position: relative;
                        display: inline-block;
                        vertical-align: middle;
                    }
                    
                    .animated-text {
                        animation: verticalScroll ${animationDuration}s linear infinite;
                    }
                    
                    .animated-text span {
                        display: block;
                        height: 24px;
                        line-height: 24px;
                        white-space: nowrap;
                    }
                    
                    .placeholder-container {
                        transition: opacity 0.2s ease-in-out;
                    }
                    
                    .placeholder-hidden {
                        opacity: 0;
                    }
                `}
            </style>

            <div className={`relative ${containerClassName}`}>
                <button
                    className="absolute over left-3 top-1/2 -translate-y-1/2 text-grey-40 hover:text-violet-80 transition-colors z-10"
                    aria-label="Search"
                    type="button"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </button>

                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder=" "
                    className={`w-full px-4 py-2 pl-10 bg-grey-5 border border-grey-10 rounded-lg body-m focus:outline-none focus:ring-2 focus:ring-violet-40 focus:border-transparent ${className}`}
                />

                {/* Animated placeholder overlay */}
                <div
                    className={`placeholder-container flex gap-1 absolute left-10 top-1/2 -translate-y-1/2 pointer-events-none text-grey-40 body-m ${(inputValue || isFocused) ? 'placeholder-hidden' : ''
                        }`}
                >
                    <span className="inline-block">Search  </span>
                    <div className="pr-1 animated-text-wrapper inline-block">
                        <div className="animated-text">
                            {placeholderTexts.map((text, index) => (
                                <span key={index} className="">
                                    {text}
                                </span>
                            ))}
                            {/* Duplicate first item for seamless loop */}
                            <span className="">
                                {placeholderTexts[0]}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SearchInput;