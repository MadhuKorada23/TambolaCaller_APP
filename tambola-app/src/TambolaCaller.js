import React, { useState, useRef, useEffect } from "react";
import "./styles.css";

const TambolaCaller = () => {
  const [numbers, setNumbers] = useState(
    Array.from({ length: 90 }, (_, i) => i + 1)
  );
  const [current, setCurrent] = useState(null);
  const [history, setHistory] = useState([]);
  const [isAuto, setIsAuto] = useState(false);
  const [speed, setSpeed] = useState(1000);
  const [showHistory, setShowHistory] = useState(false);

  const intervalRef = useRef(null);

  // 🔊 Speech Function (Fixed)
  const speakNumber = (num) => {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(`Number ${num}`);
    speech.lang = "en-IN";
    window.speechSynthesis.speak(speech);
  };

  const generateNumber = () => {
    if (numbers.length === 0) {
      stopAuto();
      return;
    }

    const index = Math.floor(Math.random() * numbers.length);
    const num = numbers[index];

    setCurrent(num);
    setHistory((prev) => [num, ...prev]);

    const newNums = [...numbers];
    newNums.splice(index, 1);
    setNumbers(newNums);

    speakNumber(num);
  };

  const startAuto = () => {
    if (intervalRef.current) return;
    setIsAuto(true);
    intervalRef.current = setInterval(generateNumber, speed);
  };

  const stopAuto = () => {
    setIsAuto(false);
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const resetGame = () => {
    stopAuto();
    setNumbers(Array.from({ length: 90 }, (_, i) => i + 1));
    setCurrent(null);
    setHistory([]);
  };

  useEffect(() => {
    if (isAuto) {
      stopAuto();
      startAuto();
    }
  }, [speed]);

  return (
    <div className="container">
      {/* LEFT: GRID */}
      <div className="grid">
        {Array.from({ length: 90 }, (_, i) => i + 1).map((num) => (
          <div
            key={num}
            className={`cell ${history.includes(num) ? "called" : ""}`}
          >
            {num}
          </div>
        ))}
      </div>

      {/* RIGHT PANEL */}
      <div className="panel">
        <h1 className="title">Tambola Caller 🎯</h1>
<p style={{ fontSize: "14px", color: "0.7" }}>
  Created by Madhu Korada
</p>

        <div className="current">{current || "--"}</div>

        {/* CONTROLS */}
        <div className="controls">
          <button onClick={generateNumber}>Manual</button>
          <button onClick={startAuto} disabled={isAuto}>
            Auto
          </button>
          <button onClick={stopAuto}>Stop</button>
          <button onClick={() => setShowHistory(true)}>History</button>
          <button onClick={resetGame}>Reset</button>
        </div>

        {/* SPEED */}
        <select onChange={(e) => setSpeed(Number(e.target.value))}>
          <option value={1000}>1 sec</option>
          <option value={1500}>1.5 sec</option>
          <option value={1800}>1.8 sec</option>
          <option value={2000}>2 sec</option>
        </select>
      </div>

      {/* HISTORY MODAL */}
      {showHistory && (
        <div className="modal">
          <div className="modal-content">
            <h2>History</h2>
            <div className="history">
              {history.map((num, i) => (
                <span key={i}>{num}</span>
              ))}
            </div>
            <button onClick={() => setShowHistory(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TambolaCaller;