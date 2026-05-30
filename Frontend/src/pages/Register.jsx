import axios from "axios";

import { useState } from "react";

import {
  useNavigate,
} from "react-router-dom";

export default function Register() {

  const navigate =
    useNavigate();

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      password: "",
    });

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await axios.post(
          "http://localhost:5000/api/auth/register",
          form
        );

        alert(
          "Registered Successfully"
        );

        navigate("/");

      } catch (err) {

        alert(
          err.response.data.message
        );
      }
    };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={
          handleSubmit
        }
        className="bg-white p-6 rounded shadow w-80"
      >

        <h1 className="text-2xl font-bold mb-5 text-center">
          Register
        </h1>

        <input
          type="text"
          placeholder="Name"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              name:
                e.target.value,
            })
          }
        />

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              email:
                e.target.value,
            })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              password:
                e.target.value,
            })
          }
        />

        <button
          type="submit"
          className="bg-blue-500 text-white w-full py-2 rounded"
        >
          Register
        </button>

        <button
          type="button"
          onClick={() =>
            navigate("/")
          }
          className="bg-gray-500 text-white w-full py-2 rounded mt-3"
        >
          Go To Login
        </button>

      </form>
    </div>
  );
}