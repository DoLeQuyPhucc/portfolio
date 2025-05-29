'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React, { useRef, useEffect } from 'react';

gsap.registerPlugin(useGSAP);

const Preloader = () => {
    const preloaderRef = useRef<HTMLDivElement>(null);
    const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);

    // Tạo hiệu ứng pixel disintegration cho canvas - phiên bản tối ưu
    const createPixelEffect = (canvas: HTMLCanvasElement, delay: number) => {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const width = canvas.width;
        const height = canvas.height;
        const particles: any[] = [];

        // Tạo particles từ canvas - tăng kích thước pixel và giảm số lượng
        const pixelSize = 10; // Tăng kích thước pixel
        const density = 4; // Chỉ tạo 1 pixel cho mỗi 4x4 ô

        for (let x = 0; x < width; x += pixelSize * density) {
            for (let y = 0; y < height; y += pixelSize * density) {
                // Thêm một chút ngẫu nhiên để không tạo quá nhiều particles
                if (Math.random() < 0.7) {
                    particles.push({
                        x: x,
                        y: y,
                        vx: (Math.random() - 0.5) * 10,
                        vy: (Math.random() - 0.5) * 10,
                        size: pixelSize + Math.random() * pixelSize,
                        life: 1,
                        decay: Math.random() * 0.03 + 0.02,
                    });
                }
            }
        }

        // Fill canvas với màu đen ban đầu
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, width, height);

        let animationId: number;
        let lastTime = 0;

        // Animation function với throttling
        const animate = (timestamp: number) => {
            // Throttle to 30fps
            if (timestamp - lastTime < 33) {
                animationId = requestAnimationFrame(animate);
                return;
            }

            lastTime = timestamp;
            ctx.clearRect(0, 0, width, height);

            let isAnimating = false;
            particles.forEach((particle) => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.life -= particle.decay;

                if (particle.life > 0) {
                    isAnimating = true;
                    ctx.globalAlpha = particle.life;
                    ctx.fillStyle = '#000000';
                    ctx.fillRect(
                        particle.x,
                        particle.y,
                        particle.size,
                        particle.size,
                    );
                }
            });

            if (isAnimating) {
                animationId = requestAnimationFrame(animate);
            } else {
                cancelAnimationFrame(animationId);
            }
        };

        // Start animation after delay
        setTimeout(() => {
            animationId = requestAnimationFrame(animate);
        }, delay);
    };

    useEffect(() => {
        // Setup canvas dimensions
        canvasRefs.current.forEach((canvas, index) => {
            if (canvas) {
                const rect = canvas.getBoundingClientRect();
                canvas.width = rect.width;
                canvas.height = rect.height;
            }
        });

        // Cleanup function
        return () => {
            // Ensure any animation frames are canceled when component unmounts
            canvasRefs.current.forEach((canvas) => {
                if (canvas) {
                    const ctx = canvas.getContext('2d');
                    if (ctx) {
                        ctx.clearRect(0, 0, canvas.width, canvas.height);
                    }
                }
            });
        };
    }, []);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                defaults: {
                    ease: 'power1.inOut',
                },
            });

            // Animation cho text
            tl.to('.name-text span', {
                y: 0,
                stagger: 0.05,
                duration: 0.2,
            });

            // Animation cho thanh và canvas particles
            tl.to('.preloader-item', {
                delay: 1,
                y: '100%',
                duration: 0.5,
                stagger: 0.1,
                onStart: function () {
                    // Trigger pixel effects for each canvas - stagger more for performance
                    canvasRefs.current.forEach((canvas, index) => {
                        if (canvas && index % 2 === 0) {
                            // Chỉ áp dụng hiệu ứng cho mỗi thanh thứ 2
                            createPixelEffect(canvas, index * 50);
                        }
                    });
                },
            })
                .to('.name-text span', { autoAlpha: 0 }, '<0.5')
                .to(
                    preloaderRef.current,
                    {
                        autoAlpha: 0,
                    },
                    '<1',
                );
        },
        { scope: preloaderRef },
    );

    return (
        <div className="fixed inset-0 z-[6] flex" ref={preloaderRef}>
            {Array.from({ length: 10 }, (_, index) => (
                <div
                    key={index}
                    className="relative h-full w-[10%] overflow-hidden"
                >
                    <div className="preloader-item absolute inset-0 bg-black"></div>
                    <canvas
                        ref={(el) => {
                            canvasRefs.current[index] = el;
                        }}
                        className="absolute inset-0 w-full h-full pointer-events-none"
                        style={{ zIndex: 1 }}
                    />
                </div>
            ))}

            <p className="name-text flex text-[20vw] lg:text-[200px] font-anton text-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 leading-none overflow-hidden z-10">
                <span className="inline-block translate-y-full">P</span>
                <span className="inline-block translate-y-full">O</span>
                <span className="inline-block translate-y-full">R</span>
                <span className="inline-block translate-y-full">T</span>
                <span className="inline-block translate-y-full">F</span>
                <span className="inline-block translate-y-full">O</span>
                <span className="inline-block translate-y-full">L</span>
                <span className="inline-block translate-y-full">I</span>
                <span className="inline-block translate-y-full">O</span>
            </p>
        </div>
    );
};

export default Preloader;
