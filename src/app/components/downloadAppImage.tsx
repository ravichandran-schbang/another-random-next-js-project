"use client";

import React from 'react';
import Image from 'next/image';
import Typography from './typography';
import { FadeInReveal } from './ScrollReveal';

interface AppInfo {
    title: string;
    section_bg_media_desktop: {
        url: string;
    }
    section_bg_media_mobile: {
        url: string;
    }
    container_media_desktop: {
        url: string;
    }
    container_media_mobile: {
        url: string;
    }
    section_icons: {
        url: string;
    }
    section_cta: Array<{
        id: number;
        title: string;
        provider: string;
        provider_icon: {
            url: string;
        }
    }>
    qr_code: {
        url: string;
    }
}

interface AppInfoProps {
    data: AppInfo;
}



const DownloadAppImage: React.FC<AppInfoProps> = ({ data }) => {
    return (
        <>
            <FadeInReveal>
                <div
                    className='relative w-full min-h-[500px] h-full overflow-hidden py-[40px] lg:py-[60px]'>
                    <div className='absolute top-0 left-0 w-full h-full -z-10'>
                        <Image
                            src={data?.section_bg_media_desktop?.url || '/images/downloadBg.png'}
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
                                src={data?.section_icons?.url || '/images/people-icons.png'}
                                width={145}
                                height={40}
                                alt='People Icons'
                                className='w-[145px] h-[40px] object-contain'
                            />

                            <Typography variant='h3' className='text-white mt-6'>
                                {data?.title}
                            </Typography>

                            <div className='max-w-[310px] w-full h-auto flex justify-between items-center mt-6 lg:mt-12'>
                                {/* Android + Apple Button  */}
                                {
                                    data?.section_cta?.length > 0 && (
                                        <div className='space-y-4'>
                                            {data?.section_cta?.map((item, index) => (
                                                <a key={item.id || index} href='www.apple.com' className='w-full h-auto py-2.5 px-5 rounded-4xl bg-white flex gap-3 justify-center items-center'>
                                                    <Image
                                                        src={item?.provider_icon?.url || '/images/apple-logo.png'}
                                                        width={20}
                                                        height={24}
                                                        alt='Apple Logo'
                                                        className='w-5 h-6 object-cover'
                                                    />
                                                    <div className='flex flex-col'>
                                                        <Typography variant='button-s' className='!text-xs text-[#1E1E1E]'>
                                                            {item?.title}
                                                        </Typography>
                                                        <Typography variant='button-m' className='text-[#1E1E1E]'>
                                                            {item?.provider}
                                                        </Typography>
                                                    </div>
                                                </a>
                                            ))}

                                            {/* 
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
                                            </a> */}

                                        </div>
                                    )
                                }


                                {/* QR Code  */}
                                <Image
                                    src={data?.qr_code?.url || '/images/default-qr.png'}
                                    width={118}
                                    height={118}
                                    alt='QrCode Image'
                                    className='hidden md:block w-[120px] h-[120px] object-cover'
                                />
                            </div>
                        </div>

                    </div>
                    {/* Right Side  */}
                    <div className='absolute bottom-0 -right-[16%] lg:right-[15%] w-[310px] lg:w-auto h-auto'>
                        <Image
                            src={data.container_media_mobile.url}
                            width={330}
                            height={500}
                            alt='Hand Image'
                            className='block lg:hidden w-full h-full object-cover'
                        />
                        <Image
                            src={data.container_media_desktop.url}
                            width={770}
                            height={500}
                            alt='Hand Image'
                            className='hidden lg:block w-full h-full lg:w-[770px] lg:h-[500px] object-cover'
                        />
                    </div>
                </div>
            </FadeInReveal>
        </>

    );
};

export default DownloadAppImage;