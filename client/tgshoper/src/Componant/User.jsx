import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/User.css";

export default function User() {
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(true);
  const [signedUp, setSignedUp] = useState(false);

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    phone: "",
    password: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleSignup = () => {
    localStorage.setItem("user", JSON.stringify(signupData));
    setSignedUp(true);
    setIsSignup(false);
    alert("Signup successful! Please sign in.");
  };

  const handleSignin = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (
      user &&
      user.email === loginData.email &&
      user.password === loginData.password
    ) {
      navigate("/home");
    } else {
      alert("Wrong email or password");
    }
  };

  return (
    <div className="user-page">
      <div className="user-card layout">
  
  <div className="form-section">
    <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>
    <p className="sub-text">
      {isSignup
        ? "Sign up to start shopping with us"
        : "Sign in to continue shopping"}
    </p>

    {isSignup ? (
      <>
        <input placeholder="Full Name"
          onChange={(e) =>
            setSignupData({ ...signupData, name: e.target.value })
          }
        />
        <input placeholder="Email"
          onChange={(e) =>
            setSignupData({ ...signupData, email: e.target.value })
          }
        />
        <input placeholder="Address"
          onChange={(e) =>
            setSignupData({ ...signupData, address: e.target.value })
          }
        />
        <input placeholder="City"
          onChange={(e) =>
            setSignupData({ ...signupData, city: e.target.value })
          }
        />
        <input placeholder="Phone"
          onChange={(e) =>
            setSignupData({ ...signupData, phone: e.target.value })
          }
        />
        <input type="password" placeholder="Password"
          onChange={(e) =>
            setSignupData({ ...signupData, password: e.target.value })
          }
        />

        <button className="primary-btn" onClick={handleSignup}>
          Sign Up
        </button>
      </>
    ) : (
      <>
        <input placeholder="Email"
          onChange={(e) =>
            setLoginData({ ...loginData, email: e.target.value })
          }
        />
        <input type="password" placeholder="Password"
          onChange={(e) =>
            setLoginData({ ...loginData, password: e.target.value })
          }
        />

        <button
          className="primary-btn"
          disabled={!signedUp}
          onClick={handleSignin}
        >
          Sign In
        </button>
      </>
    )}

    <button
      className="switch-btn"
      onClick={() => setIsSignup(!isSignup)}
    >
      {isSignup
        ? "Already have an account? Sign In"
        : "New user? Create account"}
    </button>
  </div>

  <div className="image-section">
    <img
      src="https://media0.giphy.com/media/WPnysWAaxHlRL19Li6/source.gif"
      alt="shopping girl"
    />
  </div>

</div>

    </div>
  );
}
