import { useState, useEffect } from 'react'

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  
  // CHANGED: Load sessions from localStorage (if they exist)
  const [sessions, setSessions] = useState(() => {
    const savedSessions = localStorage.getItem('sessions');
    return savedSessions ? JSON.parse(savedSessions) : [];
  });
  
  // Load dark mode from localStorage
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  // Save sessions to localStorage whenever the list changes
  useEffect(() => {
    localStorage.setItem('sessions', JSON.stringify(sessions));
  }, [sessions]);

  // Save theme preference whenever it changes
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      const newSession = {
        duration: seconds,
        // improved date format: "Fri, Feb 13, 10:30 PM"
        timestamp: new Date().toLocaleString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
      };
      setSessions((prevSessions) => [newSession, ...prevSessions]);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
      
      <button 
        className="absolute top-5 right-5 p-2 border rounded"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>

      <h1 className="text-3xl font-bold mb-4">Focus Timer</h1>
      
      <div className="text-6xl font-mono font-bold mb-8">
        {Math.floor(seconds / 60).toString().padStart(2, '0')}:
        {(seconds % 60).toString().padStart(2, '0')}
      </div>

      <div className="flex gap-4">
        {!isActive ? (
          <button 
            className="px-6 py-2 bg-green-600 text-white rounded shadow-lg"
            onClick={() => setIsActive(true)}
          >
            Start
          </button>
        ) : (
          <button 
            className="px-6 py-2 bg-red-600 text-white rounded shadow-lg"
            onClick={() => setIsActive(false)}
          >
            Stop
          </button>
        )}

        <button 
          className="px-6 py-2 bg-gray-500 text-white rounded shadow-lg"
          onClick={() => {
            setIsActive(false);
            setSeconds(0);
          }}
        >
          Reset
        </button>
      </div>
      
      <div className="mt-10 w-full max-w-md px-4">
        <div className="flex justify-between items-center border-b pb-2 mb-4">
          <h2 className="text-xl font-bold">Session History</h2>
          {sessions.length > 0 && (
            <button 
              onClick={() => setSessions([])}
              className="text-sm text-red-500 hover:text-red-700 underline"
            >
              Clear History
            </button>
          )}
        </div>
        <ul className="space-y-2">
          {sessions.map((session, index) => (
            <li key={index} className="flex justify-between bg-gray-200 p-3 rounded text-black">
              <span>⏱ {Math.floor(session.duration / 60)}m {session.duration % 60}s</span>
              <span className="text-sm text-gray-600">{session.timestamp}</span>
            </li>
          ))}
          {sessions.length === 0 && <p className="text-gray-400">No sessions recorded yet.</p>}
        </ul>
      </div>
    </div>
  )
}

export default App