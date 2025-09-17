import React, { useState } from "react";

const Validation = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });

  const validateEmail = (value) => {
    if (!value.includes("@")) {
      setErrors((prev) => ({
        ...prev,
        email: "Invalid email (must contain @)",
      }));
    } else {
      setErrors((prev) => ({ ...prev, email: "" }));
    }
    setEmail(value);
  };

  const validatePassword = (value) => {
    if (value.length < 6) {
      setErrors((prev) => ({
        ...prev,
        password: "Password must be at least 6 characters",
      }));
    } else {
      setErrors((prev) => ({ ...prev, password: "" }));
    }
    setPassword(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
  };
  return (
    <div >
      <h2 >Login Form</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label>Email</label>
          <input
            type="text"
            value={email}
            onChange={(e) => validateEmail(e.target.value)}
          />
          {errors.email && (
            <p >{errors.email}</p>
          )}
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => validatePassword(e.target.value)}
            className="border rounded p-2 w-full"
          />
          {errors.password && (
            <p >{errors.password}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={errors.email || errors.password || !email || !password}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Validation;

