import React from "react";
import { MdCheck, MdDeleteForever } from "react-icons/md";

function Todolist({ data, onDeletetodo, onCheckedtodo, checked }) {
  return (
    <>
      <li className="todo-item">
        <span className={checked ? "checkList " : "notCheckList"}>{data}</span>
        <button onClick={() => onCheckedtodo(data)} className="check-btn">
          <MdCheck />
        </button>
        <button onClick={() => onDeletetodo(data)} className="delete-btn ">
          <MdDeleteForever />
        </button>
      </li>
    </>
  );
}

export default Todolist;
