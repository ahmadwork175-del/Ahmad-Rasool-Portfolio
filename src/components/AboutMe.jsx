import React from "react";
import img1 from "../assets/vector-1.jpg";
import img2 from "../assets/vector-2.jpg";

const AboutMe = () => {
  return (
    <div className="w-full flex justify-center items-center px-5 py-10">
      <div className="w-full max-w-320  flex border-2 flex-col gap-2  p-10">
        <h1 className="md:text-2xl text-2xl font-medium">About Me</h1>
        <p className="md:text-xl text-md text-black/60 ">
          Hi, I’m Ahmad Rasool. I’ve spent the last 8 years building websites
          that combine creativity with functionality. I specialize in WordPress
          and Shopify, helping businesses establish a strong online presence
          that engages visitors and drives results.
        </p>
        <h1 className="md:text-2xl text-2xl font-medium">My Approach</h1>
        <p className="md:text-xl text-md text-black/60 ">
          I believe in designing websites that not only look good but also
          perform flawlessly. Every project I take on is treated with care,
          creativity, and attention to detail.
        </p>
        <h1 className="md:text-2xl text-2xl font-medium">Why Work With Me</h1>
       <ul className="list-disc list-inside md:text-xl text-md text-black/60">
  <li>
    Experience: 8 years in WordPress and Shopify development
  </li>
  <li>
    Customization: Tailored solutions for each client.
  </li>
  <li>
    Efficiency: Fast turnaround with clean, scalable code.
  </li>
  <li>
    Support: Ongoing guidance and post-launch support.
  </li>
</ul>

      </div>
    </div>
  );
};

export default AboutMe;
