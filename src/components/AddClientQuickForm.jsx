import { useState } from "react";
import Input from "./ui/Input";
import Button from "./ui/Button";
import { api } from "../api/apiClient";

export default function AddClientQuickForm({ onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: ""
  });

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const save = async (e) => {
    e.preventDefault();

    const res = await api("/clients", {
      method: "POST",
      body: form
    });

    if (onSuccess) onSuccess(res.data); // return newly added client
  };

  return (
    <form onSubmit={save}>
      <Input label="Client Name" name="name" value={form.name} onChange={update} />
      <Input label="Phone" name="phone" value={form.phone} onChange={update} />
      <Input label="Email" name="email" value={form.email} onChange={update} />

      <Button className="mt-3 w-full">Add Client</Button>
    </form>
  );
}
