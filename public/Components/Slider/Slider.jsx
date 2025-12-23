import styles from "./Slider.module.css"

import React, { useState, useEffect } from "react";
import Slide1 from "./Slides/Slide1";
import Slide2 from "./Slides/Slide2";
import Slide3 from "./Slides/Slide3";

const slides = [<Slide1 />, <Slide2 />, <Slide3 />];
function Slider() {
    const [current, setCurrent] = useState(0);
    const nextSlide = () => setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));
    const prevSlide = () => setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1));
    useEffect(() => {
        const timer = setInterval(nextSlide, 7000);
        return () => clearInterval(timer);
    }, [current]);
    return (
        <div
            style={{
                position: "relative",
                width: "1920px",
                height: "995px",
                overflow: "hidden",
            }}
        >
            <div
                style={{
                    display: "flex",
                    width: `${100 * slides.length}%`,
                    transition: "transform 0.7s cubic-bezier(0.55,0,0.1,1)",
                    transform: `translateX(-${current * (100 / slides.length)}%)`,
                }}
            >
                {slides.map((el, idx) => (
                    <div
                        key={idx}
                        style={{
                            width: `${100 / slides.length}%`,
                            flexShrink: 0,
                            height: "995px",
                        }}
                    >
                        {el}
                    </div>
                ))}
            </div>
            <button
                onClick={prevSlide}
                style={{
                    position: "absolute",
                    left: 0,
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 2,
                    background: "rgba(0,0,0,0.5)",
                    color: "#fff",
                    border: "none",
                    fontSize: "2rem",
                    padding: "10px 20px",
                    cursor: "pointer",
                }}
            >
                ←
            </button>
            <button
                onClick={nextSlide}
                style={{
                    position: "absolute",
                    right: 0,
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 2,
                    background: "rgba(0,0,0,0.5)",
                    color: "#fff",
                    border: "none",
                    fontSize: "2rem",
                    padding: "10px 20px",
                    cursor: "pointer",
                }}
            >
                →
            </button>
        </div>
    );
}
export default Slider;