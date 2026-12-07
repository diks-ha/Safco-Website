"use client";

import { LoginInterface } from "@/helper/interface";
import { useLoginMutation } from "@/redux/api/loginApi";
import { useRouter } from "next/navigation";
import { useState, ChangeEvent, FormEvent } from "react";

const defaultForm: Partial<LoginInterface> = {
  email: "",
  password: "",
};

export function AdminLogin() {
  const router = useRouter();

  const [login, { isLoading }] = useLoginMutation();

  const [form, setForm] = useState<Partial<LoginInterface>>(defaultForm);
  const [error, setError] = useState<string>("");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
     await login(form).unwrap();
      
      setForm(defaultForm);
      router.push("/");
    } catch (error) {
      setError("Invalid login ID or password.");
      return;
    }
  };

  return (
    <main className="login-shell">
      <section className="login-card">
        <div className="login-card__intro">
          <p className="login-eyebrow">Safco Admin</p>
          <h1>Admin Login</h1>
          <p>Use your admin login ID and password to access the dashboard.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-field">
            <span>Email</span>
            <input
              autoComplete="username"
              name="email"
              onChange={handleChange}
              placeholder="Enter Email ID"
              required
              type="text"
              value={form.email}
            />
          </label>

          <label className="login-field">
            <span>Password</span>
            <input
              autoComplete="current-password"
              name="password"
              onChange={handleChange}
              placeholder="Enter password"
              required
              type="password"
              value={form.password}
            />
          </label>

          {error && <p className="login-error">{error}</p>}

          <button className="primary-button login-submit" type="submit">
            Login
          </button>

          {/* <p className="login-note">
            Session expires automatically after 1 hour.
          </p> */}
        </form>
      </section>
    </main>
  );
}
