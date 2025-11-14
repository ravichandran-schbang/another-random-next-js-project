"use client";

import React from 'react';
import Typography from '../components/typography';

const formMessages: Record<string, string> = {
  '/job-application': 'If you’re a right fit, will be in touch with you soon.',
  '/supplier-form': 'Our Sourcing Department has received it and will be in touch with you soon.',
  default: 'Our Sourcing Department has received it and will be in touch with you soon.',
}

export default function page() {
  const [message, setMessage] = React.useState<string>(formMessages.default)

  React.useEffect(() => {
    const formPage = sessionStorage.getItem('formPage')

    if (formPage && formMessages[formPage]) {
      setMessage(formMessages[formPage])
    }

    sessionStorage.removeItem('formPage')
  }, [])
  return (
    <div className="custom-container mx-auto min-h-[100vh] flex flex-col justify-center items-center">
      <Typography variant='h2-m' className='flex justify-center items-center max-w-[537px] text-center mb-[10px]'>
        Thank you for submitting your application.
      </Typography>
      <Typography variant='body-l' className='max-w-[430px] text-center'>{message}</Typography>
    </div>
  )
}

