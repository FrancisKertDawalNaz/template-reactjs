export default function Dashboard({ setIsLoggedIn }) {
  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Arial" }}>
      {/* SIDEBAR */}
      <div
        style={{
          width: "220px",
          background: "#111",
          color: "#fff",
          padding: "20px",
        }}
      >
        <h2>SaaS Panel</h2>

        <p>📊 Dashboard</p>
        <p>👤 Users</p>
        <p>💳 Billing</p>
        <p>⚙️ Settings</p>

        <button
          onClick={() => setIsLoggedIn(false)}
          style={{
            marginTop: "30px",
            width: "100%",
            padding: "10px",
            background: "red",
            color: "white",
            border: "none",
          }}
        >
          Logout
        </button>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: "20px", background: "#f4f4f4" }}>
        <h1>Dashboard</h1>

        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <div style={card}>Users: 1,245</div>
          <div style={card}>Revenue: $12,400</div>
          <div style={card}>Orders: 320</div>
        </div>
      </div>
    </div>
  );
}

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  width: "150px",
  textAlign: "center",
};
