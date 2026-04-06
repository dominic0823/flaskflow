import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = "http://127.0.0.1:8000/api/sessions/";

function App() {
  const [task, setTask] = useState("");
  const [duration, setDuration] = useState("");
  const [sessions, setSessions] = useState([]);
  const [error, setError] = useState("");

  const fetchSessions = async () => {
    try {
      const res = await axios.get(API);
      setSessions(res.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("⚠️ Cannot connect to backend");
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const addSession = async () => {
    if (!task || !duration) return;

    try {
      await axios.post(API, {
        task,
        duration: parseInt(duration), 
      });

      setTask("");
      setDuration("");
      fetchSessions();
    } catch (err) {
      console.error(err);
      setError("⚠️ Failed to add session");
    }
  };

  const totalTime = sessions.reduce((sum, s) => sum + s.duration, 0);

  return (
    <div className="container">
      <h1>⚡ FocusFlow</h1>

      {error && <p className="error">{error}</p>}

      <div className="input-group">
        <input
          placeholder="Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <input
          placeholder="Minutes"
          type="number"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />

        <button onClick={addSession}>Add</button>
      </div>

      <h2>Total Focus: {totalTime} min</h2>

      <ul className="list">
        {sessions.map((s) => (
          <li key={s.id}>
            <span>{s.task}</span>
            <span>{s.duration} min</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;