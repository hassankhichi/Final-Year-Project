import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
const { backendUrl, token, setToken } = useContext(AppContext);
  const navigate = useNavigate()

  const [state, setState] = useState("SignUp");
  const [email, setMail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      let response;

      // SIGNUP
      if (state === "SignUp") {
        response = await axios.post(`${backendUrl}/api/user/register`, {
          name,
          email,
          password,
        });
      } 
      // LOGIN
      else {
        response = await axios.post(`${backendUrl}/api/user/login`, {
          email,
          password,
        });
      }

      const { data } = response;

      if (data.success) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        toast.success("Success!");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

useEffect(() => {
  if (token) {
    navigate("/", { replace: true });
  }
}, [token, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-md bg-white rounded-lg shadow-md p-6 sm:p-8"
      >
        <h2 className="text-2xl font-semibold mb-1">
          {state === "SignUp" ? "Create Account" : "Log In"}
        </h2>

        <p className="text-sm text-gray-600 mb-6">
          Please {state === "SignUp" ? "create an account" : "log in"}.
        </p>

        <div className="grid gap-4">
          {state === "SignUp" && (
            <div>
              <label className="block text-sm font-medium mb-1">
                Full Name
              </label>
              <input
                type="text"
                onChange={(e) => setName(e.target.value)}
                value={name}
                required
                className="w-full border border-gray-200 rounded px-3 py-2"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              onChange={(e) => setMail(e.target.value)}
              value={email}
              required
              className="w-full border border-gray-200 rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
              className="w-full border border-gray-200 rounded px-3 py-2"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white px-4 py-2 rounded-2xl hover:bg-indigo-700"
          >
            {state === "SignUp" ? "Create Account" : "Log In"}
          </button>

          <div className="text-center text-sm text-gray-600">
            {state === "SignUp" ? (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setState("LogIn")}
                  className="text-indigo-600 underline"
                >
                  Log In
                </button>
              </>
            ) : (
              <>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => setState("SignUp")}
                  className="text-indigo-600 underline"
                >
                  Create one
                </button>
              </>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;