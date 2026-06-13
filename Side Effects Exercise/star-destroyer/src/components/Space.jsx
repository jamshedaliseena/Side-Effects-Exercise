import { useState, useEffect } from "react";
import Star from "./Star";

const STAR_SIZE = 50;

function Space() {
  const [stars, setStars] = useState([]);

  // Create new star
  const createStar = () => {
    const newStar = {
      id: Date.now() + Math.random(),
      position: {
        x: Math.random() * (window.innerWidth - STAR_SIZE),
        y: Math.random() * (window.innerHeight - STAR_SIZE),
      },
    };

    setStars((prevStars) => [...prevStars, newStar]);
  };

  // Destroy star
  const destroyStar = (id) => {
    setStars((prevStars) =>
      prevStars.filter((star) => star.id !== id)
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      createStar();
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space">
      {stars.map((star) => (
        <Star
          key={star.id}
          id={star.id}
          position={star.position}
          destroyStar={destroyStar}
        />
      ))}
    </div>
  );
}

export default Space;