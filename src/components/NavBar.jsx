import { Link } from "react-router-dom";
const NavBar = () => {
    return (
      <>
        <header>
          <div className="logo-container">
            <h1 className="logo">QuickWheels</h1>
          </div>
          <nav>
            <ul>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/">Services</a>
              </li>
              <li>
                <a href="/">Vehicle</a>
              </li>
              <li>
                <a href="/">Blog</a>
              </li>
              <li>
                <a href="/">Contact </a>
              </li>
            </ul>
          </nav>
          <div className="auth-btn-container">
            <div>
              <Link to="/login">
                <button>Sign In</button>
              </Link>
            </div>
            <div>
              <Link to="/register">
                <button>Sign Up</button>
              </Link>
            </div>
          </div>
        </header>
      </>
    );
}

export default NavBar
