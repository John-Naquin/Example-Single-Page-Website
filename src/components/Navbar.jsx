import { useEffect } from "react";

const Navbar = () => {
  useEffect(() => {
    const handleNavClick = (event) => {
      event.preventDefault();
      const targetId = event.currentTarget.getAttribute("href").slice(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 50,
          behavior: "smooth",
        });
      }
    };

    const navLinks = document.querySelectorAll("nav a");
    navLinks.forEach((link) => link.addEventListener("click", handleNavClick));

    return () => {
      navLinks.forEach((link) => link.removeEventListener("click", handleNavClick));
    };
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-lg z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a 
          href="#home" 
          className="text-2xl font-bold text-blue-600 transition hover:scale-110 hover:text-blue-700"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("home").scrollIntoView({ behavior: "smooth" });
          }}
        >
          Example Site
        </a>
        <div className="space-x-6">
          <a href="#home" className="hover:text-blue-500 transition hover:scale-110">Home</a>
          <a href="#features" className="hover:text-blue-500 transition hover:scale-110">Features</a>
          <a href="#pricing" className="hover:text-blue-500 transition hover:scale-110">Pricing</a>
          <a href="#contact" className="hover:text-blue-500 transition hover:scale-110">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
