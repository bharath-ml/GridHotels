// This file allows you to configure ESLint according to your project's needs, so that you
// can control the strictness of the linter, the plugins to use, and more.

// For more information about configuring ESLint, visit https://eslint.org/docs/user-guide/configuring/


import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface TiltCard3DProps {
    children: React.ReactNode;
    className?: string;
    intensity?: number;
}

export const TiltCard3D: React.FC<TiltCard3DProps> = ({
    children,
    className = '',
    intensity = 7,
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({
            rotateX: -y * intensity,
            rotateY: x * intensity,
        });
    };

    const handleMouseLeave = () => {
        setTilt({ rotateX: 0, rotateY: 0 });
    };

    return (
        <div style={{ perspective: 1000 }} className="h-full">
            <motion.div
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                animate={{
                    rotateX: tilt.rotateX,
                    rotateY: tilt.rotateY,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                whileHover={{ y: -4 }}
                className={`h-full will-change-transform ${className}`}
            >
                {children}
            </motion.div>
        </div>
    );
};