'use client';

import Typography from "../typography";
import Image from "next/image";

interface GalleryData {
    title: string;
    section_media_desktop: Array<{
        url: string;
    }>;
    section_media_mobile: Array<{
        url: string;
    }>
}

interface GalleryDataprops {
    data: GalleryData;
}

const ImageGallery: React.FC<GalleryDataprops> = ({ data }) => {

    const getImageClassName = (index: number): string => {
        const baseClass = `pic_${String(index + 1).padStart(2, '0')}`;

        if (index === 0) {
            return `${baseClass} two-span-row`;
        }

        if (index === 2 || index === 3 || index === 5 || index === 6) {
            return `${baseClass} two-span-column`;
        }

        return baseClass;
    };
    const getMobImageClassName = (index: number): string => {
        const baseClass = `pic_${String(index + 1).padStart(2, '0')}`;

        if (index === 0) {
            return `${baseClass} two-span-row`;
        }

        if (index === 3) {
            return `${baseClass} two-span-column`;
        }

        return baseClass;
    };

    return (
        <>
            {data.section_media_desktop && data.section_media_desktop.length > 0 && (
                <div className="w-full">
                    {/* Header */}
                    <div className="mb-6 md:mb-10">
                        <Typography
                            variant="h2-l"
                            className=""
                            dangerouslySetInnerHTML={{ __html: data?.title || '' }}
                        />
                    </div>

                    <div className="w-full hidden gallery_container grid-rows-[repeat(3,minmax(0,1fr))] lg:grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[16px]">
                        {data.section_media_desktop.map((image, index) => (
                            <div key={index} className={`${getImageClassName(index)} galleyImage_wrapper`}>
                                <Image
                                    src={image.url || '/images/DefaultImage.png'}
                                    fill
                                    alt=''
                                    className="object-cover h-full w-full rounded-2xl"
                                />
                            </div>
                        ))}
                    </div>
                    <div className=" lg:hidden gallery_container grid-rows-[repeat(3,minmax(0,1fr))] grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[8px]">
                        {data.section_media_mobile.map((image, index) => (
                            <div key={index} className={`${getMobImageClassName(index)} galleyImage_wrapper`}>
                                <Image
                                    src={image.url || '/images/DefaultImage.png'}
                                    fill
                                    alt=''
                                    className="object-cover h-full w-full rounded-2xl "
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <style jsx>{`
                     
            `}</style>
        </>
    )
}

export default ImageGallery