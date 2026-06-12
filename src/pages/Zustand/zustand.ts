import { create } from "zustand";

export type User = {
  id: number;
  status: boolean;
  role: string;
  address: string;
  name?: string;
  surname?: string;
  job?: string;
  age?: number;
};

type Store = {
  data2: User[];
  search: string;
  setSearch: (value: string) => void;
  selectedUser: User | null;
  selectUser: (user: User | null) => void;
  deleteUser: (id: number) => void;
  editUser: (id: number, updatedUser: Partial<User>) => void;
  addUser: (user: User) => void;
  filteredData: () => User[];
};

export const useBear = create<Store>((set, get) => ({
  data2: [
    {
      id: 1,
      status: true,
      role: "Empty",
      address: "unknown",
    },
    {
      id: 2,
      status: false,
      role: "Empty",
      address: "unknown",
    },
  ],

  search: "",

  setSearch: (value) =>
    set(() => ({
      search: value,
    })),

  selectedUser: null,

  selectUser: (user) =>
    set(() => ({
      selectedUser: user,
    })),

  deleteUser: (id) =>
    set((state) => ({
      data2: state.data2.filter((user) => user.id !== id),
    })),

  editUser: (id, updatedUser) =>
    set((state) => ({
      data2: state.data2.map((user) =>
        user.id === id
          ? { ...user, ...updatedUser }
          : user
      ),
    })),

  addUser: (user) =>
    set((state) => ({
      data2: [...state.data2, user],
    })),

  filteredData: () => {
    const { data2, search } = get();

    return data2.filter((user) =>
      (user.name ?? "").toLowerCase().includes(search.toLowerCase())
    );
  },
}));