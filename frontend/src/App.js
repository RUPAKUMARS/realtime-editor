import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function App() {
  const [text, setText] = useState("");

  useEffect(() => {
    // Load initial document
    socket.on("load-document", (data) => {
      setText(data);
    });

    // Receive updates from others
    socket.on("receive-changes", (data) => {
      setText(data);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);

    // Send changes to server
    socket.emit("send-changes", value);
  };

  return (
    <div className="container">
      <h1>Real-Time Editor ✍️</h1>
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Start typing..."
      />
    </div>
  );
}

export default App;