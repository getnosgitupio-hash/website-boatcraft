import { useState } from "react";
import About from "./About";
import Banner from "./Banner";
import Blog from "./Blog";
import Choose from "./Choose";
import CtaThree from "./Cta";
import CtaTwo from "./CtaTwo";
import Location from "./Location";
import Testimonial from "./Testimonial";
import HeaderThree from "../../../layouts/headers/HeaderThree";
import BannerFormThree from "../../common/banner-form/BannerFormThree";
import FooterThree from "../../../layouts/footers/FooterThree";
import Listing from "./Listing";
import Popup from "./Pop";

const HomeThree = () => {
  const [showPopup, setShowPopup] = useState(false);

 

  return (
    <>
      <HeaderThree />
      <main>
        <Banner onOpenPopup={() => setShowPopup(true)}/>
        <BannerFormThree />
        <About onOpenPopup={() => setShowPopup(true)} />
        <Listing onOpenPopup={() => setShowPopup(true)} />
        <Choose onOpenPopup={() => setShowPopup(true)} />
        <CtaThree onOpenPopup={() => setShowPopup(true)} />
        <Location />
        <CtaTwo onOpenPopup={() => setShowPopup(true)} />
        <Testimonial />
        <Blog  />
      </main>
      <FooterThree />

      {/* Popup */}
      <Popup show={showPopup} onClose={() => setShowPopup(false)} />
    </>
  );
};

export default HomeThree;
