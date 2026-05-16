import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import Footer from "../components/footer/Footer";

const Home = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = user.trim();
    if (trimmed) navigate(`/${trimmed}`);
  };

  return (
    <>
      <section className="flex h-[calc(100dvh-50px)] flex-col items-center justify-center">
        <div className="flex w-full max-w-[500px] flex-col items-center p-8">
          <div className="w-full max-w-[clamp(100px,10vw,200px)]">
            <img
              src="/github.svg"
              alt="GitHub Logo"
              width="200"
              height="200"
              className="w-full"
            />
          </div>
          <h1 className="text-fg my-8 text-center font-sans text-[clamp(20px,8vw,2.5rem)] font-medium">
            Find Your Profile
          </h1>
          <form onSubmit={handleSubmit} className="flex w-full" role="search">
            <label htmlFor="github-username" className="sr-only">
              Github username
            </label>
            <input
              id="github-username"
              type="text"
              value={user}
              onChange={(event) => setUser(event.target.value)}
              placeholder="Github Username"
              autoComplete="off"
              className="bg-input text-accent-soft w-full rounded-l p-4 text-center font-sans text-lg font-normal focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="bg-input text-fg rounded-r px-4"
            >
              <Search size={20} aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Home;
