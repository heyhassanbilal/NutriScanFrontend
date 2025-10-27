import React from "react";

function Navbar() {
  return (
    <nav className="sticky top-0 bg-white border-b border-slate-200">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg mr-2">
              <i class="fa-regular fa-file-lines w-5 h-5 text-white"></i>
            </div>
            <div>
              <h1 className="text-slate-900 text-xl md:text-2xl font-semibold">NutriScan AI</h1>
              <p className="text-slate-500">
                Food Safety Intelligence Platform
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:block hidden">
            <div className="bg-indigo-50 text-sm md:text-md whitespace-nowrap text-indigo-700 border-indigo-200">
              {/* <Sparkles className="w-3 h-3 mr-1" /> */}
              <i class="fa-solid fa-star w-3 h-3 mr-3"></i>
              AI Powered
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
