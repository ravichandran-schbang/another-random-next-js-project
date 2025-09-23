"use client";

import React from 'react';
import Image from 'next/image';
import Typography from './typography';

const section_nine = {
    "id": 6,
    "title": "Your gateway to better margins and faster restocks.",
    "section_bg_media_desktop": {
        "id": 2,
        "documentId": "h8nbr9rssy53gab069bx516t",
        "url": "/images/downloadBg.png",
        "alternativeText": null,
        "mime": "image/png",
        "ext": ".png",
        "isUrlSigned": false
    },
    "section_bg_media_mobile": {
        "id": 2,
        "documentId": "h8nbr9rssy53gab069bx516t",
        "url": "https://d2zauhv9s4ytmi.cloudfront.net/dummy_image_f2c3ef6449.png",
        "alternativeText": null,
        "mime": "image/png",
        "ext": ".png",
        "isUrlSigned": false
    },
    "container_media_desktop": {
        "id": 2,
        "documentId": "h8nbr9rssy53gab069bx516t",
        "url": "/images/hand.png",
        "alternativeText": null,
        "mime": "image/png",
        "ext": ".png",
        "isUrlSigned": false
    },
    "container_media_mobile": {
        "id": 2,
        "documentId": "h8nbr9rssy53gab069bx516t",
        "url": "https://d2zauhv9s4ytmi.cloudfront.net/dummy_image_f2c3ef6449.png",
        "alternativeText": null,
        "mime": "image/png",
        "ext": ".png",
        "isUrlSigned": false
    },
    "section_icons": {
        "id": 2,
        "documentId": "h8nbr9rssy53gab069bx516t",
        "url": "https://d2zauhv9s4ytmi.cloudfront.net/dummy_image_f2c3ef6449.png",
        "alternativeText": null,
        "mime": "image/png",
        "ext": ".png",
        "isUrlSigned": false
    },
    "section_cta": [
        {
            "id": 6,
            "title": "Download on the",
            "provider": "App Store",
            "provider_icon": {
                "id": 2,
                "documentId": "h8nbr9rssy53gab069bx516t",
                "url": "https://d2zauhv9s4ytmi.cloudfront.net/dummy_image_f2c3ef6449.png",
                "alternativeText": null,
                "mime": "image/png",
                "ext": ".png",
                "isUrlSigned": false
            }
        }
    ],
    "qr_code": {
        "id": 2,
        "documentId": "h8nbr9rssy53gab069bx516t",
        "url": "/images/qrcode.png",
        "alternativeText": null,
        "mime": "image/png",
        "ext": ".png",
        "isUrlSigned": false
    }
}

const DownloadAppImage = () => {
    return (
        <div
            className='relative w-full min-h-[500px] h-full overflow-hidden'>
            <div className='absolute top-0 left-0 w-full h-full -z-10'>
                <Image
                    src={section_nine.section_bg_media_desktop.url}
                    width={1200}
                    height={500}
                    alt='Download Banner'
                    className='w-full h-full object-cover'
                />
            </div>

            <div className='custom-container h-full my-auto'>

                {/* Left Side  */}
                <div className='max-w-[488px] w-full h-full pt-16 lg:pt-[96px]'>

                    <Image
                        src={'/images/people-icons.png'}
                        width={145}
                        height={40}
                        alt='People Icons'
                        className='w-[145px] h-[40px] object-contain'
                    />

                    <Typography variant='h3' className='text-white mt-6'>
                        {section_nine?.title}
                    </Typography>

                    <div className='max-w-[310px] w-full h-auto flex justify-between items-center mt-6 lg:mt-12'>
                        {/* Android + Apple Button  */}
                        <div className='space-y-4'>

                            <a href='www.apple.com' className='w-full h-auto py-2.5 px-5 rounded-4xl bg-white flex gap-3 justify-center items-center'>
                                <Image
                                    src={'/images/icons/apple-icon.svg'}
                                    width={20}
                                    height={24}
                                    alt='Apple Logo'
                                    className='w-5 h-6 object-cover'
                                />
                                <div className='flex flex-col'>
                                    <Typography variant='button-s' className='!text-xs text-[#1E1E1E]'>
                                        Download on the
                                    </Typography>
                                    <Typography variant='button-m' className='text-[#1E1E1E]'>
                                        App Store
                                    </Typography>
                                </div>
                            </a>

                            <a href='www.google.com' className='w-full h-auto py-2.5 px-5 rounded-4xl bg-white flex gap-3 justify-center items-center'>
                                <Image
                                    src={'/images/icons/google-play-icon.svg'}
                                    width={20}
                                    height={24}
                                    alt='Playstore Logo'
                                    className='w-5 h-6 object-cover'
                                />
                                <div className='flex flex-col'>
                                    <Typography variant='button-s' className='!text-xs text-[#1E1E1E]'>
                                        Get it on
                                    </Typography>
                                    <Typography variant='button-m' className='text-[#1E1E1E]'>
                                        Google Play
                                    </Typography>
                                </div>
                            </a>

                        </div>

                        {/* QR Code  */}
                        <Image
                            src={section_nine.qr_code.url}
                            width={118}
                            height={118}
                            alt='QrCode Image'
                            className='hidden md:block w-[120px] h-[120px] object-cover'
                        />
                    </div>
                </div>

            </div>
            {/* Right Side  */}
            <div className='absolute bottom-0 -right-[16%] lg:right-[15%] w-auto h-auto'>
                <Image
                    src={section_nine.container_media_desktop.url}
                    width={770}
                    height={500}
                    alt='Hand Image'
                    className='w-full h-full lg:w-[770px] lg:h-[500px] object-cover'
                />
            </div>
        </div>
    );
};

export default DownloadAppImage;