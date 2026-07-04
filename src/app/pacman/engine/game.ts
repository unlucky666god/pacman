import { Blinky } from "../entity/blinky";
import { Pacman } from "../entity/pacman";
import { Clyde } from "../entity/clyde";
import { Pinky } from "../entity/pinky";
import { Inky } from "../entity/inky"

export const map = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 3, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 3, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1],
    [1, 1, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 2, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1],
    [2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2],
    [1, 1, 1, 1, 1, 2, 1, 2, 1, 2, 3, 2, 1, 2, 1, 2, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1],
    [1, 1, 2, 2, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 2, 2, 1, 1],
    [1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 1, 1, 2, 1],
    [1, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

export const TILE_SIZE = 28;

export class Game {
    public lives: number = 3;
    public points: number = 0;
    public level: number = 1;
    public frightenedTimer: number = 0;
    private currentMap: number[][] = structuredClone(map);

    private ctx: CanvasRenderingContext2D;
    private spriteSheet: HTMLImageElement;
    private pacman: Pacman;
    private blinky: Blinky;
    private clyde: Clyde;
    private pinky: Pinky;
    private inky: Inky;
    public isGameOver: boolean = false;
    private dots: number = this.countDots();

    constructor(ctx: CanvasRenderingContext2D, spriteSheet: HTMLImageElement) {
        this.ctx = ctx;
        this.spriteSheet = spriteSheet;
        this.pacman = new Pacman(21, 10, this.currentMap);
        this.blinky = new Blinky(10, 11);
        this.clyde = new Clyde(11, 11);
        this.pinky = new Pinky(11, 9);
        this.inky = new Inky(10, 9);
    }

    // Input processing
    public handleInput = (e: string) => {
        switch(e) {
            case 'ArrowUp':    this.pacman.changeDirection(0, -1); break;
            case 'ArrowDown':  this.pacman.changeDirection(0, 1);  break;
            case 'ArrowLeft':  this.pacman.changeDirection(-1, 0); break;
            case 'ArrowRight': this.pacman.changeDirection(1, 0);  break;
        }
    };

    // Main game loop
    public update() {
        if (this.isGameOver) return;

        if(this.dots <= 0) this.newLevel();

        if (!this.pacman.isAlive) {
            this.pacman.update();

            if (this.pacman.deathAnimationFinished) {
                this.extractLive(); // Уменьшаем счетчик жизней на 1
                
                if (this.lives > 0) {
                    this.resetRound(); // Перезапуск позиций сущностей
                } else {
                    this.gameOver(); // Жизней нет — конец игры
                }
            }
            return;
        }
        const eatItem = this.pacman.update();
        this.blinky.update(this.pacman.x, this.pacman.y, this.pacman.dx, this.pacman.dy, this.blinky.x, this.blinky.y);
        this.clyde.update(this.pacman.x, this.pacman.y, this.pacman.dx, this.pacman.dy, this.blinky.x, this.blinky.y);
        this.pinky.update(this.pacman.x, this.pacman.y, this.pacman.dx, this.pacman.dy, this.blinky.x, this.blinky.y);
        this.inky.update(this.pacman.x, this.pacman.y, this.pacman.dx, this.pacman.dy, this.blinky.x, this.blinky.y);

        if(eatItem === "DOT") {
            this.addPoints(10);
            this.dots--;
        } else if(eatItem === "ENERGIZER") {
            this.addPoints(50);
            this.dots--;
            this.frightenedTimer = 420;

            this.blinky.makeFrightened();
            this.pinky.makeFrightened();
            this.inky.makeFrightened();
            this.clyde.makeFrightened();
        }

        this.checkCollisions();
        if(this.frightenedTimer > 0) {
            this.frightenedTimer--;
            if (this.frightenedTimer === 0) {
                this.blinky.makeChase(); // Или makeScatter(), в зависимости от фазы игры
                this.pinky.makeChase();
                this.inky.makeChase();
                this.clyde.makeChase();
            }
        }
    }

    // Collisions mechanics
    private checkCollisions() {
        const ghosts = [this.blinky, this.pinky, this.inky, this.clyde];

        for(const ghost of ghosts) {
            const distance = Math.hypot(this.pacman.x - ghost.x, this.pacman.y - ghost.y);

            if (distance < TILE_SIZE * 0.8) {
                if(ghost.state === "FRIGHTENED") {
                    ghost.state = "EATEN";
                    this.addPoints(200);
                } else if(ghost.state === "CHASE" || ghost.state === "SCATTER") {
                    this.pacman.death();
                }
            }
        }
    }

    // Main display game module
    public draw() {
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
        this.drawMap(this.ctx);
        this.pacman.draw(this.ctx, this.spriteSheet);
        this.blinky.draw(this.ctx, this.spriteSheet);
        this.clyde.draw(this.ctx, this.spriteSheet);
        this.pinky.draw(this.ctx, this.spriteSheet);
        this.inky.draw(this.ctx, this.spriteSheet);
        this.drawUI(this.ctx);
    }

    // Reset round
    private resetRound() {
        this.pacman = new Pacman(21, 19, this.currentMap);
        this.blinky = new Blinky(10, 11);
        this.clyde = new Clyde(11, 11);
        this.pinky = new Pinky(11, 9);
        this.inky = new Inky(10, 9);
        this.frightenedTimer = 0; // Сбрасываем режим паники, если он был активен
    }

    private countDots(): number {
        let dotsCount = 0;
        for(let row = 0; row < this.currentMap.length; row++) {
            for(let col = 0; col < this.currentMap[row].length; col++) {
                if(this.currentMap[row][col] === 2 || this.currentMap[row][col] === 3) {
                    dotsCount++;
                }
            }
        }
        return dotsCount;
    }

    public drawMap(ctx: CanvasRenderingContext2D) {
        const wallColor = '#1A00FF';
        const dotColor = '#FFB8AE';

        ctx.strokeStyle = wallColor;
        ctx.lineWidth = 2;
        ctx.beginPath();

        for(let row = 0; row < this.currentMap.length; row++) {
            for(let col = 0; col < this.currentMap[row].length; col++) {
                const tile = this.currentMap[row][col];
                const x = col * TILE_SIZE;
                const y = row * TILE_SIZE;

                if(tile == 1) {
                    if(row === 0 || this.currentMap[row - 1][col] !== 1) {
                        ctx.moveTo(x, y);
                        ctx.lineTo(x + TILE_SIZE, y);
                    }
                    if(row === this.currentMap.length - 1 || this.currentMap[row + 1][col] !== 1) {
                        ctx.moveTo(x, y + TILE_SIZE);
                        ctx.lineTo(x + TILE_SIZE, y + TILE_SIZE);
                    }
                    if(col === 0 || this.currentMap[row][col - 1] !== 1) {
                        ctx.moveTo(x, y);
                        ctx.lineTo(x, y + TILE_SIZE);
                    }
                    if(col === this.currentMap[row].length - 1 || this.currentMap[row][col + 1] !== 1) {
                        ctx.moveTo(x + TILE_SIZE, y);
                        ctx.lineTo(x + TILE_SIZE, y + TILE_SIZE);
                    }
                }
            }
        }
        ctx.stroke();

        for (let row = 0; row < this.currentMap.length; row++) {
            for (let col = 0; col < this.currentMap[row].length; col++) {
                const tile = this.currentMap[row][col];
                const x = col * TILE_SIZE;
                const y = row * TILE_SIZE;

                if (tile == 2 || tile == 3) {
                    ctx.fillStyle = dotColor;
                    ctx.beginPath();
                    ctx.arc(
                        x + TILE_SIZE / 2,
                        y + TILE_SIZE / 2,
                        tile === 2 ? 3 : 6,
                        0,
                        Math.PI * 2
                    );
                    ctx.fill();
                }
            }
        }
    }

    public drawUI(ctx: CanvasRenderingContext2D) {
        this.ctx.fillStyle = "#FFFFFF";
        this.ctx.font = '18px monospace';
        this.ctx.fillText(`SCORE: ${this.points}`, 15, 20);
        this.ctx.fillText(`LIVES: ${this.lives}`, this.ctx.canvas.width - 325, 20);
        this.ctx.fillText(`LEVEL: ${this.level}`, this.ctx.canvas.width - 110, 20);

        if (this.isGameOver) {
            this.ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
            this.ctx.fillRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);

            this.ctx.fillStyle = "#FF0000";
            this.ctx.font = "bold 32px monospace";
            this.ctx.textAlign = "center";
            this.ctx.textBaseline = "middle";
            this.ctx.fillText("GAME OVER", this.ctx.canvas.width / 2, this.ctx.canvas.height / 2);
        }
    }

    private extractLive() {
        this.lives--;
    }

    private addPoints(points: number) {
        this.points += points;
    }

    private gameOver() {
        this.isGameOver = true;
    }

    private newLevel() {
        this.currentMap = structuredClone(map);
        this.drawMap(this.ctx);
        this.resetRound();
        this.dots = this.countDots();
        this.level++;
        return;
    }
}