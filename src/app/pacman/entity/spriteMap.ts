export interface SpriteFrame {
    x: number;
    y: number;
    w: number;
    h: number;
}

export const PACMAN_ANIMS: Record<string, SpriteFrame[]> = {
    LEFT: [
        { x: 0, y: 0, w: 20, h: 20},
        { x: 20, y: 0, w: 20, h: 20},
        { x: 40, y: 0, w: 20, h: 20}
    ],
    RIGHT: [
        { x: 0, y: 20, w: 20, h: 20},
        { x: 20, y: 20, w: 20, h: 20},
        { x: 40, y: 0, w: 20, h: 20}
    ],
    UP: [
        { x: 0, y: 40, w: 20, h: 20},
        { x: 20, y: 40, w: 20, h: 20},
        { x: 40, y: 0, w: 20, h: 20}
    ],
    DOWN: [
        { x: 0, y: 60, w: 20, h: 20},
        { x: 20, y: 60, w: 20, h: 20},
        { x: 40, y: 0, w: 20, h: 20}
    ],
    DIE: [
        { x: 0, y: 280, w: 20, h: 20},
        { x: 20, y: 280, w: 20, h: 20},
        { x: 60, y: 380, w: 20, h: 20},
        { x: 80, y: 380, w: 20, h: 20},
        { x: 100, y: 380, w: 20, h: 20},
        { x: 120, y: 380, w: 20, h: 20},
        { x: 140, y: 380, w: 20, h: 20},
        { x: 160, y: 380, w: 20, h: 20},
        { x: 180, y: 380, w: 20, h: 20},
        { x: 200, y: 380, w: 20, h: 20},
        { x: 220, y: 380, w: 20, h: 20}
    ]
}

export const RED_GHOST_ANIMS: Record<string, SpriteFrame[]> = {
    UP: [
        { x: 0, y: 80, w: 20, h: 20},
        { x: 20, y: 80, w: 20, h: 20}
    ],
    DOWN: [
        { x: 40, y: 80, w: 20, h: 20},
        { x: 60, y: 80, w: 20, h: 20}
    ],
    LEFT: [
        { x: 80, y: 80, w: 20, h: 20},
        { x: 100, y: 80, w: 20, h: 20}
    ],
    RIGHT: [
        { x: 120, y: 80, w: 20, h: 20},
        { x: 140, y: 80, w: 20, h: 20}
    ],
    FRIGHTENED: [
        { x: 0, y: 160, w: 20, h: 20},
        { x: 20, y: 160, w: 20, h: 20},
        { x: 40, y: 160, w: 20, h: 20},
        { x: 60, y: 160, w: 20, h: 20}
    ]
}

export const PINK_GHOST_ANIMS: Record<string, SpriteFrame[]> = {
    UP: [
        { x: 0, y: 100, w: 20, h: 20},
        { x: 20, y: 100, w: 20, h: 20}
    ],
    DOWN: [
        { x: 40, y: 100, w: 20, h: 20},
        { x: 60, y: 100, w: 20, h: 20}
    ],
    LEFT: [
        { x: 80, y: 100, w: 20, h: 20},
        { x: 100, y: 100, w: 20, h: 20}
    ],
    RIGHT: [
        { x: 120, y: 100, w: 20, h: 20},
        { x: 140, y: 100, w: 20, h: 20}
    ],
    FRIGHTENED: [
        { x: 0, y: 160, w: 20, h: 20},
        { x: 20, y: 160, w: 20, h: 20},
        { x: 40, y: 160, w: 20, h: 20},
        { x: 60, y: 160, w: 20, h: 20}
    ]
}

export const BLUE_GHOST_ANIMS: Record<string, SpriteFrame[]> = {
    UP: [
        { x: 0, y: 120, w: 20, h: 20},
        { x: 20, y: 120, w: 20, h: 20}
    ],
    DOWN: [
        { x: 40, y: 120, w: 20, h: 20},
        { x: 60, y: 120, w: 20, h: 20}
    ],
    LEFT: [
        { x: 80, y: 120, w: 20, h: 20},
        { x: 100, y: 120, w: 20, h: 20}
    ],
    RIGHT: [
        { x: 120, y: 120, w: 20, h: 20},
        { x: 140, y: 120, w: 20, h: 20}
    ],
    FRIGHTENED: [
        { x: 0, y: 160, w: 20, h: 20},
        { x: 20, y: 160, w: 20, h: 20},
        { x: 40, y: 160, w: 20, h: 20},
        { x: 60, y: 160, w: 20, h: 20}
    ]
}

export const YELLOW_GHOST_ANIMS: Record<string, SpriteFrame[]> = {
    UP: [
        { x: 0, y: 140, w: 20, h: 20},
        { x: 20, y: 140, w: 20, h: 20}
    ],
    DOWN: [
        { x: 40, y: 140, w: 20, h: 20},
        { x: 60, y: 140, w: 20, h: 20}
    ],
    LEFT: [
        { x: 80, y: 140, w: 20, h: 20},
        { x: 100, y: 140, w: 20, h: 20}
    ],
    RIGHT: [
        { x: 120, y: 140, w: 20, h: 20},
        { x: 140, y: 140, w: 20, h: 20}
    ],
    FRIGHTENED: [
        { x: 0, y: 160, w: 20, h: 20},
        { x: 20, y: 160, w: 20, h: 20},
        { x: 40, y: 160, w: 20, h: 20},
        { x: 60, y: 160, w: 20, h: 20}
    ]
}

export const GHOST_EYES: Record<string, SpriteFrame[]> = {
    UP: [
        { x: 0, y: 200, w: 20, h: 20},
    ],
    DOWN: [
        { x: 20, y: 200, w: 20, h: 20},
    ],
    LEFT: [
        { x: 40, y: 200, w: 20, h: 20},
    ],
    RIGHT: [
        { x: 60, y: 200, w: 20, h: 20},
    ],
}