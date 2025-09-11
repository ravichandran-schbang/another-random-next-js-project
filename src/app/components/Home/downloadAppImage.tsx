"use client";

import React from 'react';
import Image from 'next/image';

const DownloadAppImage = () => {
    return (
        <div className="w-full h-full flex items-center justify-center">
            <Image
                src="./App-download-image.svg"
                alt="Download App"
                className="w-full h-auto object-cover"
                width={1200}
                height={600}
            />
        </div>
    );
};

export default DownloadAppImage;