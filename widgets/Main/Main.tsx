"use client";
import React from "react";
import { motion } from "motion/react";

type Props = {
  className?: string;
  children?: React.ReactNode;
};

export default function Main({ className, children }: Props) {
  const stats = [
    { value: "+2", label: "YEARS OF EXPERIENCE" },
    { value: "+10", label: "PROJECTS COMPLETED" },
    { value: "+10", label: "WORLDWIDE CLIENTS" },
  ];
  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col gap-12">
      <div className="space-y-6">
        <div className="text-8xl max-md:text-5xl text-white font-bold max-md:text-center">
          SOFTWARE{" "}
          <span className="text-[rgba(182,180,189,0.2)]">ENGINEER</span>
        </div>

        <div className="pr-48 font-medium text-xl text-[#998f8f] max-md:text-base max-md:px-12 max-md:text-center">
          Passionate about creating intuitive and engaging user experiences.
          Specialize in transforming ideas into beautifully crafted products.
        </div>
      </div>

      <div className="flex max-md:justify-center gap-8 max-md:gap-6 text-center">
        {stats.map((item, index) => (
          <div key={index}>
            <div className="text-white text-7xl max-md:text-5xl font-bold">{item.value}</div>
            <div className="text-[rgb(153,143,143)] text-sm w-26">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
