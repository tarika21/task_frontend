const Navbar = ({ user, handleLogin, handleLogout }) => {
  return (
    <div className="navbar">
      <h2>Task Manager</h2>

      {user ? (
        <div>
          <img
            src={user.photoURL}
            alt="profile"
            width="40"
            style={{
              borderRadius: "50%",
            }}
          />

          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      ) : (
        <button onClick={handleLogin}>
          Sign in with Google
        </button>
      )}
    </div>
  );
};

export default Navbar;