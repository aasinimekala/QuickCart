import React from 'react'
import './Register.css'
import { useForm } from 'react-hook-form';
//creates register component
function Register() {
  //gets form functions from useform
    const { register, handleSubmit, reset } = useForm();
    //function to execute when registration form is submitted 
  let registerLogics = (userdata) => {
    // get the users from local storage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    //add the users to exisintg users array
    users.push(userdata);

    //set the data to localstorge.
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful!");
    reset();
  };

   return (
    <>
      <form onSubmit={handleSubmit(registerLogics)}>
    {/*username input field*/}
        <input
          type="text"
          placeholder="Enter User name"
          {...register("name", { required: true })}
        />
        <br></br>
   {/*password input field*/}
        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />
        <br></br>
    {/*email input field*/}
        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />
        <br></br>
   {/*phone number input field*/}
        <input
          type="number"
          placeholder="Phone Number"
          {...register("phone", { required: true })}
        />
        <br></br>
    {/*submit registration form*/}
        <button type="submit"> Register </button>
      </form>
    </>
  );
}
//exports register component
export default Register;
