import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

let restoredLogged = false;

function App() {
  const [seconds, setSeconds] = useState(() => {
    const saved = localStorage.getItem('stopwatch');
    if (saved) {
      const data = JSON.parse(saved);
      if (!restoredLogged) {
        console.log(`Przywrócono: ${data.seconds} s, okrążeń: ${data.laps.length}`);
        restoredLogged = true;
      }
      return data.seconds;
    }
    return 0;
  });

  const [laps, setLaps] = useState(() => {
    const saved = localStorage.getItem('stopwatch');
    if (saved) {
      return JSON.parse(saved).laps;
    }
    return [];
  });

  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
    localStorage.setItem('stopwatch', JSON.stringify({ seconds, laps }));
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
    console.log([]);
    localStorage.setItem('stopwatch', JSON.stringify({ seconds: 0, laps: [] }));
  };

  const handleLap = () => {
    const newLaps = [...laps, seconds];
    setLaps(newLaps);
    console.log(newLaps);
    localStorage.setItem('stopwatch', JSON.stringify({ seconds, laps: newLaps }));
  };

  const handleClearMemory = () => {
    localStorage.removeItem('stopwatch');
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
    console.log('Pamięć wyczyszczona');
  };

  return (
    <div className="container mt-4">
      <h2>Stoper</h2>
      <h1>{seconds} s</h1>

      <div className="btn-group" role="group">
        <button
          type="button"
          className="btn btn-success"
          onClick={handleStart}
          disabled={isRunning}
        >
          Start
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={handleStop}
          disabled={!isRunning}
        >
          Stop
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleReset}
          disabled={isRunning || (seconds === 0 && laps.length === 0)}
        >
          Reset
        </button>
        <button
          type="button"
          className="btn btn-info"
          onClick={handleLap}
          disabled={!isRunning}
        >
          Okrążenie
        </button>
      </div>

      <div className="mt-2">
        <button
          type="button"
          className="btn btn-outline-danger"
          onClick={handleClearMemory}
        >
          Wyczyść pamięć
        </button>
      </div>

      <ol className="list-group list-group-numbered mt-3">
        {laps.map((lap, index) => (
          <li key={index} className="list-group-item">
            {lap} s
          </li>
        ))}
      </ol>
    </div>
  );
}

export default App;