import { Button, ListGroup } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux";
import { editTask, removeTask, toggleTask } from "../features/task/taskSlice";
import { useEffect } from "react";
import ButtonBox from "./ButtonBox";
import type { IRootState } from "../module/interfaces";

const TaskList = () => {

  // const [filtered, setFiltered] = useState<Itask[]>([])  // Props way

  const { tasks, filters } = useSelector((state: IRootState) => state.taskStore);
  const dispatch = useDispatch();

  useEffect(() => {
    // setFiltered(tasks);   // Props way
    sessionStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const filterTask = filters === "completed" ? tasks.filter(task => task.completed) : tasks;



  // Props Way
  /* const filterTasks = (filter: string) => {
    const filtered = filter === "completed" ? tasks.filter(task => task.completed) : tasks;
    setFiltered(filtered);
  } */

  return (
    <>

      {tasks.length ? <ButtonBox /> : <p className="text-white">No Task </p>}

      <ListGroup className="w-100" as="ul">
        {
          filterTask && filterTask.map(task => {
            const { id, text } = task;
            return (
              <ListGroup.Item className="d-flex justify-content-between align-items-center" as="li" key={id} itemID={id}>
                <span className={task.completed ? 'text-decoration-line-through' : ''}>{text}</span>
                <div className="d-flex">
                  <Button variant="warning" className="mx-1 btn-sm" onClick={() => dispatch(editTask(task))}>Edit</Button>
                  <Button variant="primary" className="mx-1 btn-sm" onClick={() => dispatch(toggleTask(id))}>Done</Button>
                  <Button className="btn-sm" variant="danger" onClick={() => dispatch(removeTask(id))}>Delete</Button>
                </div>
              </ListGroup.Item>
            )
          })
        }
      </ListGroup>
    </>
  )
}

export default TaskList
