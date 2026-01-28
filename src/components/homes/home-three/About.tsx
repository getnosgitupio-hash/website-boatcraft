// import { Link } from "react-router-dom"
import Button from "../../common/Button"

type BannerProps = {
  onOpenPopup: () => void;
};

const About = ({ onOpenPopup }: BannerProps) => {
   return (
      <div className="tg-about-area pb-60 mt-80">
         <div className="container-fluid" >
            <div className="row">
               <div className="col-lg-3">
                  <div className="tg-about-thumb-wrap mb-30">
                     <img className="w-100 tg-round-15 mb-85 wow fadeInLeft" data-wow-delay=".3s" data-wow-duration=".7s" src="/assets/img/about/prime.jpg" alt="about" />
                     <img className="tg-about-thumb-2 tg-round-15 wow fadeInLeft" data-wow-delay=".4s" data-wow-duration=".9s" src="/assets/img/about/about-2.jpg" alt="about" />
                  </div>
               </div>
               <div className="col-lg-6 mb-30">
                  <div className="tg-about-content text-center">
                     <div className="tg-about-logo mb-30 wow fadeInUp" data-wow-delay=".3s" data-wow-duration=".5s">
                        <img src="/assets/img/about/exp.png" alt="logo"  style={{width:"20%"}}/>
                     </div>
                     <div className="tg-about-section-title mb-25">
                        <h5 className="tg-section-subtitle wow fadeInUp" data-wow-delay=".4s" data-wow-duration=".6s">Andaman's Only Semi-Submarine Experience</h5>
                        <h2 className="mb-15 wow fadeInUp" data-wow-delay=".5s" data-wow-duration=".7s">Discover Havelock's Beauty Aboard Our Semi-Submarine Cruise</h2>
                        <p className="text-capitalize wow fadeInUp" data-wow-delay=".6s" data-wow-duration=".8s">From underwater coral worlds to sunset deck views, enjoy Havelock's finest sights with lunch cruises, dinner voyages, and optional kayaking or scuba adventures added to your experience.</p>
                     </div>
                     <div className="tp-about-btn-wrap wow fadeInUp" data-wow-delay=".7s" data-wow-duration=".9s">
                        <div className="tg-btn tg-btn-transparent tg-btn-switch-animation">
                           <Button onClick={onOpenPopup} text="Take a Tour" />
                        </div>
                     </div>
                     <p className="text-sm mt-10">Perfect for travellers who want relaxation and excitement in equal measure.</p>
                  </div>
               </div>
               <div className="col-lg-3">
                  <div className="tg-about-thumb-wrap  mb-30">
                     <img className="w-100 tg-round-15 mb-85 wow fadeInRight" data-wow-delay=".3s" data-wow-duration=".7s" src="/assets/img/about/about-3.jpg" alt="about" />
                     <img className="tg-about-thumb-4 tg-round-15 wow fadeInRight" data-wow-delay=".4s" data-wow-duration=".9s" src="/assets/img/about/about-4.jpg" alt="about" />
                  </div>
               </div>
            </div>
         </div>
      </div>
   )
}

export default About