
import React from 'react';

const LogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 200 173" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g>
            {/* Base Hexagon Shape (acts as a container and border) */}
            <path d="M50 0 L150 0 L200 86.5 L150 173 L50 173 L0 86.5 Z" fill="#1F2937" />
            <path d="M53 3 L147 3 L197 86.5 L147 170 L53 170 L3 86.5 Z" fill="none" stroke="#e5e7eb" strokeWidth="3" />
            <path d="M56 6 L144 6 L194 86.5 L144 167 L56 167 L6 86.5 Z" fill="none" stroke="#111827" strokeWidth="6" />

            {/* Top Orange Section */}
            <path d="M56 6 L144 6 L194 86.5 L6 86.5 Z" fill="#f97316" />
            {/* Bottom Dark Section */}
            <path d="M6 86.5 L194 86.5 L144 167 L56 167 Z" fill="#1F2937" />
            
            {/* Microphone Icon */}
            <g transform="translate(91, 18)">
                <rect x="0" y="0" width="18" height="25" rx="9" fill="#111827" />
                <rect x="-2" y="25" width="22" height="4" fill="#111827" />
                <line x1="9" y1="29" x2="9" y2="34" stroke="#111827" strokeWidth="2" />
                <g stroke="#f97316" strokeWidth="1.2">
                    <line x1="4" y1="4" x2="14" y2="4" />
                    <line x1="4" y1="7" x2="14" y2="7" />
                    <line x1="4" y1="10" x2="14" y2="10" />
                    <line x1="4" y1="13" x2="14" y2="13" />
                    <line x1="4" y1="16" x2="14" y2="16" />
                    <line x1="4" y1="19" x2="14" y2="19" />
                </g>
            </g>

            {/* Text elements */}
            <text x="100" y="70" fontFamily="'Arial Black', Gadget, sans-serif" fontWeight="900" fontSize="18" fill="#111827" textAnchor="middle" letterSpacing="-0.5">
                MESSENGER
            </text>
            <text x="100" y="115" fontFamily="'Arial Black', Gadget, sans-serif" fontWeight="900" fontSize="34" fill="white" textAnchor="middle" letterSpacing="-1">
                STUDIES
            </text>
            <text x="100" y="140" fontFamily="monospace" fontSize="14" fill="white" textAnchor="middle" letterSpacing="4">
                R·A·D·I·O
            </text>

            {/* Decorative elements */}
            <g fill="#f97316">
                <path d="M 80 45 l 2 -4 l 2 4 l -4 2 Z" />
                <path d="M 70 35 l 2 -4 l 2 4 l -4 2 Z" />
                <path d="M 116 45 l 2 -4 l 2 4 l -4 2 Z" />
                <path d="M 126 35 l 2 -4 l 2 4 l -4 2 Z" />
                <g transform="translate(65, 150)">
                    <path d="M0 0 Q 5 -5, 10 0 T 20 0 T 30 0 T 40 0 T 50 0 T 60 0 T 70 0" stroke="#f97316" strokeWidth="1.5" fill="none" />
                    <path d="M0 5 Q 5 0, 10 5 T 20 5 T 30 5 T 40 5 T 50 5 T 60 5 T 70 5" stroke="#f97316" strokeWidth="1.5" fill="none" />
                </g>
            </g>
        </g>
    </svg>
);

export default LogoIcon;
