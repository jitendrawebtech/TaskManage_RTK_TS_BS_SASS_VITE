import { Button } from "react-bootstrap"
import { useDispatch } from "react-redux"
import { setFilter } from "../features/task/taskSlice"


// Prosps way - { filterTasks }: { filterTasks: (filter: string) => void }
const ButtonBox = () => {
  const dispatch = useDispatch();

  return (
    <div className="d-flex justify-content-center column-gap-1">
      <Button onClick={() => dispatch(setFilter("all"))}>All</Button>
      <Button onClick={() => dispatch(setFilter("completed"))}>Completed</Button>
    </div>
  )
}

export default ButtonBox
