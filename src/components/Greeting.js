function Greeting({ name, color }) {
  return (
    <p style={{ color: color, fontSize: "38px", marginTop: "10px" }}>
      Hello, {name || "Stranger"}!
    </p>
  );
}

export default Greeting;
