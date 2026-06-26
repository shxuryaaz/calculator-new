"use client";

import { useState } from "react";

export default function Page() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: any) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main style={{ minHeight: "100vh", background: "#020617", color: "#e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", padding: "3rem 1.5rem" }}>
      <div style={{ maxWidth: 640, width: "100%" }}>
        <h1 style={{ fontSize: "2.25rem", lineHeight: 1.1, fontWeight: 700, marginBottom: "0.75rem" }}>
          calculator new
        </h1>
        <p style={{ marginBottom: "1.5rem", color: "#9ca3af" }}>
          make me a calculator with black and white theme
        </p>
        
        <div style={{ padding: "1rem 1.25rem", borderRadius: 12, border: "1px solid #1f2937", background: "#020617" }}>
          <p style={{ fontSize: "0.95rem", color: "#e5e7eb" }}>
            This is a minimal Next.js scaffold generated for this mission. Flesh out the flows,
            components, and backend integrations to fully realize the product idea.
          </p>
        </div>
        
      </div>
    </main>
  );
}
