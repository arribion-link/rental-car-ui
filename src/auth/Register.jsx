import React from 'react'

const Register = () => {
  return (
      <div className="register-container">
          <h1>Create your account</h1>
      <form action="">
        <div className="input-group">
          <label htmlFor="">Name:</label>
          <input type="text" placeholder="Name..." />
        </div>
        <div className="input-group">
          <label htmlFor="">Email:</label>
          <input type="email" placeholder="Name..." />
        </div>
        <div className="input-group">
          <label htmlFor="">Password:</label>
          <input type="password" placeholder="Name..." />
        </div>
        <p>
          or
          <hr />
        </p>
        <button>Google</button>
        <button>Facebook</button>
      </form>
    </div>
  );
}

export default Register
