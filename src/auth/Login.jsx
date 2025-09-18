import React from 'react'

const Login = () => {
  return (
    <div className="register-container">
      <h1>Login to your account</h1>
      <form action="">
        <div className="input-group">
          <label htmlFor="">Email:</label>
          <input type="email" placeholder="Name..." />
        </div>
        <div className="input-group">
          <label htmlFor="">Password:</label>
          <input type="password" placeholder="Name..." />
        </div>
        <p>
          or Login with
          <hr />
        </p>
        <button>Google</button>
        <button>Facebook</button>
      </form>
    </div>
  );
}

export default Login
