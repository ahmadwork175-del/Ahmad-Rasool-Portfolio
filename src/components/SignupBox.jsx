import React from "react";
import mailBox from "../assets/mail-icon.jpg";

const SignupBox = () => {
  return (
    <div className="w-full flex  justify-center items-center px-5 md:py-10 py-5">
      <div className="w-full max-w-320 flex justify-center items-center flex-col relative border-2 md:h-100 h-auto p-5">
        <img
          className="w-full  object-cover opacity-10 absolute"
          src={mailBox}
          alt="mail-img.png"
        />
        <div className="flex justify-center gap-3 flex-col z-10 items-center">
          <h1 className="md:text-5xl text-3xl font-medium">SUBSCRIBED</h1>
          <h3 className="md:text-2xl text-xl text-center font-medium text-black/60">
            Subscribe to our newSletter & stay updated
          </h3>
          <form type="submit" className=" w-full justify-center items-center    gap-3 flex md:flex-row flex-col">
            <input
              type="email"
              placeholder="Enter email"
              className="md:w-[75%] w-full h-full bg-white border-2 p-2 rounded-none focus:outline-none focus:ring-0"
            />

            <button className=" md:w-[25%] w-full border-2  px-4 py-2 bg-green-400 cursor-pointer font-medium text-xl hover:bg-white transition-all">
              Submit{" "}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignupBox;
