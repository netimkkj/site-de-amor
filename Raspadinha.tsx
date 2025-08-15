import React, { useRef, useState, useEffect } from "react";
import Button from "../components/Button";

const Raspadinha = () => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [isRaspando, setIsRaspando] = useState(false);
    const [disabled, setDisabled] = useState(true);
    const [_, setPercentage] = useState(0);
    const [totalRaspedArea, setTotalRaspedArea] = useState(0);
    const [totalCanvasArea] = useState(400 * 400);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            const ctx = canvas.getContext("2d");
            if (ctx) {
                ctx.fillStyle = "#f0f0f0";
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }
        }
    }, []);

    const iniciarRaspagem = () => setIsRaspando(true);
    const pararRaspagem = () => setIsRaspando(false);

    const raspar = (x: number, y: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 30, 0, Math.PI * 2);
        ctx.fill();

        setTotalRaspedArea(prev => prev + Math.PI * 30 * 30);
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement, MouseEvent>) => {
        if (!isRaspando || !canvasRef.current) return;
        const rect = canvasRef.current.getBoundingClientRect();
        raspar(e.clientX - rect.left, e.clientY - rect.top);
    };

    const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
        if (!isRaspando || !canvasRef.current) return;
        const rect = canvasRef.current.getBoundingClientRect();
        const touch = e.touches[0];
        raspar(touch.clientX - rect.left, touch.clientY - rect.top);
    };

    useEffect(() => {
        const newPercentage = (totalRaspedArea / totalCanvasArea) * 100;
        setPercentage(Math.min(newPercentage, 100));
        if (newPercentage >= 100) {
            setDisabled(false);
        }
    }, [totalRaspedArea]);

    return (
        <div className="flex min-h-screen items-center justify-center flex-col gap-4">
            <h3 className="font-bold">Raspe o quadrado para descobrir a imagem</h3>
            <div className="relative w-[400px] h-[400px]">
                <img
                    src="https://http.cat/400"
                    alt="Imagem para Raspadinha"
                    className="min-w-full min-h-full object-cover absolute top-0 left-0 -z-10"
                />
                <canvas
                    ref={canvasRef}
                    width={400}
                    height={400}
                    className="absolute top-0 left-0 w-full h-full cursor-pointer touch-none"
                    onMouseDown={iniciarRaspagem}
                    onMouseUp={pararRaspagem}
                    onMouseMove={handleMouseMove}
                    onTouchStart={(e) => { e.preventDefault(); iniciarRaspagem(); }}
                    onTouchEnd={(e) => { e.preventDefault(); pararRaspagem(); }}
                    onTouchMove={(e) => { e.preventDefault(); handleTouchMove(e); }}
                />
            </div>
            <Button disabled={disabled} to="/">Próximo</Button>
        </div>
    );
};

export default Raspadinha;
