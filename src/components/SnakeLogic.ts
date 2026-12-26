export type Position = {
    x: number;
    y: number;
};

export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

export const GRID_SIZE = 10;

export const INITIAL_SNAKE: Position[] = [
    { x: 5, y: 5 },
    { x: 4, y: 5 },
    { x: 3, y: 5 },
];

export const INITIAL_DIRECTION: Direction = "RIGHT";

const OPPOSITE_DIRECTION: Record<Direction, Direction> = {
    UP: "DOWN",
    DOWN: "UP",
    LEFT: "RIGHT",
    RIGHT: "LEFT",
};

export function isOppositeDirection(
    next: Direction,
    current: Direction,
): boolean {
    return OPPOSITE_DIRECTION[next] === current;
}

export function getNextHeadPosition(
    head: Position,
    direction: Direction,
): Position {
    switch (direction) {
        case "UP":
            return { x: head.x, y: head.y - 1 };
        case "DOWN":
            return { x: head.x, y: head.y + 1 };
        case "LEFT":
            return { x: head.x - 1, y: head.y };
        case "RIGHT":
            return { x: head.x + 1, y: head.y };
    }
}

export function isOutOfBounds(
    pos: Position,
    size: number = GRID_SIZE,
): boolean {
    return pos.x < 0 || pos.x >= size || pos.y < 0 || pos.y >= size;
}

export function isSamePosition(a: Position, b: Position): boolean {
    return a.x === b.x && a.y === b.y;
}

export function spawnFood(
    snake: Position[],
    size: number = GRID_SIZE,
): Position | null {
    const occupied = new Set(
        snake.map((segment) => `${segment.x},${segment.y}`),
    );
    const freeCells: Position[] = [];

    for (let y = 0; y < size; y += 1) {
        for (let x = 0; x < size; x += 1) {
            if (!occupied.has(`${x},${y}`)) {
                freeCells.push({ x, y });
            }
        }
    }

    if (freeCells.length === 0) {
        return null;
    }

    const randomIndex = Math.floor(Math.random() * freeCells.length);
    return freeCells[randomIndex];
}
