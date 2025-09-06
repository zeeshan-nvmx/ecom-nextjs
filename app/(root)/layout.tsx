import Navbar from "@/components/nav/Navbar";
import React from "react";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="w-full">{children}</main>
    </div>
  )
}
 
export default HomeLayout;