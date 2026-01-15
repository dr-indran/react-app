function ColorSelector({ setColor }) {
  return (
    <div style={{ margin: "10px 0" }}>
      <button onClick={() => setColor("red")} style={{ marginRight: "5px" }}>Red</button>
      <button onClick={() => setColor("blue")} style={{ marginRight: "5px" }}>Blue</button>
      <button onClick={() => setColor("green")}>Green</button>
    </div>
  );
}

export default ColorSelector;
