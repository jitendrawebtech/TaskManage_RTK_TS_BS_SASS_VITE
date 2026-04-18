import './App.css'
import AddTask from './components/AddTask'
import TaskList from './components/TaskList'

function App() {

  return (
    <div className='d-flex flex-column justify-content-center mx-auto w-50 h-100vh gap-3' >
      <AddTask />
      <TaskList />
    </div>
  )
}

export default App
