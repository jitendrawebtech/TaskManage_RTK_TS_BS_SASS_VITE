import type { store } from "../app/store";

export interface Itask {
  id: string,
  text: string,
  completed: boolean
}

export interface IinitialState {
  tasks: Itask[],
  filters: string,
  editTask: Itask | null
}

export type IRootState = ReturnType<typeof store.getState>;