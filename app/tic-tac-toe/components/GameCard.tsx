"use client";

import { useState, useEffect } from "react";
import { colors } from "../types";

interface GameCardProps {
    value: string | null;
    finalImage: string;
    onClick: (index: number) => void;
    index: number;
    bgColor?: string;
}

export const GameCard = ({ value, finalImage, onClick, index, bgColor = "default" }: GameCardProps) => {

    const colorHex = colors.find(c => c.name === bgColor)?.value || "#ebc51ae4";

    const [isFlipped, setIsFlipped] = useState(!!value);
    const [currentImage, setCurrentImage] = useState(value ? finalImage : "/tic-tac-toe/backCard.png");

    useEffect(() => {
        if (value && !isFlipped) {
            setIsFlipped(true);

            setTimeout(() => {
                setCurrentImage(finalImage);
            }, 50);
        }
    }, [value, finalImage, isFlipped]);

    return (
        <div
            onClick={() => !isFlipped && onClick(index)}
            className={`w-24 h-32 relative cursor-pointer 
                    transition-all duration-500 [transform-style:preserve-3d] 
                    ${isFlipped ? "[transform:rotateY(180deg)]" : ""}`}
        >
            <div className="absolute inset-0 w-full h-full bg-slate-800 border-[3px] border-slate-600 rounded-lg [backface-visibility:hidden] flex flex-col items-center justify-center shadow-lg">
                <img
                    src="/tic-tac-toe/backCard.png"
                    className="w-full h-full object-cover rounded-lg"
                    alt="Card Back"
                    onError={(e) => {
                        e.currentTarget.style.display = 'none';
                    }}
                />
                <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-bold border-2 border-dashed border-slate-600 rounded-md m-1 pointer-events-none text-xs">
                    ?
                </div>
            </div>

            <div
                className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center rounded-lg shadow-[0_0_20px_rgba(239,68,68,0.4)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
                style={{ backgroundColor: '#450a0a' }}
            >
                <div
                    className="absolute inset-0 animate-pulse"
                    style={{ backgroundColor: colorHex }}
                ></div>

                <img
                    src={currentImage === "/tic-tac-toe/backCard.png" ? finalImage : currentImage}
                    alt="Foreground"
                    className="relative z-10 w-full h-full object-cover"
                />
            </div>
        </div>
    );
};
