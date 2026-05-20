import React from "react";
import { AlertTriangle, Home, RefreshCcw } from "lucide-react";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute w-125 h-125 bg-red-500/20 blur-3xl rounded-full -top-37.5 -left-37.5" />
      <div className="absolute w-100 h-100 bg-purple-500/20 blur-3xl rounded-full -bottom-30 -right-30" />

      {/* Main Card */}
      <div className="relative z-10 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 max-w-xl w-full shadow-2xl">
        {/* Icon */}
        <div className="flex items-center justify-center mb-6">
          <div className="bg-red-500/10 border border-red-500/30 p-5 rounded-2xl">
            <AlertTriangle className="w-14 h-14 text-red-400" />
          </div>
        </div>

        {/* Error Code */}
        <h1 className="text-7xl font-black text-center bg-linear-to-r from-red-400 to-pink-500 bg-clip-text text-transparent">
          404
        </h1>

        {/* Title */}
        <h2 className="text-3xl font-bold text-center mt-4">
          Oops! Page Not Found
        </h2>

        {/* Description */}
        <p className="text-gray-400 text-center mt-4 leading-relaxed">
          The page you're looking for doesn’t exist or has been moved.
          Maybe the URL is incorrect, or the page is no longer available.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex items-center justify-center">
            <Link to="/"> 
          <button  className=" flex items-center justify-center gap-2 p-6 bg-white text-black hover:bg-gray-200 transition-all duration-300 py-3 rounded-xl font-semibold cursor-pointer ">
            <Home size={18} />
            Go Home
          </button>
          </Link>


        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-8">
          Error Code: ERR_PAGE_NOT_FOUND
        </p>
      </div>
    </div>
  );
};

export default ErrorPage;