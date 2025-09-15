import React from "react";

const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-gray-300 py-16 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo & About */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-white">Netflix</h2>
            <p className="text-gray-400">
              We create elegant web solutions and bring ideas to life. Join us
              for updates and insights.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {["Home", "About", "Services", "Blog", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="hover:text-white hover:underline transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Resources</h3>
            <ul className="space-y-2">
              {["Docs", "Tutorials", "Support", "Privacy Policy"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="hover:text-white hover:underline transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Subscribe</h3>
            <p className="text-gray-400 mb-4">
              Get the latest news and updates directly in your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-md bg-gray-800 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
              />
              <button className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md text-white font-semibold transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <hr className="my-10 border-gray-700" />

        <div className="flex items-center justify-between text-gray-500 text-sm">
          <p>&copy; 2025 Netflix. All rights reserved.</p>
          <p>Made with ❤️ by Technical Mickey</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
