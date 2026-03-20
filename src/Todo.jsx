import { useState } from "react";
import "../src/Todo.css";
import { Todoform } from "./Todoform";
import Todolist from "./Todolist";
import Tododate from "./Tododate";
import { LocalGetstorage, LocalSetstorage } from "./Todolocalstorage";
export const Todo = () => {
  const [task, setTask] = useState(() => LocalGetstorage());

  const handleFormsubmit = (inputvalue) => {
    const { id, content, checked } = inputvalue;
    //to check if input field content is empty
    if (!content) return;
    //to check if data is alredy existing or not
    const ifTodoContentMatch = task.find(
      (currtask) => currtask.content == content,
    );
    if (ifTodoContentMatch) return;

    setTask((prevtask) => [...prevtask, { id, content, checked }]); //"Take everything from old array, and put into a new array"
    alert("Todo Added!");
  };
  //Save tasks to localStorage
  LocalSetstorage(task);
  //Delete a single todo item
  const handledeleteitem = (id) => {
    const updatedTask = task.filter((currtask) => currtask.content !== id);
    setTask(updatedTask);
  };
  //Delete ALL todos
  const Handledeletelist = () => {
    setTask([]);
  };

  const handlecheckedtodo = (data) => {
    const updatedTask = task.map((currtask) => {
      if (currtask.content == data) {
        return { ...currtask, checked: !currtask.checked };
      } else {
        return currtask;
      }
    });
    setTask(updatedTask);
  };

  return (
    <>
      <section className="todo-container">
        <header>
          <h1>Todo List</h1>
          <Tododate />
        </header>
        <Todoform onAddtodo={handleFormsubmit} />

        <section className="myUnOrdList">
          <ul>
            {task.map((curtask) => {
              return (
                <Todolist
                  key={curtask.id}
                  data={curtask.content}
                  checked={curtask.checked}
                  onDeletetodo={handledeleteitem}
                  onCheckedtodo={handlecheckedtodo}
                />
              );
            })}
            <section>
              <button onClick={Handledeletelist} className="clear-btn">
                Clear ALL
              </button>
            </section>
          </ul>
        </section>
      </section>
    </>
  );
};
