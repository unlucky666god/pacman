'use client';

import { useRef, useEffect } from "react";
import { Game, TILE_SIZE, map } from "./game";

export default function GameCanvas() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        let isMounted = true;
        const canvas = canvasRef.current;
        if(!canvas) return;

        const ctx = canvas.getContext('2d');
        if(!ctx) return;

        const spriteSheet = new Image();
        spriteSheet.src = '/spritesheet.png';

        const game = new Game(ctx, spriteSheet);

        const handleKeyDown = (e: KeyboardEvent) => {
            game.handleInput(e.key);
        };

        window.addEventListener('keydown', handleKeyDown);

        let animationFrameId: number;

        const gameLoop = () => {
            game.update();
            game.draw();

            animationFrameId = requestAnimationFrame(gameLoop);
        }

        spriteSheet.onload = () => {
            if (isMounted) gameLoop();
        }

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('keydown', handleKeyDown);
            isMounted = false;
        };
    }, []);

    return (
        <div className="flex justify-center items-center h-screen bg-black">
            <canvas
                ref={canvasRef}
                width={TILE_SIZE * map[0].length}
                height={TILE_SIZE * map.length}
                className="bg-black"
            />
        </div>
    );
}