import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase/firebase";

import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Login = ({ setUser }) => {
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      // 1. Firebase login
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // 2. Send user to backend
      await API.post("/users/login", {
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        photo: user.photoURL,
      });

      // 3. Save token (IMPORTANT for backend auth)
      const token = await user.getIdToken();
      localStorage.setItem("token", token);

      // 4. Save user in state
      setUser(user);

      // 5. Redirect to dashboard
      navigate("/dashboard");
    } catch (error) {
      console.log("Login Error:", error);
    }
  };

  return (
    <div className="login-container">
      <h1>Task Manager</h1>

      <button onClick={handleLogin}>
        Sign in with Google
      </button>
    </div>
  );
};

export default Login;