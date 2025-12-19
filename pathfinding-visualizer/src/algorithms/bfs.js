export function bfs(grid, startNode, endNode) {
    const queue = [];
    const visitedNodes = [];
  
    startNode.isVisited = true;
    queue.push(startNode);
  
    while (queue.length) {
      const node = queue.shift();
      visitedNodes.push(node);
  
      if (node === endNode) return visitedNodes;
  
      const neighbors = getNeighbors(node, grid);
      for (const neighbor of neighbors) {
        if (neighbor.isVisited || neighbor.isWall) continue;
        neighbor.isVisited = true;
        neighbor.previous = node;
        queue.push(neighbor);
      }
    }
    return visitedNodes;
  }
  
  function getNeighbors(node, grid) {
    const neighbors = [];
    const { row, col } = node;
  
    if (row > 0) neighbors.push(grid[row - 1][col]);
    if (row < grid.length - 1) neighbors.push(grid[row + 1][col]);
    if (col > 0) neighbors.push(grid[row][col - 1]);
    if (col < grid[0].length - 1) neighbors.push(grid[row][col + 1]);
  
    return neighbors;
  }
  
  export function getPath(endNode) {
    const path = [];
    let curr = endNode;
  
    while (curr !== null) {
      path.unshift(curr);
      curr = curr.previous;
    }
    return path;
  }
  
  