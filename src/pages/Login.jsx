import { Link, NavLink } from "react-router-dom";

const Login = () => {
  return (
    <div className="w-full flex items-center justify-between gap-2 px-10">
      <section className="left w-1/2 bg-red-500">
        <form action="">
          <div className="account-setup">
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Sign Up</NavLink>
          </div>

          <div className="account-text">
            <h2>Welcome Back</h2>
            <p>Sign in to your account</p>
          </div>

          <div className="account-credentials">
            <div>
              <label htmlFor="email">Email Address</label>
              <input type="email" name="Email" id="email" />
            </div>

            <div>
              <label htmlFor="password">Password</label>
              <input type="password" name="Password" id="password" />
            </div>

            <div>
              <Link to="#">Forgot password?</Link>
            </div>

            <div>
              <button type="submit">Sign In</button>

              <div>
                <span>or continue with</span>
              </div>

              <button type="button">Continue with Google</button>
              <button type="button">Continue with University Email</button>
            </div>

            <div className="register-account">
              <span>Don't have an account</span>
              <Link to="/register">Sign Up</Link>
            </div>
          </div>
        </form>
      </section>

      <section className="right w-1/2 bg-green-500">
        <img src="" alt="" />
      </section>
    </div>
  );
};

export default Login;
