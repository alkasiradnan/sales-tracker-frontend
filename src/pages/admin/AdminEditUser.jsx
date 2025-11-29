import { useEffect, useState } from "react";
import { api } from "../../api/apiClient";
import { useParams, useNavigate } from "react-router-dom";

export default function AdminEditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);

  useEffect(() => {
    api(`/users/${id}`).then((res) => {
      setForm(res.data);
    });
  }, [id]);

  if (!form) return <div>Loading...</div>;

  const update = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    await api(`/users/${id}`, {
      method: "PUT",
      body: form
    });
    navigate("/admin/users");
  };

  return (
    <form className="bg-white p-6 rounded shadow max-w-md" onSubmit={save}>
      <h2 className="text-xl font-semibold mb-4">Edit User</h2>

      <input name="name" className="w-full p-2 border rounded mb-3"
        value={form.name} onChange={update} />

      <input name="email" className="w-full p-2 border rounded mb-3"
        value={form.email} onChange={update} />

      <select name="role" className="w-full p-2 border rounded mb-3"
        value={form.role} onChange={update}>
        <option value="sales">Sales</option>
        <option value="manager">Manager</option>
        <option value="admin">Admin</option>
      </select>

      <select name="is_active" className="w-full p-2 border rounded mb-3"
        value={form.is_active} onChange={update}>
        <option value={1}>Active</option>
        <option value={0}>Inactive</option>
      </select>

      <button className="w-full bg-blue-600 text-white py-2 rounded">
        Save Changes
      </button>
    </form>
  );
}
