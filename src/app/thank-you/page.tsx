import React from 'react'
import Typography from '../components/typography'

export default function page() {
  return (
    <div className="custom-container mx-auto min-h-[100vh] flex flex-col justify-center items-center">
      <Typography variant='h2-m' className='flex justify-center items-center max-w-[537px] text-center mb-[10px]'>
        Thank you for submitting your application.
      </Typography>
      <Typography variant='body-l' className='max-w-[430px] text-center'>Our Sourcing Department has received it and will be in touch with you soon.
</Typography>
    </div>
  )
}

