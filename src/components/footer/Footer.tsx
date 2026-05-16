import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  return (
    <footer className="bg-bg flex h-[50px] w-full flex-wrap items-center justify-center">
      <button
        type="button"
        onClick={() => navigate("/")}
        className="text-fg-subtle hover:text-fg-muted mx-5 my-1 font-sans text-sm transition-colors duration-200"
      >
        Home
      </button>
      <a
        href="https://github.com/GeisielMelo/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-fg-subtle hover:text-fg-muted mx-5 my-1 font-sans text-sm transition-colors duration-200"
      >
        © {new Date().getFullYear()} Geisiel Melo.
      </a>
      <button
        type="button"
        onClick={() => navigate("/403")}
        className="text-fg-subtle hover:text-fg-muted mx-5 my-1 font-sans text-sm transition-colors duration-200"
      >
        Rate Limit
      </button>
    </footer>
  );
};

export default Footer;
