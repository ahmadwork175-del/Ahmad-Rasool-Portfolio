import React from "react";
import webDevelopmentimg from '../assets/web-development.png'
import eCommerce from '../assets/e-commerce.png'
import desgin from '../assets/website.png'
const services = [
  {
    title: "Web Development",
    subheading:
      "Building fast, responsive, and scalable websites tailored to your business needs.",
    icon: webDevelopmentimg ,
  },
  {
    title: "E-commerce Solutions",
    subheading:
      "Custom Shopify and WooCommerce stores that boost your online sales.",
    icon:  eCommerce
  },
  {
    title: "UI&UX Design",
    subheading:
      "High-converting landing pages designed to engage and convert visitors.",
    icon: desgin,
  }
];

const SkillSection = () => {
  return (
    <div className="w-full px-5 flex justify-center items-center pb-10">
      <div className="w-full max-w-320 md:gap-10 gap-3 flex flex-col   ">
        <h1 className="md:text-5xl text-3xl font-medium">Our Services</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 ">
          {services.map((items, index) => (
            <div key={index} className="md:max-w-[600px] w-full h-auto flex flex-col gap-[2px] border-2 p-5  hover:bg-green-400  transition-all ">
              <div className="flex justify-center items-center w-15 h-15 bg-gray-800">
              <img className="w-10 h-10" src={items.icon} alt={items.title}/>
              </div>
              <h1 className="text-2xl font-medium "> {items.title}</h1>

              <p className="text-xl  text-black/60 "> {items.subheading}</p>{" "}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillSection;
