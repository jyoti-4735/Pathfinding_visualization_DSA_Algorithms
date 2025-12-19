import "../styles/node.css";

export default function Node({
  row,
  col,
  isStart,
  isEnd,
  isWall,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
}) {
  let className = "node";

  if (isStart) className += " start";
  else if (isEnd) className += " end";
  else if (isWall) className += " wall";

  return (
    <div
      id={`node-${row}-${col}`}   
      className={className}
      onMouseDown={onMouseDown}
      onMouseEnter={onMouseEnter}
      onMouseUp={onMouseUp}
    ></div>
  );
}
