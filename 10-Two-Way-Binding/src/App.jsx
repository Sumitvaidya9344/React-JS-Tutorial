import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form Submitted by", title);
    setTitle("");
  }
  return (
    <div>
      <form
        onSubmit={(e) => {
          handleSubmit(e);
        }}
      >
        <input
          type="text"
          placeholder="Enter Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">submit</button>
      </form>
    </div>
  );
};

export default App;
