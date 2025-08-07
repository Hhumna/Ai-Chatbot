import React, { useState, useEffect, useRef } from 'react';
import style from './AnimatedLogo.module.css';

function AnimatedLogo() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const intervalRef = useRef(null);
    
    const images = [
        '/chatbot.png',
        '/chatbot1.png', 
        '/chatbot2.png'
    ];

    useEffect(() => {
        if (!isHovered) {
            intervalRef.current = setInterval(() => {
                setCurrentImageIndex((prevIndex) => 
                    (prevIndex + 1) % images.length
                );
            }, 3000); // Change image every 3 seconds
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isHovered, images.length]);

    const handleMouseEnter = () => {
        setIsHovered(true);
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
    };

    return (
        <div 
            className={style.logoContainer}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {images.map((image, index) => (
                <img
                    key={index}
                    src={image}
                    alt={`Chatbot ${index + 1}`}
                    className={`${style.logo} ${
                        index === currentImageIndex ? style.active : style.inactive
                    }`}
                />
            ))}
        </div>
    );
}

export { AnimatedLogo }; 