import { ToastContainer } from "react-toastify";
import { Navber } from "./component/Navber";
import 'react-toastify/dist/ReactToastify.css';
import AOS from 'aos';
import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import 'aos/dist/aos.css';
import Footer from "./component/Footer";
const Home = () => {
    useEffect(() => {
        AOS.init({
          // You can add your settings here
          duration: 1000, // values from 0 to 3000, with step 50ms
          easing: 'ease', // default easing for AOS animations
          once: false, // whether animation should happen only once - while scrolling down
          mirror: false, // whether elements should animate out while scrolling past them
        });
      }, []);
    return (
        <div className="h-screen">
            <Navber></Navber>
            <ToastContainer
                position="bottom-center"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
            <div className="  ">
                 <Outlet></Outlet>
                 <Footer></Footer>
            </div>
            
        </div>
    );
};

export default Home;