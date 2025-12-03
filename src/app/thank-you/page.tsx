"use client";

import React, { Suspense } from 'react';
import Typography from '../components/typography';
import { useRouter, useSearchParams } from 'next/navigation';

interface FormConfig {
  message: string;
  title: string;
  redirectTo: string;
  redirectDelay?: number;
}

const formConfigs: Record<string, FormConfig> = {
  'job-application': {
    title: 'Thank You For Submitting Your Application.',
    message: `If you're a right fit, we will be in touch with you soon.`,
    redirectTo: '/careers',
    redirectDelay: 3
  },
  'supplier-form': {
    title: 'Thank You For Submitting Your Application.',
    message: 'Our Sourcing Department has received it and will be in touch with you soon.',
    redirectTo: '/supplier',
    redirectDelay: 3
  },
  'contact-us': {
    title: 'Thank You For Your Request.',
    message: 'We will be in touch with you soon.',
    redirectTo: '/',
    redirectDelay: 3
  },
  'retailer-form': {
    title: 'Thank you for your interest in Dhamecha.',
    message: 'Our team will review your details and get in touch within a few working days.',
    redirectTo: '/retailer',
    redirectDelay: 3
  },
  default: {
    title: 'Thank You For Submitting Your Application.',
    message: 'Thank you for your submission.',
    redirectTo: '/',
    redirectDelay: 3
  }
}

const LoadingDots = () => (
  <div className="inline-flex space-x-1 ml-2">
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        className="w-0.5 h-0.5 bg-[var(--color-grey-60)] rounded-full animate-pulse"
        style={{
          animationDelay: `${i * 200}ms`,
          animationDuration: '1.4s'
        }}
      />
    ))}
  </div>
);

function ThankYouContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [config, setConfig] = React.useState<FormConfig | null>(null);
  const [countdown, setCountdown] = React.useState<number>(3);
  const [showRedirect, setShowRedirect] = React.useState<boolean>(false);
  const countdownRef = React.useRef<NodeJS.Timeout | null>(null);
  const redirectTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    // Get the 'from' query parameter
    const fromParam = searchParams.get('from');
    console.log('Form source from query param:', fromParam);

    const selectedConfig = fromParam && formConfigs[fromParam]
      ? formConfigs[fromParam]
      : formConfigs.default;

    console.log('Selected config:', selectedConfig);

    setConfig(selectedConfig);
    setCountdown(selectedConfig.redirectDelay || 3);

    // Start the redirect process
    redirectTimeoutRef.current = setTimeout(() => {
      setShowRedirect(true);
      startCountdown(selectedConfig);
    }, 3000);

    return () => {
      if (redirectTimeoutRef.current) {
        clearTimeout(redirectTimeoutRef.current);
      }
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
      }
    };
  }, [searchParams]);

  const startCountdown = (config: FormConfig) => {
    let timeLeft = config.redirectDelay || 3;

    countdownRef.current = setInterval(() => {
      timeLeft -= 1;
      setCountdown(timeLeft);

      if (timeLeft <= 0) {
        if (countdownRef.current) {
          clearInterval(countdownRef.current);
        }
        router.push(config.redirectTo);
      }
    }, 1000);
  };

  if (!config) {
    return (
      <div className="custom-container mx-auto min-h-[100vh] flex flex-col justify-center items-center">
        <LoadingDots />
      </div>
    );
  }

  return (
    <div className="custom-container mx-auto min-h-[100vh] flex flex-col justify-center items-center">
      <Typography variant='h2-m' className='flex justify-center items-center lg:max-w-[45%] text-center mb-[20px] lg:mb-[30px]'>
        {config.title}
      </Typography>
      <Typography variant='body-l' className='w-full lg:max-w-[30%] text-center'>{config.message}</Typography>
      <div
        className={`
          mt-8 transition-all duration-500 transform
          ${showRedirect
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-2 pointer-events-none'
          }
        `}
      >
        <div className="pt-6 flex items-baseline">
          <Typography
            variant='body-l'
            className='text-[var(--color-grey-60)] flex items-center justify-center'
          >
            <span className="">Redirecting in {countdown}</span>
          </Typography>
          <LoadingDots />
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="custom-container mx-auto min-h-[100vh] flex flex-col justify-center items-center">
          <LoadingDots />
        </div>
      }
    >
      <ThankYouContent />
    </Suspense>
  );
}