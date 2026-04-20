import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.includes("admin")) nav("/admin");
    else nav("/dashboard");
  };

  return (
    <div className="page-centered">
      <div className="glass" style={{ width: '100%', maxWidth: '420px', padding: '40px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '32px' }}>
          {isRegistering ? "Create Account" : "Welcome Back"}
        </h2>
        <form onSubmit={handleSubmit}>
          {isRegistering && (
             <input type="text" placeholder="Full Name" required />
          )}
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e)=>setEmail(e.target.value)} 
            required
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={pass}
            onChange={(e)=>setPass(e.target.value)} 
            required
          />
          <button type="submit" className="btn" style={{ width: '100%', marginTop: '8px', padding: '14px' }}>
            {isRegistering ? "Sign Up" : "Sign In"}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem' }}>
          {isRegistering ? "Already have an account?" : "Don't have an account?"}
          <span 
            style={{ color: 'var(--accent)', cursor: 'pointer', marginLeft: '8px', fontWeight: '500' }}
            onClick={() => setIsRegistering(!isRegistering)}
          >
            {isRegistering ? "Sign In" : "Sign Up"}
          </span>
        </p>
      </div>
    </div>
  );
}