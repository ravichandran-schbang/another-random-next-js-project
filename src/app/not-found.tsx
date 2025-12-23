import React from 'react';
import Image from 'next/image';
// import Link from 'next/link';
import Typography from './components/typography';
import Button from './components/ui/buttonAnimation';

interface NotFoundPageProps {
    title?: string;
    description?: string;
    buttonText?: string;
}

const NotFoundPage: React.FC<NotFoundPageProps> = ({
    title = "Looks like this aisle is empty.",
    description = "Let’s guide you to the right place.",
    buttonText = "Return To HomePage"

}) => {
    return (
        <>
            <div className='min-h-screen w-full mt-[120px] lg:mt-[160px] custom-container flex flex-col items-center  gap-5'>
                <div className='Image'>
                    <Image
                        width={482}
                        height={486}
                        layout="responsive"
                        src='./images/404.png'
                        alt='404 Illustration'
                    />
                </div>
                <div className='text-center'>
                    <Typography variant='h2-m' className='mb-1'>{title}</Typography>
                    <Typography variant='body-l' className='mb-5'>{description}</Typography>
                    <Button
                        title={buttonText}
                        darkBtn={true}
                        href='/'
                    />
                </div>
            </div>
        </>
    )
}

export default NotFoundPage;