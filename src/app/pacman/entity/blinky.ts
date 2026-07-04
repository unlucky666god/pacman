import { Ghost } from "./ghost";
import { RED_GHOST_ANIMS, GHOST_EYES} from "@/app/pacman/entity/spriteMap";
import { map, TILE_SIZE} from "../engine/game";

export class Blinky extends Ghost {
    protected anims = RED_GHOST_ANIMS;
    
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
                this.anims = RED_GHOST_ANIMS; // Возвращаем ему тело
            }
        } else {
            // В обычном состоянии — жестко преследуем пакмана
            this.moveToTarget(pacmanX, pacmanY);
        }
        const mapWidthInPixels = map[0].length * TILE_SIZE;
        if (this.x < 0) {
            this.x = mapWidthInPixels - TILE_SIZE;
        } else if (this.x >= mapWidthInPixels) {
            this.x = 0;
        }
    }
}