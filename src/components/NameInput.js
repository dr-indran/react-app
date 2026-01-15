function NameInput({ name, setName }) {
  return (
    <div className="input-container">
      <input
        type="text"
        value={name}
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "5px", fontSize: "16px" }}
      />
    </div>
  );
}

export default NameInput;
