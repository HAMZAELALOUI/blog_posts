import React from "react";
import Link from "next/link";
import Button from "./Button";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-gray-800 shadow-lg py-4 w-full fixed z-50">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-3xl font-extrabold text-white">
          <Link href="/">Next in AI</Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link
            href="/"
            className="text-gray-300 mx-2 p-3 rounded-md hover:text-white hover:bg-gray-700 transition duration-300 ease-in-out"
          >
            Home
          </Link>
          <Link
            href="/Write"
            className="text-gray-300 mx-2 p-3 rounded-md hover:text-white hover:bg-gray-700 transition duration-300 ease-in-out"
          >
            Write
          </Link>
          <Link
            href="/MyBlogs"
            className="text-gray-300 mx-2 p-3 rounded-md hover:text-white hover:bg-gray-700 transition duration-300 ease-in-out"
          >
            My Blogs
          </Link>
          <div className="flex space-x-2">
            <Link href="/login">
              <Button>Login</Button>
            </Link>
            <Link href="/register">
              <Button>Register</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
