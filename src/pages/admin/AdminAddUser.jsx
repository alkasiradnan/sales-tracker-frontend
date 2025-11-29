import { useState } from "react";
import { api } from "../../api/apiClient";
import { useNavigate } from "react-router-dom";

export default function AdminAddUser() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "sales"
  });

  const update = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const save = async (e) => {
    e.preventDefault();

    await api("/auth/register", {
      method: "POST",
      body: form
    });

    navigate("/admin/users");
  };

  return (
    <form className="bg-white p-6 rounded shadow max-w-md" onSubmit={save}>
      <h2 className="text-xl font-semibold mb-4">Add User</h2>

      <input name="name" className="w-full p-2 border rounded mb-3"
        placeholder="Name" value={form.name} onChange={update} />

      <input name="email" className="w-full p-2 border rounded mb-3"
        placeholder="Email" value={form.email} onChange={update} />

      <input name="password" type="password" className="w-full p-2 border rounded mb-3"
        placeholder="Password" value={form.password} onChange={update} />

      <select name="role" className="w-full p-2 border rounded mb-3"
        value={form.role} onChange={update}>
        <option value="sales">Sales</option>
        <option value="manager">Manager</option>
        <option value="admin">Admin</option>
      </select>

      <button className="w-full bg-green-600 text-white py-2 rounded">
        Save
      </button>
    </form>
  );
}
