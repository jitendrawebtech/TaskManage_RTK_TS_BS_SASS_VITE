import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { IinitialState, Itask } from "../../module/interfaces";

const initialState: IinitialState = {
  tasks: JSON.parse(sessionStorage.getItem('tasks') ?? "[]"),
  filters: "all",
  editTask: null
}

const taskSlice = createSlice({
  name: "MyTasks",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<string>) => {
      state.tasks.push({
        id: nanoid(),
        text: action.payload,
        completed: false
      })
    },
    removeTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
    },
    toggleTask: (state, action: PayloadAction<string>) => {
      const item = state.tasks.find(task => task.id === action.payload);
      if (item) item.completed = !item?.completed;
    },
    setFilter: (state, action: PayloadAction<string>) => {
      state.filters = action.payload;
    },
    editTask: (state, action: PayloadAction<Itask>) => {
      state.editTask = action.payload;
    },
    saveTask: (state, action: PayloadAction<Itask>) => {
      const item = state.tasks.find(task => task.id === action.payload.id);
      if (item) item.text = action.payload.text;
      state.editTask = null
    }
  }
})

export const { addTask, removeTask, toggleTask, setFilter, editTask, saveTask } = taskSlice.actions;
export default taskSlice.reducer;