import React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <p className="text-3xl">Dashboard</p>
      {children}
    </div>
  );
}
