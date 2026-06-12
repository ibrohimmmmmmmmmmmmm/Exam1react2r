import React, { useState } from "react";
import { useAtom } from "jotai";
import { useDispatch, useSelector } from "react-redux";
import {
  usersAtom,
  deleteUserAtom,
  editUserAtom,
  addUserAtom,
} from "./pages/jotai/jotai";
import { useBear } from "./pages/Zustand/zustand";
import {
  deleteUser,
  editUser,
  addUser,
  
} from "./pages/redux/counterSlice";

export default function App() {
  const data = useSelector((store: any) => store.counter.users);

  const { data2 } = useBear();
  const [data1] = useAtom(usersAtom);

  const [, deleteUserJ] = useAtom(deleteUserAtom);
  const [, editUserJ] = useAtom(editUserAtom);
  const [, addUserJ] = useAtom(addUserAtom);

  const dispatch = useDispatch();

  const maindata = data.map((el: any) => {
    const m1 = data1?.find((it: any) => it.id === el.id);
    const m2 = data2?.find((it: any) => it.id === el.id);

    return {
      ...el,...m1, ...m2,
    };
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [editOpen, setEditOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [editForm, setEditForm] = useState<any>({});
  const [addForm, setAddForm] = useState<any>({});
  const filteredUsers = maindata.filter((u: any) => {
    const matchSearch = (u.name ?? "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "all"
        ? true
        : filter === "active"
        ? Boolean(u.status)
        : !Boolean(u.status);

    return matchSearch && matchFilter;
  });

  const openEdit = (user: any) => {
    setSelectedUser(user);
    setEditForm({ ...user });
    setEditOpen(true);
  };

  const openInfo = (user: any) => {
    setSelectedUser(user);
    setInfoOpen(true);
  };

  const handleEditChange = (e: any) => {
    const { name, value } = e.target;
    setEditForm((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleEditSave = () => {
    dispatch(editUser({ id: selectedUser.id, changes: editForm }));
    editUserJ({ id: selectedUser.id, changes: editForm });
    setEditOpen(false);
  };

  const handleAddChange = (e: any) => {
    setAddForm({ ...addForm, [e.target.name]: e.target.value });
  };

  const handleAddSave = () => {
    const newUser = {
      id: Date.now(),
      status: false,
      ...addForm,
    };

    dispatch(addUser(newUser));
    addUserJ(newUser);

    setAddOpen(false);
    setAddForm({});
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200 p-6">

      <div className="flex gap-2 mb-6">
        <input
          className="px-3 py-2 rounded-lg border w-48 shadow-sm"
          placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)}/>

        <select className="px-3 py-2 rounded-lg border shadow-sm" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="unactive">Unactive</option>
        </select>
        <button
          onClick={() => setAddOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow">+ Add User
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredUsers.map((e: any) => (
          <div key={e.id} className="bg-white rounded-xl shadow-md p-5">

            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-bold text-lg">{e.name}</h2>
                <p className="text-gray-500">{e.surname}</p>
              </div>

              <span className={e.status ? "text-green-600" : "text-red-500"}>
                {e.status ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => openInfo(e)}
                className="bg-blue-500 text-white px-2 py-1 text-xs rounded">Info
              </button>

              <button
                onClick={() => openEdit(e)}
                className="bg-yellow-500 text-white px-2 py-1 text-xs rounded"
              >
                Edit
              </button>

              <button
                onClick={() => {
                  dispatch(deleteUser(e.id));
                  deleteUserJ(e.id);
                }}
                className="bg-red-500 text-white px-2 py-1 text-xs rounded"
              >Delete</button>
            </div>
          </div>
        ))}
      </div>

      <dialog open={addOpen} className="rounded-xl p-6 w-96">
        <h2 className="text-lg font-bold mb-3">➕ Add User</h2>

        {["name", "surname", "job", "role", "age", "address"].map((field) => (
          <input
            key={field}
            name={field}
            placeholder={field}
            onChange={handleAddChange}
            className="w-full border px-3 py-2 rounded-lg mb-2"
          />
        ))}

        <div className="flex justify-end gap-2 mt-3">
          <button onClick={() => setAddOpen(false)} className="px-3 py-2 bg-gray-300 rounded">
            Cancel
          </button>
          <button onClick={handleAddSave} className="px-3 py-2 bg-blue-600 text-white rounded">Save</button>
        </div>
      </dialog>

      <dialog open={editOpen} className="rounded-xl p-6 w-96">
        <h2 className="text-lg font-bold mb-3">✏️ Edit User</h2>
        {["name", "surname", "job", "role", "age", "address"].map((field) => (
          <input
            key={field}
            name={field}
            value={editForm?.[field] ?? ""}
            onChange={handleEditChange}
            className="w-full border px-3 py-2 rounded-lg mb-2"
          />
        ))}

        <div className="flex justify-end gap-2 mt-3">
          <button onClick={() => setEditOpen(false)} className="px-3 py-2 bg-gray-300 rounded">Cancel</button>
          <button onClick={handleEditSave} className="px-3 py-2 bg-green-600 text-white rounded">Save</button>
        </div>
      </dialog>

      <dialog open={infoOpen} className="rounded-xl p-6 w-96">
        <h2 className="text-lg font-bold mb-3"> User Info</h2>
        <div className="space-y-2 text-sm">
          <p><b>Name:</b> {selectedUser?.name}</p>
          <p><b>Surname:</b> {selectedUser?.surname}</p>
          <p><b>Job:</b> {selectedUser?.job}</p>
          <p><b>Role:</b> {selectedUser?.role}</p>
          <p><b>Age:</b> {selectedUser?.age}</p>
          <p><b>Address:</b> {selectedUser?.address}</p>
          <p><b>Status:</b> {selectedUser?.status ? "Active" : "Inactive"}</p>
        </div>

        <button
          onClick={() => setInfoOpen(false)}
          className="mt-4 w-full bg-black text-white py-2 rounded-lg">Close</button>
      </dialog>
    </div>
  );
}