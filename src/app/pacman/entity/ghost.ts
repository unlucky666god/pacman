import { TILE_SIZE, map } from "../engine/game";
import { SpriteFrame, GHOST_EYES } from "./spriteMap";

export type GhostState = 'CHASE' | 'SCATTER' | 'FRIGHTENED' | 'EATEN';

export abstract class Ghost {
    public x: number;
    public y: number;
    public state: GhostState = 'CHASE';

    protected speed: number = 2;
    protected dx: number = 1;
    protected dy: number = 0;

    protected abstract anims: Record<string, SpriteFrame[]>;
    protected currentAnim: SpriteFrame[] = [];
    protected frameIndex: number = 0;
    protected animationTick: number = 0;
    protected animationSpeed: number = 16;

    constructor(startRow: number, startCol: number) {
        this.x = startCol * TILE_SIZE;
        this.y = startRow * TILE_SIZE;
    }

    public abstract update(pacmanX: number, 
        pacmanY: number, 
        pacmanDx: number, 
        pacmanDy: number,
        blinkyX: number,
        blinkyY: number): void;

    protected updateAnimation() {
        let nextAnim = this.anims.RIGHT;

        if (this.dx === 1)  nextAnim = this.anims.RIGHT;
        if (this.dx === -1) nextAnim = this.anims.LEFT;
        if (this.dy === -1) nextAnim = this.anims.UP;
        if (this.dy === 1)  nextAnim = this.anims.DOWN;
        if(this.state === "FRIGHTENED") nextAnim = this.anims.FRIGHTENED;

        if(this.currentAnim !== nextAnim) {
            this.currentAnim = nextAnim;
            this.frameIndex = 0;
            this.animationTick = 0;
        }

        this.animationTick++;
        if(this.animationTick >= this.animationSpeed) {
            this.animationTick = 0;
            this.frameIndex = (this.frameIndex + 1) % this.currentAnim.length;
        }
    }

    public draw(ctx: CanvasRenderingContext2D, spriteSheet: HTMLImageElement) {
        this.updateAnimation();

        const frame = this.currentAnim[this.frameIndex];
        if(!frame) return;

        ctx.drawImage(
            spriteSheet,
            frame.x, frame.y,
            frame.w, frame.h,
            this.x, this.y,
            TILE_SIZE + 5, TILE_SIZE + 5
        )
    }

    protected getDistance(x1: number, y1: number, x2: number, y2: number): number {
        return Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2);
    }

    protected moveToTarget(targetX: number, targetY: number): void {
        if (this.x % TILE_SIZE === 0 && this.y % TILE_SIZE === 0) {
            const currentRow = this.y / TILE_SIZE;
            const currentCol = this.x / TILE_SIZE;

            let currentTargetX = targetX;
            let currentTargetY = targetY;

            if (
                this.state !== 'EATEN' && 
                currentRow >= 9 && currentRow <= 11 && 
                currentCol >= 9 && currentCol <= 11
            ) {
                // Принудительно заставляем его идти к точке над дверью (строка 8, столбец 10)
                currentTargetX = 10 * TILE_SIZE;
                currentTargetY = 8 * TILE_SIZE;
            }

            const directions = [
                { dx: 0, dy: -1 }, // UP
                { dx: -1, dy: 0 }, // LEFT
                { dx: 0, dy: 1 },  // DOWN
                { dx: 1, dy: 0 }   // RIGHT
            ];

            let bestDir = null;
            let minDist = Infinity;

            for (const dir of directions) {
                if (dir.dx === -this.dx && dir.dy === -this.dy) continue;

                const nextRow = currentRow + dir.dy;
                const nextCol = currentCol + dir.dx;

                if (map[nextRow] && map[nextRow][nextCol] === 1) continue;

                const nextX = nextCol * TILE_SIZE;
                const nextY = nextRow * TILE_SIZE;
                const dist = this.getDistance(nextX, nextY, currentTargetX, currentTargetY);

                if (dist < minDist) {
                    minDist = dist;
                    bestDir = dir;
                }
                // Наша фича против бага 2х2: при равенстве сохраняем инерцию
                else if (dist === minDist && bestDir) {
                    if (dir.dx === this.dx && dir.dy === this.dy) {
                        bestDir = dir;
                    }
                }
            }

            if (bestDir) {
                this.dx = bestDir.dx;
                this.dy = bestDir.dy;
            }
        }
        this.x += this.dx * this.speed;
        this.y += this.dy * this.speed;
    }

    protected moveRandomly(): void {
        if (this.x % TILE_SIZE === 0 && this.y % TILE_SIZE === 0) {
            const currentRow = this.y / TILE_SIZE;
            const currentCol = this.x / TILE_SIZE;

            const directions = [
                { dx: 0, dy: -1 },
                { dx: -1, dy: 0 },
                { dx: 0, dy: 1 },
                { dx: 1, dy: 0 }
            ];

            const validDirections = directions.filter(dir => {
                if (dir.dx === -this.dx && dir.dy === -this.dy) return false;
                const nextRow = currentRow + dir.dy;
                const nextCol = currentCol + dir.dx;
                return map[nextRow] && map[nextRow][nextCol] !== 1;
            });

            if (validDirections.length > 0) {
                const chosenDir = validDirections[Math.floor(Math.random() * validDirections.length)];
                this.dx = chosenDir.dx;
                this.dy = chosenDir.dy;
            }
        }
        this.x += this.dx * this.speed;
        this.y += this.dy * this.speed;
    }

    public makeChase() {
        if(this.state != "EATEN") {
            this.state = "CHASE";
        }
    }

    public makeScatter() {
        if(this.state != "EATEN") {
            this.state = "SCATTER";
        }
    }

    public makeFrightened() {
        if(this.state != "EATEN") {
            this.state = "FRIGHTENED";
        }
    }

    public makeEaten() {
        if(this.state === "FRIGHTENED") {
            this.state = "EATEN";
        }
    }
}