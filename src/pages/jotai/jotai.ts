import { atom } from "jotai";

export type User = {
  id: number;
  age: string;
  job: string;
};

export const usersAtom = atom<User[]>([
  {
    id: 1,
    age: "17",
    job: "student",
  },
  {
    id: 2,
    age: "19",
    job: "stent",
  },
]);

export const searchAtom = atom<string>("");
export const filterAtom = atom<"all" | "active" | "unactive">("all");

export const addOpenAtom = atom<boolean>(false);
export const editOpenAtom = atom<boolean>(false);

export const selectedUserAtom = atom<User | null>(null);

export const filteredUsersAtom = atom((get) => {
  const users = get(usersAtom);
  const search = get(searchAtom);
  const filter = get(filterAtom);

  return users.filter((u) => {
    const matchSearch = (u.name ?? "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "all"
        ? true
        : filter === "active"
        ? u.status
        : !u.status;

    return matchSearch && matchFilter;
  });
});

export const deleteUserAtom = atom(null, (get, set, id: number) => {
  set(
    usersAtom,
    get(usersAtom).filter((u) => u.id !== id)
  );
});

export const toggleStatusAtom = atom(null, (get, set, id: number) => {
  set(
    usersAtom,
    get(usersAtom).map((u) =>
      u.id === id ? { ...u, status: !u.status } : u
    )
  );
});

export const addUserAtom = atom(null,(get, set, user: Omit<User, "id">) => {
    set(usersAtom, [...get(usersAtom),
      {
        id: Date.now(),
        ...user,
      },
    ]);
  }
);

export const editUserAtom = atom(null,(get,set,payload: { id: number}) => {set(usersAtom,
        get(usersAtom).map((u) =>
        u.id === payload.id
          ? { ...u, ...payload }
          : u
      )
    );
  }
);

export const selectUserAtom = atom(null, ( set, user: User | null) => {
  set(selectedUserAtom, user);
});