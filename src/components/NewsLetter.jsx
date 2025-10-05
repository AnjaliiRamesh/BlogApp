import React from 'react'

const NewsLetter = () => {
    return (
    <div className="bg-gray-50 border border-gray-200 p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold text-gray-900">
        Sign up to get the <span className="font-bold">BEST of Feed Tag&apos;s</span> direct to your inbox.
      </h2>
      <p className="text-gray-700 mt-2">
        Get instant access to breaking news, the hottest reviews, great deals and helpful tips.
      </p>

      <div className="flex flex-col sm:flex-row mt-4 gap-2">
        <input
          type="email"
          placeholder="Enter your email"
          className="border border-gray-300 rounded px-4 py-3 flex-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded px-6 py-3">
          SIGN ME UP
        </button>
      </div>

      <div className="mt-4 space-y-2">
        <label className="flex items-center space-x-2 text-gray-700">
          <input type="checkbox" className="h-4 w-4 border-gray-300" />
          <span>Contact me with news and offers from other Future brands</span>
        </label>
        <label className="flex items-center space-x-2 text-gray-700">
          <input type="checkbox" className="h-4 w-4 border-gray-300" />
          <span>Receive email from us on behalf of our trusted partners or sponsors</span>
        </label>
      </div>

      <p className="text-sm text-gray-500 mt-4">
        By submitting your information you agree to the{" "}
        <a href="#" className="text-indigo-600 hover:underline">
          Terms &amp; Conditions
        </a>{" "}
        and{" "}
        <a href="#" className="text-indigo-600 hover:underline">
          Privacy Policy
        </a>{" "}
        and are aged 16 or over.
      </p>
    </div>
  );
}

export default NewsLetter
