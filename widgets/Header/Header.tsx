"use client";
import Container from "@/shared/ui/Container";
import Image from "next/image";
import { motion } from "motion/react";
import React from "react";

type Props = {
  className?: string;
  children?: React.ReactNode;
};

export default function Header({ className, children }: Props) {
  return (
    <header className="flex items-center justify-center py-8 mb-20 max-md:mb-0">
      <Container className="px-12">
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex items-center justify-center px-5 w-73 h-12 bg-[rgba(225,225,225,0.03)] rounded-2xl">
          <div className="flex items-center gap-8">
            <div className="relative group">
              <Image
                src="header/home.svg"
                alt=""
                width={22}
                height={22}
                className="cursor-pointer"
              />

              <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-4
             opacity-0 group-hover:opacity-100
             pointer-events-nonec
             transition duration-200
             bg-[rgba(225,225,225,0.1)] text-white text-xs px-2 py-1 rounded shadow">
                Home
              </div>
            </div>
            <div className="relative group">
              <Image
                src="header/info.svg"
                alt=""
                width={22}
                height={22}
                className="cursor-pointer"
              />

              <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-4
             opacity-0 group-hover:opacity-100
             pointer-events-nonec
             transition duration-200
             bg-[rgba(225,225,225,0.1)] text-white text-xs px-2 py-1 rounded shadow">
                Info
              </div>
            </div>
            <div className="relative group">
              <Image
                src="header/tools.svg"
                alt=""
                width={22}
                height={22}
                className="cursor-pointer"
              />

              <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-4
             opacity-0 group-hover:opacity-100
             pointer-events-nonec
             transition duration-200
             bg-[rgba(225,225,225,0.1)] text-white text-xs px-2 py-1 rounded shadow">
                Tools
              </div>
            </div>
            <div className="relative group">
              <Image
                src="header/folder.svg"
                alt=""
                width={22}
                height={22}
                className="cursor-pointer"
              />

              <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-4
             opacity-0 group-hover:opacity-100
             pointer-events-nonec
             transition duration-200
             bg-[rgba(225,225,225,0.1)] text-white text-xs px-2 py-1 rounded shadow">
                Projects
              </div>
            </div>

            <div className="relative group">
              <Image
                src="header/chat.svg"
                alt=""
                width={22}
                height={22}
                className="cursor-pointer"
              />

              <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-4
             opacity-0 group-hover:opacity-100
             pointer-events-nonec
             transition duration-200
             bg-[rgba(225,225,225,0.1)] text-white text-xs px-2 py-1 rounded shadow">
                Contacts
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </header>
  );
}
