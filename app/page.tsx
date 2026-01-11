import Card from "@/shared/ui/Card";
import Container from "@/shared/ui/Container";
import Main from "@/widgets/Main/Main";
import Projects from "@/widgets/Projects/Projects";
import React from "react";

type Props = {
  className?: string;
  children?: React.ReactNode;
};

export default function Home({ className, children }: Props) {
  return (
    <Container className="flex max-md:flex-col max-md:justify-center max-md:items-center gap-25 max-md:gap-16">
      <Card className="sticky max-md:relative top-10 max-md:top-0 self-start max-md:self-center" />
      <div className="flex flex-col gap-24">
        <Main />
        <Projects />
      </div>
    </Container>
  );
}
