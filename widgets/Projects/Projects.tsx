"use client";

import React from "react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

type Props = {
  className?: string;
  children?: React.ReactNode;
};

type ProjectsProps = {
  id: number;
  image: string;
  title: string;
  description: string;
  link: string;
};

export default function Projects({ className, children }: Props) {
  const allProjects: ProjectsProps[] = [
    {
      id: 1,
      image: "/projects/divesea.png",
      title: "DiveSea",
      description: "Sell your NFTs",
      link: "https://divesea.coonfituuree.dev/",
    },
    {
      id: 2,
      image: "/projects/parpa.png",
      title: "Parpa",
      description: "Sleep in Luxury",
      link: "https://parpa.coonfituuree.dev/",
    },
    {
      id: 3,
      image: "/projects/california.png",
      title: "California",
      description: "Shopping Apple Products",
      link: "https://california.coonfituuree.dev/",
    },
  ];
  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="space-y-6">
      <div className="text-8xl max-md:text-5xl max-md:px-12  text-white font-bold max-md:text-center">
        ALL <span className="text-[rgba(182,180,189,0.2)]">PROJECTS</span>
      </div>

      <div className="space-y-2">
        {allProjects.map((project) => (
          <Link
            href={project.link}
            target="blank"
            key={project.id}
            className="flex py-4 px-4 rounded-2xl w-full h-full items-center gap-6 cursor-pointer transition-all duration-300 hover:bg-[#201d1b67]">
            <Image
              src={project.image}
              alt={project.title}
              width={130}
              height={134}
              className="rounded-2xl h-33.5 object-cover"
            />
            <div className="flex flex-col items-start">
              <div className="text-white text-2xl font-bold">
                {project.title}
              </div>
              <div className="text-[#998f8f] font-medium text-base">
                {project.description}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
