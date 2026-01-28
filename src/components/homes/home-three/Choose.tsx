// import { Link } from "react-router-dom";
import Choose4 from "../../../svg/home-one/Choose4";
import Choose5 from "../../../svg/home-one/Choose5";
import Button from "../../common/Button";
type BannerProps = {
  onOpenPopup: () => void;
};



const Choose = ({ onOpenPopup }: BannerProps) => {
   return (
      <div className="tg-chose-area p-relative pt-135 pb-100">
         <img className="tg-chose-shape p-absolute" src="/assets/img/chose/chose-shape-2.png" alt="shape" />
         <div className="container">
            <div className="row">
               <div className="col-lg-5">
                  <div className="tg-chose-content mb-25">
                     <div className="tg-chose-section-title mb-30">
                        <h5 className="tg-section-subtitle mb-15 wow fadeInUp" data-wow-delay=".3s" data-wow-duration=".1s">Your Next Big Island Story Starts Here</h5>
                        <h2 className="mb-15 text-capitalize wow fadeInUp" data-wow-delay=".4s" data-wow-duration=".9s">Step Into A World Most Tourists Never Get To See
</h2>
                        <p className="text-capitalize wow fadeInUp" data-wow-delay=".5s" data-wow-duration=".9s">Are you done with the usual island tours and ready for something different?
A semi-submarine cruise with coral views, sunsets, adventure, and lunch or dinner might be the perfect upgrade for you!</p>
                     </div>
                     <div className="tg-chose-list-wrap">
                        <div className="tg-chose-list d-flex mb-15 wow fadeInUp" data-wow-delay=".6s" data-wow-duration=".9s">
                           <span className="tg-chose-list-icon mr-20">
                              <Choose4 />
                           </span>
                           <div className="tg-chose-list-content">
                              <h4 className="tg-chose-list-title mb-5">Picture-Perfect Moments</h4>
                              <p>Photography, sunsets & DJ vibes for unforgettable memories.</p>
                           </div>
                        </div>
                        <div className="tg-chose-list d-flex mb-40 wow fadeInUp" data-wow-delay=".7s" data-wow-duration=".9s">
                           <span className="tg-chose-list-icon mr-20">
                              <Choose5 />
                           </span>
                           <div className="tg-chose-list-content">
                              <h4 className="tg-chose-list-title mb-5">Comfort & Safety First</h4>
                              <p>AC seating, life jackets & a reliable, island-trained crew.</p>
                           </div>
                        </div>
                        <div className="tg-chose-btn wow fadeInUp" data-wow-delay=".8s" data-wow-duration=".9s">
                           <div className="tg-btn tg-btn-switch-animation">
                              <Button onClick={onOpenPopup} text="Enquire Now " />
                           </div>
                           <p className="text-base mt-10">Our team will help you choose the perfect experience</p>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="col-lg-7">
                  <div className="tg-chose-right mb-25">
                     <div className="row">
                        <div className="col-lg-3 col-md-6">
                           <div className="tg-chose-thumb">
                              <img className="tg-chose-shape-2 mb-30 ml-15 d-none d-lg-block" src="/assets/img/chose/chose-shape.png" alt="shape" />
                              <img className="w-100 wow fadeInRight" data-wow-delay=".4s" data-wow-duration=".9s" src="/assets/img/chose/chose.png" alt="chose" />
                           </div>
                        </div>
                        <div className="col-lg-9 col-md-6">
                           <div className="tg-chose-thumb-inner p-relative">
                              <div className="tg-chose-thumb-2 wow fadeInRight" data-wow-delay=".5s" data-wow-duration=".9s">
                                 <img className="w-100 tg-round-15" src="/assets/img/chose/chose-2.jpg" alt="chose" />
                              </div>
                              <div className="tg-chose-big-text d-none d-xl-block">
                                 <h2 data-text="VOYAGE">VOYAGE</h2>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   )
}

export default Choose
