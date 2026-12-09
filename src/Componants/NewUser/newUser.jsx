import { useState } from 'react';
import './newUser.css';

function NewUser() {
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      console.log('Login Data:', { email, password });
    } else {
      console.log('Sign Up Data:', { fullName, email, password });
    }
  };

  return (
    <div className="loginPnnel">
      <div className="authWrapper">
        <div className="sideButtons">
          <button
            type="button"
            id="loginTabBtn"
            className={`sideTab ${isLogin ? 'activeTab' : ''}`}
            onClick={() => setIsLogin(true)}
          >
            LOGIN
          </button>
          <button
            type="button"
            id="signinTabBtn"
            className={`sideTab ${!isLogin ? 'activeTab' : ''}`}
            onClick={() => setIsLogin(false)}
          >
            SIGN IN
          </button>
        </div>

        <div className="authCard">
          <div className="cardTopSection">
            <div className="avatarCircle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>

            <h2 id="authHeading" className="authTitle">
              {isLogin ? 'LOGIN' : 'SIGN IN'}
            </h2>
          </div>

          <form className="authForm" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="inputGroup">
                <label htmlFor="fullNameInput" className="inputIcon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" />
                  </svg>
                </label>
                <input
                  id="fullNameInput"
                  type="text"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="inputGroup">
              <label htmlFor="emailInput" className="inputIcon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" />
                </svg>
              </label>
              <input
                id="emailInput"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="inputGroup">
              <label htmlFor="passwordInput" className="inputIcon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                </svg>
              </label>
              <input
                id="passwordInput"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="formFooterRow">
              {isLogin ? (
                <a href="#forgot" id="forgotPasswordLink" className="forgotLink">
                  Forgot Password?
                </a>
              ) : (
                <span></span>
              )}
              <button type="submit" id="authSubmitBtn" className="submitBtn">
                {isLogin ? 'LOGIN' : 'SIGN IN'}
              </button>
            </div>
          </form>

          <div className="socialLoginSection">
            <span className="socialText">Or Login With</span>
            <button type="button" id="googleLoginBtn" className="socialBtn">
              <span className="googleBadge">G</span> Google
            </button>
            <button type="button" id="facebookLoginBtn" className="socialBtn">
              <span className="fbBadge">f</span> Facebook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewUser;