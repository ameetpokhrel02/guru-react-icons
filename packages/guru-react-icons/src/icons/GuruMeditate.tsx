import React from "react";

export interface IconProps {
    size?: number;
    color?: string;
}

const GuruMeditate = ({ size = 24, color = "currentColor" }: IconProps) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke={color}
            strokeWidth="2"
        >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c2-4 6-6 8-6s6 2 8 6" />
        </svg>
    );
};

export default GuruMeditate;