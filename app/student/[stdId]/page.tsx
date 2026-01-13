import React from "react";
interface Pageparams {
  params: {
    stdId: string;
  };
}
export default async function student({ params }: Pageparams) {
  const { stdId } = await params;
  return (
    <>
      <h1 className="text-center" font-bold>
        Welcome to SAU
      </h1>
      <h3>ID : {stdId}</h3>
      <hr />
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi
        voluptatum possimus delectus id similique non labore accusantium
        praesentium ex libero saepe, sequi culpa natus ipsa ratione blanditiis?
        Vero, architecto nulla?
      </p>
    </>
  );
}
