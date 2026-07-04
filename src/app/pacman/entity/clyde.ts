import { YELLOW_GHOST_ANIMS, GHOST_EYES } from "./spriteMap";
import { Ghost } from "./ghost";
import { map, TILE_SIZE } from "../engine/game";

export class Clyde extends Ghost {
    protected anims = YELLOW_GHOST_ANIMS;

    public update(
        pacmanX: number, 
        pacmanY: number, 
        pacmanDx: number, 
        pacmanDy: number,
        blinkyX: number,
        blinkyY: number
    ): void{
        if (this.state === 'FRIGHTENED') {
            // Если испуган или растерян — включаем рандом
            this.moveRandomly();
        } else if(this.state === "EATEN") {
            this.anims = GHOST_EYES;
            this.moveToTarget(10 * TILE_SIZE, 10 * TILE_SIZE);
            if (this.x === 10 * TILE_SIZE && this.y === 10 * TILE_SIZE) {
                this.state = 'CHASE'; // Возрождаем призрака
                this.anims = YELLOW_GHOST_ANIMS; // Возвращаем ему тело
            }
        } else {
            // В обычном состоянии — жестко преследуем пакмана
            const distanceToPacman = Math.sqrt(this.getDistance(this.x, this.y, pacmanX, pacmanY)) / TILE_SIZE;

            if(distanceToPacman > 8) {
                this.moveToTarget(pacmanX, pacmanY);
            } else {
                const scatterTargetX = 0 * TILE_SIZE;
                const scatterTargetY = 21 * TILE_SIZE;

                this.moveToTarget(scatterTargetX, scatterTargetY);
            }
        }

        const mapWidthInPixels = map[0].length * TILE_SIZE;
        if (this.x < 0) {
            this.x = mapWidthInPixels - TILE_SIZE;
        } else if (this.x >= mapWidthInPixels) {
            this.x = 0;
        }
    }
}