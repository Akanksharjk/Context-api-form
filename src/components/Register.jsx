import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { Auth } from "../context/AuthContext";
const Register = () => {
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
  });
  let { setToggle, setRegisterUser, registerUser } = useContext(Auth);

  let handleFormSubmit = (data) => {
    let arr = [...registerUser, data];
    setRegisterUser(arr);
    localStorage.setItem("reg users", JSON.stringify(arr));
    reset();
  };
  return (
    <div className="flex flex-col items-center justify-center bg-gray-400 w-full h-screen">
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="flex flex-col gap-8 bg-gradient-to-r from-black to-blue-900  text-white font-semibold p-20 rounded-4xl "
      >
        <h1 className="text-center font-semibold text-3xl">Register</h1>

        <input
          {...register("name", { required: "Name is Required" })}
          className="outline-0 px-4 py-2 rounded border border-gray-400"
          type="name"
          placeholder="Enter Your Name"
        />
        {errors.name && <p className="text-red-600">{errors.name.message}</p>}
        <input
          {...register("email", { required: "Email is Required" })}
          className="outline-0 px-4 py-2 rounded border border-gray-400"
          type="email"
          placeholder="Enter Your Email"
        />
        {errors.email && <p className="text-red-600">{errors.email.message}</p>}

        <input
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "At 6 character are required",
            },
          })}
          className="outline-0 px-4 py-2 rounded border border-gray-400"
          type="password"
          placeholder="Enter Your Password"
        />
        {errors.password && (
          <p className="text-red-600">{errors.password.message}</p>
        )}

        <button
          disabled={!isValid}
          className="bg-blue-950 text-white rounded-xl px-4 py-2 font-bold text-xl"
        >
          Create
        </button>
        <div>
          <p>
            Already have an account ?{" "}
            <span
              onClick={() => setToggle(false)}
              className="cursor-pointer text-blue-500 font-bold"
            >
              Login here
            </span>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;
