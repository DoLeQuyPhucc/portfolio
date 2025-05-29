'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { ChevronUp } from 'lucide-react';
import { useRef, useCallback } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ScrollToTop = () => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const isScrollingRef = useRef(false);

    useGSAP(() => {
        // Initially hide the button
        gsap.set(buttonRef.current, {
            opacity: 0,
            scale: 0,
            pointerEvents: 'none',
        });

        // Show/hide button based on scroll position
        ScrollTrigger.create({
            trigger: 'body',
            start: '30% top',
            end: 'bottom top',
            onEnter: () => {
                gsap.to(buttonRef.current, {
                    opacity: 1,
                    scale: 1,
                    pointerEvents: 'auto',
                    duration: 0.3,
                    ease: 'back.out(1.7)',
                });
            },
            onLeave: () => {
                gsap.to(buttonRef.current, {
                    opacity: 0,
                    scale: 0,
                    pointerEvents: 'none',
                    duration: 0.3,
                    ease: 'back.in(1.7)',
                });
            },
            onEnterBack: () => {
                gsap.to(buttonRef.current, {
                    opacity: 1,
                    scale: 1,
                    pointerEvents: 'auto',
                    duration: 0.3,
                    ease: 'back.out(1.7)',
                });
            },
            onLeaveBack: () => {
                gsap.to(buttonRef.current, {
                    opacity: 0,
                    scale: 0,
                    pointerEvents: 'none',
                    duration: 0.3,
                    ease: 'back.in(1.7)',
                });
            },
        });
    }, []);

    const scrollToTop = useCallback(() => {
        // Prevent multiple rapid clicks
        if (isScrollingRef.current) return;

        isScrollingRef.current = true;

        // Use native smooth scroll behavior
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });

        // Add click animation
        gsap.to(buttonRef.current, {
            scale: 0.9,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut',
            onComplete: () => {
                // Reset scrolling flag after animation completes
                setTimeout(() => {
                    isScrollingRef.current = false;
                }, 500);
            },
        });
    }, []);

    return (
        <button
            ref={buttonRef}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors duration-300 group cursor-pointer"
            aria-label="Scroll to top"
        >
            <ChevronUp className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
        </button>
    );
};

export default ScrollToTop;
