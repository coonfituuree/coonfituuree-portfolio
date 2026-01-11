"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "motion/react";

type Props = {
  className?: string;
  children?: React.ReactNode;
};

export default function Card({ className, children }: Props) {
  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn("", className)}>
      <div className="flex flex-col gap-6 items-center w-86 bg-white py-8 px-5 rounded-2xl">
        <Image
          src="/pfp.jpg"
          alt=""
          width={240}
          height={284}
          className="rounded-2xl"
        />

        <div className="flex flex-col gap-12 items-center justify-center">
          <div className="text-3xl font-bold">GALYM BARTAY</div>

          <div className="text-base text-[#6a6b6e] font-semibold px-4 text-center">
            A Software Engineer who has developed countless innovative solutions
          </div>

          <div className="flex gap-6">
            <Link href="https://www.instagram.com/coonfituuree/">
              <Image
                src="socials/instagram.svg"
                alt=""
                width={25}
                height={25}
              />
            </Link>

            <Link href="https://github.com/coonfituuree/">
              <Image src="socials/github.svg" alt="" width={25} height={25} />
            </Link>
            <Link href="https://www.linkedin.com/in/galym-bartay-86a7462bb/">
              <Image src="socials/linkedin.svg" alt="" width={25} height={25} />
            </Link>
            <Link href="https://t.me/galymbartay">
              <Image src="socials/telegram.svg" alt="" width={25} height={25} />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
