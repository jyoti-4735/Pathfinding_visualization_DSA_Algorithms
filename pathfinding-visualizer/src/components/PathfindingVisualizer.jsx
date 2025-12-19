import { useEffect, useState } from "react";
import Node from "./Node";
import "../styles/visualizer.css";

import { bfs, getPath } from "../algorithms/bfs";
import { dfs } from "../algorithms/dfs";
import { dijkstra, getShortestPath } from "../algorithms/dijkstra";
import { astar } from "../algorithms/astar";

const ROWS = 30 ;
const COLS = 60;
const START_ROW = 15;
const START_COL = 7;
const END_ROW = 15;
const END_COL = 33;



export default function PathfindingVisualizer() {
    const [grid, setGrid] = useState([]);
    const [mouseDown, setMouseDown] = useState(false);
    const [algorithm, setAlgorithm] = useState("bfs");
    const [speed, setSpeed] = useState(10);

    useEffect(() => {
        setGrid(createGrid());
    }, []);

    // ---------------- MOUSE HANDLERS ----------------
    function handleMouseDown(row, col) {
        setGrid(toggleWall(grid, row, col));
        setMouseDown(true);
    }

    function handleMouseEnter(row, col) {
        if (!mouseDown) return;
        setGrid(toggleWall(grid, row, col));
    }

    function handleMouseUp() {
        setMouseDown(false);
    }

    // ---------------- VISUALIZE ----------------
    function visualize() {
        const freshGrid = resetGrid(grid);
        setGrid(freshGrid);

        const start = freshGrid[START_ROW][START_COL];
        const end = freshGrid[END_ROW][END_COL];

        let visited = [];
        let path = [];

        if (algorithm === "bfs") {
            visited = bfs(freshGrid, start, end);
            path = getPath(end);
        }

        if (algorithm === "dfs") {
            visited = dfs(freshGrid, start, end);
            path = getPath(end);
        }

        if (algorithm === "dijkstra") {
            start.distance = 0;
            visited = dijkstra(freshGrid, start, end);
            path = getShortestPath(end);
        }

        if (algorithm === "astar") {
            visited = astar(freshGrid, start, end);
            path = getShortestPath(end);
        }

        animate(visited, path);
    }

    // ---------------- ANIMATION ----------------
    function animate(visited, path) {
        for (let i = 0; i < visited.length; i++) {
            setTimeout(() => {
                const node = visited[i];
                if (!node.isStart && !node.isEnd) {
                    document.getElementById(
                        `node-${node.row}-${node.col}`
                    ).className = "node visited";
                }
            }, speed * i);
        }

        setTimeout(() => {
            animatePath(path);
        }, speed * visited.length);
    }

    function animatePath(path) {
        for (let i = 0; i < path.length; i++) {
            setTimeout(() => {
                const node = path[i];
                if (!node.isStart && !node.isEnd) {
                    document.getElementById(
                        `node-${node.row}-${node.col}`
                    ).className = "node path";
                }
            }, 40 * i);
        }
    }


    function clearVisuals() {
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                const node = document.getElementById(`node-${r}-${c}`);
                if (!node) continue;

                if (node.classList.contains("start")) {
                    node.className = "node start";
                } else if (node.classList.contains("end")) {
                    node.className = "node end";
                } else {
                    node.className = "node";
                }
            }
        }
    }


    // ---------------- CLEAR WALLS ONLY ----------------
    function clearWalls() {
        const newGrid = grid.map(row =>
            row.map(node => ({
                ...node,
                isWall: false,
            }))
        );
        setGrid(newGrid);
    }

    // ---------------- REFRESH GRID ----------------
    function refreshGrid() {
        clearVisuals();

        setGrid(prev =>
            prev.map(row =>
                row.map(node => ({
                    ...node,
                    isWall: false,
                    isVisited: false,
                    previous: null,
                    distance: Infinity,
                    g: Infinity,
                    h: 0,
                    f: Infinity,
                }))
            )
        );
    }



    // ---------------- RENDER ----------------
    return (
        <div className="app-container">
            {/* HEADER */}
            <div className="header">
                <h1>Pathfinding Visualizer</h1>
            </div>

            {/* TOOLBAR */}
            <div className="toolbar">
                <select
                    className="select"
                    value={algorithm}
                    onChange={(e) => setAlgorithm(e.target.value)}
                >
                    <option value="bfs">Breadth First Search</option>
                    <option value="dfs">Depth First Search</option>
                    <option value="dijkstra">Dijkstra</option>
                    <option value="astar">A*</option>
                </select>


                <label>Speed</label>
                <input
                    type="range"
                    min="5"
                    max="40"
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                />

                <button onClick={visualize}>Visualize</button>
                <button className="secondary" onClick={clearVisuals}>
                    Clear Path
                </button>
                <button className="secondary" onClick={refreshGrid}>
                    Refresh Grid
                </button>
            </div>

            {/* GRID */}
            <div className="grid-wrapper">
                <div className="grid">
                    {grid.map((row, r) =>
                        row.map((node, c) => (
                            <Node
                                key={`${r}-${c}`}
                                {...node}
                                onMouseDown={() => handleMouseDown(r, c)}
                                onMouseEnter={() => handleMouseEnter(r, c)}
                                onMouseUp={handleMouseUp}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

// ---------------- HELPERS ----------------
function createGrid() {
    const grid = [];
    for (let r = 0; r < ROWS; r++) {
        const row = [];
        for (let c = 0; c < COLS; c++) {
            row.push({
                row: r,
                col: c,
                isStart: r === START_ROW && c === START_COL,
                isEnd: r === END_ROW && c === END_COL,
                isWall: false,
                isVisited: false,
                distance: Infinity,
                previous: null,
                g: Infinity,
                h: 0,
                f: Infinity,
            });
        }
        grid.push(row);
    }
    return grid;
}

function toggleWall(grid, row, col) {
    const newGrid = grid.map(r => r.map(n => ({ ...n })));
    const node = newGrid[row][col];
    if (!node.isStart && !node.isEnd) node.isWall = !node.isWall;
    return newGrid;
}

function resetGrid(grid) {
    return grid.map(row =>
        row.map(node => ({
            ...node,
            isVisited: false,
            previous: null,
            distance: Infinity,
            g: Infinity,
            h: 0,
            f: Infinity,
        }))
    );
}
