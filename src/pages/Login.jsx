import "./login.css";

function Login() {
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
            Email or Username
            <input
              type="text"
              placeholder="Enter your email or username"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
            />
          </label>

          <button type="submit" className="login-btn">
            Sign In
          </button>
        </form>

      </div>
    </div>
  );
}

export default Login;