import { createSlice } from "@reduxjs/toolkit";

export interface User {
  id: number;
  name: string;
  surname: string;
}

interface CounterState {
  users: User[];
}

const initialState: CounterState = {
  users: [
    {
      id: 1,
      name: "Ibrohim",
      surname: "Mukhtorov",
     
    },
    {
      id: 2,
      name: "Ali",
      surname: "Mukhto",

    },
  ],
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    addUser: (state, {payload}) => {
      state.users.push(payload);
    },
    deleteUser: (state, {payload}) => {
      state.users = state.users.filter((u) => u.id !== payload);
    },
    editUser: (
      state,
      {payload}) => {
      const user = state.users.find((u) => u.id === payload.id);
    },

    toggleStatus: (state, {payload}) => {
      const user = state.users.find((u) => u.id === payload);
    },
  },
});

export const { addUser, deleteUser, editUser, toggleStatus } =
  counterSlice.actions;

export default counterSlice.reducer;