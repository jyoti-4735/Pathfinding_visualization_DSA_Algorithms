export function astar(grid, startNode, endNode) {
    const visitedNodesInOrder = [];
  
    startNode.g = 0;
    startNode.h = heuristic(startNode, endNode);
    startNode.f = startNode.h;
  
    const openSet = [startNode];
  
    while (openSet.length) {
      sortByF(openSet);
      const current = openSet.shift();
  
      if (current.isWall) continue;
      if (current.isVisited) continue;
  
      current.isVisited = true;
      visitedNodesInOrder.push(current);
  
      if (current === endNode) return visitedNodesInOrder;
  
      const neighbors = getNeighbors(current, grid);
  
      for (const neighbor of neighbors) {
        if (neighbor.isWall || neighbor.isVisited) continue;
  
        const tempG = current.g + 1;
  
        if (tempG < neighbor.g) {
          neighbor.g = tempG;
          neighbor.h = heuristic(neighbor, endNode);
          neighbor.f = neighbor.g + neighbor.h;
          neighbor.previous = current;
  
          openSet.push(neighbor);
        }
      }
    }
  
    return visitedNodesInOrder;
  }
  
  function heuristic(a, b) {
    return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
  }
  
  function sortByF(nodes) {
    nodes.sort((a, b) => a.f - b.f);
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
  