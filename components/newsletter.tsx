"use client";

import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
    }, 1000);
  };

  return (
    <section className="bg-white px-4 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-4 text-4xl font-bold text-black md:text-5xl">
          JOIN THE <span className="text-red-600">MOVEMENT</span>
        </h2>
        <p className="mb-8 text-lg text-neutral-600">
          Subscribe to get exclusive access to new drops, special offers, and
          style inspiration.
        </p>

        <form onSubmit={handleSubmit} className="mx-auto max-w-xl">
          <div className="flex flex-col gap-4 sm:flex-row">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 border-2 border-black bg-white px-6 py-4 text-black placeholder-neutral-400 focus:border-red-600 focus:outline-none"
              disabled={status === "loading" || status === "success"}
            />
            <button
              type="submit"
              disabled={status === "loading" || status === "success"}
              className="bg-red-600 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-red-700 disabled:bg-neutral-400 disabled:cursor-not-allowed"
            >
              {status === "loading"
                ? "Subscribing..."
                : status === "success"
                  ? "Subscribed!"
                  : "Subscribe"}
            </button>
          </div>
          {status === "success" && (
            <p className="mt-4 text-sm text-green-600">
              Thanks for subscribing! Check your inbox for exclusive offers.
            </p>
          )}
        </form>

        <p className="mt-6 text-xs text-neutral-500">
          By subscribing, you agree to our Privacy Policy and consent to receive
          updates.
        </p>
      </div>
    </section>
  );
}
