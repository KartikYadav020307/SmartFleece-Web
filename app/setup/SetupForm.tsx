"use client";

import { useState } from "react";

export default function SetupForm({ requiresToken }: { requiresToken: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loadDefaultStages, setLoadDefaultStages] = useState(true);
  const [bootstrapToken, setBootstrapToken] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <form
      className="card p-5 space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setError(null);
        if (password !== confirmPassword) {
          setError("Passwords do not match");
          return;
        }
        setBusy(true);
        try {
          const res = await fetch("/api/auth/bootstrap", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name,
              email,
              password,
              loadDefaultStages,
              ...(requiresToken ? { bootstrapToken } : {}),
            }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            setError(data.error ?? "Setup failed");
            return;
          }
          window.location.href = "/dashboard";
        } catch {
          setError("Network error — is the server running?");
        } finally {
          setBusy(false);
        }
      }}
    >
      <div>
        <label className="label" htmlFor="setup-name">
          Owner full name
        </label>
        <input
          id="setup-name"
          type="text"
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="e.g. Asha Kapoor"
          autoComplete="name"
        />
      </div>

      <div>
        <label className="label" htmlFor="setup-email">
          Email
        </label>
        <input
          id="setup-email"
          type="email"
          className="input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="owner@yourmill.com"
          autoComplete="username"
        />
      </div>

      <div>
        <label className="label" htmlFor="setup-password">
          Password
        </label>
        <input
          id="setup-password"
          type="password"
          className="input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
          autoComplete="new-password"
        />
      </div>

      <div>
        <label className="label" htmlFor="setup-confirm">
          Confirm password
        </label>
        <input
          id="setup-confirm"
          type="password"
          className="input"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          minLength={8}
          autoComplete="new-password"
        />
      </div>

      {requiresToken ? (
        <div>
          <label className="label" htmlFor="setup-token">
            Bootstrap token
          </label>
          <input
            id="setup-token"
            type="password"
            className="input"
            value={bootstrapToken}
            onChange={(e) => setBootstrapToken(e.target.value)}
            required
          />
        </div>
      ) : null}

      <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer pt-1">
        <input
          type="checkbox"
          className="mt-0.5 h-4 w-4 accent-[#3e6b4e]"
          checked={loadDefaultStages}
          onChange={(e) => setLoadDefaultStages(e.target.checked)}
        />
        <span>
          Initialize the 16 standard fiber-processing stages (you can customize or reorder them later
          in Settings).
        </span>
      </label>

      {error ? (
        <p className="text-sm text-clay bg-clay-soft rounded-lg px-3 py-2" role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" className="btn-primary w-full" disabled={busy}>
        {busy ? "Creating owner account…" : "Create mill owner account"}
      </button>
    </form>
  );
}
