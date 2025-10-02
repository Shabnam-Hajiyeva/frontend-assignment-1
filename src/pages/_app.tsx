"use client";
import { useState } from "react";
import Navbar from "../pages/components/Navbar";
import WelcomeMessage from "../pages/components/WelcomeMsg";
import Counter from "../pages/components/Counter";

import type { AppProps } from "next/app";
import "../styles/globals.css"; // ✅ import global CSS here



export default function HomePage() {
  const [name, setName] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedName(name);
  };

  return (
    <div>
      <Navbar />
      <h1>Welcome to My React + Next.js App</h1>

      {/* Form event handler */}
      <form onSubmit={handleSubmit}>
        <label>Enter your name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)} // input event handler
        />
        <button type="submit">Submit</button>
      </form>

      {submittedName && <WelcomeMessage name={submittedName} />}
      <br></br>
      <Counter></Counter>
    
    </div>
  );
}
