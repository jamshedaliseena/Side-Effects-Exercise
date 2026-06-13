import { useEffect, useRef } from "react";

function Star({ id, position, destroyStar }) {
  const starRef = useRef(null);

  useEffect(() => {
    if (starRef.current) {
      starRef.current.focus();
    }
  }, []);

  return (
    <div
      ref={starRef}
      tabIndex="0"
      className="star"
      onClick={() => destroyStar(id)}
      style={{
        left: position.x,
        top: position.y,
      }}
    >
      ⭐
    </div>
  );
}

export default Star;