import { useState } from "react";

function TextPreview() {
  const [text, setText] = useState("");

  return (
    <div className="card">
      <input
        type="text"
        placeholder="Enter text"
        value={text}
        maxLength={100}
        onChange={(e) => setText(e.target.value)}
      />

      <p>Preview: {text || "No text entered"}</p>
      <p>Characters: {text.length}</p>
      <p>Remaining: {100 - text.length}</p>

      <button onClick={() => setText("")}>Clear</button>
    </div>
  );
}

export default TextPreview;