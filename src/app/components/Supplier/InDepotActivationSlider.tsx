"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from 'next/image';
import gsap from "gsap";
import Typography from "../typography";
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Autoplay, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

interface DepotData {
    id: number;
    title: string;
    sub_title: string;
    description: string;
    section_cards: Array<{
        id: number;
        title: string;
        description: string;
        logo: {
            url: string;
        }
        section_media_desktop: {
            url: string;
        }
        section_media_mobile: {
            url: string;
        }
    }>
}

interface DepotSliderProps {
    data: DepotData;
    SliderData: DepotData['section_cards'];
}

const DepotActiveSlider: React.FC<DepotSliderProps> = ({ data, SliderData }) => {
    const hasSliderData = SliderData && SliderData.length > 0;
    const sliderLength = hasSliderData ? SliderData.length : 0;

    // Generate initial order array based on SliderData length
    const initialOrder = useMemo(() => {
        return Array.from({ length: sliderLength }, (_, i) => i);
    }, [sliderLength]);

    const orderRef = useRef<number[]>(initialOrder);
    const detailsEvenRef = useRef(true);
    const isAnimatingRef = useRef(false);
    const autoplayIntervalRef = useRef<NodeJS.Timeout | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Update orderRef when SliderData length changes
    useEffect(() => {
        orderRef.current = Array.from({ length: sliderLength }, (_, i) => i);
    }, [sliderLength]);

    // Separate states for even and odd detail sections - safely initialize
    const [evenSlideData, setEvenSlideData] = useState(hasSliderData ? SliderData[0] : null);
    const [oddSlideData, setOddSlideData] = useState(hasSliderData ? SliderData[0] : null);
    // Track if initial animation is complete
    const [isInitialized, setIsInitialized] = useState(false);

    const offsetTopRef = useRef(200);
    const offsetLeftRef = useRef(700);
    const cardWidthRef = useRef(200);
    const cardHeightRef = useRef(300);
    const gapRef = useRef(40);
    const numberSize = 50;
    const ease = "sine.inOut";

    const getCard = (index: number) => `#card${index}`;
    const getCardContent = (index: number) => `#card-content-${index}`;
    const getSliderItem = (index: number) => `#slide-item-${index}`;

    const animateIndicator = () => {
        gsap.set(".indicator", { x: -window.innerWidth });
        gsap.to(".indicator", {
            x: 0,
            duration: 2,
            ease: "none"
        });
        gsap.to(".indicator", {
            x: window.innerWidth,
            duration: 0.8,
            delay: 2.5,
            ease: "none"
        });
    };

    const startAutoplay = () => {
        stopAutoplay();
        animateIndicator();
        autoplayIntervalRef.current = setInterval(() => {
            step();
            animateIndicator();
        }, 4000);
    };

    const stopAutoplay = () => {
        if (autoplayIntervalRef.current) {
            clearInterval(autoplayIntervalRef.current);
            autoplayIntervalRef.current = null;
        }
    };

    const init = () => {
        if (!hasSliderData || sliderLength === 0) return;

        const order = orderRef.current;
        const detailsEven = detailsEvenRef.current;
        const [active, ...rest] = order;
        const detailsActive = detailsEven ? "#details-even" : "#details-odd";
        const detailsInactive = detailsEven ? "#details-odd" : "#details-even";
        const { innerHeight: height, innerWidth: width } = window;

        offsetTopRef.current = height - 500;
        offsetLeftRef.current = Math.max(width - 830, width * 0.5);

        if (width <= 768) {
            cardWidthRef.current = 150;
            cardHeightRef.current = 225;
            gapRef.current = 20;
        }

        gsap.set("#pagination", {
            top: offsetTopRef.current + 330,
            left: offsetLeftRef.current,
            y: 200,
            opacity: 0,
            zIndex: 60,
        });

        gsap.set(getCard(active), {
            x: 0,
            y: 0,
            width: window.innerWidth,
            height: window.innerHeight,
            borderRadius: 0,
        });

        gsap.set(getCardContent(active), { x: 0, y: 0, opacity: 0 });

        // Keep both details hidden initially
        gsap.set(detailsActive, { opacity: 0, zIndex: 22, x: -200 });
        gsap.set(detailsInactive, { opacity: 0, zIndex: 12 });

        gsap.set(`${detailsInactive} .text`, { y: 100 });
        gsap.set(`${detailsInactive} .title-1`, { y: 100 });
        gsap.set(`${detailsInactive} .desc`, { y: 50 });

        gsap.set(".progress-sub-foreground", {
            width: (100 / order.length) * (active + 1) + "%",
        });

        rest.forEach((i, index) => {
            gsap.set(getCard(i), {
                x: offsetLeftRef.current + 400 + index * (cardWidthRef.current + gapRef.current),
                y: offsetTopRef.current,
                width: cardWidthRef.current,
                height: cardHeightRef.current,
                zIndex: 30,
                borderRadius: 10,
            });
            gsap.set(getCardContent(i), {
                x: offsetLeftRef.current + 400 + index * (cardWidthRef.current + gapRef.current),
                zIndex: 40,
                y: offsetTopRef.current + cardHeightRef.current - 100,
            });
            gsap.set(getSliderItem(i), { x: (index + 1) * numberSize });
        });

        gsap.set(".indicator", { x: -window.innerWidth });

        const startDelay = 0.6;

        rest.forEach((i, index) => {
            gsap.to(getCard(i), {
                x: offsetLeftRef.current + index * (cardWidthRef.current + gapRef.current),
                zIndex: 30,
                delay: startDelay + 0.05 * index,
                ease,
            });
            gsap.to(getCardContent(i), {
                x: offsetLeftRef.current + index * (cardWidthRef.current + gapRef.current),
                zIndex: 40,
                delay: startDelay + 0.05 * index,
                ease,
            });
        });

        gsap.to("#pagination", { y: 0, opacity: 1, ease, delay: startDelay });

        // Only show details after animation starts
        gsap.to(detailsActive, {
            opacity: 1,
            x: 0,
            ease,
            delay: startDelay,
            onComplete: () => {
                setIsInitialized(true);
            }
        });

        setTimeout(() => {
            startAutoplay();
        }, 1000);
    };

    const step = () => {
        if (isAnimatingRef.current || !hasSliderData || sliderLength === 0) return;
        isAnimatingRef.current = true;

        // Update order array directly using ref
        const currentOrder = [...orderRef.current];
        currentOrder.push(currentOrder.shift()!);
        orderRef.current = currentOrder;

        // Toggle details
        detailsEvenRef.current = !detailsEvenRef.current;

        const order = currentOrder;
        const detailsEven = detailsEvenRef.current;
        const detailsActive = detailsEven ? "#details-even" : "#details-odd";
        const detailsInactive = detailsEven ? "#details-odd" : "#details-even";

        // Get new active data with bounds check
        const newActiveIndex = order[0];
        const newActiveData = SliderData[newActiveIndex];

        if (!newActiveData) {
            isAnimatingRef.current = false;
            return;
        }

        // Update only the details section that's about to become active
        // Do this BEFORE the animation starts but with a slight delay
        setTimeout(() => {
            if (detailsEven) {
                setEvenSlideData(newActiveData);
            } else {
                setOddSlideData(newActiveData);
            }
        }, 200); // Small delay to ensure content updates after fade starts

        gsap.set(detailsActive, { zIndex: 22 });
        gsap.to(detailsActive, { opacity: 1, delay: 0.4, ease });
        gsap.to(`${detailsActive} .text`, { y: 0, delay: 0.1, duration: 0.7, ease });
        gsap.to(`${detailsActive} .title-1`, { y: 0, delay: 0.15, duration: 0.7, ease });
        gsap.to(`${detailsActive} .desc`, { y: 0, delay: 0.3, duration: 0.4, ease });

        gsap.set(detailsInactive, { zIndex: 12 });

        const [active, ...rest] = order;
        const prv = rest[rest.length - 1];

        const { innerHeight: height, innerWidth: width } = window;
        offsetLeftRef.current = Math.max(width - 830, width * 0.5);
        offsetTopRef.current = height - 500;

        gsap.set(getCard(prv), { zIndex: 10 });
        gsap.set(getCard(active), { zIndex: 20 });
        gsap.to(getCard(prv), { scale: 1.5, ease });

        gsap.to(getCardContent(active), {
            y: offsetTopRef.current + cardHeightRef.current - 10,
            opacity: 0,
            duration: 0.3,
            ease,
        });

        gsap.to(getSliderItem(active), { x: 0, ease });
        gsap.to(getSliderItem(prv), { x: -numberSize, ease });

        gsap.to(".progress-sub-foreground", {
            width: (100 / order.length) * (active + 1) + "%",
            ease,
        });

        gsap.to(getCard(active), {
            x: 0,
            y: 0,
            ease,
            width: window.innerWidth,
            height: window.innerHeight,
            borderRadius: 0,
            onComplete: () => {
                const xNew = offsetLeftRef.current + (rest.length - 1) * (cardWidthRef.current + gapRef.current);

                gsap.set(getCard(prv), {
                    x: xNew,
                    y: offsetTopRef.current,
                    width: cardWidthRef.current,
                    height: cardHeightRef.current,
                    zIndex: 30,
                    borderRadius: 10,
                    scale: 1,
                });

                gsap.set(getCardContent(prv), {
                    x: xNew,
                    y: offsetTopRef.current + cardHeightRef.current - 100,
                    opacity: 1,
                    zIndex: 40,
                });

                gsap.set(getSliderItem(prv), { x: rest.length * numberSize });

                gsap.set(detailsInactive, { opacity: 0 });
                gsap.set(`${detailsInactive} .text`, { y: 100 });
                gsap.set(`${detailsInactive} .title-1`, { y: 100 });
                gsap.set(`${detailsInactive} .title-2`, { y: 100 });
                gsap.set(`${detailsInactive} .desc`, { y: 50 });
                gsap.set(`${detailsInactive} .cta`, { y: 60 });

                isAnimatingRef.current = false;
            },
        });

        rest.forEach((i, index) => {
            if (i !== prv) {
                const xNew = offsetLeftRef.current + index * (cardWidthRef.current + gapRef.current);
                gsap.set(getCard(i), { zIndex: 30 });
                gsap.to(getCard(i), {
                    x: xNew,
                    y: offsetTopRef.current,
                    width: cardWidthRef.current,
                    height: cardHeightRef.current,
                    ease,
                    delay: 0.1 * (index + 1),
                });

                gsap.to(getCardContent(i), {
                    x: xNew,
                    y: offsetTopRef.current + cardHeightRef.current - 100,
                    opacity: 1,
                    zIndex: 40,
                    ease,
                    delay: 0.1 * (index + 1),
                });

                gsap.to(getSliderItem(i), { x: (index + 1) * numberSize, ease });
            }
        });
    };

    const prevStep = () => {
        if (isAnimatingRef.current || !hasSliderData || sliderLength === 0) return;

        // Update order array directly for prev
        const currentOrder = [...orderRef.current];
        currentOrder.unshift(currentOrder.pop()!);
        currentOrder.unshift(currentOrder.pop()!);
        orderRef.current = currentOrder;

        step();
    };

    const handleNext = () => {
        stopAutoplay();
        step();
        setTimeout(startAutoplay, 2000);
    };

    const handlePrev = () => {
        stopAutoplay();
        prevStep();
        setTimeout(startAutoplay, 2000);
    };

    useEffect(() => {
        if (hasSliderData && sliderLength > 0) {
            init();
        }

        return () => {
            stopAutoplay();
        };
    }, [hasSliderData, sliderLength]);

    // If no data at all, don't render anything
    if (!data && !hasSliderData) {
        return null;
    }

    return (
        <>
            <style jsx global>{`
                .indicator {
                    position: fixed;
                    left: 0;
                    right: 0;
                    top: 0;
                    height: 1px;
                    z-index: 60;
                    background-color: transparent;
                }

                .card {
                    position: absolute;
                    left: 0;
                    top: 0;
                    background-position: center;
                    background-size: cover;
                    // box-shadow: 6px 6px 10px 2px rgba(0, 0, 0, 0.6);
                    border-radius: 10px;
                    overflow: hidden;
                }

                .card::before {
                    content:"";
                    position: absolute;
                    left: 0;
                    top: 0;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.3) 100%);
                    z-index:1;
                    border-radius: inherit;
                }

                .card-content {
                    position: absolute;
                    left: 0;
                    top: 0;
                    color: #ffffffdd;
                    padding-left: 10px;
                }

                .content-start {
                    width: 30px;
                    height: 5px;
                    border-radius: 99px;
                    background-color: #ffffffdd;
                    margin-bottom: 12px;
                }

                .content-place {
                    margin-top: 6px;
                    text-transform: uppercase;
                }

                .content-title-1,
                .content-title-2 {
                    width: 100%
                }

                .details {
                    z-index: 22;
                    position: absolute;
                    top: 55%;
                    left: 60px;
                    transform: translateY(-50%);
                    opacity: 0; /* Start hidden */
                    z-index: 2;
                    width: 30%;
                }

                .details .place-box {
                    height: 46px;
                    overflow: hidden;
                }

                .details .place-box .text {
                    height: 26px;
                    width: 160px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .details .title-1,
                .details .title-2 {
                    width:100%;
                }

                .details .title-box-1,
                .details .title-box-2 {
                    margin-top: 2px;
                    height: 50px;
                    overflow: hidden;
                }

                .details .desc {
                    margin-top: 16px;
                    max-width: min(500px, 90vw);
                }

                .pagination {
                    position: absolute;
                    left: 0px;
                    top: 0px;
                    display: inline-flex;
                    align-items: center;
                    gap: 20px;
                }

                .pagination .arrow {
                    z-index: 60;
                    width: 50px;
                    height: 50px;
                    // border-radius: 999px;
                    // border: 2px solid #ffffff55;
                    display: grid;
                    place-items: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    color: white;
                }

                // .pagination .arrow:hover {
                //     background-color: rgba(255,255,255,0.1);
                // }

                .pagination .arrow svg {
                    width: 35px;
                    height: 35px;
                    stroke-width: 1.2;
                    // color: #ffffff99;
                }

                .pagination .progress-sub-container {
                    z-index: 60;
                    width: min(500px, 40vw);
                    height: 50px;
                    display: flex;
                    align-items: center;
                }

                .pagination .progress-sub-background {
                    width: 100%;
                    height: 3px;
                    background-color: #ffffff33;
                }

                .pagination .progress-sub-foreground {
                    height: 3px;
                    background-color: #fff;
                    transition: width 0.8s ease;
                }

                .pagination .slide-numbers {
                    width: 50px;
                    height: 50px;
                    overflow: hidden;
                    z-index: 60;
                    position: relative;
                }

                .pagination .slide-numbers .item {
                    width: 50px;
                    height: 50px;
                    position: absolute;
                    color: white;
                    top: 0;
                    left: 0;
                    display: grid;
                    place-items: center;
                    font-size: 32px;
                    font-weight: bold;
                }

                @media (max-width: 768px) {
                    .details {
                        left: 20px;
                        top: 60%;
                    }

                    .details .title-1,
                    .details .title-2 {
                        font-size: clamp(28px, 10vw, 48px);
                    }

                    .details .desc {
                        font-size: 14px;
                    }

                    .pagination {
                        transform: scale(0.8);
                        transform-origin: left center;
                    }
                }
            `}</style>

            {/* Header Section */}
            {data && (data.title || data.sub_title || data.description) && (
                <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[20px] lg:!pb-[40px]">
                    <div className="text-left max-w-xl">
                        {data.title && (
                            <Typography variant="h2-s" className="mb-2.5 text-[var(--color-grey-60)]">{data.title}</Typography>
                        )}
                        {data.sub_title && (
                            <Typography variant="h2-m" className="mb-2">{data.sub_title}</Typography>
                        )}
                        {data.description && (
                            <Typography variant="body-s" className="text-[var(--color-grey-40)]">{data.description}</Typography>
                        )}
                    </div>
                </div>
            )}

            {/* Desktop Slider */}
            {hasSliderData && (
                <div className="hidden md:block">
                    <div ref={containerRef} className="w-full h-[calc(100vh-90px)] relative overflow-hidden">
                        <div className="indicator"></div>

                        <div id="demo">
                            {SliderData.map((item, index) => (
                                <React.Fragment key={item?.id ?? index}>
                                    {item?.section_media_desktop?.url && (
                                        <div
                                            className="card"
                                            id={`card${index}`}
                                            style={{ backgroundImage: `url(${item.section_media_desktop.url})` }}
                                        />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>

                        {/* Details Even - uses evenSlideData */}
                        {evenSlideData && (
                            <div className="details" id="details-even" style={{ display: isInitialized ? 'block' : 'none' }}>
                                {evenSlideData.logo?.url && (
                                    <div className="place-box">
                                        <div className="text">
                                            <Image src={evenSlideData.logo.url} alt="" width={150} height={50} className="w-full h-full" />
                                        </div>
                                    </div>
                                )}
                                {evenSlideData.title && (
                                    <div className="title-box-1">
                                        <div className="title-1">
                                            <Typography variant="h2-m" className="text-white">{evenSlideData.title}</Typography>
                                        </div>
                                    </div>
                                )}
                                {evenSlideData.description && (
                                    <div className="desc">
                                        <Typography variant="body-s" className="text-[var(--color-grey-5)]">{evenSlideData.description}</Typography>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Details Odd - uses oddSlideData */}
                        {oddSlideData && (
                            <div className="details" id="details-odd" style={{ display: isInitialized ? 'block' : 'none' }}>
                                {oddSlideData.logo?.url && (
                                    <div className="place-box">
                                        <div className="text">
                                            <Image src={oddSlideData.logo.url} alt="" width={50} height={50} className="w-full h-full" />
                                        </div>
                                    </div>
                                )}
                                {oddSlideData.title && (
                                    <div className="title-box-1">
                                        <div className="title-1">
                                            <Typography variant="h2-m" className="text-white">{oddSlideData.title}</Typography>
                                        </div>
                                    </div>
                                )}
                                {oddSlideData.description && (
                                    <div className="desc">
                                        <Typography variant="body-s" className="text-[var(--color-grey-5)]">{oddSlideData.description}</Typography>
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="pagination" id="pagination">
                            <div className="progress-sub-container">
                                <div className="progress-sub-background">
                                    <div className="progress-sub-foreground"></div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="arrow arrow-left" onClick={handlePrev}>
                                    <ArrowLeft className="w-[40px] h-[40px]" />
                                </div>
                                <div className="arrow arrow-right" onClick={handleNext}>
                                    <ArrowRight className="w-[40px] h-[40px]" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Mobile Slider */}
            {hasSliderData && (
                <div className="md:hidden px-4">
                    <div className="w-full h-full">
                        <Swiper
                            modules={[Pagination, FreeMode, Autoplay]}
                            spaceBetween={20}
                            slidesPerView={1}
                            pagination={{
                                el: '.swiper-pagination-custom',
                                clickable: true,
                                type: 'bullets',
                                renderBullet: function (index, className) {
                                    return '<span data-index="' + index + '" class="' + className + '"></span>';
                                },
                            }}
                            loop={true}
                            speed={2000}
                            freeMode={true}
                            autoplay={{
                                delay: 2000,
                                disableOnInteraction: false,
                            }}
                            className="w-full mb-3"
                        >
                            {SliderData.map((item, index) => (
                                <SwiperSlide key={item?.id ?? index}>
                                    <div className="w-full h-full">
                                        {item?.section_media_mobile?.url && (
                                            <div className="image-wrapper">
                                                <Image
                                                    width={400}
                                                    height={300}
                                                    src={item.section_media_mobile.url}
                                                    alt={item?.title || ''}
                                                    className="w-full h-full rounded-xl mb-4"
                                                />
                                            </div>
                                        )}
                                        {item?.description && (
                                            <div className="content_warpper">
                                                <div className="mb-2">
                                                    <Typography variant="body-m" className="">{item.description}</Typography>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        <div className="lg:hidden flex justify-center">
                            <div className="swiper-pagination-custom"></div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default DepotActiveSlider;