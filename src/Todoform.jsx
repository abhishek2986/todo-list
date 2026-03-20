import React, { useState } from "react";

export function Todoform({ onAddtodo }) {
  const [inputvalue, setInputvalue] = useState({});

  const handleInputChange = (value) => {
    setInputvalue({ id: value, content: value, checked: false });
  };

  const handleFormsubmit = (event) => {
    event.preventDefault(); // stops page refresh
    onAddtodo(inputvalue);
    setInputvalue({ id: "", content: "", checked: false });
  };

  return (
    <section className="form">
      <form onSubmit={handleFormsubmit}>
        <div>
          <input
            type="text"
            value={inputvalue.content}
            onChange={(event) => handleInputChange(event.target.value)}
            autoComplete="on"
            className="todo-input"
          />
        </div>

        <div>
          <button type="submit">Add Task</button>
        </div>
      </form>
    </section>
  );
}
