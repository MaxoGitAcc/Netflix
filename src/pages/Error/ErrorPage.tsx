import React from 'react'
import { Link } from "react-router";

export function ErrorPage() {
  return (
    <>
      <div className="flex flex-col items-center justify-center h-screen bg-black text-white text-center px-6">
        <h1 className="text-7xl font-extrabold text-red-600">404</h1>
        <h2 className="mt-4 text-3xl font-bold">Page Not Found</h2>
        <p className="mt-2 text-lg text-gray-400">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>

        <Link
          to="/"
          className="mt-6 inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition duration-300"
        >
          Go Back Home
        </Link>
      </div>
    </>
  );
}
