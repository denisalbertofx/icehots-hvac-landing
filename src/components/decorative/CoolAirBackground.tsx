"use client";

import React from "react";

export const CoolAirBackground = () => {
    // Generar copos de nieve/aire frío
    const snowflakes = Array.from({ length: 35 }, (_, i) => i);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Gradiente de fondo base limpio */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-800" />

            {/* Resplandor sutil desde arriba */}
            <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-cyan-500/5 via-blue-500/3 to-transparent" />

            {/* Copos de nieve cayendo (representan aire frío) */}
            {snowflakes.map((i) => {
                const size = Math.random() * 6 + 3;
                const left = Math.random() * 100;
                const duration = Math.random() * 15 + 12;
                const delay = Math.random() * 8;

                return (
                    <div
                        key={i}
                        className="absolute"
                        style={{
                            left: `${left}%`,
                            top: '-20px',
                            animation: `snowfall ${duration}s linear ${delay}s infinite`,
                        }}
                    >
                        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
                            <g className="text-cyan-200/70">
                                {/* Copo de nieve */}
                                <line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" strokeWidth="1.5" />
                                <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="1.5" />
                                <line x1="5" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="1.5" />
                                <line x1="5" y1="19" x2="19" y2="5" stroke="currentColor" strokeWidth="1.5" />
                                {/* Puntas del copo */}
                                <circle cx="12" cy="2" r="1.5" fill="currentColor" />
                                <circle cx="12" cy="22" r="1.5" fill="currentColor" />
                                <circle cx="2" cy="12" r="1.5" fill="currentColor" />
                                <circle cx="22" cy="12" r="1.5" fill="currentColor" />
                            </g>
                        </svg>
                    </div>
                );
            })}

            {/* Partículas sutiles de escarcha flotante */}
            <div className="absolute inset-0">
                {Array.from({ length: 10 }).map((_, i) => {
                    const size = Math.random() * 2 + 1;
                    const left = Math.random() * 100;
                    const top = Math.random() * 100;
                    const duration = Math.random() * 4 + 3;

                    return (
                        <div
                            key={`frost-${i}`}
                            className="absolute rounded-full bg-cyan-200/30"
                            style={{
                                width: `${size}px`,
                                height: `${size}px`,
                                left: `${left}%`,
                                top: `${top}%`,
                                animation: `twinkle ${duration}s ease-in-out infinite`,
                                animationDelay: `${i * 0.3}s`,
                                boxShadow: '0 0 6px rgba(165, 243, 252, 0.4)',
                            }}
                        />
                    );
                })}
            </div>

            <style jsx>{`
                @keyframes snowfall {
                    0% {
                        transform: translateY(0) translateX(0) rotate(0deg);
                        opacity: 0;
                    }
                    10% {
                        opacity: 0.7;
                    }
                    90% {
                        opacity: 0.6;
                    }
                    100% {
                        transform: translateY(100vh) translateX(25px) rotate(360deg);
                        opacity: 0;
                    }
                }

                @keyframes twinkle {
                    0%, 100% {
                        opacity: 0.2;
                        transform: scale(1);
                    }
                    50% {
                        opacity: 0.8;
                        transform: scale(1.3);
                    }
                }
            `}</style>
        </div>
    );
};
