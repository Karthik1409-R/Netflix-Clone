"use client";

import { useEffect, useState } from "react";

interface User {
  id: string;
  email: string;
  user_metadata?: { name?: string; role?: string };
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "Member" });

  async function loadUsers() {
    try {
      setLoading(true);
      setError("");
      const res = await fetch("/admin/Api/users/list");
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      } else {
        const errorText = await res.text();
        setError(`API Error: ${res.status}`);
      }
    } catch (err) {
      setError("Network error occurred");
    } finally {
      setLoading(false);
    }
  }

  async function addUser() {
    try {
      const res = await fetch("/admin/Api/users/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to add user");
      setForm({ name: "", email: "", password: "", role: "Member" });
      loadUsers();
    } catch (err: any) {
      alert(err.message);
    }
  }

  async function deleteUser(id: string) {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await fetch("/admin/Api/users/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error("Failed to delete user");
      loadUsers();
    } catch (err: any) {
      alert(err.message);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  if (loading) {
    return (
      <div className="p-2 md:p-4">
        <h1 className="text-xl md:text-2xl font-bold mb-4">User Management</h1>
        <p>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-2 md:p-4">
        <h1 className="text-xl md:text-2xl font-bold mb-4">User Management</h1>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <p>Error: {error}</p>
          <button
            onClick={loadUsers}
            className="mt-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-2 pt-10 md:p-4">
      <h1 className="text-xl md:text-2xl font-bold mb-4">User Management</h1>

      {/* Add user form */}
      <div className="flex flex-col lg:flex-row gap-2 mb-4">
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border p-2 rounded w-full md:w-auto"
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="border p-2 rounded w-full md:w-auto"
        />
        <button
          onClick={addUser}
          className="bg-green-500 text-white px-4 py-2 rounded cursor-pointer w-full md:w-auto md:"
        >
          Add
        </button>
      </div>

      <p className="mb-4">Total users: {users.length}</p>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((u) => (
                <tr key={u.id} className="border-t">
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">
                    <button
                      onClick={() => deleteUser(u.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={2} className="p-3 text-center">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}