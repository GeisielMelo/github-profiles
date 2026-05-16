import User from "../components/user/User";
import Charts from "../components/charts/Charts";
import Repositories from "../components/repos/Repositories";
import Footer from "../components/footer/Footer";
import ButtonBackToTop from "../components/buttons/BackToTop";

const Profile = () => (
  <>
    <a
      href="#main-content"
      className="focus:bg-fg focus:text-bg sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:px-3 focus:py-2"
    >
      Skip to main content
    </a>
    <main id="main-content">
      <User />
      <Charts />
      <Repositories />
    </main>
    <Footer />
    <ButtonBackToTop />
  </>
);

export default Profile;
