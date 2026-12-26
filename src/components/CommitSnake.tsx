import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
    type CSSProperties,
    type KeyboardEvent as ReactKeyboardEvent,
    type PointerEvent as ReactPointerEvent,
} from "react";
import { Button } from "react-bootstrap";
import snakeHeadImg from "../assets/snake-head.webp";
import {
    type Direction,
    GRID_SIZE,
    INITIAL_DIRECTION,
    INITIAL_SNAKE,
    type Position,
    getNextHeadPosition,
    isOppositeDirection,
    isOutOfBounds,
    isSamePosition,
    spawnFood,
} from "./SnakeLogic";

type GameStatus = "IDLE" | "RUNNING" | "PAUSED" | "GAME_OVER" | "VICTORY";

type SnakeCellMeta = {
    index: number;
    isHead: boolean;
    connections: Direction[];
    strength: number;
};

const TICK_MS = 160;
const MAX_QUEUED_DIRECTIONS = 2;
const POINTS_PER_COMMIT = 10;
const MIN_SWIPE_DISTANCE = 24;

// L'immagine snake-head.webp guarda verso il basso senza rotazione.
const HEAD_ROTATION: Record<Direction, number> = {
    UP: -90,
    RIGHT: 0,
    DOWN: 90,
    LEFT: 180,
};

const KEY_DIRECTIONS: Record<string, Direction> = {
    arrowup: "UP",
    w: "UP",
    arrowdown: "DOWN",
    s: "DOWN",
    arrowleft: "LEFT",
    a: "LEFT",
    arrowright: "RIGHT",
    d: "RIGHT",
};

function copyInitialSnake(): Position[] {
    return INITIAL_SNAKE.map((segment) => ({ ...segment }));
}

function directionBetween(from: Position, to: Position): Direction | null {
    const dx = to.x - from.x;
    const dy = to.y - from.y;

    if (dx === 1 && dy === 0) return "RIGHT";
    if (dx === -1 && dy === 0) return "LEFT";
    if (dx === 0 && dy === 1) return "DOWN";
    if (dx === 0 && dy === -1) return "UP";

    return null;
}

function getStatusMessage(status: GameStatus): string {
    if (status === "IDLE") return "Premi Start oppure spazio sulla plancia.";
    if (status === "RUNNING") return "Raccogli i commit luminosi.";
    if (status === "PAUSED") return "In pausa. Premi spazio per riprendere.";
    if (status === "GAME_OVER") return "Game over. Premi spazio per rigiocare.";
    return "Hai completato la plancia. Premi spazio per rigiocare.";
}

function getButtonLabel(status: GameStatus): string {
    if (status === "IDLE") return "Start";
    if (status === "RUNNING") return "Pausa";
    if (status === "PAUSED") return "Riprendi";
    return "Rigioca";
}

function CommitSnake() {
    const [snake, setSnake] = useState<Position[]>(copyInitialSnake);
    const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
    const [food, setFood] = useState<Position | null>(() =>
        spawnFood(INITIAL_SNAKE, GRID_SIZE),
    );
    const [score, setScore] = useState(0);
    const [status, setStatus] = useState<GameStatus>("IDLE");
    const [headLoadError, setHeadLoadError] = useState(false);

    const boardRef = useRef<HTMLDivElement>(null);
    const snakeRef = useRef<Position[]>(snake);
    const directionRef = useRef<Direction>(INITIAL_DIRECTION);
    const foodRef = useRef<Position | null>(food);
    const statusRef = useRef<GameStatus>("IDLE");
    const directionQueueRef = useRef<Direction[]>([]);
    const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

    const updateStatus = useCallback((nextStatus: GameStatus) => {
        statusRef.current = nextStatus;
        setStatus(nextStatus);
    }, []);

    const resetGame = useCallback(
        (nextStatus: GameStatus = "RUNNING") => {
            const freshSnake = copyInitialSnake();
            const freshFood = spawnFood(freshSnake, GRID_SIZE);

            snakeRef.current = freshSnake;
            directionRef.current = INITIAL_DIRECTION;
            foodRef.current = freshFood;
            directionQueueRef.current = [];

            setSnake(freshSnake);
            setDirection(INITIAL_DIRECTION);
            setFood(freshFood);
            setScore(0);
            updateStatus(nextStatus);
        },
        [updateStatus],
    );

    const handleMainAction = useCallback(() => {
        boardRef.current?.focus();

        if (statusRef.current === "IDLE" || statusRef.current === "PAUSED") {
            updateStatus("RUNNING");
            return;
        }

        if (statusRef.current === "RUNNING") {
            updateStatus("PAUSED");
            return;
        }

        resetGame("RUNNING");
    }, [resetGame, updateStatus]);

    const queueDirection = useCallback((nextDirection: Direction) => {
        if (statusRef.current !== "RUNNING") return;

        const queue = directionQueueRef.current;
        const referenceDirection =
            queue.length > 0 ? queue[queue.length - 1] : directionRef.current;

        if (
            nextDirection === referenceDirection ||
            isOppositeDirection(nextDirection, referenceDirection) ||
            queue.length >= MAX_QUEUED_DIRECTIONS
        ) {
            return;
        }

        directionQueueRef.current = [...queue, nextDirection];
    }, []);

    const handleBoardKeyDown = useCallback(
        (event: ReactKeyboardEvent<HTMLDivElement>) => {
            if (event.key === " " || event.key === "Enter") {
                event.preventDefault();
                if (!event.repeat) handleMainAction();
                return;
            }

            const nextDirection = KEY_DIRECTIONS[event.key.toLowerCase()];

            if (nextDirection) {
                event.preventDefault();
                queueDirection(nextDirection);
            }
        },
        [handleMainAction, queueDirection],
    );

    const handlePointerDown = useCallback(
        (event: ReactPointerEvent<HTMLDivElement>) => {
            if (event.pointerType === "mouse") return;

            swipeStartRef.current = {
                x: event.clientX,
                y: event.clientY,
            };
        },
        [],
    );

    const handlePointerUp = useCallback(
        (event: ReactPointerEvent<HTMLDivElement>) => {
            const start = swipeStartRef.current;
            swipeStartRef.current = null;

            if (!start || event.pointerType === "mouse") return;

            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;

            if (
                Math.max(Math.abs(dx), Math.abs(dy)) < MIN_SWIPE_DISTANCE
            ) {
                return;
            }

            if (Math.abs(dx) > Math.abs(dy)) {
                queueDirection(dx > 0 ? "RIGHT" : "LEFT");
            } else {
                queueDirection(dy > 0 ? "DOWN" : "UP");
            }
        },
        [queueDirection],
    );

    useEffect(() => {
        if (status !== "RUNNING") return;

        const timer = window.setInterval(() => {
            const currentSnake = snakeRef.current;
            const queue = directionQueueRef.current;
            const nextDirection =
                queue.length > 0 ? queue[0] : directionRef.current;

            if (queue.length > 0) {
                directionQueueRef.current = queue.slice(1);
            }

            const nextHead = getNextHeadPosition(currentSnake[0], nextDirection);

            if (isOutOfBounds(nextHead, GRID_SIZE)) {
                updateStatus("GAME_OVER");
                return;
            }

            const currentFood = foodRef.current;
            const willEat =
                currentFood !== null && isSamePosition(nextHead, currentFood);
            const bodyToCheck = willEat
                ? currentSnake
                : currentSnake.slice(0, -1);

            if (
                bodyToCheck.some((segment) => isSamePosition(segment, nextHead))
            ) {
                updateStatus("GAME_OVER");
                return;
            }

            const nextSnake = willEat
                ? [nextHead, ...currentSnake]
                : [nextHead, ...currentSnake.slice(0, -1)];

            snakeRef.current = nextSnake;
            directionRef.current = nextDirection;
            setSnake(nextSnake);
            setDirection(nextDirection);

            if (!willEat) return;

            setScore((previousScore) => previousScore + POINTS_PER_COMMIT);

            const nextFood = spawnFood(nextSnake, GRID_SIZE);
            foodRef.current = nextFood;
            setFood(nextFood);

            if (nextFood === null) {
                updateStatus("VICTORY");
            }
        }, TICK_MS);

        return () => window.clearInterval(timer);
    }, [status, updateStatus]);

    const snakeMetaByKey = useMemo(() => {
        const map = new Map<string, SnakeCellMeta>();

        snake.forEach((segment, index) => {
            const connections: Direction[] = [];
            const previousSegment = snake[index - 1];
            const nextSegment = snake[index + 1];

            if (previousSegment) {
                const connection = directionBetween(segment, previousSegment);
                if (connection) connections.push(connection);
            }

            if (nextSegment) {
                const connection = directionBetween(segment, nextSegment);
                if (connection) connections.push(connection);
            }

            const fadeProgress =
                snake.length <= 1 ? 0 : index / (snake.length - 1);
            const strength = 1 - fadeProgress * 0.58;

            map.set(`${segment.x},${segment.y}`, {
                index,
                isHead: index === 0,
                connections,
                strength,
            });
        });

        return map;
    }, [snake]);

    const cells = useMemo(
        () =>
            Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => ({
                x: index % GRID_SIZE,
                y: Math.floor(index / GRID_SIZE),
            })),
        [],
    );

    return (
        <div className="game-card">
            <div className="game-card-header">
                <div>
                    <h2 className="game-title">Commit Snake</h2>
                    <p className="game-subtitle">Mini-gioco in TypeScript</p>
                </div>

                <p className="game-score">
                    Punti <strong>{score}</strong>
                </p>
            </div>

            <div
                ref={boardRef}
                className={
                    status === "RUNNING"
                        ? "game-board game-board-running"
                        : "game-board"
                }
                role="group"
                tabIndex={0}
                aria-label="Plancia di Commit Snake"
                aria-describedby="commit-snake-instructions commit-snake-status"
                onKeyDown={handleBoardKeyDown}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={() => {
                    swipeStartRef.current = null;
                }}
            >
                {cells.map(({ x, y }) => {
                    const key = `${x},${y}`;
                    const meta = snakeMetaByKey.get(key);
                    const isFood =
                        food !== null && food.x === x && food.y === y;

                    let cellClassName = "game-cell";

                    if (meta?.isHead) {
                        cellClassName =
                            "game-cell game-cell-snake game-cell-snake-head";

                        if (headLoadError) {
                            cellClassName += " game-cell-snake-fallback";
                        }
                    } else if (meta) {
                        cellClassName = "game-cell game-cell-snake";
                    } else if (isFood) {
                        cellClassName = "game-cell game-cell-food";
                    }

                    const cellStyle = meta
                        ? ({
                            "--snake-strength": meta.strength,
                        } as CSSProperties)
                        : undefined;

                    return (
                        <span
                            key={key}
                            className={cellClassName}
                            style={cellStyle}
                            aria-hidden="true"
                        >
                            {meta?.connections.map((connection) => (
                                <span
                                    key={connection}
                                    className={`snake-connector snake-connector-${connection.toLowerCase()}`}
                                />
                            ))}

                            {meta?.isHead && !headLoadError && (
                                <img
                                    className="snake-head-img"
                                    src={snakeHeadImg}
                                    alt=""
                                    draggable={false}
                                    onError={() => setHeadLoadError(true)}
                                    style={
                                        {
                                            "--snake-head-rotation": `${HEAD_ROTATION[direction]}deg`,
                                        } as CSSProperties
                                    }
                                />
                            )}

                            {!meta && isFood && (
                                <span className="game-food-symbol">+</span>
                            )}
                        </span>
                    );
                })}
            </div>

            <div className="game-card-footer">
                <div>
                    <p
                        id="commit-snake-instructions"
                        className="game-instructions"
                    >
                        Frecce o WASD da PC, swipe da telefono. Spazio per
                        iniziare, mettere in pausa o rigiocare.
                    </p>
                    <p
                        id="commit-snake-status"
                        className="game-status"
                        aria-live="polite"
                    >
                        {getStatusMessage(status)}
                    </p>
                </div>

                <Button
                    type="button"
                    className="game-start-button"
                    onClick={handleMainAction}
                >
                    {getButtonLabel(status)}
                </Button>
            </div>
        </div>
    );
}

export default CommitSnake;