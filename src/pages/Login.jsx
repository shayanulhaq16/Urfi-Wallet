import "./login.css";
import supabase from "../credentials";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

function Login() {

  const [email, setEmail] = useState(undefined)
  const [password, setPassword] = useState(undefined)

  const navigate = useNavigate()

  const signIn = async () => {

    if (email && password) {

      try {

        const { error } = await supabase.auth.signInWithPassword({
          email: email,
          password: password,
        })

        if (error) {
          console.log(error);
        } else {
          navigate("/sale")
        }

      } catch (error) {
        alert(error?.message || error)
      }

    }

  }

  return (
    <div className="login-page">
      <div className="login-card">

        {/* Header */}
        <div className="login-header">
          <h2>Welcome Back</h2>
          <p>Sign in to manage your inventory & sales</p>
        </div>

        {/* Login Form */}
        <form className="login-form">
          <label>
            Email
            <input
              type="text"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  signIn()
                }
              }}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  signIn()
                }
              }}
            />
          </label>

          <button type="button" className="login-btn" onClick={signIn}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                signIn()
              }
            }}
          >
            Sign In
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;