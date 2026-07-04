import { TILE_SIZE } from "../engine/game";
import { Ghost } from "./ghost";
import { PINK_GHOST_ANIMS, GHOST_EYES} from "@/app/pacman/entity/spriteMap";
import { map } from "../engine/game";

export class Pinky extends Ghost {
    protected anims = PINK_GHOST_ANIMS;

    public update(
        pacmanX: number, 
        pacmanY: number, 
        pacmanDx: number, 
        pacmanDy: number,
        blinkyX: number,
        blinkyY: number
    ): void {
        if (this.state === 'FRIGHTENED') {
            // Если испуган или растерян — включаем рандом
            this.moveRandomly();
        } else if(this.state === "EATEN") {
            this.anims = GHOST_EYES;
            this.moveToTarget(10 * TILE_SIZE, 10 * TILE_SIZE);
            if (this.x === 10 * TILE_SIZE && this.y === 10 * TILE_SIZE) {
                this.state = 'CHASE'; // Возрождаем призрака
                this.anims = PINK_GHOST_ANIMS; // Возвращаем ему тело
            }
        } else {
            // В обычном состоянии — жестко преследуем пакмана
            const targetX = pacmanX + pacmanDx * TILE_SIZE * 4;
            const targetY = pacmanY + pacmanDy * TILE_SIZE * 4;
            this.moveToTarget(targetX, targetY);
        }
        const mapWidthInPixels = map[0].length * TILE_SIZE;
        if (this.x < 0) {
            this.x = mapWidthInPixels - TILE_SIZE;
        } else if (this.x >= mapWidthInPixels) {
            this.x = 0;
        }
    }
}