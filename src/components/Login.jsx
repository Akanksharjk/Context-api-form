import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { Auth } from "../context/AuthContext";
const Login = () => {
  let {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
  });
  let { setToggle, registerUser } = useContext(Auth);
  console.log(registerUser);

  let handleFormSubmit = (data) => {
    console.log("data", data);

    let user = registerUser.find((elem) => elem.email === data.email);

    console.log(user);

    if (!user) {
      alert("Login Faild");
      return;
    }
    alert("User Loggedin");
  };

  return (
    <div className="flex flex-col items-center justify-center bg-gray-400 w-full h-screen">
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="flex flex-col gap-8 bg-gradient-to-r from-black to-blue-900  text-white font-semibold p-20 rounded-4xl "
      >
        <h1 className="text-center font-semibold text-3xl">Login</h1>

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
              onClick={() => setToggle(true)}
              className="cursor-pointer text-blue-500 font-bold"
            >
              Register here
            </span>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
