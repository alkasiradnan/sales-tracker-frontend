import { useContext, useState, useEffect } from "react";
import { api } from "../api/apiClient";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { ThemeContext } from "../auth/ThemeProvider";
import { AuthContext } from "../auth/AuthProvider";

export default function Settings() {
  const { user, logout } = useContext(AuthContext);
  const { dark, setDark } = useContext(ThemeContext);

  const [profile, setProfile] = useState({
    name: "",
    email: ""
  });

  const [passwords, setPasswords] = useState({
    current_password: "",
    new_password: "",
    confirm_password: ""
  });

  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name,
        email: user.email
      });
    }
  }, [user]);

  const saveProfile = async (e) => {
    e.preventDefault();
    try {
      await api(`/users/${user.id}`, {
        method: "PUT",
        body: profile
      });
      setMsg("Profile updated successfully!");
    } catch (err) {
      setMsg(err.message || "Update failed.");
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    try {
      if (passwords.new_password !== passwords.confirm_password) {
        return setMsg("Passwords do not match");
      }

      await api("/users/change-password", {
        method: "POST",
        body: passwords
      });

      setMsg("Password updated successfully!");
      setPasswords({
        current_password: "",
        new_password: "",
        confirm_password: ""
      });

    } catch (err) {
      setMsg(err.message || "Password update failed.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">

      <h1 className="text-3xl font-semibold mb-4">Settings</h1>

      {msg && (
        <div className="p-3 bg-blue-100 text-blue-700 rounded">
          {msg}
        </div>
      )}

      {/* Profile Settings */}
      <Card>
        <h2 className="text-xl font-semibold mb-4">Profile Settings</h2>
        <form onSubmit={saveProfile}>
          <Input
            label="Full Name"
            value={profile.name}
            onChange={(e) =>
              setProfile({ ...profile, name: e.target.value })
            }
          />

          <Input
            label="Email"
            type="email"
            value={profile.email}
            onChange={(e) =>
              setProfile({ ...profile, email: e.target.value })
            }
          />

          <Button className="mt-3">Save Changes</Button>
        </form>
      </Card>

      {/* Password Settings */}
      <Card>
        <h2 className="text-xl font-semibold mb-4">Change Password</h2>
        <form onSubmit={changePassword}>
          <Input
            label="Current Password"
            type="password"
            value={passwords.current_password}
            onChange={(e) =>
              setPasswords({ ...passwords, current_password: e.target.value })
            }
          />

          <Input
            label="New Password"
            type="password"
            value={passwords.new_password}
            onChange={(e) =>
              setPasswords({ ...passwords, new_password: e.target.value })
            }
          />

          <Input
            label="Confirm Password"
            type="password"
            value={passwords.confirm_password}
            onChange={(e) =>
              setPasswords({ ...passwords, confirm_password: e.target.value })
            }
          />

          <Button className="mt-3">Update Password</Button>
        </form>
      </Card>

      {/* Theme Settings */}
      <Card>
        <h2 className="text-xl font-semibold mb-4">Appearance</h2>

        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-300">
            Dark Mode
          </span>

          <button
            onClick={() => setDark(!dark)}
            className={`w-14 h-7 flex items-center rounded-full p-1 transition 
              ${dark ? "bg-blue-600" : "bg-gray-300"}
            `}
          >
            <div
              className={`bg-white w-5 h-5 rounded-full shadow transform transition 
                ${dark ? "translate-x-7" : ""}
              `}
            ></div>
          </button>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-300">
        <h2 className="text-xl font-semibold text-red-600 mb-4">Danger Zone</h2>

        <Button
          className="bg-red-600 hover:bg-red-700"
          onClick={logout}
        >
          Logout
        </Button>
      </Card>
    </div>
  );
}
