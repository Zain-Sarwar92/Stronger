import { useEffect, useState } from "react";

export default function Footer() {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollPercent(percent);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <footer className="bg-black text-gray-300 py-10 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <img
              src="https://development.strongerr.health/logo/logo-dark.png"
              alt="Strongerr Logo"
              className="h-10"
            />
          </div>
          <p className="text-sm">
            Email:{" "}
            <a
              href="mailto:hello@strongerr.health"
              className="text-red-400 hover:underline"
            >
              hello@strongerr.health
            </a>
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Company</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-red-400 transition">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-400 transition">
                Terms and Conditions
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Legal</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-red-400 transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-400 transition">
                Cookie Policy
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">
            Download The Mobile App
          </h3>
          <div className="flex flex-col gap-3">
            <a href="#">
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="App Store"
                className="h-12"
              />
            </a>
            <a href="#">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                className="h-12"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
