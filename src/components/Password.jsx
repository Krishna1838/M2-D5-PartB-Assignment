import { useState } from "react";

function Password() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  return (
    <div className="card">
      <input
        type={show ? "text" : "password"}
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={() => setShow(!show)}>
        👁 {show ? "Hide" : "Show"}
      </button>

      {password === "" && <p>Enter your password</p>}
    </div>
  );
}

export default Password;