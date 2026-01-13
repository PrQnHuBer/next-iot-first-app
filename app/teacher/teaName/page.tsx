import React from "react";
interface Pageparams {
  params: {
    teaId: string;
    teaName: string;
  };
}
export default async function teacher({ params }: Pageparams) {
  const { teaId, teaName } = await params;
  return (
    <>
      <h1 className="text-center" font-bold>
        Welcome to SAU
      </h1>
      <h3>ID : {teaId}</h3>
      <h3>Name : {teaName}</h3>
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
