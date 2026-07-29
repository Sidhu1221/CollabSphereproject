"use client";

import { useState } from "react";
import { signUp, UserRole } from "@/services/auth.service";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("volunteer");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    const result = await signUp(fullName, email, password, role);

console.log("Signup Result:", result);

if (result.error) {
  console.error("Signup Error:", result.error);
  setMessage(JSON.stringify(result.error, null, 2));
} else {
  setMessage("Account created successfully!");
}

    setLoading(false);
  }

  return (
    <main
      style={{
        maxWidth: 450,
        margin: "60px auto",
      }}
    >
      <h1>Create Account</h1>

      <form onSubmit={handleSubmit}>

        <input
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <br />
        <br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />
        <br />

        <select
          value={role}
          onChange={(e) =>
            setRole(e.target.value as UserRole)
          }
        >
          <option value="volunteer">
            Volunteer
          </option>

          <option value="organization">
            Organization
          </option>
        </select>

        <br />
        <br />

        <button
          type="submit"
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Account"}
        </button>

      </form>

      <p>{message}</p>

    </main>
  );
}