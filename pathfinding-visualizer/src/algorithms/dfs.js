export function dfs(grid, startNode, endNode) {
    const visitedNodes = [];
    dfsHelper(startNode, endNode, grid, visitedNodes);
    return visitedNodes;
  }
  
  function dfsHelper(node, endNode, grid, visitedNodes) {
    if (!node || node.isWall || node.isVisited) return false;
  
    node.isVisited = true;
    visitedNodes.push(node);
  
    if (node === endNode) return true;
  
    const neighbors = getNeighbors(node, grid);
  
    for (const neighbor of neighbors) {
      if (!neighbor.isVisited && !neighbor.isWall) {
        const found = dfsHelper(neighbor, endNode, grid, visitedNodes);
        if (found) {
          neighbor.previous = node; // ✅ set only when path is valid
          return true;
        }
      }
    }
    return false;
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
  