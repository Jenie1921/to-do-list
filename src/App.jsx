import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [todo, setTodo] = useState("");
  const [todoList, setTodoList] = useState([]);

  // Default credentials
  const DEFAULT_EMAIL = "jenie@50.com";
  const DEFAULT_PASSWORD = "12345";

  // Use localStorage to store credentials so reset works
  const [validEmail, setValidEmail] = useState(
    localStorage.getItem("validEmail") || DEFAULT_EMAIL
  );
  const [validPassword, setValidPassword] = useState(
    localStorage.getItem("validPassword") || DEFAULT_PASSWORD
  );

  // Forgot password state
  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("email");
    const savedLogin = localStorage.getItem("isLoggedIn");
    const savedTodos = localStorage.getItem("todos");

    if (savedLogin === "true" && savedUser) {
      setIsLoggedIn(true);
      setEmail(savedUser);
    }
    if (savedTodos) {
      setTodoList(JSON.parse(savedTodos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList));
  }, [todoList]);

  const handleLogin = (e) => {
    e.preventDefault();

    if (password.length < 4) {
      alert("Password must be at least 4 characters long ❌");
      return;
    }

    if (email === validEmail && password === validPassword) {
      setIsLoggedIn(true);
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("email", email);
    } else {
      alert("Invalid email or password ❌");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.setItem("isLoggedIn", "false");
    localStorage.removeItem("email");
  };

  const addTodo = () => {
    if (todo.trim() === "") return;
    const newTodos = [...todoList, { id: Date.now(), text: todo }];
    setTodoList(newTodos);
    setTodo("");
  };

  const deleteTodo = (id) => {
    const newTodos = todoList.filter((item) => item.id !== id);
    setTodoList(newTodos);
  };

  // Handle password reset
  const handlePasswordReset = (e) => {
    e.preventDefault();
    if (resetEmail !== validEmail) {
      alert("This email is not registered ❌");
      return;
    }
    if (newPassword.length < 4) {
      alert("New password must be at least 4 characters long ❌");
      return;
    }

    setValidPassword(newPassword);
    localStorage.setItem("validPassword", newPassword);
    alert("Password reset successful ✅");
    setShowForgot(false);
    setNewPassword("");
    setResetEmail("");
  };

  if (!isLoggedIn) {
    return (
      <div className="app-container login-bg">
        <div className="card login-card">
          <h2 className="title">Login</h2>

          {!showForgot ? (
            <form onSubmit={handleLogin} className="form">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                required
              />
              <input
                type="password"
                placeholder="Password (min 4 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                required
                minLength={4}
              />
              <button type="submit" className="btn btn-primary">
                Login
              </button>

              <p
                className="forgot-link"
                onClick={() => setShowForgot(true)}
              >
                Forgot Password?
              </p>
            </form>
          ) : (
            <form onSubmit={handlePasswordReset} className="form">
              <input
                type="email"
                placeholder="Enter registered email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                className="input"
                required
              />
              <input
                type="password"
                placeholder="Enter new password (min 4 chars)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="input"
                required
                minLength={4}
              />
              <button type="submit" className="btn btn-success">
                Reset Password
              </button>
              <p
                className="forgot-link"
                onClick={() => setShowForgot(false)}
              >
                Back to Login
              </p>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="app-container todo-bg">
      <div className="card todo-card">
        <h2 className="title">
          Welcome, <span className="highlight">{email}</span> 👋
        </h2>

        <div className="todo-input">
          <input
            type="text"
            placeholder="Enter a task"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            className="input"
          />
          <button onClick={addTodo} className="btn btn-success">
            Add
          </button>
        </div>

        <ul className="todo-list">
          {todoList.map((item) => (
            <li key={item.id} className="todo-item">
              <span>{item.text}</span>
              <button
                onClick={() => deleteTodo(item.id)}
                className="btn btn-danger"
              >
                ✖
              </button>
            </li>
          ))}
        </ul>

        <button onClick={handleLogout} className="btn btn-logout">
          Logout
        </button>
      </div>
    </div>
  );
}

export default App;
