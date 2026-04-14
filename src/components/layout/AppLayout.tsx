import React from "react";

type Props = {
  children: React.ReactNode;
};

export default function AppLayout({ children }: Props) {
  return (
    <div className="min-h-screen flex bg-gray-50">
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}