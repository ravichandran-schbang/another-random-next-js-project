'use client'

import { useEffect, useState } from 'react'
import Lenis from 'lenis'

export const useLenis = (): Lenis | null => {
    // 👇 explicitly type state as Lenis | null
    const [lenis, setLenis] = useState<Lenis | null>(null)

    useEffect(() => {
        const lenisInstance = new Lenis({
            duration: 1.2,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
            infinite: false,
        })

        setLenis(lenisInstance) // ✅ now valid

        function raf(time: number) {
            lenisInstance.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)

        return () => {
            lenisInstance.destroy()
            setLenis(null)
        }
    }, [])

    return lenis
}
