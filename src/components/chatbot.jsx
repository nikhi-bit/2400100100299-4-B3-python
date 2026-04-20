import { useState } from "react";

export default function Chatbot() {
  const [msg, setMsg] = useState([]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input) return;
    setMsg([...msg, input, "AI: Try React 🚀"]);
    setInput("");
  };

  return (
    <div className="chatbot">
      <div className="chatbox">
        {msg.map((m, i) => <div key={i}>{m}</div>)}
      </div>
      <input value={input} onChange={(e)=>setInput(e.target.value)} />
      <button onClick={send}>➤</button>
    </div>
  );
}