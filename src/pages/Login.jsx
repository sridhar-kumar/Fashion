import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const { setIsLoggedIn } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogin = () => {
    setIsLoggedIn(true);

    navigate("/checkout");
  };

  return (
    <div>
      <h1>Login Page</h1>

      <button onClick={handleLogin}>
        Login as Guest
      </button>
    </div>
  );
}

export default Login;