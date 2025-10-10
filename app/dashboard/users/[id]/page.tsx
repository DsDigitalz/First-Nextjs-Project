import React from "react";

// Extracting the dynamic route parameter from the object
export default function Page({ params }: { params: { id: string } }) {
  // destructuring the id from params
  const { id } = params;
  
  return <div className="text-3xl">User details Page:{id}</div>;
}
  