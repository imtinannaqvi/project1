import Image from "next/image";
import Footer from "./Components/Footer";
import BeforeFoo from "./Components/BeforeFoo";
import LatestN from "./Components/LatestN";
import PlanP from "./Components/PlanP";
import Doctors from "./Components/Doctors";
import Services from "./Components/Services";
import WhyChos from "./Components/WhyChos";
import Slider from "./Components/Slider";
import Navbar from "./Components/Navbar";

export default function Home() {
  return (
    <div >
      <Navbar/>
      <Slider/>
      <WhyChos/>
      <Services/>
      <Doctors/>
      <PlanP/>
      <LatestN/>
      <BeforeFoo/>
      <Footer/>
    </div>
  );
}
