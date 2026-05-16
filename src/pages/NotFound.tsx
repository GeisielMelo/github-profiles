import { useNavigate } from "react-router-dom";
import Footer from "../components/footer/Footer";

const NotFound = () => {
  const navigate = useNavigate();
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
            Ops!
          </h1>
          <p className="text-fg my-1 text-center font-sans text-[clamp(12px,5vw,1rem)] font-normal">
            This page doesn't exist,{" "}
            <button
              type="button"
              onClick={() => navigate("/")}
              className="text-accent-soft underline-offset-2 hover:underline"
            >
              back to home
            </button>
            .
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default NotFound;
