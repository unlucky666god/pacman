// app/pacman/entity/pacman.ts
import { TILE_SIZE } from "../engine/game";
import { SpriteFrame, PACMAN_ANIMS } from "./spriteMap";

export class Pacman {
    public x: number;
    public y: number;
    private speed: number = 2;
    public isAlive: boolean = true;
    public deathAnimationFinished: boolean = false;

    public dx: number = 0;
    public dy: number = 0;

    private nextDx: number = 0;
    private nextDy: number = 0;

    /* Анимации */
    private currentAnim: SpriteFrame[] = PACMAN_ANIMS.RIGHT;
    private frameIndex: number = 0;
    private animationTick: number = 0;
    private animationSpeed: number = 2;
    private chewTimer: number = 0;

    private map: number[][];

    constructor(startRow: number, startCol: number, currentMap: number[][]) {
        this.x = startCol * TILE_SIZE;
        this.y = startRow * TILE_SIZE;
        this.map = currentMap;
    }

    public changeDirection(dx: number, dy: number) {
        this.nextDx = dx;
        this.nextDy = dy;

        if ((dx !== 0 && dx === -this.dx) || (dy !== 0 && dy === -this.dy)) {
            this.dx = dx;
            this.dy = dy;
        }
    }

    public setAnimation(newAnim: SpriteFrame[]) {
        if (this.currentAnim === newAnim) return;
        
        this.currentAnim = newAnim;
        this.frameIndex = 0;
        this.animationTick = 0;
    }

    private Animation() {
        if(!this.isAlive) {
            this.setAnimation(PACMAN_ANIMS.DIE);
            
            this.animationTick++;
            if(this.animationTick >= this.animationSpeed) {
                this.animationTick = 0;

                if(this.frameIndex < this.currentAnim.length - 1) {
                    this.frameIndex++;
                } else {
                    this.deathAnimationFinished = true;
                }
            }
            return;
        }

        if (this.dx === 1)  this.setAnimation(PACMAN_ANIMS.RIGHT);
        if (this.dx === -1) this.setAnimation(PACMAN_ANIMS.LEFT);
        if (this.dy === -1) this.setAnimation(PACMAN_ANIMS.UP);
        if (this.dy === 1)  this.setAnimation(PACMAN_ANIMS.DOWN);

        if (this.chewTimer === 0) {
            this.frameIndex = 0;
            return;
        }

        this.animationTick++;
        if (this.animationTick >= this.animationSpeed) {
            this.animationTick = 0;
            this.frameIndex = (this.frameIndex + 1) % this.currentAnim.length;
        }
    }

    public update(currentMap?: number[][]) {
        if(!this.isAlive) {
            this.Animation();
            return null;
        }
        
        if(this.isCentered()) {
            const r = this.currentRow;
            const c = this.currentCol;
            if(this.map[r + this.nextDy]?.[c + this.nextDx] !== 1) {
                this.dx = this.nextDx;
                this.dy = this.nextDy;
            }
            else if(this.map[r + this.dy]?.[c + this.dx] === 1) {
                this.dx = 0;
                this.dy = 0;
            }
        }

        this.Animation();

        this.x += this.dx * this.speed;
        this.y += this.dy * this.speed;

        const eatItem = this.eat();
        if(eatItem === "DOT" || eatItem === "ENERGIZER") {
            this.chewTimer = 14;
        }

        if (this.chewTimer > 0) {
            this.chewTimer--;
        }

        const mapWidthInPixels = this.map[0].length * TILE_SIZE;
        if (this.x < 0) {
            this.x = mapWidthInPixels - TILE_SIZE;
        } else if (this.x >= mapWidthInPixels) {
            this.x = 0;
        }

        return eatItem;
    }

    public draw(ctx: CanvasRenderingContext2D, spriteSheet: HTMLImageElement) {
        // Достаем текущий кадр из массива анимации
        const frame = this.currentAnim[this.frameIndex];
        
        if (!frame) return; // Страховка от вылета

        ctx.drawImage(
            spriteSheet,
            frame.x, frame.y, // Берём координаты ИМЕННО текущего кадра
            frame.w, frame.h, // Берём размеры кадра из атласа
            this.x, this.y,
            TILE_SIZE + 5, TILE_SIZE + 5
        );
    }

    private eat(): string | null | undefined {
        const r = this.currentRow;
        const c = this.currentCol;

        if (this.map[r] && this.map[r][c] !== undefined) {
            if (this.map[r][c] === 2) {
                this.map[r][c] = 0;
                return "DOT";
            } 
            else if (this.map[r][c] === 3) {
                this.map[r][c] = 0;
                return "ENERGIZER";
            }
        }
    }

    public death() {
        this.isAlive = false;
        this.setAnimation(PACMAN_ANIMS.DIE);

    }

    get currentRow(): number {
        return Math.floor((this.y + TILE_SIZE / 2) / TILE_SIZE);
    }

    get currentCol(): number {
        return Math.floor((this.x + TILE_SIZE / 2) / TILE_SIZE);
    }

    private isCentered(): boolean {
        return this.x % TILE_SIZE === 0 && this.y % TILE_SIZE === 0;
    }
}