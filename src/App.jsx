import "./App.css";
import { Outlet } from "react-router";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
function App() {
  return (
    <>
      <div className="xl:py-7 xl:px-10">
        <div className="xl:mb-7">
          <Navbar />
        </div>
      </div>
      <Outlet />
      <div className="">
        <Footer />
      </div>
    </>
  );
}

export default App;
