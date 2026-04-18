import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { addTask, saveTask } from "../features/task/taskSlice";
import type { IRootState } from "../module/interfaces";

const AddTask = () => {

  const dispatch = useDispatch();
  let editTask = useSelector((state: IRootState) => state.taskStore.editTask);
  const [inputText, setInputText] = useState("");
  // const [updateTask, setUpdateTask] = useState<Itask | null>(null);
  const [error, setError] = useState(false);


  useEffect(() => {
    editTask && setInputText(editTask.text);
  }, [editTask]);

  const handleSubmit = () => {
    // e.preventDefault();
    inputText ? dispatch(addTask(inputText)) : setError(true);
    setInputText("");
  }

  const saveEditTask = () => {
    dispatch(saveTask({ ...editTask!, text: inputText }));
    setInputText("");
  }

  return (
    <>
      {error && <p className="text-danger bg-white px-1 rounded mb-0">Please Enter your Task</p>}
      <Form className="d-flex column-gap-3 w-100" action="/">
        <Form.Control
          onChange={e => {
            setInputText(e.target.value);
            setError(false);
          }}
          value={inputText}
          type="text"
          placeholder="Type Your Task"
        />
        {editTask ? <Button variant="primary" onClick={saveEditTask}>Save</Button> : <Button variant="primary" onClick={handleSubmit}>Submit</Button>}
      </Form>
    </>
  )
}

export default AddTask
