const words = [
  "Python", "TensorFlow", "React", "FastAPI", "LSTM", "AWS", "Docker",
  "scikit-learn", "XGBoost", "MongoDB", "WebSockets", "Random Forest", "Flask",
];

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((w, i) => (
          <span className="marquee-item" key={i}>
            {w} <span className="star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
